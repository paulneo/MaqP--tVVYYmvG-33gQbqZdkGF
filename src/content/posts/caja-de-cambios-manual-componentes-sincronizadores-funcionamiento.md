---
title: "Caja de cambios manual: componentes, sincronizadores y funcionamiento"
published: 2026-12-03
draft: false
featured: false
description: "Cómo funciona la caja de cambios manual: ejes, engranajes, sincronizadores y horquillas, relación de transmisión con ejemplo numérico y diagnóstico de fallas."
category: mecanica-automotriz
formato: guia
nivel: intermedio
tags:
  - "caja-de-cambios-manual"
  - "transmision-manual"
  - "sincronizador"
  - "relacion-de-transmision"
  - "mantenimiento-automotriz"
image: https://res.cloudinary.com/vadks4nc/image/upload/f_auto,q_auto/mundo-ingenieria/transmisiones/caja-de-cambios-manual-componentes-sincronizadores-funcionamiento
author: redaccion-tecnica
reviewedBy: redaccion-tecnica
aiAssisted: true
faq:
  - q: "¿Por qué la marcha atrás raspa si la primera entra sin ruido?"
    a: "En muchas cajas de turismos la marcha atrás no tiene sincronizador: se engrana con un piñón intermedio de dientes rectos que se desliza entre dos ruedas. Si el eje primario todavía gira por inercia, los dientes chocan antes de acoplarse. Con el vehículo detenido, pise el embrague y espere uno o dos segundos antes de meter la reversa; si raspa siempre, revise que el embrague desacople por completo."
  - q: "¿Qué significa que una marcha sea directa?"
    a: "Que la entrada y la salida de la caja giran a la misma velocidad, con relación 1:1. En las cajas de tres ejes de propulsión trasera el collar une el eje de mando con el eje de salida y la potencia no pasa por ningún par de engranajes. En las cajas de dos ejes de tracción delantera no existe una directa real: siempre trabaja un par de piñones, aunque la relación quede cerca de 1, como 1,026 en el ejemplo del artículo."
  - q: "¿Cómo se calcula la relación total desde el motor hasta la rueda?"
    a: "Se multiplica la relación de la marcha por la del grupo final (piñón de ataque y corona del diferencial). Con 3,455 en primera y un grupo de 3,882 resultan unas 13,4 vueltas del motor por cada vuelta de rueda. Con ese número se obtiene la velocidad del vehículo a un régimen dado y el par que llega al eje, descontando después las pérdidas por fricción."
  - q: "¿El aceite de la caja manual es de por vida?"
    a: "Algunos fabricantes declaran carga permanente, como la caja de cinco marchas que describe el curso fuente, con 1,9 litros. Eso no elimina la revisión del nivel ni la búsqueda de fugas en retenes y tapones. En uso severo, como remolque, caminos de tierra o taxi, muchos manuales sí indican un intervalo de cambio, y una caja con ruido o cambios duros merece una inspección del aceite."
  - q: "¿Una caja de camión pesado funciona igual que la de un auto?"
    a: "El principio es el mismo, pero un camión necesita muchas más relaciones. Por eso combina una caja básica de cuatro o cinco marchas con un grupo reductor (gama alta y baja) y, a menudo, un divisor que parte cada marcha en dos. Así se obtienen 12, 14 o 16 velocidades con mando mecánico asistido por aire. El artículo enlaza dos ejemplos de Volvo y Mercedes-Benz."
sources:
  - title: "Manual: transmisiones mecánicas, caja de cambios manual y funcionamiento — Mecánico Automotriz"
    url: "https://www.mecanicoautomotriz.org/1033-manual-transmisiones-mecanicas-caja-cambios-manual-funcionamiento"
  - title: "Curso: caja de cambios manuales, transmisión de velocidades y configuración — Mecánico Automotriz"
    url: "https://www.mecanicoautomotriz.org/1050-curso-caja-cambios-manuales-transmision-velocidades-configuracion"
related:
  - embrague-automotriz-componentes-funcionamiento-mantenimiento
  - diferencial-automotriz-tipos-componentes-funcionamiento
  - guia-completa-de-lubricantes-y-especificaciones-para-caja-de-cambios
---

Un motor de combustión entrega su mejor par en una franja estrecha de
revoluciones, pero el vehículo necesita mucha fuerza para arrancar en
subida y, minutos después, velocidad en carretera con el motor tranquilo.
La **caja de cambios manual** (transmisión manual, caja de velocidades o
transeje cuando lleva el diferencial integrado) resuelve ese conflicto:
multiplica el par y reduce las revoluciones según la marcha que elija el
conductor.

Esta guía se apoya en un manual de transmisiones mecánicas que describe una
caja de cinco marchas de tracción delantera y en un curso de cajas manuales
en diapositivas. Los datos de esa caja se usan como ejemplo; el manual de su
vehículo siempre prevalece.

## Para qué sirve la caja de cambios

La caja se ubica entre el
[embrague](/posts/embrague-automotriz-componentes-funcionamiento-mantenimiento/)
y el diferencial. Recibe el giro del motor por el eje de entrada y lo entrega
transformado: más lento y con más par en las marchas cortas, más rápido y con
menos par en las largas. Además permite la marcha atrás y el neutro.

El curso fuente lo muestra con un par de engranajes sencillo. Un piñón
conductor de 20 dientes que gira a 1.000 rpm con 60 N·m mueve una rueda
conducida de 40 dientes. La relación es 40/20 = 2:1, de modo que la salida
gira a 500 rpm, pero con 120 N·m. Lo que se pierde en velocidad se gana en
par: la potencia es la misma, sin contar la fricción.

Hay dos disposiciones principales:

- **Motor transversal y tracción delantera.** La caja forma un solo conjunto
  con el diferencial (transeje) y suele tener **dos árboles**: primario y
  secundario.
- **Motor longitudinal y propulsión trasera o 4x4.** La caja es una unidad
  separada que envía la potencia por el
  [árbol de transmisión](/posts/arbol-transmision/) hasta el puente trasero.
  Suele tener **tres ejes**: primario, intermediario y secundario.

## Componentes principales

### Ejes o árboles

- **Árbol primario (eje de entrada o flecha de mando).** Recibe el giro del
  disco de embrague por sus estrías.
- **Árbol intermediario (contraeje o contra flecha).** Solo existe en las
  cajas de tres ejes. Es una pieza sólida con sus piñones fijos y gira
  siempre que el embrague está acoplado.
- **Árbol secundario (eje de salida).** Entrega la potencia al diferencial,
  directamente en un transeje o a través del árbol de transmisión.

En la caja de cinco marchas del manual, con carcasa de magnesio y capacidad
de hasta 200 N·m, ambos árboles son huecos para reducir masa y se apoyan en
un cojinete de rodillos (móvil) y un rodamiento rígido de bolas (fijo).

### Piñones fijos y piñones locos

Cada marcha es un par de piñones que **siempre están engranados**. Uno de
los dos va unido al árbol (piñón fijo o solidario) y el otro gira libre sobre
un cojinete de agujas (piñón loco, también llamado móvil). Mientras el piñón
loco gira libre, esa marcha no transmite nada. La marcha queda conectada
cuando un sincronizador une el piñón loco a su árbol.

Los piñones de avance son de **dentado helicoidal**, más silenciosos; el de
marcha atrás suele ser de **dentado recto**, porque se engrana deslizándolo.

### Sincronizadores, horquillas y varillaje

El **sincronizador** iguala velocidades y acopla la marcha (se explica más
abajo). Lo mueve una **horquilla** alojada en la garganta del manguito o
collarín desplazable. Las horquillas van montadas sobre **varillas** o
patines; la palanca, mediante **varillaje** (barras y rótulas) o mediante dos
**cables tipo Bowden** (uno de selección y otro de cambio), mueve un eje
selector dentro de la caja.

Dos mecanismos completan el mando:

- **Enclavamiento.** Una bola empujada por un muelle fiador entra en muescas
  de cada varilla y la retiene en neutro o en la marcha elegida.
- **Interbloqueo.** Bolas o calas entre varillas vecinas impiden que se
  muevan dos a la vez: con una varilla desplazada, las otras quedan
  bloqueadas. Así es imposible engranar dos marchas al mismo tiempo, lo que
  trabaría la caja.

### Rodamientos, retenes y sensores

Hay rodamientos de bolas, de rodillos cilíndricos, de agujas y de rodillos
cónicos, estos con arandela de precarga. Los retenes evitan fugas. En la
carcasa van el **conmutador de luces de marcha atrás** y, en los diseños
actuales, un **transmisor de velocidad** de efecto Hall que reemplaza al
antiguo cable del velocímetro.

## Cómo viaja la potencia en cada marcha

### Caja de dos árboles (tracción delantera)

En la caja de cinco marchas del manual, los piñones de 1.ª, 2.ª y marcha
atrás están tallados en el árbol primario; los de 1.ª y 2.ª que giran locos
están en el secundario, con su sincronizador entre ambos. Para 3.ª, 4.ª y
5.ª es al revés: los piñones locos y sus sincronizadores están en el
primario, y los fijos en el secundario.

En cada marcha el par entra por el primario, pasa al secundario por el par
de piñones conectado y sale por el **piñón de ataque** hacia la corona del
diferencial.

<figure class="diagram">
<svg viewBox="0 0 760 460" role="img" aria-label="Esquema de una caja de cambios manual de dos árboles y cinco marchas: árbol primario arriba con los piñones fijos de primera, segunda y marcha atrás y los piñones locos de tercera, cuarta y quinta; árbol secundario abajo con los piñones locos de primera y segunda y el sincronizador de primera y segunda; piñón de ataque y corona del diferencial; en rojo, el recorrido de la potencia en segunda marcha" style="width:100%;height:auto;font-family:inherit">
<rect x="0" y="0" width="760" height="460" rx="14" fill="#f8fafc"/>
<text x="380" y="28" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">Caja de dos árboles: flujo de potencia en 2.ª marcha</text>
<defs>
<marker id="cm-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#dc2626"/></marker>
</defs>
<g stroke="#334155" stroke-width="6" stroke-linecap="round">
<path d="M18 130 H488"/>
<path d="M95 250 H556"/>
<path d="M553 350 H690"/>
</g>
<g stroke="#334155" stroke-width="1.5">
<rect x="99" y="71" width="22" height="118" fill="#fde68a"/>
<rect x="179" y="80" width="22" height="100" fill="#fde68a"/>
<rect x="249" y="91" width="22" height="78" fill="#cbd5e1"/>
<rect x="291" y="112" width="18" height="36" fill="#cbd5e1"/>
<rect x="329" y="103" width="22" height="54" fill="#cbd5e1"/>
<rect x="409" y="64" width="22" height="132" fill="#fde68a"/>
<rect x="99" y="189" width="22" height="122" fill="#cbd5e1"/>
<rect x="179" y="180" width="22" height="140" fill="#cbd5e1"/>
<rect x="249" y="169" width="22" height="162" fill="#fde68a"/>
<rect x="329" y="157" width="22" height="186" fill="#fde68a"/>
<rect x="409" y="196" width="22" height="108" fill="#cbd5e1"/>
<rect x="529" y="229" width="22" height="42" fill="#cbd5e1"/>
<rect x="527" y="270" width="26" height="160" fill="#cbd5e1"/>
</g>
<g stroke="#1d4ed8" stroke-width="1.5" fill="#bfdbfe">
<rect x="140" y="110" width="20" height="40"/>
<rect x="450" y="110" width="20" height="40"/>
<rect x="278" y="222" width="20" height="56"/>
</g>
<rect x="288" y="168" width="24" height="42" fill="#e2e8f0" stroke="#334155" stroke-width="1.5" stroke-dasharray="4 3"/>
<path d="M18 122 H260 V242 H540 V350 H700" fill="none" stroke="#dc2626" stroke-width="3" marker-end="url(#cm-arrow)"/>
<g font-size="12" fill="#0f172a" text-anchor="middle">
<text x="150" y="100">S3/4</text>
<text x="460" y="100">S5</text>
<text x="300" y="100">M.A.</text>
<text x="292" y="296">S1/2</text>
<text x="110" y="370">4.ª</text>
<text x="190" y="370">3.ª</text>
<text x="260" y="370">2.ª</text>
<text x="340" y="370">1.ª</text>
<text x="420" y="370">5.ª</text>
<text x="110" y="388">40/39</text>
<text x="190" y="388">43/31</text>
<text x="260" y="388">44/21</text>
<text x="340" y="388">38/11</text>
<text x="420" y="388">39/48</text>
</g>
<g font-size="12" fill="#0f172a">
<text x="14" y="60">Primario (entrada)</text>
<text x="14" y="254">Secundario</text>
<text x="496" y="134">Primario</text>
<text x="562" y="330">Corona 66 / piñón 17</text>
<text x="562" y="378">Diferencial y semiejes</text>
<text x="20" y="430">Cifras: dientes secundario / primario (caja de ejemplo del manual).</text>
</g>
<g font-size="12" fill="#0f172a">
<rect x="600" y="48" width="16" height="12" fill="#cbd5e1" stroke="#334155"/>
<text x="624" y="58">Piñón fijo</text>
<rect x="600" y="72" width="16" height="12" fill="#fde68a" stroke="#334155"/>
<text x="624" y="82">Piñón loco</text>
<rect x="600" y="96" width="16" height="12" fill="#bfdbfe" stroke="#1d4ed8"/>
<text x="624" y="106">Sincronizador</text>
<rect x="600" y="120" width="16" height="12" fill="#e2e8f0" stroke="#334155" stroke-dasharray="3 2"/>
<text x="624" y="130">Intermedio M.A.</text>
<path d="M600 150 H616" stroke="#dc2626" stroke-width="3"/>
<text x="624" y="154">Potencia en 2.ª</text>
</g>
</svg>
<figcaption>Esquema simplificado de la caja de cinco marchas del manual fuente, con alturas proporcionales al número de dientes. En 2.ª, el sincronizador S1/2 une el piñón loco de 2.ª al secundario y la potencia pasa del primario al secundario por el par 21/44, y de ahí al diferencial por el par 17/66. El piñón intermedio de marcha atrás engrana con el dentado exterior del manguito S1/2. Ilustración propia, no a escala.</figcaption>
</figure>

### Caja de tres ejes (propulsión trasera)

El manual describe también una caja de cuatro velocidades con eje de mando,
contra flecha y eje de salida, base de muchas camionetas y cajas de camión:

- **Neutro.** La contra flecha hace girar los piñones locos del eje de
  salida, pero ningún collar los acopla: no sale potencia.
- **Primera.** El collar se desplaza y fija el piñón de primera al eje de
  salida. La relación típica ronda 3 a 1: máximo par, poca velocidad.
- **Segunda y tercera.** El collar pasa al piñón de segunda (cerca de 2 a 1)
  y luego el collar delantero acopla la tercera (cerca de 1,5 a 1).
- **Cuarta (directa).** El collar une el eje de mando con el eje de salida y
  ambos giran como una sola pieza: relación 1 a 1, sin pasar por la contra
  flecha.
- **Reversa.** Un pequeño piñón loco de dientes rectos se intercala entre la
  contra flecha y un piñón grande del eje de salida e invierte el sentido de
  giro.

Ese mismo manual insiste en un detalle: el collar debe cubrir el **100 %** del
dentado de acople. Si queda a medias, la marcha puede salirse y la caja queda
en neutro.

## Relación de transmisión: ejemplo numérico

La relación de una marcha es el número de dientes del piñón conducido entre
el del conductor: **rt = z2 / z1**. La caja de ejemplo del manual trae esta
tabla, que se verificó dividiendo los dientes:

| Marcha | Dientes secundario (z2) | Dientes primario (z1) | Relación rt |
|---|---|---|---|
| 1.ª | 38 | 11 | 3,455 |
| 2.ª | 44 | 21 | 2,095 |
| 3.ª | 43 | 31 | 1,387 |
| 4.ª | 40 | 39 | 1,026 |
| 5.ª | 39 | 48 | 0,813 |
| Marcha atrás | 35 / 24 | 24 / 11 | 3,182 |
| Grupo diferencial | 66 | 17 | 3,882 |

En la marcha atrás hay dos pares: 11 → 24 (primario a intermedio) y 24 → 35
(intermedio a manguito). La relación es (24/11) × (35/24) = 35/11 = 3,182. Los
24 dientes del intermedio se cancelan: **el piñón intermedio no cambia la
relación, solo invierte el giro**.

### Relación total y velocidad del vehículo

La relación total es la de la marcha por la del grupo final. Supongamos un
motor a 3.000 rpm que entrega 150 N·m y una rueda con radio dinámico de
0,29 m. El par y el radio son supuestos para el ejemplo; la caja admite hasta
200 N·m.

| Marcha | Relación total | Par en el eje (N·m) | Rueda (rpm) | Velocidad a 3.000 rpm |
|---|---|---|---|---|
| 1.ª | 3,455 × 3,882 = 13,41 | 2.012 | 224 | 24,5 km/h |
| 2.ª | 8,13 | 1.220 | 369 | 40,3 km/h |
| 3.ª | 5,39 | 808 | 557 | 60,9 km/h |
| 4.ª | 3,98 | 597 | 753 | 82,4 km/h |
| 5.ª | 3,15 | 473 | 951 | 104,0 km/h |
| M.A. | 12,35 | 1.853 | 243 | 26,6 km/h |

Cómo se obtiene la fila de primera:

1. Relación total: 3,455 × 3,882 = 13,41.
2. Rueda: 3.000 / 13,41 = 224 rpm.
3. Velocidad: 224 rpm × 2π × 0,29 m × 60 / 1.000 = 24,5 km/h.
4. Par en el eje: 150 × 13,41 = 2.012 N·m, que el diferencial reparte entre
   las dos ruedas. La fuerza de tracción es 2.012 / 0,29 ≈ 6.940 N.

Son valores ideales: la fricción resta unos puntos porcentuales. Si su manual da los pares en kgf·m o lb·pie, puede
pasarlos a N·m con el
[conversor de presión y torque](/herramientas/conversor-presion-torque/).
El funcionamiento del grupo final se explica en
[el diferencial automotriz](/posts/diferencial-automotriz-tipos-componentes-funcionamiento/).

### Escalonamiento de las marchas

El curso fuente dibuja las rectas de rpm contra velocidad para cada marcha
(gráfica de velocidades) y muestra que, al cambiar a la siguiente, el motor
debe caer cerca de su par máximo. Con la tabla anterior los saltos son 1,65
(1.ª a 2.ª), 1,51, 1,35 y 1,26: cada vez más cerrados. Si se cambia de 1.ª a
2.ª a 5.500 rpm, el motor cae a 5.500 × 2,095 / 3,455 ≈ 3.340 rpm. Entre 4.ª
y 5.ª cae solo hasta unas 4.360 rpm. El cociente entre la 1.ª y la 5.ª, 4,25,
es la amplitud total de la caja.

## Cómo trabaja el sincronizador

Unir de golpe un piñón loco con un árbol que gira a otra velocidad haría
chocar los dientes. El sincronizador primero iguala velocidades por fricción
y después acopla. Sus partes, según el despiece del curso, son:

- **Cubo dentado**, unido al árbol por estrías.
- **Collarín desplazable** (manguito o carrete), que se desliza sobre el cubo
  movido por la horquilla.
- **Tetones de empuje** con sus muelles, que arrastran el anillo.
- **Anillo sincronizador**, con un cono interior de fricción y un dentado
  exterior.
- **Piñón helicoidal con cono** y su dentado de acople, sobre un rodamiento
  de agujas.

La secuencia es:

1. La horquilla empuja el collarín y los tetones apoyan el anillo contra el
   cono del piñón.
2. La fricción entre conos frena o acelera el piñón hasta igualar su
   velocidad con la del árbol. Mientras haya diferencia, el anillo gira un
   poco, se desplaza respecto del collarín y sus dientes bloquean el avance.
3. Igualadas las velocidades, el anillo deja pasar al collarín, que atraviesa
   su dentado y encaja en el dentado de acople del piñón. La marcha queda
   conectada.

Por eso un anillo gastado raspa: ya no frena el piñón a tiempo y el collarín
llega a los dientes con velocidades distintas.

**Doble sincronización.** En la caja del manual, 1.ª y 2.ª llevan un segundo
anillo interior y un anillo exterior intermedio, de modo que la superficie
cónica casi se duplica. Según la fuente, la capacidad de sincronización
aumenta cerca de un 50 % y la fuerza necesaria en la palanca baja a casi la
mitad, lo que se nota al reducir de 3.ª a 2.ª y de 2.ª a 1.ª. El resto de
las marchas de avance tiene sincronización simple.

## Lubricación y mantenimiento

La caja trabaja por barboteo: los piñones inferiores arrastran el aceite y lo
salpican sobre engranajes, rodamientos y sincronizadores. La caja de ejemplo
lleva 1,9 litros con carga permanente, pero el criterio general del curso es
controlar el nivel y cambiar el aceite cuando corresponda, además de sustituir
los elementos dañados. El aceite debe cumplir la especificación exacta del
fabricante; los anillos sincronizadores dependen de su fricción, y un aceite
equivocado puede hacer que raspen. Los tipos y las normas se detallan en
[lubricantes para caja de cambios](/posts/guia-completa-de-lubricantes-y-especificaciones-para-caja-de-cambios/).

Rutina recomendada:

- Revisar el nivel por el tapón de llenado con el vehículo nivelado; se
  rellena con jeringa de carga, salvo que el manual indique otro método.
- Buscar fugas en los retenes del primario y de los semiejes y en los tapones.
- Comprobar varillaje o cables: bujes y rótulas flojos dan una palanca
  imprecisa.

En una reparación, el curso verifica con galga la **cota «a»** entre el anillo
sincronizador y el piñón, la holgura entre horquilla y collarín y, con
comparador, el alabeo del eje secundario. Los límites salen del manual de cada
caja; la fuente no da valores generales.

## Diagnóstico de fallas

La tabla resume la relación habitual entre síntoma y causa. Confirme siempre
con el procedimiento del fabricante.

| Síntoma | Causas probables | Qué revisar |
|---|---|---|
| Ruido en neutro con el embrague suelto que desaparece al pisarlo | Rodamiento del primario o del intermediario, nivel bajo | Nivel de aceite; escuchar con y sin pedal |
| Ruido en todas las marchas | Aceite bajo o degradado, rodamientos del secundario o del diferencial | Nivel, limaduras en el tapón magnético |
| Ruido en una sola marcha | Dientes dañados en el par de esa marcha, cojinete de agujas del piñón loco | Inspección del par al desarmar |
| Se sale el cambio | Collarín que no acopla al 100 %, dentado de acople gastado en punta, muelle fiador débil, horquilla o collarín con holgura, soportes del motor vencidos, varillaje desajustado | Recorrido de la palanca, soportes, holgura horquilla-collarín |
| Raspa al engranar una marcha | Anillo sincronizador gastado (cota «a» baja), aceite inadecuado, embrague que no corta | Prueba de desacople del embrague, aceite, anillos |
| Raspa la marcha atrás | Reversa sin sincronizador engranada con el primario girando, embrague que no corta | Esperar con el pedal pisado; revisar embrague |
| Cambios duros o palanca imprecisa | Cables o varillaje agarrotados, bujes gastados, aceite muy espeso | Mando exterior desconectado de la caja |
| Dos marchas trabadas a la vez | Interbloqueo dañado o desarmado mal | Bolas y calas del interbloqueo |
| No encienden las luces de reversa | Conmutador o su circuito | Continuidad del conmutador con la reversa puesta |
| Velocímetro sin lectura | Transmisor de velocidad o cableado | Señal del sensor Hall |

Si raspan todas las marchas, sospeche primero del embrague; si raspa una
sola, de su anillo sincronizador. Cuando los dientes muestran picaduras o
roturas, la lectura del daño ayuda a encontrar la causa: vea el
[análisis de fallas en engranajes](/posts/analisis-fallas-engranajes-tipos-de-danos/).

## Cajas de camión: grupos, divisor y reductor

Un camión pesado necesita muchas más relaciones que un auto. El curso muestra la solución de los **cambios con
dos grupos**: una caja básica de cuatro o cinco marchas seguida de un grupo
reductor que duplica las velocidades (gama baja y gama alta). A eso se suma a
menudo un **divisor** que parte cada marcha en dos pasos. El mando es
mecánico con asistencia neumática: la palanca selecciona la marcha y una
válvula cambia de gama, con un servoembrague y un servoshift de apoyo.

Las camionetas y vehículos 4x4 usan una idea parecida, la **caja reductora**,
con un par de piñones o un tren epicicloidal que se acopla para trabajar en
baja.

Dos ejemplos concretos, con su despiece y su secuencia de cambio, están en la
[caja Volvo sincronizada VT2214B](/posts/caja-cambios-volvo-camiones-sincronizada-vt2214b/)
y en la
[caja Mercedes-Benz Actros y Atego con grupos divisor y reductor](/posts/caja-cambios-mercedes-actros-atego-grupos-divisor-reductor/).

## Errores comunes

- **Cambiar sin pisar el embrague a fondo.** El sincronizador trabaja de más y
  el anillo se gasta antes de tiempo.
- **Forzar la palanca cuando raspa.** El ruido avisa que las velocidades aún no
  se igualaron; forzar daña los dientes de acople.
- **Meter la reversa en movimiento** o sin esperar a que se detenga el
  primario.
- **Apoyar la mano en la palanca al conducir.** Empuja la horquilla contra el
  collarín y desgasta ambos.
- **Usar cualquier aceite para engranajes.** Un aceite fuera de especificación
  altera la fricción de los anillos.
- **Atribuir a la caja un problema del embrague**, o al revés, sin hacer la
  prueba con el pedal pisado y suelto.

## Para seguir leyendo

Antes de la caja está el
[embrague automotriz](/posts/embrague-automotriz-componentes-funcionamiento-mantenimiento/);
después, el
[diferencial](/posts/diferencial-automotriz-tipos-componentes-funcionamiento/).
Para elegir el aceite, vea
[lubricantes para caja de cambios](/posts/guia-completa-de-lubricantes-y-especificaciones-para-caja-de-cambios/).

**Fuentes:** manual de transmisiones mecánicas sobre la caja de cambios manual
y su funcionamiento, publicado en
[Mecánico Automotriz](https://www.mecanicoautomotriz.org/1033-manual-transmisiones-mecanicas-caja-cambios-manual-funcionamiento),
y curso en diapositivas sobre cajas de cambios manuales, también en
[Mecánico Automotriz](https://www.mecanicoautomotriz.org/1050-curso-caja-cambios-manuales-transmision-velocidades-configuracion).
El ejemplo de velocidades y par usa un par motor y un radio de rueda supuestos,
y la tabla de diagnóstico es orientativa. Valores referenciales; prevalece el
manual de servicio del vehículo.
