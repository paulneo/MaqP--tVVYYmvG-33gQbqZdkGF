---
title: "Airbag: componentes, unidad de control y lógica de disparo del SRS"
published: 2026-12-01
draft: false
featured: false
description: "Partes del airbag: módulo, generador de gas, espiral del volante y unidad de control; cómo decide el disparo, tiempos de despliegue y normas de taller."
category: mecanica-automotriz
formato: guia
nivel: intermedio
tags:
  - "airbag"
  - "bolsa-de-aire"
  - "unidad-de-control-srs"
  - "seguridad-pasiva"
  - "electricidad-automotriz"
image: https://res.cloudinary.com/vadks4nc/image/upload/f_auto,q_auto/mundo-ingenieria/electricidad-automotriz/airbag-bolsa-de-aire-componentes-unidad-control-funcionamiento
author: redaccion-tecnica
reviewedBy: redaccion-tecnica
aiAssisted: true
faq:
  - q: "¿Por qué el airbag del acompañante se infla un poco después que el del conductor?"
    a: "Porque el pasajero está más lejos del tablero que el conductor del volante, y su bolsa, mucho más grande, necesita llenar ese espacio en el momento justo. El manual de referencia habla de un retardo del orden de 5 milisegundos. La secuencia exacta la programa cada fabricante en la unidad de control."
  - q: "¿Qué es la espiral del volante y qué pasa si se rompe?"
    a: "Es la cinta plana enrollada, también llamada unidad de contacto o resorte de reloj, que lleva la señal de disparo desde la columna hasta el módulo que gira con el volante. Si se corta, la unidad de control detecta el circuito abierto, enciende el testigo y el airbag del conductor queda sin posibilidad de dispararse. Con frecuencia también dejan de funcionar el claxon o los mandos del volante."
  - q: "¿Cuánto tiempo hay que esperar tras desconectar la batería para trabajar en el airbag?"
    a: "El tiempo lo fija el fabricante de cada vehículo y es el que manda. Los condensadores de la unidad de control guardan energía para disparar aunque la batería se pierda en el choque, y necesitan unos minutos para descargarse. El manual de referencia, de tipo didáctico, recomienda esperar alrededor de media hora como margen."
  - q: "¿Se puede empalmar un cable del airbag que está cortado?"
    a: "No con un empalme improvisado. El manual de referencia prohíbe reparar el mazo del sistema; la solución habitual es reemplazar el mazo o el conector por uno original. Algunos fabricantes ofrecen un procedimiento y un juego de reparación específicos para ciertos tramos, y solo en ese caso se aplica, siguiendo su instrucción al pie de la letra."
  - q: "¿Qué gas llena la bolsa de aire?"
    a: "En los módulos frontales descritos por el manual, nitrógeno producido por la combustión de un propelente sólido. Los generadores actuales usan otras mezclas sin azida o diseños híbridos con gas almacenado, como los de cortina, que liberan argón y helio calentados por una pequeña carga pirotécnica."
sources:
  - title: "Manual: bolsa de aire (airbag), partes, componentes y unidad de control — Mecánico Automotriz"
    url: "https://www.mecanicoautomotriz.org/1772-manual-bolsa-aire-airbag-partes-componentes-unidad-control"
related:
  - tipos-y-precaucioes-de-los-cojines-de-aire-srs
  - como-funcionan-los-cojines-de-aire-srs
  - como-la-electronica-mejora-la-seguridad-en-los-automoviles-modernos
---

El airbag, o bolsa de aire, es un sistema de **seguridad pasiva**: no evita
el choque, reduce sus consecuencias, y complementa al cinturón sin
reemplazarlo. En una colisión frontal, la bolsa se infla en milésimas de
segundo entre el ocupante y el volante o el tablero, y se desinfla de forma
controlada mientras el cuerpo la comprime.

Esta guía entra en el interior del sistema: el módulo, el generador de gas, la
espiral del volante y la unidad de control que decide el disparo. Termina con
las normas de taller y una pauta de diagnóstico. Los tipos de bolsas y las
reglas para los ocupantes están en
[cojines de aire SRS: tipos, precauciones y diagnóstico](/posts/tipos-y-precaucioes-de-los-cojines-de-aire-srs/).

La base es un manual didáctico publicado en Mecánico Automotriz. Sus cifras
son **valores de ejemplo** de los sistemas que describe; cada fabricante
calibra el suyo.

## Cuándo se dispara un airbag frontal

El manual de referencia da dos condiciones orientativas para el airbag
frontal: una velocidad superior a unos **28 a 30 km/h** y un impacto dentro
de un ángulo de **30° a cada lado** del eje longitudinal del vehículo. Conviene
entender que la unidad de control no lee el velocímetro: mide la
**desaceleración**, y esa velocidad equivale a chocar contra un obstáculo
rígido. Un choque contra algo que cede puede no alcanzar el umbral.

El sistema exige dos señales: la del sensor de choque y la de un **sensor de
seguridad** conectado en serie, que impide que una falla electrónica o una
perturbación electromagnética active la bolsa por sí sola. El manual añade que
el airbag frontal no se activa en un vuelco; en vehículos recientes, un sensor
de vuelco puede activar cortinas y pretensores.

## Componentes del sistema

Las tres piezas centrales son el **módulo** (bolsa y generador de gas), la
**unidad de control** y la **espiral** del volante, que une a las dos
primeras. Se suman la columna, los mazos y el testigo.

| Componente | Ubicación | Función | Nota de taller |
|---|---|---|---|
| Módulo del conductor | Centro del volante | Bolsa de 35 a 60 litros, según fabricante | Se guarda con la cubierta hacia arriba |
| Módulo del acompañante | Tablero, lado derecho | Bolsa de 65 a 170 litros; puede tener dos generadores | Su disparo puede exigir cambiar el tablero |
| Generador de gas | Dentro del módulo | Produce el gas que infla la bolsa | Nunca se abre ni se calienta |
| Unidad de contacto (espiral) | Volante o columna | Mantiene la conexión mientras el volante gira | Se inmoviliza al desmontar |
| Unidad de control | Zona central del habitáculo | Detecta el choque, decide y dispara | Se reemplaza por una idéntica |
| Mazos y conectores | Todo el sistema | Unen los componentes | No se reparan con empalmes |
| Testigo SRS | Cuadro de instrumentos | Informa el estado del sistema | Debe apagarse tras el autochequeo |

### Módulo, cubierta y bolsa

La **cubierta protectora** lleva una inscripción como SRS o AIRBAG y una
costura de rotura por la que sale la bolsa. Detrás está la **bolsa**, de
poliamida recubierta para resistir los gases calientes. Sus orificios de purga
posteriores dejan escapar el gas a un ritmo calculado, de modo que la bolsa
absorbe energía en lugar de rebotar. La del acompañante es más grande, tiene
otra forma y se infla con un ligero retardo, porque el pasajero está más lejos
del tablero.

### Generador de gas

Es un dispositivo pirotécnico. En el diseño del manual contiene un propelente
sólido (azida de sodio, nitrato de potasio y sílice) sellado en una cámara de
acero de alta resistencia. En el centro lleva una **cápsula de ignición**: al
recibir el impulso eléctrico, detona y enciende el propelente, cuya combustión
produce nitrógeno, que pasa a la bolsa por rejillas que lo filtran y enfrían.

La azida de sodio fue la química de los primeros sistemas; muchos generadores
actuales usan propelentes sin azida o son **híbridos**, con gas a presión que
una carga pirotécnica libera. La regla no cambia: no se abre, no se perfora y
no se expone al calor.

### Columna de dirección

Va reforzada para soportar el peso del módulo y diseñada para no avanzar hacia
el habitáculo en un choque, de modo que el módulo quede bien posicionado.

### Unidad de contacto: la espiral del volante

También se conoce como resorte de reloj o carrete de contacto. Tiene una parte
fija y otra móvil unidas por una cinta conductora enrollada, que se enrolla o
desenrolla al girar el volante sin perder nunca el contacto con la cápsula de
ignición. Al desmontarla, **no debe girarse**: se fija en su posición con una
cinta o un clip, y al montarla se centra según el procedimiento del fabricante.
Una espiral descentrada se corta en el primer giro completo.

### Mazos de cables y conectores

En el mazo del airbag **no se permiten reparaciones** improvisadas. Los
conectores tienen un bloqueo mecánico para que las vibraciones no los suelten,
y muchos incorporan un puente que pone en cortocircuito los cables del
generador al desconectarlos, para que una tensión accidental no llegue a la
cápsula. Por convención, los conectores y el mazo del SRS suelen ser de color
amarillo.

### Testigo del airbag

Al dar contacto, el testigo se enciende y se apaga después de unos
**5 segundos** si todo está bien (el manual cita unos 6 segundos en sistemas
con airbag lateral). Si permanece encendido o parpadea, hay una anomalía.
Algunas marcas, como Ford en los sistemas que menciona el manual, usan
secuencias de parpadeo que indican el tipo de avería.

## Dentro de la unidad de control

La unidad de control es **específica de cada modelo**: si se cambia, debe ser
por otra idéntica. Gestiona las bolsas frontales, los pretensores de los
cinturones y, si el vehículo los tiene, los airbags laterales. También
supervisa el sistema de forma continua y enciende el testigo si detecta una
falla. El manual le reconoce cinco elementos básicos.

<figure class="diagram">
<svg viewBox="0 0 760 470" role="img" aria-label="Diagrama de bloques del sistema airbag: la batería alimenta la unidad de control, que contiene el sensor de choque, el ASIC, el microprocesador, el sensor de seguridad y la reserva de energía; la unidad activa los pretensores con un primer umbral y, a través de la espiral del volante, los módulos del conductor y del acompañante con un segundo umbral, y enciende el testigo. Debajo, la secuencia de despliegue a 0, 15, 45, 80 y 150 milisegundos" style="width:100%;height:auto;font-family:inherit">
<rect x="0" y="0" width="760" height="470" rx="14" fill="#f8fafc"/>
<text x="380" y="32" text-anchor="middle" font-size="17" font-weight="700" fill="#0f172a">Cadena de disparo del airbag frontal</text>
<rect x="200" y="52" width="270" height="242" rx="10" fill="#f1f5f9" stroke="#334155" stroke-width="2"/>
<text x="335" y="74" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Unidad de control SRS</text>
<g stroke-width="2">
<rect x="214" y="88" width="116" height="42" rx="6" fill="#e0f2fe" stroke="#0369a1"/>
<rect x="346" y="88" width="110" height="42" rx="6" fill="#e2e8f0" stroke="#334155"/>
<rect x="280" y="150" width="176" height="42" rx="6" fill="#e2e8f0" stroke="#334155"/>
<rect x="214" y="212" width="116" height="42" rx="6" fill="#e0f2fe" stroke="#0369a1"/>
<rect x="346" y="212" width="110" height="42" rx="6" fill="#e2e8f0" stroke="#334155"/>
</g>
<g font-size="12" fill="#0f172a" text-anchor="middle">
<text x="272" y="106">Sensor de choque</text>
<text x="272" y="122" font-size="11" fill="#475569">acelerómetro</text>
<text x="401" y="106">ASIC</text>
<text x="401" y="122" font-size="11" fill="#475569">amplifica y filtra</text>
<text x="368" y="168">Microprocesador</text>
<text x="368" y="184" font-size="11" fill="#475569">compara dos umbrales</text>
<text x="272" y="230">Sensor de</text>
<text x="272" y="246">seguridad</text>
<text x="401" y="230">Reserva de</text>
<text x="401" y="246">energía</text>
</g>
<g stroke="#334155" stroke-width="1.8" fill="none">
<path d="M330 109 H340"/><path d="M401 130 V144"/><path d="M272 212 V171 H274"/>
</g>
<g fill="#334155"><path d="M340 104 L346 109 L340 114 Z"/><path d="M396 144 L401 150 L406 144 Z"/><path d="M274 166 L280 171 L274 176 Z"/></g>
<text x="335" y="278" text-anchor="middle" font-size="11" fill="#475569">Dispara solo si choque Y seguridad coinciden</text>
<g stroke-width="2">
<rect x="30" y="88" width="130" height="44" rx="6" fill="#e2e8f0" stroke="#334155"/>
<rect x="30" y="160" width="130" height="44" rx="6" fill="#e2e8f0" stroke="#334155"/>
<rect x="30" y="232" width="130" height="50" rx="6" fill="#f8fafc" stroke="#0369a1" stroke-dasharray="5 4"/>
</g>
<g font-size="12" fill="#0f172a" text-anchor="middle">
<text x="95" y="114">Batería 12 V</text>
<text x="95" y="186">Testigo SRS</text>
<text x="95" y="253">Sensores frontales</text>
<text x="95" y="269" font-size="11" fill="#475569">en unidades nuevas</text>
</g>
<g stroke="#334155" stroke-width="1.8" fill="none">
<path d="M160 110 H194"/><path d="M200 182 H166"/><path d="M160 257 H194"/>
</g>
<g fill="#334155"><path d="M194 105 L200 110 L194 115 Z"/><path d="M166 177 L160 182 L166 187 Z"/><path d="M194 252 L200 257 L194 262 Z"/></g>
<g stroke-width="2">
<rect x="540" y="62" width="190" height="42" rx="6" fill="#fef3c7" stroke="#b45309"/>
<rect x="540" y="122" width="190" height="40" rx="6" fill="#e2e8f0" stroke="#334155"/>
<rect x="540" y="176" width="190" height="48" rx="6" fill="#fef3c7" stroke="#b45309"/>
<rect x="540" y="242" width="190" height="42" rx="6" fill="#fef3c7" stroke="#b45309"/>
</g>
<g font-size="12" fill="#0f172a" text-anchor="middle">
<text x="635" y="88">Pretensores</text>
<text x="635" y="147">Espiral del volante</text>
<text x="635" y="196">Módulo del conductor</text>
<text x="635" y="212" font-size="11" fill="#475569">cápsula, generador y bolsa</text>
<text x="635" y="268">Módulo del acompañante</text>
</g>
<g stroke="#b45309" stroke-width="1.8" fill="none">
<path d="M470 83 H534"/><path d="M470 142 H534"/><path d="M635 162 V170"/><path d="M470 263 H534"/>
</g>
<g fill="#b45309"><path d="M534 78 L540 83 L534 88 Z"/><path d="M534 137 L540 142 L534 147 Z"/><path d="M630 170 L635 176 L640 170 Z"/><path d="M534 258 L540 263 L534 268 Z"/></g>
<g font-size="11" fill="#b45309" text-anchor="middle">
<text x="504" y="77">umbral 1</text>
<text x="504" y="136">umbral 2</text>
<text x="504" y="257">umbral 2</text>
</g>
<line x1="30" y1="312" x2="730" y2="312" stroke="#cbd5e1" stroke-width="1"/>
<text x="380" y="336" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Secuencia de despliegue del conductor (valores del manual)</text>
<line x1="80" y1="370" x2="670" y2="370" stroke="#334155" stroke-width="2.5"/>
<g fill="#b45309"><circle cx="80" cy="370" r="6"/><circle cx="227" cy="370" r="6"/><circle cx="375" cy="370" r="6"/><circle cx="522" cy="370" r="6"/><circle cx="670" cy="370" r="6"/></g>
<g font-size="13" font-weight="700" fill="#0f172a" text-anchor="middle">
<text x="80" y="358">0 ms</text><text x="227" y="358">15 ms</text><text x="375" y="358">45 ms</text><text x="522" y="358">80 ms</text><text x="670" y="358">150 ms</text>
</g>
<g font-size="11" fill="#0f172a" text-anchor="middle">
<text x="80" y="392">Impacto: la unidad</text><text x="80" y="406">ordena el disparo</text>
<text x="227" y="392">La bolsa rompe</text><text x="227" y="406">la cubierta</text>
<text x="375" y="392">Bolsa desplegada;</text><text x="375" y="406">contacto del ocupante</text>
<text x="522" y="392">Ocupante hundido;</text><text x="522" y="406">la bolsa purga gas</text>
<text x="670" y="392">Ocupante regresa;</text><text x="670" y="406">bolsa casi vacía</text>
</g>
<text x="380" y="446" text-anchor="middle" font-size="11" fill="#475569">Acompañante: el mismo ciclo con unos 5 ms de retardo. Escala de tiempo no proporcional.</text>
</svg>
<figcaption>Diagrama de bloques del sistema airbag descrito en el manual y secuencia de despliegue del conductor. El microprocesador activa los pretensores al superar un primer umbral y las bolsas al superar el segundo. Ilustración propia, simplificada; la arquitectura real (número de sensores, ubicación de la unidad, etapas) depende de cada fabricante.</figcaption>
</figure>

**Sensor de choque.** Mide la magnitud de la desaceleración. Es un sensor
micromecánico de silicio: cuatro piezorresistencias forman un puente de
Wheatstone sobre una pequeña placa. En reposo el puente está equilibrado y la
salida es cero; cuando la placa se deforma por una aceleración o
desaceleración, las resistencias cambian y aparece una tensión proporcional a
esa aceleración. Algunos fabricantes usan además sensores externos de tipo
imán y masa, que cierran dos contactos cuando el choque alcanza cierta
intensidad.

**Sensor de seguridad.** Es un interruptor electromecánico ajustado para que
sea imposible cerrarlo en la conducción normal. En el diseño del manual, un
cilindro imantado debe vencer la fuerza de un resorte para unir los contactos,
y eso exige una desaceleración superior a unos **2 g**. Su papel es el de una
segunda llave: aunque el sensor de choque diera una señal falsa por una
interferencia, sin el sensor de seguridad no hay disparo.

**Almacenador de energía.** Varios condensadores en paralelo forman una
reserva capaz de alimentar el sistema durante al menos **150 ms** si el choque
corta la alimentación de la batería. Es la razón por la que, después de
desconectar la batería, el sistema sigue siendo capaz de disparar durante un
tiempo.

**Microprocesador.** Evalúa las señales de los sensores y trabaja con dos
valores límite. Al superar el primero, activa los pretensores de los
cinturones; al superar el segundo, más alto, activa las bolsas.

**ASIC.** Es un circuito integrado de aplicación específica que amplifica y
filtra la señal del sensor de choque antes de que llegue al microprocesador.

Las unidades más nuevas que describe el manual suman dos sensores en la parte
delantera del vehículo, cerca del motor. Sus señales llegan en pocos
milisegundos y permiten estimar la velocidad y la deformación del impacto: en
unos **15 ms** el sistema ya distingue un golpe leve, que no requiere la
bolsa, de uno crítico, que requiere todos los sistemas de retención.

## Secuencia de despliegue

El ciclo completo de la figura dura unos 150 ms, menos que un parpadeo. Por
eso la bolsa sale con tanta violencia, y por eso el ocupante debe ir bien
sentado y con el cinturón puesto: a los 45 ms ya debe encontrar la bolsa
llena, no en pleno despliegue.

## Airbag de volumen variable y detección de ocupante

Los airbags **adaptativos** inflan según la severidad del impacto. Tienen dos
generadores y una bolsa dividida en dos cámaras por costuras que ceden. El
primer generador infla la cámara menor (unos 45 litros en el conductor y 90 en
el acompañante, según el manual) y el segundo, la mayor (unos 60 y 120
litros). Si un sensor en la hebilla indica que el ocupante no lleva cinturón,
las dos etapas se activan más rápido.

El asiento del acompañante puede detectar si está ocupado. El manual cita una
lámina sensora de dos capas conductoras que hace contacto con una presión
mínima de unos 20 kg, y sistemas que reconocen una silla infantil compatible y
desactivan la bolsa de esa plaza; otros usan una llave o un conmutador.

## Airbags laterales y de cabeza

El **airbag lateral** protege tórax y cadera. Va en el respaldo o en la
puerta, con bolsas de unos 10 a 30 litros, y solo se activa del lado del
impacto. El manual distingue tres formas de gestionarlo:

- **Con la unidad de control común**: el sensor de colisión lateral detecta el
  golpe y la unidad, la misma de los frontales y pretensores, decide el
  disparo; la señal debe coincidir con la del sensor de seguridad.
- **Sin unidad de control**: un sensor pirotécnico en la puerta dispara
  directamente el módulo cuando la deformación corresponde a unos 18 km/h, y
  está calibrado para no reaccionar a un simple golpe con un objeto.
- **Con caja electrónica por lado**: en el diseño del grupo PSA que cita el
  manual, cada lado tiene una caja independiente con su propia alimentación,
  reserva de energía y línea de diagnóstico.

Los **airbags de cabeza** complementan al lateral. El tubular se despliega
desde el techo en diagonal frente a la ventana y mantiene la cabeza casi
vertical. El de **cortina** cubre las plazas delanteras y traseras, protege
de vidrios y fragmentos, y va plegado en zigzag tras el forro del techo.
En el ejemplo del manual, su cartucho contiene argón y helio, que una carga
pirotécnica de unos 3 gramos calienta y expande.

## Normas de seguridad en el taller

El módulo es un **artículo pirotécnico**. Las reglas del manual, en lenguaje
de taller:

1. **Solo personal capacitado** trabaja en el sistema.
2. **Desconecte y aísle el borne negativo** de la batería y espere el tiempo
   que indique el fabricante para que se descargue la reserva de energía. El
   manual recomienda, como margen, alrededor de media hora.
3. **No mida el circuito del generador** con lámpara de prueba, voltímetro ni
   ohmímetro: la corriente de prueba puede bastar para encender la cápsula.
   El diagnóstico se hace con el escáner y las herramientas del fabricante.
4. **Deje el módulo desmontado con la cubierta hacia arriba**, sobre una
   superficie limpia y estable. Si se disparara boca abajo, el módulo saldría
   proyectado.
5. **Transporte el módulo con la bolsa hacia fuera del cuerpo**, nunca
   abrazado contra el pecho.
6. **No lo exponga a más de 90 °C**, ni a soldadura, ni a pintura al horno.
7. **No intente abrir el generador** ni golpear o perforar la cubierta.
8. **Sustituya toda pieza dañada o caída al suelo**, en especial los sensores
   de desaceleración, aunque no se vea el daño.
9. **Monte solo piezas nuevas e idénticas** a las originales.
10. **Instale el módulo apenas lo saque del almacén**; si no es posible, no lo
    deje sin vigilancia.
11. **Use guantes y gafas**: los residuos de un módulo disparado irritan la
    piel y los ojos.
12. **No pegue adhesivos ni ponga forros** sobre la cubierta; límpiela solo
    con un paño húmedo.

El manual menciona una vida útil de unos **10 años**. Era la práctica de
algunos fabricantes en los primeros sistemas; en muchos vehículos actuales no
hay plazo fijo, y la referencia es el manual del propietario.

## Pauta de diagnóstico del SRS

El testigo encendido es el síntoma; los códigos de diagnóstico dicen qué
falla. Una pauta general, subordinada al procedimiento del fabricante:

1. **Lea los códigos** con un escáner compatible con el módulo SRS, con el
   contacto puesto y sin desconectar nada. Anote activos e históricos; el
   principio general está en
   [el sistema de diagnóstico electrónico en vehículos](/posts/sistema-de-diagnostico-electronico-en-vehiculos/).
2. **Interprete el circuito señalado**: resistencia alta o baja en el
   circuito de un generador, cortocircuito a masa o a positivo, comunicación
   perdida con un sensor o evento de choque memorizado.
3. **Desactive el sistema** antes de tocar conectores: contacto quitado,
   negativo desconectado y tiempo de espera cumplido.
4. **Revise conectores y mazo**: los conectores bajo los asientos, la espiral
   y los tramos que rozan con la carrocería son los sospechosos habituales.
5. **Aísle la falla con el simulador** que especifique el fabricante,
   conectado en lugar del módulo. Si el código desaparece, el problema está en
   el módulo; si persiste, en el mazo, la espiral o la unidad.
6. **Reconecte en el orden del manual**: conectores primero y batería al
   final, con el contacto quitado y nadie en la trayectoria de las bolsas.
7. **Borre los códigos y verifique** que el testigo se apaga tras el
   autochequeo.

Una batería débil o con bornes sulfatados provoca caídas de tensión que la
unidad registra como falla de alimentación; compruebe la
[batería automotriz](/posts/bateria-automotriz-partes-funcionamiento-electrolito/)
antes de cambiar piezas.

Tras un despliegue se reemplazan los módulos disparados, los pretensores
activados y la unidad de control si guardó el evento (algunos fabricantes
permiten reprogramarla). Se revisan los sensores de impacto, su fijación y la
espiral. Disparar la bolsa del acompañante puede obligar a cambiar el tablero.

## Fin de vida del módulo y rescate

Un módulo sin disparar **nunca se tira a la chatarra**. El manual describe un
disparo controlado antes del desguace; aquí no se reproduce, porque solo debe
hacerlo personal capacitado con el procedimiento y las herramientas del
fabricante, bajo la normativa local. Si no lo tiene, entregue el módulo al
concesionario o a un gestor autorizado.

En un rescate con una bolsa sin disparar, el manual pide desconectar la
batería, llevar el asiento de la víctima hacia atrás, trabajar desde un
lateral, no dejar herramientas en la zona de expansión, no cortar la columna y
no golpear el módulo.

## Errores comunes

- **Medir el generador con un multímetro** "para ver si está bueno": es la
  forma más directa de provocar un disparo.
- **Trabajar sin esperar** tras desconectar la batería.
- **Apoyar el módulo boca abajo** o llevarlo contra el cuerpo.
- **Girar el volante con la espiral desconectada** o montarla sin centrar.
- **Empalmar un cable del mazo SRS** o usar un conector genérico.
- **Montar una unidad de control usada** o con un evento de choque memorizado.
- **Borrar los códigos sin reparar la causa.**

## Para seguir leyendo

El airbag forma parte de la seguridad electrónica del vehículo; lea
[cómo la electrónica mejora la seguridad en los automóviles](/posts/como-la-electronica-mejora-la-seguridad-en-los-automoviles-modernos/)
y, para la seguridad activa,
[los componentes del ESP, ABS y TCS](/posts/componentes-escenciales-del-eps-abs-tcs-vehiculos-modernos/).
Para los casos en que la bolsa no se abre, vea
[cómo funcionan los cojines de aire SRS](/posts/como-funcionan-los-cojines-de-aire-srs/).

**Fuentes:** manual didáctico "Sistemas de seguridad pasiva: el airbag",
publicado en
[Mecánico Automotriz](https://www.mecanicoautomotriz.org/1772-manual-bolsa-aire-airbag-partes-componentes-unidad-control),
secciones de componentes, unidad de control, airbag de volumen variable,
normas de seguridad, airbag lateral y de cabeza. Las velocidades, volúmenes,
tiempos y umbrales son los de los sistemas que describe el manual; los
propelentes sin azida, el sensor de vuelco y la pauta de diagnóstico con
escáner son criterios generales no incluidos en la fuente. Valores
referenciales; prevalece el manual de servicio del vehículo.
