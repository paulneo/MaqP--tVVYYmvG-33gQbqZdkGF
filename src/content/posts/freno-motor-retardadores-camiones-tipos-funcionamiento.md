---
title: "Freno motor y retardadores en camiones: tipos y funcionamiento"
published: 2026-12-03
draft: false
featured: false
description: "Freno de escape, freno de compresión y retardadores hidráulico y electromagnético: cómo funcionan, cuánto frenan en una pendiente y cómo diagnosticar fallas."
category: maquinaria-pesada
formato: guia
nivel: intermedio
tags:
  - "freno-motor"
  - "retardador"
  - "freno-de-escape"
  - "freno-hidrodinamico"
  - "camiones"
image: https://res.cloudinary.com/vadks4nc/image/upload/f_auto,q_auto/mundo-ingenieria/frenos/freno-motor-retardadores-camiones-tipos-funcionamiento
author: servicio-campo
reviewedBy: servicio-campo
aiAssisted: true
faq:
  - q: "¿Cuál es la diferencia entre el freno de escape y el freno motor de compresión?"
    a: "El freno de escape cierra una mariposa en el tubo de escape y obliga a los pistones a empujar contra esa contrapresión. El de compresión, conocido como tipo Jake o, en Volvo, VEB, actúa sobre las válvulas de escape: deja que el pistón comprima el aire y lo libera justo antes del punto muerto superior, de modo que esa energía no regresa al cigüeñal. El segundo suele frenar bastante más, y algunos sistemas combinan los dos."
  - q: "¿Puede un retardador detener por completo el camión?"
    a: "No. Tanto el freno motor como los retardadores hidráulico y electromagnético solo reducen o mantienen la velocidad, y su fuerza cae mucho a baja velocidad. Para detener el vehículo y para inmovilizarlo siempre se usan los frenos de servicio y el de estacionamiento."
  - q: "¿Por qué el retardador hidráulico se desconecta solo en una bajada larga?"
    a: "Porque descarga su calor en el refrigerante del motor. Cuando los sensores de entrada o salida del retardador detectan temperatura excesiva, en el sistema descrito por la fuente alrededor de 95 °C, la unidad de control lo desconecta de forma gradual y avisa con una luz intermitente. Llevar el motor a un régimen más alto hace que la bomba de agua y el ventilador muevan más refrigerante y aire, y retrasa esa desconexión."
  - q: "¿Por qué el freno motor no funciona con el camión vacío?"
    a: "En muchos camiones con suspensión neumática o frenos electrónicos, un sensor de carga reduce o anula el freno auxiliar cuando el vehículo va descargado, para que las ruedas traseras no se bloqueen. En el sistema Volvo descrito en la fuente, con el camión vacío se desactiva el freno de compresión y solo queda el regulador de presión de escape. No es una falla: es una protección."
  - q: "¿A qué régimen conviene bajar una pendiente con freno motor?"
    a: "En la parte alta del rango de revoluciones que permita el fabricante, sin pasarse de la zona roja. El freno motor frena más cuanto más rápido gira el motor. Para el retardador hidráulico, la fuente recomienda unas 1.700 a 1.800 r.p.m. en camiones de 450 hp o más, para que el sistema de enfriamiento pueda evacuar el calor."
sources:
  - title: "Manual: frenos de motor y retardadores — Mecánico Automotriz"
    url: "https://www.mecanicoautomotriz.org/567-manual-mecanica-automotriz-frenos-motores-retardadores"
  - title: "Manual: freno motor, diagnóstico de averías en camiones Volvo — Maquinarias Pesadas"
    url: "https://www.maquinariaspesadas.org/blog/2261-manual-freno-motor-diagnostico-averias-fallas-camiones-volvo-funcionamiento"
related:
  - frenos-de-aire-camiones-componentes-funcionamiento
  - frenos-abs-camiones-tractos-componentes-mantenimiento
  - caja-cambios-volvo-camiones-sincronizada-vt2214b
---

Un camión cargado que baja una cuesta larga acumula una cantidad de energía
que los frenos de servicio no pueden absorber de forma continua. Si el
conductor lo intenta, las balatas (fricciones) y los tambores se calientan,
pierden eficacia y llega el momento en que el pedal ya no frena. Para eso
existen los **frenos auxiliares**, también llamados frenos continuos o de
resistencia: el **freno motor**, en sus versiones de escape y de compresión, y
los **retardadores** (ralentizadores), hidráulicos o electromagnéticos.

Esta guía explica cómo funciona cada uno, cuánta potencia hay que disipar en
una pendiente, cómo usarlos al bajar y cómo diagnosticar sus fallas. Se basa
en un trabajo técnico con pruebas en carretera de un tractocamión de 55
toneladas y en una información de servicio de Volvo para los motores D9A,
D12D y D16C, cuyos datos se presentan como ejemplo de esa marca. Los frenos
auxiliares complementan a los
[frenos de aire](/posts/frenos-de-aire-camiones-componentes-funcionamiento/),
no los reemplazan.

## Por qué los frenos de servicio no bastan en una bajada

Al bajar a velocidad constante, toda la energía potencial que pierde el
camión tiene que salir en forma de calor. Los frenos de servicio la generan
por fricción en tambores o discos de masa limitada, que solo se enfrían con
el aire. Con el uso continuo aparece el **desvanecimiento** (fading): el
material de fricción pierde coeficiente con la temperatura, el tambor se
dilata y se aleja de la zapata, y la carrera de las cámaras aumenta.

Las pruebas de la fuente lo muestran. Bajando 12,2 km con solo freno motor y
frenos de servicio, las fricciones del eje trasero llegaron a unos
**170 °C**. En el mismo tramo, con el freno hidrodinámico, quedaron en unos
**60 °C** al inicio y **55 °C** al final.

Los frenos auxiliares convierten la energía en calor en otro lugar: en el
aire del escape, en el refrigerante del motor o en rotores ventilados, sin
desgastar piezas de fricción.

## Dónde actúa cada freno auxiliar

<figure class="diagram">
<svg viewBox="0 0 760 410" role="img" aria-label="Tren motriz de un camión de izquierda a derecha: motor con freno de compresión en las válvulas, tubo de escape con mariposa del freno de escape, caja de cambios con retardador hidráulico a la salida, eje cardán con retardador electromagnético y eje motriz; abajo, a dónde va el calor de cada uno" style="width:100%;height:auto;font-family:inherit">
<rect x="0" y="0" width="760" height="410" rx="14" fill="#f8fafc"/>
<text x="380" y="30" text-anchor="middle" font-size="17" font-weight="700" fill="#0f172a">Dónde actúa cada freno auxiliar</text>
<path d="M150 150 L150 82 L330 82" stroke="#64748b" stroke-width="10" fill="none" stroke-linejoin="round"/>
<circle cx="250" cy="82" r="13" fill="#fee2e2" stroke="#b91c1c" stroke-width="2.5"/>
<path d="M241 91 L259 73" stroke="#b91c1c" stroke-width="3"/>
<text x="250" y="58" text-anchor="middle" font-size="12" font-weight="700" fill="#b91c1c">② Freno de escape (mariposa)</text>
<text x="342" y="86" font-size="11" fill="#475569">Escape</text>
<rect x="40" y="150" width="150" height="110" rx="10" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
<text x="115" y="198" text-anchor="middle" font-size="15" font-weight="700" fill="#0f172a">Motor</text>
<text x="115" y="218" text-anchor="middle" font-size="11" fill="#334155">válvulas de escape</text>
<text x="115" y="282" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">① Freno de compresión</text>
<rect x="200" y="170" width="110" height="70" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
<text x="255" y="203" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Caja de</text>
<text x="255" y="220" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">cambios</text>
<rect x="320" y="175" width="70" height="60" rx="8" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.5"/>
<text x="355" y="210" text-anchor="middle" font-size="16" font-weight="700" fill="#0369a1">③</text>
<text x="355" y="258" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">③ Retardador</text>
<text x="355" y="274" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">hidráulico</text>
<path d="M390 205 L658 205" stroke="#334155" stroke-width="7" fill="none"/>
<text x="440" y="195" text-anchor="middle" font-size="11" fill="#475569">eje cardán</text>
<rect x="488" y="165" width="12" height="80" rx="3" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>
<rect x="540" y="165" width="12" height="80" rx="3" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>
<rect x="505" y="180" width="30" height="50" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
<text x="520" y="210" text-anchor="middle" font-size="14" font-weight="700" fill="#b45309">④</text>
<text x="520" y="266" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">④ Retardador</text>
<text x="520" y="282" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">electromagnético</text>
<path d="M680 140 L680 270" stroke="#334155" stroke-width="6" fill="none"/>
<rect x="666" y="118" width="28" height="40" rx="5" fill="#334155"/>
<rect x="666" y="252" width="28" height="40" rx="5" fill="#334155"/>
<circle cx="680" cy="205" r="22" fill="#e2e8f0" stroke="#334155" stroke-width="2.5"/>
<text x="680" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Eje motriz</text>
<rect x="30" y="310" width="700" height="84" rx="8" fill="#f1f5f9" stroke="#334155" stroke-width="1.5"/>
<g font-size="12" fill="#0f172a">
<text x="46" y="334">① y ②: el calor sale con el aire por el escape; su fuerza depende del régimen y de la marcha.</text>
<text x="46" y="356">③: el calor pasa al refrigerante del motor; la unidad de control lo desconecta si se recalienta.</text>
<text x="46" y="378">④: el calor queda en los rotores y se disipa al aire por sus aletas; pierde fuerza en caliente.</text>
</g>
</svg>
<figcaption>Ubicación de los cuatro frenos auxiliares en el tren motriz y destino del calor de cada uno. El retardador hidráulico también puede ir montado en medio del cardán. Esquema simplificado, ilustración propia.</figcaption>
</figure>

## Freno de escape (mariposa)

Es el sistema más simple: una **válvula de mariposa** o chapaleta en el tubo
de escape, normalmente junto a la turbina del turbo. Al activarla estrangula
los gases y crea una contrapresión contra la que los pistones deben empujar
en cada carrera de escape; el motor pierde velocidad y, con él, el vehículo.

En el ejemplo Volvo, el regulador de presión de escape (ATR) tiene una caja
de mariposa, la mariposa y un cilindro neumático. El aire llega del sistema
neumático por una válvula reguladora **PWM** (modulación por ancho de pulso)
que entrega entre **50 y 750 kPa** de presión de control. Ese regulador
también se cierra parcialmente en ralentí para **mantener el motor
caliente**, así que una mariposa trabada puede notarse primero como un motor
que tarda en calentar.

## Freno motor de compresión (tipo Jake o VEB)

El freno de compresión modifica el funcionamiento de las válvulas de escape.
En marcha normal, el pistón comprime el aire, se inyecta el combustible y la
combustión empuja el pistón hacia abajo. Con el freno activado no se inyecta
combustible, y **justo antes del punto muerto superior** se abre la válvula de
escape: el aire comprimido escapa por el tubo de escape y la energía gastada en
comprimirlo no regresa al cigüeñal. El motor trabaja como un **compresor que
absorbe potencia**, y ese efecto llega a las ruedas motrices como retención.

Se le llama freno tipo **Jake**, por la marca Jacobs que lo popularizó. En
Volvo, el **VCB** (Volvo Compression Brake) tiene un árbol de levas con una
**leva de carga** y una **de descompresión** adicionales por cada leva de
escape, balancines con un pistón hidráulico y una válvula de retención, y una
**válvula reguladora de presión de aceite** en el eje de balancines.

En marcha normal, la reguladora deja el eje de balancines a unos **100 kPa**,
suficiente para lubricar; el balancín conserva su juego y las levas extra no
alcanzan la válvula. Al activar el freno, una electroválvula abre un drenaje y
el eje recibe la presión completa del sistema. La válvula de retención se
cierra, el pistón del balancín elimina el juego y las levas extra empiezan a
trabajar: la de carga abre la válvula para que la contrapresión del escape
meta más aire en el cilindro, y la de descompresión la abre justo antes del
punto muerto superior para "pinchar" la compresión.

El **VEB** (Volvo Engine Brake) combina el VCB con el regulador de presión de
escape, cuya contrapresión refuerza la carga del cilindro.

## Retardador hidráulico (hidrodinámico, intarder)

El retardador hidrodinámico frena con aceite. Tiene una **carcasa**, un
**rotor** unido al árbol de transmisión, un **estator** fijo a la carcasa y un
**depósito de aceite**. Cuando el conductor lo acciona, aire comprimido empuja
el aceite del depósito hacia la cámara entre rotor y estator. El rotor acelera
el aceite y lo lanza contra los álabes del estator, donde se frena. La energía
cinética del vehículo se convierte en calor en el aceite, y un
**intercambiador** lo pasa al refrigerante del motor. El principio es el
mismo del acoplamiento hidráulico de Föttinger.

La fuente distingue tres montajes: **focal**, atornillado a la salida de la
caja de cambios; **libre**, intercalado entre dos cardanes cortos sobre
soportes al chasis; y **offline**, con un acople especial cuando no hay
espacio para los otros dos. Cuando viene integrado de fábrica en la caja se
le llama **intarder**, por su denominación comercial más conocida.

El enfriamiento es el límite real del sistema. En la instalación descrita, el
refrigerante sale del radiador, pasa por el retardador, luego por el motor y
vuelve al radiador; hay que agregar unos **5 litros** más de refrigerante.
Dos sensores miden la temperatura a la entrada y a la salida, y la unidad de
control **desconecta el retardador gradualmente** cuando se acerca a unos
**95 °C**, según la configuración, con una luz intermitente de aviso. No lo
corta de golpe porque perder la retención en plena bajada sería peligroso.

La fuente indica un par de frenado de **4.000 N·m**, unas 2.950 lb·ft según la
[calculadora de presión y torque](/herramientas/conversor-presion-torque/).

## Retardador electromagnético (tipo Telma)

El retardador electromagnético, conocido por la marca Telma, va en el cardán. Tiene un **núcleo de bobinas fijo al chasis** y
**rotores** que giran con el eje cardán. Al energizar las bobinas se genera un
campo magnético que induce corrientes en los rotores y se opone a su giro.
Frena sin contacto entre piezas, por lo que no hay desgaste por fricción.

El calor queda en los rotores, que se enfrían con el aire que pasa por sus
**aletas** al girar. Se recuperan mientras el camión circula sin usarlo y
pierden fuerza cuando están muy calientes.

## Comparación de los frenos auxiliares

La potencia real depende del motor y del fabricante, así que la tabla
compara comportamientos, no cifras de catálogo.

| Característica | Freno de escape | Freno de compresión | Retardador hidráulico | Retardador electromagnético |
| --- | --- | --- | --- | --- |
| Dónde actúa | Tubo de escape | Válvulas de escape del motor | Salida de caja o cardán | Cardán |
| Adónde va el calor | Gases de escape | Aire de escape | Refrigerante del motor | Aire, por las aletas del rotor |
| Retención relativa | Baja | Media a alta | Alta | Media a alta |
| Depende de la marcha y el régimen | Mucho | Mucho | Poco (depende de la velocidad del cardán) | Poco (depende de la velocidad del cardán) |
| A baja velocidad | Débil | Débil si el régimen cae | Muy débil | Débil |
| Límite en uso continuo | Régimen del motor | Régimen del motor | Temperatura del refrigerante | Temperatura de los rotores |

Los sistemas se combinan. En las pruebas de la fuente, sobre 12,2 km con
480 m de desnivel (3,9 % de pendiente media) y unas 55 toneladas:

| Prueba | Velocidad media | Aplicaciones del freno de servicio | Energía en frenos de servicio |
| --- | --- | --- | --- |
| 1. Freno motor y frenos de servicio | 34,0 km/h | 81 | Referencia |
| 2. Retardador hidráulico y frenos de servicio | 43,7 km/h (+28,5 %) | 26 | 68 % menos |
| 3. Retardador, freno motor y frenos de servicio | 36,3 km/h (+6,8 %) | 7 | 92 % menos |

El motor se mantuvo en 210 °F (99 °C). La fuente estima que, bien usados,
freno motor y retardador estiran la revisión de fricciones de 40.000 km a más
de 200.000 km en las rutas montañosas de Guatemala donde se hizo la prueba.

## Ejemplo resuelto: cuánta potencia hay que disipar en la bajada

Tomemos los datos de la prueba: masa **m = 55.000 kg**, pendiente **3,9 %** y
una velocidad constante de **40 km/h** (v = 11,11 m/s).

**1. Ángulo.** Una pendiente de 3,9 % es tan θ = 0,039: θ = 2,23° y
sen θ = 0,0390.

**2. Potencia de la gravedad.** La componente del peso a lo largo de la
pendiente empuja al camión cuesta abajo:

P = m · g · v · sen θ = 55.000 × 9,81 × 11,11 × 0,0390 ≈ **234 kW**

**3. Lo que se resta solo.** Con un coeficiente de rodadura supuesto de
0,007, la rodadura absorbe 3.774 N × 11,11 m/s ≈ **42 kW**; con un área
frontal por coeficiente aerodinámico supuesta de 6 m², el aire absorbe unos
**5 kW**. Quedan 234 − 42 − 5 ≈ **187 kW** para los frenos, de servicio o
auxiliares, durante toda la bajada.

**4. Energía total.** Los 12,2 km a 40 km/h duran 1.098 s (18,3 min). La
energía potencial es m · g · h = 55.000 × 9,81 × 480 ≈ **259 MJ**; menos
rodadura (46 MJ) y aire (5 MJ), quedan unos **207 MJ** para los frenos.

**5. ¿Alcanza el retardador?** Con los 4.000 N·m de la fuente, un radio de
rueda supuesto de 0,52 m y un diferencial supuesto de 4,10:1, el cardán gira
a unas 837 r.p.m. (87,6 rad/s). La retención máxima sería P = T · ω = 4.000 ×
87,6 ≈ **350 kW**, más que los 187 kW necesarios. El límite práctico es el
enfriamiento: el motor debe evacuar 187 kW adicionales durante 18 minutos.

**6. ¿Y si los frenos de servicio cargan con la diferencia?** Si el freno
auxiliar solo absorbiera 120 kW, los frenos de servicio tendrían que disipar
67 kW × 1.098 s ≈ **73 MJ**. Con 20 tambores supuestos de 45 kg (900 kg de
hierro fundido, 460 J/kg·K) y sin contar el enfriamiento:

ΔT = 73.000.000 / (900 × 460) ≈ **177 °C** de aumento

Sin ningún freno auxiliar, el aumento teórico sería de unos **495 °C**. El
aire enfría y la cifra real es menor, pero el orden de magnitud explica el
desvanecimiento. Los valores supuestos son ilustrativos.

## Cómo usar el freno motor y los retardadores en una pendiente larga

1. **Elija la marcha antes de bajar**, no a mitad de la cuesta: con el
   motor en régimen alto, el freno de escape y el de compresión retienen más.
2. **Active los frenos auxiliares desde el inicio.** La fuente recomienda
   fijar la velocidad con el retardador y sumar el freno motor.
3. **Con retardador hidráulico, régimen alto:** unas 1.700 a 1.800 r.p.m. en
   motores de 450 hp o más, según la fuente.
4. **Vigile la temperatura del motor.** Cerca de 210 °F (99 °C), suba el
   régimen y reduzca la velocidad con los frenos de servicio.
5. **Use los frenos de servicio para reducir o detenerse**, con aplicaciones
   firmes y breves.
6. **En calzada resbaladiza, cuidado:** los frenos auxiliares actúan sobre el
   eje motriz y pueden hacer patinar sus ruedas. El
   [ABS](/posts/frenos-abs-camiones-tractos-componentes-mantenimiento/) los
   corta al detectar bloqueo, pero no reemplaza la prudencia.

## Ejemplo Volvo: condiciones para que el freno motor se active

Para que el ATR de Volvo se active deben cumplirse todas estas condiciones:

- Pedal de embrague sin presionar.
- Régimen del motor sobre **900 r.p.m.** (sobre **1.000 r.p.m.** para el VCB).
- Velocidad del vehículo superior a **5 km/h**.
- Sensores de rueda del ABS o EBS sin bloqueo detectado.
- Palanca de cambios fuera de punto muerto.
- Para el VCB, además: aceite a más de **55 °C** o **60 °C** según la versión
  del sensor y presión de carga del turbo inferior a **50 kPa**.

Con un sensor de carga, el freno auxiliar se anula o reduce con el camión
vacío (con VEB queda solo el regulador de escape). Con el mando del
ralentizador el efecto sube por escalones de **40, 70 y 100 %**; en la
posición A se dosifica con el pedal de freno y en la B, solo con caja
automática, se aplica el efecto pleno y la caja reduce marchas.

## Diagnóstico de fallas

Antes de cambiar piezas, lea los códigos de falla y compruebe las condiciones
de activación con la herramienta de diagnóstico. Volvo ordena el diagnóstico
en una lista de control para no reemplazar componentes en buen estado.

| Síntoma | Causa probable | Qué comprobar |
| --- | --- | --- |
| El freno motor no entra nunca | Alguna condición de activación no se cumple | Embrague, régimen, velocidad, punto muerto, temperatura de aceite, sensor de carga (vacío), códigos |
| No funciona con semirremolque sin ABS | Cable de luces del remolque desconectado | Conexión de 7 polos en la toma del remolque |
| Freno de escape débil o nulo | Falta de aire o mariposa trabada | Alimentación de la válvula reguladora (unos 700 kPa en el ejemplo Volvo), mangueras sin pliegues, presión de control |
| La mariposa no completa su recorrido | Eje agarrotado, disco dañado o carbonilla | Carrera del cilindro: mínimo 29 mm en el ejemplo Volvo |
| Freno de compresión débil | Presión de aceite baja en el eje de balancines | En el ejemplo Volvo, 200 a 400 kPa con el freno activado; tapones y juntas de la válvula reguladora |
| Freno de compresión irregular | Juego excesivo de bujes o pistón de balancín pegado | Buje de balancín máx. 0,08 mm y buje del rodillo máx. 0,1 mm (Volvo); libre movimiento del pistón y de la válvula de retención |
| Freno de compresión activo unos instantes al arrancar | Pistón de la válvula reguladora pegado | Limpieza interna de la válvula; aceite muy sucio |
| Retardador hidráulico se desconecta en bajadas | Refrigerante caliente | Nivel de refrigerante, régimen del motor, radiador y ventilador, sensores de temperatura |
| Retardador hidráulico con poca fuerza | Nivel de aceite bajo o fuga de aire de mando | Nivel de aceite del retardador, presión de aire, fugas |
| Retardador electromagnético pierde fuerza tras uso largo | Rotores calientes | Normal en caliente; si ocurre en frío, revise alimentación eléctrica y conexiones de las bobinas |

Con alimentación correcta pero presión de control fuera de tolerancia, Volvo
indica revisar conectores y luego cambiar la válvula reguladora. En psi,
700 kPa son unos 102 psi.

## Errores comunes

- **Bajar en marcha larga confiando en el freno motor.** Con el régimen bajo,
  el freno de escape y el de compresión apenas retienen.
- **Arrastrar el pedal toda la bajada.** Es la receta del desvanecimiento.
- **Ignorar la luz del retardador.** Si parpadea, está por desconectarse:
  reduzca la velocidad antes de quedarse sin retención.
- **Tomar una protección por falla.** Camión vacío, aceite frío o remolque
  sin conectar anulan el freno auxiliar a propósito.
- **Cambiar la electroválvula sin medir** las presiones de alimentación y de
  control.
- **Descuidar el aceite del motor**, que si está sucio puede trabar la
  reguladora del freno de compresión.

## Correcciones a la fuente

El trabajo sobre frenos de motor sitúa a Föttinger "a principios del siglo
XIX"; sus patentes del acoplamiento hidráulico son de comienzos del **siglo
XX**. Su gráfico de energía en frenos de servicio rotula 216,4; 68,9 y 17,5
kJ, cifras incompatibles con los cerca de 207 MJ del descenso, por lo que aquí
solo se usan las reducciones relativas. Y 12,2 km en 17:23 min dan 42,1 km/h,
no los 43,7 km/h de su barra.

## Para seguir leyendo

El ajuste de las zapatas que sufren el desvanecimiento está en
[frenos de tambor](/posts/frenos-de-tambor-zapatas-ajuste-freno-estacionamiento/),
y la elección de marcha depende de la caja: vea la
[caja de cambios Volvo de camión](/posts/caja-cambios-volvo-camiones-sincronizada-vt2214b/).
Para los principios de fricción y presión, lea
[funcionamiento del sistema de frenos](/posts/funcionamiento-del-sistema-de-frenos-principios-hidraulicos-y-fallos/).

**Fuentes:** trabajo técnico sobre frenos de motor y retardadores publicado en
[Mecánico Automotriz](https://www.mecanicoautomotriz.org/567-manual-mecanica-automotriz-frenos-motores-retardadores),
e información de servicio de Volvo Truck Corporation sobre diagnóstico de
averías del freno motor (D9A, D12D, D16C) publicada en
[Maquinarias Pesadas](https://www.maquinariaspesadas.org/blog/2261-manual-freno-motor-diagnostico-averias-fallas-camiones-volvo-funcionamiento).
Los supuestos del ejemplo resuelto son propios. Valores referenciales; prevalece el manual de
servicio del vehículo.
