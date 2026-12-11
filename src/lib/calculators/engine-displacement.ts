/**
 * Engine displacement (swept volume) and compression ratio.
 *
 *   Vd  (cm³) = π / 4 × B² × S / 1000              swept volume of one cylinder, B and S in mm
 *   Vt  (cm³) = Vd × z                              total displacement, z cylinders
 *   in³       = cm³ / 16.387064                     (1 in = 25.4 mm exactly)
 *   B/S                                             bore/stroke ratio; within ±1 % of 1 is
 *                                                   called "square" here (a site convention)
 *
 *   Compression ratio, per cylinder:
 *   CR  = (Vd + Vc) / Vc
 *   Vc  = Vchamber + Vgasket + Vdeck + Vpiston      total clearance volume at TDC, cm³
 *   Vgasket = π / 4 × Bg² × tg / 1000               gasket bore Bg and compressed thickness tg, mm
 *   Vdeck   = π / 4 × B² × h / 1000                 h > 0: piston below the deck at TDC
 *                                                   h < 0: piston above the deck
 *   Vpiston                                         > 0: dish or valve reliefs; < 0: dome
 *   Inverse: Vc = Vd / (CR − 1), and Vchamber = Vc − (Vgasket + Vdeck + Vpiston).
 *
 * The geometry is the same for two-stroke and four-stroke engines.
 */

export const MM_PER_INCH = 25.4
export const CC_PER_CUBIC_INCH = 16.387064
/** Bore/stroke ratios within this fraction of 1 are classified as square (convention). */
export const SQUARE_TOLERANCE = 0.01
export const MAX_CYLINDERS = 16

export type LengthUnit = 'mm' | 'in'
export type BoreStrokeClass = 'oversquare' | 'square' | 'undersquare'

export const BORE_STROKE_LABELS: Record<BoreStrokeClass, string> = {
  oversquare: 'Supercuadrado (diámetro mayor que la carrera)',
  square: 'Cuadrado (diámetro ≈ carrera)',
  undersquare: 'Alargado o de carrera larga (carrera mayor que el diámetro)',
}

export type DisplacementInput = {
  /** Cylinder bore (diameter), in `unit`. */
  bore: number
  /** Piston stroke, in `unit`. */
  stroke: number
  /** Number of cylinders, integer 1..16. */
  cylinders: number
  unit: LengthUnit
}

export type DisplacementResult = {
  valid: boolean
  error?: string
  boreMm: number
  strokeMm: number
  /** Swept volume of one cylinder, cm³ (cc). */
  unitCc: number
  /** Total displacement, cm³ (cc). */
  totalCc: number
  unitLiters: number
  totalLiters: number
  unitCubicInches: number
  totalCubicInches: number
  /** Bore divided by stroke. */
  boreStrokeRatio: number
  boreStrokeClass: BoreStrokeClass | null
}

const isPositive = (n: number) => Number.isFinite(n) && n > 0

/** Converts a length in `unit` to millimetres. */
export function toMm(value: number, unit: LengthUnit): number {
  return unit === 'in' ? value * MM_PER_INCH : value
}

/** Area of a circle of diameter d (mm) times a height h (mm), in cm³. */
const cylinderVolumeCc = (diameterMm: number, heightMm: number) =>
  ((Math.PI / 4) * diameterMm * diameterMm * heightMm) / 1000

export function classifyBoreStroke(ratio: number): BoreStrokeClass | null {
  if (!isPositive(ratio)) return null
  // The small epsilon keeps exact band limits such as 101/100 inside the band.
  if (Math.abs(ratio - 1) <= SQUARE_TOLERANCE + 1e-9) return 'square'
  return ratio > 1 ? 'oversquare' : 'undersquare'
}

function invalidDisplacement(error: string): DisplacementResult {
  const nan = Number.NaN
  return {
    valid: false,
    error,
    boreMm: nan,
    strokeMm: nan,
    unitCc: nan,
    totalCc: nan,
    unitLiters: nan,
    totalLiters: nan,
    unitCubicInches: nan,
    totalCubicInches: nan,
    boreStrokeRatio: nan,
    boreStrokeClass: null,
  }
}

export function computeDisplacement(input: DisplacementInput): DisplacementResult {
  const { bore, stroke, cylinders, unit } = input

  if (unit !== 'mm' && unit !== 'in') {
    return invalidDisplacement('Elija la unidad de medida: milímetros o pulgadas.')
  }
  if (!isPositive(bore)) {
    return invalidDisplacement('Ingrese un diámetro del cilindro (calibre) mayor que cero.')
  }
  if (!isPositive(stroke)) {
    return invalidDisplacement('Ingrese una carrera del pistón mayor que cero.')
  }
  if (!Number.isInteger(cylinders) || cylinders < 1 || cylinders > MAX_CYLINDERS) {
    return invalidDisplacement(
      `El número de cilindros debe ser un número entero entre 1 y ${MAX_CYLINDERS}.`,
    )
  }

  const boreMm = toMm(bore, unit)
  const strokeMm = toMm(stroke, unit)
  const unitCc = cylinderVolumeCc(boreMm, strokeMm)
  const totalCc = unitCc * cylinders
  const boreStrokeRatio = boreMm / strokeMm

  return {
    valid: true,
    boreMm,
    strokeMm,
    unitCc,
    totalCc,
    unitLiters: unitCc / 1000,
    totalLiters: totalCc / 1000,
    unitCubicInches: unitCc / CC_PER_CUBIC_INCH,
    totalCubicInches: totalCc / CC_PER_CUBIC_INCH,
    boreStrokeRatio,
    boreStrokeClass: classifyBoreStroke(boreStrokeRatio),
  }
}

/** Optional volumes that add to (or subtract from) the head chamber volume. */
export type ClearanceExtras = {
  /** Cylinder bore, mm (used for the deck volume). */
  boreMm: number
  /** Head gasket bore, mm (0 when no gasket volume is entered). */
  gasketBoreMm: number
  /** Compressed head gasket thickness, mm (≥ 0). */
  gasketThicknessMm: number
  /** Piston-to-deck distance at TDC, mm: positive below the deck, negative above it. */
  deckHeightMm: number
  /** Piston crown volume, cm³: positive for a dish or valve reliefs, negative for a dome. */
  pistonVolumeCc: number
}

export type CompressionInput = ClearanceExtras & {
  /** Swept volume of one cylinder, cm³. */
  sweptVolumeCc: number
  /** Combustion chamber volume in the head, cm³ (or the whole clearance volume). */
  chamberCc: number
}

export type CompressionResult = {
  valid: boolean
  error?: string
  gasketVolumeCc: number
  deckVolumeCc: number
  /** Total clearance volume at TDC, cm³. */
  clearanceVolumeCc: number
  compressionRatio: number
}

export type RequiredChamberInput = ClearanceExtras & {
  /** Swept volume of one cylinder, cm³. */
  sweptVolumeCc: number
  /** Target compression ratio, greater than 1. */
  targetRatio: number
}

export type RequiredChamberResult = {
  valid: boolean
  error?: string
  gasketVolumeCc: number
  deckVolumeCc: number
  /** Total clearance volume needed at TDC, cm³. */
  clearanceVolumeCc: number
  /** Head chamber volume needed once gasket, deck and piston volumes are counted, cm³. */
  chamberCc: number
}

type ExtrasVolumes = { error?: string; gasketVolumeCc: number; deckVolumeCc: number }

function extrasVolumes(extras: ClearanceExtras): ExtrasVolumes {
  const { boreMm, gasketBoreMm, gasketThicknessMm, deckHeightMm, pistonVolumeCc } = extras
  const fail = (error: string): ExtrasVolumes => ({
    error,
    gasketVolumeCc: Number.NaN,
    deckVolumeCc: Number.NaN,
  })

  if (!Number.isFinite(gasketThicknessMm) || gasketThicknessMm < 0) {
    return fail('El espesor de la junta debe ser cero o mayor (use 0 si no lo considera).')
  }
  if (!Number.isFinite(gasketBoreMm) || gasketBoreMm < 0) {
    return fail('El diámetro de la junta debe ser cero o mayor.')
  }
  if (gasketThicknessMm > 0 && gasketBoreMm === 0) {
    return fail('Ingrese el diámetro interior de la junta para calcular su volumen.')
  }
  if (!Number.isFinite(deckHeightMm)) {
    return fail('Ingrese la altura de deck (use 0 si no la considera).')
  }
  if (deckHeightMm !== 0 && !isPositive(boreMm)) {
    return fail('Falta el diámetro del cilindro para calcular el volumen de deck.')
  }
  if (!Number.isFinite(pistonVolumeCc)) {
    return fail('Ingrese el volumen del pistón (use 0 si no lo considera).')
  }

  return {
    gasketVolumeCc: gasketThicknessMm > 0 ? cylinderVolumeCc(gasketBoreMm, gasketThicknessMm) : 0,
    deckVolumeCc: deckHeightMm !== 0 ? cylinderVolumeCc(boreMm, deckHeightMm) : 0,
  }
}

const NON_POSITIVE_CLEARANCE =
  'El volumen total de compresión resulta cero o negativo: revise el signo del pistón (domo negativo, cavidad positiva) y de la altura de deck (pistón sobre el bloque, negativa).'

export function computeCompressionRatio(input: CompressionInput): CompressionResult {
  const { sweptVolumeCc, chamberCc } = input
  const fail = (error: string): CompressionResult => ({
    valid: false,
    error,
    gasketVolumeCc: Number.NaN,
    deckVolumeCc: Number.NaN,
    clearanceVolumeCc: Number.NaN,
    compressionRatio: Number.NaN,
  })

  if (!isPositive(sweptVolumeCc)) {
    return fail('Primero calcule una cilindrada válida (diámetro, carrera y cilindros).')
  }
  if (!isPositive(chamberCc)) {
    return fail('Ingrese el volumen de la cámara de combustión en cc, mayor que cero.')
  }
  const extras = extrasVolumes(input)
  if (extras.error) return fail(extras.error)

  const clearanceVolumeCc =
    chamberCc + extras.gasketVolumeCc + extras.deckVolumeCc + input.pistonVolumeCc
  if (!(clearanceVolumeCc > 0)) return fail(NON_POSITIVE_CLEARANCE)

  return {
    valid: true,
    gasketVolumeCc: extras.gasketVolumeCc,
    deckVolumeCc: extras.deckVolumeCc,
    clearanceVolumeCc,
    compressionRatio: (sweptVolumeCc + clearanceVolumeCc) / clearanceVolumeCc,
  }
}

export function requiredChamberVolume(input: RequiredChamberInput): RequiredChamberResult {
  const { sweptVolumeCc, targetRatio } = input
  const fail = (error: string): RequiredChamberResult => ({
    valid: false,
    error,
    gasketVolumeCc: Number.NaN,
    deckVolumeCc: Number.NaN,
    clearanceVolumeCc: Number.NaN,
    chamberCc: Number.NaN,
  })

  if (!isPositive(sweptVolumeCc)) {
    return fail('Primero calcule una cilindrada válida (diámetro, carrera y cilindros).')
  }
  if (!Number.isFinite(targetRatio) || targetRatio <= 1) {
    return fail('La relación de compresión objetivo debe ser mayor que 1 (por ejemplo, 10,5).')
  }
  const extras = extrasVolumes(input)
  if (extras.error) return fail(extras.error)

  const clearanceVolumeCc = sweptVolumeCc / (targetRatio - 1)
  const chamberCc =
    clearanceVolumeCc - extras.gasketVolumeCc - extras.deckVolumeCc - input.pistonVolumeCc
  if (!(chamberCc > 0)) {
    return fail(
      'Con esos volúmenes de junta, deck y pistón no queda volumen para la cámara: esa relación de compresión no se alcanza con esas piezas.',
    )
  }

  return {
    valid: true,
    gasketVolumeCc: extras.gasketVolumeCc,
    deckVolumeCc: extras.deckVolumeCc,
    clearanceVolumeCc,
    chamberCc,
  }
}
