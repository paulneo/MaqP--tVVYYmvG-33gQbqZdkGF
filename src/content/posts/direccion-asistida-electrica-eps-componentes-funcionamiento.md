---
title: "Dirección asistida eléctrica (EPS): componentes y funcionamiento"
published: 2026-12-04
draft: false
featured: false
description: "Cómo funciona la dirección asistida eléctrica EPS: sensor de par, motor y unidad de control, tipos de montaje, relación con el ESP, fallas y diagnóstico."
category: mecanica-automotriz
formato: guia
nivel: intermedio
tags:
  - "direccion-asistida-electrica"
  - "eps"
  - "sensor-de-par"
  - "sistemas-de-direccion"
  - "mecanica-automotriz"
image: https://res.cloudinary.com/vadks4nc/image/upload/f_auto,q_auto/mundo-ingenieria/direccion/direccion-asistida-electrica-eps-componentes-funcionamiento
author: redaccion-tecnica
reviewedBy: redaccion-tecnica
aiAssisted: true
faq:
  - q: "¿Por qué la dirección eléctrica se pone más dura en carretera?"
    a: "Es intencional. La unidad de control reduce la ayuda del motor a medida que sube la velocidad, para que el volante tenga peso y el auto mantenga la trayectoria sin correcciones nerviosas. En maniobras de estacionamiento ocurre lo contrario: la ayuda es máxima. Si el volante está duro también a vuelta de rueda, eso sí es una falla."
  - q: "¿La dirección eléctrica lleva aceite o líquido?"
    a: "No. La EPS no tiene bomba, depósito, mangueras ni válvula distribuidora: la fuerza de ayuda la da un motor eléctrico a través de un reductor. Solo los sistemas electrohidráulicos, que usan una bomba movida por motor eléctrico, siguen llevando líquido. Revise el manual para saber cuál tiene su vehículo antes de buscar un depósito que no existe."
  - q: "¿Qué pasa si falla la asistencia eléctrica mientras manejo?"
    a: "El vehículo sigue siendo dirigible, porque la unión mecánica entre volante y ruedas se mantiene, pero el esfuerzo aumenta mucho, sobre todo a baja velocidad. Normalmente se enciende el testigo de la dirección en el tablero. Conduzca con precaución hasta un taller y haga leer los códigos de falla con un escáner."
  - q: "¿Hay que calibrar algo después de una alineación?"
    a: "En muchos vehículos sí. Si se movió la posición del volante o se cambió la columna, la cremallera, la unidad de control o el sensor de ángulo, hay que enseñarle al sistema la posición recta (punto cero) con el equipo de diagnóstico. Sin ese paso pueden quedar el volante descentrado, el retorno desigual o el testigo del ESP encendido."
  - q: "¿Una batería débil puede afectar la dirección eléctrica?"
    a: "Sí. El motor de asistencia toma decenas de amperios en maniobras exigentes y la unidad de control vigila la tensión de alimentación. Con tensión baja puede limitar o cortar la ayuda y registrar una falla. Por eso, ante una dirección pesada intermitente, conviene revisar primero batería, alternador, masas y conectores."
sources:
  - title: "Manual: funcionamiento de la dirección asistida eléctricamente y sistema ESP — Mecánico Automotriz"
    url: "https://www.mecanicoautomotriz.org/992-manual-funcionamiento-direccion-asistida-electricamente-sistema-esp"
  - title: "Manual: dirección asistida hidráulica y eléctrica, componentes y mecanismo — Mecánico Automotriz"
    url: "https://www.mecanicoautomotriz.org/1571-manual-direccion-asistida-hidraulica-electrica-componentes-mecanismo"
related:
  - direcciones-hidraulicas-oleohidraulicas
  - avance-del-pivote-en-la-direccion-del-vehiculo
  - componentes-escenciales-del-eps-abs-tcs-vehiculos-modernos
---

La dirección asistida eléctrica, conocida como **EPS** (*Electric Power
Steering*) o **EPAS** (*Electric Power Assisted Steering*), reemplazó en
pocos años a la dirección hidráulica en la mayoría de los autos y camionetas
livianas. Ya no hay bomba ni mangueras: un motor eléctrico ayuda a mover la
cremallera, y una unidad de control decide cuánta ayuda dar en cada instante.
Eso ahorra combustible y permite funciones que la hidráulica no podía
ofrecer, pero también cambia la forma de diagnosticar: un volante duro puede
deberse a una batería débil o a un sensor sin calibrar.

Esta guía explica cómo está construida una EPS, cómo calcula la asistencia,
qué relación tiene con el control de estabilidad (ESP) y cómo enfocar las
fallas más comunes, a partir de un curso de sistemas de dirección y de un
manual de direcciones asistidas citados al final.

Una dirección asistida es una dirección mecánica con un sistema de ayuda que
alivia el esfuerzo del conductor. En automóviles la base suele ser de
**piñón y cremallera**: el volante gira un piñón que desplaza una barra
dentada, y esta mueve las bieletas y las ruedas. Lo que cambia es la energía
de la ayuda: aceite a presión, una bomba eléctrica o un motor eléctrico.

## Hidráulica, electrohidráulica y eléctrica: comparación

| Aspecto | Hidráulica | Electrohidráulica | Eléctrica (EPS) |
|---|---|---|---|
| Fuente de energía | Bomba de paletas movida por correa desde el cigüeñal | Bomba movida por un motor eléctrico propio | Motor eléctrico sobre columna, piñón o cremallera |
| Fluido | Sí: depósito, mangueras, válvula rotativa y cilindro | Sí, pero sin correa ni conexión al motor térmico | No |
| Consumo | La bomba gira siempre que el motor está encendido | Solo cuando la unidad lo pide | Solo cuando hay que girar |
| Asistencia variable | Solo en versiones con convertidor electrohidráulico | Según ángulo de dirección y velocidad | Según par en el volante y velocidad, con funciones adicionales |
| Funciones extra | No | Limitadas | Retorno activo, amortiguación, modos de manejo, integración con el ESP |
| Límite de uso | Apta para vehículos pesados | Intermedia | Limitada por el peso sobre el eje delantero y la capacidad eléctrica |

El manual de direcciones asistidas da, para la bomba hidráulica convencional,
presiones de trabajo de **3,5 a 100 bar**, y para el grupo electrobomba una
válvula de sobrepresión tarada a **90 bar**. También describe una unión
mecánica de seguridad: si falla el circuito hidráulico, el rotor de la
válvula arrastra al piñón después de unos **7°** de giro, y la dirección
funciona como mecánica.

La EPS elimina todo ese circuito. El curso cita el Mini con EPAS, cuyo
fabricante anunciaba un ahorro de aproximadamente **0,1 litro cada 100 km**
y un botón Sport que endurecía la asistencia. La contrapartida es que no
sirve para cualquier vehículo: cuanto más peso y más neumático, más corriente
consume el motor y más se carga el sistema eléctrico. Para la dirección con
bomba, lea
[direcciones hidráulicas en sistemas oleohidráulicos](/posts/direcciones-hidraulicas-oleohidraulicas/).

## Dónde se monta el motor: columna, piñón, doble piñón y cremallera

<figure class="diagram">
<svg viewBox="0 0 760 440" role="img" aria-label="Esquema de una dirección asistida eléctrica: volante, columna con sensor de par y ángulo, piñón, cremallera y motor eléctrico con sinfín sobre un segundo piñón; la unidad de control recibe la señal de par y ángulo, la posición del rotor y los datos de la red CAN, y alimenta el motor con corriente PWM; las letras A a D marcan las cuatro ubicaciones posibles del motor" style="width:100%;height:auto;font-family:inherit">
<defs>
<marker id="eps-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#334155"/></marker>
</defs>
<rect x="0" y="0" width="760" height="440" rx="14" fill="#f8fafc"/>
<text x="380" y="32" text-anchor="middle" font-size="17" font-weight="700" fill="#0f172a">Dirección asistida eléctrica: par y señales</text>
<ellipse cx="120" cy="78" rx="62" ry="14" fill="none" stroke="#334155" stroke-width="4"/>
<text x="192" y="83" font-size="13" fill="#0f172a">Volante</text>
<line x1="120" y1="92" x2="120" y2="338" stroke="#334155" stroke-width="6"/>
<rect x="98" y="130" width="44" height="44" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="2.5"/>
<text x="150" y="140" font-size="13" font-weight="700" fill="#0f172a">Sensor de par y ángulo</text>
<text x="150" y="156" font-size="11" fill="#475569">(barra de torsión)</text>
<circle cx="120" cy="212" r="11" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/>
<text x="120" y="217" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">A</text>
<rect x="40" y="350" width="330" height="18" rx="4" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
<text x="200" y="363" text-anchor="middle" font-size="11" fill="#0f172a">Cremallera</text>
<circle cx="120" cy="350" r="13" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/>
<text x="120" y="355" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">B</text>
<rect x="230" y="232" width="96" height="48" rx="6" fill="#dcfce7" stroke="#15803d" stroke-width="2.5"/>
<text x="278" y="253" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Motor</text>
<text x="278" y="270" text-anchor="middle" font-size="11" fill="#0f172a">+ sinfín</text>
<line x1="278" y1="280" x2="278" y2="337" stroke="#15803d" stroke-width="5"/>
<circle cx="278" cy="350" r="13" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/>
<text x="278" y="355" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">C</text>
<circle cx="345" cy="359" r="11" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/>
<text x="345" y="364" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">D</text>
<path d="M142 166 H440 V200 H478" fill="none" stroke="#b45309" stroke-width="2" marker-end="url(#eps-arrow)"/>
<text x="300" y="160" font-size="11" fill="#b45309">par + ángulo</text>
<path d="M480 240 H328" fill="none" stroke="#15803d" stroke-width="2" marker-end="url(#eps-arrow)"/>
<text x="338" y="233" font-size="11" fill="#15803d">PWM (puente H)</text>
<path d="M326 268 H478" fill="none" stroke="#334155" stroke-width="1.5" stroke-dasharray="5 3" marker-end="url(#eps-arrow)"/>
<text x="338" y="285" font-size="11" fill="#475569">posición del rotor</text>
<rect x="480" y="170" width="220" height="92" rx="8" fill="#f1f5f9" stroke="#334155" stroke-width="2"/>
<text x="590" y="200" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Unidad de control EPS</text>
<text x="590" y="222" text-anchor="middle" font-size="12" fill="#0f172a">mapa: par del conductor</text>
<text x="590" y="239" text-anchor="middle" font-size="12" fill="#0f172a">× velocidad del vehículo</text>
<rect x="480" y="62" width="220" height="62" rx="8" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/>
<text x="590" y="84" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Red CAN</text>
<text x="590" y="101" text-anchor="middle" font-size="11" fill="#0f172a">velocidad · régimen del motor</text>
<text x="590" y="116" text-anchor="middle" font-size="11" fill="#0f172a">ESP/ABS · cuadro de instrumentos</text>
<line x1="590" y1="126" x2="590" y2="166" stroke="#0369a1" stroke-width="2" marker-start="url(#eps-arrow)" marker-end="url(#eps-arrow)"/>
<rect x="480" y="304" width="100" height="44" rx="6" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
<text x="530" y="322" text-anchor="middle" font-size="12" fill="#0f172a">Batería /</text>
<text x="530" y="338" text-anchor="middle" font-size="12" fill="#0f172a">alternador</text>
<line x1="530" y1="302" x2="530" y2="266" stroke="#334155" stroke-width="2" marker-end="url(#eps-arrow)"/>
<rect x="600" y="304" width="100" height="44" rx="6" fill="#fee2e2" stroke="#b91c1c" stroke-width="2"/>
<text x="650" y="322" text-anchor="middle" font-size="12" fill="#0f172a">Testigo en</text>
<text x="650" y="338" text-anchor="middle" font-size="12" fill="#0f172a">el tablero</text>
<line x1="650" y1="264" x2="650" y2="300" stroke="#334155" stroke-width="2" marker-end="url(#eps-arrow)"/>
<text x="30" y="402" font-size="12" fill="#0f172a">Ubicación del motor: A columna · B piñón · C doble piñón · D cremallera (motor coaxial)</text>
<text x="30" y="424" font-size="11" fill="#475569">Esquema propio, no a escala. Se dibuja el motor en la posición C; en A, B y D cambia el punto donde entrega el par.</text>
</svg>
<figcaption>Flujo de par y señales en una EPS. El sensor de la columna mide cuánto tuerce el conductor la barra de torsión; la unidad de control combina ese dato con la velocidad que llega por la red CAN y manda al motor una corriente proporcional a la ayuda calculada. Ilustración propia.</figcaption>
</figure>

El curso de referencia describe **tres arquitecturas mecánicas**, y el
manual de direcciones añade una cuarta variante, la de doble piñón:

- **Motor en la columna (A).** La más difundida y económica, típica de autos
  pequeños con poco peso sobre el eje delantero. El motor va en el
  habitáculo, lejos del calor, y mueve la columna con un sinfín y una corona.
  La columna y sus crucetas (cardanes) soportan todo el par de asistencia.
- **Motor sobre el piñón (B).** Al pie de la columna, a la entrada de la
  cremallera. Es la más sencilla de implantar, y la columna no recibe el par
  del motor, así que no hay que sobredimensionarla.
- **Doble piñón (C).** Un piñón de dirección recibe el par del conductor y
  lleva el sensor; otro, de accionamiento, recibe la asistencia del motor por
  un engranaje sinfín. Permite un motor más potente sin cargar la columna.
- **Motor en la cremallera (D).** Integrado en la cremallera. El curso lo
  asocia a vehículos de gama alta con más de una tonelada sobre el eje
  delantero.

## Componentes de la EPS

### Sensor de par (torque) de dirección

Es la pieza clave. Entre el eje de entrada (unido al volante) y el de salida
(unido al piñón) hay una **barra de torsión** debilitada en su centro.
Cuando el conductor hace fuerza y las ruedas se resisten, la barra se tuerce
un pequeño ángulo, proporcional al par aplicado, y el sensor mide ese
desfase.

El curso describe un captador **óptico** con dos discos ranurados, uno
solidario al volante y otro a la columna: sin esfuerzo, las ventanas
coinciden y pasa toda la luz; con esfuerzo, se desalinean y llega menos luz
al receptor. El manual de direcciones describe otra solución, en la que el
desfase mueve un anillo que gira un **potenciómetro**. Los sistemas actuales
suelen usar sensores magnéticos sin contacto, con el mismo principio.

Como de esta señal depende la seguridad, el curso indica que el transmisor
está **duplicado**: las dos señales se comparan de forma permanente y, si no
coinciden, la asistencia se suprime de inmediato.

### Sensor de ángulo de dirección

Informa cuánto y hacia qué lado está girado el volante. En el captador
óptico del curso, el mismo conjunto entrega par y ángulo; en otros vehículos
es una pieza aparte en la columna. Lo usan la EPS, para el retorno activo y
la amortiguación, y el ESP, para conocer la trayectoria que quiere el
conductor.

### Motor eléctrico y reductor

Un motor de corriente continua, con o sin escobillas, entrega su par a
través de un reductor (corona y sinfín, o un mecanismo de bolas en la
versión de cremallera). Un sensor de **posición del rotor** informa a la
unidad cómo gira el motor.

### Unidad de control y entradas

Recibe el par del conductor, el ángulo, la posición del motor y, por la red
CAN, la velocidad del vehículo, que normalmente calcula el ABS con los
sensores de rueda. El manual de direcciones menciona además el régimen del
motor, que indica si el alternador está cargando. Con un mapa de curvas
características, la unidad calcula el par de asistencia y lo convierte en
corriente mediante un **puente H** que conmuta la tensión por pulsos: una
modulación por ancho de pulso (PWM), el mismo principio que se usa para
mandar una electroválvula. También gestiona el autodiagnóstico y el modo de
emergencia. Para repasar estos captadores, vea
[sensores en vehículos modernos](/posts/sensores-en-vehiculos-modernos-tipos-funciones/).

## Cómo varía la asistencia con la velocidad

El curso resume las "leyes de control" de una EPS en cuatro funciones:

1. **Asistencia principal.** El par del motor se calcula a partir del par en
   el volante y de la velocidad. A baja velocidad la dirección está muy
   asistida, para facilitar las maniobras; a alta velocidad, mucho más firme,
   para mantener la trayectoria.
2. **Retorno activo.** Al soltar el volante a la salida de una curva, la EPS
   aplica un par de retorno que alinea las ruedas más rápido. Ese par depende
   del ángulo de giro y de la velocidad. La geometría del eje sigue haciendo
   su parte: el
   [avance del pivote](/posts/avance-del-pivote-en-la-direccion-del-vehiculo/)
   y la
   [inclinación del eje de dirección](/posts/inclinacion-del-eje-de-direccion-estabilidad-vehiculo/)
   son los que generan el autocentrado natural; la EPS lo complementa.
3. **Compensación de inercia.** El motor y su reductor añaden masa
   giratoria. Cuando el conductor gira rápido el volante (el curso cita
   maniobras de 0 a 20 grados para esquivar un obstáculo), la unidad adelanta
   corriente al motor según la velocidad del vehículo y la del propio motor.
4. **Amortiguación.** Evita que la asistencia se "embale". La unidad resta
   una corriente de amortiguación, tomada de un mapa, que aumenta con la
   velocidad de giro y la del vehículo.

Según el manual de direcciones, algunos sistemas de columna llegaban a
**desacoplar el motor** con un embrague a partir de cierta velocidad.

## Ejemplo numérico: cuánto par pone el conductor y cuánto el motor

Las fuentes no dan curvas de par ni datos de motor: este ejemplo usa
**valores supuestos**, solo para ilustrar las proporciones.

**Datos supuestos:** fuerza necesaria en la cremallera al girar detenido,
6000 N; en carretera, 1500 N. Radio primitivo del piñón, 8 mm. Reductor del
motor (posición B o C), 20:1 con 80 % de rendimiento; motor con 80 % de
rendimiento. Barra de torsión de 2 N·m por grado.

**1. Par total en el piñón.** Par = fuerza × radio.

- Estacionando: 6000 N × 0,008 m = **48 N·m**.
- En carretera: 1500 N × 0,008 m = **12 N·m**.

**2. Reparto según el mapa.** Supongamos que la unidad está programada para
que el conductor sienta unos 3 N·m al estacionar y unos 4 N·m en carretera.

- Estacionando: el motor aporta 48 − 3 = **45 N·m**, es decir, el 94 % del
  trabajo.
- En carretera: el motor aporta 12 − 4 = **8 N·m**, el 67 %. El volante pesa
  más aunque la fuerza total sea cuatro veces menor: es la asistencia
  variable en acción.

**3. Lo que ve el sensor.** Con 3 N·m, la barra se tuerce 3 ÷ 2 =
**1,5°**; con 4 N·m, **2°**. Ese pequeño ángulo es toda la información con
la que trabaja la unidad, y explica por qué un punto cero mal aprendido
cambia el comportamiento del volante.

**4. Par en el motor.** 45 N·m ÷ (20 × 0,8) = **2,8 N·m** en el eje del
motor.

**5. Potencia y corriente.** Si el conductor gira una vuelta por segundo
(2π rad/s), la potencia mecánica de asistencia es 45 × 6,28 ≈ **283 W**. Con
los dos rendimientos de 80 %, la potencia eléctrica es 283 ÷ 0,64 ≈
**442 W**, y a 13,5 V (motor en marcha) la corriente es 442 ÷ 13,5 ≈
**33 A**.

Esos 33 A ilustran la advertencia del curso: la ayuda eléctrica está
limitada por lo que puede entregar el
[sistema de carga y el alternador](/posts/sistema-de-carga-alternador-funcionamiento-inspeccion/),
y en un vehículo más pesado la corriente crece hasta hacer inviable la EPS.

**Comparación con la hidráulica.** Para los mismos 6000 N, un cilindro de
asistencia con un área neta de pistón supuesta de 7 cm² necesitaría
6000 ÷ 0,0007 m² ≈ 8,6 MPa, es decir, unos **86 bar**: dentro del rango de 3,5
a 100 bar que da el manual para las bombas de dirección. Puede convertir
presiones y pares entre unidades con el
[conversor de presión y torque](/herramientas/conversor-presion-torque/).

## Funciones relacionadas con el ESP

El control de estabilidad (ESP o ESC) compara la trayectoria que quiere el
conductor con la que sigue realmente el vehículo. Según el manual de servicio
de un ESP del grupo Volkswagen (SEAT) incluido en el curso, la trayectoria
teórica se calcula con el **ángulo de dirección** y la velocidad de las
ruedas, y la real con la velocidad de viraje (giro sobre el eje vertical), la
velocidad de las ruedas y la aceleración transversal. En ese sistema, la
señal que desencadena la intervención es la velocidad de viraje, con un
umbral mínimo de **4°/s**, y la falta de cualquiera de las señales desactiva
la función.

De ahí la relación con la dirección: si el sensor de ángulo no está
calibrado o su señal falla, el ESP no sabe hacia dónde quiere ir el
conductor y se desactiva, con su testigo encendido. Cuando interviene, en
**subviraje** (el auto "se va de frente" porque el eje delantero pierde
adherencia) frena con más intensidad la rueda trasera interior, y en
**sobreviraje** (la parte trasera se desliza) frena la delantera exterior.

El curso anticipaba la integración de la EPS con otros sistemas de
seguridad. Hoy, en muchos vehículos, el ESP o los asistentes de carril
pueden pedir por la red CAN un pequeño par en el volante que sugiere la
corrección; depende de cada modelo. Para los componentes del ESP, ABS y
control de tracción, consulte
[componentes esenciales del ESP, ABS y TCS](/posts/componentes-escenciales-del-eps-abs-tcs-vehiculos-modernos/).

## Síntomas y diagnóstico

| Síntoma | Causas probables | Qué revisar primero |
|---|---|---|
| Testigo de dirección encendido y volante duro | Señales del sensor de par discrepantes, falla del motor o de la unidad, asistencia cortada en modo de emergencia | Códigos de falla con escáner, conectores del sensor y del motor |
| Volante duro de forma intermitente | Tensión baja, masa o conector flojo, batería o alternador débiles | Tensión en reposo y con motor en marcha, masas, fusible de la EPS |
| Asistencia que disminuye tras muchas maniobras | Protección térmica del motor (reduce la ayuda para no sobrecalentarse) | Dejar enfriar; si es frecuente, revisar esfuerzo mecánico excesivo |
| Volante duro también con asistencia normal | Rótulas, bieletas o cremallera agarrotadas, neumáticos con poca presión | Girar con las ruedas en el aire, presión de neumáticos |
| El auto tira hacia un lado | Alineación, neumáticos desiguales, punto cero del sensor de par desplazado | Alineación y neumáticos antes que la electrónica; luego, valores reales del sensor de par en reposo |
| Volante descentrado o testigo del ESP tras alineación | Sensor de ángulo sin calibrar | Calibración del punto cero con el equipo de diagnóstico |
| Volante que no vuelve al centro o vuelve desigual | Retorno activo sin referencia de ángulo, geometría del eje alterada | Calibración del ángulo, avance y convergencia |
| Golpeteo o holgura al girar | Desgaste en el sinfín y la corona, crucetas de la columna | Holgura en la columna y en el reductor |

Un volante más pesado en carretera que en el estacionamiento es normal. Si el
volante vibra o "aletea" a cierta velocidad, el problema casi siempre está
en ruedas y suspensión, no en la EPS; vea
[por qué se mueve el volante del auto](/posts/por-que-se-mueve-volante-auto-causas-soluciones-del-aleteo-de-la-direccion/).

El diagnóstico empieza por leer la memoria de averías y los valores reales
(par en el volante, ángulo, corriente del motor y tensión) con un escáner;
para la lectura de códigos, vea
[el principio del OBD](/posts/principio-del-obd-como-funciona-el-diagnostico-a-bordo-vehiculos/).
Ojo con las fallas esporádicas: en el ESP de SEAT, por ejemplo, la unidad
pone un contador en 50 (componente) o 15 (red CAN) y lo descuenta en cada
arranque en que se superan 20 km/h sin repetir la falla. Al llegar a cero,
la borra, a veces antes de que el auto llegue al taller.

## Calibración e inicialización después de una reparación

Cambiar la columna, la cremallera, el motor, la unidad o el sensor de
ángulo, desconectar la batería en algunos modelos o una alineación que mueve
la posición recta del volante alteran las referencias de la unidad. En
términos generales, después suele requerirse:

- **Aprendizaje del punto cero del sensor de ángulo**, con las ruedas rectas
  y el volante centrado.
- En algunos sistemas, **aprendizaje de los topes de giro**, girando el
  volante de tope a tope.
- **Codificación o adaptación** de una unidad nueva a la versión del
  vehículo.

Se hacen con el equipo de diagnóstico y en las condiciones que fija el
fabricante. Como ejemplo, el manual del ESP de SEAT exige un "ajuste básico"
al cambiar un componente, no lo permite con tensión baja ni por encima de
20 km/h, e incluye la calibración a cero del transmisor de ángulo: la unidad
toma el valor actual como cero, así que un volante girado queda grabado como
"recto". Siga el procedimiento del manual de su vehículo.

## Errores comunes

- **Buscar el depósito de líquido** en un auto con EPS.
- **Cambiar la cremallera o la columna** sin leer antes los códigos ni medir
  la tensión de alimentación.
- **Diagnosticar con la batería descargada** o con un cargador inestable: la
  unidad puede registrar fallas de tensión que no existen en uso normal.
- **Alinear sin calibrar el sensor de ángulo**, o calibrarlo con las ruedas
  giradas.
- **Culpar a la EPS de un tirón lateral** sin revisar alineación y
  neumáticos.
- **Hacer soldadura eléctrica o arrancar con cables** sin proteger la
  electrónica; los picos de tensión pueden dañar la unidad.
- **Mantener el volante a tope** durante mucho tiempo, que exige corriente
  máxima al motor y activa la protección térmica.

## Para seguir leyendo

Para comparar con los sistemas de bomba y cilindro, empiece por
[direcciones hidráulicas en sistemas oleohidráulicos](/posts/direcciones-hidraulicas-oleohidraulicas/).
La geometría que da el autocentrado está en
[avance del pivote](/posts/avance-del-pivote-en-la-direccion-del-vehiculo/),
y el ESP que comparte el sensor de ángulo, en
[componentes esenciales del ESP, ABS y TCS](/posts/componentes-escenciales-del-eps-abs-tcs-vehiculos-modernos/).

**Fuentes:** curso de dirección asistida eléctricamente y sistema ESP
publicado en
[Mecánico Automotriz](https://www.mecanicoautomotriz.org/992-manual-funcionamiento-direccion-asistida-electricamente-sistema-esp)
(leyes de control, arquitecturas, sensor óptico de par, ejemplo del Mini y
manual de ESP de SEAT) y manual de direcciones asistidas hidráulica y
eléctrica publicado en
[Mecánico Automotriz](https://www.mecanicoautomotriz.org/1571-manual-direccion-asistida-hidraulica-electrica-componentes-mecanismo)
(presiones hidráulicas, doble piñón y sensor de potenciómetro). El curso
llama a la PWM "modulación de amplitud" y, en una de sus diapositivas,
invierte qué eje desliza en subviraje y sobreviraje; aquí se usa la
definición correcta, que coincide con el manual de SEAT. El ejemplo numérico
usa valores supuestos. Valores referenciales; prevalece el manual de servicio
del vehículo.
