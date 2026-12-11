import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  type ClearanceExtras,
  classifyBoreStroke,
  computeCompressionRatio,
  computeDisplacement,
  type DisplacementInput,
  requiredChamberVolume,
  toMm,
} from '../../src/lib/calculators/engine-displacement.ts'

// Calculator defaults = page worked example: Toyota 1NZ-FE (1.5 L), 75.0 × 84.7 mm, 4 cylinders,
// with an illustrative (not factory) clearance volume of 40 cc and no extra volumes.
const base: DisplacementInput = { bore: 75, stroke: 84.7, cylinders: 4, unit: 'mm' }
const noExtras: ClearanceExtras = {
  boreMm: 75,
  gasketBoreMm: 0,
  gasketThicknessMm: 0,
  deckHeightMm: 0,
  pistonVolumeCc: 0,
}

const close = (actual: number, expected: number, tolerance = 0.01) =>
  assert.ok(Math.abs(actual - expected) <= tolerance, `expected ${expected}, got ${actual}`)

describe('computeDisplacement', () => {
  it('page example: 75 × 84.7 mm × 4 gives 374.19 cc per cylinder and 1,496.8 cc (the "1.5 L")', () => {
    // Hand calculation: piston area = π/4 × 75² = 0.785398 × 5,625 = 4,417.865 mm²
    // × 84.7 mm = 374,193.1 mm³ = 374.193 cm³; × 4 = 1,496.77 cm³ = 1.4968 L
    // 1,496.77 / 16.387064 = 91.34 in³
    const r = computeDisplacement(base)
    assert.equal(r.valid, true)
    assert.equal(r.error, undefined)
    close(r.unitCc, 374.193)
    close(r.totalCc, 1496.77)
    close(r.unitLiters, 0.374193, 1e-5)
    close(r.totalLiters, 1.49677, 1e-5)
    close(r.totalCubicInches, 91.34)
    close(r.unitCubicInches, 22.83)
    // Printed on the page, rounded: 374,2 cc, 1.496,8 cc, 1,497 L, 91,3 in³
    assert.equal(Math.round(r.totalCc * 10) / 10, 1496.8)
    assert.equal(Math.round(r.totalLiters * 1000) / 1000, 1.497)
  })

  it('motorcycle: Honda CG125, 56.5 × 49.5 mm, 1 cylinder gives 124.1 cc', () => {
    // π/4 × 56.5² = 0.785398 × 3,192.25 = 2,507.187 mm² × 49.5 = 124,105.8 mm³ = 124.106 cm³
    const r = computeDisplacement({ bore: 56.5, stroke: 49.5, cylinders: 1, unit: 'mm' })
    close(r.unitCc, 124.106)
    close(r.totalCc, 124.106)
    // B/S = 56.5 / 49.5 = 1.1414 → oversquare
    close(r.boreStrokeRatio, 1.1414, 0.0001)
    assert.equal(r.boreStrokeClass, 'oversquare')
  })

  it('inch input: 4.00 × 3.48 in × 8 (Chevrolet 350) gives 349.85 in³ ≈ 5,733 cc', () => {
    // π/4 × 4² = 12.56637 in² × 3.48 in = 43.7310 in³ × 8 = 349.848 in³
    // × 16.387064 = 5,732.98 cm³
    const r = computeDisplacement({ bore: 4, stroke: 3.48, cylinders: 8, unit: 'in' })
    close(r.totalCubicInches, 349.848)
    close(r.totalCc, 5732.98)
    close(r.boreMm, 101.6, 1e-9)
    close(r.strokeMm, 88.392, 1e-9)
  })

  it('unit round trip: the same engine entered in mm and in inches gives the same volume', () => {
    // 1 in × 1 in cylinder: π/4 in³ = 0.785398 in³ = 12.8704 cm³
    const inches = computeDisplacement({ bore: 1, stroke: 1, cylinders: 1, unit: 'in' })
    const mm = computeDisplacement({ bore: 25.4, stroke: 25.4, cylinders: 1, unit: 'mm' })
    close(inches.unitCubicInches, 0.785398, 1e-6)
    close(inches.unitCc, 12.8704, 1e-4)
    close(mm.unitCc, inches.unitCc, 1e-9)
    close(mm.totalCubicInches * 16.387064, mm.totalCc, 1e-9)
    close(toMm(3.48, 'in'), 88.392, 1e-9)
    assert.equal(toMm(84.7, 'mm'), 84.7)
  })

  it('total scales with the number of cylinders', () => {
    const one = computeDisplacement({ ...base, cylinders: 1 })
    const six = computeDisplacement({ ...base, cylinders: 6 })
    close(six.totalCc, one.unitCc * 6, 1e-9)
    close(six.unitCc, one.unitCc, 1e-9)
  })

  it('bore/stroke classes: 86 × 86 is square, 75 × 84.7 is undersquare', () => {
    // 86 × 86 × 4: π/4 × 7,396 = 5,808.80 mm² × 86 = 499,557 mm³ × 4 = 1,998.23 cm³
    const square = computeDisplacement({ bore: 86, stroke: 86, cylinders: 4, unit: 'mm' })
    close(square.totalCc, 1998.23)
    assert.equal(square.boreStrokeClass, 'square')
    // 75 / 84.7 = 0.8855
    const r = computeDisplacement(base)
    close(r.boreStrokeRatio, 0.8855, 0.0001)
    assert.equal(r.boreStrokeClass, 'undersquare')
  })

  it('square band is ±1 % inclusive (site convention)', () => {
    assert.equal(classifyBoreStroke(101 / 100), 'square')
    assert.equal(classifyBoreStroke(99 / 100), 'square')
    assert.equal(classifyBoreStroke(1.0101), 'oversquare')
    assert.equal(classifyBoreStroke(0.9899), 'undersquare')
    assert.equal(classifyBoreStroke(Number.NaN), null)
  })

  it('rejects invalid input with a Spanish message and NaN results', () => {
    const cases: Array<[DisplacementInput, RegExp]> = [
      [{ ...base, bore: 0 }, /diámetro/],
      [{ ...base, bore: Number.NaN }, /diámetro/],
      [{ ...base, stroke: -5 }, /carrera/],
      [{ ...base, cylinders: 0 }, /entre 1 y 16/],
      [{ ...base, cylinders: 17 }, /entre 1 y 16/],
      [{ ...base, cylinders: 2.5 }, /entero/],
      [{ ...base, unit: 'cm' as unknown as 'mm' }, /unidad/],
    ]
    for (const [input, message] of cases) {
      const r = computeDisplacement(input)
      assert.equal(r.valid, false)
      assert.match(r.error ?? '', message)
      assert.ok(Number.isNaN(r.totalCc))
      assert.equal(r.boreStrokeClass, null)
    }
    // Empty number inputs reach the module as null
    const empty = computeDisplacement({ ...base, stroke: null as unknown as number })
    assert.equal(empty.valid, false)
  })
})

describe('computeCompressionRatio', () => {
  const sweptVolumeCc = computeDisplacement(base).unitCc

  it('page example: CR = (Vd + Vc) / Vc = (374.19 + 40) / 40 = 10.35', () => {
    // 414.193 / 40 = 10.3548
    const r = computeCompressionRatio({ ...noExtras, sweptVolumeCc, chamberCc: 40 })
    assert.equal(r.valid, true)
    close(r.compressionRatio, 10.3548, 0.0001)
    close(r.clearanceVolumeCc, 40, 1e-9)
    assert.equal(r.gasketVolumeCc, 0)
    assert.equal(r.deckVolumeCc, 0)
  })

  it('extra volumes with their signs: gasket, deck below the block and a dished piston', () => {
    // Generic 80 × 80 mm cylinder: Vd = π/4 × 6,400 × 80 / 1000 = 402.124 cm³
    // Gasket 81 mm × 1.0 mm: π/4 × 6,561 × 1.0 / 1000 = 5.153 cm³
    // Deck 0.5 mm below the block: π/4 × 6,400 × 0.5 / 1000 = 2.513 cm³
    // Chamber 38 cc + dish 4 cc → Vc = 38 + 5.153 + 2.513 + 4 = 49.666 cm³
    // CR = (402.124 + 49.666) / 49.666 = 9.0965
    const vd = computeDisplacement({ bore: 80, stroke: 80, cylinders: 1, unit: 'mm' }).unitCc
    close(vd, 402.124)
    const extras: ClearanceExtras = {
      boreMm: 80,
      gasketBoreMm: 81,
      gasketThicknessMm: 1,
      deckHeightMm: 0.5,
      pistonVolumeCc: 4,
    }
    const dish = computeCompressionRatio({ ...extras, sweptVolumeCc: vd, chamberCc: 38 })
    close(dish.gasketVolumeCc, 5.153)
    close(dish.deckVolumeCc, 2.513)
    close(dish.clearanceVolumeCc, 49.666)
    close(dish.compressionRatio, 9.0965, 0.0001)

    // Same engine with a 3 cc dome (negative): Vc = 38 + 5.153 + 2.513 − 3 = 42.666
    // CR = 444.790 / 42.666 = 10.4249
    const dome = computeCompressionRatio({
      ...extras,
      pistonVolumeCc: -3,
      sweptVolumeCc: vd,
      chamberCc: 38,
    })
    close(dome.clearanceVolumeCc, 42.666)
    close(dome.compressionRatio, 10.4249, 0.0001)

    // Piston 0.5 mm above the block: the deck volume becomes −2.513 cc and CR rises
    const above = computeCompressionRatio({
      ...extras,
      deckHeightMm: -0.5,
      sweptVolumeCc: vd,
      chamberCc: 38,
    })
    close(above.deckVolumeCc, -2.513)
    assert.ok(above.compressionRatio > dish.compressionRatio)
  })

  it('rejects invalid input with a Spanish message', () => {
    const ok = { ...noExtras, sweptVolumeCc, chamberCc: 40 }
    const cases: Array<[Parameters<typeof computeCompressionRatio>[0], RegExp]> = [
      [{ ...ok, sweptVolumeCc: Number.NaN }, /cilindrada válida/],
      [{ ...ok, chamberCc: 0 }, /cámara/],
      [{ ...ok, gasketThicknessMm: -1 }, /espesor/],
      [{ ...ok, gasketBoreMm: -1 }, /diámetro de la junta/],
      [{ ...ok, gasketThicknessMm: 1, gasketBoreMm: 0 }, /diámetro interior/],
      [{ ...ok, deckHeightMm: Number.NaN }, /deck/],
      [{ ...ok, deckHeightMm: 0.5, boreMm: 0 }, /deck/],
      [{ ...ok, pistonVolumeCc: Number.NaN }, /pistón/],
      // A 45 cc dome on a 40 cc chamber leaves no clearance volume
      [{ ...ok, pistonVolumeCc: -45 }, /cero o negativo/],
    ]
    for (const [input, message] of cases) {
      const r = computeCompressionRatio(input)
      assert.equal(r.valid, false)
      assert.match(r.error ?? '', message)
      assert.ok(Number.isNaN(r.compressionRatio))
    }
  })
})

describe('requiredChamberVolume', () => {
  const sweptVolumeCc = computeDisplacement(base).unitCc

  it('page example: for 10.5:1, Vc = Vd / (CR − 1) = 374.19 / 9.5 = 39.39 cc', () => {
    // 374.193 / 9.5 = 39.389
    const r = requiredChamberVolume({ ...noExtras, sweptVolumeCc, targetRatio: 10.5 })
    assert.equal(r.valid, true)
    close(r.clearanceVolumeCc, 39.389)
    close(r.chamberCc, 39.389)
  })

  it('subtracts gasket, deck and piston volumes from the clearance volume', () => {
    // 80 × 80 mm (402.124 cc) at 10:1 → Vc = 402.124 / 9 = 44.680 cc
    // Chamber = 44.680 − 5.153 − 2.513 − (−3 dome) = 40.014 cc
    const r = requiredChamberVolume({
      boreMm: 80,
      gasketBoreMm: 81,
      gasketThicknessMm: 1,
      deckHeightMm: 0.5,
      pistonVolumeCc: -3,
      sweptVolumeCc: 402.1238596594936,
      targetRatio: 10,
    })
    close(r.clearanceVolumeCc, 44.680)
    close(r.chamberCc, 40.014)
  })

  it('round-trips with computeCompressionRatio', () => {
    const extras: ClearanceExtras = {
      boreMm: 75,
      gasketBoreMm: 76,
      gasketThicknessMm: 0.8,
      deckHeightMm: 0.3,
      pistonVolumeCc: 2,
    }
    const need = requiredChamberVolume({ ...extras, sweptVolumeCc, targetRatio: 11.2 })
    const back = computeCompressionRatio({ ...extras, sweptVolumeCc, chamberCc: need.chamberCc })
    close(back.compressionRatio, 11.2, 1e-9)
  })

  it('rejects invalid input with a Spanish message', () => {
    const ok = { ...noExtras, sweptVolumeCc, targetRatio: 10.5 }
    const cases: Array<[Parameters<typeof requiredChamberVolume>[0], RegExp]> = [
      [{ ...ok, sweptVolumeCc: 0 }, /cilindrada válida/],
      [{ ...ok, targetRatio: 1 }, /mayor que 1/],
      [{ ...ok, targetRatio: Number.NaN }, /mayor que 1/],
      [{ ...ok, gasketThicknessMm: -0.5 }, /espesor/],
      // 50 cc of dish already exceeds the 39.4 cc clearance needed for 10.5:1
      [{ ...ok, pistonVolumeCc: 50 }, /no se alcanza/],
    ]
    for (const [input, message] of cases) {
      const r = requiredChamberVolume(input)
      assert.equal(r.valid, false)
      assert.match(r.error ?? '', message)
      assert.ok(Number.isNaN(r.chamberCc))
    }
  })
})
