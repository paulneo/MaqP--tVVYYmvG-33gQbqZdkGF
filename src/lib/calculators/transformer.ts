/**
 * Transformer sizing, full-load currents and turns ratio.
 *
 *   Sizing from the load:
 *     P_d (kW)   = P_installed × demand factor
 *     S (kVA)    = P_d / cos φ
 *     S_req      = S × (1 + reserve % / 100)
 *     rating     = smallest standard kVA ≥ S_req
 *
 *   Full-load line current:
 *     single-phase: I = kVA × 1000 / V
 *     three-phase:  I = kVA × 1000 / (√3 × V_LL)
 *
 *   Ratios:
 *     voltage ratio a = Vp / Vs (rated line voltages)
 *     turns ratio Np / Ns = Vp,winding / Vs,winding; a delta winding sees V_LL,
 *     a wye winding sees V_LL / √3. Single-phase: turns ratio = voltage ratio.
 *     Ideal transformer: Vs = Vp × Ns / Np, Is = Ip × Np / Ns.
 *
 * Standard ratings: preferred continuous kVA ratings of IEEE C57.12.00 (ANSI C57.12
 * series) for distribution transformers, limited to the values listed below. In Mexico
 * distribution transformers are covered by NMX-J-116-ANCE; its table is not reproduced
 * here.
 */

export type Phases = 'single' | 'three'
export type Connection = 'delta-wye' | 'wye-wye' | 'delta-delta' | 'wye-delta'

/** IEEE C57.12.00 preferred single-phase kVA ratings used by this tool. */
export const SINGLE_PHASE_RATINGS_KVA: readonly number[] = [
  10, 15, 25, 37.5, 50, 75, 100, 167, 250, 333, 500,
]

/** IEEE C57.12.00 preferred three-phase kVA ratings used by this tool. */
export const THREE_PHASE_RATINGS_KVA: readonly number[] = [
  15, 30, 45, 75, 112.5, 150, 225, 300, 500, 750, 1000, 1500, 2000, 2500,
]

export const CONNECTIONS: readonly Connection[] = [
  'delta-wye',
  'wye-wye',
  'delta-delta',
  'wye-delta',
]

/** Maximum growth reserve accepted, %. */
export const MAX_RESERVE_PERCENT = 100

const SQRT3 = Math.sqrt(3)
/** Relative tolerance so that floating-point noise never skips a rating. */
const RATING_TOLERANCE = 1e-9

const isPositive = (n: number) => Number.isFinite(n) && n > 0
const isFraction = (n: number) => isPositive(n) && n <= 1
const isPhases = (p: unknown): p is Phases => p === 'single' || p === 'three'

export function standardRatings(phases: Phases): readonly number[] {
  return phases === 'single' ? SINGLE_PHASE_RATINGS_KVA : THREE_PHASE_RATINGS_KVA
}

/** Smallest standard rating not below kva; null when kva is invalid or above the series. */
export function nextStandardRating(kva: number, phases: Phases): number | null {
  if (!isPositive(kva) || !isPhases(phases)) return null
  return standardRatings(phases).find((r) => r * (1 + RATING_TOLERANCE) >= kva) ?? null
}

/** Full-load line current, A; NaN when an input is invalid. */
export function fullLoadCurrent(kva: number, voltage: number, phases: Phases): number {
  if (!isPositive(kva) || !isPositive(voltage) || !isPhases(phases)) return Number.NaN
  const va = kva * 1000
  return phases === 'single' ? va / voltage : va / (SQRT3 * voltage)
}

// ---------------------------------------------------------------------------
// Load list
// ---------------------------------------------------------------------------

export type LoadItem = {
  /** Power of one unit, kW. */
  kw: number
  /** Number of identical units (whole number). */
  quantity: number
}

export type LoadSum = { valid: boolean; error?: string; totalKw: number }

export function sumLoads(loads: LoadItem[]): LoadSum {
  if (loads.length === 0) {
    return { valid: false, error: 'Agregue al menos una carga.', totalKw: Number.NaN }
  }
  let total = 0
  for (const [i, load] of loads.entries()) {
    const row = i + 1
    if (!Number.isFinite(load.kw) || load.kw < 0) {
      return {
        valid: false,
        error: `Revise la potencia de la carga ${row}: debe ser 0 kW o más.`,
        totalKw: Number.NaN,
      }
    }
    if (!Number.isInteger(load.quantity) || load.quantity < 0) {
      return {
        valid: false,
        error: `Revise la cantidad de la carga ${row}: debe ser un número entero, 0 o más.`,
        totalKw: Number.NaN,
      }
    }
    total += load.kw * load.quantity
  }
  if (!(total > 0)) {
    return {
      valid: false,
      error: 'La carga total debe ser mayor que 0 kW.',
      totalKw: Number.NaN,
    }
  }
  return { valid: true, totalKw: total }
}

// ---------------------------------------------------------------------------
// Sizing
// ---------------------------------------------------------------------------

export type SizingInput = {
  phases: Phases
  /** Installed active power, kW. */
  loadKw: number
  /** cos φ in (0, 1]. */
  powerFactor: number
  /** Demand (simultaneity) factor in (0, 1]. */
  demandFactor: number
  /** Growth reserve, % (0 to MAX_RESERVE_PERCENT). */
  reservePercent: number
  /** Secondary line voltage, V (line-to-line on three-phase). */
  secondaryVoltage: number
}

export type SizingResult = {
  valid: boolean
  error?: string
  /** Load after the demand factor, kW. */
  demandKw: number
  /** Apparent power before the reserve, kVA. */
  apparentKva: number
  /** Apparent power including the reserve, kVA. */
  requiredKva: number
  /** Next standard rating; null when invalid or above the series. */
  standardKva: number | null
  /** True when requiredKva is above the largest rating of the series. */
  exceedsSeries: boolean
  /** requiredKva / standardKva × 100. */
  loadingPercent: number
  /** Secondary full-load current of the standard rating, A. */
  standardSecondaryCurrent: number
  /** Secondary current of requiredKva, A. */
  requiredSecondaryCurrent: number
}

function invalidSizing(error: string): SizingResult {
  const nan = Number.NaN
  return {
    valid: false,
    error,
    demandKw: nan,
    apparentKva: nan,
    requiredKva: nan,
    standardKva: null,
    exceedsSeries: false,
    loadingPercent: nan,
    standardSecondaryCurrent: nan,
    requiredSecondaryCurrent: nan,
  }
}

export function sizeTransformer(input: SizingInput): SizingResult {
  const { phases, loadKw, powerFactor, demandFactor, reservePercent, secondaryVoltage } = input
  if (!isPhases(phases)) return invalidSizing('Seleccione monofásico o trifásico.')
  if (!isPositive(loadKw)) return invalidSizing('Ingrese una carga mayor que 0 kW.')
  if (!isFraction(powerFactor)) {
    return invalidSizing('El factor de potencia debe ser mayor que 0 y como máximo 1.')
  }
  if (!isFraction(demandFactor)) {
    return invalidSizing('El factor de demanda debe ser mayor que 0 y como máximo 1.')
  }
  if (
    !Number.isFinite(reservePercent) ||
    reservePercent < 0 ||
    reservePercent > MAX_RESERVE_PERCENT
  ) {
    return invalidSizing(`La reserva debe estar entre 0 % y ${MAX_RESERVE_PERCENT} %.`)
  }
  if (!isPositive(secondaryVoltage)) {
    return invalidSizing('Ingrese una tensión secundaria mayor que 0 V.')
  }

  const demandKw = loadKw * demandFactor
  const apparentKva = demandKw / powerFactor
  const requiredKva = apparentKva * (1 + reservePercent / 100)
  const standardKva = nextStandardRating(requiredKva, phases)

  return {
    valid: true,
    demandKw,
    apparentKva,
    requiredKva,
    standardKva,
    exceedsSeries: standardKva === null,
    loadingPercent: standardKva === null ? Number.NaN : (requiredKva / standardKva) * 100,
    standardSecondaryCurrent:
      standardKva === null ? Number.NaN : fullLoadCurrent(standardKva, secondaryVoltage, phases),
    requiredSecondaryCurrent: fullLoadCurrent(requiredKva, secondaryVoltage, phases),
  }
}

// ---------------------------------------------------------------------------
// Currents and ratios from the rating
// ---------------------------------------------------------------------------

export type CurrentsInput = {
  phases: Phases
  kva: number
  /** Primary line voltage, V (line-to-line on three-phase). */
  primaryVoltage: number
  /** Secondary line voltage, V (line-to-line on three-phase). */
  secondaryVoltage: number
  /** Winding connection, primary-secondary; ignored on single-phase. */
  connection: Connection
}

export type CurrentsResult = {
  valid: boolean
  error?: string
  primaryCurrent: number
  secondaryCurrent: number
  /** Vp / Vs (rated line voltages). */
  voltageRatio: number
  /** Voltage across one primary winding, V. */
  primaryWindingVoltage: number
  /** Voltage across one secondary winding, V. */
  secondaryWindingVoltage: number
  /** Np / Ns. */
  turnsRatio: number
  /** Secondary voltage higher than primary. */
  stepUp: boolean
}

function invalidCurrents(error: string): CurrentsResult {
  const nan = Number.NaN
  return {
    valid: false,
    error,
    primaryCurrent: nan,
    secondaryCurrent: nan,
    voltageRatio: nan,
    primaryWindingVoltage: nan,
    secondaryWindingVoltage: nan,
    turnsRatio: nan,
    stepUp: false,
  }
}

/** Voltage across one winding for a line voltage: V_LL on delta, V_LL / √3 on wye. */
function windingVoltage(lineVoltage: number, side: 'delta' | 'wye'): number {
  return side === 'delta' ? lineVoltage : lineVoltage / SQRT3
}

export function transformerCurrents(input: CurrentsInput): CurrentsResult {
  const { phases, kva, primaryVoltage, secondaryVoltage, connection } = input
  if (!isPhases(phases)) return invalidCurrents('Seleccione monofásico o trifásico.')
  if (!CONNECTIONS.includes(connection)) {
    return invalidCurrents('Seleccione la conexión de los devanados.')
  }
  if (!isPositive(kva)) return invalidCurrents('Ingrese una potencia mayor que 0 kVA.')
  if (!isPositive(primaryVoltage)) {
    return invalidCurrents('Ingrese una tensión primaria mayor que 0 V.')
  }
  if (!isPositive(secondaryVoltage)) {
    return invalidCurrents('Ingrese una tensión secundaria mayor que 0 V.')
  }

  const [primarySide, secondarySide] = connection.split('-') as ['delta' | 'wye', 'delta' | 'wye']
  const primaryWindingVoltage =
    phases === 'single' ? primaryVoltage : windingVoltage(primaryVoltage, primarySide)
  const secondaryWindingVoltage =
    phases === 'single' ? secondaryVoltage : windingVoltage(secondaryVoltage, secondarySide)

  return {
    valid: true,
    primaryCurrent: fullLoadCurrent(kva, primaryVoltage, phases),
    secondaryCurrent: fullLoadCurrent(kva, secondaryVoltage, phases),
    voltageRatio: primaryVoltage / secondaryVoltage,
    primaryWindingVoltage,
    secondaryWindingVoltage,
    turnsRatio: primaryWindingVoltage / secondaryWindingVoltage,
    stepUp: secondaryVoltage > primaryVoltage,
  }
}

// ---------------------------------------------------------------------------
// Ideal transformer from the number of turns
// ---------------------------------------------------------------------------

export type TurnsInput = {
  primaryTurns: number
  secondaryTurns: number
  /** Voltage applied to the primary winding, V. */
  primaryVoltage: number
  /** Primary current, A; null/undefined/NaN when not known. */
  primaryCurrent?: number | null
}

export type TurnsResult = {
  valid: boolean
  error?: string
  /** a = Np / Ns. */
  turnsRatio: number
  secondaryVoltage: number
  /** NaN when no primary current was given. */
  secondaryCurrent: number
  stepUp: boolean
}

function invalidTurns(error: string): TurnsResult {
  const nan = Number.NaN
  return {
    valid: false,
    error,
    turnsRatio: nan,
    secondaryVoltage: nan,
    secondaryCurrent: nan,
    stepUp: false,
  }
}

export function turnsRatio(input: TurnsInput): TurnsResult {
  const { primaryTurns, secondaryTurns, primaryVoltage } = input
  const current = input.primaryCurrent
  if (!isPositive(primaryTurns)) {
    return invalidTurns('Ingrese un número de vueltas del primario mayor que 0.')
  }
  if (!isPositive(secondaryTurns)) {
    return invalidTurns('Ingrese un número de vueltas del secundario mayor que 0.')
  }
  if (!isPositive(primaryVoltage)) {
    return invalidTurns('Ingrese una tensión primaria mayor que 0 V.')
  }
  const hasCurrent = typeof current === 'number' && Number.isFinite(current)
  if (hasCurrent && current < 0) {
    return invalidTurns('La corriente del primario no puede ser negativa.')
  }

  const a = primaryTurns / secondaryTurns
  return {
    valid: true,
    turnsRatio: a,
    secondaryVoltage: primaryVoltage / a,
    secondaryCurrent: hasCurrent ? current * a : Number.NaN,
    stepUp: secondaryTurns > primaryTurns,
  }
}
