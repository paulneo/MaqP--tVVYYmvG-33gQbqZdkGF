---
title: "Sistema de distribución del motor: correa, cadena, componentes y fallas"
published: 2026-12-05
draft: false
featured: false
description: "Cómo funciona la distribución del motor: tipos SV, OHV, OHC y DOHC, correa, cadena o engranajes, relación 2:1, cruce de válvulas y fallas de la correa dentada."
category: mecanica-automotriz
formato: guia
nivel: intermedio
tags:
  - "sistema-de-distribucion"
  - "correa-de-distribucion"
  - "cadena-de-distribucion"
  - "arbol-de-levas"
  - "mecanica-automotriz"
image: https://res.cloudinary.com/vadks4nc/image/upload/f_auto,q_auto/mundo-ingenieria/motores/sistema-de-distribucion-motor-correa-cadena-componentes
author: redaccion-tecnica
reviewedBy: redaccion-tecnica
aiAssisted: true
faq:
  - q: "¿Qué pasa si se rompe la correa de distribución con el motor en marcha?"
    a: "El árbol de levas se detiene al instante mientras el cigüeñal sigue girando por inercia. En un motor de interferencia, las válvulas que quedaron abiertas chocan con los pistones: lo habitual es encontrar válvulas dobladas y, en casos graves, guías, balancines o pistones dañados. En un motor sin interferencia el motor simplemente se apaga y, en principio, basta con instalar la correa nueva y sincronizar. En ambos casos no conviene intentar arrancar de nuevo antes de revisar."
  - q: "¿Es mejor un motor con cadena que uno con correa?"
    a: "Ninguno es mejor en todo. La cadena trabaja lubricada dentro del motor y suele diseñarse para durar mucho más, pero es más pesada, más ruidosa y, cuando se estira, obliga a cambiar también guías y tensor, con un trabajo más largo. La correa es silenciosa, liviana y barata, a cambio de un reemplazo programado. Lo decisivo es cumplir el plan de mantenimiento del fabricante para el sistema que tenga el motor."
  - q: "¿Cómo sé si la correa de distribución ya se debe cambiar?"
    a: "Primero, por el intervalo de kilometraje o tiempo del manual, lo que se cumpla antes, y antes aún si el vehículo trabaja en condiciones severas. Además, con la tapa retirada se buscan grietas en el dorso, dientes fisurados o faltantes, desgaste en los bordes y rastros de aceite o refrigerante. Si no hay registro del último cambio, lo prudente es reemplazarla, porque una inspección externa no garantiza que no vaya a fallar."
  - q: "¿Por qué se cambian el tensor y la bomba de agua junto con la correa?"
    a: "Porque giran con la correa y comparten su desgaste. Un rodillo con el rodamiento trabado o una bomba que se bloquea un instante puede cortar dientes o fisurar el dorso de una correa nueva en poco tiempo. Como el costo de mano de obra ya está pagado al desarmar el frente del motor, muchos fabricantes y talleres recomiendan reemplazar el conjunto en un solo trabajo."
  - q: "¿Qué es el cruce de válvulas y para qué sirve?"
    a: "Es el intervalo, cerca del punto muerto superior al final del escape, en que la válvula de admisión ya empezó a abrir y la de escape todavía no terminó de cerrar. Durante esos pocos grados la inercia de los gases que salen ayuda a arrastrar mezcla fresca hacia el cilindro y a barrer los gases quemados. Su duración se elige según el uso del motor: un cruce amplio favorece el llenado a alto régimen y empeora el ralentí."
sources:
  - title: "Manual: sistema de distribución de motores, componentes y funcionamiento — Mecánico Automotriz"
    url: "https://www.mecanicoautomotriz.org/1273-manual-sistema-distribucion-motores-componentes-funcionamiento"
  - title: "Manual: correas de distribución, estructura, diagnóstico y mantenimiento — Mecánico Automotriz"
    url: "https://www.mecanicoautomotriz.org/1553-manual-correas-distribucion-estructura-diagnostico-mantenimiento"
related:
  - ciguenal-cojinetes-valvulas-motor-diesel
  - funciones-y-estructura-de-las-valvulas-de-motor
  - sistema-de-refrigeracion-motor-componentes-refrigerante-fallas
---

En un motor de cuatro tiempos, el pistón y la combustión ponen la fuerza,
pero alguien tiene que decidir cuándo entra la mezcla y cuándo salen los
gases quemados. Ese trabajo lo hace el **sistema de distribución**: el
conjunto de piezas que abre y cierra las válvulas de admisión y escape en
sincronía exacta con el giro del cigüeñal. Si la sincronía se pierde unos
grados, el motor anda mal; si se pierde por completo, en muchos motores las
válvulas chocan con los pistones.

Esta guía se basa en dos manuales de formación: uno sobre los componentes de
la distribución y otro sobre el diagnóstico y mantenimiento de las correas
dentadas. Los procedimientos de cada motor (marcas, herramientas de bloqueo,
tensión, pares de apriete) están en el manual del fabricante.

## Qué hace la distribución y de qué está hecha

Sus piezas básicas son:

- **Válvulas**, con su asiento, guía, resorte, platillo (cazoleta) y
  seguros (medias chavetas).
- **Levas**, agrupadas en el **árbol de levas**.
- **Empujadores o taqués** (también llamados botadores o buzos), que reciben
  el empuje de la leva.
- **Balancines**, palancas que llevan el movimiento hasta la válvula cuando
  no hay mando directo.
- **Elementos de regulación**, que fijan la holgura de válvulas.
- **Transmisión de mando**: engranajes, cadena o correa dentada, con sus
  **tensores**, **rodillos guía** y **marcas de sincronización**.

La válvula se mantiene cerrada por el resorte y se abre por el empuje de la
leva. Su desplazamiento desde el cierre hasta la máxima apertura se llama
**alzada**. Según el manual, la cabeza tiene el borde tallado en cono,
normalmente a 45°, que asienta sobre un contracono de la culata (cabeza del
motor). La válvula de escape supera los **800 °C**, por eso se fabrica con
aceros aleados y suele ser más chica que la de admisión, que se refrigera con
la mezcla fresca. Para profundizar en la válvula misma, vea
[funciones y estructura de las válvulas de motor](/posts/funciones-y-estructura-de-las-valvulas-de-motor/).

### Leva y alzada, con un número

La leva tiene un **círculo base** (válvula cerrada), dos **flancos** (apertura
y cierre) y una **cresta** (máxima apertura). La válvula empieza a abrir en
el punto donde el círculo base se une con el primer flanco y termina de
cerrar donde el segundo flanco vuelve al círculo base.

El manual da una regla de diseño para la alzada: **h = d / 4**, donde d es el
diámetro del paso de la válvula. Con d = 32 mm, h = 8 mm. La razón es
geométrica: el área lateral del "cilindro" que se abre bajo la cabeza
(π × d × h = π × 32 × 8 ≈ 804 mm²) iguala el área del orificio
(π × 32² / 4 ≈ 804 mm²). Abrir más no agranda el paso útil y sí aumenta
cargas e inercias.

## Disposiciones: SV, OHV, OHC y DOHC

Las siglas, que a veces aparecen en la tapa de válvulas, describen dónde van
las válvulas y el árbol de levas:

- **SV (válvulas laterales).** Levas y válvulas al costado del cilindro.
  Simple, pero exige una cámara grande, de baja compresión y bajo rendimiento
  térmico.
- **OHV (válvulas en culata, árbol en el bloque).** La leva mueve un taqué,
  este una varilla y la varilla un balancín que empuja la válvula.
- **OHC (árbol de levas en culata).** El árbol acciona las válvulas por mando
  directo o con semibalancines. Sin varillas, hay menos inercia y el motor
  admite más revoluciones, a cambio de una transmisión larga.
- **DOHC (doble árbol en culata).** Un árbol para admisión y otro para
  escape; facilita las **cuatro válvulas por cilindro**, que mejoran el
  llenado y la refrigeración.

El manual de distribución llama a la OHV la disposición más extendida, algo
propio de la época en que fue escrito; el de correas reconoce que hoy domina
el árbol de levas en la culata.

| Disposición | Ubicación del árbol | Enlace con la válvula | Dónde se ve hoy |
| --- | --- | --- | --- |
| SV | Bloque, al lado del cilindro | Taqué directo | Motores antiguos |
| OHV | Bloque | Taqué, varilla y balancín | Diésel pesado, algunos V8 |
| OHC | Culata | Mando directo o semibalancín | Autos y camionetas |
| DOHC | Culata, dos árboles | Mando directo o semibalancín | La mayoría de autos actuales |

## La relación 2:1 y un ejemplo con dientes

En un ciclo de cuatro tiempos el cigüeñal da **dos vueltas (720°)** y cada
válvula abre **una sola vez**. Por eso el árbol de levas tiene que girar a la
**mitad de la velocidad** del cigüeñal. El manual lo traduce a mecánica:
el engranaje o piñón conducido (el del árbol) debe tener el doble de diámetro
que el conductor (el del cigüeñal); con correa o cadena, el doble de dientes.

**Ejemplo:** piñón de cigüeñal de **21 dientes** y piñones de árbol de levas
de **42 dientes**.

1. Relación: 42 / 21 = **2:1**.
2. Con el motor a **3.000 rpm**, el árbol gira a 3.000 / 2 = **1.500 rpm**.
   Cada válvula abre 1.500 veces por minuto, es decir, **25 veces por
   segundo**.
3. Cada diente del piñón del árbol equivale a 360° / 42 ≈ **8,6° de leva**,
   que son 8,6 × 2 ≈ **17,1° de cigüeñal**.

Ese último dato explica por qué un "salto" de la correa es tan serio:
**un solo diente** corrido desfasa la distribución unos 17° de cigüeñal en
este ejemplo, lo suficiente para que el motor arranque mal, pierda fuerza y
marque fallas. Con dos o tres dientes, en un motor de interferencia, ya puede
haber contacto entre válvulas y pistones.

<figure class="diagram">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 475" role="img" aria-label="Distribución DOHC por correa dentada: el piñón del cigüeñal de 21 dientes mueve con una correa los dos piñones de árbol de levas de 42 dientes, de admisión y de escape, y la bomba de agua; un tensor presiona el tramo izquierdo de la correa; cada piñón tiene una marca que debe coincidir con una referencia fija; la relación es 2 a 1" style="width:100%;height:auto;font-family:inherit">
<rect x="0" y="0" width="760" height="475" rx="14" fill="#f8fafc"/>
<text x="380" y="32" text-anchor="middle" font-size="17" font-weight="700" fill="#0f172a">Distribución DOHC por correa dentada</text>
<text x="250" y="68" text-anchor="middle" font-size="13" fill="#0f172a">Árbol de levas de admisión</text>
<text x="510" y="68" text-anchor="middle" font-size="13" fill="#0f172a">Árbol de levas de escape</text>
<path d="M356.5 405.2 L203.9 169.9 A55 55 0 0 1 250 85 L510 85 A55 55 0 0 1 564.5 132.9 L585.8 296.7 A26 26 0 0 1 571.9 323.1 L392.8 414.9 A28 28 0 0 1 356.5 405.2 Z" fill="none" stroke="#0f172a" stroke-width="6" stroke-linejoin="round"/>
<g fill="#e2e8f0" stroke="#334155" stroke-width="2.5"><circle cx="250" cy="140" r="52"/><circle cx="510" cy="140" r="52"/><circle cx="380" cy="390" r="25"/><circle cx="560" cy="300" r="23"/></g>
<g fill="none" stroke="#64748b" stroke-width="4" stroke-dasharray="4 4"><circle cx="250" cy="140" r="49"/><circle cx="510" cy="140" r="49"/><circle cx="380" cy="390" r="22"/></g>
<g fill="#ffffff" stroke="#334155" stroke-width="2"><circle cx="250" cy="140" r="14"/><circle cx="510" cy="140" r="14"/><circle cx="380" cy="390" r="8"/><circle cx="560" cy="300" r="8"/></g>
<text x="250" y="118" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">42 dientes</text>
<text x="510" y="118" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">42 dientes</text>
<circle cx="261" cy="283" r="15" fill="#fef3c7" stroke="#b45309" stroke-width="2.5"/>
<circle cx="261" cy="283" r="4" fill="#b45309"/>
<text x="238" y="288" text-anchor="end" font-size="13" fill="#0f172a">Tensor</text>
<text x="595" y="305" font-size="13" fill="#0f172a">Bomba de agua</text>
<text x="600" y="215" font-size="13" fill="#0f172a">Correa dentada</text>
<text x="340" y="440" text-anchor="end" font-size="13" fill="#0f172a">Piñón del cigüeñal</text>
<text x="340" y="456" text-anchor="end" font-size="12" font-weight="700" fill="#334155">21 dientes</text>
<g stroke="#dc2626" stroke-width="3"><line x1="250" y1="182" x2="250" y2="192"/><line x1="510" y1="182" x2="510" y2="192"/><line x1="380" y1="368" x2="380" y2="376"/></g>
<g fill="#fee2e2" stroke="#dc2626" stroke-width="2"><polygon points="244,208 256,208 250,198"/><polygon points="504,208 516,208 510,198"/><polygon points="374,348 386,348 380,357"/></g>
<text x="420" y="236" text-anchor="middle" font-size="15" font-weight="700" fill="#0f172a">Relación 2:1</text>
<text x="420" y="257" text-anchor="middle" font-size="13" fill="#334155">21 dientes en el cigüeñal,</text>
<text x="420" y="276" text-anchor="middle" font-size="13" fill="#334155">42 en cada árbol de levas</text>
<polygon points="424,452 436,452 430,442" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
<text x="444" y="452" font-size="12" fill="#334155">Marca del piñón frente a la referencia fija</text>
</svg>
<figcaption>Esquema de una distribución de doble árbol de levas en culata movida por correa dentada. El piñón del cigüeñal, con la mitad de dientes que los de los árboles, los hace girar a la mitad de su velocidad; el tensor mantiene tenso el tramo flojo y la correa también mueve la bomba de agua. En rojo, marcas de sincronización: cada piñón tiene una marca que debe coincidir con una referencia fija. Ilustración propia, no a escala; el recorrido de la correa, la posición de las marcas y la cantidad de rodillos cambian en cada motor.</figcaption>
</figure>

## Engranajes, cadena o correa

El manual describe tres formas de llevar el giro al árbol de levas, según la
distancia entre ejes:

- **Engranajes**, cuando el árbol está cerca del cigüeñal; si la distancia
  crece, se intercala un engranaje intermedio. En diésel pesados el tren de
  engranajes mueve también la bomba de inyección y la de aceite.
- **Cadena de rodillos con tensor**, con el árbol en la culata. El manual dice
  que el tensor elimina los desfases; en rigor, recoge la holgura, pero el
  alargamiento de la cadena sigue retrasando el árbol de levas. Pasado el
  límite del fabricante, se cambian cadena, guías y tensor.
- **Correa dentada**, frecuente en OHC y DOHC: silenciosa y de baja inercia,
  a cambio de un mantenimiento más exigente.

| Criterio | Engranajes | Cadena | Correa dentada |
| --- | --- | --- | --- |
| Distancia entre ejes | Corta o media | Larga | Larga |
| Lubricación | Aceite del motor | Aceite del motor | Seca, bajo tapa protectora |
| Ruido | Medio (bajo con dientes helicoidales) | Medio a alto | Bajo |
| Peso e inercia | Altos | Medios | Bajos |
| Desgaste típico | Juego entre dientes | Alargamiento, guías, tensor | Envejecimiento, dientes, dorso |
| Mantenimiento | Revisión en reparaciones mayores | Según manual o síntomas de estiramiento | Reemplazo programado obligatorio |
| Uso típico | Diésel pesado, OHV | Autos, motos, camionetas | Autos y camionetas |

## Sincronización y marcas de referencia

Para que las válvulas abran y cierren en los instantes que fijó el
fabricante, el árbol de levas y el cigüeñal tienen que montarse en una
posición relativa exacta. Por eso cada motor lleva **marcas de referencia**
en sus piñones o engranajes, en la tapa, en el volante o en la polea del
cigüeñal, que deben coincidir al instalar la transmisión. Algunas correas
traen además marcas impresas que se alinean con las de los piñones, y en
muchos motores la posición se fija con **herramientas de bloqueo** (calado de
la distribución), propias de cada fabricante.

El procedimiento general consiste en llevar el cilindro de referencia a la
posición indicada, comprobar que todas las marcas coincidan, montar la correa
o cadena sin forzarla, tensarla con el método especificado y girar el motor a
mano **dos vueltas completas en su sentido normal** para volver a comprobar
las marcas. Qué cilindro, qué marcas y qué herramienta son datos de cada
modelo.

### La holgura de válvulas

Entre la leva y la válvula queda un pequeño **huelgo** que absorbe la
dilatación. Con poca holgura, en caliente la válvula no cierra, hay fugas y se
quema; con demasiada, abre tarde, cierra temprano y el motor rinde menos y
hace ruido. Se mide con galgas; muchos motores actuales usan taqués
hidráulicos que la compensan solos.

## Diagrama de distribución: avances, retrasos y cruce

En el ciclo teórico las válvulas abren y cierran justo en los puntos muertos.
En el motor real abren y cierran gradualmente, y los gases tienen inercia, así
que el fabricante adelanta las aperturas y retrasa los cierres. Esas **cotas
de reglaje** se expresan en grados de cigüeñal:

- **AAA**: avance de apertura de admisión, antes del PMS.
- **RCA**: retraso de cierre de admisión, después del punto muerto inferior
  (PMI).
- **AAE**: avance de apertura de escape, antes del PMI.
- **RCE**: retraso de cierre de escape, después del PMS.

**Ejemplo con cotas ilustrativas**, típicas de un motor de gasolina de uso
general y no de un modelo concreto: AAA = 12°, RCA = 48°, AAE = 50°,
RCE = 10°.

1. La admisión dura 12 + 180 + 48 = **240° de cigüeñal**.
2. El escape dura 50 + 180 + 10 = **240° de cigüeñal**.
3. El **cruce de válvulas**, cuando ambas están abiertas cerca del PMS, es
   AAA + RCE = 12 + 10 = **22°**.
4. En el árbol de levas, cada apertura ocupa la mitad: 240 / 2 = **120° de
   leva**. Es lo que dice el manual: el ángulo de apertura de la leva es la
   mitad de 180° más las cotas de esa válvula.
5. A 3.000 rpm el cigüeñal recorre 3.000 × 360 / 60 = 18.000° por segundo, así
   que la admisión dura 240 / 18.000 ≈ **13 milisegundos**.

Al cerrar la admisión 48° después del PMI, el aire que viene a gran
velocidad sigue entrando aunque el pistón ya sube. Un cruce amplio mejora el
llenado a alto régimen pero empeora el ralentí; por eso muchos motores usan
**distribución variable**, que gira el árbol de levas unos grados según el
régimen. Para la dinámica de pistón y biela detrás de estos ángulos, vea
[dinámica de motores de pistones](/posts/dinamica-de-motores-de-pistones-un-analisis-integral/).

## Motores de interferencia: qué pasa si se rompe la correa

En un **motor de interferencia**, el espacio que recorre la válvula abierta y
el que ocupa el pistón en el PMS se cruzan; solo la sincronía impide el
choque. Si la correa se corta o salta varios dientes, los pistones golpean
las válvulas abiertas y las doblan. Un motor **sin interferencia** solo se
detiene.

El manual de correas hace una precisión útil: aunque el fabricante indique
que el motor se dañaría, puede que por casualidad no haya ocurrido, por lo que
recomienda **medir la compresión antes de desmontar la culata**. Y da una
cifra para convencer al cliente: el cambio preventivo de la correa puede
costar solo un **5 a 10 %** de lo que cuesta reparar el motor después de la
rotura. Si hay que rehacer válvulas, el análisis de los daños se trata en
[análisis de fallas de válvulas de motor](/posts/introduccion-al-analisis-de-fallas-de-valvulasdde-motor/).

## La correa dentada: estructura y cuidados

Según el manual, la correa tiene **cuerdas de tracción** de fibra de vidrio o
acero trenzado recubiertas de caucho sintético (neopreno), un **dorso** de
policloropreno resistente a la abrasión y al aceite, y **dientes** redondeados
o trapezoidales moldeados con tolerancia estrecha. El manual dice en un
párrafo que no se estira y en otro que se estira poco; lo segundo es lo
correcto.

Una tensión excesiva provoca desgaste prematuro e incluso rotura; una
insuficiente produce pandeos y puede hacer **saltar un diente**. Muchos
tensores son automáticos; en las correas de tensión manual se usa un
tensiómetro (mecánico, tipo Burroughs, o electrónico) y conviene tomar varias
lecturas.

Cuidados que el manual insiste en respetar:

- No doblarla con un radio menor de 25 mm, ni darla vuelta, colgarla o
  enrollarla en el almacén.
- No limpiarla con solventes; si tiene aceite, se cambia y se corrige la fuga.
- No montarla con palanca ni usarla para sostener los piñones al aflojar sus
  tornillos.
- Respetar la flecha de sentido de giro; si se reinstala una usada, marcar
  antes su sentido con tiza.
- Comprobar la alineación de las poleas y el giro libre del tensor, los
  rodillos guía y la bomba de agua.
- Girar el motor solo en el sentido normal que indica el fabricante.

Los pares de apriete del tensor y de los piñones vienen en N·m o lb·ft; si
su torquímetro usa otra unidad, el
[conversor de presión y torque](/herramientas/conversor-presion-torque/)
hace el cálculo. Para quitar las bujías y girar el motor a mano con menos
esfuerzo, vea [bujías: instalación y diagnóstico](/posts/bujias-encendido-grado-termico-instalacion-diagnostico/).

## Diagnóstico de la correa por su aspecto

El manual resume los modos de falla de la correa con su causa y su solución.
Antes de montar una nueva, hay que encontrar y corregir la causa, o la
correa nueva fallará igual.

| Lo que se ve | Causa probable | Qué hacer |
| --- | --- | --- |
| Correa cortada | Cuerpo extraño, tensión excesiva, correa doblada al instalarla | Revisar la tapa, corregir tensión, manipular bien |
| Dientes cortados | Piñón o accesorio trabado, piñones desalineados | Liberar el componente trabado, alinear o cambiar piñones |
| Dientes desgastados | Tensión incorrecta, piñones gastados | Corregir tensión, cambiar piñones |
| Dorso agrietado | Calor excesivo, tensor o rodillo guía trabado | Buscar la fuente de calor, cambiar rodillos |
| Desgaste del borde | Piñones desalineados, pestaña del piñón rota | Alinear, cambiar el piñón |
| Contaminación con aceite | Fuga de un retén o de la junta | Reparar la fuga y cambiar la correa |
| Funcionamiento ruidoso | Tensión alta o baja, desalineación | Corregir tensión y alinear |

Ojo con los **dientes fisurados**: según el manual, pueden indicar que el
árbol de levas o la bomba de agua se bloquearon un instante. Las fallas de la
bomba se explican en
[sistema de refrigeración del motor](/posts/sistema-de-refrigeracion-motor-componentes-refrigerante-fallas/).

Fuera de la tapa también hay señales que orientan, aunque no son exclusivas
de la distribución:

| Síntoma | Posible origen en la distribución |
| --- | --- |
| Golpeteo metálico unos segundos al arrancar en frío | Cadena estirada o tensor hidráulico que tarda en cargarse |
| Chirrido o zumbido en la zona frontal | Rodillo tensor o guía con rodamiento gastado, bomba de agua |
| Testigo de falla con código de correlación cigüeñal–árbol de levas | Cadena estirada, correa corrida un diente, distribución variable |
| Motor que gira con el arranque pero no prende, giro "liviano" | Correa rota o muy desfasada |
| Pérdida de fuerza y compresión pareja pero baja | Distribución corrida |

## Intervalos de reemplazo, como referencia

El manual de correas es claro: el intervalo del fabricante, en kilómetros o
en tiempo, se respeta estrictamente. Como referencia general, es común ver
intervalos de correa del orden de 60.000 a 160.000 km o de 4 a 10 años, lo
que ocurra primero, pero el dato válido es el de su vehículo. Las cadenas
suelen diseñarse para durar mucho más, aunque no son eternas: se revisan ante
ruido o códigos de correlación.

El manual pide acortar el intervalo en uso severo: taxi, reparto puerta a
puerta, trayectos cortos en frío, temperaturas que superan a menudo 30 °C o
bajan de −15 °C, polvo, arrastre de remolque, alta velocidad sostenida y
combustible o aceite de baja calidad.

## Errores comunes

- **Cambiar solo la correa** y dejar tensor, rodillos y bomba de agua con
  años de uso.
- **Girar el cigüeñal o el árbol de levas** con la correa retirada, sin la
  indicación del fabricante: en un motor de interferencia, válvulas y pistones
  pueden tocarse.
- **No dar las dos vueltas de comprobación** a mano antes de arrancar.
- **Tensar "a ojo"** una correa de tensión manual.
- **Usar las herramientas de calado para trabar el motor** al aflojar el
  tornillo de la polea del cigüeñal, algo que el manual prohíbe.
- **Montar una correa con otro perfil de diente**: los perfiles no son
  intercambiables.
- **Fiarse de la apariencia** de una correa sin historial de cambio.
- **Confundir la correa de accesorios** (poli-V del alternador o el aire
  acondicionado) con la de distribución al leer el plan de mantenimiento.

## Para seguir leyendo

En motores diésel pesados, la distribución por engranajes y la regulación de
válvulas se explican en
[cigüeñal, cojinetes y válvulas del motor diésel](/posts/ciguenal-cojinetes-valvulas-motor-diesel/);
la culata y el bloque que alojan todo el conjunto, en
[bloque, culata y pistones del Volvo D7E](/posts/motor-d7e-bloque-culata-pistones/).
Para las correas de accesorios y su tensión, lea
[correas de maquinaria: tensión, alineación y desgaste](/posts/correas-maquinarias/).

**Fuentes:** manual de sistema de distribución de motores, componentes y
funcionamiento, publicado en
[Mecánico Automotriz](https://www.mecanicoautomotriz.org/1273-manual-sistema-distribucion-motores-componentes-funcionamiento),
y manual de correas de distribución, estructura, diagnóstico y mantenimiento,
publicado en
[Mecánico Automotriz](https://www.mecanicoautomotriz.org/1553-manual-correas-distribucion-estructura-diagnostico-mantenimiento).
El ejemplo de dientes, las cotas de reglaje, la tabla comparativa, la tabla
de síntomas y el rango de intervalos son ilustrativos y no provienen de un
motor concreto. Valores referenciales; prevalece el manual de servicio del
vehículo.
