/**
 * Tire size geometry (ETRTO / ISO 4000-1 metric notation and inch "flotation" notation),
 * comparison of two sizes and speedometer error.
 *
 *   Metric  W/A R D  (e.g. 205/55 R16):
 *     H  (mm) = W × A / 100                 sidewall height
 *     Do (mm) = D × 25.4 + 2 × H            overall diameter (nominal, unloaded)
 *   Flotation  Do x W R D  (e.g. 31x10.50 R15): every value is in inches,
 *     H  (in) = (Do − D) / 2
 *   Circumference C = π × Do, revolutions per km = 1 000 000 / C (mm).
 *
 *   Comparison (speedometer calibrated for the original size):
 *     real speed       = indicated × Do_new / Do_original
 *     real distance    = odometer  × Do_new / Do_original
 *
 * The ±3 % diameter difference is a common workshop rule of thumb, not a regulation.
 * Load index (kg) and speed symbol (km/h) come from the ISO 4000-1 / ETRTO tables;
 * only the ranges below are included (load index 50–150, speed symbols B–Y).
 */

export const MM_PER_INCH = 25.4

/** Workshop rule of thumb for the diameter difference, percent (not a regulation). */
export const DIAMETER_GUIDE_PERCENT = 3

/** First load index in LOAD_INDEX_KG. */
export const LOAD_INDEX_MIN = 50

/** Load index 50…150 → maximum load per tire, kg (ISO 4000-1 / ETRTO). */
// biome-ignore format: one row per ten load indexes
const LOAD_INDEX_KG = [
  190, 195, 200, 206, 212, 218, 224, 230, 236, 243, // 50–59
  250, 257, 265, 272, 280, 290, 300, 307, 315, 325, // 60–69
  335, 345, 355, 365, 375, 387, 400, 412, 425, 437, // 70–79
  450, 462, 475, 487, 500, 515, 530, 545, 560, 580, // 80–89
  600, 615, 630, 650, 670, 690, 710, 730, 750, 775, // 90–99
  800, 825, 850, 875, 900, 925, 950, 975, 1000, 1030, // 100–109
  1060, 1090, 1120, 1150, 1180, 1215, 1250, 1285, 1320, 1360, // 110–119
  1400, 1450, 1500, 1550, 1600, 1650, 1700, 1750, 1800, 1850, // 120–129
  1900, 1950, 2000, 2060, 2120, 2180, 2240, 2300, 2360, 2430, // 130–139
  2500, 2575, 2650, 2725, 2800, 2900, 3000, 3075, 3150, 3250, // 140–149
  3350, // 150
]

export const LOAD_INDEX_MAX = LOAD_INDEX_MIN + LOAD_INDEX_KG.length - 1

/** Speed symbol → maximum speed, km/h (ISO 4000-1 / ETRTO). */
export const SPEED_SYMBOL_KMH: Readonly<Record<string, number>> = {
  B: 50,
  C: 60,
  D: 65,
  E: 70,
  F: 80,
  G: 90,
  J: 100,
  K: 110,
  L: 120,
  M: 130,
  N: 140,
  P: 150,
  Q: 160,
  R: 170,
  S: 180,
  T: 190,
  U: 200,
  H: 210,
  V: 240,
  W: 270,
  Y: 300,
}

/** Maximum load per tire (kg) for a load index; NaN outside the included range 50–150. */
export function loadIndexToKg(index: number): number {
  if (!Number.isInteger(index) || index < LOAD_INDEX_MIN || index > LOAD_INDEX_MAX) {
    return Number.NaN
  }
  return LOAD_INDEX_KG[index - LOAD_INDEX_MIN]
}

/** Maximum speed (km/h) for a speed symbol letter; NaN for an unknown symbol. */
export function speedSymbolToKmh(symbol: string): number {
  const kmh = SPEED_SYMBOL_KMH[symbol.trim().toUpperCase()]
  return kmh === undefined ? Number.NaN : kmh
}

export type TireNotation = 'metric' | 'flotation'

export type TireResult = {
  valid: boolean
  error?: string
  notation: TireNotation | null
  /** Normalized size label, e.g. "205/55 R16". */
  label: string
  /** Section width, mm. */
  widthMm: number
  /** Aspect ratio (series), percent. For flotation sizes it is derived (H / W × 100). */
  aspectRatio: number
  /** Rim diameter, inches. */
  rimIn: number
  rimMm: number
  /** Sidewall height, mm. */
  sidewallMm: number
  /** Overall diameter, mm and inches. */
  diameterMm: number
  diameterIn: number
  /** Circumference, mm. */
  circumferenceMm: number
  /** Theoretical revolutions per km (unloaded diameter). */
  revsPerKm: number
  /** Load index (first one when the tire has single/dual indexes), or null. */
  loadIndex: number | null
  loadIndexDual: number | null
  /** kg per tire for loadIndex / loadIndexDual; NaN when absent or outside the table. */
  loadKg: number
  loadKgDual: number
  /** Speed symbol letter, or null. */
  speedSymbol: string | null
  /** km/h for speedSymbol; NaN when absent or unknown. */
  speedKmh: number
  /** True for "(W)"/"(Y)" in parentheses or a ZR size: the tire is rated above speedKmh. */
  speedAbove: boolean
  /** True when the size carries the ZR marking (rated above 240 km/h). */
  zr: boolean
}

const nanTire = (error: string): TireResult => {
  const nan = Number.NaN
  return {
    valid: false,
    error,
    notation: null,
    label: '',
    widthMm: nan,
    aspectRatio: nan,
    rimIn: nan,
    rimMm: nan,
    sidewallMm: nan,
    diameterMm: nan,
    diameterIn: nan,
    circumferenceMm: nan,
    revsPerKm: nan,
    loadIndex: null,
    loadIndexDual: null,
    loadKg: nan,
    loadKgDual: nan,
    speedSymbol: null,
    speedKmh: nan,
    speedAbove: false,
    zr: false,
  }
}

const FORMAT_ERROR =
  'Escriba la medida como aparece en el flanco, por ejemplo 205/55 R16, 120/70 ZR17 o 31x10.50 R15.'

const NUM = '(\\d+(?:\\.\\d+)?)'
// Optional prefix (P, LT, ST, T), width / series, construction (ZR, R, D, B, - or /), rim, optional C/LT suffix.
const METRIC_RE = new RegExp(
  `^(?:P|LT|ST|T)?\\s*${NUM}\\s*\\/\\s*${NUM}\\s*(ZR|R|D|B|-|\\/)?\\s*${NUM}(?:\\s*(?:LT|C))?(?=\\s|\\(|$)(.*)$`,
)
// Overall diameter x width (inches), construction, rim, optional LT suffix.
const FLOTATION_RE = new RegExp(
  `^${NUM}\\s*[X×]\\s*${NUM}\\s*(R|D|B|-)?\\s*${NUM}(?:\\s*LT)?(?=\\s|\\(|$)(.*)$`,
)
// Service description: load index (single or single/dual) and speed symbol, e.g. 91V, 120/116Q, (100Y).
const SERVICE_RE = /(?:^|\s)(\(?)(\d{2,3})(?:\/(\d{2,3}))?\s?(\(?)([A-Z])\)?(?=\s|$)/

const inRange = (n: number, min: number, max: number) => Number.isFinite(n) && n >= min && n <= max

function geometry(
  notation: TireNotation,
  label: string,
  widthMm: number,
  rimIn: number,
  sidewallMm: number,
): TireResult {
  const rimMm = rimIn * MM_PER_INCH
  const diameterMm = rimMm + 2 * sidewallMm
  const circumferenceMm = Math.PI * diameterMm
  return {
    ...nanTire(''),
    valid: true,
    error: undefined,
    notation,
    label,
    widthMm,
    aspectRatio: (sidewallMm / widthMm) * 100,
    rimIn,
    rimMm,
    sidewallMm,
    diameterMm,
    diameterIn: diameterMm / MM_PER_INCH,
    circumferenceMm,
    revsPerKm: 1_000_000 / circumferenceMm,
  }
}

function applyService(result: TireResult, rest: string): TireResult {
  const m = SERVICE_RE.exec(rest.trim())
  if (!m) return result
  const [, outerParen, li, liDual, innerParen, symbol] = m
  const loadIndex = Number(li)
  const loadIndexDual = liDual === undefined ? null : Number(liDual)
  const speedKmh = speedSymbolToKmh(symbol)
  // "(W)" or "(Y)", also written "(100Y)": rated above the listed speed.
  const parenthesized = outerParen === '(' || innerParen === '('
  return {
    ...result,
    loadIndex,
    loadIndexDual,
    loadKg: loadIndexToKg(loadIndex),
    loadKgDual: loadIndexDual === null ? Number.NaN : loadIndexToKg(loadIndexDual),
    speedSymbol: symbol,
    speedKmh,
    speedAbove: result.zr || (parenthesized && (symbol === 'W' || symbol === 'Y')),
  }
}

/**
 * Parses a tire size as printed on the sidewall and computes its geometry.
 * Accepts "205/55 R16", "205/55R16", "205/55/16", "P225/70 R16 98T", "120/70 ZR17 M/C (58W)",
 * "110/90-18 61P" and flotation sizes such as "31x10.50R15LT 109Q". Commas are read as decimals.
 */
export function computeTire(text: string): TireResult {
  const normalized = (text ?? '').trim().toUpperCase().replace(/,/g, '.').replace(/\s+/g, ' ')
  if (normalized === '') return nanTire('Ingrese una medida de llanta, por ejemplo 205/55 R16.')

  const metric = METRIC_RE.exec(normalized)
  if (metric) {
    const [, w, a, construction, rim, rest] = metric
    const width = Number(w)
    const aspect = Number(a)
    const rimIn = Number(rim)
    if (!inRange(width, 60, 500)) {
      return nanTire(
        'El ancho debe estar entre 60 y 500 mm (es el primer número, antes de la barra).',
      )
    }
    if (!inRange(aspect, 20, 120)) {
      return nanTire(
        'La serie o perfil debe estar entre 20 y 120 % (el número después de la barra).',
      )
    }
    if (!inRange(rimIn, 8, 30)) {
      return nanTire(
        'El diámetro del rin debe estar entre 8 y 30 pulgadas (el número después de la R).',
      )
    }
    const zr = construction === 'ZR'
    const sep =
      construction === '-' ? '-' : ` ${construction === '/' || !construction ? 'R' : construction}`
    const label = `${width}/${aspect}${sep}${rimIn}`
    const base = geometry('metric', label, width, rimIn, (width * aspect) / 100)
    return applyService({ ...base, zr, speedAbove: zr }, rest)
  }

  const flotation = FLOTATION_RE.exec(normalized)
  if (flotation) {
    const [, d, w, construction, rim, rest] = flotation
    const diameterIn = Number(d)
    const widthIn = Number(w)
    const rimIn = Number(rim)
    if (!inRange(diameterIn, 20, 60)) {
      return nanTire(
        'En una medida en pulgadas (31x10.50 R15), el diámetro total debe estar entre 20 y 60 in.',
      )
    }
    if (!inRange(widthIn, 5, 25)) {
      return nanTire(
        'En una medida en pulgadas (31x10.50 R15), el ancho debe estar entre 5 y 25 in.',
      )
    }
    if (!inRange(rimIn, 8, 30)) {
      return nanTire(
        'El diámetro del rin debe estar entre 8 y 30 pulgadas (el número después de la R).',
      )
    }
    if (diameterIn <= rimIn + 2) {
      return nanTire(
        'El diámetro total debe ser mayor que el del rin: revise el orden (diámetro x ancho R rin).',
      )
    }
    const label = `${diameterIn}x${w}${construction === '-' ? '-' : ' R'}${rimIn}`
    const sidewallMm = ((diameterIn - rimIn) / 2) * MM_PER_INCH
    return applyService(
      geometry('flotation', label, widthIn * MM_PER_INCH, rimIn, sidewallMm),
      rest,
    )
  }

  return nanTire(FORMAT_ERROR)
}

export type TireComparisonInput = {
  original: string
  replacement: string
  /** Speed shown by the speedometer, km/h. */
  indicatedSpeed: number
}

export type TireComparisonResult = {
  valid: boolean
  error?: string
  original: TireResult
  replacement: TireResult
  /** Overall diameter difference (new − original), mm and percent. */
  diameterDiffMm: number
  diameterDiffPercent: number
  sidewallDiffMm: number
  widthDiffMm: number
  rimDiffIn: number
  /** Real speed when the speedometer shows 100 km/h, and at the indicated speed. */
  realSpeedAt100: number
  realSpeedAtIndicated: number
  /** Real distance when the odometer shows 100 km, and the error (real − shown), km. */
  realDistancePer100: number
  distanceErrorPer100: number
  /** Ride height change at the axle ≈ half the diameter difference, mm. */
  rideHeightChangeMm: number
  /** |diameterDiffPercent| ≤ DIAMETER_GUIDE_PERCENT (rule of thumb only). */
  withinGuide: boolean
}

/** Compares a replacement size against the original one (speedometer calibrated for the original). */
export function compareTires(input: TireComparisonInput): TireComparisonResult {
  const original = computeTire(input.original)
  const replacement = computeTire(input.replacement)
  const nan = Number.NaN
  const invalid = (error: string): TireComparisonResult => ({
    valid: false,
    error,
    original,
    replacement,
    diameterDiffMm: nan,
    diameterDiffPercent: nan,
    sidewallDiffMm: nan,
    widthDiffMm: nan,
    rimDiffIn: nan,
    realSpeedAt100: nan,
    realSpeedAtIndicated: nan,
    realDistancePer100: nan,
    distanceErrorPer100: nan,
    rideHeightChangeMm: nan,
    withinGuide: false,
  })

  if (!original.valid) return invalid(`Medida original: ${original.error}`)
  if (!replacement.valid) return invalid(`Medida nueva: ${replacement.error}`)
  if (!inRange(input.indicatedSpeed, 1, 400)) {
    return invalid('La velocidad del velocímetro debe estar entre 1 y 400 km/h.')
  }

  const ratio = replacement.diameterMm / original.diameterMm
  const diameterDiffMm = replacement.diameterMm - original.diameterMm
  const diameterDiffPercent = (ratio - 1) * 100
  const realDistancePer100 = 100 * ratio

  return {
    valid: true,
    original,
    replacement,
    diameterDiffMm,
    diameterDiffPercent,
    sidewallDiffMm: replacement.sidewallMm - original.sidewallMm,
    widthDiffMm: replacement.widthMm - original.widthMm,
    rimDiffIn: replacement.rimIn - original.rimIn,
    realSpeedAt100: 100 * ratio,
    realSpeedAtIndicated: input.indicatedSpeed * ratio,
    realDistancePer100,
    distanceErrorPer100: realDistancePer100 - 100,
    rideHeightChangeMm: diameterDiffMm / 2,
    withinGuide: Math.abs(diameterDiffPercent) <= DIAMETER_GUIDE_PERCENT,
  }
}
