import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  AWG_SIZES,
  METRIC_SIZES,
  awgAreaMm2,
  awgEquivalenceTable,
  classifyDrop,
  computeVoltageDrop,
  currentFromPower,
  findSize,
  necAmpacity,
  resistancePerKm,
  resistivityAt,
  selectConductor,
  sizesFor,
  type ConductorSelectionInput,
  type VoltageDropInput,
} from '../../src/lib/calculators/electrical-conductors.ts'

const close = (actual: number, expected: number, tolerance = 0.01) =>
  assert.ok(Math.abs(actual - expected) <= tolerance, `expected ${expected}, got ${actual}`)

// Island defaults = worked example on /herramientas/calculadora-caida-de-tension-cable/
const dropBase: VoltageDropInput = {
  system: 'single',
  voltage: 127,
  loadMode: 'current',
  current: 15,
  power: 1800,
  powerFactor: 1,
  lengthM: 25,
  material: 'copper',
  standard: 'awg',
  sizeId: '12',
  temperature: 75,
}

// Island defaults = worked example on /herramientas/calculadora-calibre-de-cable/
const selBase: ConductorSelectionInput = {
  system: 'single',
  voltage: 127,
  current: 20,
  powerFactor: 1,
  lengthM: 30,
  material: 'copper',
  standard: 'awg',
  insulationTemperature: 75,
  maxDropPercent: 3,
}

describe('AWG geometry and equivalence', () => {
  it('AWG area: d = 0.127 × 92^((36 − n)/39) mm, A = π/4 × d²', () => {
    // 12 AWG: 92^(24/39) = e^(0.615385 × 4.521789) = e^2.782639 = 16.1636 → d = 2.0528 mm
    // A = 0.785398 × 2.0528² = 3.3096 mm²
    close(awgAreaMm2(12), 3.309, 0.002)
    // 10 AWG: 92^(26/39) = e^(0.666667 × 4.521789) = e^3.014526 = 20.379 → d = 2.5881 mm → A = 5.261 mm²
    close(awgAreaMm2(10), 5.261, 0.002)
    // 14 AWG: 92^(22/39) = e^2.550751 = 12.8178 → d = 1.6279 mm → A = 2.081 mm²
    close(awgAreaMm2(14), 2.081, 0.002)
  })

  it('1/0 uses n = 0 and kcmil sizes use 1 kcmil = 0.5067 mm²', () => {
    // 1/0: 92^(36/39) = e^(0.923077 × 4.521789) = e^4.173959 = 64.976 → d = 8.2519 mm → A = 53.48 mm²
    close(findSize('awg', '1/0')!.areaMm2, 53.48, 0.01)
    // 4/0 (n = −3): 92^(39/39) = 92 → d = 11.684 mm → A = 107.22 mm²
    close(findSize('awg', '4/0')!.areaMm2, 107.22, 0.01)
    // 250 kcmil × 0.5067075 = 126.68 mm²
    close(findSize('awg', '250')!.areaMm2, 126.68, 0.01)
  })

  it('equivalence table: nearest and next-larger commercial metric section', () => {
    const t = Object.fromEntries(awgEquivalenceTable().map((r) => [r.label, r]))
    // 12 AWG = 3.31 mm²: |4 − 3.31| = 0.69 < |2.5 − 3.31| = 0.81 → 4 mm²
    assert.equal(t['12 AWG'].nearestMetric, 4)
    assert.equal(t['10 AWG'].nearestMetric, 6)
    assert.equal(t['14 AWG'].metricAtLeast, 2.5)
    // 1 AWG = 42.41 mm²: 35 is 7.41 away, 50 is 7.59 away → nearest 35, next larger 50
    assert.equal(t['1 AWG'].nearestMetric, 35)
    assert.equal(t['1 AWG'].metricAtLeast, 50)
    close(t['12 AWG'].diameterMm!, 2.053, 0.001)
    assert.equal(t['250 kcmil'].diameterMm, null)
    assert.equal(t['500 kcmil'].metricAtLeast, 300)
  })
})

describe('resistivity and resistance', () => {
  it('ρT = ρ20 × (1 + α (T − 20)) for copper and aluminum', () => {
    close(resistivityAt('copper', 20), 0.017241, 1e-9)
    // Cu 75 °C: 0.017241 × (1 + 0.00393 × 55) = 0.017241 × 1.21615 = 0.0209676
    close(resistivityAt('copper', 75), 0.0209676, 1e-7)
    // Al 90 °C: 0.0282 × (1 + 0.00403 × 70) = 0.0282 × 1.2821 = 0.0361552
    close(resistivityAt('aluminum', 90), 0.0361552, 1e-7)
  })

  it('R (Ω/km) = ρT / A × 1000', () => {
    // 10 mm² Cu at 20 °C: 0.017241 / 10 × 1000 = 1.7241 Ω/km
    close(resistancePerKm('copper', 10, 20), 1.7241, 1e-4)
    // 50 mm² Al at 20 °C: 0.0282 / 50 × 1000 = 0.564 Ω/km
    close(resistancePerKm('aluminum', 50, 20), 0.564, 1e-4)
    // 12 AWG Cu at 75 °C: 0.0209676 / 3.30877 × 1000 = 6.337 Ω/km
    close(resistancePerKm('copper', findSize('awg', '12')!.areaMm2, 75), 6.337, 0.001)
  })
})

describe('computeVoltageDrop', () => {
  it('worked example, single-phase: 127 V, 15 A, 25 m, 12 AWG Cu at 75 °C', () => {
    const r = computeVoltageDrop(dropBase)
    assert.equal(r.valid, true)
    // ΔV = 2 × 25 × 15 × 6.337 / 1000 = 4.753 V; 4.753 / 127 = 3.74 %; 127 − 4.75 = 122.25 V
    close(r.resistancePerKm, 6.337, 0.001)
    close(r.voltageDrop, 4.753, 0.002)
    close(r.dropPercent, 3.742, 0.002)
    close(r.loadVoltage, 122.247, 0.002)
    assert.equal(r.status, 'warn')
    // Loss: 2 × 15² × 6.337 × 25 / 1000 = 71.29 W
    close(r.powerLoss, 71.29, 0.02)
    assert.equal(r.reactanceWarning, false)
  })

  it('page example with 10 AWG: 2.99 V, 2.35 %', () => {
    // R = 0.0209676 / 5.2614 × 1000 = 3.9852 Ω/km → 2 × 25 × 15 × 3.9852 / 1000 = 2.989 V → 2.3535 %
    const r = computeVoltageDrop({ ...dropBase, sizeId: '10' })
    close(r.resistancePerKm, 3.985, 0.001)
    close(r.voltageDrop, 2.989, 0.002)
    close(r.dropPercent, 2.3535, 0.002)
    assert.equal(r.status, 'ok')
  })

  it('single-phase multiplies by cos φ', () => {
    // Same circuit with cos φ 0.8: 4.753 × 0.8 = 3.802 V
    close(computeVoltageDrop({ ...dropBase, powerFactor: 0.8 }).voltageDrop, 3.802, 0.002)
  })

  it('three-phase: ΔV = √3 × L × I × R × cos φ / 1000 (220 V, 40 A, 50 m, 8 AWG, cos φ 0.85)', () => {
    const r = computeVoltageDrop({ ...dropBase, system: 'three', voltage: 220, current: 40, lengthM: 50, sizeId: '8', powerFactor: 0.85 })
    // 8 AWG = 8.3656 mm² → R75 = 0.0209676 / 8.3656 × 1000 = 2.5064 Ω/km
    // ΔV = 1.73205 × 50 × 40 × 2.5064 × 0.85 / 1000 = 7.380 V → 7.380 / 220 = 3.355 %
    close(r.resistancePerKm, 2.5064, 0.0005)
    close(r.voltageDrop, 7.38, 0.002)
    close(r.dropPercent, 3.355, 0.002)
    // Loss: 3 × 40² × 2.5064 × 50 / 1000 = 601.5 W
    close(r.powerLoss, 601.5, 0.1)
  })

  it('DC: ΔV = 2 × L × I × R / 1000 and cos φ is ignored (12 V, 10 A, 5 m, 10 mm² at 20 °C)', () => {
    const r = computeVoltageDrop({
      ...dropBase,
      system: 'dc',
      voltage: 12,
      current: 10,
      lengthM: 5,
      standard: 'metric',
      sizeId: '10',
      temperature: 20,
      powerFactor: 0,
    })
    assert.equal(r.valid, true)
    // 2 × 5 × 10 × 1.7241 / 1000 = 0.17241 V → 1.437 % of 12 V
    close(r.voltageDrop, 0.17241, 1e-5)
    close(r.dropPercent, 1.4368, 0.0005)
    assert.equal(r.status, 'ok')
  })

  it('aluminum metric three-phase, with the reactance warning for 50 mm²', () => {
    const r = computeVoltageDrop({
      ...dropBase,
      system: 'three',
      voltage: 400,
      current: 100,
      lengthM: 100,
      material: 'aluminum',
      standard: 'metric',
      sizeId: '50',
      temperature: 90,
      powerFactor: 0.9,
    })
    // R = 0.0361552 / 50 × 1000 = 0.723104 Ω/km
    // ΔV = 1.73205 × 100 × 100 × 0.723104 × 0.9 / 1000 = 11.272 V → 2.818 %
    close(r.voltageDrop, 11.272, 0.002)
    close(r.dropPercent, 2.818, 0.001)
    assert.equal(r.reactanceWarning, true)
  })

  it('power mode: current from P (W) and cos φ for each system', () => {
    // Single-phase 1800 W / (127 × 1) = 14.173 A
    close(computeVoltageDrop({ ...dropBase, loadMode: 'power', power: 1800 }).current, 14.173, 0.001)
    // Three-phase 10 kW / (1.73205 × 220 × 0.85) = 10000 / 323.894 = 30.874 A
    close(currentFromPower('three', 10000, 220, 0.85), 30.874, 0.001)
    // DC 120 W / 12 V = 10 A
    close(currentFromPower('dc', 120, 12, 0.5), 10, 1e-9)
  })

  it('round trip: P = √3 × V × I × cos φ gives back the power', () => {
    const i = currentFromPower('three', 7500, 380, 0.88)
    close(Math.sqrt(3) * 380 * i * 0.88, 7500, 1e-6)
    const i1 = currentFromPower('single', 2200, 220, 0.9)
    close(220 * i1 * 0.9, 2200, 1e-6)
  })

  it('classifies against 3 % (branch) and 5 % (total)', () => {
    assert.equal(classifyDrop(3), 'ok')
    assert.equal(classifyDrop(3.01), 'warn')
    assert.equal(classifyDrop(5), 'warn')
    assert.equal(classifyDrop(5.01), 'fail')
  })

  it('returns a Spanish error and NaN results for invalid input', () => {
    const cases: [Partial<VoltageDropInput>, RegExp][] = [
      [{ voltage: 0 }, /tensión mayor que 0/],
      [{ current: -2 }, /corriente mayor que 0/],
      [{ loadMode: 'power', power: 0 }, /potencia mayor que 0/],
      [{ powerFactor: 0 }, /cos φ/],
      [{ powerFactor: 1.2 }, /cos φ/],
      [{ lengthM: Number.NaN }, /longitud mayor que 0/],
      [{ temperature: 200 }, /temperatura/],
      [{ sizeId: '7' }, /sección/],
      // 12 V DC, 30 A, 100 m of 1.5 mm²: 2 × 100 × 30 × 11.494 / 1000 = 69 V ≥ 12 V
      [{ system: 'dc', voltage: 12, current: 30, lengthM: 100, standard: 'metric', sizeId: '1.5' }, /supera la tensión/],
    ]
    for (const [patch, message] of cases) {
      const r = computeVoltageDrop({ ...dropBase, ...patch })
      assert.equal(r.valid, false)
      assert.match(r.error ?? '', message)
      assert.ok(Number.isNaN(r.voltageDrop))
      assert.ok(Number.isNaN(r.dropPercent))
    }
  })
})

describe('NEC Table 310.16 data', () => {
  it('copper and aluminum values at 60/75/90 °C', () => {
    assert.equal(necAmpacity('copper', '14', 75), 20)
    assert.equal(necAmpacity('copper', '12', 75), 25)
    assert.equal(necAmpacity('copper', '10', 75), 35)
    assert.equal(necAmpacity('copper', '8', 75), 50)
    assert.equal(necAmpacity('copper', '6', 75), 65)
    assert.equal(necAmpacity('copper', '8', 60), 40)
    assert.equal(necAmpacity('copper', '4/0', 90), 260)
    assert.equal(necAmpacity('aluminum', '4/0', 75), 180)
    assert.equal(necAmpacity('aluminum', '2', 75), 90)
    assert.equal(necAmpacity('aluminum', '14', 75), null)
    assert.equal(necAmpacity('copper', '12', 70), null)
  })

  it('size lists: aluminum starts at 12 AWG and 16 mm²', () => {
    assert.equal(sizesFor('awg', 'copper').length, AWG_SIZES.length)
    assert.equal(sizesFor('awg', 'aluminum')[0].id, '12')
    assert.equal(sizesFor('metric', 'copper')[0].id, '1.5')
    assert.equal(sizesFor('metric', 'aluminum')[0].id, '16')
    assert.equal(METRIC_SIZES[1].label, '2,5 mm²')
  })
})

describe('selectConductor', () => {
  it('worked example: 127 V, 20 A, 30 m, Cu 75 °C, 3 % → 8 AWG, governed by voltage drop', () => {
    const r = selectConductor(selBase)
    assert.equal(r.valid, true)
    // Ampacity: 12 AWG (25 A, limited to 20 A by 240.4(D)) carries 20 A
    assert.equal(r.rows[r.ampacityIndex].size.id, '12')
    // Drop: 12 AWG 2 × 30 × 20 × 6.337 / 1000 = 7.604 V = 5.99 %
    //       10 AWG R = 0.0209676 / 5.2614 × 1000 = 3.9852 → 4.782 V = 3.77 %
    //        8 AWG R = 2.5064 → 3.008 V = 2.37 % ≤ 3 %
    close(r.rows[1].dropPercent, 5.988, 0.002)
    close(r.rows[2].dropPercent, 3.766, 0.002)
    assert.equal(r.selected?.size.id, '8')
    close(r.selected!.voltageDrop, 3.008, 0.002)
    close(r.selected!.dropPercent, 2.368, 0.002)
    assert.equal(r.governing, 'voltage-drop')
    assert.equal(r.ampacityChecked, true)
  })

  it('page example with a 5 % limit: 10 AWG (3.77 % ≤ 5 %)', () => {
    const r = selectConductor({ ...selBase, maxDropPercent: 5 })
    assert.equal(r.selected?.size.id, '10')
    assert.equal(r.governing, 'voltage-drop')
  })

  it('ampacity governs on a short run: 50 A, 10 m, 220 V → 8 AWG (50 A at 75 °C)', () => {
    const r = selectConductor({ ...selBase, voltage: 220, current: 50, lengthM: 10 })
    // Drop alone: 12 AWG gives 2 × 10 × 50 × 6.337 / 1000 = 6.337 V = 2.88 % → 12 AWG
    assert.equal(r.rows[r.dropIndex].size.id, '12')
    assert.equal(r.selected?.size.id, '8')
    assert.equal(r.governing, 'ampacity')
  })

  it('240.4(D): 22 A cannot use 12 AWG copper (protection limited to 20 A) → 10 AWG', () => {
    const r = selectConductor({ ...selBase, voltage: 220, current: 22, lengthM: 5 })
    const row12 = r.rows.find((x) => x.size.id === '12')!
    assert.equal(row12.ampacity, 25)
    assert.equal(row12.protectionLimit, 20)
    assert.equal(row12.ampacityOk, false)
    assert.equal(r.selected?.size.id, '10')
    assert.equal(r.governing, 'ampacity')
  })

  it('the temperature column changes the result: 45 A → 6 AWG at 60 °C, 8 AWG at 75 °C', () => {
    const short = { ...selBase, voltage: 220, current: 45, lengthM: 3 }
    assert.equal(selectConductor({ ...short, insulationTemperature: 60 }).selected?.size.id, '6')
    assert.equal(selectConductor({ ...short, insulationTemperature: 75 }).selected?.size.id, '8')
  })

  it('both criteria on the same size', () => {
    // 30 A, 220 V single-phase, 25 m: ampacity → 10 AWG (30 A limit).
    // Drop: 12 AWG 2 × 25 × 30 × 6.337 / 1000 = 9.506 V = 4.32 % (fails 3 %)
    //       10 AWG 2 × 25 × 30 × 3.9852 / 1000 = 5.978 V = 2.72 % (passes)
    const r = selectConductor({ ...selBase, voltage: 220, current: 30, lengthM: 25 })
    assert.equal(r.selected?.size.id, '10')
    assert.equal(r.governing, 'both')
  })

  it('metric sections: voltage drop only, ampacity not checked (220 V, 16 A, 35 m, PVC 70 °C)', () => {
    const r = selectConductor({ ...selBase, voltage: 220, current: 16, lengthM: 35, standard: 'metric', insulationTemperature: 70 })
    // ρ70 = 0.017241 × (1 + 0.00393 × 50) = 0.0206289
    // 2.5 mm²: R = 8.2516 → 2 × 35 × 16 × 8.2516 / 1000 = 9.242 V = 4.20 % (fails)
    // 4 mm²:   R = 5.1572 → 5.776 V = 2.63 % (passes)
    assert.equal(r.selected?.size.id, '4')
    close(r.selected!.dropPercent, 2.625, 0.002)
    assert.equal(r.selected?.ampacity, null)
    assert.equal(r.ampacityChecked, false)
    assert.equal(r.governing, 'voltage-drop')
  })

  it('three-phase selection uses √3 × cos φ', () => {
    // 380 V, 60 A, 120 m, cos φ 0.85, Cu 75 °C, 3 % → max ΔV = 11.4 V
    // 4 AWG (21.151 mm²): R = 0.991 → 1.73205 × 120 × 60 × 0.991 × 0.85 / 1000 = 10.51 V = 2.77 % → passes
    // 6 AWG (13.302 mm²): R = 1.5763 → 16.71 V = 4.40 % → fails; ampacity alone → 6 AWG (65 A)
    const r = selectConductor({ ...selBase, system: 'three', voltage: 380, current: 60, lengthM: 120, powerFactor: 0.85 })
    assert.equal(r.selected?.size.id, '4')
    close(r.selected!.dropPercent, 2.766, 0.005)
    assert.equal(r.governing, 'voltage-drop')
  })

  it('no size in the table is enough: selected is null', () => {
    const r = selectConductor({ ...selBase, voltage: 220, current: 500, lengthM: 10 })
    assert.equal(r.valid, true)
    assert.equal(r.selected, null)
    assert.equal(r.selectedIndex, -1)
  })

  it('returns a Spanish error for invalid input', () => {
    const cases: [Partial<ConductorSelectionInput>, RegExp][] = [
      [{ current: 0 }, /corriente mayor que 0/],
      [{ voltage: -1 }, /tensión mayor que 0/],
      [{ lengthM: 0 }, /longitud mayor que 0/],
      [{ maxDropPercent: 0 }, /caída de tensión admisible/],
      [{ maxDropPercent: 25 }, /caída de tensión admisible/],
      [{ powerFactor: 1.5 }, /cos φ/],
      [{ insulationTemperature: 70 }, /60, 75 o 90/],
      [{ standard: 'metric', insulationTemperature: 75 }, /70 °C \(PVC\) o 90 °C/],
    ]
    for (const [patch, message] of cases) {
      const r = selectConductor({ ...selBase, ...patch })
      assert.equal(r.valid, false)
      assert.match(r.error ?? '', message)
      assert.equal(r.selected, null)
    }
  })
})
