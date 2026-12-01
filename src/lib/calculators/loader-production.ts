/**
 * Front loader production and truck loading (cyclic loading method).
 *
 *   Pass load:   p  = q × K                       (loose m³ per bucket)
 *   Production:  Q  = q × K × (60 / Cm) × E       (loose m³/h)
 *   Bank:        Qb = Q / (1 + swell)             (bank m³/h)
 *   Mass:        Qt = Q × ρs                      (t/h, ρs = loose density)
 *
 *   q  = heaped bucket capacity (m³, SAE rated)
 *   K  = bucket fill factor (reference values; field measurements prevail)
 *   Cm = cycle time in minutes (basic cycle plus adjustments and travel)
 *   E  = job efficiency (effective minutes per hour / 60)
 *
 * Truck loading:
 *   passes = ceil(truck capacity / pass load), in loose m³ or in tonnes
 *   The last pass is usually partial, so the full-pass fill can exceed 100 %.
 */

export type LoaderInput = {
  bucketCapacity: number
  fillFactor: number
  /** Cycle time in minutes. */
  cycleTime: number
  efficiency: number
  swellPercent: number
  /** Loose density in t/m³. */
  looseDensity: number
  /** Truck capacity as loose volume (m³) or payload (t); null skips truck loading. */
  truck: { mode: 'volume' | 'weight'; capacity: number } | null
}

export type LoaderResult = {
  valid: boolean
  /** Loose m³ per pass (q × K). */
  loadPerPass: number
  /** Tonnes per pass. */
  payloadPerPass: number
  cyclesPerHour: number
  looseProduction: number
  bankProduction: number
  tonnesPerHour: number
  exactPasses: number
  passes: number
  /** Truck fill if every pass were a full bucket (above 100 % means a partial last pass). */
  fullPassesFillPercent: number
  /** Share of a bucket needed in the last pass to fill the truck exactly. */
  lastPassPercent: number
  /** Truck fill with one pass less than the rounded-up count. */
  fillOneLessPassPercent: number
  /** Loading time in minutes (passes × cycle time), without truck spotting time. */
  truckLoadingTime: number
  /** True when the passes fall in the usual 3-6 target. */
  passesInTarget: boolean
}

export const LOADER_LIMITS = {
  bucketCapacity: 60,
  fillFactor: 1.3,
  cycleTime: 30,
  swellPercent: 100,
  looseDensity: 5,
} as const

const inRange = (n: number, min: number, max: number, minInclusive = false) =>
  Number.isFinite(n) && (minInclusive ? n >= min : n > min) && n <= max

export function computeLoaderProduction(input: LoaderInput): LoaderResult {
  const { bucketCapacity: q, fillFactor: k, cycleTime: cm, efficiency: e, swellPercent, looseDensity, truck } = input

  const valid =
    inRange(q, 0, LOADER_LIMITS.bucketCapacity) &&
    inRange(k, 0, LOADER_LIMITS.fillFactor) &&
    inRange(cm, 0, LOADER_LIMITS.cycleTime) &&
    inRange(e, 0, 1) &&
    inRange(swellPercent, 0, LOADER_LIMITS.swellPercent, true) &&
    inRange(looseDensity, 0, LOADER_LIMITS.looseDensity) &&
    (!truck || (Number.isFinite(truck.capacity) && truck.capacity > 0))

  const loadPerPass = valid ? q * k : Number.NaN
  const payloadPerPass = loadPerPass * looseDensity
  const cyclesPerHour = valid ? 60 / cm : Number.NaN
  const looseProduction = loadPerPass * cyclesPerHour * e

  const perPass = truck?.mode === 'weight' ? payloadPerPass : loadPerPass
  const exactPasses = valid && truck ? truck.capacity / perPass : Number.NaN
  // Tolerance keeps an exact multiple (e.g. 12.6 / 3.15) from rounding up to an extra pass.
  const passes = Math.ceil(exactPasses - 1e-9)
  const fill = (n: number) => (truck ? ((n * perPass) / truck.capacity) * 100 : Number.NaN)

  return {
    valid,
    loadPerPass,
    payloadPerPass,
    cyclesPerHour,
    looseProduction,
    bankProduction: looseProduction / (1 + swellPercent / 100),
    tonnesPerHour: looseProduction * looseDensity,
    exactPasses,
    passes,
    fullPassesFillPercent: fill(passes),
    lastPassPercent: (exactPasses - (passes - 1)) * 100,
    fillOneLessPassPercent: fill(passes - 1),
    truckLoadingTime: passes * cm,
    passesInTarget: passes >= 3 && passes <= 6,
  }
}
