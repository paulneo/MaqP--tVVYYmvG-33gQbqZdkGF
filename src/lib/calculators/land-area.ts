/**
 * Land (lot) area in square metres, hectares and square feet, plus perimeter.
 *
 *   Rectangle      A = l × w                         P = 2 (l + w)
 *   Triangle       A = b × h / 2                     (perimeter needs the three sides)
 *   Heron          s = (a + b + c) / 2,  A = √(s (s − a)(s − b)(s − c))
 *   Trapezoid      A = (B + b) / 2 × h               P = B + b + legs (optional)
 *   Sector         A = θ / 360 × π r²                P = 2r + θ / 360 × 2π r (circle: 2π r)
 *   Quadrilateral  four sides + diagonal AC → Heron(a, b, AC) + Heron(c, d, AC)
 *   Polygon        shoelace: A = |Σ (xᵢ yᵢ₊₁ − xᵢ₊₁ yᵢ)| / 2
 *
 * A quadrilateral is not rigid: the same four sides fit many shapes with different
 * areas, so one diagonal (or an angle) is needed. Brahmagupta's formula gives the
 * largest area those four sides can enclose (cyclic quadrilateral), not the real one.
 *
 * Units: the international foot is exactly 0.3048 m (1959 international yard and
 * pound agreement), so 1 ft² = 0.09290304 m². One hectare is 10 000 m² (SI accepted unit).
 */

export type LengthUnit = 'm' | 'ft'

/** International foot, metres (exact). */
export const FT_TO_M = 0.3048
/** Square foot, square metres (exact). */
export const FT2_TO_M2 = FT_TO_M * FT_TO_M
/** Square metres in one hectare. */
export const M2_PER_HECTARE = 10_000
export const MIN_VERTICES = 3
export const MAX_VERTICES = 20

export type Point = { x: number; y: number }

export type AreaResult = {
  valid: boolean
  error?: string
  /** Non-blocking note (the area is still valid). */
  warning?: string
  /** Area in the input unit squared (m² or ft²). */
  area: number
  /** Perimeter in the input unit, or null when the inputs do not define it. */
  perimeter: number | null
  areaM2: number
  hectares: number
  areaFt2: number
  perimeterM: number | null
  perimeterFt: number | null
}

const isPositive = (n: unknown): n is number => typeof n === 'number' && Number.isFinite(n) && n > 0

const invalid = (error: string): AreaResult => ({
  valid: false,
  error,
  area: Number.NaN,
  perimeter: null,
  areaM2: Number.NaN,
  hectares: Number.NaN,
  areaFt2: Number.NaN,
  perimeterM: null,
  perimeterFt: null,
})

const result = (area: number, perimeter: number | null, unit: LengthUnit): AreaResult => {
  const areaM2 = unit === 'ft' ? area * FT2_TO_M2 : area
  const perimeterM = perimeter === null ? null : unit === 'ft' ? perimeter * FT_TO_M : perimeter
  return {
    valid: true,
    area,
    perimeter,
    areaM2,
    hectares: areaM2 / M2_PER_HECTARE,
    areaFt2: unit === 'ft' ? area : areaM2 / FT2_TO_M2,
    perimeterM,
    perimeterFt:
      perimeter === null ? null : unit === 'ft' ? perimeter : (perimeterM as number) / FT_TO_M,
  }
}

const positiveError = (name: string) => `Ingrese ${name} mayor que cero.`

// ---------------------------------------------------------------- rectangle

export type RectangleInput = { length: number; width: number; unit: LengthUnit }

/** Rectangle or square: length × width. */
export function rectangleArea({ length, width, unit }: RectangleInput): AreaResult {
  if (!isPositive(length)) return invalid(positiveError('un largo'))
  if (!isPositive(width)) return invalid(positiveError('un ancho'))
  return result(length * width, 2 * (length + width), unit)
}

// ---------------------------------------------------------------- triangles

export type TriangleBaseHeightInput = { base: number; height: number; unit: LengthUnit }

/** Triangle from base and perpendicular height. The perimeter is not defined by these two. */
export function triangleBaseHeight({ base, height, unit }: TriangleBaseHeightInput): AreaResult {
  if (!isPositive(base)) return invalid(positiveError('una base'))
  if (!isPositive(height)) return invalid(positiveError('una altura'))
  return result((base * height) / 2, null, unit)
}

/**
 * Heron's formula in Kahan's numerically stable form (sides sorted a ≥ b ≥ c).
 * Returns null when the sides cannot form a triangle (one side ≥ sum of the other two).
 */
export function heronArea(x: number, y: number, z: number): number | null {
  if (!isPositive(x) || !isPositive(y) || !isPositive(z)) return null
  const [a, b, c] = [x, y, z].sort((p, q) => q - p)
  if (a >= b + c) return null
  const product = (a + (b + c)) * (c - (a - b)) * (c + (a - b)) * (a + (b - c))
  return product > 0 ? Math.sqrt(product) / 4 : null
}

export type TriangleSidesInput = { a: number; b: number; c: number; unit: LengthUnit }
export type TriangleSidesResult = AreaResult & { semiPerimeter: number }

const NOT_A_TRIANGLE =
  'Esos tres lados no forman un triángulo: cada lado debe ser menor que la suma de los otros dos.'

/** Triangle from its three sides (Heron). */
export function triangleSides({ a, b, c, unit }: TriangleSidesInput): TriangleSidesResult {
  const names = ['lado 1', 'lado 2', 'lado 3']
  const sides = [a, b, c]
  for (let i = 0; i < 3; i++) {
    if (!isPositive(sides[i])) {
      return { ...invalid(`Ingrese el ${names[i]} mayor que cero.`), semiPerimeter: Number.NaN }
    }
  }
  const area = heronArea(a, b, c)
  if (area === null) return { ...invalid(NOT_A_TRIANGLE), semiPerimeter: Number.NaN }
  return { ...result(area, a + b + c, unit), semiPerimeter: (a + b + c) / 2 }
}

// ---------------------------------------------------------------- trapezoid

export type TrapezoidInput = {
  majorBase: number
  minorBase: number
  height: number
  /** Optional slanted sides, only for the perimeter. */
  legA?: number | null
  legB?: number | null
  unit: LengthUnit
}

/** Relative tolerance for checking that measured legs close with the bases and height. */
const LEG_TOLERANCE = 0.01

/** Trapezoid from both parallel sides and the distance between them. */
export function trapezoidArea({
  majorBase,
  minorBase,
  height,
  legA,
  legB,
  unit,
}: TrapezoidInput): AreaResult {
  if (!isPositive(majorBase) || !isPositive(minorBase)) {
    return invalid('Ingrese las dos bases (lados paralelos) mayores que cero.')
  }
  if (!isPositive(height)) return invalid(positiveError('una altura'))
  const big = Math.max(majorBase, minorBase)
  const small = Math.min(majorBase, minorBase)
  const area = ((big + small) / 2) * height
  if (!isPositive(legA) || !isPositive(legB)) return result(area, null, unit)

  if (legA < height || legB < height) {
    return {
      ...result(area, null, unit),
      warning:
        'Un lado inclinado no puede ser más corto que la altura. El área es correcta; el perímetro no se calculó.',
    }
  }
  // Horizontal projections of the legs must add (or subtract) to the difference of the bases.
  const pa = Math.sqrt(legA * legA - height * height)
  const pb = Math.sqrt(legB * legB - height * height)
  const diff = big - small
  const tol = LEG_TOLERANCE * big
  const closes = Math.abs(pa + pb - diff) <= tol || Math.abs(Math.abs(pa - pb) - diff) <= tol
  if (!closes) {
    return {
      ...result(area, null, unit),
      warning:
        'Los lados inclinados no cierran con las bases y la altura indicadas (revise las medidas). El área es correcta; el perímetro no se calculó.',
    }
  }
  return result(area, big + small + legA + legB, unit)
}

// ---------------------------------------------------------------- circle / sector

export type CircleInput = {
  radius: number
  /** Central angle in degrees, 360 for a full circle. */
  angle: number
  unit: LengthUnit
}
export type CircleResult = AreaResult & { arcLength: number }

/** Circle (angle 360°) or circular sector. */
export function circleSectorArea({ radius, angle, unit }: CircleInput): CircleResult {
  if (!isPositive(radius)) return { ...invalid(positiveError('un radio')), arcLength: Number.NaN }
  if (!isPositive(angle) || angle > 360) {
    return {
      ...invalid('El ángulo debe ser mayor que 0° y hasta 360° (círculo completo).'),
      arcLength: Number.NaN,
    }
  }
  const fraction = angle / 360
  const arcLength = fraction * 2 * Math.PI * radius
  const perimeter = angle === 360 ? arcLength : arcLength + 2 * radius
  return { ...result(fraction * Math.PI * radius * radius, perimeter, unit), arcLength }
}

// ---------------------------------------------------------------- quadrilateral

/** Largest area four sides can enclose (Brahmagupta, cyclic quadrilateral). */
export function maxQuadrilateralArea(a: number, b: number, c: number, d: number): number {
  const s = (a + b + c + d) / 2
  const product = (s - a) * (s - b) * (s - c) * (s - d)
  return product > 0 ? Math.sqrt(product) : Number.NaN
}

/** The "average of opposite sides" shortcut: (a + c) / 2 × (b + d) / 2. Never below the true area. */
export function averageSidesArea(a: number, b: number, c: number, d: number): number {
  return ((a + c) / 2) * ((b + d) / 2)
}

export type QuadrilateralInput = {
  /** Side AB. */
  a: number
  /** Side BC. */
  b: number
  /** Side CD. */
  c: number
  /** Side DA. */
  d: number
  /** Diagonal AC, measured inside the lot. */
  diagonal: number
  unit: LengthUnit
}

export type QuadrilateralResult = AreaResult & {
  /** Area of triangle ABC (a, b, diagonal), input unit². */
  triangle1: number
  /** Area of triangle ACD (c, d, diagonal), input unit². */
  triangle2: number
  semiPerimeter1: number
  semiPerimeter2: number
  /** Sketch vertices A, B, C, D in the input unit: A at the origin, C on +x, B above, D below. */
  vertices: Point[]
  /** Brahmagupta upper bound, m². */
  maxAreaM2: number
  /** Average-of-opposite-sides shortcut, m². */
  averageSidesAreaM2: number
}

const invalidQuad = (error: string): QuadrilateralResult => ({
  ...invalid(error),
  triangle1: Number.NaN,
  triangle2: Number.NaN,
  semiPerimeter1: Number.NaN,
  semiPerimeter2: Number.NaN,
  vertices: [],
  maxAreaM2: Number.NaN,
  averageSidesAreaM2: Number.NaN,
})

const triangleError = (first: string, second: string) =>
  `Los valores de ${first}, ${second} y la diagonal no cierran un triángulo: cada uno debe ser menor que la suma de los otros dos. Revise la diagonal y esos dos lados.`

/** Irregular four-sided lot: four sides plus the diagonal AC split it into two Heron triangles. */
export function quadrilateralArea({
  a,
  b,
  c,
  d,
  diagonal,
  unit,
}: QuadrilateralInput): QuadrilateralResult {
  const sides = [a, b, c, d]
  for (let i = 0; i < 4; i++) {
    if (!isPositive(sides[i])) return invalidQuad(`Ingrese el lado ${i + 1} mayor que cero.`)
  }
  if (!isPositive(diagonal)) return invalidQuad(positiveError('una diagonal'))
  const t1 = heronArea(a, b, diagonal)
  if (t1 === null) return invalidQuad(triangleError('lado 1', 'lado 2'))
  const t2 = heronArea(c, d, diagonal)
  if (t2 === null) return invalidQuad(triangleError('lado 3', 'lado 4'))

  const e = diagonal
  const xB = (a * a - b * b + e * e) / (2 * e)
  const xD = (d * d - c * c + e * e) / (2 * e)
  const vertices: Point[] = [
    { x: 0, y: 0 },
    { x: xB, y: (2 * t1) / e },
    { x: e, y: 0 },
    { x: xD, y: (-2 * t2) / e },
  ]
  const toM2 = unit === 'ft' ? FT2_TO_M2 : 1
  return {
    ...result(t1 + t2, a + b + c + d, unit),
    triangle1: t1,
    triangle2: t2,
    semiPerimeter1: (a + b + e) / 2,
    semiPerimeter2: (c + d + e) / 2,
    vertices,
    maxAreaM2: maxQuadrilateralArea(a, b, c, d) * toM2,
    averageSidesAreaM2: averageSidesArea(a, b, c, d) * toM2,
  }
}

// ---------------------------------------------------------------- polygon

export type PolygonInput = { points: Point[]; unit: LengthUnit }
export type PolygonResult = AreaResult & {
  /** Σ (xᵢ yᵢ₊₁ − xᵢ₊₁ yᵢ) = twice the signed area; positive when counterclockwise. */
  shoelaceSum: number
  orientation: 'clockwise' | 'counterclockwise' | null
}

const invalidPolygon = (error: string): PolygonResult => ({
  ...invalid(error),
  shoelaceSum: Number.NaN,
  orientation: null,
})

const cross = (o: Point, p: Point, q: Point) =>
  (p.x - o.x) * (q.y - o.y) - (p.y - o.y) * (q.x - o.x)

const onSegment = (p: Point, q: Point, r: Point) =>
  Math.min(p.x, q.x) <= r.x &&
  r.x <= Math.max(p.x, q.x) &&
  Math.min(p.y, q.y) <= r.y &&
  r.y <= Math.max(p.y, q.y)

/** True when segments p1p2 and p3p4 share at least one point (touching counts). */
const segmentsIntersect = (p1: Point, p2: Point, p3: Point, p4: Point, eps: number) => {
  const d1 = cross(p3, p4, p1)
  const d2 = cross(p3, p4, p2)
  const d3 = cross(p1, p2, p3)
  const d4 = cross(p1, p2, p4)
  const sign = (v: number) => (Math.abs(v) <= eps ? 0 : Math.sign(v))
  const [s1, s2, s3, s4] = [sign(d1), sign(d2), sign(d3), sign(d4)]
  if (s1 * s2 < 0 && s3 * s4 < 0) return true
  if (s1 === 0 && onSegment(p3, p4, p1)) return true
  if (s2 === 0 && onSegment(p3, p4, p2)) return true
  if (s3 === 0 && onSegment(p1, p2, p3)) return true
  if (s4 === 0 && onSegment(p1, p2, p4)) return true
  return false
}

/** Polygon from vertex coordinates in order (shoelace / Gauss area formula). */
export function polygonArea({ points, unit }: PolygonInput): PolygonResult {
  const n = points.length
  if (n < MIN_VERTICES) return invalidPolygon('Ingrese al menos 3 vértices.')
  if (n > MAX_VERTICES) return invalidPolygon('La calculadora acepta hasta 20 vértices.')
  for (let i = 0; i < n; i++) {
    const { x, y } = points[i]
    if (!Number.isFinite(x) || !Number.isFinite(y)) {
      return invalidPolygon(`Revise el vértice ${i + 1}: X e Y deben ser números.`)
    }
  }
  // Shift to the first vertex so large (UTM) coordinates do not lose precision.
  const o = points[0]
  const pts = points.map((p) => ({ x: p.x - o.x, y: p.y - o.y }))
  const scale = Math.max(...pts.map((p) => Math.max(Math.abs(p.x), Math.abs(p.y))), 1e-300)
  const eps = scale * scale * 1e-12

  for (let i = 0; i < n; i++) {
    const p = pts[i]
    const q = pts[(i + 1) % n]
    if (p.x === q.x && p.y === q.y) {
      return invalidPolygon(
        `El vértice ${((i + 1) % n) + 1} está repetido: es igual al vértice ${i + 1}.`,
      )
    }
  }

  // Adjacent sides that fold back over each other (a triangle that folds has zero area, below).
  for (let i = 0; n > 3 && i < n; i++) {
    const p = pts[(i - 1 + n) % n]
    const v = pts[i]
    const q = pts[(i + 1) % n]
    const collinear = Math.abs(cross(v, p, q)) <= eps
    const dot = (p.x - v.x) * (q.x - v.x) + (p.y - v.y) * (q.y - v.y)
    if (collinear && dot > 0) {
      return invalidPolygon(
        `Los lados que llegan al vértice ${i + 1} se superponen (vuelven sobre la misma línea). Revise el orden de los vértices.`,
      )
    }
  }

  // Non-adjacent sides must not touch or cross (O(n²), n ≤ 20).
  if (n > 3) {
    for (let i = 0; i < n; i++) {
      for (let j = i + 2; j < n; j++) {
        if (i === 0 && j === n - 1) continue // adjacent through the closing side
        if (segmentsIntersect(pts[i], pts[(i + 1) % n], pts[j], pts[(j + 1) % n], eps)) {
          return invalidPolygon(
            `Los lados ${i + 1} y ${j + 1} se cruzan o se tocan: los vértices deben ir en orden alrededor del terreno, sin saltar de un lado a otro.`,
          )
        }
      }
    }
  }

  let sum = 0
  let perimeter = 0
  for (let i = 0; i < n; i++) {
    const p = pts[i]
    const q = pts[(i + 1) % n]
    sum += p.x * q.y - q.x * p.y
    perimeter += Math.hypot(q.x - p.x, q.y - p.y)
  }
  if (Math.abs(sum) <= eps) {
    return invalidPolygon('Los vértices están alineados: el polígono no encierra ningún área.')
  }
  return {
    ...result(Math.abs(sum) / 2, perimeter, unit),
    shoelaceSum: sum,
    orientation: sum > 0 ? 'counterclockwise' : 'clockwise',
  }
}
