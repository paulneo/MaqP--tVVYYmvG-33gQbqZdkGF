import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  barWeight,
  formatLength,
  KG_PER_M_TO_LB_PER_FT,
  MATERIALS,
  PIPE_SIZES,
  parseInches,
  parseLength,
  pipeDimensions,
  plateWeight,
  sectionArea,
} from '../../src/lib/calculators/steel-weight.ts'

// Island default = first page worked example: plancha 2440 × 1220 × 6 mm, acero al carbono, 1 pieza.
// Other page examples: redondo Ø 25.4 mm (1"), 10 piezas de 6 m a $28/kg; tubería NPS 2" cédula 40.
const close = (actual: number, expected: number, tolerance = 0.001) =>
  assert.ok(Math.abs(actual - expected) <= tolerance, `expected ${expected}, got ${actual}`)

const CARBON = MATERIALS.carbon.density

describe('materials', () => {
  it('uses 7850 (carbon), 7930 (304) and 2700 (aluminium) kg/m³', () => {
    assert.equal(MATERIALS.carbon.density, 7850)
    assert.equal(MATERIALS.stainless304.density, 7930)
    assert.equal(MATERIALS.aluminum.density, 2700)
  })

  it('1 kg/m is 0.67197 lb/ft', () => {
    // Hand: 1 kg/m × 2.2046226 lb/kg × 0.3048 m/ft = 0.6719690 lb/ft
    close(KG_PER_M_TO_LB_PER_FT, 0.671969, 1e-6)
  })
})

describe('parseInches', () => {
  it('reads decimals, simple and mixed fractions, with or without the inch mark', () => {
    assert.equal(parseInches('1/4'), 0.25)
    assert.equal(parseInches('1/2"'), 0.5)
    assert.equal(parseInches('3/8'), 0.375)
    assert.equal(parseInches('1 1/2'), 1.5)
    assert.equal(parseInches('1-1/2'), 1.5)
    assert.equal(parseInches(' 2 3/4 in '), 2.75)
    assert.equal(parseInches('0.375'), 0.375)
    assert.equal(parseInches('2,5'), 2.5)
    assert.equal(parseInches('4'), 4)
  })

  it('returns NaN for empty, negative, malformed or divide-by-zero input', () => {
    for (const bad of ['', '   ', 'abc', '-1', '1/0', '1//2', '1/2/3', '1 1', '½']) {
      assert.ok(Number.isNaN(parseInches(bad)), `"${bad}" should be NaN`)
    }
  })
})

describe('parseLength', () => {
  it('converts every unit to millimetres', () => {
    assert.equal(parseLength('6', 'mm'), 6)
    assert.equal(parseLength('2,5', 'cm'), 25)
    assert.equal(parseLength('6', 'm'), 6000)
    close(parseLength('1/4', 'in'), 6.35, 1e-9)
    close(parseLength('1 1/2', 'in'), 38.1, 1e-9)
    close(parseLength('20', 'ft'), 6096, 1e-9)
    close(parseLength('8', 'ft'), 2438.4, 1e-9)
  })

  it('returns NaN for invalid text', () => {
    assert.ok(Number.isNaN(parseLength('', 'mm')))
    assert.ok(Number.isNaN(parseLength('x', 'in')))
  })
})

describe('formatLength', () => {
  it('writes inches as fractions when they fall on 1/16", decimals otherwise', () => {
    assert.equal(formatLength(6.35, 'in'), '1/4')
    assert.equal(formatLength(38.1, 'in'), '1 1/2')
    assert.equal(formatLength(25.4, 'in'), '1')
    assert.equal(formatLength(4.7625, 'in'), '3/16')
    // Hand: 3 / 25.4 = 0.11811 → 0.118
    assert.equal(formatLength(3, 'in'), '0.118')
  })

  it('writes other units with up to 2 (mm) or 3 decimals, and round-trips through parseLength', () => {
    assert.equal(formatLength(6, 'mm'), '6')
    assert.equal(formatLength(6.35, 'mm'), '6.35')
    assert.equal(formatLength(2438.4, 'ft'), '8')
    assert.equal(formatLength(2440, 'm'), '2.44')
    for (const [mm, unit] of [
      [6.35, 'in'],
      [2440, 'm'],
      [2438.4, 'ft'],
      [25, 'cm'],
    ] as const) {
      close(parseLength(formatLength(mm, unit), unit), mm, 1e-9)
    }
  })

  it('returns an empty string for non-positive or non-finite values', () => {
    assert.equal(formatLength(Number.NaN, 'mm'), '')
    assert.equal(formatLength(0, 'in'), '')
  })
})

describe('plateWeight', () => {
  it('2440 × 1220 × 6 mm carbon steel plate weighs 140.2 kg (47.1 kg/m²)', () => {
    // Hand: volume = 2.440 m × 1.220 m × 0.006 m = 0.0178608 m³
    //       weight = 0.0178608 × 7850 = 140.207 kg
    //       per m²: 0.006 m × 7850 = 47.1 kg/m²; area 2.44 × 1.22 = 2.9768 m²
    const r = plateWeight({
      lengthMm: 2440,
      widthMm: 1220,
      thicknessMm: 6,
      density: CARBON,
      quantity: 1,
    })
    assert.equal(r.valid, true)
    assert.equal(r.error, undefined)
    close(r.kgPerPiece, 140.207)
    close(r.totalKg, 140.207)
    close(r.kgPerM2, 47.1)
    close(r.areaM2PerPiece, 2.9768)
    assert.equal(r.hasCost, false)
    assert.ok(Number.isNaN(r.totalCost))
  })

  it('4 × 8 ft × 1/4 in entered in inches gives the same plate as 1219.2 × 2438.4 × 6.35 mm', () => {
    // Hand: 1.2192 × 2.4384 × 0.00635 = 0.018878 m³ × 7850 = 148.19 kg
    const r = plateWeight({
      lengthMm: parseLength('8', 'ft'),
      widthMm: parseLength('4', 'ft'),
      thicknessMm: parseLength('1/4', 'in'),
      density: CARBON,
      quantity: 1,
    })
    close(r.kgPerPiece, 148.19, 0.01)
  })

  it('stainless 304: 2440 × 1220 × 3 mm weighs 70.82 kg', () => {
    // Hand: 2.44 × 1.22 × 0.003 = 0.0089304 m³ × 7930 = 70.818 kg
    const r = plateWeight({
      lengthMm: 2440,
      widthMm: 1220,
      thicknessMm: 3,
      density: MATERIALS.stainless304.density,
      quantity: 1,
    })
    close(r.kgPerPiece, 70.818)
  })

  it('multiplies by quantity and price', () => {
    // Hand: 3 × 140.20728 = 420.622 kg; × $25/kg = $10 515.55
    const r = plateWeight({
      lengthMm: 2440,
      widthMm: 1220,
      thicknessMm: 6,
      density: CARBON,
      quantity: 3,
      pricePerKg: 25,
    })
    close(r.totalKg, 420.622)
    assert.equal(r.hasCost, true)
    close(r.totalCost, 10515.546)
  })

  it('rejects zero, negative or non-finite dimensions, bad quantity and negative price', () => {
    const base = { lengthMm: 2440, widthMm: 1220, thicknessMm: 6, density: CARBON, quantity: 1 }
    const cases: [Parameters<typeof plateWeight>[0], RegExp][] = [
      [{ ...base, lengthMm: 0 }, /largo/],
      [{ ...base, widthMm: -1 }, /ancho/],
      [{ ...base, thicknessMm: Number.NaN }, /espesor/],
      [{ ...base, density: 0 }, /densidad/],
      [{ ...base, quantity: 0 }, /piezas/],
      [{ ...base, quantity: 1.5 }, /piezas/],
      [{ ...base, pricePerKg: -3 }, /precio/],
    ]
    for (const [input, message] of cases) {
      const r = plateWeight(input)
      assert.equal(r.valid, false)
      assert.match(r.error ?? '', message)
      assert.ok(Number.isNaN(r.totalKg))
      assert.ok(Number.isNaN(r.kgPerPiece))
    }
  })

  it('treats an empty or zero price as "no cost" instead of an error', () => {
    const base = { lengthMm: 1000, widthMm: 1000, thicknessMm: 1, density: CARBON, quantity: 1 }
    for (const pricePerKg of [undefined, null, 0, Number.NaN]) {
      const r = plateWeight({ ...base, pricePerKg })
      assert.equal(r.valid, true)
      assert.equal(r.hasCost, false)
    }
  })
})

describe('sectionArea', () => {
  it('round bar Ø 25.4 mm: 506.71 mm²', () => {
    // Hand: π × 25.4² / 4 = 3.14159 × 645.16 / 4 = 506.707 mm²
    const r = sectionArea({ shape: 'round', d: 25.4 })
    assert.equal(r.valid, true)
    close(r.areaMm2, 506.707)
  })

  it('square bar 25 mm: 625 mm²; hexagon 24 mm across flats: 498.83 mm²', () => {
    // Hand: 25 × 25 = 625 mm²
    close(sectionArea({ shape: 'square', a: 25 }).areaMm2, 625, 1e-9)
    // Hand: (√3 / 2) × 24² = 0.8660254 × 576 = 498.831 mm²
    close(sectionArea({ shape: 'hex', s: 24 }).areaMm2, 498.831)
  })

  it('flat bar 2" × 1/4" (50.8 × 6.35 mm): 322.58 mm²', () => {
    // Hand: 50.8 × 6.35 = 322.58 mm²
    close(sectionArea({ shape: 'flat', b: 50.8, t: 6.35 }).areaMm2, 322.58)
  })

  it('round tube OD 50.8 × 3 mm: π (D − t) t = 450.50 mm²', () => {
    // Hand: π × (50.8 − 3) × 3 = π × 143.4 = 450.504 mm²
    // Check with the ring formula: π/4 × (50.8² − 44.8²) = π/4 × (2580.64 − 2007.04) = π/4 × 573.6 = 450.504
    close(sectionArea({ shape: 'roundTube', D: 50.8, t: 3 }).areaMm2, 450.504)
  })

  it('rectangular tube 100 × 50 × 3 mm, sharp corners: 864 mm²', () => {
    // Hand: 100 × 50 − 94 × 44 = 5000 − 4136 = 864 mm²; also 2t(B + H − 2t) = 6 × 144 = 864
    const r = sectionArea({ shape: 'rectTube', B: 100, H: 50, t: 3 })
    close(r.areaMm2, 864, 1e-9)
    assert.match(r.note ?? '', /esquinas/)
  })

  it('angles, sharp corners: L 50 × 50 × 6 = 564 mm²; L 75 × 50 × 6 = 714 mm²', () => {
    // Hand: t (a + b − t) = 6 × (50 + 50 − 6) = 6 × 94 = 564 mm²
    const eq = sectionArea({ shape: 'angle', a: 50, b: 50, t: 6 })
    close(eq.areaMm2, 564, 1e-9)
    assert.match(eq.note ?? '', /radio/)
    // Hand: 6 × (75 + 50 − 6) = 6 × 119 = 714 mm²
    close(sectionArea({ shape: 'angle', a: 75, b: 50, t: 6 }).areaMm2, 714, 1e-9)
  })

  it('pipe NPS 2" sch 40 uses OD 60.3 and wall 3.91 mm (ASME B36.10M)', () => {
    // Hand: π × (60.3 − 3.91) × 3.91 = π × 220.4849 = 692.67 mm²; ID = 60.3 − 7.82 = 52.48 mm
    const r = sectionArea({ shape: 'pipe', nps: '2', schedule: '40' })
    assert.equal(r.valid, true)
    close(r.areaMm2, 692.670, 0.01)
    assert.deepEqual(r.pipe && { od: r.pipe.odMm, wall: r.pipe.wallMm }, { od: 60.3, wall: 3.91 })
    close(r.pipe?.idMm ?? Number.NaN, 52.48, 1e-9)
  })

  it('rejects walls too thick for the section and invalid dimensions', () => {
    const cases: [Parameters<typeof sectionArea>[0], RegExp][] = [
      [{ shape: 'round', d: 0 }, /diámetro/],
      [{ shape: 'square', a: -5 }, /lado/],
      [{ shape: 'hex', s: Number.NaN }, /entre caras/],
      [{ shape: 'flat', b: 50, t: 0 }, /espesor/],
      [{ shape: 'roundTube', D: 50, t: 25 }, /mitad del diámetro/],
      [{ shape: 'roundTube', D: 50, t: 30 }, /mitad del diámetro/],
      [{ shape: 'rectTube', B: 100, H: 50, t: 25 }, /mitad del lado menor/],
      [{ shape: 'angle', a: 50, b: 40, t: 40 }, /menor que el ala más corta/],
      [{ shape: 'pipe', nps: '7', schedule: '40' }, /NPS/],
    ]
    for (const [input, message] of cases) {
      const r = sectionArea(input)
      assert.equal(r.valid, false, JSON.stringify(input))
      assert.match(r.error ?? '', message)
      assert.ok(Number.isNaN(r.areaMm2))
    }
  })
})

describe('barWeight', () => {
  it('round bar Ø 25.4 mm carbon steel: 3.98 kg/m (2.67 lb/ft)', () => {
    // Hand: 506.707 mm² = 506.707e-6 m² × 7850 kg/m³ = 3.97765 kg/m
    //       3.97765 × 0.671969 = 2.6729 lb/ft
    const r = barWeight({
      section: { shape: 'round', d: parseLength('1', 'in') },
      density: CARBON,
      lengthM: 1,
      quantity: 1,
    })
    assert.equal(r.valid, true)
    close(r.kgPerM, 3.97765)
    close(r.lbPerFt, 2.6729)
    close(r.kgPerPiece, 3.97765)
  })

  it('10 pieces of 6 m at $28/kg: 23.87 kg each, 238.66 kg, $6 682.46', () => {
    // Hand: 3.97765 kg/m × 6 m = 23.8659 kg; × 10 = 238.659 kg; × 28 = 6682.46
    const r = barWeight({
      section: { shape: 'round', d: 25.4 },
      density: CARBON,
      lengthM: 6,
      quantity: 10,
      pricePerKg: 28,
    })
    close(r.kgPerPiece, 23.8659)
    close(r.totalKg, 238.659)
    assert.equal(r.hasCost, true)
    close(r.totalCost, 6682.458, 0.01)
  })

  it('aluminium Ø 25.4 mm: 1.368 kg/m (density 2700)', () => {
    // Hand: 506.707e-6 × 2700 = 1.36811 kg/m
    const r = barWeight({
      section: { shape: 'round', d: 25.4 },
      density: MATERIALS.aluminum.density,
      lengthM: 1,
      quantity: 1,
    })
    close(r.kgPerM, 1.36811)
  })

  it('square 25 mm: 4.906 kg/m; hex 24 mm: 3.916 kg/m; flat 2" × 1/4": 2.532 kg/m', () => {
    // Hand: 625e-6 × 7850 = 4.90625; 498.831e-6 × 7850 = 3.91582; 322.58e-6 × 7850 = 2.53225
    const w = (section: Parameters<typeof barWeight>[0]['section']) =>
      barWeight({ section, density: CARBON, lengthM: 1, quantity: 1 }).kgPerM
    close(w({ shape: 'square', a: 25 }), 4.90625)
    close(w({ shape: 'hex', s: 24 }), 3.91582)
    close(w({ shape: 'flat', b: parseLength('2', 'in'), t: parseLength('1/4', 'in') }), 2.53225)
  })

  it('tubes and angles: OD 50.8 × 3 = 3.536 kg/m; 100 × 50 × 3 = 6.782; L 50 × 50 × 6 = 4.427; L 75 × 50 × 6 = 5.605', () => {
    // Hand: 450.504e-6 × 7850 = 3.53646; 864e-6 × 7850 = 6.7824
    //       564e-6 × 7850 = 4.4274; 714e-6 × 7850 = 5.6049
    const w = (section: Parameters<typeof barWeight>[0]['section']) =>
      barWeight({ section, density: CARBON, lengthM: 1, quantity: 1 }).kgPerM
    close(w({ shape: 'roundTube', D: 50.8, t: 3 }), 3.53646)
    close(w({ shape: 'rectTube', B: 100, H: 50, t: 3 }), 6.7824)
    close(w({ shape: 'angle', a: 50, b: 50, t: 6 }), 4.4274)
    close(w({ shape: 'angle', a: 75, b: 50, t: 6 }), 5.6049)
  })

  it('pipe NPS 2" sch 40: 5.44 kg/m; NPS 4" sch 80: 22.32 kg/m (ASME B36.10M plain-end weights)', () => {
    // Hand (B36.10M formula W = 0.0246615 (D − t) t, D and t in mm, steel 7850 kg/m³):
    //   NPS 2 sch 40: (60.3 − 3.91) × 3.91 = 220.4849 × 0.0246615 = 5.4375 kg/m
    //   NPS 4 sch 80: (114.3 − 8.56) × 8.56 = 905.1344 × 0.0246615 = 22.3220 kg/m
    const w = (nps: string, schedule: '40' | '80') =>
      barWeight({ section: { shape: 'pipe', nps, schedule }, density: CARBON, lengthM: 1, quantity: 1 })
        .kgPerM
    close(w('2', '40'), 5.4375)
    close(w('4', '80'), 22.322)
  })

  it('rejects zero length, bad quantity, negative price and an invalid section', () => {
    const base = { section: { shape: 'round' as const, d: 25.4 }, density: CARBON, lengthM: 6, quantity: 1 }
    const cases: [Parameters<typeof barWeight>[0], RegExp][] = [
      [{ ...base, lengthM: 0 }, /largo/],
      [{ ...base, lengthM: Number.POSITIVE_INFINITY }, /largo/],
      [{ ...base, quantity: -2 }, /piezas/],
      [{ ...base, pricePerKg: -1 }, /precio/],
      [{ ...base, density: Number.NaN }, /densidad/],
      [{ ...base, section: { shape: 'round', d: 0 } }, /diámetro/],
    ]
    for (const [input, message] of cases) {
      const r = barWeight(input)
      assert.equal(r.valid, false)
      assert.match(r.error ?? '', message)
      assert.ok(Number.isNaN(r.kgPerM))
      assert.ok(Number.isNaN(r.totalKg))
    }
  })
})

describe('PIPE_SIZES (ASME B36.10M)', () => {
  it('covers NPS 1/2" to 8" with OD and sch 40/80 walls', () => {
    assert.equal(PIPE_SIZES[0].nps, '1/2')
    assert.equal(PIPE_SIZES[PIPE_SIZES.length - 1].nps, '8')
    assert.equal(PIPE_SIZES.length, 13)
    for (const p of PIPE_SIZES) {
      assert.ok(p.sch80 > p.sch40, `${p.nps}: sch 80 must be thicker than sch 40`)
      assert.ok(p.sch80 < p.odMm / 2)
    }
  })

  it('reproduces the B36.10M plain-end weights for every size within 0.01 kg/m', () => {
    // Table weights (kg/m) listed in ASME B36.10M for sch 40 / sch 80, which the standard
    // itself computes with W = 0.0246615 (D − t) t.
    const table: Record<string, [number, number]> = {
      '1/2': [1.27, 1.62],
      '3/4': [1.69, 2.2],
      '1': [2.5, 3.24],
      '1-1/4': [3.39, 4.47],
      '1-1/2': [4.05, 5.41],
      '2': [5.44, 7.48],
      '2-1/2': [8.63, 11.41],
      '3': [11.29, 15.27],
      '3-1/2': [13.57, 18.63],
      '4': [16.07, 22.32],
      '5': [21.77, 30.97],
      '6': [28.26, 42.56],
      '8': [42.55, 64.64],
    }
    for (const p of PIPE_SIZES) {
      const [w40, w80] = table[p.nps]
      for (const [schedule, expected] of [
        ['40', w40],
        ['80', w80],
      ] as const) {
        const r = barWeight({
          section: { shape: 'pipe', nps: p.nps, schedule },
          density: CARBON,
          lengthM: 1,
          quantity: 1,
        })
        close(r.kgPerM, expected, 0.01)
      }
    }
  })

  it('pipeDimensions returns null for unknown sizes', () => {
    assert.equal(pipeDimensions('7', '40'), null)
    assert.equal(pipeDimensions('10', '40'), null)
    // Hand: NPS 1/2 sch 80 → OD 21.3, wall 3.73, ID = 21.3 − 2 × 3.73 = 13.84 mm
    const d = pipeDimensions('1/2', '80')
    assert.equal(d?.odMm, 21.3)
    assert.equal(d?.wallMm, 3.73)
    close(d?.idMm ?? Number.NaN, 13.84, 1e-9)
  })
})
