---
title: "Sonda lambda: tipos, funcionamiento y diagnóstico del sensor de oxígeno"
published: 2026-12-02
draft: false
featured: false
description: "Qué significa lambda, cómo la sonda de oxígeno regula la mezcla en lazo cerrado, qué tipos existen, por qué se desgasta y cómo probarla antes de cambiarla."
category: mecanica-automotriz
formato: guia
nivel: intermedio
tags:
  - "sonda-lambda"
  - "sensor-de-oxigeno"
  - "inyeccion-electronica"
  - "emisiones"
  - "mecanica-automotriz"
image: https://res.cloudinary.com/vadks4nc/image/upload/f_auto,q_auto/mundo-ingenieria/inyeccion-electronica/sonda-lambda-sensor-oxigeno-tipos-funcionamiento-diagnostico
author: redaccion-tecnica
reviewedBy: redaccion-tecnica
aiAssisted: true
faq:
  - q: "¿Qué significa que una mezcla tenga lambda 1?"
    a: "Que el motor recibe exactamente el aire necesario para quemar todo el combustible, ni más ni menos. Lambda es el cociente entre el aire que realmente entra y el aire teóricamente necesario. Por debajo de 1 sobra combustible (mezcla rica) y por encima de 1 sobra aire (mezcla pobre). El catalizador de tres vías trabaja con su mayor eficacia en una franja muy estrecha alrededor de ese valor."
  - q: "¿Cuántos cables tiene un sensor de oxígeno y qué indica ese número?"
    a: "Como orientación, la sonda sin calefactor suele tener uno o dos cables; el catálogo usado como fuente describe sondas calentadas de tres y de cuatro conductores, y una planar de banda ancha con conector de seis. El número orienta sobre el tipo, pero no lo confirma: dos sondas con igual número de cables pueden tener calefactores de distinta potencia. Identifique siempre la pieza por su número de referencia y el diagrama eléctrico del vehículo."
  - q: "¿Cada cuánto se cambia la sonda lambda?"
    a: "El catálogo usado como fuente recomienda verificarla cada 30.000 km y cambiarla si no funciona bien o al cumplir el intervalo que fije el fabricante del vehículo. No existe un kilometraje universal: un motor que quema aceite o una fuga de refrigerante pueden arruinarla mucho antes. Lo razonable es revisarla en cada servicio con un escáner y decidir según su respuesta."
  - q: "¿Puedo instalar una sonda lambda universal en lugar de la original?"
    a: "Sí, si el fabricante de la sonda la indica como equivalente para esa referencia. La versión universal no trae el conector del vehículo: se corta el cable de la sonda vieja en el punto que indica el instructivo y se une con el adaptador incluido. Requiere un empalme bien hecho y aislado del calor; una unión floja o húmeda produce fallas intermitentes difíciles de diagnosticar."
  - q: "¿Una sonda lambda dañada puede estropear el catalizador?"
    a: "Sí. Si la sonda informa mal, la unidad de mando puede enriquecer la mezcla durante mucho tiempo. El combustible que no se quema en el cilindro termina oxidándose dentro del catalizador, lo recalienta y puede fundir su sustrato cerámico. Por eso, antes de cambiar un catalizador conviene averiguar si la causa fue una sonda o una falla de mezcla."
sources:
  - title: "Manual: sonda lambda Bosch, ventajas, clasificación y tabla de conversión — Mecánico Automotriz"
    url: "https://www.mecanicoautomotriz.org/1929-manual-sonda-lambda-bosch-ventajas-clasificacion-tabla-conversion"
related:
  - pruebas-sensores-inyeccion-electronica-gasolina-multimetro
  - sensores-senales-sistema-de-control-electronico-motor
  - principio-del-obd-como-funciona-el-diagnostico-a-bordo-vehiculos
---

La sonda lambda, o sensor de oxígeno, es la pieza que le dice a la unidad de
mando del motor si la combustión está saliendo bien. No mide el combustible ni
el aire que entra: mira lo que sale por el escape y, a partir del oxígeno que
sobra, la electrónica corrige la inyección varias veces por segundo. De ese
pequeño sensor roscado en el tubo de escape dependen el consumo, las emisiones
y la vida del catalizador.

La base es un catálogo técnico de repuestos de **un
fabricante concreto de sondas (Bosch, edición 2006)**; su clasificación, sus
cifras de ahorro y su tabla de conversión se presentan como ejemplos de ese
fabricante, no como valores generales. Lo relativo a la señal y a las pruebas
es práctica general del oficio.

## Qué significa lambda

Para quemar por completo un kilogramo de gasolina hace falta una cantidad
determinada de aire, que se llama **relación estequiométrica** y ronda los
14,7 kg de aire por kilogramo de gasolina. Lambda (λ) compara el aire que
realmente entra al cilindro con ese aire teórico:

λ = aire real ÷ aire teóricamente necesario

| Valor de lambda | Tipo de mezcla | Qué sobra en el escape | Efecto típico |
|---|---|---|---|
| λ < 1 | Rica | Combustible sin quemar (HC, CO) | Más consumo, más CO, hollín en bujías |
| λ = 1 | Estequiométrica | Casi nada | Mejor punto de trabajo del catalizador de tres vías |
| λ > 1 | Pobre | Oxígeno | Más NOx, tironeos, posible sobrecalentamiento |

El motor no busca lambda 1 por rendimiento puro, sino porque el **catalizador
de tres vías** solo puede limpiar a la vez los tres contaminantes principales
cuando la mezcla oscila muy cerca de ese valor. Con mezcla rica le falta
oxígeno para oxidar los hidrocarburos (HC) y el monóxido de carbono (CO); con
mezcla pobre no puede reducir los óxidos de nitrógeno (NOx). El catálogo de
referencia afirma que, con la mezcla correcta, el catalizador reduce hasta un
99 % esos tres compuestos.

## Qué hace la sonda lambda

Según la fuente, la sonda mide la cantidad de oxígeno de los gases de escape
y **la compara con el aire exterior**. Esa comparación es la clave: el sensor
tiene un lado expuesto a los gases y otro en contacto con aire de referencia,
que en las sondas clásicas entra a través del propio cable o del cuerpo. La
diferencia de oxígeno entre ambos lados es lo que produce la señal.

Con esa información, la unidad de mando ajusta el tiempo de inyección para
que el catalizador funcione de manera ideal. El fabricante atribuye a una
sonda en buen estado emisiones mínimas, buen desempeño y hasta un 15 % menos
de consumo, una cifra comercial de máximo que se revisa más adelante.

### La señal de la sonda de circonio

La sonda clásica usa un elemento de **dióxido de circonio** (zirconia), una
cerámica que, en caliente, deja pasar iones de oxígeno. Cuando hay mucha
diferencia de oxígeno entre el escape y el aire de referencia, aparece una
tensión entre sus electrodos de platino. Como referencia general:

- Con **mezcla rica** casi no queda oxígeno en el escape y la tensión sube
  hacia unos 0,8 a 0,9 V.
- Con **mezcla pobre** sobra oxígeno y la tensión cae hacia unos 0,1 a 0,2 V.
- El cambio entre ambos estados es brusco y ocurre muy cerca de λ = 1; por
  eso a este tipo se le llama de **banda estrecha** o de salto.

Esa respuesta solo existe con el elemento caliente. El catálogo indica que
las sondas sin calefactor necesitan una temperatura mínima de 350 °C y que
las calentadas mantienen el elemento por encima de ese valor. En frío, la
sonda no entrega una señal útil.

Existe además la sonda de **titania** (dióxido de titanio), que no genera
tensión sino que cambia de resistencia con el oxígeno y necesita una
alimentación desde la unidad de mando. El catálogo de referencia no la
menciona; si su vehículo la usa, siga los valores de su manual.

## El control en lazo cerrado

El circuito completo se cierra así: la unidad de mando calcula una inyección
base con la información del caudal o la presión de aire, la sonda informa el
resultado y la unidad corrige.

<figure class="diagram">
<svg viewBox="0 0 760 420" role="img" aria-label="Esquema del control lambda en lazo cerrado: la unidad de mando ordena al inyector, el motor recibe aire y combustible, los gases pasan por la sonda 1 antes del catalizador de tres vías y por la sonda 2 después de él; la señal de la sonda 1 regula la mezcla y la de la sonda 2 vigila el catalizador. Con mezcla rica la señal es alta y la unidad reduce la inyección; con mezcla pobre la señal es baja y la aumenta" style="width:100%;height:auto;font-family:inherit">
<rect x="0" y="0" width="760" height="420" rx="14" fill="#f8fafc"/>
<text x="380" y="32" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">Control lambda en lazo cerrado (esquema)</text>
<rect x="30" y="60" width="150" height="60" rx="8" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/>
<text x="105" y="86" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">ECU</text>
<text x="105" y="106" text-anchor="middle" font-size="12" fill="#334155">unidad de mando</text>
<rect x="270" y="60" width="140" height="60" rx="8" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
<text x="340" y="86" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Inyector</text>
<text x="340" y="106" text-anchor="middle" font-size="12" fill="#334155">dosifica combustible</text>
<line x1="180" y1="90" x2="262" y2="90" stroke="#334155" stroke-width="2"/>
<path d="M260 84 L270 90 L260 96 Z" fill="#334155"/>
<text x="225" y="82" text-anchor="middle" font-size="11" fill="#475569">corrige</text>
<rect x="250" y="160" width="180" height="90" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
<text x="340" y="198" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Motor</text>
<text x="340" y="218" text-anchor="middle" font-size="12" fill="#334155">aire + combustible</text>
<line x1="340" y1="120" x2="340" y2="152" stroke="#334155" stroke-width="2"/>
<path d="M334 150 L340 160 L346 150 Z" fill="#334155"/>
<line x1="130" y1="205" x2="242" y2="205" stroke="#334155" stroke-width="2"/>
<path d="M240 199 L250 205 L240 211 Z" fill="#334155"/>
<text x="135" y="196" font-size="12" fill="#334155">Aire</text>
<rect x="430" y="187" width="300" height="18" fill="#cbd5e1" stroke="#64748b" stroke-width="1"/>
<rect x="550" y="170" width="100" height="52" rx="6" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>
<text x="600" y="192" text-anchor="middle" font-size="12" font-weight="700" fill="#14532d">Catalizador</text>
<text x="600" y="208" text-anchor="middle" font-size="12" fill="#14532d">de 3 vías</text>
<rect x="474" y="162" width="12" height="26" rx="2" fill="#475569"/>
<rect x="684" y="162" width="12" height="26" rx="2" fill="#475569"/>
<text x="480" y="152" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">Sonda 1 (antes)</text>
<text x="738" y="152" text-anchor="end" font-size="12" font-weight="700" fill="#7c3aed">Sonda 2 (después)</text>
<text x="745" y="234" text-anchor="end" font-size="12" fill="#334155">Escape →</text>
<path d="M480 205 V300 H80 V122" fill="none" stroke="#0369a1" stroke-width="2" stroke-dasharray="6 4"/>
<path d="M74 130 L80 120 L86 130" fill="none" stroke="#0369a1" stroke-width="2"/>
<path d="M690 205 V320 H52 V122" fill="none" stroke="#7c3aed" stroke-width="2" stroke-dasharray="6 4"/>
<path d="M46 130 L52 120 L58 130" fill="none" stroke="#7c3aed" stroke-width="2"/>
<text x="200" y="292" font-size="12" fill="#0369a1">Señal de la sonda 1: regula la mezcla</text>
<text x="200" y="338" font-size="12" fill="#7c3aed">Señal de la sonda 2: vigila el catalizador</text>
<rect x="30" y="356" width="700" height="52" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
<text x="46" y="377" font-size="12" fill="#0f172a">λ &lt; 1 (rica): poco O₂ → señal alta (≈ 0,9 V) → la ECU reduce la inyección</text>
<text x="46" y="398" font-size="12" fill="#0f172a">λ &gt; 1 (pobre): exceso de O₂ → señal baja (≈ 0,1 V) → la ECU aumenta la inyección</text>
</svg>
<figcaption>Control lambda en lazo cerrado con dos sondas de circonio de banda estrecha. La sonda 1 regula la mezcla y la sonda 2 comprueba que el catalizador almacena y usa oxígeno. Ilustración propia, no a escala; las tensiones son referenciales y la disposición real depende del vehículo.</figcaption>
</figure>

Con una sonda de banda estrecha, la unidad de mando no puede mantener la
mezcla "quieta" en λ = 1: solo sabe si está rica o pobre. Por eso la corrige
de un lado al otro y la señal oscila continuamente entre valores altos y
bajos. Esa oscilación es normal y es, de hecho, una de las mejores pruebas de
que el sistema funciona.

El lazo no está cerrado siempre. Con el motor frío, mientras la sonda se
calienta, en aceleraciones a fondo o en desaceleraciones con corte de
inyección, la unidad trabaja en **lazo abierto**, con valores programados.
Cuanto antes alcanza la sonda su temperatura, antes entra el control y menos
contamina el arranque en frío.

### Una o dos sondas

El catálogo señala que muchos vehículos nuevos llevan dos o más sondas, que se
vigilan entre sí y controlan el catalizador. En la práctica, la sonda anterior
regula la mezcla y la posterior verifica que el catalizador funcione: un
catalizador sano almacena oxígeno y "aplana" las variaciones, de modo que la
sonda posterior muestra una señal mucho más estable. Si la posterior empieza a
copiar la oscilación de la anterior, el catalizador ha perdido capacidad. Este
seguimiento es uno de los pilares del
[diagnóstico a bordo (OBD)](/posts/principio-del-obd-como-funciona-el-diagnostico-a-bordo-vehiculos/).

## Tipos de sonda según el catálogo de referencia

El fabricante ordena sus sondas por evolución tecnológica. La tabla resume lo
que dice de cada una; la columna de cables es la que indica el propio
catálogo, salvo en la sonda sin calefactor, donde se completa con el criterio
general del oficio.

| Tipo | Rasgo principal | Lo que indica la fuente |
|---|---|---|
| Sin calefactor | Se calienta solo con los gases | Temperatura mínima de 350 °C; se instala cerca del motor. Suele llevar uno o dos cables (criterio general) |
| Calentada, 3 conductores | Calefactor eléctrico incorporado | Permite instalarla lejos del motor y mantiene el elemento por encima de 350 °C |
| Calentada, 4 conductores | La masa de la señal tiene cable propio | La señal no retorna por la carcasa sino por un cuarto cable; así se puede detectar un cable dañado |
| Planar | Placas cerámicas apiladas con calefactor integrado | Alcanza su temperatura dos veces más rápido, en menos de cinco segundos; reduce a la mitad las emisiones del arranque en frío |
| Planar de banda ancha | Dos células de medición y conector de 6 conductores | Mide con precisión tanto en mezcla rica como pobre; sirve incluso para motores a gas y diésel |

### Sondas calentadas: por qué el cuarto cable importa

En la sonda de tres conductores, dos cables alimentan el calefactor y el
tercero lleva la señal; el retorno de la señal se hace a través de la
carcasa, es decir, del tubo de escape y la masa del vehículo. Si esa masa se
corroe, la señal se desplaza y la unidad de mando corrige sobre un dato
falso. La versión de cuatro conductores lleva la masa de la señal por un cable
independiente, lo que según el catálogo permite identificar un cable dañado
que haría perder eficacia al control lambda.

### Sondas planar y de banda ancha

La sonda planar reemplaza el dedal cerámico clásico por láminas apiladas con
el calefactor embutido: con menos masa que calentar, entra en servicio antes,
justo cuando el motor más contamina.

La **banda ancha** da un paso más. En lugar de un salto entre rico y pobre,
entrega una señal proporcional a lambda en un rango amplio, lo que permite a
la unidad de mando saber *cuánto* se aleja la mezcla del punto ideal. Por eso
se usa en motores que trabajan deliberadamente con mezclas pobres, como en la
[inyección directa de gasolina](/posts/inyeccion-directa-gasolina-modos-estratificado-homogeneo/),
y en motores diésel. Su señal no se interpreta con un multímetro: se lee con
un escáner, porque la unidad de mando la procesa internamente.

El catálogo añade que el elemento va protegido por un tubo de acero
inoxidable soldado con láser y por revestimientos cerámicos porosos que
retienen la suciedad.

## Sonda original o universal

El catálogo distingue dos formatos de repuesto:

- **Tradicional (con conector original):** se instala directamente, sin
  modificaciones. El fabricante afirma que su gama tradicional cubre más del
  80 % de los vehículos.
- **Universal:** trae un adaptador en lugar del conector del vehículo. Se
  corta el cable en el punto que indica el instructivo y se une el adaptador
  al extremo del cable del vehículo. Según la fuente, nueve modelos
  universales reemplazan a cerca de mil referencias tradicionales (la tabla
  del propio catálogo lista unas 1.280), lo que simplifica el inventario de
  un distribuidor.

La segunda mitad del documento es una tabla de conversión de referencias
tradicionales a universales. Unos ejemplos tomados de ella:

| Referencia tradicional (ejemplo) | Equivalente universal indicado |
|---|---|
| 0258001025 | 0258986501 |
| 0258003001 | 0258986502 |
| 0258003038 | 0258986503 |
| 0258003336 | 0258986505 |
| 0258006014 | 0258986615 |

Son números de un solo fabricante y de 2006: ilustran cómo funciona una
tabla de equivalencias, no sirven para elegir una pieza hoy. Consulte el
catálogo vigente con la referencia de su sonda o los datos del vehículo.

## Por qué se desgasta una sonda lambda

La sonda trabaja a cientos de grados, sumergida en gases agresivos. El
catálogo enumera las causas de desgaste y contaminación:

- Agentes ambientales como la **sal** y la **suciedad**.
- **Choques térmicos**, por ejemplo agua fría sobre un escape caliente.
- **Esfuerzo mecánico** por vibraciones y calles en mal estado.
- **Contaminación** por combustible de mala calidad.
- **Silicio** que llega al escape cuando hay fuga de refrigerante hacia la
  cámara de combustión.
- **Acumulación de aceite y carbono** en los gases de escape.
- **Motor que quema aceite.**

Una sonda contaminada no suele morir de golpe: responde cada vez más lento
y oscila menos, y la mezcla real se aleja del punto ideal.

## Síntomas de una sonda defectuosa

El catálogo resume la diferencia entre una sonda gastada y una nueva:

| Sonda desgastada o con defecto | Sonda nueva en buen estado |
|---|---|
| No mide correctamente el oxígeno de los gases | Genera la señal con la que la unidad de mando calcula la inyección |
| Mayor consumo de combustible | Ahorro de hasta un 15 % (cifra del fabricante) |
| Peor desempeño del motor | Mejor respuesta del motor |
| Mayor emisión de contaminantes | Emisiones dentro de norma |
| Daños al catalizador | Mayor vida útil del catalizador |

En el taller se suman el testigo de falla encendido, códigos del circuito de
la sonda, de su calefactor o de eficiencia del catalizador, ralentí irregular
y rechazos en la revisión técnica de gases.

## Cómo comprobar la sonda antes de cambiarla

Un código que menciona la sonda no siempre significa que la sonda esté mala.
Ella solo informa lo que ve: una toma de aire falsa, un inyector que gotea o
una fuga en el escape antes del sensor producen exactamente la misma señal que
una sonda defectuosa. Este orden de trabajo evita cambios innecesarios:

1. **Lea los códigos y los datos en vivo con un escáner.** Observe la señal de
   la sonda y las correcciones de combustible (fuel trims) con el motor a
   temperatura normal. Unas correcciones muy alejadas de cero apuntan a un
   problema de mezcla más que a la sonda.
2. **Compruebe que oscila.** Con el motor caliente y a unas 2.000 rpm, una
   sonda de circonio sana alterna con rapidez entre señal baja y alta. Una
   señal lenta, plana o pegada en un extremo es sospechosa.
3. **Fuércela a responder.** Una aceleración brusca enriquece la mezcla y la
   señal debe subir; una pequeña entrada de aire la empobrece y la señal debe
   bajar. Si no reacciona, el problema está en la sonda o en su circuito.
4. **Mida el calefactor.** Con la sonda desconectada, mida la resistencia
   entre los cables del calefactor y verifique que llega alimentación con el
   contacto puesto. Compare con el valor del manual.
5. **Revise el cableado y el conector.** Busque aislamiento quemado por el
   escape, pines corroídos y, en sondas de tres cables, una buena masa en el
   escape.
6. **Descarte fugas de escape** antes de la sonda: el aire que entra por una
   junta rota la hace leer "pobre".

Los valores concretos de tensión y resistencia, con ejemplos de medición,
están en la guía de
[pruebas de sensores de inyección con multímetro](/posts/pruebas-sensores-inyeccion-electronica-gasolina-multimetro/),
y el criterio para medir tensiones en los terminales de los sensores, en
[voltaje del terminal del sensor](/posts/voltaje-terminal-sensor-sistema-control-electronico-motor/).
Recuerde que las sondas de banda ancha se diagnostican con escáner.

## Reemplazo de la sonda

El catálogo recomienda verificar las sondas **cada 30.000 km** y cambiarlas
cuando fallen o al alcanzar el intervalo que fije el fabricante del vehículo.
Afirma que se reemplazan sin herramientas especiales, aunque en el taller una
llave de vaso ranurada para sondas facilita el trabajo sin dañar el cable.
Como buena práctica general:

- Trabaje con el escape tibio, no caliente ni completamente frío: la rosca
  suelta con menos riesgo de dañarse.
- Use un antiagarrotante específico solo si la sonda nueva no trae la rosca
  prelubricada, y nunca lo aplique sobre la punta ni sobre el tubo protector.
- Apriete al par que indique el manual del vehículo.
- Lleve el cable por su recorrido original, sujeto y alejado del escape y de
  piezas móviles.
- Borre los códigos, haga una prueba de manejo y confirme en el escáner que
  la sonda oscila y que las correcciones de combustible vuelven a valores
  normales.

### El ejemplo de ahorro, revisado

El catálogo ilustra el beneficio con un vehículo que recorre 15.000 km al año
y pasa de 13,48 km/l con la sonda dañada a 15,50 km/l con una nueva.

| Dato del ejemplo | Sonda vieja o dañada | Sonda nueva |
|---|---|---|
| Recorrido anual | 15.000 km | 15.000 km |
| Rendimiento | 13,48 km/l | 15,50 km/l |
| Consumo anual (según el catálogo) | 1.113 l | 967 l |
| Consumo anual (recalculado) | 1.112,8 l | 967,7 l |

La diferencia anunciada es de 146 litros por año. Al recalcular, el consumo
con la sonda nueva da 967,7 litros, es decir, unos 968, y el ahorro queda en
unos 145 litros. Además, el 15 % es la mejora del *rendimiento*
(15,50 ÷ 13,48 ≈ 1,15); la reducción del *consumo* ronda el 13 %
(145 ÷ 1.113), y supone una sonda muy deteriorada.

## Errores comunes

- **Cambiar la sonda por un código sin diagnosticar.** Una toma de aire falsa
  o un inyector defectuoso dan el mismo síntoma.
- **Ignorar la causa de la contaminación.** Si el motor quema aceite o hay
  fuga de refrigerante, la sonda nueva se arruinará igual.
- **Medir con el motor frío.** En lazo abierto la señal no dice nada útil.
- **Usar selladores de silicona** cerca de la admisión o del escape que no
  sean aptos para sensores de oxígeno: el silicio envenena el elemento.
- **Empalmar una sonda universal con uniones flojas** o sin protección contra
  calor y humedad.
- **Confundir la sonda anterior con la posterior**, o el banco 1 con el banco
  2 en motores en V.
- **Elegir la sonda solo por el número de cables**, sin verificar la
  referencia ni la potencia del calefactor.

## Para seguir leyendo

La sonda lambda es uno de varios sensores que alimentan la unidad de mando;
para ver cómo encaja con el caudalímetro, el MAP o el sensor de temperatura,
lea
[sensores y señales del control electrónico del motor](/posts/sensores-senales-sistema-de-control-electronico-motor/).
Si va a medir, empiece por las
[pruebas de sensores de inyección con multímetro](/posts/pruebas-sensores-inyeccion-electronica-gasolina-multimetro/).
Para entender cómo el vehículo registra y comunica las fallas, siga con los
[sistemas de diagnóstico electrónico en vehículos](/posts/sistema-de-diagnostico-electronico-en-vehiculos/)
y con el
[principio del OBD](/posts/principio-del-obd-como-funciona-el-diagnostico-a-bordo-vehiculos/).

**Fuentes:** catálogo técnico de sondas lambda Bosch (ventajas,
clasificación y tabla de conversión, 2006) publicado en
[Mecánico Automotriz](https://www.mecanicoautomotriz.org/1929-manual-sonda-lambda-bosch-ventajas-clasificacion-tabla-conversion).
La clasificación, las cifras de ahorro y las referencias de la tabla son de
ese fabricante; el recálculo del ejemplo de consumo, la explicación de la
señal, la sonda de titania, el procedimiento de prueba y las prácticas de
instalación son criterios generales no incluidos en la fuente. Valores
referenciales; prevalece el manual de servicio del vehículo.
