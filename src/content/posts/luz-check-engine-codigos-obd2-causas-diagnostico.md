---
title: "Luz check engine encendida: causas y cómo leer los códigos OBD2"
published: 2026-12-17
draft: false
featured: false
description: "Luz check engine encendida o parpadeando: qué significa, cómo leer los códigos OBD2 con escáner, los más comunes, imagen fija, monitores y cuándo detenerse."
category: mecanica-automotriz
formato: guia
nivel: intermedio
tags:
  - "luz-check-engine"
  - "codigos-obd2"
  - "diagnostico-obd"
  - "inyeccion-electronica"
  - "mecanica-automotriz"
image: https://res.cloudinary.com/vadks4nc/image/upload/f_auto,q_auto/mundo-ingenieria/inyeccion-electronica/luz-check-engine-codigos-obd2-causas-diagnostico
author: redaccion-tecnica
reviewedBy: redaccion-tecnica
aiAssisted: true
faq:
  - q: "¿Cuánto tiempo puedo manejar con la luz check engine encendida?"
    a: "No hay un plazo fijo. Si el testigo está fijo y el motor anda bien, puede circular con prudencia unos días mientras consigue que le lean el código, aunque un consumo alto o una falla sin atender pueden dañar otras piezas. Si parpadea, la recomendación cambia: baje la carga, no acelere a fondo y no siga el viaje, porque el convertidor catalítico se puede recalentar en pocos kilómetros."
  - q: "¿Desconectar la batería apaga la luz check engine?"
    a: "En muchos autos sí, pero no lo recomendamos como método. Se pierde la memoria de adaptación de la computadora, se borran la imagen fija y los resultados de los monitores, y en algunos modelos hay que reprogramar radio, ventanillas o el ralentí. Además, si la falla sigue presente, el testigo volverá a encenderse. Lo correcto es leer el código, reparar y borrar con escáner."
  - q: "¿Un tapón de gasolina flojo puede encender la luz check engine?"
    a: "Sí. El sistema EVAP revisa que el tanque y sus mangueras no dejen escapar vapores, y un tapón mal cerrado o con el empaque dañado se interpreta como fuga. Suele aparecer un código del grupo P0440 a P0456. Apriete el tapón hasta que haga clic y revise el empaque; el testigo no se apaga en el momento, sino después de varios ciclos de manejo sin que el monitor detecte la fuga."
  - q: "¿Qué escáner necesito para leer los códigos OBD2?"
    a: "Para códigos genéricos basta un lector OBD2 económico o una interfaz Bluetooth con una aplicación en el teléfono, siempre que sea compatible con el protocolo de su vehículo (la mayoría de los lectores actuales los detectan solos). Para códigos propios del fabricante, datos ampliados, pruebas activas o aprendizajes hace falta un escáner de taller o el equipo de la marca."
  - q: "¿Por qué la luz check engine se apagó sola?"
    a: "Porque la falla dejó de aparecer. Cuando un monitor vuelve a probar el sistema en varios ciclos de manejo consecutivos y no encuentra el problema, la computadora apaga el testigo por su cuenta, pero el código queda guardado en el historial durante un tiempo. Es frecuente con fallas intermitentes, conectores flojos o un tapón de combustible que se volvió a cerrar bien."
sources:
  - title: "Manual: diagnóstico del motor, DTC, códigos OBD y función de respaldo — Mecánico Automotriz"
    url: "https://www.mecanicoautomotriz.org/1223-manual-diagnostico-motor-dtc-obd-codigos-funcion-respaldo"
  - title: "Manual: sistema de diagnóstico a bordo OBD II, funciones e información — Mecánico Automotriz"
    url: "https://www.mecanicoautomotriz.org/1644-manual-sistema-diagnostico-bordo-obd-ii-funciones-informacion"
  - title: "Manual: diagnóstico OBD del sistema de control del motor de gasolina — Mecánico Automotriz"
    url: "https://www.mecanicoautomotriz.org/1173-manual-diagnostico-obd-sistema-control-motor-gasolina"
  - title: "Curso: diagnóstico a bordo OBD I, II y III, tecnología, detalles y aplicaciones — Mecánico Automotriz"
    url: "https://www.mecanicoautomotriz.org/1712-curso-diagnostico-a-bordo-obd-i-ii-iii-tecnologia-detalles-aplicaciones"
related:
  - principio-del-obd-como-funciona-el-diagnostico-a-bordo-vehiculos
  - sonda-lambda-sensor-oxigeno-tipos-funcionamiento-diagnostico
  - bujias-encendido-grado-termico-instalacion-diagnostico
---

Ver la **luz check engine encendida** preocupa, pero no siempre significa lo
mismo. Si está fija, la computadora del motor detectó una falla y guardó un
código; si parpadea, avisa de fallas de encendido que pueden destruir el
convertidor catalítico. Aquí verá cómo distinguir los dos casos, cómo leer los
códigos OBD2, qué significan los más comunes, para qué sirven la imagen fija y
los monitores, y por qué el testigo vuelve después de borrarlo.

La base son dos módulos de capacitación de Toyota sobre el diagnóstico del
motor de gasolina (con el mismo contenido), un trabajo académico sobre OBD II
con su anexo de códigos y un curso de diagnóstico a bordo OBD I, II y III de
AutoXray. Lo que no viene de ellos se indica como criterio general.

## Qué es la luz check engine (MIL)

Su nombre técnico es **MIL** (*Malfunction Indicator Lamp*, luz indicadora de
fallas). El manual de Toyota explica que la unidad de control del motor (ECU,
PCM o computadora) vigila sin parar cada sensor y actuador; cuando detecta una
avería, la registra como un **DTC** (código de diagnóstico) y enciende la MIL,
también llamada luz de "inspección del motor". El trabajo sobre OBD II precisa
que el OBD no detecta las fallas: las detectan las unidades de control, y el
OBD las almacena, avisa y da acceso a ellas.

La ECU trabaja con tensiones. En el ejemplo de Toyota, la señal del sensor de
temperatura del refrigerante (THW) es normal entre **0,1 y 4,8 V**; por debajo
de 0,1 V la ECU interpreta un cortocircuito y por encima de 4,8 V un cable
cortado. Una señal dentro del rango que no corresponde a la condición real
también puede ser falla; por eso cada código tiene sus propias condiciones de
detección.

**La prueba del foco.** Según el mismo manual, la MIL se enciende con el
contacto en ON y el motor parado, y se apaga cuando el motor supera las
**400 rpm** (con una histéresis de 200 rpm). Si no se enciende al dar
contacto, revise el foco o su circuito: un testigo fundido oculta cualquier
falla.

## Luz check engine encendida fija: qué significa

Un testigo fijo con el motor en marcha indica un código confirmado. El manual
de Toyota describe dos lógicas:

- **Un ciclo de manejo.** La falla aparece una vez y la ECU enciende la MIL;
  en ese momento guarda el DTC y la **imagen fija** (*freeze frame*).
- **Dos ciclos.** La primera vez la falla queda como **código pendiente**, sin
  encender el testigo. Si se repite en el siguiente ciclo, se enciende la MIL;
  si no, el pendiente se borra. Se usa sobre todo en fallas de emisiones.

El curso de AutoXray da el criterio de la norma: la MIL se enciende cuando la
falla eleva las emisiones a **1,5 veces el límite** de la prueba FTP; los
monitores continuos confirman en el primer viaje y los no continuos en el
segundo. Y el manual de Toyota advierte que hay códigos que se guardan **sin
encender la MIL**: si el motor se comporta raro, conecte el escáner aunque el
tablero no muestre nada.

## Luz check engine parpadea: falla de encendido y catalizador

Este caso no se debe ignorar. El manual de Toyota es explícito: si se detecta
una **falla de encendido que podría dañar el convertidor catalítico**, la MIL
parpadea; si la falla disminuye, deja de parpadear y queda fija. El curso de
AutoXray indica que las fallas de encendido se evalúan cada **1.000
revoluciones** del cigüeñal, así que el aviso llega rápido.

La razón, en términos generales: un cilindro que no quema la mezcla manda
combustible crudo al escape, que termina de arder dentro del catalizador. El
monolito se recalienta y se puede fundir o agrietar.

### Luz check engine parpadea y pierde fuerza

Si además el auto "no jala", hay cilindros que no trabajan y la ECU puede
estar protegiendo el motor. El manual de Toyota describe la **función a prueba
de fallos** (fail-safe): ante una señal anómala, la ECU la sustituye por un
valor fijo o corta algo para evitar daños o el recalentamiento del
catalizador.

| Señal anómala | Respuesta de la ECU (ejemplo Toyota) |
|---|---|
| IGF (confirmación de encendido) | Corta la inyección |
| PIM (presión del múltiple) o VG (caudalímetro) | Inyección y avance fijos o calculados con mariposa y rpm |
| VTA (posición de la mariposa) | Valor estándar de 0° o 25° |
| THW (temperatura del refrigerante) | Toma 80 °C |
| THA (temperatura del aire de admisión) | Toma 20 °C |
| KNK (sensor de detonación) | Retraso del encendido al máximo |

Si falla el propio microprocesador, entra el **modo de respaldo**: con el motor
en marcha, la inyección se fija en 3,5 o 6,0 ms según la mariposa (20 ms al
arrancar) y el avance en unos 7° antes del PMS. Se enciende la MIL, pero **no
se guarda ningún DTC**. Los valores cambian según el modelo; en cualquier caso,
el motor rinde mucho menos.

## ¿Luz check engine amarilla o roja?

En la mayoría de los vehículos la MIL es **amarilla o ámbar**: pide atención
pronto, no detenerse de inmediato. Los testigos **rojos** suelen ser otros
avisos (presión de aceite, temperatura, carga de batería o frenos) y sí piden
detenerse en un lugar seguro y apagar el motor. Algunas marcas usan un motor en
rojo para fallas graves; consulte el manual del propietario.

## Cómo leer los códigos OBD2: conector DLC y escáner

Antes de 1996 cada fabricante tenía su conector y sus códigos; el trabajo
sobre OBD II explica que ese año se estandarizaron ambos. La cronología del
curso de AutoXray da OBD II en todo Estados Unidos desde **1996**, EOBD en
Europa desde **2000** y, en México, un plan de **2006** para los autos de la
Zona Metropolitana del Valle de México. En autos mexicanos más antiguos puede
encontrar conectores OBD I propios de cada marca.

El conector se llama **DLC** (*Data Link Connector*), sigue la norma
ISO 15031-3, es trapezoidal, de 16 pines, y el curso lo ubica en el tablero
del lado del conductor, por lo general bajo el volante.

<figure class="diagram">
<svg viewBox="0 0 760 440" role="img" aria-label="Esquema del conector OBD2 de 16 pines con la función de los pines 2, 4, 5, 6, 7, 10, 14, 15 y 16, y desglose del código P0301: P tren motriz, 0 código genérico SAE, 3 sistema de encendido, 01 cilindro 1. Abajo, la diferencia entre MIL fija y MIL parpadeando" style="width:100%;height:auto;font-family:inherit">
<rect x="0" y="0" width="760" height="440" rx="14" fill="#f8fafc"/>
<text x="380" y="32" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">Conector OBD2 (DLC) y lectura de un código de falla</text>
<text x="190" y="64" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">DLC de 16 pines (ISO 15031-3)</text>
<path d="M40 78 H340 L310 196 H70 Z" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
<rect x="72" y="100" width="20" height="24" rx="3" fill="#ffffff" stroke="#64748b"/>
<text x="82" y="117" text-anchor="middle" font-size="11" fill="#334155">1</text>
<rect x="103" y="100" width="20" height="24" rx="3" fill="#fde68a" stroke="#b45309"/>
<text x="113" y="117" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">2</text>
<rect x="134" y="100" width="20" height="24" rx="3" fill="#ffffff" stroke="#64748b"/>
<text x="144" y="117" text-anchor="middle" font-size="11" fill="#334155">3</text>
<rect x="165" y="100" width="20" height="24" rx="3" fill="#cbd5e1" stroke="#334155"/>
<text x="175" y="117" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">4</text>
<rect x="196" y="100" width="20" height="24" rx="3" fill="#cbd5e1" stroke="#334155"/>
<text x="206" y="117" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">5</text>
<rect x="227" y="100" width="20" height="24" rx="3" fill="#bfdbfe" stroke="#1d4ed8"/>
<text x="237" y="117" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">6</text>
<rect x="258" y="100" width="20" height="24" rx="3" fill="#bbf7d0" stroke="#15803d"/>
<text x="268" y="117" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">7</text>
<rect x="289" y="100" width="20" height="24" rx="3" fill="#ffffff" stroke="#64748b"/>
<text x="299" y="117" text-anchor="middle" font-size="11" fill="#334155">8</text>
<rect x="72" y="148" width="20" height="24" rx="3" fill="#ffffff" stroke="#64748b"/>
<text x="82" y="165" text-anchor="middle" font-size="11" fill="#334155">9</text>
<rect x="103" y="148" width="20" height="24" rx="3" fill="#fde68a" stroke="#b45309"/>
<text x="113" y="165" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">10</text>
<rect x="134" y="148" width="20" height="24" rx="3" fill="#ffffff" stroke="#64748b"/>
<text x="144" y="165" text-anchor="middle" font-size="10" fill="#334155">11</text>
<rect x="165" y="148" width="20" height="24" rx="3" fill="#ffffff" stroke="#64748b"/>
<text x="175" y="165" text-anchor="middle" font-size="10" fill="#334155">12</text>
<rect x="196" y="148" width="20" height="24" rx="3" fill="#ffffff" stroke="#64748b"/>
<text x="206" y="165" text-anchor="middle" font-size="10" fill="#334155">13</text>
<rect x="227" y="148" width="20" height="24" rx="3" fill="#bfdbfe" stroke="#1d4ed8"/>
<text x="237" y="165" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">14</text>
<rect x="258" y="148" width="20" height="24" rx="3" fill="#bbf7d0" stroke="#15803d"/>
<text x="268" y="165" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">15</text>
<rect x="289" y="148" width="20" height="24" rx="3" fill="#fecaca" stroke="#b91c1c"/>
<text x="299" y="165" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">16</text>
<text x="40" y="228" font-size="12" fill="#0f172a"><tspan font-weight="700">16:</tspan> + batería (12 V)</text>
<text x="40" y="250" font-size="12" fill="#0f172a"><tspan font-weight="700">4 / 5:</tspan> masa de chasis / masa de señal</text>
<text x="40" y="272" font-size="12" fill="#0f172a"><tspan font-weight="700">6 / 14:</tspan> CAN alto / CAN bajo</text>
<text x="40" y="294" font-size="12" fill="#0f172a"><tspan font-weight="700">7 / 15:</tspan> ISO 9141-2 línea K / línea L</text>
<text x="40" y="316" font-size="12" fill="#0f172a"><tspan font-weight="700">2 / 10:</tspan> SAE J1850 bus + / bus −</text>
<line x1="372" y1="56" x2="372" y2="326" stroke="#cbd5e1" stroke-width="1"/>
<text x="565" y="64" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">Ejemplo: código P0301</text>
<rect x="455" y="76" width="34" height="40" rx="6" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/>
<text x="472" y="105" text-anchor="middle" font-size="24" font-weight="700" fill="#0f172a">P</text>
<rect x="495" y="76" width="34" height="40" rx="6" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>
<text x="512" y="105" text-anchor="middle" font-size="24" font-weight="700" fill="#0f172a">0</text>
<rect x="535" y="76" width="34" height="40" rx="6" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
<text x="552" y="105" text-anchor="middle" font-size="24" font-weight="700" fill="#0f172a">3</text>
<rect x="575" y="76" width="74" height="40" rx="6" fill="#fee2e2" stroke="#b91c1c" stroke-width="2"/>
<text x="612" y="105" text-anchor="middle" font-size="24" font-weight="700" fill="#0f172a">01</text>
<rect x="392" y="134" width="40" height="36" rx="6" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/>
<text x="412" y="158" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">P</text>
<text x="444" y="149" font-size="12" font-weight="700" fill="#0f172a">Sistema: P = tren motriz</text>
<text x="444" y="166" font-size="11" fill="#334155">B carrocería · C chasis · U red de comunicación</text>
<rect x="392" y="182" width="40" height="36" rx="6" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>
<text x="412" y="206" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">0</text>
<text x="444" y="197" font-size="12" font-weight="700" fill="#0f172a">Tipo: 0 = genérico SAE</text>
<text x="444" y="214" font-size="11" fill="#334155">1 = propio del fabricante</text>
<rect x="392" y="230" width="40" height="36" rx="6" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
<text x="412" y="254" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">3</text>
<text x="444" y="245" font-size="12" font-weight="700" fill="#0f172a">Subsistema: 3 = encendido, fallas de encendido</text>
<text x="444" y="262" font-size="11" fill="#334155">1-2 aire y combustible · 4 emisiones · 7-8 transmisión</text>
<rect x="392" y="278" width="40" height="36" rx="6" fill="#fee2e2" stroke="#b91c1c" stroke-width="2"/>
<text x="412" y="302" text-anchor="middle" font-size="15" font-weight="700" fill="#0f172a">01</text>
<text x="444" y="293" font-size="12" font-weight="700" fill="#0f172a">Falla específica: 01</text>
<text x="444" y="310" font-size="11" fill="#334155">falla de encendido detectada en el cilindro 1</text>
<rect x="30" y="342" width="700" height="80" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
<circle cx="52" cy="368" r="7" fill="#f59e0b"/>
<text x="68" y="372" font-size="12" fill="#0f172a"><tspan font-weight="700">MIL fija:</tspan> código confirmado y guardado con su imagen fija. Lea el código pronto.</text>
<circle cx="52" cy="398" r="7" fill="none" stroke="#f59e0b" stroke-width="3" stroke-dasharray="4 3"/>
<text x="68" y="402" font-size="12" fill="#0f172a"><tspan font-weight="700">MIL parpadeando:</tspan> fallas de encendido que pueden dañar el catalizador. Baje la carga y no siga.</text>
</svg>
<figcaption>Pines del conector OBD2 según el trabajo sobre OBD II y el curso de AutoXray, y estructura del código según el mismo curso. Ilustración propia; el conector no está a escala y no todos los vehículos usan todos los pines.</figcaption>
</figure>


### Paso a paso con un escáner

1. Con el contacto apagado, conecte el escáner o la interfaz Bluetooth.
2. Ponga el contacto en ON sin arrancar, o con el motor en ralentí si el
   equipo lo pide.
3. Lea los códigos **confirmados** y los **pendientes**.
4. Abra la **imagen fija** de cada código y fotografíe los datos.
5. No borre nada hasta terminar el diagnóstico.

El curso distingue los **datos genéricos**, entre **15 y 27 parámetros** para
cualquier marca, de los **datos ampliados** del fabricante, que llegan a 30 o
60, y hasta 100 o más. Un lector económico basta para el código, pero un
[comprobador de mano](/posts/comprobador-de-mano-herramienta-clave-para-el-diagnostico-automotriz/)
o escáner de taller ayuda mucho más a encontrar la causa.

En los Toyota antiguos, el manual explica cómo leer códigos de **2 dígitos**
sin escáner: se puentean los terminales TE1 y E1 (TC y CG) con el cable de
servicio SST 09843-18020 o 09843-18040 y la MIL "cuenta" el código con pulsos
de 0,5 s, 1,5 s de pausa entre dígitos, 2,5 s entre códigos y 4,5 s antes de
repetir. En muchos vehículos con DLC3 ya no funciona.

## Cómo se forma un código OBD2: P, B, C y U

Los **códigos de falla OBD2** tienen cinco caracteres. El esquema del trabajo
sobre OBD II y del curso de AutoXray es este:

| Posición | Qué indica | Valores |
|---|---|---|
| 1.ª (letra) | Sistema | P tren motriz, B carrocería (A/C, bolsas de aire), C chasis (ABS), U red de comunicación |
| 2.ª | Tipo | 0 = genérico SAE; 1 = del fabricante |
| 3.ª | Subsistema (códigos P) | 1 y 2 aire y combustible (2: circuito de inyectores) · 3 encendido · 4 emisiones auxiliares · 5 velocidad y ralentí · 6 salidas de la computadora · 7 y 8 transmisión |
| 4.ª y 5.ª | Falla específica | 00 a 99 |

Un detalle de las fuentes: una lámina del curso clasifica los P2 como
genéricos SAE y otra los pone como ejemplo de códigos del fabricante. La norma
SAE J2012 reserva **P2xxx** como genérico; los del fabricante son P1xxx y
parte del bloque P3. El trabajo sobre OBD II advierte además que los códigos
de carrocería (B) no estaban estandarizados y se tomaban como referencia los
de GM.

### Ejemplo: P0301 carácter por carácter

Suponga que el escáner muestra **P0301** con la MIL parpadeando:

- **P:** tren motriz.
- **0:** código genérico; significa lo mismo en cualquier marca.
- **3:** subsistema de encendido.
- **01:** cilindro 1. El anexo lo define como *Cylinder 1 misfire detected*.

El código dice **dónde** está la falla, no **qué pieza** cambiar. Un método
general de taller: intercambie la bobina del cilindro 1 con la del 3, borre y
maneje. Si aparece P0303, la falla sigue a la bobina; si sigue P0301, repita
con la bujía y luego revise inyector, compresión y tomas de aire de ese
cilindro. Vea
[cómo diagnosticar las bujías](/posts/bujias-encendido-grado-termico-instalacion-diagnostico/).
Con **P0300** (aleatoria o en varios cilindros), mire lo que comparten todos:
presión de combustible, tomas de aire falsas o el sensor de flujo de aire.

## Códigos de falla OBD2 más comunes

El anexo del trabajo sobre OBD II lista más de 600 códigos P genéricos. Estos
son algunos de los que más aparecen; la definición es del anexo y las causas,
criterio general.

| Código | Definición (anexo OBD II) | Causas habituales |
|---|---|---|
| P0171 / P0174 | Sistema demasiado pobre, banco 1 / 2 | Toma de aire falsa, presión de combustible baja, MAF sucio |
| P0172 / P0175 | Sistema demasiado rico, banco 1 / 2 | Inyector que gotea, regulador de presión, sensor que informa mal |
| P0300 a P0308 | Falla de encendido aleatoria o del cilindro 1 a 8 | Bujías, bobinas, inyectores, compresión |
| P0420 / P0430 | Eficiencia del catalizador bajo el umbral | Catalizador agotado, sensor de oxígeno trasero, fugas de escape |
| P0440 a P0456 | Sistema EVAP: fugas o válvula de purga | Tapón de combustible, mangueras, válvula de purga |
| P0128 | Refrigerante bajo la temperatura normal | Termostato abierto, sensor de temperatura |
| P0130 a P0141 | Circuito o calentador del sensor de oxígeno | Sensor gastado, calentador abierto, cableado |
| P0101 a P0103 | Circuito del caudalímetro (MAF) | Sensor sucio, fuga después del MAF |
| P0106 a P0108 | Circuito del sensor MAP | Manguera de vacío, sensor, alimentación de 5 V |
| P0401 | Flujo de EGR insuficiente | Conductos de EGR tapados por carbón |

Para los sensores de mezcla, consulte la
[sonda lambda](/posts/sonda-lambda-sensor-oxigeno-tipos-funcionamiento-diagnostico/)
y el [sensor MAP](/posts/sensor-map-funcionamiento-voltaje-sintomas-diagnostico/);
para el P0128, el
[termostato del motor](/posts/termostato-del-motor-funcionamiento-temperatura-fallas-prueba/).

## Imagen fija (freeze frame) y monitores

La **imagen fija** es una foto de los datos del motor al guardarse la falla;
Toyota la define como las señales de entrada y salida que la ECU almacena al
detectar el DTC. El curso de AutoXray añade detalles prácticos: se crea
**cuando se graba el DTC**, no cuando empieza la falla; una falla de circuito
tarda unos **5 segundos** en guardarse, y la imagen puede tomarse **60 a 90
segundos** después del inicio, ya con otras rpm y carga. Su pantalla de
ejemplo (un P0100) muestra estado del combustible, carga, temperaturas,
sensor de oxígeno, rpm, velocidad, avance, flujo de aire y mariposa: con eso
puede reproducir la condición en una prueba de manejo.

Un **monitor** es la estrategia de autodiagnóstico de un sistema. El curso
separa los **continuos** (fallas de encendido, sistema de combustible y
componentes integrales) de **10 no continuos** (sensor de oxígeno y su
calentador, catalizador y catalizador calentado, EGR, EVAP, aire secundario,
A/C, válvula PCV y termostato), que solo corren con ciertas condiciones de
temperatura, velocidad, nivel o altitud. Después de borrar códigos, el escáner
los muestra como **incompletos** hasta completar los ciclos de manejo, y
muchos programas de verificación vehicular revisan que estén listos.

### Ejemplo con números: el catalizador en Modo 6

El Modo 6 muestra el resultado de cada monitor frente a su límite. El ejemplo
del curso usa un factor de conversión de **0,0156**:

| Monitor | Valor leído | Valor real | Límite (48 × 0,0156) |
|---|---|---|---|
| Catalizador, banco 1 | 45 | 45 × 0,0156 = **0,702** | 0,749 |
| Catalizador, banco 2 | 42 | 42 × 0,0156 = **0,655** | 0,749 |

Ninguno supera el límite, así que no hay código ni MIL. Pero el curso indica
que un catalizador sano da **0 a 0,1**: con 0,702 el banco 1 está a punto de
fallar y un P0420 llegará pronto. El Modo 6 deja ver el problema antes que el
testigo y confirmar una reparación sin esperar días.

## Cómo se borran los códigos y por qué la luz vuelve

Según el manual de Toyota, la ECU guarda los DTC con alimentación permanente,
así que **no se borran al apagar el motor**. Se borran con el escáner o
cortando esa alimentación (fusible EFI o batería), pero así también se pierden
los **valores de aprendizaje** de la ECU. El curso de AutoXray es más tajante:
en OBD II el borrado manual puede desprogramar la PCM o los accesorios, y lo
correcto es el escáner, que apaga la MIL y borra códigos y resultados de
pruebas. Sus criterios automáticos:

- **Apagado de la MIL:** tras **3 viajes** seguidos sin la falla, igual que
  indica Toyota para CARB OBD II y EURO OBD.
- **Borrado del código:** tras **40 ciclos de calentamiento** (80 para fallas
  de encendido). Cada ciclo exige que el refrigerante suba más de **22 °C** y
  llegue al menos a **70 °C**. La lámina convierte ese aumento a 42 °F, pero un
  aumento de 22 °C equivale a unos 40 °F, la cifra de la norma.

La luz vuelve porque la causa no se reparó, porque la falla es intermitente y
el monitor la detectó otra vez, o porque un código pendiente se confirmó. Para
las intermitentes, Toyota tiene un **modo de comprobación**: en modo normal,
la ECU marca un corto o circuito abierto del sensor THW si dura más de
**500 ms**; en modo de comprobación basta con **50 ms**. Al entrar a ese modo
se borran los DTC y la imagen fija, así que guárdelos antes.

## Qué hacer en cada caso

| Situación | ¿Puede seguir manejando? | Qué revisar primero |
|---|---|---|
| MIL fija, motor normal | Sí, con prudencia; lea el código en pocos días | Código, imagen fija, tapón de combustible |
| MIL fija con consumo alto o humo | Por poco tiempo | Códigos de mezcla, sensores de oxígeno y MAF |
| MIL parpadea | No; baje la carga y deténgase en un lugar seguro | P0300 a P0308, bujías, bobinas, inyectores |
| MIL parpadea y pierde fuerza | No; considere una grúa | Fallas de encendido y modo a prueba de fallos |
| MIL y testigo rojo de temperatura o aceite | No; apague el motor | Niveles de refrigerante y aceite |
| MIL no enciende al dar contacto | Sí, pero sin aviso de fallas | Foco y circuito del testigo |

## Errores comunes

- **Borrar sin anotar nada.** Se pierde la imagen fija, la mejor pista para
  reproducir la falla.
- **Cambiar la pieza que nombra el código.** Un P0171 puede ser una manguera
  de vacío rota y no el MAF; un P0420, un sensor de oxígeno.
- **Seguir manejando con la MIL parpadeando.** Una bujía barata termina en un
  catalizador caro.
- **Desconectar la batería para apagar el testigo.** Borra aprendizajes y
  deja los monitores incompletos antes de una verificación.
- **Atacar el último código de la lista.** El trabajo sobre OBD II recuerda
  que una falla provoca errores inducidos; busque la raíz.

## Para seguir leyendo

Para la lógica completa del autodiagnóstico, lea el
[principio del OBD](/posts/principio-del-obd-como-funciona-el-diagnostico-a-bordo-vehiculos/);
para un P0401, la guía de la
[válvula EGR](/posts/valvula-egr-recirculacion-gases-escape-funcionamiento-fallas/).

**Fuentes:** módulos de capacitación de Toyota publicados en Mecánico
Automotriz como
[diagnóstico del motor, DTC y función de respaldo](https://www.mecanicoautomotriz.org/1223-manual-diagnostico-motor-dtc-obd-codigos-funcion-respaldo)
y
[diagnóstico OBD del sistema de control del motor de gasolina](https://www.mecanicoautomotriz.org/1173-manual-diagnostico-obd-sistema-control-motor-gasolina);
el trabajo
[OBD II: funciones e información](https://www.mecanicoautomotriz.org/1644-manual-sistema-diagnostico-bordo-obd-ii-funciones-informacion),
con su anexo de códigos; y el curso de AutoXray
[diagnóstico a bordo OBD I, II y III](https://www.mecanicoautomotriz.org/1712-curso-diagnostico-a-bordo-obd-i-ii-iii-tecnologia-detalles-aplicaciones).
Las causas de cada código, la prueba de intercambio de bobinas, el color de
los testigos y la tabla de decisiones son criterio general del oficio.
Valores referenciales; prevalece el manual de servicio del vehículo.
