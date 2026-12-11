import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  compareTires,
  computeTire,
  loadIndexToKg,
  speedSymbolToKmh,
  type TireComparisonInput,
} from '../../src/lib/calculators/tire-size.ts'

// Calculator defaults = page worked example:
//   "Medida" tab: 205/55 R16 91V
//   "Comparar" tab: original 205/55 R16, nueva 215/60 R16, velocímetro 80 km/h
const DEFAULT_SIZE = '205/55 R16 91V'
const base: TireComparisonInput = {
  original: '205/55 R16',
  replacement: '215/60 R16',
  indicatedSpeed: 80,
}

const close = (actual: number, expected: number, tolerance = 0.01) =>
  assert.ok(Math.abs(actual - expected) <= tolerance, `expected ${expected}, got ${actual}`)

describe('computeTire: metric sizes', () => {
  it('sidewall H = W × A / 100: 205 × 55 / 100 = 112.75 mm', () => {
    const r = computeTire(DEFAULT_SIZE)
    assert.equal(r.valid, true)
    assert.equal(r.notation, 'metric')
    assert.equal(r.label, '205/55 R16')
    close(r.widthMm, 205)
    close(r.aspectRatio, 55)
    close(r.rimIn, 16)
    close(r.sidewallMm, 112.75)
  })

  it('diameter Do = D × 25.4 + 2H: 16 × 25.4 + 2 × 112.75 = 406.4 + 225.5 = 631.9 mm = 24.88 in', () => {
    const r = computeTire(DEFAULT_SIZE)
    close(r.rimMm, 406.4)
    close(r.diameterMm, 631.9)
    // 631.9 / 25.4 = 24.8780
    close(r.diameterIn, 24.878, 0.001)
  })

  it('circumference C = π × Do = 1985.17 mm and 1 000 000 / 1985.17 = 503.7 revolutions per km', () => {
    const r = computeTire(DEFAULT_SIZE)
    // 3.14159265 × 631.9 = 1985.172
    close(r.circumferenceMm, 1985.17)
    // 1 000 000 / 1985.172 = 503.735
    close(r.revsPerKm, 503.73)
  })

  it('second metric size: 215/60 R16 gives H = 129 mm, Do = 664.4 mm (26.16 in), 479.1 rev/km', () => {
    const r = computeTire('215/60 R16')
    close(r.sidewallMm, 129)
    close(r.diameterMm, 664.4)
    // 664.4 / 25.4 = 26.157
    close(r.diameterIn, 26.157, 0.001)
    // 1 000 000 / (π × 664.4 = 2087.27) = 479.09
    close(r.revsPerKm, 479.09)
  })

  it('accepts the usual ways of typing the same size', () => {
    for (const text of ['205/55R16', '205/55 r16', ' 205 / 55 R 16 ', '205/55/16', 'P205/55R16', '205/55 16']) {
      const r = computeTire(text)
      assert.equal(r.valid, true, text)
      close(r.diameterMm, 631.9)
    }
  })

  it('motorcycle sizes: ZR radial and bias "-" notation', () => {
    // 120/70 ZR17: H = 84 mm, Do = 431.8 + 168 = 599.8 mm
    const front = computeTire('120/70 ZR17 M/C (58W)')
    assert.equal(front.valid, true)
    assert.equal(front.label, '120/70 ZR17')
    assert.equal(front.zr, true)
    close(front.diameterMm, 599.8)
    // 110/90-18: H = 99 mm, Do = 457.2 + 198 = 655.2 mm
    const bias = computeTire('110/90-18 61P')
    assert.equal(bias.label, '110/90-18')
    close(bias.diameterMm, 655.2)
    assert.equal(bias.loadIndex, 61)
    assert.equal(bias.loadKg, 257)
    assert.equal(bias.speedKmh, 150)
  })

  it('accepts half-inch rims and the C suffix of van tires, with a single/dual load index', () => {
    // 295/80 R22.5: H = 236 mm, Do = 571.5 + 472 = 1043.5 mm
    close(computeTire('295/80 R22.5 152/148M').diameterMm, 1043.5)
    const van = computeTire('195/75 R16C 107/105R')
    assert.equal(van.valid, true)
    // H = 146.25, Do = 406.4 + 292.5 = 698.9 mm
    close(van.diameterMm, 698.9)
    assert.equal(van.loadIndex, 107)
    assert.equal(van.loadIndexDual, 105)
    assert.equal(van.loadKg, 975)
    assert.equal(van.loadKgDual, 925)
    assert.equal(van.speedKmh, 170)
  })
})

describe('computeTire: flotation (inch) sizes', () => {
  it('31x10.50 R15: Do = 31 in = 787.4 mm, H = (31 − 15) / 2 = 8 in = 203.2 mm, W = 266.7 mm', () => {
    const r = computeTire('31x10.50R15LT 109Q')
    assert.equal(r.valid, true)
    assert.equal(r.notation, 'flotation')
    assert.equal(r.label, '31x10.50 R15')
    close(r.diameterMm, 787.4)
    close(r.diameterIn, 31, 1e-9)
    close(r.sidewallMm, 203.2)
    close(r.widthMm, 266.7)
    // derived series: 203.2 / 266.7 × 100 = 76.19 %
    close(r.aspectRatio, 76.19)
    assert.equal(r.loadKg, 1030)
    assert.equal(r.speedKmh, 160)
  })

  it('accepts a decimal comma: 33x12,50 R20', () => {
    const r = computeTire('33x12,50 R20')
    assert.equal(r.valid, true)
    close(r.diameterMm, 33 * 25.4)
  })
})

describe('service description decoder', () => {
  it('default 91V: 615 kg per tire and 240 km/h', () => {
    const r = computeTire(DEFAULT_SIZE)
    assert.equal(r.loadIndex, 91)
    assert.equal(r.loadKg, 615)
    assert.equal(r.speedSymbol, 'V')
    assert.equal(r.speedKmh, 240)
    assert.equal(r.speedAbove, false)
  })

  it('load index table spot checks (ISO 4000-1 / ETRTO)', () => {
    const known: Array<[number, number]> = [
      [50, 190],
      [60, 250],
      [75, 387],
      [82, 475],
      [91, 615],
      [94, 670],
      [99, 775],
      [100, 800],
      [109, 1030],
      [115, 1215],
      [120, 1400],
      [140, 2500],
      [150, 3350],
    ]
    for (const [index, kg] of known) assert.equal(loadIndexToKg(index), kg, `LI ${index}`)
    // The table repeats ×10 every 80 indexes: LI n + 80 = 10 × LI n (60 → 140, 70 → 150).
    for (let n = 50; n <= 70; n++) {
      const ratio = loadIndexToKg(n + 80) / loadIndexToKg(n)
      assert.ok(Math.abs(ratio - 10) < 0.05, `LI ${n} → ${n + 80}`)
    }
    // Strictly increasing
    for (let n = 51; n <= 150; n++) assert.ok(loadIndexToKg(n) > loadIndexToKg(n - 1))
    assert.ok(Number.isNaN(loadIndexToKg(49)))
    assert.ok(Number.isNaN(loadIndexToKg(151)))
    assert.ok(Number.isNaN(loadIndexToKg(91.5)))
  })

  it('speed symbol spot checks', () => {
    const known: Array<[string, number]> = [
      ['L', 120],
      ['N', 140],
      ['P', 150],
      ['Q', 160],
      ['R', 170],
      ['S', 180],
      ['T', 190],
      ['U', 200],
      ['H', 210],
      ['V', 240],
      ['W', 270],
      ['Y', 300],
      ['h', 210],
    ]
    for (const [symbol, kmh] of known) assert.equal(speedSymbolToKmh(symbol), kmh, symbol)
    assert.ok(Number.isNaN(speedSymbolToKmh('I')))
    assert.ok(Number.isNaN(speedSymbolToKmh('Z')))
  })

  it('ZR and "(Y)" mark tires rated above the listed speed', () => {
    const r = computeTire('275/35 ZR19 (100Y)')
    assert.equal(r.zr, true)
    assert.equal(r.loadKg, 800)
    assert.equal(r.speedKmh, 300)
    assert.equal(r.speedAbove, true)
    const plain = computeTire('225/45 R17 94W XL')
    assert.equal(plain.loadKg, 670)
    assert.equal(plain.speedKmh, 270)
    assert.equal(plain.speedAbove, false)
  })

  it('no service description: decoder fields stay empty', () => {
    const r = computeTire('205/55 R16')
    assert.equal(r.loadIndex, null)
    assert.equal(r.speedSymbol, null)
    assert.ok(Number.isNaN(r.loadKg))
    assert.ok(Number.isNaN(r.speedKmh))
  })
})

describe('computeTire validation', () => {
  it('rejects empty and unreadable text with a Spanish message', () => {
    for (const text of ['', '   ', 'abc', '205/55', '3.00-18', '205-55 R16']) {
      const r = computeTire(text)
      assert.equal(r.valid, false, text)
      assert.ok(r.error && r.error.length > 10)
      assert.ok(Number.isNaN(r.diameterMm))
    }
  })

  it('rejects out-of-range width, series and rim, naming the faulty part', () => {
    assert.match(computeTire('55/205 R16').error ?? '', /ancho/)
    assert.match(computeTire('205/15 R16').error ?? '', /serie/)
    assert.match(computeTire('205/55 R40').error ?? '', /rin/)
    assert.match(computeTire('15x10.50 R15').error ?? '', /diámetro total/)
    assert.match(computeTire('31x30 R15').error ?? '', /ancho/)
    assert.match(computeTire('24x10 R22').error ?? '', /mayor que el del rin/)
    for (const text of ['55/205 R16', '205/15 R16', '205/55 R40', '24x10 R22']) {
      assert.ok(Number.isNaN(computeTire(text).revsPerKm))
    }
  })
})

describe('compareTires', () => {
  it('default example: 215/60 R16 vs 205/55 R16 is 32.5 mm (+5.14 %) taller', () => {
    const r = compareTires(base)
    assert.equal(r.valid, true)
    // 664.4 − 631.9 = 32.5 mm; 32.5 / 631.9 = 5.1432 %
    close(r.diameterDiffMm, 32.5)
    close(r.diameterDiffPercent, 5.143, 0.001)
    close(r.sidewallDiffMm, 16.25)
    close(r.widthDiffMm, 10)
    close(r.rimDiffIn, 0)
    close(r.rideHeightChangeMm, 16.25)
    assert.equal(r.withinGuide, false)
  })

  it('speedometer: shows 100 → real 100 × 664.4 / 631.9 = 105.14 km/h; shows 80 → 84.11 km/h', () => {
    const r = compareTires(base)
    close(r.realSpeedAt100, 105.143, 0.001)
    // 80 × 1.051432 = 84.115
    close(r.realSpeedAtIndicated, 84.115, 0.001)
  })

  it('odometer: 100 km shown = 105.14 km driven, error +5.14 km per 100 km', () => {
    const r = compareTires(base)
    close(r.realDistancePer100, 105.143, 0.001)
    close(r.distanceErrorPer100, 5.143, 0.001)
  })

  it('plus-one fitment 225/45 R17 stays within the ±3 % rule of thumb (+2.4 mm, +0.38 %)', () => {
    const r = compareTires({ ...base, replacement: '225/45 R17' })
    // H = 101.25, Do = 431.8 + 202.5 = 634.3 mm; 2.4 / 631.9 = 0.3798 %
    close(r.diameterDiffMm, 2.4)
    close(r.diameterDiffPercent, 0.38, 0.001)
    close(r.sidewallDiffMm, -11.5)
    close(r.rimDiffIn, 1)
    assert.equal(r.withinGuide, true)
  })

  it('a smaller tire makes the speedometer read high: 195/50 R16 vs 205/55 R16', () => {
    // H = 97.5, Do = 406.4 + 195 = 601.4 mm; ratio 601.4 / 631.9 = 0.95173
    const r = compareTires({ ...base, replacement: '195/50 R16', indicatedSpeed: 100 })
    close(r.diameterDiffPercent, -4.827, 0.001)
    close(r.realSpeedAt100, 95.173, 0.001)
    close(r.realSpeedAtIndicated, 95.173, 0.001)
    close(r.distanceErrorPer100, -4.827, 0.001)
    assert.equal(r.withinGuide, false)
  })

  it('metric vs flotation: 265/75 R16 vs 31x10.50 R15', () => {
    // 265/75 R16: H = 198.75, Do = 406.4 + 397.5 = 803.9 mm; 31x10.50: 787.4 mm
    const r = compareTires({ original: '265/75 R16', replacement: '31x10.50 R15', indicatedSpeed: 100 })
    close(r.diameterDiffMm, -16.5)
    // −16.5 / 803.9 = −2.0525 %
    close(r.diameterDiffPercent, -2.0525, 0.001)
    assert.equal(r.withinGuide, true)
  })

  it('same size gives zero difference and the speedometer is unchanged', () => {
    const r = compareTires({ ...base, replacement: '205/55R16' })
    close(r.diameterDiffMm, 0, 1e-9)
    close(r.realSpeedAtIndicated, 80, 1e-9)
  })

  it('flags invalid input, says which field is wrong and returns NaN results', () => {
    const cases: Array<[TireComparisonInput, RegExp]> = [
      [{ ...base, original: 'xx' }, /^Medida original/],
      [{ ...base, replacement: '205/55 R60' }, /^Medida nueva/],
      [{ ...base, indicatedSpeed: 0 }, /velocímetro/],
      [{ ...base, indicatedSpeed: -50 }, /velocímetro/],
      [{ ...base, indicatedSpeed: 500 }, /velocímetro/],
      [{ ...base, indicatedSpeed: Number.NaN }, /velocímetro/],
    ]
    for (const [input, message] of cases) {
      const r = compareTires(input)
      assert.equal(r.valid, false)
      assert.match(r.error ?? '', message)
      assert.ok(Number.isNaN(r.realSpeedAt100))
      assert.ok(Number.isNaN(r.diameterDiffPercent))
    }
  })
})
