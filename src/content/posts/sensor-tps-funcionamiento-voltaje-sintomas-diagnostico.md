---
title: "Sensor TPS: voltajes, síntomas de falla y cómo probarlo con multímetro"
published: 2026-12-07
draft: false
featured: false
description: "Sensor TPS: qué es, cables de 5 V, señal y masa, voltajes con mariposa cerrada y abierta, síntomas de falla, prueba con multímetro paso a paso y el APP."
category: mecanica-automotriz
formato: guia
nivel: intermedio
tags:
  - "sensor-tps"
  - "cuerpo-de-aceleracion"
  - "inyeccion-electronica"
  - "diagnostico-obd"
  - "mecanica-automotriz"
image: https://res.cloudinary.com/vadks4nc/image/upload/f_auto,q_auto/mundo-ingenieria/inyeccion-electronica/sensor-tps-funcionamiento-voltaje-sintomas-diagnostico
author: redaccion-tecnica
reviewedBy: redaccion-tecnica
aiAssisted: true
faq:
  - q: "¿Se puede manejar con el sensor TPS dañado?"
    a: "Por unos kilómetros, sí, pero no conviene. Con una señal de posición falsa la computadora calcula mal la mezcla y el avance, así que el motor se jalonea, pierde fuerza y puede apagarse en un alto. En vehículos con acelerador electrónico, la unidad suele entrar en modo de emergencia y limita las revoluciones. Lo prudente es diagnosticar pronto, porque una falla del cableado puede dejarlo sin aceleración en plena vía."
  - q: "¿Cuánto debe marcar el sensor TPS en el escáner con el pedal suelto?"
    a: "Depende de cómo exprese el dato el escáner. Si muestra la apertura relativa, lo normal es cerca de 0 % en reposo y 100 % a fondo. Si muestra el voltaje como porcentaje de la referencia de 5 V, un valor alrededor del 10 % en reposo es normal, porque equivale a medio voltio. Lo que nunca debe hacer es quedarse fijo o saltar mientras usted pisa el pedal despacio."
  - q: "¿Hay que calibrar el TPS después de cambiarlo?"
    a: "En los TPS antiguos con agujeros ovalados, sí: se gira el cuerpo del sensor hasta que el voltaje con mariposa cerrada quede dentro de lo que indica el fabricante y luego se aprietan los tornillos. Los de montaje fijo y los cuerpos de aceleración electrónicos no se ajustan a mano; requieren un reaprendizaje de posición, que puede ser automático al dar contacto o hacerse con escáner según la marca."
  - q: "¿El sensor TPS y el sensor del pedal del acelerador son lo mismo?"
    a: "No, aunque funcionan con el mismo principio. El TPS va en el cuerpo de aceleración y mide el ángulo de la mariposa; el APP va en el pedal y mide cuánto pide el conductor. En sistemas con acelerador electrónico la computadora compara ambos: si la mariposa no sigue al pedal dentro de un margen, registra un código y limita la potencia por seguridad."
  - q: "¿Por qué el TPS nuevo sigue marcando código?"
    a: "Porque el sensor no era el culpable. Los códigos de voltaje bajo o alto también los provocan un cable abierto, una terminal sulfatada, un corto a masa o a la línea de 5 V, o una referencia que no llega desde la computadora. Antes de reemplazarlo, mida la alimentación y la masa en el conector y compare con la lectura en la propia unidad de control."
sources:
  - title: "Manual: sensores TPS, componentes, problemas y métodos de diagnóstico — Mecánico Automotriz"
    url: "https://www.mecanicoautomotriz.org/1115-manual-sensores-tps-componentes-problemas-metodos-diagnostico"
  - title: "Manual: sensor de posición del acelerador TPS, descripción y potenciómetro — Mecánico Automotriz"
    url: "https://www.mecanicoautomotriz.org/1119-manual-sensor-posicion-acelerador-tps-descripcion-potenciometro"
related:
  - pruebas-sensores-inyeccion-electronica-gasolina-multimetro
  - sensores-senales-sistema-de-control-electronico-motor
  - principio-del-obd-como-funciona-el-diagnostico-a-bordo-vehiculos
---

El **sensor TPS** (*Throttle Position Sensor*, sensor de posición de la
mariposa) le dice a la computadora del motor cuánto está abierta la mariposa
del cuerpo de aceleración (el "papalote", como se le dice en México). Es un
sensor sencillo y barato, pero cuando falla el motor se jalonea, pierde
potencia y el ralentí (marcha mínima) se vuelve inestable. Como trabaja en
movimiento constante, se desgasta, y sus fallas engañan con facilidad: muchas
veces el problema está en el cableado y no en el sensor.

Esta guía se apoya en dos manuales: un curso de sensores TPS con diagramas de
una Ford Expedition 2006 5.4L y una Chevrolet Avalanche 2003, y un manual de
control de emisiones con códigos de Chrysler Neón, Stratus R/T y Cirrus. Lo
relativo a sensores Hall y reaprendizaje es criterio general del oficio.

## Qué es el sensor TPS y para qué lo usa la computadora

El TPS está montado en el exterior del cuerpo de aceleración, acoplado al eje
de la mariposa, y convierte su ángulo en una señal de voltaje que sube a medida
que la mariposa se abre. Según el curso de sensores TPS, la PCM usa esa
información para:

- Saber el modo del motor: ralentí, aceleración parcial o aceleración total.
- Apagar el aire acondicionado y ajustar el control de emisiones en **WOT**
  (*Wide Open Throttle*, aceleración total).
- Corregir la proporción aire/combustible.
- Corregir el enriquecimiento cuando usted pide más potencia.
- Controlar el corte de combustible en desaceleración.

El manual de control de emisiones agrega que la computadora también ajusta con
ella el avance del encendido y la velocidad de ralentí. Cómo encaja con el
resto se explica en los
[sensores del control electrónico del motor](/posts/sensores-senales-sistema-de-control-electronico-motor/).

## Tipos de sensor TPS: potenciómetro, con interruptor, doble y Hall

### Potenciómetro de tres cables

Es el tipo clásico. Por dentro tiene una **pista resistiva** y un **brazo
deslizante** (cursor) que gira con el eje de la mariposa y siempre toca la
pista. La pista recibe 5 V en un extremo y masa en el otro; el cursor toma el
voltaje del punto donde está apoyado: cuanto más cerca del extremo de 5 V,
mayor es la señal. Es un divisor de voltaje, como se ve en la
[tensión de los terminales VC, VTA y E2](/posts/voltaje-terminal-sensor-sistema-control-electronico-motor/).

### TPS con interruptor de ralentí (cuatro cables)

Algunos TPS antiguos agregan un **contacto de ralentí**. Según el curso, con
la mariposa cerrada el interruptor se cierra y la PCM mide **0 V**; al
abrirse, mide **B+**, que el gráfico del curso sitúa entre **5 y 12 V**.

### TPS doble (cuatro cables, dos señales)

También tiene cuatro cables, y es fácil confundirlo con el anterior. El curso
lo distingue así: tiene **dos brazos y dos pistas** en un mismo cuerpo, con 5 V
y masa comunes, y cada señal llega a la PCM por su cable. La segunda arranca
más alto (unos **1,5 V** en el gráfico del curso) y **alcanza su límite
superior antes que la primera**. Como ambas deben guardar una relación fija,
la PCM detecta enseguida una pista dañada.

### Sensor de efecto Hall (sin contacto)

Los manuales de referencia solo tratan potenciómetros. Como criterio general,
muchos cuerpos de aceleración modernos usan sensores **sin contacto**: un imán
gira con el eje y un circuito Hall entrega un voltaje proporcional al ángulo,
con los mismos 5 V, señal y masa, casi siempre duplicados. No tienen pista que
se desgaste y **no se prueban con óhmetro**: solo midiendo voltaje con el
sensor alimentado o con el escáner.

## Cables del sensor TPS: 5 V de referencia, señal y masa

Un TPS básico requiere tres cables:

| Terminal | Qué lleva | Dónde suele estar |
| --- | --- | --- |
| Referencia | 5 V que entrega la PCM | Extremo del conector |
| Señal | Voltaje variable hacia la PCM | Centro del conector |
| Masa (tierra) | Retorno a la PCM | Extremo opuesto |

El manual de control de emisiones da dos notas útiles: normalmente las
terminales de los extremos son alimentación y masa y la del centro es la
señal, y la alimentación es **5 V en prácticamente cualquier marca**. Pero su
propia lámina de conectores muestra que el orden cambia entre GM, Ford,
Chrysler y Honda, así que la regla del centro es una pista, no una garantía.
Confirme siempre con el diagrama eléctrico del vehículo.

La masa del TPS regresa a la PCM por un cable propio, compartido con otros
sensores; vea
[circuitos de alimentación y masa del control electrónico](/posts/circuitos-alimentacion-tierra-control-electronico-motor/).

<figure class="diagram">
<svg viewBox="0 0 760 420" role="img" aria-label="Circuito de un sensor TPS de tres cables: la PCM entrega 5 voltios a un extremo de la pista resistiva, el otro extremo va a masa en la PCM y el cursor, que gira con la mariposa, envía la señal. A la derecha, una gráfica muestra la señal subiendo de 0,6 a 0,9 voltios con la mariposa cerrada hasta 3,5 a 4,7 voltios con la mariposa totalmente abierta" style="width:100%;height:auto;font-family:inherit">
<rect x="0" y="0" width="760" height="420" rx="14" fill="#f8fafc"/>
<text x="380" y="32" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">Circuito del sensor TPS y su señal de voltaje (esquema)</text>
<rect x="40" y="70" width="170" height="250" rx="10" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
<text x="125" y="94" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Sensor TPS</text>
<path d="M90 120 L102 128 L78 140 L102 152 L78 164 L102 176 L78 188 L102 200 L78 212 L102 224 L78 236 L102 248 L78 260 L90 268" fill="none" stroke="#b45309" stroke-width="2.5"/>
<text x="90" y="290" text-anchor="middle" font-size="11" fill="#334155">pista resistiva</text>
<line x1="90" y1="110" x2="90" y2="120" stroke="#b45309" stroke-width="2.5"/>
<line x1="90" y1="268" x2="90" y2="278" stroke="#b45309" stroke-width="2.5"/>
<line x1="170" y1="190" x2="110" y2="190" stroke="#1d4ed8" stroke-width="2.5"/>
<path d="M114 184 L104 190 L114 196 Z" fill="#1d4ed8"/>
<text x="150" y="178" text-anchor="middle" font-size="11" fill="#1d4ed8">cursor</text>
<text x="150" y="212" text-anchor="middle" font-size="11" fill="#334155">gira con</text>
<text x="150" y="226" text-anchor="middle" font-size="11" fill="#334155">la mariposa</text>
<line x1="90" y1="110" x2="330" y2="110" stroke="#b91c1c" stroke-width="2.5"/>
<line x1="170" y1="190" x2="330" y2="190" stroke="#1d4ed8" stroke-width="2.5"/>
<line x1="90" y1="278" x2="330" y2="278" stroke="#334155" stroke-width="2.5"/>
<text x="260" y="102" text-anchor="middle" font-size="12" font-weight="700" fill="#b91c1c">Referencia 5 V</text>
<text x="260" y="182" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">Señal</text>
<text x="260" y="270" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">Masa</text>
<rect x="330" y="80" width="90" height="230" rx="10" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/>
<text x="375" y="190" text-anchor="middle" font-size="15" font-weight="700" fill="#0f172a">PCM</text>
<text x="375" y="210" text-anchor="middle" font-size="11" fill="#334155">computadora</text>
<line x1="490" y1="300" x2="720" y2="300" stroke="#334155" stroke-width="2"/>
<line x1="490" y1="300" x2="490" y2="80" stroke="#334155" stroke-width="2"/>
<text x="480" y="84" text-anchor="end" font-size="11" fill="#334155">5 V</text>
<line x1="486" y1="80" x2="494" y2="80" stroke="#334155" stroke-width="2"/>
<text x="480" y="304" text-anchor="end" font-size="11" fill="#334155">0 V</text>
<line x1="490" y1="80" x2="720" y2="80" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 4"/>
<rect x="491" y="260" width="20" height="14" fill="#bbf7d0"/>
<rect x="680" y="93" width="20" height="53" fill="#bbf7d0"/>
<line x1="500" y1="266" x2="690" y2="140" stroke="#1d4ed8" stroke-width="3"/>
<circle cx="500" cy="266" r="5" fill="#1d4ed8"/>
<circle cx="690" cy="140" r="5" fill="#1d4ed8"/>
<text x="518" y="288" font-size="11" fill="#0f172a">cerrada: 0,6 a 0,9 V</text>
<text x="672" y="104" text-anchor="end" font-size="11" fill="#0f172a">3,5 a 4,7 V</text>
<text x="672" y="120" text-anchor="end" font-size="11" fill="#334155">abierta (WOT)</text>
<text x="605" y="325" text-anchor="middle" font-size="12" fill="#334155">Apertura de la mariposa</text>
<text x="500" y="318" text-anchor="middle" font-size="10" fill="#334155">0 %</text>
<text x="690" y="318" text-anchor="middle" font-size="10" fill="#334155">100 %</text>
<text x="380" y="365" text-anchor="middle" font-size="12" fill="#334155">La señal debe subir en línea recta, sin saltos ni caídas a cero.</text>
<text x="380" y="385" text-anchor="middle" font-size="11" fill="#64748b">Rangos del curso de sensores TPS; los Honda y Acura antiguos llegan a unos 2,9 V a plena apertura.</text>
</svg>
<figcaption>El cursor del TPS divide los 5 V de referencia: con la mariposa cerrada queda cerca de masa y la señal es baja; al abrirse se acerca a la referencia y la señal sube. Las franjas verdes marcan los rangos normales citados por el curso.</figcaption>
</figure>

## Sensor TPS: voltaje de trabajo y rango de voltaje

Es la consulta más frecuente. El curso de sensores TPS da estos valores de
la señal, que se mide entre señal y masa con el sensor conectado:

| Condición | Señal del TPS | Qué interpreta la PCM |
| --- | --- | --- |
| Alimentación (referencia) | 5 V | Circuito alimentado |
| Mariposa cerrada (ralentí) | 0,6 a 0,9 V | Plato cerrado, modo ralentí |
| Aceleración total (WOT) | 3,5 a 4,7 V aprox. | Plena carga, corte del A/C |
| WOT en Honda y Acura antiguos | Hasta unos 2,9 V | Plena carga (es normal en esos modelos) |
| Interruptor de ralentí, mariposa cerrada | 0 V | Ralentí confirmado |
| Interruptor de ralentí, mariposa abierta | B+ (5 a 12 V según el gráfico) | Fuera de ralentí |

### Ejemplo resuelto: de voltaje a porcentaje de apertura

Suponga un TPS de potenciómetro que, en la prueba de barrido, marca
**0,70 V** con la mariposa cerrada y **4,50 V** a fondo; ambos valores caen
dentro de los rangos del curso. Con el motor en marcha y el pie fijo en el
pedal, usted mide **2,60 V**. La apertura relativa es:

Apertura = (V medido − V cerrado) ÷ (V abierto − V cerrado) × 100

Apertura = (2,60 − 0,70) ÷ (4,50 − 0,70) × 100 = 1,90 ÷ 3,80 × 100 = **50 %**

Ahora un Honda antiguo con 0,60 V cerrado y 2,90 V a fondo que marca 2,00 V:
(2,00 − 0,60) ÷ (2,90 − 0,60) × 100 = 1,40 ÷ 2,30 × 100 ≈ **61 %**. Por eso
siempre se miden primero los puntos cerrado y WOT del vehículo en cuestión.

El cálculo también aclara el escáner. El curso dice que debe marcar 0 % con
la mariposa cerrada y 100 % abierta, pero la captura del manual de emisiones
muestra **TPS 10,1 %** en reposo. Ambas cosas cuadran si ese escáner expresa
el voltaje como porcentaje de la referencia: 10,1 % de 5 V son unos
**0,5 V**, un valor de mariposa cerrada. Averigüe qué escala usa su equipo.

## Síntomas de falla del sensor TPS

El manual de control de emisiones resume los síntomas en cuatro:

- **Marcha mínima inestable.**
- **Luz Check Engine encendida.**
- **Jaloneo del motor** (tirones al acelerar o en velocidad constante).
- **Pérdida de potencia.**

Como experiencia de taller se suman el motor que se apaga al soltar el
acelerador y, en cajas automáticas antiguas, cambios bruscos o tardíos. Con
acelerador electrónico, la falla suele activar el modo de emergencia.

### Códigos OBD II del TPS

| Código | Descripción | Fuente |
| --- | --- | --- |
| P0120 | Falla en el circuito del sensor de posición de la mariposa | Caso de la Ford Expedition del curso |
| P0122 | Voltaje bajo del sensor TPS | Manual de Chrysler Neón, Stratus R/T y Cirrus |
| P0123 | Voltaje alto del sensor TPS | Mismo manual (en el escáner: "TPS Sens A Ckt Hi Input") |
| P1295 | No llega la referencia de 5,0 V al sensor TPS | Mismo manual; código propio de Chrysler |

El curso insiste en que un P0120 no es una orden de cambiar el sensor:
reemplazar piezas sin comprobar el circuito es la forma más rápida de perder
dinero y la confianza del cliente.

## Cómo probar el sensor TPS con multímetro paso a paso

El curso de sensores TPS ordena las pruebas de la más rápida a la más
detallada. Necesita un multímetro digital y el diagrama del vehículo.

1. **Inspección visual.** El manual de control de emisiones pide revisar
   **cada 20.000 km** que el cableado no esté abierto ni en corto y que el
   arnés no esté quebrado, oxidado o sulfatado.
2. **Alimentación en el conector.** Desconecte el sensor, llave en ON, y mida
   entre la terminal de 5 V y masa. Debe leer **5 V**; si es así, el circuito
   y la PCM cumplen.
3. **Alimentación en la PCM.** Si en el conector no hay 5 V, mida entre las
   terminales de 5 V y masa en el conector de la PCM. Si allí sí hay 5 V, el
   problema está en el arnés; si no, la PCM puede estar dañada o le falta
   alimentación o masa.
4. **Resistencia total.** Sensor desconectado, óhmetro entre 5 V y masa. El
   valor no debe cambiar al mover la mariposa; si da abierto, la pista está
   cortada.
5. **Resistencia de la señal.** Una punta en la terminal central y otra en un
   extremo; gire despacio la palanca de tope a tope y la resistencia debe
   cambiar de forma continua. En las fotos del manual de emisiones, el óhmetro
   pasa de **1,781 a 6,05 kΩ** en ese sensor en particular; es una
   ilustración, no una especificación.
6. **Barrido de voltaje.** Sensor conectado, llave en ON y motor apagado; mida
   entre señal y masa por detrás del conector. Abra la mariposa lentamente
   hasta WOT y regrese.

El mismo manual describe la prueba con un probador de sensores (en sus fotos,
un Actron CP9087): puntas negra y roja en los extremos, amarilla en el centro,
rango en HIGH y función en VOLTS. Al girar la palanca, la escala de luces TEST
debe subir y bajar; si no, el sensor está dañado. Otro procedimiento con
valores distintos está en las
[pruebas de sensores EFI con multímetro](/posts/pruebas-sensores-inyeccion-electronica-gasolina-multimetro/).

### Prueba de barrido: cómo leerla

Es la prueba que más fallas descubre, porque el desgaste se concentra donde
el cursor pasa más tiempo: las primeras aperturas. El manual de emisiones da
la clave: el porcentaje del TPS **debe aumentar en forma lineal**; cuando el
sensor falla, se queda fijo o da un **sobresalto**. Con multímetro, use la
gráfica de barras o el registro de mínimos y máximos; con osciloscopio,
cualquier pico hacia 0 V o 5 V en medio de la rampa es una zona muerta.

## Sensor TPS sin voltaje: fallas y soluciones

Cuando la búsqueda es "sensor TPS sin voltaje", el síntoma suele ser una
señal en 0 V o una referencia ausente. Siga este orden:

| Lectura | Causa probable | Qué hacer |
| --- | --- | --- |
| Sin 5 V en el conector, 5 V en la PCM | Cable de referencia abierto o terminal floja | Reparar el tramo del arnés y limpiar terminales |
| Sin 5 V ni en el conector ni en la PCM | Corto a masa en la línea de 5 V compartida, PCM sin alimentación o dañada | Desconectar uno a uno los sensores que comparten la referencia; revisar alimentación y masas de la PCM |
| 5 V presentes, señal siempre en 0 V | Cable de señal abierto o en corto a masa, pista cortada | Medir continuidad sensor–PCM; probar resistencia de la señal |
| Señal siempre cerca de 5 V | Masa del sensor abierta o señal en corto con la referencia | Medir caída de voltaje en la masa; revisar el arnés |
| Señal que sube con saltos o caídas | Pista desgastada o sulfatada | Reemplazar el sensor |
| Voltaje cerrado fuera de rango | Sensor mal ajustado, tope de mariposa movido o carbón en el cuerpo | Limpiar, ajustar o reaprender |
| P1295 en Chrysler | No llega la referencia de 5 V | Seguir la línea de 5 V desde la PCM |

Si el escáner muestra varios códigos de voltaje bajo a la vez (TPS, MAP),
sospeche de la línea de 5 V compartida antes que de cada sensor.

## Calibración, ajuste y reaprendizaje del TPS

En los TPS con agujeros ovalados, se aflojan los tornillos, se gira el cuerpo
del sensor hasta que el voltaje con mariposa cerrada quede en la
especificación del fabricante y se vuelve a apretar. Antes, verifique que el
tope de la mariposa no se haya movido y que el cuerpo esté limpio. El tornillo
del tope **no** corrige el ralentí; eso le toca a la
[válvula de control de ralentí](/posts/funcionamiento-control-ralenti-solenoide-rotatorio-y-motor-paso-a-paso-motores/).

En cuerpos de aceleración electrónicos, el curso advierte: **nunca mueva el
papalote con las manos**, porque se desprograma el sistema. En la práctica,
forzarlo puede dañar los engranajes plásticos o hacer perder la posición
aprendida, con ralentí alto y códigos de correlación. La solución es el
**reaprendizaje de posición**, automático al dar contacto o con escáner según
la marca, tras limpiar o cambiar el cuerpo o desconectar la batería.

## Relación con el acelerador electrónico y el sensor APP

En los vehículos recientes ya no hay cable entre pedal y mariposa. El
**sensor APP** (*Accelerator Pedal Position*) está en el pedal y, según el
curso, es eléctricamente idéntico al TPS doble: entrega **dos o tres
señales**. La unidad lee el APP, mueve la mariposa con un motor eléctrico y
confirma la posición con el TPS doble; por eso ya no hace falta válvula IAC.
El curso compara dos arquitecturas:

- **Ford Expedition 2006 5.4L:** TPS doble de cuatro cables y APP conectados
  **directamente a la PCM**; el curso cuenta 7 cables en el APP.
- **Chevrolet Avalanche 2003:** un **módulo externo de control del actuador
  de la mariposa**; el cuerpo integra los dos TPS y el motor con **6 cables**,
  y el APP lleva **9 cables**, todos hacia ese módulo.

En el GM hay un módulo más en el camino, así que el mismo código se
diagnostica distinto. Como la unidad compara pedal y mariposa, una falla en
cualquiera de los dos sensores termina en modo de emergencia. Y una señal de
carga falsa altera la mezcla y la lectura de la
[sonda lambda](/posts/sonda-lambda-sensor-oxigeno-tipos-funcionamiento-diagnostico/):
revise el TPS antes de culpar al sensor de oxígeno.

## Errores comunes

- **Cambiar el TPS por el código.** Los códigos de voltaje bajo o alto también
  los causan cables, terminales y la propia referencia de 5 V.
- **Medir la señal con el sensor desconectado.** Sin alimentación no hay
  señal; el barrido se hace conectado.
- **Confiar en la regla del pin central.** La lámina de conectores del manual
  muestra órdenes distintos por marca.
- **Condenar un Honda o Acura antiguo** porque no pasa de 2,9 V a fondo.
- **Leer el porcentaje del escáner sin saber su escala.**
- **Confundir el TPS con interruptor y el TPS doble**, ambos de cuatro cables.
- **Mover a mano la mariposa electrónica** u omitir el reaprendizaje.
- **Perforar el aislamiento** para medir; la humedad sulfata el cable meses
  después.

## Para seguir leyendo

Para ubicar el TPS entre los demás sensores, lea
[sensores en vehículos modernos](/posts/sensores-en-vehiculos-modernos-tipos-funciones/).
Si va a medir todo el sistema de inyección, siga con las
[pruebas de sensores EFI con multímetro](/posts/pruebas-sensores-inyeccion-electronica-gasolina-multimetro/).

**Fuentes:** curso de sensores TPS (componentes, problemas y métodos de
diagnóstico) publicado en
[Mecánico Automotriz](https://www.mecanicoautomotriz.org/1115-manual-sensores-tps-componentes-problemas-metodos-diagnostico),
y capítulo del sensor de posición del acelerador (TPS) de un manual de
sistemas de control de emisiones, publicado en
[Mecánico Automotriz](https://www.mecanicoautomotriz.org/1119-manual-sensor-posicion-acelerador-tps-descripcion-potenciometro).
El curso dice que en ralentí es alta la resistencia "entre la punta del brazo
y la terminal de la señal"; en rigor, el cursor es la terminal de señal, y lo
alto es la resistencia entre el cursor y la terminal de 5 V. El manual de
emisiones llama "sensor de posición del acelerador" al TPS, que mide la
mariposa; el del pedal es el APP. Los sensores Hall, el ejemplo resuelto, la
lectura del 10,1 % y el reaprendizaje son criterios generales. Valores
referenciales; prevalece el manual de servicio del vehículo.
