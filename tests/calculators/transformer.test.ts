import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  fullLoadCurrent,
  nextStandardRating,
  SINGLE_PHASE_RATINGS_KVA,
  sizeTransformer,
  standardRatings,
  sumLoads,
  THREE_PHASE_RATINGS_KVA,
  transformerCurrents,
  turnsRatio,
  type CurrentsInput,
  type SizingInput,
} from '../../src/lib/calculators/transformer.ts'

// Island defaults = page worked example:
//   sizing: three-phase, 60 kW, PF 0.9, demand factor 0.8, reserve 25 %, secondary 220 V
//   currents: 75 kVA three-phase, 13 200 V / 220 V, delta-wye (Dyn)
//   turns: Np 1000, Ns 50, Vp 13 200 V, Ip 2 A
const close = (actual: number, expected: number, tolerance = 0.001) =>
  assert.ok(Math.abs(actual - expected) <= tolerance, `expected ${expected}, got ${actual}`)

const sizingBase: SizingInput = {
  phases: 'three',
  loadKw: 60,
  powerFactor: 0.9,
  demandFactor: 0.8,
  reservePercent: 25,
  secondaryVoltage: 220,
}

const currentsBase: CurrentsInput = {
  phases: 'three',
  kva: 75,
  primaryVoltage: 13200,
  secondaryVoltage: 220,
  connection: 'delta-wye',
}

describe('standard kVA ratings (IEEE C57.12.00 preferred series)', () => {
  it('lists the single-phase and three-phase series in ascending order', () => {
    assert.deepEqual(
      [...SINGLE_PHASE_RATINGS_KVA],
      [10, 15, 25, 37.5, 50, 75, 100, 167, 250, 333, 500],
    )
    assert.deepEqual(
      [...THREE_PHASE_RATINGS_KVA],
      [15, 30, 45, 75, 112.5, 150, 225, 300, 500, 750, 1000, 1500, 2000, 2500],
    )
    assert.equal(standardRatings('single'), SINGLE_PHASE_RATINGS_KVA)
    assert.equal(standardRatings('three'), THREE_PHASE_RATINGS_KVA)
  })

  it('picks the smallest rating not below the required kVA', () => {
    // 66.67 → 75 (45 < 66.67 ≤ 75); 100 → 112.5 (three-phase has no 100 kVA)
    assert.equal(nextStandardRating(66.67, 'three'), 75)
    assert.equal(nextStandardRating(100, 'three'), 112.5)
    // single-phase: 10.67 → 15; 100 → 100 (exact match is accepted); 101 → 167
    assert.equal(nextStandardRating(10.67, 'single'), 15)
    assert.equal(nextStandardRating(100, 'single'), 100)
    assert.equal(nextStandardRating(101, 'single'), 167)
    // below the smallest rating → smallest rating
    assert.equal(nextStandardRating(3, 'three'), 15)
    assert.equal(nextStandardRating(3, 'single'), 10)
  })

  it('ignores floating-point noise just above a rating', () => {
    assert.equal(nextStandardRating(75 + 1e-12, 'three'), 75)
  })

  it('returns null above the largest rating of the series', () => {
    assert.equal(nextStandardRating(2501, 'three'), null)
    assert.equal(nextStandardRating(501, 'single'), null)
  })

  it('returns null for invalid input', () => {
    assert.equal(nextStandardRating(0, 'three'), null)
    assert.equal(nextStandardRating(-5, 'three'), null)
    assert.equal(nextStandardRating(Number.NaN, 'three'), null)
    assert.equal(nextStandardRating(Number.POSITIVE_INFINITY, 'single'), null)
  })
})

describe('fullLoadCurrent', () => {
  it('three-phase: I = kVA × 1000 / (√3 × V_LL)', () => {
    // 75 kVA at 13 200 V: √3 × 13 200 = 1.7320508 × 13 200 = 22 863.07 → 75 000 / 22 863.07 = 3.2804 A
    close(fullLoadCurrent(75, 13200, 'three'), 3.2804)
    // 75 kVA at 220 V: √3 × 220 = 381.051 → 75 000 / 381.051 = 196.824 A
    close(fullLoadCurrent(75, 220, 'three'), 196.824)
  })

  it('single-phase: I = kVA × 1000 / V', () => {
    // 25 kVA at 240 V: 25 000 / 240 = 104.1667 A; at 13 200 V: 25 000 / 13 200 = 1.8939 A
    close(fullLoadCurrent(25, 240, 'single'), 104.1667)
    close(fullLoadCurrent(25, 13200, 'single'), 1.8939)
  })

  it('returns NaN for invalid input', () => {
    assert.ok(Number.isNaN(fullLoadCurrent(0, 220, 'three')))
    assert.ok(Number.isNaN(fullLoadCurrent(75, 0, 'three')))
    assert.ok(Number.isNaN(fullLoadCurrent(75, -220, 'single')))
    assert.ok(Number.isNaN(fullLoadCurrent(Number.NaN, 220, 'single')))
  })
})

describe('sumLoads', () => {
  it('adds power × quantity of every row', () => {
    // 5 kW × 4 + 15 kW × 2 + 10 kW × 1 = 20 + 30 + 10 = 60 kW
    const r = sumLoads([
      { kw: 5, quantity: 4 },
      { kw: 15, quantity: 2 },
      { kw: 10, quantity: 1 },
    ])
    assert.equal(r.valid, true)
    assert.equal(r.error, undefined)
    close(r.totalKw, 60)
  })

  it('accepts rows with zero power or zero quantity as long as the total is positive', () => {
    const r = sumLoads([
      { kw: 0, quantity: 3 },
      { kw: 7.5, quantity: 0 },
      { kw: 2.2, quantity: 5 },
    ])
    assert.equal(r.valid, true)
    close(r.totalKw, 11)
  })

  it('rejects an empty list, a zero total and invalid rows, naming the row', () => {
    assert.equal(sumLoads([]).valid, false)
    assert.equal(sumLoads([{ kw: 0, quantity: 1 }]).valid, false)
    const negative = sumLoads([
      { kw: 5, quantity: 1 },
      { kw: -2, quantity: 1 },
    ])
    assert.equal(negative.valid, false)
    assert.match(negative.error ?? '', /2/)
    assert.ok(Number.isNaN(negative.totalKw))
    assert.equal(sumLoads([{ kw: Number.NaN, quantity: 1 }]).valid, false)
    assert.equal(sumLoads([{ kw: 5, quantity: 1.5 }]).valid, false)
    assert.equal(sumLoads([{ kw: 5, quantity: -1 }]).valid, false)
  })
})

describe('sizeTransformer', () => {
  it('hand check: 60 kW, PF 0.9, demand 0.8, reserve 25 % → 66.7 kVA → 75 kVA', () => {
    // Demand: 60 × 0.8 = 48 kW
    // Apparent: 48 / 0.9 = 53.333 kVA
    // With reserve: 53.333 × 1.25 = 66.667 kVA → next three-phase rating 75 kVA
    // Loading: 66.667 / 75 = 88.89 %
    // Secondary current at 75 kVA, 220 V: 75 000 / (√3 × 220) = 196.824 A
    // Current of the required 66.667 kVA: 66 666.7 / 381.051 = 174.955 A
    const r = sizeTransformer(sizingBase)
    assert.equal(r.valid, true)
    assert.equal(r.error, undefined)
    close(r.demandKw, 48)
    close(r.apparentKva, 53.3333)
    close(r.requiredKva, 66.6667)
    assert.equal(r.standardKva, 75)
    assert.equal(r.exceedsSeries, false)
    close(r.loadingPercent, 88.8889)
    close(r.standardSecondaryCurrent, 196.824)
    close(r.requiredSecondaryCurrent, 174.955)
  })

  it('single-phase: 8 kW, PF 0.9, demand 1, reserve 20 % → 10.67 kVA → 15 kVA', () => {
    // 8 × 1 / 0.9 = 8.8889 kVA × 1.20 = 10.6667 kVA → 15 kVA (10 < 10.67 ≤ 15)
    // Secondary current at 15 kVA, 240 V: 15 000 / 240 = 62.5 A
    const r = sizeTransformer({
      phases: 'single',
      loadKw: 8,
      powerFactor: 0.9,
      demandFactor: 1,
      reservePercent: 20,
      secondaryVoltage: 240,
    })
    assert.equal(r.valid, true)
    close(r.requiredKva, 10.6667)
    assert.equal(r.standardKva, 15)
    close(r.standardSecondaryCurrent, 62.5)
  })

  it('reserve 0 % and a load that lands exactly on a rating keeps that rating', () => {
    // 67.5 kW / 0.9 = 75 kVA exactly → 75 kVA, loading 100 %
    const r = sizeTransformer({ ...sizingBase, loadKw: 67.5, demandFactor: 1, reservePercent: 0 })
    close(r.requiredKva, 75)
    assert.equal(r.standardKva, 75)
    close(r.loadingPercent, 100)
  })

  it('a load above the largest rating is valid but has no standard rating', () => {
    // 2400 kW / 0.9 × 1.25 = 3333.3 kVA > 2500 kVA
    const r = sizeTransformer({ ...sizingBase, loadKw: 2400, demandFactor: 1 })
    assert.equal(r.valid, true)
    close(r.requiredKva, 3333.3333)
    assert.equal(r.standardKva, null)
    assert.equal(r.exceedsSeries, true)
    assert.ok(Number.isNaN(r.loadingPercent))
    assert.ok(Number.isNaN(r.standardSecondaryCurrent))
    close(r.requiredSecondaryCurrent, 3333333.33 / (Math.sqrt(3) * 220), 0.01)
  })

  it('rejects invalid input with a message', () => {
    const bad: Partial<SizingInput>[] = [
      { loadKw: 0 },
      { loadKw: -10 },
      { loadKw: Number.NaN },
      { powerFactor: 0 },
      { powerFactor: 1.2 },
      { demandFactor: 0 },
      { demandFactor: 1.1 },
      { reservePercent: -5 },
      { reservePercent: 150 },
      { reservePercent: Number.NaN },
      { secondaryVoltage: 0 },
      { phases: 'two' as never },
    ]
    for (const patch of bad) {
      const r = sizeTransformer({ ...sizingBase, ...patch })
      assert.equal(r.valid, false, JSON.stringify(patch))
      assert.ok(r.error && r.error.length > 0)
      assert.ok(Number.isNaN(r.requiredKva))
      assert.equal(r.standardKva, null)
    }
  })
})

describe('transformerCurrents', () => {
  it('hand check: 75 kVA three-phase 13 200 V / 220 V → 3.28 A and 196.8 A, Dyn', () => {
    // Ip = 75 000 / (√3 × 13 200) = 3.2804 A; Is = 75 000 / (√3 × 220) = 196.824 A
    // Voltage ratio a = 13 200 / 220 = 60
    // Delta primary winding sees 13 200 V; wye secondary winding sees 220 / √3 = 127.017 V
    // Turns ratio Np/Ns = 13 200 / 127.017 = 103.923
    const r = transformerCurrents(currentsBase)
    assert.equal(r.valid, true)
    assert.equal(r.error, undefined)
    close(r.primaryCurrent, 3.2804)
    close(r.secondaryCurrent, 196.824)
    close(r.voltageRatio, 60)
    close(r.primaryWindingVoltage, 13200)
    close(r.secondaryWindingVoltage, 127.017)
    close(r.turnsRatio, 103.923)
    assert.equal(r.stepUp, false)
  })

  it('turns ratio follows the winding connection', () => {
    // Y-Y: (13 200/√3) / (220/√3) = 60; Δ-Δ: 13 200 / 220 = 60
    // Y-Δ: 7621.02 / 220 = 34.641
    close(transformerCurrents({ ...currentsBase, connection: 'wye-wye' }).turnsRatio, 60)
    close(transformerCurrents({ ...currentsBase, connection: 'delta-delta' }).turnsRatio, 60)
    close(transformerCurrents({ ...currentsBase, connection: 'wye-delta' }).turnsRatio, 34.641)
    // the line currents do not depend on the connection
    close(transformerCurrents({ ...currentsBase, connection: 'wye-delta' }).primaryCurrent, 3.2804)
  })

  it('single-phase 25 kVA 13 200 V / 240 V → 1.894 A and 104.17 A, a = 55', () => {
    // Ip = 25 000 / 13 200 = 1.8939 A; Is = 25 000 / 240 = 104.1667 A; a = 13 200 / 240 = 55
    const r = transformerCurrents({
      phases: 'single',
      kva: 25,
      primaryVoltage: 13200,
      secondaryVoltage: 240,
      connection: 'delta-wye',
    })
    assert.equal(r.valid, true)
    close(r.primaryCurrent, 1.8939)
    close(r.secondaryCurrent, 104.1667)
    close(r.voltageRatio, 55)
    // single-phase: connection ignored, turns ratio = voltage ratio
    close(r.turnsRatio, 55)
    close(r.secondaryWindingVoltage, 240)
  })

  it('step-up transformer: 500 kVA 480 V → 13 200 V', () => {
    // Ip = 500 000 / (√3 × 480) = 601.407 A; Is = 500 000 / (√3 × 13 200) = 21.869 A
    // a = 480 / 13 200 = 0.03636
    const r = transformerCurrents({
      phases: 'three',
      kva: 500,
      primaryVoltage: 480,
      secondaryVoltage: 13200,
      connection: 'delta-delta',
    })
    assert.equal(r.stepUp, true)
    close(r.primaryCurrent, 601.407)
    close(r.secondaryCurrent, 21.869)
    close(r.voltageRatio, 0.03636, 0.00001)
  })

  it('rejects invalid input', () => {
    const bad: Partial<CurrentsInput>[] = [
      { kva: 0 },
      { kva: Number.NaN },
      { primaryVoltage: 0 },
      { secondaryVoltage: -220 },
      { phases: 'dc' as never },
      { connection: 'zigzag' as never },
    ]
    for (const patch of bad) {
      const r = transformerCurrents({ ...currentsBase, ...patch })
      assert.equal(r.valid, false, JSON.stringify(patch))
      assert.ok(r.error && r.error.length > 0)
      assert.ok(Number.isNaN(r.primaryCurrent))
    }
  })
})

describe('turnsRatio (ideal transformer)', () => {
  it('Np 1000, Ns 50, Vp 13 200 V, Ip 2 A → a = 20, Vs = 660 V, Is = 40 A', () => {
    // a = 1000 / 50 = 20; Vs = 13 200 / 20 = 660 V; Is = 2 × 20 = 40 A
    const r = turnsRatio({ primaryTurns: 1000, secondaryTurns: 50, primaryVoltage: 13200, primaryCurrent: 2 })
    assert.equal(r.valid, true)
    assert.equal(r.error, undefined)
    close(r.turnsRatio, 20)
    close(r.secondaryVoltage, 660)
    close(r.secondaryCurrent, 40)
    assert.equal(r.stepUp, false)
  })

  it('step-up and missing current', () => {
    // a = 100 / 500 = 0.2; Vs = 120 / 0.2 = 600 V; no current given → NaN, still valid
    const r = turnsRatio({ primaryTurns: 100, secondaryTurns: 500, primaryVoltage: 120, primaryCurrent: null })
    assert.equal(r.valid, true)
    close(r.turnsRatio, 0.2)
    close(r.secondaryVoltage, 600)
    assert.equal(r.stepUp, true)
    assert.ok(Number.isNaN(r.secondaryCurrent))
  })

  it('rejects invalid turns, voltage or a negative current', () => {
    const base = { primaryTurns: 1000, secondaryTurns: 50, primaryVoltage: 13200, primaryCurrent: 2 }
    for (const patch of [
      { primaryTurns: 0 },
      { secondaryTurns: -50 },
      { primaryVoltage: Number.NaN },
      { primaryCurrent: -1 },
    ]) {
      const r = turnsRatio({ ...base, ...patch })
      assert.equal(r.valid, false, JSON.stringify(patch))
      assert.ok(r.error && r.error.length > 0)
      assert.ok(Number.isNaN(r.secondaryVoltage))
    }
  })
})
