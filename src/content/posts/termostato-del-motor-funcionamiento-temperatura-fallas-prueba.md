---
title: "Termostato del motor: para qué sirve, dónde va, fallas y prueba"
published: 2026-12-07
draft: false
featured: false
description: "Qué hace el termostato del motor, dónde va, a qué temperatura abre, síntomas de termostato pegado abierto o cerrado, prueba en agua caliente y cambio correcto."
category: mecanica-automotriz
formato: guia
nivel: intermedio
tags:
  - "termostato"
  - "sistema-de-refrigeracion"
  - "sobrecalentamiento"
  - "diagnostico-automotriz"
  - "mecanica-automotriz"
image: https://res.cloudinary.com/vadks4nc/image/upload/f_auto,q_auto/mundo-ingenieria/motores/termostato-del-motor-funcionamiento-temperatura-fallas-prueba
author: redaccion-tecnica
reviewedBy: redaccion-tecnica
aiAssisted: true
faq:
  - q: "¿Se puede manejar sin termostato para que el motor no se caliente?"
    a: "No es recomendable. Sin termostato el motor tarda mucho en calentar y en clima frío o en carretera puede no llegar nunca a su temperatura de trabajo: gasta más combustible, se desgasta más y la calefacción entrega poco calor. En algunos motores el termostato también cierra el paso de derivación cuando está abierto; si se retira, parte del líquido se va por ese atajo en lugar de pasar por el radiador y el motor puede terminar más caliente, no más frío."
  - q: "¿Qué temperatura de termostato debo comprar?"
    a: "La que indique el fabricante del motor, que suele venir grabada en la brida del termostato original. Hay versiones de baja y de alta temperatura para un mismo alojamiento, y montar una más fría no corrige un recalentamiento causado por radiador tapado, bomba o ventilador; solo hace que el motor trabaje frío el resto del tiempo y que la computadora ajuste mal la mezcla."
  - q: "¿Cada cuánto se cambia el termostato?"
    a: "En la mayoría de los autos no tiene un intervalo fijo: se cambia cuando falla la prueba o al reparar el sistema de refrigeración, por ejemplo al sustituir la bomba de agua o al hacer un lavado completo. Algunos fabricantes de motores diésel pesados sí lo programan; en el Detroit Diesel Serie 60, termostato y sellos se reemplazan cada 384.000 km o 24 meses."
  - q: "¿Por qué se pierde refrigerante por la caja del termostato?"
    a: "Las causas habituales son una junta reutilizada, una superficie de asiento sucia o picada, una brida mal asentada y tornillos con apriete insuficiente o desigual. La carcasa de plástico o aluminio también puede deformarse si se aprieta de más. En algunos motores el fabricante ha cambiado tornillos y procedimiento de apriete por este problema, así que conviene consultar los boletines de servicio del modelo."
  - q: "¿Un termostato malo puede encender el testigo Check Engine?"
    a: "Sí, en muchos vehículos con OBD II. La unidad de mando vigila cuánto tarda el refrigerante en llegar a la temperatura esperada; si no la alcanza en el tiempo previsto, registra un código de rendimiento del termostato, que en la norma genérica es el P0128. La falla típica detrás de ese código es un termostato pegado abierto, aunque antes hay que descartar el sensor de temperatura y su cableado."
sources:
  - title: "Manual: sistemas de refrigeración, tipos, componentes, circuitos y limpieza — Mecánico Automotriz"
    url: "https://www.mecanicoautomotriz.org/1802-manual-sistemas-refrigeracion-tipos-componentes-circuitos-limpieza"
  - title: "Curso: sistema de lubricación, filtro de aceite, refrigeración y radiador — Mecánico Automotriz"
    url: "https://www.mecanicoautomotriz.org/1255-curso-sistema-lubricacion-filtro-aceite-refrigeracion-radiador"
  - title: "Manual Hyundai Atos 1997-2002: sistema de refrigeración — Mecánico Automotriz"
    url: "https://www.mecanicoautomotriz.org/256-manual-hyundai-atos-1997-2002-sistema-de-refrigeracion"
  - title: "Manual Volvo D12D/D12C: carcasa del termostato — Mecánico Automotriz"
    url: "https://www.mecanicoautomotriz.org/538-manual-volvo-d12d-d12c-carcasa-termostato"
  - title: "Manual camiones Volvo: temperatura del refrigerante — Mecánico Automotriz"
    url: "https://www.mecanicoautomotriz.org/229-manual-camiones-volvo-temperatura-del-refrigerante"
related:
  - sistema-de-refrigeracion-motor-componentes-refrigerante-fallas
  - pruebas-sensores-inyeccion-electronica-gasolina-multimetro
  - mantenimiento-detroit-serie-60-intervalos-refrigerante
---

El termostato del motor es una válvula pequeña de metal y cera que decide
cuándo el refrigerante va al radiador. Si falla, el motor se recalienta a los
pocos minutos o nunca llega a su temperatura de trabajo. Es de las piezas que
más se cambian sin probar, y de las que más se prueban mal.

Esta guía se centra solo en el termostato, con las cifras del manual de taller
del Hyundai Atos 1997-2002, un manual de sistemas de refrigeración con su
procedimiento de inspección y dos documentos de servicio de Volvo para
camiones. Para bomba, radiador, tapa y refrigerante, consulte la guía del
[sistema de refrigeración del motor](/posts/sistema-de-refrigeracion-motor-componentes-refrigerante-fallas/).

## Para qué sirve el termostato del motor

El manual de sistemas de refrigeración lo plantea así: interesa alcanzar cuanto
antes la temperatura normal de funcionamiento para optimizar el rendimiento y
evitar el desgaste de trabajar mucho tiempo en frío. El termostato hace dos
trabajos:

- **En frío**, bloquea el paso hacia el radiador y el líquido circula solo por
  bloque y culata, así el motor se calienta rápido.
- **En caliente**, abre de forma progresiva y deja pasar al radiador el
  caudal justo para mantener la temperatura estable.

Según ese manual, el circuito se mantiene entre **80 y 85 °C**, con **8 a
10 °C** de diferencia entre la entrada y la salida del motor. El termostato no
enfría: regula. Quien enfría es el radiador con el ventilador.

## Dónde va el termostato del motor

Va en su propia carcasa (caja o alojamiento del termostato), en uno de dos
puntos del circuito:

| Ubicación | Dónde se ve | Qué controla |
|---|---|---|
| Salida del motor | En la culata, donde nace la manguera superior | Libera el líquido caliente hacia el radiador |
| Entrada del motor | En la toma de agua, donde llega la manguera inferior | Dosifica el líquido frío que vuelve del radiador |

La salida es la ubicación más conocida, pero no la única. En el **Hyundai
Atos** SOHC, el manual lo coloca dentro del **accesorio de la entrada del
refrigerante**, del lado de la bomba, y el procedimiento del manual de sistemas
de refrigeración también habla de la "caja de entrada de agua". Antes de
aflojar mangueras, confirme dónde está en su motor. En los camiones **Volvo
D12C y D12D** es una carcasa atornillada a la culata con tres tornillos, tema
de un boletín de servicio que se resume más adelante.

## Cómo funciona el termostato de cera

El manual describe dos tipos: el antiguo **de fuelle**, lleno de un líquido
volátil que se expande con el calor, y el **de cápsula o cera**, que llevan
casi todos los motores actuales:

1. Una cápsula metálica contiene cera que se funde y se dilata al calentarse.
   El manual habla de cera de petróleo con "polvo de cuero"; lo habitual en
   estos elementos es polvo de cobre, que conduce el calor hacia la cera, y es
   probable que se trate de un error del texto.
2. La cera empuja un vástago apoyado en un puente fijo. Como el vástago no se
   mueve, es la cápsula la que se desplaza y arrastra la válvula fuera de su
   asiento.
3. Un **resorte** se opone. Al enfriarse, la cera se contrae y el resorte
   cierra la válvula.

El curso de refrigeración de Pedro Godoy muestra el interior (pistón,
**diafragma de goma** y cera) y un detalle que se pasa por alto: una **pieza
de alambre móvil** en un orificio de la brida "que evita la obstrucción del
taladro". Es la **válvula de vaivén** (*jiggle valve*; "válvula de zangoteo"
en el manual de sistemas de refrigeración). Por ese orificio sale el aire
atrapado al llenar el sistema. El manual del Atos describe su termostato como
de **bolita de cera con válvula de vaivén**.

<figure class="diagram">
<svg viewBox="0 0 760 470" role="img" aria-label="A la izquierda, corte de un termostato de cera abierto: brida con asiento y válvula de vaivén, puente superior con vástago fijo, cápsula de cera que al dilatarse baja junto con la válvula, resorte de retorno y puente inferior; el refrigerante pasa del lado motor al lado radiador. A la derecha, curva de levantamiento de la válvula del termostato del Hyundai Atos: cero hasta 82 °C, 8,5 mm o más a 95 °C; el electroventilador se enciende a 85 más o menos 3 °C" style="width:100%;height:auto;font-family:inherit">
<rect x="0" y="0" width="760" height="470" rx="14" fill="#f8fafc"/>
<text x="380" y="32" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">Termostato de cera: partes y curva de apertura</text>
<text x="190" y="66" text-anchor="middle" font-size="12" fill="#b91c1c">Lado radiador (salida)</text>
<path d="M120 152 L150 102 L230 102 L260 152" fill="none" stroke="#334155" stroke-width="3"/>
<line x1="190" y1="102" x2="190" y2="196" stroke="#334155" stroke-width="3"/>
<rect x="80" y="146" width="220" height="12" rx="3" fill="#94a3b8" stroke="#334155" stroke-width="2"/>
<circle cx="104" cy="152" r="5" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
<path d="M120 158 L140 290 H240 L260 158" fill="none" stroke="#334155" stroke-width="2"/>
<polyline points="158,200 222,212 158,224 222,236 158,248 222,260 158,272 222,284" fill="none" stroke="#475569" stroke-width="2"/>
<rect x="132" y="186" width="116" height="9" rx="2" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>
<rect x="170" y="195" width="40" height="62" rx="9" fill="#fde68a" stroke="#b45309" stroke-width="2"/>
<path d="M104 330 V214" fill="none" stroke="#0369a1" stroke-width="3"/>
<path d="M98 218 L104 206 L110 218 Z" fill="#0369a1"/>
<path d="M104 140 V92" fill="none" stroke="#b91c1c" stroke-width="3"/>
<path d="M98 96 L104 84 L110 96 Z" fill="#b91c1c"/>
<path d="M276 330 V214" fill="none" stroke="#0369a1" stroke-width="3"/>
<path d="M270 218 L276 206 L282 218 Z" fill="#0369a1"/>
<path d="M276 140 V92" fill="none" stroke="#b91c1c" stroke-width="3"/>
<path d="M270 96 L276 84 L282 96 Z" fill="#b91c1c"/>
<text x="190" y="352" text-anchor="middle" font-size="12" fill="#0369a1">Lado motor (entrada)</text>
<line x1="230" y1="102" x2="300" y2="102" stroke="#94a3b8" stroke-width="1"/>
<text x="304" y="98" font-size="11" fill="#0f172a">puente y vástago</text>
<text x="304" y="112" font-size="11" fill="#334155">(fijo)</text>
<line x1="300" y1="152" x2="312" y2="152" stroke="#94a3b8" stroke-width="1"/>
<text x="316" y="156" font-size="11" fill="#0f172a">brida y asiento</text>
<line x1="248" y1="190" x2="312" y2="190" stroke="#94a3b8" stroke-width="1"/>
<text x="316" y="194" font-size="11" fill="#0f172a">válvula (abierta)</text>
<line x1="210" y1="232" x2="312" y2="232" stroke="#94a3b8" stroke-width="1"/>
<text x="316" y="228" font-size="11" fill="#0f172a">cápsula de cera</text>
<text x="316" y="242" font-size="11" fill="#334155">(se dilata y baja)</text>
<line x1="222" y1="272" x2="312" y2="272" stroke="#94a3b8" stroke-width="1"/>
<text x="316" y="276" font-size="11" fill="#0f172a">resorte de retorno</text>
<line x1="99" y1="152" x2="40" y2="152" stroke="#94a3b8" stroke-width="1"/>
<text x="24" y="132" font-size="11" fill="#0f172a">válvula de</text>
<text x="24" y="146" font-size="11" fill="#0f172a">vaivén</text>
<text x="24" y="172" font-size="11" fill="#334155">(purga de</text>
<text x="24" y="186" font-size="11" fill="#334155">aire)</text>
<line x1="440" y1="360" x2="724" y2="360" stroke="#334155" stroke-width="1.5"/>
<line x1="440" y1="360" x2="440" y2="110" stroke="#334155" stroke-width="1.5"/>
<line x1="440" y1="312" x2="720" y2="312" stroke="#e2e8f0" stroke-width="1"/>
<line x1="440" y1="264" x2="720" y2="264" stroke="#e2e8f0" stroke-width="1"/>
<line x1="440" y1="216" x2="720" y2="216" stroke="#e2e8f0" stroke-width="1"/>
<line x1="440" y1="168" x2="720" y2="168" stroke="#e2e8f0" stroke-width="1"/>
<line x1="440" y1="120" x2="720" y2="120" stroke="#e2e8f0" stroke-width="1"/>
<text x="432" y="364" text-anchor="end" font-size="11" fill="#334155">0</text>
<text x="432" y="316" text-anchor="end" font-size="11" fill="#334155">2</text>
<text x="432" y="268" text-anchor="end" font-size="11" fill="#334155">4</text>
<text x="432" y="220" text-anchor="end" font-size="11" fill="#334155">6</text>
<text x="432" y="172" text-anchor="end" font-size="11" fill="#334155">8</text>
<text x="432" y="124" text-anchor="end" font-size="11" fill="#334155">10</text>
<text x="440" y="378" text-anchor="middle" font-size="11" fill="#334155">70</text>
<text x="487" y="378" text-anchor="middle" font-size="11" fill="#334155">75</text>
<text x="533" y="378" text-anchor="middle" font-size="11" fill="#334155">80</text>
<text x="580" y="378" text-anchor="middle" font-size="11" fill="#334155">85</text>
<text x="627" y="378" text-anchor="middle" font-size="11" fill="#334155">90</text>
<text x="673" y="378" text-anchor="middle" font-size="11" fill="#334155">95</text>
<text x="720" y="378" text-anchor="middle" font-size="11" fill="#334155">100</text>
<text x="580" y="398" text-anchor="middle" font-size="12" fill="#0f172a">Temperatura del refrigerante (°C)</text>
<text x="420" y="96" font-size="12" fill="#0f172a">Levantamiento de la válvula (mm)</text>
<line x1="580" y1="230" x2="580" y2="360" stroke="#0369a1" stroke-width="1.5" stroke-dasharray="5 4"/>
<text x="574" y="250" text-anchor="end" font-size="11" fill="#0369a1">ventilador ON</text>
<text x="574" y="264" text-anchor="end" font-size="11" fill="#0369a1">85 ± 3 °C</text>
<polyline points="440,360 552,360 673,156" fill="none" stroke="#c2410c" stroke-width="3"/>
<line x1="673" y1="156" x2="720" y2="156" stroke="#c2410c" stroke-width="3" stroke-dasharray="6 4"/>
<circle cx="552" cy="360" r="5" fill="#c2410c"/>
<circle cx="673" cy="156" r="5" fill="#c2410c"/>
<text x="546" y="328" text-anchor="end" font-size="11" fill="#c2410c">empieza a abrir</text>
<text x="546" y="342" text-anchor="end" font-size="11" fill="#c2410c">82 °C</text>
<text x="720" y="142" text-anchor="end" font-size="11" fill="#c2410c">95 °C: 8,5 mm o más</text>
<rect x="24" y="414" width="712" height="40" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
<text x="40" y="430" font-size="11" fill="#0f172a">Curva con los valores del manual de taller del Hyundai Atos (motor SOHC); la forma real entre ambos puntos varía</text>
<text x="40" y="446" font-size="11" fill="#0f172a">según el termostato. El vástago queda fijo y es la cápsula, con la válvula, la que se desplaza al dilatarse la cera.</text>
</svg>
<figcaption>Izquierda: corte esquemático de un termostato de cera abierto. Derecha: apertura de la válvula frente a la temperatura con las cifras del manual del Hyundai Atos (82 °C, 95 °C y 8,5 mm) y el punto de encendido del electroventilador del mismo manual. Ilustración propia, no a escala.</figcaption>
</figure>

## Temperatura de apertura y levantamiento de la válvula

Un termostato se define con tres números: la temperatura a la que **empieza a
abrir**, la de **apertura total** y el **levantamiento**, es decir, cuántos
milímetros se separa la válvula de su asiento:

| Dato | Hyundai Atos (SOHC) | Manual de sistemas de refrigeración |
|---|---|---|
| Empieza a abrir | 82 °C (180 °F) | Baja temperatura: 80-84 °C; alta: 86-90 °C |
| Apertura total | 95 °C (203 °F) | — |
| Levantamiento mínimo | 8,5 mm (0,33 pulg) totalmente abierto | 8 mm (0,3 pulg) a 95 °C |
| Identificación | — | Tipo estampado en la pestaña |

El 82 °C del Atos cae en el centro del rango de baja temperatura. El manual del
Atos da un valor único, sin tolerancia, mientras que el otro trabaja con rangos
de 4 °C; una lectura a uno o dos grados no es por sí sola motivo de rechazo.
Como para un mismo alojamiento existen versiones de baja y de alta
temperatura, ese manual pide confirmar el tipo estampado antes de probar.

El Atos muestra además cómo encaja el termostato con el ventilador: su
interruptor térmico del radiador lo enciende a **85 ± 3 °C** y lo apaga a
**78 °C o más**. El termostato abre a 82 °C y, si la marcha no basta para
enfriar el líquido, el ventilador entra unos grados después. Si el ventilador
arranca con la manguera superior todavía fría, el termostato no está abriendo.

## Simple efecto, doble efecto y el bypass

Con el termostato cerrado, la bomba sigue girando y el líquido vuelve a ella
por el **bypass** (derivación). El curso de Godoy lo resume: con el termostato
cerrado, el rodete recircula el agua únicamente por el motor; abierto, circula
por el motor y el radiador. El manual de sistemas de refrigeración distingue
dos diseños:

- **Simple efecto.** Una sola válvula; el bypass queda abierto siempre.
- **Doble efecto o doble válvula.** En frío, la válvula superior cierra el
  paso al radiador y la inferior deja abierto el retorno desde la culata y los
  circuitos auxiliares (calentamiento del múltiple de admisión, calefacción)
  hacia la bomba. En caliente, la superior abre y la inferior **cierra el
  bypass**, y todo el líquido de la culata pasa por el radiador.

Por eso un termostato de simple efecto montado donde va uno de doble efecto
deja el bypass abierto en caliente, y parte del caudal nunca llega al
radiador.

## Termostato pegado o dañado: síntomas

Un termostato de carro dañado casi siempre falla de una de dos maneras.

### Termostato pegado cerrado

Es la falla grave: el líquido no llega al
radiador. El manual de sistemas de refrigeración precisa que, cuando se atasca
por óxido, el calentamiento aparece **pocos minutos después de arrancar**,
porque nunca abre. Su tabla de fallas también lo relaciona con el rebalse por
el vaso de expansión. Seguir manejando así arriesga la junta de culata.

### Termostato pegado abierto

Es la falla silenciosa: el motor tarda en
calentar o se queda frío en carretera. La tabla de solución de problemas del
Atos pone como primera causa de **temperatura del refrigerante anormalmente
baja** el termostato defectuoso, seguido del indicador. Resultado: más
consumo, calefacción tibia y, en muchos vehículos con OBD II, un código de
rendimiento del termostato.

| Síntoma | Causa probable | Qué revisar |
|---|---|---|
| Recalienta a los pocos minutos con la manguera superior fría | Pegado cerrado | Manguera superior frente a culata |
| La aguja no llega a la mitad o baja en carretera | Pegado abierto o abre antes de tiempo | Tiempo de calentamiento; prueba en agua |
| Sube con carga o en pendiente, bien en ciudad | Levantamiento insuficiente o radiador restringido | Milímetros en la prueba; paso de aire |
| La temperatura oscila sin motivo | Aire atrapado, orificio de purga tapado | Purga; posición de la válvula de vaivén |
| Fuga en la carcasa | Junta, superficie o apriete | Asiento de la brida, junta nueva, par |
| Ventilador encendido con el motor apenas tibio | Sensor o interruptor, no termostato | Resistencia del sensor contra su tabla |

## Antes de cambiarlo: el orden de diagnóstico de Volvo

La información de servicio de Volvo para averías de temperatura del
refrigerante en los motores **D9A, D12C, D12D y D16C** pone el termostato en
el **octavo lugar de nueve** comprobaciones: nivel y sensor de nivel; correa
del ventilador; aro y cubierta del ventilador; radiador y enfriador del aire
de carga; calidad del refrigerante y su filtro; ventilador; sensor de
temperatura; termostato, y bomba.

El séptimo punto evita el error más caro: cambiar un termostato sano porque el
indicador marca mal. Volvo pide medir la resistencia del sensor y compararla
con su tabla, aceptando una **discrepancia del 10 %**. Para los sensores tipo 1
y 2 da **191,1 ± 8,5 Ω a 80 °C** y **139,7 ± 5,5 Ω a 90 °C**; para el tipo 3,
**323 ± 10 Ω** y **243 ± 6 Ω**. En el Atos, el sensor que lee la unidad de
mando debe marcar **2,13-2,61 kΩ a 20 °C** y **258-322 Ω a 80 °C**. El
procedimiento con multímetro está en la guía de
[pruebas de sensores de inyección electrónica](/posts/pruebas-sensores-inyeccion-electronica-gasolina-multimetro/).
Para la bomba, Volvo propone poner la calefacción al máximo, el motor en
ralentí alto y verificar que salga aire caliente y que el refrigerante circule
en el depósito de expansión.

## Prueba del termostato en agua caliente

Es la única prueba que da certeza. Combina el procedimiento del Atos con el
del manual de sistemas de refrigeración:

1. **Drene solo lo necesario.** El Atos pide bajar el refrigerante hasta el
   nivel del termostato o un poco más; el otro manual, hasta la mitad.
2. **Desmonte y anote la posición** de la válvula de vaivén. En el Atos se
   retira el accesorio de la entrada del refrigerante y su junta.
3. **Confirme el tipo** estampado en la pestaña: baja o alta temperatura.
4. **Sumérjalo colgado**, sin tocar el fondo ni las paredes, con un
   termómetro junto a la cápsula.
5. **Caliente de forma gradual** y anote cuándo la válvula empieza a
   separarse de su asiento.
6. **Mida el levantamiento** a 95 °C: 8,5 mm o más en el Atos; 8 mm o más
   según el otro manual.
7. **Déjelo enfriar** y compruebe que cierre por completo y que el resorte
   quede firme; si está flojo, el manual ordena reemplazarlo.

Un detalle que los manuales no mencionan: **el agua hierve a menos de 100 °C
en altura.** En la Ciudad de México, a unos 2.240 m, hierve cerca de 92-93 °C,
y en Bogotá o Cusco todavía más abajo, así que con agua sola nunca llegará a
los 95 °C de apertura total. El manual del Atos dice "refrigerante calentado",
y es lo correcto: la mezcla con anticongelante hierve varios grados por encima.

## Ejemplo práctico: cómo leer el resultado de la prueba

Suponga cuatro termostatos para un Atos, contra su especificación: empieza a
abrir a 82 °C y levanta 8,5 mm o más a 95 °C.

| Termostato | Empieza a abrir | Levantamiento a 95 °C | Diagnóstico |
|---|---|---|---|
| A | 82 °C | 9,0 mm | Correcto |
| B | 75 °C | 9,5 mm | Abre 7 °C antes: motor frío |
| C | 83 °C | 5,5 mm | Levanta poco: recalienta con carga |
| D | No abre | 0 mm | Pegado cerrado |

El caso C engaña. Abre a tiempo, pero su levantamiento es 5,5 ÷ 8,5 =
**0,65**: solo un 65 % del mínimo. Como el área de paso crece con el
levantamiento, deja pasar bastante menos caudal del que el motor necesita
cargado o en pendiente, y en ciudad parecerá sano. Por eso hay que medir los
milímetros y no quedarse en "sí abre". El caso B, que abre a 75 °C, puede ser
de otro tipo o estar fatigado; con el radiador recibiendo líquido desde tan
pronto, el motor rara vez llega a su temperatura de diseño.

## Cambio del termostato: orientación, purga, junta y apriete

Si falla la prueba, se cambia; no se repara. Lo que decide si queda bien:

- **Superficies limpias y junta nueva.** El manual de sistemas de
  refrigeración pide carcasa, termostato y asiento libres de materias
  extrañas. La tabla del Atos lista la caja del termostato como causa de nivel
  bajo, con el remedio de cambiar la junta o la carcasa.
- **Brida asentada.** El Atos pide comprobar que la brida quede bien asentada
  en su alojamiento antes de cerrar.
- **Orientación.** La cápsula va hacia el lado del motor, donde siente el
  líquido caliente, y la **válvula de vaivén hacia arriba**, como indica el
  manual de sistemas de refrigeración, para que el aire salga por el punto
  alto.
- **Par de apriete.** En el Atos, los pernos del alojamiento llevan **8-10
  N·m (80-100 kg·cm, 6-7 lb·pie)**, un apriete bajo propio de piezas de
  aluminio; para otras unidades use el
  [conversor de presión y torque](/herramientas/conversor-presion-torque/).
- **Llenado y purga.** El Atos indica llenar radiador y depósito, hacer
  funcionar el motor hasta que **abra el termostato**, parar, completar hasta
  la boca del radiador y llevar el depósito al nivel superior. Lleva 6 litros
  de mezcla al 40 % en regiones tropicales y al 50 % en las demás.

## Termostato del motor diésel en camiones

El principio es el mismo, pero cambian la escala y las consecuencias:

- **Más de un termostato.** Muchos motores pesados llevan dos o más en una
  carcasa para repartir un caudal grande; se prueban y se cambian en juego.
- **Carcasas con procedimiento propio.** El boletín Volvo Field Service Tips
  (grupo 26) sobre la **carcasa del termostato del D12C y D12D** atribuye las
  fugas a un **apriete insuficiente**. La solución cambió los tres tornillos
  de clase **8.8** (n.º 965181) por tornillos **10.9** (n.º 471734), en
  producción desde el motor D12C-261469, y añadió una **cuña** (n.º 20525809)
  que compensa la posición de inserción del termostato.
- **Apriete en dos etapas.** El boletín ordena empujar la carcasa hacia
  adelante, sujetarla con la cuña mirando hacia la culata y apretar todos los
  tornillos a **10 ± 2 N·m** y luego a **30 ± 4 N·m**. Reutilizar tornillos 8.8
  o apretar de una vez es reabrir la fuga.
- **Un diésel frío trabaja mal.** Pegado abierto, en invierno o con poca
  carga, el motor queda bajo de temperatura: más humo blanco y más dilución
  del aceite. La unidad de mando usa esa temperatura para sus estrategias de
  arranque e inyección, y el
  [enfriador de la válvula EGR](/posts/valvula-egr-recirculacion-gases-escape-funcionamiento-fallas/)
  trabaja con el mismo refrigerante.
- **Intervalo preventivo.** Algunos fabricantes lo cambian por kilometraje,
  como en el
  [mantenimiento del Detroit Diesel Serie 60](/posts/mantenimiento-detroit-serie-60-intervalos-refrigerante/).

## Errores comunes

- **Cambiarlo sin probarlo ni medir el sensor.** Si el sensor miente, el
  termostato nuevo no cambia nada.
- **Quitarlo "para que no recaliente".** Esconde la causa y, según el diseño
  del bypass, puede empeorar el recalentamiento.
- **Comprar uno más frío.** No compensa un radiador tapado ni una bomba débil.
- **Probarlo solo hasta ver que abre.** Sin medir milímetros, el termostato C
  del ejemplo pasa por bueno.
- **Probar con agua sola en altura.** No alcanzará los 95 °C.
- **Montar la válvula de vaivén abajo o reutilizar la junta.** Queda aire
  atrapado o aparece la fuga; y apretar de más deforma la carcasa.

## Para seguir leyendo

Si el termostato está bien y el motor sigue recalentando, continúe con la guía
del
[sistema de refrigeración del motor](/posts/sistema-de-refrigeracion-motor-componentes-refrigerante-fallas/).
Un recalentamiento serio también afecta al aceite; vea el
[sistema de lubricación del motor](/posts/sistema-de-lubricacion-motor-bomba-aceite-presion-fallas/).
Para ubicar el sensor de temperatura entre los demás, consulte
[sensores en vehículos modernos](/posts/sensores-en-vehiculos-modernos-tipos-funciones/).

**Fuentes:** en Mecánico Automotriz,
[manual de sistemas de refrigeración](https://www.mecanicoautomotriz.org/1802-manual-sistemas-refrigeracion-tipos-componentes-circuitos-limpieza),
[curso de lubricación y refrigeración](https://www.mecanicoautomotriz.org/1255-curso-sistema-lubricacion-filtro-aceite-refrigeracion-radiador)
de Pedro Godoy,
[manual de refrigeración del Hyundai Atos 1997-2002](https://www.mecanicoautomotriz.org/256-manual-hyundai-atos-1997-2002-sistema-de-refrigeracion),
[boletín Volvo sobre la carcasa del termostato D12C/D12D](https://www.mecanicoautomotriz.org/538-manual-volvo-d12d-d12c-carcasa-termostato)
e
[información de servicio Volvo sobre temperatura del refrigerante](https://www.mecanicoautomotriz.org/229-manual-camiones-volvo-temperatura-del-refrigerante).
Las cifras de Hyundai y Volvo son ejemplos de esos fabricantes y modelos. El
efecto de la altura, el análisis del levantamiento y los comentarios sobre
diésel son criterio general. Valores referenciales; prevalece el manual de
servicio del vehículo.
