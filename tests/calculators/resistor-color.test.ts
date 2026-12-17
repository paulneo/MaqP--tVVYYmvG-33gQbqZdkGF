import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  bandRoles,
  COLORS,
  combineResistors,
  decodeBands,
  decodeSmd,
  E12,
  E24,
  encodeResistance,
  formatOhms,
  isInESeries,
  MAX_RESISTORS,
  nearestESeries,
  optionsForRole,
  scaleOhms,
} from '../../src/lib/calculators/resistor-color.ts'

// Island defaults = page worked examples:
//   decode 4 bands: brown-black-red-gold → 1 kΩ ±5 % (950–1050 Ω)
//   decode 5 bands: yellow-violet-black-red-brown → 47 kΩ ±1 %
//   encode: 4.7 kΩ, 4 bands, ±5 % → yellow-violet-red-gold
//   series/parallel: 100 Ω, 220 Ω, 330 Ω → 650 Ω / 56.9 Ω
//   SMD: 103 → 10 kΩ
const close = (actual: number, expected: number, tolerance = 1e-6) =>
  assert.ok(Math.abs(actual - expected) <= tolerance, `expected ${expected}, got ${actual}`)

describe('IEC 60062 color table', () => {
  it('digits run black 0 … white 9', () => {
    const order = [
      'black',
      'brown',
      'red',
      'orange',
      'yellow',
      'green',
      'blue',
      'violet',
      'grey',
      'white',
    ] as const
    order.forEach((id, digit) => {
      assert.equal(COLORS[id].digit, digit)
      assert.equal(COLORS[id].multiplierExp, digit)
    })
  })

  it('gold ×0.1, silver ×0.01, pink ×0.001 have no digit', () => {
    assert.equal(COLORS.gold.multiplierExp, -1)
    assert.equal(COLORS.silver.multiplierExp, -2)
    assert.equal(COLORS.pink.multiplierExp, -3)
    assert.equal(COLORS.gold.digit, undefined)
    assert.equal(COLORS.silver.digit, undefined)
    assert.equal(COLORS.pink.digit, undefined)
  })

  it('tolerances and temperature coefficients follow IEC 60062:2016', () => {
    const tol = {
      brown: 1,
      red: 2,
      orange: 0.05,
      yellow: 0.02,
      green: 0.5,
      blue: 0.25,
      violet: 0.1,
      grey: 0.01,
      gold: 5,
      silver: 10,
    } as const
    for (const [id, t] of Object.entries(tol)) {
      assert.equal(COLORS[id as keyof typeof COLORS].tolerance, t, id)
    }
    assert.equal(COLORS.black.tolerance, undefined)
    assert.equal(COLORS.white.tolerance, undefined)
    const tcr = {
      black: 250,
      brown: 100,
      red: 50,
      orange: 15,
      yellow: 25,
      green: 20,
      blue: 10,
      violet: 5,
      grey: 1,
    } as const
    for (const [id, t] of Object.entries(tcr)) {
      assert.equal(COLORS[id as keyof typeof COLORS].tcr, t, id)
    }
    assert.equal(COLORS.white.tcr, undefined)
    assert.equal(COLORS.gold.tcr, undefined)
  })

  it('band roles by band count', () => {
    assert.deepEqual(bandRoles(4), ['digit', 'digit', 'multiplier', 'tolerance'])
    assert.deepEqual(bandRoles(5), ['digit', 'digit', 'digit', 'multiplier', 'tolerance'])
    assert.deepEqual(bandRoles(6), ['digit', 'digit', 'digit', 'multiplier', 'tolerance', 'tcr'])
  })

  it('options per role only list colors that have a value for that role', () => {
    assert.equal(optionsForRole('digit').length, 10)
    assert.equal(optionsForRole('multiplier').length, 13)
    assert.equal(optionsForRole('tolerance').length, 10)
    assert.equal(optionsForRole('tcr').length, 9)
    assert.ok(!optionsForRole('digit').includes('gold'))
    assert.ok(!optionsForRole('tolerance').includes('black'))
  })

  it('every color has a Spanish name and a hex swatch', () => {
    for (const c of Object.values(COLORS)) {
      assert.ok(c.name.length > 0)
      assert.match(c.hex, /^#[0-9a-f]{6}$/i)
    }
    assert.equal(COLORS.brown.name, 'Marrón')
    assert.equal(COLORS.violet.name, 'Violeta')
  })
})

describe('decodeBands', () => {
  it('4 bands brown-black-red-gold → 1 kΩ ±5 % (950–1050 Ω)', () => {
    // Hand: digits 1, 0 → 10; red multiplier ×10² → 10 × 100 = 1000 Ω
    // gold ±5 %: 1000 × 0.95 = 950 Ω, 1000 × 1.05 = 1050 Ω
    const r = decodeBands(['brown', 'black', 'red', 'gold'])
    assert.equal(r.valid, true)
    assert.equal(r.error, undefined)
    close(r.ohms, 1000)
    assert.equal(r.tolerance, 5)
    close(r.min, 950)
    close(r.max, 1050)
    assert.equal(r.tcr, undefined)
    assert.equal(formatOhms(r.ohms), '1 kΩ')
  })

  it('5 bands yellow-violet-black-red-brown → 47 kΩ ±1 %', () => {
    // Hand: digits 4, 7, 0 → 470; red ×10² → 470 × 100 = 47 000 Ω
    // brown ±1 %: 46 530 Ω to 47 470 Ω
    const r = decodeBands(['yellow', 'violet', 'black', 'red', 'brown'])
    assert.equal(r.valid, true)
    close(r.ohms, 47000)
    assert.equal(r.tolerance, 1)
    close(r.min, 46530)
    close(r.max, 47470)
    assert.equal(formatOhms(r.ohms), '47 kΩ')
  })

  it('6 bands add the temperature coefficient', () => {
    // Hand: 1, 0, 0 → 100; brown ×10¹ → 1000 Ω; violet ±0.1 %; brown 6th band 100 ppm/K
    const r = decodeBands(['brown', 'black', 'black', 'brown', 'violet', 'brown'])
    assert.equal(r.valid, true)
    close(r.ohms, 1000)
    assert.equal(r.tolerance, 0.1)
    assert.equal(r.tcr, 100)
    close(r.min, 999)
    close(r.max, 1001)
  })

  it('gold and silver multipliers give sub-10 Ω values without float noise', () => {
    // Hand: yellow-violet-gold-gold → 47 × 0.1 = 4.7 Ω ±5 %
    const a = decodeBands(['yellow', 'violet', 'gold', 'gold'])
    assert.equal(a.ohms, 4.7)
    assert.equal(formatOhms(a.ohms), '4,7 Ω')
    // Hand: red-red-silver-silver → 22 × 0.01 = 0.22 Ω ±10 %
    const b = decodeBands(['red', 'red', 'silver', 'silver'])
    assert.equal(b.ohms, 0.22)
    close(b.min, 0.198)
    close(b.max, 0.242)
  })

  it('large values: brown-black-green-gold → 1 MΩ, brown-black-white → 10 GΩ', () => {
    // Hand: 10 × 10⁵ = 1 000 000 Ω; 10 × 10⁹ = 10 000 000 000 Ω
    assert.equal(formatOhms(decodeBands(['brown', 'black', 'green', 'gold']).ohms), '1 MΩ')
    assert.equal(formatOhms(decodeBands(['brown', 'black', 'white', 'gold']).ohms), '10 GΩ')
  })

  it('warns when the first band is black (resistor probably read backwards)', () => {
    const r = decodeBands(['black', 'brown', 'red', 'gold'])
    assert.equal(r.valid, true)
    close(r.ohms, 100)
    assert.match(r.warning ?? '', /al revés/)
    assert.equal(decodeBands(['brown', 'black', 'red', 'gold']).warning, undefined)
  })

  it('rejects a wrong band count and a color that is not valid in its position', () => {
    const cases: [string[], RegExp][] = [
      [['brown', 'black', 'red'], /4, 5 o 6/],
      [['brown', 'black', 'red', 'gold', 'brown', 'red', 'red'], /4, 5 o 6/],
      [['gold', 'black', 'red', 'gold'], /banda 1/],
      [['brown', 'black', 'red', 'black'], /banda 4/],
      [['brown', 'black', 'black', 'red', 'brown', 'white'], /banda 6/],
      [['brown', 'black', 'magenta', 'gold'], /banda 3/],
    ]
    for (const [bands, message] of cases) {
      const r = decodeBands(bands as Parameters<typeof decodeBands>[0])
      assert.equal(r.valid, false)
      assert.match(r.error ?? '', message)
      assert.ok(Number.isNaN(r.ohms))
    }
  })
})

describe('scaleOhms / formatOhms', () => {
  it('picks Ω, kΩ, MΩ or GΩ', () => {
    assert.deepEqual(scaleOhms(560), { value: 560, unit: 'Ω' })
    assert.deepEqual(scaleOhms(4700), { value: 4.7, unit: 'kΩ' })
    assert.deepEqual(scaleOhms(2_200_000), { value: 2.2, unit: 'MΩ' })
    assert.deepEqual(scaleOhms(3.3e9), { value: 3.3, unit: 'GΩ' })
    assert.equal(formatOhms(56.896551), '56,9 Ω')
    assert.equal(formatOhms(Number.NaN), '—')
  })
})

describe('encodeResistance', () => {
  it('4.7 kΩ with 4 bands ±5 % → yellow-violet-red-gold, in E12 and E24', () => {
    // Hand: 4700 = 47 × 10² → digits 4 (yellow), 7 (violet), multiplier 10² (red), gold ±5 %
    const r = encodeResistance({ ohms: 4700, bands: 4, tolerance: 'gold' })
    assert.equal(r.valid, true)
    assert.deepEqual(r.colors, ['yellow', 'violet', 'red', 'gold'])
    assert.equal(r.inE12, true)
    assert.equal(r.inE24, true)
  })

  it('47 kΩ with 5 bands ±1 % → yellow-violet-black-red-brown (round trip of the decode check)', () => {
    // Hand: 47 000 = 470 × 10² → 4, 7, 0, red, brown
    const r = encodeResistance({ ohms: 47000, bands: 5, tolerance: 'brown' })
    assert.deepEqual(r.colors, ['yellow', 'violet', 'black', 'red', 'brown'])
    const back = decodeBands(r.colors)
    close(back.ohms, 47000)
  })

  it('6 bands append the temperature-coefficient color', () => {
    const r = encodeResistance({ ohms: 1000, bands: 6, tolerance: 'violet', tcr: 'brown' })
    assert.deepEqual(r.colors, ['brown', 'black', 'black', 'brown', 'violet', 'brown'])
  })

  it('sub-ohm and small values use gold, silver and pink multipliers', () => {
    // Hand: 4.7 = 47 × 10⁻¹ → yellow, violet, gold
    assert.deepEqual(encodeResistance({ ohms: 4.7, bands: 4, tolerance: 'gold' }).colors, [
      'yellow',
      'violet',
      'gold',
      'gold',
    ])
    // Hand: 0.22 = 22 × 10⁻² → red, red, silver
    assert.deepEqual(encodeResistance({ ohms: 0.22, bands: 4, tolerance: 'gold' }).colors.slice(0, 3), [
      'red',
      'red',
      'silver',
    ])
    // Hand: 0.1 with 3 digits = 100 × 10⁻³ → brown, black, black, pink
    assert.deepEqual(encodeResistance({ ohms: 0.1, bands: 5, tolerance: 'brown' }).colors.slice(0, 4), [
      'brown',
      'black',
      'black',
      'pink',
    ])
  })

  it('values below 10 Ω with 4 bands: 1 Ω = 10 × 10⁻¹ → brown-black-gold', () => {
    assert.deepEqual(encodeResistance({ ohms: 1, bands: 4, tolerance: 'gold' }).colors.slice(0, 3), [
      'brown',
      'black',
      'gold',
    ])
  })

  it('rejects values that need more significant digits than the bands allow', () => {
    // 4.75 kΩ needs 3 digits (475 × 10¹): impossible with 4 bands, fine with 5
    const four = encodeResistance({ ohms: 4750, bands: 4, tolerance: 'gold' })
    assert.equal(four.valid, false)
    assert.match(four.error ?? '', /2 cifras/)
    const five = encodeResistance({ ohms: 4750, bands: 5, tolerance: 'brown' })
    assert.equal(five.valid, true)
    assert.deepEqual(five.colors, ['yellow', 'violet', 'green', 'brown', 'brown'])
    assert.equal(five.inE24, false)
    assert.equal(encodeResistance({ ohms: 1234, bands: 5, tolerance: 'brown' }).valid, false)
  })

  it('rejects values outside the multiplier range and invalid input', () => {
    // 4 bands: minimum 10 × 10⁻³ = 0.01 Ω, maximum 99 × 10⁹ Ω
    assert.equal(encodeResistance({ ohms: 0.005, bands: 4, tolerance: 'gold' }).valid, false)
    assert.equal(encodeResistance({ ohms: 0.01, bands: 4, tolerance: 'gold' }).valid, true)
    assert.equal(encodeResistance({ ohms: 99e9, bands: 4, tolerance: 'gold' }).valid, true)
    assert.equal(encodeResistance({ ohms: 100e9, bands: 4, tolerance: 'gold' }).valid, false)
    for (const ohms of [0, -100, Number.NaN, Number.POSITIVE_INFINITY]) {
      const r = encodeResistance({ ohms, bands: 4, tolerance: 'gold' })
      assert.equal(r.valid, false)
      assert.match(r.error ?? '', /mayor que cero/)
      assert.deepEqual(r.colors, [])
    }
    assert.match(
      encodeResistance({ ohms: 100, bands: 4, tolerance: 'black' }).error ?? '',
      /tolerancia/,
    )
    assert.match(
      encodeResistance({ ohms: 100, bands: 6, tolerance: 'brown', tcr: 'gold' }).error ?? '',
      /coeficiente/,
    )
  })

  it('handles floating-point input such as 0.1 + 0.2 kΩ-style values', () => {
    // 330.00000000000006 must be read as 330 Ω → orange-orange-brown
    assert.deepEqual(
      encodeResistance({ ohms: (0.1 + 0.23) * 1000, bands: 4, tolerance: 'gold' }).colors.slice(0, 3),
      ['orange', 'orange', 'brown'],
    )
  })
})

describe('E-series (IEC 60063)', () => {
  it('E12 and E24 have 12 and 24 values per decade', () => {
    assert.deepEqual(E12, [10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82])
    assert.deepEqual(
      E24,
      [10, 11, 12, 13, 15, 16, 18, 20, 22, 24, 27, 30, 33, 36, 39, 43, 47, 51, 56, 62, 68, 75, 82, 91],
    )
    for (const v of E12) assert.ok(E24.includes(v))
  })

  it('membership works in any decade', () => {
    assert.equal(isInESeries(4700, E12), true)
    assert.equal(isInESeries(0.47, E12), true)
    assert.equal(isInESeries(5100, E12), false)
    assert.equal(isInESeries(5100, E24), true)
    assert.equal(isInESeries(1e6, E12), true)
    assert.equal(isInESeries(4750, E24), false)
  })

  it('nearest standard value by ratio, crossing decades', () => {
    assert.equal(nearestESeries(4750, E24), 4700)
    assert.equal(nearestESeries(5000, E12), 4700)
    // Hand: 5100 / 5000 = 1.020 beats 5000 / 4700 = 1.064 (page example)
    assert.equal(nearestESeries(5000, E24), 5100)
    // 95 Ω: 91 (ratio 1.044) is closer than 100 (1.053)
    assert.equal(nearestESeries(95, E24), 91)
    // 96 Ω: 100 (1.0417) is closer than 91 (1.0549) → crosses into the next decade
    assert.equal(nearestESeries(96, E24), 100)
    assert.ok(Number.isNaN(nearestESeries(0, E24)))
  })
})

describe('combineResistors', () => {
  it('100 Ω, 220 Ω, 330 Ω: series 650 Ω, parallel 56.9 Ω', () => {
    // Hand: series 100 + 220 + 330 = 650 Ω
    // parallel: 1/100 = 0.0100000, 1/220 = 0.0045455, 1/330 = 0.0030303
    //   sum = 0.0175758 S → 1 / 0.0175758 = 56.8966 Ω
    const r = combineResistors([100, 220, 330])
    assert.equal(r.valid, true)
    close(r.series, 650)
    close(r.parallel, 56.8966, 1e-4)
    assert.equal(formatOhms(r.parallel), '56,9 Ω')
    assert.equal(r.count, 3)
  })

  it('two equal resistors in parallel give half; product over sum for two', () => {
    close(combineResistors([1000, 1000]).parallel, 500)
    // Hand: 4.7 k ‖ 10 k = 47e6 / 14.7e3 = 3197.279 Ω
    close(combineResistors([4700, 10000]).parallel, 3197.279, 1e-3)
  })

  it('parallel is always below the smallest resistor', () => {
    const r = combineResistors([10, 1e6, 2.2, 470, 33, 5600])
    assert.equal(r.count, 6)
    assert.ok(r.parallel < 2.2)
  })

  it('rejects fewer than 2, more than MAX_RESISTORS, and non-positive values', () => {
    assert.equal(MAX_RESISTORS, 6)
    assert.match(combineResistors([100]).error ?? '', /al menos 2/)
    assert.match(combineResistors([1, 2, 3, 4, 5, 6, 7]).error ?? '', /6/)
    const bad = combineResistors([100, 0, 330])
    assert.equal(bad.valid, false)
    assert.match(bad.error ?? '', /resistencia 2/)
    assert.ok(Number.isNaN(bad.series))
    assert.ok(Number.isNaN(bad.parallel))
    assert.equal(combineResistors([100, Number.NaN]).valid, false)
  })
})

describe('decodeSmd', () => {
  it('3 digits: 103 → 10 × 10³ = 10 kΩ; 471 → 470 Ω; 100 → 10 Ω', () => {
    assert.equal(decodeSmd('103').ohms, 10000)
    assert.equal(decodeSmd('471').ohms, 470)
    assert.equal(decodeSmd('100').ohms, 10)
    assert.equal(decodeSmd('103').kind, '3-digit')
  })

  it('4 digits: 1002 → 100 × 10² = 10 kΩ; 4701 → 4.7 kΩ; 1000 → 100 Ω', () => {
    assert.equal(decodeSmd('1002').ohms, 10000)
    assert.equal(decodeSmd('4701').ohms, 4700)
    assert.equal(decodeSmd('1000').ohms, 100)
    assert.equal(decodeSmd('4701').kind, '4-digit')
  })

  it('R marks the decimal point: 4R7 → 4.7 Ω, R47 → 0.47 Ω, 10R0 → 10 Ω', () => {
    assert.equal(decodeSmd('4R7').ohms, 4.7)
    assert.equal(decodeSmd('r47').ohms, 0.47)
    assert.equal(decodeSmd('10R0').ohms, 10)
    assert.equal(decodeSmd('4R7').kind, 'r-notation')
  })

  it('0, 00, 000 and 0000 are zero-ohm jumpers', () => {
    for (const code of ['0', '00', '000', '0000']) {
      const r = decodeSmd(code)
      assert.equal(r.valid, true)
      assert.equal(r.ohms, 0)
      assert.equal(r.kind, 'jumper')
    }
  })

  it('trims spaces and rejects other formats, including EIA-96 style codes', () => {
    assert.equal(decodeSmd(' 222 ').ohms, 2200)
    for (const code of ['', '12', '12345', '01C', 'ABC', '4R7R', '108', '1009']) {
      const r = decodeSmd(code)
      assert.equal(r.valid, false, code)
      assert.ok((r.error ?? '').length > 0)
      assert.ok(Number.isNaN(r.ohms))
    }
  })
})

describe('range display precision', () => {
  it('formatOhms with 4 decimals keeps a ±0.1 % range distinguishable (999 Ω – 1,001 kΩ)', () => {
    const r = decodeBands(['brown', 'black', 'black', 'brown', 'violet', 'brown'])
    assert.equal(formatOhms(r.min, 4), '999 Ω')
    assert.equal(formatOhms(r.max, 4), '1,001 kΩ')
    assert.equal(formatOhms(r.max), '1 kΩ')
  })

  it('SMD explanation shows the power of ten', () => {
    assert.equal(decodeSmd('103').explanation, '10 × 10³ = 10 × 1.000 = 10 kΩ')
  })
})
