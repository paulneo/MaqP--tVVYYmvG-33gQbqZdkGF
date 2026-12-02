---
title: "Costo horario de maquinaria pesada: posesión, operación y costo por m³"
published: 2026-12-04
draft: false
featured: false
description: "Cómo calcular el costo horario de maquinaria pesada: depreciación, interés, seguros, combustible, reparaciones y operador, con ejemplo resuelto y costo por m³."
category: maquinaria-pesada
formato: guia
nivel: intermedio
tags:
  - "costo-horario"
  - "costos-de-posesion"
  - "costos-de-operacion"
  - "depreciacion-maquinaria"
  - "control-de-produccion"
image: https://res.cloudinary.com/vadks4nc/image/upload/f_auto,q_auto/mundo-ingenieria/maquinaria/costo-horario-maquinaria-pesada-posesion-operacion
author: redaccion-maquinaria
reviewedBy: servicio-campo
aiAssisted: true
faq:
  - q: "¿Qué diferencia hay entre costo de posesión y costo de operación?"
    a: "El de posesión es lo que cuesta tener la máquina disponible aunque esté parada: pérdida de valor, rendimiento que dejaría el capital en otra inversión, seguros, impuestos y almacenaje. El de operación aparece solo cuando el motor trabaja: combustible, lubricantes, filtros, reparaciones, neumáticos o rodaje, piezas de desgaste y operador. Separarlos ayuda a ver qué parte baja cuando la máquina suma más horas al año."
  - q: "¿Por qué el interés se calcula sobre la inversión media y no sobre el precio de compra?"
    a: "Porque el capital comprometido en la máquina baja año tras año a medida que se amortiza. Cobrar el interés sobre el precio completo durante toda la vida útil sobrestima ese costo. La inversión media equivale a un capital constante que, al mismo interés, produce lo mismo que el saldo decreciente; para 10 años de vida y 20% de residual vale el 64% del precio."
  - q: "¿Cuántas horas al año debo usar para el cálculo?"
    a: "Las que la máquina realmente acumula en el horómetro según su historial, no las horas de turno ni las de catálogo. Si el equipo es nuevo, use las de otra máquina de la misma flota en un trabajo parecido. Ese número divide todos los costos fijos, así que un error del 30% en las horas mueve casi en la misma proporción la parte de posesión del costo."
  - q: "¿El costo horario incluye la utilidad de la empresa?"
    a: "No. El costo horario es lo que cuesta tener y operar el equipo; la tarifa de alquiler o el precio unitario de una partida se arman después, sumando gastos generales de obra, supervisión, traslados, riesgo y la utilidad. El manual de origen aclara que su método tampoco incluye supervisión, dirección ni construcción de accesos y pistas."
  - q: "¿Cada cuánto conviene recalcular el costo horario de la flota?"
    a: "Como mínimo una vez al año y siempre que cambie algo importante: el precio del diésel, los salarios, la tasa de interés o las horas de uso. Lo más útil es comparar el costo estimado con el real de los registros de taller, combustible y producción de cada máquina, y ajustar los factores con esos datos propios."
sources:
  - title: "Manual de control de producción, costos de operación por hora e inversiones — Maquinarias Pesadas"
    url: "https://www.maquinariaspesadas.org/blog/2498-manual-control-produccion-costos-operacion-hora-inversiones"
related:
  - gestion-costos-combustible
  - renta-equipos-construccion
  - gestion-de-la-vida-util-de-maquinaria-pesada
---

Cotizar un movimiento de tierras con el precio del alquiler o, peor, solo con
el combustible, es la forma más rápida de perder dinero con una máquina propia.
El **costo horario** reúne todo lo que cuesta una hora de trabajo del equipo:
lo que se paga por tenerlo, aunque esté parado, y lo que se gasta cuando
trabaja. Dividido entre la producción por hora, da el número que de verdad
importa para presupuestar: el **costo por metro cúbico** (o por tonelada).

Esta guía sigue el método de un manual técnico de minería sobre control de
producción, costos horarios e inversiones en maquinaria. Sus cifras originales
están en pesetas de los años noventa, así que aquí usamos dólares (USD) y todos
los valores son **ejemplos** para mostrar el método, no precios de mercado. Al
final está el cálculo completo de una excavadora de 20 t, comparado con las
calculadoras del sitio.

## Qué es el costo horario y cómo se divide

- **Costo de posesión** (o de propiedad): depreciación, interés del capital
  invertido, seguros e impuestos, más almacenaje y custodia. Existe aunque la
  máquina no trabaje, porque el capital está inmovilizado y el equipo pierde valor.
- **Costo de operación**: combustible, lubricantes, grasas y filtros,
  reparaciones, neumáticos o tren de rodaje, piezas de desgaste y operador.

**Costo por unidad de material = costo horario (posesión + operación) ÷ producción horaria**

El manual advierte que es una estimación de precisión limitada y que no incluye
supervisión, dirección ni construcción de pistas. Sirve como orden de magnitud y
para comparar máquinas que pueden hacer el mismo trabajo.

## Costos de posesión

### Depreciación (amortización)

Es la pérdida de valor por uso, desgaste y obsolescencia. El método más usado es
el **lineal**:

**Depreciación por hora = (precio de compra − valor residual − neumáticos) ÷ horas de vida útil**

El juego de neumáticos se descuenta porque dura mucho menos que la máquina y se
carga aparte como costo de operación. En una excavadora de orugas no hay
neumáticos que restar; el rodaje se trata como costo de operación por separado.
El manual indica que los valores residuales suelen estar entre el **15 y el
20%** del precio al final de la vida útil.

La vida útil es el dato más delicado. El manual tabula horas de vida según las
condiciones de trabajo (buenas, medias, duras): por ejemplo, 40.000, 30.000 y
20.000 h para excavadoras hidráulicas de minería; 15.000, 12.000 y 8.000 h para
palas cargadoras diésel; 20.000, 16.000 y 12.000 h para motoniveladoras. Para
una excavadora de construcción de 20 t, la calculadora de
[amortización de maquinaria pesada](/herramientas/amortizacion-maquinaria-pesada/)
usa rangos más cortos, de 15.000 a 25.000 h.

Hay métodos acelerados que cargan más depreciación al principio. Con el ejemplo
del manual (un tractor de 120.000 con 18.000 de valor de recuperación a los 6
años; el original está en pesetas, con tres ceros más):

| Método | Cuota año 1 | Cuota año 3 | Cuota año 6 | Valor en libros al final del año 3 |
|---|---|---|---|---|
| Lineal | 17.000 | 17.000 | 17.000 | 69.000 |
| Suma de dígitos (21) | 29.143 | 19.429 | 4.857 | 47.143 |
| Doble saldo decreciente (p = 2/6) | 40.000 | 17.778 | 5.267 | 35.556 |

La tabla impresa del doble saldo tiene errores desde el año 2 (la cuota del año
3 figura como 10.000.000 cuando sus propios valores en libros implican unos 17,8
millones); los de arriba están recalculados. Ese método además termina en 10.535,
bajo el residual. Para costear, el estándar es el lineal por horas, el mismo de
las calculadoras del sitio.

### Interés del capital, seguros e impuestos

El interés es lo que el dinero habría rendido en otro negocio. Como seguros e
impuestos también dependen del valor de la máquina, el manual agrupa todo como
**cargas indirectas** y lo aplica sobre la **inversión media**, no sobre el
precio de compra (el valor pendiente de amortizar baja cada año):

**Inversión media = [P × (n + 1) + VR × (n − 1)] ÷ (2 × n)**

**Cargas indirectas por hora = inversión media × (% interés + % seguro + % impuestos) ÷ horas al año**

Con VR = 0 queda la fórmula del manual, P × (n + 1) ÷ 2n. Su tabla de
coeficientes de inversión media coincide con la expresión completa: para 10 años
y 20% de residual da 0,640 del precio. Dos casillas de esa tabla tienen erratas
(12 años y 30% figura 0,769, debe ser 0,679; 14 años y 25% figura 0,662, debe ser
0,652).

### Almacenaje y custodia

Patio, galpón y vigilancia. Se pagan todo el año y se reparten entre las horas
anuales igual que el seguro.

## Costos de operación

### Combustible

Lo ideal es el consumo medido en la propia flota. Para estimar, el manual parte
de que un diésel moderno a plena potencia consume unos **0,30 L por kW y hora**
(0,22 L por HP y hora) y lo corrige con un **factor de combustible** según la
dureza del trabajo:

**Consumo (L/h) = 0,30 × potencia (kW) × factor**

Factores del manual: excavadoras hidráulicas 50, 70 y 90%; tractores de orugas
60, 70 y 80%; palas cargadoras 40, 50 y 60%; volquetes 25, 35 y 45% (condiciones
buenas, medias y duras). Con el consumo, la calculadora de
[consumo de combustible de maquinaria](/herramientas/consumo-combustible-maquinaria/)
pasa a litros por jornada y costo por hora, y la guía de
[gestión de costos de combustible](/posts/gestion-costos-combustible/) explica
cómo bajarlo.

### Lubricantes, grasas y filtros

Se estiman como un porcentaje del costo de combustible: 20 a 25% en excavadoras
hidráulicas, 10 a 20% en tractores de cadenas, 15 a 20% en palas de ruedas y 10
a 15% en volquetes. Una alternativa menos precisa, sin distinguir la máquina:
1/5 del combustible en condiciones favorables, 1/3 en medias y 1/2 en
desfavorables.

### Neumáticos o tren de rodaje

**Costo por hora = costo del juego ÷ horas de vida.** El manual da vidas de
neumáticos de 4.000 h en buenas condiciones para mototraíllas, palas de ruedas y
volquetes, que bajan a 1.000–2.500 h en condiciones duras por cortes con roca de
voladura. En máquinas de orugas se reserva igual el costo del rodaje; la guía de
[desgaste e inspección del tren de rodaje](/posts/tren-de-rodaje-desgaste-inspeccion-alineacion/)
ayuda a estimar esa vida con mediciones reales.

### Reparaciones y reserva de mantenimiento

Incluye repuestos y mano de obra de taller, por averías y por mantenimiento. El
manual lo expresa con un **factor de reparación** que es el porcentaje del
precio (sin neumáticos) que se gastará en reparaciones durante toda la vida útil:

**Reparaciones por hora = (P − neumáticos) × factor (%) ÷ (horas de vida × 100)**

Valores de la tabla del manual: excavadoras hidráulicas 60, 62 y 65%; palas
cargadoras 50, 60 y 70%; tractores de orugas 65, 75 y 95%; volquetes 85, 90 y
100%. Suponen mantenimiento preventivo adecuado; sin él, la cifra se queda corta.

### Piezas de desgaste

Dientes, cuchillas y puntas de riper dependen del acero, de la abrasividad del
material y del operador. Duraciones orientativas del manual: dientes de pala de
250, 150 y 50 h; cuchillas de tractor de 300, 200 y 100 h.

### Operador

Salario más cargas sociales entre las horas pagadas. Si el operador está en
planilla, su costo no baja cuando la máquina para, así que pesa más en equipos
poco utilizados.

## Ejemplo resuelto: excavadora de 20 t

Datos de ejemplo, elegidos para coincidir con los valores por defecto de la
calculadora de
[costo por hora de operación de excavadora](/herramientas/costo-hora-operacion-excavadora/):

- Precio de compra P = USD 180.000; residual 20% (USD 36.000).
- Vida útil n = 10 años × 1.500 h/año = 15.000 h de horómetro.
- Interés 10%, seguro 2% e impuestos 1% anuales; almacenaje USD 1.200/año.
- Potencia 105 kW, condiciones medias (factor 0,70); diésel a USD 1,10/L.
- Rodaje: USD 18.000 cada 6.000 h. Dientes y adaptadores: USD 450 cada 300 h.
- Operador: USD 1.200/mes + 30% de cargas, sobre 176 h/mes.

**Posesión**

1. Depreciación: (180.000 − 36.000) ÷ 15.000 = **USD 9,60/h**.
2. Inversión media: (180.000 × 11 + 36.000 × 9) ÷ 20 = USD 115.200. Cargas
   indirectas: 115.200 × 0,13 ÷ 1.500 = **USD 9,98/h**.
3. Almacenaje: 1.200 ÷ 1.500 = **USD 0,80/h**.

**Operación**

4. Combustible: 0,30 × 105 × 0,70 = 22,05 ≈ 22 L/h; 22 × 1,10 = **USD 24,20/h**.
5. Lubricantes, grasas y filtros: 20% × 24,20 = **USD 4,84/h**.
6. Rodaje: 18.000 ÷ 6.000 = **USD 3,00/h**.
7. Reparaciones: 180.000 × 62 ÷ (15.000 × 100) = **USD 7,44/h**.
8. Piezas de desgaste: 450 ÷ 300 = **USD 1,50/h**.
9. Operador: 1.200 × 1,30 ÷ 176 = **USD 8,86/h**.

| Partida | USD/h | % del total |
|---|---|---|
| Depreciación | 9,60 | 13,7 |
| Interés, seguro e impuestos | 9,98 | 14,2 |
| Almacenaje | 0,80 | 1,1 |
| **Subtotal posesión** | **20,38** | **29,0** |
| Combustible | 24,20 | 34,5 |
| Lubricantes, grasas y filtros | 4,84 | 6,9 |
| Tren de rodaje | 3,00 | 4,3 |
| Reparaciones | 7,44 | 10,6 |
| Piezas de desgaste | 1,50 | 2,1 |
| Operador | 8,86 | 12,6 |
| **Subtotal operación** | **49,84** | **71,0** |
| **Costo horario total** | **70,22** | **100** |

<figure class="diagram">
<svg viewBox="0 0 760 440" role="img" aria-label="Barra apilada del costo horario de una excavadora de 20 toneladas de ejemplo: posesión 20,38 USD por hora y operación 49,84 USD por hora, total 70,22; dividido entre 111,3 metros cúbicos por hora da 0,63 USD por metro cúbico suelto" style="width:100%;height:auto;font-family:inherit">
<rect x="0" y="0" width="760" height="440" rx="14" fill="#f8fafc"/>
<text x="380" y="32" text-anchor="middle" font-size="17" font-weight="700" fill="#0f172a">Composición del costo horario (ejemplo, USD/h)</text>
<g stroke="#334155" stroke-width="1.5">
<rect x="100" y="349.9" width="100" height="45.1" fill="#93c5fd"/>
<rect x="100" y="303.0" width="100" height="46.9" fill="#bfdbfe"/>
<rect x="100" y="299.2" width="100" height="3.8" fill="#dbeafe"/>
<rect x="100" y="185.5" width="100" height="113.7" fill="#fde68a"/>
<rect x="100" y="162.7" width="100" height="22.8" fill="#fef3c7"/>
<rect x="100" y="148.6" width="100" height="14.1" fill="#e2e8f0"/>
<rect x="100" y="113.7" width="100" height="34.9" fill="#fecaca"/>
<rect x="100" y="106.6" width="100" height="7.1" fill="#fed7aa"/>
<rect x="100" y="65" width="100" height="41.6" fill="#bbf7d0"/>
</g>
<g stroke="#475569" stroke-width="1.5" fill="none">
<path d="M84 301 L78 301 L78 393 L84 393"/>
<path d="M84 67 L78 67 L78 297 L84 297"/>
</g>
<text x="62" y="347" text-anchor="middle" font-size="13" font-weight="700" fill="#1d4ed8" transform="rotate(-90 62 347)">Posesión</text>
<text x="62" y="182" text-anchor="middle" font-size="13" font-weight="700" fill="#b45309" transform="rotate(-90 62 182)">Operación</text>
<g stroke="#64748b" stroke-width="1">
<path d="M202 86 L246 86"/>
<path d="M202 110 L246 120"/>
<path d="M202 131 L246 154"/>
<path d="M202 156 L246 188"/>
<path d="M202 174 L246 222"/>
<path d="M202 242 L246 256"/>
<path d="M202 301 L246 290"/>
<path d="M202 326 L246 324"/>
<path d="M202 372 L246 358"/>
</g>
<g font-size="13" fill="#0f172a">
<text x="252" y="90">Operador 8,86</text>
<text x="252" y="124">Piezas de desgaste 1,50</text>
<text x="252" y="158">Reparaciones 7,44</text>
<text x="252" y="192">Tren de rodaje 3,00</text>
<text x="252" y="226">Lubricantes y filtros 4,84</text>
<text x="252" y="260">Combustible 24,20</text>
<text x="252" y="294">Almacenaje 0,80</text>
<text x="252" y="328">Interés, seguro e impuestos 9,98</text>
<text x="252" y="362">Depreciación 9,60</text>
</g>
<rect x="530" y="70" width="210" height="62" rx="10" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.5"/>
<text x="635" y="96" text-anchor="middle" font-size="13" fill="#0f172a">Posesión</text>
<text x="635" y="119" text-anchor="middle" font-size="16" font-weight="700" fill="#1d4ed8">USD 20,38/h</text>
<rect x="530" y="148" width="210" height="62" rx="10" fill="#fef3c7" stroke="#b45309" stroke-width="1.5"/>
<text x="635" y="174" text-anchor="middle" font-size="13" fill="#0f172a">Operación</text>
<text x="635" y="197" text-anchor="middle" font-size="16" font-weight="700" fill="#b45309">USD 49,84/h</text>
<text x="635" y="248" text-anchor="middle" font-size="15" font-weight="700" fill="#0f172a">Total: USD 70,22/h</text>
<text x="635" y="280" text-anchor="middle" font-size="14" fill="#334155">÷ producción 111,3 m³/h</text>
<path d="M550 296 L720 296" stroke="#334155" stroke-width="1.5"/>
<text x="635" y="326" text-anchor="middle" font-size="16" font-weight="700" fill="#15803d">= USD 0,63 por m³</text>
<text x="635" y="348" text-anchor="middle" font-size="12" fill="#334155">(volumen suelto)</text>
<text x="380" y="425" text-anchor="middle" font-size="12" fill="#475569">Valores de ejemplo; altura de cada tramo proporcional a su costo por hora</text>
</svg>
<figcaption>Composición del costo horario del ejemplo: la posesión pesa cerca del 29% y el combustible es la partida mayor. Dividido entre la producción horaria se obtiene el costo por metro cúbico.</figcaption>
</figure>

### Cómo se compara con la calculadora

Con sus valores por defecto, la calculadora de costo por hora da USD 57,49:
depreciación 9,60, combustible 24,20, mantenimiento 9,60 (8% anual del precio),
operador 8,86 y 10% de overhead. Depreciación, combustible y operador
coinciden con el ejemplo; la diferencia está en el resto:

- **Mantenimiento.** Lubricantes, rodaje, reparaciones y desgaste suman 16,78
  USD/h, un 14% anual del precio. El 8% por defecto no cubre rodaje ni dientes.
- **Interés, seguros e impuestos.** La calculadora los mete en el overhead; con
  el almacenaje suman 10,78 USD/h, un overhead del 18%.

Con mantenimiento 14% y overhead 18%, la calculadora da USD 70,16 por hora (la
diferencia es redondeo). La calculadora de amortización confirma la
depreciación: USD 14.400 por año y 9,60 por hora.

## Del costo por hora al costo por m³

Falta la producción. Con la calculadora de
[rendimiento de excavadora](/herramientas/rendimiento-de-excavadora/) y datos de
ejemplo: cucharón de 1,2 m³, factor de llenado 0,85 (arcilla húmeda), ciclo de
22 s, 50 minutos efectivos por hora y factor de operador 0,80:

- Producción teórica: 3.600 × 1,2 × 0,85 ÷ 22 = 166,9 m³/h.
- Producción real: 166,9 × (50/60) × 0,80 = **111,3 m³/h** suelto.
- **Costo por m³ = 70,22 ÷ 111,3 = USD 0,63 por m³ suelto.**

Si el presupuesto se mide en banco y el material esponja 25% (dato de ejemplo;
puede verificarlo con la calculadora de
[esponjamiento de suelos](/herramientas/esponjamiento-de-suelos/)), la producción
es 111,3 ÷ 1,25 = 89,0 m³ en banco por hora y el costo sube a
**USD 0,79 por m³ en banco**. Y como el costo por m³ es inversamente
proporcional a la producción, un camión que deja a la excavadora esperando lo
sube aunque el costo por hora no cambie.

## Control de producción: horas, paradas y utilización

El manual descompone la producción en tres factores:

**Producción = rendimiento (por hora de trabajo) × coeficiente de utilización × horas de presencia**

El rendimiento por hora se puede extrapolar entre obras parecidas; la
utilización depende del clima, las averías y las interferencias, y hay que
medirla en cada operación. Las horas se clasifican así:

- **Horas de presencia**: todo el turno.
- **Paradas mayores** (más de 15 min) y **paradas menores** (15 min o menos).
  Por causa: averías, mal clima y diversas (interferencias, repostaje, traslados,
  voladura, falta de operador o de frente).
- **Horas brutas** = presencia − paradas mayores.
- **Horas netas** = presencia − todas las paradas.

**Ejemplo de turno.** Presencia de 8 h; una avería de 45 min y una espera de
camiones de 30 min (paradas mayores); 25 min de paradas menores. Horas brutas:
8 − 1,25 = 6,75 h. Horas netas: 6,75 − 0,42 = 6,33 h. Utilización total neta:
6,33 ÷ 8 = 0,79. Disponibilidad mecánica neta: (8 − 0,75) ÷ 8 = 0,91.

Se cargaron 700 m³ sueltos y el horómetro marcó 6,8 h (el motor se apagó en las
paradas largas). La producción por hora de horómetro fue 700 ÷ 6,8 = 102,9 m³/h,
y es la que corresponde dividir, porque el costo horario se calculó por hora de
horómetro: 70,22 ÷ 102,9 = **USD 0,68 por m³**, un 8% más que el estimado. Este
control diario es lo que permite corregir el presupuesto a tiempo.

Ojo con el manual: la utilización total neta es la suma de las tres parciales
(clima, disponibilidad mecánica y diversas) menos 2; la expresión impresa mezcla
producto y suma, y solo es exacta si la de clima o la mecánica vale 1.

## ¿Comprar o alquilar?

La regla práctica: el costo de posesión es casi fijo por año, así que cuantas
menos horas trabaje la máquina, más caro sale cada hora. Con el ejemplo:

- Costo fijo anual: depreciación 14.400 + cargas indirectas 14.976 + almacenaje
  1.200 = USD 30.576.
- Suponga un alquiler en seco de USD 45/h (ejemplo) que cubre posesión,
  reparaciones, lubricación, rodaje y desgaste; usted pone combustible y operador.
  Esos costos propios que el alquiler evita suman 16,78 USD/h.
- Punto de equilibrio: 30.576 ÷ (45 − 16,78) = **1.083 h al año**.

Por debajo de unas 1.100 h/año conviene alquilar; por encima, comprar (a 1.500 h
la hora propia equivalente cuesta 20,38 + 16,78 = USD 37,16). Es una
simplificación: parte de la depreciación depende del uso, y el alquiler suma
movilización. Para el resto de criterios, vea
[cuándo conviene rentar equipos de construcción](/posts/renta-equipos-construccion/)
y la [comparativa para elegir retroexcavadora](/posts/como-elegir-retroexcavadora-comparativa-modelos/).

## Diagnóstico: cuando el costo real no coincide

| Síntoma | Causa probable | Qué revisar |
|---|---|---|
| Costo por m³ real mayor al estimado | Producción sobrestimada | Ciclo real con cronómetro, esperas de camiones, factor de llenado |
| Posesión por hora más alta que la prevista | Menos horas de horómetro que las supuestas | Historial anual de horas y paradas mayores |
| Combustible sobre lo estimado | Ralentí largo, trabajo más duro, motor sin servicio | Litros repuestos ÷ horas de horómetro, filtros de aire |
| Reparaciones disparadas en máquina vieja | Fin de vida económica | Costo de reparación por hora año a año frente a reemplazo |
| Disponibilidad mecánica baja | Averías repetidas o repuestos lentos | Paradas por avería mayores y menores, tiempos de espera de taller |
| Rodaje o neumáticos duran la mitad | Aplicación severa o mal ajuste | Mediciones de desgaste, presiones, tensión de cadena |

## Errores comunes

- **Usar horas de turno en lugar de horas de horómetro.** Las paradas no
  producen y el costo fijo se reparte entre menos horas de las que parece.
- **Aplicar el interés sobre el precio de compra.** Se sobrestima la carga
  financiera; use la inversión media.
- **Olvidar rodaje, neumáticos y piezas de desgaste.**
- **Mezclar bases**: costo por hora de horómetro con producción por hora de
  presencia, o volumen suelto con volumen en banco.
- **Copiar vidas útiles y factores de tablas de minería** para obra civil sin
  ajustarlos a la propia flota.
- **No restar los neumáticos** del valor amortizable en máquinas de ruedas: se
  cuentan dos veces.

Si trabaja con el ejemplo del volquete de 85 t del manual, tenga en cuenta dos
erratas: 60,9 L/h × 55 da 3.350, no 3.228 (su total cierra con 3.228, unos
58,7 L/h); y las reparaciones, 93,4 millones × 90% ÷ 25.000 h, dan 3.362 y no
1.362, que es lo que cuadra con su total de operación de 7.010.

## Para seguir leyendo

La vida útil y el momento de reemplazo se tratan en
[gestión de la vida útil de maquinaria pesada](/posts/gestion-de-la-vida-util-de-maquinaria-pesada/);
para elegir el equipo adecuado a cada frente, vea
[tipos de maquinaria pesada en construcción](/posts/tipos-de-maquinaria-pesada-en-construccion/).
Un buen plan preventivo, como el del
[checklist de mantenimiento de retroexcavadora](/posts/mantenimiento-retroexcavadora-checklist-intervalos/),
es lo que hace válidos los factores de reparación de este método.

**Fuentes:** manual de control de producción, cálculo de costos horarios e
inversiones en maquinaria publicado en [Maquinarias
Pesadas](https://www.maquinariaspesadas.org/blog/2498-manual-control-produccion-costos-operacion-hora-inversiones).
Valores referenciales; prevalece el manual de servicio del equipo.
