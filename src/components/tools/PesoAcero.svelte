<script lang="ts">
// Formulas live in src/lib/calculators/steel-weight.ts (covered by tests).
import {
  barWeight,
  formatLength,
  type LengthUnit,
  MATERIALS,
  type MaterialId,
  PIPE_SIZES,
  type PipeSchedule,
  parseLength,
  plateWeight,
  type SectionInput,
  type Shape,
} from '../../lib/calculators/steel-weight'

type SectionUnit = 'mm' | 'in'
type PieceUnit = 'm' | 'ft'

const FORMAS: { id: Shape; label: string }[] = [
  { id: 'plate', label: 'Plancha, placa o lámina' },
  { id: 'round', label: 'Redondo (barra redonda)' },
  { id: 'square', label: 'Cuadrado (barra cuadrada)' },
  { id: 'hex', label: 'Hexagonal' },
  { id: 'flat', label: 'Solera o pletina (barra plana)' },
  { id: 'roundTube', label: 'Tubo redondo' },
  { id: 'rectTube', label: 'Tubo cuadrado o rectangular (PTR)' },
  { id: 'angle', label: 'Ángulo (lados iguales o desiguales)' },
  { id: 'pipe', label: 'Tubería cédula 40 / 80' },
]

const FRACCIONES = [
  '1/8',
  '3/16',
  '1/4',
  '5/16',
  '3/8',
  '1/2',
  '5/8',
  '3/4',
  '1',
  '1 1/4',
  '1 1/2',
  '2',
]

let material: MaterialId | 'custom' = 'carbon'
let densidadPersonal = 7850 // kg/m³
let forma: Shape = 'plate'
let unidadSeccion: SectionUnit = 'mm'

// Plancha
let largoPlancha = '2440'
let anchoPlancha = '1220'
let unidadPlancha: LengthUnit = 'mm'
let espesorPlancha = '6'

// Barras, tubos y ángulos (texto: admite fracciones en pulgadas)
let diametro = '25.4'
let lado = '25'
let entreCaras = '24'
let anchoSolera = '50.8'
let espesorSolera = '6.35'
let diametroTubo = '50.8'
let paredTubo = '3'
let ladoB = '100'
let ladoH = '50'
let paredPerfil = '3'
let alaA = '50'
let alaB = '50'
let espesorAngulo = '6'

// Tubería
let nps = '2'
let cedula: PipeSchedule = '40'

// Pieza
let largoPieza = 6
let unidadPieza: PieceUnit = 'm'
let cantidad = 1
let precio: number | null = null

const construirSeccion = (
  f: Shape,
  u: SectionUnit,
  v: Record<string, string>,
  n: string,
  ced: PipeSchedule,
): SectionInput => {
  const mm = (txt: string) => parseLength(txt, u)
  switch (f) {
    case 'square':
      return { shape: 'square', a: mm(v.lado) }
    case 'hex':
      return { shape: 'hex', s: mm(v.entreCaras) }
    case 'flat':
      return { shape: 'flat', b: mm(v.anchoSolera), t: mm(v.espesorSolera) }
    case 'roundTube':
      return { shape: 'roundTube', D: mm(v.diametroTubo), t: mm(v.paredTubo) }
    case 'rectTube':
      return { shape: 'rectTube', B: mm(v.ladoB), H: mm(v.ladoH), t: mm(v.paredPerfil) }
    case 'angle':
      return { shape: 'angle', a: mm(v.alaA), b: mm(v.alaB), t: mm(v.espesorAngulo) }
    case 'pipe':
      return { shape: 'pipe', nps: n, schedule: ced }
    default:
      return { shape: 'round', d: mm(v.diametro) }
  }
}

$: densidad = material === 'custom' ? densidadPersonal : MATERIALS[material].density
$: rPlaca = plateWeight({
  lengthMm: parseLength(largoPlancha, unidadPlancha),
  widthMm: parseLength(anchoPlancha, unidadPlancha),
  thicknessMm: parseLength(espesorPlancha, unidadSeccion),
  density: densidad,
  quantity: cantidad,
  pricePerKg: precio,
})
$: rBarra = barWeight({
  section: construirSeccion(
    forma,
    unidadSeccion,
    {
      diametro,
      lado,
      entreCaras,
      anchoSolera,
      espesorSolera,
      diametroTubo,
      paredTubo,
      ladoB,
      ladoH,
      paredPerfil,
      alaA,
      alaB,
      espesorAngulo,
    },
    nps,
    cedula,
  ),
  density: densidad,
  lengthM: unidadPieza === 'ft' ? largoPieza * 0.3048 : largoPieza,
  quantity: cantidad,
  pricePerKg: precio,
})
$: r = forma === 'plate' ? rPlaca : rBarra
$: sufijo = unidadSeccion === 'in' ? 'pulg' : 'mm'
$: pista =
  unidadSeccion === 'in'
    ? 'Acepta fracciones: 1/4, 3/8, 1 1/2 o decimales'
    : 'En milímetros (use punto o coma decimal)'
$: modoTexto = (unidadSeccion === 'in' ? 'text' : 'decimal') as 'text' | 'decimal'

const fmt = (n: number, decimals = 2) =>
  Number.isFinite(n)
    ? n.toLocaleString('es-AR', { maximumFractionDigits: decimals, minimumFractionDigits: 0 })
    : '—'

const convertir = (txt: string, de: LengthUnit, a: LengthUnit) => {
  const mm = parseLength(txt, de)
  return Number.isFinite(mm) && mm > 0 ? formatLength(mm, a) : txt
}

function cambiarUnidadSeccion(e: Event) {
  const nueva = (e.currentTarget as HTMLSelectElement).value as SectionUnit
  const c = (txt: string) => convertir(txt, unidadSeccion, nueva)
  espesorPlancha = c(espesorPlancha)
  diametro = c(diametro)
  lado = c(lado)
  entreCaras = c(entreCaras)
  anchoSolera = c(anchoSolera)
  espesorSolera = c(espesorSolera)
  diametroTubo = c(diametroTubo)
  paredTubo = c(paredTubo)
  ladoB = c(ladoB)
  ladoH = c(ladoH)
  paredPerfil = c(paredPerfil)
  alaA = c(alaA)
  alaB = c(alaB)
  espesorAngulo = c(espesorAngulo)
  unidadSeccion = nueva
}

function cambiarUnidadPlancha(e: Event) {
  const nueva = (e.currentTarget as HTMLSelectElement).value as LengthUnit
  largoPlancha = convertir(largoPlancha, unidadPlancha, nueva)
  anchoPlancha = convertir(anchoPlancha, unidadPlancha, nueva)
  unidadPlancha = nueva
}

function reset() {
  material = 'carbon'
  densidadPersonal = 7850
  forma = 'plate'
  unidadSeccion = 'mm'
  largoPlancha = '2440'
  anchoPlancha = '1220'
  unidadPlancha = 'mm'
  espesorPlancha = '6'
  diametro = '25.4'
  lado = '25'
  entreCaras = '24'
  anchoSolera = '50.8'
  espesorSolera = '6.35'
  diametroTubo = '50.8'
  paredTubo = '3'
  ladoB = '100'
  ladoH = '50'
  paredPerfil = '3'
  alaA = '50'
  alaB = '50'
  espesorAngulo = '6'
  nps = '2'
  cedula = '40'
  largoPieza = 6
  unidadPieza = 'm'
  cantidad = 1
  precio = null
}
</script>

<div class="peso-acero">
    <datalist id="peso-acero-fracciones">
        {#each FRACCIONES as f}
            <option value={f}></option>
        {/each}
    </datalist>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <label class="block">
            <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                Forma
            </span>
            <select bind:value={forma} class="tool-input">
                {#each FORMAS as f}
                    <option value={f.id}>{f.label}</option>
                {/each}
            </select>
        </label>
        <label class="block">
            <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                Material
            </span>
            <select bind:value={material} class="tool-input">
                <option value="carbon">Acero al carbono (7850 kg/m³)</option>
                <option value="stainless304">Acero inoxidable 304 (7930 kg/m³)</option>
                <option value="aluminum">Aluminio (2700 kg/m³)</option>
                <option value="custom">Otra densidad</option>
            </select>
        </label>
        {#if forma !== 'pipe'}
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Medidas de la sección en
                </span>
                <select value={unidadSeccion} on:change={cambiarUnidadSeccion} class="tool-input">
                    <option value="mm">Milímetros (mm)</option>
                    <option value="in">Pulgadas (pulg, ")</option>
                </select>
                <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                    Al cambiar de unidad se convierten los valores escritos
                </span>
            </label>
        {/if}
    </div>

    {#if material === 'custom'}
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Densidad (kg/m³)
                </span>
                <input type="number" bind:value={densidadPersonal} step="10" min="0" class="tool-input" />
                <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                    Use el valor de la ficha técnica del material
                </span>
            </label>
        </div>
    {/if}

    {#if forma === 'plate'}
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Largo y ancho en
                </span>
                <select value={unidadPlancha} on:change={cambiarUnidadPlancha} class="tool-input">
                    <option value="mm">Milímetros (mm)</option>
                    <option value="m">Metros (m)</option>
                    <option value="in">Pulgadas (pulg)</option>
                    <option value="ft">Pies (ft)</option>
                </select>
                <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                    Hoja de 4 × 8 pies = 1220 × 2440 mm; de 5 × 10 pies = 1524 × 3048 mm
                </span>
            </label>
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Espesor ({sufijo})
                </span>
                <input
                    type="text"
                    inputmode={modoTexto}
                    list={unidadSeccion === 'in' ? 'peso-acero-fracciones' : undefined}
                    bind:value={espesorPlancha}
                    class="tool-input"
                />
                <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">{pista}</span>
            </label>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Largo ({unidadPlancha})
                </span>
                <input type="text" inputmode="text" bind:value={largoPlancha} class="tool-input" />
            </label>
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Ancho ({unidadPlancha})
                </span>
                <input type="text" inputmode="text" bind:value={anchoPlancha} class="tool-input" />
            </label>
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Número de piezas
                </span>
                <input type="number" bind:value={cantidad} step="1" min="1" class="tool-input" />
            </label>
        </div>
    {:else}
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            {#if forma === 'round'}
                <label class="block">
                    <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                        Diámetro ({sufijo})
                    </span>
                    <input type="text" inputmode={modoTexto} list={unidadSeccion === 'in' ? 'peso-acero-fracciones' : undefined} bind:value={diametro} class="tool-input" />
                    <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">{pista}</span>
                </label>
            {:else if forma === 'square'}
                <label class="block">
                    <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                        Lado ({sufijo})
                    </span>
                    <input type="text" inputmode={modoTexto} list={unidadSeccion === 'in' ? 'peso-acero-fracciones' : undefined} bind:value={lado} class="tool-input" />
                    <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">{pista}</span>
                </label>
            {:else if forma === 'hex'}
                <label class="block">
                    <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                        Medida entre caras ({sufijo})
                    </span>
                    <input type="text" inputmode={modoTexto} list={unidadSeccion === 'in' ? 'peso-acero-fracciones' : undefined} bind:value={entreCaras} class="tool-input" />
                    <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                        Distancia entre dos caras planas opuestas (la medida de la llave)
                    </span>
                </label>
            {:else if forma === 'flat'}
                <label class="block">
                    <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                        Ancho ({sufijo})
                    </span>
                    <input type="text" inputmode={modoTexto} list={unidadSeccion === 'in' ? 'peso-acero-fracciones' : undefined} bind:value={anchoSolera} class="tool-input" />
                    <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">{pista}</span>
                </label>
                <label class="block">
                    <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                        Espesor ({sufijo})
                    </span>
                    <input type="text" inputmode={modoTexto} list={unidadSeccion === 'in' ? 'peso-acero-fracciones' : undefined} bind:value={espesorSolera} class="tool-input" />
                </label>
            {:else if forma === 'roundTube'}
                <label class="block">
                    <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                        Diámetro exterior ({sufijo})
                    </span>
                    <input type="text" inputmode={modoTexto} list={unidadSeccion === 'in' ? 'peso-acero-fracciones' : undefined} bind:value={diametroTubo} class="tool-input" />
                    <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">{pista}</span>
                </label>
                <label class="block">
                    <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                        Espesor de pared ({sufijo})
                    </span>
                    <input type="text" inputmode={modoTexto} list={unidadSeccion === 'in' ? 'peso-acero-fracciones' : undefined} bind:value={paredTubo} class="tool-input" />
                </label>
            {:else if forma === 'rectTube'}
                <label class="block">
                    <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                        Lado mayor ({sufijo})
                    </span>
                    <input type="text" inputmode={modoTexto} list={unidadSeccion === 'in' ? 'peso-acero-fracciones' : undefined} bind:value={ladoB} class="tool-input" />
                    <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                        Para PTR cuadrado escriba el mismo valor en los dos lados
                    </span>
                </label>
                <label class="block">
                    <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                        Lado menor ({sufijo})
                    </span>
                    <input type="text" inputmode={modoTexto} list={unidadSeccion === 'in' ? 'peso-acero-fracciones' : undefined} bind:value={ladoH} class="tool-input" />
                </label>
                <label class="block">
                    <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                        Espesor de pared ({sufijo})
                    </span>
                    <input type="text" inputmode={modoTexto} list={unidadSeccion === 'in' ? 'peso-acero-fracciones' : undefined} bind:value={paredPerfil} class="tool-input" />
                </label>
            {:else if forma === 'angle'}
                <label class="block">
                    <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                        Ala A ({sufijo})
                    </span>
                    <input type="text" inputmode={modoTexto} list={unidadSeccion === 'in' ? 'peso-acero-fracciones' : undefined} bind:value={alaA} class="tool-input" />
                    <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                        Lados iguales: escriba el mismo valor en las dos alas
                    </span>
                </label>
                <label class="block">
                    <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                        Ala B ({sufijo})
                    </span>
                    <input type="text" inputmode={modoTexto} list={unidadSeccion === 'in' ? 'peso-acero-fracciones' : undefined} bind:value={alaB} class="tool-input" />
                </label>
                <label class="block">
                    <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                        Espesor ({sufijo})
                    </span>
                    <input type="text" inputmode={modoTexto} list={unidadSeccion === 'in' ? 'peso-acero-fracciones' : undefined} bind:value={espesorAngulo} class="tool-input" />
                </label>
            {:else}
                <label class="block">
                    <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                        Diámetro nominal (NPS)
                    </span>
                    <select bind:value={nps} class="tool-input">
                        {#each PIPE_SIZES as p}
                            <option value={p.nps}>{p.nps}" (DN {p.dn})</option>
                        {/each}
                    </select>
                    <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                        Medidas de ASME B36.10M
                    </span>
                </label>
                <label class="block">
                    <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                        Cédula
                    </span>
                    <select bind:value={cedula} class="tool-input">
                        <option value="40">Cédula 40</option>
                        <option value="80">Cédula 80</option>
                    </select>
                </label>
            {/if}
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Largo de cada pieza
                </span>
                <div class="flex gap-2">
                    <input type="number" bind:value={largoPieza} step="0.1" min="0" class="tool-input min-w-0 flex-1" />
                    <select bind:value={unidadPieza} class="tool-input w-20 shrink-0" aria-label="Unidad del largo">
                        <option value="m">m</option>
                        <option value="ft">ft</option>
                    </select>
                </div>
                <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                    Tramo comercial: 6 m o 20 ft (6,10 m)
                </span>
            </label>
            <label class="block">
                <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                    Número de piezas
                </span>
                <input type="number" bind:value={cantidad} step="1" min="1" class="tool-input" />
            </label>
        </div>
    {/if}

    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <label class="block">
            <span class="block text-xs uppercase tracking-wide font-semibold mb-1.5 text-black/60 dark:text-white/60">
                Precio por kg (opcional)
            </span>
            <input type="number" bind:value={precio} step="0.5" min="0" placeholder="Ej.: 28" class="tool-input" />
            <span class="text-[0.65rem] text-black/45 dark:text-white/45 mt-1 block">
                En su moneda (MXN, PEN, COP…), para estimar el costo
            </span>
        </label>
    </div>

    <div class="tool-result-card">
        <p class="text-xs uppercase tracking-[0.18em] font-semibold text-[var(--primary)] mb-4">
            Resultado
        </p>

        {#if !r.valid}
            <p class="text-sm text-black/70 dark:text-white/70 leading-relaxed">{r.error}</p>
        {:else if forma === 'plate'}
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                    <p class="text-sm text-black/55 dark:text-white/55 mb-1">Peso de cada plancha</p>
                    <p class="text-3xl md:text-4xl font-bold text-[var(--deep-text)] dark:text-white/95">
                        {fmt(rPlaca.kgPerPiece, 2)} <span class="text-xl md:text-2xl">kg</span>
                    </p>
                    <p class="text-xs text-black/45 dark:text-white/45 mt-1">
                        {fmt(rPlaca.areaM2PerPiece, 3)} m² × {fmt(rPlaca.kgPerM2, 2)} kg/m²
                    </p>
                </div>
                <div>
                    <p class="text-sm text-black/55 dark:text-white/55 mb-1">Peso total</p>
                    <p class="text-3xl md:text-4xl font-bold text-[var(--deep-text)] dark:text-white/95">
                        {fmt(rPlaca.totalKg, 2)} <span class="text-xl md:text-2xl">kg</span>
                    </p>
                    <p class="text-xs text-black/45 dark:text-white/45 mt-1">
                        {cantidad} {cantidad === 1 ? 'pieza' : 'piezas'} · {fmt(rPlaca.totalKg / 1000, 3)} t
                    </p>
                </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                <div class="tool-result-metric">
                    <p class="text-xs text-black/55 dark:text-white/55 mb-1">Peso por m²</p>
                    <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(rPlaca.kgPerM2, 2)}</p>
                    <p class="text-xs text-black/50 dark:text-white/50">kg/m² de plancha</p>
                </div>
                <div class="tool-result-metric">
                    <p class="text-xs text-black/55 dark:text-white/55 mb-1">Área de cada plancha</p>
                    <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(rPlaca.areaM2PerPiece, 3)}</p>
                    <p class="text-xs text-black/50 dark:text-white/50">m²</p>
                </div>
                <div class="tool-result-metric">
                    <p class="text-xs text-black/55 dark:text-white/55 mb-1">Costo total</p>
                    {#if rPlaca.hasCost}
                        <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">${fmt(rPlaca.totalCost, 2)}</p>
                        <p class="text-xs text-black/50 dark:text-white/50">peso total × precio por kg</p>
                    {:else}
                        <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">—</p>
                        <p class="text-xs text-black/50 dark:text-white/50">ingrese el precio por kg</p>
                    {/if}
                </div>
            </div>

            <p class="text-xs text-black/50 dark:text-white/50 leading-relaxed">
                Peso teórico con espesor nominal y {fmt(densidad, 0)} kg/m³. La plancha real puede pesar
                algo más o menos según la tolerancia de espesor del fabricante.
            </p>
        {:else}
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                    <p class="text-sm text-black/55 dark:text-white/55 mb-1">Peso por metro</p>
                    <p class="text-3xl md:text-4xl font-bold text-[var(--deep-text)] dark:text-white/95">
                        {fmt(rBarra.kgPerM, 3)} <span class="text-xl md:text-2xl">kg/m</span>
                    </p>
                    <p class="text-xs text-black/45 dark:text-white/45 mt-1">
                        {fmt(rBarra.lbPerFt, 3)} lb/ft
                    </p>
                </div>
                <div>
                    <p class="text-sm text-black/55 dark:text-white/55 mb-1">Peso total</p>
                    <p class="text-3xl md:text-4xl font-bold text-[var(--deep-text)] dark:text-white/95">
                        {fmt(rBarra.totalKg, 2)} <span class="text-xl md:text-2xl">kg</span>
                    </p>
                    <p class="text-xs text-black/45 dark:text-white/45 mt-1">
                        {cantidad} {cantidad === 1 ? 'pieza' : 'piezas'} de {fmt(largoPieza, 2)} {unidadPieza}
                    </p>
                </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                <div class="tool-result-metric">
                    <p class="text-xs text-black/55 dark:text-white/55 mb-1">Peso de cada pieza</p>
                    <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(rBarra.kgPerPiece, 2)}</p>
                    <p class="text-xs text-black/50 dark:text-white/50">kg</p>
                </div>
                <div class="tool-result-metric">
                    <p class="text-xs text-black/55 dark:text-white/55 mb-1">Área de la sección</p>
                    <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">{fmt(rBarra.areaMm2, 1)}</p>
                    <p class="text-xs text-black/50 dark:text-white/50">mm²</p>
                </div>
                <div class="tool-result-metric">
                    <p class="text-xs text-black/55 dark:text-white/55 mb-1">Costo total</p>
                    {#if rBarra.hasCost}
                        <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">${fmt(rBarra.totalCost, 2)}</p>
                        <p class="text-xs text-black/50 dark:text-white/50">peso total × precio por kg</p>
                    {:else}
                        <p class="text-lg font-bold text-[var(--deep-text)] dark:text-white/95">—</p>
                        <p class="text-xs text-black/50 dark:text-white/50">ingrese el precio por kg</p>
                    {/if}
                </div>
            </div>

            {#if rBarra.pipe}
                <p class="text-xs text-black/50 dark:text-white/50 leading-relaxed mb-2">
                    NPS {nps}" cédula {cedula} (ASME B36.10M): diámetro exterior {fmt(rBarra.pipe.odMm, 1)} mm,
                    pared {fmt(rBarra.pipe.wallMm, 2)} mm, diámetro interior {fmt(rBarra.pipe.idMm, 2)} mm.
                </p>
            {/if}
            {#if rBarra.note}
                <p class="text-xs text-black/50 dark:text-white/50 leading-relaxed mb-2">{rBarra.note}</p>
            {/if}
            <p class="text-xs text-black/50 dark:text-white/50 leading-relaxed">
                Peso teórico con medidas nominales y {fmt(densidad, 0)} kg/m³. Las tolerancias de
                laminación hacen que el peso real varíe un poco respecto de este valor.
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
