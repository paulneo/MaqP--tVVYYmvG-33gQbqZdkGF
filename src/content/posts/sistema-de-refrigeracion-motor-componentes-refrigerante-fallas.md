---
title: "Sistema de refrigeración del motor: componentes, refrigerante y fallas"
published: 2026-11-30
draft: false
featured: false
description: "Qué hacen bomba, termostato y radiador, por qué el sistema va presurizado, qué contiene el refrigerante y cómo diagnosticar un recalentamiento del motor."
category: mecanica-automotriz
formato: guia
nivel: intermedio
tags:
  - "sistema-de-refrigeracion"
  - "refrigerante"
  - "sobrecalentamiento"
  - "termostato"
  - "mecanica-automotriz"
image: https://res.cloudinary.com/vadks4nc/image/upload/f_auto,q_auto/mundo-ingenieria/motores/sistema-de-refrigeracion-motor-componentes-refrigerante-fallas
author: redaccion-tecnica
reviewedBy: redaccion-tecnica
aiAssisted: true
faq:
  - q: "¿Por qué no se debe abrir el tapón del radiador con el motor caliente?"
    a: "Porque el líquido está por encima de 100 °C y solo se mantiene líquido gracias a la presión que retiene el tapón. Al aflojarlo, la presión cae de golpe, el refrigerante hierve al instante y sale proyectado con vapor, lo que provoca quemaduras graves. Deje enfriar el motor del todo y controle o complete el nivel en el depósito recuperador, que no está presurizado en la mayoría de los vehículos."
  - q: "¿Puedo rellenar el sistema solo con agua de la llave?"
    a: "Como medida de emergencia para llegar al taller, sí, pero no como solución. El agua corriente diluye la mezcla original, baja la protección contra corrosión, congelación y ebullición, y aporta sales que forman sarro dentro del radiador y de las camisas. Después de una emergencia, conviene drenar y reponer el refrigerante que pide el fabricante en la concentración correcta."
  - q: "¿Cada cuánto se cambia el refrigerante del motor?"
    a: "Depende del tipo de refrigerante y del fabricante. En el manual de ejemplo, un camión ligero Hino serie 300 con su refrigerante de larga duración original, el cambio se indica a los 300.000 km o 36 meses. Otros vehículos piden intervalos muy distintos o un análisis periódico de la mezcla, así que el dato que vale es el del manual de servicio de su vehículo."
  - q: "¿Qué es la cavitación en el sistema de refrigeración?"
    a: "Es la formación de burbujas de vapor en zonas donde la presión local del líquido cae, como el rodete de la bomba o la pared externa de una camisa húmeda que vibra. Al colapsar, esas burbujas golpean el metal y van arrancando material hasta perforarlo. Un sistema bien presurizado, con nivel correcto y refrigerante con inhibidores, reduce mucho ese daño."
  - q: "El motor se calienta pero el radiador está frío arriba, ¿qué puede ser?"
    a: "Si la manguera superior y el radiador siguen fríos mientras el indicador sube, lo más probable es que el refrigerante no esté llegando al radiador: termostato pegado en posición cerrada, bomba de agua que no impulsa (correa rota o rodete dañado) o una bolsa de aire en el circuito. Detenga el motor y revise primero el nivel, ya con el motor frío."
sources:
  - title: "Manual: sistema de enfriamiento, refrigerantes, partes y funcionamiento — Mecánico Automotriz"
    url: "https://www.mecanicoautomotriz.org/1108-manual-sistema-enfriamiento-refrigerantes-partes-funcionamiento"
  - title: "Curso: sistema de refrigeración, componentes y funcionamiento — Mecánico Automotriz"
    url: "https://www.mecanicoautomotriz.org/1500-curso-sistema-refrigeracion-componentes-funcionamiento"
related:
  - sistema-enfriamiento-cummins
  - sistema-enfriamiento-d7e
  - mantenimiento-detroit-serie-60-intervalos-refrigerante
---

Un motor de combustión convierte en trabajo útil solo una parte de la
energía del combustible; buena parte del resto termina como calor en la
culata, las camisas, las válvulas y el aceite. El sistema de refrigeración
saca ese calor y lo entrega al aire, pero su tarea no es enfriar "lo más
posible": es mantener al motor dentro de una ventana de temperatura estable.
Demasiado frío, desgasta y contamina más; demasiado caliente, pierde la
película de aceite, deforma piezas y puede llegar a fundirse.

Esta guía se basa en dos documentos de formación: un manual de servicio
orientado al camión ligero **Hino serie 300** (motor N04C) y un curso general
sobre sistemas de refrigeración. Las cifras de Hino se citan como
**ejemplo**; los valores de su vehículo están en su manual.

## Para qué sirve y por qué importa tanto

El manual de Hino cita un dato de The Maintenance Council, de la American
Trucking Association: alrededor del **40 % de las fallas de un motor
diésel** están relacionadas con el sistema de enfriamiento. Más allá de la
cifra exacta, en el taller se confirma a diario: un recalentamiento serio
rara vez se queda en el radiador y suele terminar en junta de culata, culata
deformada o pistones rayados.

Según la misma fuente, el sistema busca llevar la temperatura de los
componentes a rangos seguros, disminuir el desgaste y mantener la
temperatura óptima para el mejor desempeño. El curso agrega que, con
temperatura estable, la combustión y la lubricación también lo son.

Como referencia, el manual indica que estos sistemas se diseñan para
trabajar entre **82 y 113 °C** en términos generales, y que en el camión de
ejemplo el refrigerante opera normalmente **entre 80 y 84 °C, con un máximo
de 95 °C**. Cada fabricante define su propio rango y su umbral de alarma.

## Componentes y qué hace cada uno

Casi todos los motores refrigerados por líquido comparten las mismas piezas,
aunque cambien su forma y ubicación.

- **Radiador.** Intercambiador donde el refrigerante cede su calor al aire,
  formado por muchos tubos pequeños con aletas. Va al frente, detrás de la
  parrilla. El de Hino es de aluminio, y por eso el manual insiste en usar el
  refrigerante especificado para evitar corrosión.
- **Tapón de presión.** Cierra la boca de llenado y sella el sistema a una
  presión determinada. El del Hino serie 300 tiene **dos válvulas**: una de
  presión, que alivia el exceso hacia el depósito, y una de vacío, que deja
  volver refrigerante cuando el motor se enfría. Si no sella, se reemplaza.
- **Mangueras.** Conducen el refrigerante entre motor y radiador y deben
  tolerar calor, presión y vibración.
- **Termostato.** Válvula que se mantiene cerrada con el motor frío para que
  caliente rápido y se abre a medida que sube la temperatura.
- **Bomba de agua.** Bomba centrífuga al frente del motor que mueve el
  refrigerante mientras el motor gira.
- **Correa y poleas.** La correa, movida por el cigüeñal, impulsa la bomba y a
  menudo el alternador.
- **Ventilador y tolva.** El ventilador fuerza aire a través del radiador; la
  tolva protege las aspas y concentra el flujo sobre el panal.
- **Depósito recuperador.** Guarda reserva y funciona como respiradero:
  recibe el excedente cuando la presión supera la del tapón, por eso su nivel
  sube con el motor caliente.
- **Sensor de temperatura.** El manual lo llama bulbo: si el refrigerante
  supera el máximo permitido, la ECU enciende el aviso en el tablero.

En el circuito del motor N04C aparecen además el enfriador de aceite, el
turbocompresor enfriado por refrigerante, la calefacción de la cabina y los
tapones de drenaje del radiador y del bloque.

| Componente | Falla típica | Qué se nota |
| --- | --- | --- |
| Radiador | Panal tapado por fuera o con sarro por dentro | Recalienta con carga o calor ambiente |
| Tapón de presión | Resorte débil o sello dañado | Pérdida de líquido, hervor, depósito que rebalsa |
| Termostato | Pegado cerrado o pegado abierto | Recalentamiento rápido, o motor que no calienta |
| Bomba de agua | Fuga por el sello, rodamiento o rodete dañado | Goteo frontal, ruido, recalentamiento |
| Correa | Floja, fisurada o rota | Chirrido, carga baja, recalentamiento |
| Ventilador | Aspas rotas, embrague viscoso o motor eléctrico fallado | Recalienta en tráfico o en ralentí |
| Mangueras | Fisuras, ablandamiento, abrazaderas flojas | Fugas, manguera que colapsa |
| Sensor | Señal errónea | Indicador fuera de lo real, aviso falso |

## Cómo circula el refrigerante

La correa, acoplada a la polea del cigüeñal, mueve la bomba de agua. La bomba
empuja el refrigerante por las camisas de agua del bloque y luego hacia la
culata, donde recoge el calor de la parte alta de los cilindros y de las
válvulas. El líquido caliente pasa por el termostato, llega al radiador,
donde el aire del ventilador lo enfría, y vuelve a la bomba por la manguera
inferior.

<figure class="diagram">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 440" role="img" aria-label="Circuito de refrigeración del motor: la bomba de agua impulsa el refrigerante por el bloque y la culata hasta la caja del termostato; con el termostato cerrado el líquido vuelve por el bypass a la bomba, y abierto pasa por la manguera superior al radiador, que enfría el ventilador, y regresa por la manguera inferior; el tapón de presión conecta con el depósito recuperador" style="width:100%;height:auto;font-family:inherit">
<rect x="0" y="0" width="760" height="440" rx="14" fill="#f8fafc"/>
<text x="380" y="30" text-anchor="middle" font-size="17" font-weight="700" fill="#0f172a">Circuito de refrigeración por líquido</text>
<rect x="60" y="110" width="70" height="250" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="2.5"/>
<g stroke="#64748b" stroke-width="1.5"><line x1="66" y1="135" x2="124" y2="135"/><line x1="66" y1="160" x2="124" y2="160"/><line x1="66" y1="185" x2="124" y2="185"/><line x1="66" y1="210" x2="124" y2="210"/><line x1="66" y1="235" x2="124" y2="235"/><line x1="66" y1="260" x2="124" y2="260"/><line x1="66" y1="285" x2="124" y2="285"/><line x1="66" y1="310" x2="124" y2="310"/><line x1="66" y1="335" x2="124" y2="335"/></g>
<text x="95" y="385" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Radiador</text>
<rect x="72" y="88" width="46" height="22" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
<text x="95" y="72" text-anchor="middle" font-size="13" fill="#0f172a">Tapón de presión</text>
<rect x="190" y="56" width="110" height="46" rx="6" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<text x="245" y="76" text-anchor="middle" font-size="13" fill="#0f172a">Depósito</text>
<text x="245" y="92" text-anchor="middle" font-size="13" fill="#0f172a">recuperador</text>
<path d="M118 96 C150 96 160 80 190 80" fill="none" stroke="#475569" stroke-width="2" stroke-dasharray="5 4"/>
<g fill="#cbd5e1" stroke="#334155" stroke-width="2"><ellipse cx="168" cy="200" rx="10" ry="38"/><ellipse cx="168" cy="270" rx="10" ry="38"/></g>
<circle cx="168" cy="235" r="7" fill="#334155"/>
<text x="168" y="330" text-anchor="middle" font-size="13" fill="#0f172a">Ventilador</text>
<path d="M232 220 H196 M232 250 H196" stroke="#0369a1" stroke-width="2"/>
<path d="M224 214 L232 220 L224 226 M224 244 L232 250 L224 256" fill="none" stroke="#0369a1" stroke-width="2"/>
<text x="240" y="240" font-size="12" fill="#0369a1">aire</text>
<rect x="420" y="150" width="250" height="220" rx="10" fill="#e2e8f0" stroke="#334155" stroke-width="2.5"/>
<rect x="420" y="150" width="250" height="56" rx="10" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>
<text x="545" y="183" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Culata</text>
<text x="545" y="272" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Bloque y camisas de agua</text>
<text x="545" y="294" text-anchor="middle" font-size="12" fill="#334155">(enfriador de aceite, turbo, calefacción)</text>
<rect x="430" y="96" width="80" height="34" rx="6" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
<text x="470" y="118" text-anchor="middle" font-size="12" fill="#0f172a">Termostato</text>
<line x1="470" y1="150" x2="470" y2="130" stroke="#dc2626" stroke-width="4"/>
<path d="M430 113 H300 C260 113 240 113 240 140 V150 H130" fill="none" stroke="#dc2626" stroke-width="4"/>
<path d="M140 144 L130 150 L140 156" fill="none" stroke="#dc2626" stroke-width="3"/>
<text x="300" y="136" font-size="12" fill="#dc2626">Manguera superior</text>
<text x="300" y="151" font-size="12" fill="#dc2626">(caliente)</text>
<circle cx="380" cy="350" r="24" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.5"/>
<text x="380" y="355" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Bomba</text>
<path d="M130 340 H250 C280 340 300 350 356 350" fill="none" stroke="#0369a1" stroke-width="4"/>
<path d="M346 344 L356 350 L346 356" fill="none" stroke="#0369a1" stroke-width="3"/>
<text x="150" y="408" font-size="12" fill="#0369a1">Manguera inferior (enfriada)</text>
<path d="M404 350 H420" stroke="#0369a1" stroke-width="4"/>
<path d="M510 113 H700 V392 H380 V374" fill="none" stroke="#15803d" stroke-width="2.5" stroke-dasharray="7 5"/>
<path d="M374 384 L380 374 L386 384" fill="none" stroke="#15803d" stroke-width="2.5"/>
<text x="690" y="412" text-anchor="end" font-size="12" fill="#15803d">Bypass: motor frío, termostato cerrado</text>
</svg>
<figcaption>Recorrido del refrigerante. Con el motor frío, el termostato cerrado deja que el líquido regrese a la bomba por el bypass (línea verde discontinua) y circule solo por el motor; al alcanzar la temperatura de trabajo se abre y envía el líquido al radiador (rojo, caliente; azul, enfriado). El tapón de presión alivia el excedente hacia el depósito recuperador. Ilustración propia, no a escala; la ubicación del termostato y del bypass cambia según el motor.</figcaption>
</figure>

Con el motor frío, el termostato bloquea el paso al radiador y el
refrigerante circula solo por el motor, que se calienta de manera pareja y
rápida. Con tiempo frío deja pasar apenas el caudal necesario para eliminar
el exceso de calor; con tiempo caluroso trabaja abierto por completo. No es
una válvula de todo o nada: se abre y se cierra continuamente según la carga
y el ambiente.

El curso recuerda que, según el motor, el refrigerante también enfría el
múltiple de admisión, el enfriador de aceite y otros componentes, y que
puede haber más de un termostato. En el Hino serie 300 enfría además el
**turbocompresor**. El manual sugiere que eso enfría el aire de admisión;
en realidad, el refrigerante enfría la **carcasa central y los rodamientos**
del turbo, lo que evita que el aceite se carbonice. El aire comprimido se
enfría en el **intercooler**, un intercambiador aparte.

También existen motores donde el fluido activo es el aire, forzado sobre las
aletas de cilindros y culatas. Según el curso, suelen apoyarse en un
circuito de aceite con su propio radiador para las zonas internas que el
aire no alcanza; un ejemplo es el
[motor Deutz FL 912 refrigerado por aire](/posts/motor-deutz-912-refrigerado-por-aire-datos-tecnicos/).

## Por qué el sistema trabaja con presión

La temperatura a la que hierve un líquido depende de la presión. El agua pura
hierve a 100 °C a 1 atmósfera; si la presión sube, el punto de ebullición
sube con ella. El curso lo da como regla práctica: **por cada psi de presión
agregada, el punto de ebullición sube cerca de 1,5 °C**. Con un tapón de
15 psi, el agua pura no hierve hasta unos 120 °C, y la mezcla con
anticongelante, a una temperatura algo mayor.

Por eso el refrigerante queda confinado y aislado de la atmósfera, y el tapón
controla la presión de forma automática. Al calentarse, el líquido se dilata
y la presión vence el resorte principal del tapón: el sello se separa de su
asiento y el excedente pasa al depósito. Al enfriarse, la contracción genera
vacío, se abre la válvula de vacío y el refrigerante regresa.

Mientras el refrigerante no hierva, una temperatura alta no es un problema
en sí: cuanto mayor es la diferencia con el aire, más rápido disipa calor el
radiador. El límite lo pone el fabricante del motor. Para pasar las presiones
del tapón entre psi, bar y kPa puede usar el
[conversor de presión y torque](/herramientas/conversor-presion-torque/).

> **Advertencia de seguridad.** Con el motor caliente, el refrigerante está
> por encima de 100 °C y solo sigue líquido porque el tapón retiene la
> presión. **Nunca abra el tapón del radiador ni el de un depósito
> presurizado con el motor caliente.** Al liberar la presión, el líquido
> hierve de forma inmediata y violenta y sale proyectado con vapor; el manual
> de Hino recuerda que estas quemaduras han causado lesiones graves e
> incluso muertes. Espere a que el motor se enfríe por completo, hasta que
> la manguera superior se pueda apretar con la mano sin estar dura ni
> caliente, y abra el tapón despacio, con un paño grueso, primero hasta el
> tope de seguridad. Con el motor en marcha, mantenga las manos lejos de la
> correa y del ventilador: un aspa puede romperse y salir despedida.

## Qué es el refrigerante y por qué no basta con agua

Según el manual, el refrigerante debe seguir líquido sin evaporarse a la
temperatura de trabajo, no congelarse con frío, evitar la corrosión y tener
gran capacidad para intercambiar calor. Para lograrlo tiene tres
ingredientes:

1. **Glicol.** Los refrigerantes actuales se basan en glicoles; el manual
   nombra el **etilenglicol**. Mezclado con agua, baja el punto de
   congelación y sube el de ebullición. La proporción se ajusta al clima de
   la región de trabajo.
2. **Aditivos inhibidores.** El manual menciona los **SCA** (Supplementary
   Coolant Additives), que protegen los metales, evitan el picado de las
   camisas y la acumulación de óxido. Los refrigerantes de larga duración
   traen su propio paquete de aditivos y no siempre admiten SCA adicionales:
   siga la indicación del fabricante.
3. **Agua limpia.** El manual desaconseja rellenar con agua de la llave: diluye
   la mezcla y aporta sales que se depositan en el sistema. Por eso los
   refrigerantes premezclados vienen listos para usar.

Sin refrigerante adecuado aparecen los daños que enumera el manual:
**oxidación** y corrosión, **electrólisis** entre metales distintos,
**incrustaciones, sedimentos y sarro** que aíslan el metal y tapan el
radiador, **erosión por cavitación**, **congelación o ebullición** y
**formación de espuma**, que reduce la transferencia de calor.

### La cavitación, bien entendida

El curso describe la cavitación como el efecto de las burbujas que se forman
cuando el refrigerante hierve: impiden el contacto del líquido con el metal,
enfrían peor, aceleran la corrosión del bloque y hacen que la bomba pierda
caudal. Conviene precisarlo: la cavitación es la formación de burbujas de
vapor donde la **presión local** cae por debajo de la presión de vapor del
líquido, aunque el resto del sistema no hierva. Ocurre en el rodete de la
bomba y en la cara externa de las **camisas húmedas**, que vibran con cada
combustión. Al colapsar, las burbujas pican el metal hasta perforarlo. La
mejor defensa es mantener la presión, el nivel y la concentración de
inhibidores.

El manual señala que el motor del Hino serie 300 usa **camisas secas**, sin
contacto con el refrigerante, por lo que no sufre ese picado. En motores con
camisa húmeda el tema es central, como se explica en
[pistones, anillos y camisas del motor diésel](/posts/pistones-anillos-camisas-motor-diesel-desgaste/).

## Mantenimiento preventivo del sistema

El refrigerante se desgasta y pierde propiedades, igual que el aceite. Las
tareas que combinan ambas fuentes son:

- **Revisar el nivel a diario**, con el motor frío, en el depósito
  recuperador.
- **Usar todo el año el refrigerante especificado** y controlar su
  concentración según el clima. El manual advierte que usar agua daña el
  sistema y el motor rápidamente.
- **Cambiar el refrigerante** según el manual del vehículo o su análisis.
- **Revisar la bomba de agua**: ante una fuga, reparar o reemplazar.
- **Limpiar el radiador por fuera** cuando esté sucio y después de cada
  reparación mayor; en ambientes con mucho polvo, quizá a diario. El curso
  agrega vigilar las incrustaciones internas.
- **Comprobar que el termostato abra** a la temperatura del fabricante.
- **Cambiar el ventilador** si tiene aspas dobladas o rotas.
- **Revisar y tensar las correas**; vea
  [correas de maquinaria: tensión, alineación y desgaste](/posts/correas-maquinarias/).
- **Desechar el refrigerante usado** sin derrames: el glicol es tóxico.

Los datos del manual para el camión de ejemplo muestran qué buscar en su
propio manual:

| Dato (Hino serie 300, motor N04C) | Valor del manual |
| --- | --- |
| Temperatura normal del refrigerante | 80 a 84 °C |
| Temperatura máxima | 95 °C |
| Tensión de la correa | 10 mm de deflexión con 10 kg de fuerza |
| Cambio de refrigerante (original de larga duración) | 300.000 km o 36 meses |
| Tapón | Con válvula de presión y válvula de vacío |

## Diagnóstico de sobrecalentamiento

El curso recuerda que una temperatura anormal puede indicar una falla del
sistema de refrigeración, como la falta de líquido, o una falla del propio
motor. Diagnostique de lo simple a lo complejo y con el motor frío antes de
abrir nada:

1. **Confirme la lectura** con un termómetro infrarrojo o el escáner; un
   sensor defectuoso puede dar un aviso falso.
2. **Revise el nivel** y busque fugas en mangueras, abrazaderas, bomba,
   radiador, tapones de drenaje y calefacción.
3. **Inspeccione correa y ventilador**: correa floja o rota, ventilador que no
   gira o gira lento.
4. **Toque las mangueras** después de calentar: si la superior sigue fría con
   el motor caliente, el líquido no llega al radiador.
5. **Revise el radiador** por fuera (barro, insectos, aceite) y por dentro
   (sarro, zonas frías en el panal).
6. **Pruebe el tapón y el sistema** con un probador de presión.
7. **Descarte una falla interna**: burbujas en el depósito, pérdida sin fuga
   visible o mezcla de aceite y refrigerante apuntan a junta de culata, culata
   fisurada o enfriador de aceite perforado.

| Síntoma | Causa probable | Qué revisar |
| --- | --- | --- |
| Recalienta poco después de arrancar | Termostato pegado cerrado, bomba sin caudal | Manguera superior fría, correa, rodete |
| Recalienta en tráfico o ralentí | Ventilador, embrague viscoso o tolva | Giro del ventilador, aspas, tolva |
| Recalienta con carga o en subida | Radiador tapado, mezcla incorrecta | Panal, sarro, concentración |
| Nivel que baja sin fuga visible | Junta de culata, enfriador de aceite | Burbujas en el depósito, aceite contaminado |
| Depósito que rebalsa o hierve | Tapón defectuoso, gases en el circuito | Prueba de tapón y de presión |
| El motor tarda mucho en calentar | Termostato pegado abierto o ausente | Temperatura en ralentí |

El curso recomienda vigilar los indicadores y, en motores de trabajo pesado,
instalar alarmas o protecciones que detengan el motor por alta temperatura o
bajo nivel. Si el aviso se enciende en marcha, estacione en un lugar seguro,
apague el motor y espere a que se enfríe; no abra el tapón para "ver" el
nivel ni eche agua fría sobre el motor caliente, porque el choque térmico
puede fisurar la culata o el bloque.

## Errores comunes

- **Abrir el tapón con el motor caliente**, la causa clásica de quemaduras
  graves.
- **Rellenar con agua de la llave** como costumbre y no solo en una
  emergencia.
- **Mezclar refrigerantes** de tecnologías distintas o agregar SCA a uno que
  no los admite.
- **Quitar el termostato** "para que no recaliente": el motor trabaja frío y
  desgasta más.
- **Cambiar el tapón por uno de otra presión.** Uno más débil deja hervir el
  sistema; uno más fuerte sobrecarga mangueras y radiador.
- **Lavar el radiador con agua a alta presión** directa, que dobla las aletas.
- **Ignorar una pequeña pérdida de nivel**, primer aviso típico de una bomba
  o una junta que empiezan a fallar.
- **Tensar la correa a ojo**: floja patina, demasiado tensa daña rodamientos.
- **Dejar la tolva rota o sin colocar**, con lo que el aire no pasa por el
  radiador.

## Para seguir leyendo

Para ver cómo se aplica todo esto a motores diésel concretos, con sus
temperaturas, presiones y capacidades, lea el
[sistema de enfriamiento del Cummins ISX](/posts/sistema-enfriamiento-cummins/)
y el [sistema de enfriamiento del Volvo D7E](/posts/sistema-enfriamiento-d7e/).
Los intervalos del refrigerante con SCA en un motor de camión están en
[mantenimiento del Detroit Diesel Serie 60](/posts/mantenimiento-detroit-serie-60-intervalos-refrigerante/).

**Fuentes:** manual de sistema de enfriamiento, refrigerantes, partes y
funcionamiento, orientado al camión Hino serie 300, publicado en
[Mecánico Automotriz](https://www.mecanicoautomotriz.org/1108-manual-sistema-enfriamiento-refrigerantes-partes-funcionamiento),
y curso de sistema de refrigeración, componentes y funcionamiento, publicado
en
[Mecánico Automotriz](https://www.mecanicoautomotriz.org/1500-curso-sistema-refrigeracion-componentes-funcionamiento).
Las cifras de temperatura, tensión de correa e intervalo de cambio son del
camión de ejemplo; la precisión sobre la cavitación y el enfriamiento del
turbo y la tabla de diagnóstico son criterios generales no incluidos en las
fuentes. Valores referenciales; prevalece el manual de servicio del vehículo.
