/**
 * Grid-tie solar PV sizing from electricity consumption, plus an optional off-grid battery bank.
 *
 *   E_month (kWh)   = bill consumption, divided by 2 for a bimonthly bill (CFE, Mexico)
 *   E_day   (kWh)   = E_month / 30                       month of 30 days (assumption)
 *   E_target        = E_day × coverage % / 100
 *   P (kWp)         = E_target / (HSP × PR)
 *   N (panels)      = ceil(P × 1000 / Wp)
 *   P_inst (kWp)    = N × Wp / 1000
 *   E_prod (kWh/d)  = P_inst × HSP × PR                  × 30 per month, × 365 per year
 *   A_roof (m²)     = N × panel area × spacing factor
 *   Inverter (kW AC) between P_inst / 1.3 and P_inst / 1.0 (typical DC/AC ratio 1.0–1.3)
 *
 *   Off-grid battery bank:
 *   E_usable (kWh)  = E_day × autonomy days
 *   E_nominal (kWh) = E_usable / DoD
 *   C (Ah)          = E_nominal × 1000 / V_bank
 *
 * HSP (peak sun hours) = daily irradiation on the panel plane in kWh/m² divided by the STC
 * irradiance of 1 kW/m² (IEC 60904-3 reference spectrum, STC 1000 W/m², 25 °C, AM 1.5).
 * PR (performance ratio) as defined in IEC 61724-1: real energy over the energy the panels would
 * give at their STC rating with the same irradiation. It lumps temperature, soiling, wiring,
 * mismatch and inverter losses. HSP must come from a solar resource database for the site
 * (NASA POWER, NREL NSRDB, Global Solar Atlas); this module ships no city table.
 */

export type ConsumptionPeriod = 'month' | 'bimester' | 'day'
export type BatteryChemistry = 'lifepo4' | 'lead-acid'

/** Days per month used to convert monthly consumption to daily and back (assumption). */
export const DAYS_PER_MONTH = 30
/** Days per year for the annual production estimate. */
export const DAYS_PER_YEAR = 365

export const DEFAULT_HSP = 5
/** Upper sanity bound: 12 HSP would need 1 kW/m² for 12 straight hours, which does not happen. */
export const MAX_HSP = 12
export const DEFAULT_PANEL_WP = 550
export const DEFAULT_PERFORMANCE_RATIO = 0.8
/** Typical range of PR for a well-installed grid-tie system. */
export const PR_TYPICAL_MIN = 0.75
export const PR_TYPICAL_MAX = 0.85
/** Approximate module area of a 550 W panel (about 2.28 m × 1.13 m), m². */
export const DEFAULT_PANEL_AREA_M2 = 2.6
/**
 * Extra roof area over the bare panel area for gaps between modules, access paths and edge
 * setbacks on a coplanar (flush) installation. An assumption of this calculator, not a standard.
 */
export const DEFAULT_SPACING_FACTOR = 1.2
/** Typical DC/AC ratio (array kWp over inverter kW AC) for grid-tie systems. */
export const DC_AC_RATIO_MIN = 1
export const DC_AC_RATIO_MAX = 1.3

/** Default depth of discharge by chemistry (manufacturer datasheet takes precedence). */
export const DOD_BY_CHEMISTRY: Record<BatteryChemistry, number> = {
  lifepo4: 0.8,
  'lead-acid': 0.5,
}

export const BANK_VOLTAGES = [12, 24, 48] as const

export type SolarInput = {
  /** Consumption read from the bill, kWh in the chosen period. */
  consumption: number
  period: ConsumptionPeriod
  /** Peak sun hours, h/day (kWh/m²/day on the panel plane). */
  hsp: number
  /** Performance ratio, 0–1. */
  performanceRatio: number
  /** Panel rated power at STC, W. */
  panelWp: number
  /** Share of consumption to cover, 0–100 %. */
  coveragePercent: number
  /** Area of one panel, m². */
  panelAreaM2: number
  /** Roof area multiplier over the bare panel area, ≥ 1. */
  spacingFactor: number
}

export type SolarResult = {
  valid: boolean
  error?: string
  monthlyKwh: number
  dailyKwh: number
  /** Daily energy the system must produce (consumption × coverage). */
  targetDailyKwh: number
  /** Array size before rounding, kWp. */
  requiredKwp: number
  /** Panels before rounding up. */
  exactPanels: number
  panels: number
  installedKwp: number
  dailyProductionKwh: number
  monthlyProductionKwh: number
  annualProductionKwh: number
  /** Production of the installed array over the full consumption, %. */
  coverageAchievedPercent: number
  panelsAreaM2: number
  roofAreaM2: number
  /** Inverter AC rating at DC/AC = 1.3, kW. */
  inverterMinKw: number
  /** Inverter AC rating at DC/AC = 1.0, kW. */
  inverterMaxKw: number
}

export type BatteryInput = {
  /** Daily energy the bank must supply, kWh. */
  dailyKwh: number
  autonomyDays: number
  /** Bank nominal voltage, V. */
  voltage: number
  /** Depth of discharge, 0–1. */
  depthOfDischarge: number
}

export type BatteryResult = {
  valid: boolean
  error?: string
  usableKwh: number
  nominalKwh: number
  ampHours: number
}

const isPositive = (n: number) => Number.isFinite(n) && n > 0
const isFraction = (n: number) => isPositive(n) && n <= 1

/** Consumption in kWh per month from a monthly, bimonthly or daily figure. */
export function toMonthlyKwh(consumption: number, period: ConsumptionPeriod): number {
  if (period === 'bimester') return consumption / 2
  if (period === 'day') return consumption * DAYS_PER_MONTH
  return consumption
}

const invalidSolar = (error: string): SolarResult => ({
  valid: false,
  error,
  monthlyKwh: Number.NaN,
  dailyKwh: Number.NaN,
  targetDailyKwh: Number.NaN,
  requiredKwp: Number.NaN,
  exactPanels: Number.NaN,
  panels: Number.NaN,
  installedKwp: Number.NaN,
  dailyProductionKwh: Number.NaN,
  monthlyProductionKwh: Number.NaN,
  annualProductionKwh: Number.NaN,
  coverageAchievedPercent: Number.NaN,
  panelsAreaM2: Number.NaN,
  roofAreaM2: Number.NaN,
  inverterMinKw: Number.NaN,
  inverterMaxKw: Number.NaN,
})

function solarInputError(input: SolarInput): string | null {
  if (!isPositive(input.consumption)) return 'Ingrese un consumo mayor que 0 kWh.'
  if (!isPositive(input.hsp) || input.hsp > MAX_HSP) {
    return `Ingrese las horas solares pico (HSP) entre 0 y ${MAX_HSP} h/día.`
  }
  if (!isFraction(input.performanceRatio)) {
    return 'El rendimiento del sistema (PR) debe estar entre 0 y 1, por ejemplo 0,80.'
  }
  if (!isPositive(input.panelWp)) return 'Ingrese la potencia del panel mayor que 0 W.'
  if (!isPositive(input.coveragePercent) || input.coveragePercent > 100) {
    return 'El porcentaje del consumo a cubrir debe ser mayor que 0 y hasta 100 %.'
  }
  if (!isPositive(input.panelAreaM2)) return 'Ingrese el área de un panel mayor que 0 m².'
  if (!Number.isFinite(input.spacingFactor) || input.spacingFactor < 1) {
    return 'El factor de separación debe ser 1 o mayor (1 = solo el área de los paneles).'
  }
  return null
}

/** Array size, panel count, production, roof area and inverter range for a grid-tie system. */
export function sizeSolarSystem(input: SolarInput): SolarResult {
  const error = solarInputError(input)
  if (error) return invalidSolar(error)

  const monthlyKwh = toMonthlyKwh(input.consumption, input.period)
  const dailyKwh = monthlyKwh / DAYS_PER_MONTH
  const targetDailyKwh = dailyKwh * (input.coveragePercent / 100)
  const yieldPerKwp = input.hsp * input.performanceRatio
  const requiredKwp = targetDailyKwh / yieldPerKwp
  const exactPanels = (requiredKwp * 1000) / input.panelWp
  // Tolerance keeps 5.0000000001 (float noise) from becoming 6 panels.
  const panels = Math.max(1, Math.ceil(exactPanels - 1e-9))
  const installedKwp = (panels * input.panelWp) / 1000
  const dailyProductionKwh = installedKwp * yieldPerKwp
  const panelsAreaM2 = panels * input.panelAreaM2

  return {
    valid: true,
    monthlyKwh,
    dailyKwh,
    targetDailyKwh,
    requiredKwp,
    exactPanels,
    panels,
    installedKwp,
    dailyProductionKwh,
    monthlyProductionKwh: dailyProductionKwh * DAYS_PER_MONTH,
    annualProductionKwh: dailyProductionKwh * DAYS_PER_YEAR,
    coverageAchievedPercent: (dailyProductionKwh / dailyKwh) * 100,
    panelsAreaM2,
    roofAreaM2: panelsAreaM2 * input.spacingFactor,
    inverterMinKw: installedKwp / DC_AC_RATIO_MAX,
    inverterMaxKw: installedKwp / DC_AC_RATIO_MIN,
  }
}

const invalidBattery = (error: string): BatteryResult => ({
  valid: false,
  error,
  usableKwh: Number.NaN,
  nominalKwh: Number.NaN,
  ampHours: Number.NaN,
})

/** Off-grid battery bank energy and capacity for a number of days of autonomy. */
export function sizeBatteryBank({
  dailyKwh,
  autonomyDays,
  voltage,
  depthOfDischarge,
}: BatteryInput): BatteryResult {
  if (!isPositive(dailyKwh)) return invalidBattery('Ingrese una energía diaria mayor que 0 kWh.')
  if (!isPositive(autonomyDays)) {
    return invalidBattery('Ingrese los días de autonomía, mayor que 0.')
  }
  if (!isPositive(voltage)) return invalidBattery('Ingrese la tensión del banco mayor que 0 V.')
  if (!isFraction(depthOfDischarge)) {
    return invalidBattery(
      'La profundidad de descarga (DoD) debe estar entre 0 y 1, por ejemplo 0,8.',
    )
  }
  const usableKwh = dailyKwh * autonomyDays
  const nominalKwh = usableKwh / depthOfDischarge
  return {
    valid: true,
    usableKwh,
    nominalKwh,
    ampHours: (nominalKwh * 1000) / voltage,
  }
}
