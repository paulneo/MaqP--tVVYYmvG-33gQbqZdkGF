---
title: "Cálculo de rendimiento de maquinaria pesada: ciclo y producción horaria"
published: 2026-12-03
draft: false
featured: false
description: "Cómo calcular la producción horaria de excavadora, cargador, bulldozer y mototraílla: ciclo, eficiencia, esponjamiento, rimpull y factor de acoplamiento."
category: maquinaria-pesada
formato: guia
nivel: intermedio
tags:
  - "rendimiento-de-maquinaria"
  - "produccion-horaria"
  - "tiempo-de-ciclo"
  - "factor-de-acoplamiento"
  - "movimiento-de-tierras"
image: https://res.cloudinary.com/vadks4nc/image/upload/f_auto,q_auto/mundo-ingenieria/maquinaria/calculo-rendimiento-maquinaria-pesada-ciclo-produccion-horaria
author: redaccion-maquinaria
reviewedBy: redaccion-maquinaria
aiAssisted: true
faq:
  - q: "¿Qué diferencia hay entre producción en metros cúbicos sueltos y en banco?"
    a: "El metro cúbico en banco es el terreno en su sitio, sin excavar; el suelto es ese mismo material después de removido, con más huecos. Los equipos cargan y transportan material suelto, pero los proyectos se miden en banco. Para pasar de uno a otro se multiplica el volumen suelto por el factor de conversión volumétrica, que es 1 dividido entre (1 + esponjamiento)."
  - q: "¿Cuántos pases de cucharón debe recibir un volquete?"
    a: "La regla que recoge el manual es de 3 a 6 pases por camión. Con menos de 3, el cucharón es demasiado grande para la caja y aumentan los derrames y los golpes sobre la tolva; con más de 6, el camión pasa demasiado tiempo bajo el equipo de carga. Además, el último pase no debe llevar al camión por encima de su carga útil."
  - q: "¿Qué significa un factor de acoplamiento mayor que 1?"
    a: "Que hay más capacidad de transporte que de carga: el cargador o la excavadora trabaja al 100 % y los camiones hacen fila esperando turno. Con un valor menor que 1 ocurre lo contrario, el equipo de carga queda ocioso esperando camiones. El costo por tonelada suele ser mínimo con un valor algo inferior a 1."
  - q: "¿Cuánta fuerza de tracción pierde una máquina en altura?"
    a: "Depende del motor. Según el manual, un diésel de cuatro tiempos con aspiración natural no pierde nada hasta 300 m y luego cerca de un 3 % por cada 300 m adicionales; uno de dos tiempos pierde 1,5 % cada 300 m hasta 1.800 m y 3 % por encima. Los turboalimentados casi no pierden en el rango habitual, pero para obras muy altas hay que pedir la curva al fabricante."
  - q: "¿Por qué la producción real queda por debajo de la calculada?"
    a: "Porque el cálculo usa promedios. Interferencias entre camiones, colas en zonas estrechas, operadores con distinta destreza, pistas que se deterioran y averías no programadas restan producción. El manual muestra que, a partir del octavo camión asignado, la flota empieza a perder rendimiento respecto de la recta teórica. Por eso conviene medir ciclos en campo y recalibrar los factores."
sources:
  - title: "Manual de cálculos de rendimientos de maquinaria pesada y análisis de producción — Maquinarias Pesadas"
    url: "https://www.maquinariaspesadas.org/blog/2495-manual-calculos-rendimientos-maquinaria-pesada-analisis-produccion"
related:
  - tractores-de-cadenas-bulldozer-aplicaciones-configuraciones-ripper
  - operacion-cargadores-frontales
  - que-es-una-excavadora
---

Cuántas máquinas alquilar, cuántos camiones asignar a un frente o qué plazo
prometer dependen de una pregunta: **¿cuántos metros cúbicos por hora mueve este
equipo en estas condiciones?** El catálogo da un rendimiento teórico; usted
obtiene el **rendimiento operativo** del conjunto hombre-máquina.

Esta guía sigue el capítulo "Cálculo de rendimientos" de un manual técnico de
minería a cielo abierto publicado en España. Sus ejemplos son de minas y
canteras, pero el método sirve para cualquier movimiento de tierras. Revisamos
cada cuenta e indicamos las erratas. Para repasar qué hace cada equipo, vea los
[tipos de maquinaria pesada en
construcción](/posts/tipos-de-maquinaria-pesada-en-construccion/).

## La fórmula de fondo

Todo equipo cíclico (excavadora, cargador, bulldozer, mototraílla, volquete) se
calcula igual:

**Producción por hora = carga por ciclo × ciclos por hora × eficiencia**

Los ciclos por hora son 60 entre el tiempo de ciclo en minutos; la carga por
ciclo es la capacidad nominal por el **factor de llenado**, y la eficiencia
descuenta el tiempo no productivo. A eso se suman el esponjamiento y la densidad
del material.

## Tiempos fijos y tiempos variables

El ciclo se compone de **carga, transporte (o empuje), vertido, retorno, espera
y maniobras**, en dos grupos:

- **Fijos:** carga, descarga, giros, maniobras y esperas. No dependen de la
  distancia; se toman de tablas o se cronometran en obra.
- **Variables:** ida cargado y vuelta vacío. Dependen de distancia, pendiente,
  pista y potencia.

<figure class="diagram">
<svg viewBox="0 0 760 400" role="img" aria-label="Ciclo de trabajo de un equipo de carga y transporte: carga, acarreo cargado, descarga y maniobras, retorno vacío y espera, con los tiempos fijos en ámbar y los variables en azul; a la derecha, las fórmulas del tiempo de ciclo y de la producción horaria" style="width:100%;height:auto;font-family:inherit">
<rect x="0" y="0" width="760" height="400" rx="14" fill="#f8fafc"/>
<text x="380" y="32" text-anchor="middle" font-size="17" font-weight="700" fill="#0f172a">Un ciclo de trabajo: tiempos fijos y variables</text>
<defs><marker id="flecha-ciclo" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#334155"/></marker></defs>
<rect x="30" y="70" width="150" height="56" rx="8" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
<text x="105" y="94" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Carga</text>
<text x="105" y="113" text-anchor="middle" font-size="11" fill="#475569">fijo</text>
<rect x="280" y="70" width="150" height="56" rx="8" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/>
<text x="355" y="94" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Acarreo cargado</text>
<text x="355" y="113" text-anchor="middle" font-size="11" fill="#475569">variable</text>
<rect x="280" y="255" width="150" height="56" rx="8" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
<text x="355" y="279" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Descarga y maniobras</text>
<text x="355" y="298" text-anchor="middle" font-size="11" fill="#475569">fijo</text>
<rect x="30" y="255" width="150" height="56" rx="8" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/>
<text x="105" y="279" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Retorno vacío</text>
<text x="105" y="298" text-anchor="middle" font-size="11" fill="#475569">variable</text>
<rect x="30" y="165" width="150" height="50" rx="8" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
<text x="105" y="187" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Espera</text>
<text x="105" y="204" text-anchor="middle" font-size="11" fill="#475569">fijo</text>
<g stroke="#334155" stroke-width="2" fill="none" marker-end="url(#flecha-ciclo)">
<path d="M182 98 L276 98"/>
<path d="M355 128 L355 251"/>
<path d="M278 283 L184 283"/>
<path d="M105 253 L105 219"/>
<path d="M105 163 L105 130"/>
</g>
<text x="230" y="185" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">1 ciclo</text>
<text x="230" y="203" text-anchor="middle" font-size="12" fill="#475569">= T (min)</text>
<rect x="460" y="62" width="275" height="262" rx="8" fill="#f1f5f9" stroke="#334155" stroke-width="1.5"/>
<g font-size="12" fill="#0f172a">
<text x="474" y="88" font-weight="700">Tiempo de ciclo</text>
<text x="474" y="108">T = tiempos fijos + tiempos variables</text>
<text x="474" y="128">t variable = L (m) × 0,06 / v media</text>
<text x="474" y="146" font-size="11" fill="#475569">L en metros, v media en km/h, t en min</text>
<text x="474" y="178" font-weight="700">Producción horaria</text>
<text x="474" y="198">P suelto = 60 × C × F × E / T</text>
<text x="474" y="218">P banco = P suelto × FCV</text>
<text x="474" y="238">FCV = 1 / (1 + esponjamiento)</text>
<text x="474" y="268" font-size="11" fill="#475569">C: capacidad (m³) · F: factor de llenado</text>
<text x="474" y="286" font-size="11" fill="#475569">E: eficiencia · FCV: conversión volumétrica</text>
<text x="474" y="304" font-size="11" fill="#475569">P en m³/h</text>
</g>
<rect x="30" y="350" width="14" height="14" fill="#fef3c7" stroke="#b45309"/>
<text x="52" y="362" font-size="12" fill="#334155">tiempo fijo (no depende de la distancia)</text>
<rect x="320" y="350" width="14" height="14" fill="#e0f2fe" stroke="#0369a1"/>
<text x="342" y="362" font-size="12" fill="#334155">tiempo variable (distancia, pendiente, pista)</text>
</svg>
<figcaption>El ciclo de un equipo de carga y transporte. Acortar los tiempos fijos (esperas, maniobras) suele ser más barato que acortar la distancia. Ilustración propia.</figcaption>
</figure>

Cada tramo se calcula con la velocidad media: **t (min) = L (m) × 0,06 / v media
(km/h)**. La máxima se lee en la curva tracción-velocidad del fabricante y se
multiplica por un **factor de velocidad** que descuenta aceleración y frenado.
Para un volquete de menos de 180 kg/kW que arranca parado en 1.000 m, el manual
da 0,84-0,87: con 30 km/h de máxima y 0,87, la media es 26,1 km/h y el tramo
toma **2,30 min**.

## Eficiencia: cuántos minutos se trabajan de verdad

Traslados, voladuras, clima y tráfico restan tiempo (**eficiencia de la
operación**); averías y mantenimiento, también (**disponibilidad mecánica**).
Sin datos propios, el manual usa su producto, la **eficiencia operativa
global**:

| Condiciones de trabajo | Organización excelente | Buena | Regular | Deficiente |
| --- | --- | --- | --- | --- |
| Excelentes | 0,83 | 0,80 | 0,77 | 0,77 (\*) |
| Buenas | 0,76 | 0,73 | 0,70 | 0,64 |
| Regulares | 0,72 | 0,69 | 0,66 | 0,60 |
| Malas | 0,63 | 0,61 | 0,59 | 0,54 |

(\*) El original repite 0,77; en las demás filas el valor baja al pasar a
organización deficiente, así que parece una errata. Use un valor menor.

Un 0,83 equivale a unos 50 minutos productivos por hora.

## Esponjamiento, densidad y factor de llenado

Al excavar, el material se fractura, aparecen huecos y el volumen crece. El
manual usa tres medidas equivalentes:

- **Factor de conversión volumétrica (FCV):** densidad suelta / densidad en banco.
- **Factor de esponjamiento (FE):** 1 / FCV.
- **Porcentaje de expansión:** (FE − 1) × 100.

**Ejemplo del manual.** Una roca de 2,40 t/m³ en banco queda en 1,60 t/m³
suelta: FCV = 0,67, FE = 1,50, esponjamiento del **50 %**. Cada metro cúbico
excavado ocupa 1,5 m³ en el camión.

| Material | kg/m³ en banco | kg/m³ suelto | Expansión | FCV |
| --- | --- | --- | --- | --- |
| Tierra común y marga secas | 1.540 | 1.250 | 25 % | 0,80 |
| Grava, arcilla seca | 1.700 | 1.300 | 40 % | 0,72 |
| Rocas bien voladas | 2.400 | 1.600 | 50 % | 0,67 |
| Mineral de hierro | 2.800-3.500 | 2.100-2.600 | 33 % | 0,75 |

Para convertir entre banco, suelto y compactado, use la [calculadora de
esponjamiento de suelos](/herramientas/esponjamiento-de-suelos/).

La densidad decide si la caja se llena por volumen o por peso. Un volquete de
36.000 kg o 24,5 m³ con roca de 1.500 kg/m³ suelta: 36.000 / 1.500 = **24 m³**,
dentro de la caja; con material más denso, mandaría el peso. El manual advierte
que sobrecargar baja la velocidad y sube consumo y reparaciones casi sin ganar
producción.

El **factor de llenado** va de 0,95-1,00 en material fácil a 0,80-0,95 en
excavabilidad media y 0,50-0,80 (cargador) o 0,75-0,85 (excavadora) en material
difícil. En roca mal fragmentada baja a 0,4-0,6.

## Fuerza disponible contra resistencia: rimpull, pendiente y altura

En equipos sobre ruedas, la velocidad sostenible depende de la fuerza en las
ruedas (**rimpull**) frente a la resistencia de la pista. Aproximación del
manual, con un rendimiento de transmisión de 0,70 a 0,80:

**Rimpull (kg) = 270 × potencia (HP) × rendimiento de la transmisión / velocidad (km/h)**

**Resistencia a la rodadura.** En kg por tonelada: 20 kg/t equivale a un 2 %. Se
estima con la huella de los neumáticos: **FRR (kg/t) = 20 + 6 × H (cm)**. La
tabla da 20 kg/t en pista dura y mantenida, 50 kg/t en tierra con rodadas de 25
a 40 mm y 100 kg/t en arena o grava suelta.

**Resistencia a la pendiente.** 10 kg por tonelada por cada 1 %. Sumada a la
rodadura da la **pendiente compensada**, con la que se entra en las curvas del
fabricante.

**Ejemplo del manual (camión de 36,3 t vacío y 68,9 t cargado):**

| Paso | Cálculo | Resultado |
| --- | --- | --- |
| Rodadura en vacío, pista al 2 % | 36.288 kg × 0,02 | 726 kg |
| Pendiente del 6 % en vacío | 36.288 kg × 0,06 | 2.177 kg |
| Resistencia total | 726 + 2.177 | 2.903 kg (pendiente compensada 8 %) |
| Fuerza que queda para acelerar | 13.000 − 2.903 | 10.097 kg |
| FRR con huella de 3 cm | 20 + 6 × 3 | 38 kg/t |
| Rodadura cargado | 38 kg/t × 68,9 t | 2.618 kg |

Si ese camión cargado sube una rampa del 6 %, suma 68,9 × 60 = 4.134 kg y la
resistencia llega a **6.752 kg**, pendiente compensada del 9,8 % (cuenta propia
con datos del manual). Las rodadas de 3 cm agregan casi dos puntos de
pendiente: mantener la pista es producción.

**Tracción.** La fuerza útil no supera el peso sobre las ruedas motrices (todo
el peso, en orugas) por el coeficiente del suelo: 50.000 kg × 0,6 = 30.000 kg
antes de patinar. En tierra firme el manual da 0,55 para neumáticos y 0,90 para
cadenas.

**Altura.** El aire menos denso resta potencia y tracción:

- Diésel de 4 tiempos aspirado: nada hasta 300 m; luego cerca de 3 % cada 300 m.
- Diésel de 2 tiempos aspirado: 1,5 % cada 300 m hasta 1.800 m; 3 % por encima.
- Turboalimentados: sin pérdidas apreciables en el rango del manual; más
  arriba, curva del fabricante.

En el ejemplo del manual, un 2 tiempos a 2.100 m pierde 9 % + 3 % = **12 %**.
Con la regla de 4 tiempos aspirado, una obra andina a 3.300 m perdería (3.300 −
300) / 300 × 3 % = **30 %**.

## Producción horaria por tipo de equipo

### Excavadora

Para equipos de carga el manual usa:

**P (m³ banco/h) = 60 × C × E × F × H × A × FCV / T**

H corrige por altura del banco (1,00 en la óptima) y A por ángulo de giro (1,00
a 90°, 0,91 a 120°, 0,77 a 180°). En el cargador frontal, H = A = 1.

**Ejemplo del manual:** pala de cables de 11,5 m³, giro de 120°, F = 0,9,
E = 0,83, FCV = 0,75 y ciclo de 0,80 min.

P = 60 × 11,5 × 0,83 × 0,9 × 1 × 0,91 × 0,75 / 0,80 = **439,7 ≈ 440 m³ banco/h**

La [calculadora de rendimiento de
excavadora](/herramientas/rendimiento-de-excavadora/) trabaja en metros cúbicos
sueltos con el ciclo en segundos. Con 11,5 m³, llenado 0,9, 48 s, 50 min/h y
factor de operador 1,0 da 646,9 m³ sueltos/h; por 0,91 (giro) y 0,75 (FCV),
441,5 m³ banco/h. La diferencia viene de redondear 0,83 a 50 minutos.

### Cargador frontal (pala cargadora)

Cuando el cargador carga **y transporta**, su ciclo suma un tiempo fijo más el
recorrido. **Ejemplo del manual:** cargador de 9,1 m³ que lleva caliza 120 m por
una rampa del 8 % hasta una trituradora. Fijo 1,00 min, ida 0,50 y vuelta 0,45:
ciclo de **1,95 min**. Con F = 0,95 y E = 0,73:

P = 60 × 9,1 × 0,73 × 0,95 / 1,95 = **194,2 m³ sueltos/h**; con FCV = 0,60,
**116,5 m³ banco/h**.

La [calculadora de producción de cargador
frontal](/herramientas/produccion-cargador-frontal/), con q = 9,1, K = 0,95,
Cm = 1,95 y E = 0,73, da lo mismo: 194,2 m³ sueltos/h, y 116,3 m³ banco/h con
67 % de esponjamiento (el equivalente a FCV 0,60). Para la técnica de carga, vea
la [operación de cargadores frontales](/posts/operacion-cargadores-frontales/).

### Bulldozer

El ciclo es **T = tiempo fijo + ida + vuelta**. El manual da 0,10-0,15 min fijos
en condiciones medias (0,20-0,25 en desfavorables), 2 a 4 km/h empujando y 4 a
6 km/h en retroceso.

**Ejemplo propio con esos rangos:** 45 m, 3 km/h de ida (50 m/min), 5 km/h de
vuelta (83,3 m/min) y 0,15 min fijos: T = 0,90 + 0,54 + 0,15 = **1,59 min**,
37,7 ciclos por hora. Con una hoja supuesta de 4,6 m³ sueltos y E = 0,83:
Q = 4,6 × 37,7 × 0,83 = **144,1 m³ sueltos/h** (115,3 en banco con 25 % de
esponjamiento). La [calculadora de producción de
bulldozer](/herramientas/produccion-bulldozer/) usa esa fórmula; la carga de la
hoja sale del catálogo de su modelo.

El otro método multiplica la producción máxima del gráfico del fabricante por
factores. En el manual: 1.370 m³/h × 0,80 (arcilla difícil) × 1,19 (pendiente a
favor del 15 %) × 1,20 (zanja) × 0,75 (operador medio) × 0,83 = **974 m³
sueltos/h**. **Errata:** su tabla asigna 1,18 a −15 %, lo que da 966 m³/h. El
paso a paso con un D8R está en la guía de [tractores de
cadenas](/posts/tractores-de-cadenas-bulldozer-aplicaciones-configuraciones-ripper/).

### Mototraílla (traílla o scraper)

Su ciclo suma carga, viaje cargado y vacío (curvas del fabricante), viraje y
descarga, y espera. Para una convencional de un motor, empujada, en condiciones
medias, el manual da 0,7 min de carga, 0,5 de viraje y descarga y 0,3 de espera.

**Ejemplo propio:** con 2,4 min de ida y 1,6 de vuelta, el ciclo es **5,5 min**.
El empujador, con la regla del manual, tarda 1,4 × 0,7 + 0,25 = 1,23 min:
5,5 / 1,23 = 4,47, es decir **4 mototraíllas por empujador**; con una quinta, el
empujador sería el cuello de botella. Con 15 m³ supuestos y E = 0,73, cada una
produce 60 / 5,5 × 15 × 0,73 = **119,5 m³ sueltos/h**.

### Motoniveladora

El manual no la trata: no es un equipo de ciclo de carga y su rendimiento se
mide en superficie. Estímelo con la [calculadora de producción de
motoniveladora](/herramientas/produccion-motoniveladora/), y si duda entre
máquinas, compare [bulldozer y motoniveladora](/posts/bulldozer-vs-motoniveladora/).

## Equipo de carga y volquetes: el factor de acoplamiento

El tiempo de carga de un volquete (camión de volteo) es el número de pases por
el ciclo del cucharón. Con el ritmo de carga: un camión de 50 t, un cargador de
705 m³/h teóricos, llenado 0,65 y roca de 1,67 t/m³ tarda 50 / (705 × 0,65 ×
1,67) × 60 = **3,92 min** (ejemplo del manual).

Para equilibrar flota y carga, el manual define el **factor de acoplamiento**
(match factor):

**FA = N × p × t / (n × T)**

con N camiones, n equipos de carga, p pases por camión, t ciclo del cucharón y T
ciclo del camión, carga incluida. Con FA = 1 el acoplamiento es perfecto; con
menos de 1 espera el cargador; con más de 1, los camiones.

**Ejemplo del manual:** 3 cargadores de 10,3 m³, 15 volquetes de 77,2 t
(51,3 m³), caliza de 1,7 t/m³ suelta, llenado 0,9, ciclo de cucharón de 0,7 min
y 12 min de viaje y descarga.

| Dato | Cálculo | Resultado |
| --- | --- | --- |
| Carga por pase | 10,3 × 0,9 | 9,27 m³ (15,8 t) |
| Pases por camión | 51,3 / 9,27 = 5,5 | 5 pases |
| Ciclo del camión | 12 + 5 × 0,7 | 15,5 min |
| Factor de acoplamiento | 15 × 5 × 0,7 / (3 × 15,5) | 1,13: sobran camiones |
| Camiones para FA = 1 | 3 × 15,5 / (5 × 0,7) | 13,3 |
| Producción por cargador | 60 / 0,7 × 9,27 | 795 m³/h (1.350 t/h) |
| Producción por camión | 60 / 15,5 × 5 × 9,27 | 179,5 m³/h (305 t/h) |

¿13 o 14 camiones? Con las tarifas del ejemplo, el costo por tonelada es mínimo
con **13 (FA 0,97)**; con 14 sube un 3,5 % para ganar un 2 % de producción. Con
la curva real, en la que la flota pierde rendimiento desde el octavo camión por
interferencias, el mínimo baja a **12 camiones (FA 0,84)**.

**Ojo con el peso.** Cinco pases suman 46,35 m³ = 78,8 t, un 2 % sobre los
77,2 t de carga útil, y el manual no lo comenta. La [calculadora de número de
volquetes por excavadora](/herramientas/numero-de-volquetes-por-excavadora/)
limita la carga por peso: por cargador, con 10,3 m³, llenado 0,9, ciclo de 42 s,
caja de 51,3 m³, 77,2 t, 1,7 t/m³ y 12 min de viaje y descarga (por ejemplo, 3
km a 30 y 45 km/h más 1 + 1 min), da 5 pases, 3,5 min de carga, 4,43 camiones y
FA 1,13 con 5. Solo cambia la carga por viaje: 45,4 m³ en vez de 46,35.

## Resumen de fórmulas

| Qué se calcula | Fórmula | Unidades |
| --- | --- | --- |
| Tiempo de un tramo | L × 0,06 / v media | min (L en m, v en km/h) |
| Conversión volumétrica | FCV = 1 / (1 + esponjamiento) | adimensional |
| Rodadura | FRR = 20 + 6 × H; RR = FRR × peso | kg/t; kg |
| Pendiente | 10 kg/t por cada 1 % | kg |
| Rimpull | 270 × HP × η / v | kg |
| Excavadora y cargador | 60 × C × E × F × H × A × FCV / T | m³ banco/h |
| Bulldozer | q × 60 / T × E × K | m³ sueltos/h |
| Mototraíllas por empujador | ciclo / (1,4 × carga + 0,25) | unidades |
| Factor de acoplamiento | N × p × t / (n × T) | adimensional |

## Diagnóstico de una producción baja

| Síntoma en obra | Causa probable | Qué revisar |
| --- | --- | --- |
| Camiones en fila bajo el cargador | FA mayor que 1 | Retirar camiones o sumar carga |
| Cargador esperando camiones | FA menor que 1 | Sumar un camión o acortar la pista |
| Camiones lentos en rampa, motor sano | Rodadura alta | Huella, riego y perfilado de la pista |
| Rinde menos en altura | Pérdida por altitud | Tipo de motor y curva del fabricante |
| Cucharones a medio llenar | Mala fragmentación | Voladura y tamaño de bloques |
| Desgaste rápido de neumáticos | Sobrecarga habitual | Pases y carga útil real |

## Errores comunes

- **Mezclar volúmenes sueltos y en banco.** El proyecto se mide en banco; los
  equipos cargan suelto.
- **Usar la velocidad máxima como media.** En tramos cortos, aplique el factor
  de velocidad.
- **Aplicar la eficiencia dos veces.** Si la global ya incluye disponibilidad,
  no la descuente de nuevo.
- **Redondear pases sin mirar el peso.** El último pase puede sobrecargar.
- **Ignorar la pista.** Pasar de 20 a 50 kg/t equivale a sumar 3 % de pendiente.
- **Elegir la flota solo con FA = 1.** El óptimo de costo suele quedar algo por
  debajo.

## Para seguir leyendo

La guía de [tractores de cadenas](/posts/tractores-de-cadenas-bulldozer-aplicaciones-configuraciones-ripper/)
desarrolla el método de factores con un D8R, y [qué es una
excavadora](/posts/que-es-una-excavadora/) explica tamaños y funciones. Para
presupuestar, combine la producción con el [costo hora de operación de
excavadora](/herramientas/costo-hora-operacion-excavadora/).

**Fuentes:** capítulo "Cálculo de rendimientos" de un manual técnico de minería
a cielo abierto, publicado en [Maquinarias
Pesadas](https://www.maquinariaspesadas.org/blog/2495-manual-calculos-rendimientos-maquinaria-pesada-analisis-produccion).
Las cuentas marcadas como propias o como supuestos son ilustrativas. Valores
referenciales; prevalece el manual de servicio del equipo.
