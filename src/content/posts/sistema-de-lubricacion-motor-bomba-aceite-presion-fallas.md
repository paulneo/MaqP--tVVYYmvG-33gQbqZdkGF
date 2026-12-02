---
title: "Sistema de lubricación del motor: bomba de aceite, presión y fallas"
published: 2026-12-05
draft: false
featured: false
description: "Cómo circula el aceite en el motor de autos y camiones, qué hacen la bomba, la válvula de alivio y el filtro, qué presión es normal y qué indica el testigo."
category: mecanica-automotriz
formato: guia
nivel: intermedio
tags:
  - "sistema-de-lubricacion"
  - "bomba-de-aceite"
  - "presion-de-aceite"
  - "aceite-de-motor"
  - "mecanica-automotriz"
image: https://res.cloudinary.com/vadks4nc/image/upload/f_auto,q_auto/mundo-ingenieria/motores/sistema-de-lubricacion-motor-bomba-aceite-presion-fallas
author: redaccion-tecnica
reviewedBy: redaccion-tecnica
aiAssisted: true
faq:
  - q: "¿Qué presión de aceite es normal en un motor?"
    a: "Depende del motor, de la temperatura del aceite y de las rpm, así que el valor que manda es el del manual. Como orientación, uno de los manuales consultados da entre 0,5 y 1 bar en ralentí (unos 7 a 15 psi) y de 3 a 5 bar como máximo (unos 44 a 73 psi). Con el aceite frío la lectura es más alta y, ya caliente y en ralentí, baja: eso es normal mientras no caiga por debajo del mínimo del fabricante."
  - q: "¿Puedo seguir manejando con el testigo de aceite encendido?"
    a: "No. Ese testigo no avisa de un cambio pendiente: indica que la presión en la galería cayó por debajo del umbral del interruptor, que en la fuente de referencia es de 0,3 a 0,5 bar. Sin presión, los cojinetes de bancada y de biela pasan a rozar metal con metal y pueden fundirse en poco tiempo. Detenga el vehículo en un lugar seguro, apague el motor y revise el nivel antes de volver a arrancar."
  - q: "¿Por qué el aceite sale con aspecto lechoso o de café con leche?"
    a: "Porque tiene agua o refrigerante emulsionado. Si aparece una sola vez en la tapa de llenado de un vehículo que hace trayectos muy cortos en clima frío, suele ser condensación que no llega a evaporarse. Si se ve en la varilla, el nivel de refrigerante baja o el problema persiste, hay que sospechar de la junta de culata, de una culata fisurada o del enfriador agua-aceite perforado."
  - q: "¿Para qué sirve la válvula de derivación del filtro de aceite?"
    a: "Abre un paso alrededor del elemento filtrante cuando este se tapa o cuando el aceite está muy espeso en un arranque en frío. Así el motor sigue recibiendo aceite, aunque sin filtrar, en lugar de quedarse sin lubricación. Por eso un filtro vencido no deja al motor seco, pero sí hace circular partículas abrasivas por los cojinetes."
  - q: "¿Cada cuánto se cambian el aceite y el filtro?"
    a: "Lo fija el fabricante según el tipo de aceite y el uso. Uno de los manuales de referencia menciona unos 15.000 km para el filtro de un auto y otro, orientado a tractores agrícolas, entre 100 y 200 horas para el aceite. El filtro se renueva siempre junto con el aceite, porque un elemento saturado frena el paso o termina abriendo la derivación."
sources:
  - title: "Manual: sistemas de lubricación del motor, aceites, propiedades y engrase — Mecánico Automotriz"
    url: "https://www.mecanicoautomotriz.org/1722-manual-sistemas-lubricacion-motor-aceites-propiedades-engrase"
related:
  - clasificaciones-api-sae-iso
  - intervalos-cambio-contaminacion-aceite
  - sistema-de-refrigeracion-motor-componentes-refrigerante-fallas
---

Lo que impide que el cigüeñal se suelde a sus cojinetes a miles de vueltas
por minuto es una película de aceite que, según uno de los manuales
consultados, puede medir apenas décimas de micra. El sistema de lubricación
existe para que esa película esté siempre ahí: en el arranque en frío, en
ralentí caliente y a plena carga.

Esta guía explica el sistema de lubricación del motor de autos y camiones:
funciones del aceite, tipos de engrase, recorrido, presión normal y fallas.
Se basa en un manual de sistemas de lubricación, un texto sobre lubricación
de motores alternativos (escrito en parte para tractores) y un curso breve en
diapositivas. Sus cifras son **ejemplos**; los valores de su motor están en
su manual.

Para motores de maquinaria pesada, con prelubricación, vea
[los sistemas de lubricación en maquinaria Caterpillar](/posts/sistemas-lubricacion/).

## Qué hace el aceite dentro del motor

El aceite ocupa la holgura entre las piezas, se adhiere a ambas superficies
y hace que el deslizamiento ocurra entre capas de fluido y no entre metales.
Las fuentes coinciden en sus funciones:

- **Reducir el rozamiento** y las pérdidas mecánicas.
- **Refrigerar**: el calor del roce se va con el aceite y se disipa en el
  cárter o en un enfriador.
- **Sellar** entre anillos (segmentos) y cilindro, lo que mejora la compresión.
- **Amortiguar** los golpes en los cojinetes y reducir el ruido.
- **Limpiar**, llevando partículas de desgaste y carbonilla hasta el filtro.
- **Proteger contra la corrosión** a las piezas metálicas.

### Tres regímenes de lubricación

Según haya o no película entre las piezas, el manual distingue tres tipos de
rozamiento:

- **Fluido.** Una película completa separa las superficies, como en los
  puntos engrasados a presión con el motor en marcha. El manual dice que el
  rozamiento es "nulo"; en rigor es muy bajo y depende de la viscosidad: el
  texto sobre motores alternativos le asigna un coeficiente de 0,002 a 0,012.
- **Semifluido o límite.** La película es delgada o irregular y hay algo de
  contacto, con coeficientes de 0,012 a 0,10. Ocurre entre anillos y
  cilindro, y en los cojinetes durante el arranque en frío, cuando el aceite
  está espeso y todavía no hay presión.
- **Seco.** Las superficies se tocan, se calientan, se dilatan y terminan
  gripadas (agarrotadas). Es el resultado de una falla del engrase.

Por eso buena parte del desgaste ocurre en los primeros segundos después de
arrancar, y conviene no exigir carga hasta que el aceite circule. Para los fundamentos del lubricante en sí,
vea [qué es el aceite lubricante](/posts/que-es-aceite-lubricante-fundamentos/).

## Tipos de sistemas de lubricación

| Sistema | Cómo funciona | Dónde se usa |
| --- | --- | --- |
| Barboteo o salpicadura | Cucharillas en las cabezas de biela golpean el aceite de una bandeja y lo salpican | Motores antiguos y pequeños; hoy en desuso como sistema principal |
| Presión forzada | Una bomba envía aceite a presión a cojinetes y ejes por conductos | Base de todos los motores actuales de autos y camiones |
| Mixto | Presión en los puntos críticos y salpicadura o niebla en el resto | Lo que realmente tiene un motor moderno |
| Mezcla con el combustible | El aceite viaja con la gasolina y se deposita en las piezas | Motores de dos tiempos |

El curso describe dos variantes del barboteo: la **salpicadura simple**, con
bandeja fija, y la **semicirculante**, en la que una pequeña bomba mantiene
el nivel en un pocillo bajo cada biela. Ambas quedaron superadas porque no
aseguran aceite en cojinetes muy cargados.

El texto sobre motores alternativos aclara que el "engrase a presión" es en
realidad **mixto**. La bomba alimenta a presión los apoyos y muñequillas del
cigüeñal, el árbol de levas, el eje de balancines y, en muchos motores, el
pie de biela y el turbo. El aceite que escapa de esos cojinetes sale
despedido y forma una niebla que lubrica cilindros, bulón, guías de válvula,
taqués y distribución; el anillo rascador devuelve el exceso al cárter.

En los motores de dos tiempos, el manual da entre 2 y 4 % de aceite en la
mezcla y el curso cita relaciones de 20:1, 30:1 y 50:1. Como no hay aceite a
presión, su cigüeñal y sus bielas giran sobre rodamientos.

### Cárter húmedo y cárter seco

Casi todos los autos y camiones guardan el aceite en el cárter, debajo del
motor: es el **cárter húmedo**, con tabiques para que la bomba no deje de
aspirar en maniobras bruscas. Cuando esas maniobras son la norma, como en
competencia, se usa **cárter seco**: una bomba auxiliar recoge el aceite y lo
envía a un depósito aparte, desde donde se alimenta el motor.

## Componentes y recorrido del aceite

El curso resume el sistema en bomba, regulador de presión, filtro, enfriador
y conductos. El esquema muestra el orden habitual con cárter húmedo.

<figure class="diagram">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 460" role="img" aria-label="Recorrido del aceite en un motor con cárter húmedo: el chupador con malla aspira del cárter, la bomba impulsa el aceite, la válvula de alivio devuelve el exceso al cárter, el aceite pasa por el enfriador y por el filtro con su válvula de derivación, llega a la galería principal con el manocontacto y se reparte a la culata, a bancada y bielas, a los surtidores de pistón y al turbo, y regresa al cárter por gravedad" style="width:100%;height:auto;font-family:inherit">
<rect x="0" y="0" width="760" height="460" rx="14" fill="#f8fafc"/>
<text x="250" y="34" text-anchor="middle" font-size="17" font-weight="700" fill="#0f172a">Circuito de engrase a presión</text>
<rect x="40" y="380" width="680" height="60" rx="8" fill="#fde68a" stroke="#334155" stroke-width="2.5"/>
<text x="400" y="416" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Cárter: depósito de aceite</text>
<rect x="96" y="398" width="28" height="12" rx="2" fill="#ffffff" stroke="#334155" stroke-width="2" stroke-dasharray="3 2"/>
<line x1="110" y1="398" x2="110" y2="296" stroke="#b45309" stroke-width="4"/>
<text x="120" y="356" font-size="12" fill="#0f172a">Chupador</text>
<circle cx="110" cy="270" r="26" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.5"/>
<text x="110" y="275" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Bomba</text>
<path d="M136 270 H178" stroke="#b45309" stroke-width="3"/>
<rect x="178" y="256" width="24" height="30" rx="3" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
<text x="210" y="268" font-size="12" fill="#0f172a">Válvula</text>
<text x="210" y="283" font-size="12" fill="#0f172a">de alivio</text>
<path d="M190 286 V380" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="6 4"/>
<path d="M184 370 L190 380 L196 370" fill="none" stroke="#64748b" stroke-width="2"/>
<path d="M110 244 V170 H170" fill="none" stroke="#b45309" stroke-width="4"/>
<path d="M104 214 L110 204 L116 214" fill="none" stroke="#b45309" stroke-width="3"/>
<rect x="170" y="150" width="110" height="40" rx="5" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
<text x="225" y="175" text-anchor="middle" font-size="12" fill="#0f172a">Enfriador</text>
<path d="M280 170 H320" stroke="#b45309" stroke-width="4"/>
<rect x="320" y="140" width="100" height="60" rx="8" fill="#ffffff" stroke="#334155" stroke-width="2.5"/>
<text x="370" y="175" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Filtro</text>
<path d="M332 140 V120 H408 V140" fill="none" stroke="#15803d" stroke-width="2" stroke-dasharray="5 4"/>
<text x="370" y="110" text-anchor="middle" font-size="12" fill="#15803d">Válvula de derivación del filtro</text>
<line x1="420" y1="170" x2="700" y2="170" stroke="#b45309" stroke-width="6"/>
<text x="426" y="160" font-size="12" font-weight="700" fill="#b45309">Galería principal</text>
<line x1="545" y1="170" x2="545" y2="136" stroke="#334155" stroke-width="2"/>
<circle cx="545" cy="128" r="8" fill="#fecaca" stroke="#b91c1c" stroke-width="2"/>
<text x="558" y="126" font-size="12" fill="#0f172a">Manocontacto</text>
<text x="558" y="141" font-size="11" fill="#334155">y testigo</text>
<line x1="650" y1="170" x2="650" y2="95" stroke="#b45309" stroke-width="3"/>
<rect x="560" y="55" width="160" height="40" rx="5" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
<text x="640" y="71" text-anchor="middle" font-size="12" fill="#0f172a">Culata: árbol de levas</text>
<text x="640" y="87" text-anchor="middle" font-size="12" fill="#0f172a">y balancines</text>
<g stroke="#b45309" stroke-width="3"><line x1="465" y1="170" x2="465" y2="250"/><line x1="585" y1="170" x2="585" y2="250"/><line x1="685" y1="170" x2="685" y2="250"/></g>
<rect x="410" y="250" width="110" height="40" rx="5" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
<text x="465" y="275" text-anchor="middle" font-size="12" fill="#0f172a">Bancada y bielas</text>
<rect x="530" y="250" width="110" height="40" rx="5" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
<text x="585" y="266" text-anchor="middle" font-size="12" fill="#0f172a">Surtidores</text>
<text x="585" y="282" text-anchor="middle" font-size="12" fill="#0f172a">de pistón</text>
<rect x="650" y="250" width="70" height="40" rx="5" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
<text x="685" y="275" text-anchor="middle" font-size="12" fill="#0f172a">Turbo</text>
<g fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="6 4"><path d="M465 290 V380"/><path d="M585 290 V380"/><path d="M685 290 V380"/></g>
<text x="455" y="340" text-anchor="end" font-size="12" fill="#64748b">Retorno al cárter</text>
</svg>
<figcaption>Recorrido del aceite a presión (línea ámbar) y retornos por gravedad (gris discontinua). La válvula de alivio descarga al cárter el caudal que sobra; la válvula de derivación (verde) deja pasar aceite sin filtrar si el filtro se tapa. El orden entre enfriador y filtro, y la presencia de surtidores y turbo, cambian según el motor. Ilustración propia, no a escala.</figcaption>
</figure>

Paso a paso, el aceite recorre estos componentes:

1. **Cárter.** El depósito. También enfría el aceite con el aire de marcha;
   si hace falta más, se fabrica de aluminio con aletas. Lleva el tapón de
   vaciado y la varilla de nivel.
2. **Chupador (pescante o tubo de aspiración).** Toma el aceite del fondo;
   su malla retiene las partículas gruesas antes de la bomba.
3. **Bomba de aceite.** Movida por el cigüeñal, el árbol de levas o la
   distribución. El manual describe tres tipos:
   - **De engranajes:** dos piñones que giran en sentido contrario y llevan
     el aceite entre dientes y carcasa. Es sencilla y la más usada, pero
     aspira poco a bajas rpm.
   - **De rotores (trocoidal):** un rotor interior de lóbulos gira dentro de
     uno exterior; las cámaras que crecen aspiran y las que se achican
     impulsan. Genera presiones altas.
   - **De hoz (engranaje interno con media luna):** montada en el extremo
     del cigüeñal, entrega buen caudal.
4. **Válvula de alivio (de descarga o reguladora).** Un émbolo con resorte
   tarado. Con presión baja permanece cerrada; cuando la presión sube, se
   abre y devuelve parte del caudal al cárter.
5. **Enfriador.** Agua-aceite, con dos cámaras separadas por una pared fina,
   o aire-aceite, un pequeño radiador con termostato. El agua-aceite, según
   el manual, calienta el aceite al arrancar, porque el refrigerante se
   calienta antes, y lo enfría ya en régimen.
6. **Filtro con válvula de derivación.** El filtro "en serie", el más usado,
   recibe todo el caudal. Si su elemento de papel plegado se tapa, la
   válvula de derivación (by-pass) abre un paso alrededor para que el motor
   no se quede sin aceite. Algunos motores grandes suman un filtro "en
   derivación", que limpia más fino solo una parte del caudal. Las válvulas
   antirretorno evitan que los conductos se vacíen con el motor parado.
7. **Galería principal.** Recorre el bloque y alimenta cada apoyo de bancada;
   conductos en el cigüeñal llevan el aceite a los cojinetes de biela, y otro
   sube a la culata para el árbol de levas y el eje hueco de balancines. Del
   mismo aceite a presión se alimentan el turbo, los taqués hidráulicos y los
   tensores de cadena.
8. **Surtidores de pistón.** En motores exigidos, sobre todo diésel con la
   cámara en el pistón, lanzan un chorro de aceite contra el fondo del pistón
   para enfriarlo.
9. **Manocontacto y testigo.** En la galería principal. Sin presión, un
   resorte cierra el contacto a masa y la lámpara enciende; con presión, esta
   empuja una membrana, abre el circuito y la lámpara se apaga. Algunos
   motores usan un transmisor con manómetro, y otros, un indicador de nivel.

### La ventilación del cárter

Al cárter se escapan gases de compresión y combustión que, con el vapor de
agua, contaminan el aceite y elevan la presión interna. Los motores actuales
los llevan al colector de admisión para quemarlos (ventilación cerrada o
PCV), con un separador que devuelve el aceite arrastrado. Si esa ventilación
se tapa, el aceite empieza a salir por retenes y juntas.

## Presión de aceite: valores de referencia

La bomba genera **caudal**; la presión aparece porque las holguras de los
cojinetes se oponen a su paso. Con aceite frío o rpm altas sube; con aceite
caliente y en ralentí, baja.

| Dato | Valor en la fuente | Equivalencia aproximada |
| --- | --- | --- |
| Presión en ralentí (manual de lubricación) | 0,5 a 1 bar | 7 a 15 psi · 50 a 100 kPa |
| Presión máxima (manual de lubricación) | 3 a 5 bar | 44 a 73 psi · 300 a 500 kPa |
| Presión con motor caliente (texto de motores alternativos) | 2 a 2,5 kg/cm² | 28 a 36 psi · 1,96 a 2,45 bar |
| Presión con motor frío (texto de motores alternativos) | cerca de 4 kg/cm² | 57 psi · 3,9 bar |
| Umbral del manocontacto: el testigo enciende por debajo de | 0,3 a 0,5 bar | 4 a 7 psi · 30 a 50 kPa |
| Temperatura del aceite en régimen | 80 a 90 °C (manual); 75 a 85 °C (texto de motores alternativos) | — |

Las fuentes no describen el mismo motor; lo que importa es la tendencia:
baja en ralentí caliente, alta en frío, limitada por la válvula de alivio a
altas rpm. Para pasar entre bar, psi, kPa y kg/cm² use el
[conversor de presión y torque](/herramientas/conversor-presion-torque/).

**Presión baja** significa que el aceite se escapa con demasiada facilidad
(cojinetes gastados, aceite diluido o muy fluido, válvula de alivio abierta)
o que no llega caudal suficiente (nivel bajo, malla tapada, bomba gastada).
**Presión alta** suele deberse a aceite frío o más viscoso que el
especificado, a una válvula de alivio pegada o a un conducto obstruido.

## Ejemplo resuelto: caudal de la bomba contra rpm

El ejemplo usa cifras **supuestas** para mostrar por qué hace falta la
válvula de alivio. Suponga una bomba de engranajes de **10 cm³ por vuelta**,
movida a la misma velocidad que el cigüeñal, con un rendimiento volumétrico
de **85 %**: parte del aceite se fuga dentro de la bomba.

El caudal real es Q = cilindrada × rpm / 1000 × rendimiento:

| Régimen del motor | Caudal teórico | Caudal real (85 %) |
| --- | --- | --- |
| 800 rpm (ralentí) | 10 × 800 / 1000 = 8 L/min | 6,8 L/min |
| 3.000 rpm | 30 L/min | 25,5 L/min |
| 6.000 rpm | 60 L/min | 51 L/min |

Entre ralentí y 6.000 rpm el caudal se multiplica por 7,5 y, sin límite, la
presión se dispararía. Como dice el manual, la bomba debe dar presión
suficiente en ralentí sin generar a altas rpm presiones que no aportan nada.
Por eso la válvula de alivio limita la presión al rango máximo de 3 a 5 bar
que cita la fuente.

Suponga ahora que, con el aceite caliente, las holguras del motor dejan
pasar unos **30 L/min** a 5 bar (otra cifra supuesta). A 6.000 rpm sobran
51 − 30 = **21 L/min**, que la válvula devuelve al cárter.

La potencia que el aceite recibe de la bomba es
P (kW) = presión (bar) × caudal (L/min) / 600:

- A 6.000 rpm: 5 × 51 / 600 = **0,43 kW**. Con un rendimiento total
  supuesto de 70 %, la bomba toma del cigüeñal unos 0,61 kW (≈ 0,8 hp).
- En ralentí, con 1 bar: 1 × 6,8 / 600 = **0,011 kW**.

Esa energía termina como calor en el aceite. Si la bomba fuera movida por el
árbol de levas, que gira a la mitad que el cigüeñal, a 6.000 rpm daría solo
25,5 L/min: necesitaría el doble de cilindrada. Puede repetir el cálculo con otros valores en la
[calculadora de caudal y potencia de bomba hidráulica](/herramientas/caudal-potencia-bomba-hidraulica/).

## Viscosidad del aceite, en breve

La viscosidad es la resistencia del aceite a fluir. Un aceite muy viscoso
soporta mejor la carga, pero circula mal en frío y cuesta más bombearlo; uno
muy fluido llega rápido, pero su película resiste menos y puede bajar la
presión. El manual llama viscosidad a la capacidad de adherirse, que en
realidad es la **untuosidad**.

En un multigrado como 5W-30, el número con W indica el comportamiento en
frío (arranque y bombeo) y el segundo, la viscosidad a 100 °C. Las tablas de
grados SAE y de categorías API de las fuentes son antiguas; las vigentes
están en
[clasificaciones de aceite API, SAE e ISO](/posts/clasificaciones-api-sae-iso/).
Use siempre el grado y la norma que pide el fabricante.

## Diagnóstico de fallas del sistema de lubricación

Antes de cambiar piezas, confirme la presión real con un **manómetro
mecánico** instalado en el puerto del manocontacto: un sensor defectuoso puede
dar un aviso falso, y un testigo apagado solo dice que la presión supera un
umbral muy bajo.

| Síntoma | Causa probable | Qué revisar |
| --- | --- | --- |
| Testigo encendido en marcha | Nivel bajo, bomba gastada, malla del chupador tapada, cojinetes gastados | Varilla, presión con manómetro, aceite con partículas metálicas |
| Testigo que parpadea en curvas o frenadas | Nivel bajo: el chupador queda descubierto | Nivel en la varilla con el auto nivelado |
| Testigo encendido solo en ralentí caliente | Aceite diluido o demasiado fluido, desgaste de cojinetes, válvula de alivio abierta | Olor a combustible en el aceite, grado usado, presión en frío y en caliente |
| Presión excesiva | Aceite frío o más viscoso que el especificado, válvula de alivio pegada | Grado del aceite, libre movimiento del émbolo de la válvula |
| Consumo de aceite sin fugas | Anillos o guías de válvula gastados, sellos del turbo, ventilación del cárter | Humo azul, compresión, aceite en la admisión |
| Fugas por retenes y juntas | Ventilación del cárter tapada, juntas envejecidas | Válvula PCV, mangueras de ventilación |
| Aceite lechoso | Refrigerante en el aceite o condensación | Nivel de refrigerante, enfriador agua-aceite, junta de culata |
| Golpeteo de taqués al arrancar | Conductos que se vacían con el motor parado | Válvula antirretorno del filtro, filtro de calidad dudosa |

Si el aceite lechoso viene con pérdida de refrigerante, revise junta de
culata, culata y enfriador, como se explica en
[el sistema de refrigeración del motor](/posts/sistema-de-refrigeracion-motor-componentes-refrigerante-fallas/).
Un cojinete que trabajó sin presión deja marcas que se reconocen al
desarmar; vea
[cigüeñal, cojinetes y válvulas del motor diésel](/posts/ciguenal-cojinetes-valvulas-motor-diesel/).

## Mantenimiento del sistema

- **Revise el nivel con frecuencia**, con el vehículo nivelado y el motor
  detenido unos minutos: un motor consume más aceite cuanto más usado está.
- **Cambie aceite y filtro juntos**, en el intervalo del fabricante.
- **Use el grado de viscosidad especificado** para el motor y el clima.
- **Vigile el estado del aceite.** La fuente describe el "ensayo de la
  mancha": una gota caliente sobre papel filtro forma anillos que dan una
  idea de las impurezas. En flotas, el
  [análisis SOS de aceite](/posts/analisis-sos-aceite-lubricante/) es mucho
  más preciso.
- **Revise la ventilación del cárter** y sus mangueras.

Los criterios para fijar el intervalo de cambio y detectar combustible,
agua o refrigerante en el aceite están en
[intervalos de cambio de aceite y contaminación](/posts/intervalos-cambio-contaminacion-aceite/).

## Errores comunes

- **Seguir manejando con el testigo encendido** "para llegar al taller". Unos
  minutos sin presión bastan para fundir cojinetes.
- **Confiar en que el testigo apagado garantiza buena presión.** Solo indica
  que se superó un umbral de pocas décimas de bar.
- **Llenar por encima de la marca máxima.** El cigüeñal bate el aceite, se
  forma espuma y la bomba aspira aire.
- **Usar un aceite más espeso para "tapar" una presión baja** en vez de buscar
  la causa.
- **Instalar un filtro sin válvula antirretorno o sin derivación** cuando el
  motor la requiere, o un filtro genérico de dudosa calidad.
- **No lubricar la junta del filtro nuevo** o apretarlo en exceso.
- **Ignorar el aceite lechoso o un consumo creciente**, que suelen ser el
  primer aviso de una falla mayor.

## Para seguir leyendo

Para el lubricante desde sus bases, lea
[qué es el aceite lubricante](/posts/que-es-aceite-lubricante-fundamentos/);
para elegir aceite,
[clasificaciones de aceite API, SAE e ISO](/posts/clasificaciones-api-sae-iso/),
y para motores grandes con prelubricación,
[los sistemas de lubricación Caterpillar](/posts/sistemas-lubricacion/).

**Fuentes:** manual de sistemas de lubricación del motor, aceites,
propiedades y engrase, publicado en
[Mecánico Automotriz](https://www.mecanicoautomotriz.org/1722-manual-sistemas-lubricacion-motor-aceites-propiedades-engrase);
manual de sistema de lubricación del motor, lubricantes y engrase (texto de
lubricación de motores alternativos), publicado en
[Mecánico Automotriz](https://www.mecanicoautomotriz.org/1274-manual-sistema-lubricacion-motor-lubricantes-engrase),
y curso de sistema de lubricación de motores, partes, funcionamiento y tipos,
publicado en
[Mecánico Automotriz](https://www.mecanicoautomotriz.org/1021-curso-sistema-lubricacion-motores-partes-funcionamiento-tipos).
Se corrigieron el funcionamiento del manocontacto (se cierra y enciende el
testigo cuando la presión cae bajo el umbral), la definición de viscosidad y
el rozamiento fluido "nulo"; el curso ubica el enfriador en el retorno y los
otros textos, en la línea de presión. El ejemplo usa cifras supuestas, y el
diagnóstico y los errores comunes son criterios generales. Valores referenciales; prevalece el
manual de servicio del vehículo.
