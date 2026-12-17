---
title: "Levantamiento topográfico: planimetría, altimetría y nivelación"
published: 2026-12-10
draft: false
featured: false
description: "Qué es un levantamiento topográfico, instrumentos, pasos para levantar un terreno con cinta, nivelación compuesta con ejercicio resuelto y error de cierre."
category: construccion
formato: guia
nivel: intermedio
tags:
  - "levantamiento-topografico"
  - "nivelacion-topografica"
  - "topografia"
  - "planimetria"
  - "construccion"
image: https://res.cloudinary.com/vadks4nc/image/upload/f_auto,q_auto/mundo-ingenieria/construccion/levantamiento-topografico-planimetria-altimetria-nivelacion
author: redaccion-tecnica
reviewedBy: redaccion-tecnica
aiAssisted: true
faq:
  - q: "¿Qué debe entregar un levantamiento topográfico de un terreno?"
    a: "Como mínimo, un plano a escala con la longitud de cada lindero, los ángulos entre lados, la superficie, la orientación al norte, los colindantes y el cuadro de datos con fecha y responsable. Si incluye altimetría, se agregan cotas, curvas de nivel o perfiles referidos a un banco de nivel. Pida también la libreta de campo o el archivo de puntos crudos: sin ellos nadie puede revisar el trabajo."
  - q: "¿Qué diferencia hay entre nivelación simple y nivelación compuesta?"
    a: "En la simple, los dos puntos se ven desde una sola puesta del nivel y basta restar la lectura adelante a la lectura atrás. La compuesta se usa cuando los puntos están lejos, hay mucho desnivel o un obstáculo: se encadenan varias puestas mediante puntos de liga, y la diferencia total es la suma de las lecturas atrás menos la suma de las lecturas adelante."
  - q: "¿Se puede levantar un terreno solo con cinta?"
    a: "Sí, en lotes pequeños, planos, despejados y accesibles. Se divide el terreno en triángulos, se miden todos sus lados de ida y de regreso y los ángulos y el área se calculan en gabinete. No sirve para conocer alturas, y en terrenos grandes, quebrados o con vegetación conviene usar estación total o GNSS."
  - q: "¿Qué es un banco de nivel y por qué es tan importante?"
    a: "Es un punto fijo y estable de cota conocida, por ejemplo una placa empotrada en concreto, que sirve de origen para todas las alturas de la obra. Si se mueve o se toma uno equivocado, todas las cotas de desplante, pisos y drenajes quedan desplazadas por igual, un error que el cierre de la nivelación no detecta."
  - q: "¿Un GNSS sustituye al nivel para dar cotas?"
    a: "Para cotas de terreno natural o de terracerías suele bastar. Para pisos terminados, pendientes de drenaje o bancos de nivel de obra, el nivel de ingeniero sigue siendo más preciso y confiable, porque la componente vertical del GNSS es la menos exacta y depende del modelo de geoide usado para pasar de altura elipsoidal a cota."
sources:
  - title: "Curso básico de topografía: planimetría, agrimensura y altimetría — Maquinarias Pesadas"
    url: "https://www.maquinariaspesadas.org/blog/188-curso-basico-topografia-planimetria-agrimensura-altimetria"
related:
  - tipos-de-planos-arquitectonicos
  - tipos-de-suelo-en-ingenieria-civil
  - tipos-de-cimentacion-en-construccion
---

Un **levantamiento topográfico** es el conjunto de mediciones de campo que
permite dibujar un terreno en un plano: dónde están sus linderos, cuánto mide,
qué superficie tiene y qué alturas guardan sus puntos. Es lo primero que se
hace antes de proyectar una casa, un fraccionamiento o una carretera, y lo
último que se revisa cuando una obra "no cuadra".

La base es el *Curso básico de topografía* del Ing. Fernando García Márquez
(Editorial Pax México), un texto clásico de las escuelas de ingeniería
mexicanas. El fragmento disponible cubre generalidades y planimetría con
cinta; el ejercicio de nivelación y sus tolerancias siguen criterios
generales del oficio, y así se indica.

## Qué es un levantamiento topográfico

El curso define el levantamiento como "el conjunto de operaciones y medios
puestos en práctica para determinar las posiciones de puntos del terreno y su
representación en un plano". Distingue dos actividades fundamentales de la
topografía: el **levantamiento**, que lleva el terreno al plano, y el
**trazo** (replanteo), que lleva el plano al terreno.

También fija un límite práctico: un levantamiento es **topográfico** mientras
el área no supere unos **30 km de lado**, aproximadamente un círculo de 30 km
de diámetro, dentro del cual se puede ignorar la curvatura de la Tierra. Más
allá entra la geodesia.

Por su calidad, el libro clasifica los levantamientos topográficos así:

| Tipo | Cómo se hace, según el curso | Uso típico |
|---|---|---|
| Precisos | Triangulaciones o poligonales de precisión | Límites entre estados, trazo de ciudades |
| Regulares | Poligonales con tránsito y cinta | Linderos de propiedades, caminos, canales, obras urbanas |
| Taquimétricos | Distancias indirectas con tránsito y estadía | Estudios previos de vías, planos a pequeña escala |
| Expeditivos | Brújula, podómetro, telémetro o a ojo | Reconocimientos del terreno |

Hoy la estación total reemplaza al tránsito con estadía, pero la idea sigue
vigente: la precisión se elige según el propósito.

## Planimetría y altimetría: la diferencia

Según el curso, la topometría se divide en tres partes:

- **Planimetría:** proyecta los puntos del terreno sobre un plano
  horizontal. Responde a "dónde está" y "cuánto mide": linderos, ángulos,
  construcciones, caminos.
- **Altimetría o nivelación:** determina las alturas de los puntos respecto a
  una superficie de referencia, que según el texto generalmente es el nivel
  medio del mar. Responde a "qué tan alto está".
- **Agrimensura:** mide superficies y las fracciona.

Un plano de linderos para escriturar es sobre todo planimetría; un drenaje o
una plataforma necesitan además altimetría. Para ver qué planos salen
después, revise los [tipos de planos arquitectónicos](/posts/tipos-de-planos-arquitectonicos/).

## Instrumentos de un levantamiento topográfico

| Instrumento | Mide | Comentario |
|---|---|---|
| Cinta | Distancias horizontales | Lotes pequeños y planos; base de todo el curso |
| Brújula | Rumbos magnéticos | Levantamientos aproximados; afectada por la declinación |
| Nivel de ingeniero | Desniveles | El instrumento más preciso para cotas |
| Teodolito o tránsito | Ángulos horizontales y verticales | Con cinta o estadía forma las poligonales clásicas |
| Estación total | Ángulos y distancias electrónicas | Registra coordenadas X, Y, Z de cada punto |
| GNSS (GPS) | Coordenadas por satélite | Rápido en terreno abierto; la altura es su punto débil |
| Dron con fotogrametría | Nube de puntos y ortofoto | Grandes áreas y volúmenes; necesita puntos de control en tierra |

El equipo de cinta que describe el curso es muy concreto:

- **Cintas de acero** de 20, 30 o 50 m, graduadas en centímetros y de unos
  7,5 mm de ancho. Las de lona llevan alambres de latón o bronce para que no
  se alarguen.
- **Cinta de invar**, aleación de acero y níquel cuya dilatación térmica es
  aproximadamente **la décima parte** de la del acero; se usa en medidas muy
  precisas.
- **Balizas** de 2,50 m, pintadas de rojo y blanco en tramos de medio metro.
- **Fichas** de acero de 25 a 40 cm; un juego tiene **11 piezas**.
- **Plomadas** de latón de 280 a 450 g.

¿Por qué 11 fichas? El cadenero de atrás (zaguero) entrega 10 al de adelante
y recoge una en cada puesta de cinta; con cinta de 20 m, cada juego de 10
recogidas equivale a 200 m medidos.

## Cómo se hace el levantamiento topográfico de un terreno: pasos

Para un levantamiento con cinta, el curso separa el **trabajo de campo** del
**trabajo de gabinete**. En campo:

1. **Reconocer el terreno** para elegir el método, estimar tiempo y personal
   y definir los vértices del polígono de base.
2. **Materializar los vértices** con estacas, marcas en roca o pavimento o
   fichas.
3. **Elegir el método** de levantamiento.
4. **Dibujar el croquis** del polígono, orientado aproximadamente.
5. **Medir los lados** del polígono y las líneas auxiliares (radiaciones,
   diagonales, líneas de liga) que lo dividen en triángulos.
6. **Medir los detalles**: construcciones, postes, árboles o banquetas,
   referidos al polígono.

El polígono de base debe volverse una figura rígida: el libro pide triángulos
lo más cercanos posible al equilátero y **evitar ángulos menores de 20°**,
porque los triángulos muy agudos amplifican los errores de medida.

En gabinete se calculan los ángulos de cada triángulo, se comprueba que sumen
180° y se obtiene el área con la fórmula de Herón. En un ejercicio del curso,
un triángulo de 19,90 m, 50,90 m y 54,00 m da ángulos de 21°36', 70°24' y
88°00' y **506,15 m²**.

Para el dibujo, la escala sigue la relación l/L = 1/M: si 128,50 m deben
caber en 6,5 cm, el libro obtiene 1:1977 y lo redondea a **1:2000**. El norte
va arriba y el cuadro de datos en el ángulo inferior derecho, con ubicación,
propietario, escala, fecha e ingeniero responsable.

## Levantamiento topográfico con cinta: métodos

El curso describe cinco métodos. Elegir el adecuado depende de qué se ve y
qué se puede medir dentro del terreno:

| Método | Cuándo usarlo |
|---|---|
| Radiaciones | Desde un punto interior se ven todos los vértices |
| Diagonales | Se pueden medir las diagonales del polígono |
| Líneas de liga | Obstáculos impiden ver tres vértices seguidos; se miden cuerdas cortas en cada esquina |
| Alineaciones | Construcciones irregulares, encerradas en un rectángulo director |
| Coordenadas rectangulares | Fija cada vértice de forma independiente; a menudo el mejor |

Con coordenadas, el área sale directa y los lados se pueden comprobar: en un
ejemplo del libro, un predio de cuatro vértices da **569,02 m²** y sus lados
calculados coinciden con los medidos con diferencias de 1 cm o menos.

Calcule el área de su predio por coordenadas o por diagonales con la [calculadora de metros cuadrados de un terreno](/herramientas/calculadora-metros-cuadrados-terreno/).

### Tolerancia de una distancia medida con cinta

Cada lado se mide de ida y de regreso. El curso da la fórmula de tolerancia
para ese caso:

**T = 2e · √(2L / l)**

donde *T* es la tolerancia, *e* el error por puesta de cinta, *L* el promedio
de las medidas y *l* la longitud de la cinta, todo en metros. Los valores de
*e* proceden de una tabla experimental que el libro toma de *Métodos
topográficos* del Ing. Ricardo Toscano:

| Condiciones de la medida | e (m) | K (m/m) |
|---|---|---|
| Terreno plano, cinta comparada, alineada, con plomada y corrección por temperatura | 0,015 | 0,0001 |
| Terreno plano, cinta bien comparada | 0,02 | 0,0003 |
| Terreno quebrado | 0,03 | 0,0005 |
| Terreno muy quebrado | 0,05 | 0,0007 |

*K* (error sistemático por metro) entra en una segunda fórmula,
T = 2(e·√(L/l) + K·L), cuando ya se conoce la longitud verdadera.

**Ejemplo en un lote.** Un lindero se mide con cinta de 30 m en terreno plano
con cinta bien comparada: 48,36 m de ida y 48,40 m de regreso.

- Promedio: L = 48,38 m. Error de cada medida: ±0,02 m.
- T = 2 × 0,02 × √(2 × 48,38 / 30) = 0,04 × √3,225 = 0,04 × 1,796 ≈
  **±0,07 m**.
- Como 0,02 < 0,07, la medida se acepta y el valor más probable es 48,38 m.

Según el libro, desviarse 2 cm de la alineación en una cintada de 20 m apenas
produce 1 mm de error; preocupan más la cinta mal comparada, la catenaria, la
cinta inclinada y la temperatura.

## Nivelación topográfica: cómo se miden las alturas

La altimetría trabaja con **cotas** (alturas sobre la referencia) y
**desniveles** (diferencias de cota). El índice del curso incluye nivelación
directa con nivel, trigonométrica con eclímetro y barométrica; en obra se usa
a diario la directa, cuya forma básica es la **nivelación diferencial**.

El punto de partida es un **banco de nivel (BN)**, un punto fijo de cota
conocida. Puede ser oficial, como una placa del INEGI en México o del IGN en
Perú, o un banco de obra con una cota arbitraria, por ejemplo 100,000 m, para
no trabajar con números negativos.

<figure class="diagram">
<svg viewBox="0 0 760 460" role="img" aria-label="Esquema de nivelación diferencial: el nivel se instala entre dos puntos; la visual horizontal corta la mira del punto A, de cota conocida 100,000 m, en la lectura atrás de 1,425 m, y la mira del punto B en la lectura adelante de 0,876 m. La altura del instrumento es 101,425 m y la cota de B resulta 100,549 m" style="width:100%;height:auto;font-family:inherit">
<rect x="0" y="0" width="760" height="460" rx="14" fill="#f8fafc"/>
<text x="380" y="32" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">Nivelación diferencial: lectura atrás y lectura adelante</text>
<path d="M40 340 L720 280 L720 360 L40 360 Z" fill="#e7e5e4"/>
<line x1="40" y1="340" x2="720" y2="280" stroke="#78716c" stroke-width="3"/>
<line x1="80" y1="150" x2="680" y2="150" stroke="#0369a1" stroke-width="2" stroke-dasharray="7 5"/>
<text x="268" y="172" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">visual horizontal</text>
<text x="268" y="188" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">AI = 101,425 m</text>
<rect x="134" y="125" width="12" height="208" fill="#ffffff" stroke="#b91c1c" stroke-width="2"/>
<rect x="134" y="145" width="12" height="20" fill="#fecaca"/>
<rect x="134" y="185" width="12" height="20" fill="#fecaca"/>
<rect x="134" y="225" width="12" height="20" fill="#fecaca"/>
<rect x="134" y="265" width="12" height="20" fill="#fecaca"/>
<rect x="134" y="305" width="12" height="20" fill="#fecaca"/>
<line x1="170" y1="150" x2="170" y2="333" stroke="#b91c1c" stroke-width="2"/>
<path d="M164 160 L170 150 L176 160 Z" fill="#b91c1c"/>
<path d="M164 323 L170 333 L176 323 Z" fill="#b91c1c"/>
<text x="180" y="230" font-size="12" font-weight="700" fill="#b91c1c">Lectura atrás</text>
<text x="180" y="246" font-size="12" font-weight="700" fill="#b91c1c">LA = 1,425 m</text>
<text x="140" y="384" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">A · BN-1</text>
<text x="140" y="400" text-anchor="middle" font-size="12" fill="#334155">cota conocida 100,000</text>
<line x1="140" y1="336" x2="140" y2="366" stroke="#475569" stroke-width="1"/>
<rect x="574" y="125" width="12" height="167" fill="#ffffff" stroke="#b45309" stroke-width="2"/>
<rect x="574" y="145" width="12" height="20" fill="#fde68a"/>
<rect x="574" y="185" width="12" height="20" fill="#fde68a"/>
<rect x="574" y="225" width="12" height="20" fill="#fde68a"/>
<rect x="574" y="265" width="12" height="20" fill="#fde68a"/>
<line x1="550" y1="150" x2="550" y2="292" stroke="#b45309" stroke-width="2"/>
<path d="M544 160 L550 150 L556 160 Z" fill="#b45309"/>
<path d="M544 282 L550 292 L556 282 Z" fill="#b45309"/>
<text x="540" y="210" text-anchor="end" font-size="12" font-weight="700" fill="#b45309">Lectura adelante</text>
<text x="540" y="226" text-anchor="end" font-size="12" font-weight="700" fill="#b45309">LD = 0,876 m</text>
<text x="580" y="324" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">B · PL-1</text>
<text x="580" y="340" text-anchor="middle" font-size="12" fill="#334155">cota 100,549</text>
<rect x="352" y="140" width="56" height="20" rx="4" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>
<circle cx="408" cy="150" r="4" fill="#334155"/>
<line x1="380" y1="160" x2="350" y2="314" stroke="#334155" stroke-width="2"/>
<line x1="380" y1="160" x2="380" y2="312" stroke="#334155" stroke-width="2"/>
<line x1="380" y1="160" x2="410" y2="310" stroke="#334155" stroke-width="2"/>
<text x="380" y="98" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Nivel (equialtímetro)</text>
<text x="380" y="114" text-anchor="middle" font-size="11" fill="#334155">a distancias parecidas de ambas miras</text>
<line x1="40" y1="372" x2="720" y2="372" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 4"/>
<text x="716" y="390" text-anchor="end" font-size="11" fill="#475569">terreno: B está más alto que A</text>
<rect x="30" y="408" width="700" height="40" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
<text x="380" y="433" text-anchor="middle" font-size="12" fill="#0f172a">AI = cota A + LA = 101,425 · cota B = AI − LD = 100,549 · desnivel = LA − LD = +0,549 m</text>
</svg>
<figcaption>Nivelación diferencial con una sola puesta de instrumento. La lectura atrás se toma sobre el punto de cota conocida y la lectura adelante sobre el punto que se quiere conocer. Ilustración propia, no a escala; los números son los del primer tramo del ejercicio de este artículo.</figcaption>
</figure>

### Nivelación topográfica con nivel de ingeniero

El nivel de ingeniero (equialtímetro) genera una visual horizontal. Se
instala entre dos puntos, se lee la mira (estadal) colocada sobre el punto de
cota conocida y luego la colocada sobre el punto nuevo:

- **Lectura atrás (LA, o BS por *backsight*):** se toma sobre un punto de
  cota conocida. Se **suma**.
- **Lectura adelante (LD, o FS por *foresight*):** se toma sobre el punto
  cuya cota se busca. Se **resta**.
- **Altura del instrumento (AI, o HI):** cota del punto de atrás + LA.
- **Cota del punto nuevo** = AI − LD.

Si la lectura adelante es menor que la de atrás, el punto nuevo está más
alto. La condición esencial de cualquier nivel es que la visual sea
horizontal; los automáticos lo logran con un compensador, pero igual se
revisan con la prueba de dos estaciones (prueba de las estacas).

Tres hábitos evitan la mayoría de los errores: poner el nivel a distancias
parecidas de las dos miras (se anulan la colimación y casi toda la curvatura
y refracción), mantener la mira vertical y apoyar los puntos de liga en algo
firme, como una estaca o una placa de cambio (el "sapo").

## Nivelación topográfica compuesta

Cuando los puntos están lejos, hay mucho desnivel o un obstáculo tapa la
visual, se encadenan varias puestas del nivel. Los puntos intermedios donde
se hace una lectura adelante y, desde la siguiente puesta, una lectura atrás
se llaman **puntos de liga (PL)** o puntos de cambio. Eso es la **nivelación
compuesta**.

Los puntos de detalle leídos desde una puesta, como las esquinas de un lote,
son **lecturas intermedias (LI)**: dan cota, pero no transmiten la
nivelación ni entran en la comprobación aritmética.

Una nivelación solo se comprueba si termina en un punto de cota conocida: el
mismo banco (circuito cerrado) u otro banco. Es la lógica que el curso aplica
a las poligonales: la de enlace "puede comprobarse", el caminamiento no.

## Nivelación topográfica: ejercicio resuelto

Se quiere dar cota a tres puntos de liga alrededor de un terreno y a una
esquina del lote. Se parte del BN-1 (cota 100,000 m), se recorre un circuito
de 800 m y se vuelve al BN-1. Las distancias entre puntos son 180, 220, 240 y
160 m.

| Punto | LA (+) | AI | LI | LD (−) | Cota (m) |
|---|---|---|---|---|---|
| BN-1 | 1,425 | 101,425 | | | 100,000 |
| PL-1 | 1,982 | 102,531 | | 0,876 | 100,549 |
| Esquina A | | | 2,105 | | 100,426 |
| PL-2 | 0,615 | 102,401 | | 0,745 | 101,786 |
| PL-3 | 0,508 | 100,555 | | 2,354 | 100,047 |
| BN-1 | | | | 0,561 | 99,994 |
| **Sumas** | **4,530** | | | **4,536** | |

**Paso 1. Cotas.** Ejemplo del primer tramo: AI = 100,000 + 1,425 =
101,425; cota de PL-1 = 101,425 − 0,876 = 100,549. Desde la segunda puesta,
AI = 100,549 + 1,982 = 102,531, y la esquina A queda en 102,531 − 2,105 =
100,426.

**Paso 2. Comprobación aritmética.** La suma de lecturas atrás menos la suma
de lecturas adelante debe igualar la cota final menos la inicial:

- ΣLA − ΣLD = 4,530 − 4,536 = −0,006 m
- Cota final − cota inicial = 99,994 − 100,000 = −0,006 m

Coinciden: las cuentas están bien. Ojo, esta comprobación no prueba que las
lecturas sean correctas.

**Paso 3. Error de cierre.** Al volver al mismo banco, la cota debía ser
100,000. El error de cierre es E = 99,994 − 100,000 = **−6 mm**.

**Paso 4. Tolerancia.** En nivelación, la tolerancia se expresa como
T = ± c · √K, con K en kilómetros recorridos. Como el fragmento del curso no
incluye su capítulo de nivelación, aquí se usa un criterio general muy
difundido, el de nivelación de tercer orden de las normas estadounidenses
(FGCS), c = 12 mm:

T = 12 × √0,8 = **±10,7 mm**

Como 6 mm < 10,7 mm, el circuito se acepta. Si el error superara la
tolerancia, se repite la nivelación. Para bancos de obras importantes se
piden valores más estrictos, y la especificación del proyecto es la que
manda.

**Paso 5. Compensación.** El error se reparte en proporción a la distancia
acumulada, con signo contrario: corrección = +6 mm × (distancia acumulada /
800 m).

| Punto | Distancia acumulada (m) | Corrección (mm) | Cota compensada (m) |
|---|---|---|---|
| PL-1 | 180 | +1,4 | 100,550 |
| PL-2 | 400 | +3,0 | 101,789 |
| PL-3 | 640 | +4,8 | 100,052 |
| BN-1 | 800 | +6,0 | 100,000 |

La esquina A, leída desde la puesta que sale de PL-1, recibe la corrección
de ese punto y queda en 100,427 m.

Con el desnivel entre dos puntos y su distancia horizontal, la [calculadora de pendiente y rampas](/herramientas/calculadora-de-pendiente-rampa/) da la pendiente en porcentaje, grados y relación 1:n.

## La libreta de campo

El curso es tajante con el registro de campo, y sus reglas valen igual para
una libreta de nivelación:

- Se anota **en el momento**, en forma clara y ordenada, con lápiz duro **3H
  o 4H** con buena punta.
- La libreta debe tener papel de buena calidad, pasta dura y tamaño de
  bolsillo. Los **datos numéricos van en la página izquierda** y los croquis
  y notas en la derecha.
- Los números **no se borran ni se escriben uno sobre otro**: si un dato está
  equivocado, se le traza una raya encima y el valor corregido se anota
  arriba.
- Cada registro lleva lugar, fecha, método, cinta usada y quién levantó,
  como los cinco registros de ejemplo del libro.

Para el autor, el registro refleja la competencia del ingeniero. Aunque la
estación total guarde los datos, siga anotando croquis, altura del
instrumento y observaciones.

## Problemas típicos en campo y cómo resolverlos

| Problema | Causa probable | Qué hacer |
|---|---|---|
| La comprobación aritmética no cierra | Error de suma o resta, o una lectura intermedia metida en la suma | Rehacer las cuentas en gabinete; no hace falta volver al campo |
| El error de cierre supera la tolerancia | Lectura mal anotada, mira inclinada, punto de liga que se hundió o se movió | Renivelar; revisar primero los tramos con lecturas dudosas |
| Ida y regreso con cinta difieren más que T | Cinta mal tensada, catenaria, ficha mal puesta o error de conteo | Repetir el lado; contar las fichas recogidas |
| Cotas desplazadas por igual en toda la obra | Se partió de un banco equivocado o movido | Verificar el BN contra un segundo banco independiente |
| Rumbos de brújula que no coinciden con planos antiguos | Variación secular de la declinación magnética | Convertir a rumbos astronómicos con la declinación de la época |

Sobre el último caso, el curso indica que la variación secular de la
declinación suma varios grados en un ciclo de unos 300 años; la anual es
menor de 1' en casi todo México y la diaria, menor de 8'.

## Errores comunes

- **Contratar "un levantamiento" sin decir para qué.** Un plano de linderos
  no trae cotas; un proyecto de cimentación o de drenaje las necesita. El
  tipo de suelo también se estudia aparte: vea los
  [tipos de suelo en ingeniería civil](/posts/tipos-de-suelo-en-ingenieria-civil/).
- **Medir cada lado una sola vez.** Sin ida y regreso no hay forma de
  calcular el error ni de compararlo con la tolerancia.
- **Confundir la comprobación aritmética con el cierre.** La primera revisa
  las cuentas; el segundo, la calidad de la nivelación.
- **Dejar la nivelación abierta.** Una línea que no vuelve a un banco puede
  tener un error de varios centímetros sin que nadie lo note.
- **Borrar en la libreta.** Un dato tachado y corregido se puede auditar;
  uno borrado, no.

## Para seguir leyendo

Las cotas del levantamiento alimentan el desplante: vea los
[tipos de cimentación en construcción](/posts/tipos-de-cimentacion-en-construccion/).
Para los términos de obra, use el
[glosario técnico de construcción](/posts/glosario-tecnico-construccion-30-terminos/),
y para leer el resultado,
[qué es un plano arquitectónico](/posts/que-es-un-plano-arquitectonico/).
Si el levantamiento es para una plataforma, sus cotas son la base del
[cálculo de volumen de corte y relleno](/posts/movimiento-de-tierras-calculo-de-volumen-corte-relleno/),
de la calculadora de [esponjamiento de suelos](/herramientas/esponjamiento-de-suelos/)
y de las
[técnicas de cortes y nivelación con motoniveladora](/posts/tecnicas-operacion-motoniveladora-cortes-nivelacion/).

**Fuentes:** *Curso básico de topografía: planimetría, agrimensura,
altimetría*, del Ing. Fernando García Márquez (Editorial Pax México),
publicado en
[Maquinarias Pesadas](https://www.maquinariaspesadas.org/blog/188-curso-basico-topografia-planimetria-agrimensura-altimetria).
El fragmento publicado no incluye el capítulo de altimetría: el ejercicio de
nivelación, el criterio de 12 mm·√K (tercer orden FGCS), la compensación y
los instrumentos modernos (estación total, GNSS, drones) son criterios
generales no incluidos en la fuente.
Valores referenciales; prevalecen las especificaciones del proyecto y la
normativa local.
