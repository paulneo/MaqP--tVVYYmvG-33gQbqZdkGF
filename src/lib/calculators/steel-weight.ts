/**
 * Weight of steel (and aluminium) plates, bars, tubes, angles and schedule pipe.
 *
 *   weight = volume × density                     ρ in kg/m³
 *   kg/m   = A (mm²) × ρ × 10⁻⁶                   A = cross-section area
 *   kg/m²  = t (mm) × ρ / 1000                    plate of thickness t
 *
 * Cross-section areas (all dimensions in mm):
 *   round bar Ø d              A = π d² / 4
 *   square bar of side a       A = a²
 *   hexagon, s across flats    A = (√3 / 2) s²
 *   flat bar b × t             A = b t
 *   round tube OD D, wall t    A = π (D − t) t           (= π/4 (D² − (D − 2t)²))
 *   rect. tube B × H × t       A = 2t (B + H − 2t)       sharp corners (real tube has radii)
 *   angle a × b × t            A = t (a + b − t)         sharp corners, no root/toe radius
 *   schedule pipe              round tube with OD and wall from ASME B36.10M
 *
 * With ρ = 7850 kg/m³ the pipe formula equals the ASME B36.10M plain-end weight
 * W = 0.0246615 (D − t) t (kg/m, D and t in mm).
 *
 * Densities: carbon steel 7850 kg/m³ (EN 1993-1-1 §3.2.6; AISC uses 490 lb/ft³ ≈ 7849);
 * stainless 304 ≈ 7930 kg/m³ (value used in commercial stainless plate tables; EN 10088-1
 * lists 7.9 g/cm³ for 1.4301); aluminium 2700 kg/m³ (pure Al and alloy 6061, Aluminum
 * Association).
 */

export type MaterialId = 'carbon' | 'stainless304' | 'aluminum'

export const MATERIALS: Record<MaterialId, { label: string; density: number; source: string }> = {
  carbon: {
    label: 'Acero al carbono (A36, estructural)',
    density: 7850,
    source: 'EN 1993-1-1 §3.2.6',
  },
  stainless304: {
    label: 'Acero inoxidable 304',
    density: 7930,
    source: 'tablas comerciales de inoxidable; EN 10088-1 indica 7,9 g/cm³ para 1.4301',
  },
  aluminum: {
    label: 'Aluminio',
    density: 2700,
    source: 'aluminio puro y aleación 6061 (Aluminum Association)',
  },
}

/** 1 kg/m expressed in lb/ft: 0.3048 m/ft ÷ 0.45359237 kg/lb. */
export const KG_PER_M_TO_LB_PER_FT = 0.3048 / 0.45359237

export type LengthUnit = 'mm' | 'cm' | 'm' | 'in' | 'ft'

export const MM_PER_UNIT: Record<LengthUnit, number> = {
  mm: 1,
  cm: 10,
  m: 1000,
  in: 25.4,
  ft: 304.8,
}

const UNIT_SUFFIX = /\s*(mm|cm|m|in|pulg(adas)?|ft|pies|"|”|'|’)$/i
const DECIMAL = /^(\d+(?:[.,]\d+)?|[.,]\d+)$/
const FRACTION = /^(\d+)\/(\d+)$/
const MIXED = /^(\d+)(?:\s+|\s*-\s*)(\d+)\/(\d+)$/

/**
 * Parses a positive number typed as a decimal ("0.375", "2,5"), a fraction ("1/4") or a
 * mixed number ("1 1/2", "1-1/2"), with an optional trailing unit mark ("1/2\"", "6 mm").
 * Returns NaN when the text is not one of those forms.
 */
export function parseInches(text: string): number {
  const s = text.trim().replace(UNIT_SUFFIX, '').trim()
  if (DECIMAL.test(s)) return Number(s.replace(',', '.'))
  const f = FRACTION.exec(s)
  if (f) {
    const den = Number(f[2])
    return den === 0 ? Number.NaN : Number(f[1]) / den
  }
  const m = MIXED.exec(s)
  if (m) {
    const den = Number(m[3])
    return den === 0 ? Number.NaN : Number(m[1]) + Number(m[2]) / den
  }
  return Number.NaN
}

/** Parses a length typed in the given unit (fractions allowed) and returns millimetres. */
export function parseLength(text: string, unit: LengthUnit): number {
  return parseInches(text) * MM_PER_UNIT[unit]
}

/** Reduces n/16 to a mixed fraction: 4 → "1/4", 24 → "1 1/2", 16 → "1". */
const sixteenths = (n16: number): string => {
  const whole = Math.floor(n16 / 16)
  let num = n16 % 16
  let den = 16
  while (num > 0 && num % 2 === 0) {
    num /= 2
    den /= 2
  }
  if (num === 0) return String(whole)
  return whole > 0 ? `${whole} ${num}/${den}` : `${num}/${den}`
}

/**
 * Writes a length in millimetres as text in the given unit, so that parseLength reads it back:
 * inches as fractions when they fall on 1/16" (6.35 mm → "1/4"), otherwise decimals
 * (2 for mm, 3 for the other units). Empty string for non-positive or non-finite values.
 */
export function formatLength(mm: number, unit: LengthUnit): string {
  if (!Number.isFinite(mm) || mm <= 0) return ''
  const v = mm / MM_PER_UNIT[unit]
  if (unit === 'in') {
    const n16 = Math.round(v * 16)
    if (n16 > 0 && Math.abs(v * 16 - n16) < 1e-6) return sixteenths(n16)
  }
  return String(Number(v.toFixed(unit === 'mm' ? 2 : 3)))
}

export type PipeSchedule = '40' | '80'

export type PipeSize = {
  /** Nominal pipe size, inches, as written in Mexico ("1-1/2"). */
  nps: string
  /** Metric designation DN. */
  dn: number
  /** Outside diameter, mm. */
  odMm: number
  /** Schedule 40 wall, mm. */
  sch40: number
  /** Schedule 80 wall, mm. */
  sch80: number
}

/**
 * ASME B36.10M: outside diameter and wall thickness of welded and seamless wrought steel pipe,
 * NPS 1/2" to 8". Larger sizes are left out on purpose: the metric OD rounding of NPS 10 and 12
 * differs between sources (273.0/273.1 mm, 323.8/323.9 mm), so they are not listed here.
 */
export const PIPE_SIZES: readonly PipeSize[] = [
  { nps: '1/2', dn: 15, odMm: 21.3, sch40: 2.77, sch80: 3.73 },
  { nps: '3/4', dn: 20, odMm: 26.7, sch40: 2.87, sch80: 3.91 },
  { nps: '1', dn: 25, odMm: 33.4, sch40: 3.38, sch80: 4.55 },
  { nps: '1-1/4', dn: 32, odMm: 42.2, sch40: 3.56, sch80: 4.85 },
  { nps: '1-1/2', dn: 40, odMm: 48.3, sch40: 3.68, sch80: 5.08 },
  { nps: '2', dn: 50, odMm: 60.3, sch40: 3.91, sch80: 5.54 },
  { nps: '2-1/2', dn: 65, odMm: 73.0, sch40: 5.16, sch80: 7.01 },
  { nps: '3', dn: 80, odMm: 88.9, sch40: 5.49, sch80: 7.62 },
  { nps: '3-1/2', dn: 90, odMm: 101.6, sch40: 5.74, sch80: 8.08 },
  { nps: '4', dn: 100, odMm: 114.3, sch40: 6.02, sch80: 8.56 },
  { nps: '5', dn: 125, odMm: 141.3, sch40: 6.55, sch80: 9.53 },
  { nps: '6', dn: 150, odMm: 168.3, sch40: 7.11, sch80: 10.97 },
  { nps: '8', dn: 200, odMm: 219.1, sch40: 8.18, sch80: 12.7 },
]

export type PipeDimensions = { odMm: number; wallMm: number; idMm: number }

/** OD, wall and ID of a schedule 40/80 pipe, or null if the NPS is not in the table. */
export function pipeDimensions(nps: string, schedule: PipeSchedule): PipeDimensions | null {
  const p = PIPE_SIZES.find((s) => s.nps === nps)
  if (!p) return null
  const wallMm = schedule === '80' ? p.sch80 : p.sch40
  return { odMm: p.odMm, wallMm, idMm: p.odMm - 2 * wallMm }
}

export type SectionInput =
  | { shape: 'round'; d: number }
  | { shape: 'square'; a: number }
  | { shape: 'hex'; s: number }
  | { shape: 'flat'; b: number; t: number }
  | { shape: 'roundTube'; D: number; t: number }
  | { shape: 'rectTube'; B: number; H: number; t: number }
  | { shape: 'angle'; a: number; b: number; t: number }
  | { shape: 'pipe'; nps: string; schedule: PipeSchedule }

export type Shape = SectionInput['shape'] | 'plate'

export type SectionResult = {
  valid: boolean
  error?: string
  /** Cross-section area, mm². */
  areaMm2: number
  /** Simplification the user should know about (sharp corners, no radii). */
  note?: string
  /** Pipe dimensions from ASME B36.10M, for schedule pipe only. */
  pipe?: PipeDimensions
}

const isPositive = (n: number) => Number.isFinite(n) && n > 0

const invalidSection = (error: string): SectionResult => ({
  valid: false,
  error,
  areaMm2: Number.NaN,
})

const NOTE_RECT =
  'Calculado con esquinas en ángulo recto. El perfil real tiene esquinas redondeadas y pesa algo menos; el peso de compra lo da la tabla del fabricante.'
const NOTE_ANGLE =
  'Calculado con esquinas en ángulo recto, sin el radio de raíz ni el de las puntas de las alas. El peso de catálogo difiere poco; para compra use la tabla del fabricante.'

/** Cross-section area in mm² for every bar, tube, angle and pipe shape. */
export function sectionArea(input: SectionInput): SectionResult {
  switch (input.shape) {
    case 'round':
      if (!isPositive(input.d)) return invalidSection('Ingrese un diámetro mayor que cero.')
      return { valid: true, areaMm2: (Math.PI * input.d * input.d) / 4 }
    case 'square':
      if (!isPositive(input.a)) return invalidSection('Ingrese un lado mayor que cero.')
      return { valid: true, areaMm2: input.a * input.a }
    case 'hex':
      if (!isPositive(input.s)) {
        return invalidSection('Ingrese la medida entre caras planas, mayor que cero.')
      }
      return { valid: true, areaMm2: (Math.sqrt(3) / 2) * input.s * input.s }
    case 'flat':
      if (!isPositive(input.b)) return invalidSection('Ingrese un ancho mayor que cero.')
      if (!isPositive(input.t)) return invalidSection('Ingrese un espesor mayor que cero.')
      return { valid: true, areaMm2: input.b * input.t }
    case 'roundTube':
      if (!isPositive(input.D))
        return invalidSection('Ingrese un diámetro exterior mayor que cero.')
      if (!isPositive(input.t)) return invalidSection('Ingrese un espesor de pared mayor que cero.')
      if (input.t >= input.D / 2) {
        return invalidSection(
          'El espesor de pared debe ser menor que la mitad del diámetro exterior: si no, el tubo sería macizo.',
        )
      }
      return { valid: true, areaMm2: Math.PI * (input.D - input.t) * input.t }
    case 'rectTube': {
      if (!isPositive(input.B) || !isPositive(input.H)) {
        return invalidSection('Ingrese los dos lados del perfil, mayores que cero.')
      }
      if (!isPositive(input.t)) return invalidSection('Ingrese un espesor de pared mayor que cero.')
      if (input.t >= Math.min(input.B, input.H) / 2) {
        return invalidSection('El espesor de pared debe ser menor que la mitad del lado menor.')
      }
      return {
        valid: true,
        areaMm2: 2 * input.t * (input.B + input.H - 2 * input.t),
        note: NOTE_RECT,
      }
    }
    case 'angle':
      if (!isPositive(input.a) || !isPositive(input.b)) {
        return invalidSection('Ingrese las dos alas del ángulo, mayores que cero.')
      }
      if (!isPositive(input.t)) return invalidSection('Ingrese un espesor mayor que cero.')
      if (input.t >= Math.min(input.a, input.b)) {
        return invalidSection('El espesor debe ser menor que el ala más corta.')
      }
      return { valid: true, areaMm2: input.t * (input.a + input.b - input.t), note: NOTE_ANGLE }
    case 'pipe': {
      const pipe = pipeDimensions(input.nps, input.schedule)
      if (!pipe) return invalidSection('Elija un diámetro nominal (NPS) de la lista.')
      return { valid: true, areaMm2: Math.PI * (pipe.odMm - pipe.wallMm) * pipe.wallMm, pipe }
    }
  }
}

type CommonInput = {
  /** Density, kg/m³. */
  density: number
  /** Number of pieces (whole number ≥ 1). */
  quantity: number
  /** Optional price per kg; empty, zero or NaN means "no cost". */
  pricePerKg?: number | null
}

type CostFields = {
  kgPerPiece: number
  totalKg: number
  /** True when a positive price per kg was given. */
  hasCost: boolean
  /** Total cost in the currency of the price; NaN without a price. */
  totalCost: number
}

/** Shared validation of density, quantity and price; returns an error message or null. */
const commonError = ({ density, quantity, pricePerKg }: CommonInput): string | null => {
  if (!isPositive(density)) return 'Ingrese una densidad mayor que cero.'
  if (!isPositive(quantity) || !Number.isInteger(quantity)) {
    return 'Ingrese un número de piezas entero, mayor o igual que 1.'
  }
  if (typeof pricePerKg === 'number' && pricePerKg < 0)
    return 'El precio por kg no puede ser negativo.'
  return null
}

const costFields = (
  kgPerPiece: number,
  quantity: number,
  pricePerKg?: number | null,
): CostFields => {
  const totalKg = kgPerPiece * quantity
  const hasCost = typeof pricePerKg === 'number' && isPositive(pricePerKg)
  return {
    kgPerPiece,
    totalKg,
    hasCost,
    totalCost: hasCost ? totalKg * (pricePerKg as number) : Number.NaN,
  }
}

const NO_COST: CostFields = {
  kgPerPiece: Number.NaN,
  totalKg: Number.NaN,
  hasCost: false,
  totalCost: Number.NaN,
}

export type PlateInput = CommonInput & {
  lengthMm: number
  widthMm: number
  thicknessMm: number
}

export type PlateResult = CostFields & {
  valid: boolean
  error?: string
  /** Weight per square metre of plate, kg/m². */
  kgPerM2: number
  /** Area of one plate, m². */
  areaM2PerPiece: number
}

const invalidPlate = (error: string): PlateResult => ({
  valid: false,
  error,
  ...NO_COST,
  kgPerM2: Number.NaN,
  areaM2PerPiece: Number.NaN,
})

/** Weight of a plate (plancha, placa, lámina): length × width × thickness × density. */
export function plateWeight(input: PlateInput): PlateResult {
  const { lengthMm, widthMm, thicknessMm, density, quantity, pricePerKg } = input
  if (!isPositive(lengthMm)) return invalidPlate('Ingrese un largo de plancha mayor que cero.')
  if (!isPositive(widthMm)) return invalidPlate('Ingrese un ancho de plancha mayor que cero.')
  if (!isPositive(thicknessMm)) return invalidPlate('Ingrese un espesor mayor que cero.')
  const err = commonError(input)
  if (err) return invalidPlate(err)
  const areaM2PerPiece = (lengthMm / 1000) * (widthMm / 1000)
  const kgPerM2 = (thicknessMm / 1000) * density
  return {
    valid: true,
    kgPerM2,
    areaM2PerPiece,
    ...costFields(areaM2PerPiece * kgPerM2, quantity, pricePerKg),
  }
}

export type BarInput = CommonInput & {
  section: SectionInput
  /** Length of one piece, metres. */
  lengthM: number
}

export type BarResult = CostFields & {
  valid: boolean
  error?: string
  areaMm2: number
  kgPerM: number
  lbPerFt: number
  note?: string
  pipe?: PipeDimensions
}

const invalidBar = (error: string): BarResult => ({
  valid: false,
  error,
  ...NO_COST,
  areaMm2: Number.NaN,
  kgPerM: Number.NaN,
  lbPerFt: Number.NaN,
})

/** Weight per metre, per piece and in total of a bar, tube, angle or schedule pipe. */
export function barWeight(input: BarInput): BarResult {
  const section = sectionArea(input.section)
  if (!section.valid) return invalidBar(section.error ?? 'Revise las medidas del perfil.')
  if (!isPositive(input.lengthM)) return invalidBar('Ingrese un largo de pieza mayor que cero.')
  const err = commonError(input)
  if (err) return invalidBar(err)
  const kgPerM = section.areaMm2 * 1e-6 * input.density
  return {
    valid: true,
    areaMm2: section.areaMm2,
    kgPerM,
    lbPerFt: kgPerM * KG_PER_M_TO_LB_PER_FT,
    note: section.note,
    pipe: section.pipe,
    ...costFields(kgPerM * input.lengthM, input.quantity, input.pricePerKg),
  }
}
