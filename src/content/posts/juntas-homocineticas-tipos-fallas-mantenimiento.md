---
title: "Juntas homocinéticas y semiejes: tipos, fallas y mantenimiento"
published: 2026-12-04
draft: false
featured: false
description: "Por qué la cruceta no transmite velocidad constante y la junta homocinética sí: tipos Birfield y trípode, fuelle y grasa, clic al girar, inspección y reemplazo."
category: mecanica-automotriz
formato: guia
nivel: intermedio
tags:
  - "juntas-homocineticas"
  - "semiejes"
  - "palieres"
  - "junta-cardan"
  - "traccion-delantera"
image: https://res.cloudinary.com/vadks4nc/image/upload/f_auto,q_auto/mundo-ingenieria/transmisiones/juntas-homocineticas-tipos-fallas-mantenimiento
author: redaccion-tecnica
reviewedBy: redaccion-tecnica
aiAssisted: true
faq:
  - q: "¿Por qué una cruceta no sirve en el semieje delantero de un auto de tracción delantera?"
    a: "Porque al trabajar con ángulo hace que el eje de salida acelere y frene dos veces en cada vuelta, y en la rueda delantera el ángulo llega a 40 grados o más al girar el volante. Con 15 grados la salida ya oscila entre el 96,6 % y el 103,5 % de la velocidad de entrada; con 40 grados la oscilación sería enorme y se sentiría en la dirección. La junta homocinética mantiene igual la velocidad de entrada y de salida con cualquier ángulo dentro de su rango."
  - q: "¿Cuál es la diferencia entre la junta homocinética interior y la exterior?"
    a: "La exterior, junto a la rueda, es fija y debe doblarse mucho porque sigue el giro de la dirección; suele ser de bolas, tipo Birfield o Rzeppa. La interior, junto al transeje, trabaja con menos ángulo pero debe permitir que el semieje cambie de longitud cuando la suspensión sube y baja; suele ser de trípode o de bolas deslizante."
  - q: "¿Qué significa el clic al girar en una curva cerrada?"
    a: "Es el síntoma clásico de una junta exterior desgastada: las bolas golpean en pistas o jaulas con holgura justo cuando el ángulo es máximo. Suele empeorar al acelerar con el volante muy girado, por ejemplo al salir de un estacionamiento. Si el fuelle está roto, lo más probable es que haya entrado tierra y el desgaste ya avanzó."
  - q: "¿Se puede cambiar solo el fuelle de una junta homocinética?"
    a: "Sí, siempre que la junta no tenga holgura ni ruido y la grasa no esté contaminada con agua o arena. Si el fuelle lleva tiempo roto, cambiar solo la goma deja dentro una junta que seguirá desgastándose. Al hacerlo, use la grasa que trae el juego, en la cantidad indicada, y abrazaderas nuevas."
  - q: "¿Puedo usar la misma grasa en la junta interior y en la exterior?"
    a: "No es recomendable. En el curso de servicio usado como fuente, la grasa de la junta exterior es negra y la de la interior es amarillo ocre, y el manual advierte que son tipos distintos que no deben mezclarse. Use siempre la grasa incluida en el kit de cada junta."
sources:
  - title: "Manual: árbol de transmisión, diferencial, propulsión, ejes y semiejes — Mecánico Automotriz"
    url: "https://www.mecanicoautomotriz.org/1137-manual-arbol-transmision-diferencial-propulsion-ejes-semiejes"
  - title: "Manual: juntas homocinéticas, desmontaje y montaje — Mecánico Automotriz"
    url: "https://www.mecanicoautomotriz.org/821-manual-mecanica-automotriz-juntas-homocineticas-desmontaje"
related:
  - arbol-transmision
  - traccion-delantera-y-palieres-de-un-vehiculo-funcionamiento-componentes
  - diferencial-automotriz-tipos-componentes-funcionamiento
---

En un auto de tracción delantera, las mismas ruedas que empujan al vehículo
son las que giran con el volante y suben y bajan con la suspensión. El eje que
lleva el par desde el diferencial hasta cada rueda tiene que hacer las tres
cosas a la vez: transmitir fuerza, doblarse mucho y cambiar de longitud. Ese
eje se llama **semieje**, aunque según el país también se le dice **palier**,
**flecha** (México) o, en los manuales de taller, **árbol de impulsión**. Y la
pieza que le permite doblarse sin que la rueda dé tirones es la **junta
homocinética** (junta de velocidad constante, CV joint en inglés).

Esta guía se basa en un curso de servicio de tren motriz de Toyota, cuyos
números se presentan como ejemplos, y en una guía de desmontaje y montaje de
juntas. Para el árbol que va de la caja al puente trasero, vea el artículo
sobre el [árbol de transmisión](/posts/arbol-transmision/); aquí nos centramos
en las juntas y los semiejes.

## La junta universal (cardán) y su defecto

La junta universal más común es la **junta Hooke**, que en el taller se llama
**cruceta** o **cardán**. Tiene dos horquillas (acoples) unidas por una cruz
de acero forjado con cuatro muñones endurecidos; cada muñón gira dentro de una
copa con rodillos de aguja. Es simple y resistente.

Su defecto es geométrico. Cuando los dos ejes forman un ángulo, el radio con
que la cruz empuja a la horquilla de salida cambia cada cuarto de vuelta: es
mayor cuando la cruz está perpendicular al eje impulsor y menor cuando no lo
está. Resultado: aunque el eje de entrada gire a velocidad constante, **el eje
de salida acelera y frena dos veces por vuelta**. Ambos dan la misma cantidad
de vueltas, pero no a la misma velocidad en cada instante. El curso lo muestra
con un gráfico para 30° de ángulo, y advierte que la variación crece con el
ángulo, por lo que hay que mantenerlo lo más pequeño posible.

### Ejemplo con números

La relación entre la velocidad de salida (ω2) y la de entrada (ω1) de una
cruceta oscila entre dos extremos:

- mínimo: **ω2/ω1 = cos β**
- máximo: **ω2/ω1 = 1 / cos β**

donde β es el ángulo entre los dos ejes. Con β = 15° y el eje de entrada a
1.000 rpm:

- cos 15° = 0,9659, de modo que el mínimo es **966 rpm**;
- 1 / cos 15° = 1,0353, de modo que el máximo es **1.035 rpm**.

Es decir, la salida oscila alrededor de un ±3,5 %, dos veces por vuelta. A
1.000 rpm el eje da 16,7 vueltas por segundo, así que la fluctuación ocurre
unas **33 veces por segundo**: justo el rango donde se siente como vibración.
La tabla muestra cómo crece con el ángulo:

| Ángulo β | Salida mínima (1.000 rpm de entrada) | Salida máxima | Oscilación aproximada |
| --- | --- | --- | --- |
| 5° | 996 rpm | 1.004 rpm | ±0,4 % |
| 10° | 985 rpm | 1.015 rpm | ±1,5 % |
| 15° | 966 rpm | 1.035 rpm | ±3,5 % |
| 30° | 866 rpm | 1.155 rpm | −13 % / +15 % |

El caso de 30° coincide con el gráfico del curso (de cerca del 87 % a cerca
del 115 %). Con los 40° o más que necesita una rueda delantera al maniobrar, el
volante recibiría golpes de par en cada vuelta.

## Cómo se anula la variación: dos crucetas en fase

En un árbol de transmisión la solución clásica es usar **dos crucetas**, una
en cada extremo. La segunda junta produce la misma fluctuación que la primera
pero en sentido contrario, y la cancela. El curso pone dos condiciones:

1. Los ejes de entrada (salida de la caja) y de salida (piñón del diferencial)
   deben quedar **paralelos**, para que los dos ángulos sean iguales.
2. Las horquillas del tubo intermedio deben quedar **en fase**, alineadas en
   el mismo plano. Por eso, antes de desmontar un árbol se marcan las bridas y
   las estrías; armarlo desfasado crea vibración y ruido.

Con β1 = β2 = 15°, el tubo intermedio sí oscila entre 966 y 1.035 rpm, pero el
piñón vuelve a girar a 1.000 rpm constantes. Si los ángulos no son iguales, la
cancelación es parcial. Una regla práctica de la ingeniería de transmisiones
estima el ángulo residual como la raíz de la diferencia de los cuadrados: con
15° y 10°, √(15² − 10²) ≈ 11,2°, que equivale a una oscilación de casi ±2 %.
Por eso un soporte de motor caído puede hacer vibrar un árbol con crucetas
sanas.

La **doble cardán** (dos crucetas unidas por un acople corto) aplica el mismo
principio en un solo conjunto, pero en la rueda delantera de un auto no
alcanza por espacio y ángulo: ahí entra la junta homocinética.

## Qué pide un semieje de tracción delantera

Según el curso, además de llevar el par del diferencial a la rueda, el
semieje de un vehículo FF (motor delantero y tracción delantera) debe cumplir
dos requisitos extra:

- **Absorber cambios de longitud.** Cuando la rueda sube y baja, la distancia
  entre el transeje y la rueda varía. El curso indica un deslizamiento axial
  típico de **25 a 50 mm**.
- **Mantener velocidad uniforme con la rueda girada.** La junta del lado de la
  rueda (exterior) trabaja con ángulos muy grandes al girar el volante; el
  curso habla de **40° o más**, según el radio de giro del vehículo. La junta
  del lado del transeje (interior) no necesita tanto: unos **20°**.

De ahí sale la arquitectura típica: una **junta exterior fija** que se dobla
mucho y una **junta interior deslizante** que se dobla menos pero permite el
cambio de largo.

<figure class="diagram">
<svg viewBox="0 0 760 420" role="img" aria-label="Esquema de un semieje de tracción delantera: transeje a la izquierda, junta interior de trípode deslizante con fuelle, eje con amortiguador dinámico, junta exterior Birfield fija con fuelle y rueda a la derecha; abajo, cantidades de grasa del ejemplo del curso" style="width:100%;height:auto;font-family:inherit">
<rect x="0" y="0" width="760" height="420" rx="14" fill="#f8fafc"/>
<text x="380" y="30" text-anchor="middle" font-size="17" font-weight="700" fill="#0f172a">Semieje de un vehículo de tracción delantera (FF)</text>
<rect x="30" y="150" width="110" height="110" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
<text x="85" y="200" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Transeje</text>
<text x="85" y="218" text-anchor="middle" font-size="11" fill="#334155">(diferencial)</text>
<rect x="140" y="175" width="60" height="60" rx="10" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.5"/>
<text x="170" y="210" text-anchor="middle" font-size="11" fill="#0f172a">Trípode</text>
<path d="M200 180 L215 192 L228 180 L241 194 L254 182 L270 198 L270 212 L254 228 L241 216 L228 230 L215 218 L200 230 Z" fill="#cbd5e1" stroke="#334155" stroke-width="1.5"/>
<rect x="270" y="198" width="250" height="14" fill="#94a3b8" stroke="#334155" stroke-width="1.5"/>
<rect x="360" y="188" width="40" height="34" rx="4" fill="#fde68a" stroke="#b45309" stroke-width="2"/>
<path d="M590 180 L575 192 L562 180 L549 194 L536 182 L520 198 L520 212 L536 228 L549 216 L562 230 L575 218 L590 230 Z" fill="#cbd5e1" stroke="#334155" stroke-width="1.5"/>
<path d="M590 172 Q655 172 655 205 Q655 238 590 238 Z" fill="#dcfce7" stroke="#15803d" stroke-width="2.5"/>
<text x="618" y="210" text-anchor="middle" font-size="11" fill="#0f172a">Bolas</text>
<rect x="655" y="198" width="50" height="14" fill="#94a3b8" stroke="#334155" stroke-width="1.5"/>
<rect x="705" y="130" width="26" height="150" rx="6" fill="#334155"/>
<text x="718" y="300" text-anchor="middle" font-size="12" fill="#0f172a">Rueda</text>
<g font-size="13" fill="#0f172a" text-anchor="middle">
<text x="170" y="82" font-weight="700" fill="#0369a1">Junta interior (trípode)</text>
<text x="170" y="100">deslizante, unos 20°</text>
<text x="170" y="118">desliza 25 a 50 mm</text>
<text x="590" y="82" font-weight="700" fill="#15803d">Junta exterior (Birfield)</text>
<text x="590" y="100">fija, dobla 40° o más</text>
<text x="590" y="118">sigue el giro de la dirección</text>
</g>
<path d="M170 126 L170 172" stroke="#0369a1" stroke-width="1.5" fill="none"/>
<path d="M610 126 L618 170" stroke="#15803d" stroke-width="1.5" fill="none"/>
<text x="380" y="255" text-anchor="middle" font-size="12" fill="#0f172a">Amortiguador dinámico (semieje largo)</text>
<path d="M380 241 L380 224" stroke="#b45309" stroke-width="1.5" fill="none"/>
<text x="395" y="290" text-anchor="middle" font-size="12" fill="#0f172a">Fuelles (guardapolvos) con abrazaderas</text>
<path d="M300 274 L240 234" stroke="#334155" stroke-width="1.5" fill="none"/>
<path d="M490 274 L550 234" stroke="#334155" stroke-width="1.5" fill="none"/>
<rect x="30" y="322" width="700" height="66" rx="8" fill="#f1f5f9" stroke="#334155" stroke-width="1.5"/>
<text x="46" y="346" font-size="13" fill="#0f172a">Ejemplo del curso: junta exterior 120 a 130 g de grasa negra; junta interior 180 a 190 g</text>
<text x="46" y="368" font-size="13" fill="#0f172a">de grasa amarillo ocre. Son grasas distintas y no deben mezclarse.</text>
<text x="380" y="408" text-anchor="middle" font-size="11" fill="#475569">Esquemático, sin escala. La disposición varía según el vehículo.</text>
</svg>
<figcaption>Disposición típica de un semieje delantero: junta interior deslizante de trípode, junta exterior fija de bolas y un fuelle en cada extremo. Las cantidades de grasa son las del ejemplo del curso. Ilustración propia.</figcaption>
</figure>

## Tipos de juntas homocinéticas

### Junta de bolas Birfield (tipo Rzeppa)

Es la junta exterior más difundida. Una **guía interior** estriada al semieje
se aloja dentro de una **guía exterior en forma de taza** (la campana, que
termina en la punta de eje que entra al cubo). Entre ambas hay **seis bolas de
acero** sostenidas por una **canastilla** (jaula). El curso la describe como
de construcción simple y gran capacidad de transmisión, por lo que se usa
ampliamente en tracción delantera. En el mercado se le llama a menudo junta
Rzeppa, por el diseño de bolas del que deriva.

**Por qué es homocinética.** Las pistas tienen una curvatura especial que
obliga a las bolas a ubicarse siempre en el **plano bisector** del ángulo
entre los dos ejes: el punto de cruce de las líneas centrales queda siempre
sobre la línea que une los centros de las bolas. Como el par pasa por ese
plano, la distancia desde las bolas a cada eje es la misma y las rpm de
entrada y salida son siempre idénticas.

### Junta de trípode (tulipa)

Un **trípode** con tres muñones en un mismo plano lleva un **rodillo** en
cada muñón. Los rodillos corren dentro de tres canales paralelos de una pieza
llamada **tulipa** (tulipán en el curso). Es simple y barata, y su gran
ventaja es que los rodillos pueden deslizar a lo largo de los canales: por eso
es la junta interior típica, la que absorbe el cambio de longitud del semieje.

### Fija o deslizante, exterior o interior

| Característica | Junta exterior (lado rueda) | Junta interior (lado transeje) |
| --- | --- | --- |
| Tipo habitual | Bolas Birfield / Rzeppa | Trípode; en otros diseños, bolas deslizantes |
| Movimiento axial | No: es fija | Sí: desliza (25 a 50 mm en el curso) |
| Ángulo de trabajo | Grande: 40° o más | Moderado: unos 20° |
| Qué la exige | El giro de la dirección | El recorrido de la suspensión |
| Falla típica | Clic al girar | Vibración al acelerar |

También existen juntas interiores deslizantes de bolas, como la de doble
desplazamiento (DOJ). El curso añade que los semiejes traseros con suspensión
independiente también usan juntas homocinéticas, y que en un árbol de
transmisión se usan poco por ser más complejas y costosas que una cruceta.

## Semiejes de distinto largo y tirón en la dirección

Como el diferencial no queda en el centro del auto, los semiejes izquierdo y
derecho suelen tener **distinta longitud**. El curso explica dos
consecuencias:

- Los dos lados responden distinto a la vibración torsional, lo que puede
  generar vibración, ruido o un manejo inestable.
- Al acelerar fuerte, la parte delantera "flota" y aumentan los ángulos de las
  juntas. El semieje corto trabaja con más ángulo y genera un momento mayor
  que tiende a girar su rueda, de modo que el vehículo se desvía hacia el lado
  del semieje largo. Es el **par dirigido** (torque steer).

Las soluciones que muestra son tres: un **amortiguador dinámico** (una masa
sobre un cojín de goma montada en el semieje largo, que se opone a la torsión
y a la vibración), un **semieje largo hueco y de mayor diámetro** para igualar
la rigidez de ambos lados, y un **eje intermedio** con su propio soporte que
permite usar semiejes de igual longitud, con ángulos iguales que cancelan los
momentos.

## El fuelle y la grasa: la vida de la junta

Casi todas las juntas homocinéticas mueren por lo mismo: **el fuelle**, el
guardapolvo en forma de acordeón (cubrepolvo o, en el curso, forro) que
encierra la grasa. Cuando se agrieta, la fuerza centrífuga expulsa la grasa,
entra arena y en poco tiempo las pistas y las bolas se marcan.

Puntos clave que dejan las dos fuentes:

- **Grasa específica y en cantidad exacta.** En el ejemplo del curso, la junta
  exterior lleva 120 a 130 g de grasa negra y la interior 180 a 190 g de grasa
  amarillo ocre, y son tipos distintos que no deben mezclarse. Use la grasa del
  kit; la grasa multipropósito de chasis no es un sustituto.
- **Repartir la grasa.** La guía de montaje indica echar aproximadamente la
  mitad dentro de la junta y el resto dentro del fuelle.
- **Ventilar el fuelle.** Antes de cerrar la abrazadera pequeña se levanta un
  momento el labio con una herramienta roma para igualar la presión de aire;
  así el fuelle no queda inflado ni chupado.
- **Abrazaderas nuevas y bien cerradas.** Ajuste primero a mano lo más fuerte
  posible y luego con el alicate o pinza correspondiente; al final no debe
  quedar ningún abultamiento.
- **Longitud estándar.** El curso pide comprobar que el fuelle no quede
  estirado ni comprimido con el semieje en su longitud estándar, que el manual
  da para cada lado.

## Síntomas y diagnóstico

| Síntoma | Causa probable | Qué comprobar |
| --- | --- | --- |
| Clic o chasquido rítmico al girar en curvas cerradas, peor al acelerar | Junta exterior desgastada | Fuelle exterior, holgura de la junta, grasa con arena |
| Vibración al acelerar que desaparece al soltar el acelerador | Junta interior (trípode) desgastada o semieje con ángulo excesivo | Juego radial de la junta interior, soportes del motor |
| Grasa salpicada en el interior del rin, la suspensión o el freno | Fuelle roto o abrazadera floja | Fuelle completo girando la rueda; abrazaderas |
| Golpe seco al pasar de avance a reversa o al soltar el embrague | Holgura en juntas, estrías o tuerca del cubo floja | Juego en juntas y estrías, torque de la tuerca del cubo |
| Zumbido que cambia al cargar el peso en curvas | Rodamiento de rueda, no la junta | Juego y ruido del rodamiento con la rueda en el aire |
| El auto tira hacia un lado al acelerar fuerte | Par dirigido por ángulos desiguales | Soportes del motor, amortiguador dinámico, altura de suspensión |

Para la junta exterior: en un lugar seguro, gire el volante a tope y avance
despacio en círculo hacia cada lado; el clic suele delatar el lado dañado. Para la
junta interior, la vibración se nota al acelerar en recta y cambia con la
carga, no con la velocidad. Si la vibración depende solo de la velocidad y no
del acelerador, revise antes el balanceo de llantas y el estado de los
[amortiguadores](/posts/amortiguadores-suspension-tipos-funcionamiento-fallas/).
Y si el temblor aparece solo al arrancar desde parado soltando el pedal, puede
ser vibración del [embrague](/posts/embrague-automotriz-componentes-funcionamiento-mantenimiento/)
y no de los semiejes.

### Inspección con el semieje desmontado

El curso propone cuatro comprobaciones:

1. Que **no haya juego** en la junta exterior.
2. Que la junta interior **deslice suavemente** en dirección axial.
3. Que el **juego radial** de la junta interior no sea excesivo.
4. Que los **fuelles** no estén dañados.

Antes de desmontar, con el vehículo bien apoyado en caballetes (torres), gire
cada rueda revisando grietas en los pliegues de los fuelles y abrazaderas
sueltas, y mueva el semieje cerca de cada junta: un golpeteo metálico indica
holgura.

## Reemplazo: lo esencial del procedimiento

El procedimiento exacto depende del vehículo; este es el esquema del curso
para un FF, junto con las sugerencias de la guía de montaje:

- **Desmontaje.** Se afloja la contratuerca del cubo **pisando el freno**, se
  drena el transeje, se desconectan el extremo de la barra de dirección y el
  brazo inferior, y se saca el semieje del cubo con un martillo de plástico,
  separando el muñón solo lo necesario y protegiendo los fuelles con un paño.
- **No cargue el cubo sin semieje.** El curso advierte que el rodamiento del
  cubo puede dañarse si soporta el peso del vehículo con el semieje fuera; si
  hace falta mover el auto, el cubo se sujeta con la herramienta especial.
- **Marcas de acoplamiento.** Antes de separar la tulipa y el trípode se
  marcan las piezas, pero **sin punzón**. Al instalar el trípode se golpea con
  barra de latón sin tocar los rodillos, con el lado biselado de las estrías
  hacia la junta exterior.
- **Proteger el fuelle nuevo** envolviendo las estrías con cinta vinílica.
- **Junta de bolas en el banco.** La guía de desmontaje la separa del eje
  estriado con un martillo de plástico o de goma sobre su frente, abriendo
  antes el anillo de seguridad (o directamente, si el anillo es interior). Al
  montar, la junta debe quedar firme sobre el eje. En el curso, en cambio, la
  junta exterior no se desarma.
- **Instalación.** Se aplica grasa al labio del retén del transeje, se
  introduce el semieje hasta que haga contacto con el piñón (se nota por el
  sonido o la sensación) y se comprueba que tenga un juego axial de **2 a
  3 mm** y que no salga al tirar de él con la mano.
- **Torques.** En el ejemplo del curso, la contratuerca del cubo se aprieta a
  1.900 kg-cm (186 N·m) pisando el freno, la unión del muñón con el brazo inferior a
  1.450 kg-cm (142 N·m) y la del extremo de la barra de dirección a 500 kg-cm
  (49 N·m). Son valores de un modelo concreto: use los de su manual. Si su
  manual viene en otra unidad, conviértala con el
  [conversor de presión y torque](/herramientas/conversor-presion-torque/).
- **Rellenar el transeje** con el aceite o fluido especificado.

Muchos talleres reemplazan el **semieje completo** porque la mano de obra es
similar; cambiar solo la junta o el fuelle tiene sentido si el resto está sano.

## Errores comunes

- **Ignorar un fuelle roto "porque todavía no suena".** Cuando aparece el
  clic, la junta ya está dañada.
- **Mezclar grasas o usar grasa de chasis.** Cada junta lleva su grasa y su
  cantidad.
- **Reusar abrazaderas o anillos de seguridad.** El curso indica piezas nuevas
  en cada armado.
- **Marcar con punzón o golpear los rodillos del trípode.** Se daña la
  superficie de rodadura.
- **Mover el auto con el cubo suelto y sin semieje.** El rodamiento puede
  quedar dañado.
- **Confundir síntomas.** Un zumbido en curvas suele ser rodamiento de rueda.

## Para seguir leyendo

El par de los semiejes sale del
[diferencial automotriz](/posts/diferencial-automotriz-tipos-componentes-funcionamiento/).
Para una visión general, vea
[tracción delantera y palieres](/posts/traccion-delantera-y-palieres-de-un-vehiculo-funcionamiento-componentes/);
el eje delantero de un 4x4 también usa juntas homocinéticas, como se ve en
[ventajas y desventajas de la tracción 4WD](/posts/ventajas-y-desventajas-de-la-traccion-4wd/),
y el árbol de crucetas está en el [árbol de transmisión](/posts/arbol-transmision/).

**Fuentes:** curso de servicio de árbol de transmisión, diferencial, ejes y
semiejes, publicado en [Mecánico
Automotriz](https://www.mecanicoautomotriz.org/1137-manual-arbol-transmision-diferencial-propulsion-ejes-semiejes),
y guía de desmontaje y montaje de juntas homocinéticas, publicada en
[Mecánico
Automotriz](https://www.mecanicoautomotriz.org/821-manual-mecanica-automotriz-juntas-homocineticas-desmontaje).
Valores referenciales; prevalece el manual de servicio del vehículo.
