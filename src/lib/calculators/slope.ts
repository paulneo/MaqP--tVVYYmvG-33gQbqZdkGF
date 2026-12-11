/**
 * Slope (grade) conversions, ramp lengths and pipe fall.
 *
 *   g        = rise / run                    gradient as a fraction (run = horizontal distance)
 *   %        = g × 100                       percent grade
 *   θ (°)    = atan(g) × 180 / π             angle from the horizontal
 *   1:n      = n = run / rise = 1 / g        ratio, vertical : horizontal
 *   L        = √(rise² + run²)               inclined (sloped) length
 *   run      = √(L² − rise²)                 horizontal run when only L is known
 *   mm/m     = g × 1000                      fall per metre (cm/m equals %)
 *
 * 100 % is 45°, not 90°: a vertical face has an infinite percent grade.
 * Dividing the rise by the inclined length gives sin θ, not tan θ; the module
 * exposes that value only to show the user how far off that mistake is.
 *
 * Accessibility reference: ADA 2010 Standards §405.2 (running slope not steeper
 * than 1:12) and §405.6 (rise of a ramp run 30 in / 760 mm max).
 */

const DEG_PER_RAD = 180 / Math.PI

/** ADA 2010 §405.2: running slope not steeper than 1:12. */
export const ADA_MAX_RATIO = 12
export const ADA_MAX_PERCENT = 100 / ADA_MAX_RATIO
/** ADA 2010 §405.6: maximum rise of a single ramp run, metres (30 in, 760 mm in the standard). */
export const ADA_MAX_RUN_RISE = 0.76

export type DistanceKind = 'horizontal' | 'inclined'
export type SlopeUnit = 'percent' | 'degrees' | 'ratio'

export type SlopeMeasures = {
  valid: boolean
  error?: string
  /** Percent grade (rise / run × 100). */
  percent: number
  /** Angle from the horizontal, degrees. */
  degrees: number
  /** n in the ratio 1:n (horizontal per unit of rise). */
  ratio: number
  /** Fall per metre of horizontal run, mm/m. */
  mmPerMeter: number
}

export type SlopeGeometry = SlopeMeasures & {
  /** Vertical rise (desnivel), metres. */
  rise: number
  /** Horizontal run, metres. */
  run: number
  /** Inclined (sloped) length, metres. */
  slopeLength: number
  /** rise / slopeLength × 100: the wrong "percent" obtained by dividing by the sloped length. */
  riseOverSlopeLengthPercent: number
}

export type RampResult = SlopeGeometry & {
  /** True when the slope is steeper than 1:12 (ADA 2010 §405.2). */
  exceedsAda: boolean
  /** Horizontal run needed for this rise at exactly 1:12, metres. */
  adaMinRun: number
  /** Number of ramp runs needed under ADA §405.6 (760 mm max rise each). */
  adaRuns: number
}

export type PipeFallResult = SlopeMeasures & {
  /** Total fall over the length, centimetres. */
  dropCm: number
  /** Fall per metre, centimetres (numerically equal to the percent grade). */
  cmPerMeter: number
}

const isPositive = (n: number) => Number.isFinite(n) && n > 0

const measuresFromGradient = (g: number): SlopeMeasures => ({
  valid: true,
  percent: g * 100,
  degrees: Math.atan(g) * DEG_PER_RAD,
  ratio: 1 / g,
  mmPerMeter: g * 1000,
})

const invalidMeasures = (error: string): SlopeMeasures => ({
  valid: false,
  error,
  percent: Number.NaN,
  degrees: Number.NaN,
  ratio: Number.NaN,
  mmPerMeter: Number.NaN,
})

const invalidGeometry = (error: string): SlopeGeometry => ({
  ...invalidMeasures(error),
  rise: Number.NaN,
  run: Number.NaN,
  slopeLength: Number.NaN,
  riseOverSlopeLengthPercent: Number.NaN,
})

const invalidRamp = (error: string): RampResult => ({
  ...invalidGeometry(error),
  exceedsAda: false,
  adaMinRun: Number.NaN,
  adaRuns: Number.NaN,
})

const geometry = (rise: number, run: number): SlopeGeometry => {
  const slopeLength = Math.hypot(rise, run)
  return {
    ...measuresFromGradient(rise / run),
    rise,
    run,
    slopeLength,
    riseOverSlopeLengthPercent: (rise / slopeLength) * 100,
  }
}

const ERR_RISE = 'Ingrese un desnivel (altura) mayor que cero.'
const ERR_DISTANCE = 'Ingrese una distancia mayor que cero.'
const ERR_PERCENT = 'Ingrese una pendiente mayor que 0 %.'

export type RiseDistanceInput = {
  /** Vertical rise, metres (any unit, as long as distance uses the same one). */
  rise: number
  /** Distance, same unit as rise. */
  distance: number
  /** Whether the distance was measured horizontally (plan) or along the slope. */
  kind: DistanceKind
}

/** Slope from a rise and a horizontal or inclined distance. */
export function slopeFromRiseAndDistance({
  rise,
  distance,
  kind,
}: RiseDistanceInput): SlopeGeometry {
  if (!isPositive(rise)) return invalidGeometry(ERR_RISE)
  if (!isPositive(distance)) return invalidGeometry(ERR_DISTANCE)
  if (kind === 'inclined') {
    if (rise >= distance) {
      return invalidGeometry(
        'El desnivel debe ser menor que el largo inclinado: el largo inclinado es la hipotenusa del triángulo.',
      )
    }
    return geometry(rise, Math.sqrt(distance * distance - rise * rise))
  }
  return geometry(rise, distance)
}

export type ConvertInput = {
  value: number
  unit: SlopeUnit
}

/** Converts a slope given in %, degrees or 1:n into the other forms. */
export function convertSlope({ value, unit }: ConvertInput): SlopeMeasures {
  if (!Number.isFinite(value) || value <= 0) {
    return invalidMeasures('Ingrese un valor mayor que cero.')
  }
  if (unit === 'degrees') {
    if (value >= 90) {
      return invalidMeasures(
        'El ángulo debe ser menor que 90°: a 90° la pared es vertical y la pendiente es infinita.',
      )
    }
    return measuresFromGradient(Math.tan(value / DEG_PER_RAD))
  }
  if (unit === 'ratio') return measuresFromGradient(1 / value)
  return measuresFromGradient(value / 100)
}

const rampExtras = (g: SlopeGeometry): RampResult => ({
  ...g,
  exceedsAda: g.percent > ADA_MAX_PERCENT + 1e-9,
  adaMinRun: g.rise * ADA_MAX_RATIO,
  adaRuns: Math.max(1, Math.ceil(g.rise / ADA_MAX_RUN_RISE - 1e-9)),
})

export type RampInput = {
  /** Height to overcome, metres. */
  rise: number
  /** Ramp slope, percent. */
  percent: number
}

/** Ramp lengths needed to climb a height at a given percent slope. */
export function rampFromRise({ rise, percent }: RampInput): RampResult {
  if (!isPositive(rise)) return invalidRamp(ERR_RISE)
  if (!isPositive(percent)) return invalidRamp(ERR_PERCENT)
  return rampExtras(geometry(rise, rise / (percent / 100)))
}

export type RampRiseInput = {
  /** Available ramp length, metres. */
  length: number
  /** Whether that length is horizontal (plan) or along the ramp. */
  kind: DistanceKind
  /** Ramp slope, percent. */
  percent: number
}

/** Maximum height a ramp of a given length can climb at a given percent slope. */
export function rampRiseFromLength({ length, kind, percent }: RampRiseInput): RampResult {
  if (!isPositive(length)) return invalidRamp('Ingrese un largo de rampa mayor que cero.')
  if (!isPositive(percent)) return invalidRamp(ERR_PERCENT)
  const g = percent / 100
  // Along the slope: run = L·cos θ = L / √(1 + g²).
  const run = kind === 'inclined' ? length / Math.sqrt(1 + g * g) : length
  return rampExtras(geometry(run * g, run))
}

export type PipeFallInput = {
  /** Pipe length, metres (horizontal; at drainage slopes the difference is negligible). */
  length: number
  /** Pipe slope, percent. */
  percent: number
}

/** Total fall of a pipe or drain over its length at a given percent slope. */
export function pipeFall({ length, percent }: PipeFallInput): PipeFallResult {
  if (!isPositive(length)) {
    return {
      ...invalidMeasures('Ingrese una longitud de tubería mayor que cero.'),
      dropCm: Number.NaN,
      cmPerMeter: Number.NaN,
    }
  }
  if (!isPositive(percent)) {
    return { ...invalidMeasures(ERR_PERCENT), dropCm: Number.NaN, cmPerMeter: Number.NaN }
  }
  const g = percent / 100
  return { ...measuresFromGradient(g), dropCm: length * g * 100, cmPerMeter: g * 100 }
}
