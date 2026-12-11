<script lang="ts">
// Formulas live in src/lib/calculators/electrical-conductors.ts (covered by tests).
import {
  BRANCH_DROP_LIMIT,
  type CircuitSystem,
  type ConductorMaterial,
  computeVoltageDrop,
  type LoadMode,
  type SizeStandard,
  sizesFor,
  TOTAL_DROP_LIMIT,
} from '../../lib/calculators/electrical-conductors'

let sistema: CircuitSystem = 'single'
let tension = 127 // V
let modoCarga: LoadMode = 'current'
let corriente = 15 // A
let potencia = 1800
let unidadPotencia: 'W' | 'kW' = 'W'
let cosPhi = 1
let longitud = 25 // m, one way
let material: ConductorMaterial = 'copper'
let estandar: SizeStandard = 'awg'
let seccion = '12'
let temperatura = 75 // °C

$: secciones = sizesFor(estandar, material)
$: if (!secciones.some((s) => s.id === seccion)) {
  const preferida = estandar === 'awg' ? '12' : '2.5'
  seccion = (secciones.find((s) => s.id === preferida) ?? secciones[0]).id
}
$: r = computeVoltageDrop({
  system: sistema,
  voltage: tension,
  loadMode: modoCarga,
  current: corriente,
  power: unidadPotencia === 'kW' ? potencia * 1000 : potencia,
  powerFactor: cosPhi,
  lengthM: longitud,
  material,
  standard: estandar,
  sizeId: seccion,
  temperature: temperatura,
})

const ESTADO = {
  ok: {
    texto: `Cumple el ${BRANCH_DROP_LIMIT} % recomendado para un circuito derivado`,
    clase: 'bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 border-emerald-500/30',
  },
  warn: {
    texto: `Supera el ${BRANCH_DROP_LIMIT} % de un circuito derivado, pero queda dentro del ${TOTAL_DROP_LIMIT} % total (alimentador + derivado)`,
    clase: 'bg-amber-500/10 text-amber-800 dark:text-amber-300 border-amber-500/30',
  },
  fail: {
    texto: `Supera el ${TOTAL_DROP_LIMIT} % total recomendado: aumente la sección o acorte el recorrido`,
    clase: 'bg-red-500/10 text-red-800 dark:text-red-300 border-red-500/30',
  },
}

const fmt = (n: number, decimals = 2) =>
  Number.isFinite(n)
    ? n.toLocaleString('es-AR', { maximumFractionDigits: decimals, minimumFractionDigits: 0 })
    : '—'

function reset() {
  sistema = 'single'
  tension = 127
  modoCarga = 'current'
  corriente = 15
  potencia = 1800
  unidadPotencia = 'W'
  cosPhi = 1
  longitud = 25
  material = 'copper'
  estandar = 'awg'
  seccion = '12'
  temperatura = 75
}
</script>

<div class="caida-tension-cable">
    <div class="mb-4" role="radiogroup" aria-label="Tipo de sistema">
        <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
            Sistema
        </span>
        <div class="flex flex-wrap gap-4 text-sm text-black/75 dark:text-white/75">
            <label class="inline-flex items-center gap-2 cursor-pointer">
                <input type="radio" bind:group={sistema} value="single" />
                Monofásico (2 hilos)
            </label>
            <label class="inline-flex items-center gap-2 cursor-pointer">
                <input type="radio" bind:group={sistema} value="three" />
                Trifásico (3 o 4 hilos)
            </label>
            <label class="inline-flex items-center gap-2 cursor-pointer">
                <input type="radio" bind:group={sistema} value="dc" />
                Corriente continua (CC)
            </label>
        </div>
    </div>

    <div class="mb-4" role="radiogroup" aria-label="Dato de la carga">
        <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
            Qué conoce de la carga
        </span>
        <div class="flex flex-wrap gap-4 text-sm text-black/75 dark:text-white/75">
            <label class="inline-flex items-center gap-2 cursor-pointer">
                <input type="radio" bind:group={modoCarga} value="current" />
                La corriente (A)
            </label>
            <label class="inline-flex items-center gap-2 cursor-pointer">
                <input type="radio" bind:group={modoCarga} value="power" />
                La potencia (W o kW)
            </label>
        </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <label class="block">
            <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                Tensión de la fuente (V)
            </span>
            <input type="number" bind:value={tension} step="1" min="0" class="tool-input" />
            <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                {#if sistema === 'three'}
                    Tensión entre fases (220, 380, 440, 480 V…)
                {:else if sistema === 'single'}
                    Tensión entre los dos conductores (127, 220, 240 V…)
                {:else}
                    Tensión de la batería o fuente (12, 24, 48 V…)
                {/if}
            </span>
        </label>
        {#if modoCarga === 'current'}
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Corriente de la carga (A)
                </span>
                <input type="number" bind:value={corriente} step="0.5" min="0" class="tool-input" />
                <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                    Corriente por fase de la placa o medida con pinza
                </span>
            </label>
        {:else}
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Potencia activa
                </span>
                <div class="flex gap-2">
                    <input type="number" bind:value={potencia} step="any" min="0" class="tool-input" />
                    <select bind:value={unidadPotencia} class="tool-input max-w-[6rem]" aria-label="Unidad de potencia">
                        <option value="W">W</option>
                        <option value="kW">kW</option>
                    </select>
                </div>
                <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                    Potencia eléctrica que consume la carga (no la del eje de un motor)
                </span>
            </label>
        {/if}
        <label class="block">
            <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                Factor de potencia (cos φ)
            </span>
            <input
                type="number"
                bind:value={cosPhi}
                step="0.01"
                min="0"
                max="1"
                disabled={sistema === 'dc'}
                class="tool-input disabled:opacity-50"
            />
            <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                {#if sistema === 'dc'}
                    No aplica en corriente continua
                {:else}
                    1 para resistencias e iluminación incandescente; 0,8–0,9 para motores
                {/if}
            </span>
        </label>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <label class="block">
            <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                Longitud del circuito (m)
            </span>
            <input type="number" bind:value={longitud} step="1" min="0" class="tool-input" />
            <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                Distancia de ida, de la fuente a la carga (no la suma de ida y vuelta)
            </span>
        </label>
        <label class="block">
            <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                Material del conductor
            </span>
            <select bind:value={material} class="tool-input">
                <option value="copper">Cobre</option>
                <option value="aluminum">Aluminio</option>
            </select>
        </label>
        <label class="block">
            <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                Temperatura del conductor
            </span>
            <select bind:value={temperatura} class="tool-input">
                <option value={20}>20 °C (cable frío, valor de catálogo)</option>
                <option value={70}>70 °C (PVC a plena carga)</option>
                <option value={75}>75 °C (THW, THWN a plena carga)</option>
                <option value={90}>90 °C (THHN, XLPE a plena carga)</option>
            </select>
        </label>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <label class="block">
            <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                Sistema de calibres
            </span>
            <select bind:value={estandar} class="tool-input">
                <option value="awg">AWG / kcmil (México, EE. UU., Colombia, Centroamérica)</option>
                <option value="metric">mm² (Perú, Chile, Argentina, España)</option>
            </select>
        </label>
        <label class="block">
            <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                Calibre o sección
            </span>
            <select bind:value={seccion} class="tool-input">
                {#each secciones as s (s.id)}
                    <option value={s.id}>{s.label}{estandar === 'awg' ? ` (${fmt(s.areaMm2, 2)} mm²)` : ''}</option>
                {/each}
            </select>
        </label>
    </div>

    <div class="tool-result-card">
        <p class="text-xs uppercase tracking-[0.18em] font-semibold text-[var(--primary)] mb-4">
            Resultado
        </p>

        {#if !r.valid}
            <p class="text-sm text-black/70 dark:text-white/70 leading-relaxed">{r.error}</p>
        {:else}
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                <div>
                    <p class="text-sm text-black/55 dark:text-white/55 mb-1">Caída de tensión</p>
                    <p class="text-3xl md:text-4xl font-bold text-[var(--deep-text)] dark:text-white/95">
                        {fmt(r.voltageDrop, 2)} <span class="text-xl md:text-2xl">V</span>
                    </p>
                    <p class="text-xs text-black/45 dark:text-white/45 mt-1">
                        {fmt(r.dropPercent, 2)} % de {fmt(tension, 0)} V
                    </p>
                </div>
                <div>
                    <p class="text-sm text-black/55 dark:text-white/55 mb-1">Tensión en la carga</p>
                    <p class="text-3xl md:text-4xl font-bold text-[var(--deep-text)] dark:text-white/95">
                        {fmt(r.loadVoltage, 1)} <span class="text-xl md:text-2xl">V</span>
                    </p>
                    <p class="text-xs text-black/45 dark:text-white/45 mt-1">
                        Con la carga funcionando a la corriente indicada
                    </p>
                </div>
            </div>

            <p class="text-sm font-semibold mb-6 px-3 py-2 rounded-lg border {ESTADO[r.status].clase}">
                {ESTADO[r.status].texto}.
            </p>

            <div class="mb-2 text-sm font-semibold text-black/70 dark:text-white/70 uppercase tracking-wide text-[0.72rem]">
                Detalle
            </div>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                <div class="tool-result-metric">
                    <p class="text-xs text-black/55 dark:text-white/55 mb-1">Corriente</p>
                    <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(r.current, 2)}</p>
                    <p class="text-xs text-black/50 dark:text-white/50">A {sistema === 'three' ? 'por fase' : ''}</p>
                </div>
                <div class="tool-result-metric">
                    <p class="text-xs text-black/55 dark:text-white/55 mb-1">Resistencia</p>
                    <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(r.resistancePerKm, 3)}</p>
                    <p class="text-xs text-black/50 dark:text-white/50">Ω/km por conductor a {temperatura} °C</p>
                </div>
                <div class="tool-result-metric">
                    <p class="text-xs text-black/55 dark:text-white/55 mb-1">Sección</p>
                    <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(r.areaMm2, 2)}</p>
                    <p class="text-xs text-black/50 dark:text-white/50">mm²</p>
                </div>
                <div class="tool-result-metric">
                    <p class="text-xs text-black/55 dark:text-white/55 mb-1">Pérdida en el cable</p>
                    <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(r.powerLoss, 1)}</p>
                    <p class="text-xs text-black/50 dark:text-white/50">W disipados como calor</p>
                </div>
            </div>

            {#if r.reactanceWarning}
                <p class="text-xs text-amber-800 dark:text-amber-300 leading-relaxed mb-3">
                    Con secciones de 50 mm² (1/0 AWG) o mayores la reactancia del cable ya pesa en corriente
                    alterna y este cálculo, que la desprecia, puede quedar corto. Verifique con la fórmula
                    completa (R cos φ + X sen φ) y la reactancia del catálogo del fabricante.
                </p>
            {/if}
            <p class="text-xs text-black/50 dark:text-white/50 leading-relaxed">
                Fórmula simplificada resistiva: no incluye la reactancia del cable ni la caída en el
                alimentador aguas arriba. La resistencia usa la resistividad del {material === 'copper'
                    ? 'cobre (0,017241 Ω·mm²/m a 20 °C)'
                    : 'aluminio (0,0282 Ω·mm²/m a 20 °C)'} y la sección nominal. Valores referenciales: el
                código eléctrico de su país prevalece.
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
