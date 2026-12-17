---
title: "Sensor ECT (temperatura del refrigerante): valores, prueba y fallas"
published: 2026-12-18
draft: false
featured: false
description: "Sensor ECT (temperatura del refrigerante): para qué sirve, ubicación, tabla de resistencia y voltaje, cómo probarlo con multímetro y síntomas de falla."
category: mecanica-automotriz
formato: guia
nivel: intermedio
tags:
  - "sensor-ect"
  - "sensor-de-temperatura"
  - "inyeccion-electronica"
  - "diagnostico-automotriz"
  - "mecanica-automotriz"
image: https://res.cloudinary.com/vadks4nc/image/upload/f_auto,q_auto/mundo-ingenieria/inyeccion-electronica/sensor-ect-temperatura-refrigerante-valores-prueba
author: redaccion-tecnica
reviewedBy: redaccion-tecnica
aiAssisted: true
faq:
  - q: "¿Se puede manejar con el sensor ECT desconectado?"
    a: "Solo para llegar al taller, y con cuidado. Al desconectarlo, la computadora ve un circuito abierto, registra un código y en muchos vehículos pasa a un valor de respaldo y enciende el ventilador para proteger el motor. Aun así, la mezcla y el avance dejan de corresponder a la temperatura real: el consumo sube, el arranque se complica y, si el ventilador no entra, el motor puede recalentarse sin que la computadora lo note."
  - q: "¿El sensor ECT y el sensor CTS son lo mismo?"
    a: "Sí. ECT viene de Engine Coolant Temperature y CTS de Coolant Temperature Sensor; algunos manuales lo llaman sensor de temperatura del agua o del anticongelante. Es el mismo termistor que informa a la computadora. Lo que sí es distinto es el bulbo o sensor del indicador del tablero, que en muchos motores es una pieza aparte."
  - q: "¿Cada cuánto se cambia el sensor de temperatura del motor?"
    a: "No tiene un intervalo de cambio fijo; se reemplaza cuando falla una prueba. Lo que acorta su vida es el refrigerante viejo o la mezcla con agua de la llave, que corroe la punta, y los conectores sulfatados. Revisarlo con el escáner en cada servicio del sistema de enfriamiento es suficiente."
  - q: "¿Un sensor ECT dañado puede hacer que el motor se caliente?"
    a: "Sí, de dos maneras. Si informa una temperatura más baja que la real, la computadora puede no encender el electroventilador a tiempo. Y como enriquece la mezcla y altera el avance, el motor trabaja fuera de punto. La fuente de referencia advierte que una lectura falsa de unos 11 a 17 °C por debajo de la real puede terminar en sobrecalentamiento y daño a la culata."
  - q: "¿Qué pasa si instalo un sensor ECT de otro modelo que entra en la misma rosca?"
    a: "Puede encajar y aun así medir mal. Dos sensores con la misma rosca y el mismo conector pueden tener curvas de resistencia distintas, y la computadora interpreta la temperatura con la curva para la que fue programada. Compre por número de parte o por número de serie del vehículo (VIN) y compare la resistencia del repuesto con la especificación antes de instalarlo."
sources:
  - title: "Curso de sensores de temperatura — Mecánico Automotriz"
    url: "https://www.mecanicoautomotriz.org/951-curso-sensores-de-temperatura"
  - title: "Curso de sensores: temperatura del motor, vibración, luces, ABS y arranque — Mecánico Automotriz"
    url: "https://www.mecanicoautomotriz.org/4091-curso-sensores-temperatura-motor-vibracion-luces-abs-arranque"
related:
  - termostato-del-motor-funcionamiento-temperatura-fallas-prueba
  - pruebas-sensores-inyeccion-electronica-gasolina-multimetro
  - sistema-de-refrigeracion-motor-componentes-refrigerante-fallas
---

El sensor ECT (temperatura del refrigerante del motor, del inglés *Engine
Coolant Temperature*) le dice a la computadora qué tan caliente está el
motor. Con ese dato decide cuánta gasolina inyectar, cuánto avance dar al
encendido, a qué velocidad mantener el ralentí y cuándo encender el
ventilador. Es una pieza barata y sencilla, pero cuando miente el motor
arranca mal, gasta de más, echa humo negro o se recalienta.

Esta guía se basa en dos cursos técnicos: uno de sensores de temperatura,
del que salen las curvas, el diagnóstico y la estrategia de arranque en frío,
y otro de sensores del motor, que describe la ubicación y las partes del
sensor. Donde se usa criterio general del oficio, se indica.

## Sensor ECT: para qué sirve

Según el curso de sensores de temperatura, para inyectar la cantidad
correcta de combustible la PCM (la computadora del motor) debe conocer con
exactitud la temperatura del motor, y el ECT es un componente crítico para:

- **La inyección de combustible.** El segundo curso explica que la
  computadora enriquece la mezcla con el motor frío y la empobrece de forma
  paulatina a medida que sube la temperatura, hasta llegar a la temperatura
  ideal de trabajo, donde mantiene la mezcla ideal.
- **El tiempo de encendido** (avance de la chispa).
- **El tiempo variable de válvulas**, en motores que lo tienen.
- **Los cambios de la transmisión automática.**

A esa lista, el criterio general agrega el **ralentí** (más rpm en frío), el
**ventilador eléctrico** (en muchos vehículos la computadora lo enciende según
el ECT), la EGR y el paso a lazo cerrado con la sonda lambda.

### La regla de los 8 °C para el arranque en frío

Un dato poco conocido del curso: la PCM decide si el arranque es "en frío"
comparando el ECT con el sensor de temperatura del aire de admisión (IAT).
**Si ambas señales están dentro de 8 °C una de la otra**, asume que se trata
de un arranque en frío. Importa porque algunos monitores de autodiagnóstico,
como el del sistema EVAP de vapores de combustible, solo corren después de un
arranque en frío.

Esa misma regla sirve como prueba rápida: con el auto en reposo toda la noche,
el escáner debería mostrar el ECT y el IAT muy cerca uno del otro.

## Cómo funciona: un termistor NTC en un divisor de voltaje

El ECT es un **termistor NTC** (coeficiente negativo de temperatura): su
resistencia baja cuando se calienta. El curso de sensores de motor muestra
sus cuatro partes: **cuerpo metálico, conector eléctrico, pastilla NTC y
rosca**. La pastilla va en la punta, que queda sumergida en el refrigerante.

El curso de temperatura describe el circuito así: el sensor se conecta **en
serie con una resistencia de valor fijo** dentro de la PCM, que alimenta el
conjunto con **5 V** y mide el voltaje en el punto de unión. El otro cable
del sensor va a la **terminal de masa de sensores** de la PCM.

<figure class="diagram">
<svg viewBox="0 0 760 430" role="img" aria-label="Circuito del sensor ECT: dentro de la computadora, una fuente de 5 voltios alimenta una resistencia fija cuyo extremo inferior es el punto de señal que lee el conversor analógico digital. Un cable de señal va de ese punto al sensor ECT, un termistor NTC sumergido en el refrigerante, y el otro cable del sensor vuelve a la masa de sensores de la computadora. Abajo, un resumen: en frío el voltaje es alto, en caliente es bajo, un circuito abierto da cerca de 5 voltios y la lectura más fría, y un corto a masa da cerca de 0 voltios y la lectura más caliente" style="width:100%;height:auto;font-family:inherit">
<rect x="0" y="0" width="760" height="430" rx="14" fill="#f8fafc"/>
<text x="380" y="32" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">Circuito del sensor ECT: divisor de voltaje con 5 V de referencia</text>
<rect x="60" y="110" width="140" height="140" rx="10" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
<text x="130" y="134" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Sensor ECT</text>
<polyline points="200,150 130,150 130,165 122,170 138,177 122,184 138,191 122,198 138,205 130,210 130,230 200,230" fill="none" stroke="#0f172a" stroke-width="2"/>
<line x1="108" y1="218" x2="150" y2="160" stroke="#b91c1c" stroke-width="1.5"/>
<path d="M144 160 L152 157 L151 166 Z" fill="#b91c1c"/>
<text x="148" y="200" font-size="12" font-weight="700" fill="#b91c1c">NTC</text>
<circle cx="200" cy="150" r="4" fill="#0f172a"/>
<circle cx="200" cy="230" r="4" fill="#0f172a"/>
<text x="130" y="275" text-anchor="middle" font-size="12" fill="#334155">termistor sumergido</text>
<text x="130" y="292" text-anchor="middle" font-size="12" fill="#334155">en el refrigerante</text>
<line x1="200" y1="150" x2="430" y2="150" stroke="#0369a1" stroke-width="2.5"/>
<text x="315" y="141" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">señal ECT (voltaje variable)</text>
<line x1="200" y1="230" x2="430" y2="230" stroke="#334155" stroke-width="2.5"/>
<text x="315" y="221" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">masa del sensor</text>
<rect x="430" y="60" width="300" height="220" rx="10" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/>
<text x="580" y="82" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Computadora (ECU / PCM)</text>
<circle cx="560" cy="100" r="5" fill="#ffffff" stroke="#b45309" stroke-width="2"/>
<text x="572" y="104" font-size="12" font-weight="700" fill="#b45309">5 V ref.</text>
<polyline points="560,105 560,108 552,113 568,119 552,125 568,131 552,137 560,141 560,150" fill="none" stroke="#0f172a" stroke-width="2"/>
<text x="546" y="124" text-anchor="end" font-size="12" fill="#334155">resistencia fija</text>
<circle cx="560" cy="150" r="4" fill="#0369a1"/>
<line x1="430" y1="150" x2="600" y2="150" stroke="#0369a1" stroke-width="2.5"/>
<rect x="600" y="132" width="115" height="40" rx="6" fill="#ffffff" stroke="#0369a1" stroke-width="1.5"/>
<text x="657" y="149" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Conversor A/D</text>
<text x="657" y="164" text-anchor="middle" font-size="11" fill="#334155">lee el voltaje</text>
<line x1="430" y1="230" x2="560" y2="230" stroke="#334155" stroke-width="2.5"/>
<line x1="560" y1="230" x2="560" y2="240" stroke="#334155" stroke-width="2"/>
<line x1="548" y1="240" x2="572" y2="240" stroke="#334155" stroke-width="2"/>
<line x1="552" y1="246" x2="568" y2="246" stroke="#334155" stroke-width="2"/>
<line x1="556" y1="252" x2="564" y2="252" stroke="#334155" stroke-width="2"/>
<text x="582" y="236" font-size="12" fill="#334155">masa de sensores</text>
<text x="582" y="252" font-size="12" fill="#334155">(compartida)</text>
<rect x="30" y="312" width="700" height="104" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
<text x="46" y="336" font-size="12" fill="#0f172a">Motor frío: resistencia alta → voltaje de señal alto (escala del curso: 4,3 V a −20 °C)</text>
<text x="46" y="359" font-size="12" fill="#0f172a">Motor caliente: resistencia baja → voltaje de señal bajo (escala del curso: 0,5 V a 80 °C)</text>
<text x="46" y="382" font-size="12" fill="#0f172a">Circuito abierto → la señal sube cerca de 5 V y el escáner muestra la temperatura más fría posible</text>
<text x="46" y="405" font-size="12" fill="#0f172a">Corto a masa → la señal cae cerca de 0 V y el escáner muestra la temperatura más caliente posible</text>
</svg>
<figcaption>El sensor ECT y la resistencia fija de la computadora forman un divisor de voltaje: al calentarse, el termistor baja su resistencia y con ella el voltaje de señal. Ilustración propia basada en el circuito del curso de sensores de temperatura; los colores de cable y la numeración de pines dependen del vehículo.</figcaption>
</figure>

Como el sensor y la resistencia fija se reparten los 5 V, **en frío la señal
es alta y en caliente es baja**. Según el curso, el IAT y el sensor de
temperatura del gas EGR funcionan igual.

### Una contradicción en la fuente

El curso de sensores de motor describe una variante de "alimentación
positiva" en la que el voltaje subiría al calentarse hasta cerca de 5 V. Con
un NTC del lado de masa, como en el diagrama, el voltaje **baja** con la
temperatura; una señal que sube solo aparece si el circuito está armado al
revés, algo poco común. Compruebe el sentido en su vehículo midiendo en frío
y en caliente.

## Tabla de resistencia y voltaje del sensor ECT

El curso de temperatura trae dos gráficas de resistencia contra temperatura,
en escala logarítmica, y una escala de voltaje de señal. Esta es nuestra
lectura de esas gráficas, punto por punto:

| Temperatura | Resistencia del sensor (banda de la gráfica) | Voltaje de señal (escala del curso) |
|---|---|---|
| −20 °C (−4 °F) | 10 a 20 kΩ | 4,3 V |
| 0 °C (32 °F) | 4,3 a 7,0 kΩ | 3,4 V |
| 20 °C (68 °F) | 1,8 a 2,8 kΩ | 2,4 V |
| 40 °C (104 °F) | 0,8 a 1,3 kΩ | 1,5 V |
| 60 °C (140 °F) | 0,4 a 0,7 kΩ | 0,9 V |
| 80 °C (176 °F) | 0,2 a 0,4 kΩ | 0,5 V |
| 100 °C (212 °F) | 0,11 a 0,27 kΩ | 0,3 V |

Tres observaciones antes de usarla:

1. **Es una banda, no un número.** Un sensor sano a 20 °C puede medir
   1,8 kΩ o 2,8 kΩ.
2. **Arriba de 80 °C la resistencia cambia muy poco**, como subraya el
   propio curso; ahí un pequeño error de cableado pesa más.
3. **La fuente tiene dos errores de rotulado.** En la gráfica de la prueba el
   eje dice "ohms", pero es la misma curva de la primera gráfica, rotulada en
   kilohmios: los valores correctos son kΩ. Y en la primera gráfica, 60 °C
   aparece como 104 °F, cuando corresponde a 140 °F.

Cada fabricante publica su propia tabla; esta sirve para reconocer la forma y
el orden de magnitud.

## Ejemplo práctico: voltaje de señal a 20 °C y a 90 °C

El curso no indica el valor de la resistencia fija de la PCM, pero se puede
deducir. En un divisor, el voltaje de señal es:

**V señal = 5 V × R sensor ÷ (R sensor + R fija)**

Si se toma el centro de la banda en cada punto y se despeja R fija con los
voltajes de la escala del curso, el resultado da entre 2,3 y 2,7 kΩ. Usaremos
**2,5 kΩ** como supuesto (es deducción nuestra, no dato de la fuente).

**A 20 °C** el centro de la banda es unos 2,25 kΩ:

V = 5 × 2,25 ÷ (2,25 + 2,5) = 11,25 ÷ 4,75 ≈ **2,37 V**, prácticamente los
2,4 V de la escala del curso.

**A 90 °C**, a mitad de camino entre los puntos de 80 y 100 °C, la banda va
de unos 0,15 a 0,33 kΩ, con un centro cercano a 0,23 kΩ:

V = 5 × 0,23 ÷ (0,23 + 2,5) = 1,15 ÷ 2,73 ≈ **0,42 V**, con un rango
aproximado de 0,28 a 0,58 V según la tolerancia del sensor.

### Qué hace una resistencia extra en el circuito

El curso advierte que una resistencia indeseada en el circuito (un conector
sulfatado, un terminal flojo) hace que la PCM crea que el motor está
**unos 20 a 30 °F más frío** de lo real, es decir, unos 11 a 17 °C. Los
números lo confirman. Suponga 100 Ω extra (0,1 kΩ) en serie con el sensor:

- **A 90 °C:** la PCM ve 0,23 + 0,1 = 0,33 kΩ. V = 5 × 0,33 ÷ 2,83 ≈
  **0,58 V**. Según la curva, 0,33 kΩ corresponde a unos **76 °C**: la PCM lee
  14 °C (unos 25 °F) menos que la realidad.
- **A 20 °C:** la PCM ve 2,25 + 0,1 = 2,35 kΩ. V ≈ 2,42 V, apenas 0,05 V más,
  lo que equivale a **1 °C** de error.

Por eso el curso dice que el problema es más notorio a temperatura de
operación. Con el motor "frío" para la PCM, la mezcla se enriquece y, según
la fuente, aparecen fallas, consumo excesivo y riesgo de sobrecalentamiento
con daño a la culata. Compare el rendimiento antes y después de la reparación
con la [calculadora de consumo de gasolina](/herramientas/calculadora-consumo-de-gasolina/).

## Sensor ECT: ubicación en el motor

Las dos fuentes coinciden en el lugar:

- El curso de temperatura indica que el ECT **suele estar en la toma de agua,
  justo donde se encuentra el termostato**.
- El curso de sensores de motor lo ubica **cerca de la conexión de la
  manguera superior**, la que lleva el refrigerante del motor al radiador.

Es la misma zona: la carcasa del termostato o la salida de agua de la culata.
En motores en V puede estar en el múltiple de admisión, en el paso de agua
entre las bancadas. Si hay dos sensores roscados, uno suele ser el del
indicador del tablero.

## Sensor ECT en Chevy, Tsuru III y otros modelos populares

Los cursos de referencia no traen datos del Chevy ni del Tsuru III, y no los
vamos a inventar, pero el método es el mismo en cualquier motor de inyección:

1. Siga la manguera superior del radiador hasta el motor; el sensor está en
   esa toma de agua o muy cerca.
2. Identifíquelo por el conector: el ECT suele tener **dos terminales
   aisladas**; uno de un solo cable que hace masa por la rosca suele ser el
   del indicador.
3. Confirme cables, pin y tabla de resistencia en el manual de su año y
   motor, porque cambian entre versiones.

## Cómo probar el sensor ECT

El curso de temperatura divide el diagnóstico en cuatro búsquedas: circuitos
abiertos, cortos, voltaje disponible y resistencia del sensor. Su objetivo es
aislar si la falla es del sensor, del cableado o de la PCM.

### 1. Lectura con escáner

Es el primer paso. Según el curso, los datos en vivo revelan muy rápido el
tipo de problema:

- **Circuito abierto (resistencia alta):** el escáner muestra la temperatura
  **más fría posible**.
- **Circuito en corto (resistencia baja):** muestra la temperatura **más
  caliente posible**.

Con el motor caliente, la lectura debe coincidir con la temperatura real de
la salida de agua (compruébela con un termómetro infrarrojo). En frío, aplique
la regla de los 8 °C frente al IAT.

### 2. Prueba de resistencia en agua caliente

Es la prueba de exactitud del curso: el sensor desmontado se sumerge en agua
que se calienta poco a poco, junto con un termómetro, y se mide su resistencia
con un multímetro digital. El curso pide **un termómetro confiable y buenos
contactos** en las puntas. Anote la resistencia cada 20 °C y compárela con la
tabla. Si lo necesita, repase
[cómo usar un multímetro en el carro](/posts/como-usar-un-multimetro-automotriz-voltaje-bateria-continuidad/).

### 3. Voltaje de referencia y de señal

Con el conector desenchufado y la llave en contacto, mida entre el cable de
señal del lado del arnés y masa: debe haber **cerca de 5 V**, la referencia
que, según ambos cursos, entrega la computadora. Luego, con el sensor
conectado, pinche el cable de señal por detrás del conector: mientras el motor
se calienta, el voltaje debe bajar de forma suave, sin caídas a cero. Algunas
computadoras cambian de resistencia de referencia a media temperatura y la
señal da un salto hacia arriba; eso es normal.

### 4. Prueba de circuito abierto con cable puente

Si el escáner marca frío extremo, el curso propone desconectar el sensor y
**unir con un cable puente las dos terminales del conector** con la llave en
contacto. Si la lectura salta a "caliente", la PCM y el cableado están bien y
el problema es el sensor o su conector; si no, la falla está en el arnés o en
la PCM.

### 5. Prueba de circuito en corto

Si el escáner marca calor extremo, según el curso: al **desconectar el
sensor**, la lectura debe pasar a frío; si lo hace, el sensor está dañado. Si
no, se **desconecta el conector de la PCM**: si entonces baja a frío, el arnés
tiene un corto a masa; si no, la PCM está defectuosa.

El procedimiento general para otros sensores de inyección está en
[pruebas de sensores de inyección electrónica con multímetro](/posts/pruebas-sensores-inyeccion-electronica-gasolina-multimetro/).

## Síntomas de un sensor de temperatura del motor dañado

| Síntoma | Qué cree la computadora | Qué revisar |
|---|---|---|
| Arranque difícil con motor caliente, olor a gasolina | Que el motor está frío; enriquece de más | Lectura del escáner en caliente; resistencia extra en el conector |
| Arranque difícil en frío, se apaga al salir | Que el motor ya está caliente; mezcla pobre | Corto en el sensor o en el arnés; comparar ECT con IAT |
| Consumo alto, humo negro, bujías tiznadas | Temperatura más baja que la real | Sensor fuera de tabla en caliente; termostato abierto |
| Ralentí alto que no baja al calentar | Que el motor sigue frío | Lectura ECT; si es correcta, revisar control de ralentí |
| Ventilador encendido siempre, aun en frío | Falla de circuito (modo de protección) o lectura de calor | Código P0117 o P0118; conector y arnés |
| Ventilador que nunca enciende y el motor se calienta | Temperatura menor que la real | Sensor, relé y fusible del ventilador |
| Indicador del tablero fuera de lugar | Depende de si el tablero lee el ECT o un bulbo aparte | Diagrama: qué sensor alimenta el indicador |
| Cambios tardíos o bruscos de la transmisión | Motor frío; estrategia de calentamiento | Lectura ECT con motor caliente |

Una pista práctica del curso: la **masa de sensores es compartida**. Si
varios sensores marcan valores raros al mismo tiempo (ECT, IAT y TPS, por
ejemplo), la falla probable es esa masa común y no cada sensor. Vea cómo se
comporta otro sensor de esa masa en la guía del
[sensor MAP](/posts/sensor-map-funcionamiento-voltaje-sintomas-diagnostico/).

## Códigos OBD del sensor ECT

En la norma genérica OBD II, el circuito del ECT tiene su propio grupo de
códigos (criterio general; la redacción exacta varía por fabricante):

- **P0115:** falla del circuito del sensor.
- **P0116:** rango o desempeño (la señal no tiene sentido frente a otros
  datos).
- **P0117:** entrada baja, típica de un corto a masa (lectura "caliente").
- **P0118:** entrada alta, típica de un circuito abierto (lectura "fría").
- **P0119:** señal intermitente.
- **P0125 y P0128:** el motor tarda demasiado en llegar a la temperatura
  esperada; suelen apuntar al termostato, pero un ECT que lee bajo produce lo
  mismo.

Para entender cómo se generan y se leen, consulte el
[principio del OBD](/posts/principio-del-obd-como-funciona-el-diagnostico-a-bordo-vehiculos/).

## Sensor ECT o bulbo del indicador: no son lo mismo

Muchos motores tienen dos piezas parecidas cerca del termostato:

| Característica | Sensor ECT (para la computadora) | Bulbo o sensor del indicador |
|---|---|---|
| A quién informa | A la ECU o PCM | Al indicador de temperatura del tablero |
| Terminales | Normalmente dos, aisladas | Normalmente uno; hace masa por la rosca |
| Alimentación | 5 V de referencia | Voltaje del tablero |
| Si falla | Mezcla, avance, ralentí y ventilador mal | Solo la aguja marca mal |

Hay sensores dobles de tres o cuatro terminales que cumplen ambas funciones, y
en muchos autos modernos el tablero recibe la temperatura de la computadora
por la red de datos; ahí, un ECT defectuoso también mueve la aguja.

## Cambio del sensor y precio

El precio del sensor de temperatura del motor depende de si es original o
alterno, del número de terminales y del modelo. Más que el precio, importa
que la curva sea la correcta: cómprelo por número de parte o por VIN.

Para cambiarlo, como buena práctica general:

1. **Trabaje con el motor frío** y libere la presión del sistema.
2. **Tenga el sensor nuevo a mano** para perder poco refrigerante.
3. **Use el sello que corresponda:** rondana (arandela) nueva, anillo o
   sellador de rosca, según el tipo, y no apriete de más.
4. **Rellene y purgue el aire.** Una burbuja en la punta da lecturas
   erráticas que parecen falla del sensor nuevo.
5. **Borre los códigos y verifique con el escáner** en frío (regla de los
   8 °C) y en caliente.

El refrigerante en mal estado acorta su vida; repase el
[sistema de refrigeración del motor](/posts/sistema-de-refrigeracion-motor-componentes-refrigerante-fallas/).

## Errores comunes

- **Cambiar el sensor sin revisar el conector.** La resistencia extra de un
  terminal sulfatado produce el mismo síntoma, y el sensor nuevo "falla"
  igual.
- **Probarlo solo en frío.** El error por resistencia extra casi no se nota a
  20 °C y es grande a 90 °C.
- **Confundir el ECT con el bulbo del indicador** y cambiar la pieza que no
  era.
- **Descartar el termostato.** Un termostato pegado abierto mantiene el motor
  frío y la computadora enriquece con razón: el sensor no miente.
- **Ignorar la masa compartida** cuando varios sensores fallan a la vez.

## Para seguir leyendo

El ECT trabaja de la mano con el
[termostato del motor](/posts/termostato-del-motor-funcionamiento-temperatura-fallas-prueba/).
Para diagnosticar otros sensores de 5 V, siga con el
[sensor TPS](/posts/sensor-tps-funcionamiento-voltaje-sintomas-diagnostico/).

**Fuentes:** [curso de sensores de temperatura](https://www.mecanicoautomotriz.org/951-curso-sensores-de-temperatura)
y [curso de sensores de temperatura del motor, vibración, luces, ABS y
arranque](https://www.mecanicoautomotriz.org/4091-curso-sensores-temperatura-motor-vibracion-luces-abs-arranque),
publicados en Mecánico Automotriz. La tabla de resistencia es nuestra lectura
de las gráficas del primer curso; la resistencia fija de 2,5 kΩ, los cálculos
del ejemplo, las conversiones a °C, los códigos OBD, la diferencia con el
bulbo del indicador y los consejos de cambio son criterio general no incluido
en las fuentes. Valores referenciales; prevalece el manual de servicio del
vehículo.
