import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  type BoltTorqueInput,
  computeBoltTorque,
  computeEngine,
  type EngineInput,
  INCH_SIZES,
  inchStressArea,
  isoProofStress,
  METRIC_SIZES,
  metricStressArea,
  NUT_FACTORS,
  saeProofStress,
} from '../../src/lib/calculators/bolt-torque.ts'

const close = (actual: number, expected: number, tolerance = 0.01) =>
  assert.ok(Math.abs(actual - expected) <= tolerance, `expected ${expected}, got ${actual}`)

// Calculator defaults = page worked example: M10 × 1.5, class 8.8, dry steel K = 0.20, 75 % of proof load
const bolt: BoltTorqueInput = {
  system: 'metric',
  diameter: 10,
  pitch: 1.5,
  grade: '8.8',
  nutFactor: 0.2,
  preloadPercent: 75,
}

// Calculator defaults = page worked example: 350 N·m at 3,000 rpm
const engine: EngineInput = {
  known: 'torque',
  torque: 350,
  torqueUnit: 'Nm',
  power: 100,
  powerUnit: 'kW',
  rpm: 3000,
}

describe('thread data', () => {
  it('metric stress area As = π/4 × (d − 0.9382 P)² matches ISO 898-1 tabulated values', () => {
    // M10 × 1.5: 10 − 1.4073 = 8.5927; 8.5927² = 73.8345; × 0.785398 = 57.99 mm² (table: 58.0)
    close(metricStressArea(10, 1.5), 57.99)
    // M10 × 1.25 fine: 10 − 1.17275 = 8.82725; ² = 77.9203; × 0.785398 = 61.20 mm² (table: 61.2)
    close(metricStressArea(10, 1.25), 61.2)
    // ISO 898-1 coarse table, mm²
    const table: Record<string, number> = {
      M5: 14.2,
      M6: 20.1,
      M8: 36.6,
      M10: 58.0,
      M12: 84.3,
      M14: 115,
      M16: 157,
      M18: 192,
      M20: 245,
      M22: 303,
      M24: 353,
      M27: 459,
      M30: 561,
    }
    for (const s of METRIC_SIZES) {
      const area = metricStressArea(s.d, s.pitch)
      assert.ok(Math.abs(area - table[s.label]) / table[s.label] < 0.005, `${s.label}: ${area}`)
    }
  })

  it('inch stress area At = 0.7854 × (D − 0.9743 / n)² matches published UNC values', () => {
    // 1/2-13: 0.5 − 0.074946 = 0.425054; ² = 0.180671; × 0.7854 = 0.1419 in²
    close(inchStressArea(0.5, 13), 0.1419, 0.0001)
    const unc: Record<string, number> = { '1/4': 0.0318, '3/8': 0.0775, '5/8': 0.226, '3/4': 0.334, '1': 0.606, '1-1/2': 1.405 }
    for (const s of INCH_SIZES.filter((x) => x.label in unc)) {
      const area = inchStressArea(s.d, s.unc)
      assert.ok(Math.abs(area - unc[s.label]) / unc[s.label] < 0.005, `${s.label}: ${area}`)
    }
  })

  it('ISO 898-1 proof stress: 8.8 changes from 580 to 600 MPa above 16 mm', () => {
    assert.equal(isoProofStress('4.6', 10), 225)
    assert.equal(isoProofStress('5.8', 10), 380)
    assert.equal(isoProofStress('8.8', 16), 580)
    assert.equal(isoProofStress('8.8', 18), 600)
    assert.equal(isoProofStress('10.9', 30), 830)
    assert.equal(isoProofStress('12.9', 5), 970)
    assert.ok(Number.isNaN(isoProofStress('9.9', 10)))
  })

  it('SAE J429 proof stress follows the diameter ranges of each grade', () => {
    assert.equal(saeProofStress('2', 0.75), 55000)
    assert.equal(saeProofStress('2', 0.875), 33000)
    assert.equal(saeProofStress('5', 1), 85000)
    assert.equal(saeProofStress('5', 1.125), 74000)
    assert.equal(saeProofStress('8', 0.25), 120000)
    assert.equal(saeProofStress('8', 1.5), 120000)
    assert.ok(Number.isNaN(saeProofStress('8', 1.75)))
    assert.ok(Number.isNaN(saeProofStress('7', 0.5)))
  })

  it('nut factor presets are the published typical values', () => {
    assert.deepEqual(
      NUT_FACTORS.map((f) => f.k),
      [0.2, 0.2, 0.18, 0.16, 0.12],
    )
  })
})

describe('computeBoltTorque (metric)', () => {
  it('worked example: M10 × 1.5 class 8.8, K = 0.20, 75 % gives 50.45 N·m', () => {
    // As = 57.989 mm²; Fp = 57.989 × 580 = 33,634 N; Fi = 0.75 × 33,634 = 25,225 N
    // T = 0.20 × 25,225 N × 0.010 m = 50.45 N·m = 37.21 lb·ft (/1.35582) = 5.144 kgf·m (/9.80665)
    const r = computeBoltTorque(bolt)
    assert.equal(r.valid, true)
    assert.equal(r.error, undefined)
    close(r.stressArea, 57.99)
    assert.equal(r.proofStress, 580)
    close(r.proofLoad, 33.634)
    close(r.preload, 25.225)
    close(r.torqueNm, 50.45)
    close(r.torqueLbFt, 37.21)
    close(r.torqueKgfm, 5.144, 0.001)
  })

  it('class 8.8 uses 600 MPa above M16 (M20 × 2.5 gives 440.6 N·m, M16 × 2 gives 218.1 N·m)', () => {
    // M20: 20 − 2.3455 = 17.6545; ² = 311.681; × π/4 = 244.79 mm²; Fi = 0.75 × 244.79 × 600 = 110,157 N
    // T = 0.2 × 110,157 × 0.020 = 440.63 N·m
    const m20 = computeBoltTorque({ ...bolt, diameter: 20, pitch: 2.5 })
    assert.equal(m20.proofStress, 600)
    close(m20.torqueNm, 440.63, 0.05)
    // M16: 16 − 1.8764 = 14.1236; ² = 199.476; × π/4 = 156.67 mm²; Fi = 0.75 × 156.67 × 580 = 68,151 N
    // T = 0.2 × 68,151 × 0.016 = 218.08 N·m
    close(computeBoltTorque({ ...bolt, diameter: 16, pitch: 2 }).torqueNm, 218.08, 0.05)
  })

  it('class 10.9, oiled K = 0.18, 90 % preload on M12 × 1.75 gives 136.0 N·m', () => {
    // As = π/4 × (12 − 1.64185)² = π/4 × 107.291 = 84.267 mm²; Fp = 84.267 × 830 = 69,941 N
    // Fi = 0.9 × 69,941 = 62,947 N; T = 0.18 × 62,947 × 0.012 = 135.97 N·m
    const r = computeBoltTorque({ ...bolt, diameter: 12, pitch: 1.75, grade: '10.9', nutFactor: 0.18, preloadPercent: 90 })
    close(r.preload, 62.947)
    close(r.torqueNm, 135.97, 0.05)
  })

  it('fine pitch raises the stress area and the torque (M10 × 1.25: 53.24 N·m)', () => {
    // As = 61.198 mm²; Fi = 0.75 × 61.198 × 580 = 26,621 N; T = 0.2 × 26,621 × 0.010 = 53.24 N·m
    const r = computeBoltTorque({ ...bolt, pitch: 1.25 })
    close(r.stressArea, 61.2)
    close(r.torqueNm, 53.24, 0.02)
  })

  it('torque is proportional to K and to the preload fraction', () => {
    const base = computeBoltTorque(bolt).torqueNm
    close(computeBoltTorque({ ...bolt, nutFactor: 0.1 }).torqueNm, base / 2, 1e-9)
    close(computeBoltTorque({ ...bolt, preloadPercent: 90 }).torqueNm, (base * 90) / 75, 1e-9)
  })

  it('unit conversions round-trip', () => {
    const r = computeBoltTorque(bolt)
    close(r.torqueLbFt * 0.3048 * 4.4482216152605, r.torqueNm, 1e-9)
    close(r.torqueKgfm * 9.80665, r.torqueNm, 1e-9)
    close((r.preloadLbf * 4.4482216152605) / 1000, r.preload, 1e-9)
    close(r.stressAreaIn2 * 645.16, r.stressArea, 1e-9)
  })
})

describe('computeBoltTorque (inch)', () => {
  it('1/2-13 UNC grade 5, K = 0.20, 75 % gives 75.4 lb·ft (102.2 N·m)', () => {
    // At = 0.1419 in²; Fp = 0.1419 × 85,000 = 12,061 lbf; Fi = 0.75 × 12,061 = 9,046 lbf
    // T = 0.2 × 9,046 × 0.5 in = 904.6 lb·in = 75.38 lb·ft = 102.21 N·m; Fi = 40.24 kN
    const r = computeBoltTorque({ system: 'inch', diameter: 0.5, pitch: 13, grade: '5', nutFactor: 0.2, preloadPercent: 75 })
    assert.equal(r.valid, true)
    close(r.preloadLbf, 9046, 1)
    close(r.torqueLbFt, 75.38, 0.02)
    close(r.torqueNm, 102.21, 0.05)
    close(r.preload, 40.24, 0.01)
    close(r.proofStressPsi, 85000, 1e-6)
  })

  it('grade 2 drops to 33,000 psi above 3/4 in, grade 8 uses 120,000 psi', () => {
    const g2 = computeBoltTorque({ system: 'inch', diameter: 0.875, pitch: 9, grade: '2', nutFactor: 0.2, preloadPercent: 75 })
    close(g2.proofStressPsi, 33000, 1e-6)
    // 3/8-16 grade 8: At = 0.7854 × (0.375 − 0.060894)² = 0.7854 × 0.098664 = 0.077491 in²
    // Fi = 0.75 × 0.077491 × 120,000 = 6,974.2 lbf; T = 0.2 × 6,974.2 × 0.375 = 523.06 lb·in = 43.59 lb·ft
    const g8 = computeBoltTorque({ system: 'inch', diameter: 0.375, pitch: 16, grade: '8', nutFactor: 0.2, preloadPercent: 75 })
    close(g8.torqueLbFt, 43.59, 0.02)
  })
})

describe('reference tables printed on the page (K = 0.20, 75 %)', () => {
  it('M24 × 3 class 10.9 gives 1,053 N·m and 1"-8 UNC grade 8 gives 909 lb·ft', () => {
    // M24: As = π/4 × (24 − 2.8146)² = π/4 × 448.821 = 352.50 mm²; Fi = 0.75 × 352.50 × 830 = 219,432 N
    // T = 0.2 × 219,432 × 0.024 = 1,053.3 N·m
    close(computeBoltTorque({ ...bolt, diameter: 24, pitch: 3, grade: '10.9' }).torqueNm, 1053.3, 0.1)
    // 1"-8: At = 0.7854 × (1 − 0.121788)² = 0.7854 × 0.771256 = 0.60574 in²; Fi = 0.75 × 0.60574 × 120,000 = 54,517 lbf
    // T = 0.2 × 54,517 × 1 in = 10,903 lb·in = 908.6 lb·ft
    const r = computeBoltTorque({ system: 'inch', diameter: 1, pitch: 8, grade: '8', nutFactor: 0.2, preloadPercent: 75 })
    close(r.torqueLbFt, 908.6, 0.1)
    // M12 × 1.75 class 8.8: As = 84.267 mm²; Fi = 0.75 × 84.267 × 580 = 36,656 N; T = 0.2 × 36,656 × 0.012 = 87.97 N·m
    close(computeBoltTorque({ ...bolt, diameter: 12, pitch: 1.75 }).torqueNm, 87.97, 0.02)
  })
})

describe('computeBoltTorque validation', () => {
  it('rejects invalid input with a Spanish message and NaN results', () => {
    const cases: [BoltTorqueInput, RegExp][] = [
      [{ ...bolt, diameter: 0 }, /diámetro métrico/],
      [{ ...bolt, diameter: 48 }, /diámetro métrico/],
      [{ ...bolt, diameter: Number.NaN }, /diámetro métrico/],
      [{ ...bolt, pitch: 0 }, /paso de rosca/],
      [{ ...bolt, pitch: 5 }, /paso de rosca/],
      [{ ...bolt, grade: '9.9' }, /clase de resistencia/],
      [{ ...bolt, nutFactor: 0 }, /factor de tuerca/],
      [{ ...bolt, nutFactor: 0.8 }, /factor de tuerca/],
      [{ ...bolt, preloadPercent: 0 }, /precarga/],
      [{ ...bolt, preloadPercent: 110 }, /precarga/],
      [{ ...bolt, system: 'inch', diameter: 2, pitch: 4.5, grade: '5' }, /pulgadas/],
      [{ ...bolt, system: 'inch', diameter: 0.5, pitch: 0, grade: '5' }, /hilos por pulgada/],
      [{ ...bolt, system: 'inch', diameter: 0.5, pitch: 13, grade: '8.8' }, /grado SAE/],
    ]
    for (const [input, message] of cases) {
      const r = computeBoltTorque(input)
      assert.equal(r.valid, false)
      assert.match(r.error ?? '', message)
      assert.ok(Number.isNaN(r.torqueNm))
      assert.ok(Number.isNaN(r.preload))
    }
  })
})

describe('computeEngine', () => {
  it('worked example: 350 N·m at 3,000 rpm gives 109.96 kW = 147.45 hp = 149.50 CV', () => {
    // P = 350 × 3,000 / 9,549.3 = 109.956 kW; hp = 109,956 / 745.7 = 147.45; CV = 109,956 / 735.5 = 149.50
    const r = computeEngine(engine)
    assert.equal(r.valid, true)
    close(r.powerKw, 109.96)
    close(r.powerHp, 147.45)
    close(r.powerCv, 149.5)
    // Imperial rule: 350 N·m = 258.15 lb·ft; 258.15 × 3,000 / 5,252 = 147.46 hp
    close(r.torqueLbFt, 258.15)
    close((r.torqueLbFt * engine.rpm) / 5252, r.powerHp, 0.02)
    close(r.torqueKgfm, 35.69)
  })

  it('power to torque: 100 kW at 4,000 rpm gives 238.7 N·m; 300 hp at 6,000 rpm gives 262.6 lb·ft', () => {
    // T = 100 × 9,549.3 / 4,000 = 238.73 N·m
    close(computeEngine({ ...engine, known: 'power', power: 100, powerUnit: 'kW', rpm: 4000 }).torqueNm, 238.73)
    // T = 300 × 5,252.1 / 6,000 = 262.61 lb·ft
    close(computeEngine({ ...engine, known: 'power', power: 300, powerUnit: 'hp', rpm: 6000 }).torqueLbFt, 262.61)
    // 150 CV = 110.32 kW; at 3,500 rpm: 110.32 × 9,549.3 / 3,500 = 301.0 N·m
    close(computeEngine({ ...engine, known: 'power', power: 150, powerUnit: 'cv', rpm: 3500 }).torqueNm, 301.0, 0.05)
  })

  it('torque in lb·ft and kgf·m: 30 kgf·m at 2,000 rpm gives 61.62 kW', () => {
    // 30 × 9.80665 = 294.20 N·m; 294.20 × 2,000 / 9,549.3 = 61.617 kW
    close(computeEngine({ ...engine, torque: 30, torqueUnit: 'kgfm', rpm: 2000 }).powerKw, 61.62)
    // 200 lb·ft at 5,252 rpm is 200 hp (curves cross at 5,252 rpm)
    close(computeEngine({ ...engine, torque: 200, torqueUnit: 'lbft', rpm: 5252.113 }).powerHp, 200, 0.001)
  })

  it('kW ↔ hp ↔ CV conversions and torque ↔ power round-trip', () => {
    const r = computeEngine({ ...engine, known: 'power', power: 1, powerUnit: 'hp' })
    close(r.powerKw, 0.7457, 0.0001)
    close(computeEngine({ ...engine, known: 'power', power: 1, powerUnit: 'cv' }).powerKw, 0.7355, 0.0001)
    const forward = computeEngine(engine)
    const back = computeEngine({ ...engine, known: 'power', power: forward.powerKw, powerUnit: 'kW' })
    close(back.torqueNm, engine.torque, 1e-9)
  })

  it('rejects invalid input with a Spanish message and NaN results', () => {
    const cases: [EngineInput, RegExp][] = [
      [{ ...engine, rpm: 0 }, /rpm/],
      [{ ...engine, rpm: 50000 }, /rpm/],
      [{ ...engine, torque: -5 }, /torque/],
      [{ ...engine, known: 'power', power: 0 }, /potencia/],
      [{ ...engine, torque: Number.NaN }, /torque/],
    ]
    for (const [input, message] of cases) {
      const r = computeEngine(input)
      assert.equal(r.valid, false)
      assert.match(r.error ?? '', message)
      assert.ok(Number.isNaN(r.powerKw))
      assert.ok(Number.isNaN(r.torqueNm))
    }
  })
})
