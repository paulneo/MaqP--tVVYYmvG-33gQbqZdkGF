/**
 * Bolt tightening torque and engine torque/power.
 *
 * Bolt tightening (short-form torque equation, Shigley "Mechanical Engineering Design" ch. 8):
 *
 *   As (mm²) = π/4 × (d − 0.9382 × P)²       ISO metric thread, d and P in mm (ISO 898-1)
 *   At (in²) = 0.7854 × (D − 0.9743 / n)²     Unified inch thread, D in in, n threads per inch
 *   Fp       = As × Sp                         proof load (Sp = stress under proof load)
 *   Fi       = f × Fp                          preload; f = 0.75 reused joints, 0.90 permanent (rule of thumb)
 *   T        = K × Fi × d                      tightening torque, K = nut factor
 *
 *   Sp, metric (ISO 898-1, MPa): 4.6 → 225, 5.8 → 380, 8.8 → 580 (d ≤ 16 mm) / 600 (d > 16 mm),
 *   10.9 → 830, 12.9 → 970.
 *   Sp, inch (SAE J429, psi): grade 2 → 55,000 (1/4–3/4 in) / 33,000 (over 3/4 to 1-1/2 in);
 *   grade 5 → 85,000 (1/4–1 in) / 74,000 (over 1 to 1-1/2 in); grade 8 → 120,000 (1/4–1-1/2 in).
 *
 * Engine torque and power (P = T × ω, ω = 2π × n / 60):
 *
 *   P (kW) = T (N·m) × rpm / 9549            9549 = 60,000 / 2π
 *   P (hp) = T (lb·ft) × rpm / 5252           5252 = 33,000 / 2π
 *   1 hp (mechanical) = 745.69987 W, 1 CV (metric horsepower) = 735.49875 W
 */

export const N_PER_LBF = 4.4482216152605
export const NM_PER_LBFT = 0.3048 * N_PER_LBF
export const NM_PER_KGFM = 9.80665
/** Mechanical horsepower: 550 ft·lbf/s = 745.69987 W. */
export const W_PER_HP = 550 * NM_PER_LBFT
export const W_PER_CV = 735.49875
const MM_PER_IN = 25.4
const MPA_PER_PSI = 0.006894757293168361

/** 60,000 / 2π: P (kW) = T (N·m) × rpm / KW_CONSTANT. */
export const KW_CONSTANT = 60000 / (2 * Math.PI)
/** 33,000 / 2π: P (hp) = T (lb·ft) × rpm / HP_CONSTANT. */
export const HP_CONSTANT = 33000 / (2 * Math.PI)

export type ThreadSystem = 'metric' | 'inch'

export type MetricSize = { label: string; d: number; pitch: number }
export type InchSize = { label: string; d: number; unc: number; unf: number }

/** ISO metric coarse thread sizes M5–M30 (nominal diameter and coarse pitch, mm). */
export const METRIC_SIZES: readonly MetricSize[] = [
  { label: 'M5', d: 5, pitch: 0.8 },
  { label: 'M6', d: 6, pitch: 1 },
  { label: 'M8', d: 8, pitch: 1.25 },
  { label: 'M10', d: 10, pitch: 1.5 },
  { label: 'M12', d: 12, pitch: 1.75 },
  { label: 'M14', d: 14, pitch: 2 },
  { label: 'M16', d: 16, pitch: 2 },
  { label: 'M18', d: 18, pitch: 2.5 },
  { label: 'M20', d: 20, pitch: 2.5 },
  { label: 'M22', d: 22, pitch: 2.5 },
  { label: 'M24', d: 24, pitch: 3 },
  { label: 'M27', d: 27, pitch: 3 },
  { label: 'M30', d: 30, pitch: 3.5 },
]

/** Unified inch sizes 1/4–1-1/2 in with UNC and UNF threads per inch. */
export const INCH_SIZES: readonly InchSize[] = [
  { label: '1/4', d: 0.25, unc: 20, unf: 28 },
  { label: '5/16', d: 0.3125, unc: 18, unf: 24 },
  { label: '3/8', d: 0.375, unc: 16, unf: 24 },
  { label: '7/16', d: 0.4375, unc: 14, unf: 20 },
  { label: '1/2', d: 0.5, unc: 13, unf: 20 },
  { label: '9/16', d: 0.5625, unc: 12, unf: 18 },
  { label: '5/8', d: 0.625, unc: 11, unf: 18 },
  { label: '3/4', d: 0.75, unc: 10, unf: 16 },
  { label: '7/8', d: 0.875, unc: 9, unf: 14 },
  { label: '1', d: 1, unc: 8, unf: 12 },
  { label: '1-1/8', d: 1.125, unc: 7, unf: 12 },
  { label: '1-1/4', d: 1.25, unc: 7, unf: 12 },
  { label: '1-3/8', d: 1.375, unc: 6, unf: 12 },
  { label: '1-1/2', d: 1.5, unc: 6, unf: 12 },
]

export const METRIC_CLASSES = ['4.6', '5.8', '8.8', '10.9', '12.9'] as const
export const SAE_GRADES = ['2', '5', '8'] as const

export type NutFactorPreset = { id: string; label: string; k: number }

/**
 * Typical nut factors (Shigley, table 8-15, after Blake and Kurtz). K = 0.20 is the value
 * Shigley recommends when the finish is not stated. Referential: friction varies widely.
 */
export const NUT_FACTORS: readonly NutFactorPreset[] = [
  { id: 'dry', label: 'Acero en seco, sin lubricar (genérico)', k: 0.2 },
  { id: 'zinc', label: 'Zincado (galvanizado electrolítico), en seco', k: 0.2 },
  { id: 'oiled', label: 'Lubricado con aceite', k: 0.18 },
  { id: 'cadmium', label: 'Cadmiado', k: 0.16 },
  { id: 'antiseize', label: 'Pasta antiagarrotante (antiseize)', k: 0.12 },
]

/** Tensile stress area of an ISO metric thread, mm² (ISO 898-1). */
export function metricStressArea(d: number, pitch: number): number {
  return (Math.PI / 4) * (d - 0.9382 * pitch) ** 2
}

/** Tensile stress area of a Unified inch thread, in² (SAE J429 / ASME B1.1). */
export function inchStressArea(d: number, tpi: number): number {
  return 0.7854 * (d - 0.9743 / tpi) ** 2
}

/** ISO 898-1 stress under proof load Sp, MPa; NaN for an unknown property class. */
export function isoProofStress(propertyClass: string, d: number): number {
  switch (propertyClass) {
    case '4.6':
      return 225
    case '5.8':
      return 380
    case '8.8':
      return d <= 16 ? 580 : 600
    case '10.9':
      return 830
    case '12.9':
      return 970
    default:
      return Number.NaN
  }
}

/** SAE J429 proof load stress, psi; NaN for an unknown grade or a diameter outside 1/4–1-1/2 in. */
export function saeProofStress(grade: string, d: number): number {
  if (!(d >= 0.25 && d <= 1.5)) return Number.NaN
  switch (grade) {
    case '2':
      return d <= 0.75 ? 55000 : 33000
    case '5':
      return d <= 1 ? 85000 : 74000
    case '8':
      return 120000
    default:
      return Number.NaN
  }
}

export type BoltTorqueInput = {
  system: ThreadSystem
  /** Nominal diameter: mm (metric) or inches (inch). */
  diameter: number
  /** Thread pitch in mm (metric) or threads per inch (inch). */
  pitch: number
  /** ISO 898-1 property class (metric) or SAE J429 grade (inch). */
  grade: string
  /** Nut factor K. */
  nutFactor: number
  /** Preload as a percentage of the proof load, (0, 100]. */
  preloadPercent: number
}

export type BoltTorqueResult = {
  valid: boolean
  error?: string
  /** Tensile stress area, mm². */
  stressArea: number
  /** Tensile stress area, in². */
  stressAreaIn2: number
  /** Stress under proof load, MPa. */
  proofStress: number
  /** Stress under proof load, psi. */
  proofStressPsi: number
  /** Proof load, kN. */
  proofLoad: number
  /** Preload (clamp force), kN. */
  preload: number
  /** Preload, lbf. */
  preloadLbf: number
  torqueNm: number
  torqueLbFt: number
  torqueKgfm: number
}

const invalidBolt = (error: string): BoltTorqueResult => {
  const nan = Number.NaN
  return {
    valid: false,
    error,
    stressArea: nan,
    stressAreaIn2: nan,
    proofStress: nan,
    proofStressPsi: nan,
    proofLoad: nan,
    preload: nan,
    preloadLbf: nan,
    torqueNm: nan,
    torqueLbFt: nan,
    torqueKgfm: nan,
  }
}

const isPositive = (n: number) => Number.isFinite(n) && n > 0

export function computeBoltTorque(input: BoltTorqueInput): BoltTorqueResult {
  const { system, diameter: d, pitch, grade, nutFactor: k, preloadPercent } = input

  if (system !== 'metric' && system !== 'inch')
    return invalidBolt('Elija el sistema de rosca: métrico o en pulgadas.')

  if (system === 'metric') {
    if (!isPositive(d) || d < 3 || d > 39) {
      return invalidBolt(
        'El diámetro métrico debe estar entre 3 y 39 mm (alcance de la norma ISO 898-1).',
      )
    }
    if (!isPositive(pitch) || pitch > 0.25 * d) {
      return invalidBolt(
        'Ingrese un paso de rosca válido en mm (por ejemplo, 1,5 para M10 de paso grueso).',
      )
    }
  } else {
    if (!isPositive(d) || d < 0.25 || d > 1.5) {
      return invalidBolt(
        'El diámetro en pulgadas debe estar entre 1/4 y 1-1/2 in (alcance de la norma SAE J429).',
      )
    }
    if (!isPositive(pitch) || 1 / pitch > 0.25 * d) {
      return invalidBolt(
        'Ingrese un número de hilos por pulgada válido (por ejemplo, 13 para 1/2-13 UNC).',
      )
    }
  }

  const proofStressRaw = system === 'metric' ? isoProofStress(grade, d) : saeProofStress(grade, d)
  if (!Number.isFinite(proofStressRaw)) {
    return invalidBolt(
      system === 'metric'
        ? 'Elija una clase de resistencia ISO 898-1: 4.6, 5.8, 8.8, 10.9 o 12.9.'
        : 'Elija un grado SAE J429: 2, 5 u 8.',
    )
  }

  if (!isPositive(k) || k < 0.05 || k > 0.5) {
    return invalidBolt(
      'El factor de tuerca K debe estar entre 0,05 y 0,50 (valores típicos: 0,10 a 0,30).',
    )
  }
  if (!isPositive(preloadPercent) || preloadPercent > 100) {
    return invalidBolt(
      'La precarga debe ser mayor que 0 % y como máximo 100 % de la carga de prueba.',
    )
  }

  const fraction = preloadPercent / 100
  let stressArea: number
  let proofStress: number
  let torqueNm: number
  let preloadN: number

  if (system === 'metric') {
    stressArea = metricStressArea(d, pitch)
    proofStress = proofStressRaw
    preloadN = fraction * stressArea * proofStress // mm² × MPa = N
    torqueNm = (k * preloadN * d) / 1000 // N × mm → N·m
  } else {
    const areaIn2 = inchStressArea(d, pitch)
    const preloadLbf = fraction * areaIn2 * proofStressRaw
    const torqueLbIn = k * preloadLbf * d
    stressArea = areaIn2 * MM_PER_IN * MM_PER_IN
    proofStress = proofStressRaw * MPA_PER_PSI
    preloadN = preloadLbf * N_PER_LBF
    torqueNm = (torqueLbIn / 12) * NM_PER_LBFT
  }

  return {
    valid: true,
    stressArea,
    stressAreaIn2: stressArea / (MM_PER_IN * MM_PER_IN),
    proofStress,
    proofStressPsi: proofStress / MPA_PER_PSI,
    proofLoad: (stressArea * proofStress) / 1000,
    preload: preloadN / 1000,
    preloadLbf: preloadN / N_PER_LBF,
    torqueNm,
    torqueLbFt: torqueNm / NM_PER_LBFT,
    torqueKgfm: torqueNm / NM_PER_KGFM,
  }
}

export type TorqueUnit = 'Nm' | 'lbft' | 'kgfm'
export type PowerUnit = 'kW' | 'hp' | 'cv'

export type EngineInput = {
  /** 'torque': known torque, find power. 'power': known power, find torque. */
  known: 'torque' | 'power'
  torque: number
  torqueUnit: TorqueUnit
  power: number
  powerUnit: PowerUnit
  rpm: number
}

export type EngineResult = {
  valid: boolean
  error?: string
  torqueNm: number
  torqueLbFt: number
  torqueKgfm: number
  powerKw: number
  powerHp: number
  powerCv: number
}

const invalidEngine = (error: string): EngineResult => {
  const nan = Number.NaN
  return {
    valid: false,
    error,
    torqueNm: nan,
    torqueLbFt: nan,
    torqueKgfm: nan,
    powerKw: nan,
    powerHp: nan,
    powerCv: nan,
  }
}

const TORQUE_TO_NM: Record<TorqueUnit, number> = { Nm: 1, lbft: NM_PER_LBFT, kgfm: NM_PER_KGFM }
const POWER_TO_KW: Record<PowerUnit, number> = { kW: 1, hp: W_PER_HP / 1000, cv: W_PER_CV / 1000 }

/** Engine torque ↔ power at a given speed: P (kW) = T (N·m) × rpm / 9549. */
export function computeEngine(input: EngineInput): EngineResult {
  const { known, torque, torqueUnit, power, powerUnit, rpm } = input

  if (!isPositive(rpm)) return invalidEngine('Ingrese las rpm: un valor mayor que cero.')
  if (rpm > 30000)
    return invalidEngine('Las rpm parecen demasiado altas: revise el valor (máximo 30.000 rpm).')

  let torqueNm: number
  let powerKw: number

  if (known === 'torque') {
    const factor = TORQUE_TO_NM[torqueUnit]
    if (factor === undefined)
      return invalidEngine('Elija la unidad del torque: N·m, lb·ft o kgf·m.')
    if (!isPositive(torque)) return invalidEngine('Ingrese el torque: un valor mayor que cero.')
    torqueNm = torque * factor
    powerKw = (torqueNm * rpm) / KW_CONSTANT
  } else if (known === 'power') {
    const factor = POWER_TO_KW[powerUnit]
    if (factor === undefined) return invalidEngine('Elija la unidad de la potencia: kW, HP o CV.')
    if (!isPositive(power)) return invalidEngine('Ingrese la potencia: un valor mayor que cero.')
    powerKw = power * factor
    torqueNm = (powerKw * KW_CONSTANT) / rpm
  } else {
    return invalidEngine('Elija qué dato conoce: el torque o la potencia.')
  }

  return {
    valid: true,
    torqueNm,
    torqueLbFt: torqueNm / NM_PER_LBFT,
    torqueKgfm: torqueNm / NM_PER_KGFM,
    powerKw,
    powerHp: (powerKw * 1000) / W_PER_HP,
    powerCv: (powerKw * 1000) / W_PER_CV,
  }
}
