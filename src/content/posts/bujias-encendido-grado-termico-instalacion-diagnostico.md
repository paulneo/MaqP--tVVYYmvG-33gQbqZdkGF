---
title: "Bujías: grado térmico, instalación y diagnóstico por su aspecto"
published: 2026-12-01
draft: false
featured: false
description: "Partes de la bujía, grado térmico, electrodos, calibración de la separación, par de apriete por tamaño de rosca y cómo leer el estado del motor en su aspecto."
category: mecanica-automotriz
formato: guia
nivel: intermedio
tags:
  - "bujias"
  - "grado-termico"
  - "sistema-de-encendido"
  - "diagnostico-de-motor"
  - "mecanica-automotriz"
image: https://res.cloudinary.com/vadks4nc/image/upload/f_auto,q_auto/mundo-ingenieria/electricidad-automotriz/bujias-encendido-grado-termico-instalacion-diagnostico
author: redaccion-tecnica
reviewedBy: redaccion-tecnica
aiAssisted: true
faq:
  - q: "¿Qué significa que una bujía sea fría o caliente?"
    a: "No se refiere a la temperatura que alcanza, sino a cuánto calor entrega a la culata. Una bujía fría tiene la punta del aislador corta y evacúa el calor con rapidez; una caliente tiene la punta larga y lo retiene. El fabricante del motor elige el grado que mantiene la punta dentro de su temperatura de trabajo, y ese es el que conviene instalar."
  - q: "¿Cada cuánto se cambian las bujías?"
    a: "Depende del material y del número de electrodos. El documento de referencia da como orientación unos 10 000 km para una bujía de cobre de un electrodo, hasta 20 000 km por electrodo en las de cobre multielectrodo y hasta 160 000 km en las de platino. El intervalo que manda es el del manual de mantenimiento de su vehículo."
  - q: "¿Con cuánta fuerza se aprieta una bujía?"
    a: "Con el par que indica el fabricante para ese tamaño de rosca, tipo de asiento y material de culata. Como referencia, una bujía de 14 mm con junta en culata de aluminio figura con 18 a 22 lb-pie en la tabla del documento, y una de asiento cónico necesita bastante menos. Sin torquímetro se usa el método de fracción de vuelta tras el apriete a mano."
  - q: "¿Por qué una bujía sale negra y con hollín?"
    a: "El hollín seco y esponjoso suele indicar mezcla demasiado rica, un problema en el encendido o mucho funcionamiento en frío. Si el depósito es húmedo y aceitoso, el origen es aceite que llega a la cámara por anillos o guías de válvula gastados, o por un sistema PCV defectuoso. Compare todas las bujías: si solo una está así, busque la causa en ese cilindro."
  - q: "¿Se puede cambiar el grado térmico que recomienda el fabricante?"
    a: "Solo tiene sentido en un motor modificado o que trabaja en condiciones muy distintas de las previstas. La regla es pasar al grado inmediato de la misma marca: más frío si la bujía se recalienta, más caliente si se ensucia. Cambiar la bujía no corrige un motor con desgaste o una mezcla mal ajustada."
sources:
  - title: "Manual de bujías: funciones, instalación, propiedades, componentes y diagnóstico — Mecánico Automotriz"
    url: "https://www.mecanicoautomotriz.org/1741-manual-bujias-funciones-instalacion-propiedades-componentes-diagnostico"
related:
  - afinacion-motores-carburados
  - pruebas-sensores-inyeccion-electronica-gasolina-multimetro
  - sensores-senales-sistema-de-control-electronico-motor
---

La bujía es una pieza pequeña que trabaja en condiciones extremas: recibe
decenas de miles de voltios y tiene una punta dentro de la cámara de
combustión mientras el otro extremo está al aire.
Cuando elige mal su grado térmico, la calibra mal o la aprieta de más, el
motor lo nota. Y cuando se la saca del motor, su aspecto cuenta mucho de lo
que pasa dentro del cilindro.

Esta guía resume un documento técnico sobre bujías que reúne varios textos,
entre ellos un artículo de divulgación de 1978 sobre diagnóstico. Algunas
referencias de ese material (platinos, carburador, distribuidor) son de
motores antiguos; se indican cuando aplica. Los valores son **referenciales**
y prevalece el manual de servicio de su vehículo.

## Qué hace una bujía

La bujía cumple dos funciones:

1. **Encender la mezcla.** Es el último eslabón del circuito de encendido.
   Recibe el alto voltaje de la bobina y produce un arco entre sus electrodos
   que inflama la mezcla de aire y combustible comprimida en el cilindro. Para
   el recorrido completo de esa energía, desde la batería hasta el cable de
   alta tensión, vea
   [el sistema de encendido convencional, transistorizado y electrónico](/posts/sistema-de-encendido-convencional-transistorizado-electronico/).
2. **Sacar calor de la cámara.** Funciona como intercambiador: el calor que
   absorbe la punta pasa por el aislador y el cuerpo metálico a la culata y,
   de ahí, al sistema de refrigeración. Esa capacidad de disipar calor es el
   **grado térmico**.

El cuerpo metálico, al estar enroscado en la culata, queda conectado a
masa. La descarga baja por el electrodo central y salta al electrodo lateral
porque es el camino más corto a masa. Si la corriente encuentra un camino más
corto antes de llegar ahí (un aislador sucio o agrietado, un capuchón
dañado), la chispa no se produce en la cámara y hay falla de encendido.

## Partes de la bujía

<figure class="diagram">
<svg viewBox="0 0 800 440" role="img" aria-label="Partes de una bujía: terminal, aislador cerámico con costillas, resistor supresor, hexágono, cuerpo metálico, junta, rosca, punta del aislador, electrodo central, electrodo lateral y separación; a la derecha, comparación de la punta del aislador en una bujía caliente y una fría con el recorrido del calor hacia la culata" style="width:100%;height:auto;font-family:inherit">
<defs>
<marker id="bj-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#b45309"/></marker>
</defs>
<rect x="0" y="0" width="800" height="440" rx="14" fill="#f8fafc"/>
<text x="250" y="26" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">Partes de la bujía</text>
<rect x="238" y="40" width="24" height="28" rx="3" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>
<rect x="225" y="68" width="50" height="110" rx="6" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<g stroke="#94a3b8" stroke-width="2">
<path d="M225 84 H275 M225 98 H275 M225 112 H275 M225 126 H275"/>
</g>
<path d="M250 68 V135" stroke="#64748b" stroke-width="2" stroke-dasharray="4 3"/>
<rect x="243" y="135" width="14" height="34" rx="2" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
<rect x="200" y="178" width="100" height="36" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>
<path d="M225 178 V214 M275 178 V214" stroke="#334155" stroke-width="1.5"/>
<rect x="210" y="214" width="80" height="36" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
<rect x="204" y="250" width="92" height="8" fill="#94a3b8" stroke="#334155" stroke-width="1.5"/>
<rect x="218" y="258" width="64" height="82" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
<g stroke="#64748b" stroke-width="1.5">
<path d="M218 270 L282 264 M218 282 L282 276 M218 294 L282 288 M218 306 L282 300 M218 318 L282 312 M218 330 L282 324"/>
</g>
<path d="M238 340 L262 340 L256 356 L244 356 Z" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<rect x="247" y="356" width="6" height="12" fill="#475569"/>
<path d="M278 340 V384 H240" fill="none" stroke="#475569" stroke-width="7"/>
<g stroke="#334155" stroke-opacity="0.7" stroke-width="1.2" fill="none">
<path d="M184 54 H236"/>
<path d="M184 100 H223"/>
<path d="M184 196 H198"/>
<path d="M184 254 H202"/>
<path d="M184 296 H216"/>
<path d="M184 348 L246 361"/>
<path d="M184 410 L246 375"/>
<path d="M277 80 H326"/>
<path d="M259 152 H326"/>
<path d="M292 232 H326"/>
<path d="M262 346 H326"/>
<path d="M282 388 L326 390"/>
</g>
<g font-size="13" fill="#0f172a">
<text x="180" y="58" text-anchor="end">Terminal</text>
<text x="180" y="104" text-anchor="end">Costillas del aislador</text>
<text x="180" y="192" text-anchor="end">Hexágono</text>
<text x="180" y="208" text-anchor="end" font-size="12" fill="#475569">5/8 o 13/16 pulg</text>
<text x="180" y="258" text-anchor="end">Junta (asiento plano)</text>
<text x="180" y="300" text-anchor="end">Rosca: 10 a 18 mm</text>
<text x="180" y="352" text-anchor="end">Electrodo central</text>
<text x="180" y="406" text-anchor="end">Separación</text>
<text x="180" y="422" text-anchor="end" font-size="12" fill="#475569">0,020 a 0,080 pulg</text>
<text x="330" y="84">Aislador cerámico</text>
<text x="330" y="156">Resistor supresor</text>
<text x="330" y="236">Cuerpo metálico</text>
<text x="330" y="350">Punta del aislador</text>
<text x="330" y="394">Electrodo lateral</text>
</g>
<rect x="490" y="44" width="290" height="340" rx="10" fill="#f1f5f9" stroke="#334155" stroke-width="1.5"/>
<text x="635" y="70" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Grado térmico</text>
<text x="635" y="88" text-anchor="middle" font-size="12" fill="#475569">corte de la punta del aislador</text>
<g fill="#cbd5e1" stroke="#334155" stroke-width="1.5">
<rect x="525" y="104" width="12" height="146"/>
<rect x="593" y="104" width="12" height="146"/>
<rect x="665" y="104" width="12" height="146"/>
<rect x="733" y="104" width="12" height="146"/>
<rect x="537" y="134" width="6" height="6"/>
<rect x="587" y="134" width="6" height="6"/>
<rect x="677" y="194" width="6" height="6"/>
<rect x="727" y="194" width="6" height="6"/>
</g>
<path d="M543 104 H587 V140 L573 236 H557 L543 140 Z" fill="#ffffff" stroke="#334155" stroke-width="1.5"/>
<path d="M683 104 H727 V200 L713 236 H697 L683 200 Z" fill="#ffffff" stroke="#334155" stroke-width="1.5"/>
<path d="M565 104 V246 M705 104 V246" stroke="#475569" stroke-width="4"/>
<path d="M561 228 L550 142 L531 137 L531 112" fill="none" stroke="#b45309" stroke-width="2.5" marker-end="url(#bj-arrow)"/>
<path d="M701 228 L688 198 L671 196 L671 172" fill="none" stroke="#b45309" stroke-width="2.5" marker-end="url(#bj-arrow)"/>
<g font-size="12" fill="#0f172a" text-anchor="middle">
<text x="565" y="274" font-size="13" font-weight="700">Caliente</text>
<text x="565" y="292">punta larga,</text>
<text x="565" y="308">disipa lento</text>
<text x="705" y="274" font-size="13" font-weight="700">Fría</text>
<text x="705" y="292">punta corta,</text>
<text x="705" y="308">disipa rápido</text>
<text x="635" y="342">Autolimpieza: sobre 350 a 500 °C</text>
<text x="635" y="362">Preencendido: sobre 800 a 950 °C</text>
</g>
</svg>
<figcaption>Partes principales de una bujía con junta de asiento plano y, a la derecha, la diferencia entre una bujía caliente y una fría: el calor de la punta (flecha) recorre el aislador hasta el asiento y pasa al cuerpo y a la culata. Ilustración propia, no a escala; las medidas son los rangos que cita el documento de referencia.</figcaption>
</figure>

Las partes que conviene reconocer:

- **Terminal**: donde se conecta el capuchón del cable o de la bobina. En
  algunas bujías la punta roscada viene separada.
- **Aislador cerámico**: aísla el electrodo central del cuerpo. Según el
  documento, debe resistir más de 40 000 V y choques térmicos, con la parte
  interior en la cámara y la exterior a temperatura ambiente, que puede ser
  bajo cero. Sus **costillas** alargan el camino superficial para que la
  corriente no salte por fuera con humedad.
- **Resistor**: elemento interno que reduce la interferencia en radio y
  equipos electrónicos. No todas las bujías lo llevan.
- **Hexágono**: donde se aplica la llave; las medidas habituales son 5/8 y
  13/16 de pulgada (el documento también cita hexágonos de 16 y 21 mm).
- **Junta**: hay una junta interna entre aislador y cuerpo que impide la
  fuga de gases, y una arandela exterior que sella contra la culata en las
  bujías de asiento plano.
- **Rosca**: su diámetro varía entre 10 y 18 mm. No confunda tres medidas
  distintas: hexágono, diámetro de rosca y **alcance** (largo de la rosca).
- **Electrodos**: el central lleva la corriente; el lateral está unido al
  cuerpo y, por lo tanto, a masa.

## Grado térmico: bujías calientes y frías

Una bujía no es fría o caliente por la temperatura que alcanza, sino por el
calor que transmite a la culata. Lo que cambia entre grados es la longitud
de la punta del aislador, es decir, la profundidad del hueco entre la
cerámica y el cuerpo roscado. También influyen los materiales del aislador y
del electrodo central.

La punta debe trabajar en una ventana de temperatura. Según el documento:

- Por debajo de unos **350 a 500 °C** (según el motor), los residuos de la
  combustión no se queman, se acumulan sobre el aislador y los electrodos y,
  en casos extremos, impiden la chispa.
- Por encima de unos **800 a 950 °C**, la punta incandescente puede encender
  la mezcla antes de la chispa (**preencendido**). Eso produce cascabeleo y
  puede acabar en detonación y daños graves.

| Característica | Bujía caliente | Bujía fría |
|---|---|---|
| Punta del aislador | Larga | Corta |
| Camino del calor | Largo, indirecto | Corto, directo |
| Disipación | Lenta, retiene calor | Rápida |
| Uso típico | Recorridos cortos en ciudad, baja velocidad | Carretera, alta velocidad, cargas altas |
| Riesgo si el grado no corresponde | Preencendido y cascabeleo | Acumulación de carbón y fallas |

El grado que necesita un motor depende de la temperatura de su cámara: la
relación de compresión, si es atmosférico o sobrealimentado y sus
condiciones de uso. Por eso la elección corresponde al fabricante del
vehículo. Cada fabricante de bujías usa su propia escala, con números,
letras o combinaciones; incluso la dirección de la escala cambia entre
marcas, y las tablas de equivalencias entre fabricantes son aproximadas.

El documento es claro en un punto: no se modifica un motor cambiando el
grado térmico, sino al revés. Solo tiene sentido salir del grado
recomendado en un motor modificado o con un uso muy distinto. En ese caso,
las reglas son:

1. Empiece con el grado que especifica el fabricante del vehículo (manual
   del propietario o etiqueta de servicio del compartimiento del motor).
2. Si la bujía se recalienta (aislador muy blanco o con ampollas, electrodos
   gastados antes de tiempo), pase al grado **inmediato más frío** de la
   misma marca.
3. Si se ensucia con aceite u hollín, pase al grado **inmediato más
   caliente** de la misma marca.

## Electrodos, asientos y alcance

**Número de electrodos.** Hay bujías de uno a cuatro electrodos laterales.
El documento aclara que el arco no salta a todos a la vez: salta al más
cercano y, cuando ese se aleja por desgaste, pasa al siguiente. Eso explica
su mayor duración, no una chispa más potente. Los motores rotativos usan
bujías con dos electrodos exteriores.

**Material.** El documento menciona electrodos de cobre, níquel, platino y
plata, con diferencias de conductividad y de precio. El cobre conduce bien
el calor pero se desgasta antes; el platino resiste mucho más la erosión. En
la práctica también son comunes las bujías de iridio, otro metal precioso de
larga duración.

**Asiento.** Las bujías de **asiento plano** llevan junta; las de **asiento
cónico** (ahusado) sellan directamente contra la culata y suelen ser más
delgadas. No son intercambiables: si el motor usa asiento cónico, no admite
una bujía con junta, y viceversa.

**Alcance.** La bujía de alcance corto es para culatas delgadas; la de
alcance largo, para culatas gruesas. Un alcance corto en una culata gruesa
deja los electrodos muy arriba y la chispa no enciende bien; un alcance
largo en una culata delgada mete la bujía demasiado en la cámara, con riesgo
de que el pistón o las válvulas la golpeen. En ambos casos queda rosca
expuesta a la carbonilla y luego cuesta sacar la bujía.

**Resistor.** Si el equipo original del vehículo usa bujías con resistor,
mantenga ese tipo. Hoy, además de evitar interferencias en la radio, protege
la electrónica del vehículo; vea cómo trabaja ese sistema en
[sensores y señales del control electrónico del motor](/posts/sensores-senales-sistema-de-control-electronico-motor/).

## Duración e intervalos de cambio

Con el uso, la chispa erosiona los electrodos y la separación crece. Una
separación mayor exige más voltaje; cuando el sistema no lo alcanza, sobre
todo a plena carga o alta velocidad, se pierden combustiones, se desperdicia
combustible y cae la potencia. El documento cita una prueba en la que una
sola bujía en falla de ocho elevó el consumo un 15,2 %.

Como orientación, el documento indica:

| Tipo de bujía | Duración orientativa |
|---|---|
| Cobre, un electrodo | Unos 10 000 km |
| Cobre, varios electrodos | Hasta 20 000 km por electrodo (hasta 80 000 km con cuatro) |
| Platino | Hasta 160 000 km, según el número de electrodos |

La calidad del combustible también influye; el intervalo válido es el del
plan de mantenimiento de su vehículo.

## Calibración de la separación

La separación entre electrodos varía según el motor, entre **0,020 y 0,080
pulgadas**. Una separación grande da una chispa más larga, pero necesita más
voltaje: las separaciones de 0,080 pulg solo funcionan con sistemas de
encendido de alto voltaje. Si la separación es excesiva, el voltaje no
alcanza; si es muy pequeña, la chispa es débil para encender la mezcla.

- Ajuste la separación al valor exacto del manual o de la etiqueta de
  servicio, aunque la bujía venga precalibrada de fábrica: ningún valor de
  fábrica sirve para todos los motores.
- Use un **calibrador de alambre redondo**. El calibrador de láminas planas
  da una lectura errónea porque el electrodo gastado no es plano.
- La medida es correcta cuando el alambre pasa con una ligera fricción.
- Calibre **doblando solo el electrodo lateral**, con la herramienta para
  bujías. Nunca doble el electrodo central: la bujía queda inservible.
- En bujías de platino o iridio de electrodo fino, siga las indicaciones del
  fabricante: muchas no admiten recalibrarse ni limpiarse.

## Desmontaje correcto

1. **Marque cada cable** con su cilindro antes de quitarlo. Cruzar cables
   hace que las bujías enciendan fuera de orden y puede dañar el motor.
2. Retire el capuchón girándolo un cuarto de vuelta mientras tira de él.
   **Nunca tire del cable**: se separan los hilos conductores y aparecen
   resistencia excesiva y fallas.
3. En culatas de aluminio, **deje enfriar el motor**: en caliente, las bujías
   se traban.
4. Afloje cada bujía una vuelta y sople con aire la suciedad alrededor
   antes de sacarla, para que no caiga dentro del cilindro.
5. Saque las bujías y guárdelas en orden por cilindro: sin esa relación, el
   diagnóstico por aspecto pierde valor.

Si una bujía se resiste, el documento sugiere desenroscarla un poco, poner
aceite liviano en la rosca expuesta, volver a enroscarla y esperar a que el
aceite penetre antes de intentarlo de nuevo. Basta una llave de bujías de 5/8
o 13/16 de pulgada con matraca y extensión, o una llave flexible si falta
espacio.

## Instalación y par de apriete

Una bujía floja deja escapar gases de combustión y se recalienta; una bujía
demasiado apretada puede dañar la rosca de la culata. El par cambia si la
culata es de hierro o de aluminio.

Antes de instalar:

- Limpie la rosca de la culata con la herramienta adecuada o un cepillo
  pequeño.
- Si reutiliza bujías de asiento plano, cambie la junta por una nueva.
- Enrosque **con los dedos** hasta el asiento, sin inclinarla. Una bujía
  torcida estropea la rosca de la culata, y la reparación requiere insertos.

El documento recomienda en culatas de aluminio una capa delgada de grasa de
grafito en los dos o tres primeros hilos. Como criterio general, algunos
fabricantes de bujías con cuerpo recubierto desaconsejan los antiadherentes,
y cualquier lubricante en la rosca hace que el mismo par apriete más.
Consulte las instrucciones del fabricante de la bujía.

La tabla del documento, en lb-pie, con su conversión aproximada a N·m:

| Tamaño de bujía | Culata de hierro | Culata de aluminio | Sin torquímetro (tras apriete a mano) |
|---|---|---|---|
| 10 mm | 8–12 lb-pie (11–16 N·m) | 8–12 lb-pie (11–16 N·m) | 3/8 a 1/2 vuelta* |
| 12 mm | 10–18 lb-pie (14–24 N·m) | 10–18 lb-pie (14–24 N·m) | 1/4 de vuelta |
| 14 mm, asiento con junta | 25–30 lb-pie (34–41 N·m) | 18–22 lb-pie (24–30 N·m) | 1/2 a 3/4 de vuelta |
| 14 mm, asiento cónico | 7–15 lb-pie (10–20 N·m) | 7–15 lb-pie (10–20 N·m) | Fracción pequeña** |
| 18 mm, asiento con junta | 32–38 lb-pie (43–52 N·m) | 28–34 lb-pie (38–46 N·m) | 1/2 a 3/4 de vuelta |
| 18 mm, asiento cónico | 15–20 lb-pie (20–27 N·m) | 15–20 lb-pie (20–27 N·m) | Fracción pequeña** |

\* Cifra poco legible en el original. \*\* La nota de la tabla, atribuida a
un fabricante de bujías, indica entre 1/32 y 1/16 de vuelta adicional tras
el apriete a mano.

Si necesita pasar otro valor de lb-pie a N·m, use el
[conversor de presión y torque](/herramientas/conversor-presion-torque/).
El valor del catálogo del fabricante de la bujía o del manual del vehículo
prevalece sobre esta tabla, que es antigua y general.

## Leer la bujía: diagnóstico por su aspecto

Las bujías son indicadores del estado del motor. Compárelas por cilindro: un
patrón en todas apunta a algo general (mezcla, encendido, grado térmico); un
patrón en una sola apunta a ese cilindro.

| Aspecto | Qué indica | Causas posibles según el documento |
|---|---|---|
| Depósito marrón claro o gris, rosca con las primeras cuerdas negras | Funcionamiento normal, grado térmico correcto | En motores con mezcla pobre y sin plomo el gris casi blanco es normal |
| Depósitos rojizos o amarillentos esponjosos | Normal con combustibles con aditivos metálicos | Aditivos del combustible |
| Hollín negro, seco y esponjoso | Mezcla rica o chispa débil | Filtro de aire tapado, falla en el circuito primario o los cables, arranques en frío sin calentar |
| Depósito negro aceitoso | Aceite en la cámara | Anillos de pistón o sellos de guía de válvula gastados, PCV defectuoso |
| Carbón negro duro | Aceite o bujía muy fría | Filtración de aceite, PCV, bujía demasiado fría o de tipo incorrecto |
| Bujía mojada de gasolina | No hay chispa o la mezcla es muy rica | Bujía demasiado fría, mezcla excesivamente rica |
| Depósitos granulares | Ingreso de suciedad | Falta de filtro de aire o filtro mal montado |
| Aislador glaseado o vidrioso | Depósitos fundidos por exceso de calor | Bujía demasiado caliente, refrigeración obstruida; arena que entró por un filtro mal sellado |
| Aislador blanco con ampollas, electrodos quemados | Preencendido | Bujía demasiado caliente, encendido muy adelantado, depósitos incandescentes, refrigeración o escape obstruidos |
| Punta del aislador rota, metal pasado al electrodo lateral | Detonación | Encendido muy adelantado, octanaje bajo, falla del sistema EGR |
| Partículas de aluminio sobre el aislador | Pistón fundido por recalentamiento | Encendido demasiado adelantado |
| Puente de carbón entre electrodos | Electrodos en corto | Depósitos de la cámara desprendidos al pisar a fondo tras mucho uso a baja carga |
| Franjas negras verticales en la parte superior del aislador | Fuga de gases por el cuerpo | Apriete excesivo o llave que deformó el cuerpo |

La **corona**, un resplandor de alto voltaje alrededor de bujías y cables
visible en la oscuridad y con humedad, es inofensiva según el documento. Distíngalo de una fuga de
corriente real, que se ve como arcos o marcas de carbón en el aislador o en
el capuchón y sí provoca fallas.

El documento describe además la limpieza con chorro de arena (nunca más de
5 segundos) y el limado de electrodos para reutilizar bujías. Es una
práctica de los años setenta: con bujías de metal precioso y el bajo costo
actual de las bujías, lo habitual es reemplazarlas.

## Cuando la bujía no es la culpable

Bujías nuevas suelen mejorar un motor que falla, pero solo por unos cientos
de kilómetros, porque exigen menos al sistema de encendido. Si la causa es
otra, la falla vuelve. El documento menciona platinos gastados, tapa del
distribuidor rajada, sincronización incorrecta o bobina débil; en un motor
moderno, el equivalente es una bobina o un cable en mal estado, un inyector
que gotea o un sensor que enriquece la mezcla. Revise esos componentes con
[las pruebas de sensores de inyección con multímetro](/posts/pruebas-sensores-inyeccion-electronica-gasolina-multimetro/).
Y si el motor gira lento al arrancar, el voltaje disponible para la chispa
baja: revise también
[la batería](/posts/bateria-automotriz-partes-funcionamiento-electrolito/).

De poco sirve una bujía cara con cables gastados o requemados: la energía se
pierde antes de llegar a la punta.

## Errores comunes

- **Cambiar el grado térmico para "corregir" un motor.** Esconde el síntoma
  y puede causar preencendido.
- **Instalar bujías precalibradas sin medir la separación.**
- **Usar calibrador de láminas planas** o doblar el electrodo central.
- **Apretar de más** o usar una llave que deforma el cuerpo de la bujía.
- **Enroscar con la llave desde el inicio**, con riesgo de cruzar la rosca.
- **Reutilizar la junta vieja** o montar una bujía con junta en un asiento
  cónico.
- **Sacar bujías con la culata de aluminio caliente.**
- **Tirar del cable** en lugar del capuchón, o desordenar los cables.
- **Culpar a la bujía** de fallas de encendido, mezcla o desgaste del motor.

## Para seguir leyendo

La bujía es el final de una cadena: empiece por
[el sistema de encendido convencional, transistorizado y electrónico](/posts/sistema-de-encendido-convencional-transistorizado-electronico/)
y, si trabaja con motores antiguos, complete con
[la afinación de motores carburados](/posts/afinacion-motores-carburados/).
Para motores con inyección, vea
[sensores y señales del control electrónico del motor](/posts/sensores-senales-sistema-de-control-electronico-motor/)
y [las pruebas de sensores con multímetro](/posts/pruebas-sensores-inyeccion-electronica-gasolina-multimetro/).

**Fuentes:** documento técnico de bujías publicado en
[Mecánico Automotriz](https://www.mecanicoautomotriz.org/1741-manual-bujias-funciones-instalacion-propiedades-componentes-diagnostico),
que reúne textos sobre funciones, grado térmico, componentes, instalación y
diagnóstico, incluido un artículo de divulgación de 1978. La conversión a
N·m es aproximada; las notas sobre bujías de iridio, antiadherentes y
electrónica moderna son criterios generales no incluidos en la fuente.
Valores referenciales; prevalece el manual de servicio del vehículo.
