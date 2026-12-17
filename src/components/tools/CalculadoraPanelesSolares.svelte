<script lang="ts">
// Formulas live in src/lib/calculators/solar-pv.ts (covered by tests).
import {
  BANK_VOLTAGES,
  type BatteryChemistry,
  type ConsumptionPeriod,
  DAYS_PER_MONTH,
  DAYS_PER_YEAR,
  DC_AC_RATIO_MAX,
  DC_AC_RATIO_MIN,
  DEFAULT_HSP,
  DEFAULT_PANEL_AREA_M2,
  DEFAULT_PANEL_WP,
  DEFAULT_PERFORMANCE_RATIO,
  DEFAULT_SPACING_FACTOR,
  DOD_BY_CHEMISTRY,
  sizeBatteryBank,
  sizeSolarSystem,
} from '../../lib/calculators/solar-pv'

let consumo = 500 // kWh in the chosen period
let periodo: ConsumptionPeriod = 'bimester'
let hsp = DEFAULT_HSP
let potenciaPanel = DEFAULT_PANEL_WP
let pr = DEFAULT_PERFORMANCE_RATIO
let cobertura = 100 // %
let areaPanel = DEFAULT_PANEL_AREA_M2
let factorSeparacion = DEFAULT_SPACING_FACTOR

let aislado = false
let diasAutonomia = 2
let tensionBanco = 48
let quimica: BatteryChemistry = 'lifepo4'
let dod = DOD_BY_CHEMISTRY.lifepo4

$: r = sizeSolarSystem({
  consumption: consumo,
  period: periodo,
  hsp,
  performanceRatio: pr,
  panelWp: potenciaPanel,
  coveragePercent: cobertura,
  panelAreaM2: areaPanel,
  spacingFactor: factorSeparacion,
})
$: b = sizeBatteryBank({
  dailyKwh: r.targetDailyKwh,
  autonomyDays: diasAutonomia,
  voltage: tensionBanco,
  depthOfDischarge: dod,
})

const fmt = (n: number, decimals = 2) =>
  Number.isFinite(n)
    ? n.toLocaleString('es-AR', { maximumFractionDigits: decimals, minimumFractionDigits: 0 })
    : '—'

function cambiarQuimica() {
  dod = DOD_BY_CHEMISTRY[quimica]
}

function reset() {
  consumo = 500
  periodo = 'bimester'
  hsp = DEFAULT_HSP
  potenciaPanel = DEFAULT_PANEL_WP
  pr = DEFAULT_PERFORMANCE_RATIO
  cobertura = 100
  areaPanel = DEFAULT_PANEL_AREA_M2
  factorSeparacion = DEFAULT_SPACING_FACTOR
  aislado = false
  diasAutonomia = 2
  tensionBanco = 48
  quimica = 'lifepo4'
  dod = DOD_BY_CHEMISTRY.lifepo4
}
</script>

<div class="calculadora-paneles-solares">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <label class="block">
            <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                Consumo de electricidad (kWh)
            </span>
            <input type="number" bind:value={consumo} step="10" min="0" class="tool-input" />
            <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                Lo encuentra en su recibo de luz. Use el promedio de un año si puede
            </span>
        </label>
        <label class="block">
            <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                Periodo del consumo
            </span>
            <select bind:value={periodo} class="tool-input">
                <option value="bimester">Bimestral (recibo de CFE, México)</option>
                <option value="month">Mensual</option>
                <option value="day">Diario</option>
            </select>
            <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                {#if periodo === 'bimester'}
                    El consumo del bimestre se divide entre 2 para obtener el mensual
                {:else if periodo === 'day'}
                    Se multiplica por {DAYS_PER_MONTH} días para obtener el mensual
                {:else}
                    Recibos mensuales (Perú, Colombia, Chile, España…)
                {/if}
            </span>
        </label>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <label class="block">
            <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                Horas solares pico, HSP (h/día)
            </span>
            <input type="number" bind:value={hsp} step="0.1" min="0" class="tool-input" />
            <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                Depende de su ubicación: tómelas de NASA POWER, NREL o Global Solar Atlas para su ciudad
            </span>
        </label>
        <label class="block">
            <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                Potencia de cada panel (W)
            </span>
            <input type="number" bind:value={potenciaPanel} step="5" min="0" class="tool-input" />
            <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                Potencia pico (Wp) de la ficha técnica del panel
            </span>
        </label>
        <label class="block">
            <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                Rendimiento del sistema, PR (0 a 1)
            </span>
            <input type="number" bind:value={pr} step="0.01" min="0" max="1" class="tool-input" />
            <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                Pérdidas por temperatura, suciedad, cables e inversor. Habitual: 0,75 a 0,85
            </span>
        </label>
        <label class="block">
            <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                Porcentaje del consumo a cubrir (%)
            </span>
            <input type="number" bind:value={cobertura} step="5" min="0" max="100" class="tool-input" />
            <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                100 % para cubrir todo el consumo
            </span>
        </label>
        <label class="block">
            <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                Área de cada panel (m²)
            </span>
            <input type="number" bind:value={areaPanel} step="0.05" min="0" class="tool-input" />
            <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                Largo × ancho de la ficha técnica. Un panel de 550 W mide cerca de 2,3 × 1,1 m
            </span>
        </label>
        <label class="block">
            <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                Factor de separación
            </span>
            <input type="number" bind:value={factorSeparacion} step="0.05" min="1" class="tool-input" />
            <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                1,2 = 20 % más que los paneles, para huecos, pasillos y bordes (paneles sobre el techo)
            </span>
        </label>
    </div>

    <div class="mb-4">
        <label class="inline-flex items-center gap-2 text-sm text-black/65 dark:text-white/65 cursor-pointer">
            <input type="checkbox" bind:checked={aislado} />
            Calcular también baterías (sistema aislado o con respaldo)
        </label>
    </div>
    {#if aislado}
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Días de autonomía
                </span>
                <input type="number" bind:value={diasAutonomia} step="0.5" min="0" class="tool-input" />
                <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                    Días que las baterías deben alimentar la casa sin sol
                </span>
            </label>
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Tensión del banco (V)
                </span>
                <select bind:value={tensionBanco} class="tool-input">
                    {#each BANK_VOLTAGES as v}
                        <option value={v}>{v} V</option>
                    {/each}
                </select>
            </label>
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Tipo de batería
                </span>
                <select bind:value={quimica} on:change={cambiarQuimica} class="tool-input">
                    <option value="lifepo4">Litio LiFePO4</option>
                    <option value="lead-acid">Plomo-ácido (AGM, gel, abierta)</option>
                </select>
            </label>
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Profundidad de descarga, DoD (0 a 1)
                </span>
                <input type="number" bind:value={dod} step="0.05" min="0" max="1" class="tool-input" />
                <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                    0,8 para LiFePO4 y 0,5 para plomo-ácido. Manda la ficha del fabricante
                </span>
            </label>
        </div>
    {:else}
        <div class="mb-8"></div>
    {/if}

    <div class="tool-result-card">
        <p class="text-xs uppercase tracking-[0.18em] font-semibold text-[var(--primary)] mb-4">
            Resultado
        </p>

        {#if !r.valid}
            <p class="text-sm text-black/70 dark:text-white/70 leading-relaxed">{r.error}</p>
        {:else}
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                    <p class="text-sm text-black/55 dark:text-white/55 mb-1">Paneles necesarios</p>
                    <p class="text-3xl md:text-4xl font-bold text-[var(--deep-text)] dark:text-white/95">
                        {r.panels} <span class="text-xl md:text-2xl">de {fmt(potenciaPanel, 0)} W</span>
                    </p>
                    <p class="text-xs text-black/45 dark:text-white/45 mt-1">
                        {fmt(r.exactPanels, 2)} redondeado hacia arriba
                    </p>
                </div>
                <div>
                    <p class="text-sm text-black/55 dark:text-white/55 mb-1">Tamaño del sistema</p>
                    <p class="text-3xl md:text-4xl font-bold text-[var(--deep-text)] dark:text-white/95">
                        {fmt(r.installedKwp, 2)} <span class="text-xl md:text-2xl">kWp</span>
                    </p>
                    <p class="text-xs text-black/45 dark:text-white/45 mt-1">
                        Mínimo calculado: {fmt(r.requiredKwp, 3)} kWp
                    </p>
                </div>
            </div>

            <div class="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
                <div class="tool-result-metric">
                    <p class="text-xs text-black/55 dark:text-white/55 mb-1">Producción mensual</p>
                    <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(r.monthlyProductionKwh, 0)}</p>
                    <p class="text-xs text-black/50 dark:text-white/50">kWh/mes ({fmt(r.dailyProductionKwh, 2)} kWh/día)</p>
                </div>
                <div class="tool-result-metric">
                    <p class="text-xs text-black/55 dark:text-white/55 mb-1">Producción anual</p>
                    <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(r.annualProductionKwh, 0)}</p>
                    <p class="text-xs text-black/50 dark:text-white/50">kWh/año</p>
                </div>
                <div class="tool-result-metric">
                    <p class="text-xs text-black/55 dark:text-white/55 mb-1">Consumo cubierto</p>
                    <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(r.coverageAchievedPercent, 0)} %</p>
                    <p class="text-xs text-black/50 dark:text-white/50">de {fmt(r.monthlyKwh, 0)} kWh/mes</p>
                </div>
                <div class="tool-result-metric">
                    <p class="text-xs text-black/55 dark:text-white/55 mb-1">Área de techo aprox.</p>
                    <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(r.roofAreaM2, 1)}</p>
                    <p class="text-xs text-black/50 dark:text-white/50">m² ({fmt(r.panelsAreaM2, 1)} m² solo paneles)</p>
                </div>
                <div class="tool-result-metric">
                    <p class="text-xs text-black/55 dark:text-white/55 mb-1">Inversor de red</p>
                    <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">≈ {fmt(r.inverterMaxKw, 1)} kW</p>
                    <p class="text-xs text-black/50 dark:text-white/50">
                        de {fmt(r.inverterMinKw, 2)} a {fmt(r.inverterMaxKw, 2)} kW CA (relación CC/CA {fmt(DC_AC_RATIO_MIN, 1)}–{fmt(DC_AC_RATIO_MAX, 1)})
                    </p>
                </div>
                <div class="tool-result-metric">
                    <p class="text-xs text-black/55 dark:text-white/55 mb-1">Energía diaria a cubrir</p>
                    <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(r.targetDailyKwh, 2)}</p>
                    <p class="text-xs text-black/50 dark:text-white/50">kWh/día ({fmt(cobertura, 0)} % del consumo)</p>
                </div>
            </div>

            <div class="text-xs text-black/60 dark:text-white/60 leading-relaxed font-mono bg-black/[0.03] dark:bg-white/[0.05] p-3 rounded-lg mb-6 break-words">
                <p>
                    Consumo diario = {#if periodo === 'bimester'}{fmt(consumo, 2)} ÷ 2 ÷ {DAYS_PER_MONTH}{:else if periodo === 'month'}{fmt(consumo, 2)} ÷ {DAYS_PER_MONTH}{:else}{fmt(consumo, 2)}{/if}
                    = {fmt(r.dailyKwh, 2)} kWh/día
                </p>
                <p>
                    Potencia = {fmt(r.targetDailyKwh, 2)} ÷ ({fmt(hsp, 2)} × {fmt(pr, 2)}) = {fmt(r.requiredKwp, 3)} kWp
                </p>
                <p>
                    Paneles = {fmt(r.requiredKwp * 1000, 0)} W ÷ {fmt(potenciaPanel, 0)} W = {fmt(r.exactPanels, 2)} → {r.panels}
                </p>
                <p>
                    Producción = {fmt(r.installedKwp, 2)} × {fmt(hsp, 2)} × {fmt(pr, 2)} = {fmt(r.dailyProductionKwh, 2)} kWh/día;
                    × {DAYS_PER_MONTH} = {fmt(r.monthlyProductionKwh, 0)} kWh/mes; × {DAYS_PER_YEAR} = {fmt(r.annualProductionKwh, 0)} kWh/año
                </p>
                <p>
                    Área = {r.panels} × {fmt(areaPanel, 2)} m² × {fmt(factorSeparacion, 2)} = {fmt(r.roofAreaM2, 1)} m²
                </p>
            </div>

            {#if aislado}
                <p class="text-xs uppercase tracking-[0.18em] font-semibold text-[var(--primary)] mb-4">
                    Banco de baterías
                </p>
                {#if !b.valid}
                    <p class="text-sm text-black/70 dark:text-white/70 leading-relaxed mb-6">{b.error}</p>
                {:else}
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                        <div>
                            <p class="text-sm text-black/55 dark:text-white/55 mb-1">Capacidad del banco</p>
                            <p class="text-3xl md:text-4xl font-bold text-[var(--deep-text)] dark:text-white/95">
                                {fmt(b.ampHours, 0)} <span class="text-xl md:text-2xl">Ah a {tensionBanco} V</span>
                            </p>
                        </div>
                        <div>
                            <p class="text-sm text-black/55 dark:text-white/55 mb-1">Energía nominal</p>
                            <p class="text-3xl md:text-4xl font-bold text-[var(--deep-text)] dark:text-white/95">
                                {fmt(b.nominalKwh, 2)} <span class="text-xl md:text-2xl">kWh</span>
                            </p>
                            <p class="text-xs text-black/45 dark:text-white/45 mt-1">
                                {fmt(b.usableKwh, 2)} kWh utilizables
                            </p>
                        </div>
                    </div>
                    <div class="text-xs text-black/60 dark:text-white/60 leading-relaxed font-mono bg-black/[0.03] dark:bg-white/[0.05] p-3 rounded-lg mb-6 break-words">
                        <p>Energía = {fmt(r.targetDailyKwh, 2)} × {fmt(diasAutonomia, 2)} ÷ {fmt(dod, 2)} = {fmt(b.nominalKwh, 2)} kWh</p>
                        <p>Capacidad = {fmt(b.nominalKwh * 1000, 0)} Wh ÷ {tensionBanco} V = {fmt(b.ampHours, 1)} Ah</p>
                    </div>
                {/if}
            {/if}

            <p class="text-xs text-black/50 dark:text-white/50 leading-relaxed">
                Estimación preliminar con un mes de {DAYS_PER_MONTH} días. La producción real varía según
                la orientación, la inclinación, las sombras y la estación del año. Un instalador debe
                revisar el techo, la estructura y la conexión con la compañía eléctrica.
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
