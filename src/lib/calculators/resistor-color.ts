/**
 * Resistor color code (IEC 60062:2016), E-series membership (IEC 60063),
 * series/parallel combination and SMD 3/4-digit marking.
 *
 *   4 bands: d1 d2 × 10^m ± tol
 *   5 bands: d1 d2 d3 × 10^m ± tol
 *   6 bands: d1 d2 d3 × 10^m ± tol, TCR (ppm/K)
 *
 *   R_series   = R1 + R2 + … + Rn
 *   R_parallel = 1 / (1/R1 + 1/R2 + … + 1/Rn)
 *
 * SMD marking: 3 digits = 2 significant digits + power of ten (103 = 10 × 10³);
 * 4 digits = 3 significant digits + power of ten (1002 = 100 × 10²);
 * "R" marks the decimal point (4R7 = 4.7 Ω). EIA-96 (two digits + letter) is
 * deliberately not decoded.
 *
 * Values in the color table are those of IEC 60062:2016. Older charts and some
 * manufacturers use grey for ±0.05 %; the 2016 edition assigns ±0.05 % to
 * orange and ±0.01 % to grey.
 */

export type ColorId =
  | 'pink'
  | 'silver'
  | 'gold'
  | 'black'
  | 'brown'
  | 'red'
  | 'orange'
  | 'yellow'
  | 'green'
  | 'blue'
  | 'violet'
  | 'grey'
  | 'white'

export type BandColor = {
  id: ColorId
  /** Spanish name shown next to the band. */
  name: string
  /** Swatch color used to draw the band. */
  hex: string
  /** Significant digit, when the color can be a digit band. */
  digit?: number
  /** Power of ten of the multiplier band. */
  multiplierExp?: number
  /** Tolerance, ± percent. */
  tolerance?: number
  /** Temperature coefficient, ppm/K (6th band). */
  tcr?: number
}

/** IEC 60062:2016 resistor color code. */
export const COLORS: Record<ColorId, BandColor> = {
  pink: { id: 'pink', name: 'Rosa', hex: '#f48fb1', multiplierExp: -3 },
  silver: { id: 'silver', name: 'Plateado', hex: '#c0c0c0', multiplierExp: -2, tolerance: 10 },
  gold: { id: 'gold', name: 'Dorado', hex: '#c9a227', multiplierExp: -1, tolerance: 5 },
  black: { id: 'black', name: 'Negro', hex: '#111111', digit: 0, multiplierExp: 0, tcr: 250 },
  brown: {
    id: 'brown',
    name: 'Marrón',
    hex: '#7b4a12',
    digit: 1,
    multiplierExp: 1,
    tolerance: 1,
    tcr: 100,
  },
  red: {
    id: 'red',
    name: 'Rojo',
    hex: '#d32f2f',
    digit: 2,
    multiplierExp: 2,
    tolerance: 2,
    tcr: 50,
  },
  orange: {
    id: 'orange',
    name: 'Naranja',
    hex: '#f57c00',
    digit: 3,
    multiplierExp: 3,
    tolerance: 0.05,
    tcr: 15,
  },
  yellow: {
    id: 'yellow',
    name: 'Amarillo',
    hex: '#fdd835',
    digit: 4,
    multiplierExp: 4,
    tolerance: 0.02,
    tcr: 25,
  },
  green: {
    id: 'green',
    name: 'Verde',
    hex: '#2e7d32',
    digit: 5,
    multiplierExp: 5,
    tolerance: 0.5,
    tcr: 20,
  },
  blue: {
    id: 'blue',
    name: 'Azul',
    hex: '#1565c0',
    digit: 6,
    multiplierExp: 6,
    tolerance: 0.25,
    tcr: 10,
  },
  violet: {
    id: 'violet',
    name: 'Violeta',
    hex: '#7b1fa2',
    digit: 7,
    multiplierExp: 7,
    tolerance: 0.1,
    tcr: 5,
  },
  grey: {
    id: 'grey',
    name: 'Gris',
    hex: '#8a8a8a',
    digit: 8,
    multiplierExp: 8,
    tolerance: 0.01,
    tcr: 1,
  },
  white: { id: 'white', name: 'Blanco', hex: '#ffffff', digit: 9, multiplierExp: 9 },
}

/** Display order: digits first (black … white), then gold, silver, pink. */
const COLOR_ORDER: ColorId[] = [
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
  'gold',
  'silver',
  'pink',
]

export type BandCount = 4 | 5 | 6
export type BandRole = 'digit' | 'multiplier' | 'tolerance' | 'tcr'

const ROLE_FIELD: Record<BandRole, keyof BandColor> = {
  digit: 'digit',
  multiplier: 'multiplierExp',
  tolerance: 'tolerance',
  tcr: 'tcr',
}

export const ROLE_LABEL: Record<BandRole, string> = {
  digit: 'Cifra',
  multiplier: 'Multiplicador',
  tolerance: 'Tolerancia',
  tcr: 'Coef. de temperatura',
}

/** Meaning of each band, left to right, for 4, 5 or 6 bands. */
export function bandRoles(count: BandCount): BandRole[] {
  if (count === 4) return ['digit', 'digit', 'multiplier', 'tolerance']
  const five: BandRole[] = ['digit', 'digit', 'digit', 'multiplier', 'tolerance']
  return count === 5 ? five : [...five, 'tcr']
}

const hasRole = (id: ColorId, role: BandRole) => COLORS[id]?.[ROLE_FIELD[role]] !== undefined

/** Colors that carry a value for a band role, in display order. */
export function optionsForRole(role: BandRole): ColorId[] {
  return COLOR_ORDER.filter((id) => hasRole(id, role))
}

/** Human-readable value of a color in a role (e.g. "×100", "±5 %", "100 ppm/K"). */
export function roleValueText(id: ColorId, role: BandRole): string {
  const c = COLORS[id]
  if (!c) return ''
  if (role === 'digit') return String(c.digit)
  if (role === 'multiplier') return `×${formatPlain(10 ** (c.multiplierExp ?? 0))}`
  if (role === 'tolerance') return `±${formatPlain(c.tolerance ?? Number.NaN)} %`
  return `${c.tcr} ppm/K`
}

/** n × 10^exp computed so that negative powers divide (4.7, not 4.700000000000001). */
const applyExp = (n: number, exp: number) => (exp >= 0 ? n * 10 ** exp : n / 10 ** -exp)

export type DecodeResult = {
  valid: boolean
  error?: string
  warning?: string
  /** Nominal resistance, ohms. */
  ohms: number
  /** Tolerance, ± percent. */
  tolerance: number
  /** Temperature coefficient, ppm/K (6 bands only). */
  tcr?: number
  /** Minimum and maximum resistance from the tolerance, ohms. */
  min: number
  max: number
}

const invalidDecode = (error: string): DecodeResult => ({
  valid: false,
  error,
  ohms: Number.NaN,
  tolerance: Number.NaN,
  min: Number.NaN,
  max: Number.NaN,
})

/** Decodes 4, 5 or 6 color bands, read from the end opposite the tolerance band. */
export function decodeBands(bands: ColorId[]): DecodeResult {
  if (bands.length !== 4 && bands.length !== 5 && bands.length !== 6) {
    return invalidDecode('Elija una resistencia de 4, 5 o 6 bandas.')
  }
  const roles = bandRoles(bands.length as BandCount)
  for (let i = 0; i < roles.length; i++) {
    if (!hasRole(bands[i], roles[i])) {
      return invalidDecode(
        `El color de la banda ${i + 1} no es válido como ${ROLE_LABEL[roles[i]].toLowerCase()}.`,
      )
    }
  }
  const digitCount = roles.filter((r) => r === 'digit').length
  let significant = 0
  for (let i = 0; i < digitCount; i++)
    significant = significant * 10 + (COLORS[bands[i]].digit ?? 0)
  const ohms = applyExp(significant, COLORS[bands[digitCount]].multiplierExp ?? 0)
  const tolerance = COLORS[bands[digitCount + 1]].tolerance ?? Number.NaN
  const result: DecodeResult = {
    valid: true,
    ohms,
    tolerance,
    min: ohms * (1 - tolerance / 100),
    max: ohms * (1 + tolerance / 100),
  }
  if (bands.length === 6) result.tcr = COLORS[bands[5]].tcr
  if (bands[0] === 'black') {
    result.warning =
      'La primera banda casi nunca es negra: es probable que esté leyendo la resistencia al revés. Empiece por el extremo opuesto a la banda dorada, plateada o más separada.'
  }
  return result
}

export type OhmUnit = 'Ω' | 'kΩ' | 'MΩ' | 'GΩ'

/** Rounds away binary noise (4700 / 1000 = 4.7 exactly). */
const clean = (n: number) => Number.parseFloat(n.toPrecision(12))

/** Expresses ohms with the SI prefix that keeps the number between 1 and 1000. */
export function scaleOhms(ohms: number): { value: number; unit: OhmUnit } {
  const a = Math.abs(ohms)
  if (a >= 1e9) return { value: clean(ohms / 1e9), unit: 'GΩ' }
  if (a >= 1e6) return { value: clean(ohms / 1e6), unit: 'MΩ' }
  if (a >= 1e3) return { value: clean(ohms / 1e3), unit: 'kΩ' }
  return { value: clean(ohms), unit: 'Ω' }
}

const formatPlain = (n: number, decimals = 3) =>
  Number.isFinite(n)
    ? n.toLocaleString('es-AR', { maximumFractionDigits: decimals, minimumFractionDigits: 0 })
    : '—'

/** "4,7 kΩ" — Spanish decimal comma, up to `decimals` decimals (3 significant-ish). */
export function formatOhms(ohms: number, decimals?: number): string {
  if (!Number.isFinite(ohms)) return '—'
  const { value, unit } = scaleOhms(ohms)
  // Default: 3 significant figures for the scaled number, at most 3 decimals.
  const d =
    decimals ??
    (value === 0 ? 0 : Math.min(3, Math.max(0, 2 - Math.floor(Math.log10(Math.abs(value))))))
  return `${formatPlain(value, d)} ${unit}`
}

/** IEC 60063 E12 series, one decade. */
export const E12 = [10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82]
/** IEC 60063 E24 series, one decade. */
export const E24 = [
  10, 11, 12, 13, 15, 16, 18, 20, 22, 24, 27, 30, 33, 36, 39, 43, 47, 51, 56, 62, 68, 75, 82, 91,
]

/** Two-digit mantissa in [10, 100) and its decade exponent: ohms = mantissa × 10^exp. */
const mantissa2 = (ohms: number) => {
  let exp = Math.floor(Math.log10(ohms)) - 1
  let m = clean(applyExp(ohms, -exp))
  if (m >= 100) {
    exp += 1
    m = clean(m / 10)
  } else if (m < 10) {
    exp -= 1
    m = clean(m * 10)
  }
  return { m, exp }
}

/** True when the value (any decade) is a member of the given E-series. */
export function isInESeries(ohms: number, series: number[]): boolean {
  if (!Number.isFinite(ohms) || ohms <= 0) return false
  return series.includes(mantissa2(ohms).m)
}

/** Closest value of the series by ratio (logarithmic distance), any decade. */
export function nearestESeries(ohms: number, series: number[]): number {
  if (!Number.isFinite(ohms) || ohms <= 0) return Number.NaN
  const { exp } = mantissa2(ohms)
  let best = Number.NaN
  let bestDist = Number.POSITIVE_INFINITY
  for (const e of [exp - 1, exp, exp + 1]) {
    for (const s of series) {
      const candidate = clean(applyExp(s, e))
      const dist = Math.abs(Math.log(candidate / ohms))
      if (dist < bestDist - 1e-12) {
        best = candidate
        bestDist = dist
      }
    }
  }
  return best
}

export type EncodeInput = {
  /** Resistance, ohms. */
  ohms: number
  bands: BandCount
  /** Tolerance band color. */
  tolerance: ColorId
  /** Temperature coefficient color (6 bands only). */
  tcr?: ColorId
}

export type EncodeResult = {
  valid: boolean
  error?: string
  /** Band colors, left to right; empty when invalid. */
  colors: ColorId[]
  inE12: boolean
  inE24: boolean
}

const MIN_EXP = -3 // pink
const MAX_EXP = 9 // white

const invalidEncode = (error: string): EncodeResult => ({
  valid: false,
  error,
  colors: [],
  inE12: false,
  inE24: false,
})

const DIGIT_COLOR = optionsForRole('digit') // index = digit

/** Colors for a resistance with 4, 5 or 6 bands. */
export function encodeResistance({ ohms, bands, tolerance, tcr }: EncodeInput): EncodeResult {
  if (!Number.isFinite(ohms) || ohms <= 0) {
    return invalidEncode('Ingrese un valor de resistencia mayor que cero.')
  }
  if (!hasRole(tolerance, 'tolerance')) {
    return invalidEncode('Elija un color de tolerancia válido.')
  }
  if (bands === 6 && (tcr === undefined || !hasRole(tcr, 'tcr'))) {
    return invalidEncode('Elija un color de coeficiente de temperatura válido.')
  }
  const k = bands === 4 ? 2 : 3
  let exp = Math.floor(Math.log10(ohms)) - (k - 1)
  let n = applyExp(ohms, -exp)
  // Correct log10 rounding at decade boundaries.
  if (Math.round(n) >= 10 ** k) {
    exp += 1
    n = applyExp(ohms, -exp)
  } else if (Math.round(n) < 10 ** (k - 1)) {
    exp -= 1
    n = applyExp(ohms, -exp)
  }
  const rounded = Math.round(n)
  if (Math.abs(n - rounded) > 1e-9 * rounded) {
    return invalidEncode(
      `Con ${bands} bandas solo hay ${k} cifras significativas: este valor necesita más. Redondéelo o use ${bands === 4 ? '5 o 6 bandas' : 'otro valor'}.`,
    )
  }
  const min = applyExp(10 ** (k - 1), MIN_EXP)
  const max = applyExp(10 ** k - 1, MAX_EXP)
  if (exp < MIN_EXP || exp > MAX_EXP) {
    return invalidEncode(
      `Con ${bands} bandas el código de colores va de ${formatOhms(min)} a ${formatOhms(max)}.`,
    )
  }
  const digits = String(rounded).split('').map(Number)
  const multiplier = COLOR_ORDER.find((id) => COLORS[id].multiplierExp === exp) as ColorId
  const colors: ColorId[] = [...digits.map((d) => DIGIT_COLOR[d]), multiplier, tolerance]
  if (bands === 6 && tcr) colors.push(tcr)
  return {
    valid: true,
    colors,
    inE12: isInESeries(ohms, E12),
    inE24: isInESeries(ohms, E24),
  }
}

export const MAX_RESISTORS = 6

export type CombineResult = {
  valid: boolean
  error?: string
  /** R1 + R2 + … ohms. */
  series: number
  /** 1 / Σ(1/R), ohms. */
  parallel: number
  count: number
}

const invalidCombine = (error: string, count: number): CombineResult => ({
  valid: false,
  error,
  series: Number.NaN,
  parallel: Number.NaN,
  count,
})

/** Equivalent resistance of 2 to MAX_RESISTORS resistors in series and in parallel. */
export function combineResistors(values: number[]): CombineResult {
  if (values.length < 2) return invalidCombine('Ingrese al menos 2 resistencias.', values.length)
  if (values.length > MAX_RESISTORS) {
    return invalidCombine(`Puede combinar hasta ${MAX_RESISTORS} resistencias.`, values.length)
  }
  for (let i = 0; i < values.length; i++) {
    if (!Number.isFinite(values[i]) || values[i] <= 0) {
      return invalidCombine(
        `Ingrese un valor mayor que cero en la resistencia ${i + 1}.`,
        values.length,
      )
    }
  }
  const series = values.reduce((s, r) => s + r, 0)
  const conductance = values.reduce((s, r) => s + 1 / r, 0)
  return { valid: true, series, parallel: 1 / conductance, count: values.length }
}

export type SmdKind = '3-digit' | '4-digit' | 'r-notation' | 'jumper'

export type SmdResult = {
  valid: boolean
  error?: string
  kind?: SmdKind
  ohms: number
  /** Short explanation of how the code was read. */
  explanation?: string
}

const SUPERSCRIPT = ['⁰', '¹', '²', '³', '⁴', '⁵', '⁶', '⁷']

const invalidSmd = (error: string): SmdResult => ({ valid: false, error, ohms: Number.NaN })

/** Decodes SMD resistor markings: 3 or 4 digits, or digits with R as decimal point. */
export function decodeSmd(raw: string): SmdResult {
  const code = raw.trim().toUpperCase()
  if (code === '') return invalidSmd('Escriba el código impreso en la resistencia.')
  if (/^0{1,4}$/.test(code)) {
    return {
      valid: true,
      kind: 'jumper',
      ohms: 0,
      explanation: 'Un código de solo ceros indica un puente de 0 Ω (jumper).',
    }
  }
  if (/^\d*R\d*$/.test(code) && code.length >= 2 && code.length <= 4) {
    const ohms = Number(code.replace('R', '.'))
    if (Number.isFinite(ohms) && ohms > 0) {
      return {
        valid: true,
        kind: 'r-notation',
        ohms,
        explanation: `La R marca la coma decimal: ${code} = ${formatPlain(ohms, 3)} Ω.`,
      }
    }
  }
  if (/^\d{3,4}$/.test(code)) {
    const sig = code.slice(0, -1)
    const exp = Number(code.slice(-1))
    if (exp > 7) {
      return invalidSmd(
        `Un último dígito ${exp} no es un multiplicador habitual; algunos fabricantes lo usan para valores menores que 10 Ω. Consulte la hoja de datos.`,
      )
    }
    const ohms = applyExp(Number(sig), exp)
    return {
      valid: true,
      kind: code.length === 3 ? '3-digit' : '4-digit',
      ohms,
      explanation: `${sig} × 10${SUPERSCRIPT[exp]} = ${sig} × ${formatPlain(10 ** exp, 0)} = ${formatOhms(ohms)}`,
    }
  }
  return invalidSmd(
    'Formato no reconocido. Use 3 dígitos (103), 4 dígitos (1002) o la R como coma (4R7). Los códigos EIA-96 (dos números y una letra, como 01C) no se decodifican aquí.',
  )
}
