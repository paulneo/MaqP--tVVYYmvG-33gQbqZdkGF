---
title: "Válvula EGR: cómo funciona la recirculación de gases y sus fallas"
published: 2026-12-05
draft: false
featured: false
description: "Por qué se forman los NOx, cómo la válvula EGR los reduce, cuándo se abre, tipos en gasolina y diésel, tasa EGR con ejemplo, síntomas y diagnóstico de fallas."
category: mecanica-automotriz
formato: guia
nivel: intermedio
tags:
  - "valvula-egr"
  - "emisiones"
  - "nox"
  - "diagnostico-obd"
  - "mecanica-automotriz"
image: https://res.cloudinary.com/vadks4nc/image/upload/f_auto,q_auto/mundo-ingenieria/motores/valvula-egr-recirculacion-gases-escape-funcionamiento-fallas
author: redaccion-tecnica
reviewedBy: redaccion-tecnica
aiAssisted: true
faq:
  - q: "¿La válvula EGR quita potencia al motor?"
    a: "En condiciones normales no se nota. La unidad de mando la mantiene cerrada justo cuando usted pide toda la potencia, es decir, con el acelerador a fondo, y también en ralentí y con el motor frío. Donde sí trabaja es en crucero y en aceleraciones moderadas, cuando el motor tiene potencia de sobra. Si el conductor siente pérdida de fuerza, lo habitual es que la válvula esté pegada abierta o que su control falle."
  - q: "¿Cómo sé si la válvula EGR está pegada abierta o cerrada?"
    a: "Los síntomas son casi opuestos. Pegada abierta deja pasar gas cuando no debe: el ralentí tiembla o el motor se apaga al detenerse, y en el diésel aparece humo negro. Pegada cerrada no deja pasar gas cuando debería: en gasolina se oye cascabeleo al acelerar con carga y suben los NOx. En ambos casos el escáner suele mostrar diferencia entre la posición pedida y la medida, o un código de flujo EGR."
  - q: "¿Se puede limpiar una válvula EGR o hay que cambiarla?"
    a: "Muchas se pueden limpiar si el problema es solo carbón y la parte eléctrica responde bien. Se desmonta, se retira el depósito del asiento, del vástago y de los conductos sin dañar las superficies de cierre y se instala con juntas nuevas. Si el motor eléctrico, el sensor de posición o el diafragma están dañados, conviene reemplazarla. Después de la limpieza, algunos vehículos necesitan un aprendizaje de posición con escáner."
  - q: "¿Es legal anular o bloquear la válvula EGR?"
    a: "No. En la mayoría de los países la EGR forma parte del sistema de control de emisiones homologado, y anularla, bloquearla o reprogramar la unidad para desactivarla se considera manipulación de emisiones. Además de las sanciones, el vehículo puede ser rechazado en la revisión técnica o verificación vehicular. En motores de gasolina, sin EGR aparecen detonaciones que pueden dañar pistones."
  - q: "¿Por qué los motores diésel modernos ensucian tanto la EGR?"
    a: "Porque el escape diésel lleva hollín y vapores de aceite del respiradero del cárter, y al enfriarse en el enfriador EGR se condensan y forman una pasta que se endurece con el calor. Los recorridos cortos, el ralentí prolongado, una mala combustión por inyectores defectuosos y un turbo que pasa aceite aceleran el problema. Corregir esas causas es más eficaz que limpiar la válvula cada pocos meses."
sources:
  - title: "Manual: sistema EGR, recirculación de gases de escape, mecanismo e inspección — Mecánico Automotriz"
    url: "https://www.mecanicoautomotriz.org/1538-manual-sistema-egr-recirculacion-gases-escape-mecanismo-inspeccion"
related:
  - las-emisiones-reguladas-del-motor-diesel
  - principio-del-obd-como-funciona-el-diagnostico-a-bordo-vehiculos
  - que-es-dpf
---

La válvula EGR (del inglés *Exhaust Gas Recirculation*, recirculación de
gases de escape) devuelve una parte del gas de escape a la admisión para que
el motor queme más "frío". Parece un contrasentido meter gas quemado en el
cilindro, pero es una de las formas más eficaces de reducir los óxidos de
nitrógeno (NOx) en motores de gasolina y diésel. Cuando falla, puede provocar
desde un ralentí inestable hasta detonaciones que dañan el motor.

La base es un curso de sistemas EGR para vehículos de gasolina con control
electrónico (PCM); sus temperaturas, rpm y cargas son valores típicos de ese
curso. Lo relativo al diésel, a la tasa EGR y a los códigos OBD es criterio
general del oficio.

## Por qué se forman los NOx

El aire que entra al motor es casi un 80 % nitrógeno. A temperaturas
moderadas el nitrógeno no reacciona, pero en el frente de llama, cuando la
combustión alcanza su pico, se combina con el oxígeno y forma NO y NO₂, que se
agrupan como NOx. El curso de referencia indica que los NOx se forman en altas
concentraciones cuando la combustión supera los **2.500 °F (unos 1.370 °C)**,
y aclara que esa temperatura dentro de la cámara es mucho mayor que la del
refrigerante.

Los NOx participan en la formación de smog y lluvia ácida, y las normas los
limitan de forma estricta; vea cómo se regulan en
[las emisiones reguladas del motor diésel](/posts/las-emisiones-reguladas-del-motor-diesel/).

## Cómo la EGR baja la temperatura de combustión

El gas de escape ya está quemado: es sobre todo nitrógeno, dióxido de
carbono (CO₂) y vapor de agua. Al mezclarlo con la carga fresca:

- **Diluye la mezcla.** Una parte del volumen del cilindro la ocupa gas que no
  arde, así que la llama avanza más lento y la presión pico es menor.
- **Absorbe calor.** El CO₂ y el vapor de agua tienen mayor capacidad
  calorífica que el aire; para subir un grado de temperatura necesitan más
  energía, y esa energía ya no eleva la temperatura de la llama.
- **Reduce el oxígeno disponible** en el diésel, que trabaja con exceso de
  aire, lo que también frena la formación de NOx.

El curso lo resume así: al diluir la mezcla, bajan las temperaturas pico y las
altas presiones de la cámara, y con ellas la producción de NOx. Como efecto
adicional, una combustión más lenta y fría es menos propensa a la detonación
(cascabeleo o "pistoneo").

<figure class="diagram">
<svg viewBox="0 0 760 440" role="img" aria-label="Esquema de un circuito EGR: el aire fresco pasa por la mariposa de admisión al múltiple de admisión y al motor; del múltiple de escape sale una derivación que pasa por el enfriador EGR y la válvula EGR, con sensor de posición, y vuelve al múltiple de admisión. La ECU controla la válvula y lee su posición. El resto del gas sale al escape" style="width:100%;height:auto;font-family:inherit">
<rect x="0" y="0" width="760" height="440" rx="14" fill="#f8fafc"/>
<text x="380" y="32" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">Circuito de recirculación de gases de escape (esquema)</text>
<rect x="40" y="70" width="130" height="50" rx="8" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/>
<text x="105" y="93" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">ECU / PCM</text>
<text x="105" y="111" text-anchor="middle" font-size="11" fill="#334155">unidad de mando</text>
<line x1="170" y1="95" x2="230" y2="95" stroke="#0369a1" stroke-width="2" stroke-dasharray="5 4"/>
<text x="200" y="86" text-anchor="middle" font-size="11" fill="#0369a1">control</text>
<text x="200" y="112" text-anchor="middle" font-size="11" fill="#0369a1">posición</text>
<rect x="230" y="72" width="140" height="48" rx="8" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
<text x="300" y="93" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Válvula EGR</text>
<text x="300" y="110" text-anchor="middle" font-size="11" fill="#334155">+ sensor de posición</text>
<rect x="430" y="72" width="130" height="48" rx="8" fill="#ffedd5" stroke="#c2410c" stroke-width="2"/>
<text x="495" y="93" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Enfriador EGR</text>
<text x="495" y="110" text-anchor="middle" font-size="11" fill="#334155">usa refrigerante</text>
<path d="M520 190 V128" fill="none" stroke="#c2410c" stroke-width="3"/>
<path d="M514 132 L520 122 L526 132 Z" fill="#c2410c"/>
<line x1="430" y1="96" x2="380" y2="96" stroke="#c2410c" stroke-width="3"/>
<path d="M382 90 L372 96 L382 102 Z" fill="#c2410c"/>
<path d="M300 120 V150 H240 V180" fill="none" stroke="#c2410c" stroke-width="3"/>
<path d="M234 178 L240 188 L246 178 Z" fill="#c2410c"/>
<text x="610" y="150" text-anchor="middle" font-size="12" font-weight="700" fill="#c2410c">gas recirculado</text>
<text x="34" y="190" font-size="12" fill="#0369a1">Aire fresco</text>
<rect x="40" y="203" width="110" height="44" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
<text x="95" y="222" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Mariposa</text>
<text x="95" y="238" text-anchor="middle" font-size="11" fill="#334155">de admisión</text>
<line x1="150" y1="225" x2="172" y2="225" stroke="#0369a1" stroke-width="3"/>
<path d="M170 219 L180 225 L170 231 Z" fill="#0369a1"/>
<rect x="180" y="190" width="120" height="70" rx="6" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
<text x="240" y="221" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Múltiple</text>
<text x="240" y="238" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">de admisión</text>
<rect x="300" y="170" width="160" height="110" rx="8" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>
<text x="380" y="220" text-anchor="middle" font-size="15" font-weight="700" fill="#0f172a">Motor</text>
<text x="380" y="240" text-anchor="middle" font-size="11" fill="#334155">cilindros</text>
<rect x="460" y="190" width="120" height="70" rx="6" fill="#fee2e2" stroke="#b91c1c" stroke-width="2"/>
<text x="520" y="221" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Múltiple</text>
<text x="520" y="238" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">de escape</text>
<line x1="580" y1="225" x2="720" y2="225" stroke="#475569" stroke-width="3"/>
<path d="M718 219 L728 225 L718 231 Z" fill="#475569"/>
<text x="730" y="212" text-anchor="end" font-size="12" fill="#334155">Al escape</text>
<text x="730" y="248" text-anchor="end" font-size="11" fill="#475569">(catalizador, DPF)</text>
<rect x="30" y="305" width="700" height="112" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
<text x="46" y="330" font-size="12" fill="#0f172a">Gas recirculado (N₂, CO₂, H₂O): diluye la carga y absorbe calor → baja la temperatura pico → menos NOx</text>
<text x="46" y="354" font-size="12" fill="#0f172a">Tasa EGR = masa de gas recirculado ÷ masa total que entra al cilindro (aire fresco + EGR)</text>
<text x="46" y="378" font-size="12" fill="#0f172a">Diésel, lazo de alta presión: toma antes de la turbina y entrega después del compresor</text>
<text x="46" y="402" font-size="12" fill="#0f172a">Diésel, lazo de baja presión: toma después del DPF y entrega antes del compresor</text>
</svg>
<figcaption>Circuito EGR típico. La válvula dosifica el gas que vuelve del múltiple de escape a la admisión; en muchos motores, sobre todo diésel, pasa antes por un enfriador. Ilustración propia, no a escala; la ubicación de cada pieza depende del motor.</figcaption>
</figure>

## Cuándo trabaja la EGR y cuándo no

La EGR no está abierta todo el tiempo. El curso explica que el sistema trabaja
sobre una línea fina: demasiado gas y el motor falla; muy poco y aparecen
detonaciones y NOx. Su regla general del flujo es esta:

| Condición de manejo | Flujo de EGR | Motivo |
|---|---|---|
| Crucero y aceleración de medio rango | Alto | Es cuando la combustión alcanza las mayores temperaturas |
| Baja velocidad y poca carga | Bajo | Se forman pocos NOx y el motor tolera poca dilución |
| Motor en calentamiento | Ninguno | La combustión en frío ya es inestable |
| Ralentí | Ninguno | Con tan poco aire, el gas inerte apagaría la llama |
| Aceleración a fondo | Ninguno | Se necesita todo el oxígeno para la máxima potencia |

El curso cita además **parámetros típicos de inhibición** en motores de
gasolina, que la unidad de mando usa para cerrar la válvula:

- **Temperatura del refrigerante** por debajo de lo normal, por lo general
  menos de **130 °F (unos 54 °C)**. Según la fuente, esto aplica a todos los
  motores.
- **Régimen** fuera de rango, típicamente alrededor de **4.200 rpm**, en la
  mayoría de los motores.
- **Carga del motor** baja, casi siempre del **23 % o menos**, en algunos
  motores.

Su gráfica de tasa EGR frente a la carga muestra un escalón bajo con carga
ligera, un aumento progresivo con la carga y un corte brusco al máximo.

El curso señala además que la PCM añade avance de encendido y acorta la
inyección durante el flujo alto de EGR: la combustión más lenta debe empezar
antes y, con menos aire fresco, hace falta menos combustible. Una EGR que no
responde desajusta todo ese cálculo.

## Tipos de sistema EGR

### EGR neumática o por vacío

Es la que describe el curso con más detalle. La válvula tiene un vástago unido
a un **diafragma**; de un lado actúan el vacío y un resorte calibrado, y del
otro la presión atmosférica. Cuanto más vacío recibe, más se separa la válvula
de su asiento. En este sistema intervienen dos piezas más:

- **Modulador de vacío (transductor de contrapresión).** La contrapresión del
  escape aumenta con la carga, y el modulador usa esa señal para ajustar el
  vacío que llega a la válvula. El curso describe dos puertos de vacío en el
  cuerpo de aceleración que se descubren en fases a medida que abre la
  mariposa: con el puerto A, la señal depende de la contrapresión; con el
  puerto B, ya no depende de ella.
- **Válvula de conmutación de vacío (VSV)** controlada por la PCM. Puede ser
  normalmente abierta o cerrada y se instala entre el modulador y la válvula
  EGR, o en un segundo puerto de esta. Cuando la PCM detecta una condición de
  inhibición, desenergiza la VSV, bloquea el vacío y ventila el diafragma a la
  atmósfera, con lo que la válvula EGR se cierra.

### EGR electrónica (lineal)

En los sistemas más recientes la válvula la mueve un **solenoide** o un
pequeño motor eléctrico comandado por la unidad de mando con una señal PWM
(pulsos de ancho variable). El curso pone como ejemplo la EGR lineal de
General Motors, que no tiene modulador, VSV ni mangueras: lleva un **sensor de
posición** dentro de la válvula que funciona como un sensor TPS, con una
resistencia variable alimentada con 5 V. Su tensión sube de forma lineal desde
la válvula cerrada hasta la abierta.

### EGR con enfriador

Un gas recirculado más frío es más denso y baja más la temperatura de
combustión. Por eso casi todos los diésel modernos, y muchos motores de
gasolina, lo hacen pasar por un **enfriador EGR** (intercambiador con
refrigerante del motor).

### Lazos de alta y baja presión en el diésel

En un diésel turboalimentado la presión de admisión puede ser mayor que la del
escape, y el gas no fluiría solo. Hay dos soluciones principales:

| Característica | Lazo de alta presión | Lazo de baja presión |
|---|---|---|
| Toma del gas | Múltiple de escape, antes de la turbina | Después del DPF |
| Entrega | Admisión, después del compresor | Antes del compresor |
| Gas recirculado | Con hollín, muy caliente | Ya filtrado y más frío |
| Ayudas de flujo | Mariposa de admisión diésel y turbo de geometría variable | Válvula en el escape que genera contrapresión |
| Punto débil típico | Carbón en válvula y múltiple | Riesgo de condensados hacia el compresor |

La **mariposa de admisión diésel** no regula la potencia como en gasolina:
se cierra parcialmente para crear depresión y "arrastrar" el gas EGR.

## Componentes del sistema EGR

| Componente | Función | Falla típica |
|---|---|---|
| Válvula EGR | Abre y cierra el paso del gas recirculado | Carbón en asiento y vástago, se pega |
| Sensor de posición | Informa a la unidad de mando cuánto abrió la válvula | Pista gastada, señal errática o fuera de rango |
| Modulador de vacío | Ajusta el vacío según la contrapresión | Filtro tapado, diafragma roto |
| VSV o solenoide de vacío | Habilita o inhibe el vacío hacia la válvula | Bobina abierta, conector sulfatado |
| Mangueras de vacío | Llevan la señal de vacío | Rotas, quemadas o flojas |
| Enfriador EGR | Baja la temperatura del gas recirculado | Obstrucción por hollín, fuga interna de refrigerante |
| Mariposa de admisión (diésel) | Genera la depresión que impulsa la EGR | Carbón, motor eléctrico dañado |
| Sensor de monitoreo | Temperatura del gas EGR o presión diferencial (DPFE en Ford) | Señal que no cambia al activar la EGR |

## Ejemplo práctico: cómo se calcula la tasa EGR

La tasa EGR expresa qué parte de lo que entra al cilindro es gas recirculado:

**Tasa EGR (%) = masa de gas recirculado ÷ (masa de aire fresco + masa de gas
recirculado) × 100**

Suponga un diésel en crucero que, a cierto régimen y presión de admisión,
llena sus cilindros con **150 kg/h** de carga total, y la unidad de mando pide
un **20 %** de EGR:

- Gas recirculado: 150 × 0,20 = **30 kg/h**.
- Aire fresco: 150 − 30 = **120 kg/h**.
- Comprobación: 30 ÷ (120 + 30) = 0,20, es decir, 20 %.

Ese razonamiento explica por qué muchos diésel controlan la EGR con el
**caudalímetro (MAF)**: la unidad de mando sabe cuánta carga total cabe en el
cilindro y espera ver 120 kg/h de aire fresco. Si la válvula queda pegada
abierta y el MAF mide, por ejemplo, 95 kg/h, la tasa real sube a
(150 − 95) ÷ 150 ≈ **37 %**: sobra gas inerte, falta oxígeno y aparece humo
negro. Si la válvula no abre, el MAF marca cerca de 150 kg/h y la tasa cae a 0.

En laboratorio, la tasa se mide también con el CO₂. Con un CO₂ ambiente de
0,04 %, un 2,0 % en la admisión y un 8,0 % en el escape:

(2,0 − 0,04) ÷ (8,0 − 0,04) = 1,96 ÷ 7,96 ≈ **0,246**, es decir, cerca de un
**25 %** de EGR.

Son números ilustrativos: en general, el diésel admite tasas mayores que la
gasolina porque le sobra oxígeno, y la tasa exacta la fija la calibración de
cada motor.

## Síntomas y diagnóstico

El curso distingue dos escenarios. Con **muy poco flujo** de EGR, el primer
síntoma típico es la detonación, con más NOx en el escape; ocurre si el
conducto está restringido, si la válvula no se mueve o si su circuito está
abierto o en corto. Con **mucho flujo**, aparecen temblores, apagones,
tironeos y fallas de cilindros, porque el gas diluye demasiado la mezcla.

| Síntoma | Causa probable | Qué revisar |
|---|---|---|
| Ralentí inestable o el motor se apaga al detenerse | Válvula pegada abierta o que no asienta | Carbón en el asiento; posición medida con el motor en ralentí |
| Tironeos en crucero, fallas de cilindro | Exceso de EGR | Posición pedida frente a medida; modulador o solenoide |
| Cascabeleo al acelerar con carga (gasolina) | Válvula pegada cerrada o conductos tapados | Prueba activa con escáner; conductos de escape a admisión |
| Humo negro y falta de potencia (diésel) | EGR abierta de más, MAF bajo | Datos del MAF y posición de la EGR |
| Pérdida de refrigerante sin fugas visibles, humo blanco | Fuga interna en el enfriador EGR | Prueba de presión del sistema de refrigeración |
| Rechazo por NOx en revisión técnica | EGR que no abre o abre poco | Flujo real durante la prueba activa |
| Testigo de falla encendido | Falla de flujo, circuito o sensor | Códigos P0400–P0409 y datos en vivo |

### Códigos P0400 a P0409

El sistema de autodiagnóstico compara la señal del sensor de monitoreo con los
valores esperados cuando la válvula se activa. Según el curso, se usa un sensor
de temperatura del gas EGR en el lado de admisión de la válvula o, en Ford, un
sensor de presión diferencial **DPFE** (*Differential Pressure Feedback EGR*).
Si el valor sale de rango, se enciende el testigo Check Engine y se graba un
código. En términos generales, el rango P0400–P0409 cubre:

- **P0400 a P0402:** flujo EGR con falla, insuficiente o excesivo.
- **P0403:** circuito de control de la válvula o del solenoide.
- **P0404:** rango o desempeño del circuito (la posición no sigue la orden).
- **P0405 a P0409:** circuitos de los sensores de posición o de flujo (señal
  baja, alta o fuera de rango).

La redacción exacta de cada código cambia según el fabricante. Un P0401
(flujo insuficiente) apunta muchas veces a conductos tapados por carbón, no a
la válvula. Para entender cómo se generan y leen estos códigos, consulte el
[principio del OBD](/posts/principio-del-obd-como-funciona-el-diagnostico-a-bordo-vehiculos/).

### Prueba activa con escáner

En algunos vehículos OBD II, el escáner puede activar la EGR. El curso propone
este procedimiento:

1. Lleve el motor a su temperatura normal de operación.
2. Entre al menú del escáner que controla el sistema EGR.
3. Acelere y mantenga el motor estable a **3.000 rpm**.
4. Active la VSV (EGR encendida).
5. Si todo está en orden, notará una pequeña caída de las rpm y un aumento de
   la temperatura del gas EGR, o un cambio en la señal DPFE en vehículos Ford.

Si nada cambia, la EGR no funciona y la causa puede ser mecánica o eléctrica.
Si las rpm caen muy poco, el conducto puede estar parcialmente restringido.
En la captura de ejemplo del curso, el gas EGR marca 196,3 °F (unos 91 °C)
con la EGR activada. En válvulas electrónicas, compare también la posición
pedida con la medida.

## Inspección y limpieza en términos generales

Cuando no hay prueba activa disponible, el curso recomienda revisar cada
elemento por separado:

- **Modulador:** estado general y filtro interno; si hace falta, desmontarlo
  y limpiarlo solo con aire comprimido.
- **Diafragma:** no debe estar roto ni flojo; debe sostener vacío.
- **Mangueras de vacío:** sin roturas, quemaduras ni conexiones flojas.
- **VSV:** terminales, conector y circuito eléctrico desde la PCM.
- **Válvula:** que no tenga carbón que impida asentar el vástago o que la haga
  pegarse.
- **Conductos:** con la válvula desmontada, verificar que los pasos desde el
  escape hasta la admisión no estén restringidos. El curso indica que el carbón
  pesado se retira con espátulas o herramientas en punta.

En válvulas lineales, el curso reduce la revisión a tres puntos: conductos sin
obstrucción, válvula bien asentada y circuito del sensor sin cortos ni
circuitos abiertos.

Como buena práctica general: trabaje con el motor frío, use juntas nuevas,
evite que el carbón suelto caiga hacia la admisión y no sumerja en solvente
una válvula con motor eléctrico o sensor integrado. Al terminar, borre los
códigos y haga el aprendizaje de posición si el fabricante lo exige.

## La EGR y el resto del sistema de emisiones

La EGR baja los NOx pero tiene un costo en el diésel: con menos oxígeno se
forma algo más de hollín. Ese hollín lo atrapa el filtro de partículas, que
debe regenerarse más a menudo; si quiere entender ese proceso, lea
[qué es el DPF](/posts/que-es-dpf/). Algunos fabricantes reducen la EGR y
tratan los NOx en el escape con reducción catalítica (SCR), una diferencia de
enfoque que se explica en
[ACERT frente a SCR](/posts/acert-vs-scr-tecnologias-emisiones/).

En gasolina, la EGR trabaja junto con el control lambda: no debe alterar la
mezcla que mide la
[sonda lambda](/posts/sonda-lambda-sensor-oxigeno-tipos-funcionamiento-diagnostico/),
y una toma de aire falsa en la junta de la EGR puede confundir esa medición.

## Errores comunes

- **Anular o bloquear la EGR.** No es legal en la mayoría de los países,
  provoca rechazos en la revisión técnica y, en gasolina, deja al motor sin su
  defensa contra la detonación. El curso describe el caso típico: tras clausurar
  la EGR aparece el cascabeleo y se cambian sensores de detonación sin
  resultado, cuando el origen es la propia anulación.
- **Cambiar la válvula ante un P0401 sin revisar los conductos.** El carbón en
  el múltiple o en los pasos produce el mismo código.
- **Probar con el motor frío.** La EGR está inhibida y no se moverá.
- **Ignorar las mangueras de vacío.** Una manguera agrietada deja la válvula
  sin señal o le da vacío cuando no debe.
- **Omitir el aprendizaje de posición** en válvulas electrónicas después de
  limpiarlas o cambiarlas.
- **Limpiar la EGR sin corregir la causa** del exceso de hollín o aceite en el
  diésel.

## Para seguir leyendo

Para ubicar la EGR en el recorrido completo del aire y del gas en un diésel,
siga con la
[guía de combustible, admisión y escape en motores diésel](/posts/guia-combustible-admision-escape-motores-diesel/).
Para diagnosticar con criterio, combine esta guía con el
[principio del OBD](/posts/principio-del-obd-como-funciona-el-diagnostico-a-bordo-vehiculos/)
y la de la
[sonda lambda](/posts/sonda-lambda-sensor-oxigeno-tipos-funcionamiento-diagnostico/).

**Fuentes:** curso de sistemas EGR (recirculación de gases de escape,
mecanismo e inspección) publicado en
[Mecánico Automotriz](https://www.mecanicoautomotriz.org/1538-manual-sistema-egr-recirculacion-gases-escape-mecanismo-inspeccion).
Las temperaturas, los parámetros de inhibición y la prueba activa son valores
típicos de ese curso, orientado a motores de gasolina; las conversiones a °C,
la explicación del enfriamiento por dilución, los lazos EGR del diésel, el
ejemplo de tasa EGR y la descripción general de los códigos OBD son criterios
generales no incluidos en la fuente. Valores referenciales; prevalece el
manual de servicio del vehículo.
