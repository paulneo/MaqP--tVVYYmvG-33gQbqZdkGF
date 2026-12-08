---
title: "Movimiento de tierras: cálculo de volumen de corte y relleno"
published: 2026-12-09
draft: false
featured: false
description: "Movimiento de tierras: cálculo de volumen de corte y relleno con perfiles transversales, esponjamiento, etapas, maquinaria y ejemplo resuelto con volquetes."
category: maquinaria-pesada
formato: guia
nivel: intermedio
tags:
  - "movimiento-de-tierras"
  - "corte-y-relleno"
  - "perfiles-transversales"
  - "esponjamiento"
  - "control-de-produccion"
image: https://res.cloudinary.com/vadks4nc/image/upload/f_auto,q_auto/mundo-ingenieria/maquinaria/movimiento-de-tierras-calculo-de-volumen-corte-relleno
author: redaccion-maquinaria
reviewedBy: redaccion-maquinaria
aiAssisted: true
faq:
  - q: "¿Cómo calculo el volumen de tierra de una excavación sencilla, como una cimentación?"
    a: "Si el fondo y las paredes son casi rectos, basta multiplicar largo por ancho por profundidad. Una excavación de 10 x 8 m con 1,5 m de profundidad da 120 m³ en banco. Para saber cuánto se va a cargar, aplique el esponjamiento: con 1,25 m³ sueltos por cada m³ de banco serán 150 m³ en los volquetes. Si las paredes llevan talud, use el área promedio entre la boca y el fondo."
  - q: "¿Qué significa que el factor de esponjamiento sea 0,80?"
    a: "Que cada metro cúbico de material suelto contiene 0,80 m³ del terreno original sin excavar. Es la forma en que lo expresa el manual de la Escuela Politécnica de Ávila (volumen en banco entre volumen suelto). Otras tablas y calculadoras dan el mismo dato como porcentaje: 0,80 equivale a un 25% de aumento de volumen. Antes de usar un valor, confirme cuál de las dos convenciones trae la tabla."
  - q: "¿Cada cuánto se toman los perfiles transversales en una carretera?"
    a: "En la práctica de proyecto vial es habitual levantar un perfil cada 20 m en tramos rectos y acortar el intervalo en curvas, en cambios bruscos del terreno y en los puntos donde el eje pasa de corte a relleno. El intervalo exacto lo fija el proyecto o la norma de cada país. Mientras más irregular sea el terreno, más perfiles necesitará para que el volumen sea confiable."
  - q: "¿Qué parte del movimiento de tierras cuesta más?"
    a: "El transporte. Según el curso de tecnología de movimiento de tierras, que cita datos del Road Research Laboratory de Londres, el acarreo representa la mitad del costo, frente a la cuarta parte de la carga. Por eso las mayores economías salen de compensar cortes con rellenos cercanos y de acortar la distancia a los botaderos, más que de cambiar de excavadora."
  - q: "¿Por qué sobra o falta tierra aunque el cálculo esté bien hecho?"
    a: "Normalmente porque los factores usados no corresponden al suelo real. Un material que esponja más o se compacta más de lo supuesto cambia el balance en decenas de metros cúbicos por cada pocos cientos movidos. También influyen la capa vegetal retirada, material inadecuado que se manda a botadero y perfiles de terreno tomados muy espaciados. Medir densidades en obra al inicio corrige el plan a tiempo."
sources:
  - title: "Manual de maquinaria pesada para obras civiles y movimiento de tierras — Maquinarias Pesadas"
    url: "https://www.maquinariaspesadas.org/blog/2572-manual-maquinaria-pesada-obras-civiles-movimiento-tierras"
  - title: "Curso de tecnología de maquinaria pesada para movimiento de tierras — Maquinarias Pesadas"
    url: "https://www.maquinariaspesadas.org/blog/1738-curso-tecnologia-maquinaria-pesada-movimiento-tierras"
related:
  - tipos-de-suelo-en-ingenieria-civil
  - compactadores-tipos-seleccion-compactacion-suelos
  - calculo-rendimiento-maquinaria-pesada-ciclo-produccion-horaria
---

El movimiento de tierras parece sencillo: se corta donde sobra terreno y se
rellena donde falta. Pero el **cálculo de volumen** tiene una trampa que
explica muchos presupuestos que no cuadran: un metro cúbico de tierra no
ocupa lo mismo en el terreno natural, en la tolva del volquete y en el
terraplén compactado. Esta guía explica las etapas del movimiento de tierras,
cómo se calcula el volumen de corte y relleno con perfiles transversales, qué
factores de esponjamiento usar y cómo eso se traduce en máquinas y viajes de
volquete (camión de volteo).

Las cifras salen de dos documentos: el tema de maquinaria de obra civil de
la Escuela Politécnica Superior de Ávila (prof. Alberto Villarino Otero) y el
curso *Movimiento de tierras: su tecnología* (profs. Francisco Ballester y
Jorge A. Capote). El método de áreas medias y el diagrama de masas son
criterio general de proyecto vial.

## Qué es el movimiento de tierras

El manual de Ávila lo define como el conjunto de operaciones que se realizan
con los terrenos naturales para modificar su forma o aportar materiales a
obras públicas, minería o industria. El curso de Ballester y Capote lo resume
como los trabajos para construir una explanación: terraplenes, desmontes,
excavaciones para drenajes y estructuras, y rellenos.

Dos palabras ordenan todo el cálculo:

- **Desmonte o corte:** todas las tierras que están por encima de la rasante
  del proyecto y hay que retirar.
- **Relleno o terraplén:** se construye donde el terreno queda por debajo de
  esa rasante.

El manual de Ávila distingue además los **bancos en perfil**, en la propia
traza, de los **préstamos**, fuera de ella. Cada metro cúbico que viene de un
préstamo o va a un botadero (depósito de sobrantes) suma acarreo.

## Etapas del movimiento de tierras y la máquina de cada una

El curso de Ballester y Capote separa las **operaciones previas** (despeje,
desbroce, retirada de servicios, pistas de acceso y drenajes) de siete fases
de ejecución; el manual de Ávila añade la humectación o desecación. La tabla
combina ambas fuentes:

| Etapa | Qué se hace | Máquina típica |
|---|---|---|
| Desbroce y despeje | Retirar vegetación, raíces y capa vegetal | Tractor de cadenas con hoja; motoniveladora con escarificador |
| Arranque o excavación | Aflojar y separar el material del banco | Excavadora o mototraílla en suelos; ripper o voladura en roca |
| Carga | Llenar las unidades de acarreo | Pala cargadora (cargador frontal) o excavadora |
| Transporte | Llevar el material al relleno o al botadero | Volquetes, dúmperes rígidos o articulados |
| Vertido | Descargar sobre el terraplén | Las mismas unidades, por volteo trasero, lateral o por el fondo |
| Extendido | Repartir en capas | Tractores pequeños o motoniveladoras |
| Humectación | Llevar el suelo a su humedad óptima | Camión cisterna (pipa) o aireación con escarificador |
| Compactación | Densificar cada capa | Compactadores autopropulsados o remolcados |
| Refino | Dar la cota y el talud finales | Motoniveladora |

El manual de Ávila clasifica el terreno según cómo se arranca: **terrenos
sueltos** (a mano o con medios mecánicos), **terreno de tránsito**, que pide
ripper para una desintegración inicial, y **rocas**, que requieren
explosivos. Esa clasificación, junto con
[el tipo de suelo](/posts/tipos-de-suelo-en-ingenieria-civil/), decide qué
máquina conviene para el arranque. Para ver todas las familias de equipos,
consulte los
[tipos de maquinaria pesada en construcción](/posts/tipos-de-maquinaria-pesada-en-construccion/).

## Banco, suelto y compactado: los tres volúmenes

Entre las partículas de un suelo hay huecos con aire y agua. El manual de
Ávila explica que, al excavar, se cambia la ordenación de las partículas y
con ella el volumen de huecos; por eso el volumen de una porción de material
no es fijo y se habla de **volumen aparente** y de **densidad aparente**
(masa entre volumen aparente). Hay que saber en todo momento si una cifra
está en banco (*bank*, B) o en suelto (*loose*, S).

El mismo manual da estas equivalencias orientativas para la excavación de
tierras:

| Estado del material | Volumen que ocupa 1 m³ de banco |
|---|---|
| En banco (terreno natural) | 1,00 m³ |
| Cargado (suelto en la tolva) | 1,20 – 1,25 m³ |
| Vertido (descargado en el terraplén) | 1,10 – 1,20 m³ |
| Compactado | 0,95 – 1,00 m³ |

El material **vertido** ocupa algo menos que el cargado porque se acomoda
al descargarlo, pero sigue lejos del compactado: por eso un terraplén recién
descargado parece "alcanzar" y luego baja con el rodillo.

### Dos formas de expresar el esponjamiento

El manual de Ávila define el **factor de esponjamiento** (*swell factor*) como
la relación entre el volumen antes y después de excavar, y aclara que es
menor que 1:

**Fw = VB / VS**

Como ejemplos da **0,80 para la tierra seca y 0,60 para el granito
fragmentado**. Muchas tablas, incluida nuestra
[calculadora de esponjamiento de suelos](/herramientas/esponjamiento-de-suelos/),
usan en cambio el porcentaje de esponjamiento E, que es el aumento de volumen
al excavar. La conversión es directa: E = 1/Fw − 1.

| Material (manual de Ávila) | Fw = VB/VS | Esponjamiento E | m³ sueltos por m³ de banco |
|---|---|---|---|
| Tierra seca | 0,80 | 25% | 1,25 |
| Granito fragmentado | 0,60 | 67% | 1,67 |

**Nota sobre la fuente:** el manual escribe Fw = VB/VS = DB/DS. Como la masa
se conserva, el cociente de volúmenes es el inverso del de densidades:
VB/VS = DS/DB (densidad suelta entre densidad en banco).

De banco a compactado se usa el factor de compactación Fc (compactado entre
banco), que el manual sitúa entre 0,95 y 1,00 para tierras. En suelos finos
puede quedar por debajo y en roca volada supera 1; conviene medirlo.

## Cálculo de volumen de movimiento de tierras con perfiles transversales

Para una carretera, un canal o una plataforma alargada, el volumen se obtiene
a partir de **perfiles transversales**: cortes del terreno perpendiculares al
eje, tomados en estaciones (por ejemplo cada 20 m). En cada perfil se dibuja
el terreno natural y la sección de proyecto, y se miden dos áreas: la de corte
y la de relleno.

El método más usado es el de **áreas medias** (*average end area*): el volumen
entre dos perfiles es el promedio de sus áreas por la distancia que los
separa.

**V = (A1 + A2) / 2 × L**

Se aplica por separado al corte y al relleno, tramo por tramo, y se suman los
resultados.

<figure class="diagram">
<svg viewBox="0 0 760 440" role="img" aria-label="Tres perfiles transversales de ejemplo separados 20 metros: estación 0+000 con 24 metros cuadrados de corte, estación 0+020 mixta con 10 de corte y 6 de relleno, y estación 0+040 con 18 de relleno; por áreas medias resultan 440 metros cúbicos de corte en banco y 300 de relleno compactado" style="width:100%;height:auto;font-family:inherit">
<rect x="0" y="0" width="760" height="440" rx="14" fill="#f8fafc"/>
<text x="380" y="32" text-anchor="middle" font-size="17" font-weight="700" fill="#0f172a">Volumen por áreas medias entre perfiles transversales</text>
<rect x="250" y="48" width="14" height="14" fill="#fecaca" stroke="#b91c1c" stroke-width="1.5"/>
<text x="270" y="60" font-size="13" fill="#334155">Corte (desmonte)</text>
<rect x="400" y="48" width="14" height="14" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1.5"/>
<text x="420" y="60" font-size="13" fill="#334155">Relleno (terraplén)</text>
<g font-size="14" font-weight="700" fill="#0f172a" text-anchor="middle">
<text x="140" y="100">Est. 0+000</text>
<text x="380" y="100">Est. 0+020</text>
<text x="620" y="100">Est. 0+040</text>
</g>
<polygon points="60,160 90,210 190,210 220,150" fill="#fecaca" stroke="#b91c1c" stroke-width="1.5"/>
<polygon points="315,172 330,200 397,200" fill="#fecaca" stroke="#b91c1c" stroke-width="1.5"/>
<polygon points="397,200 430,200 450,218" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1.5"/>
<polygon points="570,190 670,190 705,233 535,239" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1.5"/>
<g stroke="#78716c" stroke-width="2" fill="none">
<polyline points="40,165 60,160 220,150 240,148"/>
<polyline points="285,162 315,172 450,218 485,230"/>
<polyline points="520,240 535,239 705,233 740,232"/>
</g>
<g stroke="#0f172a" stroke-width="3.5">
<line x1="90" y1="210" x2="190" y2="210"/>
<line x1="330" y1="200" x2="430" y2="200"/>
<line x1="570" y1="190" x2="670" y2="190"/>
</g>
<text x="44" y="140" font-size="12" fill="#57534e">terreno natural</text>
<text x="620" y="180" text-anchor="middle" font-size="12" fill="#0f172a">rasante</text>
<g font-size="13" text-anchor="middle" fill="#334155">
<text x="140" y="268">Corte 24 m²</text>
<text x="380" y="268">Corte 10 m² · Relleno 6 m²</text>
<text x="620" y="268">Relleno 18 m²</text>
</g>
<g stroke="#475569" stroke-width="1.5">
<line x1="140" y1="292" x2="620" y2="292"/>
<line x1="140" y1="284" x2="140" y2="300"/>
<line x1="380" y1="284" x2="380" y2="300"/>
<line x1="620" y1="284" x2="620" y2="300"/>
</g>
<g font-size="13" text-anchor="middle" fill="#334155">
<text x="260" y="314">L = 20 m</text>
<text x="500" y="314">L = 20 m</text>
</g>
<rect x="40" y="334" width="680" height="88" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
<text x="380" y="358" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">V = (A1 + A2) / 2 × L</text>
<text x="60" y="384" font-size="13" fill="#991b1b">Corte: (24 + 10)/2 × 20 + (10 + 0)/2 × 20 = 340 + 100 = 440 m³ en banco</text>
<text x="60" y="408" font-size="13" fill="#1e3a8a">Relleno: (0 + 6)/2 × 20 + (6 + 18)/2 × 20 = 60 + 240 = 300 m³ compactados</text>
</svg>
<figcaption>Esquema sin escala de tres perfiles transversales separados 20 m. Cada área de corte o relleno se promedia con la del perfil siguiente y se multiplica por la distancia entre ambos.</figcaption>
</figure>

Tres precauciones del método:

- **El volumen de corte sale en banco y el de relleno en compactado**, porque
  ambos se miden contra el terreno natural y la sección terminada. No se
  pueden restar sin convertirlos antes al mismo estado.
- **Las áreas muy distintas exageran el volumen.** Cuando un perfil tiene
  mucha área y el siguiente casi nada, el sólido real se parece más a una
  pirámide que a un prisma y las áreas medias sobrestiman. En esos tramos se
  intercalan perfiles o se usa la fórmula prismoidal.
- **Los perfiles mixtos** (corte en un lado del eje y relleno en el otro)
  tienen las dos áreas a la vez, como la estación 0+020 del esquema.

## Ejemplo resuelto: de perfiles a viajes de volquete

Tomemos los tres perfiles del esquema, separados 20 m, en una plataforma de
tierra seca:

| Estación | Área de corte (m²) | Área de relleno (m²) |
|---|---|---|
| 0+000 | 24 | 0 |
| 0+020 | 10 | 6 |
| 0+040 | 0 | 18 |

**1. Volúmenes geométricos.**

- Corte: (24 + 10)/2 × 20 + (10 + 0)/2 × 20 = 340 + 100 = **440 m³ en banco**.
- Relleno: (0 + 6)/2 × 20 + (6 + 18)/2 × 20 = 60 + 240 = **300 m³
  compactados**.

**2. Relleno expresado en banco.** Con el factor de compactación del manual de
Ávila tomado en 0,95: 300 / 0,95 = **315,8 m³ de banco** hacen falta para
construir el terraplén.

**3. Sobrante.** 440 − 315,8 = **124,2 m³ de banco** que no caben en el
relleno y deben ir a botadero.

**4. Volumen suelto a transportar.** Con 1,25 m³ sueltos por m³ de banco (Fw
= 0,80 para tierra seca): 124,2 × 1,25 = **155,3 m³ sueltos**.

**5. Viajes de volquete.** Con una tolva de 15 m³: 155,3 / 15 = 10,4, es
decir **11 viajes**. Pero el volumen no es el único límite. El manual de
Ávila indica que un camión dúmper de tres ejes lleva unas **13 t por carretera
y entre 18 y 28 t por pistas de obra**. Si el botadero está al otro lado de
una vía pública y el material suelto pesa, por ejemplo, 1,6 t/m³ (valor
supuesto; mídalo en su obra), cada viaje lleva 13 / 1,6 = 8,1 m³ y hacen falta
155,3 / 8,1 = 19,1, es decir **20 viajes**: casi el doble.

**6. Sensibilidad.** Con Fc = 1,00 (el otro extremo del rango del manual)
sobrarían 140 m³ de banco, 175 m³ sueltos: 20 m³ más en solo 40 m de vía.

Para repetir el paso 4 con otros suelos use la
[calculadora de esponjamiento](/herramientas/esponjamiento-de-suelos/), y
para dimensionar la flota con los tiempos de carga y de viaje, la de
[número de volquetes por excavadora](/herramientas/numero-de-volquetes-por-excavadora/).

## Balance de masas: compensar antes de acarrear

El ejemplo muestra el **balance de masas**: el corte de un tramo alimenta el
relleno vecino y solo el excedente sale de la obra. En un proyecto largo se
arma el diagrama de masas (curva de Brückner) sumando cortes y restando
rellenos acumulados a lo largo del eje, en el mismo estado. Donde la curva
vuelve al mismo valor hay compensación; una pendiente sostenida anuncia
préstamo o botadero.

Por qué importa tanto: el curso de Ballester y Capote, con datos del Road
Research Laboratory de Londres, reparte el costo del movimiento de tierras
así:

| Partida | Parte del costo |
|---|---|
| Carga de materiales | 25% |
| Transporte | 50% |
| Extendido | 16% |
| Compactación | 9% |

La mitad del dinero se va en acarreo: compensar cortes y rellenos a corta
distancia ahorra más que cambiar de excavadora.

En el ejemplo, los 315,8 m³ que pasan del corte al relleno recorren entre 20
y 40 m. El manual de Ávila indica que el bulldozer con hoja recta empuja
material **normalmente hasta 20 m y como máximo hasta 100 m**, así que esa
compensación se resuelve con tractor de cadenas, sin cargar camiones. A
partir de unos 100 m conviene cargador y volquetes, o una mototraílla, que
según el curso de Ballester y Capote puede arrancar, cargar, transportar,
verter y extender por sí misma en terrenos adecuados. Estime la producción
del tractor con la
[calculadora de producción de bulldozer](/herramientas/produccion-bulldozer/)
y repase sus configuraciones en
[tractores de cadenas: aplicaciones y ripper](/posts/tractores-de-cadenas-bulldozer-aplicaciones-configuraciones-ripper/).

## Movimiento de tierras en carreteras

La carretera es la obra donde el movimiento de tierras pesa más. El curso de
Ballester y Capote muestra qué porcentaje del volumen de obra ejecutada
representa:

| Tipo de obra | Movimiento de tierras (% del volumen de obra) |
|---|---|
| Edificaciones | 1,8% |
| Viales y pistas, obras nuevas | 30% |
| Viales y pistas, ampliación | 9% |
| Viales y pistas, media | 17% |
| Obras hidráulicas | 16% |

El mismo curso desglosa los costos de las explanaciones de carretera: **40%
amortizaciones de maquinaria, 40% consumos y 20% mano de obra**, sin áridos
ni ligantes. La explanación es casi pura maquinaria: con la producción
horaria de cada equipo y el
[costo horario de la maquinaria pesada](/posts/costo-horario-maquinaria-pesada-posesion-operacion/)
se obtiene el costo por metro cúbico.

En carretera, el terraplén se construye por capas. El manual de Ávila indica
que la motoniveladora extiende el material en **capas de 20 a 30 cm**, a las
que se aporta agua para facilitar la compactación, y que el espesor medio
compactado ronda los **30 cm**. Un terraplén de 1,5 m de altura son unas
cinco capas, cada una con su control de densidad. La
[calculadora de producción de motoniveladora](/herramientas/produccion-motoniveladora/)
ayuda a ver si el extendido sigue el ritmo de los volquetes.

## Movimiento de tierras en construcción de edificios

En edificación el volumen es pequeño (1,8% según la tabla anterior) pero
concentrado: sótanos, cimentaciones, zanjas y rellenos junto a muros. Se
calcula por figuras simples (largo × ancho × profundidad, con talud si lo
hay) o por una cuadrícula de cotas.

El manual de Ávila destaca a la **retrocargadora (retropala)** como la máquina
que más horas trabaja en una obra, porque se traslada con facilidad y en una
zanja abre con la retro y rellena con la cuchara frontal. Para compactar en
espacios reducidos menciona las placas vibrantes y los equipos de percusión:
el **pisón automático, de hasta unos 100 kg**, y la **"rana", que llega a
1.000 kg** y rinde más. En zonas abiertas, los rodillos lisos pesan **de 4 a
12 toneladas** según el suelo. Para elegir entre ellos, consulte la guía de
[compactadores y compactación de suelos](/posts/compactadores-tipos-seleccion-compactacion-suelos/).

## Cómo se conecta el volumen con la producción de las máquinas

El plazo sale de dividir el volumen entre la producción de la máquina que
limita la cadena, en la misma unidad: excavadora, cargador y bulldozer
producen m³ sueltos por hora; los volquetes se limitan por m³ de tolva o por
toneladas; el compactador, por m³ compactados. El manual de Ávila da las
capacidades típicas de acarreo: **dúmper extravial rígido, unas 75 t; dúmper
articulado, de 22 a 36 t; semirremolque basculante (bañera), hasta 24 t; y
motovolquete, de 0,5 a 1,5 m³ (de 1 a 3 t)**. El método completo de ciclos y
eficiencias está en la guía de
[cálculo de rendimiento de maquinaria pesada](/posts/calculo-rendimiento-maquinaria-pesada-ciclo-produccion-horaria/).

## Control de compactación

El manual de Ávila recuerda que Proctor describió en 1933 la relación
humedad-densidad y propuso el ensayo Proctor Normal, luego ajustado al
Proctor Modificado. El proyecto fija el porcentaje de esa densidad que debe
alcanzar cada capa, y en obra se comprueba por el **método de la arena** o
con **isótopos radiactivos** (densímetro nuclear). Esas mediciones dan
también el Fc real de su suelo para el balance.

## Síntomas y diagnóstico en obra

| Síntoma | Causa probable | Qué revisar |
|---|---|---|
| Falta material para cerrar el terraplén | Fc real menor que el supuesto; capa vegetal o suelo inadecuado no descontados | Densidad in situ frente a densidad en banco; volumen enviado a botadero |
| Se hacen más viajes de los previstos | Volumen calculado en banco y cargado sin esponjamiento; límite de peso por carretera | Estado (B o S) de cada cifra; toneladas por viaje |
| Volquetes esperando en el frente | Más camiones de los que la excavadora puede cargar | Factor de acoplamiento con la calculadora de volquetes |
| Excavadora parada esperando camiones | Flota corta o acarreo más largo de lo previsto | Ciclo real del camión y distancia al botadero |
| Bulldozer con producción muy baja | Empuje a más de 100 m o en subida | Cambiar a carga y acarreo o a mototraílla |
| Capas que no alcanzan la densidad | Humedad fuera del óptimo; capas más gruesas de 30 cm | Ensayo Proctor; espesor de extendido; tipo de rodillo |
| Asentamientos tras terminar | Relleno vertido sin compactar por capas | Registros de densidad por capa |

## Errores comunes

- **Restar corte en banco menos relleno compactado.** Las dos cifras están en
  estados distintos; conviértalas a banco antes del balance.
- **Mezclar las dos convenciones de esponjamiento.** Un "factor 0,80" (Fw) y
  un "esponjamiento 25%" (E) son el mismo suelo; usar 0,80 como si fuera E da
  un volumen suelto absurdo.
- **Calcular viajes solo por volumen de tolva.** Con material pesado o tránsito
  por carretera manda el peso, como muestra el ejemplo de las 13 t.
- **Espaciar demasiado los perfiles** en terreno quebrado o donde el eje pasa
  de corte a relleno.
- **Planificar con factores de tabla sin medir.** El rango del propio manual
  (0,95 a 1,00 en compactado) mueve decenas de metros cúbicos.

## Para seguir leyendo

Para plazos y costos, siga con el
[cálculo de rendimiento de maquinaria pesada](/posts/calculo-rendimiento-maquinaria-pesada-ciclo-produccion-horaria/);
para entender por qué cada suelo esponja distinto, con
[tipos de suelo en ingeniería civil](/posts/tipos-de-suelo-en-ingenieria-civil/).

**Fuentes:** tema 1, *Maquinaria de obra civil*, Escuela Politécnica
Superior de Ávila (prof. Alberto Villarino Otero), en
[Maquinarias Pesadas](https://www.maquinariaspesadas.org/blog/2572-manual-maquinaria-pesada-obras-civiles-movimiento-tierras),
para volúmenes aparentes, esponjamiento, distancias de empuje, acarreo y
compactación; y curso *Movimiento de tierras: su tecnología* (profs.
Ballester y Capote), en
[Maquinarias Pesadas](https://www.maquinariaspesadas.org/blog/1738-curso-tecnologia-maquinaria-pesada-movimiento-tierras),
para fases, peso por tipo de obra y composición de costos. El método de
áreas medias, el diagrama de masas, la densidad de 1,6 t/m³ y el intervalo de
20 m son criterios generales no incluidos en las fuentes. Los factores deben confirmarse con
ensayos y con las especificaciones del proyecto. Valores referenciales;
prevalece el manual de servicio del equipo.
