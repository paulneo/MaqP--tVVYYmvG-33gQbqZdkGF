/**
 * Air conditioner sizing (BTU/h) for a single room, from the ENERGY STAR room
 * air conditioner sizing chart (energystar.gov, "Room Air Conditioners").
 *
 *   A_ft²    = A_m² × 10.7639                 1 ft = 0.3048 m exactly
 *   base     = chart row for A_ft²            rows "A up to B" read as A ≤ area < B
 *   ×  h/2.4384 (optional, h > 8 ft only)     proportional approximation, NOT from ENERGY STAR
 *   × 0.90 heavily shaded | × 1.10 very sunny  ENERGY STAR adjustment
 *   + 600 × (people − 2) if people > 2         ENERGY STAR adjustment
 *   + 4,000 if the room is a kitchen           ENERGY STAR adjustment
 *
 * Order: percentages first, fixed loads last. Sun and shade change the heat that
 * enters through walls and windows, which is what the area-based chart value
 * represents; people and kitchen appliances are internal loads that do not grow
 * with sunshine, so they are added after the percentage. ENERGY STAR does not
 * state an order; this one avoids scaling the internal loads by the sun factor.
 *
 * ENERGY STAR states the chart capacities assume an 8-foot ceiling (2.4384 m).
 * It gives no factor for higher ceilings: the optional height adjustment here is
 * a plain proportional approximation and is labelled as such in the UI.
 *
 * Conversions: 1 ton of refrigeration = 12,000 BTU/h; 1 BTU/h = 0.29307107 W.
 */

/** ft² per m²: 1 / 0.3048². */
export const FT2_PER_M2 = 1 / (0.3048 * 0.3048)
/** W per BTU/h (International Table BTU). */
export const W_PER_BTU_H = 0.29307107
/** BTU/h per ton of refrigeration. */
export const BTU_H_PER_TON = 12000
/** Ceiling height the ENERGY STAR chart assumes: 8 ft in metres. */
export const REFERENCE_CEILING_M = 8 * 0.3048

/** ENERGY STAR adjustments. */
export const SHADE_FACTOR = 0.9
export const SUN_FACTOR = 1.1
export const PEOPLE_INCLUDED = 2
export const BTU_PER_EXTRA_PERSON = 600
export const KITCHEN_BTU = 4000

/** Common minisplit nominal capacities, BTU/h. */
export const MINISPLIT_SIZES = [9000, 12000, 18000, 24000, 36000] as const

export type ChartRow = {
  /** Lower bound, ft² (inclusive). */
  minFt2: number
  /** Upper bound, ft² (exclusive, except the last row). */
  maxFt2: number
  /** Capacity needed, BTU/h. */
  btu: number
}

/** ENERGY STAR room air conditioner sizing chart: area to be cooled (ft²) → capacity (BTU/h). */
export const ENERGY_STAR_CHART: readonly ChartRow[] = [
  { minFt2: 100, maxFt2: 150, btu: 5000 },
  { minFt2: 150, maxFt2: 250, btu: 6000 },
  { minFt2: 250, maxFt2: 300, btu: 7000 },
  { minFt2: 300, maxFt2: 350, btu: 8000 },
  { minFt2: 350, maxFt2: 400, btu: 9000 },
  { minFt2: 400, maxFt2: 450, btu: 10000 },
  { minFt2: 450, maxFt2: 550, btu: 12000 },
  { minFt2: 550, maxFt2: 700, btu: 14000 },
  { minFt2: 700, maxFt2: 1000, btu: 18000 },
  { minFt2: 1000, maxFt2: 1200, btu: 21000 },
  { minFt2: 1200, maxFt2: 1400, btu: 23000 },
  { minFt2: 1400, maxFt2: 1500, btu: 24000 },
  { minFt2: 1500, maxFt2: 2000, btu: 30000 },
  { minFt2: 2000, maxFt2: 2500, btu: 34000 },
]

const CHART_MIN_FT2 = ENERGY_STAR_CHART[0].minFt2
const CHART_MAX_FT2 = ENERGY_STAR_CHART[ENERGY_STAR_CHART.length - 1].maxFt2
/** Chart limits in m², for messages and the UI. */
export const CHART_MIN_M2 = CHART_MIN_FT2 / FT2_PER_M2
export const CHART_MAX_M2 = CHART_MAX_FT2 / FT2_PER_M2

/** Chart row for an area in ft², or null outside 100–2,500 ft². */
export function chartRowFor(areaFt2: number): ChartRow | null {
  if (!Number.isFinite(areaFt2)) return null
  const last = ENERGY_STAR_CHART[ENERGY_STAR_CHART.length - 1]
  if (areaFt2 === last.maxFt2) return last
  return ENERGY_STAR_CHART.find((r) => areaFt2 >= r.minFt2 && areaFt2 < r.maxFt2) ?? null
}

/** Smallest common minisplit size at or above the load, or null above 36,000 BTU/h. */
export function nextMinisplit(btu: number): number | null {
  if (!Number.isFinite(btu)) return null
  return MINISPLIT_SIZES.find((s) => s >= btu - 1e-9) ?? null
}

export type AreaMode = 'area' | 'dimensions' | 'volume'
export type AreaUnit = 'm2' | 'ft2'
export type SunExposure = 'normal' | 'shaded' | 'sunny'

export type BtuInput = {
  mode: AreaMode
  /** Floor area, in areaUnit (mode 'area'). */
  area: number
  areaUnit: AreaUnit
  /** Room length and width, metres (mode 'dimensions'). */
  length: number
  width: number
  /** Room volume, m³ (mode 'volume'). */
  volume: number
  /** Ceiling height, metres: divides the volume, and feeds the optional approximation. */
  ceiling: number
  /** Scale the chart value by ceiling / 2.4384 m when the ceiling is higher (approximation). */
  adjustForCeiling: boolean
  sun: SunExposure
  /** People who regularly occupy the room. */
  people: number
  kitchen: boolean
}

export type BtuResult = {
  valid: boolean
  error?: string
  areaM2: number
  areaFt2: number
  row: ChartRow | null
  /** Chart value, BTU/h. */
  baseBtu: number
  /** ceiling / 2.4384 when the approximation applies, otherwise 1. */
  ceilingFactor: number
  /** 0.90, 1 or 1.10. */
  sunFactor: number
  /** base × ceilingFactor × sunFactor, BTU/h. */
  afterSunBtu: number
  extraPeople: number
  peopleBtu: number
  kitchenBtu: number
  /** Required cooling capacity, BTU/h. */
  totalBtu: number
  /** Tons of refrigeration. */
  tons: number
  /** Thermal kilowatts. */
  kw: number
  /** Next common minisplit size, BTU/h, or null if above 36,000. */
  minisplit: number | null
}

const invalid = (error: string, areaM2 = Number.NaN): BtuResult => ({
  valid: false,
  error,
  areaM2,
  areaFt2: areaM2 * FT2_PER_M2,
  row: null,
  baseBtu: Number.NaN,
  ceilingFactor: Number.NaN,
  sunFactor: Number.NaN,
  afterSunBtu: Number.NaN,
  extraPeople: Number.NaN,
  peopleBtu: Number.NaN,
  kitchenBtu: Number.NaN,
  totalBtu: Number.NaN,
  tons: Number.NaN,
  kw: Number.NaN,
  minisplit: null,
})

const isPositive = (n: number) => Number.isFinite(n) && n > 0

const ERR_CEILING = 'Ingrese una altura de techo mayor que cero.'

/** Floor area in m² from the selected input mode, or an error message. */
function floorArea(input: BtuInput): number | string {
  if (input.mode === 'dimensions') {
    if (!isPositive(input.length)) return 'Ingrese un largo de la habitación mayor que cero.'
    if (!isPositive(input.width)) return 'Ingrese un ancho de la habitación mayor que cero.'
    return input.length * input.width
  }
  if (input.mode === 'volume') {
    if (!isPositive(input.volume)) return 'Ingrese un volumen de la habitación mayor que cero.'
    if (!isPositive(input.ceiling)) return ERR_CEILING
    return input.volume / input.ceiling
  }
  if (!isPositive(input.area)) return 'Ingrese una superficie mayor que cero.'
  return input.areaUnit === 'ft2' ? input.area / FT2_PER_M2 : input.area
}

const fmtM2 = (m2: number, decimals: number) =>
  m2.toLocaleString('es-AR', { maximumFractionDigits: decimals, minimumFractionDigits: 0 })

/** Required cooling capacity of a room with the ENERGY STAR chart and adjustments. */
export function btuForRoom(input: BtuInput): BtuResult {
  const area = floorArea(input)
  if (typeof area === 'string') return invalid(area)
  if (input.adjustForCeiling && !isPositive(input.ceiling)) return invalid(ERR_CEILING)
  const { people } = input
  if (!Number.isInteger(people) || people < 0) {
    return invalid('Ingrese un número entero de personas (0 o más).')
  }

  const areaFt2 = input.mode === 'area' && input.areaUnit === 'ft2' ? input.area : area * FT2_PER_M2
  const row = chartRowFor(areaFt2)
  if (!row) {
    const message =
      areaFt2 < CHART_MIN_FT2
        ? `La tabla de ENERGY STAR empieza en 100 ft² (${fmtM2(CHART_MIN_M2, 1)} m²), con 5.000 BTU/h y no da valores para espacios menores: un equipo de 5.000 BTU/h ya está pensado para un cuarto más grande que el suyo.`
        : `La tabla de ENERGY STAR llega hasta 2.500 ft² (${fmtM2(CHART_MAX_M2, 0)} m²). Un espacio mayor necesita un cálculo de carga térmica hecho por un especialista o varios equipos por zona.`
    return invalid(message, area)
  }

  const ceilingFactor =
    input.adjustForCeiling && input.ceiling > REFERENCE_CEILING_M
      ? input.ceiling / REFERENCE_CEILING_M
      : 1
  const sunFactor = input.sun === 'shaded' ? SHADE_FACTOR : input.sun === 'sunny' ? SUN_FACTOR : 1
  const afterSunBtu = row.btu * ceilingFactor * sunFactor
  const extraPeople = Math.max(0, people - PEOPLE_INCLUDED)
  const peopleBtu = extraPeople * BTU_PER_EXTRA_PERSON
  const kitchenBtu = input.kitchen ? KITCHEN_BTU : 0
  const totalBtu = afterSunBtu + peopleBtu + kitchenBtu

  return {
    valid: true,
    areaM2: area,
    areaFt2,
    row,
    baseBtu: row.btu,
    ceilingFactor,
    sunFactor,
    afterSunBtu,
    extraPeople,
    peopleBtu,
    kitchenBtu,
    totalBtu,
    tons: totalBtu / BTU_H_PER_TON,
    kw: (totalBtu * W_PER_BTU_H) / 1000,
    minisplit: nextMinisplit(totalBtu),
  }
}
