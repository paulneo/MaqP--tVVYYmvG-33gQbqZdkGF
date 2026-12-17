/**
 * Power ↔ current conversions for AC loads (amperage calculator).
 *
 *   k = 1 for single-phase (phase to neutral) and two-phase "2F" loads (connected between
 *   two phases, computed as single-phase at the line-to-line voltage); k = √3 for balanced
 *   three-phase loads, with V the line-to-line voltage.
 *
 *   I (A)   = P / (k × V × FP)          active power P in W
 *   I (A)   = S / (k × V)               apparent power S in VA (kVA × 1000)
 *   S (VA)  = k × V × I
 *   P (W)   = S × FP
 *   Q (VAR) = √(S² − P²)
 *
 *   Motors: P_input = P_shaft / η, with P_shaft = HP × 745.7 W or CV × 735.49875 W.
 *
 * Constants: 1 mechanical horsepower (hp) = 550 ft·lbf/s = 745.69987 W (NIST SP 811, Appendix B),
 * rounded here to the usual 745.7 W; 1 metric horsepower (CV, PS) = 75 kgf·m/s = 735.49875 W
 * (exact, with g = 9.80665 m/s²).
 *
 * The same current-from-power formula is used by electrical-conductors.ts for the voltage
 * drop; it is repeated here on purpose because calculator modules do not import each other
 * (Node runs the tests on the .ts sources without a bundler).
 */

export type PhaseSystem = 'single' | 'split' | 'three'
export type PowerUnit = 'W' | 'kW' | 'kVA' | 'HP' | 'CV'

/** 1 hp (mechanical) in watts: 745.69987 W (NIST SP 811) rounded to 745.7. */
export const WATTS_PER_HP = 745.7
/** 1 CV (metric horsepower, 75 kgf·m/s) in watts. */
export const WATTS_PER_CV = 735.49875

const SQRT3 = Math.sqrt(3)

/** Phase factor k: √3 for three-phase, 1 otherwise. */
export function phaseFactor(system: PhaseSystem): number {
  return system === 'three' ? SQRT3 : 1
}

const isPositive = (n: number) => Number.isFinite(n) && n > 0
const isFraction = (n: number) => Number.isFinite(n) && n > 0 && n <= 1
const isMotorUnit = (unit: PowerUnit) => unit === 'HP' || unit === 'CV'

const ERR_VOLTAGE = 'Ingrese una tensión (voltaje) mayor que cero.'
const ERR_PF = 'El factor de potencia debe ser mayor que 0 y como máximo 1.'
const ERR_EFFICIENCY = 'La eficiencia del motor debe ser mayor que 0 % y como máximo 100 %.'

export type PowerQuantities = {
  valid: boolean
  error?: string
  /** Line current, A (in each phase conductor). */
  current: number
  /** Active (real) electrical power drawn, W. */
  activePowerW: number
  /** Apparent power, VA. */
  apparentPowerVA: number
  /** Reactive power, VAR. */
  reactivePowerVAR: number
  /** Motor shaft (output) power, W; NaN when it does not apply. */
  shaftPowerW: number
}

export type AmpsFromPowerInput = {
  system: PhaseSystem
  /** V: phase-to-neutral for single-phase, line-to-line for two-phase and three-phase. */
  voltage: number
  /** Power, in the unit given by `unit`. */
  power: number
  unit: PowerUnit
  /** cos φ, 0 < FP ≤ 1. */
  powerFactor: number
  /** Motor efficiency as a fraction (0.88 = 88 %); used only for HP and CV. Default 1. */
  efficiency?: number
}

export type AmpsFromPowerResult = PowerQuantities

export type PowerFromAmpsInput = {
  system: PhaseSystem
  voltage: number
  /** Line current, A. */
  current: number
  powerFactor: number
  /** Motor efficiency as a fraction; when given, the shaft power is also returned. */
  efficiency?: number
}

export type PowerFromAmpsResult = PowerQuantities & {
  /** Motor shaft power in hp; NaN without an efficiency. */
  shaftHp: number
}

const invalid = (error: string): PowerQuantities => ({
  valid: false,
  error,
  current: Number.NaN,
  activePowerW: Number.NaN,
  apparentPowerVA: Number.NaN,
  reactivePowerVAR: Number.NaN,
  shaftPowerW: Number.NaN,
})

const reactive = (s: number, p: number) => Math.sqrt(Math.max(0, s * s - p * p))

/** Line current from active power (W, kW), apparent power (kVA) or motor power (HP, CV). */
export function ampsFromPower(input: AmpsFromPowerInput): AmpsFromPowerResult {
  const { system, voltage, power, unit, powerFactor } = input
  const efficiency = input.efficiency ?? 1
  if (!isPositive(voltage)) return invalid(ERR_VOLTAGE)
  if (!isPositive(power)) return invalid('Ingrese una potencia mayor que cero.')
  if (!isFraction(powerFactor)) return invalid(ERR_PF)
  if (isMotorUnit(unit) && !isFraction(efficiency)) return invalid(ERR_EFFICIENCY)

  const k = phaseFactor(system)
  if (unit === 'kVA') {
    const s = power * 1000
    const p = s * powerFactor
    return {
      valid: true,
      current: s / (k * voltage),
      activePowerW: p,
      apparentPowerVA: s,
      reactivePowerVAR: reactive(s, p),
      shaftPowerW: Number.NaN,
    }
  }

  let shaftPowerW = Number.NaN
  let p: number
  if (unit === 'W') p = power
  else if (unit === 'kW') p = power * 1000
  else {
    shaftPowerW = power * (unit === 'HP' ? WATTS_PER_HP : WATTS_PER_CV)
    p = shaftPowerW / efficiency
  }
  const s = p / powerFactor
  return {
    valid: true,
    current: p / (k * voltage * powerFactor),
    activePowerW: p,
    apparentPowerVA: s,
    reactivePowerVAR: reactive(s, p),
    shaftPowerW,
  }
}

/** Apparent and active power drawn by a load from its line current. */
export function powerFromAmps(input: PowerFromAmpsInput): PowerFromAmpsResult {
  const { system, voltage, current, powerFactor, efficiency } = input
  if (!isPositive(voltage)) return { ...invalid(ERR_VOLTAGE), shaftHp: Number.NaN }
  if (!isPositive(current)) {
    return { ...invalid('Ingrese una corriente mayor que cero.'), shaftHp: Number.NaN }
  }
  if (!isFraction(powerFactor)) return { ...invalid(ERR_PF), shaftHp: Number.NaN }
  if (efficiency !== undefined && !isFraction(efficiency)) {
    return { ...invalid(ERR_EFFICIENCY), shaftHp: Number.NaN }
  }
  const s = phaseFactor(system) * voltage * current
  const p = s * powerFactor
  const shaftPowerW = efficiency === undefined ? Number.NaN : p * efficiency
  return {
    valid: true,
    current,
    activePowerW: p,
    apparentPowerVA: s,
    reactivePowerVAR: reactive(s, p),
    shaftPowerW,
    shaftHp: shaftPowerW / WATTS_PER_HP,
  }
}

/** Number formatted for the formula lines (es-AR: 1.500,25). */
export const formatNumber = (n: number, decimals = 2) =>
  n.toLocaleString('es-AR', { maximumFractionDigits: decimals, minimumFractionDigits: 0 })

const kText = (system: PhaseSystem) => (system === 'three' ? `${formatNumber(SQRT3, 3)} × ` : '')
const kSymbol = (system: PhaseSystem) => (system === 'three' ? '√3 × ' : '')

/** The formula used, with the numbers substituted, for ampsFromPower. Empty when invalid. */
export function describeAmpsFromPower(input: AmpsFromPowerInput, r: AmpsFromPowerResult): string {
  if (!r.valid) return ''
  const { system, voltage, unit, powerFactor } = input
  const v = formatNumber(voltage)
  const i = `${formatNumber(r.current)} A`
  if (unit === 'kVA') {
    return `I = S / (${kSymbol(system)}V) = ${formatNumber(r.apparentPowerVA)} / (${kText(system)}${v}) = ${i}`
  }
  const main = `I = P / (${kSymbol(system)}V × FP) = ${formatNumber(r.activePowerW)} / (${kText(system)}${v} × ${formatNumber(powerFactor, 3)}) = ${i}`
  if (!isMotorUnit(unit)) return main
  const perUnit = unit === 'HP' ? WATTS_PER_HP : WATTS_PER_CV
  const eff = formatNumber(input.efficiency ?? 1, 3)
  return `P = ${formatNumber(input.power)} ${unit} × ${formatNumber(perUnit)} / ${eff} = ${formatNumber(r.activePowerW)} W · ${main}`
}

/** The formula used, with the numbers substituted, for powerFromAmps. Empty when invalid. */
export function describePowerFromAmps(input: PowerFromAmpsInput, r: PowerFromAmpsResult): string {
  if (!r.valid) return ''
  const { system, voltage, current, powerFactor } = input
  const s = formatNumber(r.apparentPowerVA)
  return `S = ${kSymbol(system)}V × I = ${kText(system)}${formatNumber(voltage)} × ${formatNumber(current)} = ${s} VA · P = S × FP = ${s} × ${formatNumber(powerFactor, 3)} = ${formatNumber(r.activePowerW)} W`
}
