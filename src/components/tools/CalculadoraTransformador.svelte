<script lang="ts">
// Formulas live in src/lib/calculators/transformer.ts (covered by tests).
import {
  type Connection,
  MAX_RESERVE_PERCENT,
  type Phases,
  sizeTransformer,
  standardRatings,
  sumLoads,
  transformerCurrents,
  turnsRatio,
} from '../../lib/calculators/transformer'

type Mode = 'size' | 'currents' | 'turns'
type LoadMode = 'total' | 'list'
type LoadRow = { id: number; nombre: string; kw: number; cantidad: number }

const CARGAS_INICIALES: Omit<LoadRow, 'id'>[] = [
  { nombre: 'Alumbrado', kw: 5, cantidad: 4 },
  { nombre: 'Motores', kw: 15, cantidad: 2 },
  { nombre: 'Contactos', kw: 10, cantidad: 1 },
]

let modo: Mode = 'size'

// Dimensionar desde la carga
let fasesCarga: Phases = 'three'
let modoCarga: LoadMode = 'total'
let cargaTotal = 60 // kW
let siguienteId = CARGAS_INICIALES.length + 1
let cargas: LoadRow[] = CARGAS_INICIALES.map((c, i) => ({ ...c, id: i + 1 }))
let factorPotencia = 0.9
let factorDemanda = 0.8
let reserva = 25 // %
let tensionSecundariaCarga = 220 // V

// Corrientes desde los kVA
let fasesCorriente: Phases = 'three'
let kva = 75
let tensionPrimaria = 13200 // V
let tensionSecundaria = 220 // V
let conexion: Connection = 'delta-wye'

// Relación de vueltas
let vueltasPrimario = 1000
let vueltasSecundario = 50
let tensionVueltas = 13200 // V
let corrientePrimario: number | null = 2 // A

$: suma = sumLoads(cargas.map((c) => ({ kw: c.kw, quantity: c.cantidad })))
$: cargaKw = modoCarga === 'total' ? cargaTotal : suma.totalKw
$: rSize = sizeTransformer({
  phases: fasesCarga,
  loadKw: cargaKw,
  powerFactor: factorPotencia,
  demandFactor: factorDemanda,
  reservePercent: reserva,
  secondaryVoltage: tensionSecundariaCarga,
})
$: serie = standardRatings(fasesCarga)
$: rCorr = transformerCurrents({
  phases: fasesCorriente,
  kva,
  primaryVoltage: tensionPrimaria,
  secondaryVoltage: tensionSecundaria,
  connection: conexion,
})
$: rVueltas = turnsRatio({
  primaryTurns: vueltasPrimario,
  secondaryTurns: vueltasSecundario,
  primaryVoltage: tensionVueltas,
  primaryCurrent: corrientePrimario,
})

const CONEXIONES: Record<Connection, { nombre: string; primario: string; secundario: string }> = {
  'delta-wye': { nombre: 'Delta – estrella (Dyn)', primario: 'delta', secundario: 'estrella' },
  'wye-wye': { nombre: 'Estrella – estrella (YNyn)', primario: 'estrella', secundario: 'estrella' },
  'delta-delta': { nombre: 'Delta – delta (Dd)', primario: 'delta', secundario: 'delta' },
  'wye-delta': { nombre: 'Estrella – delta (Yd)', primario: 'estrella', secundario: 'delta' },
}

const fmt = (n: number | null, decimals = 2) =>
  typeof n === 'number' && Number.isFinite(n)
    ? n.toLocaleString('es-AR', { maximumFractionDigits: decimals, minimumFractionDigits: 0 })
    : '—'

const fmtKva = (n: number) => fmt(n, 1)

function agregarCarga() {
  cargas = [...cargas, { id: siguienteId, nombre: '', kw: 1, cantidad: 1 }]
  siguienteId += 1
}

function quitarCarga(id: number) {
  cargas = cargas.filter((c) => c.id !== id)
}

function reset() {
  modo = 'size'
  fasesCarga = 'three'
  modoCarga = 'total'
  cargaTotal = 60
  cargas = CARGAS_INICIALES.map((c, i) => ({ ...c, id: i + 1 }))
  siguienteId = CARGAS_INICIALES.length + 1
  factorPotencia = 0.9
  factorDemanda = 0.8
  reserva = 25
  tensionSecundariaCarga = 220
  fasesCorriente = 'three'
  kva = 75
  tensionPrimaria = 13200
  tensionSecundaria = 220
  conexion = 'delta-wye'
  vueltasPrimario = 1000
  vueltasSecundario = 50
  tensionVueltas = 13200
  corrientePrimario = 2
}
</script>

<div class="calculadora-transformador">
    <div class="mb-4" role="radiogroup" aria-label="Tipo de cálculo">
        <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
            Qué quiere calcular
        </span>
        <div class="flex flex-wrap gap-4 text-sm text-black/75 dark:text-white/75">
            <label class="inline-flex items-center gap-2 cursor-pointer">
                <input type="radio" bind:group={modo} value="size" />
                Capacidad (kVA) según la carga
            </label>
            <label class="inline-flex items-center gap-2 cursor-pointer">
                <input type="radio" bind:group={modo} value="currents" />
                Corriente del primario y del secundario
            </label>
            <label class="inline-flex items-center gap-2 cursor-pointer">
                <input type="radio" bind:group={modo} value="turns" />
                Relación de vueltas
            </label>
        </div>
    </div>

    {#if modo === 'size'}
        <div class="mb-4" role="radiogroup" aria-label="Sistema">
            <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                Transformador
            </span>
            <div class="flex flex-wrap gap-4 text-sm text-black/75 dark:text-white/75">
                <label class="inline-flex items-center gap-2 cursor-pointer">
                    <input type="radio" bind:group={fasesCarga} value="three" />
                    Trifásico
                </label>
                <label class="inline-flex items-center gap-2 cursor-pointer">
                    <input type="radio" bind:group={fasesCarga} value="single" />
                    Monofásico
                </label>
            </div>
        </div>

        <div class="mb-4" role="radiogroup" aria-label="Cómo ingresa la carga">
            <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                Carga
            </span>
            <div class="flex flex-wrap gap-4 text-sm text-black/75 dark:text-white/75">
                <label class="inline-flex items-center gap-2 cursor-pointer">
                    <input type="radio" bind:group={modoCarga} value="total" />
                    Conozco la carga total (kW)
                </label>
                <label class="inline-flex items-center gap-2 cursor-pointer">
                    <input type="radio" bind:group={modoCarga} value="list" />
                    Sumar una lista de cargas
                </label>
            </div>
        </div>

        {#if modoCarga === 'total'}
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <label class="block">
                    <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                        Carga instalada (kW)
                    </span>
                    <input type="number" bind:value={cargaTotal} step="0.5" min="0" class="tool-input" />
                    <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                        Suma de la potencia activa de todos los equipos (1 HP = 0,746 kW)
                    </span>
                </label>
            </div>
        {:else}
            <div class="mb-4">
                <div class="hidden sm:grid sm:grid-cols-[1fr_7rem_6rem_2.5rem] gap-2 mb-1.5 text-xs uppercase tracking-wide font-semibold text-black/60 dark:text-white/60">
                    <span>Descripción</span>
                    <span>kW c/u</span>
                    <span>Cantidad</span>
                    <span class="sr-only">Quitar</span>
                </div>
                {#each cargas as carga, i (carga.id)}
                    <div class="grid grid-cols-[1fr_1fr_2.5rem] sm:grid-cols-[1fr_7rem_6rem_2.5rem] gap-2 mb-3 sm:mb-2 items-center">
                        <input
                            type="text"
                            bind:value={carga.nombre}
                            placeholder={`Carga ${i + 1}`}
                            aria-label={`Descripción de la carga ${i + 1}`}
                            class="tool-input min-w-0 col-span-3 sm:col-span-1"
                        />
                        <input
                            type="number"
                            bind:value={carga.kw}
                            step="0.1"
                            min="0"
                            aria-label={`Potencia de la carga ${i + 1} en kW`}
                            class="tool-input min-w-0"
                        />
                        <input
                            type="number"
                            bind:value={carga.cantidad}
                            step="1"
                            min="0"
                            aria-label={`Cantidad de la carga ${i + 1}`}
                            class="tool-input min-w-0"
                        />
                        <button
                            type="button"
                            on:click={() => quitarCarga(carga.id)}
                            aria-label={`Quitar la carga ${i + 1}`}
                            class="h-10 text-lg text-black/45 dark:text-white/45 hover:text-red-600 transition"
                        >
                            ×
                        </button>
                    </div>
                {/each}
                <div class="flex flex-wrap items-center justify-between gap-2 text-sm">
                    <button
                        type="button"
                        on:click={agregarCarga}
                        class="text-[var(--primary)] font-semibold hover:underline"
                    >
                        + Agregar carga
                    </button>
                    <span class="text-black/60 dark:text-white/60">
                        Total instalado: <strong>{suma.valid ? `${fmt(suma.totalKw, 2)} kW` : '—'}</strong>
                    </span>
                </div>
            </div>
        {/if}

        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Factor de potencia
                </span>
                <input type="number" bind:value={factorPotencia} step="0.01" min="0" max="1" class="tool-input" />
                <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                    cos φ de la carga; 0,8 a 0,9 es típico con motores
                </span>
            </label>
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Factor de demanda
                </span>
                <input type="number" bind:value={factorDemanda} step="0.05" min="0" max="1" class="tool-input" />
                <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                    Fracción de la carga que funciona a la vez (1 = todo)
                </span>
            </label>
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Reserva (%)
                </span>
                <input type="number" bind:value={reserva} step="5" min="0" max={MAX_RESERVE_PERCENT} class="tool-input" />
                <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                    Margen para crecimiento futuro (20 a 25 % es común)
                </span>
            </label>
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Tensión secundaria (V)
                </span>
                <input type="number" bind:value={tensionSecundariaCarga} step="1" min="0" class="tool-input" />
                <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                    {fasesCarga === 'three' ? 'Entre fases: 220, 380, 440, 480 V…' : '120, 240 V…'}
                </span>
            </label>
        </div>
    {:else if modo === 'currents'}
        <div class="mb-4" role="radiogroup" aria-label="Sistema">
            <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                Transformador
            </span>
            <div class="flex flex-wrap gap-4 text-sm text-black/75 dark:text-white/75">
                <label class="inline-flex items-center gap-2 cursor-pointer">
                    <input type="radio" bind:group={fasesCorriente} value="three" />
                    Trifásico
                </label>
                <label class="inline-flex items-center gap-2 cursor-pointer">
                    <input type="radio" bind:group={fasesCorriente} value="single" />
                    Monofásico
                </label>
            </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Capacidad (kVA)
                </span>
                <input type="number" bind:value={kva} step="any" min="0" class="tool-input" />
                <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                    Dato de placa del transformador
                </span>
            </label>
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Tensión primaria (V)
                </span>
                <input type="number" bind:value={tensionPrimaria} step="1" min="0" class="tool-input" />
                <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                    {fasesCorriente === 'three' ? 'Entre fases: 13 200, 23 000, 34 500 V…' : 'Tensión aplicada al devanado primario'}
                </span>
            </label>
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Tensión secundaria (V)
                </span>
                <input type="number" bind:value={tensionSecundaria} step="1" min="0" class="tool-input" />
                <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                    {fasesCorriente === 'three' ? 'Entre fases: 220, 480 V…' : '120, 240 V…'}
                </span>
            </label>
        </div>
        {#if fasesCorriente === 'three'}
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                <label class="block">
                    <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                        Conexión primario – secundario
                    </span>
                    <select bind:value={conexion} class="tool-input">
                        {#each Object.entries(CONEXIONES) as [valor, c] (valor)}
                            <option value={valor}>{c.nombre}</option>
                        {/each}
                    </select>
                    <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                        Solo cambia la relación de vueltas, no las corrientes de línea
                    </span>
                </label>
            </div>
        {:else}
            <div class="mb-8"></div>
        {/if}
    {:else}
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Vueltas del primario (Np)
                </span>
                <input type="number" bind:value={vueltasPrimario} step="1" min="0" class="tool-input" />
            </label>
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Vueltas del secundario (Ns)
                </span>
                <input type="number" bind:value={vueltasSecundario} step="1" min="0" class="tool-input" />
            </label>
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Tensión primaria (V)
                </span>
                <input type="number" bind:value={tensionVueltas} step="any" min="0" class="tool-input" />
            </label>
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Corriente primaria (A)
                </span>
                <input type="number" bind:value={corrientePrimario} step="any" min="0" class="tool-input" />
                <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                    Opcional: déjela vacía si no la conoce
                </span>
            </label>
        </div>
    {/if}

    <div class="tool-result-card">
        <p class="text-xs uppercase tracking-[0.18em] font-semibold text-[var(--primary)] mb-4">
            Resultado
        </p>

        {#if modo === 'size'}
            {#if modoCarga === 'list' && !suma.valid}
                <p class="text-sm text-black/70 dark:text-white/70 leading-relaxed">{suma.error}</p>
            {:else if !rSize.valid}
                <p class="text-sm text-black/70 dark:text-white/70 leading-relaxed">{rSize.error}</p>
            {:else}
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                        <p class="text-sm text-black/55 dark:text-white/55 mb-1">Potencia requerida</p>
                        <p class="text-3xl md:text-4xl font-bold text-[var(--deep-text)] dark:text-white/95">
                            {fmt(rSize.requiredKva, 2)} <span class="text-xl md:text-2xl">kVA</span>
                        </p>
                        <p class="text-xs text-black/45 dark:text-white/45 mt-1">
                            Con {fmt(reserva, 1)} % de reserva incluida
                        </p>
                    </div>
                    <div>
                        <p class="text-sm text-black/55 dark:text-white/55 mb-1">
                            Transformador {fasesCarga === 'three' ? 'trifásico' : 'monofásico'} comercial
                        </p>
                        {#if rSize.standardKva !== null}
                            <p class="text-3xl md:text-4xl font-bold text-[var(--deep-text)] dark:text-white/95">
                                {fmtKva(rSize.standardKva)} <span class="text-xl md:text-2xl">kVA</span>
                            </p>
                            <p class="text-xs text-black/45 dark:text-white/45 mt-1">
                                Trabajaría al {fmt(rSize.loadingPercent, 1)} % de su capacidad
                            </p>
                        {:else}
                            <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">
                                Mayor que {fmtKva(serie[serie.length - 1])} kVA
                            </p>
                            <p class="text-xs text-black/45 dark:text-white/45 mt-1">
                                Supera la serie de esta calculadora: divida la carga en varios
                                transformadores o consulte al fabricante por una unidad de mayor capacidad
                            </p>
                        {/if}
                    </div>
                </div>

                <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                    <div class="tool-result-metric">
                        <p class="text-xs text-black/55 dark:text-white/55 mb-1">Carga instalada</p>
                        <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(cargaKw, 2)}</p>
                        <p class="text-xs text-black/50 dark:text-white/50">kW</p>
                    </div>
                    <div class="tool-result-metric">
                        <p class="text-xs text-black/55 dark:text-white/55 mb-1">Demanda</p>
                        <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(rSize.demandKw, 2)}</p>
                        <p class="text-xs text-black/50 dark:text-white/50">kW simultáneos</p>
                    </div>
                    <div class="tool-result-metric">
                        <p class="text-xs text-black/55 dark:text-white/55 mb-1">Sin reserva</p>
                        <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(rSize.apparentKva, 2)}</p>
                        <p class="text-xs text-black/50 dark:text-white/50">kVA</p>
                    </div>
                    <div class="tool-result-metric">
                        <p class="text-xs text-black/55 dark:text-white/55 mb-1">Corriente secundaria</p>
                        <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">
                            {fmt(rSize.standardKva !== null ? rSize.standardSecondaryCurrent : rSize.requiredSecondaryCurrent, 1)}
                        </p>
                        <p class="text-xs text-black/50 dark:text-white/50">
                            A a {fmt(tensionSecundariaCarga, 0)} V ({rSize.standardKva !== null ? 'plena carga del comercial' : 'de la potencia requerida'})
                        </p>
                    </div>
                </div>

                <p class="text-xs text-black/50 dark:text-white/50 leading-relaxed mb-3 break-words">
                    S = {fmt(cargaKw, 2)} kW × {fmt(factorDemanda, 2)} ÷ {fmt(factorPotencia, 2)} × (1 +
                    {fmt(reserva, 1)} / 100) = {fmt(rSize.requiredKva, 2)} kVA.
                    {#if rSize.standardKva !== null}
                        I = {fmtKva(rSize.standardKva)} × 1000 ÷ {fasesCarga === 'three'
                            ? `(√3 × ${fmt(tensionSecundariaCarga, 0)})`
                            : fmt(tensionSecundariaCarga, 0)}
                        = {fmt(rSize.standardSecondaryCurrent, 1)} A.
                    {/if}
                </p>

                <p class="text-xs text-black/55 dark:text-white/55 mb-1.5">
                    Capacidades {fasesCarga === 'three' ? 'trifásicas' : 'monofásicas'} preferentes (IEEE C57.12.00), kVA:
                </p>
                <div class="flex flex-wrap gap-1.5 mb-3">
                    {#each serie as valor (valor)}
                        <span
                            class="text-xs px-2 py-0.5 rounded border {valor === rSize.standardKva
                                ? 'border-[var(--primary)] text-[var(--primary)] font-bold'
                                : 'border-black/10 dark:border-white/15 text-black/60 dark:text-white/60'}"
                        >
                            {fmtKva(valor)}
                        </span>
                    {/each}
                </div>
                <p class="text-xs text-black/50 dark:text-white/50 leading-relaxed">
                    Estimación de anteproyecto. En México las capacidades de los transformadores de
                    distribución las fija la NMX-J-116-ANCE; confirme la capacidad con el fabricante o con
                    la compañía suministradora, y revise cargas con arranques fuertes (motores grandes,
                    soldadoras).
                </p>
            {/if}
        {:else if modo === 'currents'}
            {#if !rCorr.valid}
                <p class="text-sm text-black/70 dark:text-white/70 leading-relaxed">{rCorr.error}</p>
            {:else}
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                        <p class="text-sm text-black/55 dark:text-white/55 mb-1">Corriente del primario</p>
                        <p class="text-3xl md:text-4xl font-bold text-[var(--deep-text)] dark:text-white/95">
                            {fmt(rCorr.primaryCurrent, 2)} <span class="text-xl md:text-2xl">A</span>
                        </p>
                        <p class="text-xs text-black/45 dark:text-white/45 mt-1">
                            A plena carga, en {fmt(tensionPrimaria, 0)} V
                        </p>
                    </div>
                    <div>
                        <p class="text-sm text-black/55 dark:text-white/55 mb-1">Corriente del secundario</p>
                        <p class="text-3xl md:text-4xl font-bold text-[var(--deep-text)] dark:text-white/95">
                            {fmt(rCorr.secondaryCurrent, 1)} <span class="text-xl md:text-2xl">A</span>
                        </p>
                        <p class="text-xs text-black/45 dark:text-white/45 mt-1">
                            A plena carga, en {fmt(tensionSecundaria, 0)} V
                        </p>
                    </div>
                </div>

                <div class="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
                    <div class="tool-result-metric">
                        <p class="text-xs text-black/55 dark:text-white/55 mb-1">Relación de tensión</p>
                        <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(rCorr.voltageRatio, 4)}</p>
                        <p class="text-xs text-black/50 dark:text-white/50">
                            a = Vp / Vs ({rCorr.stepUp ? 'elevador' : 'reductor'})
                        </p>
                    </div>
                    <div class="tool-result-metric">
                        <p class="text-xs text-black/55 dark:text-white/55 mb-1">Relación de vueltas</p>
                        <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(rCorr.turnsRatio, 3)}</p>
                        <p class="text-xs text-black/50 dark:text-white/50">Np / Ns {fasesCorriente === 'three' ? 'por fase' : ''}</p>
                    </div>
                    {#if fasesCorriente === 'three'}
                        <div class="tool-result-metric">
                            <p class="text-xs text-black/55 dark:text-white/55 mb-1">Tensión por devanado</p>
                            <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">
                                {fmt(rCorr.primaryWindingVoltage, 0)} / {fmt(rCorr.secondaryWindingVoltage, 1)}
                            </p>
                            <p class="text-xs text-black/50 dark:text-white/50">
                                V ({CONEXIONES[conexion].primario} / {CONEXIONES[conexion].secundario})
                            </p>
                        </div>
                    {/if}
                </div>

                <p class="text-xs text-black/50 dark:text-white/50 leading-relaxed break-words">
                    {#if fasesCorriente === 'three'}
                        Ip = {fmt(kva, 2)} × 1000 ÷ (√3 × {fmt(tensionPrimaria, 0)}) = {fmt(rCorr.primaryCurrent, 2)} A;
                        Is = {fmt(kva, 2)} × 1000 ÷ (√3 × {fmt(tensionSecundaria, 0)}) = {fmt(rCorr.secondaryCurrent, 1)} A.
                        En delta cada devanado recibe la tensión entre fases; en estrella, la tensión entre
                        fases ÷ √3. Por eso la relación de vueltas puede diferir de la de tensiones.
                    {:else}
                        Ip = {fmt(kva, 2)} × 1000 ÷ {fmt(tensionPrimaria, 0)} = {fmt(rCorr.primaryCurrent, 2)} A;
                        Is = {fmt(kva, 2)} × 1000 ÷ {fmt(tensionSecundaria, 0)} = {fmt(rCorr.secondaryCurrent, 1)} A.
                    {/if}
                    Son corrientes nominales: no incluyen la corriente de arranque de motores ni la de
                    energización (inrush) del transformador.
                </p>
            {/if}
        {:else if !rVueltas.valid}
            <p class="text-sm text-black/70 dark:text-white/70 leading-relaxed">{rVueltas.error}</p>
        {:else}
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                    <p class="text-sm text-black/55 dark:text-white/55 mb-1">Tensión del secundario</p>
                    <p class="text-3xl md:text-4xl font-bold text-[var(--deep-text)] dark:text-white/95">
                        {fmt(rVueltas.secondaryVoltage, 2)} <span class="text-xl md:text-2xl">V</span>
                    </p>
                    <p class="text-xs text-black/45 dark:text-white/45 mt-1">
                        Transformador {rVueltas.stepUp ? 'elevador' : 'reductor'} ideal
                    </p>
                </div>
                <div>
                    <p class="text-sm text-black/55 dark:text-white/55 mb-1">Relación de transformación</p>
                    <p class="text-3xl md:text-4xl font-bold text-[var(--deep-text)] dark:text-white/95">
                        {fmt(rVueltas.turnsRatio, 4)}
                    </p>
                    <p class="text-xs text-black/45 dark:text-white/45 mt-1">
                        a = Np / Ns = Vp / Vs = Is / Ip
                    </p>
                </div>
            </div>
            {#if Number.isFinite(rVueltas.secondaryCurrent)}
                <div class="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
                    <div class="tool-result-metric">
                        <p class="text-xs text-black/55 dark:text-white/55 mb-1">Corriente del secundario</p>
                        <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(rVueltas.secondaryCurrent, 3)}</p>
                        <p class="text-xs text-black/50 dark:text-white/50">A</p>
                    </div>
                </div>
            {/if}
            <p class="text-xs text-black/50 dark:text-white/50 leading-relaxed break-words">
                Vs = {fmt(tensionVueltas, 2)} × {fmt(vueltasSecundario, 2)} ÷ {fmt(vueltasPrimario, 2)} =
                {fmt(rVueltas.secondaryVoltage, 2)} V{#if Number.isFinite(rVueltas.secondaryCurrent)}; Is =
                    {fmt(corrientePrimario, 3)} × {fmt(vueltasPrimario, 2)} ÷ {fmt(vueltasSecundario, 2)} =
                    {fmt(rVueltas.secondaryCurrent, 3)} A{/if}. Modelo ideal: sin pérdidas ni caída de
                tensión interna; con carga, la tensión real del secundario es algo menor.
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
