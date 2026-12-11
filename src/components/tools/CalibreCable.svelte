<script lang="ts">
// Formulas and tables live in src/lib/calculators/electrical-conductors.ts (covered by tests).
import {
  type CircuitSystem,
  type ConductorMaterial,
  metricSectionAtLeast,
  type SizeStandard,
  selectConductor,
} from '../../lib/calculators/electrical-conductors'

let sistema: CircuitSystem = 'single'
let tension = 127 // V
let corriente = 20 // A
let cosPhi = 1
let longitud = 30 // m, one way
let material: ConductorMaterial = 'copper'
let estandar: SizeStandard = 'awg'
let temperatura = 75 // °C: AWG ampacity column, or metric insulation
let caidaMax = 3 // %

$: temperaturas = estandar === 'awg' ? [60, 75, 90] : [70, 90]
$: if (!temperaturas.includes(temperatura)) temperatura = estandar === 'awg' ? 75 : 70

$: r = selectConductor({
  system: sistema,
  voltage: tension,
  current: corriente,
  powerFactor: cosPhi,
  lengthM: longitud,
  material,
  standard: estandar,
  insulationTemperature: temperatura,
  maxDropPercent: caidaMax,
})
$: desde = Math.max(0, r.selectedIndex - 1)
$: filas = r.selectedIndex >= 0 ? r.rows.slice(desde, r.selectedIndex + 4) : []
$: equivalenteMetrico =
  r.selected && estandar === 'awg' ? metricSectionAtLeast(r.selected.size.areaMm2) : null

const ETIQUETA_TEMPERATURA: Record<number, string> = {
  60: '60 °C (TW, UF)',
  70: '70 °C (PVC)',
  75: '75 °C (THW, THWN, THHW)',
  90: '90 °C (THHN, XHHW-2, XLPE)',
}

const fmt = (n: number, decimals = 2) =>
  Number.isFinite(n)
    ? n.toLocaleString('es-AR', { maximumFractionDigits: decimals, minimumFractionDigits: 0 })
    : '—'

function reset() {
  sistema = 'single'
  tension = 127
  corriente = 20
  cosPhi = 1
  longitud = 30
  material = 'copper'
  estandar = 'awg'
  temperatura = 75
  caidaMax = 3
}
</script>

<div class="calibre-cable">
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

    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <label class="block">
            <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                Corriente (A)
            </span>
            <input type="number" bind:value={corriente} step="0.5" min="0" class="tool-input" />
            <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                Carga continua (3 h o más): ingrese la corriente × 1,25
            </span>
        </label>
        <label class="block">
            <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                Longitud del circuito (m)
            </span>
            <input type="number" bind:value={longitud} step="1" min="0" class="tool-input" />
            <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                Distancia de ida, de la fuente a la carga
            </span>
        </label>
        <label class="block">
            <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                Tensión (V)
            </span>
            <input type="number" bind:value={tension} step="1" min="0" class="tool-input" />
            <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                {sistema === 'three' ? 'Tensión entre fases' : 'Tensión entre los dos conductores'}
            </span>
        </label>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <label class="block">
            <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                Caída de tensión admisible (%)
            </span>
            <input type="number" bind:value={caidaMax} step="0.5" min="0" max="20" class="tool-input" />
            <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                Recomendación usual: 3 % en un circuito derivado, 5 % en total
            </span>
        </label>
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
                {sistema === 'dc' ? 'No aplica en corriente continua' : '1 si no lo conoce (resultado del lado seguro)'}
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
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <label class="block">
            <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                Sistema de calibres
            </span>
            <select bind:value={estandar} class="tool-input">
                <option value="awg">AWG / kcmil, con ampacidad NEC (México, EE. UU.)</option>
                <option value="metric">mm², solo por caída de tensión (Perú, Chile, España…)</option>
            </select>
        </label>
        <label class="block">
            <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                Temperatura del aislamiento
            </span>
            <select bind:value={temperatura} class="tool-input">
                {#each temperaturas as t (t)}
                    <option value={t}>{ETIQUETA_TEMPERATURA[t]}</option>
                {/each}
            </select>
            <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                {estandar === 'awg'
                    ? 'Columna de la tabla; la limita la temperatura de los bornes (NEC 110.14(C))'
                    : 'Se usa para la resistencia del conductor a plena carga'}
            </span>
        </label>
    </div>

    <div class="tool-result-card">
        <p class="text-xs uppercase tracking-[0.18em] font-semibold text-[var(--primary)] mb-4">
            Resultado
        </p>

        {#if !r.valid}
            <p class="text-sm text-black/70 dark:text-white/70 leading-relaxed">{r.error}</p>
        {:else if !r.selected}
            <p class="text-sm text-black/70 dark:text-white/70 leading-relaxed">
                Ningún calibre de la tabla ({estandar === 'awg' ? 'hasta 500 kcmil' : 'hasta 300 mm²'}) cumple
                {#if r.ampacityIndex < 0}
                    la ampacidad para {fmt(corriente, 1)} A.
                {:else}
                    la caída de {fmt(caidaMax, 1)} % en {fmt(longitud, 0)} m.
                {/if}
                Considere conductores en paralelo, una tensión mayor o acercar la fuente a la carga, y haga el
                cálculo con un proyectista.
            </p>
        {:else}
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                <div>
                    <p class="text-sm text-black/55 dark:text-white/55 mb-1">Calibre mínimo</p>
                    <p class="text-3xl md:text-4xl font-bold text-[var(--deep-text)] dark:text-white/95">
                        {r.selected.size.label}
                    </p>
                    <p class="text-xs text-black/45 dark:text-white/45 mt-1">
                        {fmt(r.selected.size.areaMm2, 2)} mm²{#if equivalenteMetrico}
                            · equivalente métrico igual o mayor: {fmt(equivalenteMetrico, 1)} mm²{/if}
                    </p>
                </div>
                <div>
                    <p class="text-sm text-black/55 dark:text-white/55 mb-1">Caída con ese calibre</p>
                    <p class="text-3xl md:text-4xl font-bold text-[var(--deep-text)] dark:text-white/95">
                        {fmt(r.selected.dropPercent, 2)} <span class="text-xl md:text-2xl">%</span>
                    </p>
                    <p class="text-xs text-black/45 dark:text-white/45 mt-1">
                        {fmt(r.selected.voltageDrop, 2)} V · llegan {fmt(tension - r.selected.voltageDrop, 1)} V a la carga
                    </p>
                </div>
            </div>

            <p class="text-sm font-semibold mb-6 px-3 py-2 rounded-lg border bg-[var(--primary)]/5 border-[var(--primary)]/20 text-[var(--deep-text)] dark:text-white/90">
                {#if r.governing === 'voltage-drop' && r.ampacityChecked}
                    Manda la caída de tensión: por ampacidad bastaría {r.rows[r.ampacityIndex].size.label}, pero
                    con esa distancia la caída supera el {fmt(caidaMax, 1)} %.
                {:else if r.governing === 'voltage-drop'}
                    Elegido solo por caída de tensión. Verifique la capacidad de conducción en la tabla de su
                    código (IEC 60364-5-52 o la norma nacional) según el método de instalación.
                {:else if r.governing === 'ampacity'}
                    Manda la ampacidad: por caída de tensión bastaría {r.rows[r.dropIndex].size.label}, pero no
                    conduce {fmt(corriente, 1)} A{r.rows[r.dropIndex].protectionLimit !== null
                        ? ` (la NEC 240.4(D) limita su protección a ${r.rows[r.dropIndex].protectionLimit} A)`
                        : ''}.
                {:else}
                    Este calibre es el mínimo por ampacidad y también por caída de tensión.
                {/if}
            </p>

            <div class="mb-2 text-sm font-semibold text-black/70 dark:text-white/70 uppercase tracking-wide text-[0.72rem]">
                Calibres vecinos
            </div>
            <div class="overflow-x-auto mb-6">
                <table class="w-full text-sm">
                    <thead>
                        <tr class="text-left text-xs text-black/55 dark:text-white/55">
                            <th class="py-1.5 pr-3">Calibre</th>
                            {#if r.ampacityChecked}
                                <th class="py-1.5 pr-3">Corriente máx. (A)</th>
                            {/if}
                            <th class="py-1.5 pr-3">ΔV (V)</th>
                            <th class="py-1.5 pr-3">ΔV (%)</th>
                            <th class="py-1.5">Cumple</th>
                        </tr>
                    </thead>
                    <tbody>
                        {#each filas as f (f.size.id)}
                            <tr
                                class="border-t border-black/[0.06] dark:border-white/[0.08] {f === r.selected
                                    ? 'font-bold text-[var(--deep-text)] dark:text-white/95'
                                    : 'text-black/70 dark:text-white/70'}"
                            >
                                <td class="py-1.5 pr-3">{f.size.label}</td>
                                {#if r.ampacityChecked}
                                    <td class="py-1.5 pr-3">
                                        {f.maxCurrent}{f.protectionLimit !== null ? ' *' : ''}
                                    </td>
                                {/if}
                                <td class="py-1.5 pr-3">{fmt(f.voltageDrop, 2)}</td>
                                <td class="py-1.5 pr-3">{fmt(f.dropPercent, 2)}</td>
                                <td class="py-1.5">{f.dropOk && f.ampacityOk !== false ? 'Sí' : 'No'}</td>
                            </tr>
                        {/each}
                    </tbody>
                </table>
            </div>

            <p class="text-xs text-black/50 dark:text-white/50 leading-relaxed">
                {#if r.ampacityChecked}
                    Ampacidad de la NEC Tabla 310.16 (NOM-001-SEDE Tabla 310-15(b)(16)) a {temperatura} °C: no más
                    de tres conductores portadores de corriente en la canalización y 30 °C de ambiente; con más
                    conductores o más calor aplique los factores de ajuste. * Limitado por NEC 240.4(D).
                {:else}
                    Las secciones en mm² se eligen aquí solo por caída de tensión: la ampacidad depende del
                    método de instalación y debe verificarse en la tabla de su código.
                {/if}
                Caída calculada sin reactancia. Valores referenciales: el código eléctrico de su país prevalece.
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
