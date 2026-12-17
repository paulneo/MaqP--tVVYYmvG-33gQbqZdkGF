<script lang="ts">
// Formulas and the ENERGY STAR chart live in src/lib/calculators/ac-btu.ts (covered by tests).
import {
  type AreaMode,
  type AreaUnit,
  BTU_PER_EXTRA_PERSON,
  btuForRoom,
  CHART_MAX_M2,
  CHART_MIN_M2,
  FT2_PER_M2,
  KITCHEN_BTU,
  PEOPLE_INCLUDED,
  REFERENCE_CEILING_M,
  type SunExposure,
  W_PER_BTU_H,
} from '../../lib/calculators/ac-btu'

let modo: AreaMode = 'area'
let superficie = 20
let unidad: AreaUnit = 'm2'
let largo = 5 // m
let ancho = 4 // m
let volumen = 50 // m³
let techo = 2.5 // m
let ajustarTecho = false
let sol: SunExposure = 'normal'
let personas = 2
let cocina = false

$: r = btuForRoom({
  mode: modo,
  area: superficie,
  areaUnit: unidad,
  length: largo,
  width: ancho,
  volume: volumen,
  ceiling: techo,
  adjustForCeiling: ajustarTecho,
  sun: sol,
  people: personas,
  kitchen: cocina,
})

const SOL_TEXTO: Record<SunExposure, string> = {
  normal: 'Sol normal: sin ajuste',
  shaded: 'Muy sombreada: − 10 %',
  sunny: 'Muy soleada: + 10 %',
}

const fmt = (n: number, decimals = 2) =>
  Number.isFinite(n)
    ? n.toLocaleString('es-AR', { maximumFractionDigits: decimals, minimumFractionDigits: 0 })
    : '—'

function reset() {
  modo = 'area'
  superficie = 20
  unidad = 'm2'
  largo = 5
  ancho = 4
  volumen = 50
  techo = 2.5
  ajustarTecho = false
  sol = 'normal'
  personas = 2
  cocina = false
}
</script>

<div class="calculadora-btu">
    <div class="mb-4" role="radiogroup" aria-label="Cómo conoce el tamaño de la habitación">
        <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
            Tamaño de la habitación
        </span>
        <div class="flex flex-wrap gap-4 text-sm text-black/75 dark:text-white/75">
            <label class="inline-flex items-center gap-2 cursor-pointer">
                <input type="radio" bind:group={modo} value="area" />
                Superficie (m² o ft²)
            </label>
            <label class="inline-flex items-center gap-2 cursor-pointer">
                <input type="radio" bind:group={modo} value="dimensions" />
                Largo × ancho
            </label>
            <label class="inline-flex items-center gap-2 cursor-pointer">
                <input type="radio" bind:group={modo} value="volume" />
                Volumen (m³)
            </label>
        </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        {#if modo === 'area'}
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Superficie a enfriar
                </span>
                <input type="number" bind:value={superficie} step="0.5" min="0" class="tool-input" />
                <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                    Área del piso de la habitación
                </span>
            </label>
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Unidad
                </span>
                <select bind:value={unidad} class="tool-input">
                    <option value="m2">Metros cuadrados (m²)</option>
                    <option value="ft2">Pies cuadrados (ft²)</option>
                </select>
            </label>
        {:else if modo === 'dimensions'}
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
        {:else}
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Volumen (m³)
                </span>
                <input type="number" bind:value={volumen} step="1" min="0" class="tool-input" />
                <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                    Se divide entre la altura para obtener la superficie del piso
                </span>
            </label>
        {/if}
        {#if modo === 'volume' || ajustarTecho}
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Altura del techo (m)
                </span>
                <input type="number" bind:value={techo} step="0.05" min="0" class="tool-input" />
                <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                    La tabla de ENERGY STAR supone {fmt(REFERENCE_CEILING_M, 2)} m (8 pies)
                </span>
            </label>
        {/if}
    </div>

    <div class="mb-4">
        <label class="inline-flex items-start gap-2 text-sm text-black/65 dark:text-white/65 cursor-pointer">
            <input type="checkbox" bind:checked={ajustarTecho} class="mt-1" />
            <span>
                Techo más alto que {fmt(REFERENCE_CEILING_M, 2)} m: aumentar la capacidad en proporción a la
                altura (aproximación propia, no es un ajuste de ENERGY STAR)
            </span>
        </label>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <label class="block">
            <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                Sol en la habitación
            </span>
            <select bind:value={sol} class="tool-input">
                <option value="normal">Normal</option>
                <option value="shaded">Muy sombreada (− 10 %)</option>
                <option value="sunny">Muy soleada (+ 10 %)</option>
            </select>
        </label>
        <label class="block">
            <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                Personas que la ocupan
            </span>
            <input type="number" bind:value={personas} step="1" min="0" class="tool-input" />
            <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                A partir de la tercera se suman {fmt(BTU_PER_EXTRA_PERSON, 0)} BTU/h por persona
            </span>
        </label>
    </div>

    <div class="mb-8">
        <label class="inline-flex items-center gap-2 text-sm text-black/65 dark:text-white/65 cursor-pointer">
            <input type="checkbox" bind:checked={cocina} />
            Es una cocina (+ {fmt(KITCHEN_BTU, 0)} BTU/h)
        </label>
    </div>

    <div class="tool-result-card">
        <p class="text-xs uppercase tracking-[0.18em] font-semibold text-[var(--primary)] mb-4">
            Resultado
        </p>

        {#if !r.valid}
            <p class="text-sm text-black/70 dark:text-white/70 leading-relaxed">{r.error}</p>
        {:else}
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                    <p class="text-sm text-black/55 dark:text-white/55 mb-1">Capacidad necesaria</p>
                    <p class="text-3xl md:text-4xl font-bold text-[var(--deep-text)] dark:text-white/95">
                        {fmt(r.totalBtu, 0)} <span class="text-xl md:text-2xl">BTU/h</span>
                    </p>
                    <p class="text-xs text-black/45 dark:text-white/45 mt-1">
                        Para {fmt(r.areaM2, 1)} m² ({fmt(r.areaFt2, 0)} ft²)
                    </p>
                </div>
                <div>
                    <p class="text-sm text-black/55 dark:text-white/55 mb-1">Minisplit comercial sugerido</p>
                    {#if r.minisplit !== null}
                        <p class="text-3xl md:text-4xl font-bold text-[var(--deep-text)] dark:text-white/95">
                            {fmt(r.minisplit, 0)} <span class="text-xl md:text-2xl">BTU/h</span>
                        </p>
                        <p class="text-xs text-black/45 dark:text-white/45 mt-1">
                            {fmt(r.minisplit / 12000, 2)} TR · el tamaño común igual o inmediatamente mayor
                        </p>
                    {:else}
                        <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">
                            Más de 36.000 BTU/h
                        </p>
                        <p class="text-xs text-black/45 dark:text-white/45 mt-1">
                            Supera el minisplit común más grande: considere dos equipos o un sistema central
                        </p>
                    {/if}
                </div>
            </div>

            <div class="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
                <div class="tool-result-metric">
                    <p class="text-xs text-black/55 dark:text-white/55 mb-1">Toneladas de refrigeración</p>
                    <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(r.tons, 2)}</p>
                    <p class="text-xs text-black/50 dark:text-white/50">TR (12.000 BTU/h = 1 TR)</p>
                </div>
                <div class="tool-result-metric">
                    <p class="text-xs text-black/55 dark:text-white/55 mb-1">Potencia térmica</p>
                    <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(r.kw, 2)}</p>
                    <p class="text-xs text-black/50 dark:text-white/50">kW de frío (no eléctricos)</p>
                </div>
                <div class="tool-result-metric">
                    <p class="text-xs text-black/55 dark:text-white/55 mb-1">Valor de la tabla</p>
                    <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(r.baseBtu, 0)}</p>
                    <p class="text-xs text-black/50 dark:text-white/50">BTU/h antes de ajustes</p>
                </div>
            </div>

            <p class="text-sm font-semibold text-black/70 dark:text-white/70 mb-2">Cómo se obtuvo</p>
            <ol class="list-decimal pl-5 space-y-1 text-sm text-black/65 dark:text-white/65 mb-6">
                <li>
                    {#if modo === 'dimensions'}
                        Superficie: {fmt(largo, 2)} × {fmt(ancho, 2)} = {fmt(r.areaM2, 2)} m² →
                        × {fmt(FT2_PER_M2, 4)} = {fmt(r.areaFt2, 1)} ft².
                    {:else if modo === 'volume'}
                        Superficie: {fmt(volumen, 2)} m³ ÷ {fmt(techo, 2)} m = {fmt(r.areaM2, 2)} m² →
                        × {fmt(FT2_PER_M2, 4)} = {fmt(r.areaFt2, 1)} ft².
                    {:else if unidad === 'ft2'}
                        Superficie: {fmt(r.areaFt2, 1)} ft² (÷ {fmt(FT2_PER_M2, 4)} = {fmt(r.areaM2, 2)} m²).
                    {:else}
                        Superficie: {fmt(r.areaM2, 2)} m² × {fmt(FT2_PER_M2, 4)} = {fmt(r.areaFt2, 1)} ft².
                    {/if}
                </li>
                {#if r.row}
                    <li>
                        Tabla ENERGY STAR, fila «{fmt(r.row.minFt2, 0)} hasta {fmt(r.row.maxFt2, 0)} ft²»:
                        <strong>{fmt(r.baseBtu, 0)} BTU/h</strong>.
                    </li>
                {/if}
                {#if r.ceilingFactor !== 1}
                    <li>
                        Techo de {fmt(techo, 2)} m (aproximación proporcional): × {fmt(techo, 2)} ÷
                        {fmt(REFERENCE_CEILING_M, 4)} = × {fmt(r.ceilingFactor, 3)} →
                        {fmt(r.baseBtu * r.ceilingFactor, 0)} BTU/h.
                    </li>
                {/if}
                <li>
                    {SOL_TEXTO[sol]}{#if r.sunFactor !== 1}{' '}→ {fmt(r.afterSunBtu, 0)} BTU/h{/if}.
                </li>
                <li>
                    {#if r.extraPeople > 0}
                        Personas: {fmt(personas, 0)} − {PEOPLE_INCLUDED} = {fmt(r.extraPeople, 0)} × {fmt(BTU_PER_EXTRA_PERSON, 0)}
                        = + {fmt(r.peopleBtu, 0)} BTU/h.
                    {:else}
                        Personas: {PEOPLE_INCLUDED} o menos, sin ajuste (la tabla ya considera dos).
                    {/if}
                </li>
                {#if r.kitchenBtu > 0}
                    <li>Cocina: + {fmt(r.kitchenBtu, 0)} BTU/h.</li>
                {/if}
                <li>
                    Total: <strong>{fmt(r.totalBtu, 0)} BTU/h</strong> → ÷ 12.000 = {fmt(r.tons, 2)} TR;
                    × {fmt(W_PER_BTU_H, 5)} = {fmt(r.kw * 1000, 0)} W = {fmt(r.kw, 2)} kW térmicos.
                </li>
            </ol>

            <p class="text-xs text-black/50 dark:text-white/50 leading-relaxed">
                Los porcentajes se aplican primero al valor de la tabla y después se suman las cargas
                fijas (personas y cocina). La tabla de ENERGY STAR no tiene un ajuste por clima: en zonas
                muy calurosas, como la costa o el norte de México, conviene confirmar el tamaño con un
                instalador. Un equipo sobredimensionado enfría a ráfagas y deshumidifica mal.
            </p>
        {/if}
    </div>

    <p class="text-[0.7rem] text-black/45 dark:text-white/45 mt-3">
        La tabla cubre de {fmt(CHART_MIN_M2, 1)} a {fmt(CHART_MAX_M2, 0)} m² (100 a 2.500 ft²).
    </p>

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
