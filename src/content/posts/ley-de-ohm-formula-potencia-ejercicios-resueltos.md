---
title: "Ley de Ohm: fórmula y ejercicios resueltos en circuitos de 12 V y 24 V"
published: 2026-12-10
draft: false
featured: false
description: "Ley de Ohm: fórmula, triángulo y potencia eléctrica, con ejercicios resueltos en 12 V y 24 V: faros, cable de arranque, fusibles, mala masa y focos en paralelo."
category: ingenieria-basica
formato: guia
nivel: basico
tags:
  - "ley-de-ohm"
  - "potencia-electrica"
  - "circuitos-electricos"
  - "electricidad-automotriz"
  - "fusibles"
image: https://res.cloudinary.com/vadks4nc/image/upload/f_auto,q_auto/mundo-ingenieria/electricidad-automotriz/ley-de-ohm-formula-potencia-ejercicios-resueltos
author: redaccion-tecnica
reviewedBy: redaccion-tecnica
aiAssisted: true
faq:
  - q: "¿Qué dice la ley de Ohm en palabras sencillas?"
    a: "Que la corriente que atraviesa un elemento crece cuando sube la tensión aplicada y baja cuando sube su resistencia. Si duplica el voltaje sobre un resistor, circula el doble de amperes; si duplica la resistencia con el mismo voltaje, circula la mitad. Se escribe V = I × R, con el voltaje en voltios, la corriente en amperes y la resistencia en ohmios."
  - q: "¿Cómo se combina la ley de Ohm con la fórmula de potencia?"
    a: "La potencia eléctrica es P = V × I. Si reemplaza V por I × R obtiene P = I² × R, útil para saber cuánto calienta un cable o un borne; si reemplaza I por V ÷ R obtiene P = V² ÷ R, útil cuando conoce la tensión y la resistencia de una carga. Con dos datos cualesquiera de los cuatro (V, I, R, P) se calculan los otros dos."
  - q: "¿Por qué los camiones y la maquinaria pesada trabajan con 24 V?"
    a: "Porque para entregar la misma potencia necesitan la mitad de corriente que un sistema de 12 V. Con menos amperes, la caída de tensión y el calor en los cables (que dependen de la corriente) son menores, y se pueden usar conductores más delgados en los circuitos largos de un camión o de una excavadora. Lo habitual es lograrlo con dos baterías de 12 V conectadas en serie."
  - q: "¿Puedo poner un fusible de mayor amperaje si el original se funde seguido?"
    a: "No. Si un fusible se funde de forma repetida, el circuito tiene un problema: un corto a masa, un consumidor que pide más corriente de la normal o un accesorio agregado sin cálculo. Un fusible más grande deja pasar esa sobrecorriente y el que se calienta es el cable, con riesgo de incendio. El curso del ITM lo prohíbe de forma expresa."
  - q: "¿Cómo se mide la caída de tensión en un cable o una masa?"
    a: "Con el circuito trabajando y el multímetro en voltios de corriente continua, ponga una punta en cada extremo del tramo que quiere evaluar, por ejemplo el borne negativo de la batería y la carcasa del motor de arranque mientras da arranque. La lectura es directamente el voltaje que se pierde en ese tramo. Si mide con el circuito apagado, verá cero aunque la conexión esté mala, porque sin corriente no hay caída."
sources:
  - title: "Manual: electricidad, circuitos eléctricos, leyes y análisis de corriente — Maquinarias Pesadas"
    url: "https://www.maquinariaspesadas.org/blog/3002-manual-electricidad-circuitos-electricos-leyes-analisis-corriente"
  - title: "Curso de electricidad básica: condensadores, resistencias, fusibles, tiristores y diodos — Maquinarias Pesadas"
    url: "https://www.maquinariaspesadas.org/blog/6787-curso-electricidad-basica-condensadores-resistencias-fusibles-tiristores-diodos"
related:
  - electricidad-fundamentos-componentes
  - bateria-automotriz-partes-funcionamiento-electrolito
  - circuitos-alimentacion-tierra-control-electronico-motor
---

La ley de Ohm relaciona tensión, corriente y resistencia. Si busca la **ley
de Ohm: fórmula y ejercicios** aplicados a algo real, aquí la tiene con
números de vehículos y maquinaria: cuántos amperes pide un faro, cuánto
voltaje se pierde en el cable de arranque, qué fusible llevan dos faros
auxiliares y por qué una masa corroída deja un foco a media luz sin fundir
ningún fusible.

La base son las *Notas para un curso de electricidad* de Johny Álvarez
Salazar, del Instituto Tecnológico Metropolitano (ITM) de Medellín, y el
*Curso básico de electricidad* de capacitación de Sandvik, orientado al equipo
eléctrico de vehículos. Se indica cuándo un dato viene de ellos.

## Ley de Ohm: definición y magnitudes

Según el curso del ITM, Georg Simon Ohm estableció en 1827 que la tensión
en un resistor es directamente proporcional a la corriente que lo atraviesa,
y el factor de proporcionalidad es la resistencia.

| Magnitud | Símbolo | Unidad | Qué es (según los cursos) | Cómo se mide |
|---|---|---|---|---|
| Tensión o voltaje | V (o E, U) | voltio (V) | La "fuerza eléctrica" que empuja a los electrones; energía para mover 1 coulomb | Voltímetro en paralelo |
| Corriente o intensidad | I | ampere (A) | Carga que pasa por un conductor en la unidad de tiempo | Amperímetro en serie |
| Resistencia | R | ohmio (Ω) | Oposición del material al paso de la corriente | Óhmetro, sin tensión |
| Potencia | P | vatio (W) | Energía entregada por unidad de tiempo | Se calcula: V × I |

El curso Sandvik insiste: el amperímetro va en serie y el voltímetro en
paralelo.

### De qué depende la resistencia de un cable

La resistencia de un conductor depende de su material, de su longitud y de su
sección: **R = ρ × L ÷ A**. El curso del ITM incluye una tabla de
resistividades (ρ) que usaremos más adelante:

| Material | Resistividad (Ω·m) | Uso |
|---|---|---|
| Plata | 1,6 × 10⁻⁸ | Conductor |
| Cobre | 1,72 × 10⁻⁸ | Conductor |
| Oro | 2,45 × 10⁻⁸ | Conductor |
| Aluminio | 2,8 × 10⁻⁸ | Conductor |
| Vidrio | 10¹² | Aislante |

El mismo curso agrega que la resistencia **aumenta con la temperatura**: un
conductor sobrecargado se calienta, su resistencia sube, se calienta más y
puede llegar a fundirse. Ese ciclo es el principio del fusible.

## Ley de Ohm: fórmula y triángulo

La fórmula de la ley de Ohm tiene tres formas equivalentes:

- **V = I × R** (voltaje = corriente × resistencia)
- **I = V ÷ R** (corriente = voltaje ÷ resistencia)
- **R = V ÷ I** (resistencia = voltaje ÷ corriente)

El ejemplo del curso del ITM es una batería de **12 V** conectada en serie con
una resistencia de **6 Ω**: I = 12 ÷ 6 = **2 A**. Al revés, con 2 A y 6 Ω,
V = 2 × 6 = 12 V; y con 12 V y 2 A, R = 12 ÷ 2 = 6 Ω. La gráfica de corriente
frente a tensión de una resistencia es una recta, y su pendiente depende del
valor de la resistencia.

Para recordar las tres formas se usa el **triángulo de la ley de Ohm**: V
arriba, I y R abajo. Se tapa con el dedo la magnitud que se busca; si las dos
que quedan están una sobre otra, se dividen, y si están lado a lado, se
multiplican.

Una precisión: el curso del ITM dice que, con voltaje fijo, un aumento de
corriente "causa" una baja de resistencia. La causa va al revés: la
resistencia es propiedad del elemento y la corriente es la consecuencia. Si la
corriente de un circuito bajó, busque una resistencia que subió.

## Ley de Ohm con potencia eléctrica

La potencia es la rapidez con la que se entrega energía. El curso del ITM la
define como **P = V × I**, en vatios. Combinada con la ley de Ohm da las
fórmulas que más se usan en el taller:

| Si conoce | Potencia | Corriente | Uso típico |
|---|---|---|---|
| V e I | P = V × I | — | Consumo de un accesorio |
| P y V | — | I = P ÷ V | Corriente de un foco o motor por su placa |
| I y R | P = I² × R | — | Calor en un cable, borne o masa |
| V y R | P = V² ÷ R | I = V ÷ R | Carga resistiva con tensión conocida |

La forma **P = I² × R** explica por qué un borne flojo se recalienta: la
potencia perdida crece con el cuadrado de la corriente. A 10 A, una conexión
de 0,01 Ω disipa 1 W; a 150 A, la misma conexión disipa 225 W.

La energía es potencia por tiempo (E = P × t). El curso Sandvik pone como
ejemplo de rótulo una batería de **12 V, 84 Ah y 280 A**. Su energía nominal
es 12 V × 84 Ah ≈ **1.008 Wh, casi 1 kWh**. Si quiere pasar consumos a
kilovatios-hora y a costo, use la
[calculadora de consumo eléctrico en kWh](/herramientas/consumo-electrico-kwh-costo/).

<figure class="diagram">
<svg viewBox="0 0 760 460" role="img" aria-label="A la izquierda, el triángulo de la ley de Ohm con V arriba e I y R abajo, y las fórmulas V igual a I por R, I igual a V entre R, R igual a V entre I y P igual a V por I, I al cuadrado por R o V al cuadrado entre R. A la derecha, el circuito del curso Sandvik: batería de 12 V, corrosión de 1 ohmio en el positivo, foco de 2 ohmios y masa corroída de 1 ohmio; circulan 3 A, el foco recibe 6 V y cada corrosión hace caer 3 V" style="width:100%;height:auto;font-family:inherit">
<rect x="0" y="0" width="760" height="460" rx="14" fill="#f8fafc"/>
<text x="380" y="32" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">Triángulo de la ley de Ohm y caída de tensión por mala masa</text>
<text x="160" y="60" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">Tape la magnitud que busca</text>
<polygon points="160,74 60,244 260,244" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/>
<line x1="99" y1="178" x2="221" y2="178" stroke="#0369a1" stroke-width="2"/>
<line x1="160" y1="178" x2="160" y2="244" stroke="#0369a1" stroke-width="2"/>
<text x="160" y="160" text-anchor="middle" font-size="30" font-weight="700" fill="#0f172a">V</text>
<text x="124" y="226" text-anchor="middle" font-size="26" font-weight="700" fill="#0f172a">I</text>
<text x="196" y="226" text-anchor="middle" font-size="26" font-weight="700" fill="#0f172a">R</text>
<text x="160" y="276" text-anchor="middle" font-size="13" fill="#0f172a">V = I × R</text>
<text x="160" y="298" text-anchor="middle" font-size="13" fill="#0f172a">I = V ÷ R</text>
<text x="160" y="320" text-anchor="middle" font-size="13" fill="#0f172a">R = V ÷ I</text>
<text x="160" y="344" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">P = V × I = I² × R = V² ÷ R</text>
<line x1="310" y1="50" x2="310" y2="345" stroke="#cbd5e1" stroke-width="1"/>
<text x="535" y="60" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">Falso contacto: ejemplo del curso Sandvik</text>
<rect x="350" y="165" width="80" height="70" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
<text x="390" y="195" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Batería</text>
<text x="390" y="215" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">12 V</text>
<text x="402" y="158" font-size="14" font-weight="700" fill="#b91c1c">+</text>
<text x="402" y="254" font-size="14" font-weight="700" fill="#334155">−</text>
<path d="M390 165 V100 H480 l8 -10 l16 20 l16 -20 l16 20 l16 -20 l8 10 H700 V168" fill="none" stroke="#334155" stroke-width="2.5"/>
<path d="M700 212 V280 H560 l-8 -10 l-16 20 l-16 -20 l-16 20 l-16 -20 l-8 10 H390 V235" fill="none" stroke="#334155" stroke-width="2.5"/>
<text x="520" y="80" text-anchor="middle" font-size="11" fill="#b91c1c">Corrosión en el positivo: 1 Ω</text>
<text x="520" y="124" text-anchor="middle" font-size="12" font-weight="700" fill="#b91c1c">cae 3 V</text>
<text x="520" y="262" text-anchor="middle" font-size="12" font-weight="700" fill="#b91c1c">cae 3 V</text>
<text x="520" y="306" text-anchor="middle" font-size="11" fill="#b91c1c">Masa corroída: 1 Ω</text>
<path d="M618 94 L630 100 L618 106 Z" fill="#0369a1"/>
<text x="640" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">I = 3 A</text>
<circle cx="700" cy="190" r="22" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
<line x1="685" y1="175" x2="715" y2="205" stroke="#b45309" stroke-width="2"/>
<line x1="715" y1="175" x2="685" y2="205" stroke="#b45309" stroke-width="2"/>
<text x="668" y="186" text-anchor="end" font-size="12" font-weight="700" fill="#0f172a">Foco 2 Ω</text>
<text x="668" y="204" text-anchor="end" font-size="12" fill="#334155">recibe 6 V</text>
<rect x="24" y="362" width="712" height="84" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
<text x="40" y="386" font-size="12" fill="#0f172a">Sin corrosión: I = 12 V ÷ 2 Ω = 6 A → el foco disipa 12 V × 6 A = 72 W</text>
<text x="40" y="410" font-size="12" fill="#0f172a">Con 1 Ω + 1 Ω de corrosión: I = 12 V ÷ 4 Ω = 3 A → el foco recibe 6 V y disipa 6 V × 3 A = 18 W</text>
<text x="40" y="434" font-size="12" fill="#0f172a">Kirchhoff: 3 V + 6 V + 3 V = 12 V. El fusible no se funde, porque la corriente bajó en lugar de subir.</text>
</svg>
<figcaption>Izquierda: triángulo de la ley de Ohm. Derecha: el circuito de la figura 2.2 del curso Sandvik, con la resistencia del foco tomada como constante para simplificar. Ilustración propia, no a escala.</figcaption>
</figure>

Para pasar de watts a amperes en 127 V, 220 V o trifásico, use la [calculadora de amperaje](/herramientas/calculadora-de-amperaje/), que también convierte HP y kVA con el factor de potencia.

## Circuitos en serie y en paralelo

El curso Sandvik muestra los dos montajes con una batería y tres focos
(bombillas o ampolletas, según el país). En **serie**, la corriente recorre
todos los focos uno detrás de otro; en **paralelo**, cada foco tiene su propio
camino entre el positivo y la masa.

| Característica | Serie | Paralelo |
|---|---|---|
| Corriente | La misma en todos los elementos | Se reparte; la total es la suma de las ramas |
| Tensión | Se reparte entre los elementos | La misma en todos |
| Resistencia total | R₁ + R₂ + R₃ | 1 ÷ (1/R₁ + 1/R₂ + 1/R₃), menor que la menor |
| Si un elemento se abre | Se apaga todo | Los demás siguen funcionando |
| Uso en el vehículo | Resistencias de ventilador, baterías de 24 V | Casi todos los consumidores |

El curso del ITM da la fórmula rápida para dos resistencias en paralelo,
R = (R₁ × R₂) ÷ (R₁ + R₂), con su ejemplo: 500 Ω en paralelo con 1.200 Ω dan
600.000 ÷ 1.700 ≈ **353 Ω**, menos que la menor de las dos.

Con baterías pasa lo mismo: dos de 12 V en serie dan los 24 V de muchos
camiones y máquinas; en paralelo siguen en 12 V y suman capacidad. El curso
Sandvik carga dos baterías de **45 Ah y 60 Ah** en serie con el cargador en
**24 V** y **4,5 a 6 A**, y en paralelo en **12 V** con unos **10 A** (5 A por
batería), con el criterio de cargar al 10 % de la capacidad nominal.

Si necesita saber el valor de una resistencia por sus colores o combinar varias en serie y paralelo, use la [calculadora de resistencias](/herramientas/codigo-de-colores-de-resistencias/).

## Leyes de Kirchhoff: lo básico

Las dos leyes de Kirchhoff completan la ley de Ohm cuando el circuito tiene
varias ramas. El curso del ITM las enuncia así:

- **Ley de corrientes (de los nodos):** en todo nodo, la suma de las
  corrientes que entran es igual a la suma de las que salen.
- **Ley de tensiones (de las mallas):** en toda malla, la suma de las caídas de
  tensión es igual a la suma de las subidas.

Su ejemplo en serie usa tres resistencias de 5 kΩ, 20 kΩ y 8 kΩ con 250 V. La
corriente es 250 ÷ 33.000 ≈ 7,58 mA y las caídas son **37,9 V, 151,5 V y
60,6 V**, que suman los 250 V aplicados. Con las mismas resistencias en
paralelo, las corrientes son 50 mA, 12,5 mA y 31,25 mA, la total es
**93,75 mA** y la resistencia equivalente, 250 ÷ 93,75 ≈ **2,667 kΩ**.

## Ley de Ohm: fórmula y ejercicios resueltos paso a paso

Los ejercicios 3 y 5 resuelven circuitos del curso Sandvik y el 4 usa datos
del curso del ITM. Las potencias de los focos son valores nominales comunes
de mercado; longitudes, secciones y corrientes son supuestos para ilustrar.

### Ejercicio 1: corriente de un faro en 12 V y en 24 V

Un foco halógeno de luz baja de **55 W** en un auto de 12 V:

- I = P ÷ V = 55 ÷ 12 ≈ **4,6 A**.
- Resistencia del filamento encendido: R = V ÷ I = 12 ÷ 4,58 ≈ **2,6 Ω**.
- Los dos faros: 2 × 4,58 ≈ **9,2 A**.

El mismo cálculo para un faro de **70 W** en un camión de 24 V: I = 70 ÷ 24 ≈
**2,9 A**. Más potencia con menos corriente: esa es la ventaja de los 24 V.
El filamento frío tiene menos resistencia, así que al encender hay un pico
breve de corriente.

### Ejercicio 2: luces de freno en paralelo (y por qué no en serie)

Dos focos de freno de **21 W** a 12 V, conectados en paralelo:

- Corriente de cada foco: 21 ÷ 12 = **1,75 A**; la total, por la ley de
  corrientes de Kirchhoff, es 1,75 + 1,75 = **3,5 A**.
- Resistencia de cada foco: 12 ÷ 1,75 ≈ 6,86 Ω; la equivalente, 6,86 ÷ 2 ≈
  **3,43 Ω**.

En serie, la resistencia total sería 13,71 Ω, la corriente 0,875 A y cada
foco recibiría 6 V: disiparía 0,875² × 6,86 ≈ **5,3 W** en lugar de 21 W, y si
uno se funde, se apagan los dos.

### Ejercicio 3: tres resistencias en paralelo (figura 1.18 del curso Sandvik)

El curso dibuja una fuente de **10 V** con tres resistencias en paralelo de
**4 Ω, 10 Ω y 5 Ω**, sin resolverlo. La solución:

- I₁ = 10 ÷ 4 = 2,5 A; I₂ = 10 ÷ 10 = 1 A; I₃ = 10 ÷ 5 = 2 A.
- Corriente total en el nodo: 2,5 + 1 + 2 = **5,5 A**.
- Resistencia equivalente: 10 ÷ 5,5 ≈ **1,82 Ω**. Comprobación:
  1 ÷ (0,25 + 0,1 + 0,2) = 1 ÷ 0,55 ≈ 1,82 Ω, menor que 4 Ω.

### Ejercicio 4: caída de tensión en el cable del motor de arranque

Suponga un auto de 12 V cuyo motor de arranque consume **150 A**, con 2 m de
conductor en total entre el cable positivo y el de masa, de **25 mm²**. Con la
resistividad del cobre del curso del ITM:

- R = ρ × L ÷ A = 1,72 × 10⁻⁸ × 2 ÷ 0,000025 ≈ **0,0014 Ω** (1,4 mΩ).
- Caída: V = I × R = 150 × 0,0014 ≈ **0,21 V**.

Ahora agregue un borne sulfatado de solo **0,01 Ω**: la caída extra es
150 × 0,01 = **1,5 V**, y ese borne disipa 150² × 0,01 = **225 W**. Si la
batería cae a 10,5 V durante el arranque, al motor le llegan unos 8,8 V y
gira lento. La caída admisible por lado la fija el manual de servicio.

En una máquina de 24 V con 4 m de cable de 70 mm² y 500 A de arranque:
R = 1,72 × 10⁻⁸ × 4 ÷ 0,00007 ≈ 0,98 mΩ y la caída es 500 × 0,00098 ≈
**0,49 V**, cerca del 2 % de 24 V.

Para circuitos más largos o instalaciones de 127/220 V, la [calculadora de caída de tensión en cables](/herramientas/calculadora-caida-de-tension-cable/) hace la misma cuenta con la resistencia corregida por temperatura, y la [calculadora de calibre de cable](/herramientas/calculadora-calibre-de-cable/) elige la sección que cumple el límite de caída.

¿Por qué tanta corriente? La práctica del ITM con un motor de corriente
continua de placa **230 V y 2,5 A** mide **7,8 Ω** en la armadura y **726 Ω**
en el campo. Detenido, sin fuerza contraelectromotriz, la armadura solo opone
su resistencia: 230 ÷ 7,8 ≈ **29,5 A**, unas 12 veces la nominal. Así un motor
de arranque consume su máximo al empezar a girar. Y con 161 V en el campo,
161 ÷ 726 ≈ 0,22 A, frente a los 0,21 A medidos.

### Ejercicio 5: masa corroída (figura 2.2 del curso Sandvik)

Es el caso del diagrama: batería de **12 V**, foco de **2 Ω**, corrosión de
**1 Ω** en el positivo y otra de **1 Ω** en la masa.

- Resistencia total en serie: 1 + 2 + 1 = **4 Ω**.
- Corriente: 12 ÷ 4 = **3 A**, como indica el curso.
- Tensión en el foco: 3 × 2 = **6 V**, la lectura del voltímetro de la figura.
- Caída en cada corrosión: 3 × 1 = **3 V**.
- Potencia en el foco: 6 × 3 = **18 W**, frente a 12² ÷ 2 = **72 W** sin
  corrosión.

### Ejercicio 6: elegir el fusible de dos faros auxiliares

Dos faros auxiliares de **55 W** en 12 V consumen 110 ÷ 12 ≈ **9,2 A**. Un
criterio práctico habitual es elegir el fusible un 25 % por encima del
consumo continuo: 9,2 × 1,25 ≈ 11,5 A, así que se usa el siguiente valor
comercial, **15 A**, y un cable capaz de llevar con holgura más de 15 A,
porque el fusible protege al cable.

Según el curso Sandvik, el fusible va en serie con el receptor, en el camino
de ida y después del interruptor, y el relé se usa cuando el receptor pide en
general más de 10 A; con 9,2 A, cerca de ese límite, conviene usarlo para no
cargar el interruptor del tablero. En 24 V, dos faros de 70 W piden 5,8 A: fusible de 7,5 o 10 A.

Cuidado con los colores: la tabla del curso Sandvik (rojo 25 A, amarillo
16 A, verde 10 A, azul 8 A, marrón 5 A, blanco 1,5 A) es de un formato
antiguo. En los fusibles de cuchilla actuales, rojo es 10 A, azul 15 A,
amarillo 20 A y verde 30 A. Fíese del número impreso.

## Por qué una mala masa sube la resistencia

En el automóvil, recuerda el curso Sandvik, el camino de vuelta es la parte
metálica de la carrocería, la **masa** (tierra). Cada unión (borne, terminal,
tornillo a chasis, trenza de masa) es una resistencia en serie con el
consumidor. Con óxido, pintura o un tornillo flojo, el área real de contacto
se reduce y, por R = ρ × L ÷ A, la resistencia sube.

Hay que corregir una frase de la fuente: el curso dice que el fusible corta
ante un cortocircuito o un calentamiento "debido a una alta resistencia en el
circuito". Un fusible solo reacciona a **corriente excesiva**, y una
resistencia alta **baja** la corriente, como en el ejercicio 5. La conexión se
calienta por su I² × R y el fusible no se entera; una mala masa se busca
midiendo caída de tensión. Para ver cómo se organizan las masas en el
control electrónico del motor, revise los
[circuitos de alimentación y tierra](/posts/circuitos-alimentacion-tierra-control-electronico-motor/).

Dentro de la batería ocurre algo parecido. El curso Sandvik propone encender
las luces altas y dar arranque: si el brillo decae notablemente, la batería
necesita carga o reemplazo. La razón es su resistencia interna: 0,01 Ω a
200 A ya restan 2 V. Para conocer la construcción de la batería, vea
[batería automotriz: partes, funcionamiento y electrolito](/posts/bateria-automotriz-partes-funcionamiento-electrolito/).

## Síntomas y diagnóstico con la ley de Ohm

| Síntoma | Qué indica la ley de Ohm | Qué medir |
|---|---|---|
| Focos con luz débil | Resistencia en serie extra (positivo o masa) | Caída de tensión en cada lado con la luz encendida |
| Motor de arranque lento, batería cargada | Caída alta en cables o bornes | Caída entre borne y motor de arranque durante el arranque |
| Borne o terminal caliente | Potencia I² × R en la conexión | Caída en la unión; limpiar y apretar |
| Fusible que se funde | Corriente excesiva: corto a masa o sobrecarga | Corriente del circuito con amperímetro o pinza |
| Luces que bajan al dar arranque | Resistencia interna de batería alta | Prueba de luces del curso Sandvik o prueba de carga |

Para hacer estas mediciones paso a paso, vea
[cómo usar un multímetro automotriz](/posts/como-usar-un-multimetro-automotriz-voltaje-bateria-continuidad/),
y para repasar componentes, la
[guía de fundamentos y componentes eléctricos](/posts/electricidad-fundamentos-componentes/).

## Errores comunes

- **Medir resistencia con el circuito energizado.** El óhmetro aplica su
  propia tensión; con el circuito alimentado la lectura no vale y el
  instrumento puede dañarse.
- **Juzgar una masa con el óhmetro.** Un cable con unos hilos sanos marca casi
  0 Ω sin carga, pero cae varios voltios con corriente. La caída de tensión
  con el circuito trabajando es la prueba correcta.
- **Subir el amperaje del fusible.** El curso del ITM pide no retirar nunca
  un fusible ni sustituirlo por otro de mayor amperaje.
- **Reemplazar una resistencia por otra de menor potencia.** El curso del ITM
  indica que la potencia de la nueva debe ser igual o mayor que la original.
- **Mezclar unidades.** Con kΩ y voltios la corriente sale en mA, como
  recomienda el curso del ITM. Ojo: el curso Sandvik dice que un coulomb son
  "63 × 10e7 electrones por segundo"; en realidad son unos 6,24 × 10¹⁸
  electrones, como trae la tabla del ITM.

## Para seguir leyendo

Para aplicar estos cálculos al circuito de mayor corriente del vehículo, siga
con [motor de arranque: componentes y construcción](/posts/motor-de-arranque-componetes-y-construcciones/).
Si prefiere un repaso general de electricidad con otro enfoque, consulte el
[manual básico de electricidad](/posts/manual-electricidad/), y para ver cómo
se repone la energía que consumen estos circuitos, la guía del
[sistema de carga y el alternador](/posts/sistema-de-carga-alternador-funcionamiento-inspeccion/).

**Fuentes:** *Notas para un curso de electricidad* de Johny Álvarez Salazar
(ITM, Medellín), publicadas en
[Maquinarias Pesadas](https://www.maquinariaspesadas.org/blog/3002-manual-electricidad-circuitos-electricos-leyes-analisis-corriente),
y el *Curso básico de electricidad* de capacitación de Sandvik, publicado en
[Maquinarias Pesadas](https://www.maquinariaspesadas.org/blog/6787-curso-electricidad-basica-condensadores-resistencias-fusibles-tiristores-diodos).
Las potencias de focos, longitudes, secciones, corrientes de arranque, el
criterio del 25 % y el código actual de fusibles de cuchilla son supuestos o
criterios generales no incluidos en las fuentes. Valores
referenciales; prevalece el manual de servicio del vehículo o del equipo.
