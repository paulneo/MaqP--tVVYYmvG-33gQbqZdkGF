<script lang="ts">
    // Formulas live in src/lib/calculators/slope.ts (covered by tests).
    import {
        ADA_MAX_RUN_RISE,
        convertSlope,
        type DistanceKind,
        pipeFall,
        rampFromRise,
        rampRiseFromLength,
        type SlopeUnit,
        slopeFromRiseAndDistance,
    }from '../../lib/calculators/slope'

    type Mode = 'rise' | 'convert' | 'ramp' | 'pipe'
    type RampMode = 'length' | 'height'

    let modo: Mode = 'rise'

    // Desnivel y distancia
    let desnivel = 1.5 // m
    let distancia = 20 // m
    let tipoDistancia: DistanceKind = 'horizontal'

    // Conversión
    let valor = 10
    let unidad: SlopeUnit = 'percent'

    // Rampa
    let modoRampa: RampMode = 'length'
    let alturaRampa = 0.6 // m
    let pendienteRampa = 8 // %
    let largoRampa = 6 // m
    let tipoLargoRampa: DistanceKind = 'horizontal'

    // Tubería
    let largoTubo = 10 // m
    let pendienteTubo = 2 // %

    $: rDesnivel = slopeFromRiseAndDistance({ rise: desnivel, distance: distancia, kind: tipoDistancia })
    $: rConv = convertSlope({ value: valor, unit: unidad })
    $: rRampa =
        modoRampa === 'length'
            ? rampFromRise({ rise: alturaRampa, percent: pendienteRampa })
            : rampRiseFromLength({ length: largoRampa, kind: tipoLargoRampa, percent: pendienteRampa })
    $: rTubo = pipeFall({ length: largoTubo, percent: pendienteTubo })

    const fmt = (n: number, decimals = 2) =>
        Number.isFinite(n)
            ? n.toLocaleString('es-AR', { maximumFractionDigits: decimals, minimumFractionDigits: 0 })
            : '—'

    function reset() {
        modo = 'rise'
        desnivel = 1.5
        distancia = 20
        tipoDistancia = 'horizontal'
        valor = 10
        unidad = 'percent'
        modoRampa = 'length'
        alturaRampa = 0.6
        pendienteRampa = 8
        largoRampa = 6
        tipoLargoRampa = 'horizontal'
        largoTubo = 10
        pendienteTubo = 2
    }
</script>

<div class="pendiente-rampa">
    <div class="mb-4" role="radiogroup" aria-label="Tipo de cálculo">
        <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
            Qué quiere calcular
        </span>
        <div class="flex flex-wrap gap-4 text-sm text-black/75 dark:text-white/75">
            <label class="inline-flex items-center gap-2 cursor-pointer">
                <input type="radio" bind:group={modo} value="rise" />
                Pendiente desde desnivel y distancia
            </label>
            <label class="inline-flex items-center gap-2 cursor-pointer">
                <input type="radio" bind:group={modo} value="convert" />
                Convertir %, grados y 1:n
            </label>
            <label class="inline-flex items-center gap-2 cursor-pointer">
                <input type="radio" bind:group={modo} value="ramp" />
                Largo o altura de una rampa
            </label>
            <label class="inline-flex items-center gap-2 cursor-pointer">
                <input type="radio" bind:group={modo} value="pipe" />
                Caída de tubería o drenaje
            </label>
        </div>
    </div>

    {#if modo === 'rise'}
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Desnivel (m)
                </span>
                <input type="number" bind:value={desnivel} step="0.01" min="0" class="tool-input" />
                <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                    Diferencia de altura entre los dos puntos
                </span>
            </label>
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Distancia (m)
                </span>
                <input type="number" bind:value={distancia} step="0.1" min="0" class="tool-input" />
                <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                    En la misma unidad que el desnivel
                </span>
            </label>
        </div>
        <div class="mb-8" role="radiogroup" aria-label="Cómo midió la distancia">
            <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                La distancia es
            </span>
            <div class="flex flex-wrap gap-4 text-sm text-black/75 dark:text-white/75">
                <label class="inline-flex items-center gap-2 cursor-pointer">
                    <input type="radio" bind:group={tipoDistancia} value="horizontal" />
                    Horizontal (en planta o medida a nivel)
                </label>
                <label class="inline-flex items-center gap-2 cursor-pointer">
                    <input type="radio" bind:group={tipoDistancia} value="inclined" />
                    Inclinada (medida sobre la pendiente)
                </label>
            </div>
        </div>
    {:else if modo === 'convert'}
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Valor de la pendiente
                </span>
                <input type="number" bind:value={valor} step="0.1" min="0" class="tool-input" />
                <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                    {#if unidad === 'ratio'}
                        Para 1:12 escriba 12 (1 de altura por 12 horizontales)
                    {:else if unidad === 'degrees'}
                        Ángulo respecto de la horizontal, menor que 90°
                    {:else}
                        Centímetros de desnivel por cada metro horizontal
                    {/if}
                </span>
            </label>
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Está expresada en
                </span>
                <select bind:value={unidad} class="tool-input">
                    <option value="percent">Porcentaje (%)</option>
                    <option value="degrees">Grados (°)</option>
                    <option value="ratio">Relación 1:n</option>
                </select>
            </label>
        </div>
    {:else if modo === 'ramp'}
        <div class="mb-4" role="radiogroup" aria-label="Qué conoce de la rampa">
            <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                Qué conoce
            </span>
            <div class="flex flex-wrap gap-4 text-sm text-black/75 dark:text-white/75">
                <label class="inline-flex items-center gap-2 cursor-pointer">
                    <input type="radio" bind:group={modoRampa} value="length" />
                    La altura a salvar (calcular el largo)
                </label>
                <label class="inline-flex items-center gap-2 cursor-pointer">
                    <input type="radio" bind:group={modoRampa} value="height" />
                    El largo disponible (calcular la altura máxima)
                </label>
            </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            {#if modoRampa === 'length'}
                <label class="block">
                    <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                        Altura a salvar (m)
                    </span>
                    <input type="number" bind:value={alturaRampa} step="0.01" min="0" class="tool-input" />
                    <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                        Desnivel entre el piso de abajo y el de arriba
                    </span>
                </label>
            {:else}
                <label class="block">
                    <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                        Largo disponible (m)
                    </span>
                    <input type="number" bind:value={largoRampa} step="0.1" min="0" class="tool-input" />
                </label>
            {/if}
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Pendiente de la rampa (%)
                </span>
                <input type="number" bind:value={pendienteRampa} step="0.1" min="0" class="tool-input" />
                <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                    1:12 = 8,33 % (máximo de la norma ADA de EE. UU.)
                </span>
            </label>
        </div>
        {#if modoRampa === 'height'}
            <div class="mb-8" role="radiogroup" aria-label="Cómo está medido el largo">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    El largo es
                </span>
                <div class="flex flex-wrap gap-4 text-sm text-black/75 dark:text-white/75">
                    <label class="inline-flex items-center gap-2 cursor-pointer">
                        <input type="radio" bind:group={tipoLargoRampa} value="horizontal" />
                        Horizontal (en planta)
                    </label>
                    <label class="inline-flex items-center gap-2 cursor-pointer">
                        <input type="radio" bind:group={tipoLargoRampa} value="inclined" />
                        Inclinado (sobre la rampa)
                    </label>
                </div>
            </div>
        {:else}
            <div class="mb-8"></div>
        {/if}
    {:else}
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Longitud del tramo (m)
                </span>
                <input type="number" bind:value={largoTubo} step="0.5" min="0" class="tool-input" />
            </label>
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Pendiente (%)
                </span>
                <input type="number" bind:value={pendienteTubo} step="0.1" min="0" class="tool-input" />
                <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                    2 % = 2 cm por metro. La pendiente mínima la fija el reglamento de su país
                </span>
            </label>
        </div>
    {/if}

    <div class="tool-result-card">
        <p class="text-xs uppercase tracking-[0.18em] font-semibold text-[var(--primary)] mb-4">
            Resultado
        </p>

        {#if modo === 'rise'}
            {#if !rDesnivel.valid}
                <p class="text-sm text-black/70 dark:text-white/70 leading-relaxed">{rDesnivel.error}</p>
            {:else}
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                        <p class="text-sm text-black/55 dark:text-white/55 mb-1">Pendiente</p>
                        <p class="text-3xl md:text-4xl font-bold text-[var(--deep-text)] dark:text-white/95">
                            {fmt(rDesnivel.percent, 2)} <span class="text-xl md:text-2xl">%</span>
                        </p>
                        <p class="text-xs text-black/45 dark:text-white/45 mt-1">
                            {fmt(rDesnivel.percent, 2)} cm de desnivel por cada metro horizontal
                        </p>
                    </div>
                    <div>
                        <p class="text-sm text-black/55 dark:text-white/55 mb-1">Ángulo</p>
                        <p class="text-3xl md:text-4xl font-bold text-[var(--deep-text)] dark:text-white/95">
                            {fmt(rDesnivel.degrees, 2)} <span class="text-xl md:text-2xl">°</span>
                        </p>
                        <p class="text-xs text-black/45 dark:text-white/45 mt-1">
                            Relación 1:{fmt(rDesnivel.ratio, 2)}
                        </p>
                    </div>
                </div>

                <div class="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
                    <div class="tool-result-metric">
                        <p class="text-xs text-black/55 dark:text-white/55 mb-1">Distancia horizontal</p>
                        <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(rDesnivel.run, 3)}</p>
                        <p class="text-xs text-black/50 dark:text-white/50">m</p>
                    </div>
                    <div class="tool-result-metric">
                        <p class="text-xs text-black/55 dark:text-white/55 mb-1">Largo inclinado</p>
                        <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(rDesnivel.slopeLength, 3)}</p>
                        <p class="text-xs text-black/50 dark:text-white/50">m (sobre la pendiente)</p>
                    </div>
                    <div class="tool-result-metric">
                        <p class="text-xs text-black/55 dark:text-white/55 mb-1">Caída por metro</p>
                        <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(rDesnivel.mmPerMeter, 1)}</p>
                        <p class="text-xs text-black/50 dark:text-white/50">mm/m</p>
                    </div>
                </div>

                <p class="text-xs text-black/50 dark:text-white/50 leading-relaxed">
                    {#if tipoDistancia === 'inclined'}
                        Como la distancia está medida sobre la pendiente, primero se obtuvo la horizontal:
                        √({fmt(distancia, 3)}² − {fmt(desnivel, 3)}²) = {fmt(rDesnivel.run, 3)} m. Si
                        dividiera el desnivel por el largo inclinado obtendría
                        {fmt(rDesnivel.riseOverSlopeLengthPercent, 2)} %, que no es la pendiente.
                    {:else}
                        Pendiente = desnivel ÷ distancia horizontal × 100. Dividir el desnivel por el largo
                        inclinado daría {fmt(rDesnivel.riseOverSlopeLengthPercent, 2)} %, que no es la pendiente.
                    {/if}
                </p>
            {/if}
        {:else if modo === 'convert'}
            {#if !rConv.valid}
                <p class="text-sm text-black/70 dark:text-white/70 leading-relaxed">{rConv.error}</p>
            {:else}
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                    <div>
                        <p class="text-sm text-black/55 dark:text-white/55 mb-1">Porcentaje</p>
                        <p class="text-3xl font-bold text-[var(--deep-text)] dark:text-white/95">
                            {fmt(rConv.percent, 2)} <span class="text-xl">%</span>
                        </p>
                    </div>
                    <div>
                        <p class="text-sm text-black/55 dark:text-white/55 mb-1">Grados</p>
                        <p class="text-3xl font-bold text-[var(--deep-text)] dark:text-white/95">
                            {fmt(rConv.degrees, 2)} <span class="text-xl">°</span>
                        </p>
                    </div>
                    <div>
                        <p class="text-sm text-black/55 dark:text-white/55 mb-1">Relación</p>
                        <p class="text-3xl font-bold text-[var(--deep-text)] dark:text-white/95">
                            1:{fmt(rConv.ratio, 2)}
                        </p>
                    </div>
                </div>
                <p class="text-xs text-black/50 dark:text-white/50 leading-relaxed">
                    Equivale a {fmt(rConv.mmPerMeter, 1)} mm de desnivel por metro horizontal. Recuerde:
                    100 % es 45°, no 90°; una pared vertical tiene pendiente infinita.
                </p>
            {/if}
        {:else if modo === 'ramp'}
            {#if !rRampa.valid}
                <p class="text-sm text-black/70 dark:text-white/70 leading-relaxed">{rRampa.error}</p>
            {:else}
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    {#if modoRampa === 'length'}
                        <div>
                            <p class="text-sm text-black/55 dark:text-white/55 mb-1">Largo horizontal (en planta)</p>
                            <p class="text-3xl md:text-4xl font-bold text-[var(--deep-text)] dark:text-white/95">
                                {fmt(rRampa.run, 2)} <span class="text-xl md:text-2xl">m</span>
                            </p>
                            <p class="text-xs text-black/45 dark:text-white/45 mt-1">
                                Sin contar descansos
                            </p>
                        </div>
                    {:else}
                        <div>
                            <p class="text-sm text-black/55 dark:text-white/55 mb-1">Altura máxima que salva</p>
                            <p class="text-3xl md:text-4xl font-bold text-[var(--deep-text)] dark:text-white/95">
                                {fmt(rRampa.rise, 3)} <span class="text-xl md:text-2xl">m</span>
                            </p>
                            <p class="text-xs text-black/45 dark:text-white/45 mt-1">
                                {fmt(rRampa.rise * 100, 1)} cm con {fmt(pendienteRampa, 2)} % de pendiente
                            </p>
                        </div>
                    {/if}
                    <div>
                        <p class="text-sm text-black/55 dark:text-white/55 mb-1">Largo inclinado (sobre la rampa)</p>
                        <p class="text-3xl md:text-4xl font-bold text-[var(--deep-text)] dark:text-white/95">
                            {fmt(rRampa.slopeLength, 2)} <span class="text-xl md:text-2xl">m</span>
                        </p>
                        <p class="text-xs text-black/45 dark:text-white/45 mt-1">
                            Horizontal {fmt(rRampa.run, 2)} m · ángulo {fmt(rRampa.degrees, 2)}° · 1:{fmt(rRampa.ratio, 2)}
                        </p>
                    </div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                    <div class="tool-result-metric">
                        <p class="text-xs text-black/55 dark:text-white/55 mb-1">Frente a 1:12 (ADA 2010 §405.2)</p>
                        <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">
                            {rRampa.exceedsAda ? 'Más empinada que 1:12' : 'Dentro de 1:12'}
                        </p>
                        <p class="text-xs text-black/50 dark:text-white/50">
                            Con 1:12 necesitaría {fmt(rRampa.adaMinRun, 2)} m horizontales
                        </p>
                    </div>
                    <div class="tool-result-metric">
                        <p class="text-xs text-black/55 dark:text-white/55 mb-1">Tramos según ADA §405.6</p>
                        <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{rRampa.adaRuns}</p>
                        <p class="text-xs text-black/50 dark:text-white/50">
                            de {fmt(ADA_MAX_RUN_RISE * 1000, 0)} mm de altura máxima cada uno, con descanso entre tramos
                        </p>
                    </div>
                </div>

                <p class="text-xs text-black/50 dark:text-white/50 leading-relaxed">
                    La referencia ADA es la norma de accesibilidad de EE. UU. Para una obra en México u otro
                    país, consulte la norma o el reglamento de construcción local: puede exigir pendientes
                    menores según la longitud de la rampa.
                </p>
            {/if}
        {:else if !rTubo.valid}
            <p class="text-sm text-black/70 dark:text-white/70 leading-relaxed">{rTubo.error}</p>
        {:else}
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                    <p class="text-sm text-black/55 dark:text-white/55 mb-1">Caída total del tramo</p>
                    <p class="text-3xl md:text-4xl font-bold text-[var(--deep-text)] dark:text-white/95">
                        {fmt(rTubo.dropCm, 1)} <span class="text-xl md:text-2xl">cm</span>
                    </p>
                    <p class="text-xs text-black/45 dark:text-white/45 mt-1">
                        En {fmt(largoTubo, 2)} m de tubería
                    </p>
                </div>
                <div>
                    <p class="text-sm text-black/55 dark:text-white/55 mb-1">Caída por metro</p>
                    <p class="text-3xl md:text-4xl font-bold text-[var(--deep-text)] dark:text-white/95">
                        {fmt(rTubo.mmPerMeter, 1)} <span class="text-xl md:text-2xl">mm/m</span>
                    </p>
                    <p class="text-xs text-black/45 dark:text-white/45 mt-1">
                        {fmt(rTubo.cmPerMeter, 2)} cm/m · 1:{fmt(rTubo.ratio, 1)} · {fmt(rTubo.degrees, 2)}°
                    </p>
                </div>
            </div>
            <p class="text-xs text-black/50 dark:text-white/50 leading-relaxed">
                Con pendientes de drenaje la diferencia entre el largo horizontal y el de la tubería es
                despreciable. La pendiente mínima y máxima según el diámetro la fija el reglamento de
                instalaciones sanitarias de su país.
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
