<script lang="ts">
// Formulas live in src/lib/calculators/tiles.ts (covered by tests).
import {
  ADHESIVE_TYPICAL_RANGE,
  computeTiles,
  DEFAULT_ADHESIVE_BAG_KG,
  DEFAULT_ADHESIVE_KG_M2,
  DEFAULT_GROUT_BAG_KG,
  DEFAULT_GROUT_DENSITY,
  floorArea,
  GROUT_DENSITY_RANGE,
  type Layout,
  TILE_PRESETS,
  WASTE_TYPICAL,
  wallArea,
} from '../../lib/calculators/tiles'

type Mode = 'floor' | 'wall'
type FloorInput = 'dims' | 'direct'
type WallInput = 'perimeter' | 'walls'
type Muro = { id: number; largo: number }
type Abertura = { id: number; nombre: string; ancho: number; alto: number; cantidad: number }

const PRESET_KEYS = TILE_PRESETS.map((p) => `${p.lengthCm}x${p.widthCm}`)
const LAYOUT_LABEL: Record<Layout, string> = {
  straight: 'Recto (a hueso o junta corrida)',
  diagonal: 'Diagonal (a 45°)',
  herringbone: 'Espiga o petatillo',
}

const murosDefault = (): Muro[] => [
  { id: 1, largo: 2 },
  { id: 2, largo: 1.5 },
  { id: 3, largo: 2 },
  { id: 4, largo: 1.5 },
]
const aberturasDefault = (): Abertura[] => [
  { id: 1, nombre: 'Puerta', ancho: 0.7, alto: 2, cantidad: 1 },
  { id: 2, nombre: 'Ventana', ancho: 0.6, alto: 0.6, cantidad: 1 },
]

let modo: Mode = 'floor'

// Piso
let tipoPiso: FloorInput = 'dims'
let largo = 4 // m
let ancho = 5 // m
let m2Directo = 20 // m²

// Pared
let tipoMuro: WallInput = 'perimeter'
let perimetro = 7 // m
let muros: Muro[] = murosDefault()
let altura = 2.4 // m
let aberturas: Abertura[] = aberturasDefault()
let nextId = 10

// Pieza y colocación
let preset = '60x60'
let largoPieza = 60 // cm (custom)
let anchoPieza = 60 // cm (custom)
let junta = 3 // mm
let profundidad = 10 // mm
let acomodo: Layout = 'straight'
let desperdicio = WASTE_TYPICAL.straight // %
let cajaM2 = 1.44 // m²

// Adhesivo y boquilla
let adhesivo = DEFAULT_ADHESIVE_KG_M2 // kg/m²
let sacoAdhesivo = DEFAULT_ADHESIVE_BAG_KG // kg
let densidad = DEFAULT_GROUT_DENSITY // kg/dm³
let bolsaBoquilla = DEFAULT_GROUT_BAG_KG // kg

$: [pl, pw] =
  preset === 'custom' ? [largoPieza, anchoPieza] : preset.split('x').map((v) => Number(v))

$: rPiso =
  tipoPiso === 'dims'
    ? floorArea({ length: largo, width: ancho })
    : Number.isFinite(m2Directo) && m2Directo > 0
      ? { valid: true, area: m2Directo, error: undefined }
      : { valid: false, area: Number.NaN, error: 'Ingrese una superficie mayor que cero.' }

$: rMuro = wallArea({
  lengths: tipoMuro === 'perimeter' ? [perimetro] : muros.map((m) => m.largo),
  height: altura,
  openings: aberturas.map((a) => ({ width: a.ancho, height: a.alto, count: a.cantidad })),
})

$: rArea = modo === 'floor' ? rPiso : rMuro

$: r = computeTiles({
  area: rArea.valid ? rArea.area : Number.NaN,
  tileLengthCm: pl,
  tileWidthCm: pw,
  jointMm: junta,
  depthMm: profundidad,
  wastePercent: desperdicio,
  boxM2: cajaM2,
  adhesiveKgPerM2: adhesivo,
  adhesiveBagKg: sacoAdhesivo,
  groutDensity: densidad,
  groutBagKg: bolsaBoquilla,
})

$: errorMsg = !rArea.valid ? rArea.error : r.error

// Box label m² rarely matches an exact number of pieces when the label is rounded or the
// size does not match the selected tile; flag it softly.
$: cajaNoCuadra = r.valid && Math.abs(r.piecesPerBox - Math.round(r.piecesPerBox)) > 0.1

const plural = (n: number, one: string, many: string) => (n === 1 ? one : many)

const fmt = (n: number, decimals = 2) =>
  Number.isFinite(n)
    ? n.toLocaleString('es-AR', { maximumFractionDigits: decimals, minimumFractionDigits: 0 })
    : '—'

function cambiarAcomodo() {
  desperdicio = WASTE_TYPICAL[acomodo]
}

function agregarMuro() {
  muros = [...muros, { id: nextId++, largo: 2 }]
}

function quitarMuro(id: number) {
  if (muros.length > 1) muros = muros.filter((m) => m.id !== id)
}

function agregarAbertura() {
  aberturas = [...aberturas, { id: nextId++, nombre: 'Abertura', ancho: 0.6, alto: 1, cantidad: 1 }]
}

function quitarAbertura(id: number) {
  aberturas = aberturas.filter((a) => a.id !== id)
}

function reset() {
  modo = 'floor'
  tipoPiso = 'dims'
  largo = 4
  ancho = 5
  m2Directo = 20
  tipoMuro = 'perimeter'
  perimetro = 7
  muros = murosDefault()
  altura = 2.4
  aberturas = aberturasDefault()
  preset = '60x60'
  largoPieza = 60
  anchoPieza = 60
  junta = 3
  profundidad = 10
  acomodo = 'straight'
  desperdicio = WASTE_TYPICAL.straight
  cajaM2 = 1.44
  adhesivo = DEFAULT_ADHESIVE_KG_M2
  sacoAdhesivo = DEFAULT_ADHESIVE_BAG_KG
  densidad = DEFAULT_GROUT_DENSITY
  bolsaBoquilla = DEFAULT_GROUT_BAG_KG
}
</script>

<div class="calculadora-azulejos">
  <div class="mb-4" role="radiogroup" aria-label="Superficie a revestir">
    <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
      Qué va a revestir
    </span>
    <div class="flex flex-wrap gap-4 text-sm text-black/75 dark:text-white/75">
      <label class="inline-flex items-center gap-2 cursor-pointer">
        <input type="radio" bind:group={modo} value="floor" />
        Piso
      </label>
      <label class="inline-flex items-center gap-2 cursor-pointer">
        <input type="radio" bind:group={modo} value="wall" />
        Pared o muro (baño, cocina, fachada)
      </label>
    </div>
  </div>

  {#if modo === 'floor'}
    <div class="mb-4" role="radiogroup" aria-label="Cómo indica la superficie del piso">
      <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
        Superficie del piso
      </span>
      <div class="flex flex-wrap gap-4 text-sm text-black/75 dark:text-white/75">
        <label class="inline-flex items-center gap-2 cursor-pointer">
          <input type="radio" bind:group={tipoPiso} value="dims" />
          Largo × ancho
        </label>
        <label class="inline-flex items-center gap-2 cursor-pointer">
          <input type="radio" bind:group={tipoPiso} value="direct" />
          Ya conozco los m²
        </label>
      </div>
    </div>
    {#if tipoPiso === 'dims'}
      <div class="grid grid-cols-2 gap-4 mb-6">
        <label class="block">
          <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
            Largo (m)
          </span>
          <input type="number" bind:value={largo} step="0.1" min="0" class="tool-input" />
        </label>
        <label class="block">
          <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
            Ancho (m)
          </span>
          <input type="number" bind:value={ancho} step="0.1" min="0" class="tool-input" />
        </label>
      </div>
      <p class="text-[0.65rem] text-black/45 dark:text-white/45 -mt-4 mb-6">
        Si el cuarto tiene forma de L, divídalo en rectángulos, sume los m² y use «Ya conozco los m²».
      </p>
    {:else}
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <label class="block">
          <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
            Superficie (m²)
          </span>
          <input type="number" bind:value={m2Directo} step="0.5" min="0" class="tool-input" />
        </label>
      </div>
    {/if}
  {:else}
    <div class="mb-4" role="radiogroup" aria-label="Cómo indica los muros">
      <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
        Largo de los muros
      </span>
      <div class="flex flex-wrap gap-4 text-sm text-black/75 dark:text-white/75">
        <label class="inline-flex items-center gap-2 cursor-pointer">
          <input type="radio" bind:group={tipoMuro} value="perimeter" />
          Perímetro del cuarto
        </label>
        <label class="inline-flex items-center gap-2 cursor-pointer">
          <input type="radio" bind:group={tipoMuro} value="walls" />
          Muro por muro
        </label>
      </div>
    </div>
    <div class="grid grid-cols-2 gap-4 mb-4">
      {#if tipoMuro === 'perimeter'}
        <label class="block">
          <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
            Perímetro (m)
          </span>
          <input type="number" bind:value={perimetro} step="0.1" min="0" class="tool-input" />
          <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
            Suma de los cuatro lados: 2 × (largo + ancho)
          </span>
        </label>
      {/if}
      <label class="block">
        <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
          Altura a revestir (m)
        </span>
        <input type="number" bind:value={altura} step="0.1" min="0" class="tool-input" />
        <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
          Hasta el techo o hasta donde llegará el azulejo
        </span>
      </label>
    </div>
    {#if tipoMuro === 'walls'}
      <div class="mb-4">
        <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
          Largo de cada muro (m)
        </span>
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {#each muros as muro, i (muro.id)}
            <div class="flex items-center gap-1">
              <input
                type="number"
                bind:value={muro.largo}
                step="0.1"
                min="0"
                class="tool-input min-w-0"
                aria-label={`Largo del muro ${i + 1} (m)`}
              />
              <button
                type="button"
                on:click={() => quitarMuro(muro.id)}
                disabled={muros.length < 2}
                class="px-2 text-black/45 dark:text-white/45 hover:text-[var(--primary)] disabled:opacity-30"
                aria-label={`Quitar muro ${i + 1}`}
              >
                ×
              </button>
            </div>
          {/each}
        </div>
        <button type="button" on:click={agregarMuro} class="mt-2 text-sm text-[var(--primary)]">
          + Agregar muro
        </button>
      </div>
    {/if}
    <div class="mb-6">
      <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
        Puertas y ventanas a descontar
      </span>
      {#if aberturas.length > 0}
        <div class="grid grid-cols-[1fr_1fr_1fr_auto] gap-2 text-[0.65rem] text-black/45 dark:text-white/45 mb-1">
          <span>Ancho (m)</span>
          <span>Alto (m)</span>
          <span>Cantidad</span>
          <span class="w-6"></span>
        </div>
      {/if}
      {#each aberturas as ab (ab.id)}
        <div class="grid grid-cols-[1fr_1fr_1fr_auto] gap-2 mb-2 items-center">
          <input
            type="number"
            bind:value={ab.ancho}
            step="0.05"
            min="0"
            class="tool-input min-w-0"
            aria-label={`${ab.nombre}: ancho (m)`}
          />
          <input
            type="number"
            bind:value={ab.alto}
            step="0.05"
            min="0"
            class="tool-input min-w-0"
            aria-label={`${ab.nombre}: alto (m)`}
          />
          <input
            type="number"
            bind:value={ab.cantidad}
            step="1"
            min="0"
            class="tool-input min-w-0"
            aria-label={`${ab.nombre}: cantidad`}
          />
          <button
            type="button"
            on:click={() => quitarAbertura(ab.id)}
            class="w-6 text-black/45 dark:text-white/45 hover:text-[var(--primary)]"
            aria-label={`Quitar ${ab.nombre.toLowerCase()}`}
          >
            ×
          </button>
        </div>
      {/each}
      <button type="button" on:click={agregarAbertura} class="text-sm text-[var(--primary)]">
        + Agregar puerta o ventana
      </button>
    </div>
  {/if}

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
    <label class="block">
      <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
        Medida de la pieza (cm)
      </span>
      <select bind:value={preset} class="tool-input">
        {#each PRESET_KEYS as key}
          <option value={key}>{key.replace('x', ' × ')} cm</option>
        {/each}
        <option value="custom">Otra medida</option>
      </select>
    </label>
    {#if preset === 'custom'}
      <div class="grid grid-cols-2 gap-4">
        <label class="block">
          <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
            Largo (cm)
          </span>
          <input type="number" bind:value={largoPieza} step="1" min="0" class="tool-input" />
        </label>
        <label class="block">
          <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
            Ancho (cm)
          </span>
          <input type="number" bind:value={anchoPieza} step="1" min="0" class="tool-input" />
        </label>
      </div>
    {/if}
    <label class="block">
      <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
        m² por caja
      </span>
      <input type="number" bind:value={cajaM2} step="0.01" min="0" class="tool-input" />
      <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
        Viene impreso en la caja. Si solo trae piezas: piezas × largo × ancho (m)
      </span>
    </label>
    <label class="block">
      <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
        Acomodo
      </span>
      <select bind:value={acomodo} on:change={cambiarAcomodo} class="tool-input">
        <option value="straight">{LAYOUT_LABEL.straight}</option>
        <option value="diagonal">{LAYOUT_LABEL.diagonal}</option>
        <option value="herringbone">{LAYOUT_LABEL.herringbone}</option>
      </select>
    </label>
    <label class="block">
      <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
        Desperdicio (%)
      </span>
      <input type="number" bind:value={desperdicio} step="1" min="0" max="100" class="tool-input" />
      <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
        Valor típico de obra: {WASTE_TYPICAL.straight} % recto, {WASTE_TYPICAL.diagonal} % diagonal o
        espiga. No es una norma; súbalo en cuartos con muchos recortes
      </span>
    </label>
    <label class="block">
      <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
        Ancho de junta (mm)
      </span>
      <input type="number" bind:value={junta} step="0.5" min="0" class="tool-input" />
      <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
        La que indique el fabricante de la pieza (rectificada: junta mínima)
      </span>
    </label>
  </div>

  <details class="mb-8 rounded-lg border border-black/[0.06] dark:border-white/[0.08] p-3">
    <summary class="cursor-pointer text-sm font-semibold text-black/70 dark:text-white/70">
      Adhesivo y boquilla (rendimientos editables)
    </summary>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
      <label class="block">
        <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
          Adhesivo (kg/m²)
        </span>
        <input type="number" bind:value={adhesivo} step="0.5" min="0" class="tool-input" />
        <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
          Tómelo de la ficha técnica del pegazulejo. Rango típico {ADHESIVE_TYPICAL_RANGE.min} a
          {ADHESIVE_TYPICAL_RANGE.max} kg/m²: más con llana de diente grande y piezas grandes
        </span>
      </label>
      <label class="block">
        <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
          Saco de adhesivo (kg)
        </span>
        <input type="number" bind:value={sacoAdhesivo} step="1" min="0" class="tool-input" />
      </label>
      <label class="block">
        <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
          Profundidad de junta (mm)
        </span>
        <input type="number" bind:value={profundidad} step="0.5" min="0" class="tool-input" />
        <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
          Normalmente el espesor de la pieza
        </span>
      </label>
      <label class="block">
        <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
          Densidad de la boquilla (kg/dm³)
        </span>
        <input type="number" bind:value={densidad} step="0.05" min="0" class="tool-input" />
        <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
          Entre {fmt(GROUT_DENSITY_RANGE.min, 1)} y {fmt(GROUT_DENSITY_RANGE.max, 1)} en boquillas cementosas
        </span>
      </label>
      <label class="block">
        <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
          Bolsa de boquilla (kg)
        </span>
        <input type="number" bind:value={bolsaBoquilla} step="1" min="0" class="tool-input" />
      </label>
    </div>
  </details>

  <div class="tool-result-card">
    <p class="text-xs uppercase tracking-[0.18em] font-semibold text-[var(--primary)] mb-4">
      Resultado
    </p>

    {#if errorMsg || !r.valid}
      <p class="text-sm text-black/70 dark:text-white/70 leading-relaxed">{errorMsg}</p>
    {:else}
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <p class="text-sm text-black/55 dark:text-white/55 mb-1">Cajas a comprar</p>
          <p class="text-3xl md:text-4xl font-bold text-[var(--deep-text)] dark:text-white/95">
            {r.boxes} <span class="text-xl md:text-2xl">{plural(r.boxes, 'caja', 'cajas')}</span>
          </p>
          <p class="text-xs text-black/45 dark:text-white/45 mt-1">
            {fmt(r.m2ToBuy, 2)} m² comprados ({fmt(cajaM2, 2)} m² por caja)
          </p>
        </div>
        <div>
          <p class="text-sm text-black/55 dark:text-white/55 mb-1">Piezas necesarias</p>
          <p class="text-3xl md:text-4xl font-bold text-[var(--deep-text)] dark:text-white/95">
            {r.pieces} <span class="text-xl md:text-2xl">{plural(r.pieces, 'pieza', 'piezas')}</span>
          </p>
          <p class="text-xs text-black/45 dark:text-white/45 mt-1">
            De {fmt(pl, 1)} × {fmt(pw, 1)} cm, con {fmt(desperdicio, 1)} % de desperdicio
          </p>
        </div>
      </div>

      <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        <div class="tool-result-metric">
          <p class="text-xs text-black/55 dark:text-white/55 mb-1">Superficie neta</p>
          <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(r.area, 2)}</p>
          <p class="text-xs text-black/50 dark:text-white/50">m²</p>
        </div>
        <div class="tool-result-metric">
          <p class="text-xs text-black/55 dark:text-white/55 mb-1">Con desperdicio</p>
          <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(r.areaWithWaste, 2)}</p>
          <p class="text-xs text-black/50 dark:text-white/50">m²</p>
        </div>
        <div class="tool-result-metric">
          <p class="text-xs text-black/55 dark:text-white/55 mb-1">Adhesivo</p>
          <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{r.adhesiveBags}</p>
          <p class="text-xs text-black/50 dark:text-white/50">
            {plural(r.adhesiveBags, 'saco', 'sacos')} de {fmt(sacoAdhesivo, 1)} kg ({fmt(r.adhesiveKg, 1)} kg)
          </p>
        </div>
        <div class="tool-result-metric">
          <p class="text-xs text-black/55 dark:text-white/55 mb-1">Boquilla</p>
          <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{r.groutBags}</p>
          <p class="text-xs text-black/50 dark:text-white/50">
            {plural(r.groutBags, 'bolsa', 'bolsas')} de {fmt(bolsaBoquilla, 1)} kg ({fmt(r.groutKg, 2)} kg)
          </p>
        </div>
      </div>

      <div class="text-xs text-black/55 dark:text-white/55 leading-relaxed space-y-1 mb-4 font-mono break-words">
        {#if modo === 'wall' && rMuro.valid}
          <p>
            Muro: {fmt(rMuro.gross, 2)} m² − {fmt(rMuro.openingsArea, 2)} m² de puertas y ventanas =
            {fmt(rMuro.area, 2)} m²
          </p>
        {:else if modo === 'floor' && tipoPiso === 'dims'}
          <p>Piso: {fmt(largo, 2)} × {fmt(ancho, 2)} = {fmt(r.area, 2)} m²</p>
        {/if}
        <p>
          Con desperdicio: {fmt(r.area, 2)} × {fmt(1 + desperdicio / 100, 2)} = {fmt(r.areaWithWaste, 2)} m²
        </p>
        <p>
          Piezas: {fmt(r.areaWithWaste, 2)} ÷ ({fmt(pl / 100, 2)} × {fmt(pw / 100, 2)}) =
          {fmt(r.areaWithWaste, 2)} ÷ {fmt(r.tileAreaM2, 4)} = {fmt(r.piecesExact, 2)} → {r.pieces}
        </p>
        <p>
          Cajas: {fmt(r.areaWithWaste, 2)} ÷ {fmt(cajaM2, 2)} = {fmt(r.areaWithWaste / cajaM2, 2)} →
          {r.boxes}
        </p>
        <p>
          Adhesivo: {fmt(r.area, 2)} m² × {fmt(adhesivo, 2)} kg/m² = {fmt(r.adhesiveKg, 1)} kg ÷
          {fmt(sacoAdhesivo, 1)} = {fmt(r.adhesiveKg / sacoAdhesivo, 2)} → {r.adhesiveBags} {plural(r.adhesiveBags, 'saco', 'sacos')}
        </p>
        <p>
          Boquilla: ({fmt(pl * 10, 0)} + {fmt(pw * 10, 0)}) ÷ ({fmt(pl * 10, 0)} × {fmt(pw * 10, 0)}) ×
          {fmt(junta, 1)} × {fmt(profundidad, 1)} × {fmt(densidad, 2)} = {fmt(r.groutKgPerM2, 3)} kg/m² ×
          {fmt(r.area, 2)} m² = {fmt(r.groutKg, 2)} kg → {r.groutBags} {plural(r.groutBags, 'bolsa', 'bolsas')}
        </p>
      </div>

      <p class="text-xs text-black/50 dark:text-white/50 leading-relaxed">
        Las piezas se cuentan por área (superficie ÷ área de una pieza), sin restar las juntas, lo que
        deja un pequeño margen a favor. Una caja trae unas {fmt(r.piecesPerBox, 1)} piezas de esta medida.
        {#if cajaNoCuadra}
          <strong>
            Revise la etiqueta: los m² por caja no corresponden a un número entero de piezas de
            {fmt(pl, 1)} × {fmt(pw, 1)} cm.
          </strong>
        {/if}
        Adhesivo y boquilla se calculan sobre la superficie neta, con los rendimientos que usted indicó.
      </p>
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
