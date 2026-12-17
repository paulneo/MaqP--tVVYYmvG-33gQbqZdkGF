<script lang="ts">
// Formulas live in src/lib/calculators/electrical-power.ts (covered by tests).
import {
  ampsFromPower,
  describeAmpsFromPower,
  describePowerFromAmps,
  type PhaseSystem,
  type PowerUnit,
  powerFromAmps,
} from '../../lib/calculators/electrical-power'

type Mode = 'w-a' | 'a-w' | 'kva-a' | 'a-kva'
type ActivePowerUnit = Exclude<PowerUnit, 'kVA'>

const VOLTAJE_POR_DEFECTO: Record<PhaseSystem, number> = { single: 127, split: 220, three: 220 }

let modo: Mode = 'w-a'
let sistema: PhaseSystem = 'single'
let sistemaAnterior: PhaseSystem = 'single'
let tension = 127 // V
let potencia = 1500
let unidad: ActivePowerUnit = 'W'
let kva = 45
let corriente = 30 // A
let cosPhi = 1
let eficiencia = 85 // %
let esMotor = false

$: esUnidadMotor = unidad === 'HP' || unidad === 'CV'
$: muestraEje = modo === 'w-a' ? esUnidadMotor : modo !== 'kva-a' && esMotor
$: entradaPotencia = {
  system: sistema,
  voltage: tension,
  power: modo === 'kva-a' ? kva : potencia,
  unit: (modo === 'kva-a' ? 'kVA' : unidad) as PowerUnit,
  powerFactor: cosPhi,
  efficiency: eficiencia / 100,
}
$: entradaCorriente = {
  system: sistema,
  voltage: tension,
  current: corriente,
  powerFactor: cosPhi,
  efficiency: esMotor ? eficiencia / 100 : undefined,
}
$: calculaCorriente = modo === 'w-a' || modo === 'kva-a'
$: rI = ampsFromPower(entradaPotencia)
$: rP = powerFromAmps(entradaCorriente)
$: r = calculaCorriente ? rI : rP
$: formula = calculaCorriente
  ? describeAmpsFromPower(entradaPotencia, rI)
  : describePowerFromAmps(entradaCorriente, rP)

function cambiarSistema() {
  // Move to the typical voltage of the new system unless the user typed their own.
  if (tension === VOLTAJE_POR_DEFECTO[sistemaAnterior]) tension = VOLTAJE_POR_DEFECTO[sistema]
  sistemaAnterior = sistema
}

function cambiarUnidad() {
  // A motor is never purely resistive: suggest a typical power factor.
  if ((unidad === 'HP' || unidad === 'CV') && cosPhi === 1) cosPhi = 0.85
}

const fmt = (n: number, decimals = 2) =>
  Number.isFinite(n)
    ? n.toLocaleString('es-AR', { maximumFractionDigits: decimals, minimumFractionDigits: 0 })
    : '—'

function reset() {
  modo = 'w-a'
  sistema = 'single'
  sistemaAnterior = 'single'
  tension = 127
  potencia = 1500
  unidad = 'W'
  kva = 45
  corriente = 30
  cosPhi = 1
  eficiencia = 85
  esMotor = false
}
</script>

<div class="calculadora-amperaje">
    <div class="mb-4" role="radiogroup" aria-label="Tipo de conversión">
        <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
            Qué quiere calcular
        </span>
        <div class="flex flex-wrap gap-4 text-sm text-black/75 dark:text-white/75">
            <label class="inline-flex items-center gap-2 cursor-pointer">
                <input type="radio" bind:group={modo} value="w-a" />
                Watts o HP → amperes
            </label>
            <label class="inline-flex items-center gap-2 cursor-pointer">
                <input type="radio" bind:group={modo} value="a-w" />
                Amperes → watts
            </label>
            <label class="inline-flex items-center gap-2 cursor-pointer">
                <input type="radio" bind:group={modo} value="kva-a" />
                kVA → amperes
            </label>
            <label class="inline-flex items-center gap-2 cursor-pointer">
                <input type="radio" bind:group={modo} value="a-kva" />
                Amperes → kVA
            </label>
        </div>
    </div>

    <div class="mb-4" role="radiogroup" aria-label="Tipo de sistema">
        <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
            Sistema
        </span>
        <div class="flex flex-wrap gap-4 text-sm text-black/75 dark:text-white/75">
            <label class="inline-flex items-center gap-2 cursor-pointer">
                <input type="radio" bind:group={sistema} value="single" on:change={cambiarSistema} />
                Monofásico (fase y neutro)
            </label>
            <label class="inline-flex items-center gap-2 cursor-pointer">
                <input type="radio" bind:group={sistema} value="split" on:change={cambiarSistema} />
                Bifásico (2 fases, 2F)
            </label>
            <label class="inline-flex items-center gap-2 cursor-pointer">
                <input type="radio" bind:group={sistema} value="three" on:change={cambiarSistema} />
                Trifásico (3 fases)
            </label>
        </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <label class="block">
            <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                Tensión (V)
            </span>
            <input type="number" bind:value={tension} step="1" min="0" class="tool-input" />
            <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                {#if sistema === 'single'}
                    Entre fase y neutro: 127 V México, 120 V Colombia, 220 V Perú y Chile, 230 V España
                {:else if sistema === 'split'}
                    Entre las dos fases: 220 V (México), 240 V (EE. UU.), 208 V
                {:else}
                    Entre fases: 220, 380, 440, 460 o 480 V
                {/if}
            </span>
        </label>

        {#if modo === 'w-a'}
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Potencia
                </span>
                <div class="flex gap-2">
                    <input type="number" bind:value={potencia} step="any" min="0" class="tool-input" />
                    <select
                        bind:value={unidad}
                        on:change={cambiarUnidad}
                        class="tool-input max-w-[6rem]"
                        aria-label="Unidad de potencia"
                    >
                        <option value="W">W</option>
                        <option value="kW">kW</option>
                        <option value="HP">HP</option>
                        <option value="CV">CV</option>
                    </select>
                </div>
                <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                    {#if esUnidadMotor}
                        Potencia en el eje que indica la placa del motor
                    {:else}
                        Potencia eléctrica (activa) de la placa del equipo
                    {/if}
                </span>
            </label>
        {:else if modo === 'kva-a'}
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Potencia aparente (kVA)
                </span>
                <input type="number" bind:value={kva} step="any" min="0" class="tool-input" />
                <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                    Placa de un transformador, generador o UPS
                </span>
            </label>
        {:else}
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Corriente (A)
                </span>
                <input type="number" bind:value={corriente} step="0.5" min="0" class="tool-input" />
                <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                    {sistema === 'single' ? 'Medida con pinza en la fase' : 'Corriente por fase (de línea)'}
                </span>
            </label>
        {/if}

        <label class="block">
            <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                Factor de potencia (FP, cos φ)
            </span>
            <input type="number" bind:value={cosPhi} step="0.01" min="0" max="1" class="tool-input" />
            <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                {#if modo === 'kva-a'}
                    No cambia la corriente; solo se usa para calcular los kW
                {:else}
                    1 para resistencias (parrillas, calentadores); 0,8–0,9 para motores
                {/if}
            </span>
        </label>
    </div>

    {#if modo === 'a-w' || modo === 'a-kva'}
        <label class="inline-flex items-center gap-2 cursor-pointer text-sm text-black/75 dark:text-white/75 mb-4">
            <input type="checkbox" bind:checked={esMotor} />
            La carga es un motor (calcular también los HP en el eje)
        </label>
    {/if}

    {#if muestraEje}
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Eficiencia del motor (%)
                </span>
                <input type="number" bind:value={eficiencia} step="0.5" min="0" max="100" class="tool-input" />
                <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                    Dato «EFF» o «η» de la placa; si no lo tiene, use 85 %
                </span>
            </label>
        </div>
    {:else}
        <div class="mb-4"></div>
    {/if}

    <div class="tool-result-card">
        <p class="text-xs uppercase tracking-[0.18em] font-semibold text-[var(--primary)] mb-4">
            Resultado
        </p>

        {#if !r.valid}
            <p class="text-sm text-black/70 dark:text-white/70 leading-relaxed">{r.error}</p>
        {:else}
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                {#if calculaCorriente}
                    <div>
                        <p class="text-sm text-black/55 dark:text-white/55 mb-1">Corriente</p>
                        <p class="text-3xl md:text-4xl font-bold text-[var(--deep-text)] dark:text-white/95">
                            {fmt(r.current, 2)} <span class="text-xl md:text-2xl">A</span>
                        </p>
                        <p class="text-xs text-black/45 dark:text-white/45 mt-1">
                            {#if sistema === 'single'}
                                Por la fase y el neutro
                            {:else if sistema === 'split'}
                                Por cada una de las dos fases
                            {:else}
                                Por cada una de las tres fases (carga equilibrada)
                            {/if}
                        </p>
                    </div>
                    <div>
                        <p class="text-sm text-black/55 dark:text-white/55 mb-1">
                            {modo === 'kva-a' ? 'Potencia activa' : 'Potencia aparente'}
                        </p>
                        <p class="text-3xl md:text-4xl font-bold text-[var(--deep-text)] dark:text-white/95">
                            {#if modo === 'kva-a'}
                                {fmt(r.activePowerW / 1000, 2)} <span class="text-xl md:text-2xl">kW</span>
                            {:else}
                                {fmt(r.apparentPowerVA / 1000, 2)} <span class="text-xl md:text-2xl">kVA</span>
                            {/if}
                        </p>
                        <p class="text-xs text-black/45 dark:text-white/45 mt-1">
                            Con FP {fmt(cosPhi, 3)}
                        </p>
                    </div>
                {:else}
                    <div>
                        <p class="text-sm text-black/55 dark:text-white/55 mb-1">
                            {modo === 'a-kva' ? 'Potencia aparente' : 'Potencia activa'}
                        </p>
                        <p class="text-3xl md:text-4xl font-bold text-[var(--deep-text)] dark:text-white/95">
                            {#if modo === 'a-kva'}
                                {fmt(r.apparentPowerVA / 1000, 2)} <span class="text-xl md:text-2xl">kVA</span>
                            {:else}
                                {fmt(r.activePowerW, 0)} <span class="text-xl md:text-2xl">W</span>
                            {/if}
                        </p>
                        <p class="text-xs text-black/45 dark:text-white/45 mt-1">
                            {#if modo === 'a-kva'}
                                {fmt(r.apparentPowerVA, 0)} VA
                            {:else}
                                {fmt(r.activePowerW / 1000, 3)} kW
                            {/if}
                        </p>
                    </div>
                    <div>
                        <p class="text-sm text-black/55 dark:text-white/55 mb-1">
                            {modo === 'a-kva' ? 'Potencia activa' : 'Potencia aparente'}
                        </p>
                        <p class="text-3xl md:text-4xl font-bold text-[var(--deep-text)] dark:text-white/95">
                            {#if modo === 'a-kva'}
                                {fmt(r.activePowerW / 1000, 2)} <span class="text-xl md:text-2xl">kW</span>
                            {:else}
                                {fmt(r.apparentPowerVA / 1000, 2)} <span class="text-xl md:text-2xl">kVA</span>
                            {/if}
                        </p>
                        <p class="text-xs text-black/45 dark:text-white/45 mt-1">
                            Con FP {fmt(cosPhi, 3)}
                        </p>
                    </div>
                {/if}
            </div>

            <div class="grid grid-cols-2 {muestraEje ? 'md:grid-cols-4' : 'md:grid-cols-3'} gap-3 mb-6">
                <div class="tool-result-metric">
                    <p class="text-xs text-black/55 dark:text-white/55 mb-1">Potencia activa</p>
                    <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(r.activePowerW / 1000, 3)}</p>
                    <p class="text-xs text-black/50 dark:text-white/50">kW consumidos</p>
                </div>
                <div class="tool-result-metric">
                    <p class="text-xs text-black/55 dark:text-white/55 mb-1">Potencia aparente</p>
                    <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(r.apparentPowerVA / 1000, 3)}</p>
                    <p class="text-xs text-black/50 dark:text-white/50">kVA</p>
                </div>
                <div class="tool-result-metric">
                    <p class="text-xs text-black/55 dark:text-white/55 mb-1">Potencia reactiva</p>
                    <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(r.reactivePowerVAR / 1000, 3)}</p>
                    <p class="text-xs text-black/50 dark:text-white/50">kVAR</p>
                </div>
                {#if muestraEje}
                    <div class="tool-result-metric">
                        <p class="text-xs text-black/55 dark:text-white/55 mb-1">Potencia en el eje</p>
                        {#if calculaCorriente}
                            <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(rI.shaftPowerW / 1000, 3)}</p>
                            <p class="text-xs text-black/50 dark:text-white/50">kW ({fmt(potencia, 2)} {unidad})</p>
                        {:else}
                            <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(rP.shaftHp, 2)}</p>
                            <p class="text-xs text-black/50 dark:text-white/50">HP ({fmt(rP.shaftPowerW / 1000, 2)} kW)</p>
                        {/if}
                    </div>
                {/if}
            </div>

            <div class="mb-2 text-sm font-semibold text-black/70 dark:text-white/70 uppercase tracking-wide text-[0.72rem]">
                Fórmula usada
            </div>
            <p class="text-sm font-mono break-words bg-black/[0.03] dark:bg-white/[0.05] p-3 rounded-lg mb-4 text-black/75 dark:text-white/75">
                {formula}
            </p>

            <p class="text-xs text-black/50 dark:text-white/50 leading-relaxed">
                {#if sistema === 'split'}
                    Bifásico (2F): carga conectada entre dos fases, calculada como monofásica con la tensión
                    entre fases.
                {:else if sistema === 'three'}
                    Trifásico: carga equilibrada y tensión entre fases.
                {/if}
                {#if calculaCorriente}
                    Para elegir el cable que soporte esta corriente use la
                    <a href="/herramientas/calculadora-calibre-de-cable/" class="underline hover:text-[var(--primary)]">calculadora de calibre de cable</a>.
                {/if}
                {#if modo === 'w-a' && esUnidadMotor}
                    Para elegir conductores y protecciones de un motor, el NEC (430.6) y la NOM-001-SEDE
                    (430-6) piden la corriente de sus tablas de motores, no este valor calculado.
                {/if}
                Valores referenciales.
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
