import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { computeLoaderProduction, type LoaderInput } from '../../src/lib/calculators/loader-production.ts'

// Calculator defaults, also used by the page's worked example.
const base: LoaderInput = {
  bucketCapacity: 3.5,
  fillFactor: 0.9,
  cycleTime: 0.55,
  efficiency: 0.83,
  swellPercent: 15,
  looseDensity: 1.6,
  truck: { mode: 'volume', capacity: 15 },
}

const close = (actual: number, expected: number, tolerance = 0.01) =>
  assert.ok(Math.abs(actual - expected) <= tolerance, `expected ${expected}, got ${actual}`)

describe('computeLoaderProduction', () => {
  it('computes loose production Q = q × K × (60 / Cm) × E', () => {
    const r = computeLoaderProduction({ ...base, bucketCapacity: 4, fillFactor: 1, cycleTime: 0.5, efficiency: 0.75 })
    assert.equal(r.valid, true)
    close(r.loadPerPass, 4)
    close(r.cyclesPerHour, 120)
    close(r.looseProduction, 360)
  })

  it('converts loose to bank volume with the swell factor', () => {
    const r = computeLoaderProduction({ ...base, bucketCapacity: 4, fillFactor: 1, cycleTime: 0.5, efficiency: 0.75, swellPercent: 20 })
    close(r.bankProduction, 300)
    const noSwell = computeLoaderProduction({ ...base, swellPercent: 0 })
    close(noSwell.bankProduction, noSwell.looseProduction, 1e-9)
  })

  it('converts loose volume to tonnes per hour with the loose density', () => {
    const r = computeLoaderProduction({ ...base, bucketCapacity: 4, fillFactor: 1, cycleTime: 0.5, efficiency: 0.75, looseDensity: 1.5 })
    close(r.tonnesPerHour, 540)
  })

  it('rounds the passes up and reports the truck fill (volume mode)', () => {
    const r = computeLoaderProduction(base)
    close(r.exactPasses, 4.762)
    assert.equal(r.passes, 5)
    close(r.fullPassesFillPercent, 105)
    close(r.lastPassPercent, 76.19)
    close(r.fillOneLessPassPercent, 84)
    close(r.truckLoadingTime, 2.75)
    assert.equal(r.passesInTarget, true)
  })

  it('does not add a pass when the truck capacity is an exact multiple of the pass', () => {
    const r = computeLoaderProduction({ ...base, truck: { mode: 'volume', capacity: 12.6 } })
    assert.equal(r.passes, 4)
    close(r.fullPassesFillPercent, 100)
    close(r.lastPassPercent, 100)
  })

  it('counts passes by weight using the loose density', () => {
    // pass = 3.15 m³ × 1.6 t/m³ = 5.04 t; 30 t / 5.04 = 5.95 → 6 passes
    const r = computeLoaderProduction({ ...base, truck: { mode: 'weight', capacity: 30 } })
    close(r.payloadPerPass, 5.04)
    assert.equal(r.passes, 6)
    close(r.fullPassesFillPercent, 100.8)
    assert.equal(r.passesInTarget, true)
    const big = computeLoaderProduction({ ...base, truck: { mode: 'weight', capacity: 40 } })
    assert.equal(big.passes, 8)
    assert.equal(big.passesInTarget, false)
  })

  it('returns NaN truck results when no truck is given', () => {
    const r = computeLoaderProduction({ ...base, truck: null })
    assert.equal(r.valid, true)
    assert.ok(Number.isNaN(r.passes))
    assert.equal(r.passesInTarget, false)
  })

  it('flags invalid or out-of-range input', () => {
    for (const bad of [
      { ...base, bucketCapacity: 0 },
      { ...base, bucketCapacity: 100 },
      { ...base, fillFactor: 0 },
      { ...base, fillFactor: 1.5 },
      { ...base, cycleTime: 0 },
      { ...base, cycleTime: 45 },
      { ...base, efficiency: 0 },
      { ...base, efficiency: 1.1 },
      { ...base, swellPercent: -1 },
      { ...base, swellPercent: 150 },
      { ...base, looseDensity: 0 },
      { ...base, looseDensity: 6 },
      { ...base, truck: { mode: 'volume' as const, capacity: 0 } },
      { ...base, bucketCapacity: Number.NaN },
    ]) {
      const r = computeLoaderProduction(bad)
      assert.equal(r.valid, false, JSON.stringify(bad))
      assert.ok(Number.isNaN(r.looseProduction))
      assert.equal(r.passesInTarget, false)
    }
  })

  it('matches the page worked example (defaults)', () => {
    const r = computeLoaderProduction(base)
    close(r.loadPerPass, 3.15)
    close(r.cyclesPerHour, 109.09)
    close(r.looseProduction, 285.22)
    close(r.bankProduction, 248.02)
    close(r.tonnesPerHour, 456.35)
    close(r.payloadPerPass, 5.04)
    assert.equal(r.passes, 5)
  })
})
