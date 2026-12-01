---
title: "Transmisión CVT: tipos, componentes y cómo cambia la relación"
published: 2026-12-02
draft: false
featured: false
description: "Cómo funciona una transmisión CVT de correa, cadena o toroidal: poleas variables, control hidráulico y electrónico, fluido específico y fallas más comunes."
category: mecanica-automotriz
formato: guia
nivel: intermedio
tags:
  - "transmision-cvt"
  - "caja-automatica"
  - "polea-variable"
  - "fluido-cvt"
  - "mecanica-automotriz"
image: https://res.cloudinary.com/vadks4nc/image/upload/f_auto,q_auto/mundo-ingenieria/transmisiones/transmision-cvt-variable-continua-tipos-componentes-funcionamiento
author: redaccion-tecnica
reviewedBy: redaccion-tecnica
aiAssisted: true
faq:
  - q: "¿Qué diferencia a una CVT de una caja automática convencional?"
    a: "La automática convencional combina engranajes planetarios y embragues para ofrecer un número fijo de marchas, por ejemplo de cuatro a seis. La CVT no tiene marchas: dos poleas de diámetro variable, o dos discos y unos rodillos en la versión toroidal, permiten cualquier relación entre un mínimo y un máximo. Por eso el motor puede quedarse en el régimen que más conviene mientras el vehículo acelera."
  - q: "¿Qué es el efecto banda de goma en una CVT?"
    a: "Es la sensación de que el motor sube de vueltas al pisar a fondo, pero el vehículo gana velocidad de forma gradual, como si un embrague patinara. Es una característica de funcionamiento y no una avería. Para disimularla, muchas unidades de control simulan pasos de marcha. Si en cambio las revoluciones suben y el vehículo no avanza en absoluto, sospeche de un patinaje real de la correa o del embrague de arranque."
  - q: "¿Puedo usar ATF común en una caja CVT?"
    a: "No. La correa o la cadena transmiten la fuerza por fricción contra las poleas de acero, y el fluido de una CVT está formulado para dar exactamente la fricción que el control espera. Un ATF de caja automática escalonada no cumple esa función y puede provocar patinajes y desgaste. Use solo el fluido que indica el fabricante para su transmisión."
  - q: "¿Por qué la CVT no entra en reversa cuando el vehículo todavía rueda?"
    a: "En el diseño que describe el manual, el solenoide de reversa solo puede activarse por debajo de 10 km/h. Es una protección para que la marcha atrás no se acople por error a velocidad. Detenga el vehículo por completo antes de seleccionar R."
  - q: "¿La cadena de una CVT necesita reemplazo periódico?"
    a: "En el caso de la Multitronic de Audi, el fabricante sostenía que la cadena de láminas no requería mantenimiento ni sustitución y que su vida superaba a la del vehículo. Eso se refiere a la cadena, no al fluido. El aceite de la transmisión sí tiene su propio intervalo, que figura en el plan de mantenimiento del fabricante."
sources:
  - title: "Manual de transmisión variable continua CVT: tipos, componentes y funciones — Mecánico Automotriz"
    url: "https://www.mecanicoautomotriz.org/1663-manual-transmision-variable-continua-cvt-tipos-componentes-funciones"
related:
  - guia-completa-de-lubricantes-y-especificaciones-para-caja-de-cambios
  - funcionamiento-de-unidad-de-control-hidraulico-en-transejes-automaticos
  - convertidor-de-par-funcionamiento-divisor-acoplamiento-hidraulico
---

Una caja manual o una automática convencional ofrecen un número fijo de
marchas: cuatro, cinco, seis. Entre una y otra, el motor sube y baja de
vueltas aunque el conductor solo quiera ir un poco más rápido. La
**transmisión variable continua (CVT)** elimina ese escalonamiento: puede
fijar cualquier relación entre un mínimo y un máximo, de modo que el motor se
queda en el régimen más conveniente mientras el vehículo acelera.

Esta guía explica los tipos de CVT (de correa, de cadena y toroidal), los
componentes de una CVT de correa, cómo cambia la relación, qué fluido usa y sus
fallas más comunes. Se basa en un manual técnico de divulgación; sus cifras
corresponden a diseños y modelos concretos y se presentan como ejemplos.

## Qué es una CVT y por qué existe

Una CVT es una transmisión automática que **puede cambiar la relación a
cualquier valor dentro de sus límites**. Las automáticas tradicionales usan
engranajes planetarios y un [convertidor de
par](/posts/convertidor-de-par-funcionamiento-divisor-acoplamiento-hidraulico/);
la CVT reemplaza el juego de marchas por un variador.

El manual menciona un detalle curioso: la unidad de control de muchas CVT
**simula cambios de marcha**, sobre todo a baja velocidad, porque la mayoría de
los conductores esperan los tirones de un cambio y perciben una aceleración
perfectamente suave como falta de potencia.

La fuente cita un ahorro teórico de combustible de alrededor de 35 %, pero los
datos medidos que da después para modelos concretos son mucho más modestos.

## De Leonardo a la correa metálica

El manual remonta la idea a un concepto de Leonardo da Vinci de 1490. Entre
1906 y 1920 hubo variadores por fricción: un disco plano movido por el motor y
una rueda que se desplazaba sobre él para variar la relación. Se abandonaron
por el desgaste excesivo.

A mediados de los años cincuenta, Van Doorne (DAF) produjo una CVT para autos
pequeños con correas en V de caucho y tela, expuestas bajo el vehículo, que
duraban unos 30.000 km. Después llegaron la correa corta dentro de un
cárter, la **correa metálica** de larga duración y, desde Japón, un embrague de
arranque con control electrónico que evitaba que el motor se apagara al salir.

**Nota sobre la fuente.** El manual atribuye a Fiat el desarrollo de la correa
metálica. Es una simplificación: la correa de empuje de acero se originó en la
propia Van Doorne, y Fiat fue de los fabricantes que la llevaron a la
producción.

## Tipos de CVT

| Tipo | Cómo transmite | Ventajas según la fuente | Desventajas según la fuente |
| --- | --- | --- | --- |
| Correa de acero | Correa de láminas entre dos poleas de diámetro variable | Barata, ligera, pequeña; el manual cita pares de hasta 500 Nm | Más lenta que una manual, efecto banda de goma, par limitado |
| Cadena (Multitronic) | Cadena de láminas y pernos entre poleas cónicas | Admite más par que la de correa, más rápida y eficiente, cadena sin mantenimiento | Par todavía limitado, efecto banda de goma |
| Toroidal (Extroid) | Rodillos inclinables entre dos discos con cavidad toroidal | Más par que la de cadena, suave y silenciosa | No admite bajas temperaturas, rango de relaciones pequeño, precio elevado |

## CVT de correa: componentes

La CVT de correa que detalla el manual va en línea con el motor y tiene
**cuatro ejes paralelos**:

1. **Eje de entrada**, en línea con el cigüeñal. Lleva el conjunto planetario
   (piñón solar, piñones planetarios, portaplanetarios y corona de dentado
   interior) y el freno de reversa, que sirven para la marcha atrás.
2. **Eje de la polea impulsora** (primaria), con la polea y el embrague de
   avance.
3. **Eje de la polea impulsada** (secundaria), con la polea, el **embrague de
   arranque** y el engranaje impulsor secundario, que está unido al engranaje
   de estacionamiento.
4. **Eje de engranaje secundario**, entre el engranaje impulsor secundario y
   el impulsor final; invierte el sentido de giro hacia el diferencial.

Para el arranque, el diseño puede llevar un convertidor de par o un embrague
de discos múltiples. También puede montar un **volante de doble masa**: dos
masas unidas por resortes que absorben las irregularidades del motor. La
primera actúa como volante de inercia y la segunda se conecta a la caja.

### La correa de acero

Es de longitud fija y está formada por **cientos de láminas transversales**,
que son las que apoyan en la garganta de las poleas, sostenidas por **bandas
longitudinales** de 9 a 12 láminas individuales que soportan la tensión. A
diferencia de una correa de caucho, la fuerza se transmite sobre todo porque
los elementos transversales se empujan unos a otros.

### Control hidráulico

Una **bomba de ATF** movida por cadena desde el eje de entrada alimenta poleas
y embragues. El manual indica que estas bombas trabajan a una presión del
orden de 250 psi (unos 1.700 kPa), cerca del doble que una bomba
convencional; si su manual expresa los valores en otra unidad, conviértalos
con el [conversor de presión y torque](/herramientas/conversor-presion-torque/).

El cuerpo de válvulas reúne las válvulas de presión de las poleas, de control
del cambio, del embrague de arranque, reguladoras de alta y baja presión, la
manual y la de reversa. La lógica es la de un transeje automático; vea
[la unidad de control hidráulico](/posts/funcionamiento-de-unidad-de-control-hidraulico-en-transejes-automaticos/).

### Control electrónico

La unidad de control (el manual la llama PCM) recibe señales y mueve los
solenoides:

| Entradas | Salidas |
| --- | --- |
| Sensor MAP, interruptor del pedal de freno, sensor de posición de la mariposa (TPS) | Solenoide de control del cambio |
| Sensores de velocidad de las poleas impulsora e impulsada | Solenoide de reversa |
| Sensores de velocidad de la CVT 1 y 2, sensor de posición de la palanca | Solenoide de control del embrague de arranque y de presión |

## Cómo cambia la relación

Cada polea tiene una **cara fija** y una **cara desplazable**. Unos resortes
empujan la cara móvil hacia la fija, y el par transmitido hace que la correa
intente separarlas. Detrás de la cara móvil hay una cámara hidráulica: **más
presión junta las caras** y obliga a la correa a subir en la garganta, es
decir, a trabajar con un radio mayor; con menos presión, la correa separa las
caras y baja hacia el eje.

<figure class="diagram">
<svg viewBox="0 0 760 480" role="img" aria-label="Esquema de una CVT de correa en dos estados. En relación baja la polea primaria trabaja con radio pequeño y la secundaria con radio grande; en sobremarcha ocurre lo contrario. Debajo, el corte de cada polea muestra cómo la mitad desplazable abre o cierra la garganta en V y sube o baja la correa" style="width:100%;height:auto;font-family:inherit">
<rect x="0" y="0" width="760" height="480" rx="14" fill="#f8fafc"/>
<text x="380" y="30" text-anchor="middle" font-size="17" font-weight="700" fill="#0f172a">CVT de correa: cómo cambia la relación</text>
<line x1="380" y1="48" x2="380" y2="430" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="6 5"/>
<text x="190" y="62" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Relación baja (arranque)</text>
<text x="570" y="62" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Sobremarcha (crucero)</text>
<circle cx="105" cy="160" r="74" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5 4"/>
<circle cx="105" cy="160" r="32" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
<circle cx="275" cy="160" r="74" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5 4"/>
<circle cx="275" cy="160" r="68" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
<path d="M98.2 128.7 L260.6 93.5 A68 68 0 1 1 260.6 226.5 L98.2 191.3 A32 32 0 0 1 98.2 128.7 Z" fill="none" stroke="#0f172a" stroke-width="5" stroke-linejoin="round"/>
<circle cx="105" cy="160" r="6" fill="#334155"/><circle cx="275" cy="160" r="6" fill="#334155"/>
<text x="105" y="256" text-anchor="middle" font-size="12" fill="#0f172a">Primaria (motor)</text>
<text x="275" y="256" text-anchor="middle" font-size="12" fill="#0f172a">Secundaria (ruedas)</text>
<circle cx="485" cy="160" r="74" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5 4"/>
<circle cx="485" cy="160" r="68" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
<circle cx="655" cy="160" r="74" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5 4"/>
<circle cx="655" cy="160" r="32" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
<path d="M499.4 93.5 L661.8 128.7 A32 32 0 0 1 661.8 191.3 L499.4 226.5 A68 68 0 1 1 499.4 93.5 Z" fill="none" stroke="#0f172a" stroke-width="5" stroke-linejoin="round"/>
<circle cx="485" cy="160" r="6" fill="#334155"/><circle cx="655" cy="160" r="6" fill="#334155"/>
<text x="485" y="256" text-anchor="middle" font-size="12" fill="#0f172a">Primaria (motor)</text>
<text x="655" y="256" text-anchor="middle" font-size="12" fill="#0f172a">Secundaria (ruedas)</text>
<text x="190" y="284" text-anchor="middle" font-size="11" fill="#475569">Corte de cada polea</text>
<text x="570" y="284" text-anchor="middle" font-size="11" fill="#475569">Corte de cada polea</text>
<polygon points="92 380 67 300 51 300 51 388 92 388" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>
<polygon points="118 380 143 300 159 300 159 388 118 388" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/>
<polygon points="87 364 123 364 128 348 82 348" fill="#1e293b"/>
<line x1="43" y1="396" x2="167" y2="396" stroke="#475569" stroke-width="1.5" stroke-dasharray="10 3 2 3"/>
<polygon points="275 380 250 300 234 300 234 388 275 388" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/>
<polygon points="275 380 300 300 316 300 316 388 275 388" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>
<polygon points="257 322.4 293 322.4 298 306.4 252 306.4" fill="#1e293b"/>
<line x1="213" y1="396" x2="337" y2="396" stroke="#475569" stroke-width="1.5" stroke-dasharray="10 3 2 3"/>
<polygon points="485 380 460 300 444 300 444 388 485 388" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>
<polygon points="485 380 510 300 526 300 526 388 485 388" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/>
<polygon points="467 322.4 503 322.4 508 306.4 462 306.4" fill="#1e293b"/>
<line x1="423" y1="396" x2="547" y2="396" stroke="#475569" stroke-width="1.5" stroke-dasharray="10 3 2 3"/>
<polygon points="642 380 617 300 601 300 601 388 642 388" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/>
<polygon points="668 380 693 300 709 300 709 388 668 388" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>
<polygon points="637 364 673 364 678 348 632 348" fill="#1e293b"/>
<line x1="593" y1="396" x2="717" y2="396" stroke="#475569" stroke-width="1.5" stroke-dasharray="10 3 2 3"/>
<text x="105" y="416" text-anchor="middle" font-size="11" fill="#0f172a">Abierta: radio chico</text>
<text x="275" y="416" text-anchor="middle" font-size="11" fill="#0f172a">Cerrada: radio grande</text>
<text x="485" y="416" text-anchor="middle" font-size="11" fill="#0f172a">Cerrada: radio grande</text>
<text x="655" y="416" text-anchor="middle" font-size="11" fill="#0f172a">Abierta: radio chico</text>
<text x="190" y="442" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Reducción: más par en las ruedas</text>
<text x="570" y="442" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Salida más rápida que el motor</text>
<text x="380" y="466" text-anchor="middle" font-size="11" fill="#475569">Gris: mitad fija. Azul: mitad desplazable, movida por la presión hidráulica. Esquemático, no a escala.</text>
</svg>
<figcaption>Las dos poleas cambian su radio de trabajo en sentidos opuestos, y la correa, de longitud fija, se reparte entre ambas. En relación baja la primaria trabaja chica y la secundaria grande; en sobremarcha, al revés. Ilustración propia, no a escala.</figcaption>
</figure>

La relación del variador es el cociente entre el radio de trabajo de la polea
secundaria y el de la primaria. Con números ilustrativos, que no corresponden a
ninguna transmisión real: si la correa gira a 30 mm del eje en la primaria y a
75 mm en la secundaria, la relación es 75/30 = 2,5:1 (reducción); en la
posición inversa sería 30/75 = 0,4:1 (sobremarcha). Después del variador, el
engranaje final y el [diferencial](/posts/diferencial-automotriz-tipos-componentes-funcionamiento/)
añaden su propia reducción fija.

Dos detalles evitan errores de control:

- **Cámara canceladora.** La cámara de control siempre está llena de aceite,
  aun sin presión, y al girar la polea la fuerza centrífuga empujaría la cara
  móvil. Una cámara enfrentada, también llena, genera la fuerza opuesta y el
  efecto neto es nulo.
- **Presión según la carga.** La válvula de control de presión de las poleas
  fija cuánta fuerza lateral aprieta la correa. Con carga alta aplica presión
  alta para que la correa no patine; con carga baja la reduce para disminuir
  la fricción y ahorrar combustible.

La unidad de control decide el diámetro según la velocidad y la apertura de la
mariposa, y al comparar los dos sensores de velocidad de las poleas **detecta
si la correa patina**.

## Arranque, reversa y posiciones de la palanca

El **embrague de arranque** cumple el papel del embrague de un auto manual. Con
el motor en ralentí y el vehículo detenido, permite un resbalamiento
controlado; al iniciar la marcha dosifica ese resbalamiento, y en conducción
normal queda totalmente acoplado para transmitir toda la fuerza.

La marcha atrás se logra con el planetario y el freno de reversa. El
solenoide de reversa solo puede activarse **por debajo de 10 km/h**, para que
la reversa no se acople por accidente.

| Posición | Qué ocurre según el manual |
| --- | --- |
| P | Trinquete de estacionamiento en el eje de la polea impulsada, embragues libres, presión bloqueada; permite arrancar |
| R | Presión al freno de reversa; se encienden las luces de retroceso |
| N | Embragues libres, presión bloqueada; permite arrancar |
| D | Relación más eficiente según velocidad y régimen; presión al embrague de avance |
| S | Relaciones más bajas para acelerar y más freno de motor |
| L | Relación más baja, para pendientes y freno de motor |

La válvula manual tiene seis posiciones, pero solo cuatro hidráulicas. La
palanca puede pasar a un modo secuencial que simula marchas, y un **bloqueo de
palanca** impide salir de P si no se pisa el freno con el acelerador en
reposo. Ante una falla, hay una ranura de liberación junto a la palanca.

Si falla el control electrónico, la transmisión entra en un **modo de
emergencia puramente hidráulico** y la unidad guarda un código de falla
(DTC). El acceso a esos códigos sigue la lógica del [diagnóstico a bordo
OBD](/posts/principio-del-obd-como-funciona-el-diagnostico-a-bordo-vehiculos/).

## CVT de cadena: la Multitronic

El principio es el mismo, pero la correa se reemplaza por una **cadena de
láminas** unidas por pernos. Los extremos de los pernos presionan contra las
caras cónicas de las poleas y transmiten la fuerza con un deslizamiento casi
nulo; según el manual, durante la vida de la transmisión los pernos se gastan
como máximo dos décimas de milímetro. Audi ofrecía además seis relaciones
fijas en modo secuencial.

| Audi A6, según la fuente | 0 a 60 mph | Consumo |
| --- | --- | --- |
| Manual de 5 velocidades | 8,2 s | 9,9 L/100 km |
| Automática de 5 velocidades | 9,4 s | 10,6 L/100 km |
| CVT Multitronic | 8,1 s | 9,7 L/100 km |

La fuente afirma que la Multitronic era el único modelo de cadena, algo que ya
no es cierto, y se contradice sobre el consumo del A4 en carretera. Tome las
cifras como datos de época de un modelo concreto.

## CVT toroidal: discos y rodillos

En lugar de poleas, la versión toroidal tiene **dos discos enfrentados** que
forman una cavidad toroidal y, entre ellos, **rodillos** que se pueden
inclinar. Según el ángulo, cada rodillo toca el disco de entrada en un
diámetro y el de salida en otro:

- **Marcha lenta:** contacto con el diámetro menor del disco de entrada y el
  mayor del de salida, como un piñón chico que mueve uno grande.
- **Marcha rápida:** contacto con el diámetro mayor del disco de entrada y el
  menor del de salida.

La idea fue patentada por Charles Hunt en 1877. La Extroid de Nissan, en el
mercado desde 1999, usa medio toroide, dos toroides en paralelo para soportar
más par y un convertidor que se bloquea a cierta velocidad. Inclinar los
rodillos exige poca presión, porque el giro de los discos ayuda, pero
sincronizarlos requiere una hidráulica precisa.

Aquí el fluido es parte del mecanismo: un **aceite de tracción** forma una
película de 0,05 a 0,4 µm entre rodillo y disco, de modo que no hay contacto
metal con metal, y se vuelve muy viscoso bajo la presión del contacto para
transmitir el par. El manual da dos cifras de ahorro distintas para esta caja
(15 % frente a una automática convencional y 10 % frente a una automática
secuencial), así que conviene tomarlas como orientativas.

## Fluido y mantenimiento

El manual describe los fluidos de CVT como aceites de alto rendimiento con
modificadores de fricción, detergentes, dispersantes, inhibidores de oxidación
y de corrosión, mejoradores del índice de viscosidad y "agentes
anticongelantes". Este último término parece un error de traducción: los
aditivos habituales de un fluido de transmisión son **antiespumantes**.

También atribuye a todas las CVT la película de 0,05 a 0,4 µm, que es propia
del fluido de tracción de la toroidal. En una CVT de correa o de cadena, el
fluido debe dar una fricción acero contra acero alta y estable, porque de ella
depende que la correa no patine. En la práctica:

- Use **solo el fluido que especifica el fabricante**. Un ATF de caja
  escalonada no sirve; la [guía de lubricantes para caja de
  cambios](/posts/guia-completa-de-lubricantes-y-especificaciones-para-caja-de-cambios/)
  resume esa diferencia.
- Revise el nivel con el procedimiento y la temperatura del manual; muchas
  CVT no tienen varilla y se controlan por un tapón de nivel.
- Respete el intervalo de cambio del plan de mantenimiento, y acórtelo si el
  manual lo indica para uso severo.
- Que una cadena "no necesite mantenimiento" no aplica al aceite.

## Fallas comunes y diagnóstico

La fuente no trae una tabla de averías. La siguiente combina los mecanismos que
describe con criterios generales de taller:

| Síntoma | Causa probable | Qué comprobar |
| --- | --- | --- |
| Motor sube de vueltas y el vehículo apenas acelera, de forma suave | Efecto banda de goma, normal en CVT | Comparar con el comportamiento de un vehículo igual |
| Revoluciones que se disparan sin avance, con DTC de relación | Patinaje de correa o cadena | Presión de las poleas, bomba, fugas, fluido correcto y en nivel |
| Tirones o vibración al arrancar | Control del embrague de arranque, fluido degradado | Códigos, estado del fluido, solenoide del embrague de arranque |
| Relación fija o poca respuesta, testigo encendido | Modo de emergencia hidráulico por falla electrónica | Leer DTC, sensores de velocidad, TPS, conectores |
| No entra la reversa con el vehículo rodando | Protección por velocidad (menos de 10 km/h en el diseño descrito) | Detener el vehículo; si no entra parado, revisar solenoide y freno de reversa |
| Palanca que no sale de P | Bloqueo de palanca, interruptor de freno | Luces de freno, interruptor; ranura de liberación |
| Zumbido que crece con la velocidad | Desgaste de rodamientos, poleas o correa | Diagnóstico en taller especializado |

El manual muestra puntos de medición de presión en la carcasa. Mida con los
valores del manual de servicio; los 250 psi del ejemplo no son un valor de
prueba para su caja.

## Y la caja de doble embrague

El manual cierra con la caja de doble embrague (DSG), que no es una CVT pero
compite con ella. No usa convertidor: tiene dos embragues y dos ejes de
entrada, uno macizo para las marchas impares y la reversa y otro hueco para las
pares. Mientras una marcha transmite, la siguiente ya está preseleccionada, y
el cambio dura de tres a cuatro centésimas de segundo sin cortar la potencia.
Su contra, según la fuente: construcción compleja y costo alto.

## Errores comunes

- **Echar ATF común a una CVT.** El fluido es parte del sistema de fricción.
- **Confundir el efecto banda de goma con una falla.** Lo anormal es que el
  vehículo no avance aunque el motor suba.
- **Cambiar la correa sin medir presiones.** Si la bomba o las válvulas no
  aprietan bien, la correa nueva también patinará.
- **Engranar la reversa en movimiento** y concluir que la caja está dañada.
- **Tomar cifras de un modelo como especificación general.** Son ejemplos.
- **Remolcar o exigir la CVT más allá de lo previsto.** El par admisible es su
  límite principal.

## Para seguir leyendo

Para comparar con una automática escalonada, vea [cómo funcionan los embragues
en transejes automáticos](/posts/como-funcionan-los-embragues-en-transejes-automaticos/)
y el [embrague unidireccional](/posts/embrague-unidireccional-en-transmisiones-automaticas/),
dos piezas que la CVT no necesita para cambiar de relación. El [convertidor de
par](/posts/convertidor-de-par-funcionamiento-divisor-acoplamiento-hidraulico/)
explica el arranque de las CVT que lo montan, y el [diferencial
automotriz](/posts/diferencial-automotriz-tipos-componentes-funcionamiento/)
es la etapa que recibe la potencia a la salida.

**Fuentes:** manual de transmisión variable continua CVT, publicado en
[Mecánico Automotriz](https://www.mecanicoautomotriz.org/1663-manual-transmision-variable-continua-cvt-tipos-componentes-funciones),
secciones de CVT de correa, de cadena, toroidal y doble embrague. Los datos de
presión, par y consumo son de diseños y modelos concretos, y la tabla de fallas
combina la fuente con criterios generales de taller. Valores referenciales;
prevalece el manual de servicio del vehículo.
