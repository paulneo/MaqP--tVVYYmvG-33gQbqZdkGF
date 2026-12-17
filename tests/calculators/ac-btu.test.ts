import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  type BtuInput,
  btuForRoom,
  chartRowFor,
  ENERGY_STAR_CHART,
  FT2_PER_M2,
  nextMinisplit,
  REFERENCE_CEILING_M,
} from '../../src/lib/calculators/ac-btu.ts'

// Island defaults = page worked example: 20 m² (5 m × 4 m), sol normal, 2 personas, sin cocina.
// Chart: ENERGY STAR room air conditioner sizing chart (energystar.gov, "Room Air Conditioners"),
// rows "A up to B" read as A ≤ area < B; adjustments −10 % shade, +10 % sun,
// +600 BTU/h per person above two, +4,000 BTU/h kitchen.
const close = (actual: number, expected: number, tolerance = 0.01) =>
  assert.ok(Math.abs(actual - expected) <= tolerance, `expected ${expected}, got ${actual}`)

const base: BtuInput = {
  mode: 'area',
  area: 20,
  areaUnit: 'm2',
  length: 5,
  width: 4,
  volume: 50,
  ceiling: 2.5,
  adjustForCeiling: false,
  sun: 'normal',
  people: 2,
  kitchen: false,
}
const run = (overrides: Partial<BtuInput>) => btuForRoom({ ...base, ...overrides })

describe('ENERGY_STAR_CHART', () => {
  it('has the 14 published rows, contiguous from 100 to 2,500 ft²', () => {
    assert.equal(ENERGY_STAR_CHART.length, 14)
    assert.deepEqual(
      ENERGY_STAR_CHART.map((r) => r.btu),
      [5000, 6000, 7000, 8000, 9000, 10000, 12000, 14000, 18000, 21000, 23000, 24000, 30000, 34000],
    )
    assert.equal(ENERGY_STAR_CHART[0].minFt2, 100)
    assert.equal(ENERGY_STAR_CHART[13].maxFt2, 2500)
    for (let i = 1; i < ENERGY_STAR_CHART.length; i++) {
      assert.equal(ENERGY_STAR_CHART[i].minFt2, ENERGY_STAR_CHART[i - 1].maxFt2)
    }
  })

  it('row boundaries: "150 up to 250" includes 150 and excludes 250; 2,500 closes the last row', () => {
    assert.equal(chartRowFor(100)?.btu, 5000)
    assert.equal(chartRowFor(149.99)?.btu, 5000)
    assert.equal(chartRowFor(150)?.btu, 6000)
    assert.equal(chartRowFor(249.99)?.btu, 6000)
    assert.equal(chartRowFor(250)?.btu, 7000)
    assert.equal(chartRowFor(2500)?.btu, 34000)
    assert.equal(chartRowFor(99.99), null)
    assert.equal(chartRowFor(2500.01), null)
  })
})

describe('btuForRoom', () => {
  it('hand check 1: 20 m² = 215.28 ft² → row 150–250 ft² → 6,000 BTU/h, 0.5 TR, 1.758 kW, minisplit 9,000', () => {
    // Hand: 20 × 10.7639 = 215.278 ft² → 150 ≤ 215.278 < 250 → 6,000 BTU/h
    // No adjustments (normal sun, 2 people, no kitchen) → 6,000
    // 6,000 / 12,000 = 0.5 TR; 6,000 × 0.29307107 = 1,758.43 W = 1.7584 kW
    // Smallest common minisplit ≥ 6,000 → 9,000
    const r = run({})
    assert.equal(r.valid, true)
    assert.equal(r.error, undefined)
    close(r.areaM2, 20)
    close(r.areaFt2, 215.278)
    assert.equal(r.row?.btu, 6000)
    assert.equal(r.baseBtu, 6000)
    assert.equal(r.extraPeople, 0)
    assert.equal(r.peopleBtu, 0)
    assert.equal(r.kitchenBtu, 0)
    close(r.totalBtu, 6000)
    close(r.tons, 0.5, 1e-9)
    close(r.kw, 1.7584, 0.0001)
    assert.equal(r.minisplit, 9000)
  })

  it('hand check 2: same room very sunny with 4 people → 6,000 × 1.10 = 6,600, then + 2 × 600 = 7,800 BTU/h', () => {
    // Order: % first (sun scales the envelope load the chart represents), then fixed internal loads.
    // Hand: 6,000 × 1.10 = 6,600; extra people = 4 − 2 = 2 → 2 × 600 = 1,200; 6,600 + 1,200 = 7,800
    // 7,800 / 12,000 = 0.65 TR; 7,800 × 0.29307107 = 2,285.95 W → 2.286 kW; minisplit 9,000
    // (The other order would give (6,000 + 1,200) × 1.10 = 7,920: the test pins 7,800.)
    const r = run({ sun: 'sunny', people: 4 })
    assert.equal(r.valid, true)
    close(r.sunFactor, 1.1, 1e-12)
    close(r.afterSunBtu, 6600)
    assert.equal(r.extraPeople, 2)
    assert.equal(r.peopleBtu, 1200)
    close(r.totalBtu, 7800)
    close(r.tons, 0.65, 1e-9)
    close(r.kw, 2.28595, 0.0001)
    assert.equal(r.minisplit, 9000)
  })

  it('heavily shaded: 30 m² = 322.92 ft² → 8,000 × 0.90 = 7,200 BTU/h', () => {
    // Hand: 30 × 10.7639 = 322.917 ft² → 300 ≤ A < 350 → 8,000; × 0.90 = 7,200
    const r = run({ area: 30, sun: 'shaded' })
    assert.equal(r.baseBtu, 8000)
    close(r.totalBtu, 7200)
  })

  it('kitchen: 15 m² = 161.46 ft² → 6,000 + 4,000 = 10,000 BTU/h → minisplit 12,000', () => {
    // Hand: 15 × 10.7639 = 161.459 ft² → 150 ≤ A < 250 → 6,000; + 4,000 = 10,000
    const r = run({ area: 15, kitchen: true })
    assert.equal(r.kitchenBtu, 4000)
    close(r.totalBtu, 10000)
    assert.equal(r.minisplit, 12000)
  })

  it('one person or zero people add nothing; three people add 600', () => {
    close(run({ people: 1 }).totalBtu, 6000)
    close(run({ people: 0 }).totalBtu, 6000)
    close(run({ people: 3 }).totalBtu, 6600)
  })

  it('dimensions: 5 m × 4 m gives the same result as 20 m²', () => {
    const r = run({ mode: 'dimensions', length: 5, width: 4, area: 999 })
    close(r.areaM2, 20)
    close(r.totalBtu, 6000)
  })

  it('area in ft²: 400 ft² → row 400–450 → 10,000 BTU/h, 37.16 m²', () => {
    // Hand: 400 / 10.7639 = 37.161 m²
    const r = run({ area: 400, areaUnit: 'ft2' })
    close(r.areaFt2, 400, 1e-9)
    close(r.areaM2, 37.161)
    assert.equal(r.baseBtu, 10000)
  })

  it('volume: 60 m³ with 2.5 m ceiling → 24 m² = 258.33 ft² → 7,000 BTU/h', () => {
    // Hand: 60 / 2.5 = 24 m²; 24 × 10.7639 = 258.334 ft² → 250 ≤ A < 300 → 7,000
    const r = run({ mode: 'volume', volume: 60, ceiling: 2.5 })
    close(r.areaM2, 24)
    assert.equal(r.baseBtu, 7000)
    assert.equal(r.ceilingFactor, 1)
    close(r.totalBtu, 7000)
  })

  it('optional ceiling approximation: 3.0 m ceiling scales the chart value by 3.0 / 2.4384', () => {
    // Hand: 8 ft = 2.4384 m; 3.0 / 2.4384 = 1.230315; 6,000 × 1.230315 = 7,381.89
    // then very sunny: 7,381.89 × 1.10 = 8,120.08
    close(REFERENCE_CEILING_M, 2.4384, 1e-12)
    const r = run({ ceiling: 3, adjustForCeiling: true, sun: 'sunny' })
    close(r.ceilingFactor, 1.230315, 1e-6)
    close(r.afterSunBtu, 8120.08)
    close(r.totalBtu, 8120.08)
  })

  it('ceiling approximation never reduces the chart value for low ceilings', () => {
    const r = run({ ceiling: 2.2, adjustForCeiling: true })
    assert.equal(r.ceilingFactor, 1)
    close(r.totalBtu, 6000)
  })

  it('ceiling height is ignored in area mode when the approximation is off', () => {
    close(run({ ceiling: 4 }).totalBtu, 6000)
  })

  it('large rooms: 150 m² → 30,000 → minisplit 36,000; 200 m² with kitchen → 38,000 → no single minisplit', () => {
    // Hand: 150 × 10.7639 = 1,614.59 ft² → 1,500 ≤ A < 2,000 → 30,000
    // Hand: 200 × 10.7639 = 2,152.78 ft² → 2,000 ≤ A ≤ 2,500 → 34,000; + 4,000 = 38,000 > 36,000
    const a = run({ area: 150 })
    assert.equal(a.baseBtu, 30000)
    assert.equal(a.minisplit, 36000)
    const b = run({ area: 200, kitchen: true })
    close(b.totalBtu, 38000)
    assert.equal(b.minisplit, null)
  })

  it('areas outside the chart are rejected with a clear message', () => {
    // 100 ft² = 9.29 m²; 2,500 ft² = 232.26 m²
    const small = run({ area: 9 })
    assert.equal(small.valid, false)
    assert.match(small.error ?? '', /9,3 m²/)
    assert.ok(Number.isNaN(small.totalBtu))
    const big = run({ area: 233 })
    assert.equal(big.valid, false)
    assert.match(big.error ?? '', /232 m²/)
    assert.ok(Number.isNaN(big.totalBtu))
    assert.equal(run({ area: 9.3 }).baseBtu, 5000)
    assert.equal(run({ area: 232 }).baseBtu, 34000)
  })

  it('rejects zero, negative and non-numeric inputs', () => {
    const cases: [Partial<BtuInput>, RegExp][] = [
      [{ area: 0 }, /superficie/],
      [{ area: -20 }, /superficie/],
      [{ area: Number.NaN }, /superficie/],
      [{ mode: 'dimensions', length: 0 }, /largo/],
      [{ mode: 'dimensions', width: Number.POSITIVE_INFINITY }, /ancho/],
      [{ mode: 'volume', volume: 0 }, /volumen/],
      [{ mode: 'volume', ceiling: 0 }, /altura/],
      [{ adjustForCeiling: true, ceiling: -1 }, /altura/],
      [{ people: -1 }, /personas/],
      [{ people: 2.5 }, /personas/],
      [{ people: Number.NaN }, /personas/],
    ]
    for (const [overrides, message] of cases) {
      const r = run(overrides)
      assert.equal(r.valid, false, JSON.stringify(overrides))
      assert.match(r.error ?? '', message)
      assert.ok(Number.isNaN(r.totalBtu))
      assert.equal(r.minisplit, null)
    }
  })
})

describe('nextMinisplit', () => {
  it('rounds up to the next common size, exact sizes stay', () => {
    assert.equal(nextMinisplit(5000), 9000)
    assert.equal(nextMinisplit(9000), 9000)
    assert.equal(nextMinisplit(9001), 12000)
    assert.equal(nextMinisplit(12000), 12000)
    assert.equal(nextMinisplit(18500), 24000)
    assert.equal(nextMinisplit(36000), 36000)
    assert.equal(nextMinisplit(36001), null)
    assert.equal(nextMinisplit(Number.NaN), null)
  })

  it('45 m² = 484.38 ft² → 12,000 BTU/h → minisplit 12,000 (1 TR)', () => {
    // Hand: 45 × 10.7639 = 484.376 ft² → 450 ≤ A < 550 → 12,000 = 1 TR
    const r = run({ area: 45 })
    assert.equal(r.minisplit, 12000)
    close(r.tons, 1, 1e-9)
    close(FT2_PER_M2, 10.7639, 1e-4)
  })
})
