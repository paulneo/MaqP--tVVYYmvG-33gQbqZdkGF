import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  averageSidesArea,
  circleSectorArea,
  FT2_TO_M2,
  heronArea,
  MAX_VERTICES,
  maxQuadrilateralArea,
  polygonArea,
  quadrilateralArea,
  rectangleArea,
  trapezoidArea,
  triangleBaseHeight,
  triangleSides,
} from '../../src/lib/calculators/land-area.ts'

// Island defaults = page worked examples:
//   rectángulo 12 × 25 m; triángulo 3-4-5 m; trapecio 30/20 m, altura 10 m;
//   círculo r = 10 m; 4 lados 20, 30, 22, 28 m con diagonal 36 m;
//   coordenadas (0,0), (20,0), (25,15), (0,18)
const close = (actual: number | null, expected: number, tolerance = 0.001) =>
  assert.ok(
    actual !== null && Math.abs(actual - expected) <= tolerance,
    `expected ${expected}, got ${actual}`,
  )

const assertInvalid = (r: { valid: boolean; error?: string; areaM2: number }, message: RegExp) => {
  assert.equal(r.valid, false)
  assert.match(r.error ?? '', message)
  assert.ok(Number.isNaN(r.areaM2))
}

describe('rectangleArea', () => {
  it('12 × 25 m is 300 m², 0.03 ha, 3229.17 ft², perimeter 74 m', () => {
    // Hand: 12 × 25 = 300 m²; 300 / 10 000 = 0.03 ha
    // 1 ft = 0.3048 m exactly → 1 ft² = 0.09290304 m²; 300 / 0.09290304 = 3229.173 ft²
    // Perimeter: 2 × (12 + 25) = 74 m; 74 / 0.3048 = 242.782 ft
    const r = rectangleArea({ length: 12, width: 25, unit: 'm' })
    assert.equal(r.valid, true)
    assert.equal(r.error, undefined)
    close(r.area, 300, 1e-9)
    close(r.areaM2, 300, 1e-9)
    close(r.hectares, 0.03, 1e-12)
    close(r.areaFt2, 3229.173)
    close(r.perimeter, 74, 1e-9)
    close(r.perimeterM, 74, 1e-9)
    close(r.perimeterFt, 242.782)
  })

  it('feet input: 50 × 100 ft is 5000 ft² = 464.5152 m², perimeter 300 ft = 91.44 m', () => {
    // Hand: 5000 × 0.09290304 = 464.5152 m²; 464.5152 / 10 000 = 0.04645152 ha; 300 × 0.3048 = 91.44 m
    const r = rectangleArea({ length: 50, width: 100, unit: 'ft' })
    close(r.area, 5000, 1e-9)
    close(r.areaFt2, 5000, 1e-9)
    close(r.areaM2, 464.5152, 1e-9)
    close(r.hectares, 0.04645152, 1e-12)
    close(r.perimeter, 300, 1e-9)
    close(r.perimeterM, 91.44, 1e-9)
    close(r.perimeterFt, 300, 1e-9)
  })

  it('a 100 × 100 m square is exactly one hectare', () => {
    close(rectangleArea({ length: 100, width: 100, unit: 'm' }).hectares, 1, 1e-12)
    assert.equal(FT2_TO_M2, 0.3048 * 0.3048)
  })

  it('rejects zero, negative and non-numeric sides', () => {
    assertInvalid(rectangleArea({ length: 0, width: 25, unit: 'm' }), /largo/)
    assertInvalid(rectangleArea({ length: -12, width: 25, unit: 'm' }), /largo/)
    assertInvalid(rectangleArea({ length: 12, width: Number.NaN, unit: 'm' }), /ancho/)
    assertInvalid(
      rectangleArea({ length: 12, width: Number.POSITIVE_INFINITY, unit: 'm' }),
      /ancho/,
    )
  })
})

describe('triangleBaseHeight', () => {
  it('base 10 m, height 6 m is 30 m²; perimeter is unknown (null)', () => {
    // Hand: 10 × 6 / 2 = 30 m²
    const r = triangleBaseHeight({ base: 10, height: 6, unit: 'm' })
    assert.equal(r.valid, true)
    close(r.areaM2, 30, 1e-9)
    assert.equal(r.perimeter, null)
    assert.equal(r.perimeterM, null)
    assert.equal(r.perimeterFt, null)
  })

  it('rejects zero base or height', () => {
    assertInvalid(triangleBaseHeight({ base: 0, height: 6, unit: 'm' }), /base/)
    assertInvalid(triangleBaseHeight({ base: 10, height: -6, unit: 'm' }), /altura/)
  })
})

describe('heronArea and triangleSides', () => {
  it('3-4-5 triangle is 6 m² with perimeter 12 m', () => {
    // Hand: s = (3 + 4 + 5) / 2 = 6; √(6 × 3 × 2 × 1) = √36 = 6 m² (also 3 × 4 / 2, right triangle)
    close(heronArea(3, 4, 5), 6, 1e-12)
    const r = triangleSides({ a: 3, b: 4, c: 5, unit: 'm' })
    assert.equal(r.valid, true)
    close(r.areaM2, 6, 1e-12)
    close(r.semiPerimeter, 6, 1e-12)
    close(r.perimeterM, 12, 1e-12)
  })

  it('order of the sides does not matter; equilateral 10 m is 43.301 m²', () => {
    // Hand: √3 / 4 × 10² = 0.4330127 × 100 = 43.301 m²
    close(heronArea(5, 3, 4), 6, 1e-12)
    close(heronArea(10, 10, 10), 43.30127)
  })

  it('feet input: 30-40-50 ft is 600 ft² = 55.742 m²', () => {
    // Hand: s = 60; √(60 × 30 × 20 × 10) = √360 000 = 600 ft²; 600 × 0.09290304 = 55.741824 m²
    const r = triangleSides({ a: 30, b: 40, c: 50, unit: 'ft' })
    close(r.areaFt2, 600, 1e-9)
    close(r.areaM2, 55.741824, 1e-9)
    close(r.perimeterM, 120 * 0.3048, 1e-9)
  })

  it('rejects impossible and flat triangles (one side ≥ sum of the other two)', () => {
    assert.equal(heronArea(1, 2, 5), null)
    assert.equal(heronArea(1, 2, 3), null)
    assertInvalid(triangleSides({ a: 1, b: 2, c: 5, unit: 'm' }), /no forman un triángulo/)
    assertInvalid(triangleSides({ a: 10, b: 3, c: 7, unit: 'm' }), /no forman un triángulo/)
    assertInvalid(triangleSides({ a: 0, b: 4, c: 5, unit: 'm' }), /lado/)
    assertInvalid(triangleSides({ a: 3, b: Number.NaN, c: 5, unit: 'm' }), /lado/)
  })
})

describe('trapezoidArea', () => {
  it('bases 30 and 20 m, height 10 m is 250 m²; without legs the perimeter is null', () => {
    // Hand: (30 + 20) / 2 × 10 = 25 × 10 = 250 m²
    const r = trapezoidArea({ majorBase: 30, minorBase: 20, height: 10, unit: 'm' })
    assert.equal(r.valid, true)
    close(r.areaM2, 250, 1e-9)
    assert.equal(r.perimeter, null)
    assert.equal(r.warning, undefined)
  })

  it('isosceles legs √125 m: perimeter 72.361 m', () => {
    // Hand: each leg projects (30 − 20) / 2 = 5 m; leg = √(10² + 5²) = √125 = 11.1803 m
    // Perimeter: 30 + 20 + 2 × 11.1803 = 72.3607 m
    const r = trapezoidArea({
      majorBase: 30,
      minorBase: 20,
      height: 10,
      legA: Math.sqrt(125),
      legB: Math.sqrt(125),
      unit: 'm',
    })
    close(r.perimeterM, 72.3607)
    assert.equal(r.warning, undefined)
  })

  it('right trapezoid legs 10 and 14.142 m: perimeter 74.142 m', () => {
    // Hand: legs project 0 and √(14.1421² − 10²) = 10 m; 0 + 10 = 30 − 20 ✓
    // Perimeter: 30 + 20 + 10 + 14.1421 = 74.1421 m
    const r = trapezoidArea({
      majorBase: 30,
      minorBase: 20,
      height: 10,
      legA: 10,
      legB: Math.sqrt(200),
      unit: 'm',
    })
    close(r.perimeterM, 74.1421)
  })

  it('legs that do not close with the bases and height: area kept, perimeter null, warning', () => {
    const r = trapezoidArea({
      majorBase: 30,
      minorBase: 20,
      height: 10,
      legA: 25,
      legB: 25,
      unit: 'm',
    })
    assert.equal(r.valid, true)
    close(r.areaM2, 250, 1e-9)
    assert.equal(r.perimeter, null)
    assert.match(r.warning ?? '', /no cierran/)
    const short = trapezoidArea({
      majorBase: 30,
      minorBase: 20,
      height: 10,
      legA: 8,
      legB: 12,
      unit: 'm',
    })
    assert.equal(short.perimeter, null)
    assert.match(short.warning ?? '', /altura/)
  })

  it('accepts the bases in either order and rejects zero height', () => {
    close(
      trapezoidArea({ majorBase: 20, minorBase: 30, height: 10, unit: 'm' }).areaM2,
      250,
      1e-9,
    )
    assertInvalid(trapezoidArea({ majorBase: 30, minorBase: 20, height: 0, unit: 'm' }), /altura/)
    assertInvalid(trapezoidArea({ majorBase: 30, minorBase: -1, height: 10, unit: 'm' }), /base/)
  })
})

describe('circleSectorArea', () => {
  it('full circle r = 10 m is 314.159 m², perimeter 62.832 m', () => {
    // Hand: π × 10² = 314.1593 m²; 2 × π × 10 = 62.8319 m
    const r = circleSectorArea({ radius: 10, angle: 360, unit: 'm' })
    assert.equal(r.valid, true)
    close(r.areaM2, 314.1593)
    close(r.perimeterM, 62.8319)
    close(r.arcLength, 62.8319)
  })

  it('90° sector r = 10 m is 78.540 m², perimeter 35.708 m (two radii + arc)', () => {
    // Hand: 90 / 360 × 314.1593 = 78.5398 m²; arc = 90 / 360 × 62.8319 = 15.7080 m
    // Perimeter = 10 + 10 + 15.7080 = 35.7080 m
    const r = circleSectorArea({ radius: 10, angle: 90, unit: 'm' })
    close(r.areaM2, 78.5398)
    close(r.arcLength, 15.708)
    close(r.perimeterM, 35.708)
  })

  it('rejects zero radius and angles outside (0°, 360°]', () => {
    assertInvalid(circleSectorArea({ radius: 0, angle: 360, unit: 'm' }), /radio/)
    assertInvalid(circleSectorArea({ radius: 10, angle: 0, unit: 'm' }), /ángulo/)
    assertInvalid(circleSectorArea({ radius: 10, angle: 400, unit: 'm' }), /ángulo/)
  })
})

describe('quadrilateralArea (four sides + one diagonal)', () => {
  it('sides 20, 30, 22, 28 m with diagonal 36 m: 299.998 + 307.920 = 607.919 m²', () => {
    // Diagonal joins A and C: triangle 1 = AB, BC, AC = 20, 30, 36; triangle 2 = CD, DA, AC = 22, 28, 36
    // Triangle 1: s = (20 + 30 + 36) / 2 = 43; 43 × 23 × 13 × 7 = 89 999; √89 999 = 299.9983 m²
    //   (300² = 90 000, so √89 999 ≈ 300 − 1/600 = 299.99833)
    // Triangle 2: s = (22 + 28 + 36) / 2 = 43; 43 × 21 × 15 × 7 = 94 815; √94 815 = 307.9204 m²
    //   (308² = 94 864; 308 − 49 / 616 = 307.92045)
    // Total: 299.9983 + 307.9204 = 607.9188 m²; perimeter 20 + 30 + 22 + 28 = 100 m
    const r = quadrilateralArea({ a: 20, b: 30, c: 22, d: 28, diagonal: 36, unit: 'm' })
    assert.equal(r.valid, true)
    close(r.triangle1, 299.9983)
    close(r.triangle2, 307.9204)
    close(r.areaM2, 607.9188)
    close(r.hectares, 0.06079188, 1e-7)
    close(r.perimeterM, 100, 1e-9)
    close(r.semiPerimeter1, 43, 1e-12)
    close(r.semiPerimeter2, 43, 1e-12)
  })

  it('sketch vertices: A(0,0), C(36,0), B above and D below the diagonal', () => {
    // Hand: xB = (20² − 30² + 36²) / (2 × 36) = 796 / 72 = 11.0556; yB = 2 × 299.9983 / 36 = 16.6666
    //       xD = (28² − 22² + 36²) / 72 = 1596 / 72 = 22.1667; yD = −2 × 307.9204 / 36 = −17.1067
    const r = quadrilateralArea({ a: 20, b: 30, c: 22, d: 28, diagonal: 36, unit: 'm' })
    const [A, B, C, D] = r.vertices
    close(A.x, 0, 1e-12)
    close(A.y, 0, 1e-12)
    close(C.x, 36, 1e-12)
    close(C.y, 0, 1e-12)
    close(B.x, 11.0556)
    close(B.y, 16.6666)
    close(D.x, 22.1667)
    close(D.y, -17.1067)
    // The sketch closes: |AB| = 20, |BC| = 30, |CD| = 22, |DA| = 28
    close(Math.hypot(B.x - A.x, B.y - A.y), 20, 1e-9)
    close(Math.hypot(C.x - B.x, C.y - B.y), 30, 1e-9)
    close(Math.hypot(D.x - C.x, D.y - C.y), 22, 1e-9)
    close(Math.hypot(A.x - D.x, A.y - D.y), 28, 1e-9)
    // And its shoelace area equals the Heron sum
    close(polygonArea({ points: r.vertices, unit: 'm' }).areaM2, r.areaM2, 1e-9)
  })

  it('four sides alone are not enough: same sides, diagonal 30 m gives 576.781 m²', () => {
    // Triangle 1: 20, 30, 30 → s = 40; √(40 × 20 × 10 × 10) = √80 000 = 282.8427 m²
    // Triangle 2: 22, 28, 30 → s = 40; √(40 × 18 × 12 × 10) = √86 400 = 293.9388 m²
    // Total: 576.7815 m² (31 m² less than with the 36 m diagonal)
    const r = quadrilateralArea({ a: 20, b: 30, c: 22, d: 28, diagonal: 30, unit: 'm' })
    close(r.areaM2, 576.7815)
    close(r.perimeterM, 100, 1e-9)
  })

  it('check with the other diagonal: sides rotated (30, 22, 28, 20) and BD give the same area', () => {
    // From the sketch: B(11.0556, 16.6666), D(22.1667, −17.1067)
    // BD = √(11.1111² + 33.7733²) = √(123.457 + 1140.636) = √1264.093 = 35.5541 m
    // Starting at B, the diagonal B–D splits the lot into (30, 22, BD) and (28, 20, BD)
    const first = quadrilateralArea({ a: 20, b: 30, c: 22, d: 28, diagonal: 36, unit: 'm' })
    const [, B, , D] = first.vertices
    const bd = Math.hypot(D.x - B.x, D.y - B.y)
    close(bd, 35.5541)
    const second = quadrilateralArea({ a: 30, b: 22, c: 28, d: 20, diagonal: bd, unit: 'm' })
    close(second.areaM2, first.areaM2, 1e-9)
  })

  it('upper bound (Brahmagupta) and the average-of-opposite-sides shortcut', () => {
    // Brahmagupta (cyclic quadrilateral, maximum area for given sides): s = 50
    //   √((50 − 20)(50 − 30)(50 − 22)(50 − 28)) = √(30 × 20 × 28 × 22) = √369 600 = 607.9474 m²
    // Shortcut: (20 + 22) / 2 × (30 + 28) / 2 = 21 × 29 = 609 m² (overestimates)
    close(maxQuadrilateralArea(20, 30, 22, 28), 607.9474)
    close(averageSidesArea(20, 30, 22, 28), 609, 1e-9)
    const r = quadrilateralArea({ a: 20, b: 30, c: 22, d: 28, diagonal: 36, unit: 'm' })
    close(r.maxAreaM2, 607.9474)
    close(r.averageSidesAreaM2, 609, 1e-9)
    assert.ok(r.areaM2 <= r.maxAreaM2)
    // A 10 × 20 m rectangle with its 22.3607 m diagonal gives 200 m² = Brahmagupta (rectangles are cyclic)
    close(
      quadrilateralArea({ a: 10, b: 20, c: 10, d: 20, diagonal: Math.sqrt(500), unit: 'm' })
        .areaM2,
      200,
      1e-9,
    )
  })

  it('feet input converts the total', () => {
    const r = quadrilateralArea({ a: 20, b: 30, c: 22, d: 28, diagonal: 36, unit: 'ft' })
    close(r.areaFt2, 607.9188)
    close(r.areaM2, 607.9188 * 0.09290304)
  })

  it('rejects a diagonal that cannot close either triangle, and invalid sides', () => {
    assertInvalid(
      quadrilateralArea({ a: 20, b: 30, c: 22, d: 28, diagonal: 55, unit: 'm' }),
      /lado 1, lado 2 y la diagonal/,
    )
    assertInvalid(
      quadrilateralArea({ a: 20, b: 30, c: 22, d: 20, diagonal: 45, unit: 'm' }),
      /lado 3, lado 4 y la diagonal/,
    )
    assertInvalid(
      quadrilateralArea({ a: 20, b: 30, c: 22, d: 28, diagonal: 5, unit: 'm' }),
      /diagonal/,
    )
    assertInvalid(
      quadrilateralArea({ a: 20, b: 0, c: 22, d: 28, diagonal: 36, unit: 'm' }),
      /lado 2/,
    )
    assertInvalid(
      quadrilateralArea({ a: 20, b: 30, c: 22, d: 28, diagonal: Number.NaN, unit: 'm' }),
      /diagonal/,
    )
  })
})

describe('polygonArea (shoelace)', () => {
  const lot = [
    { x: 0, y: 0 },
    { x: 20, y: 0 },
    { x: 25, y: 15 },
    { x: 0, y: 18 },
  ]

  it('(0,0), (20,0), (25,15), (0,18) is 375 m², perimeter 78.991 m', () => {
    // Shoelace terms xᵢ·yᵢ₊₁ − xᵢ₊₁·yᵢ:
    //   0·0 − 20·0 = 0;  20·15 − 25·0 = 300;  25·18 − 0·15 = 450;  0·0 − 0·18 = 0
    //   Sum = 750 → area = |750| / 2 = 375 m²
    // Perimeter: 20 + √(5² + 15²) + √(25² + 3²) + 18 = 20 + 15.8114 + 25.1794 + 18 = 78.9908 m
    const r = polygonArea({ points: lot, unit: 'm' })
    assert.equal(r.valid, true)
    close(r.shoelaceSum, 750, 1e-9)
    close(r.areaM2, 375, 1e-9)
    close(r.perimeterM, 78.9908)
    assert.equal(r.orientation, 'counterclockwise')
  })

  it('clockwise order gives the same area', () => {
    const r = polygonArea({ points: [...lot].reverse(), unit: 'm' })
    close(r.areaM2, 375, 1e-9)
    close(r.shoelaceSum, -750, 1e-9)
    assert.equal(r.orientation, 'clockwise')
  })

  it('UTM-sized coordinates keep full precision', () => {
    const utm = lot.map((p) => ({ x: p.x + 512345.67, y: p.y + 2134567.89 }))
    close(polygonArea({ points: utm, unit: 'm' }).areaM2, 375, 1e-6)
  })

  it('feet coordinates: 375 ft² = 34.839 m²', () => {
    // Hand: 375 × 0.09290304 = 34.83864 m²
    const r = polygonArea({ points: lot, unit: 'ft' })
    close(r.areaFt2, 375, 1e-9)
    close(r.areaM2, 34.83864, 1e-6)
  })

  it('rejects self-intersecting (bow-tie) outlines', () => {
    const bowtie = [
      { x: 0, y: 0 },
      { x: 10, y: 10 },
      { x: 10, y: 0 },
      { x: 0, y: 10 },
    ]
    assertInvalid(polygonArea({ points: bowtie, unit: 'm' }), /se cruzan/)
    const backtrack = [
      { x: 0, y: 0 },
      { x: 10, y: 0 },
      { x: 5, y: 0 },
      { x: 5, y: 8 },
    ]
    assertInvalid(polygonArea({ points: backtrack, unit: 'm' }), /se cruzan|superponen/)
  })

  it('rejects fewer than 3 or more than 20 vertices, collinear points and bad numbers', () => {
    assertInvalid(polygonArea({ points: lot.slice(0, 2), unit: 'm' }), /3/)
    const many = Array.from({ length: MAX_VERTICES + 1 }, (_, i) => ({
      x: Math.cos((2 * Math.PI * i) / (MAX_VERTICES + 1)),
      y: Math.sin((2 * Math.PI * i) / (MAX_VERTICES + 1)),
    }))
    assertInvalid(polygonArea({ points: many, unit: 'm' }), /20/)
    assertInvalid(
      polygonArea({
        points: [
          { x: 0, y: 0 },
          { x: 5, y: 5 },
          { x: 10, y: 10 },
        ],
        unit: 'm',
      }),
      /área/,
    )
    assertInvalid(
      polygonArea({
        points: [
          { x: 0, y: 0 },
          { x: Number.NaN, y: 0 },
          { x: 0, y: 10 },
        ],
        unit: 'm',
      }),
      /vértice 2/,
    )
    assertInvalid(
      polygonArea({
        points: [
          { x: 0, y: 0 },
          { x: 0, y: 0 },
          { x: 10, y: 0 },
          { x: 0, y: 10 },
        ],
        unit: 'm',
      }),
      /repetido/,
    )
  })

  it('20 vertices (regular icosagon, circumradius 10) is accepted: 309.017 m²', () => {
    // Hand: n/2 · R² · sin(2π/n) = 10 × 100 × sin(18°) = 1000 × 0.309017 = 309.017 m²
    const pts = Array.from({ length: 20 }, (_, i) => ({
      x: 10 * Math.cos((2 * Math.PI * i) / 20),
      y: 10 * Math.sin((2 * Math.PI * i) / 20),
    }))
    close(polygonArea({ points: pts, unit: 'm' }).areaM2, 309.017)
  })
})
