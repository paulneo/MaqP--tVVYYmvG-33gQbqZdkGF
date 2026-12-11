/**
 * Electrical conductors: resistance, voltage drop and conductor size selection.
 *
 *   ρT (Ω·mm²/m) = ρ20 × (1 + α × (T − 20))           resistivity at conductor temperature T (°C)
 *   R  (Ω/km)    = ρT / A × 1000                       A = conductor cross-section, mm²
 *
 *   Simplified (resistive) voltage drop, reactance neglected, L = one-way length (m):
 *     DC (2 wires):           ΔV = 2 × L × I × R / 1000
 *     Single-phase (2 wires): ΔV = 2 × L × I × R × cos φ / 1000
 *     Three-phase:            ΔV = √3 × L × I × R × cos φ / 1000   (on the line-to-line voltage)
 *
 *   Current from power: DC I = P / V; single-phase I = P / (V × cos φ);
 *   three-phase I = P / (√3 × V × cos φ).
 *
 * AWG geometry (ASTM B258): d (mm) = 0.127 × 92^((36 − n) / 39), with n = 0, −1, −2, −3
 * for 1/0, 2/0, 3/0 and 4/0. kcmil sizes: 1 kcmil = 0.5067075 mm².
 *
 * Ampacity: NEC Table 310.16 (2020/2023; 310.15(B)(16) in 2014/2017, Tabla 310-15(b)(16)
 * in NOM-001-SEDE-2012): no more than three current-carrying conductors in raceway, cable or
 * earth, 30 °C ambient. Small-conductor rule 240.4(D) caps the overcurrent protection of
 * 14/12/10 AWG copper at 15/20/30 A and 12/10 AWG aluminum at 15/25 A.
 * There is no ampacity table for metric (mm²) sections here: they are sized by voltage drop
 * only and the page tells the user to check ampacity in the local code table.
 */

export type ConductorMaterial = 'copper' | 'aluminum'
export type SizeStandard = 'awg' | 'metric'
export type CircuitSystem = 'dc' | 'single' | 'three'
export type LoadMode = 'current' | 'power'
export type DropStatus = 'ok' | 'warn' | 'fail'
export type GoverningCriterion = 'ampacity' | 'voltage-drop' | 'both'

export type ConductorSize = {
  /** Stable id: AWG number ("12", "1/0"), kcmil ("250") or mm² ("2.5"). */
  id: string
  label: string
  standard: SizeStandard
  areaMm2: number
}

/** Resistivity at 20 °C, Ω·mm²/m (copper: 100 % IACS annealed; aluminum: EC grade). */
export const RESISTIVITY_20C: Record<ConductorMaterial, number> = {
  copper: 0.017241,
  aluminum: 0.0282,
}

/** Temperature coefficient of resistance at 20 °C, 1/°C. */
export const TEMPERATURE_COEFFICIENT: Record<ConductorMaterial, number> = {
  copper: 0.00393,
  aluminum: 0.00403,
}

/** Common recommendation (NEC 210.19 informational note): 3 % branch circuit, 5 % feeder + branch. */
export const BRANCH_DROP_LIMIT = 3
export const TOTAL_DROP_LIMIT = 5

/** From this cross-section up, neglecting reactance noticeably underestimates the AC drop. */
export const REACTANCE_WARNING_AREA_MM2 = 50

const SQRT3 = Math.sqrt(3)
export const MM2_PER_KCMIL = (Math.PI / 4) * 0.0254 ** 2 * 1000

/** AWG gauge number used by the formula: 1/0 → 0, 2/0 → −1, 3/0 → −2, 4/0 → −3. */
function awgNumber(id: string): number {
  if (id.endsWith('/0')) return 1 - Number(id.slice(0, -2))
  return Number(id)
}

/** Diameter (mm) of a solid round wire of AWG number n (n = 0 for 1/0, −3 for 4/0). */
export function awgDiameterMm(n: number): number {
  return 0.127 * 92 ** ((36 - n) / 39)
}

/** Cross-section (mm²) of AWG number n. */
export function awgAreaMm2(n: number): number {
  const d = awgDiameterMm(n)
  return (Math.PI / 4) * d * d
}

const AWG_IDS = ['14', '12', '10', '8', '6', '4', '3', '2', '1', '1/0', '2/0', '3/0', '4/0']
const KCMIL_IDS = ['250', '300', '350', '400', '500']

export const AWG_SIZES: ConductorSize[] = [
  ...AWG_IDS.map((id) => ({
    id,
    label: `${id} AWG`,
    standard: 'awg' as const,
    areaMm2: awgAreaMm2(awgNumber(id)),
  })),
  ...KCMIL_IDS.map((id) => ({
    id,
    label: `${id} kcmil`,
    standard: 'awg' as const,
    areaMm2: Number(id) * MM2_PER_KCMIL,
  })),
]

/** Commercial metric sections (IEC 60228), mm². */
export const METRIC_SECTIONS = [1.5, 2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95, 120, 150, 185, 240, 300]

export const METRIC_SIZES: ConductorSize[] = METRIC_SECTIONS.map((a) => ({
  id: String(a),
  label: `${String(a).replace('.', ',')} mm²`,
  standard: 'metric' as const,
  areaMm2: a,
}))

/** Metric aluminum building cables are commonly made from 16 mm² up. */
const METRIC_ALUMINUM_MIN_MM2 = 16

type AmpacityRow = { copper: [number, number, number]; aluminum: [number, number, number] | null }

/** NEC Table 310.16 allowable ampacities, A, columns 60 / 75 / 90 °C. */
export const NEC_AMPACITY: Record<string, AmpacityRow> = {
  '14': { copper: [15, 20, 25], aluminum: null },
  '12': { copper: [20, 25, 30], aluminum: [15, 20, 25] },
  '10': { copper: [30, 35, 40], aluminum: [25, 30, 35] },
  '8': { copper: [40, 50, 55], aluminum: [35, 40, 45] },
  '6': { copper: [55, 65, 75], aluminum: [40, 50, 55] },
  '4': { copper: [70, 85, 95], aluminum: [55, 65, 75] },
  '3': { copper: [85, 100, 115], aluminum: [65, 75, 85] },
  '2': { copper: [95, 115, 130], aluminum: [75, 90, 100] },
  '1': { copper: [110, 130, 145], aluminum: [85, 100, 115] },
  '1/0': { copper: [125, 150, 170], aluminum: [100, 120, 135] },
  '2/0': { copper: [145, 175, 195], aluminum: [115, 135, 150] },
  '3/0': { copper: [165, 200, 225], aluminum: [130, 155, 175] },
  '4/0': { copper: [195, 230, 260], aluminum: [150, 180, 205] },
  '250': { copper: [215, 255, 290], aluminum: [170, 205, 230] },
  '300': { copper: [240, 285, 320], aluminum: [195, 230, 260] },
  '350': { copper: [260, 310, 350], aluminum: [210, 250, 280] },
  '400': { copper: [280, 335, 380], aluminum: [225, 270, 305] },
  '500': { copper: [320, 380, 430], aluminum: [260, 310, 350] },
}

/** NEC 240.4(D): maximum overcurrent protection for small conductors, A. */
export const SMALL_CONDUCTOR_LIMIT: Record<ConductorMaterial, Record<string, number>> = {
  copper: { '14': 15, '12': 20, '10': 30 },
  aluminum: { '12': 15, '10': 25 },
}

export const AMPACITY_COLUMNS = [60, 75, 90] as const

/** Sizes offered for a standard and material (aluminum: 12 AWG and up, 16 mm² and up). */
export function sizesFor(standard: SizeStandard, material: ConductorMaterial): ConductorSize[] {
  if (standard === 'awg') {
    return material === 'aluminum'
      ? AWG_SIZES.filter((s) => NEC_AMPACITY[s.id].aluminum !== null)
      : AWG_SIZES
  }
  return material === 'aluminum'
    ? METRIC_SIZES.filter((s) => s.areaMm2 >= METRIC_ALUMINUM_MIN_MM2)
    : METRIC_SIZES
}

export function findSize(standard: SizeStandard, id: string): ConductorSize | undefined {
  return (standard === 'awg' ? AWG_SIZES : METRIC_SIZES).find((s) => s.id === id)
}

/** Resistivity (Ω·mm²/m) at conductor temperature T (°C). */
export function resistivityAt(material: ConductorMaterial, temperature: number): number {
  return RESISTIVITY_20C[material] * (1 + TEMPERATURE_COEFFICIENT[material] * (temperature - 20))
}

/** Resistance of one conductor, Ω/km. */
export function resistancePerKm(
  material: ConductorMaterial,
  areaMm2: number,
  temperature: number,
): number {
  return (resistivityAt(material, temperature) / areaMm2) * 1000
}

/** NEC ampacity (A) of an AWG/kcmil size at a 60/75/90 °C column; null when not tabulated. */
export function necAmpacity(
  material: ConductorMaterial,
  id: string,
  column: number,
): number | null {
  const row = NEC_AMPACITY[id]
  const col = AMPACITY_COLUMNS.indexOf(column as 60 | 75 | 90)
  if (!row || col < 0) return null
  const values = row[material]
  return values ? values[col] : null
}

export function classifyDrop(dropPercent: number): DropStatus {
  if (dropPercent <= BRANCH_DROP_LIMIT) return 'ok'
  if (dropPercent <= TOTAL_DROP_LIMIT) return 'warn'
  return 'fail'
}

const isPositive = (n: number) => Number.isFinite(n) && n > 0
const isPowerFactor = (n: number) => isPositive(n) && n <= 1
const MIN_TEMPERATURE = -40
const MAX_TEMPERATURE = 150

/** Current (A) drawn by a load of power P (W). */
export function currentFromPower(
  system: CircuitSystem,
  power: number,
  voltage: number,
  powerFactor: number,
): number {
  if (system === 'dc') return power / voltage
  if (system === 'single') return power / (voltage * powerFactor)
  return power / (SQRT3 * voltage * powerFactor)
}

/** Voltage drop (V) along a circuit; R in Ω/km, L one-way in m. */
export function dropVolts(
  system: CircuitSystem,
  lengthM: number,
  current: number,
  ohmsPerKm: number,
  powerFactor: number,
): number {
  if (system === 'dc') return (2 * lengthM * current * ohmsPerKm) / 1000
  if (system === 'single') return (2 * lengthM * current * ohmsPerKm * powerFactor) / 1000
  return (SQRT3 * lengthM * current * ohmsPerKm * powerFactor) / 1000
}

/** Power (W) dissipated in all the circuit's current-carrying conductors. */
function conductorLossWatts(
  system: CircuitSystem,
  lengthM: number,
  current: number,
  ohmsPerKm: number,
): number {
  const conductors = system === 'three' ? 3 : 2
  return (conductors * current * current * ohmsPerKm * lengthM) / 1000
}

function commonError(input: {
  system: CircuitSystem
  voltage: number
  powerFactor: number
  lengthM: number
  material: ConductorMaterial
}): string | undefined {
  if (!['dc', 'single', 'three'].includes(input.system)) return 'Seleccione el tipo de sistema.'
  if (!(input.material in RESISTIVITY_20C)) return 'Seleccione el material del conductor.'
  if (!isPositive(input.voltage)) return 'Ingrese una tensión mayor que 0 V.'
  if (input.system !== 'dc' && !isPowerFactor(input.powerFactor)) {
    return 'El factor de potencia (cos φ) debe ser mayor que 0 y como máximo 1.'
  }
  if (!isPositive(input.lengthM)) return 'Ingrese una longitud mayor que 0 m.'
  return undefined
}

// ---------------------------------------------------------------------------
// Voltage drop
// ---------------------------------------------------------------------------

export type VoltageDropInput = {
  system: CircuitSystem
  /** Source voltage, V (line-to-line on three-phase). */
  voltage: number
  loadMode: LoadMode
  /** Load current, A (used when loadMode = 'current'). */
  current: number
  /** Load active power, W (used when loadMode = 'power'). */
  power: number
  /** cos φ in (0, 1]; ignored on DC. */
  powerFactor: number
  /** One-way circuit length, m. */
  lengthM: number
  material: ConductorMaterial
  standard: SizeStandard
  sizeId: string
  /** Conductor temperature, °C. */
  temperature: number
}

export type VoltageDropResult = {
  valid: boolean
  error?: string
  current: number
  areaMm2: number
  resistivity: number
  resistancePerKm: number
  voltageDrop: number
  dropPercent: number
  loadVoltage: number
  powerLoss: number
  status: DropStatus
  /** AC circuit with a section of 50 mm² or more: reactance should not be neglected. */
  reactanceWarning: boolean
}

function invalidDrop(error: string): VoltageDropResult {
  const nan = Number.NaN
  return {
    valid: false,
    error,
    current: nan,
    areaMm2: nan,
    resistivity: nan,
    resistancePerKm: nan,
    voltageDrop: nan,
    dropPercent: nan,
    loadVoltage: nan,
    powerLoss: nan,
    status: 'fail',
    reactanceWarning: false,
  }
}

export function computeVoltageDrop(input: VoltageDropInput): VoltageDropResult {
  const common = commonError(input)
  if (common) return invalidDrop(common)

  const { system, voltage, lengthM, material, temperature } = input
  const powerFactor = system === 'dc' ? 1 : input.powerFactor

  if (input.loadMode === 'power') {
    if (!isPositive(input.power)) return invalidDrop('Ingrese una potencia mayor que 0 W.')
  } else if (!isPositive(input.current)) {
    return invalidDrop('Ingrese una corriente mayor que 0 A.')
  }
  if (
    !Number.isFinite(temperature) ||
    temperature < MIN_TEMPERATURE ||
    temperature > MAX_TEMPERATURE
  ) {
    return invalidDrop('La temperatura del conductor debe estar entre −40 °C y 150 °C.')
  }
  const size = findSize(input.standard, input.sizeId)
  if (!size) return invalidDrop('Seleccione una sección de conductor de la lista.')

  const current =
    input.loadMode === 'power'
      ? currentFromPower(system, input.power, voltage, powerFactor)
      : input.current
  const resistivity = resistivityAt(material, temperature)
  const ohmsPerKm = resistancePerKm(material, size.areaMm2, temperature)
  const voltageDrop = dropVolts(system, lengthM, current, ohmsPerKm, powerFactor)

  if (voltageDrop >= voltage) {
    return invalidDrop(
      'La caída calculada iguala o supera la tensión de la fuente: el conductor es demasiado delgado para esa corriente y distancia. Aumente la sección.',
    )
  }

  const dropPercent = (voltageDrop / voltage) * 100
  return {
    valid: true,
    current,
    areaMm2: size.areaMm2,
    resistivity,
    resistancePerKm: ohmsPerKm,
    voltageDrop,
    dropPercent,
    loadVoltage: voltage - voltageDrop,
    powerLoss: conductorLossWatts(system, lengthM, current, ohmsPerKm),
    status: classifyDrop(dropPercent),
    reactanceWarning: system !== 'dc' && size.areaMm2 >= REACTANCE_WARNING_AREA_MM2,
  }
}

// ---------------------------------------------------------------------------
// Conductor size selection
// ---------------------------------------------------------------------------

export type ConductorSelectionInput = {
  system: CircuitSystem
  /** Source voltage, V (line-to-line on three-phase). */
  voltage: number
  /** Design current, A (already × 1.25 for continuous loads). */
  current: number
  /** cos φ in (0, 1]; ignored on DC. */
  powerFactor: number
  /** One-way circuit length, m. */
  lengthM: number
  material: ConductorMaterial
  standard: SizeStandard
  /** Insulation rating, °C: 60/75/90 for AWG (ampacity column), 70/90 for metric. Also the resistance temperature. */
  insulationTemperature: number
  /** Allowed voltage drop, % of the source voltage. */
  maxDropPercent: number
}

export type SelectionRow = {
  size: ConductorSize
  /** NEC Table 310.16 value; null for metric sections (not checked). */
  ampacity: number | null
  /** NEC 240.4(D) protection limit for 14/12/10 AWG; null otherwise. */
  protectionLimit: number | null
  /** min(ampacity, protectionLimit); null for metric. */
  maxCurrent: number | null
  resistancePerKm: number
  voltageDrop: number
  dropPercent: number
  ampacityOk: boolean | null
  dropOk: boolean
}

export type ConductorSelectionResult = {
  valid: boolean
  error?: string
  rows: SelectionRow[]
  /** Index in rows of the smallest size that meets every checked criterion; −1 when none does. */
  selectedIndex: number
  selected: SelectionRow | null
  governing: GoverningCriterion | null
  ampacityChecked: boolean
  /** Smallest size meeting ampacity alone / voltage drop alone (−1 when none). */
  ampacityIndex: number
  dropIndex: number
}

const METRIC_INSULATION_TEMPERATURES = [70, 90]

function invalidSelection(error: string): ConductorSelectionResult {
  return {
    valid: false,
    error,
    rows: [],
    selectedIndex: -1,
    selected: null,
    governing: null,
    ampacityChecked: false,
    ampacityIndex: -1,
    dropIndex: -1,
  }
}

export function selectConductor(input: ConductorSelectionInput): ConductorSelectionResult {
  const common = commonError(input)
  if (common) return invalidSelection(common)

  const {
    system,
    voltage,
    current,
    lengthM,
    material,
    standard,
    insulationTemperature: temp,
    maxDropPercent,
  } = input
  const powerFactor = system === 'dc' ? 1 : input.powerFactor

  if (!isPositive(current)) return invalidSelection('Ingrese una corriente mayor que 0 A.')
  if (!isPositive(maxDropPercent) || maxDropPercent > 20) {
    return invalidSelection(
      'La caída de tensión admisible debe ser mayor que 0 % y como máximo 20 %.',
    )
  }
  if (standard === 'awg' && !AMPACITY_COLUMNS.includes(temp as 60 | 75 | 90)) {
    return invalidSelection('Para calibres AWG elija la columna de 60, 75 o 90 °C de la tabla.')
  }
  if (standard === 'metric' && !METRIC_INSULATION_TEMPERATURES.includes(temp)) {
    return invalidSelection(
      'Para secciones en mm² elija aislamiento de 70 °C (PVC) o 90 °C (XLPE).',
    )
  }

  const ampacityChecked = standard === 'awg'
  const rows: SelectionRow[] = sizesFor(standard, material).map((size) => {
    const ohmsPerKm = resistancePerKm(material, size.areaMm2, temp)
    const voltageDrop = dropVolts(system, lengthM, current, ohmsPerKm, powerFactor)
    const dropPercent = (voltageDrop / voltage) * 100
    const ampacity = ampacityChecked ? necAmpacity(material, size.id, temp) : null
    const protectionLimit = ampacityChecked
      ? (SMALL_CONDUCTOR_LIMIT[material][size.id] ?? null)
      : null
    const maxCurrent =
      ampacity === null ? null : Math.min(ampacity, protectionLimit ?? Number.POSITIVE_INFINITY)
    return {
      size,
      ampacity,
      protectionLimit,
      maxCurrent,
      resistancePerKm: ohmsPerKm,
      voltageDrop,
      dropPercent,
      ampacityOk: maxCurrent === null ? null : maxCurrent >= current,
      dropOk: dropPercent <= maxDropPercent,
    }
  })

  const ampacityIndex = ampacityChecked ? rows.findIndex((r) => r.ampacityOk === true) : 0
  const dropIndex = rows.findIndex((r) => r.dropOk)
  const selectedIndex = ampacityIndex < 0 || dropIndex < 0 ? -1 : Math.max(ampacityIndex, dropIndex)

  let governing: GoverningCriterion | null = null
  if (selectedIndex >= 0) {
    if (!ampacityChecked || dropIndex > ampacityIndex) governing = 'voltage-drop'
    else if (ampacityIndex > dropIndex) governing = 'ampacity'
    else governing = 'both'
  }

  return {
    valid: true,
    rows,
    selectedIndex,
    selected: selectedIndex >= 0 ? rows[selectedIndex] : null,
    governing,
    ampacityChecked,
    ampacityIndex,
    dropIndex,
  }
}

// ---------------------------------------------------------------------------
// AWG ↔ mm² equivalence
// ---------------------------------------------------------------------------

export type AwgEquivalence = {
  label: string
  /** Solid-wire diameter, mm (null for kcmil sizes, where only the area is defined). */
  diameterMm: number | null
  areaMm2: number
  /** Commercial metric section with the smallest absolute difference. */
  nearestMetric: number
  /** Smallest commercial metric section not smaller than the AWG area. */
  metricAtLeast: number | null
}

export function nearestMetricSection(areaMm2: number): number {
  return METRIC_SECTIONS.reduce((best, s) =>
    Math.abs(s - areaMm2) < Math.abs(best - areaMm2) ? s : best,
  )
}

export function metricSectionAtLeast(areaMm2: number): number | null {
  return METRIC_SECTIONS.find((s) => s >= areaMm2) ?? null
}

export function awgEquivalenceTable(): AwgEquivalence[] {
  return AWG_SIZES.map((s) => ({
    label: s.label,
    diameterMm: KCMIL_IDS.includes(s.id) ? null : awgDiameterMm(awgNumber(s.id)),
    areaMm2: s.areaMm2,
    nearestMetric: nearestMetricSection(s.areaMm2),
    metricAtLeast: metricSectionAtLeast(s.areaMm2),
  }))
}
