<script lang="ts">
// Formulas and the IEC 60062 table live in src/lib/calculators/resistor-color.ts (covered by tests).
import {
  type BandCount,
  bandRoles,
  COLORS,
  type ColorId,
  combineResistors,
  decodeBands,
  decodeSmd,
  E12,
  E24,
  encodeResistance,
  formatOhms,
  isInESeries,
  MAX_RESISTORS,
  nearestESeries,
  optionsForRole,
  ROLE_LABEL,
  roleValueText,
} from '../../lib/calculators/resistor-color'

type Mode = 'decode' | 'encode' | 'combine' | 'smd'
type Fila = { valor: number; unidad: number }

const CUENTAS: BandCount[] = [4, 5, 6]
const UNIDADES = [
  { factor: 1, label: 'Ω' },
  { factor: 1e3, label: 'kΩ' },
  { factor: 1e6, label: 'MΩ' },
]
const DEFAULT_SEL: Record<BandCount, ColorId[]> = {
  4: ['brown', 'black', 'red', 'gold'],
  5: ['yellow', 'violet', 'black', 'red', 'brown'],
  6: ['brown', 'black', 'black', 'brown', 'violet', 'brown'],
}
const DEFAULT_FILAS: Fila[] = [
  { valor: 100, unidad: 1 },
  { valor: 220, unidad: 1 },
  { valor: 330, unidad: 1 },
]
// Grey, orange and yellow tolerances changed meaning between chart editions.
const TOLERANCIA_AMBIGUA: ColorId[] = ['grey', 'orange', 'yellow']

let modo: Mode = 'decode'

// Colores → valor
let cuenta: BandCount = 4
let sel: Record<BandCount, ColorId[]> = structuredClone(DEFAULT_SEL)

// Valor → colores
let valorCod = 4.7
let unidadCod = 1e3
let cuentaCod: BandCount = 4
let toleranciaCod: ColorId = 'gold'
let tcrCod: ColorId = 'brown'

// Serie y paralelo
let filas: Fila[] = structuredClone(DEFAULT_FILAS)

// SMD
let codigoSmd = '103'

$: roles = bandRoles(cuenta)
$: bandas = sel[cuenta]
$: rDec = decodeBands(bandas)
$: rolesCod = bandRoles(cuentaCod)
$: ohmsCod = Number(valorCod) * unidadCod
$: rCod = encodeResistance({
  ohms: ohmsCod,
  bands: cuentaCod,
  tolerance: toleranciaCod,
  tcr: cuentaCod === 6 ? tcrCod : undefined,
})
$: rComb = combineResistors(filas.map((f) => Number(f.valor) * f.unidad))
$: rSmd = decodeSmd(codigoSmd ?? '')

const nombres = (ids: ColorId[]) => ids.map((id) => COLORS[id].name).join(', ')

const serieTexto = (ohms: number) =>
  isInESeries(ohms, E12) ? 'E12 y E24' : isInESeries(ohms, E24) ? 'E24 (no E12)' : 'ni E12 ni E24'

const exacto = (ohms: number) =>
  Number.isFinite(ohms)
    ? `${ohms.toLocaleString('es-AR', { maximumFractionDigits: 3, minimumFractionDigits: 0 })} Ω`
    : '—'

// Band x positions inside the drawn body (tolerance band set apart on the right).
const POSICIONES: Record<BandCount, number[]> = {
  4: [92, 118, 144, 214],
  5: [86, 108, 130, 152, 214],
  6: [86, 106, 126, 146, 198, 224],
}

function agregarFila() {
  if (filas.length < MAX_RESISTORS) filas = [...filas, { valor: 1, unidad: 1e3 }]
}

function quitarFila(i: number) {
  if (filas.length > 2) filas = filas.filter((_, j) => j !== i)
}

function reset() {
  modo = 'decode'
  cuenta = 4
  sel = structuredClone(DEFAULT_SEL)
  valorCod = 4.7
  unidadCod = 1e3
  cuentaCod = 4
  toleranciaCod = 'gold'
  tcrCod = 'brown'
  filas = structuredClone(DEFAULT_FILAS)
  codigoSmd = '103'
}
</script>

{#snippet resistor(colores: ColorId[])}
    <svg
        viewBox="0 0 320 90"
        class="w-full max-w-md mx-auto block"
        role="img"
        aria-label={`Resistencia de ${colores.length} bandas: ${nombres(colores)}`}
    >
        <line x1="0" y1="45" x2="320" y2="45" stroke="#9e9e9e" stroke-width="5" stroke-linecap="round" />
        <rect x="60" y="15" width="200" height="60" rx="22" fill="#e6cfa0" stroke="rgba(0,0,0,0.3)" />
        {#each colores as id, i}
            <rect
                x={POSICIONES[colores.length as BandCount]?.[i] ?? 0}
                y="15"
                width={colores.length === 4 ? 13 : 11}
                height="60"
                fill={COLORS[id].hex}
                stroke="rgba(0,0,0,0.35)"
            />
        {/each}
    </svg>
{/snippet}

{#snippet leyenda(colores: ColorId[], rolesBanda: ReturnType<typeof bandRoles>)}
    <ol class="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-sm text-black/75 dark:text-white/75 mt-3">
        {#each colores as id, i}
            <li class="flex items-center gap-2">
                <span
                    class="inline-block w-4 h-4 rounded-sm border border-black/30 dark:border-white/40 shrink-0"
                    style={`background:${COLORS[id].hex}`}
                    aria-hidden="true"
                ></span>
                <span>
                    Banda {i + 1}: <strong>{COLORS[id].name}</strong>
                    <span class="text-black/50 dark:text-white/50">
                        — {ROLE_LABEL[rolesBanda[i]].toLowerCase()} {roleValueText(id, rolesBanda[i])}
                    </span>
                </span>
            </li>
        {/each}
    </ol>
{/snippet}

<div class="codigo-colores-resistencias">
    <div class="mb-4" role="radiogroup" aria-label="Tipo de cálculo">
        <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
            Qué quiere calcular
        </span>
        <div class="flex flex-wrap gap-4 text-sm text-black/75 dark:text-white/75">
            <label class="inline-flex items-center gap-2 cursor-pointer">
                <input type="radio" bind:group={modo} value="decode" />
                Colores → valor
            </label>
            <label class="inline-flex items-center gap-2 cursor-pointer">
                <input type="radio" bind:group={modo} value="encode" />
                Valor → colores
            </label>
            <label class="inline-flex items-center gap-2 cursor-pointer">
                <input type="radio" bind:group={modo} value="combine" />
                Serie y paralelo
            </label>
            <label class="inline-flex items-center gap-2 cursor-pointer">
                <input type="radio" bind:group={modo} value="smd" />
                Código SMD
            </label>
        </div>
    </div>

    {#if modo === 'decode'}
        <div class="mb-4" role="radiogroup" aria-label="Número de bandas">
            <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                Número de bandas
            </span>
            <div class="flex flex-wrap gap-4 text-sm text-black/75 dark:text-white/75">
                {#each CUENTAS as n}
                    <label class="inline-flex items-center gap-2 cursor-pointer">
                        <input type="radio" bind:group={cuenta} value={n} />
                        {n} bandas
                    </label>
                {/each}
            </div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-8">
            {#each roles as role, i (`${cuenta}-${i}`)}
                <label class="block">
                    <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                        Banda {i + 1} · {ROLE_LABEL[role]}
                    </span>
                    <div class="flex items-center gap-2">
                        <span
                            class="inline-block w-6 h-9 rounded border border-black/30 dark:border-white/40 shrink-0"
                            style={`background:${COLORS[sel[cuenta][i]]?.hex ?? 'transparent'}`}
                            aria-hidden="true"
                        ></span>
                        <select bind:value={sel[cuenta][i]} class="tool-input">
                            {#each optionsForRole(role) as id}
                                <option value={id}>{COLORS[id].name} ({roleValueText(id, role)})</option>
                            {/each}
                        </select>
                    </div>
                </label>
            {/each}
        </div>
    {:else if modo === 'encode'}
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Valor de la resistencia
                </span>
                <div class="flex gap-2">
                    <input type="number" bind:value={valorCod} step="any" min="0" class="tool-input" />
                    <select bind:value={unidadCod} class="tool-input max-w-[6rem]" aria-label="Unidad">
                        {#each UNIDADES as u}
                            <option value={u.factor}>{u.label}</option>
                        {/each}
                    </select>
                </div>
                <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                    Ejemplo: 4,7 kΩ; 220 Ω; 1 MΩ
                </span>
            </label>
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Tolerancia
                </span>
                <select bind:value={toleranciaCod} class="tool-input">
                    {#each optionsForRole('tolerance') as id}
                        <option value={id}>{roleValueText(id, 'tolerance')} ({COLORS[id].name})</option>
                    {/each}
                </select>
            </label>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <div role="radiogroup" aria-label="Número de bandas">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Número de bandas
                </span>
                <div class="flex flex-wrap gap-4 text-sm text-black/75 dark:text-white/75">
                    {#each CUENTAS as n}
                        <label class="inline-flex items-center gap-2 cursor-pointer">
                            <input type="radio" bind:group={cuentaCod} value={n} />
                            {n} ({n === 4 ? '2 cifras' : '3 cifras'})
                        </label>
                    {/each}
                </div>
            </div>
            {#if cuentaCod === 6}
                <label class="block">
                    <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                        Coeficiente de temperatura
                    </span>
                    <select bind:value={tcrCod} class="tool-input">
                        {#each optionsForRole('tcr') as id}
                            <option value={id}>{roleValueText(id, 'tcr')} ({COLORS[id].name})</option>
                        {/each}
                    </select>
                </label>
            {/if}
        </div>
    {:else if modo === 'combine'}
        <div class="space-y-3 mb-4">
            {#each filas as fila, i}
                <div class="flex items-end gap-2">
                    <label class="block flex-1 min-w-0">
                        <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                            R{i + 1}
                        </span>
                        <input type="number" bind:value={fila.valor} step="any" min="0" class="tool-input" />
                    </label>
                    <select bind:value={fila.unidad} class="tool-input max-w-[5.5rem]" aria-label={`Unidad de R${i + 1}`}>
                        {#each UNIDADES as u}
                            <option value={u.factor}>{u.label}</option>
                        {/each}
                    </select>
                    <button
                        type="button"
                        on:click={() => quitarFila(i)}
                        disabled={filas.length <= 2}
                        class="text-sm px-2 py-2 text-black/55 dark:text-white/55 hover:text-[var(--primary)] disabled:opacity-30 transition"
                        aria-label={`Quitar R${i + 1}`}
                    >
                        Quitar
                    </button>
                </div>
            {/each}
        </div>
        <div class="mb-8">
            <button
                type="button"
                on:click={agregarFila}
                disabled={filas.length >= MAX_RESISTORS}
                class="text-sm font-semibold text-[var(--primary)] disabled:opacity-40 transition"
            >
                + Agregar resistencia (máximo {MAX_RESISTORS})
            </button>
        </div>
    {:else}
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Código impreso
                </span>
                <input type="text" bind:value={codigoSmd} maxlength="6" autocomplete="off" class="tool-input font-mono" />
                <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                    3 dígitos (103), 4 dígitos (1002) o con R como coma (4R7, R47)
                </span>
            </label>
        </div>
    {/if}

    <div class="tool-result-card">
        <p class="text-xs uppercase tracking-[0.18em] font-semibold text-[var(--primary)] mb-4">
            Resultado
        </p>

        {#if modo === 'decode'}
            {@render resistor(bandas)}
            {@render leyenda(bandas, roles)}
            {#if !rDec.valid}
                <p class="text-sm text-black/70 dark:text-white/70 leading-relaxed mt-4">{rDec.error}</p>
            {:else}
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 my-6">
                    <div>
                        <p class="text-sm text-black/55 dark:text-white/55 mb-1">Valor nominal</p>
                        <p class="text-3xl md:text-4xl font-bold text-[var(--deep-text)] dark:text-white/95">
                            {formatOhms(rDec.ohms)}
                        </p>
                        <p class="text-xs text-black/45 dark:text-white/45 mt-1">
                            {exacto(rDec.ohms)} ± {roleValueText(bandas[roles.indexOf('tolerance')], 'tolerance').slice(1)}
                        </p>
                    </div>
                    <div>
                        <p class="text-sm text-black/55 dark:text-white/55 mb-1">Rango por tolerancia</p>
                        <p class="text-2xl md:text-3xl font-bold text-[var(--deep-text)] dark:text-white/95">
                            {formatOhms(rDec.min, 4)} – {formatOhms(rDec.max, 4)}
                        </p>
                        <p class="text-xs text-black/45 dark:text-white/45 mt-1">
                            De {exacto(rDec.min)} a {exacto(rDec.max)}: lo que puede medir una resistencia en buen estado
                        </p>
                    </div>
                </div>
                <div class="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
                    <div class="tool-result-metric">
                        <p class="text-xs text-black/55 dark:text-white/55 mb-1">Tolerancia</p>
                        <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">
                            {roleValueText(bandas[roles.indexOf('tolerance')], 'tolerance')}
                        </p>
                    </div>
                    <div class="tool-result-metric">
                        <p class="text-xs text-black/55 dark:text-white/55 mb-1">Serie normalizada</p>
                        <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{serieTexto(rDec.ohms)}</p>
                    </div>
                    {#if rDec.tcr !== undefined}
                        <div class="tool-result-metric">
                            <p class="text-xs text-black/55 dark:text-white/55 mb-1">Coef. de temperatura</p>
                            <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{rDec.tcr}</p>
                            <p class="text-xs text-black/50 dark:text-white/50">ppm/K</p>
                        </div>
                    {/if}
                </div>
                {#if rDec.warning}
                    <p class="text-sm rounded-lg border px-3 py-2 mb-3 bg-amber-500/10 text-amber-800 dark:text-amber-300 border-amber-500/30">
                        {rDec.warning}
                    </p>
                {/if}
                {#if TOLERANCIA_AMBIGUA.includes(bandas[roles.indexOf('tolerance')])}
                    <p class="text-xs text-black/50 dark:text-white/50 leading-relaxed mb-2">
                        Tolerancia según IEC 60062:2016. Tablas antiguas y algunos fabricantes usan el gris
                        para ±0,05 %: confirme en la hoja de datos de la resistencia.
                    </p>
                {/if}
                <p class="text-xs text-black/50 dark:text-white/50 leading-relaxed">
                    Valor = cifras × multiplicador. Lea desde el extremo opuesto a la banda de tolerancia
                    (la dorada, la plateada o la más separada). Código de colores según IEC 60062.
                </p>
            {/if}
        {:else if modo === 'encode'}
            {#if !rCod.valid}
                <p class="text-sm text-black/70 dark:text-white/70 leading-relaxed">{rCod.error}</p>
                {#if Number.isFinite(ohmsCod) && ohmsCod > 0}
                    <p class="text-sm text-black/70 dark:text-white/70 leading-relaxed mt-2">
                        Valor normalizado más cercano: <strong>{formatOhms(nearestESeries(ohmsCod, E24))}</strong> en la
                        serie E24 y <strong>{formatOhms(nearestESeries(ohmsCod, E12))}</strong> en la E12.
                    </p>
                {/if}
            {:else}
                {@render resistor(rCod.colors)}
                {@render leyenda(rCod.colors, rolesCod)}
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 my-6">
                    <div>
                        <p class="text-sm text-black/55 dark:text-white/55 mb-1">Colores</p>
                        <p class="text-xl md:text-2xl font-bold text-[var(--deep-text)] dark:text-white/95">
                            {nombres(rCod.colors)}
                        </p>
                        <p class="text-xs text-black/45 dark:text-white/45 mt-1">
                            {formatOhms(ohmsCod)} {roleValueText(toleranciaCod, 'tolerance')}
                        </p>
                    </div>
                    <div>
                        <p class="text-sm text-black/55 dark:text-white/55 mb-1">Serie normalizada (IEC 60063)</p>
                        <p class="text-xl md:text-2xl font-bold text-[var(--deep-text)] dark:text-white/95">
                            {rCod.inE12 ? 'Está en E12 y E24' : rCod.inE24 ? 'Está en E24, no en E12' : 'No está en E12 ni E24'}
                        </p>
                        {#if !rCod.inE24}
                            <p class="text-xs text-black/45 dark:text-white/45 mt-1">
                                Más cercano en E24: {formatOhms(nearestESeries(ohmsCod, E24))} · en E12:
                                {formatOhms(nearestESeries(ohmsCod, E12))}. Puede existir en series de precisión (E48, E96).
                            </p>
                        {/if}
                    </div>
                </div>
                <p class="text-xs text-black/50 dark:text-white/50 leading-relaxed">
                    Con 4 bandas el valor se escribe con 2 cifras y con 5 o 6 bandas, con 3. La banda de
                    tolerancia va a la derecha, algo separada de las demás.
                </p>
            {/if}
        {:else if modo === 'combine'}
            {#if !rComb.valid}
                <p class="text-sm text-black/70 dark:text-white/70 leading-relaxed">{rComb.error}</p>
            {:else}
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                        <p class="text-sm text-black/55 dark:text-white/55 mb-1">En serie</p>
                        <p class="text-3xl md:text-4xl font-bold text-[var(--deep-text)] dark:text-white/95">
                            {formatOhms(rComb.series)}
                        </p>
                        <p class="text-xs text-black/45 dark:text-white/45 mt-1">
                            R = R1 + R2 + … = {exacto(rComb.series)}
                        </p>
                    </div>
                    <div>
                        <p class="text-sm text-black/55 dark:text-white/55 mb-1">En paralelo</p>
                        <p class="text-3xl md:text-4xl font-bold text-[var(--deep-text)] dark:text-white/95">
                            {formatOhms(rComb.parallel)}
                        </p>
                        <p class="text-xs text-black/45 dark:text-white/45 mt-1">
                            R = 1 / (1/R1 + 1/R2 + …) = {exacto(rComb.parallel)}
                        </p>
                    </div>
                </div>
                <p class="text-xs text-black/50 dark:text-white/50 leading-relaxed">
                    En paralelo el resultado siempre es menor que la resistencia más pequeña del grupo.
                    {#if rComb.count === 2}
                        Con dos resistencias también vale R = (R1 × R2) / (R1 + R2).
                    {/if}
                    Se usan los valores nominales, sin tolerancia.
                </p>
            {/if}
        {:else if !rSmd.valid}
            <p class="text-sm text-black/70 dark:text-white/70 leading-relaxed">{rSmd.error}</p>
        {:else}
            <div class="mb-4">
                <p class="text-sm text-black/55 dark:text-white/55 mb-1">Valor</p>
                <p class="text-3xl md:text-4xl font-bold text-[var(--deep-text)] dark:text-white/95">
                    {rSmd.kind === 'jumper' ? '0 Ω (puente)' : formatOhms(rSmd.ohms)}
                </p>
                <p class="text-xs text-black/45 dark:text-white/45 mt-1">{rSmd.explanation}</p>
            </div>
            <p class="text-xs text-black/50 dark:text-white/50 leading-relaxed">
                El código SMD no indica la tolerancia: por costumbre, 3 dígitos suelen ser ±5 % y 4 dígitos
                ±1 %, pero confírmelo en la hoja de datos. Los códigos EIA-96 (dos números y una letra) no se
                decodifican aquí.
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
