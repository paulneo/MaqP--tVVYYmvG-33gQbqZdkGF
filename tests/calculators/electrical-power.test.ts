import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  ampsFromPower,
  describeAmpsFromPower,
  describePowerFromAmps,
  phaseFactor,
  powerFromAmps,
  WATTS_PER_CV,
  WATTS_PER_HP,
} from '../../src/lib/calculators/electrical-power.ts'

// Island defaults = page worked example:
//   watts → amperes: 1500 W, monofásico 127 V, FP 1
//   trifásico: 10 kW, 220 V, FP 0.9
//   amperes → kVA: 30 A, trifásico 480 V
const close = (actual: number, expected: number, tolerance = 0.01) =>
  assert.ok(Math.abs(actual - expected) <= tolerance, `expected ${expected}, got ${actual}`)

describe('phaseFactor', () => {
  it('is 1 for single-phase and two-phase, √3 for three-phase', () => {
    assert.equal(phaseFactor('single'), 1)
    assert.equal(phaseFactor('split'), 1)
    close(phaseFactor('three'), 1.7320508, 1e-7)
  })
})

describe('ampsFromPower', () => {
  it('1500 W at 127 V single-phase, FP 1 → 11.81 A', () => {
    // Hand: I = P / (V × FP) = 1500 / (127 × 1) = 11.8110 A
    // S = P / FP = 1500 VA
    const r = ampsFromPower({ system: 'single', voltage: 127, power: 1500, unit: 'W', powerFactor: 1 })
    assert.equal(r.valid, true)
    assert.equal(r.error, undefined)
    close(r.current, 11.811, 0.001)
    close(r.activePowerW, 1500, 1e-9)
    close(r.apparentPowerVA, 1500, 1e-9)
    close(r.reactivePowerVAR, 0, 1e-9)
  })

  it('10 kW three-phase at 220 V, FP 0.9 → 29.16 A', () => {
    // Hand: √3 × 220 = 381.0512; × 0.9 = 342.9460
    //       I = 10 000 / 342.9460 = 29.159 A
    //       S = 10 000 / 0.9 = 11 111.1 VA; Q = √(S² − P²) = √(123 456 790 − 100 000 000) = 4843.2 VAR
    const r = ampsFromPower({ system: 'three', voltage: 220, power: 10, unit: 'kW', powerFactor: 0.9 })
    assert.equal(r.valid, true)
    close(r.current, 29.159)
    close(r.activePowerW, 10000, 1e-9)
    close(r.apparentPowerVA, 11111.11)
    close(r.reactivePowerVAR, 4843.2, 0.1)
  })

  it('two-phase (2F) is computed at the line-to-line voltage: 3500 W at 220 V, FP 1 → 15.91 A', () => {
    // Hand: I = 3500 / (220 × 1) = 15.909 A (same current flows in both phase conductors)
    const r = ampsFromPower({ system: 'split', voltage: 220, power: 3500, unit: 'W', powerFactor: 1 })
    close(r.current, 15.909)
    const asSingle = ampsFromPower({ system: 'single', voltage: 220, power: 3500, unit: 'W', powerFactor: 1 })
    close(r.current, asSingle.current, 1e-12)
  })

  it('kVA → amperes ignores FP for the current: 45 kVA three-phase at 220 V → 118.09 A', () => {
    // Hand: I = S / (√3 × V) = 45 000 / 381.0512 = 118.094 A
    //       P = S × FP = 45 000 × 0.8 = 36 000 W
    const r = ampsFromPower({ system: 'three', voltage: 220, power: 45, unit: 'kVA', powerFactor: 0.8 })
    assert.equal(r.valid, true)
    close(r.current, 118.094)
    close(r.apparentPowerVA, 45000, 1e-9)
    close(r.activePowerW, 36000, 1e-9)
    const fp1 = ampsFromPower({ system: 'three', voltage: 220, power: 45, unit: 'kVA', powerFactor: 1 })
    close(fp1.current, r.current, 1e-12)
  })

  it('motor in HP: 5 HP three-phase 220 V, FP 0.85, efficiency 88 % → 13.08 A', () => {
    // Hand: shaft = 5 × 745.7 = 3728.5 W; input = 3728.5 / 0.88 = 4236.93 W
    //       I = 4236.93 / (1.7320508 × 220 × 0.85) = 4236.93 / 323.8935 = 13.081 A
    const r = ampsFromPower({
      system: 'three',
      voltage: 220,
      power: 5,
      unit: 'HP',
      powerFactor: 0.85,
      efficiency: 0.88,
    })
    assert.equal(r.valid, true)
    close(r.shaftPowerW, 3728.5, 1e-9)
    close(r.activePowerW, 4236.93)
    close(r.current, 13.081)
  })

  it('motor in CV: 1 CV single-phase 220 V, FP 0.8, efficiency 75 % → 5.57 A', () => {
    // Hand: shaft = 735.49875 W; input = 735.49875 / 0.75 = 980.665 W
    //       I = 980.665 / (220 × 0.8) = 980.665 / 176 = 5.5720 A
    const r = ampsFromPower({
      system: 'single',
      voltage: 220,
      power: 1,
      unit: 'CV',
      powerFactor: 0.8,
      efficiency: 0.75,
    })
    close(r.activePowerW, 980.665, 0.001)
    close(r.current, 5.572, 0.001)
  })

  it('efficiency only applies to motor units (HP, CV)', () => {
    const w = ampsFromPower({ system: 'single', voltage: 127, power: 1500, unit: 'W', powerFactor: 1, efficiency: 0.5 })
    close(w.current, 11.811, 0.001)
    assert.ok(Number.isNaN(w.shaftPowerW))
  })

  it('uses the conventional constants: 1 HP = 745.7 W, 1 CV = 735.49875 W', () => {
    assert.equal(WATTS_PER_HP, 745.7)
    assert.equal(WATTS_PER_CV, 735.49875)
  })

  it('round-trips with powerFromAmps', () => {
    for (const system of ['single', 'split', 'three'] as const) {
      const a = ampsFromPower({ system, voltage: 380, power: 7.5, unit: 'kW', powerFactor: 0.87 })
      const p = powerFromAmps({ system, voltage: 380, current: a.current, powerFactor: 0.87 })
      close(p.activePowerW, 7500, 1e-6)
    }
  })

  it('rejects invalid input with a message and NaN results', () => {
    const base = { system: 'single' as const, voltage: 127, power: 1500, unit: 'W' as const, powerFactor: 1 }
    const cases: [Parameters<typeof ampsFromPower>[0], RegExp][] = [
      [{ ...base, voltage: 0 }, /tensión/],
      [{ ...base, voltage: -127 }, /tensión/],
      [{ ...base, voltage: Number.NaN }, /tensión/],
      [{ ...base, power: 0 }, /potencia/],
      [{ ...base, power: Number.POSITIVE_INFINITY }, /potencia/],
      [{ ...base, powerFactor: 0 }, /factor de potencia/],
      [{ ...base, powerFactor: 1.2 }, /factor de potencia/],
      [{ ...base, powerFactor: Number.NaN }, /factor de potencia/],
      [{ ...base, unit: 'HP', efficiency: 0 }, /eficiencia/],
      [{ ...base, unit: 'HP', efficiency: 1.5 }, /eficiencia/],
      [{ ...base, unit: 'CV', efficiency: Number.NaN }, /eficiencia/],
    ]
    for (const [input, message] of cases) {
      const r = ampsFromPower(input)
      assert.equal(r.valid, false, JSON.stringify(input))
      assert.match(r.error ?? '', message)
      assert.ok(Number.isNaN(r.current))
      assert.ok(Number.isNaN(r.apparentPowerVA))
    }
  })

  it('motor units default to 100 % efficiency when none is given', () => {
    const r = ampsFromPower({ system: 'single', voltage: 127, power: 1, unit: 'HP', powerFactor: 1 })
    // Hand: 745.7 / 127 = 5.8717 A
    close(r.current, 5.8717, 0.001)
  })
})

describe('powerFromAmps', () => {
  it('30 A three-phase at 480 V → 24.94 kVA', () => {
    // Hand: S = √3 × V × I = 1.7320508 × 480 × 30 = 24 941.53 VA = 24.94 kVA
    //       FP 0.9 → P = 24 941.53 × 0.9 = 22 447.4 W
    const r = powerFromAmps({ system: 'three', voltage: 480, current: 30, powerFactor: 0.9 })
    assert.equal(r.valid, true)
    close(r.apparentPowerVA, 24941.53)
    close(r.activePowerW, 22447.38)
  })

  it('20 A single-phase at 127 V, FP 1 → 2540 W', () => {
    // Hand: P = 127 × 20 × 1 = 2540 W
    const r = powerFromAmps({ system: 'single', voltage: 127, current: 20, powerFactor: 1 })
    close(r.activePowerW, 2540, 1e-9)
    close(r.apparentPowerVA, 2540, 1e-9)
  })

  it('with an efficiency it also gives the motor shaft power in HP', () => {
    // Hand: P = 220 × 10 × 0.85 = 1870 W (single-phase); shaft = 1870 × 0.8 = 1496 W
    //       1496 / 745.7 = 2.0062 HP
    const r = powerFromAmps({ system: 'single', voltage: 220, current: 10, powerFactor: 0.85, efficiency: 0.8 })
    close(r.activePowerW, 1870, 1e-9)
    close(r.shaftPowerW, 1496, 1e-9)
    close(r.shaftHp, 2.0062, 0.0001)
  })

  it('rejects zero current, bad voltage and bad FP', () => {
    const base = { system: 'three' as const, voltage: 480, current: 30, powerFactor: 0.9 }
    for (const [input, message] of [
      [{ ...base, current: 0 }, /corriente/],
      [{ ...base, current: -5 }, /corriente/],
      [{ ...base, voltage: 0 }, /tensión/],
      [{ ...base, powerFactor: 0 }, /factor de potencia/],
      [{ ...base, efficiency: 0 }, /eficiencia/],
    ] as const) {
      const r = powerFromAmps(input)
      assert.equal(r.valid, false)
      assert.match(r.error ?? '', message)
      assert.ok(Number.isNaN(r.activePowerW))
    }
  })
})

describe('formula with substituted numbers', () => {
  it('single-phase W → A', () => {
    const input = { system: 'single' as const, voltage: 127, power: 1500, unit: 'W' as const, powerFactor: 1 }
    const text = describeAmpsFromPower(input, ampsFromPower(input))
    assert.equal(text, 'I = P / (V × FP) = 1.500 / (127 × 1) = 11,81 A')
  })

  it('three-phase kW → A uses √3 and the power in watts', () => {
    const input = { system: 'three' as const, voltage: 220, power: 10, unit: 'kW' as const, powerFactor: 0.9 }
    const text = describeAmpsFromPower(input, ampsFromPower(input))
    assert.equal(text, 'I = P / (√3 × V × FP) = 10.000 / (1,732 × 220 × 0,9) = 29,16 A')
  })

  it('three-phase kVA → A has no FP', () => {
    const input = { system: 'three' as const, voltage: 220, power: 45, unit: 'kVA' as const, powerFactor: 0.8 }
    const text = describeAmpsFromPower(input, ampsFromPower(input))
    assert.equal(text, 'I = S / (√3 × V) = 45.000 / (1,732 × 220) = 118,09 A')
  })

  it('motor HP → A shows the electrical input power', () => {
    const input = {
      system: 'three' as const,
      voltage: 220,
      power: 5,
      unit: 'HP' as const,
      powerFactor: 0.85,
      efficiency: 0.88,
    }
    const text = describeAmpsFromPower(input, ampsFromPower(input))
    assert.equal(
      text,
      'P = 5 HP × 745,7 / 0,88 = 4.236,93 W · I = P / (√3 × V × FP) = 4.236,93 / (1,732 × 220 × 0,85) = 13,08 A',
    )
  })

  it('three-phase A → kVA', () => {
    const input = { system: 'three' as const, voltage: 480, current: 30, powerFactor: 0.9 }
    const text = describePowerFromAmps(input, powerFromAmps(input))
    assert.equal(text, 'S = √3 × V × I = 1,732 × 480 × 30 = 24.941,53 VA · P = S × FP = 24.941,53 × 0,9 = 22.447,38 W')
  })

  it('returns an empty string for invalid results', () => {
    const input = { system: 'single' as const, voltage: 0, power: 1500, unit: 'W' as const, powerFactor: 1 }
    assert.equal(describeAmpsFromPower(input, ampsFromPower(input)), '')
  })
})
