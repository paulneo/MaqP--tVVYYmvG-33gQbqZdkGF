import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  ADA_MAX_PERCENT,
  convertSlope,
  pipeFall,
  rampFromRise,
  rampRiseFromLength,
  slopeFromRiseAndDistance,
} from '../../src/lib/calculators/slope.ts'

// Island defaults = page worked example:
//   desnivel y distancia: 1.5 m over 20 m horizontal
//   conversión: 10 %
//   rampa: 0.60 m at 8 %; inverse: 6 m horizontal at 8 %
//   tubería: 10 m at 2 %
const close = (actual: number, expected: number, tolerance = 0.001) =>
  assert.ok(Math.abs(actual - expected) <= tolerance, `expected ${expected}, got ${actual}`)

describe('slopeFromRiseAndDistance', () => {
  it('horizontal distance: 1.5 m over 20 m is 7.5 %, 4.289°, 1:13.33, 20.056 m inclined', () => {
    // Hand: 1.5 / 20 = 0.075 → 7.5 %
    // atan(0.075) ≈ 0.075 − 0.075³/3 + 0.075⁵/5 = 0.0748599 rad × 57.29578 = 4.2892°
    // 1:n with n = 20 / 1.5 = 13.333
    // √(20² + 1.5²) = √402.25 = 20.0562 m
    const r = slopeFromRiseAndDistance({ rise: 1.5, distance: 20, kind: 'horizontal' })
    assert.equal(r.valid, true)
    assert.equal(r.error, undefined)
    close(r.percent, 7.5)
    close(r.degrees, 4.2892)
    close(r.ratio, 13.3333)
    close(r.slopeLength, 20.0562)
    close(r.run, 20)
    close(r.mmPerMeter, 75)
  })

  it('inclined distance: run = √(L² − h²); 1.5 m over 20 m sloped is 7.521 %, not 7.5 %', () => {
    // Hand: √(400 − 2.25) = √397.75 = 19.94367 m; 1.5 / 19.94367 = 0.0752118 → 7.521 %
    // Dividing by the sloped length gives 1.5 / 20 = 7.5 % (sin θ, the common mistake)
    const r = slopeFromRiseAndDistance({ rise: 1.5, distance: 20, kind: 'inclined' })
    assert.equal(r.valid, true)
    close(r.run, 19.94367)
    close(r.percent, 7.52118)
    close(r.slopeLength, 20, 1e-9)
    close(r.riseOverSlopeLengthPercent, 7.5, 1e-9)
  })

  it('the sloped-length mistake grows with the slope: 50 % true reads as 44.72 %, 100 % as 70.71 %', () => {
    // Hand: rise 1, run 2 → L = √5 = 2.23607, 1 / 2.23607 = 0.44721 → 44.72 %
    close(slopeFromRiseAndDistance({ rise: 1, distance: 2, kind: 'horizontal' }).riseOverSlopeLengthPercent, 44.721)
    // Hand: rise 1, run 1 → L = √2, 1 / √2 = 0.70711 → 70.71 %
    close(slopeFromRiseAndDistance({ rise: 1, distance: 1, kind: 'horizontal' }).riseOverSlopeLengthPercent, 70.711)
    // Hand: 1:12 → p = 0.083333, p / √(1 + p²) = 0.083333 / 1.0034662 = 0.0830455 → 8.305 %
    close(slopeFromRiseAndDistance({ rise: 1, distance: 12, kind: 'horizontal' }).riseOverSlopeLengthPercent, 8.3046)
  })

  it('round-trips: the inclined length it returns gives back the same slope', () => {
    const h = slopeFromRiseAndDistance({ rise: 0.85, distance: 9.3, kind: 'horizontal' })
    const i = slopeFromRiseAndDistance({ rise: 0.85, distance: h.slopeLength, kind: 'inclined' })
    close(i.run, 9.3, 1e-9)
    close(i.percent, h.percent, 1e-9)
  })

  it('rejects invalid input with a message and NaN results', () => {
    const cases: [Parameters<typeof slopeFromRiseAndDistance>[0], RegExp][] = [
      [{ rise: 0, distance: 20, kind: 'horizontal' }, /desnivel/],
      [{ rise: -1, distance: 20, kind: 'horizontal' }, /desnivel/],
      [{ rise: Number.NaN, distance: 20, kind: 'horizontal' }, /desnivel/],
      [{ rise: 1.5, distance: 0, kind: 'horizontal' }, /distancia/],
      [{ rise: 1.5, distance: Number.POSITIVE_INFINITY, kind: 'horizontal' }, /distancia/],
      [{ rise: 20, distance: 20, kind: 'inclined' }, /menor que el largo inclinado/],
      [{ rise: 25, distance: 20, kind: 'inclined' }, /menor que el largo inclinado/],
    ]
    for (const [input, message] of cases) {
      const r = slopeFromRiseAndDistance(input)
      assert.equal(r.valid, false)
      assert.match(r.error ?? '', message)
      assert.ok(Number.isNaN(r.percent))
      assert.ok(Number.isNaN(r.run))
    }
  })
})

describe('convertSlope', () => {
  it('percent: 10 % is 5.711° and 1:10', () => {
    // Hand: atan(0.1) ≈ 0.1 − 0.000333 + 0.000002 = 0.0996687 rad × 57.29578 = 5.7106°
    const r = convertSlope({ value: 10, unit: 'percent' })
    assert.equal(r.valid, true)
    close(r.degrees, 5.7106)
    close(r.ratio, 10)
    close(r.mmPerMeter, 100)
  })

  it('100 % is 45°, not 90°', () => {
    const r = convertSlope({ value: 100, unit: 'percent' })
    close(r.degrees, 45, 1e-9)
    close(r.ratio, 1, 1e-9)
  })

  it('degrees: 30° is 57.735 % (tan 30° = 1/√3) and 1:1.732', () => {
    const r = convertSlope({ value: 30, unit: 'degrees' })
    close(r.percent, 57.735)
    close(r.ratio, 1.7321)
  })

  it('ratio: 1:12 is 8.333 % and 4.764°', () => {
    // Hand: 1/12 = 0.083333; atan ≈ 0.083333 − 0.0001929 + 0.0000008 = 0.0831412 rad × 57.29578 = 4.7636°
    const r = convertSlope({ value: 12, unit: 'ratio' })
    close(r.percent, 8.3333)
    close(r.degrees, 4.7636)
    close(r.percent, ADA_MAX_PERCENT, 1e-9)
  })

  it('round-trips % → ° → 1:n → %', () => {
    for (const p of [0.5, 2, 8, 33.3, 150]) {
      const deg = convertSlope({ value: p, unit: 'percent' }).degrees
      const n = convertSlope({ value: deg, unit: 'degrees' }).ratio
      close(convertSlope({ value: n, unit: 'ratio' }).percent, p, 1e-9)
    }
  })

  it('rejects zero, negative, non-numeric and angles of 90° or more', () => {
    for (const bad of [
      { value: 0, unit: 'percent' as const },
      { value: -5, unit: 'percent' as const },
      { value: Number.NaN, unit: 'ratio' as const },
      { value: 0, unit: 'ratio' as const },
      { value: 90, unit: 'degrees' as const },
      { value: 120, unit: 'degrees' as const },
    ]) {
      const r = convertSlope(bad)
      assert.equal(r.valid, false)
      assert.ok(r.error && r.error.length > 0)
      assert.ok(Number.isNaN(r.degrees))
    }
    assert.match(convertSlope({ value: 90, unit: 'degrees' }).error ?? '', /menor que 90°/)
  })
})

describe('rampFromRise', () => {
  it('0.60 m at 8 %: 7.50 m horizontal, 7.524 m inclined, 4.574°, within ADA 1:12, one run', () => {
    // Hand: 0.60 / 0.08 = 7.5 m; √(7.5² + 0.6²) = √56.61 = 7.52396 m
    // atan(0.08) ≈ 0.08 − 0.0001707 + 0.0000007 = 0.0798300 rad × 57.29578 = 4.5739°
    // ADA minimum at 1:12: 0.60 × 12 = 7.20 m; 0.60 m ≤ 0.76 m → 1 run
    const r = rampFromRise({ rise: 0.6, percent: 8 })
    assert.equal(r.valid, true)
    close(r.run, 7.5)
    close(r.slopeLength, 7.52396)
    close(r.degrees, 4.5739)
    close(r.ratio, 12.5)
    close(r.adaMinRun, 7.2)
    assert.equal(r.exceedsAda, false)
    assert.equal(r.adaRuns, 1)
  })

  it('flags slopes steeper than 1:12 and counts ADA runs of 760 mm max', () => {
    assert.equal(rampFromRise({ rise: 0.6, percent: 10 }).exceedsAda, true)
    assert.equal(rampFromRise({ rise: 0.6, percent: 100 / 12 }).exceedsAda, false)
    assert.equal(rampFromRise({ rise: 0.6, percent: 8.33 }).exceedsAda, false)
    assert.equal(rampFromRise({ rise: 0.76, percent: 8 }).adaRuns, 1)
    assert.equal(rampFromRise({ rise: 1.0, percent: 8 }).adaRuns, 2)
    assert.equal(rampFromRise({ rise: 1.52, percent: 8 }).adaRuns, 2)
    assert.equal(rampFromRise({ rise: 1.53, percent: 8 }).adaRuns, 3)
  })

  it('rejects zero or negative height and slope', () => {
    for (const bad of [
      { rise: 0, percent: 8 },
      { rise: -0.6, percent: 8 },
      { rise: 0.6, percent: 0 },
      { rise: 0.6, percent: Number.NaN },
    ]) {
      const r = rampFromRise(bad)
      assert.equal(r.valid, false)
      assert.ok(r.error && r.error.length > 0)
      assert.ok(Number.isNaN(r.run))
    }
  })
})

describe('rampRiseFromLength', () => {
  it('6 m horizontal at 8 % climbs 0.48 m (6.019 m inclined)', () => {
    // Hand: 6 × 0.08 = 0.48 m; √(36 + 0.2304) = √36.2304 = 6.01917 m
    const r = rampRiseFromLength({ length: 6, kind: 'horizontal', percent: 8 })
    assert.equal(r.valid, true)
    close(r.rise, 0.48)
    close(r.slopeLength, 6.01917)
  })

  it('6 m along the ramp at 8 % climbs 0.4785 m (run 5.981 m)', () => {
    // Hand: run = 6 / √1.0064 = 6 / 1.0031949 = 5.98089 m; rise = 5.98089 × 0.08 = 0.47847 m
    const r = rampRiseFromLength({ length: 6, kind: 'inclined', percent: 8 })
    close(r.run, 5.98089)
    close(r.rise, 0.47847)
    close(r.slopeLength, 6, 1e-9)
  })

  it('round-trips with rampFromRise', () => {
    const up = rampRiseFromLength({ length: 9, kind: 'inclined', percent: 6 })
    const back = rampFromRise({ rise: up.rise, percent: 6 })
    close(back.slopeLength, 9, 1e-9)
  })

  it('rejects zero length and zero slope', () => {
    assert.match(rampRiseFromLength({ length: 0, kind: 'horizontal', percent: 8 }).error ?? '', /largo/)
    assert.equal(rampRiseFromLength({ length: 6, kind: 'horizontal', percent: -1 }).valid, false)
  })
})

describe('pipeFall', () => {
  it('10 m at 2 % falls 20 cm (20 mm/m, 1:50, 1.146°)', () => {
    // Hand: 10 m × 0.02 = 0.20 m = 20 cm; 0.02 × 1000 = 20 mm/m; 1/0.02 = 50
    // atan(0.02) ≈ 0.02 − 0.0000027 = 0.0199973 rad × 57.29578 = 1.1458°
    const r = pipeFall({ length: 10, percent: 2 })
    assert.equal(r.valid, true)
    close(r.dropCm, 20)
    close(r.mmPerMeter, 20)
    close(r.cmPerMeter, 2)
    close(r.ratio, 50)
    close(r.degrees, 1.1458)
  })

  it('1/4 in per foot is 2.083 %', () => {
    // Hand: 0.25 / 12 = 0.020833 → 2.083 %; over 10 m: 20.83 cm
    close(pipeFall({ length: 10, percent: (0.25 / 12) * 100 }).dropCm, 20.833)
  })

  it('rejects zero length and zero slope', () => {
    for (const bad of [
      { length: 0, percent: 2 },
      { length: 10, percent: 0 },
      { length: Number.NaN, percent: 2 },
    ]) {
      const r = pipeFall(bad)
      assert.equal(r.valid, false)
      assert.ok(r.error && r.error.length > 0)
      assert.ok(Number.isNaN(r.dropCm))
    }
  })
})
