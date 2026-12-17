---
title: "Cómo usar un multímetro en el carro: voltaje, batería y continuidad"
published: 2026-12-09
draft: false
featured: false
description: "Cómo usar un multímetro en el carro: escalas, voltaje, continuidad, corriente con la toma de 10 A, prueba de batería, caída de tensión y consumo parásito."
category: mecanica-automotriz
formato: guia
nivel: basico
tags:
  - "multimetro"
  - "electricidad-automotriz"
  - "bateria-automotriz"
  - "diagnostico-electrico"
  - "mecanica-automotriz"
image: https://res.cloudinary.com/vadks4nc/image/upload/f_auto,q_auto/mundo-ingenieria/electricidad-automotriz/como-usar-un-multimetro-automotriz-voltaje-bateria-continuidad
author: redaccion-tecnica
reviewedBy: redaccion-tecnica
aiAssisted: true
faq:
  - q: "¿En qué escala pongo el multímetro para medir la batería del carro?"
    a: "En voltaje de corriente directa (DCV o V con una línea recta) y en el primer rango que supere los 12 V, que en la mayoría de los multímetros digitales manuales es el de 20 V. Así obtiene centésimas de voltio, que son las que permiten distinguir una batería cargada de una a medio cargar. Si su equipo es autorrango, basta con elegir DCV."
  - q: "¿Qué significa que el multímetro marque 1 u OL al medir resistencia?"
    a: "Que la resistencia está por encima del rango elegido o que no hay camino para la corriente entre las puntas, es decir, un circuito abierto. Si al subir de rango sigue igual, el cable, el fusible o la bobina están cortados. No significa cortocircuito: un corto da una lectura cercana a cero ohmios."
  - q: "¿Puedo medir con la toma de 10 A el consumo del electroventilador o del motor de arranque?"
    a: "No. Un electroventilador típico consume entre 20 y 25 A y el motor de arranque cientos de amperios, muy por encima del límite de esa toma. Para esas corrientes se usa una pinza amperimétrica de corriente directa, que abraza el cable sin abrir el circuito. La toma de 10 A sirve para consumos menores, como el consumo parásito con el vehículo apagado."
  - q: "¿Cómo compruebo con el multímetro si el alternador está cargando?"
    a: "Mida la batería con el motor apagado y anote el valor. Arranque, suba a unas 2.000 rpm y vuelva a medir en los bornes: la tensión debe subir claramente por encima del valor en reposo y quedar dentro del rango que indica el fabricante, normalmente entre unos 13,5 y 14,8 V en un sistema de 12 V. Si queda igual o baja, el sistema no carga; si se dispara, falla el regulador."
  - q: "¿Sirve un multímetro analógico para el carro?"
    a: "Para revisar continuidad o ver si llega tensión, sí. Para diagnóstico fino se queda corto: su precisión se expresa sobre la escala completa, lo que en una batería puede significar un error de más de un voltio, y su baja impedancia de entrada puede alterar circuitos de sensores. Para electrónica automotriz conviene un digital."
sources:
  - title: "Manual: uso del multímetro, mediciones y diagnóstico del sistema eléctrico — Mecánico Automotriz"
    url: "https://www.mecanicoautomotriz.org/1666-manual-uso-multimetro-mediciones-diagnostico-sistema-electrico"
  - title: "Manual: fuentes de voltaje, resistencias y multímetros analógicos y digitales — Mecánico Automotriz"
    url: "https://www.mecanicoautomotriz.org/1031-manual-fuentes-voltaje-resistencia-multimetros-analogicos-digitales"
  - title: "Manual de mecánica automotriz: multímetro, descripción general — Mecánico Automotriz"
    url: "https://www.mecanicoautomotriz.org/699-manual-mecanica-automotriz-multimetro-descripcion-general"
  - title: "Catálogo: multímetro analógico M75A UEi, especificaciones — Maquinarias Pesadas"
    url: "https://www.maquinariaspesadas.org/blog/2320-catalogo-multimetro-analogico-m75a-uei-especificaciones"
related:
  - pruebas-sensores-inyeccion-electronica-gasolina-multimetro
  - bateria-automotriz-partes-funcionamiento-electrolito
  - sistema-de-carga-alternador-funcionamiento-inspeccion
---

Saber cómo usar un multímetro (también llamado tester o polímetro) es lo que
separa cambiar piezas "a ver si es eso" de diagnosticar. Con un solo
instrumento usted puede saber si llega voltaje a una luz de freno, si un cable
está cortado, si la batería está cargada, si el alternador carga o qué está
descargando la batería por la noche.

Las bases son un manual de uso del multímetro y diagnóstico eléctrico
automotriz, una práctica de laboratorio sobre multímetros analógicos y
digitales, una descripción general del multímetro automotriz y la ficha
técnica del multímetro analógico UEi M75A. Donde un dato es criterio general
del oficio, se indica.

## Cómo usar un multímetro: partes, selector y puntas

Todo multímetro tiene tres zonas: la **pantalla** (o la aguja y su escala en
los analógicos), el **selector** o perilla, y los **bornes** donde se
conectan las puntas. El manual de uso del multímetro resume el selector así:
ACV para voltaje alterno, DCV para voltaje de corriente directa, Ω para
resistencia y continuidad, y 10A para intensidad de corriente.

Las puntas siguen una regla fija:

- **Punta negra** siempre en el borne **COM** (común, negativo o masa).
- **Punta roja** en el borne **VΩmA** para medir voltaje, resistencia o
  corrientes pequeñas.
- **Punta roja** en el borne **10A** solo para medir corrientes mayores,
  hasta ese límite.

<figure class="diagram">
<svg viewBox="0 0 760 470" role="img" aria-label="Esquema de un multímetro digital con pantalla, selector con las zonas DCV, ACV, DCA y ohmios, y tres bornes: 10A, COM y VΩmA. A la derecha, dos circuitos de batería y lámpara: en el primero el voltímetro se conecta en paralelo con la lámpara; en el segundo el circuito se abre y el amperímetro queda en serie" style="width:100%;height:auto;font-family:inherit">
<rect x="0" y="0" width="760" height="470" rx="14" fill="#f8fafc"/>
<text x="380" y="34" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">Partes del multímetro y cómo se conecta</text>
<rect x="30" y="60" width="250" height="380" rx="16" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
<rect x="55" y="80" width="200" height="66" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
<text x="150" y="126" text-anchor="middle" font-size="30" font-weight="700" fill="#0f172a">12.62</text>
<text x="245" y="138" text-anchor="end" font-size="11" fill="#334155">V DC</text>
<text x="155" y="200" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">OFF</text>
<circle cx="155" cy="262" r="55" fill="#ffffff" stroke="#334155" stroke-width="2"/>
<line x1="155" y1="262" x2="118" y2="225" stroke="#b45309" stroke-width="6" stroke-linecap="round"/>
<circle cx="155" cy="262" r="8" fill="#334155"/>
<text x="72" y="228" text-anchor="middle" font-size="13" font-weight="700" fill="#1d4ed8">DCV</text>
<text x="240" y="228" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">ACV</text>
<text x="72" y="306" text-anchor="middle" font-size="15" font-weight="700" fill="#15803d">Ω</text>
<text x="240" y="306" text-anchor="middle" font-size="13" font-weight="700" fill="#b91c1c">DCA</text>
<text x="155" y="344" text-anchor="middle" font-size="10" fill="#0f172a">DCV: 200m · 2000m · 20 · 200 · 1000</text>
<text x="155" y="360" text-anchor="middle" font-size="10" fill="#0f172a">Ω: 200 · 2000 · 20k · 200k · 2000k</text>
<text x="155" y="376" text-anchor="middle" font-size="10" fill="#0f172a">DCA: 200µ · 2000µ · 20m · 200m · 10A</text>
<circle cx="80" cy="404" r="10" fill="#fecaca" stroke="#b91c1c" stroke-width="2"/>
<circle cx="155" cy="404" r="10" fill="#0f172a" stroke="#0f172a" stroke-width="2"/>
<circle cx="230" cy="404" r="10" fill="#ef4444" stroke="#b91c1c" stroke-width="2"/>
<text x="80" y="431" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">10A</text>
<text x="155" y="431" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">COM</text>
<text x="230" y="431" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">VΩmA</text>
<rect x="320" y="60" width="410" height="180" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
<text x="340" y="88" font-size="14" font-weight="700" fill="#1d4ed8">Voltaje: en paralelo (VΩmA + COM)</text>
<rect x="350" y="120" width="70" height="50" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
<text x="385" y="150" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Batería</text>
<polyline points="420,132 600,132 600,140" fill="none" stroke="#334155" stroke-width="2"/>
<circle cx="600" cy="155" r="15" fill="#fef9c3" stroke="#334155" stroke-width="2"/>
<line x1="590" y1="145" x2="610" y2="165" stroke="#334155" stroke-width="1.5"/>
<line x1="610" y1="145" x2="590" y2="165" stroke="#334155" stroke-width="1.5"/>
<polyline points="600,170 600,200 385,200 385,170" fill="none" stroke="#334155" stroke-width="2"/>
<polyline points="600,132 680,132 680,135" fill="none" stroke="#1d4ed8" stroke-width="2" stroke-dasharray="5 4"/>
<polyline points="680,175 680,200 600,200" fill="none" stroke="#1d4ed8" stroke-width="2" stroke-dasharray="5 4"/>
<circle cx="680" cy="155" r="20" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
<text x="680" y="161" text-anchor="middle" font-size="16" font-weight="700" fill="#1d4ed8">V</text>
<text x="340" y="226" font-size="11" fill="#334155">El circuito sigue funcionando; el medidor no se intercala.</text>
<rect x="320" y="258" width="410" height="182" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
<text x="340" y="286" font-size="14" font-weight="700" fill="#b91c1c">Corriente: en serie (10A + COM)</text>
<rect x="350" y="318" width="70" height="50" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
<text x="385" y="348" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Batería</text>
<line x1="420" y1="330" x2="530" y2="330" stroke="#334155" stroke-width="2"/>
<circle cx="550" cy="330" r="20" fill="#fee2e2" stroke="#b91c1c" stroke-width="2"/>
<text x="550" y="336" text-anchor="middle" font-size="16" font-weight="700" fill="#b91c1c">A</text>
<text x="640" y="318" text-anchor="middle" font-size="11" fill="#b91c1c">intercalado</text>
<polyline points="570,330 600,330 600,338" fill="none" stroke="#334155" stroke-width="2"/>
<circle cx="600" cy="353" r="15" fill="#fef9c3" stroke="#334155" stroke-width="2"/>
<line x1="590" y1="343" x2="610" y2="363" stroke="#334155" stroke-width="1.5"/>
<line x1="610" y1="343" x2="590" y2="363" stroke="#334155" stroke-width="1.5"/>
<polyline points="600,368 600,398 385,398 385,368" fill="none" stroke="#334155" stroke-width="2"/>
<text x="340" y="426" font-size="11" fill="#334155">Se abre el circuito y toda la corriente pasa por el medidor.</text>
</svg>
<figcaption>Partes de un multímetro digital y las dos formas de conectarlo. El voltaje se mide en paralelo con el circuito encendido; la corriente, en serie, abriendo el circuito. Los rangos del selector corresponden al multímetro del manual de uso. Ilustración propia, no a escala.</figcaption>
</figure>

## Cómo usar un multímetro digital: rangos del selector

En un multímetro de rango manual, cada número del selector es el **valor
máximo** de esa posición. El del manual de uso trae estos rangos, comunes en
equipos económicos de 3½ dígitos:

| Función | Rangos del selector | Uso típico en el carro |
|---|---|---|
| DCV (voltaje directo) | 200 mV, 2000 mV, 20 V, 200 V, 1000 V | Batería, alimentación de sensores, caídas de tensión |
| ACV (voltaje alterno) | 200 V, 750 V | Poco uso; algunos sensores de reluctancia variable |
| DCA (corriente directa) | 200 µA, 2000 µA, 20 mA, 200 mA, 10 A | Consumo parásito, consumo de un componente pequeño |
| Ω (resistencia) | 200, 2000, 20 k, 200 k, 2000 kΩ | Sensores, bobinas, resistencias, continuidad |

La regla del manual: elija el primer rango que supere el valor esperado
(hasta 2 V, 2000 mV; hasta 20 V, 20; hasta 200 V, 200; hasta 1000 V, 1000).
El texto dice "100" para el último rango, pero la perilla de su propia foto
marca 1000: es una errata. Si no conoce el valor, empiece por la escala más
alta y baje.

## Cómo medir voltaje DC y saber si hay corriente

Para saber si "hay corriente" en un conector, lo que se mide es **voltaje**:
si hay tensión, la corriente circula cuando el circuito se cierra. El manual
de uso pone el ejemplo de unas luces de freno que no encienden: lo primero es
ver si llega voltaje a su instalación.

1. Punta negra en COM y roja en VΩmA.
2. Selector en DCV, rango de 20 V.
3. Punta negra a una buena masa (borne negativo o metal limpio del chasis).
4. Punta roja en el terminal que quiere revisar, con el circuito activado.

La práctica de laboratorio explica por qué el voltímetro va **en paralelo**:
uno ideal se comportaría como un circuito abierto (resistencia infinita) y no
alteraría el circuito.

Si invierte las puntas, el manual indica que el digital muestra la lectura
con **signo negativo**: no se daña y sirve para identificar la polaridad de
una fuente desconocida.

## Cómo medir una batería de carro con multímetro

Se mide en tres condiciones, y cada una dice algo distinto.

### 1. Voltaje en reposo (estado de carga)

Con el motor apagado y sin consumos, mida entre bornes en DCV 20 V. El manual
de uso habla de un "máximo de 13,2 V" para la batería y su foto muestra
12,92 V. Ambas cifras son altas para una batería en reposo y suelen deberse
a la **carga superficial** que queda tras cargar o apagar el motor. Deje
reposar la batería varias horas, o encienda las luces altas un minuto y
apáguelas antes de medir.

Valores generales del oficio para una batería convencional de 12 V a
temperatura ambiente (los mismos que usamos en la guía de la
[batería automotriz](/posts/bateria-automotriz-partes-funcionamiento-electrolito/)):

| Voltaje en reposo | Estado de carga aproximado |
|---|---|
| 12,6 V o más | 100 % |
| 12,4 V | 75 % |
| 12,2 V | 50 % |
| 12,0 V | 25 % |
| 11,9 V o menos | Descargada |

**Ejemplo resuelto.** Tras una noche de reposo, la batería marca 12,32 V.
Está entre 12,2 V (50 %) y 12,4 V (75 %). Interpolando:
50 + (12,32 − 12,2) ÷ (12,4 − 12,2) × 25 = 50 + 0,6 × 25 = **65 %**. La
batería debe cargarse y hay que averiguar por qué no llegó llena. Entre
50 % y 75 % hay solo 0,2 V: por eso se necesitan las centésimas del rango de
20 V.

### 2. Voltaje durante el arranque

La práctica de laboratorio da la clave: toda fuente real tiene una
resistencia interna Ri, y su voltaje en bornes es V = ε − i · Ri. Con
corriente casi nula se lee la fuerza electromotriz; al arrancar aparece la
caída interna.

Con un ayudante dando arranque, mida en los bornes. Si la batería pasa de
12,6 V a 10,4 V con un motor de arranque que toma, por ejemplo, 150 A, su
resistencia interna es (12,6 − 10,4) ÷ 150 ≈ **0,015 Ω**. Como criterio
general, en una batería sana a unos 20 °C el voltaje no debería bajar de
unos 9,6 V durante el arranque. Si se desploma, la batería está sulfatada o
dañada aunque en reposo marque bien.

### 3. Voltaje de carga (motor en marcha)

Con el motor a unas 2.000 rpm, la tensión en bornes debe subir por encima del
valor en reposo. El curso que usamos en la guía del
[sistema de carga](/posts/sistema-de-carga-alternador-funcionamiento-inspeccion/)
da 13,5 a 15,1 V para un alternador con regulador de circuito integrado, con
carga eléctrica mínima. Si queda igual que en reposo, el alternador no carga.

## Cómo medir continuidad con multímetro

La continuidad indica si hay camino para la corriente. El manual de uso la
explica con un foco (bombilla) que no enciende aunque la pila tiene carga: el
sospechoso es el cable.

1. **Desconecte el circuito de la batería.** El ohmímetro usa su propia pila.
2. Selector en Ω, rango bajo (200 Ω). Al hacerlo, la pantalla muestra **1**
   (u OL en otros equipos).
3. Una punta en cada extremo del cable.
4. Si el **1** se queda fijo, el cable está cortado; si la lectura cambia a
   un valor cercano a cero, hay continuidad.

Ojo: la descripción general del multímetro automotriz
dice que el 1 significa que el sensor "está en corto". Es al revés: el 1
indica **resistencia infinita, circuito abierto**. Un corto da casi 0 Ω.

## Cómo medir resistencia de sensores y bobinas

La resistencia se mide igual, en los extremos del componente y **sin
alimentación**: la práctica de laboratorio pide medirlo aislado del circuito,
porque una tensión externa falsea la lectura.

La descripción general del multímetro automotriz da un ejemplo útil: un
sensor de temperatura de aire que trabaja entre **2.000 y 2.500 Ω** se mide
en el rango de 20 k. Si es NTC, la resistencia baja al calentarlo (por
ejemplo con una lámpara cercana) y sube al enfriarlo con un paño húmedo.

El manual de uso trae valores de referencia de encendido que muestran el
orden de magnitud de cada componente:

| Componente | Valor del manual de uso | Rango sugerido |
|---|---|---|
| Primario de la bobina de encendido | Menos de 5 Ω (continuidad plena) | 200 Ω |
| Secundario de la bobina | 15.000 a 25.000 Ω; algunas hasta 50.000 Ω | 200 k |
| Sensor de PMS y rpm (inductivo) | Aproximadamente 600 a 800 Ω | 2000 Ω |
| Salida del sensor Hall | Voltaje de batería con la pantalla en el entrehierro; menos de 0,5 V fuera | DCV 20 V |

Son valores de un manual general; cada fabricante publica los suyos. Más
pruebas por componente en
[pruebas de sensores de inyección con multímetro](/posts/pruebas-sensores-inyeccion-electronica-gasolina-multimetro/)
y en el [sistema de encendido](/posts/sistema-de-encendido-convencional-transistorizado-electronico/).

Antes de medir una resistencia suelta, lea su valor esperado con el [código de colores de resistencias](/herramientas/codigo-de-colores-de-resistencias/) y compárelo con la lectura en ohmios.

## Cómo medir corriente y por qué se usa la toma de 10 A

Para medir corriente el multímetro va **en serie**. El manual de uso indica
abrir el circuito, pasar la punta roja al borne de **10 A** y conectar el
medidor entre los dos extremos abiertos. La práctica de laboratorio explica
que el amperímetro ideal tiene resistencia cero: conectado en paralelo con la
batería, es un cortocircuito.

¿Por qué el borne de 10 A? El de mA lleva un fusible pequeño: la ficha del
UEi M75A especifica uno de **1/4 A**, con resistencia interna de 2,0 Ω. Si
mide ahí una corriente de varios amperios, el fusible se funde al instante.

El límite de 10 A es real. El manual de uso señala que un electroventilador
consume entre **20 y 25 A**: no se puede medir con la toma de 10 A. Para eso
se usa una pinza amperimétrica de corriente directa.

## Prueba de caída de tensión en cables y masas

Un cable puede tener continuidad y aun así fallar bajo carga. Un ohmímetro
común no ve esas resistencias: en la práctica de laboratorio, el Goldstar
DM-332 en su escala de 400 Ω lee décimas de ohmio con una incertidumbre de
±0,7 % + 2 dígitos (por ejemplo, 234,6 ± 1,7 Ω). Una masa corroída de
4 miliohmios queda muy por debajo de esa resolución. La solución es medir la
**caída de tensión** con corriente circulando.

**Ejemplo resuelto en el cable de masa.** El motor gira lento. En DCV 20 V,
punta roja en el bloque motor y negra en el borne negativo de la batería (no
en el terminal del cable). Mientras un ayudante da arranque, el multímetro
marca **0,62 V**.

- Con un arranque que toma unos 150 A (valor supuesto), la resistencia del
  tramo es 0,62 ÷ 150 ≈ **0,0041 Ω (4,1 mΩ)**.
- Potencia perdida en calor: 0,62 × 150 ≈ **93 W**, que no llegan al motor de
  arranque.
- Como criterio general, el lado de masa no debería superar unos 0,3 V
  durante el arranque.

Para localizar la falla se acorta el tramo: entre el borne y el terminal del
cable mide 0,45 V, así que el problema está en el terminal sulfatado. Tras
limpiarlo y reapretarlo, el tramo completo baja a 0,12 V. En el lado positivo
se mide igual, con la roja en el borne positivo y la negra en el terminal del
[motor de arranque](/posts/motor-de-arranque-componetes-y-construcciones/).
Las masas de la unidad de control se revisan con el mismo método en
[circuitos de alimentación y tierra](/posts/circuitos-alimentacion-tierra-control-electronico-motor/).

Para estimar cuánta caída es normal según la sección y el largo del cable, use la [calculadora de caída de tensión en cables](/herramientas/calculadora-caida-de-tension-cable/) en modo corriente continua.

## Cómo medir el consumo parásito

Si la batería amanece descargada, algo consume con el carro apagado.

1. Apague todo, retire la llave y cierre las puertas.
2. Punta roja en el borne de 10 A, selector en 10 A.
3. Afloje el cable negativo e intercale el multímetro entre el borne y el
   cable, en serie.
4. Espere a que los módulos entren en reposo: puede tardar varios minutos.
5. Lea el consumo. Como referencia general, unos 50 mA o menos es normal en
   un vehículo con módulos en espera.
6. Si es alto, retire fusibles uno por uno hasta que la lectura baje.

No dé arranque con el multímetro intercalado: fundiría su fusible.

## Multímetro analógico o digital

La práctica de laboratorio describe el analógico típico: resistencia de x1 a
x10 kΩ en escala logarítmica y un ajuste de cero (0 Ω Adj.) que debe
repetirse cada vez que se cambia de escala. El digital no necesita ese
ajuste ni conmutador de polaridad. La ficha del UEi M75A, un analógico para
electricidad y HVAC/R, muestra las diferencias:

| Característica | UEi M75A (analógico) | Digital automotriz típico |
|---|---|---|
| Rangos DC | 2,5 V, 10 V, 50 V, 250 V y 1000 V | 200 mV a 1000 V |
| Precisión DC | ±3 % de escala completa | Porcentaje de la lectura más dígitos |
| Impedancia de entrada | 20 kΩ por voltio en DC | Alta y fija (suele ser de unos 10 MΩ) |
| Corriente máxima | 250 mA DC, sin borne de 10 A | 10 A en borne aparte |
| Resistencia | 500 Ω, 5 k y 50 kΩ | Hasta megaohmios |

Haga la cuenta con la batería: en el M75A, 12,6 V no caben en el rango de
10 V y deben leerse en el de 50 V. Un ±3 % de 50 V son **±1,5 V**: la aguja
podría indicar cualquier valor entre 11,1 y 14,1 V. Con esa incertidumbre es
imposible saber si la batería está al 50 % o llena. Además, 20 kΩ/V en el
rango de 2,5 V son apenas 50 kΩ de entrada, una carga que puede alterar las
señales débiles de sensores. El analógico sirve para ver tendencias (una
aguja que oscila delata un falso contacto), pero para electrónica automotriz
conviene un digital.

## Síntomas y qué medir

| Síntoma | Medición | Lectura que delata la falla |
|---|---|---|
| No enciende una luz | Voltaje en el conector con la luz activada | 0 V: fusible, cable o interruptor; 12 V: foco o masa |
| Motor gira lento | Voltaje en arranque y caída de tensión | Batería bajo unos 9,6 V; masa o positivo sobre unos 0,3–0,5 V |
| Batería descargada por la mañana | Consumo parásito en serie | Muy por encima de unos 50 mA tras el reposo |
| Testigo de batería encendido | Voltaje con motor a 2.000 rpm | Igual o menor que en reposo |
| Sensor con código de falla | Resistencia en frío y caliente | 1/OL (abierto) o valor fijo que no cambia con la temperatura |
| Bobina sin chispa | Resistencia de primario y secundario | Primario abierto o secundario fuera de su rango |

## Errores comunes y seguridad

- **Medir voltaje con la punta en el borne de 10 A.** Se crea un corto a
  través del multímetro. Regrese siempre la punta roja a VΩmA al terminar.
- **Medir resistencia con el circuito alimentado.** La lectura es falsa y
  puede dañar el instrumento.
- **Arrancar en el borne de mA.** Empiece en 10 A y baje solo si la lectura es
  pequeña.
- **Pensar que el 1 es un corto.** Es circuito abierto.
- **Medir la batería recién cargada.** La carga superficial engaña.
- **Usar ACV en el carro.** El manual de uso advierte que la escala
  equivocada da lectura errónea; el automóvil trabaja en corriente directa.
- **Dejar el selector en Ω.** La práctica de laboratorio pide guardarlo en
  OFF para no descargar la pila interna.
- **Picar los cables de bujía o bobina con el motor en marcha.** El
  secundario de encendido genera miles de voltios.

## Para seguir leyendo

Si quiere repasar voltaje, corriente y resistencia desde cero, lea el
[manual básico de electricidad](/posts/electricidad-fundamentos-componentes/).
Para aplicar el multímetro componente por componente, siga con las
[pruebas de sensores de inyección](/posts/pruebas-sensores-inyeccion-electronica-gasolina-multimetro/)
y con la inspección del
[sistema de carga](/posts/sistema-de-carga-alternador-funcionamiento-inspeccion/).

**Fuentes:** manual de uso del multímetro, mediciones y diagnóstico del
sistema eléctrico
([Mecánico Automotriz](https://www.mecanicoautomotriz.org/1666-manual-uso-multimetro-mediciones-diagnostico-sistema-electrico));
práctica de fuentes de voltaje, resistencias y multímetros analógicos y
digitales
([Mecánico Automotriz](https://www.mecanicoautomotriz.org/1031-manual-fuentes-voltaje-resistencia-multimetros-analogicos-digitales));
descripción general del multímetro automotriz
([Mecánico Automotriz](https://www.mecanicoautomotriz.org/699-manual-mecanica-automotriz-multimetro-descripcion-general)),
y hoja de especificaciones del multímetro analógico UEi M75A
([Maquinarias Pesadas](https://www.maquinariaspesadas.org/blog/2320-catalogo-multimetro-analogico-m75a-uei-especificaciones)).
La tabla de estado de carga, el límite de arranque, el consumo parásito
aceptable, el límite de caída en masa, la impedancia típica de los digitales
y los supuestos de los ejemplos resueltos son criterios generales no
incluidos en las fuentes. Valores referenciales; prevalece el manual de
servicio del vehículo.
