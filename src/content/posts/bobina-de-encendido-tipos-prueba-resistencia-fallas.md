---
title: "Bobina de encendido: tipos, prueba de resistencia y síntomas de falla"
published: 2026-12-16
draft: false
featured: false
description: "Cómo funciona la bobina de encendido, sus tipos (convencional, DIS y lápiz), valores de resistencia de Bosch, Hella y Toyota, cómo medirla y por qué falla."
category: mecanica-automotriz
formato: guia
nivel: intermedio
tags:
  - "bobina-de-encendido"
  - "sistema-de-encendido"
  - "fallas-de-encendido"
  - "diagnostico-automotriz"
  - "electricidad-automotriz"
image: https://res.cloudinary.com/vadks4nc/image/upload/f_auto,q_auto/mundo-ingenieria/electricidad-automotriz/bobina-de-encendido-tipos-prueba-resistencia-fallas
author: redaccion-tecnica
reviewedBy: redaccion-tecnica
aiAssisted: true
faq:
  - q: "¿Se puede seguir manejando con una bobina de encendido dañada?"
    a: "Solo lo indispensable para llegar al taller. El cilindro que no recibe chispa sigue recibiendo gasolina, y esa mezcla cruda pasa al escape y recalienta el catalizador hasta dañarlo. Además, la unidad de control puede pasar a modo de emergencia y limitar la potencia. Si la luz de check engine parpadea, la falla es severa: reduzca la velocidad y evite cargas fuertes."
  - q: "¿Si falla una bobina tipo lápiz hay que cambiar todas?"
    a: "No es obligatorio. Cada bobina de una chispa trabaja por su cuenta, así que basta con reemplazar la que está abierta o en corto. Conviene cambiar todas solo si tienen muchos kilómetros y ya fallaron varias, o si el pozo de las bujías tuvo aceite o agua que pudo afectar a las demás. Siempre revise también la bujía de ese cilindro."
  - q: "¿Cómo sé si la falla es la bobina o la bujía?"
    a: "Intercambie la bobina sospechosa con la de otro cilindro y borre los códigos. Si el fallo se muda al nuevo cilindro (por ejemplo, de P0303 a P0302), la culpable es la bobina; si se queda en el mismo cilindro, revise la bujía, el inyector y la compresión. Hacer lo mismo con las bujías confirma el diagnóstico."
  - q: "¿Una bobina de encendido de moto se prueba igual que la de un auto?"
    a: "El principio es el mismo: un primario de pocos ohmios y un secundario de miles de ohmios que se miden con el multímetro. Lo que cambia son los valores y, en algunas motos, el tipo de encendido, como los de descarga capacitiva (CDI). Use siempre la tabla del manual de servicio de su modelo, porque los rangos de una bobina de auto no aplican."
  - q: "¿Qué pasa si pongo una bobina sin resistor en un auto que lo lleva, o al revés?"
    a: "Si la bobina pide resistor externo y se instala sin él, circula demasiada corriente y se recalienta. Si se agrega un resistor a una bobina que no lo necesita, la corriente baja y la chispa pierde fuerza. Por eso hay que verificar en la etiqueta o en la tabla del fabricante si el modelo trabaja con 12 V directos o con 7 a 10 V a través de un resistor."
sources:
  - title: "Manual: bobinas de encendido, funciones, diagnóstico y localización de averías — Mecánico Automotriz"
    url: "https://www.mecanicoautomotriz.org/1882-manual-bobinas-encendido-funciones-diagnostico-localizacion-averias"
  - title: "Manual: bobinas de encendido, función, estructura, chispa, averías y diagnosis — Mecánico Automotriz"
    url: "https://www.mecanicoautomotriz.org/1906-manual-bobinas-encendido-funcion-estructura-chispa-averias-diagnosis"
  - title: "Catálogo de bobinas de encendido Bosch de resina asfáltica: especificaciones — Mecánico Automotriz"
    url: "https://www.mecanicoautomotriz.org/1935-catalogo-bobinas-encendido-bosch-resina-asfaltica-especificaciones"
  - title: "Manual: sistema de encendido, bobina, distribuidor, bujías y transistores — Mecánico Automotriz"
    url: "https://www.mecanicoautomotriz.org/1100-manual-sistema-encendido-bobina-distribuidor-bujias-transistores"
related:
  - sistema-de-encendido-convencional-transistorizado-electronico
  - bujias-encendido-grado-termico-instalacion-diagnostico
  - como-usar-un-multimetro-automotriz-voltaje-bateria-continuidad
---

La bobina de encendido convierte los 12 V de la batería en los miles de
voltios que necesita la bujía para hacer saltar la chispa. Cuando falla, el
motor tiembla, pierde fuerza, enciende la luz de check engine y guarda códigos
P030X. Se puede revisar con un multímetro, siempre que tenga a mano los valores
correctos.

Esta guía reúne tres fuentes de fabricante: los folletos técnicos de **Hella**
sobre bobinas, el **catálogo de bobinas Bosch** de resina asfáltica con sus
tablas de resistencia y el **manual de adiestramiento de Toyota** (programa
TEAM) del sistema de encendido, con las pruebas de un motor Toyota 2E. Cada
número indica de cuál sale.

## Cómo funciona la bobina de encendido

La bobina es un transformador elevador. Según Hella, tiene un **núcleo de
hierro laminado** que refuerza el campo magnético, un **secundario** de hilo de
0,05 a 0,1 mm con unas **50.000 vueltas** y un **primario** de hilo lacado de
0,6 a 0,9 mm enrollado alrededor del secundario. La relación de vueltas es de
aproximadamente **1:100**.

Los bornes siguen la norma alemana: **15** (positivo), **1** (negativo, hacia
el ruptor o el transistor) y **4** (alta tensión). Hella aclara que primario y
secundario comparten la conexión del borne 1, un arreglo que llama "circuito
de ahorro".

El manual de Toyota explica el principio con dos efectos. Por
**autoinducción**, la bobina frena los cambios de su propia corriente, así que
esta tarda en llegar a su máximo. Por **inducción mutua**, cuando cambia la
corriente del primario se induce tensión en el secundario. Mientras el
primario conduce, se forma el campo magnético; cuando el platino, el
transistor o la ECU cortan la corriente, el campo desaparece de golpe y aparece
la alta tensión. Toyota resume que esa tensión crece con el flujo magnético,
con el número de vueltas y con la rapidez del cambio: la corriente primaria
debe ser alta y el corte, rápido.

<figure class="diagram">
<svg viewBox="0 0 760 480" role="img" aria-label="Esquema de una bobina de encendido. A la izquierda, la batería de 12 V alimenta el borne 15 del primario; el primario termina en el borne 1, conectado a un módulo o ECU que corta la corriente. El secundario, de unas 50.000 vueltas, sale por el borne 4 hacia la bujía y comparte conexión con el borne 1. A la derecha, tres tipos de bobina: convencional con distribuidor y cuatro bujías, doble chispa que alimenta los cilindros 1 y 4 a la vez, y bobina lápiz de una chispa sobre cada bujía con diodo de alta tensión" style="width:100%;height:auto;font-family:inherit">
<rect x="0" y="0" width="760" height="480" rx="14" fill="#f8fafc"/>
<text x="380" y="32" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">Bobina de encendido: principio y tipos (esquema)</text>
<rect x="20" y="50" width="360" height="360" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
<text x="200" y="72" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Principio (bobina convencional)</text>
<rect x="36" y="80" width="80" height="40" rx="6" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/>
<text x="76" y="97" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Batería</text>
<text x="76" y="112" text-anchor="middle" font-size="11" fill="#334155">12 V</text>
<path d="M116 100 H165 V130" fill="none" stroke="#0369a1" stroke-width="2"/>
<text x="156" y="142" text-anchor="end" font-size="11" fill="#0369a1">borne 15 (+)</text>
<path d="M165 130 a10 10 0 0 1 0 20 a10 10 0 0 1 0 20 a10 10 0 0 1 0 20 a10 10 0 0 1 0 20 a10 10 0 0 1 0 20 a10 10 0 0 1 0 20" fill="none" stroke="#1d4ed8" stroke-width="2.5"/>
<text x="150" y="196" text-anchor="end" font-size="12" font-weight="700" fill="#1d4ed8">Primario</text>
<text x="150" y="211" text-anchor="end" font-size="11" fill="#334155">hilo 0,6–0,9 mm</text>
<line x1="188" y1="120" x2="188" y2="262" stroke="#475569" stroke-width="3"/>
<line x1="195" y1="120" x2="195" y2="262" stroke="#475569" stroke-width="3"/>
<path d="M217 110 a5 5 0 0 0 0 10 a5 5 0 0 0 0 10 a5 5 0 0 0 0 10 a5 5 0 0 0 0 10 a5 5 0 0 0 0 10 a5 5 0 0 0 0 10 a5 5 0 0 0 0 10 a5 5 0 0 0 0 10 a5 5 0 0 0 0 10 a5 5 0 0 0 0 10 a5 5 0 0 0 0 10 a5 5 0 0 0 0 10 a5 5 0 0 0 0 10 a5 5 0 0 0 0 10 a5 5 0 0 0 0 10 a5 5 0 0 0 0 10" fill="none" stroke="#b91c1c" stroke-width="1.8"/>
<text x="232" y="181" font-size="12" font-weight="700" fill="#b91c1c">Secundario</text>
<text x="232" y="196" font-size="11" fill="#334155">≈50.000 vueltas</text>
<text x="232" y="211" font-size="11" fill="#334155">hilo 0,05–0,1 mm</text>
<path d="M217 110 V90 H340 V150" fill="none" stroke="#b91c1c" stroke-width="2"/>
<text x="278" y="106" text-anchor="middle" font-size="11" fill="#b91c1c">borne 4 (alta tensión)</text>
<rect x="330" y="150" width="20" height="40" rx="4" fill="#e2e8f0" stroke="#475569" stroke-width="1.5"/>
<rect x="326" y="190" width="28" height="18" rx="2" fill="#94a3b8" stroke="#475569" stroke-width="1.5"/>
<line x1="340" y1="208" x2="340" y2="220" stroke="#475569" stroke-width="2"/>
<path d="M334 228 H346" fill="none" stroke="#475569" stroke-width="2"/>
<path d="M337 221 L343 224 L337 227" fill="none" stroke="#ea580c" stroke-width="1.5"/>
<text x="340" y="246" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Bujía</text>
<path d="M165 250 V300" fill="none" stroke="#1d4ed8" stroke-width="2"/>
<text x="156" y="282" text-anchor="end" font-size="11" fill="#1d4ed8">borne 1 (−)</text>
<path d="M217 270 V284 H165" fill="none" stroke="#b91c1c" stroke-width="1.5" stroke-dasharray="4 3"/>
<text x="232" y="276" font-size="11" fill="#334155">unión con borne 1</text>
<text x="232" y="291" font-size="11" fill="#334155">(circuito de ahorro)</text>
<rect x="100" y="300" width="130" height="50" rx="8" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
<text x="165" y="321" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Módulo o ECU</text>
<text x="165" y="338" text-anchor="middle" font-size="11" fill="#334155">corta el primario</text>
<line x1="165" y1="350" x2="165" y2="362" stroke="#475569" stroke-width="2"/>
<line x1="153" y1="362" x2="177" y2="362" stroke="#475569" stroke-width="2"/>
<line x1="158" y1="367" x2="172" y2="367" stroke="#475569" stroke-width="2"/>
<line x1="162" y1="372" x2="168" y2="372" stroke="#475569" stroke-width="2"/>
<text x="200" y="396" text-anchor="middle" font-size="12" fill="#0f172a">Núcleo de hierro laminado · relación ≈ 1:100</text>
<rect x="400" y="50" width="340" height="360" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
<text x="570" y="72" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Tipos de bobina (según Hella)</text>
<text x="412" y="100" font-size="12" font-weight="700" fill="#0f172a">Convencional + distribuidor</text>
<rect x="420" y="115" width="40" height="50" rx="6" fill="#e0e7ff" stroke="#4338ca" stroke-width="2"/>
<text x="440" y="144" text-anchor="middle" font-size="10" fill="#0f172a">bobina</text>
<line x1="460" y1="140" x2="508" y2="140" stroke="#b91c1c" stroke-width="2"/>
<circle cx="530" cy="140" r="22" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
<text x="530" y="144" text-anchor="middle" font-size="10" fill="#0f172a">distrib.</text>
<path d="M552 140 L607 150 M552 140 L637 150 M552 140 L667 150 M552 140 L697 150" fill="none" stroke="#b91c1c" stroke-width="1.5"/>
<rect x="600" y="150" width="14" height="26" rx="3" fill="#e2e8f0" stroke="#475569"/>
<rect x="630" y="150" width="14" height="26" rx="3" fill="#e2e8f0" stroke="#475569"/>
<rect x="660" y="150" width="14" height="26" rx="3" fill="#e2e8f0" stroke="#475569"/>
<rect x="690" y="150" width="14" height="26" rx="3" fill="#e2e8f0" stroke="#475569"/>
<text x="652" y="191" text-anchor="middle" font-size="11" fill="#334155">4 bujías</text>
<text x="412" y="184" font-size="11" fill="#334155">bornes 15, 1 y 4</text>
<line x1="410" y1="200" x2="730" y2="200" stroke="#e2e8f0" stroke-width="1.5"/>
<text x="412" y="218" font-size="12" font-weight="700" fill="#0f172a">Doble chispa (DIS, chispa perdida)</text>
<line x1="447" y1="252" x2="500" y2="252" stroke="#b91c1c" stroke-width="2"/>
<line x1="560" y1="252" x2="610" y2="252" stroke="#b91c1c" stroke-width="2"/>
<rect x="500" y="232" width="60" height="40" rx="6" fill="#e0e7ff" stroke="#4338ca" stroke-width="2"/>
<text x="530" y="256" text-anchor="middle" font-size="10" fill="#0f172a">bobina</text>
<rect x="440" y="237" width="14" height="30" rx="3" fill="#e2e8f0" stroke="#475569"/>
<rect x="610" y="237" width="14" height="30" rx="3" fill="#e2e8f0" stroke="#475569"/>
<text x="447" y="286" text-anchor="middle" font-size="11" fill="#334155">cil. 1</text>
<text x="617" y="286" text-anchor="middle" font-size="11" fill="#334155">cil. 4</text>
<text x="640" y="248" font-size="11" fill="#334155">1-4 y 2-3</text>
<text x="640" y="264" font-size="11" fill="#334155">a la vez</text>
<line x1="410" y1="306" x2="730" y2="306" stroke="#e2e8f0" stroke-width="1.5"/>
<text x="412" y="328" font-size="12" font-weight="700" fill="#0f172a">Una chispa (bobina lápiz o COP)</text>
<rect x="440" y="340" width="34" height="44" rx="6" fill="#e0e7ff" stroke="#4338ca" stroke-width="2"/>
<text x="457" y="366" text-anchor="middle" font-size="10" fill="#0f172a">COP</text>
<rect x="450" y="384" width="14" height="16" rx="3" fill="#e2e8f0" stroke="#475569"/>
<text x="500" y="352" font-size="11" fill="#334155">una bobina por cilindro, montada</text>
<text x="500" y="368" font-size="11" fill="#334155">sobre la bujía; diodo de alta</text>
<text x="500" y="384" font-size="11" fill="#334155">tensión y, a veces, borne 4b</text>
<text x="500" y="400" font-size="11" fill="#334155">para vigilar la chispa</text>
<rect x="20" y="422" width="720" height="44" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
<text x="380" y="449" text-anchor="middle" font-size="12" fill="#0f172a">Al cortar el primario: 300–400 V autoinducidos × relación ≈ 1:100 → 30.000–40.000 V en la bujía</text>
</svg>
<figcaption>La batería carga el campo magnético a través del primario; al cortarse la corriente, el secundario entrega la alta tensión. A la derecha, las tres familias de bobinas que describe Hella. Ilustración propia, no a escala, con datos de construcción de Hella.</figcaption>
</figure>

## Ejemplo: de 12 V a más de 30.000 V

Toyota usa en su manual una bobina de **3 Ω** con **12 V**. Por la ley de Ohm:

> I = V ÷ R = 12 V ÷ 3 Ω = **4 A**

Si multiplicara los 12 V por la relación 1:100 obtendría solo 1.200 V. La
clave está en el corte: al abrirse el circuito, el primario genera por
autoinducción un pico de **300 a 400 V** según Hella (Toyota habla de **unos
500 V** en el primario y **unos 30 kV** en el secundario).

> 300 V × 100 = 30.000 V · 400 V × 100 = 40.000 V

Coincide con Hella, que da hasta **40 kV** según el tipo de bobina. Para
repasar el cálculo de corriente, vea la
[ley de Ohm con ejercicios en circuitos de 12 V y 24 V](/posts/ley-de-ohm-formula-potencia-ejercicios-resueltos/).

## Bobina con resistor externo: el detalle que quema bobinas

Muchas bobinas de platino y de los primeros encendidos electrónicos trabajan
con un **resistor en serie** (resistencia o balastro). Toyota explica que así
la bobina lleva menos vueltas, la corriente sube más rápido y la tensión
secundaria cae menos a altas revoluciones: su ejemplo compara una bobina de
3,0 Ω con otra de 1,5 Ω más un resistor de 1,5 Ω. Durante el arranque, el
circuito **puentea el resistor** con el switch en START para compensar la
caída de tensión de la batería.

El catálogo Bosch permite ver qué pasa si se instala mal. La bobina
**9 220 081 067** (KW-12 V) tiene un primario de **1,2 a 1,6 Ω**, pide un
pre-resistor de **0,8 Ω** y se alimenta con **7 a 10 V**. Con 12 V y un
primario de 1,4 Ω:

| Instalación | Resistencia total | Corriente | Tensión en la bobina |
|---|---|---|---|
| Con resistor de 0,8 Ω | 2,2 Ω | 12 ÷ 2,2 ≈ 5,5 A | 5,5 × 1,4 ≈ 7,6 V |
| Sin resistor | 1,4 Ω | 12 ÷ 1,4 ≈ 8,6 A | 12 V |

Con el resistor, la bobina queda dentro de lo que exige Bosch; sin él, la
corriente sube más de 50 % y la bobina se recalienta. Al revés, un resistor
donde no corresponde baja la potencia de encendido. Bosch aclara que algunas
de sus bobinas rojas lo necesitan y otras no, y que ninguna bobina Bosch lo
trae incorporado: revise la etiqueta o la tabla de aplicaciones.

## Tipos de bobina de encendido

Hella clasifica las bobinas según cómo se reparte la alta tensión:

| Tipo | Dónde se usa | Salidas de alta | Detalle clave |
|---|---|---|---|
| Convencional (cilíndrica) | Con distribuidor | 1 (borne 4) | Bornes 15, 1 y 4; en encendido transistorizado puede traer caja de conexiones integrada |
| Doble chispa (DIS o chispa perdida) | Número par de cilindros, sin distribuidor | 2 (bornes 4 y 4a) | En 4 cilindros, una bobina para 1-4 y otra para 2-3 |
| Cuatro chispas | 4 cilindros | 4 | Dos primarios, un secundario y cascadas de diodos |
| Una chispa (lápiz o COP) | Una por cilindro, sobre la bujía | 1 | Diodo de alta tensión; a veces borne 4b |

La de **doble chispa** dispara dos chispas a la vez: una en el cilindro que
está en explosión y otra en el que está en escape, desfasado 360°. La unidad de
control elige la bobina con la señal del sensor del cigüeñal.

La de **una chispa** va en la culata, encima de la bujía. Su **diodo de alta
tensión** suprime la "chispa de cierre", un pulso de polaridad contraria que
aparece al conectar el primario. Si tiene borne 4b, el secundario va a masa a
través de una resistencia donde la unidad de control mide la corriente de
chispa para vigilar el encendido.

Las cilíndricas también difieren por dentro. Bosch fabrica desde 1974 bobinas
de **resina asfáltica** en lugar de aceite: el aceite puede hervir, gotea si
la bobina va con la salida hacia abajo, y los encendidos electrónicos piden
**más de 26.000 V**, que las bobinas de aceite no siempre entregan. Para ver la
bobina dentro de cada generación de encendido, consulte la guía del
[sistema de encendido convencional, transistorizado y electrónico](/posts/sistema-de-encendido-convencional-transistorizado-electronico/).

## Valores de resistencia de la bobina de encendido

Rangos de referencia de Hella (mandan los datos del fabricante) y valores en
frío del manual de Toyota:

| Sistema | Primario | Secundario |
|---|---|---|
| Bobina de encendido transistorizado (Hella) | 0,5–2,0 Ω | 8,0–19,0 kΩ |
| Bobina de encendido electrónico con mapa (Hella) | 0,5–2,0 Ω | 8,0–19,0 kΩ |
| Una chispa o doble chispa, encendido integral (Hella) | 0,3–1,0 Ω | 8,0–15,0 kΩ |
| Toyota 2E, bobina convencional | 1,3–1,6 Ω | 10,7–14,5 kΩ |
| Toyota, bobina en el distribuidor (IIA) | 1,2–1,5 Ω | 10,2–13,8 kΩ |

Toyota da además **1,3 a 1,5 Ω** para el resistor externo de la bobina
convencional. Fichas del catálogo Bosch para bobinas cilíndricas de 12 V:

| Código Bosch | Alimentación | Tensión máx. | Primario | Secundario | Uso |
|---|---|---|---|---|---|
| 9 220 081 039 | 12 V | 24.000 V | 3,1–4,2 Ω | 4,8–8,2 kΩ | Platino, 4 cil. |
| 9 220 081 054 | 12 V | 26.000 V | 2,9–3,8 Ω | 6,5–10,8 kΩ | Platino, 4 y 6 cil. |
| 9 220 081 067 | 7–10 V | 28.000 V | 1,2–1,6 Ω | 5,2–8,8 kΩ | Con resistor 0,8 Ω |
| 9 220 081 072 | 7–10 V | 28.000 V | 1,6–2,2 Ω | 6,5–10,8 kΩ | Con resistor 0,8 Ω |
| 9 220 081 077 | 12 V | 28.000 V | 1,5–2,0 Ω | 4,8–8,2 kΩ | Electrónico |
| 9 220 081 091 | 12 V | 28.000 V | 0,9–1,5 Ω | 4,5–7,0 kΩ | Fiat, Mini-TSZ-I |
| 9 220 081 097 | 12 V | 34.000 V | 0,9–1,5 Ω | 4,4–7,0 kΩ | Electrónico |
| 9 220 081 098 | 12 V | 34.000 V | 1,0–1,2 Ω | 5,0–6,2 kΩ | Electrónico |
| F 000 ZS0 002 | 12 V | 28.000 V | 1,2–1,4 Ω | 7,5–9,8 kΩ | Electrónico |
| F 000 ZS0 003 | 12 V | 28.000 V | 1,3–1,6 Ω | 13,5–15,5 kΩ | Electrónico |
| F 000 ZS0 004 | 7–10 V | 28.000 V | 1,3–1,5 Ω | 6,3–8,0 kΩ | Con resistor 0,8 Ω |

Las bobinas de platino tienen primarios de 3 a 4 Ω; las de encendido
electrónico bajan a 1–2 Ω y entregan más tensión. Una lectura "rara" puede ser
normal para otro tipo de bobina: compare siempre con la ficha exacta.

## Cómo medir la resistencia de la bobina con multímetro

Con la bobina desconectada y el motor frío:

1. **Escala de ohmios más baja y puntas juntas.** Esa lectura es la
   resistencia de los cables y hay que restarla; en un primario de 0,5 Ω pesa
   mucho.
2. **Primario:** entre el positivo (borne 15) y el negativo (borne 1). En
   bobinas con conector, Hella mide entre los pines 1 y 2.
3. **Secundario:** en escala de kΩ. En la bobina del Toyota 2E, entre el
   positivo y la torre de alta tensión; en una doble chispa, entre sus dos
   salidas de alta.
4. **Compare** con la ficha. Infinito indica bobinado abierto; un valor muy
   bajo sugiere espiras en corto.

**Ejemplo con la Bosch F 000 ZS0 003.** Puntas juntas: 0,2 Ω. Primario:
1,7 Ω, es decir, 1,7 − 0,2 = 1,5 Ω, dentro de 1,3–1,6 Ω. Secundario: 14,2 kΩ,
dentro de 13,5–15,5 kΩ. Pasa la prueba estática.

**Bobinas con diodo.** Hella advierte que en ellas no se puede medir el
secundario con el óhmetro. Conecte la batería en serie con el secundario y un
voltímetro: en el sentido de paso del diodo debe marcar tensión y, al invertir
la polaridad, no. Si no marca en ningún sentido, el secundario está
interrumpido; si marca en ambos, el diodo está dañado.

Una resistencia correcta no garantiza que el aislamiento aguante decenas de
kilovoltios; para eso Hella recomienda el osciloscopio. Si es su primera vez
con el instrumento, revise
[cómo usar un multímetro en el carro](/posts/como-usar-un-multimetro-automotriz-voltaje-bateria-continuidad/).

## Pruebas con la bobina montada

- **Alimentación.** En el caso práctico de Hella, el conector de la bobina
  debe recibir **más de 10,5 V** con el switch en ON. En su árbol de
  diagnóstico para un VW con motor APQ (Motronic MP 9.0), el módulo de
  encendido pide más de 10,5 V en ON y **más de 9,0 V** dando arranque. Toyota
  pide **unos 12 V** en la entrada del resistor en ON y en el positivo de la
  bobina en START.
- **Señal de mando.** En ese VW, onda cuadrada de **más de 3,5 V** entre el
  módulo y la unidad de control al dar arranque, medida con osciloscopio.
- **Prueba de chispa.** Toyota indica sostener el cable de alta a **10–15 mm**
  de masa y dar arranque **1 a 2 segundos** como máximo, con los inyectores
  desconectados en motores EFI. Hella recomienda intercalar **más de 3 kΩ**
  entre la bobina y el descargador para proteger la etapa final del módulo.
- **Cables de alta.** Toyota fija un máximo de **25 kΩ por cable**.

## Síntomas de una bobina de encendido dañada

Hella enumera: el motor no arranca, falla el encendido, acelera mal o pierde
potencia, la unidad de control pasa a modo de emergencia, se enciende la luz de
motor y queda un código de avería.

Los códigos OBD2 de fallo de combustión son **P0300** (aleatorio o en varios
cilindros) y **P0301 en adelante**, donde el último número es el cilindro. Un
P0303 señala el cilindro 3, no la pieza culpable.

| Síntoma | Causa probable | Qué revisar |
|---|---|---|
| Tirones y P030X en un cilindro | Bobina lápiz abierta o bujía gastada | Intercambiar la bobina y ver si el código se muda |
| Fallo en 1 y 4, o en 2 y 3 | Bobina de doble chispa | Resistencia entre sus dos salidas |
| Gira pero no arranca | Sin alimentación, módulo o bobina | Tensión en borne 15 y prueba de chispa |
| Falla con humedad o tras lavar el motor | Resistencias de contacto, fisuras | Conectores, carcasa y capuchones |
| Falla al acelerar con carga | Aislamiento perforado | Osciloscopio; la resistencia puede salir bien |
| Bobinas que se queman seguido | Tensión baja o resistor mal elegido | Batería, cableado y tipo de bobina |

Hella aclara que no todo es eléctrico: un cilindro con baja compresión muestra
en el osciloscopio menos tensión de encendido que los demás.

## Caso real: P0303 en un Alfa Romeo 147

Hella documenta un **Alfa Romeo 147 1.6 TS** con doble encendido (dos bujías
por cilindro) y bobinas de doble chispa comandadas por la unidad de control:

1. El escáner mostró **P0303**, fallo de combustión en el cilindro 3.
2. Alimentación de la bobina: más de 10,5 V exigidos, **11,93 V** medidos.
3. Mando del primario con osciloscopio, con inyectores desconectados:
   correcto.
4. Primario: nominal 0,3–1,0 Ω, real **0,5 Ω**.
5. Secundario: nominal 8,0–15,0 kΩ, real **infinito**. Bobinado abierto.

Se cambió la bobina, se borró la memoria y se repitió la prueba de ruta con el
equipo conectado. Como todas las bobinas de ese auto son iguales, Hella sugiere
intercambiarlas para confirmar.

## Por qué falla una bobina de encendido

- **Cortocircuitos internos** por envejecimiento y sobrecalentamiento.
- **Tensión de alimentación baja.** Hella explica que alarga el tiempo de carga
  y sobrecarga la bobina o el módulo; el origen suele ser cableado defectuoso o
  batería débil. Toyota agrega que si la batería cae por debajo de unos
  **8 V** al dar arranque, la corriente primaria no alcanza su nivel. Revise la
  [batería automotriz](/posts/bateria-automotriz-partes-funcionamiento-electrolito/)
  y estime pérdidas con la
  [calculadora de caída de tensión](/herramientas/calculadora-caida-de-tension-cable/).
- **Daños mecánicos.** El aceite de una junta de tapa de válvulas en el pozo de
  las bujías deteriora el aislamiento, y los roedores muerden los cables;
  ambos generan arcos.
- **Fallos de contacto** por humedad, peores al lavar el motor o con sal en
  invierno.

## Qué bobina lleva su auto: Chevy, Tsuru, Vocho y motos

En búsquedas como "bobina de encendido Chevy", "Tsuru 3" o "Vocho", el tipo
cambia según el año y el motor, así que identifíquela en el vehículo:

1. **Un solo cable grueso a la tapa del distribuidor:** convencional (en
   sistemas como el IIA de Toyota, la bobina va dentro del distribuidor).
2. **Un bloque con dos o cuatro torres** y cables a las bujías, sin
   distribuidor: doble chispa o cuatro chispas.
3. **Una bobina sobre cada bujía**, sin cables de alta: lápiz o COP.
4. **Pines del conector:** con dos, el transistor está en la ECU; con tres o
   más, suele integrar el módulo, como la del VW APQ de Hella.
5. **Código de la etiqueta:** con él se busca la ficha exacta, como pide Bosch
   para saber si lleva resistor.

En **motos** el principio es el mismo, pero los rangos cambian y algunas usan
encendido CDI, que estas fuentes no cubren; use el manual de servicio.

## Precio de la bobina de encendido: qué lo determina

Las fuentes no dan precios, pero sí lo que distingue a una bobina de otra: el
tipo, si integra el módulo, la tensión (24.000 a 34.000 V en el catálogo
Bosch), el aislamiento y si pide resistor. Compare el mismo código o una
equivalencia con esas características; una más barata con otra resistencia
primaria puede recalentarse o dar chispa débil.

## Consejos para reemplazar la bobina

- **Apague el switch (contacto)** antes de soltar conectores: Hella advierte que tanto el
  secundario como el primario pueden causar lesiones graves.
- **Saque la bobina lápiz en vertical**, paralela al pozo y sin girarla, para
  no dañar el capuchón.
- **Revise el pozo:** si hay aceite o agua, corrija la fuga y revise las
  [bujías y su grado térmico](/posts/bujias-encendido-grado-termico-instalacion-diagnostico/).
- **Borre los códigos y haga una prueba de ruta** con el escáner conectado.

## Errores comunes

- **Cambiar la bobina solo por un P0303** sin intercambiarla antes: el mismo
  código lo dan una bujía, un inyector o baja compresión.
- **Olvidar la resistencia de las puntas** al medir primarios de menos de 1 Ω.
- **Dar por abierta una bobina con diodo** porque no marca continuidad.
- **Hacer la prueba de chispa con inyectores conectados** o por más de 2
  segundos: el combustible crudo daña el catalizador.
- **Instalar una bobina sin revisar si pide resistor.**

## Para seguir leyendo

Para interpretar los códigos P030X, repase el
[principio del OBD](/posts/principio-del-obd-como-funciona-el-diagnostico-a-bordo-vehiculos/);
para otras mediciones en el motor, siga con las
[pruebas de sensores EFI de gasolina con multímetro](/posts/pruebas-sensores-inyeccion-electronica-gasolina-multimetro/).

**Fuentes:** folletos de Hella sobre bobinas de encendido
([edición reciente](https://www.mecanicoautomotriz.org/1882-manual-bobinas-encendido-funciones-diagnostico-localizacion-averias)
y [edición anterior](https://www.mecanicoautomotriz.org/1906-manual-bobinas-encendido-funcion-estructura-chispa-averias-diagnosis)),
[catálogo de bobinas Bosch](https://www.mecanicoautomotriz.org/1935-catalogo-bobinas-encendido-bosch-resina-asfaltica-especificaciones)
y [manual de adiestramiento Toyota](https://www.mecanicoautomotriz.org/1100-manual-sistema-encendido-bobina-distribuidor-bujias-transistores),
publicados en Mecánico Automotriz. La edición anterior de Hella da el primario
en "0,2–3,0 kΩ", una errata que la reciente corrige a 0,2–3,0 Ω. Ambas dicen
que la doble chispa va en sistemas "con distribución de alta tensión"; en
realidad se usa sin distribuidor, como muestran sus figuras. Los cálculos de
corriente, la tabla de síntomas, los códigos P030X y la guía para identificar
la bobina son criterio general. Valores referenciales; prevalece el manual de
servicio del vehículo.
