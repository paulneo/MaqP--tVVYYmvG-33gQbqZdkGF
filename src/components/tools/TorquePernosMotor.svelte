<script lang="ts">
    // Formulas and thread/grade data live in src/lib/calculators/bolt-torque.ts (covered by tests).
    import {
        computeBoltTorque,
        computeEngine,
        INCH_SIZES,
        METRIC_CLASSES,
        METRIC_SIZES,
        NUT_FACTORS,
        type PowerUnit,
        SAE_GRADES,
        type ThreadSystem,
        type TorqueUnit,
    } from '../../lib/calculators/bolt-torque'

    type Mode = 'bolt' | 'engine'

    let modo: Mode = 'bolt'

    // Bolt tightening
    let sistema: ThreadSystem = 'metric'
    let medidaMetrica = 'M10'
    let medidaPulgada = '1/2'
    let pasoMetrico: 'coarse' | 'fine' = 'coarse'
    let pasoFino = 1.25 // mm
    let roscaPulgada: 'unc' | 'unf' = 'unc'
    let clase = '8.8'
    let grado = '5'
    let lubricacion = 'dry'
    let kPersonalizado = 0.2
    let precargaOpcion: '75' | '90' | 'custom' = '75'
    let precargaPersonalizada = 75 // %

    // Engine torque and power
    let conocido: 'torque' | 'power' = 'torque'
    let torque = 350
    let unidadTorque: TorqueUnit = 'Nm'
    let potencia = 100
    let unidadPotencia: PowerUnit = 'kW'
    let rpm = 3000

    $: metrica = METRIC_SIZES.find((s) => s.label === medidaMetrica) ?? METRIC_SIZES[3]
    $: pulgada = INCH_SIZES.find((s) => s.label === medidaPulgada) ?? INCH_SIZES[4]
    $: k = lubricacion === 'custom' ? kPersonalizado : (NUT_FACTORS.find((f) => f.id === lubricacion)?.k ?? Number.NaN)
    $: precarga = precargaOpcion === 'custom' ? precargaPersonalizada : Number(precargaOpcion)
    $: perno = computeBoltTorque(
        sistema === 'metric'
            ? {
                  system: 'metric',
                  diameter: metrica.d,
                  pitch: pasoMetrico === 'coarse' ? metrica.pitch : pasoFino,
                  grade: clase,
                  nutFactor: k,
                  preloadPercent: precarga,
              }
            : {
                  system: 'inch',
                  diameter: pulgada.d,
                  pitch: roscaPulgada === 'unc' ? pulgada.unc : pulgada.unf,
                  grade: grado,
                  nutFactor: k,
                  preloadPercent: precarga,
              },
    )
    $: motor = computeEngine({
        known: conocido,
        torque,
        torqueUnit: unidadTorque,
        power: potencia,
        powerUnit: unidadPotencia,
        rpm,
    })

    const fmt = (n: number, decimals = 2) =>
        Number.isFinite(n)
            ? n.toLocaleString('es-AR', { maximumFractionDigits: decimals, minimumFractionDigits: 0 })
            : '—'

    function reset() {
        modo = 'bolt'
        sistema = 'metric'
        medidaMetrica = 'M10'
        medidaPulgada = '1/2'
        pasoMetrico = 'coarse'
        pasoFino = 1.25
        roscaPulgada = 'unc'
        clase = '8.8'
        grado = '5'
        lubricacion = 'dry'
        kPersonalizado = 0.2
        precargaOpcion = '75'
        precargaPersonalizada = 75
        conocido = 'torque'
        torque = 350
        unidadTorque = 'Nm'
        potencia = 100
        unidadPotencia = 'kW'
        rpm = 3000
    }
</script>

<div class="torque-pernos-motor">
    <div class="mb-4" role="radiogroup" aria-label="Qué desea calcular">
        <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
            Qué desea calcular
        </span>
        <div class="flex flex-wrap gap-4 text-sm text-black/75 dark:text-white/75">
            <label class="inline-flex items-center gap-2 cursor-pointer">
                <input type="radio" bind:group={modo} value="bolt" />
                Torque de apriete de pernos (tornillos)
            </label>
            <label class="inline-flex items-center gap-2 cursor-pointer">
                <input type="radio" bind:group={modo} value="engine" />
                Torque y potencia del motor
            </label>
        </div>
    </div>

    {#if modo === 'bolt'}
        <div class="mb-4" role="radiogroup" aria-label="Sistema de rosca">
            <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                Sistema de rosca
            </span>
            <div class="flex flex-wrap gap-4 text-sm text-black/75 dark:text-white/75">
                <label class="inline-flex items-center gap-2 cursor-pointer">
                    <input type="radio" bind:group={sistema} value="metric" />
                    Métrico (ISO 898-1)
                </label>
                <label class="inline-flex items-center gap-2 cursor-pointer">
                    <input type="radio" bind:group={sistema} value="inch" />
                    En pulgadas (SAE J429)
                </label>
            </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            {#if sistema === 'metric'}
                <label class="block">
                    <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                        Medida
                    </span>
                    <select bind:value={medidaMetrica} class="tool-input">
                        {#each METRIC_SIZES as s}
                            <option value={s.label}>{s.label} × {fmt(s.pitch)}</option>
                        {/each}
                    </select>
                    <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                        Diámetro nominal y paso grueso en mm
                    </span>
                </label>
                <label class="block">
                    <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                        Paso de rosca
                    </span>
                    <select bind:value={pasoMetrico} class="tool-input">
                        <option value="coarse">Grueso (estándar): {fmt(metrica.pitch)} mm</option>
                        <option value="fine">Fino (ingresar paso)</option>
                    </select>
                    {#if pasoMetrico === 'fine'}
                        <input
                            type="number"
                            bind:value={pasoFino}
                            step="0.25"
                            min="0"
                            aria-label="Paso fino (mm)"
                            class="tool-input mt-2"
                        />
                        <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                            Paso en mm, por ejemplo 1,25 en M10 × 1,25
                        </span>
                    {/if}
                </label>
                <label class="block">
                    <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                        Clase de resistencia
                    </span>
                    <select bind:value={clase} class="tool-input">
                        {#each METRIC_CLASSES as c}
                            <option value={c}>{c}</option>
                        {/each}
                    </select>
                    <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                        Número grabado en la cabeza del perno
                    </span>
                </label>
            {:else}
                <label class="block">
                    <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                        Medida (pulgadas)
                    </span>
                    <select bind:value={medidaPulgada} class="tool-input">
                        {#each INCH_SIZES as s}
                            <option value={s.label}>{s.label}"</option>
                        {/each}
                    </select>
                </label>
                <label class="block">
                    <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                        Rosca
                    </span>
                    <select bind:value={roscaPulgada} class="tool-input">
                        <option value="unc">UNC (gruesa): {pulgada.unc} hilos/in</option>
                        <option value="unf">UNF (fina): {pulgada.unf} hilos/in</option>
                    </select>
                </label>
                <label class="block">
                    <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                        Grado SAE
                    </span>
                    <select bind:value={grado} class="tool-input">
                        {#each SAE_GRADES as g}
                            <option value={g}>Grado {g}</option>
                        {/each}
                    </select>
                    <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                        Cabeza lisa: grado 2 · 3 rayas: grado 5 · 6 rayas: grado 8
                    </span>
                </label>
            {/if}
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Lubricación y acabado (factor K)
                </span>
                <select bind:value={lubricacion} class="tool-input">
                    {#each NUT_FACTORS as f}
                        <option value={f.id}>{f.label}: K = {f.k.toFixed(2).replace('.', ',')}</option>
                    {/each}
                    <option value="custom">Otro valor de K</option>
                </select>
                {#if lubricacion === 'custom'}
                    <input
                        type="number"
                        bind:value={kPersonalizado}
                        step="0.01"
                        min="0"
                        aria-label="Factor K personalizado"
                        class="tool-input mt-2"
                    />
                {/if}
                <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                    Valores típicos de referencia. Con lubricante, el mismo torque aprieta más
                </span>
            </label>
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Precarga (% de la carga de prueba)
                </span>
                <select bind:value={precargaOpcion} class="tool-input">
                    <option value="75">75 %: unión desmontable (perno reutilizable)</option>
                    <option value="90">90 %: unión permanente</option>
                    <option value="custom">Otro porcentaje</option>
                </select>
                {#if precargaOpcion === 'custom'}
                    <input
                        type="number"
                        bind:value={precargaPersonalizada}
                        step="1"
                        min="1"
                        max="100"
                        aria-label="Precarga personalizada (%)"
                        class="tool-input mt-2"
                    />
                {/if}
                <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                    Regla práctica habitual; el manual del equipo manda
                </span>
            </label>
        </div>

        <div class="tool-result-card">
            <p class="text-xs uppercase tracking-[0.18em] font-semibold text-[var(--primary)] mb-4">
                Resultado
            </p>

            {#if !perno.valid}
                <p class="text-sm text-black/70 dark:text-white/70 leading-relaxed">{perno.error}</p>
            {:else}
                <div class="mb-6">
                    <p class="text-sm text-black/55 dark:text-white/55 mb-1">Torque de apriete</p>
                    <p class="text-3xl md:text-4xl font-bold text-[var(--deep-text)] dark:text-white/95">
                        {fmt(perno.torqueNm, 1)} <span class="text-xl md:text-2xl">N·m</span>
                    </p>
                    <p class="text-xs text-black/45 dark:text-white/45 mt-1">
                        ≈ {fmt(perno.torqueLbFt, 1)} lb·ft · {fmt(perno.torqueKgfm, 2)} kgf·m
                    </p>
                </div>

                <div class="mb-2 text-sm font-semibold text-black/70 dark:text-white/70 uppercase tracking-wide text-[0.72rem]">
                    Detalle
                </div>
                <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                    <div class="tool-result-metric">
                        <p class="text-xs text-black/55 dark:text-white/55 mb-1">Precarga</p>
                        <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(perno.preload, 1)}</p>
                        <p class="text-xs text-black/50 dark:text-white/50">kN ({fmt(perno.preloadLbf, 0)} lbf)</p>
                    </div>
                    <div class="tool-result-metric">
                        <p class="text-xs text-black/55 dark:text-white/55 mb-1">Carga de prueba</p>
                        <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(perno.proofLoad, 1)}</p>
                        <p class="text-xs text-black/50 dark:text-white/50">kN</p>
                    </div>
                    <div class="tool-result-metric">
                        <p class="text-xs text-black/55 dark:text-white/55 mb-1">Área resistente</p>
                        <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(perno.stressArea, 1)}</p>
                        <p class="text-xs text-black/50 dark:text-white/50">mm² ({fmt(perno.stressAreaIn2, 4)} in²)</p>
                    </div>
                    <div class="tool-result-metric">
                        <p class="text-xs text-black/55 dark:text-white/55 mb-1">Esfuerzo de prueba</p>
                        <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(perno.proofStress, 0)}</p>
                        <p class="text-xs text-black/50 dark:text-white/50">MPa ({fmt(perno.proofStressPsi, 0)} psi)</p>
                    </div>
                </div>

                <p class="text-xs text-black/50 dark:text-white/50 leading-relaxed">
                    Valor de referencia calculado con T = K × F × d. Si el fabricante del vehículo o del
                    equipo publica un torque, use siempre ese valor; los pernos de culata, bielas y otros
                    que se aprietan por torque más ángulo siguen exclusivamente el procedimiento del manual.
                </p>
            {/if}
        </div>
    {:else}
        <div class="mb-4" role="radiogroup" aria-label="Qué dato conoce">
            <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                Qué dato conoce
            </span>
            <div class="flex flex-wrap gap-4 text-sm text-black/75 dark:text-white/75">
                <label class="inline-flex items-center gap-2 cursor-pointer">
                    <input type="radio" bind:group={conocido} value="torque" />
                    El torque (calcular potencia)
                </label>
                <label class="inline-flex items-center gap-2 cursor-pointer">
                    <input type="radio" bind:group={conocido} value="power" />
                    La potencia (calcular torque)
                </label>
            </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {#if conocido === 'torque'}
                <label class="block">
                    <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                        Torque del motor
                    </span>
                    <div class="flex gap-2">
                        <input type="number" bind:value={torque} step="1" min="0" class="tool-input" />
                        <select bind:value={unidadTorque} aria-label="Unidad de torque" class="tool-input">
                            <option value="Nm">N·m</option>
                            <option value="lbft">lb·ft</option>
                            <option value="kgfm">kgf·m</option>
                        </select>
                    </div>
                </label>
            {:else}
                <label class="block">
                    <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                        Potencia del motor
                    </span>
                    <div class="flex gap-2">
                        <input type="number" bind:value={potencia} step="1" min="0" class="tool-input" />
                        <select bind:value={unidadPotencia} aria-label="Unidad de potencia" class="tool-input">
                            <option value="kW">kW</option>
                            <option value="hp">HP</option>
                            <option value="cv">CV</option>
                        </select>
                    </div>
                </label>
            {/if}
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Régimen del motor (rpm)
                </span>
                <input type="number" bind:value={rpm} step="100" min="0" class="tool-input" />
                <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                    El torque y la potencia deben corresponder a las mismas rpm
                </span>
            </label>
        </div>

        <div class="tool-result-card">
            <p class="text-xs uppercase tracking-[0.18em] font-semibold text-[var(--primary)] mb-4">
                Resultado
            </p>

            {#if !motor.valid}
                <p class="text-sm text-black/70 dark:text-white/70 leading-relaxed">{motor.error}</p>
            {:else}
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                        <p class="text-sm text-black/55 dark:text-white/55 mb-1">Potencia</p>
                        <p class="text-3xl md:text-4xl font-bold text-[var(--deep-text)] dark:text-white/95">
                            {fmt(motor.powerKw, 2)} <span class="text-xl md:text-2xl">kW</span>
                        </p>
                        <p class="text-xs text-black/45 dark:text-white/45 mt-1">
                            ≈ {fmt(motor.powerHp, 1)} HP · {fmt(motor.powerCv, 1)} CV
                        </p>
                    </div>
                    <div>
                        <p class="text-sm text-black/55 dark:text-white/55 mb-1">Torque</p>
                        <p class="text-3xl md:text-4xl font-bold text-[var(--deep-text)] dark:text-white/95">
                            {fmt(motor.torqueNm, 1)} <span class="text-xl md:text-2xl">N·m</span>
                        </p>
                        <p class="text-xs text-black/45 dark:text-white/45 mt-1">
                            ≈ {fmt(motor.torqueLbFt, 1)} lb·ft · {fmt(motor.torqueKgfm, 2)} kgf·m
                        </p>
                    </div>
                </div>

                <p class="text-xs text-black/50 dark:text-white/50 leading-relaxed">
                    P (kW) = T (N·m) × rpm / 9549 · HP = lb·ft × rpm / 5252. HP es el caballo de fuerza
                    mecánico (745,7 W); CV es el caballo de vapor métrico (735,5 W). El resultado vale para un
                    mismo punto de la curva del motor: el torque máximo y la potencia máxima ocurren a rpm
                    distintas.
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
