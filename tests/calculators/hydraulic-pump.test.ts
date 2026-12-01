import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  computeHydraulicPump,
  requiredDisplacement,
  type HydraulicPumpInput,
} from '../../src/lib/calculators/hydraulic-pump.ts'

// Calculator defaults = page worked example = post bombas-hidraulicas ("Rendimiento: ejemplo con números")
const base: HydraulicPumpInput = {
  displacement: 100,
  speed: 2000,
  pressure: 250,
  volumetricEfficiency: 0.94,
  totalEfficiency: 0.85,
}

const close = (actual: number, expected: number, tolerance = 0.01) =>
  assert.ok(Math.abs(actual - expected) <= tolerance, `expected ${expected}, got ${actual}`)

describe('computeHydraulicPump', () => {
  it('theoretical flow: Qt = Vg × n / 1000 (100 cm³/rev at 2,000 rpm gives 200 L/min)', () => {
    const r = computeHydraulicPump(base)
    assert.equal(r.valid, true)
    close(r.theoreticalFlow, 200)
    close(computeHydraulicPump({ ...base, displacement: 45, speed: 1800 }).theoreticalFlow, 81)
  })

  it('real flow: Q = Qt × ηv (94 % gives 188 L/min, 12 L/min of internal leakage)', () => {
    const r = computeHydraulicPump(base)
    close(r.realFlow, 188)
    close(r.leakageFlow, 12)
  })

  it('hydraulic power: Ph = p × Q / 600 (250 bar × 188 L/min gives 78.33 kW)', () => {
    close(computeHydraulicPump(base).hydraulicPower, 78.333)
  })

  it('input power: Pin = Ph / ηt, and ηhm = ηt / ηv (85 % total gives 92.16 kW, ηhm 90.4 %)', () => {
    const r = computeHydraulicPump(base)
    close(r.inputPower, 92.157)
    close(r.hydroMechanicalEfficiency, 0.9043, 0.0001)
  })

  it('shaft torque: T = Vg × Δp / (20π × ηhm), consistent with Pin = T × ω', () => {
    const r = computeHydraulicPump(base)
    close(r.torque, 440.01)
    const omega = (2 * Math.PI * base.speed) / 60
    close((r.torque * omega) / 1000, r.inputPower)
    // Ideal pump: 100 cm³/rev at 250 bar needs 397.9 N·m
    close(computeHydraulicPump({ ...base, volumetricEfficiency: 1, totalEfficiency: 1 }).torque, 397.89)
  })

  it('imperial equivalents: gpm, psi and HP = psi × gpm / 1714 match the kW result', () => {
    const r = computeHydraulicPump(base)
    close(r.realFlowGpm, 49.665)
    close(r.pressurePsi, 3625.94)
    close(r.hydraulicPowerHp, (r.pressurePsi * r.realFlowGpm) / 1714, 1e-9)
    // The 1714 rule agrees with kW / 0.7457 within 0.1 %
    const hpFromKw = r.hydraulicPower / 0.74569987
    assert.ok(Math.abs(r.hydraulicPowerHp - hpFromKw) / hpFromKw < 0.001)
    close(r.hydraulicPowerHp, 105.05, 0.05)
    close(r.inputPowerHp, r.hydraulicPowerHp / base.totalEfficiency, 1e-9)
    close(r.torqueLbFt, 324.53, 0.05)
  })

  it('flags invalid input and returns NaN results for it', () => {
    for (const bad of [
      { ...base, displacement: 0 },
      { ...base, speed: -1 },
      { ...base, pressure: 0 },
      { ...base, volumetricEfficiency: 0 },
      { ...base, volumetricEfficiency: 1.05 },
      { ...base, totalEfficiency: 0 },
      { ...base, totalEfficiency: 1.2 },
      // ηt above ηv would mean ηhm > 1
      { ...base, volumetricEfficiency: 0.9, totalEfficiency: 0.95 },
      { ...base, displacement: Number.NaN },
    ]) {
      const r = computeHydraulicPump(bad)
      assert.equal(r.valid, false)
      assert.ok(Number.isNaN(r.realFlow))
      assert.ok(Number.isNaN(r.inputPower))
    }
  })
})

describe('requiredDisplacement', () => {
  it('inverse: Vg = Q × 1000 / (n × ηv) (188 L/min at 2,000 rpm and 94 % needs 100 cm³/rev)', () => {
    close(requiredDisplacement({ targetFlow: 188, speed: 2000, volumetricEfficiency: 0.94 }), 100)
    close(requiredDisplacement({ targetFlow: 150, speed: 1800, volumetricEfficiency: 0.92 }), 90.58)
  })

  it('round-trips with computeHydraulicPump', () => {
    const vg = requiredDisplacement({ targetFlow: 120, speed: 1500, volumetricEfficiency: 0.9 })
    close(computeHydraulicPump({ ...base, displacement: vg, speed: 1500, volumetricEfficiency: 0.9 }).realFlow, 120)
  })

  it('returns NaN for invalid input', () => {
    for (const bad of [
      { targetFlow: 0, speed: 2000, volumetricEfficiency: 0.94 },
      { targetFlow: 188, speed: 0, volumetricEfficiency: 0.94 },
      { targetFlow: 188, speed: 2000, volumetricEfficiency: 0 },
      { targetFlow: 188, speed: 2000, volumetricEfficiency: 1.1 },
    ]) {
      assert.ok(Number.isNaN(requiredDisplacement(bad)))
    }
  })
})
