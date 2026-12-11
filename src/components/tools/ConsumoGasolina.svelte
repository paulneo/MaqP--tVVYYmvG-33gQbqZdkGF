<script lang="ts">
    // Formulas live in src/lib/calculators/fuel-economy.ts (covered by tests).
    import {
        type ConsumptionUnit,
        computeFuelEconomy,
        computeTripCost,
        distanceFromOdometer,
    } from '../../lib/calculators/fuel-economy'

    type Mode = 'economy' | 'trip'
    type DistanceSource = 'odometer' | 'distance'

    let modo: Mode = 'economy'

    // Rendimiento (full-tank method)
    let fuenteDistancia: DistanceSource = 'odometer'
    let odometroInicial = 12350 // km
    let odometroFinal = 12800 // km
    let kmRecorridos = 450 // km
    let litrosCargados = 36 // L

    // Costo de viaje
    let distanciaViaje = 350 // km, one way
    let consumo = 12.5
    let unidadConsumo: ConsumptionUnit = 'kmPerLiter'
    let precioLitro = 24
    let idaYVuelta = true
    let personas = 4

    $: odometro = distanceFromOdometer({ start: odometroInicial, end: odometroFinal })
    $: distancia = fuenteDistancia === 'odometer' ? odometro.distanceKm : kmRecorridos
    $: r =
        fuenteDistancia === 'odometer' && !odometro.valid
            ? { ...computeFuelEconomy({ distanceKm: Number.NaN, liters: litrosCargados }), error: odometro.error }
            : computeFuelEconomy({ distanceKm: distancia, liters: litrosCargados })

    $: v = computeTripCost({
        distanceKm: distanciaViaje,
        consumption: consumo,
        consumptionUnit: unidadConsumo,
        pricePerLiter: precioLitro,
        roundTrip: idaYVuelta,
        people: personas,
    })

    const fmt = (n: number, decimals = 2) =>
        Number.isFinite(n)
            ? n.toLocaleString('es-AR', { maximumFractionDigits: decimals, minimumFractionDigits: 0 })
            : '—'

    function usarEnViaje() {
        if (!r.valid) return
        consumo = Math.round(r.kmPerLiter * 100) / 100
        unidadConsumo = 'kmPerLiter'
        modo = 'trip'
    }

    function reset() {
        modo = 'economy'
        fuenteDistancia = 'odometer'
        odometroInicial = 12350
        odometroFinal = 12800
        kmRecorridos = 450
        litrosCargados = 36
        distanciaViaje = 350
        consumo = 12.5
        unidadConsumo = 'kmPerLiter'
        precioLitro = 24
        idaYVuelta = true
        personas = 4
    }
</script>

<div class="consumo-gasolina">
    <div class="mb-4" role="radiogroup" aria-label="Modo de cálculo">
        <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
            Qué quiere calcular
        </span>
        <div class="flex flex-wrap gap-4 text-sm text-black/75 dark:text-white/75">
            <label class="inline-flex items-center gap-2 cursor-pointer">
                <input type="radio" bind:group={modo} value="economy" />
                El rendimiento de mi auto (km/l)
            </label>
            <label class="inline-flex items-center gap-2 cursor-pointer">
                <input type="radio" bind:group={modo} value="trip" />
                El costo de gasolina de un viaje
            </label>
        </div>
    </div>

    {#if modo === 'economy'}
        <div class="mb-4" role="radiogroup" aria-label="Cómo ingresa la distancia">
            <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                Distancia recorrida
            </span>
            <div class="flex flex-wrap gap-4 text-sm text-black/75 dark:text-white/75">
                <label class="inline-flex items-center gap-2 cursor-pointer">
                    <input type="radio" bind:group={fuenteDistancia} value="odometer" />
                    Lecturas del odómetro
                </label>
                <label class="inline-flex items-center gap-2 cursor-pointer">
                    <input type="radio" bind:group={fuenteDistancia} value="distance" />
                    Kilómetros recorridos (parcial o trip)
                </label>
            </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {#if fuenteDistancia === 'odometer'}
                <label class="block">
                    <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                        Odómetro al llenar (km)
                    </span>
                    <input type="number" bind:value={odometroInicial} step="1" min="0" class="tool-input" />
                    <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                        Lectura cuando llenó el tanque la primera vez
                    </span>
                </label>
                <label class="block">
                    <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                        Odómetro al volver a llenar (km)
                    </span>
                    <input type="number" bind:value={odometroFinal} step="1" min="0" class="tool-input" />
                    <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                        Lectura en la siguiente carga a tanque lleno
                    </span>
                </label>
            {:else}
                <label class="block md:col-span-2">
                    <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                        Kilómetros recorridos
                    </span>
                    <input type="number" bind:value={kmRecorridos} step="1" min="0" class="tool-input" />
                    <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                        Desde la última carga a tanque lleno (odómetro parcial en cero al llenar)
                    </span>
                </label>
            {/if}
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Litros cargados (L)
                </span>
                <input type="number" bind:value={litrosCargados} step="0.1" min="0" class="tool-input" />
                <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                    Los que entraron al volver a llenar el tanque (ticket de la bomba)
                </span>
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
                        <p class="text-sm text-black/55 dark:text-white/55 mb-1">Rendimiento</p>
                        <p class="text-3xl md:text-4xl font-bold text-[var(--deep-text)] dark:text-white/95">
                            {fmt(r.kmPerLiter, 2)} <span class="text-xl md:text-2xl">km/l</span>
                        </p>
                        <p class="text-xs text-black/45 dark:text-white/45 mt-1">
                            Kilómetros por litro: {fmt(distancia, 0)} km / {fmt(litrosCargados, 2)} L
                        </p>
                    </div>
                    <div>
                        <p class="text-sm text-black/55 dark:text-white/55 mb-1">Consumo</p>
                        <p class="text-3xl md:text-4xl font-bold text-[var(--deep-text)] dark:text-white/95">
                            {fmt(r.litersPer100Km, 2)} <span class="text-xl md:text-2xl">L/100 km</span>
                        </p>
                        <p class="text-xs text-black/45 dark:text-white/45 mt-1">
                            Litros cada 100 kilómetros (la unidad de las fichas técnicas)
                        </p>
                    </div>
                </div>

                <div class="mb-2 text-sm font-semibold text-black/70 dark:text-white/70 uppercase tracking-wide text-[0.72rem]">
                    Equivalencias
                </div>
                <div class="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
                    <div class="tool-result-metric">
                        <p class="text-xs text-black/55 dark:text-white/55 mb-1">Millas por galón (EE. UU.)</p>
                        <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(r.mpgUs, 1)}</p>
                        <p class="text-xs text-black/50 dark:text-white/50">mpg, galón de 3,785 L</p>
                    </div>
                    <div class="tool-result-metric">
                        <p class="text-xs text-black/55 dark:text-white/55 mb-1">Millas por galón (Reino Unido)</p>
                        <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(r.mpgUk, 1)}</p>
                        <p class="text-xs text-black/50 dark:text-white/50">mpg, galón imperial de 4,546 L</p>
                    </div>
                    <div class="tool-result-metric">
                        <p class="text-xs text-black/55 dark:text-white/55 mb-1">Litros por kilómetro</p>
                        <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(r.litersPerKm, 3)}</p>
                        <p class="text-xs text-black/50 dark:text-white/50">L/km</p>
                    </div>
                </div>

                <p class="text-xs text-black/50 dark:text-white/50 leading-relaxed mb-3">
                    El resultado vale para el tramo medido. Repita el método en dos o tres cargas y promedie:
                    una sola medición varía según cuánto se llenó el tanque.
                </p>
                <button
                    type="button"
                    on:click={usarEnViaje}
                    class="text-sm font-semibold text-[var(--primary)] hover:underline"
                >
                    Usar este rendimiento para calcular el costo de un viaje →
                </button>
            {/if}
        </div>
    {:else}
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Distancia del viaje (km)
                </span>
                <input type="number" bind:value={distanciaViaje} step="1" min="0" class="tool-input" />
                <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                    Solo ida; marque «ida y vuelta» para duplicarla
                </span>
            </label>
            <div class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Consumo del auto
                </span>
                <div class="flex gap-2">
                    <input type="number" bind:value={consumo} step="0.1" min="0" class="tool-input" aria-label="Consumo del auto" />
                    <select bind:value={unidadConsumo} class="tool-input max-w-[9rem]" aria-label="Unidad del consumo">
                        <option value="kmPerLiter">km/l</option>
                        <option value="litersPer100Km">L/100 km</option>
                    </select>
                </div>
                <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                    Mejor el medido con el método del tanque lleno
                </span>
            </div>
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Precio por litro
                </span>
                <input type="number" bind:value={precioLitro} step="0.01" min="0" class="tool-input" />
                <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                    En su moneda local (pesos, soles, euros…)
                </span>
            </label>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <label class="inline-flex items-center gap-2 cursor-pointer text-sm text-black/75 dark:text-white/75 md:pt-6">
                <input type="checkbox" bind:checked={idaYVuelta} />
                Ida y vuelta
            </label>
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Dividir entre (personas)
                </span>
                <input type="number" bind:value={personas} step="1" min="1" class="tool-input" />
                <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                    Deje 1 si no comparte el gasto
                </span>
            </label>
        </div>

        <div class="tool-result-card">
            <p class="text-xs uppercase tracking-[0.18em] font-semibold text-[var(--primary)] mb-4">
                Resultado
            </p>

            {#if !v.valid}
                <p class="text-sm text-black/70 dark:text-white/70 leading-relaxed">{v.error}</p>
            {:else}
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                        <p class="text-sm text-black/55 dark:text-white/55 mb-1">Costo de combustible</p>
                        <p class="text-3xl md:text-4xl font-bold text-[var(--deep-text)] dark:text-white/95">
                            {fmt(v.cost, 2)}
                        </p>
                        <p class="text-xs text-black/45 dark:text-white/45 mt-1">
                            En su moneda local · {fmt(v.costPerKm, 2)} por kilómetro
                        </p>
                    </div>
                    <div>
                        <p class="text-sm text-black/55 dark:text-white/55 mb-1">Gasolina necesaria</p>
                        <p class="text-3xl md:text-4xl font-bold text-[var(--deep-text)] dark:text-white/95">
                            {fmt(v.liters, 1)} <span class="text-xl md:text-2xl">L</span>
                        </p>
                        <p class="text-xs text-black/45 dark:text-white/45 mt-1">
                            Para {fmt(v.totalDistanceKm, 0)} km {idaYVuelta ? '(ida y vuelta)' : '(solo ida)'}
                        </p>
                    </div>
                </div>

                <div class="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
                    <div class="tool-result-metric">
                        <p class="text-xs text-black/55 dark:text-white/55 mb-1">Por persona</p>
                        <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(v.costPerPerson, 2)}</p>
                        <p class="text-xs text-black/50 dark:text-white/50">entre {fmt(personas, 0)} {personas === 1 ? 'persona' : 'personas'}</p>
                    </div>
                    <div class="tool-result-metric">
                        <p class="text-xs text-black/55 dark:text-white/55 mb-1">Distancia total</p>
                        <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(v.totalDistanceKm, 0)}</p>
                        <p class="text-xs text-black/50 dark:text-white/50">km</p>
                    </div>
                    <div class="tool-result-metric">
                        <p class="text-xs text-black/55 dark:text-white/55 mb-1">Rendimiento usado</p>
                        <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(v.kmPerLiter, 2)}</p>
                        <p class="text-xs text-black/50 dark:text-white/50">km/l ({fmt(v.litersPer100Km, 2)} L/100 km)</p>
                    </div>
                </div>

                <p class="text-xs text-black/50 dark:text-white/50 leading-relaxed">
                    Solo combustible: no incluye casetas (peajes), estacionamiento ni desgaste. En carretera
                    cargada, con aire acondicionado o en subida el consumo real puede ser mayor.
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
