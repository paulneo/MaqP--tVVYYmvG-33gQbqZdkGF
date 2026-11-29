---
title: "Sistema de encendido: convencional, transistorizado y electrónico"
published: 2026-11-29
draft: false
featured: false
description: "Del platino al transistor y a la ECU: cómo funcionan la bobina, el distribuidor, los generadores de señal, el HEI, el sistema DIS y el avance electrónico."
category: mecanica-automotriz
formato: guia
nivel: intermedio
tags:
  - "sistema-de-encendido"
  - "bobina-de-encendido"
  - "distribuidor"
  - "encendido-electronico"
  - "electricidad-automotriz"
image: https://res.cloudinary.com/vadks4nc/image/upload/f_auto,q_auto/mundo-ingenieria/electricidad-automotriz/sistema-de-encendido-convencional-transistorizado-electronico
author: redaccion-tecnica
reviewedBy: redaccion-tecnica
aiAssisted: true
faq:
  - q: "¿Qué diferencia hay entre un encendido convencional y uno transistorizado?"
    a: "La pieza que corta la corriente de la bobina. En el convencional lo hacen los platinos, unos contactos metálicos que abre una leva y que se queman y desgastan con el uso. En el transistorizado ese trabajo pasa a un transistor de potencia, gobernado por un generador de señales que no tiene contacto mecánico, de modo que la puesta a punto no se descalibra con los kilómetros."
  - q: "¿Para qué sirve el condensador que va junto a los platinos?"
    a: "Va conectado en paralelo con los contactos y absorbe la corriente que genera la bobina al abrirse el circuito. Sin él saltaría un arco entre los platinos, que los quemaría en poco tiempo y haría más lento el corte, con una chispa más débil en la bujía. Un condensador abierto o en corto deja el motor con fallas o sin encendido."
  - q: "¿Qué es el encendido DIS o de chispa perdida?"
    a: "Es un encendido sin distribuidor en el que cada bobina alimenta dos bujías de cilindros cuyos pistones llegan juntos al punto muerto superior. La chispa salta en ambos al mismo tiempo: en uno enciende la mezcla comprimida y en el otro se pierde en la carrera de escape. La ECU decide cuándo disparar cada bobina a partir de la posición del cigüeñal."
  - q: "¿Por qué los cables de bujía tienen resistencia?"
    a: "Porque cada chispa emite interferencias de radiofrecuencia que pueden afectar la radio y los módulos electrónicos del vehículo. La resistencia, que puede ir en el conductor o en los terminales, amortigua esas emisiones. Al reemplazarlos, use cables del tipo especificado y compare la resistencia medida con el valor que indica el fabricante."
  - q: "¿Es peligroso recibir una descarga del sistema de encendido?"
    a: "Sí. El secundario trabaja con decenas de miles de voltios y los sistemas electrónicos entregan más energía que los antiguos de platinos. Además del dolor, el reflejo de retirar la mano puede llevarla contra el ventilador o la correa, y el riesgo es mayor para personas con marcapasos o problemas cardíacos. Trabaje con el contacto apagado y use un probador de chispa en lugar de sostener cables."
sources:
  - title: "Curso: sistema de encendido tradicional, transistorizado y electrónico — Maquinarias Pesadas"
    url: "https://www.maquinariaspesadas.org/blog/1925-curso-sistema-encendido-tradicional-transistorizado-electronico"
related:
  - sensores-senales-sistema-de-control-electronico-motor
  - bateria-automotriz-partes-funcionamiento-electrolito
  - sistema-de-carga-alternador-funcionamiento-inspeccion
---

Un motor de gasolina necesita que una chispa salte en cada cilindro, en el
instante exacto, miles de veces por minuto. Para lograrlo, el sistema de
encendido tiene que convertir los 12 V de la batería en una tensión de
decenas de miles de voltios y repartirla en el orden correcto. Lo que cambió
en cinco décadas no es ese principio, sino **quién corta la corriente de la
bobina, quién decide el momento y quién reparte la alta tensión**.

Esta guía recorre esa evolución, desde los platinos hasta los sistemas sin
distribuidor controlados por la ECU. Está basada en un curso de láminas
cuyos esquemas provienen en parte de manuales de fabricantes, así que los
datos que citamos de ellos son ejemplos. Las bujías tendrán su propia guía.

## Qué debe asegurar un buen sistema de encendido

El curso lo resume en tres objetivos: un óptimo rendimiento del motor, un
menor consumo de combustible y una menor emisión de gases contaminantes.
Para cumplirlos, la chispa debe tener energía suficiente para encender la
mezcla en cualquier condición (arranque en frío, plena carga, altas
revoluciones) y debe saltar con el avance adecuado al régimen y a la carga.

Los sistemas por inducción electromagnética, que son los de este artículo,
se agrupan en convencional o por bobina, transistorizado y electrónico. El
curso menciona también los de inducción magnética (volante y magneto), que
generan su propia corriente sin batería y son propios de motores pequeños.

## La bobina: el principio que comparten todos

La bobina de encendido es un transformador elevador. Tiene un devanado
**primario** de pocas espiras de alambre grueso y un devanado **secundario**
de muchas más espiras de alambre fino, ambos sobre un núcleo de hierro.

1. Mientras circula corriente por el primario, se forma un campo magnético
   en el núcleo. A ese tiempo de carga se le llama tiempo o ángulo de
   cierre.
2. Cuando la corriente se interrumpe de golpe, el campo colapsa y el cambio
   brusco de flujo induce en el secundario una tensión muy alta.
3. Esa tensión sube hasta que vence la resistencia del aire comprimido entre
   los electrodos de la bujía, y salta la chispa.

El primario también genera en ese momento un pico de autoinducción de
varios cientos de voltios. El resto del sistema existe para cortar la
corriente en el instante correcto y llevar la alta tensión al cilindro que
corresponde.

<figure class="diagram">
<svg viewBox="0 0 760 452" role="img" aria-label="Comparación de tres generaciones de encendido en cinco columnas: disparo, interrupción del primario, bobina, reparto de alta tensión y bujías. Convencional: leva del distribuidor, platinos, bobina única, rotor y tapa, bujías. Transistorizado: generador de señales, transistor del encendedor, bobina única, rotor y tapa, bujías. Sin distribuidor: sensor CKP y ECU, encendedor, una bobina por cilindro o por par, salida directa sin rotor, bujías" style="width:100%;height:auto;font-family:inherit">
<rect x="0" y="0" width="760" height="452" rx="14" fill="#f8fafc"/>
<text x="380" y="28" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">Qué cambió en cada generación de encendido</text>
<g font-size="12" font-weight="700" fill="#475569" text-anchor="middle">
<text x="79" y="60">Disparo</text>
<text x="229" y="60">Corte del primario</text>
<text x="379" y="60">Bobina</text>
<text x="529" y="60">Reparto de alta tensión</text>
<text x="679" y="60">Bujías</text>
</g>
<line x1="20" y1="70" x2="740" y2="70" stroke="#cbd5e1" stroke-width="1"/>
<g font-size="13" font-weight="700" fill="#0f172a">
<text x="20" y="94">1. Convencional (por ruptor)</text>
<text x="20" y="200">2. Transistorizado</text>
<text x="20" y="306">3. Sin distribuidor (DIS) con ECU</text>
</g>
<g stroke="#334155" stroke-width="2">
<rect x="20" y="104" width="118" height="58" rx="8" fill="#ffffff"/>
<rect x="170" y="104" width="118" height="58" rx="8" fill="#fef3c7" stroke="#b45309"/>
<rect x="320" y="104" width="118" height="58" rx="8" fill="#ffffff"/>
<rect x="470" y="104" width="118" height="58" rx="8" fill="#e0f2fe" stroke="#0369a1"/>
<rect x="620" y="104" width="118" height="58" rx="8" fill="#ffffff"/>
<rect x="20" y="210" width="118" height="58" rx="8" fill="#ffffff"/>
<rect x="170" y="210" width="118" height="58" rx="8" fill="#fef3c7" stroke="#b45309"/>
<rect x="320" y="210" width="118" height="58" rx="8" fill="#ffffff"/>
<rect x="470" y="210" width="118" height="58" rx="8" fill="#e0f2fe" stroke="#0369a1"/>
<rect x="620" y="210" width="118" height="58" rx="8" fill="#ffffff"/>
<rect x="20" y="316" width="118" height="58" rx="8" fill="#ffffff"/>
<rect x="170" y="316" width="118" height="58" rx="8" fill="#fef3c7" stroke="#b45309"/>
<rect x="320" y="316" width="118" height="58" rx="8" fill="#ffffff"/>
<rect x="470" y="316" width="118" height="58" rx="8" fill="#e0f2fe" stroke="#0369a1"/>
<rect x="620" y="316" width="118" height="58" rx="8" fill="#ffffff"/>
</g>
<g stroke="#475569" stroke-width="2" fill="none">
<path d="M140 133 H162 M290 133 H312 M440 133 H462 M590 133 H612"/>
<path d="M140 239 H162 M290 239 H312 M440 239 H462 M590 239 H612"/>
<path d="M140 345 H162 M290 345 H312 M440 345 H462 M590 345 H612"/>
</g>
<g fill="#475569">
<path d="M168 133 l-8 -5 v10 z M318 133 l-8 -5 v10 z M468 133 l-8 -5 v10 z M618 133 l-8 -5 v10 z"/>
<path d="M168 239 l-8 -5 v10 z M318 239 l-8 -5 v10 z M468 239 l-8 -5 v10 z M618 239 l-8 -5 v10 z"/>
<path d="M168 345 l-8 -5 v10 z M318 345 l-8 -5 v10 z M468 345 l-8 -5 v10 z M618 345 l-8 -5 v10 z"/>
</g>
<g font-size="12" fill="#0f172a" text-anchor="middle">
<text x="79" y="129">Leva del</text><text x="79" y="145">distribuidor</text>
<text x="229" y="129">Platinos</text><text x="229" y="145">(contactos)</text>
<text x="379" y="137">Bobina única</text>
<text x="529" y="129">Rotor y tapa</text><text x="529" y="145">del distribuidor</text>
<text x="679" y="137">Bujías</text>
<text x="79" y="235">Generador</text><text x="79" y="251">de señales</text>
<text x="229" y="235">Transistor del</text><text x="229" y="251">encendedor</text>
<text x="379" y="243">Bobina única</text>
<text x="529" y="235">Rotor y tapa</text><text x="529" y="251">del distribuidor</text>
<text x="679" y="243">Bujías</text>
<text x="79" y="341">Sensor CKP</text><text x="79" y="357">+ ECU (ESA)</text>
<text x="229" y="341">Encendedor</text><text x="229" y="357">(transistor)</text>
<text x="379" y="341">Una bobina por</text><text x="379" y="357">cilindro o par</text>
<text x="529" y="341">Salida directa,</text><text x="529" y="357">sin rotor</text>
<text x="679" y="349">Bujías</text>
</g>
<rect x="20" y="398" width="16" height="12" rx="2" fill="#fef3c7" stroke="#b45309" stroke-width="1.5"/>
<text x="44" y="409" font-size="12" fill="#0f172a">Interrumpe la corriente primaria</text>
<rect x="290" y="398" width="16" height="12" rx="2" fill="#e0f2fe" stroke="#0369a1" stroke-width="1.5"/>
<text x="314" y="409" font-size="12" fill="#0f172a">Reparte la alta tensión entre cilindros</text>
<text x="20" y="436" font-size="12" fill="#475569">Avance: mecánico (centrífugo y por vacío) en 1 y 2; calculado por la ECU en 3.</text>
</svg>
<figcaption>Las tres generaciones vistas como una cadena funcional. Lo que se reemplaza en cada paso es el elemento que corta el primario y el que reparte la alta tensión; el principio de la bobina no cambia. Elaboración propia a partir de los esquemas del curso.</figcaption>
</figure>

## Encendido convencional por platinos

El esquema clásico del curso muestra estos componentes, en el orden en que
los recorre la corriente:

- **Batería y llave de contacto**, con dos salidas: IG (contacto) y ST
  (arranque).
- **Resistor** (resistencia de balasto): en marcha, limita la corriente del
  primario y protege los platinos y la bobina.
- **Bobina de encendido**, con su primario y su secundario.
- **Contactos del disyuntor** (platinos), dentro del distribuidor. Una leva
  en el árbol del distribuidor los abre y los cierra; cada apertura es una
  chispa.
- **Condensador** (el curso lo llama capacitador), en paralelo con los
  platinos.
- **Distribuidor**: el rotor gira y reparte la alta tensión a cada borne de
  la tapa, en el orden de encendido.
- **Cables de alta tensión** y **bujías**.

El detalle de la llave tiene una razón. En el arranque, el borne ST alimenta
la bobina sin pasar por el resistor, porque el motor de arranque hace caer la
tensión de la batería y la bobina necesita toda la disponible. Ya en marcha,
el borne IG alimenta la bobina a través del resistor.

El condensador cumple dos funciones: absorbe la corriente de autoinducción
al abrirse los platinos, lo que evita que salte un arco que los queme, y
acelera el corte de la corriente, lo que hace más intensa la chispa en el
secundario.

### Avance centrífugo y por vacío

La mezcla tarda un tiempo en quemarse. Para que la presión máxima llegue
justo después del punto muerto superior, la chispa debe adelantarse más
cuanto más rápido gira el motor. El distribuidor convencional tiene dos
mecanismos para eso:

- **Avance centrífugo** (el curso lo llama compensador del regulador): unos
  contrapesos se abren con las revoluciones y adelantan la leva respecto
  del eje.
- **Avance por vacío** (compensador de la válvula de vacío): un diafragma
  conectado al vacío del múltiple de admisión tira de una varilla que gira la
  placa del disyuntor. Con carga parcial, cuando la mezcla es más pobre y
  arde más despacio, la chispa se adelanta.

## Límites del encendido por ruptor

El curso enumera las desventajas que llevaron a abandonar los platinos:

| Limitación | Qué la causa | Consecuencia |
|---|---|---|
| Poca potencia de bobina | Los contactos no soportan más de unos 4,5 A sin dañarse | La energía de la chispa queda limitada |
| Reglaje que se altera | Desgaste de la leva, de los contactos y del seguidor de fibra | Cambian la separación de los platinos y el ángulo de contacto |
| Mantenimiento periódico | Contactos que se oxidan y queman con las chispas | Ajustes y reemplazos frecuentes |
| Precisión que se pierde | Desgastes acumulados | El momento de la chispa se desplaza con el tiempo |
| Chispa débil al arrancar | La batería cae hasta unos 10 V y el tiempo de cierre es fijo | Arranques difíciles, sobre todo en frío |
| Poca flexibilidad | Avance solo mecánico | No se puede ajustar el punto de encendido a otras variables |

El ángulo de contacto (o ángulo de cierre) es la parte del giro de la leva
durante la cual los platinos están cerrados y la bobina se carga. Cuando el
seguidor de fibra se gasta, la separación de los platinos se reduce, el
ángulo de cierre crece y el punto de encendido se atrasa. A altas
revoluciones, además, el tiempo de cierre se acorta y la bobina no llega a
cargarse por completo.

## Encendido transistorizado

La idea del transistorizado es sacar la corriente fuerte de los contactos
mecánicos. Según el curso, se instala un **generador de señales** en el
distribuidor en lugar de la leva y los platinos. Ese generador produce una
señal que activa los transistores del **encendedor** (también llamado
módulo o dispositivo de encendido), y es el transistor el que interrumpe la
corriente primaria de la bobina.

Como no hay contacto de metal con metal, no hay desgaste ni pérdida de
tensión secundaria con el tiempo. El distribuidor conserva el rotor, la tapa
y los avances mecánicos; en el esquema del curso, el generador de señales va
sobre la placa que mueve el diafragma de vacío.

### Transistorizado asistido por platinos

En una etapa intermedia que el curso también muestra, los platinos solo
disparan al transistor de potencia: por ellos pasa una pequeña corriente de
control, fijada por resistencias divisoras de tensión, y la corriente
primaria completa circula por el transistor. Los contactos casi no se
queman, aunque el seguidor de fibra y la leva siguen desgastándose.

## Generadores de señal: inductivo, Hall y fotoeléctrico

El generador de señales es el corazón de cualquier encendido sin platinos.
El curso describe tres tipos:

| Tipo | Cómo funciona | Señal | Detalle práctico |
|---|---|---|---|
| Inductivo | Un rotor de acero con dientes o aspas gira frente a un estator con bobina; la variación de flujo induce tensión | Alterna; su amplitud y frecuencia crecen con las revoluciones | Genera su propia tensión; con el motor muy lento la señal es débil |
| Efecto Hall | Una corona con ventanas pasa entre un imán y un chip semiconductor Hall; el campo que llega al chip cambia su tensión de salida | Cuadrada, de amplitud constante | Necesita alimentación (el esquema del curso indica +12 V o +5 V según el sistema), masa y cable de señal |
| Fotoeléctrico | Un disco ranurado interrumpe la luz infrarroja entre un diodo emisor y un fototransistor | Pulsos | Puede tener ranuras para el punto muerto superior y para la posición del cigüeñal; las ópticas deben estar limpias |

En el **efecto Hall**, un chip semiconductor recorrido por una corriente
estable desarrolla una pequeña tensión cuando un campo magnético lo
atraviesa en ángulo recto, proporcional a la intensidad del campo. Cuando un
aspa de la corona se interpone entre el imán y el chip, bloquea el campo, y
la salida conmuta. Por eso la señal sirve incluso a muy bajas revoluciones.
Una aclaración: la lámina del Hall dice que el generador "es una clase de
generador de corriente alterna"; eso describe al inductivo, porque el Hall,
como muestra el propio dibujo, entrega una señal cuadrada.

Estos mismos principios se usan hoy en los sensores de posición del
cigüeñal y del árbol de levas. Para sus formas de onda y pruebas, vea la guía
de [sensores del control electrónico del motor](/posts/sensores-senales-sistema-de-control-electronico-motor/).

## Encendido electrónico integrado: HEI e IIA

El paso siguiente fue reunir los componentes y hacerlos más robustos.

**Sistema de alta energía (HEI).** Según el curso, fue el primero de los
principales en tener todos los componentes dentro del distribuidor: la
bobina alojada en la tapa, el módulo de encendido, la bobina de señal
(generador inductivo), los contrapesos de avance y un capacitor de
radiofrecuencia. Conserva los avances centrífugo y por vacío, y suma control
electrónico de la chispa (ESC), que en estos sistemas suele retrasar el
avance cuando se detecta detonación, además de funciones de retardo y
sincronización.

**Conjunto de encendido integrado (IIA).** En el IIA el encendedor y la
bobina van incorporados en el distribuidor, cuando en otros diseños van
separados. El curso destaca que es pequeño y liviano, muy fiable porque no
hay conexiones que se rompan, altamente resistente al agua y poco afectado
por las condiciones ambientales.

## Encendido sin distribuidor (DIS) y gestión del motor

Tapa y rotor se gastan, acumulan humedad y fugan alta tensión. Los sistemas
**estáticos o DIS** eliminan el distribuidor.

En el esquema del curso, una bobina doble tiene los terminales 15
(alimentación) y 1 (control) en el primario, y las dos salidas del
secundario van a dos bujías. Es la **chispa perdida**: se emparejan
cilindros cuyos pistones llegan juntos al punto muerto superior. La chispa
salta en ambos a la vez; en uno enciende la mezcla comprimida y en el otro
cae en la carrera de escape, donde casi no consume energía. Una de las dos
bujías recibe la chispa con polaridad invertida.

Otra figura del curso muestra bobinas con el encendedor incorporado (en el
corte se ven núcleo, primario, secundario, encendedor y conector) y cables
cortos a las tapas de bujía. En los diseños más recientes cada bujía lleva
su propia bobina encima.

### ESA: el avance lo calcula la ECU

Aquí el encendido forma parte de la gestión del motor: una sola unidad de
mando controla inyección y encendido. El esquema general del curso es: **sensores** (velocidad del motor,
carga, temperatura) → acondicionamiento de señal → **computadora** → avance
de encendido óptimo. Dentro de la ECU, el encendido es una función más,
junto con la inyección (EFI), el avance electrónico de la chispa (ESA), el
control de ralentí (ISC), el diagnóstico y la función a prueba de fallos y
respaldo.

El ejemplo del curso es un distribuidor con dos captadores inductivos. La
señal **G** sirve de referencia de posición: en el ejemplo da pulsos cada
180° de cigüeñal. La señal **NE** informa la velocidad y la posición fina:
pulsos cada 30° de cigüeñal. Con ambas, la ECU sabe qué cilindro viene y a
qué régimen gira el motor, y elige el avance de un mapa. También ajusta el
tiempo de cierre de la bobina según las revoluciones y la tensión de la
batería, algo que el sistema de platinos no podía hacer.

El curso cierra con los diagramas eléctricos de un motor de tres cilindros:
las bobinas se alimentan desde un relé principal con fusible, la ECU tiene
una salida de mando por bobina (ESTA, ESTB y ESTC en el ejemplo), el sensor
de posición del cigüeñal (CKP) llega con **cable blindado** y la ECU tiene
varias masas propias. Una masa floja o un blindaje dañado producen fallas
intermitentes difíciles de rastrear.

## Bobinas plásticas y cables supresivos

Los motores de altas revoluciones necesitan encendidos más potentes. Para
ellos se desarrollaron las **bobinas plásticas**, con formas distintas de la
bobina cilíndrica tradicional según cada aplicación.

Los **cables con terminales supresivos** llevan la resistencia dentro de los
terminales que van a la bujía, a la tapa del distribuidor y a la bobina. El
curso indica que los valores están grabados en los terminales; el ejemplo
muestra 5 kΩ en uno y 1 kΩ en el otro. Esas resistencias reducen las
interferencias de radiofrecuencia que produce cada chispa.

## Seguridad con alta tensión

El secundario de cualquier encendido trabaja con decenas de miles de
voltios, y los sistemas electrónicos de alta energía entregan más energía
por chispa que los de platinos. Tome estas precauciones:

- **Apague el contacto** antes de desconectar o conectar bobinas, cables,
  el módulo o los sensores. Algunos fabricantes piden además desconectar el
  borne negativo de la batería; siga su manual.
- **No toque cables, bobinas ni el conector del encendedor** con el motor en
  marcha o girando con el arranque. El primario también genera picos de
  varios cientos de voltios.
- **No desconecte un cable de bujía con el motor en marcha** para buscar el
  cilindro que falla. La alta tensión busca otro camino: puede perforar el
  aislamiento de la bobina, dañar el módulo o saltar hacia usted. Además, el
  combustible sin quemar llega al catalizador.
- **Use un probador de chispa** conectado a masa, nunca un cable sostenido
  con la mano cerca del bloque. Si debe manipular un cable con el motor
  funcionando, hágalo con pinzas aisladas.
- **Desactive la inyección** según el manual antes de hacer girar el motor en
  pruebas de chispa, y no haga pruebas cerca de fugas de combustible ni con
  bujías fuera y vapores en el cilindro.
- Las personas con **marcapasos** o problemas cardíacos no deben trabajar
  cerca de un encendido en funcionamiento.

## Comprobaciones básicas por tipo de sistema

Ninguna de estas pruebas tiene valores en el curso: use siempre los del
manual de su vehículo.

- **Platinos:** separación con calibre de láminas, ángulo de cierre con un
  medidor Dwell y punto con lámpara estroboscópica.
- **Tapa, rotor y cables:** busque grietas, terminales corroídos y huellas
  de carbón por donde se fuga la chispa. Mida la resistencia de los cables
  con un multímetro y compárela con la especificada.
- **Bobina:** resistencia del primario y del secundario, con el contacto
  apagado y los conectores sueltos.
- **Generador inductivo:** resistencia de la bobina y tensión alterna al
  girar el motor. **Hall:** alimentación, masa y señal cuadrada.
- **Sistemas con ECU:** lea primero los códigos de falla con un escáner y
  revise el sensor CKP, sus conectores y su blindaje.

Para usar bien el multímetro, la guía de
[pruebas de sensores y componentes EFI](/posts/pruebas-sensores-inyeccion-electronica-gasolina-multimetro/)
muestra el método, y el
[manual básico de electricidad](/posts/electricidad-fundamentos-componentes/)
repasa tensión, corriente y resistencia.

## Errores comunes

- **Buscar el cilindro muerto desconectando cables con el motor en marcha.**
  Daña la bobina y el módulo, y expone a una descarga.
- **Ajustar los platinos sin revisar después el punto.** Al cambiar la
  separación cambia el ángulo de cierre, y con él el momento de la chispa.
- **Montar un módulo de encendido sin la grasa térmica** cuando el
  fabricante la exige. El módulo se recalienta y falla en caliente.
- **Instalar cables o bujías sin resistencia** donde el fabricante pide
  resistivos. Aparecen interferencias en la radio y en la electrónica.
- **Pasar cables de alta tensión junto a los del sensor de posición.** La
  señal se contamina y el motor falla de forma intermitente.
- **Olvidar las masas y el blindaje** en sistemas con ECU.

## Para seguir leyendo

El encendido depende de una tensión estable: repase la
[batería automotriz](/posts/bateria-automotriz-partes-funcionamiento-electrolito/)
y el
[sistema de carga y el alternador](/posts/sistema-de-carga-alternador-funcionamiento-inspeccion/).
Para saber cómo la ECU ubica el cigüeñal, vea los
[sensores del control electrónico del motor](/posts/sensores-senales-sistema-de-control-electronico-motor/).

**Fuentes:** curso de láminas sobre encendido convencional,
transistorizado y electrónico publicado en
[Maquinarias Pesadas](https://www.maquinariaspesadas.org/blog/1925-curso-sistema-encendido-tradicional-transistorizado-electronico).
Los 4,5 A, los 10 V de arranque, los 5 kΩ y 1 kΩ de los cables y los ángulos
de las señales G y NE son ejemplos del curso. Las precauciones de seguridad,
las comprobaciones y los errores comunes son práctica general del oficio, no
incluidos en el curso. Valores referenciales; prevalece el manual de servicio
del vehículo.
