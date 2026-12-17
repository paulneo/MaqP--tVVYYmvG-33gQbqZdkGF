<script lang="ts">
// Formulas live in src/lib/calculators/land-area.ts (covered by tests).
import {
  type AreaResult,
  circleSectorArea,
  FT2_TO_M2,
  type LengthUnit,
  M2_PER_HECTARE,
  MAX_VERTICES,
  MIN_VERTICES,
  type Point,
  polygonArea,
  quadrilateralArea,
  rectangleArea,
  trapezoidArea,
  triangleBaseHeight,
  triangleSides,
} from '../../lib/calculators/land-area'

type Shape = 'rect' | 'triangle' | 'trapezoid' | 'circle' | 'quad' | 'polygon'
type TriangleMode = 'bh' | 'sides'

const DEFAULT_POINTS: Point[] = [
  { x: 0, y: 0 },
  { x: 20, y: 0 },
  { x: 25, y: 15 },
  { x: 0, y: 18 },
]

let forma: Shape = 'rect'
let unidad: LengthUnit = 'm'

// Rectángulo
let largo = 12
let ancho = 25

// Triángulo
let modoTriangulo: TriangleMode = 'sides'
let baseT = 10
let alturaT = 6
let ladoA = 3
let ladoB = 4
let ladoC = 5

// Trapecio
let baseMayor = 30
let baseMenor = 20
let alturaTrap = 10
let lateral1: number | null = null
let lateral2: number | null = null

// Círculo o sector
let radio = 10
let angulo = 360

// Terreno de 4 lados
let q1 = 20
let q2 = 30
let q3 = 22
let q4 = 28
let diagonal = 36

// Coordenadas
let puntos: Point[] = DEFAULT_POINTS.map((p) => ({ ...p }))

$: u = unidad === 'ft' ? 'ft' : 'm'
$: rRect = rectangleArea({ length: largo, width: ancho, unit: unidad })
$: rTriBH = triangleBaseHeight({ base: baseT, height: alturaT, unit: unidad })
$: rTriSides = triangleSides({ a: ladoA, b: ladoB, c: ladoC, unit: unidad })
$: rTrap = trapezoidArea({
  majorBase: baseMayor,
  minorBase: baseMenor,
  height: alturaTrap,
  legA: lateral1,
  legB: lateral2,
  unit: unidad,
})
$: rCirc = circleSectorArea({ radius: radio, angle: angulo, unit: unidad })
$: rQuad = quadrilateralArea({ a: q1, b: q2, c: q3, d: q4, diagonal, unit: unidad })
$: rPoly = polygonArea({ points: puntos, unit: unidad })

let r: AreaResult
$: r =
  forma === 'rect'
    ? rRect
    : forma === 'triangle'
      ? modoTriangulo === 'bh'
        ? rTriBH
        : rTriSides
      : forma === 'trapezoid'
        ? rTrap
        : forma === 'circle'
          ? rCirc
          : forma === 'quad'
            ? rQuad
            : rPoly

const fmt = (n: number | null, decimals = 2) =>
  n !== null && Number.isFinite(n)
    ? n.toLocaleString('es-AR', { maximumFractionDigits: decimals, minimumFractionDigits: 0 })
    : '—'

// Shoelace terms with the coordinates as typed, for the worked formula.
$: shoelaceTerms = puntos.map((p, i) => {
  const q = puntos[(i + 1) % puntos.length]
  return { p, q, value: p.x * q.y - q.x * p.y }
})

// ---- SVG sketch (quadrilateral and polygon)
const W = 320
const H = 220
const PAD = 28

type Sketch = {
  points: { x: number; y: number }[]
  poly: string
}

function sketch(pts: Point[]): Sketch | null {
  if (pts.length < 3 || pts.some((p) => !Number.isFinite(p.x) || !Number.isFinite(p.y))) {
    return null
  }
  const xs = pts.map((p) => p.x)
  const ys = pts.map((p) => p.y)
  const minX = Math.min(...xs)
  const maxY = Math.max(...ys)
  const w = Math.max(...xs) - minX
  const h = maxY - Math.min(...ys)
  if (!(w > 0) && !(h > 0)) return null
  const s = Math.min((W - 2 * PAD) / (w || 1), (H - 2 * PAD) / (h || 1))
  const ox = (W - w * s) / 2
  const oy = (H - h * s) / 2
  const mapped = pts.map((p) => ({ x: ox + (p.x - minX) * s, y: oy + (maxY - p.y) * s }))
  return { points: mapped, poly: mapped.map((p) => `${p.x},${p.y}`).join(' ') }
}

const mid = (a: { x: number; y: number }, b: { x: number; y: number }) => ({
  x: (a.x + b.x) / 2,
  y: (a.y + b.y) / 2,
})
const centroid3 = (
  a: { x: number; y: number },
  b: { x: number; y: number },
  c: { x: number; y: number },
) => ({
  x: (a.x + b.x + c.x) / 3,
  y: (a.y + b.y + c.y) / 3,
})

$: quadSketch = rQuad.valid ? sketch(rQuad.vertices) : null
$: polySketch = rPoly.valid ? sketch(puntos) : null

function addPoint() {
  if (puntos.length >= MAX_VERTICES) return
  const last = puntos[puntos.length - 1]
  puntos = [...puntos, { x: last ? last.x : 0, y: last ? last.y + 10 : 0 }]
}

function removePoint(i: number) {
  if (puntos.length <= MIN_VERTICES) return
  puntos = puntos.filter((_, j) => j !== i)
}

function reset() {
  forma = 'rect'
  unidad = 'm'
  largo = 12
  ancho = 25
  modoTriangulo = 'sides'
  baseT = 10
  alturaT = 6
  ladoA = 3
  ladoB = 4
  ladoC = 5
  baseMayor = 30
  baseMenor = 20
  alturaTrap = 10
  lateral1 = null
  lateral2 = null
  radio = 10
  angulo = 360
  q1 = 20
  q2 = 30
  q3 = 22
  q4 = 28
  diagonal = 36
  puntos = DEFAULT_POINTS.map((p) => ({ ...p }))
}
</script>

<div class="metros-cuadrados-terreno">
  <div class="mb-4" role="radiogroup" aria-label="Forma del terreno">
    <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
      Forma del terreno
    </span>
    <div class="flex flex-wrap gap-x-4 gap-y-2 text-sm text-black/75 dark:text-white/75">
      <label class="inline-flex items-center gap-2 cursor-pointer">
        <input type="radio" bind:group={forma} value="rect" />
        Rectángulo o cuadrado
      </label>
      <label class="inline-flex items-center gap-2 cursor-pointer">
        <input type="radio" bind:group={forma} value="triangle" />
        Triángulo
      </label>
      <label class="inline-flex items-center gap-2 cursor-pointer">
        <input type="radio" bind:group={forma} value="trapezoid" />
        Trapecio
      </label>
      <label class="inline-flex items-center gap-2 cursor-pointer">
        <input type="radio" bind:group={forma} value="circle" />
        Círculo o sector
      </label>
      <label class="inline-flex items-center gap-2 cursor-pointer">
        <input type="radio" bind:group={forma} value="quad" />
        Irregular de 4 lados
      </label>
      <label class="inline-flex items-center gap-2 cursor-pointer">
        <input type="radio" bind:group={forma} value="polygon" />
        Por coordenadas (x, y)
      </label>
    </div>
  </div>

  <div class="mb-4" role="radiogroup" aria-label="Unidad de las medidas">
    <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
      Medidas en
    </span>
    <div class="flex flex-wrap gap-4 text-sm text-black/75 dark:text-white/75">
      <label class="inline-flex items-center gap-2 cursor-pointer">
        <input type="radio" bind:group={unidad} value="m" />
        Metros (m)
      </label>
      <label class="inline-flex items-center gap-2 cursor-pointer">
        <input type="radio" bind:group={unidad} value="ft" />
        Pies (ft)
      </label>
    </div>
  </div>

  {#if forma === 'rect'}
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
      <label class="block">
        <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
          Largo ({u})
        </span>
        <input type="number" bind:value={largo} step="0.01" min="0" class="tool-input" />
      </label>
      <label class="block">
        <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
          Ancho o frente ({u})
        </span>
        <input type="number" bind:value={ancho} step="0.01" min="0" class="tool-input" />
        <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
          Solo vale si las esquinas son a escuadra (90°)
        </span>
      </label>
    </div>
  {:else if forma === 'triangle'}
    <div class="mb-4" role="radiogroup" aria-label="Qué conoce del triángulo">
      <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
        Qué conoce
      </span>
      <div class="flex flex-wrap gap-4 text-sm text-black/75 dark:text-white/75">
        <label class="inline-flex items-center gap-2 cursor-pointer">
          <input type="radio" bind:group={modoTriangulo} value="sides" />
          Los tres lados (fórmula de Herón)
        </label>
        <label class="inline-flex items-center gap-2 cursor-pointer">
          <input type="radio" bind:group={modoTriangulo} value="bh" />
          Base y altura
        </label>
      </div>
    </div>
    {#if modoTriangulo === 'sides'}
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <label class="block">
          <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
            Lado 1 ({u})
          </span>
          <input type="number" bind:value={ladoA} step="0.01" min="0" class="tool-input" />
        </label>
        <label class="block">
          <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
            Lado 2 ({u})
          </span>
          <input type="number" bind:value={ladoB} step="0.01" min="0" class="tool-input" />
        </label>
        <label class="block">
          <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
            Lado 3 ({u})
          </span>
          <input type="number" bind:value={ladoC} step="0.01" min="0" class="tool-input" />
        </label>
      </div>
    {:else}
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        <label class="block">
          <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
            Base ({u})
          </span>
          <input type="number" bind:value={baseT} step="0.01" min="0" class="tool-input" />
        </label>
        <label class="block">
          <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
            Altura ({u})
          </span>
          <input type="number" bind:value={alturaT} step="0.01" min="0" class="tool-input" />
          <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
            Perpendicular a la base, desde el vértice opuesto (no el lado inclinado)
          </span>
        </label>
      </div>
    {/if}
  {:else if forma === 'trapezoid'}
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
      <label class="block">
        <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
          Base mayor ({u})
        </span>
        <input type="number" bind:value={baseMayor} step="0.01" min="0" class="tool-input" />
      </label>
      <label class="block">
        <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
          Base menor ({u})
        </span>
        <input type="number" bind:value={baseMenor} step="0.01" min="0" class="tool-input" />
        <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
          Paralela a la base mayor
        </span>
      </label>
      <label class="block">
        <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
          Altura ({u})
        </span>
        <input type="number" bind:value={alturaTrap} step="0.01" min="0" class="tool-input" />
        <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
          Distancia perpendicular entre las bases
        </span>
      </label>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
      <label class="block">
        <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
          Lado inclinado 1 ({u}, opcional)
        </span>
        <input type="number" bind:value={lateral1} step="0.01" min="0" class="tool-input" />
      </label>
      <label class="block">
        <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
          Lado inclinado 2 ({u}, opcional)
        </span>
        <input type="number" bind:value={lateral2} step="0.01" min="0" class="tool-input" />
        <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
          Solo para el perímetro; el área no los necesita
        </span>
      </label>
    </div>
  {:else if forma === 'circle'}
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
      <label class="block">
        <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
          Radio ({u})
        </span>
        <input type="number" bind:value={radio} step="0.01" min="0" class="tool-input" />
        <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
          La mitad del diámetro
        </span>
      </label>
      <label class="block">
        <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
          Ángulo del sector (°)
        </span>
        <input type="number" bind:value={angulo} step="1" min="0" max="360" class="tool-input" />
        <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
          360° = círculo completo; 90° = un cuarto de círculo
        </span>
      </label>
    </div>
  {:else if forma === 'quad'}
    <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
      <label class="block">
        <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
          Lado 1 A–B ({u})
        </span>
        <input type="number" bind:value={q1} step="0.01" min="0" class="tool-input" />
      </label>
      <label class="block">
        <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
          Lado 2 B–C ({u})
        </span>
        <input type="number" bind:value={q2} step="0.01" min="0" class="tool-input" />
      </label>
      <label class="block">
        <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
          Lado 3 C–D ({u})
        </span>
        <input type="number" bind:value={q3} step="0.01" min="0" class="tool-input" />
      </label>
      <label class="block">
        <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
          Lado 4 D–A ({u})
        </span>
        <input type="number" bind:value={q4} step="0.01" min="0" class="tool-input" />
      </label>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
      <label class="block">
        <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
          Diagonal A–C ({u})
        </span>
        <input type="number" bind:value={diagonal} step="0.01" min="0" class="tool-input" />
        <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
          De la esquina donde empieza el lado 1 a la esquina donde termina el lado 2, por dentro del terreno
        </span>
      </label>
      <p class="text-xs text-black/55 dark:text-white/55 leading-relaxed self-center">
        Con solo los cuatro lados el área no queda definida: el mismo contorno puede abrirse o cerrarse
        como una bisagra. La diagonal fija la forma y divide el terreno en dos triángulos.
      </p>
    </div>
  {:else}
    <div class="mb-8">
      <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
        Vértices en orden alrededor del terreno ({u})
      </span>
      <div class="space-y-2">
        {#each puntos as punto, i}
          <div class="flex items-center gap-2">
            <span class="w-6 shrink-0 text-xs font-semibold text-black/55 dark:text-white/55">{i + 1}</span>
            <label class="flex-1 min-w-0">
              <span class="sr-only">X del vértice {i + 1}</span>
              <input type="number" bind:value={punto.x} step="0.01" class="tool-input" placeholder="X" />
            </label>
            <label class="flex-1 min-w-0">
              <span class="sr-only">Y del vértice {i + 1}</span>
              <input type="number" bind:value={punto.y} step="0.01" class="tool-input" placeholder="Y" />
            </label>
            <button
              type="button"
              on:click={() => removePoint(i)}
              disabled={puntos.length <= MIN_VERTICES}
              class="shrink-0 w-8 h-8 rounded text-black/50 dark:text-white/50 hover:text-[var(--primary)] disabled:opacity-30 transition"
              aria-label="Quitar vértice {i + 1}"
            >
              ✕
            </button>
          </div>
        {/each}
      </div>
      <div class="flex flex-wrap items-center gap-3 mt-3">
        <button
          type="button"
          on:click={addPoint}
          disabled={puntos.length >= MAX_VERTICES}
          class="text-sm font-semibold text-[var(--primary)] disabled:opacity-40"
        >
          + Agregar vértice
        </button>
        <span class="text-[0.65rem] text-black/45 dark:text-white/45">
          De {MIN_VERTICES} a {MAX_VERTICES} vértices. X = este, Y = norte (sirven coordenadas UTM o de un
          plano local). No repita el primero al final.
        </span>
      </div>
    </div>
  {/if}

  <div class="tool-result-card">
    <p class="text-xs uppercase tracking-[0.18em] font-semibold text-[var(--primary)] mb-4">
      Resultado
    </p>

    {#if !r.valid}
      <p class="text-sm text-black/70 dark:text-white/70 leading-relaxed">{r.error}</p>
    {:else}
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <p class="text-sm text-black/55 dark:text-white/55 mb-1">Superficie</p>
          <p class="text-3xl md:text-4xl font-bold text-[var(--deep-text)] dark:text-white/95">
            {fmt(r.areaM2, 2)} <span class="text-xl md:text-2xl">m²</span>
          </p>
          <p class="text-xs text-black/45 dark:text-white/45 mt-1">
            {fmt(r.hectares, 4)} ha · {fmt(r.areaFt2, 1)} ft²
          </p>
        </div>
        <div>
          <p class="text-sm text-black/55 dark:text-white/55 mb-1">Perímetro</p>
          {#if r.perimeterM !== null}
            <p class="text-3xl md:text-4xl font-bold text-[var(--deep-text)] dark:text-white/95">
              {fmt(r.perimeterM, 2)} <span class="text-xl md:text-2xl">m</span>
            </p>
            <p class="text-xs text-black/45 dark:text-white/45 mt-1">{fmt(r.perimeterFt, 2)} ft</p>
          {:else}
            <p class="text-sm text-black/60 dark:text-white/60 leading-relaxed">
              {#if forma === 'trapezoid' && r.warning}
                No se calculó: revise los lados inclinados (vea la nota de abajo).
              {:else if forma === 'trapezoid'}
                Indique los dos lados inclinados para obtener el perímetro.
              {:else}
                Con base y altura no se conoce el largo de los lados; use la opción de tres lados.
              {/if}
            </p>
          {/if}
        </div>
      </div>

      <div class="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
        <div class="tool-result-metric">
          <p class="text-xs text-black/55 dark:text-white/55 mb-1">Metros cuadrados</p>
          <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(r.areaM2, 2)}</p>
          <p class="text-xs text-black/50 dark:text-white/50">m²</p>
        </div>
        <div class="tool-result-metric">
          <p class="text-xs text-black/55 dark:text-white/55 mb-1">Hectáreas</p>
          <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(r.hectares, 4)}</p>
          <p class="text-xs text-black/50 dark:text-white/50">ha ({fmt(M2_PER_HECTARE, 0)} m² cada una)</p>
        </div>
        <div class="tool-result-metric">
          <p class="text-xs text-black/55 dark:text-white/55 mb-1">Pies cuadrados</p>
          <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(r.areaFt2, 1)}</p>
          <p class="text-xs text-black/50 dark:text-white/50">ft²</p>
        </div>
      </div>

      {#if forma === 'quad' && rQuad.valid}
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {#if quadSketch}
            {@const [A, B, C, D] = quadSketch.points}
            <svg
              viewBox="0 0 {W} {H}"
              class="w-full h-auto max-w-sm text-[var(--deep-text)] dark:text-white/80"
              role="img"
              aria-label="Croquis del terreno dividido en dos triángulos por la diagonal"
            >
              <polygon points="{A.x},{A.y} {B.x},{B.y} {C.x},{C.y}" fill="var(--primary)" fill-opacity="0.12" />
              <polygon points="{A.x},{A.y} {C.x},{C.y} {D.x},{D.y}" fill="var(--primary)" fill-opacity="0.24" />
              <polygon points={quadSketch.poly} fill="none" stroke="currentColor" stroke-width="2" />
              <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke="var(--primary)" stroke-width="1.5" stroke-dasharray="5 4" />
              {#each quadSketch.points as p}
                <circle cx={p.x} cy={p.y} r="3" fill="currentColor" />
              {/each}
              <text x={A.x - 14} y={A.y + 4} font-size="12" font-weight="700" fill="currentColor">A</text>
              <text x={B.x - 4} y={B.y - 8} font-size="12" font-weight="700" fill="currentColor">B</text>
              <text x={C.x + 6} y={C.y + 4} font-size="12" font-weight="700" fill="currentColor">C</text>
              <text x={D.x - 4} y={D.y + 16} font-size="12" font-weight="700" fill="currentColor">D</text>
              <text x={centroid3(A, B, C).x} y={centroid3(A, B, C).y} font-size="11" text-anchor="middle" fill="currentColor">T1</text>
              <text x={centroid3(A, C, D).x} y={centroid3(A, C, D).y + 4} font-size="11" text-anchor="middle" fill="currentColor">T2</text>
              <text x={mid(A, B).x - 6} y={mid(A, B).y - 4} font-size="10" text-anchor="end" fill="currentColor">{fmt(q1, 2)}</text>
              <text x={mid(B, C).x + 6} y={mid(B, C).y - 4} font-size="10" fill="currentColor">{fmt(q2, 2)}</text>
              <text x={mid(C, D).x + 6} y={mid(C, D).y + 10} font-size="10" fill="currentColor">{fmt(q3, 2)}</text>
              <text x={mid(D, A).x - 6} y={mid(D, A).y + 10} font-size="10" text-anchor="end" fill="currentColor">{fmt(q4, 2)}</text>
            </svg>
          {/if}
          <div class="grid grid-cols-2 gap-3 content-start">
            <div class="tool-result-metric">
              <p class="text-xs text-black/55 dark:text-white/55 mb-1">Triángulo 1 (A-B-C)</p>
              <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(rQuad.triangle1, 2)}</p>
              <p class="text-xs text-black/50 dark:text-white/50">{u}²</p>
            </div>
            <div class="tool-result-metric">
              <p class="text-xs text-black/55 dark:text-white/55 mb-1">Triángulo 2 (A-C-D)</p>
              <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(rQuad.triangle2, 2)}</p>
              <p class="text-xs text-black/50 dark:text-white/50">{u}²</p>
            </div>
            <div class="tool-result-metric col-span-2">
              <p class="text-xs text-black/55 dark:text-white/55 mb-1">Máximo posible con esos 4 lados</p>
              <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(rQuad.maxAreaM2, 2)} m²</p>
              <p class="text-xs text-black/50 dark:text-white/50">
                Fórmula de Brahmagupta. El método de «promediar lados opuestos» daría
                {fmt(rQuad.averageSidesAreaM2, 2)} m², {fmt(rQuad.averageSidesAreaM2 - rQuad.areaM2, 2)} m² de más.
              </p>
            </div>
          </div>
        </div>
      {/if}

      {#if forma === 'polygon' && polySketch}
        <svg
          viewBox="0 0 {W} {H}"
          class="w-full h-auto max-w-sm mb-6 text-[var(--deep-text)] dark:text-white/80"
          role="img"
          aria-label="Croquis del polígono a partir de las coordenadas"
        >
          <polygon
            points={polySketch.poly}
            fill="var(--primary)"
            fill-opacity="0.15"
            stroke="currentColor"
            stroke-width="2"
          />
          {#each polySketch.points as p, i}
            <circle cx={p.x} cy={p.y} r="3" fill="currentColor" />
            <text x={p.x + 5} y={p.y - 5} font-size="11" font-weight="700" fill="currentColor">{i + 1}</text>
          {/each}
        </svg>
      {/if}

      {#if r.warning}
        <p class="text-xs text-amber-700 dark:text-amber-400 leading-relaxed mb-3">{r.warning}</p>
      {/if}

      <div class="text-xs text-black/60 dark:text-white/60 leading-relaxed space-y-1 font-mono overflow-x-auto">
        {#if forma === 'rect'}
          <p>A = largo × ancho = {fmt(largo, 3)} × {fmt(ancho, 3)} = {fmt(rRect.area, 3)} {u}²</p>
          <p>P = 2 × ({fmt(largo, 3)} + {fmt(ancho, 3)}) = {fmt(rRect.perimeter, 3)} {u}</p>
        {:else if forma === 'triangle' && modoTriangulo === 'bh'}
          <p>A = base × altura / 2 = {fmt(baseT, 3)} × {fmt(alturaT, 3)} / 2 = {fmt(rTriBH.area, 3)} {u}²</p>
        {:else if forma === 'triangle'}
          <p>s = ({fmt(ladoA, 3)} + {fmt(ladoB, 3)} + {fmt(ladoC, 3)}) / 2 = {fmt(rTriSides.semiPerimeter, 4)}</p>
          <p>
            A = √(s(s − a)(s − b)(s − c)) = √({fmt(rTriSides.semiPerimeter, 4)} × {fmt(rTriSides.semiPerimeter - ladoA, 4)}
            × {fmt(rTriSides.semiPerimeter - ladoB, 4)} × {fmt(rTriSides.semiPerimeter - ladoC, 4)}) = {fmt(rTriSides.area, 3)} {u}²
          </p>
        {:else if forma === 'trapezoid'}
          <p>
            A = (B + b) / 2 × h = ({fmt(Math.max(baseMayor, baseMenor), 3)} + {fmt(Math.min(baseMayor, baseMenor), 3)})
            / 2 × {fmt(alturaTrap, 3)} = {fmt(rTrap.area, 3)} {u}²
          </p>
        {:else if forma === 'circle'}
          {#if angulo === 360}
            <p>A = π × r² = π × {fmt(radio, 3)}² = {fmt(rCirc.area, 3)} {u}²</p>
            <p>P = 2 × π × r = {fmt(rCirc.perimeter, 3)} {u}</p>
          {:else}
            <p>A = θ / 360 × π × r² = {fmt(angulo, 2)} / 360 × π × {fmt(radio, 3)}² = {fmt(rCirc.area, 3)} {u}²</p>
            <p>P = 2r + arco = 2 × {fmt(radio, 3)} + {fmt(rCirc.arcLength, 3)} = {fmt(rCirc.perimeter, 3)} {u}</p>
          {/if}
        {:else if forma === 'quad'}
          <p>T1: s₁ = ({fmt(q1, 3)} + {fmt(q2, 3)} + {fmt(diagonal, 3)}) / 2 = {fmt(rQuad.semiPerimeter1, 4)}</p>
          <p>
            A₁ = √({fmt(rQuad.semiPerimeter1, 4)} × {fmt(rQuad.semiPerimeter1 - q1, 4)} × {fmt(rQuad.semiPerimeter1 - q2, 4)}
            × {fmt(rQuad.semiPerimeter1 - diagonal, 4)}) = {fmt(rQuad.triangle1, 3)} {u}²
          </p>
          <p>T2: s₂ = ({fmt(q3, 3)} + {fmt(q4, 3)} + {fmt(diagonal, 3)}) / 2 = {fmt(rQuad.semiPerimeter2, 4)}</p>
          <p>
            A₂ = √({fmt(rQuad.semiPerimeter2, 4)} × {fmt(rQuad.semiPerimeter2 - q3, 4)} × {fmt(rQuad.semiPerimeter2 - q4, 4)}
            × {fmt(rQuad.semiPerimeter2 - diagonal, 4)}) = {fmt(rQuad.triangle2, 3)} {u}²
          </p>
          <p>A = A₁ + A₂ = {fmt(rQuad.triangle1, 3)} + {fmt(rQuad.triangle2, 3)} = {fmt(rQuad.area, 3)} {u}²</p>
        {:else}
          {#if puntos.length <= 8}
            {#each shoelaceTerms as t}
              <p>
                {fmt(t.p.x, 3)} × {fmt(t.q.y, 3)} − {fmt(t.q.x, 3)} × {fmt(t.p.y, 3)} = {fmt(t.value, 3)}
              </p>
            {/each}
          {/if}
          <p>
            A = |Σ (xᵢ·yᵢ₊₁ − xᵢ₊₁·yᵢ)| / 2 = |{fmt(rPoly.shoelaceSum, 3)}| / 2 = {fmt(rPoly.area, 3)} {u}²
          </p>
        {/if}
        <p>
          {#if unidad === 'ft'}
            {fmt(r.area, 3)} ft² × {fmt(FT2_TO_M2, 8)} = {fmt(r.areaM2, 3)} m² · {fmt(r.areaM2, 3)} / {fmt(M2_PER_HECTARE, 0)}
            = {fmt(r.hectares, 5)} ha
          {:else}
            {fmt(r.areaM2, 3)} m² / {fmt(M2_PER_HECTARE, 0)} = {fmt(r.hectares, 5)} ha · {fmt(r.areaM2, 3)} m² / {fmt(FT2_TO_M2, 8)}
            = {fmt(r.areaFt2, 2)} ft²
          {/if}
        </p>
      </div>
    {/if}
  </div>

  <div class="mt-4 text-right">
    <button
      type="button"
      on:click={reset}
      class="text-sm text-black/55 dark:text-white/55 hover:text-[var(--primary)] transition"
    >
      Reiniciar valores
    </button>
  </div>
</div>
