---
title: "Fallas de la transmisión automática: síntomas, pruebas y aceite ATF"
published: 2026-12-17
draft: false
featured: false
description: "Fallas de la transmisión automática más comunes, sus síntomas, la prueba de calado y de presión con valores de manual, tipos de aceite ATF y cuándo cambiarlo."
category: mecanica-automotriz
formato: guia
nivel: intermedio
tags:
  - "transmision-automatica"
  - "aceite-atf"
  - "prueba-de-calado"
  - "diagnostico-de-transmision"
  - "mecanica-automotriz"
image: https://res.cloudinary.com/vadks4nc/image/upload/f_auto,q_auto/mundo-ingenieria/transmision/transmision-automatica-fallas-comunes-aceite-atf
author: redaccion-tecnica
reviewedBy: redaccion-tecnica
aiAssisted: true
faq:
  - q: "¿Cuáles son las fallas más comunes de una transmisión automática?"
    a: "Las que más llegan al taller son el patinaje (el motor sube de vueltas y el vehículo no responde), los cambios bruscos o tardíos, la falta de reversa, el sobrecalentamiento y las fugas de fluido. Muchas empiezan por algo simple: nivel bajo o fluido equivocado. Por eso los manuales de Honda y Toyota piden revisar primero el nivel y el estado del ATF, y solo después hacer las pruebas de calado, de presión y en carretera."
  - q: "¿Puedo poner Dexron III en una caja que pide ATF+4?"
    a: "No sin confirmarlo. Dexron es la familia de especificaciones de General Motors y ATF+4 la de Chrysler (hoy Stellantis); cada una tiene su propio paquete de modificadores de fricción. La caja está calibrada para el fluido que indica su fabricante, y un ATF distinto puede dar cambios duros o un embrague de bloqueo que vibra. Lea el manual del propietario, la varilla o la tapa de llenado, y compre un envase que declare esa especificación por su nombre."
  - q: "¿Es peligroso hacer la prueba de calado?"
    a: "Puede dañar la caja si se hace mal. Toda la potencia del motor se convierte en calor dentro del convertidor, por eso Honda la limita a 10 segundos por intento con 2 minutos de enfriamiento, y Toyota a 5 segundos. Se hace con freno de estacionamiento, pedal de freno a fondo, ruedas calzadas y, según Toyota, con un segundo técnico vigilando las ruedas desde afuera. No es una prueba para repetir sin motivo."
  - q: "¿Una transmisión CVT falla igual que una automática convencional?"
    a: "En parte. Comparte el convertidor o el embrague de arranque, la bomba, el cuerpo de válvulas y la dependencia del fluido correcto, así que el nivel bajo y el aceite equivocado también la dañan. Pero no tiene marchas ni embragues por marcha: transmite el par con una correa o cadena entre poleas, y sus fallas típicas son el patinaje de ese elemento y los tirones al arrancar. Usa un fluido específico de CVT, no ATF."
  - q: "¿Cada cuánto se cambia el aceite ATF?"
    a: "Lo fija el plan de mantenimiento de cada vehículo, y varía mucho entre marcas y entre uso normal y severo. Remolcar, circular en ciudad con mucho calor o en montaña acortan el intervalo. Además del kilometraje, conviene revisar el nivel y el olor del fluido en cada servicio: un ATF oscuro con olor a quemado indica sobrecalentamiento y merece diagnóstico, no solo un cambio."
sources:
  - title: "Manual de transmisión automática: herramientas, pruebas y reemplazo — Mecánico Automotriz"
    url: "https://www.mecanicoautomotriz.org/1245-manual-transmision-automatica-herramientas-pruebas-reemplazo"
  - title: "Manual de transeje y transmisión automática Toyota: partes y sistemas — Mecánico Automotriz"
    url: "https://www.mecanicoautomotriz.org/1070-manual-transeje-transmision-automatica-toyota-partes-sistemas"
related:
  - convertidor-de-par-funcionamiento-divisor-acoplamiento-hidraulico
  - embrague-unidireccional-en-transmisiones-automaticas
  - transmision-cvt-variable-continua-tipos-componentes-funcionamiento
---

Las fallas de la transmisión automática casi nunca aparecen de golpe. Primero
el motor se acelera de más en un cambio, después la reversa tarda en entrar y
un día el vehículo no se mueve. Antes de la reparación mayor hay un
diagnóstico ordenado que los manuales describen con números: nivel del
fluido, prueba de calado, presión de línea y prueba en carretera.

Esta guía se apoya en dos documentos: el manual de taller de Honda para la
caja automática de cinco velocidades del **Odyssey** y el curso de
transmisiones automáticas de **Toyota** (etapa 2), centrado en los transejes
A131L (Corolla) y A140L (Camry) de 1989. Sus valores son de esos modelos y
sirven como ejemplo de cómo se interpreta cada prueba.

## Cómo funciona una transmisión automática, en breve

Para entender una falla hay que saber qué pieza hace cada trabajo:

- **Convertidor de par (convertidor de torsión).** Une motor y caja mediante
  fluido, con bomba, turbina y estator. Según el curso de Toyota, multiplica
  el par al máximo con la turbina detenida (punto de calado), con una relación
  **entre 1,7 y 2,5**. En acoplamiento queda un deslizamiento del **4 al 5
  %**, que el **embrague de bloqueo** elimina desde unos **60 km/h**. El detalle está en la guía del
  [convertidor de par](/posts/convertidor-de-par-funcionamiento-divisor-acoplamiento-hidraulico/).
- **Tren de engranajes.** Toyota usa un conjunto planetario tipo **Simpson**:
  dos trenes planetarios sobre el mismo eje que dan tres marchas y reversa,
  más la sobremarcha en el A140L. La caja Honda del Odyssey, en cambio, tiene
  **tres ejes paralelos** con engranajes siempre engranados, sin planetarios.
- **Embragues, frenos y bandas.** Son los que "eligen" la marcha. En la caja
  Toyota hay embragues de discos (C1, C2), frenos de discos y de banda (B1 a
  B3) y embragues unidireccionales (F1, F2), explicados en el artículo del
  [embrague unidireccional](/posts/embrague-unidireccional-en-transmisiones-automaticas/).
  En la Honda, cada marcha tiene su embrague hidráulico; la reversa usa el
  embrague de 5.ª y un selector.
- **Bomba, reguladora y cuerpo de válvulas.** La bomba genera caudal, la
  válvula reguladora fija la **presión de línea** y el cuerpo de válvulas la
  reparte. En la Honda, el PCM manda sobre siete solenoides.

<figure class="diagram">
<svg viewBox="0 0 760 480" role="img" aria-label="Esquema de una transmisión automática. Arriba, el flujo de potencia: motor, convertidor de par con bomba, turbina, estator y embrague de bloqueo, engranajes con embragues y frenos, y diferencial con ruedas. Abajo, el circuito hidráulico: cárter y filtro, bomba de ATF impulsada por el convertidor, válvula reguladora que fija la presión de línea, con su toma para manómetro, y cuerpo de válvulas con solenoides que envía presión a los embragues y frenos. La PCM controla los solenoides" style="width:100%;height:auto;font-family:inherit">
<rect x="0" y="0" width="760" height="480" rx="14" fill="#f8fafc"/>
<text x="380" y="34" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">Transmisión automática: potencia e hidráulica (esquema)</text>
<rect x="30" y="60" width="110" height="70" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
<text x="85" y="92" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Motor</text>
<text x="85" y="111" text-anchor="middle" font-size="11" fill="#334155">cigüeñal</text>
<line x1="140" y1="95" x2="162" y2="95" stroke="#334155" stroke-width="3"/>
<path d="M160 89 L170 95 L160 101 Z" fill="#334155"/>
<rect x="170" y="60" width="160" height="70" rx="8" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/>
<text x="250" y="84" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Convertidor de par</text>
<text x="250" y="102" text-anchor="middle" font-size="11" fill="#334155">bomba · turbina · estator</text>
<text x="250" y="119" text-anchor="middle" font-size="11" fill="#334155">embrague de bloqueo</text>
<line x1="330" y1="95" x2="352" y2="95" stroke="#334155" stroke-width="3"/>
<path d="M350 89 L360 95 L350 101 Z" fill="#334155"/>
<rect x="360" y="60" width="200" height="70" rx="8" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
<text x="460" y="84" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Engranajes + embragues</text>
<text x="460" y="102" text-anchor="middle" font-size="11" fill="#334155">planetarios (Toyota A140L)</text>
<text x="460" y="119" text-anchor="middle" font-size="11" fill="#334155">o ejes paralelos (Honda)</text>
<line x1="560" y1="95" x2="582" y2="95" stroke="#334155" stroke-width="3"/>
<path d="M580 89 L590 95 L580 101 Z" fill="#334155"/>
<rect x="590" y="60" width="140" height="70" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
<text x="660" y="92" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Diferencial</text>
<text x="660" y="111" text-anchor="middle" font-size="11" fill="#334155">y ruedas</text>
<line x1="250" y1="130" x2="250" y2="212" stroke="#0369a1" stroke-width="2" stroke-dasharray="5 4"/>
<path d="M244 210 L250 220 L256 210 Z" fill="#0369a1"/>
<text x="258" y="178" font-size="11" fill="#0369a1">impulsa la bomba</text>
<path d="M620 220 V172 H500 V142" fill="none" stroke="#b91c1c" stroke-width="3"/>
<path d="M494 144 L500 134 L506 144 Z" fill="#b91c1c"/>
<text x="628" y="190" font-size="11" fill="#b91c1c">presión a embragues</text>
<text x="628" y="205" font-size="11" fill="#b91c1c">y frenos</text>
<rect x="30" y="220" width="130" height="70" rx="8" fill="#ffffff" stroke="#475569" stroke-width="2"/>
<text x="95" y="250" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Cárter y filtro</text>
<text x="95" y="268" text-anchor="middle" font-size="11" fill="#334155">reserva de ATF</text>
<line x1="160" y1="255" x2="182" y2="255" stroke="#b91c1c" stroke-width="3"/>
<path d="M180 249 L190 255 L180 261 Z" fill="#b91c1c"/>
<rect x="190" y="220" width="130" height="70" rx="8" fill="#fee2e2" stroke="#b91c1c" stroke-width="2"/>
<text x="255" y="250" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Bomba de ATF</text>
<text x="255" y="268" text-anchor="middle" font-size="11" fill="#334155">genera caudal</text>
<line x1="320" y1="255" x2="342" y2="255" stroke="#b91c1c" stroke-width="3"/>
<path d="M340 249 L350 255 L340 261 Z" fill="#b91c1c"/>
<rect x="350" y="220" width="160" height="70" rx="8" fill="#fee2e2" stroke="#b91c1c" stroke-width="2"/>
<text x="430" y="250" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Válvula reguladora</text>
<text x="430" y="268" text-anchor="middle" font-size="11" fill="#334155">fija la presión de línea</text>
<line x1="510" y1="255" x2="532" y2="255" stroke="#b91c1c" stroke-width="3"/>
<path d="M530 249 L540 255 L530 261 Z" fill="#b91c1c"/>
<rect x="540" y="220" width="190" height="70" rx="8" fill="#fee2e2" stroke="#b91c1c" stroke-width="2"/>
<text x="635" y="250" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Cuerpo de válvulas</text>
<text x="635" y="268" text-anchor="middle" font-size="11" fill="#334155">válvulas de cambio y solenoides</text>
<line x1="430" y1="290" x2="430" y2="312" stroke="#b91c1c" stroke-width="2"/>
<circle cx="430" cy="324" r="12" fill="#ffffff" stroke="#b91c1c" stroke-width="2"/>
<text x="430" y="329" text-anchor="middle" font-size="12" font-weight="700" fill="#b91c1c">P</text>
<text x="450" y="329" font-size="11" fill="#334155">toma de presión de línea</text>
<line x1="645" y1="345" x2="645" y2="292" stroke="#0369a1" stroke-width="2" stroke-dasharray="5 4"/>
<rect x="560" y="345" width="170" height="44" rx="8" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/>
<text x="645" y="364" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">PCM / ECU</text>
<text x="645" y="380" text-anchor="middle" font-size="11" fill="#334155">sensores de velocidad y ATF</text>
<rect x="30" y="405" width="700" height="60" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
<text x="46" y="429" font-size="12" fill="#0f172a">Prueba de calado: salida frenada y acelerador a fondo; evalúa motor, convertidor y embragues</text>
<text x="46" y="452" font-size="12" fill="#0f172a">Presión de línea baja (nivel, filtro, bomba o reguladora): patinan todas las marchas</text>
</svg>
<figcaption>Flujo de potencia (arriba) y circuito hidráulico (abajo) de una transmisión automática. La presión de línea alimenta a todos los embragues, por eso una falla hidráulica afecta a todas las marchas y una falla de embrague solo a las que lo usan. Ilustración propia, no a escala.</figcaption>
</figure>

## Fallas de la transmisión automática más comunes

La tabla resume los síntomas que más llegan al taller, cruzados con las causas
que listan los dos manuales:

| Síntoma | Causas probables según los manuales | Primera prueba |
|---|---|---|
| Patina: sube de vueltas sin avanzar | Nivel bajo, filtro obstruido, bomba gastada, válvula reguladora trabada, embrague gastado | Nivel de ATF, luego calado y presión de línea |
| No se mueve en ninguna marcha | Nivel bajo, cable selector roto o desajustado, bomba atascada, filtro obstruido (Honda) | Nivel, cable selector, presión de línea |
| No entra reversa o tarda | En Honda: embrague de 5.ª, acumulador de 5.ª, válvula CPC de reversa, horquilla trabada. En Toyota: embrague directo, freno de 1.ª y reversa | Calado en R y efecto retardado N→R |
| Cambios bruscos o con titubeo | Solenoides de control de presión, sensores de velocidad, sensor de temperatura del ATF, acumuladores, presión de línea alta | Códigos, presión de cada embrague |
| Se mueve en neutral | Exceso de ATF, embrague que no libera, material extraño en la placa separadora (Honda) | Nivel de ATF |
| Vibración en ralentí o con bloqueo | Nivel bajo, solenoide del embrague de bloqueo, ATF que no es Honda, enfriador de ATF restringido | Nivel, códigos, enfriamiento |
| No pasa de 50 km/h, sin fuerza | Embrague unidireccional del convertidor (estator) defectuoso | Calado bajo |
| Ruido "tic" que sigue a las rpm | Bomba de ATF desalineada con la caja del convertidor (Honda) | Desarmado e inspección |

Dos detalles del manual de Honda: **un exceso de ATF puede hacer que el
vehículo se mueva en N**, así que "rellenar por si acaso" también es una
falla; y entre las causas de un bloqueo que no trabaja suave figura **"el ATF
utilizado no es Honda"**.

En cuanto a **fugas**, el mismo manual advierte que la junta principal debe
quedar al ras de la caja del convertidor: si se empuja hasta el fondo, tapa el
conducto de retorno de fluido y termina causando daño. Para el
**sobrecalentamiento**, varias de sus tablas piden revisar si el sistema de
enfriamiento del ATF está restringido.

## Primero: nivel y estado del ATF

El curso de Toyota es tajante: antes de cualquier prueba va la inspección
preliminar. Si el nivel del fluido es muy bajo, **la bomba aspira aire**, cae
la presión de línea, patinan embragues y frenos y aparecen vibración y ruido;
en casos extremos la transmisión puede trabarse.

Según ese curso, el nivel se mide con la varilla (bayoneta), con el **motor en
ralentí** y el ATF a temperatura normal de operación. La varilla de su
ilustración tiene dos rangos, COOL (frío) y HOT (caliente); la lectura válida
es la del rango que corresponde a la temperatura del fluido. Las pruebas de
Toyota se hacen con el fluido entre **50 y 80 °C**.

Observe también el aspecto. Como criterio general, un ATF oscuro con olor a
quemado indica sobrecalentamiento; uno lechoso sugiere mezcla con refrigerante
en el enfriador del radiador. Honda agrega que, si el filtro aparece obstruido
con partículas de acero o aluminio, hay que buscar la pieza que las generó,
empezando por la bomba.

## Prueba de calado (stall test)

Separa un problema del motor, del convertidor o de los embragues. Con la
salida bloqueada, el motor acelera a fondo contra el convertidor y se lee la
velocidad máxima que alcanza: la **velocidad de calado**.

**Procedimiento de Honda para el Odyssey:**

1. Freno de estacionamiento puesto, ruedas delanteras calzadas, tacómetro
   conectado y aire acondicionado apagado.
2. Motor a temperatura normal (hasta que encienda el ventilador del radiador).
3. Palanca en **2**, pedal de freno a fondo, acelerador a fondo durante **6 a
   8 segundos**, y se anota la velocidad. No se mueve la palanca mientras
   suben las rpm.
4. Se deja enfriar **2 minutos** y se repite en D, 1 y R.

El manual advierte que no se pase de **10 segundos** por intento, que la
prueba se haga solo para diagnóstico y que no se haga con los manómetros
instalados. La especificación es **2.300 rpm**, con límite de servicio de
**2.150 a 2.450 rpm**, y debe ser la misma en D, 2, 1 y R.

| Resultado (Honda Odyssey) | Causa probable |
|---|---|
| Alta en D, 2, 1 y R | Bajo caudal de la bomba, filtro obstruido, reguladora trabada cerrada, embrague patinando |
| Alta solo en 1 | Embrague de 1.ª o embrague de un paso de 1.ª patinando |
| Alta solo en 2 | Embrague de 2.ª patinando |
| Alta solo en R | Embrague de 5.ª patinando |
| Baja en D, 2, 1 y R | Motor con poca potencia o embrague de un paso del convertidor patinando |

**El curso de Toyota** hace la prueba en D y R, limita cada intento a **5
segundos** y pide dos técnicos: uno acelera y otro vigila desde afuera que
las ruedas y los calzos no se muevan. Sus velocidades de calado incluyen, por
ejemplo, **2.400 ± 200 rpm** para el A131L con motor 4A-F (Corolla de EE. UU.
y Canadá) y **2.200 ± 150 rpm** para el A140L con motor 3S-FE (Camry de EE.
UU. y Canadá). Su evaluación:

- **Igual en D y R pero baja:** motor sin potencia o embrague unidireccional
  del estator que no funciona.
- **Alta en D:** presión de línea baja, embrague delantero patinando o
  embrague unidireccional n.º 2 defectuoso.
- **Alta en R:** presión de línea baja, embrague directo o freno de 1.ª y
  reversa patinando, o embrague unidireccional de sobremarcha defectuoso.
- **Alta en D y R:** presión de línea baja, nivel incorrecto o embrague
  unidireccional de sobremarcha defectuoso.

## Prueba de efecto retardado

Toyota añade una prueba con cronómetro: con el motor en ralentí y el freno
puesto, se pasa de N a D y se mide el tiempo hasta sentir el enganche; luego,
de N a R. El límite es
**menos de 1,2 segundos** en ambos casos. Se hacen tres mediciones con **1
minuto** de intervalo y se promedian.

Si N→D tarda más, apunta a presión de línea baja, embrague de avance gastado o
embrague unidireccional de sobremarcha defectuoso. Si tarda N→R, a presión de
línea baja, embrague directo gastado o frenos de 1.ª y reversa gastados.

## Prueba de presión de línea

Aquí se conecta un manómetro a las tomas de la caja. Honda usa el juego
07406-0020004 y aprieta los tapones a **18 N·m** con arandelas nuevas, que no
se reutilizan.

**Honda Odyssey:** con el motor a **1.500 rpm** en P o N, la presión de línea
estándar es de **900 a 960 kPa** (130 a 140 psi) y el límite de servicio,
**850 kPa** (120 psi). El manual avisa que en otras posiciones puede leerse
más alto. Las presiones de los embragues de 1.ª a 5.ª deben dar **890 a 970
kPa**, con límite de **840 kPa**; la del embrague de 1.ª de sostenimiento,
**760 a 830 kPa**, con límite de **710 kPa**. Sin presión de línea, el manual
apunta al convertidor, la bomba de ATF, la válvula reguladora o la válvula de
retención del convertidor.

**Toyota (curso de entrenamiento):**

| Rango | En ralentí | A velocidad de calado |
|---|---|---|
| D | 3,7–4,3 kg/cm² (363–422 kPa) | 9,2–10,7 kg/cm² (902–1.049 kPa) |
| R | 5,4–7,2 kg/cm² (530–706 kPa) | 14,4–16,8 kg/cm² (1.412–1.648 kPa) |

Si no se alcanza el valor, Toyota pide revisar el cable de obturación
(acelerador) y repetir. Para pasar de kg/cm² a kPa o psi, use el [conversor de presión y torque](/herramientas/conversor-presion-torque/).

## Ejemplo práctico: interpretar la prueba de calado y la presión

**Caso 1, Honda Odyssey.** El conductor se queja de que el motor "se
revoluciona" al arrancar. Se mide el calado:

- D: 2.560 rpm; 2: 2.550 rpm; 1: 2.570 rpm; R: 2.560 rpm.
- Límite superior: 2.450 rpm. Todas las posiciones lo superan en unos 110 rpm.

Que sean altas **por igual** en las cuatro posiciones apunta a una causa común
a todos los embragues: la alimentación hidráulica. Se mide la presión de línea
a 1.500 rpm en N y da **790 kPa**:

- Diferencia con el límite: 850 − 790 = **60 kPa por debajo**.
- Frente al mínimo estándar: (900 − 790) ÷ 900 ≈ **12 % bajo**.
- En psi: 790 ÷ 6,895 ≈ **115 psi**, contra 130 a 140 psi.

Se revisa nivel, filtro, bomba y reguladora; cambiar un embrague no
resolvería nada.

Si en cambio el calado diera **2.300 rpm en D, 2 y 1, pero 2.600 en R**, el
problema estaría en el embrague de 5.ª, que en esta caja también da la
reversa. Se confirma midiendo su presión en R: si está dentro de 890–970 kPa,
el embrague está gastado; si está baja, la falla está en su alimentación (el
manual cita la válvula del servo o el propio embrague).

**Caso 2, Toyota A140L (Camry de EE. UU. y Canadá).** Calado 2.200 ± 150, es
decir, de 2.050 a 2.350 rpm. Se mide 2.300 en D (correcto) y 2.500 en R
(alto). La presión en R a velocidad de calado da 15,5 kg/cm², dentro de 14,4–16,8.
El efecto retardado N→R promedia 1,6 s, por encima de 1,2. Con la presión
correcta, la sospecha pasa al **embrague directo**, al **freno de 1.ª y
reversa** o al unidireccional de sobremarcha.

## Prueba en carretera

El manual de Honda trae tablas de puntos de cambio según la tensión del
sensor de posición del acelerador. Para el modelo KX, con **0,75 V** (acelerador suave), el paso
de 1.ª a 2.ª debe ocurrir a **16–18 km/h** y el de 4.ª a 5.ª a **73–77
km/h**; con acelerador a fondo (**4,5 V**), 1.ª a 2.ª ocurre a **65–69 km/h**.
También pide:

- A unos **57 km/h** en 4.ª o 5.ª, pasar de D a 2: el vehículo debe frenar con
  el motor de inmediato.
- Prueba de P: en una pendiente de unos **16°**, con la palanca en P y el freno
  suelto, el vehículo no debe moverse.

Toyota revisa el embrague de bloqueo a unos **70 km/h** en sobremarcha: al
pisar levemente el acelerador, las rpm no deben saltar. Si saltan, no hay
bloqueo.

### Códigos y pruebas eléctricas

En la Honda, el PCM registra códigos como **P0710** (sensor de temperatura del
ATF), **P0740** (bloqueo) y **P0780** (problema mecánico en el sistema
hidráulico). El sensor de temperatura del ATF debe dar cerca de **0,5–4,5 V**
con el encendido en ON; el solenoide del embrague del convertidor, **12–25
Ω**, y los de control de presión A y B, unos **5,0 Ω**. Un código indica dónde
empezar, no reemplaza las pruebas hidráulicas. Para leerlos, vea el
[principio del OBD](/posts/principio-del-obd-como-funciona-el-diagnostico-a-bordo-vehiculos/).

## Aceite ATF para transmisión automática: Dexron, ATF+4 y fluidos de marca

Según el curso de Toyota, el ATF transmite el par en el convertidor, acciona
el control hidráulico, lubrica y enfría; usar uno no especificado, o
mezclado, reduce el rendimiento de la transmisión.

| Fluido | Quién lo especifica | Qué dicen las fuentes |
|---|---|---|
| Dexron II | Toyota 2WD de la época del curso | Fluido estándar de sus automáticas de tracción en dos ruedas |
| Tipo T-II | Toyota A341E | Solo esa caja, según el curso |
| Tipo T | Toyota 4WD | Automáticas de tracción en las cuatro ruedas |
| ATF Honda | Honda | Un ATF que no es Honda figura como causa de bloqueo áspero |
| Dexron III | General Motors | Criterio general: sucedió a Dexron II; GM luego pasó a Dexron VI |
| ATF+4 | Chrysler (hoy Stellantis) | Criterio general: especificación propia, no equivale a Dexron |
| Fluido CVT | Cajas CVT | No es ATF; ver la guía de la [transmisión CVT](/posts/transmision-cvt-variable-continua-tipos-componentes-funcionamiento/) |

El Dexron III suele pedirse en vehículos antiguos, y el ATF+4 en cajas
Chrysler, Dodge, Jeep o Ram. En ambos casos, si el envase no nombra la
especificación de su caja, no lo use. Más detalle en
[lubricantes para caja de cambios](/posts/guia-completa-de-lubricantes-y-especificaciones-para-caja-de-cambios/).

## Cada cuánto y cómo cambiar el aceite ATF

Ninguno de los dos manuales fija un intervalo. El extracto de Honda termina
antes de sus páginas de revisión y cambio del ATF, y el de Toyota es un curso
de funcionamiento. El intervalo lo da el plan de mantenimiento de cada
vehículo; en general, el servicio severo (remolque, ciudad con calor, montaña)
lo acorta.

El procedimiento general de drenado y llenado:

1. Caliente el fluido, estacione en plano y drene en un recipiente graduado.
2. Revise el tapón magnético y el fluido: color, olor y partículas.
3. Instale el tapón con arandela nueva y el par del manual.
4. Cargue la misma cantidad drenada con el ATF especificado.
5. Con el freno pisado, pase la palanca por todas las posiciones y revise el
   nivel en ralentí con el fluido caliente.

Un drenado no cambia todo el fluido: una parte queda en el convertidor y el
enfriador. Y en una reparación mayor, Toyota pide sumergir los discos y
bandas nuevos en ATF al menos **15 minutos** antes de instalarlos, y cambiar
**todos los discos** si alguno tiene el forro despegado, descolorido o con los
números impresos borrados.

## Errores comunes

- **Diagnosticar sin revisar el nivel.** El nivel bajo y el exceso imitan
  averías internas.
- **Usar el ATF "que había en el taller".** Honda y Toyota lo señalan como
  causa de problemas.
- **Alargar la prueba de calado.** Más de 10 segundos (Honda) o 5 (Toyota)
  sobrecalienta el fluido y el convertidor.
- **Hacer la prueba con el fluido frío.** Los valores de Toyota son para 50–80 °C.
- **Cambiar embragues cuando la presión de línea está baja.** Primero se
  corrige la alimentación.
- **Ignorar el enfriador de ATF** si hay sobrecalentamiento.

## Para seguir leyendo

Repase la
[guía del convertidor de par](/posts/convertidor-de-par-funcionamiento-divisor-acoplamiento-hidraulico/)
y la del
[embrague unidireccional](/posts/embrague-unidireccional-en-transmisiones-automaticas/).
En maquinaria, el mismo principio se aplica en la
[servotransmisión planetaria](/posts/servotransmision-planetaria-embragues-hidraulicos-maquinaria/),
y aguas abajo de la caja está el
[diferencial automotriz](/posts/diferencial-automotriz-tipos-componentes-funcionamiento/).

**Fuentes:** manual de taller de Honda para la transmisión automática de cinco
velocidades del Odyssey (herramientas, pruebas y reemplazo) publicado en
[Mecánico Automotriz](https://www.mecanicoautomotriz.org/1245-manual-transmision-automatica-herramientas-pruebas-reemplazo),
y curso de transeje y transmisión automática de Toyota (A131L y A140L)
publicado en
[Mecánico Automotriz](https://www.mecanicoautomotriz.org/1070-manual-transeje-transmision-automatica-toyota-partes-sistemas).
Las velocidades de calado, presiones, puntos de cambio, resistencias y
tensiones son de esos modelos. Los ejemplos numéricos de medición, el aspecto
del ATF, las especificaciones Dexron III y ATF+4, el intervalo y el
procedimiento de cambio son criterios generales no incluidos en las fuentes.
Valores referenciales; prevalece el manual de servicio del vehículo.
