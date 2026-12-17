/**
 * Tile (azulejo, loseta, piso cerámico) quantities: pieces, boxes, adhesive and grout.
 *
 *   A        = L × W                                floor area (or direct m²)
 *   A        = Σ wall lengths × h − Σ openings      wall area, doors and windows deducted
 *   A'       = A × (1 + waste / 100)                area to cover including cuts and breakage
 *   a        = l × w / 10 000                       tile area, m² (l, w in cm)
 *   pieces   = ⌈A' / a⌉                             joints neglected (slightly conservative)
 *   boxes    = ⌈A' / m² per box⌉                    m² bought = boxes × m² per box
 *   adhesive = A × kg/m²  → sacks = ⌈kg / sack⌉     net area; coverage from the product sheet
 *   grout    = (l + w) / (l × w) × j × d × ρ        kg/m², l, w, j, d in mm, ρ in kg/dm³
 *
 * The grout expression is the one grout manufacturers publish on their data sheets. It comes from
 * the joint volume per m²: each tile owns half of its perimeter (l + w) of joint, there are
 * 10⁶ / (l × w) tiles per m², and 10⁶ mm³ = 1 dm³, so (l + w) / (l × w) × j × d is dm³ per m².
 *
 * Waste percentages are typical site practice (about 10 % for a straight layout, 15 % for diagonal
 * or herringbone), not values from a standard. Adhesive coverage depends on the trowel notch and
 * the product; the user should take it from the product data sheet.
 */

export type TilePreset = { lengthCm: number; widthCm: number }

/** Common tile formats sold in Mexico and Latin America, cm. */
export const TILE_PRESETS: TilePreset[] = [
  { lengthCm: 20, widthCm: 30 },
  { lengthCm: 30, widthCm: 30 },
  { lengthCm: 33, widthCm: 33 },
  { lengthCm: 45, widthCm: 45 },
  { lengthCm: 30, widthCm: 60 },
  { lengthCm: 60, widthCm: 60 },
  { lengthCm: 60, widthCm: 120 },
]

export type Layout = 'straight' | 'diagonal' | 'herringbone'

/** Typical waste (%) by layout: common site practice, not a standard. */
export const WASTE_TYPICAL: Record<Layout, number> = {
  straight: 10,
  diagonal: 15,
  herringbone: 15,
}

/** Typical adhesive coverage printed on cement-based tile adhesive sheets, kg/m². */
export const ADHESIVE_TYPICAL_RANGE = { min: 3, max: 6 }
export const DEFAULT_ADHESIVE_KG_M2 = 5
export const DEFAULT_ADHESIVE_BAG_KG = 20

/** Bulk density of cement-based grout used in the manufacturer formula, kg/dm³. */
export const GROUT_DENSITY_RANGE = { min: 1.6, max: 1.8 }
export const DEFAULT_GROUT_DENSITY = 1.7
export const DEFAULT_GROUT_BAG_KG = 5

const isPositive = (n: number) => Number.isFinite(n) && n > 0
const isNonNegative = (n: number) => Number.isFinite(n) && n >= 0
/** Rounds up, ignoring floating-point noise such as 60.00000000000001. */
const ceil = (n: number) => Math.ceil(n - 1e-9)

export type AreaResult = { valid: boolean; error?: string; area: number }

/** Floor area from length and width, m². */
export function floorArea({ length, width }: { length: number; width: number }): AreaResult {
  if (!isPositive(length) || !isPositive(width)) {
    return {
      valid: false,
      error: 'Ingrese un largo y un ancho mayores que cero.',
      area: Number.NaN,
    }
  }
  return { valid: true, area: length * width }
}

export type Opening = {
  /** Width of the door or window, m. */
  width: number
  /** Height of the door or window, m. */
  height: number
  /** How many identical openings. */
  count: number
}

export type WallAreaInput = {
  /** Wall lengths, m. A single value is the room perimeter. */
  lengths: number[]
  /** Height to tile, m. */
  height: number
  /** Doors and windows to deduct. Rows with a zero dimension or count are ignored. */
  openings: Opening[]
}

export type WallAreaResult = AreaResult & {
  /** Σ lengths × height, m². */
  gross: number
  /** Area of the deducted openings, m². */
  openingsArea: number
}

const invalidWall = (error: string): WallAreaResult => ({
  valid: false,
  error,
  area: Number.NaN,
  gross: Number.NaN,
  openingsArea: Number.NaN,
})

/** Net wall area to tile: (Σ lengths × height) − doors and windows, m². */
export function wallArea({ lengths, height, openings }: WallAreaInput): WallAreaResult {
  if (lengths.length === 0 || !lengths.every(isPositive)) {
    return invalidWall('Ingrese el largo de cada muro (o el perímetro) mayor que cero.')
  }
  if (!isPositive(height)) return invalidWall('Ingrese una altura a revestir mayor que cero.')
  let openingsArea = 0
  for (const o of openings) {
    if (![o.width, o.height, o.count].every(isNonNegative)) {
      return invalidWall('Las medidas de puertas y ventanas no pueden ser negativas.')
    }
    openingsArea += o.width * o.height * o.count
  }
  const gross = lengths.reduce((sum, l) => sum + l, 0) * height
  if (openingsArea >= gross) {
    return invalidWall('Las puertas y ventanas deben sumar un área menor que la del muro.')
  }
  return { valid: true, area: gross - openingsArea, gross, openingsArea }
}

export type GroutInput = {
  /** Tile length, mm. */
  tileLengthMm: number
  /** Tile width, mm. */
  tileWidthMm: number
  /** Joint width, mm. */
  jointMm: number
  /** Joint depth (usually the tile thickness), mm. */
  depthMm: number
  /** Grout density, kg/dm³. */
  density: number
}

/** Grout consumption, kg/m²: (l + w) / (l × w) × j × d × ρ. NaN if any input is not positive. */
export function groutKgPerM2({
  tileLengthMm,
  tileWidthMm,
  jointMm,
  depthMm,
  density,
}: GroutInput): number {
  if (![tileLengthMm, tileWidthMm, jointMm, depthMm, density].every(isPositive)) return Number.NaN
  return ((tileLengthMm + tileWidthMm) / (tileLengthMm * tileWidthMm)) * jointMm * depthMm * density
}

export type TileInput = {
  /** Net area to tile, m². */
  area: number
  /** Tile length, cm. */
  tileLengthCm: number
  /** Tile width, cm. */
  tileWidthCm: number
  /** Joint width, mm. */
  jointMm: number
  /** Joint depth (tile thickness), mm. */
  depthMm: number
  /** Waste allowance, %. */
  wastePercent: number
  /** m² per box, from the box label. */
  boxM2: number
  /** Adhesive coverage, kg/m². */
  adhesiveKgPerM2: number
  /** Adhesive sack size, kg. */
  adhesiveBagKg: number
  /** Grout density, kg/dm³. */
  groutDensity: number
  /** Grout bag size, kg. */
  groutBagKg: number
}

export type TileResult = {
  valid: boolean
  error?: string
  /** Net area, m². */
  area: number
  /** Area including waste, m². */
  areaWithWaste: number
  /** Area of one tile, m². */
  tileAreaM2: number
  /** areaWithWaste / tileAreaM2 before rounding. */
  piecesExact: number
  /** Pieces to buy, rounded up. */
  pieces: number
  /** Boxes to buy, rounded up. */
  boxes: number
  /** m² actually bought: boxes × m² per box. */
  m2ToBuy: number
  /** m² per box / tile area (approximate, labels round the m²). */
  piecesPerBox: number
  /** Adhesive for the net area, kg. */
  adhesiveKg: number
  /** Adhesive sacks, rounded up. */
  adhesiveBags: number
  /** Grout consumption, kg/m². */
  groutKgPerM2: number
  /** Grout for the net area, kg. */
  groutKg: number
  /** Grout bags, rounded up. */
  groutBags: number
}

const invalidTiles = (error: string): TileResult => ({
  valid: false,
  error,
  area: Number.NaN,
  areaWithWaste: Number.NaN,
  tileAreaM2: Number.NaN,
  piecesExact: Number.NaN,
  pieces: Number.NaN,
  boxes: Number.NaN,
  m2ToBuy: Number.NaN,
  piecesPerBox: Number.NaN,
  adhesiveKg: Number.NaN,
  adhesiveBags: Number.NaN,
  groutKgPerM2: Number.NaN,
  groutKg: Number.NaN,
  groutBags: Number.NaN,
})

/** Pieces, boxes, adhesive and grout for a tiled area. */
export function computeTiles(input: TileInput): TileResult {
  const { area, tileLengthCm, tileWidthCm, jointMm, depthMm, wastePercent, boxM2 } = input
  const { adhesiveKgPerM2, adhesiveBagKg, groutDensity, groutBagKg } = input
  if (!isPositive(area)) return invalidTiles('Ingrese una superficie mayor que cero.')
  if (!isPositive(tileLengthCm) || !isPositive(tileWidthCm)) {
    return invalidTiles('Ingrese la medida de la pieza (largo y ancho) mayor que cero.')
  }
  if (!isPositive(jointMm)) return invalidTiles('Ingrese un ancho de junta mayor que cero.')
  if (!isPositive(depthMm)) {
    return invalidTiles('Ingrese la profundidad de la junta (espesor de la pieza) mayor que cero.')
  }
  if (!isNonNegative(wastePercent) || wastePercent > 100) {
    return invalidTiles('El desperdicio debe estar entre 0 % y 100 %.')
  }
  if (!isPositive(boxM2))
    return invalidTiles('Ingrese los m² por caja (vienen en la etiqueta) mayores que cero.')
  if (!isPositive(adhesiveKgPerM2))
    return invalidTiles('Ingrese un rendimiento de adhesivo mayor que cero.')
  if (!isPositive(adhesiveBagKg))
    return invalidTiles('Ingrese el peso del saco de adhesivo mayor que cero.')
  if (!isPositive(groutDensity))
    return invalidTiles('Ingrese una densidad de boquilla mayor que cero.')
  if (!isPositive(groutBagKg))
    return invalidTiles('Ingrese el peso de la bolsa de boquilla mayor que cero.')

  const areaWithWaste = area * (1 + wastePercent / 100)
  const tileAreaM2 = (tileLengthCm * tileWidthCm) / 10_000
  const piecesExact = areaWithWaste / tileAreaM2
  const boxes = ceil(areaWithWaste / boxM2)
  const adhesiveKg = area * adhesiveKgPerM2
  const groutPerM2 = groutKgPerM2({
    tileLengthMm: tileLengthCm * 10,
    tileWidthMm: tileWidthCm * 10,
    jointMm,
    depthMm,
    density: groutDensity,
  })
  const groutKg = area * groutPerM2

  return {
    valid: true,
    area,
    areaWithWaste,
    tileAreaM2,
    piecesExact,
    pieces: ceil(piecesExact),
    boxes,
    m2ToBuy: boxes * boxM2,
    piecesPerBox: boxM2 / tileAreaM2,
    adhesiveKg,
    adhesiveBags: ceil(adhesiveKg / adhesiveBagKg),
    groutKgPerM2: groutPerM2,
    groutKg,
    groutBags: ceil(groutKg / groutBagKg),
  }
}
