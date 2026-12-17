---
title: "Sensor MAF: qué mide, tipos, valores de señal, limpieza y diagnóstico"
published: 2026-12-17
draft: false
featured: false
description: "Sensor MAF: qué mide, tipos (paleta, hilo caliente, Karman), voltaje o frecuencia de la señal, cómo probarlo y limpiarlo, códigos P0100–P0104 y su reemplazo."
category: mecanica-automotriz
formato: guia
nivel: intermedio
tags:
  - "sensor-maf"
  - "caudalimetro"
  - "inyeccion-electronica"
  - "diagnostico-obd"
  - "mecanica-automotriz"
image: https://res.cloudinary.com/vadks4nc/image/upload/f_auto,q_auto/mundo-ingenieria/inyeccion-electronica/sensor-maf-flujo-de-aire-funcionamiento-limpieza-diagnostico
author: redaccion-tecnica
reviewedBy: redaccion-tecnica
aiAssisted: true
faq:
  - q: "¿Puedo manejar con el sensor MAF desconectado?"
    a: "En muchos vehículos sí arranca y se mueve, porque la computadora detecta el circuito abierto, enciende el testigo Check Engine y pasa a un modo de emergencia: estima el aire con las rpm y la posición de la mariposa. La mezcla deja de ser precisa, el motor pierde respuesta y el consumo sube. Sirve para llegar al taller, no como solución."
  - q: "¿Cada cuánto se limpia el sensor MAF?"
    a: "No tiene un intervalo fijo de mantenimiento. Se revisa cuando hay síntomas o cuando se cambia el filtro de aire y se encuentra polvo o aceite en el ducto. Un filtro mal asentado, un filtro de alto flujo con exceso de aceite o un respiradero del cárter que manda vapores ensucian el elemento mucho antes; corregir esa causa vale más que limpiarlo seguido."
  - q: "¿En qué se diferencia el sensor MAF del sensor MAP?"
    a: "Los dos sirven para que la computadora calcule la carga del motor, pero llegan al dato por caminos distintos. El MAF mide directamente el aire que pasa por el ducto antes de la mariposa. El MAP mide la presión dentro del múltiple y la computadora calcula el aire con esa presión, las rpm y la temperatura. Hay motores que usan uno, otros el otro, y algunos llevan ambos."
  - q: "¿Por qué el sensor MAF falla sin marcar código?"
    a: "Porque el autodiagnóstico revisa sobre todo que la señal esté dentro de su rango eléctrico. Un elemento sucio o un ducto con basura dan una señal creíble, solo que equivocada, y la computadora la acepta. Lo que delata el problema son los datos en vivo: ajustes de combustible altos, lectura de aire baja para las rpm o una respuesta lenta al acelerar."
  - q: "¿Sirve un sensor MAF genérico o de otra marca?"
    a: "Solo si tiene la misma curva de calibración que el original, no basta con que el conector encaje. Un sensor con otra curva entrega un voltaje distinto para el mismo aire y la mezcla queda corrida. Lo más seguro es buscar por el número de parte grabado en el sensor o en el catálogo del fabricante del repuesto, y confirmar la lectura con escáner después de instalarlo."
sources:
  - title: "Curso de sensores de flujo de aire — Mecánico Automotriz"
    url: "https://www.mecanicoautomotriz.org/950-curso-sensores-de-flujo-de-aire"
  - title: "Manual: cambio de caudalímetro estropeado por uno Pierburg de Mercedes-Benz — Mecánico Automotriz"
    url: "https://www.mecanicoautomotriz.org/126-manual-mercedes-cambio-caudalimetro-estropeado-pierburg"
related:
  - sensor-map-funcionamiento-voltaje-sintomas-diagnostico
  - pruebas-sensores-inyeccion-electronica-gasolina-multimetro
  - sonda-lambda-sensor-oxigeno-tipos-funcionamiento-diagnostico
---

El **sensor MAF** (del inglés *Mass Air Flow*, flujo de masa de aire) mide
cuánto aire entra al motor para que la computadora calcule el combustible y el
encendido. También se le llama **caudalímetro** o **sensor de flujo de aire**.
Cuando se ensucia o falla, el motor puede temblar, titubear al acelerar,
quedar pobre o rico y, en algunos casos, apagarse sin dejar un solo código
guardado.

La base son dos documentos publicados en Mecánico Automotriz: el curso de
sensores de flujo de aire de Beto Booster (encendidoelectronico.com) y un
manual de reemplazo de un caudalímetro averiado por uno Pierburg en un Seat
Córdoba TDI, con una lectura real de escáner.

## Qué es el sensor MAF y qué mide

El curso lo ubica en el ducto de entrada, **entre el filtro de aire y el
cuerpo de aceleración**, donde mide todo el aire fresco antes de la mariposa.
Con ese dato la PCM calcula la **carga del motor**, es decir, cuánto trabajo
está haciendo, y la usa para tres decisiones:

- cuánto combustible inyectar;
- cuándo saltar la chispa en cada cilindro;
- cuándo hacer los cambios de la transmisión automática, en los diseños que
  así lo prevén; el curso cita como ejemplo muchas camionetas **Jeep y Ford**.

Un matiz: el curso habla del "volumen" de aire, pero para la mezcla importa
la **masa**. Un litro de aire frío o a nivel del mar pesa más que uno caliente
o en la Ciudad de México. El hilo y la película caliente miden masa
directamente; la paleta y el Karman Vortex miden volumen, y la PCM lo corrige
con la temperatura del aire.

## Tipos de sensor MAF y de flujo de aire

El curso distingue tres familias: dos antiguas, la **paleta (VAF)** y el
**Karman Vortex**, y la más común, el MAF de **hilo caliente**. A ellas se suma
la película caliente, hoy dominante.

| Tipo | Principio | Qué mide | Señal hacia la PCM |
|---|---|---|---|
| Paleta (VAF) | Un plato movido por el aire gira un potenciómetro | Volumen | Voltaje variable, sube o baja según el diseño |
| Karman Vortex | Cuenta los remolinos que forma un generador de vórtices | Volumen (velocidad del aire) | Onda cuadrada de 5 V; la frecuencia sube con el flujo |
| Hilo caliente | Un hilo de platino caliente se enfría con el aire | Masa | Voltaje que sube con el flujo |
| Película caliente | Igual que el hilo, con el elemento sobre un sustrato | Masa | Voltaje o frecuencia, según el modelo |

### Sensor MAF de hilo caliente

Según el curso, sus componentes principales son un **termistor**, un **cable
de platino de alta temperatura** y un **circuito de control electrónico**. El
termistor mide la temperatura del aire que entra; el circuito mantiene el
hilo de platino a una temperatura constante respecto de ese termistor.

Cuando entra más aire, el hilo se enfría y el circuito le manda más corriente
en milisegundos. El mismo circuito convierte esa corriente en la señal de
voltaje: más aire, más corriente y más voltaje. El esquema del curso lo
muestra como un puente de resistencias con un transistor de potencia.

El sensor lleva en su cuerpo el **sensor de temperatura del aire (IAT)**. El
curso hace una observación muy útil para leer diagramas: el MAF tiene **un
cable de masa solo para él** y otro **exclusivo para el IAT**, sin compartirlo
con ningún otro sensor. En su diagrama, un **relevador alimenta al MAF con
voltaje de batería**, no con la referencia de 5 V que usan sensores como el
[TPS](/posts/sensor-tps-funcionamiento-voltaje-sintomas-diagnostico/).

### Película caliente

El curso no la trata aparte, pero usa el mismo principio: el elemento
calefactor va impreso sobre una pequeña placa en lugar de un hilo suelto, lo
que lo hace más resistente a la vibración. Muchos caudalímetros modernos son
sondas de inserción atornilladas dentro del tubo, como las del caso Pierburg.

### Sensor de paleta (VAF)

Según el curso, fue muy común a principios de los noventa y ya no se usa en
vehículos modernos. El aire empuja un **plato medidor** contra un resorte de
retorno; un **plato compensador** unido a él trabaja en una cámara de
amortiguamiento que frena las vibraciones. El giro mueve el deslizador de un
**potenciómetro**, y la señal cambia en proporción al aire. Lleva además
conducto de derivación, tornillo de ajuste de ralentí, sensor IAT y, en
algunas marcas, interruptor de la bomba. Tres detalles del curso:

- Una segunda resistencia, **r2, en paralelo con el potenciómetro principal
  r1**, mantiene una señal si r1 se abre.
- En algunas marcas, el **interruptor de la bomba** se cierra cuando empieza a
  pasar aire y mantiene la bomba funcionando con el motor encendido.
- El **tornillo de ralentí** viene sellado con una tapa resistente. El curso
  recomienda no quitarla nunca, porque se puede dañar el sensor de forma
  irreversible.

### Karman Vortex

Un **generador de vórtices** produce una estela de remolinos, como las olas
que deja una lancha; cuanto más rápido pasa el aire, más remolinos por
segundo. En el diseño del curso, los remolinos mueven un **pequeño espejo** a
través de un orificio direccionador de presión, y un **LED** y un
**fototransistor** leen ese vaivén. El resultado es una **onda cuadrada de
5 V** cuya frecuencia sube con el flujo. El curso destaca que este sensor **no
restringe el paso del aire**, a diferencia de la paleta.

<figure class="diagram">
<svg viewBox="0 0 760 430" role="img" aria-label="Recorrido del aire: filtro de aire, sensor MAF, cuerpo de aceleración, múltiple de admisión y cilindros. El sensor MAF envía su señal a la PCM, que la usa para inyección, encendido y, en algunos vehículos, cambios de la transmisión. Abajo, el principio del hilo caliente y una curva de voltaje de salida frente a masa de aire en gramos por segundo, que no parte de cero y se aplana con mucho flujo" style="width:100%;height:auto;font-family:inherit">
<rect x="0" y="0" width="760" height="430" rx="14" fill="#f8fafc"/>
<text x="380" y="30" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">Dónde mide el sensor MAF y qué señal entrega</text>
<rect x="30" y="55" width="120" height="50" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
<text x="90" y="85" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Filtro de aire</text>
<rect x="178" y="55" width="120" height="50" rx="8" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
<text x="238" y="85" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Sensor MAF</text>
<rect x="326" y="55" width="120" height="50" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
<text x="386" y="77" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Cuerpo de</text>
<text x="386" y="94" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">aceleración</text>
<rect x="474" y="55" width="120" height="50" rx="8" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
<text x="534" y="77" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Múltiple de</text>
<text x="534" y="94" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">admisión</text>
<rect x="622" y="55" width="110" height="50" rx="8" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>
<text x="677" y="85" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Cilindros</text>
<line x1="150" y1="80" x2="168" y2="80" stroke="#0369a1" stroke-width="3"/>
<path d="M166 74 L176 80 L166 86 Z" fill="#0369a1"/>
<line x1="298" y1="80" x2="316" y2="80" stroke="#0369a1" stroke-width="3"/>
<path d="M314 74 L324 80 L314 86 Z" fill="#0369a1"/>
<line x1="446" y1="80" x2="464" y2="80" stroke="#0369a1" stroke-width="3"/>
<path d="M462 74 L472 80 L462 86 Z" fill="#0369a1"/>
<line x1="594" y1="80" x2="612" y2="80" stroke="#0369a1" stroke-width="3"/>
<path d="M610 74 L620 80 L610 86 Z" fill="#0369a1"/>
<line x1="238" y1="105" x2="238" y2="150" stroke="#b45309" stroke-width="2" stroke-dasharray="5 4"/>
<path d="M232 146 L238 156 L244 146 Z" fill="#b45309"/>
<text x="248" y="128" font-size="11" fill="#b45309">señal + IAT</text>
<text x="40" y="128" font-size="11" fill="#334155">+B por relevador,</text>
<text x="40" y="143" font-size="11" fill="#334155">masa exclusiva del MAF</text>
<rect x="178" y="156" width="120" height="44" rx="8" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/>
<text x="238" y="183" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">PCM</text>
<line x1="298" y1="178" x2="330" y2="178" stroke="#0369a1" stroke-width="2"/>
<text x="338" y="173" font-size="12" fill="#0f172a">Calcula la carga: inyección, avance de encendido</text>
<text x="338" y="190" font-size="12" fill="#0f172a">y, en algunos vehículos, cambios de la transmisión</text>
<rect x="30" y="222" width="372" height="188" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
<text x="46" y="246" font-size="13" font-weight="700" fill="#0f172a">Principio del hilo caliente</text>
<text x="46" y="270" font-size="12" fill="#0f172a">1. El hilo de platino se mantiene a temperatura</text>
<text x="62" y="286" font-size="12" fill="#0f172a">constante respecto del termistor de aire.</text>
<text x="46" y="308" font-size="12" fill="#0f172a">2. Más aire lo enfría; el circuito sube la corriente.</text>
<text x="46" y="330" font-size="12" fill="#0f172a">3. Esa corriente se convierte en señal de voltaje.</text>
<text x="46" y="360" font-size="12" fill="#334155">Karman Vortex: onda cuadrada de 5 V, más aire = más Hz</text>
<text x="46" y="382" font-size="12" fill="#334155">Paleta (VAF): potenciómetro; según el diseño,</text>
<text x="46" y="398" font-size="12" fill="#334155">la señal sube o baja al abrirse el plato</text>
<rect x="418" y="222" width="314" height="188" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
<text x="434" y="246" font-size="13" font-weight="700" fill="#0f172a">Curva típica del hilo caliente</text>
<line x1="460" y1="370" x2="712" y2="370" stroke="#334155" stroke-width="2"/>
<line x1="460" y1="370" x2="460" y2="262" stroke="#334155" stroke-width="2"/>
<text x="466" y="270" font-size="11" fill="#334155">Voltaje (V)</text>
<text x="712" y="392" text-anchor="end" font-size="11" fill="#334155">Masa de aire (g/s)</text>
<path d="M460 345 Q520 290 600 278 T708 266" fill="none" stroke="#b45309" stroke-width="3"/>
<circle cx="460" cy="345" r="4" fill="#b45309"/>
<text x="470" y="358" font-size="11" fill="#b45309">no parte de 0 V</text>
<text x="600" y="300" font-size="11" fill="#334155">se aplana con</text>
<text x="600" y="314" font-size="11" fill="#334155">mucho flujo</text>
</svg>
<figcaption>El sensor MAF va entre el filtro y el cuerpo de aceleración; la PCM usa su señal para calcular la carga del motor. Abajo, el principio del hilo caliente y la forma de su curva de salida. Ilustración propia basada en los esquemas del curso de sensores de flujo de aire; no a escala.</figcaption>
</figure>

## Valores de la señal: voltaje o frecuencia frente al flujo de aire

Cada tipo habla un "idioma" distinto. Esto muestran las gráficas del curso:

| Sensor | Alimentación | Comportamiento de la señal |
|---|---|---|
| Hilo caliente | Voltaje de batería por relevador | Sube con la masa de aire (g/s); no parte de 0 V y se aplana con mucho flujo |
| Paleta, primer diseño | Voltaje de batería | Sube desde casi 0 V conforme abre el plato, por debajo de la línea de batería |
| Paleta, segundo diseño | 5 V | Baja desde casi 5 V hacia cerca de 0 V conforme abre el plato |
| Karman Vortex | 5 V | Onda cuadrada de 5 V; sube la frecuencia, no el voltaje |

Dos lecturas prácticas de esa tabla:

- La curva del hilo caliente **no empieza en cero**: con el motor apagado y la
  llave en contacto, un MAF sano ya entrega algo de voltaje. Una lectura de
  0 V exactos apunta al circuito, no al aire.
- En el VAF, el curso advierte que hay sensores de **4 o 5 cables** y dos
  diseños con señal opuesta. Antes de medir, consulte el diagrama para saber
  qué hace cada cable.

El curso no da voltajes por régimen para un vehículo concreto: dependen de
cada calibración. Para valores de referencia de varios sensores, vea las
[pruebas de sensores de inyección con multímetro](/posts/pruebas-sensores-inyeccion-electronica-gasolina-multimetro/).


## Ejemplo práctico: del escáner a g/s y kg/h

En el manual de reemplazo, después de instalar el caudalímetro Pierburg en el
Seat Córdoba TDI de 90 CV, el autor abre con VAG-COM el **grupo de medición
010** y lee:

- masa de aire (*Mass Air Flow*): **210,0 mg/R**;
- presión barométrica: **1010 mbar**;
- presión del múltiple: 1010 mbar, es decir, sin presión de turbo.

En estos diésel la unidad indica **miligramos de aire por carrera de
admisión** (por cilindro y por ciclo). Para compararla con los g/s de un
escáner genérico, supondremos un motor de cuatro cilindros a **900 rpm** en
ralentí; el manual no indica las rpm.

1. En un motor de cuatro tiempos, cada cilindro aspira una vez cada dos
   vueltas. Admisiones por segundo = (900 ÷ 60) × (4 ÷ 2) = 15 × 2 = **30**.
2. Masa de aire por segundo = 210 mg × 30 = 6.300 mg/s = **6,3 g/s**.
3. Por hora: 6,3 g/s × 3.600 s = 22.680 g/h ≈ **22,7 kg/h**.

¿Es razonable? El TDI de 90 CV es un motor de 1,9 litros, unos 0,475 litros
por cilindro; con aire a 1010 mbar y unos 20 °C (cerca de 1,2 g/L), llenarlo requeriría unos
0,475 × 1,2 ≈ **570 mg**. Los 210 mg son cerca de un 37 % de ese llenado: el
resto lo ocupa gas de escape, porque en ralentí estos diésel trabajan con
mucha [recirculación EGR](/posts/valvula-egr-recirculacion-gases-escape-funcionamiento-fallas/).

Ahora con carga. Suponga que a **3.000 rpm** el escáner marca **700 mg** por
carrera (valor ilustrativo, no del manual):

- Admisiones por segundo = (3.000 ÷ 60) × 2 = **100**.
- Masa = 700 mg × 100 = 70.000 mg/s = **70 g/s ≈ 252 kg/h**.

Como 700 mg supera los 570 mg que caben a presión atmosférica, esa lectura
solo es posible con el turbo soplando: contrastar el MAF con la presión del
múltiple es una buena prueba de coherencia. Para conocer la
cilindrada unitaria de otro motor, use la
[calculadora de cilindrada](/herramientas/calculadora-de-cilindrada-motor/).

## Cómo probar el sensor MAF paso a paso

El curso divide el diagnóstico en revisiones **visual, de circuito y del
componente**:

1. **Revise el conducto.** Con el conducto obstruido, advierte el curso, el
   motor enciende pero tiembla y puede apagarse **sin guardar código DTC**.
2. **Mida la alimentación.** Llave en contacto (ON), multímetro en voltaje de
   corriente directa: la terminal **+B** debe tener voltaje de batería. Si
   falta, revise el relevador y su fusible.
3. **Pruebe las masas.** El conector del curso tiene cinco terminales: +B,
   masa, señal MAF, señal del termistor (IAT) y masa. Verifique en ohmios cada
   masa hasta la PCM; el curso menciona que un Power Probe también sirve.
4. **Lea la señal** entre la terminal de señal y masa: debe subir de inmediato
   al acelerar y volver al soltar.
5. **Prueba de banco.** Según el curso, la mayoría de los MAF se verifican
   fuera del vehículo: voltaje y masa en las terminales correctas (con el
   diagrama), voltímetro en la señal y se **sopla aire** sobre el elemento. La
   señal debe subir.
6. **Si es Karman Vortex**, mida frecuencia con un multímetro con escala en
   hertz o, mejor, con osciloscopio, como pide el curso.

Con escáner, compare la lectura de aire con las rpm y los ajustes de
combustible (*fuel trims*). Si el motor lleva también
[sensor MAP](/posts/sensor-map-funcionamiento-voltaje-sintomas-diagnostico/),
contrastar ambos ayuda a decidir cuál miente.

## Cómo limpiar el sensor MAF

La limpieza tiene sentido cuando el elemento está sucio y la parte eléctrica
responde. Las pautas generales del oficio son:

- Motor apagado y frío, conector desconectado; retire el sensor sin tocar el
  elemento.
- Use limpiador específico para MAF, que se evapora sin residuo; no use
  limpiador de carburador ni de frenos.
- Rocíe a distancia y deje secar por completo antes de conectarlo.
- Nada de aire comprimido, cepillos ni hisopos: el hilo se rompe.
- Revise el filtro, su asiento y el respiradero del cárter: algo dejó pasar
  polvo o aceite.

Si después de limpiarlo la lectura sigue baja o lenta, el elemento está
degradado y conviene reemplazarlo.

## Síntomas de un sensor MAF dañado y diagnóstico

Si el MAF lee menos aire del que entra, la mezcla queda **pobre**; si lee de
más, **rica**. La
[sonda lambda](/posts/sonda-lambda-sensor-oxigeno-tipos-funcionamiento-diagnostico/)
corrige solo hasta cierto punto, y al acelerar el error se nota antes.

| Síntoma | Causa probable | Qué revisar |
|---|---|---|
| Enciende, tiembla y se apaga sin código | Conducto del sensor obstruido (caso del curso) | Rejilla y conducto del MAF |
| Titubeo o tirón al acelerar | Elemento sucio, respuesta lenta | Señal al acelerar de golpe, con osciloscopio |
| Mezcla pobre, ajustes de combustible altos | MAF lee de menos o hay aire falso después del sensor | Mangueras entre el MAF y la mariposa |
| Mezcla rica, consumo alto, humo negro | MAF lee de más o señal alterada | Comparar lectura con rpm y carga |
| Falta de fuerza en diésel | La unidad limita el combustible por poco aire medido | Lectura en mg por carrera frente a lo pedido |
| No arranca (sensor de paleta) | Interruptor de bomba que no cierra | Circuito de la bomba en el VAF |
| Check Engine con P0100–P0104 | Circuito, alimentación o señal fuera de rango | Pruebas de +B, masas y señal |

### Códigos P0100 a P0104

Son los códigos genéricos OBD II del circuito de masa o volumen de aire. El
texto exacto varía según el fabricante:

| Código | Significado general | Primera revisión |
|---|---|---|
| P0100 | Falla en el circuito del sensor MAF | Conector, cables, alimentación |
| P0101 | Rango o desempeño fuera de lo esperado | Suciedad, aire falso, ducto obstruido |
| P0102 | Señal baja | Falta de +B, masa abierta, señal a masa |
| P0103 | Señal alta | Corto a voltaje, masa de señal deficiente |
| P0104 | Señal intermitente | Conector flojo o sulfatado, cable roto |

Para entender cómo decide la computadora que un valor está fuera de rango,
consulte el
[principio del OBD](/posts/principio-del-obd-como-funciona-el-diagnostico-a-bordo-vehiculos/).

## Reemplazo del sensor MAF: el caso del caudalímetro Pierburg

El manual de reemplazo documenta un caso real: un caudalímetro **Bosch**
averiado en un **Seat Córdoba TDI de 90 CV**, sustituido por un **Pierburg**
comprado en un concesionario Mercedes-Benz. Aunque el título habla de
Mercedes, el vehículo es un Seat; Mercedes solo aparece como vendedor y
marca grabada en el repuesto. Los datos del manual:

- **Referencia:** A 611 094 00 48, con el número Pierburg 7.22684.00 grabado
  en el cuerpo.
- **Herramienta:** llave Torx **T20 inviolable** (de seguridad, con orificio
  central).
- **Montaje:** dos tornillos Torx; el sensor sale con facilidad. El autor
  dejó las dos patillas de anclaje del Pierburg porque entraba sin problema y
  quedaba mejor fijado.
- **Comprobación:** con VAG-COM, la unidad de motor (VAG 038 906 018 EE)
  mostró **0 fallas** y el grupo 010, los 210 mg del ejemplo.
- **Prueba en carretera:** correcta; según el autor, también se probó en el
  TDI de 110 CV.

En la foto comparativa, el Bosch y el Pierburg tienen cuerpos distintos. Es
la experiencia de un usuario, no una equivalencia oficial: confirme el número
de parte en el catálogo antes de repetirlo en otro motor.

## Precio del sensor MAF: qué lo encarece

En el manual, el Pierburg costó **89,98 euros** en el concesionario y el juego
de llaves Torx, 7 euros, precios de su época en España. Hoy el precio depende
de si es de concesionario o de marca de equipo original con el mismo número de
parte, de si se vende con tubo o solo como sonda de inserción, y del tipo: un
VAF de paleta ya es difícil de conseguir nuevo. Desconfíe de los sensores muy
baratos sin marca: si su curva no coincide con la original, la mezcla queda
corrida aunque no marque código.

## Sensor MAF para Tsuru 3, Jetta A4, Chevy y Nissan D21

Las fuentes no dan datos de estos modelos, así que la forma segura de acertar
es la misma para todos:

- **Confirme que su motor usa MAF.** Muchos motores pequeños calculan la carga
  con un sensor MAP; si el ducto antes de la mariposa no tiene sensor, busque
  el MAP en el múltiple.
- **Busque por número de parte**, no por modelo: un mismo modelo puede tener
  motores y años con sensores distintos.
- **Cuente los cables y revise el diagrama** para saber si la señal es de
  voltaje o de frecuencia.
- **En el Jetta A4**, distinga las versiones de gasolina de las TDI: usan
  caudalímetros diferentes.
- **En vehículos con más años**, como muchos Tsuru y D21, revise antes
  conectores, ducto y mangueras: un ducto roto después del sensor imita a un
  MAF dañado.

## Errores comunes

- **Cambiar el sensor por un código P0101 sin buscar aire falso.** Una
  manguera rota después del MAF deja pasar aire que no se mide.
- **Medir un Karman Vortex con escala de voltaje.**
- **Revisar solo una masa.** El MAF y el IAT tienen masas separadas; una puede
  estar bien y la otra no.
- **Tocar el hilo o usar aire comprimido al limpiarlo.**
- **No verificar la lectura tras el cambio**, como sí hizo con escáner el autor
  del manual.

## Para seguir leyendo

Siga con el
[sensor MAP](/posts/sensor-map-funcionamiento-voltaje-sintomas-diagnostico/),
que mide la carga por otro camino, y con la
[sonda lambda](/posts/sonda-lambda-sensor-oxigeno-tipos-funcionamiento-diagnostico/),
que vigila el resultado de la mezcla.

**Fuentes:** curso de sensores de flujo de aire de Beto Booster
(encendidoelectronico.com), publicado en
[Mecánico Automotriz](https://www.mecanicoautomotriz.org/950-curso-sensores-de-flujo-de-aire),
del que salen los tipos de sensor, sus componentes, los circuitos, la forma de
las curvas de señal y las pruebas; y el manual de cambio de caudalímetro por
uno Pierburg, también publicado en
[Mecánico Automotriz](https://www.mecanicoautomotriz.org/126-manual-mercedes-cambio-caudalimetro-estropeado-pierburg),
del que salen la referencia, la herramienta, el procedimiento, el precio y la
lectura de VAG-COM. La película caliente, la limpieza, los códigos OBD, los
supuestos de rpm y los cálculos son criterio general no incluido en las
fuentes. Valores referenciales; prevalece el manual de servicio del vehículo.
