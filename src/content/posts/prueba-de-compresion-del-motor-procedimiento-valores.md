---
title: "Prueba de compresión del motor: procedimiento, valores y diagnóstico"
published: 2026-12-19
draft: false
featured: false
description: "Prueba de compresión del motor paso a paso: en seco y húmeda, valores en gasolina y diésel, diferencia entre cilindros, prueba de fugas y cómo interpretarla."
category: mecanica-automotriz
formato: guia
nivel: intermedio
tags:
  - "prueba-de-compresion"
  - "compresion-del-motor"
  - "prueba-de-fugas"
  - "diagnostico-motor"
  - "mecanica-automotriz"
image: https://res.cloudinary.com/vadks4nc/image/upload/f_auto,q_auto/mundo-ingenieria/motores/prueba-de-compresion-del-motor-procedimiento-valores
author: redaccion-tecnica
reviewedBy: redaccion-tecnica
aiAssisted: true
faq:
  - q: "¿Cuánta compresión debe tener un motor de gasolina de 4 cilindros?"
    a: "La cifra correcta es la que publica el fabricante para ese motor, y no depende del número de cilindros sino de la relación de compresión, el diseño del árbol de levas y la altitud. Si no tiene el dato, una referencia aproximada es sumar uno a la relación de compresión y leer el resultado en bar: un 10:1 rondaría 11 bar, unos 160 psi. Más que el número exacto, importa que los cuatro cilindros den lecturas parecidas."
  - q: "¿Se puede medir la compresión con el motor frío?"
    a: "Se puede, pero los valores salen más bajos y menos parejos, porque las holguras de pistones, anillos y válvulas son mayores en frío y el aceite está más espeso. Las fuentes piden hacerla a temperatura de trabajo. Si el motor no arranca y no hay otra opción, mida en frío, compare los cilindros entre sí y no saque conclusiones del valor absoluto."
  - q: "¿Qué significa que un cilindro marque cero de compresión?"
    a: "Que la cámara no retiene nada: una válvula que no cierra (por un resorte roto, una varilla doblada, una leva gastada o una válvula doblada tras saltarse la banda), un pistón perforado o una biela rota. Si varios cilindros marcan cero o casi cero a la vez, sospeche primero de la distribución. Una prueba de fugas indicará por dónde sale el aire antes de desarmar."
  - q: "¿Qué es mejor, la prueba de compresión o la prueba de fugas?"
    a: "Se complementan. El compresómetro es barato, rápido y muestra si el motor está parejo con el arrancador girando. La prueba de fugas usa aire de un compresor con el pistón quieto en el punto muerto superior y dice en qué porcentaje se pierde y por dónde: admisión, escape, cárter o refrigerante. Lo habitual es hacer primero la de compresión y usar la de fugas en el cilindro sospechoso."
  - q: "¿La altura sobre el nivel del mar baja la compresión?"
    a: "Sí. El cilindro se llena con aire más ligero y la presión final es menor aunque el motor esté sano. En Ciudad de México, Bogotá o Cusco una lectura algo más baja que la de fábrica puede ser normal. Por eso conviene comparar cilindros entre sí y, si quiere seguir el desgaste, anotar las lecturas de cada servicio en el mismo lugar."
sources:
  - title: "Manual: procedimiento para medir la compresión en vehículos — Mecánico Automotriz"
    url: "https://www.mecanicoautomotriz.org/697-manual-mecanica-automotriz-procedimiento-medir-compresion-vehiculos"
  - title: "Manual: pruebas de motores, fugas y compresión — Mecánico Automotriz"
    url: "https://www.mecanicoautomotriz.org/706-manual-motores-pruebas-fugas-compresion"
  - title: "Manual: compresión en los cilindros del motor — Mecánico Automotriz"
    url: "https://www.mecanicoautomotriz.org/728-manual-mecanica-automotriz-compresion-cilindros-motor"
related:
  - sistema-de-distribucion-motor-correa-cadena-componentes
  - bujias-encendido-grado-termico-instalacion-diagnostico
  - pistones-anillos-camisas-motor-diesel-desgaste
---

La **prueba de compresión del motor** es el primer examen que debería pasar
cualquier motor antes de cambiar bujías, limpiar inyectores o culpar a la
computadora. Con un manómetro de bajo costo, el compresómetro, se mide la
presión que alcanza cada cilindro mientras el arrancador gira el cigüeñal. Si
esa presión es baja o dispareja, ningún afinado corregirá la falta de potencia,
el ralentí inestable o el humo: primero hay que encontrar la fuga.

Esta guía reúne tres documentos de taller: un procedimiento del programa de
capacitación GM ASEP dictado con la ESPE de Ecuador, un manual de diagnóstico
con prueba de fugas y motores diésel, y un informe de práctica con lecturas
reales de un motor de cuatro cilindros. El dato que manda siempre es el del
fabricante de su motor.

## Qué es la compresión del motor de un auto

En la carrera de compresión el pistón sube con las dos válvulas cerradas y
comprime la mezcla (o solo el aire, en el diésel) dentro de la cámara de
combustión. La **compresión** es la presión que alcanza esa carga antes del
encendido. Para lograrla, el informe de práctica enumera cinco requisitos: que
las válvulas asienten, que los anillos sellen el contorno del pistón, que la
junta de culata (empaque de cabeza) selle la unión con el bloque, que las bujías
enrosquen bien y que bloque y culata no tengan grietas.

No hay que confundirla con la **relación de compresión**, que es geométrica:
el volumen sobre el pistón en el punto muerto inferior dividido entre el
volumen en el punto muerto superior. El manual de pruebas la expresa como
(V1 + V2) ÷ V1, donde V1 es la cámara y V2 el volumen barrido. Puede calcularla
con la [calculadora de cilindrada y relación de compresión](/herramientas/calculadora-de-cilindrada-motor/).

El informe de práctica ilustra la relación con un 3.0 L de seis cilindros,
pero escribe "0.500 ml" por cilindro y "0.050 ml" de cámara para 9:1. Son
500 cm³, y la cámara correcta es 500 ÷ (9 − 1) = **62,5 cm³**. La idea de fondo
sí vale: a mayor relación de compresión, mayor presión medida.

## Síntomas de compresión baja del motor

El manual de diagnóstico y el informe de práctica coinciden en los síntomas:
humo de cualquier color (negro, azul o blanco), falta de potencia, consumo
elevado de combustible, ralentí inestable, problemas de arranque, apagones
frecuentes y consumo de agua o refrigerante.

En el mismo manual, Fiat agrega señales de desgaste interno: rastros de aceite
en las bujías, manchas de aceite en la punta del tubo de escape y consumo de
aceite excesivo. Como referencia de ese fabricante, el máximo para los motores
del **Fiat Uno** es **un cuarto de galón (946 cm³) cada 3.000 km**.

## Cómo medir la compresión del motor paso a paso

Necesita un compresómetro con adaptador de rosca para la bujía, una batería
bien cargada y una hoja para anotar. El procedimiento del programa GM ASEP,
completado con los otros dos documentos, es este:

1. **Caliente el motor.** El programa GM pide al menos **10 minutos** de
   funcionamiento; el informe de práctica, una temperatura de **85 a 95 °C** o
   la que indique el fabricante.
2. **Anule el encendido.** Desconecte la alimentación de 12 V de la bobina (o
   el negativo en vehículos antiguos). En sistemas DIS, según GM, basta con
   quitar el conector de **3 o 4 cables** de señales de control y tierras.
   Marque la posición de cada cable para volver a conectarlo igual.
3. **Anule la inyección**, por ejemplo con el fusible o el relevador (relé) de
   la bomba de combustible. Las fuentes no lo mencionan, pero evita lavar las
   paredes del cilindro con gasolina y dañar el catalizador.
4. **Limpie con aire alrededor de las bujías** para que no caiga tierra al
   cilindro y **retire todas**. Su aspecto también informa; vea cómo leerlas
   en la guía de [bujías de encendido](/posts/bujias-encendido-grado-termico-instalacion-diagnostico/).
5. **Enrosque el compresómetro** en el cilindro 1, cuidando que selle por
   completo el orificio.
6. **Pise el embrague, acelere a fondo y dé marcha.** GM indica de **5 a 7
   segundos**, hasta que la aguja deje de subir; el informe de práctica usó
   **4 o 5 segundos**.
7. **Observe la primera subida de la aguja.** Según GM, ese primer pulso revela
   el estado de los anillos (en algunos países, rines o aros).
8. **Anote la lectura máxima**, descargue el manómetro y repita en cada
   cilindro con el mismo número de pulsos o de segundos.

## Prueba húmeda: aceite en el cilindro

Si un cilindro sale bajo, eche por el orificio de la bujía una pequeña cantidad
de aceite de motor (el informe de práctica usó **aproximadamente una cuchara**)
y repita la medición. El aceite sella momentáneamente el contorno del pistón:

- **La lectura sube mucho:** la fuga está en los anillos o en el cilindro
  desgastado.
- **La lectura no cambia o sube poco:** la fuga va "hacia arriba", por las
  válvulas o la junta de culata.

GM resume el comportamiento así: con anillos defectuosos la compresión es baja
en el primer ciclo, tiende a subir en los siguientes sin llegar a la normal y
**mejora notablemente con aceite**; con válvulas defectuosas es baja en el
primer ciclo, **no sube** en los siguientes y **no mejora** con aceite.

## Valores de compresión: gasolina y diésel

| Dato | Valor | Fuente |
|---|---|---|
| Mínimo a velocidad de arranque (gasolina) | 6,3 kg/cm² (90 psi) | Programa GM ASEP |
| Diferencia máxima entre cilindros | Menos de 0,7 kg/cm² (10 psi) | Programa GM ASEP |
| Diferencia máxima entre cilindros | 10 % | Manual de diagnóstico |
| Regla sin dato de fábrica (gasolina) | Relación de compresión + 1, en bar (9:1 → 10 bar) | Manual de diagnóstico |
| Chevrolet 250, 6 cilindros, al nivel del mar | 130 psi | Programa GM ASEP |
| El mismo motor en la Ciudad de México | 115 psi aprox. | Programa GM ASEP |
| Diésel, especificación típica | 27 a 35 bar (400 a 500 psi) | Manual de diagnóstico |
| Diésel, cilindro 5 bar (75 psi) más bajo | Fallas de combustión, marcha áspera | Manual de diagnóstico |

### Compresión del motor de gasolina

La regla de "relación de compresión + 1" es solo orientativa: un 9:1 rondaría
10 bar (145 psi). La lectura real depende también del cruce de válvulas, del
régimen de arranque y de la altitud: el Chevrolet 250 del programa GM pierde
unos **15 psi** en la Ciudad de México, casi un 12 %. En Bogotá, Quito o La Paz
pasa lo mismo. Para pasar de una unidad a otra, el manual usa **1 bar = 14,5038 psi** y
**1 psi = 0,068947 bar**, y puede comprobarlo con el
[conversor de presión](/herramientas/conversor-presion-torque/).

### Compresión del motor diésel

El diésel enciende por la temperatura del aire comprimido, así que necesita
mucha más presión y un equipo distinto. El manual de diagnóstico indica:

- Usar un manómetro de alta presión con **adaptador especial** para el orificio
  del inyector (boquilla) o de la bujía incandescente (de precalentamiento),
  según recomiende el fabricante.
- **Retirar todos** los inyectores o bujías incandescentes, para que el motor
  gire lo más rápido posible.
- **Desconectar el solenoide de corte de combustible**, para que no llegue
  combustible a los inyectores.
- Si un cilindro queda fuera de los 27 a 35 bar típicos, el motor arrancará con
  dificultad o no arrancará, porque es la compresión la que inflama el gasóleo.

En la prueba húmeda de un diésel use muy poco aceite: la cámara es pequeña y un
exceso de líquido puede trabar el pistón o doblar una biela. En motores con
árbol de levas en la culata (OHC) movido por banda, el manual recuerda revisar
también la banda de distribución.

## Cómo interpretar la prueba de compresión del motor

Primero compruebe que cada lectura alcance la especificación y que la
diferencia entre cilindros no pase del 10 %. Calcúlela respecto del cilindro
más alto: (máxima − mínima) ÷ máxima × 100. Si algo no cuadra, las fuentes dan
estas pautas:

| Resultado | Causa probable | Cómo confirmarlo |
|---|---|---|
| Todas las lecturas parejas y en especificación | Motor sano; la aguja sube rápido y uniforme | Siga con el diagnóstico de encendido o inyección |
| Un cilindro bajo que mejora mucho con aceite | Anillos gastados, pegados o rotos; cilindro desgastado | Humo azul, consumo de aceite, prueba de fugas por el cárter |
| Un cilindro bajo que no mejora con aceite | Válvula quemada, doblada o que no asienta; resorte vencido | Prueba de fugas: aire por admisión o escape |
| Dos cilindros vecinos bajos | Junta de culata dañada o mal apretada; leva dañada entre ambos | Agua o aceite en los cilindros, burbujas en el radiador |
| Un cilindro en cero o casi cero | Pistón perforado, biela rota, válvula pegada, varilla doblada, leva gastada | Prueba de fugas y endoscopio antes de desarmar |
| Todos bajos y no mejoran con aceite | Distribución fuera de tiempo (banda o cadena saltada) | Marcas de sincronización |
| Todos bajos tras exceso de combustible | Cilindros "lavados": la gasolina quitó la película de aceite | Repetir después de corregir la inyección |
| Uno o más muy por encima de la especificación | Acumulación de carbón en pistón y cámara | Inspección con endoscopio; descarbonizar o desmontar la culata |

El manual de diagnóstico recuerda que el carbón solo se elimina con un proceso
químico de descarbonización o quitando la culata para limpiar la cabeza del
pistón y la zona de válvulas. Para la junta, el programa GM agrega que suelen
aparecer indicios de agua o aceite en los cilindros afectados. Si sospecha de
la distribución, revise primero la
[correa o cadena de distribución](/posts/sistema-de-distribucion-motor-correa-cadena-componentes/).

## Ejemplo práctico: lecturas de un motor de 4 cilindros

**Caso real del informe de práctica.** El motor dio en seco 1,00, 1,02, 0,99 y
1,02 MPa, es decir, **10,0, 10,2, 9,9 y 10,2 bar** (145, 148, 144 y 148 psi).
La diferencia es (10,2 − 9,9) ÷ 10,2 = **2,9 %**, muy por debajo del 10 %.
Con una cuchara de aceite en cada cilindro midió:

| Cilindro | Seco | Húmedo | Aumento |
|---|---|---|---|
| 1 | 10,0 bar (145 psi) | 11,1 bar (161 psi) | +11 % |
| 2 | 10,2 bar (148 psi) | 12,0 bar (174 psi) | +18 % |
| 3 | 9,9 bar (144 psi) | 11,8 bar (171 psi) | +19 % |
| 4 | 10,2 bar (148 psi) | 12,5 bar (181 psi) | +23 % |

El informe concluye que los anillos de los cuatro cilindros están gastados o
pegados. Conviene matizarlo: el aceite sube algo la lectura incluso en un motor
sano, y el informe no da la especificación de ese motor. Si el dato de fábrica
ronda los 10 bar, el motor está parejo y sano para su kilometraje.

**Caso ilustrativo con un cilindro malo.** Suponga un 4 cilindros de gasolina
que en seco marca 175, 170, 120 y 172 psi (**12,1, 11,7, 8,3 y 11,9 bar**):

- Todos superan el mínimo de 90 psi, pero la diferencia del cilindro 3 es
  (175 − 120) ÷ 175 = **31 %**, tres veces el 10 % admitido.
- En húmedo, si el cilindro 3 sube a 125 psi (8,6 bar), apenas un 4 %, la fuga
  está en una válvula. Si sube a 165 psi (11,4 bar), un 38 %, son los anillos.
- Si además el cilindro 2 hubiera marcado 125 psi, dos cilindros vecinos bajos
  apuntarían a la junta de culata.

## Prueba de fugas de cilindro: porcentajes y por dónde sale el aire

El manual de diagnóstico considera la prueba de fugas (*leak-down*) **la más
confiable** para medir la hermeticidad de la cámara. Se inyecta aire a presión
por el orificio de la bujía y el probador indica qué porcentaje se pierde.
Como sigue a la prueba de compresión, no hace falta volver a calentar el
motor:

1. Motor apagado. Retire el purificador (filtro) de aire.
2. Deje la mariposa de aceleración **completamente abierta**.
3. Lleve el cilindro a probar al **punto muerto superior de compresión**.
4. Instale el medidor en el lugar de la bujía y **póngalo en cero** antes de
   cada lectura.
5. Inyecte aire, lea el porcentaje y escuche por dónde sale.

Sujete el cigüeñal con una llave: el aire a presión puede hacerlo girar de
golpe si el pistón no está justo en el punto muerto.

<figure class="diagram">
<svg viewBox="0 0 760 520" role="img" aria-label="Prueba de fugas de cilindro: el probador se conecta en el orificio de la bujía con el pistón en el punto muerto superior de compresión. Si el aire sale por la admisión falla la válvula de admisión; si sale por el escape, la válvula de escape; si sale por el tapón de aceite o la varilla, los anillos; si aparecen burbujas en el radiador o pasa al cilindro vecino, la junta de culata o una grieta" style="width:100%;height:auto;font-family:inherit">
<rect x="0" y="0" width="760" height="520" rx="14" fill="#f8fafc"/>
<text x="380" y="30" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">Prueba de fugas: por dónde escapa el aire</text>
<rect x="275" y="48" width="110" height="46" rx="8" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/>
<circle cx="303" cy="71" r="13" fill="#ffffff" stroke="#0369a1" stroke-width="2"/>
<circle cx="357" cy="71" r="13" fill="#ffffff" stroke="#0369a1" stroke-width="2"/>
<line x1="303" y1="71" x2="310" y2="62" stroke="#0f172a" stroke-width="2"/>
<line x1="357" y1="71" x2="350" y2="64" stroke="#0f172a" stroke-width="2"/>
<text x="400" y="66" font-size="12" font-weight="700" fill="#0369a1">Probador de fugas</text>
<text x="400" y="82" font-size="11" fill="#334155">aire del compresor</text>
<line x1="330" y1="94" x2="330" y2="132" stroke="#0369a1" stroke-width="3"/>
<rect x="200" y="120" width="260" height="58" rx="4" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
<path d="M200 140 H245 V170" fill="none" stroke="#94a3b8" stroke-width="10"/>
<path d="M460 140 H415 V170" fill="none" stroke="#94a3b8" stroke-width="10"/>
<line x1="250" y1="124" x2="250" y2="174" stroke="#1d4ed8" stroke-width="3"/>
<rect x="236" y="172" width="28" height="5" fill="#1d4ed8"/>
<line x1="410" y1="124" x2="410" y2="174" stroke="#b91c1c" stroke-width="3"/>
<rect x="396" y="172" width="28" height="5" fill="#b91c1c"/>
<rect x="323" y="128" width="14" height="32" fill="#cbd5e1" stroke="#334155" stroke-width="1"/>
<line x1="200" y1="181" x2="460" y2="181" stroke="#c2410c" stroke-width="4" stroke-dasharray="8 4"/>
<rect x="215" y="184" width="230" height="20" fill="#dbeafe"/>
<text x="330" y="198" text-anchor="middle" font-size="11" fill="#1e3a8a">cámara con aire a presión</text>
<rect x="180" y="184" width="32" height="150" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1"/>
<rect x="448" y="184" width="32" height="150" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1"/>
<line x1="214" y1="184" x2="214" y2="350" stroke="#334155" stroke-width="3"/>
<line x1="446" y1="184" x2="446" y2="350" stroke="#334155" stroke-width="3"/>
<rect x="218" y="205" width="224" height="70" rx="4" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>
<line x1="218" y1="216" x2="442" y2="216" stroke="#334155" stroke-width="2"/>
<line x1="218" y1="226" x2="442" y2="226" stroke="#334155" stroke-width="2"/>
<line x1="218" y1="236" x2="442" y2="236" stroke="#334155" stroke-width="2"/>
<text x="330" y="258" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Pistón en PMS</text>
<line x1="330" y1="275" x2="330" y2="340" stroke="#475569" stroke-width="6"/>
<path d="M200 350 H460 V410 H200 Z" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
<text x="330" y="385" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Cárter</text>
<path d="M200 140 H150" fill="none" stroke="#1d4ed8" stroke-width="3"/>
<path d="M154 134 L144 140 L154 146 Z" fill="#1d4ed8"/>
<text x="20" y="128" font-size="12" font-weight="700" fill="#1d4ed8">Sale por la admisión</text>
<text x="20" y="160" font-size="12" fill="#334155">válvula de admisión</text>
<path d="M460 140 H608" fill="none" stroke="#b91c1c" stroke-width="3"/>
<path d="M606 134 L616 140 L606 146 Z" fill="#b91c1c"/>
<text x="740" y="126" text-anchor="end" font-size="12" font-weight="700" fill="#b91c1c">Sale por el escape</text>
<text x="740" y="160" text-anchor="end" font-size="12" fill="#334155">válvula de escape</text>
<path d="M216 240 V380 H150" fill="none" stroke="#7c3aed" stroke-width="3"/>
<path d="M154 374 L144 380 L154 386 Z" fill="#7c3aed"/>
<text x="20" y="368" font-size="12" font-weight="700" fill="#7c3aed">Tapón de aceite</text>
<text x="20" y="384" font-size="12" font-weight="700" fill="#7c3aed">o varilla</text>
<text x="20" y="402" font-size="12" fill="#334155">anillos y cilindro</text>
<path d="M460 181 H500 V215 H608" fill="none" stroke="#c2410c" stroke-width="3"/>
<path d="M606 209 L616 215 L606 221 Z" fill="#c2410c"/>
<text x="740" y="203" text-anchor="end" font-size="12" font-weight="700" fill="#c2410c">Cilindro vecino</text>
<text x="740" y="235" text-anchor="end" font-size="12" fill="#334155">junta entre dos cilindros</text>
<path d="M443 192 L466 270 H608" fill="none" stroke="#0e7490" stroke-width="3"/>
<path d="M606 264 L616 270 L606 276 Z" fill="#0e7490"/>
<text x="740" y="258" text-anchor="end" font-size="12" font-weight="700" fill="#0e7490">Burbujas en el radiador</text>
<text x="740" y="290" text-anchor="end" font-size="12" fill="#334155">junta de culata o grieta</text>
<text x="20" y="196" font-size="11" fill="#c2410c">junta de culata</text>
<line x1="108" y1="192" x2="196" y2="182" stroke="#c2410c" stroke-width="1"/>
<text x="20" y="276" font-size="11" fill="#1d4ed8">camisa de agua</text>
<line x1="106" y1="272" x2="178" y2="262" stroke="#1d4ed8" stroke-width="1"/>
<rect x="30" y="428" width="700" height="78" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
<text x="46" y="452" font-size="12" fill="#0f172a">Fuga según el manual de pruebas de motor: 5–10 % motor en perfecto estado · 20 % aún muy bueno · 30–35 % aceptable</text>
<text x="46" y="474" font-size="12" fill="#0f172a">Criterio de Fiat citado en la misma fuente: con más de 10 % de fuga hay que intervenir el motor</text>
<text x="46" y="496" font-size="12" fill="#0f172a">Ponga en cero el probador antes de cada lectura y compare siempre los cilindros entre sí</text>
</svg>
<figcaption>Prueba de fugas de cilindro: el lugar por donde escapa el aire indica la pieza que falla. Porcentajes del manual de pruebas de motor citado en el texto. Ilustración propia, no a escala.</figcaption>
</figure>

Según el manual, un motor en perfectas condiciones tiene **entre 5 y 10 %** de
fuga, con **20 %** sigue en muy buenas condiciones y del **30 al 35 %** aún es
aceptable. En el mismo documento, Fiat es más exigente: **si la fuga supera el
10 %, hay que intervenir el motor**. El criterio cambia con el probador y la
marca; en la práctica, muchos talleres investigan cualquier cilindro por encima
del 20 % o que fugue bastante más que los demás.

| Dónde escapa el aire | Pieza que falla |
|---|---|
| Por el cuerpo de aceleración, el carburador o el múltiple de admisión | Válvula de admisión |
| Por el tubo de escape | Válvula de escape |
| Por la tapa de llenado de aceite o el tubo de la varilla, como neblina grasosa | Anillos y cilindro |
| Burbujas en el radiador al quitar la tapa | Junta de culata o grieta en culata o bloque |
| Entre bloque y culata, o fuga alta en dos cilindros contiguos | Junta de culata |

Las burbujas en el radiador se confirman también con las pruebas del
[sistema de refrigeración](/posts/sistema-de-refrigeracion-motor-componentes-refrigerante-fallas/).
Si el aire sale por el cárter, la guía de
[pistones, anillos y camisas](/posts/pistones-anillos-camisas-motor-diesel-desgaste/)
explica el sellado y el *blow-by*.

## Compresión relativa del motor con osciloscopio

La **compresión relativa** no mide presión: compara cilindros por la
corriente del motor de arranque. Con la inyección anulada, una pinza
amperimétrica en el cable de la batería muestra en el osciloscopio un pico por
cada carrera de compresión. Un pico más bajo señala el cilindro que comprime
menos; la señal del sensor de leva indica cuál es. Es rápida y no exige sacar
bujías, pero no da valores absolutos: confirme con compresómetro y prueba de
fugas. Este método no aparece en las fuentes.

## Errores comunes

- **Medir con el motor frío o con la batería débil.** Las lecturas bajan y se
  vuelven disparejas; un arrancador lento falsea todo el resultado.
- **Dejar la mariposa cerrada.** El cilindro no se llena y todos los valores
  salen bajos.
- **Sacar solo la bujía del cilindro medido.** El manual de diagnóstico lo
  hace así, pero con todas fuera, como pide GM, el motor gira más rápido y
  parejo, y las lecturas se comparan mejor.
- **No anular la inyección.** Se lavan los cilindros con gasolina y la prueba
  repetida sale peor cada vez.
- **Echar demasiado aceite en la prueba húmeda**, sobre todo en diésel.
- **Afinar un motor con compresión dispareja.** El programa GM es claro: el
  problema mecánico se corrige antes de continuar con el afinado.
- **Olvidar la altitud.** Una lectura algo baja a 2.000 m puede ser normal si
  todos los cilindros están parejos.

## Para seguir leyendo

Si el problema está en las válvulas o en su mando, revise la guía de
[cigüeñal, cojinetes y válvulas del motor diésel](/posts/ciguenal-cojinetes-valvulas-motor-diesel/)
y la de la
[cabeza de cilindros y balancines del Cummins](/posts/cabeza-cilindros-balancines-cummins/).
Para ver cómo se aplica la prueba de compresión dentro de un plan de
mantenimiento de maquinaria, lea el
[mantenimiento del motor Deutz: aceite, compresión y culata](/posts/mantenimiento-motor-deutz-aceite-compresion-culata/).

**Fuentes:** procedimiento para medir la compresión del
programa GM ASEP con la ESPE, publicado en
[Mecánico Automotriz](https://www.mecanicoautomotriz.org/697-manual-mecanica-automotriz-procedimiento-medir-compresion-vehiculos);
manual de diagnóstico con prueba de compresión, motores diésel y prueba de fugas
en
[Mecánico Automotriz](https://www.mecanicoautomotriz.org/706-manual-motores-pruebas-fugas-compresion);
e informe de práctica de compresión en los cilindros en
[Mecánico Automotriz](https://www.mecanicoautomotriz.org/728-manual-mecanica-automotriz-compresion-cilindros-motor).
El caso ilustrativo con un cilindro malo, la anulación de la inyección, la
precaución con aceite en el diésel, la compresión relativa con osciloscopio y
la corrección del cálculo de la cámara son criterios generales no incluidos en
las fuentes. Valores referenciales; prevalece el manual de servicio del
vehículo.
