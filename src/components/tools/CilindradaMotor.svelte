<script lang="ts">
    // Formulas live in src/lib/calculators/engine-displacement.ts (covered by tests).
    import {
        BORE_STROKE_LABELS,
        computeCompressionRatio,
        computeDisplacement,
        type LengthUnit,
        MM_PER_INCH,
        requiredChamberVolume,
    } from '../../lib/calculators/engine-displacement'

    type CompressionMode = 'ratio' | 'chamber'

    // Defaults = page worked example: Toyota 1NZ-FE (1.5 L), 75.0 × 84.7 mm, 4 cylinders
    let unidad: LengthUnit = 'mm'
    let diametro = 75
    let carrera = 84.7
    let cilindros = 4

    let modoCompresion: CompressionMode = 'ratio'
    let camara = 40 // cc, illustrative value
    let relacionObjetivo = 10.5
    let juntaDiametro = 0 // mm
    let juntaEspesor = 0 // mm
    let deck = 0 // mm, + below the block
    let piston = 0 // cc, + dish, − dome

    $: d = computeDisplacement({ bore: diametro, stroke: carrera, cylinders: cilindros, unit: unidad })
    $: extras = {
        boreMm: d.boreMm,
        gasketBoreMm: juntaDiametro,
        gasketThicknessMm: juntaEspesor,
        deckHeightMm: deck,
        pistonVolumeCc: piston,
    }
    $: cr = computeCompressionRatio({ ...extras, sweptVolumeCc: d.unitCc, chamberCc: camara })
    $: inv = requiredChamberVolume({ ...extras, sweptVolumeCc: d.unitCc, targetRatio: relacionObjetivo })

    const fmt = (n: number, decimals = 2) =>
        Number.isFinite(n)
            ? n.toLocaleString('es-AR', { maximumFractionDigits: decimals, minimumFractionDigits: 0 })
            : '—'

    const round = (n: number, decimals: number) => Math.round(n * 10 ** decimals) / 10 ** decimals

    // Converts the entered bore and stroke so switching units keeps the same engine.
    function cambiarUnidad(nueva: LengthUnit) {
        if (nueva === unidad) return
        const factor = nueva === 'in' ? 1 / MM_PER_INCH : MM_PER_INCH
        const decimals = nueva === 'in' ? 3 : 1
        if (Number.isFinite(diametro)) diametro = round(diametro * factor, decimals)
        if (Number.isFinite(carrera)) carrera = round(carrera * factor, decimals)
        unidad = nueva
    }

    function reset() {
        unidad = 'mm'
        diametro = 75
        carrera = 84.7
        cilindros = 4
        modoCompresion = 'ratio'
        camara = 40
        relacionObjetivo = 10.5
        juntaDiametro = 0
        juntaEspesor = 0
        deck = 0
        piston = 0
    }
</script>

<div class="cilindrada-motor">
    <div class="mb-4" role="radiogroup" aria-label="Unidad de medida">
        <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
            Unidad del diámetro y la carrera
        </span>
        <div class="flex flex-wrap gap-4 text-sm text-black/75 dark:text-white/75">
            <label class="inline-flex items-center gap-2 cursor-pointer">
                <input
                    type="radio"
                    name="unidad-cilindrada"
                    value="mm"
                    checked={unidad === 'mm'}
                    on:change={() => cambiarUnidad('mm')}
                />
                Milímetros (mm)
            </label>
            <label class="inline-flex items-center gap-2 cursor-pointer">
                <input
                    type="radio"
                    name="unidad-cilindrada"
                    value="in"
                    checked={unidad === 'in'}
                    on:change={() => cambiarUnidad('in')}
                />
                Pulgadas (in)
            </label>
        </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <label class="block">
            <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                Diámetro del cilindro ({unidad})
            </span>
            <input type="number" bind:value={diametro} step={unidad === 'in' ? 0.001 : 0.1} min="0" class="tool-input" />
            <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                También llamado calibre o «bore»
            </span>
        </label>
        <label class="block">
            <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                Carrera del pistón ({unidad})
            </span>
            <input type="number" bind:value={carrera} step={unidad === 'in' ? 0.001 : 0.1} min="0" class="tool-input" />
            <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                Recorrido del pistón entre el PMS y el PMI («stroke»)
            </span>
        </label>
        <label class="block">
            <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                Número de cilindros
            </span>
            <input type="number" bind:value={cilindros} step="1" min="1" max="16" class="tool-input" />
            <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                De 1 a 16. Una moto monocilíndrica: 1
            </span>
        </label>
    </div>

    <div class="tool-result-card">
        <p class="text-xs uppercase tracking-[0.18em] font-semibold text-[var(--primary)] mb-4">
            Cilindrada
        </p>

        {#if !d.valid}
            <p class="text-sm text-black/70 dark:text-white/70 leading-relaxed">{d.error}</p>
        {:else}
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                    <p class="text-sm text-black/55 dark:text-white/55 mb-1">Cilindrada total</p>
                    <p class="text-3xl md:text-4xl font-bold text-[var(--deep-text)] dark:text-white/95">
                        {fmt(d.totalCc, 1)} <span class="text-xl md:text-2xl">cc</span>
                    </p>
                    <p class="text-xs text-black/45 dark:text-white/45 mt-1">
                        = {fmt(d.totalLiters, 3)} L · {fmt(d.totalCubicInches, 1)} in³ (pulgadas cúbicas)
                    </p>
                </div>
                <div>
                    <p class="text-sm text-black/55 dark:text-white/55 mb-1">Cilindrada unitaria (por cilindro)</p>
                    <p class="text-3xl md:text-4xl font-bold text-[var(--deep-text)] dark:text-white/95">
                        {fmt(d.unitCc, 1)} <span class="text-xl md:text-2xl">cc</span>
                    </p>
                    <p class="text-xs text-black/45 dark:text-white/45 mt-1">
                        = {fmt(d.unitLiters, 4)} L · {fmt(d.unitCubicInches, 2)} in³
                    </p>
                </div>
            </div>

            <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                <div class="tool-result-metric">
                    <p class="text-xs text-black/55 dark:text-white/55 mb-1">Diámetro / carrera</p>
                    <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(d.boreStrokeRatio, 3)}</p>
                    <p class="text-xs text-black/50 dark:text-white/50">relación D/S</p>
                </div>
                <div class="tool-result-metric col-span-2 md:col-span-3">
                    <p class="text-xs text-black/55 dark:text-white/55 mb-1">Tipo de motor</p>
                    <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">
                        {d.boreStrokeClass ? BORE_STROKE_LABELS[d.boreStrokeClass] : '—'}
                    </p>
                    <p class="text-xs text-black/50 dark:text-white/50">
                        Cuadrado: relación entre 0,99 y 1,01 (convención de esta calculadora)
                    </p>
                </div>
            </div>

            <p class="text-xs text-black/50 dark:text-white/50 leading-relaxed">
                En mm: {fmt(d.boreMm, 2)} × {fmt(d.strokeMm, 2)} mm. Las cifras comerciales van redondeadas:
                el motor «1.5» del ejemplo tiene en realidad 1.497 cc. La fórmula es la misma para motores
                de 2 y de 4 tiempos.
            </p>
        {/if}
    </div>

    <div class="mt-10 mb-4" role="radiogroup" aria-label="Cálculo de compresión">
        <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
            Relación de compresión: qué conoce
        </span>
        <div class="flex flex-wrap gap-4 text-sm text-black/75 dark:text-white/75">
            <label class="inline-flex items-center gap-2 cursor-pointer">
                <input type="radio" bind:group={modoCompresion} value="ratio" />
                El volumen de la cámara (calcular la relación)
            </label>
            <label class="inline-flex items-center gap-2 cursor-pointer">
                <input type="radio" bind:group={modoCompresion} value="chamber" />
                La relación que busca (calcular el volumen de cámara)
            </label>
        </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        {#if modoCompresion === 'ratio'}
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Volumen de la cámara de combustión (cc)
                </span>
                <input type="number" bind:value={camara} step="0.1" min="0" class="tool-input" />
                <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                    Medido con bureta en la culata. Si no detalla junta, deck y pistón, ingrese aquí el volumen total
                </span>
            </label>
        {:else}
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Relación de compresión objetivo (:1)
                </span>
                <input type="number" bind:value={relacionObjetivo} step="0.1" min="1" class="tool-input" />
                <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                    Por ejemplo, 10,5 para 10,5:1
                </span>
            </label>
        {/if}
    </div>

    <details class="mb-8 p-4 rounded-lg bg-black/[0.02] dark:bg-white/[0.03] border border-black/[0.05] dark:border-white/[0.06]">
        <summary class="text-sm font-semibold cursor-pointer text-black/70 dark:text-white/70">
            Volúmenes adicionales (opcional): junta, deck y pistón
        </summary>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Diámetro interior de la junta (mm)
                </span>
                <input type="number" bind:value={juntaDiametro} step="0.1" min="0" class="tool-input" />
                <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                    Junta de culata (empaque de cabeza). Suele ser algo mayor que el diámetro del cilindro
                </span>
            </label>
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Espesor comprimido de la junta (mm)
                </span>
                <input type="number" bind:value={juntaEspesor} step="0.05" min="0" class="tool-input" />
                <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                    0 si no la considera
                </span>
            </label>
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Altura de deck (mm)
                </span>
                <input type="number" bind:value={deck} step="0.05" class="tool-input" />
                <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                    Positiva si el pistón queda bajo el plano del bloque en el PMS; negativa si sobresale
                </span>
            </label>
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Volumen del pistón (cc)
                </span>
                <input type="number" bind:value={piston} step="0.1" class="tool-input" />
                <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                    Positivo si es cóncavo o tiene rebajes de válvulas; negativo si tiene domo
                </span>
            </label>
        </div>
    </details>

    <div class="tool-result-card">
        <p class="text-xs uppercase tracking-[0.18em] font-semibold text-[var(--primary)] mb-4">
            Relación de compresión
        </p>

        {#if modoCompresion === 'ratio'}
            {#if !cr.valid}
                <p class="text-sm text-black/70 dark:text-white/70 leading-relaxed">{cr.error}</p>
            {:else}
                <div class="mb-6">
                    <p class="text-sm text-black/55 dark:text-white/55 mb-1">Relación de compresión geométrica</p>
                    <p class="text-3xl md:text-4xl font-bold text-[var(--deep-text)] dark:text-white/95">
                        {fmt(cr.compressionRatio, 2)}<span class="text-xl md:text-2xl">:1</span>
                    </p>
                    <p class="text-xs text-black/45 dark:text-white/45 mt-1">
                        ({fmt(d.unitCc, 1)} + {fmt(cr.clearanceVolumeCc, 2)}) / {fmt(cr.clearanceVolumeCc, 2)} cc, por cilindro
                    </p>
                </div>
                <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
                    <div class="tool-result-metric">
                        <p class="text-xs text-black/55 dark:text-white/55 mb-1">Volumen total en el PMS</p>
                        <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(cr.clearanceVolumeCc, 2)}</p>
                        <p class="text-xs text-black/50 dark:text-white/50">cc (Vc)</p>
                    </div>
                    <div class="tool-result-metric">
                        <p class="text-xs text-black/55 dark:text-white/55 mb-1">Volumen de la junta</p>
                        <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(cr.gasketVolumeCc, 2)}</p>
                        <p class="text-xs text-black/50 dark:text-white/50">cc</p>
                    </div>
                    <div class="tool-result-metric">
                        <p class="text-xs text-black/55 dark:text-white/55 mb-1">Volumen de deck</p>
                        <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(cr.deckVolumeCc, 2)}</p>
                        <p class="text-xs text-black/50 dark:text-white/50">cc</p>
                    </div>
                    <div class="tool-result-metric">
                        <p class="text-xs text-black/55 dark:text-white/55 mb-1">Volumen del pistón</p>
                        <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(piston, 2)}</p>
                        <p class="text-xs text-black/50 dark:text-white/50">cc</p>
                    </div>
                </div>
            {/if}
        {:else if !inv.valid}
            <p class="text-sm text-black/70 dark:text-white/70 leading-relaxed">{inv.error}</p>
        {:else}
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                <div>
                    <p class="text-sm text-black/55 dark:text-white/55 mb-1">Volumen de cámara necesario</p>
                    <p class="text-3xl md:text-4xl font-bold text-[var(--deep-text)] dark:text-white/95">
                        {fmt(inv.chamberCc, 2)} <span class="text-xl md:text-2xl">cc</span>
                    </p>
                    <p class="text-xs text-black/45 dark:text-white/45 mt-1">
                        Volumen en la culata, descontando junta, deck y pistón
                    </p>
                </div>
                <div>
                    <p class="text-sm text-black/55 dark:text-white/55 mb-1">Volumen total en el PMS</p>
                    <p class="text-3xl md:text-4xl font-bold text-[var(--deep-text)] dark:text-white/95">
                        {fmt(inv.clearanceVolumeCc, 2)} <span class="text-xl md:text-2xl">cc</span>
                    </p>
                    <p class="text-xs text-black/45 dark:text-white/45 mt-1">
                        Vc = {fmt(d.unitCc, 1)} / ({fmt(relacionObjetivo, 2)} − 1)
                    </p>
                </div>
            </div>
        {/if}

        <p class="text-xs text-black/50 dark:text-white/50 leading-relaxed mt-4">
            Es la relación geométrica. En motores de 2 tiempos algunos fabricantes publican una relación
            «corregida», medida desde el cierre de la lumbrera de escape, que es menor.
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
