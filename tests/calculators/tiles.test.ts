import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  computeTiles,
  floorArea,
  groutKgPerM2,
  TILE_PRESETS,
  type TileInput,
  WASTE_TYPICAL,
  wallArea,
} from '../../src/lib/calculators/tiles.ts'

// Island defaults = page worked example:
//   piso 4 × 5 m, loseta 60 × 60 cm, junta 3 mm, profundidad 10 mm, desperdicio 10 % (recto),
//   caja 1.44 m², adhesivo 5 kg/m² en sacos de 20 kg, boquilla 1.7 kg/dm³ en bolsas de 5 kg
//   pared: baño de 2.0 × 1.5 m (perímetro 7 m) × 2.4 m, menos puerta 0.70 × 2.00 y ventana 0.60 × 0.60
const close = (actual: number, expected: number, tolerance = 0.001) =>
  assert.ok(Math.abs(actual - expected) <= tolerance, `expected ${expected}, got ${actual}`)

const base: TileInput = {
  area: 20,
  tileLengthCm: 60,
  tileWidthCm: 60,
  jointMm: 3,
  depthMm: 10,
  wastePercent: 10,
  boxM2: 1.44,
  adhesiveKgPerM2: 5,
  adhesiveBagKg: 20,
  groutDensity: 1.7,
  groutBagKg: 5,
}

describe('floorArea', () => {
  it('4 × 5 m is 20 m²', () => {
    const r = floorArea({ length: 4, width: 5 })
    assert.equal(r.valid, true)
    assert.equal(r.error, undefined)
    close(r.area, 20, 1e-12)
  })

  it('rejects zero, negative and non-numeric sides', () => {
    for (const bad of [
      { length: 0, width: 5 },
      { length: 4, width: -5 },
      { length: Number.NaN, width: 5 },
      { length: 4, width: Number.POSITIVE_INFINITY },
    ]) {
      const r = floorArea(bad)
      assert.equal(r.valid, false)
      assert.match(r.error ?? '', /largo y un ancho mayores que cero/)
      assert.ok(Number.isNaN(r.area))
    }
  })
})

describe('wallArea', () => {
  it('bathroom 2.0 × 1.5 m, 2.4 m high, minus a door and a window: 15.04 m²', () => {
    // Hand: perimeter 2 × (2.0 + 1.5) = 7.0 m; gross 7.0 × 2.4 = 16.8 m²
    // door 0.70 × 2.00 = 1.40 m²; window 0.60 × 0.60 = 0.36 m²; openings 1.76 m²
    // net 16.8 − 1.76 = 15.04 m²
    const openings = [
      { width: 0.7, height: 2, count: 1 },
      { width: 0.6, height: 0.6, count: 1 },
    ]
    const byPerimeter = wallArea({ lengths: [7], height: 2.4, openings })
    assert.equal(byPerimeter.valid, true)
    close(byPerimeter.gross, 16.8)
    close(byPerimeter.openingsArea, 1.76)
    close(byPerimeter.area, 15.04)

    const byWalls = wallArea({ lengths: [2, 1.5, 2, 1.5], height: 2.4, openings })
    close(byWalls.area, byPerimeter.area, 1e-9)
  })

  it('multiplies an opening by its count and accepts no openings', () => {
    // Hand: 10 m × 2.5 m = 25 m²; 3 windows of 1.2 × 1.0 = 3.6 m² → 21.4 m²
    const r = wallArea({ lengths: [10], height: 2.5, openings: [{ width: 1.2, height: 1, count: 3 }] })
    close(r.openingsArea, 3.6)
    close(r.area, 21.4)
    close(wallArea({ lengths: [10], height: 2.5, openings: [] }).area, 25, 1e-12)
  })

  it('ignores blank opening rows (0 or empty) but rejects negative ones', () => {
    const r = wallArea({
      lengths: [7],
      height: 2.4,
      openings: [
        { width: 0, height: 0, count: 1 },
        { width: 0.7, height: 2, count: 0 },
      ],
    })
    assert.equal(r.valid, true)
    close(r.area, 16.8)
    const neg = wallArea({ lengths: [7], height: 2.4, openings: [{ width: -0.7, height: 2, count: 1 }] })
    assert.equal(neg.valid, false)
    assert.match(neg.error ?? '', /puertas|ventanas/)
  })

  it('rejects missing walls, zero height and openings as large as the wall', () => {
    const cases: [Parameters<typeof wallArea>[0], RegExp][] = [
      [{ lengths: [], height: 2.4, openings: [] }, /largo/],
      [{ lengths: [0], height: 2.4, openings: [] }, /largo/],
      [{ lengths: [3, -1], height: 2.4, openings: [] }, /largo/],
      [{ lengths: [7], height: 0, openings: [] }, /altura/],
      [{ lengths: [1], height: 2, openings: [{ width: 1, height: 2, count: 1 }] }, /menor/],
    ]
    for (const [input, message] of cases) {
      const r = wallArea(input)
      assert.equal(r.valid, false)
      assert.match(r.error ?? '', message)
      assert.ok(Number.isNaN(r.area))
    }
  })
})

describe('groutKgPerM2', () => {
  it('60 × 60 cm, 3 mm joint, 10 mm deep, 1.7 kg/dm³ is 0.17 kg/m²', () => {
    // Hand (manufacturer formula, L, W, J, D in mm, ρ in kg/dm³):
    // (600 + 600) / (600 × 600) × 3 × 10 × 1.7 = 1200 / 360000 × 51 = 0.0033333 × 51 = 0.17
    close(groutKgPerM2({ tileLengthMm: 600, tileWidthMm: 600, jointMm: 3, depthMm: 10, density: 1.7 }), 0.17, 1e-9)
  })

  it('agrees with the geometric derivation: 30 × 30 cm, 3 × 8 mm joint, 1.7 → 0.272 kg/m²', () => {
    // Independent check from geometry, in metres:
    //   tiles per m² = 1 / (0.30 × 0.30) = 11.111
    //   each tile owns half its perimeter: 0.30 + 0.30 = 0.60 m of joint → 6.667 m of joint per m²
    //   joint section 0.003 × 0.008 = 2.4e-5 m² → volume 6.667 × 2.4e-5 = 1.6e-4 m³ = 0.16 dm³
    //   mass 0.16 dm³ × 1.7 kg/dm³ = 0.272 kg/m²
    close(groutKgPerM2({ tileLengthMm: 300, tileWidthMm: 300, jointMm: 3, depthMm: 8, density: 1.7 }), 0.272, 1e-9)
  })

  it('rectangular wall tile 20 × 30 cm, 2 mm joint, 7 mm deep, 1.6 → 0.18667 kg/m²', () => {
    // Hand: (200 + 300) / (200 × 300) × 2 × 7 × 1.6 = 500 / 60000 × 22.4 = 0.0083333 × 22.4 = 0.186667
    close(groutKgPerM2({ tileLengthMm: 200, tileWidthMm: 300, jointMm: 2, depthMm: 7, density: 1.6 }), 0.186667)
  })

  it('smaller tiles and wider joints need more grout', () => {
    const small = groutKgPerM2({ tileLengthMm: 200, tileWidthMm: 200, jointMm: 3, depthMm: 8, density: 1.7 })
    const large = groutKgPerM2({ tileLengthMm: 600, tileWidthMm: 600, jointMm: 3, depthMm: 8, density: 1.7 })
    const wide = groutKgPerM2({ tileLengthMm: 600, tileWidthMm: 600, jointMm: 6, depthMm: 8, density: 1.7 })
    close(small / large, 3, 1e-9)
    close(wide / large, 2, 1e-9)
  })

  it('returns NaN for zero, negative or non-numeric input', () => {
    for (const bad of [
      { tileLengthMm: 0, tileWidthMm: 600, jointMm: 3, depthMm: 10, density: 1.7 },
      { tileLengthMm: 600, tileWidthMm: 600, jointMm: -3, depthMm: 10, density: 1.7 },
      { tileLengthMm: 600, tileWidthMm: 600, jointMm: 3, depthMm: 0, density: 1.7 },
      { tileLengthMm: 600, tileWidthMm: 600, jointMm: 3, depthMm: 10, density: Number.NaN },
    ]) {
      assert.ok(Number.isNaN(groutKgPerM2(bad)))
    }
  })
})

describe('computeTiles', () => {
  it('floor 20 m², 60 × 60, 10 % waste, box 1.44 m²: 22 m², 62 pieces, 16 boxes, 23.04 m² bought', () => {
    // Hand: 20 × 1.10 = 22 m²; tile 0.60 × 0.60 = 0.36 m²
    // pieces = 22 / 0.36 = 61.11 → 62 (joints neglected in the count)
    // boxes = 22 / 1.44 = 15.28 → 16; bought 16 × 1.44 = 23.04 m²; 1.44 / 0.36 = 4 pieces per box
    const r = computeTiles(base)
    assert.equal(r.valid, true)
    assert.equal(r.error, undefined)
    close(r.areaWithWaste, 22)
    close(r.tileAreaM2, 0.36, 1e-12)
    close(r.piecesExact, 61.1111)
    assert.equal(r.pieces, 62)
    assert.equal(r.boxes, 16)
    close(r.m2ToBuy, 23.04)
    close(r.piecesPerBox, 4, 1e-9)
  })

  it('adhesive: 20 m² × 5 kg/m² = 100 kg → 5 sacks of 20 kg (applied to the net area)', () => {
    const r = computeTiles(base)
    close(r.adhesiveKg, 100)
    assert.equal(r.adhesiveBags, 5)
    // Hand: 20 × 4.1 = 82 kg → 82 / 20 = 4.1 → 5 sacks
    assert.equal(computeTiles({ ...base, adhesiveKgPerM2: 4.1 }).adhesiveBags, 5)
    // Hand: 20 × 4 = 80 kg → exactly 4 sacks
    assert.equal(computeTiles({ ...base, adhesiveKgPerM2: 4 }).adhesiveBags, 4)
  })

  it('grout: 0.17 kg/m² × 20 m² = 3.4 kg → one 5 kg bag', () => {
    const r = computeTiles(base)
    close(r.groutKgPerM2, 0.17, 1e-9)
    close(r.groutKg, 3.4)
    assert.equal(r.groutBags, 1)
  })

  it('diagonal layout at 15 %: 23 m², 64 pieces, 16 boxes', () => {
    // Hand: 20 × 1.15 = 23 m²; 23 / 0.36 = 63.89 → 64; 23 / 1.44 = 15.97 → 16
    const r = computeTiles({ ...base, wastePercent: WASTE_TYPICAL.diagonal })
    close(r.areaWithWaste, 23)
    assert.equal(r.pieces, 64)
    assert.equal(r.boxes, 16)
  })

  it('does not add a piece or a box from floating-point noise on exact multiples', () => {
    // 21.6 / 0.36 evaluates to 60.00000000000001 in IEEE 754; the answer is 60 pieces and 15 boxes
    const r = computeTiles({ ...base, area: 21.6, wastePercent: 0 })
    assert.equal(r.pieces, 60)
    assert.equal(r.boxes, 15)
  })

  it('large format 60 × 120 cm: 0.72 m² per piece', () => {
    // Hand: 20 × 1.10 = 22 m²; 22 / 0.72 = 30.56 → 31 pieces
    const r = computeTiles({ ...base, tileLengthCm: 60, tileWidthCm: 120, boxM2: 1.44 })
    close(r.tileAreaM2, 0.72, 1e-12)
    assert.equal(r.pieces, 31)
    close(r.piecesPerBox, 2, 1e-9)
  })

  it('wall example: 15.04 m², 20 × 30 cm tile, 10 % waste, box 1.5 m²', () => {
    // Hand: 15.04 × 1.10 = 16.544 m²; tile 0.20 × 0.30 = 0.06 m²
    // pieces 16.544 / 0.06 = 275.73 → 276; boxes 16.544 / 1.5 = 11.03 → 12; bought 18 m²
    const r = computeTiles({ ...base, area: 15.04, tileLengthCm: 20, tileWidthCm: 30, boxM2: 1.5 })
    close(r.areaWithWaste, 16.544)
    assert.equal(r.pieces, 276)
    assert.equal(r.boxes, 12)
    close(r.m2ToBuy, 18)
  })

  it('0 % waste is allowed', () => {
    const r = computeTiles({ ...base, wastePercent: 0 })
    assert.equal(r.valid, true)
    close(r.areaWithWaste, 20, 1e-12)
    assert.equal(r.pieces, 56) // 20 / 0.36 = 55.56 → 56
  })

  it('rejects invalid input with a message and NaN results', () => {
    const cases: [Partial<TileInput>, RegExp][] = [
      [{ area: 0 }, /superficie/],
      [{ area: Number.NaN }, /superficie/],
      [{ tileLengthCm: 0 }, /medida de la pieza/],
      [{ tileWidthCm: -30 }, /medida de la pieza/],
      [{ jointMm: 0 }, /junta/],
      [{ depthMm: 0 }, /profundidad/],
      [{ wastePercent: -1 }, /desperdicio/],
      [{ wastePercent: 101 }, /desperdicio/],
      [{ boxM2: 0 }, /caja/],
      [{ adhesiveKgPerM2: 0 }, /adhesivo/],
      [{ adhesiveBagKg: 0 }, /saco/],
      [{ groutDensity: 0 }, /densidad/],
      [{ groutBagKg: Number.POSITIVE_INFINITY }, /bolsa/],
    ]
    for (const [patch, message] of cases) {
      const r = computeTiles({ ...base, ...patch })
      assert.equal(r.valid, false, JSON.stringify(patch))
      assert.match(r.error ?? '', message)
      assert.ok(Number.isNaN(r.pieces))
      assert.ok(Number.isNaN(r.boxes))
      assert.ok(Number.isNaN(r.groutKg))
    }
  })
})

describe('constants', () => {
  it('presets include the common sizes and typical waste values', () => {
    const labels = TILE_PRESETS.map((p) => `${p.lengthCm}x${p.widthCm}`)
    for (const s of ['30x30', '45x45', '60x60', '20x30', '30x60', '60x120']) {
      assert.ok(labels.includes(s), s)
    }
    assert.equal(WASTE_TYPICAL.straight, 10)
    assert.equal(WASTE_TYPICAL.diagonal, 15)
    assert.equal(WASTE_TYPICAL.herringbone, 15)
  })
})
