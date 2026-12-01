---
title: "Frenos ABS en camiones y tractos: componentes y mantenimiento"
published: 2026-12-02
draft: false
featured: false
description: "ABS de camiones con frenos de aire: sensores, rueda dentada, moduladoras y ECU, configuraciones 4S/4M y 6S/6M, códigos a destellos y pruebas de resistencia."
category: maquinaria-pesada
formato: guia
nivel: intermedio
tags:
  - "frenos-abs"
  - "frenos-de-aire"
  - "camiones"
  - "valvula-moduladora"
  - "diagnostico-electronico"
image: https://res.cloudinary.com/vadks4nc/image/upload/f_auto,q_auto/mundo-ingenieria/frenos/frenos-abs-camiones-tractos-componentes-mantenimiento
author: servicio-campo
reviewedBy: servicio-campo
aiAssisted: true
faq:
  - q: "¿Qué significa 4S/4M o 6S/6M en el ABS de un camión?"
    a: "Son abreviaturas de la cantidad de sensores (S) y de válvulas moduladoras (M). Un 4S/4M vigila cuatro ruedas y regula cuatro frenos por separado; un 6S/6M suma sensores y moduladoras en el tercer eje. En el 6S/4M el tercer eje tiene sensores propios pero no moduladoras propias. El manual de referencia indica que la versión básica de su unidad de control solo admite 4S/4M."
  - q: "¿El camión se queda sin frenos si falla el ABS?"
    a: "No. Según el fabricante del sistema analizado, cuando la unidad de control detecta una falla deshabilita la función antibloqueo solo en la rueda o ruedas afectadas, que siguen frenando de forma convencional, y las demás conservan el ABS. La lámpara de advertencia queda encendida para avisar al conductor. Lo que se pierde es la protección contra el bloqueo, no el freno de servicio."
  - q: "¿Cada cuánto tiempo hay que hacer mantenimiento al ABS de un camión?"
    a: "El manual dice que el sistema no exige un programa de mantenimiento propio, pero tampoco cambia el mantenimiento normal del vehículo. En la práctica, el conductor debe confirmar a diario que la lámpara se enciende al dar contacto, y el taller debe cuidar cojinetes de rueda, medidas de neumáticos, cableado y humedad en el aire, porque son las causas que más códigos generan."
  - q: "¿Cuánta separación debe haber entre el sensor ABS y la rueda dentada?"
    a: "Al instalarlo, ninguna: el sensor se empuja dentro de su clip hasta tocar la rueda dentada. Con el vehículo en servicio, el manual de Meritor WABCO admite una separación de hasta 0,04 pulgadas, alrededor de 1 mm. Si el juego del cubo o un cojinete flojo lo alejan más, aparecen códigos de holgura excesiva o de señal irregular."
  - q: "¿Cómo se borran los códigos del ABS sin escáner?"
    a: "En el sistema descrito, con el interruptor de códigos a destellos: se da contacto y se mantiene oprimido al menos tres segundos. Si la lámpara emite ocho destellos rápidos y luego el código de configuración, el borrado tuvo éxito. Si no aparecen esos ocho destellos, todavía hay fallas activas que deben repararse primero. Otros fabricantes usan procedimientos distintos."
sources:
  - title: "Manual de mantenimiento: sistemas de frenos antibloqueo ABS para camiones, tractores y autobuses (Meritor WABCO) — Maquinarias Pesadas"
    url: "https://www.maquinariaspesadas.org/blog/2659-manual-mantenimiento-sistemas-frenos-abs-camiones-tractores"
related:
  - frenos-de-aire-camiones-componentes-funcionamiento
  - red-can-sae-j1939-vehiculos-pesados-maquinaria
  - suspension-neumatica-camiones-componentes-funcionamiento-averias
---

Cuando un camión cargado frena fuerte sobre asfalto mojado o grava, basta que
una rueda se bloquee para perder dirección o que el remolque empiece a
cruzarse. El **sistema de frenos antibloqueo (ABS)** vigila la velocidad de
cada rueda controlada y, cuando detecta que una está a punto de bloquearse,
reduce la presión de aire en ese freno durante fracciones de segundo para que
vuelva a girar.

Esta guía explica cómo se organiza el ABS en camiones, tractos y buses con
frenos de aire: qué hace cada componente, qué significan las configuraciones
4S/4M, 6S/4M y 6S/6M, cómo leer la lámpara de advertencia y los códigos a
destellos, y qué pruebas eléctricas hace el taller. Está basada en el
**manual de mantenimiento MM-30SP de Meritor WABCO** (revisado en noviembre
de 1998) para sus unidades de control de la versión D, así que los valores de
resistencia, voltaje y holgura son los de ese sistema y se presentan como
ejemplo. Para un camión concreto, prevalece el manual del fabricante.

Si necesita repasar primero el circuito neumático (compresor, depósitos,
válvula de pie, válvulas relevadoras y cámaras), lea
[frenos de aire en camiones](/posts/frenos-de-aire-camiones-componentes-funcionamiento/).
Y si viene del mundo de los autos, el
[ABS de Toyota](/posts/sistema-frenos-abs-toyota/) muestra la versión
hidráulica del mismo principio; aquí nos centramos en lo que cambia con aire.

## Qué hace el ABS en un camión con frenos de aire

El ABS no reemplaza los frenos neumáticos: trabaja **sobre** un sistema de
frenos de aire estándar. El conductor sigue aplicando presión con el pedal, y
el ABS solo interviene cuando una rueda tiende a bloquearse.

La secuencia que describe el manual es simple:

1. Los **sensores de velocidad** envían de forma continua la velocidad de cada
   rueda controlada a la unidad de control electrónico (**ECU**).
2. La ECU procesa esas señales y, si detecta una rueda que se bloquea, activa
   la **válvula moduladora** de ese freno.
3. La moduladora regula la presión de aire hacia la cámara de freno para que la
   rueda recupere el giro sin dejar de frenar.

El objetivo es mejorar la **estabilidad y el control**: una rueda que gira
conserva adherencia lateral; una bloqueada patina.

Un punto de seguridad importante: si el sistema detecta una falla, **deshabilita
el ABS solo en la rueda o ruedas afectadas**. Esas ruedas siguen frenando de
forma normal y las demás mantienen la función antibloqueo.

## Componentes del sistema

| Componente | Función | Dónde va |
| --- | --- | --- |
| Sensor de velocidad | Genera la señal de velocidad de la rueda | En el muñón de dirección o en un bloque del alojamiento del eje propulsor |
| Rueda dentada | Da los dientes que el sensor "lee" al girar | Montada o fundida en la maza de cada rueda controlada |
| Clip elástico | Sostiene el sensor contra la rueda dentada | En el buje del muñón o en el bloque de montaje |
| ECU | Recibe las señales y comanda las válvulas; es "el cerebro" | En la cabina o en el bastidor |
| Válvula moduladora | Regula la presión de aire a cada freno durante un evento ABS | En un riel o travesaño del bastidor, cerca de la cámara |
| Conjunto de válvulas ABS | Une dos moduladoras con una válvula relevadora (trasero) o de desconexión rápida (delantero) | Cerca de las cámaras a las que sirve |
| Lámpara de advertencia | Informa el estado del sistema y marca los códigos a destellos | Tablero |

### Sensor y rueda dentada

El sensor se instala de modo que su extremo quede **contra la rueda dentada**,
retenido por un clip a presión. Al girar la rueda, los dientes pasan frente al
sensor y este genera una tensión alterna cuya frecuencia depende de la
velocidad. Por eso el manual lo prueba con un multímetro en corriente alterna y
mide su resistencia: es una bobina.

El sensor **se autoajusta**. Se monta tocando la rueda dentada y, durante el
funcionamiento, el pequeño juego del cubo lo empuja hacia atrás dentro del
clip. El manual admite una separación de hasta **0,04 pulgadas (alrededor de
1 mm)** en servicio. Si el cubo tiene demasiado juego, la separación crece y la
señal se debilita: un cojinete flojo termina apareciendo como un código de
ABS. Por eso conviene leer también
[fallas de rodamientos](/posts/fallas-de-rodamientos-causas-diagnostico-lubricacion/)
cuando el problema se repite en la misma rueda.

### Válvula moduladora y conjunto de válvulas

Cada moduladora tiene un **puerto 1** de entrada (suministro) y un **puerto 2**
de salida hacia las cámaras. Los diagramas de cableado del manual muestran que
lleva dos solenoides, uno de **entrada** y uno de **escape**, más una tierra.
En el eje trasero puede usarse una válvula relevadora que alimenta a dos
moduladoras separadas, o el **conjunto de válvulas ABS** de Meritor WABCO, que
las integra en una sola pieza.

<figure class="diagram">
<svg viewBox="0 0 760 440" role="img" aria-label="Esquema de un canal de ABS neumático: la válvula de pie envía aire a la válvula relevadora, de ahí a la moduladora con solenoides de entrada y escape y luego a la cámara de freno; el sensor lee la rueda dentada y la ECU comanda los solenoides; abajo, las tres fases de regulación: aplicar, mantener y liberar" style="width:100%;height:auto;font-family:inherit">
<rect x="0" y="0" width="760" height="440" rx="14" fill="#f8fafc"/>
<text x="380" y="30" text-anchor="middle" font-size="17" font-weight="700" fill="#0f172a">Un canal de ABS en un freno de aire</text>
<g font-size="13" fill="#0f172a" text-anchor="middle">
<rect x="30" y="70" width="120" height="56" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
<text x="90" y="94" font-weight="700">Válvula</text>
<text x="90" y="112">de pie</text>
<rect x="190" y="70" width="120" height="56" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
<text x="250" y="94" font-weight="700">Válvula</text>
<text x="250" y="112">relevadora</text>
<rect x="350" y="62" width="170" height="72" rx="8" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.5"/>
<text x="435" y="84" font-weight="700">Moduladora</text>
<text x="435" y="102" font-size="11">solenoide de entrada</text>
<text x="435" y="118" font-size="11">solenoide de escape</text>
<rect x="560" y="70" width="170" height="56" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
<text x="645" y="94" font-weight="700">Cámara</text>
<text x="645" y="112">de freno</text>
</g>
<g stroke="#334155" stroke-width="3" fill="none">
<path d="M150 98 L184 98"/><path d="M310 98 L344 98"/><path d="M520 98 L554 98"/>
</g>
<g fill="#334155"><path d="M184 92 L192 98 L184 104 Z"/><path d="M344 92 L352 98 L344 104 Z"/><path d="M554 92 L562 98 L554 104 Z"/></g>
<text x="335" y="58" text-anchor="middle" font-size="10" fill="#475569">puerto 1</text>
<text x="540" y="58" text-anchor="middle" font-size="10" fill="#475569">puerto 2</text>
<circle cx="645" cy="225" r="46" fill="#fef3c7" stroke="#b45309" stroke-width="2.5"/>
<circle cx="645" cy="225" r="34" fill="none" stroke="#b45309" stroke-width="5" stroke-dasharray="4 4"/>
<text x="645" y="229" text-anchor="middle" font-size="11" fill="#0f172a">Rueda</text>
<text x="645" y="290" text-anchor="middle" font-size="11" fill="#0f172a">rueda dentada</text>
<rect x="560" y="214" width="26" height="22" rx="3" fill="#15803d"/>
<text x="573" y="206" text-anchor="middle" font-size="11" fill="#15803d">sensor</text>
<rect x="350" y="200" width="170" height="56" rx="8" fill="#dcfce7" stroke="#15803d" stroke-width="2.5"/>
<text x="435" y="224" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">ECU</text>
<text x="435" y="242" text-anchor="middle" font-size="11" fill="#0f172a">compara velocidades</text>
<g stroke="#15803d" stroke-width="2" fill="none" stroke-dasharray="6 4">
<path d="M560 225 L526 225"/><path d="M435 200 L435 140"/><path d="M350 228 L170 228"/>
</g>
<g fill="#15803d"><path d="M526 219 L518 225 L526 231 Z"/><path d="M429 140 L435 132 L441 140 Z"/><path d="M178 222 L170 228 L178 234 Z"/></g>
<path d="M645 126 L645 175" stroke="#334155" stroke-width="3" fill="none"/>
<text x="655" y="156" font-size="10" fill="#475569">frena</text>
<rect x="40" y="206" width="130" height="44" rx="8" fill="#fee2e2" stroke="#b91c1c" stroke-width="2"/>
<text x="105" y="225" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Lámpara ABS</text>
<text x="105" y="241" text-anchor="middle" font-size="10" fill="#0f172a">estado y códigos</text>
<text x="40" y="290" font-size="11" fill="#475569">Línea continua: aire. Línea discontinua: señal eléctrica.</text>
<rect x="30" y="312" width="700" height="104" rx="8" fill="#f1f5f9" stroke="#334155" stroke-width="1.5"/>
<text x="46" y="334" font-size="13" font-weight="700" fill="#0f172a">Fases de regulación (principio general)</text>
<g font-size="12" fill="#0f172a">
<text x="46" y="360" font-weight="700">Aplicar</text>
<text x="46" y="378">entrada abierta, escape cerrado:</text>
<text x="46" y="394">la presión sube en la cámara</text>
<text x="290" y="360" font-weight="700">Mantener</text>
<text x="290" y="378">entrada y escape cerrados:</text>
<text x="290" y="394">la presión se retiene</text>
<text x="520" y="360" font-weight="700">Liberar</text>
<text x="520" y="378">entrada cerrada, escape abierto:</text>
<text x="520" y="394">la presión baja y la rueda gira</text>
</g>
</svg>
<figcaption>Un canal de ABS neumático: la moduladora se intercala entre la válvula relevadora y la cámara, y la ECU la comanda según la señal del sensor. Las fases de abajo son el principio general de una moduladora de dos solenoides; el manual solo muestra los solenoides en sus diagramas. Ilustración propia.</figcaption>
</figure>

Fuera de un evento ABS, la moduladora deja pasar el aire sin intervenir.

## Configuraciones 4S/4M, 6S/4M y 6S/6M

La configuración se define por el número de **sensores (S)** en los extremos de
las ruedas y de **moduladoras (M)**. El manual describe tres configuraciones
comunes para la versión D:

| Configuración | Sensores | Moduladoras | Comentario según el manual |
| --- | --- | --- | --- |
| 4S/4M | 4 | 4 | Un eje de dirección y un eje propulsor; única opción de la versión D básica |
| 6S/4M | 6 | 4 | El tercer eje tiene sensores propios, pero comparte moduladoras |
| 6S/6M | 6 | 6 | El tercer eje tiene sensores y moduladoras propias; el manual cita 6x2 y 6x4 |

El "tercer eje" puede ser el segundo eje de un tándem, un eje levadizo, uno de
arrastre (tag) o uno de empuje, según la suspensión. Con
[suspensión neumática](/posts/suspension-neumatica-camiones-componentes-funcionamiento-averias/)
y eje levadizo, el cableado de esos sensores debe acompañar el recorrido.

## La lámpara de advertencia

La lámpara del tablero tiene doble propósito: avisa al conductor y, en el
taller, transmite los códigos a destellos. Su comportamiento normal es este:

| Situación | Lámpara | Significado |
| --- | --- | --- |
| Al dar contacto | Se enciende un instante y se apaga | Prueba de bombilla; sistema bien |
| Tras un servicio al ABS | Queda encendida hasta unos 6 km/h (4 mph) | Normal; se apaga al circular |
| No se apaga por encima de 6 km/h | Encendida | Hay una falla en el sistema |
| No enciende al dar contacto | Apagada | Bombilla quemada o cableado |
| Destella mientras se conduce | Intermitente | Modo ABS todo terreno activo |

Algunos vehículos permiten elegir un **ABS para todo terreno** (manual o
automático), que modifica la función normal en piedras sueltas, arena o
tierra; la lámpara destella mientras ese modo está activo.

## Control automático de tracción (ATC)

El ATC es una opción del mismo sistema (no existe en la versión D básica) que
usa los sensores ABS para detectar patinaje al acelerar. Actúa de dos formas:
si **una** rueda motriz patina, le aplica aire para frenarla y el diferencial
pasa par a la rueda con mejor tracción; si **todas** patinan, pide al motor que
reduzca el par a través del enlace de datos. Su lámpara se enciende mientras
actúa.

El ATC suma un interruptor de **nieve profunda y lodo** que permite un poco más
de giro de rueda en superficies muy blandas. El manual se contradice sobre qué
lámpara parpadea en ese modo (el texto dice la del ABS y la tabla, la del ATC);
verifique en su vehículo.

**Advertencia del manual:** antes de poner un vehículo con ATC en un
dinamómetro, desactive el ATC. En este sistema se hace oprimiendo el
interruptor de códigos al menos tres segundos; la lámpara del ATC queda
encendida mientras está desactivado. No hacerlo puede causar lesiones y daños.

## Mantenimiento: lo que sí hay que vigilar

El manual es claro: el ABS de Meritor WABCO **no requiere un programa de
mantenimiento propio**, pero no cambia los requisitos de mantenimiento del
vehículo. Lo que sí afecta su funcionamiento:

- **Chequeo diario de la lámpara.** El conductor debe ver que se enciende un
  instante al arrancar.
- **Medidas de neumáticos.** Delanteros y traseros deben estar dentro de un
  **14 %** entre sí. El porcentaje se calcula como
  (rev/milla de dirección ÷ rev/milla de propulsión − 1) × 100. Por ejemplo,
  con 500 y 480 rev/milla: (500 ÷ 480 − 1) × 100 ≈ 4,2 %, dentro del margen
  (cálculo propio).
- **Cojinetes y juego del cubo.** Un cubo flojo aleja el sensor.
- **Humedad en las líneas de aire.** El manual advierte que afecta al ABS, al
  ATC y al freno estándar, y que puede congelar las líneas.
- **Soldadura en el chasis.** Desconecte la alimentación y el conector de la
  ECU antes de soldar.
- **Lubricante del sensor.** Sensor y clip se engrasan con un lubricante a base
  de aceite mineral con **bisulfuro de molibdeno**, anticorrosivo, adherente y
  apto de −40 °C a 150 °C.

Para saber si las moduladoras funcionan, el manual propone aplicar los frenos,
dar contacto y **escuchar**. Al encenderse la lámpara, las
válvulas hacen un ciclo una por una y luego por pares (1-2-3-4, luego 1 y 2,
3 y 4 en un sistema de cuatro canales).

## Diagnóstico con códigos a destellos

Antes de leer códigos hay que distinguir dos tipos de falla:

- **Activa:** existe ahora. Debe repararse antes de poder borrarla y antes de
  que el sistema muestre otras.
- **Almacenada:** una falla activa ya reparada pero no borrada, o una
  intermitente que desapareció (por ejemplo, un cable suelto).

El procedimiento con el interruptor de códigos es:

1. Dé contacto y observe la lámpara.
2. Oprima el interruptor **1 segundo** para entrar en modo diagnóstico.
3. Cuente los destellos: primer dígito de 1 a 8, pausa de 1,5 s, segundo dígito
   de 1 a 6, pausa de 4 s. Una falla activa se repite; las almacenadas se
   muestran una sola vez, empezando por la última.
4. Repare, apague y repita hasta obtener **1-1** (sistema bien).
5. Para borrar, oprima el interruptor **al menos 3 segundos**. Ocho destellos
   rápidos seguidos del código de configuración confirman el borrado.

El primer dígito indica el tipo de falla y el segundo, la ubicación:

| Primer dígito | Tipo de falla | Qué revisar según el manual |
| --- | --- | --- |
| 1 | Sin fallas | Nada |
| 2 | Válvula moduladora | Válvula, cable y conectores; resistencia del solenoide |
| 3 | Holgura excesiva del sensor | Empujar el sensor hasta la rueda dentada, cojinetes, juego del cubo |
| 4 | Sensor en corto o abierto | Sensor, cables y conectores; resistencia de 500 a 2000 Ω |
| 5 | Señal irregular | Diferencia de neumáticos o de ruedas dentadas, contacto intermitente |
| 6 | Rueda dentada | Daños en la rueda dentada |
| 7 | Función del sistema | Enlace J1922/J1939, válvula ATC, relé del retardador, lámpara, configuración ATC |
| 8 | ECU | Alimentación baja o alta, falla interna, configuración, tierra (menos de 1 Ω) |

Para los tipos 2 a 6, el segundo dígito da la rueda: 1 y 2, eje de dirección
derecho e izquierdo; 3 y 4, eje propulsor derecho e izquierdo; 5 y 6, eje
adicional derecho e izquierdo. Así, un **4-3** es un sensor abierto o en corto
en la rueda trasera derecha. El manual traduce el código 3 como "demasiada
luz del sensor", en el sentido de separación.

## Pruebas eléctricas de componentes

Con el encendido apagado y la ECU desconectada, el manual da estos valores de
referencia, medidos en el conector del componente o en las patillas del
conector de la ECU:

| Prueba | Sistema de 12 V | Sistema de 24 V |
| --- | --- | --- |
| Alimentación de la ECU (con contacto) | 9,5 a 14 V | 18 a 30 V |
| Resistencia del sensor | 500 a 2000 Ω | 500 a 2000 Ω |
| Salida del sensor girando la rueda a 30 rpm | 0,2 V CA mínimo | 0,2 V CA mínimo |
| Solenoide de la moduladora (cada terminal a tierra) | 4,0 a 8,0 Ω | 11,0 a 21,0 Ω |
| Válvula ATC (entre terminales) | 6,4 a 12,0 Ω | 26,3 a 49,0 Ω |
| Tierras del ABS | Menos de 1,0 Ω | Menos de 1,0 Ω |

Treinta rpm son media vuelta por segundo, girando la rueda a mano. Si la salida queda por debajo de 0,2 V, empuje el sensor contra la
rueda dentada y repita. Si la resistencia de un solenoide sale alta, limpie
sus contactos y mida otra vez; si sale baja, reemplace la moduladora.

**Nota sobre la fuente:** para el sistema de 24 V, el manual da el rango de
11,0 a 21,0 Ω en la tabla de códigos y en la prueba, pero en la instrucción de
limpieza dice "mayor a 16,0 ohmios". Use el rango completo y, ante la duda, el
dato del fabricante de su válvula.

El escáner Pro-Link 9000 que menciona el manual permite además activar cada
válvula: con el pedal aplicado, el manual describe cuatro escapes cortos de aire
seguidos de una retención larga, y la prueba confirma ubicación y cableado. Si necesita convertir
pares de apriete o presiones de otro sistema de unidades, use el
[conversor de presión y torque](/herramientas/conversor-presion-torque/).

## Reemplazo del sensor y de la moduladora

Antes de tocar cualquier componente: calce las ruedas, apoye el vehículo en
soportes de seguridad (nunca solo en gatos), use protección ocular y **descargue
el aire** de los sistemas neumáticos.

**Sensor del eje delantero.** Se accede por el lado interior del muñón. Saque el
sensor con un movimiento de torsión, sin tirar del cable. Al instalar,
lubrique sensor y clip, coloque el clip con las pestañas hacia el interior del
vehículo, empújelo hasta el tope y luego empuje el sensor hasta que toque la
rueda dentada.

**Sensor del eje propulsor.** Suele exigir retirar rueda y tambor. Pase el
cable sin pellizcos y con holgura para el recorrido de la suspensión.

**Moduladora.** Conecte la línea de alimentación al puerto 1 y la de las
cámaras al puerto 2; el conector eléctrico se aprieta solo a mano. Después,
aplique los frenos y escuche si hay fugas, dé contacto para oír el ciclo y
compruebe la lámpara circulando. En el conjunto de válvulas, las moduladoras se
fijan a la relevadora con pernos Allen a **13-15 lb-pie (18-20 N·m)** y con
arosellos nuevos lubricados.

## Enlace de datos J1939 y reconfiguración

La ECU se comunica con el motor (para el ATC) por **SAE J1922 o J1939**. El
manual propone una prueba sin escáner: motor a 1000 rpm, interruptor de
códigos oprimido dos veces; el motor debe bajar de régimen unos 10 segundos y
volver. Para entender qué viaja por esa red, vea la
[red CAN SAE J1939](/posts/red-can-sae-j1939-vehiculos-pesados-maquinaria/).

La ECU versión D **memoriza** la válvula ATC, el relé del retardador y el
enlace de datos presentes al dar contacto. Si se pasa una ECU a otro camión que
no los tiene, registrará fallas y habrá que reconfigurarla. El código de
configuración que muestra la lámpara es: un destello, 6S/6M; dos, 4S/4M;
cuatro, 6S/4M. El manual es de 1998: los sistemas actuales usan otras
herramientas y procedimientos.

## Errores comunes

- **Sacar el sensor tirando del cable.** Se gira, no se jala.
- **Reemplazar sensores por un código 3 o 5** sin revisar cojinetes, juego del
  cubo y medida de neumáticos.
- **Montar neumáticos de tamaños muy distintos** entre ejes, por encima del
  14 % que tolera la ECU estándar.
- **Soldar en el chasis con la ECU conectada.**
- **Probar en dinamómetro con el ATC activo.**
- **Dejar humedad en el sistema de aire.** Afecta moduladoras y puede congelar
  las líneas.
- **Ignorar una lámpara que no enciende al dar contacto.** Sin bombilla no hay
  aviso de falla.

## Para seguir leyendo

El circuito neumático completo sobre el que trabaja el ABS está en
[frenos de aire en camiones](/posts/frenos-de-aire-camiones-componentes-funcionamiento/).
Para la comunicación entre ECU y motor, lea
[la red CAN SAE J1939](/posts/red-can-sae-j1939-vehiculos-pesados-maquinaria/);
para el principio en vehículos livianos, el
[ABS de Toyota](/posts/sistema-frenos-abs-toyota/), y para el origen de muchos
códigos de sensor, [fallas de rodamientos](/posts/fallas-de-rodamientos-causas-diagnostico-lubricacion/).

**Fuentes:** manual de mantenimiento MM-30SP de Meritor WABCO sobre sistemas de
frenos antibloqueo para camiones, tractores y autobuses, publicado en
[Maquinarias Pesadas](https://www.maquinariaspesadas.org/blog/2659-manual-mantenimiento-sistemas-frenos-abs-camiones-tractores).
Las fases de regulación de la moduladora y el ejemplo de neumáticos son
explicaciones propias. Valores referenciales; prevalece el manual de servicio
del vehículo.
