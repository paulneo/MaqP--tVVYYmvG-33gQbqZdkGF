/**
 * Hydraulic pump flow, power and shaft torque.
 *
 *   Qt  (L/min) = Vg (cm³/rev) × n (rpm) / 1000        theoretical flow
 *   Q   (L/min) = Qt × ηv                              real (delivered) flow
 *   Ph  (kW)    = p (bar) × Q (L/min) / 600            hydraulic output power
 *   Pin (kW)    = Ph / ηt                              shaft input power
 *   ηhm         = ηt / ηv                              hydro-mechanical efficiency
 *   T   (N·m)   = Vg (cm³/rev) × Δp (bar) / (20π × ηhm) shaft torque
 *
 *   Imperial: HP = psi × gpm / 1714 (US gallons, mechanical hp).
 *   Inverse:  Vg = Q × 1000 / (n × ηv), displacement needed for a target real flow.
 *
 * The pressure is the working pressure differential across the pump (outlet minus
 * inlet, the inlet is close to 0 bar gauge on an open circuit).
 */

const PSI_PER_BAR = 100 / 6.894757293168361
const LITERS_PER_US_GALLON = 3.785411784
const LBFT_PER_NM = 0.7375621493

export type HydraulicPumpInput = {
  /** Geometric displacement, cm³/rev. */
  displacement: number
  /** Shaft speed, rpm. */
  speed: number
  /** Working pressure differential, bar. */
  pressure: number
  /** Volumetric efficiency, fraction in (0, 1]. */
  volumetricEfficiency: number
  /** Total (overall) efficiency, fraction in (0, ηv]. */
  totalEfficiency: number
}

export type HydraulicPumpResult = {
  valid: boolean
  theoreticalFlow: number
  realFlow: number
  leakageFlow: number
  hydraulicPower: number
  hydroMechanicalEfficiency: number
  inputPower: number
  torque: number
  realFlowGpm: number
  pressurePsi: number
  hydraulicPowerHp: number
  inputPowerHp: number
  torqueLbFt: number
}

const isPositive = (n: number) => Number.isFinite(n) && n > 0
const isEfficiency = (n: number) => isPositive(n) && n <= 1

export function computeHydraulicPump(input: HydraulicPumpInput): HydraulicPumpResult {
  const { displacement, speed, pressure, volumetricEfficiency: etaV, totalEfficiency: etaT } = input

  const valid =
    isPositive(displacement) &&
    isPositive(speed) &&
    isPositive(pressure) &&
    isEfficiency(etaV) &&
    isEfficiency(etaT) &&
    etaT <= etaV

  if (!valid) {
    const nan = Number.NaN
    return {
      valid,
      theoreticalFlow: nan,
      realFlow: nan,
      leakageFlow: nan,
      hydraulicPower: nan,
      hydroMechanicalEfficiency: nan,
      inputPower: nan,
      torque: nan,
      realFlowGpm: nan,
      pressurePsi: nan,
      hydraulicPowerHp: nan,
      inputPowerHp: nan,
      torqueLbFt: nan,
    }
  }

  const theoreticalFlow = (displacement * speed) / 1000
  const realFlow = theoreticalFlow * etaV
  const hydraulicPower = (pressure * realFlow) / 600
  const hydroMechanicalEfficiency = etaT / etaV
  const inputPower = hydraulicPower / etaT
  const torque = (displacement * pressure) / (20 * Math.PI * hydroMechanicalEfficiency)

  const realFlowGpm = realFlow / LITERS_PER_US_GALLON
  const pressurePsi = pressure * PSI_PER_BAR
  const hydraulicPowerHp = (pressurePsi * realFlowGpm) / 1714

  return {
    valid,
    theoreticalFlow,
    realFlow,
    leakageFlow: theoreticalFlow - realFlow,
    hydraulicPower,
    hydroMechanicalEfficiency,
    inputPower,
    torque,
    realFlowGpm,
    pressurePsi,
    hydraulicPowerHp,
    inputPowerHp: hydraulicPowerHp / etaT,
    torqueLbFt: torque * LBFT_PER_NM,
  }
}

export type DisplacementInput = {
  /** Target real flow, L/min. */
  targetFlow: number
  /** Shaft speed, rpm. */
  speed: number
  /** Volumetric efficiency, fraction in (0, 1]. */
  volumetricEfficiency: number
}

/** Displacement (cm³/rev) needed to deliver a target real flow; NaN for invalid input. */
export function requiredDisplacement({ targetFlow, speed, volumetricEfficiency }: DisplacementInput): number {
  if (!isPositive(targetFlow) || !isPositive(speed) || !isEfficiency(volumetricEfficiency)) {
    return Number.NaN
  }
  return (targetFlow * 1000) / (speed * volumetricEfficiency)
}
