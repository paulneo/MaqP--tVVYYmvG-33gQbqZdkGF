<script lang="ts">
    // Formulas live in src/lib/calculators/tire-size.ts (covered by tests).
    import {
        compareTires,
        computeTire,
        DIAMETER_GUIDE_PERCENT,
        LOAD_INDEX_MAX,
        LOAD_INDEX_MIN,
    } from '../../lib/calculators/tire-size'

    type Mode = 'size' | 'compare'

    let modo: Mode = 'size'
    let medida = '205/55 R16 91V'
    let original = '205/55 R16'
    let nueva = '215/60 R16'
    let velocidad = 80 // km/h on the speedometer

    $: t = computeTire(medida)
    $: c = compareTires({ original, replacement: nueva, indicatedSpeed: velocidad })

    const fmt = (n: number, decimals = 2) =>
        Number.isFinite(n)
            ? n.toLocaleString('es-AR', { maximumFractionDigits: decimals, minimumFractionDigits: 0 })
            : '—'

    const fmtSigned = (n: number, decimals = 2) => {
        if (!Number.isFinite(n)) return '—'
        const rounded = Number(n.toFixed(decimals))
        if (rounded === 0) return fmt(0, decimals)
        return `${rounded > 0 ? '+' : '−'}${fmt(Math.abs(rounded), decimals)}`
    }

    function reset() {
        modo = 'size'
        medida = '205/55 R16 91V'
        original = '205/55 R16'
        nueva = '215/60 R16'
        velocidad = 80
    }
</script>

<div class="llantas-rines">
    <div class="mb-4" role="radiogroup" aria-label="Modo de cálculo">
        <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
            Qué quiere calcular
        </span>
        <div class="flex flex-wrap gap-4 text-sm text-black/75 dark:text-white/75">
            <label class="inline-flex items-center gap-2 cursor-pointer">
                <input type="radio" bind:group={modo} value="size" />
                Medidas de una llanta
            </label>
            <label class="inline-flex items-center gap-2 cursor-pointer">
                <input type="radio" bind:group={modo} value="compare" />
                Comparar dos medidas (original y nueva)
            </label>
        </div>
    </div>

    {#if modo === 'size'}
        <div class="grid grid-cols-1 gap-4 mb-8">
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Medida de la llanta
                </span>
                <input
                    type="text"
                    bind:value={medida}
                    class="tool-input"
                    autocomplete="off"
                    spellcheck="false"
                    placeholder="205/55 R16 91V"
                />
                <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                    Cópiela del flanco: 205/55 R16, 205/55R16, 120/70 ZR17 (moto) o 31x10.50 R15. Si agrega el
                    índice de carga y el código de velocidad (91V), también se decodifican
                </span>
            </label>
        </div>

        <div class="tool-result-card">
            <p class="text-xs uppercase tracking-[0.18em] font-semibold text-[var(--primary)] mb-4">
                Resultado
            </p>

            {#if !t.valid}
                <p class="text-sm text-black/70 dark:text-white/70 leading-relaxed">{t.error}</p>
            {:else}
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                        <p class="text-sm text-black/55 dark:text-white/55 mb-1">Diámetro total ({t.label})</p>
                        <p class="text-3xl md:text-4xl font-bold text-[var(--deep-text)] dark:text-white/95">
                            {fmt(t.diameterMm, 1)} <span class="text-xl md:text-2xl">mm</span>
                        </p>
                        <p class="text-xs text-black/45 dark:text-white/45 mt-1">
                            ≈ {fmt(t.diameterIn, 2)} pulgadas · radio {fmt(t.diameterMm / 2, 1)} mm
                        </p>
                    </div>
                    <div>
                        <p class="text-sm text-black/55 dark:text-white/55 mb-1">Alto del flanco</p>
                        <p class="text-3xl md:text-4xl font-bold text-[var(--deep-text)] dark:text-white/95">
                            {fmt(t.sidewallMm, 1)} <span class="text-xl md:text-2xl">mm</span>
                        </p>
                        <p class="text-xs text-black/45 dark:text-white/45 mt-1">
                            ≈ {fmt(t.sidewallMm / 25.4, 2)} in · serie {fmt(t.aspectRatio, 1)} % del ancho
                        </p>
                    </div>
                </div>

                <div class="mb-2 text-sm font-semibold text-black/70 dark:text-white/70 uppercase tracking-wide text-[0.72rem]">
                    Detalle
                </div>
                <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                    <div class="tool-result-metric">
                        <p class="text-xs text-black/55 dark:text-white/55 mb-1">Circunferencia</p>
                        <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(t.circumferenceMm, 0)}</p>
                        <p class="text-xs text-black/50 dark:text-white/50">mm ({fmt(t.circumferenceMm / 1000, 3)} m)</p>
                    </div>
                    <div class="tool-result-metric">
                        <p class="text-xs text-black/55 dark:text-white/55 mb-1">Vueltas por km</p>
                        <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(t.revsPerKm, 1)}</p>
                        <p class="text-xs text-black/50 dark:text-white/50">teóricas, sin carga</p>
                    </div>
                    <div class="tool-result-metric">
                        <p class="text-xs text-black/55 dark:text-white/55 mb-1">Ancho</p>
                        <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(t.widthMm, 1)}</p>
                        <p class="text-xs text-black/50 dark:text-white/50">mm ({fmt(t.widthMm / 25.4, 2)} in)</p>
                    </div>
                    <div class="tool-result-metric">
                        <p class="text-xs text-black/55 dark:text-white/55 mb-1">Rin (aro)</p>
                        <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(t.rimIn, 1)}</p>
                        <p class="text-xs text-black/50 dark:text-white/50">pulgadas ({fmt(t.rimMm, 1)} mm)</p>
                    </div>
                </div>

                {#if t.loadIndex !== null || t.speedSymbol !== null}
                    <div class="mb-2 text-sm font-semibold text-black/70 dark:text-white/70 uppercase tracking-wide text-[0.72rem]">
                        Índice de carga y código de velocidad
                    </div>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                        <div class="tool-result-metric">
                            <p class="text-xs text-black/55 dark:text-white/55 mb-1">
                                Índice de carga {t.loadIndex}{t.loadIndexDual !== null ? `/${t.loadIndexDual}` : ''}
                            </p>
                            {#if Number.isFinite(t.loadKg)}
                                <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">
                                    {fmt(t.loadKg, 0)} kg{Number.isFinite(t.loadKgDual) ? ` / ${fmt(t.loadKgDual, 0)} kg` : ''}
                                </p>
                                <p class="text-xs text-black/50 dark:text-white/50">
                                    carga máxima por llanta{t.loadIndexDual !== null ? ' (montaje sencillo / doble)' : ''}
                                </p>
                            {:else}
                                <p class="text-sm text-black/60 dark:text-white/60">
                                    Fuera de la tabla incluida ({LOAD_INDEX_MIN} a {LOAD_INDEX_MAX}).
                                </p>
                            {/if}
                        </div>
                        <div class="tool-result-metric">
                            <p class="text-xs text-black/55 dark:text-white/55 mb-1">Código de velocidad {t.speedSymbol}</p>
                            {#if Number.isFinite(t.speedKmh)}
                                <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">
                                    {t.speedAbove ? 'más de ' : ''}{fmt(t.speedKmh, 0)} km/h
                                </p>
                                <p class="text-xs text-black/50 dark:text-white/50">velocidad máxima a la carga indicada</p>
                            {:else}
                                <p class="text-sm text-black/60 dark:text-white/60">Símbolo de velocidad no reconocido.</p>
                            {/if}
                        </div>
                    </div>
                {/if}

                <p class="text-xs text-black/50 dark:text-white/50 leading-relaxed">
                    {#if t.zr}La marca ZR indica una llanta apta para más de 240 km/h. {/if}Son medidas
                    nominales de la llanta nueva y sin carga: la medida real varía un poco entre marcas y
                    modelos, y con la carga y el desgaste el radio de rodadura es algo menor.
                </p>
            {/if}
        </div>
    {:else}
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Medida original
                </span>
                <input type="text" bind:value={original} class="tool-input" autocomplete="off" spellcheck="false" />
                <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                    La de fábrica (etiqueta de la puerta o manual)
                </span>
            </label>
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Medida nueva
                </span>
                <input type="text" bind:value={nueva} class="tool-input" autocomplete="off" spellcheck="false" />
                <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                    La que piensa montar
                </span>
            </label>
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Velocímetro (km/h)
                </span>
                <input type="number" bind:value={velocidad} step="10" min="1" max="400" class="tool-input" />
                <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                    Velocidad que marca el tablero
                </span>
            </label>
        </div>

        <div class="tool-result-card">
            <p class="text-xs uppercase tracking-[0.18em] font-semibold text-[var(--primary)] mb-4">
                Resultado
            </p>

            {#if !c.valid}
                <p class="text-sm text-black/70 dark:text-white/70 leading-relaxed">{c.error}</p>
            {:else}
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                        <p class="text-sm text-black/55 dark:text-white/55 mb-1">Diferencia de diámetro</p>
                        <p class="text-3xl md:text-4xl font-bold text-[var(--deep-text)] dark:text-white/95">
                            {fmtSigned(c.diameterDiffPercent, 2)} <span class="text-xl md:text-2xl">%</span>
                        </p>
                        <p class="text-xs text-black/45 dark:text-white/45 mt-1">
                            {fmtSigned(c.diameterDiffMm, 1)} mm ({fmt(c.original.diameterMm, 1)} → {fmt(c.replacement.diameterMm, 1)} mm)
                        </p>
                    </div>
                    <div>
                        <p class="text-sm text-black/55 dark:text-white/55 mb-1">
                            Velocidad real con {fmt(velocidad, 0)} km/h en el velocímetro
                        </p>
                        <p class="text-3xl md:text-4xl font-bold text-[var(--deep-text)] dark:text-white/95">
                            {fmt(c.realSpeedAtIndicated, 1)} <span class="text-xl md:text-2xl">km/h</span>
                        </p>
                        <p class="text-xs text-black/45 dark:text-white/45 mt-1">
                            Con 100 km/h marcados: {fmt(c.realSpeedAt100, 1)} km/h reales
                        </p>
                    </div>
                </div>

                <p
                    class="mb-6 text-sm leading-relaxed p-3 rounded-lg {c.withinGuide
                        ? 'bg-black/[0.03] dark:bg-white/[0.05] text-black/70 dark:text-white/70'
                        : 'bg-[var(--primary)]/10 text-[var(--deep-text)] dark:text-white/85'}"
                >
                    {#if c.withinGuide}
                        Dentro de ±{DIAMETER_GUIDE_PERCENT} % de diferencia de diámetro, la regla práctica de
                        taller más usada.
                    {:else}
                        Fuera de ±{DIAMETER_GUIDE_PERCENT} % de diferencia de diámetro, la regla práctica de taller
                        más usada: revise holguras, velocímetro y la homologación del vehículo antes de montarla.
                    {/if}
                    Es una referencia, no una norma: mandan el fabricante del vehículo y el reglamento de su país.
                </p>

                <div class="mb-2 text-sm font-semibold text-black/70 dark:text-white/70 uppercase tracking-wide text-[0.72rem]">
                    Detalle
                </div>
                <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                    <div class="tool-result-metric">
                        <p class="text-xs text-black/55 dark:text-white/55 mb-1">Odómetro</p>
                        <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmtSigned(c.distanceErrorPer100, 2)}</p>
                        <p class="text-xs text-black/50 dark:text-white/50">
                            km cada 100 km marcados ({fmt(c.realDistancePer100, 2)} km reales)
                        </p>
                    </div>
                    <div class="tool-result-metric">
                        <p class="text-xs text-black/55 dark:text-white/55 mb-1">Flanco</p>
                        <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmtSigned(c.sidewallDiffMm, 1)}</p>
                        <p class="text-xs text-black/50 dark:text-white/50">
                            mm ({fmt(c.original.sidewallMm, 1)} → {fmt(c.replacement.sidewallMm, 1)})
                        </p>
                    </div>
                    <div class="tool-result-metric">
                        <p class="text-xs text-black/55 dark:text-white/55 mb-1">Ancho</p>
                        <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmtSigned(c.widthDiffMm, 1)}</p>
                        <p class="text-xs text-black/50 dark:text-white/50">
                            mm ({fmt(c.original.widthMm, 1)} → {fmt(c.replacement.widthMm, 1)})
                        </p>
                    </div>
                    <div class="tool-result-metric">
                        <p class="text-xs text-black/55 dark:text-white/55 mb-1">Altura al piso</p>
                        <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmtSigned(c.rideHeightChangeMm, 1)}</p>
                        <p class="text-xs text-black/50 dark:text-white/50">
                            mm en el eje · rin {fmtSigned(c.rimDiffIn, 1)} in
                        </p>
                    </div>
                </div>

                <p class="text-xs text-black/50 dark:text-white/50 leading-relaxed">
                    Supone que el velocímetro marcaba exacto con la medida original. Una llanta más grande hace
                    que el vehículo vaya más rápido de lo que marca el tablero; una más chica, más lento.
                </p>
            {/if}
        </div>
    {/if}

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
