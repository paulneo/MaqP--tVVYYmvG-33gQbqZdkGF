<script lang="ts">
    // Formulas live in src/lib/calculators/loader-production.ts (covered by tests).
    import { computeLoaderProduction } from '../../lib/calculators/loader-production'

    let capacidadCucharon = 3.5
    let factorLlenado = 0.9
    let tiempoCiclo = 0.55
    let eficiencia = 0.83
    let esponjamiento = 15
    let densidadSuelta = 1.6
    let calcularCamion = true
    let modoCamion: 'm3' | 't' = 'm3'
    let capacidadCamion = 15

    $: resultado = computeLoaderProduction({
        bucketCapacity: capacidadCucharon,
        fillFactor: factorLlenado,
        cycleTime: tiempoCiclo,
        efficiency: eficiencia,
        swellPercent: esponjamiento,
        looseDensity: densidadSuelta,
        truck: calcularCamion
            ? { mode: modoCamion === 'm3' ? 'volume' : 'weight', capacity: capacidadCamion }
            : null,
    })
    $: datosValidos = resultado.valid
    $: unidadCamion = modoCamion === 'm3' ? 'm³ sueltos' : 't'

    const fmt = (n: number, decimals = 2) =>
        Number.isFinite(n)
            ? n.toLocaleString('es-AR', { maximumFractionDigits: decimals, minimumFractionDigits: 0 })
            : '—'

    function reset() {
        capacidadCucharon = 3.5
        factorLlenado = 0.9
        tiempoCiclo = 0.55
        eficiencia = 0.83
        esponjamiento = 15
        densidadSuelta = 1.6
        calcularCamion = true
        modoCamion = 'm3'
        capacidadCamion = 15
    }
</script>

<div class="produccion-cargador-frontal">
    <!-- Bucket and cycle -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <label class="block">
            <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                Capacidad del cucharón q (m³ colmados)
            </span>
            <input type="number" bind:value={capacidadCucharon} step="0.1" min="0" class="tool-input" />
            <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                Capacidad colmada nominal (SAE/ISO) de la ficha técnica
            </span>
        </label>
        <label class="block">
            <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                Factor de llenado K
            </span>
            <input type="number" bind:value={factorLlenado} step="0.05" min="0.3" max="1.3" class="tool-input" />
            <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                Referencia: tierra húmeda o mezclas 1,00-1,10 · agregados 0,85-1,00 · roca bien volada 0,80-0,95 · roca mal volada 0,60-0,75
            </span>
        </label>
        <label class="block">
            <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                Tiempo de ciclo Cm (min)
            </span>
            <input type="number" bind:value={tiempoCiclo} step="0.01" min="0" class="tool-input" />
            <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                Ciclo básico de referencia 0,45-0,60 min + ajustes; sume el acarreo si carga y transporta
            </span>
        </label>
        <label class="block">
            <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                Eficiencia de trabajo E
            </span>
            <input type="number" bind:value={eficiencia} step="0.01" min="0.3" max="1" class="tool-input" />
            <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                50 min/h = 0,83 · 45 min/h = 0,75
            </span>
        </label>
    </div>

    <!-- Material -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <label class="block">
            <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                Esponjamiento (%)
            </span>
            <input type="number" bind:value={esponjamiento} step="1" min="0" max="100" class="tool-input" />
            <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                Para pasar de m³ sueltos a m³ en banco
            </span>
        </label>
        <label class="block">
            <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                Densidad suelta (t/m³)
            </span>
            <input type="number" bind:value={densidadSuelta} step="0.05" min="0" class="tool-input" />
            <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                Material ya cargado en el cucharón, no en banco
            </span>
        </label>
    </div>

    <!-- Truck -->
    <div class="mb-4">
        <label class="inline-flex items-center gap-2 text-sm text-black/65 dark:text-white/65 cursor-pointer">
            <input type="checkbox" bind:checked={calcularCamion} />
            Calcular pases para llenar un camión
        </label>
    </div>

    {#if calcularCamion}
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Capacidad del camión
                </span>
                <input type="number" bind:value={capacidadCamion} step="0.5" min="0" class="tool-input" />
            </label>
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Unidad de la capacidad
                </span>
                <select bind:value={modoCamion} class="tool-input">
                    <option value="m3">m³ sueltos (volumen de tolva)</option>
                    <option value="t">toneladas (carga útil)</option>
                </select>
            </label>
        </div>
    {/if}

    <!-- Results -->
    <div class="tool-result-card">
        <p class="text-xs uppercase tracking-[0.18em] font-semibold text-[var(--primary)] mb-4">
            Producción estimada
        </p>

        {#if datosValidos}
            <div class="mb-6">
                <p class="text-sm text-black/55 dark:text-white/55 mb-1">Producción por hora (volumen suelto)</p>
                <p class="text-4xl md:text-5xl font-bold text-[var(--deep-text)] dark:text-white/95">
                    {fmt(resultado.looseProduction, 1)} <span class="text-2xl md:text-3xl">m³/h</span>
                </p>
                <p class="text-xs text-black/45 dark:text-white/45 mt-1">
                    En banco: {fmt(resultado.bankProduction, 1)} m³/h · En peso: {fmt(resultado.tonnesPerHour, 0)} t/h
                </p>
            </div>

            <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
                <div class="tool-result-metric">
                    <p class="text-xs text-black/55 dark:text-white/55 mb-1">Carga por pase</p>
                    <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(resultado.loadPerPass, 2)}</p>
                    <p class="text-xs text-black/50 dark:text-white/50">m³ sueltos ({fmt(resultado.payloadPerPass, 2)} t)</p>
                </div>
                <div class="tool-result-metric">
                    <p class="text-xs text-black/55 dark:text-white/55 mb-1">Ciclos por hora</p>
                    <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(resultado.cyclesPerHour, 1)}</p>
                    <p class="text-xs text-black/50 dark:text-white/50">sin eficiencia</p>
                </div>
                <div class="tool-result-metric">
                    <p class="text-xs text-black/55 dark:text-white/55 mb-1">Jornada 8 h (suelto)</p>
                    <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(resultado.looseProduction * 8, 0)}</p>
                    <p class="text-xs text-black/50 dark:text-white/50">m³/día</p>
                </div>
                <div class="tool-result-metric">
                    <p class="text-xs text-black/55 dark:text-white/55 mb-1">Jornada 8 h (banco)</p>
                    <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(resultado.bankProduction * 8, 0)}</p>
                    <p class="text-xs text-black/50 dark:text-white/50">m³/día</p>
                </div>
            </div>

            {#if calcularCamion}
                <div class="mt-6 pt-5 border-t border-black/[0.08] dark:border-white/[0.08]">
                    <p class="text-sm text-black/55 dark:text-white/55 mb-1">
                        Pases para llenar un camión de {fmt(capacidadCamion, 1)} {unidadCamion}
                    </p>
                    <p class="text-3xl font-bold text-[var(--deep-text)] dark:text-white/95">
                        {resultado.passes} <span class="text-xl">pases</span>
                    </p>
                    <ul class="text-sm text-black/65 dark:text-white/65 mt-2 space-y-1">
                        <li>Pases exactos: {fmt(resultado.exactPasses, 2)}. El último pase lleva el {fmt(resultado.lastPassPercent, 0)} % de un cucharón para completar el camión.</li>
                        <li>Con {resultado.passes} pases completos el camión quedaría al {fmt(resultado.fullPassesFillPercent, 0)} %; con {resultado.passes - 1}, al {fmt(resultado.fillOneLessPassPercent, 0)} %.</li>
                        <li>Tiempo de carga: {fmt(resultado.truckLoadingTime, 2)} min (sin el tiempo de cuadrado del camión).</li>
                    </ul>
                    {#if !resultado.passesInTarget}
                        <p class="text-sm text-amber-700 dark:text-amber-400 mt-2">
                            Fuera del rango habitual de 3 a 6 pases: revise si el cargador y el camión están bien emparejados.
                        </p>
                    {/if}
                </div>
            {/if}
        {:else}
            <p class="text-sm text-black/65 dark:text-white/65">
                Revise los datos: la capacidad, el factor de llenado (hasta 1,3), el tiempo de ciclo, la eficiencia
                (hasta 1), la densidad y la capacidad del camión deben ser mayores que cero, y el esponjamiento
                debe estar entre 0 y 100 %.
            </p>
        {/if}

        <p class="text-xs text-black/50 dark:text-white/50 mt-4 leading-relaxed">
            Fórmulas: <code>Q = q × K × (60 / Cm) × E</code> · <code>Qb = Q / (1 + esponjamiento)</code> ·
            <code>pases = capacidad del camión / (q × K)</code>, redondeado hacia arriba. Es una estimación de
            planificación; los factores de referencia no reemplazan los datos del fabricante ni lo medido en obra.
        </p>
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
