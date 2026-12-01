<script lang="ts">
    // Formulas live in src/lib/calculators/hydraulic-pump.ts (covered by tests).
    import { computeHydraulicPump, requiredDisplacement } from '../../lib/calculators/hydraulic-pump'

    type Mode = 'displacement' | 'flow'

    let modo: Mode = 'displacement'
    let cilindrada = 100 // cm3/rev
    let caudalObjetivo = 188 // L/min
    let rpm = 2000
    let presion = 250 // bar
    let rendVolumetrico = 94 // %
    let rendTotal = 85 // %

    $: etaV = rendVolumetrico / 100
    $: etaT = rendTotal / 100
    $: cilindradaNecesaria = requiredDisplacement({
        targetFlow: caudalObjetivo,
        speed: rpm,
        volumetricEfficiency: etaV,
    })
    $: vg = modo === 'displacement' ? cilindrada : cilindradaNecesaria
    $: r = computeHydraulicPump({
        displacement: vg,
        speed: rpm,
        pressure: presion,
        volumetricEfficiency: etaV,
        totalEfficiency: etaT,
    })
    $: rendInvalido =
        !(rendVolumetrico > 0 && rendVolumetrico <= 100) || !(rendTotal > 0 && rendTotal <= 100)
    $: totalMayorQueVolumetrico = !rendInvalido && rendTotal > rendVolumetrico

    const fmt = (n: number, decimals = 2) =>
        Number.isFinite(n)
            ? n.toLocaleString('es-AR', { maximumFractionDigits: decimals, minimumFractionDigits: 0 })
            : '—'

    function reset() {
        modo = 'displacement'
        cilindrada = 100
        caudalObjetivo = 188
        rpm = 2000
        presion = 250
        rendVolumetrico = 94
        rendTotal = 85
    }
</script>

<div class="caudal-potencia-bomba">
    <div class="mb-4" role="radiogroup" aria-label="Modo de cálculo">
        <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
            Qué conoce
        </span>
        <div class="flex flex-wrap gap-4 text-sm text-black/75 dark:text-white/75">
            <label class="inline-flex items-center gap-2 cursor-pointer">
                <input type="radio" bind:group={modo} value="displacement" />
                La cilindrada de la bomba
            </label>
            <label class="inline-flex items-center gap-2 cursor-pointer">
                <input type="radio" bind:group={modo} value="flow" />
                El caudal que necesita (calcular cilindrada)
            </label>
        </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        {#if modo === 'displacement'}
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Cilindrada (cm³/rev)
                </span>
                <input type="number" bind:value={cilindrada} step="1" min="0" class="tool-input" />
                <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                    Dato de placa o catálogo. Si está en in³/rev, multiplique por 16,387
                </span>
            </label>
        {:else}
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Caudal real requerido (L/min)
                </span>
                <input type="number" bind:value={caudalObjetivo} step="1" min="0" class="tool-input" />
            </label>
        {/if}
        <label class="block">
            <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                Velocidad del eje (rpm)
            </span>
            <input type="number" bind:value={rpm} step="50" min="0" class="tool-input" />
            <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                rpm de la bomba: si hay caja de transferencia, aplique su relación a las rpm del motor
            </span>
        </label>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <label class="block">
            <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                Presión de trabajo (bar)
            </span>
            <input type="number" bind:value={presion} step="5" min="0" class="tool-input" />
            <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                Presión real de trabajo, no la del alivio
            </span>
        </label>
        <label class="block">
            <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                Rendimiento volumétrico (%)
            </span>
            <input type="number" bind:value={rendVolumetrico} step="1" min="1" max="100" class="tool-input" />
            <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                Referencia nueva: 85–95 engranajes, 92–97 pistones
            </span>
        </label>
        <label class="block">
            <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                Rendimiento total (%)
            </span>
            <input type="number" bind:value={rendTotal} step="1" min="1" max="100" class="tool-input" />
            <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                Referencia: 80–90. Manda el dato del fabricante
            </span>
        </label>
    </div>

    <div class="tool-result-card">
        <p class="text-xs uppercase tracking-[0.18em] font-semibold text-[var(--primary)] mb-4">
            Resultado
        </p>

        {#if !r.valid}
            <p class="text-sm text-black/70 dark:text-white/70 leading-relaxed">
                {#if rendInvalido}
                    Los rendimientos deben ser mayores que 0 % y como máximo 100 %.
                {:else if totalMayorQueVolumetrico}
                    El rendimiento total no puede ser mayor que el volumétrico: el total es el
                    volumétrico multiplicado por el hidromecánico, que nunca supera el 100 %.
                {:else}
                    Ingrese valores mayores que cero en todos los campos para ver el resultado.
                {/if}
            </p>
        {:else}
            {#if modo === 'flow'}
                <div class="mb-6">
                    <p class="text-sm text-black/55 dark:text-white/55 mb-1">Cilindrada necesaria</p>
                    <p class="text-3xl md:text-4xl font-bold text-[var(--deep-text)] dark:text-white/95">
                        {fmt(vg, 1)} <span class="text-xl md:text-2xl">cm³/rev</span>
                    </p>
                    <p class="text-xs text-black/45 dark:text-white/45 mt-1">
                        ≈ {fmt(vg / 16.387064, 2)} in³/rev. Elija la cilindrada comercial inmediata superior.
                    </p>
                </div>
            {/if}

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                    <p class="text-sm text-black/55 dark:text-white/55 mb-1">Caudal real</p>
                    <p class="text-3xl md:text-4xl font-bold text-[var(--deep-text)] dark:text-white/95">
                        {fmt(r.realFlow, 1)} <span class="text-xl md:text-2xl">L/min</span>
                    </p>
                    <p class="text-xs text-black/45 dark:text-white/45 mt-1">
                        ≈ {fmt(r.realFlowGpm, 1)} gpm · teórico {fmt(r.theoreticalFlow, 1)} L/min
                    </p>
                </div>
                <div>
                    <p class="text-sm text-black/55 dark:text-white/55 mb-1">Potencia en el eje (requerida)</p>
                    <p class="text-3xl md:text-4xl font-bold text-[var(--deep-text)] dark:text-white/95">
                        {fmt(r.inputPower, 1)} <span class="text-xl md:text-2xl">kW</span>
                    </p>
                    <p class="text-xs text-black/45 dark:text-white/45 mt-1">
                        ≈ {fmt(r.inputPowerHp, 1)} hp que debe entregar el motor a la bomba
                    </p>
                </div>
            </div>

            <div class="mb-2 text-sm font-semibold text-black/70 dark:text-white/70 uppercase tracking-wide text-[0.72rem]">
                Detalle
            </div>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                <div class="tool-result-metric">
                    <p class="text-xs text-black/55 dark:text-white/55 mb-1">Potencia hidráulica</p>
                    <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(r.hydraulicPower, 1)}</p>
                    <p class="text-xs text-black/50 dark:text-white/50">kW ({fmt(r.hydraulicPowerHp, 1)} hp)</p>
                </div>
                <div class="tool-result-metric">
                    <p class="text-xs text-black/55 dark:text-white/55 mb-1">Torque en el eje</p>
                    <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(r.torque, 0)}</p>
                    <p class="text-xs text-black/50 dark:text-white/50">N·m ({fmt(r.torqueLbFt, 0)} lb·ft)</p>
                </div>
                <div class="tool-result-metric">
                    <p class="text-xs text-black/55 dark:text-white/55 mb-1">Fuga interna</p>
                    <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(r.leakageFlow, 1)}</p>
                    <p class="text-xs text-black/50 dark:text-white/50">L/min (teórico − real)</p>
                </div>
                <div class="tool-result-metric">
                    <p class="text-xs text-black/55 dark:text-white/55 mb-1">Rend. hidromecánico</p>
                    <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(r.hydroMechanicalEfficiency * 100, 1)}</p>
                    <p class="text-xs text-black/50 dark:text-white/50">% (total / volumétrico)</p>
                </div>
            </div>

            <p class="text-xs text-black/50 dark:text-white/50 leading-relaxed">
                Presión: {fmt(presion, 0)} bar ≈ {fmt(r.pressurePsi, 0)} psi. Calor generado en la bomba:
                {fmt(r.inputPower - r.hydraulicPower, 1)} kW. Los rendimientos son referencias: use los
                del catálogo de la bomba o los medidos en una prueba de caudal.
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
