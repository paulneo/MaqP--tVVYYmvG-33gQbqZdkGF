---
title: "Sensor MAP: qué mide, voltajes, síntomas de falla y cómo probarlo"
published: 2026-12-08
draft: false
featured: false
description: "Sensor MAP: qué mide, sus 3 cables y el voltaje de referencia de 5 V, voltajes en contacto, ralentí y aceleración, síntomas y prueba con bomba de vacío."
category: mecanica-automotriz
formato: guia
nivel: intermedio
tags:
  - "sensor-map"
  - "inyeccion-electronica"
  - "presion-absoluta"
  - "diagnostico-obd"
  - "mecanica-automotriz"
image: https://res.cloudinary.com/vadks4nc/image/upload/f_auto,q_auto/mundo-ingenieria/inyeccion-electronica/sensor-map-funcionamiento-voltaje-sintomas-diagnostico
author: redaccion-tecnica
reviewedBy: redaccion-tecnica
aiAssisted: true
faq:
  - q: "¿Qué diferencia hay entre vacío y presión absoluta en el sensor MAP?"
    a: "La presión absoluta se cuenta desde el vacío perfecto, que vale cero; el vacío que marca un vacuómetro se cuenta hacia abajo desde la presión atmosférica del lugar. Por eso son dos caras de la misma medida: presión absoluta del múltiple = presión atmosférica − vacío. El sensor MAP trabaja con la primera, y así la PCM recibe un dato que no cambia según el clima o la altura del taller."
  - q: "¿Cuál es el rango de voltaje normal del sensor MAP?"
    a: "En un sensor analógico de motor atmosférico la señal útil suele ir de poco más de 1 V con mucho vacío a unos 3,5–4 V sin vacío, según la curva de cada fabricante. En la curva del curso que usamos de base son unos 1,2 V a 20 kPa y unos 3,6 V a 100 kPa. Una lectura fija de 0 V o de 5 V no es un valor de trabajo: indica un problema de circuito."
  - q: "¿Se puede manejar con el sensor MAP desconectado?"
    a: "El motor suele arrancar y moverse, porque la PCM detecta la falla, enciende el testigo Check Engine y sustituye la presión por un valor de emergencia calculado con la posición de la mariposa y las rpm. Pero la mezcla y el avance dejan de ajustarse a la carga real: el consumo sube, puede haber humo negro o cascabeleo y el motor pierde respuesta. Sirve para llegar al taller, no como solución."
  - q: "¿El sensor MAP y el sensor barométrico son lo mismo?"
    a: "Usan el mismo principio, un chip de silicio que se flexiona con la presión, pero miden cosas distintas. El MAP lee la presión dentro del múltiple de admisión, que cambia con cada movimiento del acelerador; el barométrico lee la presión del aire exterior, que solo cambia con la altitud y el clima. En muchos vehículos el barométrico va dentro de la PCM y otros toman la lectura barométrica del propio MAP al dar contacto."
  - q: "¿Por qué el mismo motor da otro voltaje MAP en la Ciudad de México que en la costa?"
    a: "Porque a 2.240 m la presión atmosférica ronda los 77 kPa, contra unos 101 kPa al nivel del mar. Con llave en contacto y motor apagado el MAP lee esa presión exterior, así que su voltaje sale más bajo en la altura. No es una falla: lo que hay que comparar es la lectura del MAP con la presión barométrica del lugar."
sources:
  - title: "Curso de sensores MAP: descripción, funcionamiento y diagnóstico — Mecánico Automotriz"
    url: "https://www.mecanicoautomotriz.org/952-curso-sensores-map-descripcion"
related:
  - sensores-senales-sistema-de-control-electronico-motor
  - pruebas-sensores-inyeccion-electronica-gasolina-multimetro
  - sensor-tps-funcionamiento-voltaje-sintomas-diagnostico
---

El **sensor MAP** (del inglés *Manifold Absolute Pressure*, presión absoluta
del múltiple) le dice a la computadora del motor cuánta presión hay dentro del
múltiple de admisión. Con ese dato, las rpm y la temperatura del aire, la PCM
calcula cuánto combustible inyectar y cuándo saltar la chispa. Cuando el sensor
MAP falla, o simplemente le llega una manguera rota, el motor puede quedar rico,
pobre, con cascabeleo o sin fuerza.

La base es el curso de sensores MAP de Beto Booster (encendidoelectronico.com)
publicado en Mecánico Automotriz: de ahí salen las curvas, la tabla de prueba
con vacío y el diagrama de la Jeep que usamos más abajo.

## Qué es el sensor MAP y qué mide

Según el curso, dentro del sensor MAP hay un **chip de silicio** (la fuente
lo llama "silicón") montado sobre una cámara de referencia. Una cara del chip
ve un **vacío perfecto**; la otra, la presión del múltiple. El chip se
flexiona con la diferencia, cambia la resistencia adherida a él y el sensor
convierte ese cambio en una señal de voltaje que la PCM interpreta como presión.

Va montado sobre el múltiple o en la carrocería, unido al múltiple por una
manguerita de caucho. En el corte del sensor que muestra la fuente se ve además
un **filtro** en la toma de presión.

### Vacío o presión absoluta: no es lo mismo

El vacuómetro marca cuánto está la presión del múltiple **por debajo** de la
atmosférica; el sensor MAP mide desde el vacío perfecto, que vale cero:

**Presión absoluta del múltiple = presión atmosférica − vacío**

La curva del curso trae las dos escalas juntas. Al nivel del mar (760 mmHg,
unos 101,3 kPa):

| Presión absoluta | Vacío en mmHg | Vacío en inHg | Situación típica |
|---|---|---|---|
| 0 kPa | 760 | 29,9 | Vacío perfecto (referencia del chip) |
| 20 kPa | 610 | 24,0 | Ralentí |
| 60 kPa | 310 | 12,2 | Carga media |
| 100 kPa | 10 | 0,4 | Aceleración total |

Cuanto más se abre la mariposa, más se acerca la presión a la atmosférica;
por eso el curso la relaciona **directamente con la carga del motor**.

## Tipos de sensor MAP: analógico y de frecuencia

- **Analógico (voltaje variable).** El que describe el curso y el más común:
  un voltaje de corriente continua que sube con la presión. Se mide en V CC o
  con el escáner.
- **De frecuencia (digital).** Usado sobre todo por Ford en modelos anteriores:
  una onda cuadrada cuya frecuencia sube con la presión. En voltaje el
  multímetro solo muestra un promedio sin sentido; use la función Hz o un
  osciloscopio y la tabla del fabricante.
- **MAP de turbo.** Analógico, pero con escala por encima de la atmosférica.

Para ubicar el MAP entre los demás sensores, vea
[sensores y señales del control electrónico del motor](/posts/sensores-senales-sistema-de-control-electronico-motor/).

## Los 3 cables del sensor MAP y el voltaje de referencia de 5 V

El diagrama del circuito que muestra el curso tiene tres cables entre el
sensor y la PCM:

1. **Voltaje de referencia de 5 V.** La fuente indica que la PCM debe
   suministrar **aproximadamente 5 V** para que el sensor funcione.
2. **Señal MAP.** El voltaje que el sensor devuelve. Dentro de la PCM, esta
   línea está unida a los 5 V por una resistencia (R en el diagrama).
3. **Masa.** El curso aclara que el sensor recibe una masa constante
   **controlada por la PCM**, no un tornillo a la carrocería.

Esa resistencia interna explica un dato del curso muy útil en el diagnóstico:
**si el sensor se desconecta, la PCM lee 5 V en la terminal de la señal**. Un
5 V fijo en el escáner apunta primero a conector o cableado, no al chip.

El curso muestra el diagrama de una **Jeep Grand Cherokee 4.0L del año
2000**, con el MAP al costado del cuerpo de aceleración: pin 1 **naranja
(ORG)**, pin 2 **verde oscuro/naranja (DK GRN/ORG)** y pin 3 **negro/azul
claro (BLK/LT BLU)**. El naranja se une en el empalme S105 con el TPS y los
sensores de cigüeñal y árbol de levas; el negro/azul claro es común a esos y a
los de presión de aceite y temperatura del refrigerante. Por esa distribución,
el naranja es la alimentación de 5 V compartida, el negro/azul claro la masa
de sensores y el verde oscuro/naranja, exclusivo del MAP, la señal; confírmelo
midiendo. Si otro sensor de esa alimentación entra en corto, el MAP se queda
sin referencia y parecerá dañado. El
[sensor TPS](/posts/sensor-tps-funcionamiento-voltaje-sintomas-diagnostico/)
usa el mismo esquema de tres cables.

<figure class="diagram">
<svg viewBox="0 0 760 460" role="img" aria-label="A la izquierda, circuito del sensor MAP: la PCM entrega 5 voltios de referencia, recibe la señal por una línea unida a los 5 voltios mediante una resistencia interna y da la masa; el sensor tiene un chip de silicio sobre una cámara de vacío y una toma conectada al múltiple de admisión. A la derecha, una gráfica de la curva del curso: la señal sube de 1,2 voltios a 20 kilopascales en ralentí a 2,4 voltios a 60 kilopascales y 3,6 voltios a 100 kilopascales; con el sensor desconectado la PCM lee 5 voltios" style="width:100%;height:auto;font-family:inherit">
<rect x="0" y="0" width="760" height="460" rx="14" fill="#f8fafc"/>
<text x="380" y="32" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">Circuito del sensor MAP y su curva de voltaje (esquema)</text>
<rect x="40" y="70" width="110" height="230" rx="10" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/>
<text x="95" y="94" text-anchor="middle" font-size="15" font-weight="700" fill="#0f172a">PCM</text>
<text x="60" y="116" font-size="11" fill="#334155">5 V</text>
<line x1="85" y1="125" x2="150" y2="125" stroke="#b91c1c" stroke-width="2.5"/>
<line x1="120" y1="125" x2="120" y2="138" stroke="#334155" stroke-width="2"/>
<polyline points="120,138 128,143 112,150 128,157 112,164 120,169" fill="none" stroke="#334155" stroke-width="2"/>
<line x1="120" y1="169" x2="120" y2="185" stroke="#334155" stroke-width="2"/>
<text x="100" y="158" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">R</text>
<line x1="70" y1="185" x2="150" y2="185" stroke="#0369a1" stroke-width="2.5"/>
<text x="56" y="205" font-size="10" fill="#334155">a la CPU</text>
<line x1="85" y1="245" x2="150" y2="245" stroke="#334155" stroke-width="2.5"/>
<line x1="85" y1="245" x2="85" y2="270" stroke="#334155" stroke-width="2"/>
<line x1="73" y1="270" x2="97" y2="270" stroke="#334155" stroke-width="2"/>
<line x1="77" y1="276" x2="93" y2="276" stroke="#334155" stroke-width="2"/>
<line x1="81" y1="282" x2="89" y2="282" stroke="#334155" stroke-width="2"/>
<line x1="150" y1="125" x2="250" y2="125" stroke="#b91c1c" stroke-width="2.5"/>
<line x1="150" y1="185" x2="250" y2="185" stroke="#0369a1" stroke-width="2.5"/>
<line x1="150" y1="245" x2="250" y2="245" stroke="#334155" stroke-width="2.5"/>
<text x="200" y="117" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">5 V ref</text>
<text x="200" y="177" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">señal</text>
<text x="200" y="237" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">masa</text>
<rect x="250" y="80" width="120" height="200" rx="10" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
<text x="310" y="104" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Sensor MAP</text>
<rect x="270" y="170" width="80" height="70" rx="6" fill="#ffffff" stroke="#b45309" stroke-width="1.5"/>
<text x="310" y="188" text-anchor="middle" font-size="10" fill="#334155">cámara de</text>
<text x="310" y="201" text-anchor="middle" font-size="10" fill="#334155">vacío</text>
<path d="M296 240 V222 Q310 206 324 222 V240" fill="#fde68a" stroke="#b45309" stroke-width="2"/>
<text x="310" y="132" text-anchor="middle" font-size="10" fill="#334155">chip de silicio</text>
<text x="310" y="146" text-anchor="middle" font-size="10" fill="#334155">(se flexiona)</text>
<rect x="302" y="280" width="16" height="45" fill="#cbd5e1" stroke="#334155" stroke-width="1.5"/>
<path d="M304 300 L304 290 L310 284 L316 290 L316 300" fill="none" stroke="#0369a1" stroke-width="2"/>
<rect x="225" y="330" width="170" height="50" rx="8" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
<text x="310" y="351" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Múltiple de admisión</text>
<text x="310" y="368" text-anchor="middle" font-size="11" fill="#334155">presión que se mide</text>
<text x="590" y="64" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Señal frente a presión (curva del curso)</text>
<line x1="460" y1="340" x2="725" y2="340" stroke="#334155" stroke-width="2"/>
<line x1="460" y1="340" x2="460" y2="80" stroke="#334155" stroke-width="2"/>
<text x="450" y="344" text-anchor="end" font-size="11" fill="#334155">0</text>
<text x="450" y="294" text-anchor="end" font-size="11" fill="#334155">1</text>
<text x="450" y="244" text-anchor="end" font-size="11" fill="#334155">2</text>
<text x="450" y="194" text-anchor="end" font-size="11" fill="#334155">3</text>
<text x="450" y="144" text-anchor="end" font-size="11" fill="#334155">4</text>
<text x="450" y="94" text-anchor="end" font-size="11" fill="#334155">5</text>
<text x="436" y="210" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">V</text>
<line x1="456" y1="290" x2="464" y2="290" stroke="#334155" stroke-width="1.5"/>
<line x1="456" y1="240" x2="464" y2="240" stroke="#334155" stroke-width="1.5"/>
<line x1="456" y1="190" x2="464" y2="190" stroke="#334155" stroke-width="1.5"/>
<line x1="456" y1="140" x2="464" y2="140" stroke="#334155" stroke-width="1.5"/>
<line x1="456" y1="90" x2="464" y2="90" stroke="#334155" stroke-width="1.5"/>
<line x1="460" y1="90" x2="720" y2="90" stroke="#b91c1c" stroke-width="1.5" stroke-dasharray="6 4"/>
<text x="716" y="106" text-anchor="end" font-size="10" fill="#b91c1c">sensor desconectado: 5 V</text>
<line x1="504" y1="280" x2="680" y2="160" stroke="#0369a1" stroke-width="3"/>
<circle cx="504" cy="280" r="5" fill="#0369a1"/>
<circle cx="592" cy="220" r="5" fill="#0369a1"/>
<circle cx="680" cy="160" r="5" fill="#0369a1"/>
<text x="512" y="302" font-size="11" fill="#0f172a">ralentí ≈ 1,2 V</text>
<text x="600" y="242" font-size="11" fill="#0f172a">≈ 2,4 V</text>
<text x="672" y="146" text-anchor="end" font-size="11" fill="#0f172a">a fondo / KOEO ≈ 3,6 V</text>
<line x1="504" y1="336" x2="504" y2="344" stroke="#334155" stroke-width="1.5"/>
<line x1="592" y1="336" x2="592" y2="344" stroke="#334155" stroke-width="1.5"/>
<line x1="680" y1="336" x2="680" y2="344" stroke="#334155" stroke-width="1.5"/>
<text x="460" y="357" text-anchor="middle" font-size="11" fill="#334155">0</text>
<text x="504" y="357" text-anchor="middle" font-size="11" fill="#334155">20</text>
<text x="592" y="357" text-anchor="middle" font-size="11" fill="#334155">60</text>
<text x="680" y="357" text-anchor="middle" font-size="11" fill="#334155">100</text>
<text x="504" y="372" text-anchor="middle" font-size="10" fill="#64748b">24,0 inHg</text>
<text x="592" y="372" text-anchor="middle" font-size="10" fill="#64748b">12,2 inHg</text>
<text x="680" y="372" text-anchor="middle" font-size="10" fill="#64748b">0,4 inHg</text>
<text x="590" y="390" text-anchor="middle" font-size="11" fill="#334155">presión absoluta (kPa) · vacío al nivel del mar (inHg)</text>
<rect x="30" y="406" width="700" height="40" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
<text x="380" y="431" text-anchor="middle" font-size="12" fill="#0f172a">Más presión (menos vacío) = más voltaje. Pendiente del ejemplo ≈ 0,03 V por kPa (≈ 0,1 V por inHg)</text>
</svg>
<figcaption>Circuito de tres cables del sensor MAP y curva de voltaje del curso de referencia, con valores aproximados leídos de su gráfica para un sensor de motor atmosférico al nivel del mar. Ilustración propia, no a escala; cada fabricante tiene su propia curva.</figcaption>
</figure>

## Voltaje del sensor MAP: llave en contacto, ralentí y aceleración

El curso resume el comportamiento en dos frases: la señal llega a su **nivel
más alto** cuando la presión del múltiple es máxima, es decir, con **llave en
contacto y motor apagado** o en un **acelerón súbito**; y llega a su **nivel
más bajo** en **desaceleración con la mariposa cerrada**, cuando el vacío es
máximo. Leyendo su curva para un motor atmosférico al nivel del mar:

| Condición | Presión absoluta | Señal aproximada |
|---|---|---|
| Llave en contacto, motor apagado (KOEO) | ≈ 100 kPa (atmosférica) | ≈ 3,6 V |
| Ralentí | ≈ 20 kPa | ≈ 1,2 V |
| Carga media | ≈ 60 kPa | ≈ 2,4 V |
| Acelerador a fondo (WOT) | Cerca de la atmosférica | ≈ 3,6 V |
| Desaceleración, mariposa cerrada | La más baja | La más baja de todas |
| Sensor desconectado | — | 5 V (lectura de la PCM) |

Los tres puntos caen sobre una recta de unos **0,03 V por kPa**, la misma
pendiente de la tabla de prueba con vacío del curso. La tabla de otro curso que
recogimos en nuestras
[pruebas de sensores EFI con multímetro](/posts/pruebas-sensores-inyeccion-electronica-gasolina-multimetro/)
arranca más abajo, en 2,8–3,0 V sin vacío, pero cae casi al mismo ritmo, unos
0,1 V por pulgada de mercurio: **cada sensor tiene su propio punto de
partida**.

### Rango de voltaje y el caso del MAP de turbo

En las curvas del curso la señal útil se mueve aproximadamente entre 0,5 V y
4,6 V. El diseño evita llegar a 0 V o a 5 V justamente para que la PCM
distinga una presión extrema de un cable cortado.

El **sensor de presión del turbocargador**, según el curso, opera igual que el
MAP pero sigue subiendo con la sobrealimentación (*boost*). Su curva va de unos
**0,5 V a 13 kPa** (100 mmHg absolutos) a unos **4,6 V a 200 kPa** (1.500 mmHg,
59,1 inHg absolutos), con unos **2,6 V a 100 kPa**. Con el motor apagado al
nivel del mar, un MAP de turbo marca cerca de 2,6 V y uno atmosférico cerca de
3,6 V: no son intercambiables aunque el conector sea igual. Vea
[cómo funciona el turbocompresor](/posts/como-funciona-el-turbocompresor-potencia-y-eficiencia/).

### Sensor MAP con voltaje alto: causas

Una señal más alta de lo esperado significa que la PCM "ve" más presión, y por
lo tanto más carga, de la real. Enriquece la mezcla y atrasa el encendido.

- **Fija en 5 V:** sensor desconectado, señal abierta o masa abierta. El dato
  del curso (5 V con el sensor desconectado) es la pista.
- **Alta en ralentí pero normal con llave en contacto:** poco vacío real.
  Manguera rota, floja o doblada, entrada de aire falso, o un problema
  mecánico del motor (válvulas, sincronización o escape restringido).
- **Alta en todo el rango:** sensor descalibrado; confírmelo con la bomba de
  vacío.

### Sensor MAP con voltaje bajo: causas

Una señal baja hace creer a la PCM que el motor va con poca carga: empobrece
y adelanta el encendido, lo que puede causar cascabeleo y falta de fuerza.

- **Cercana a 0 V:** falta de referencia de 5 V, señal en corto a masa o una
  alimentación compartida llevada a cero por otro sensor, como en el ejemplo
  de la Jeep.
- **Baja con llave en contacto:** antes de culpar al sensor, compare con la
  presión barométrica del lugar; en la altura es normal que salga menor.
- **No sube al acelerar a fondo:** toma o filtro del sensor obstruidos, o chip
  que ya no responde.

## Síntomas de un sensor MAP dañado

El curso advierte que el MAP causa problemas muy variados porque interviene
en la inyección y en el encendido:

- Consumo alto de combustible y humo negro (lectura alta).
- Ralentí inestable o motor que se apaga al soltar el acelerador.
- Titubeo o "jaloneo" al acelerar.
- Cascabeleo con carga (lectura baja, encendido demasiado adelantado).
- Falta de potencia y respuesta lenta.
- Testigo Check Engine encendido. En OBD II, el grupo **P0105 a P0109** cubre
  en términos generales el circuito MAP/barométrico: falla de circuito, rango
  o desempeño, entrada baja, entrada alta e intermitencia. La redacción exacta
  varía por fabricante, así que confírmela con el escáner y el manual.

## Diagnóstico del sensor MAP con multímetro y bomba de vacío

### 1. Inspección visual

El curso pide revisar el sensor, el conector y la manguerita: sin roturas,
quemaduras ni obstrucciones, sin dobleces y bien ajustada al puerto de vacío.
Si el sensor va montado en la carrocería, recorra la manguera completa.

### 2. Referencia y masa

Con llave en contacto, mida por detrás del conector, sin perforar cables,
entre referencia y masa: debe rondar los 5 V que indica la fuente. La masa del
sensor debe quedar prácticamente al potencial del negativo de la batería. La
técnica está en
[voltaje del terminal del sensor](/posts/voltaje-terminal-sensor-sistema-control-electronico-motor/).

### 3. Señal en el vehículo

Mida la señal con llave en contacto, en ralentí y con un acelerón corto. Debe
bajar al arrancar, subir de golpe con el acelerón y caer por debajo del
ralentí al soltar el pedal, tal como describe el curso.

### 4. Prueba con bomba de vacío

El curso verifica la calibración aplicando vacío y midiendo **caídas** de
voltaje, no voltajes absolutos. Con la bomba de vacío manual conectada a la
toma del sensor y la señal medida con llave en contacto:

| Vacío aplicado | En mmHg | En inHg | Caída de voltaje esperada |
|---|---|---|---|
| 13,3 kPa | 100 | 3,94 | 0,3 – 0,5 V |
| 26,7 kPa | 200 | 7,87 | 0,7 – 0,9 V |
| 40,0 kPa | 300 | 11,81 | 1,1 – 1,3 V |
| 53,3 kPa | 400 | 15,75 | 1,5 – 1,7 V |
| 66,7 kPa | 500 | 19,69 | 1,9 – 2,1 V |

Dos aclaraciones. La tabla original escribe **53,5 kPa** para 400 mmHg, que
equivalen a 53,3 kPa. Y el texto del curso dice que la caída es "el voltaje de
la señal menos el voltaje de suministro", lo que daría un número negativo sin
relación con la presión; lo correcto es **caída = señal sin vacío − señal con
vacío**.

### 5. Si el sensor está bien pero la señal no llega

Según el curso, el siguiente paso es el **diagrama eléctrico** del vehículo,
como el de la Jeep, con colores, empalmes y sensores que comparten alimentación.

## Ejemplo práctico: de voltaje a kPa y a pulgadas de vacío

Con la recta del curso, **V ≈ 0,6 + 0,03 × P** (P en kPa absolutos), se
despeja **P ≈ (V − 0,6) ÷ 0,03**.

**Caso 1, lectura en ralentí de 1,35 V.**

- Presión absoluta: (1,35 − 0,6) ÷ 0,03 = **25 kPa**.
- Al nivel del mar (101,3 kPa): vacío = 101,3 − 25 = 76,3 kPa.
  En pulgadas de mercurio: 76,3 × 0,2953 ≈ **22,5 inHg** (unos 572 mmHg).
- En la Ciudad de México, a 2.240 m, la atmósfera estándar da unos 77 kPa:
  vacío = 77 − 25 = 52 kPa ≈ **15,4 inHg**.

El sensor dice lo mismo en ambos lugares; el vacuómetro marca unas 7 inHg
menos en la altura, y eso no indica un motor cansado.

**Caso 2, voltaje esperado con llave en contacto.** Al nivel del mar:
0,6 + 0,03 × 101,3 ≈ **3,64 V**. En la Ciudad de México:
0,6 + 0,03 × 77 ≈ **2,91 V**.

**Caso 3, prueba con bomba en la Ciudad de México.** El sensor marca 2,90 V
sin vacío. Se aplican 400 mmHg (53,3 kPa); según la tabla, la caída debe ser
de 1,5 a 1,7 V, así que la lectura correcta queda entre **1,20 y 1,40 V**. Si
marca 1,95 V, la caída es de solo 0,95 V: el sensor está descalibrado. A esa
altura la bomba no puede aplicar más vacío que la presión atmosférica del
lugar, unos 77 kPa (580 mmHg).

Para pasar kPa a psi o bar, use el
[conversor de presión y torque](/herramientas/conversor-presion-torque/).

## Tabla de diagnóstico: lectura y causa probable

| Lectura | Causa probable | Qué hacer |
|---|---|---|
| Señal fija en 5 V | Sensor desconectado, señal o masa abiertas | Conector, continuidad de señal y masa |
| Señal en 0 V | Sin referencia, señal a masa, corto en otro sensor de la misma alimentación | Medir los 5 V; desconectar uno a uno los sensores que la comparten |
| KOEO bien, ralentí alto | Fuga de vacío, manguera dañada, poco vacío del motor | Manguera, juntas, vacuómetro |
| No cambia al acelerar | Toma o filtro tapados, chip dañado | Toma de presión, prueba con bomba |
| Caída fuera de la tabla | Sensor descalibrado | Reemplazar el sensor |
| KOEO no coincide con la barométrica | Desplazamiento del sensor | Comparar MAP y BARO en el escáner |
| Señal errática | Falso contacto, cable dañado | Mover el arnés mientras se mide |

## El sensor MAP en el cálculo de inyección y encendido

En los sistemas de densidad-velocidad (*speed-density*), la PCM calcula el
aire con la presión del MAP, las rpm y la temperatura del aire. Con mucho vacío
el cilindro se llena poco: la PCM acorta el pulso del inyector y adelanta el
encendido. Con presión alta, más combustible y menos avance para evitar la
detonación. Por eso un error del MAP descuadra mezcla y encendido a la vez, y
la [sonda lambda](/posts/sonda-lambda-sensor-oxigeno-tipos-funcionamiento-diagnostico/)
muestra mezcla rica o pobre aunque funcione bien.

El **sensor barométrico** compensa la altitud midiendo el aire exterior. Según
el curso, casi siempre va **dentro de la PCM**, y si se daña hay que reemplazar
la PCM completa.

## Errores comunes

- **Comparar voltajes absolutos de otro sensor u otra altura.** La tabla de
  caídas existe justamente para no depender del punto de partida.
- **Aplicar la fórmula del curso al pie de la letra** (señal menos suministro).
  La caída se mide contra la propia señal sin vacío.
- **Leer al revés la gráfica.** El recuadro de la curva del curso dice que el
  voltaje "disminuye" al aumentar la presión, pero su propia gráfica y su texto
  muestran lo contrario: más presión, más voltaje.
- **Instalar un MAP de turbo en un motor atmosférico, o al revés.** Las
  curvas son distintas aunque el conector encaje.
- **Ignorar la alimentación compartida.** Un TPS o un sensor de cigüeñal en
  corto puede dejar al MAP sin sus 5 V.

## Para seguir leyendo

Para el panorama general, lea
[sensores en vehículos modernos](/posts/sensores-en-vehiculos-modernos-tipos-funciones/);
para seguir con las pruebas de banco, las
[pruebas de sensores EFI con multímetro](/posts/pruebas-sensores-inyeccion-electronica-gasolina-multimetro/),
y para el sensor vecino del cuerpo de aceleración, el
[sensor TPS](/posts/sensor-tps-funcionamiento-voltaje-sintomas-diagnostico/).

**Fuentes:** curso de sensores MAP de Beto Booster (encendidoelectronico.com),
publicado en
[Mecánico Automotriz](https://www.mecanicoautomotriz.org/952-curso-sensores-map-descripcion).
De ese curso salen las curvas de voltaje (leídas de sus gráficas, valores
aproximados), el circuito de tres cables, la tabla de caídas con bomba de vacío
(corregida en 400 mmHg), el diagrama de la Jeep Grand Cherokee 4.0L 2000 y la
ubicación del sensor barométrico. Las conversiones, la presión por altitud, la
ecuación de la recta, el sensor de frecuencia y los códigos OBD son criterio
general. Valores referenciales; prevalece el manual de servicio del vehículo.
