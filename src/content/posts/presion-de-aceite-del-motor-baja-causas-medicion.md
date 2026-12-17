---
title: "Presión de aceite del motor baja: causas, valores normales y cómo medirla"
published: 2026-12-18
draft: false
featured: false
description: "Presión de aceite del motor baja o alta: valores normales en ralentí y a altas rpm, causas, cómo medirla con manómetro y la lista de control Volvo para diésel."
category: mecanica-automotriz
formato: guia
nivel: intermedio
tags:
  - "presion-de-aceite"
  - "sistema-de-lubricacion"
  - "bomba-de-aceite"
  - "diagnostico-motor"
  - "motor-diesel"
image: https://res.cloudinary.com/vadks4nc/image/upload/f_auto,q_auto/mundo-ingenieria/motores/presion-de-aceite-del-motor-baja-causas-medicion
author: taller-diesel
reviewedBy: taller-diesel
aiAssisted: true
faq:
  - q: "¿Cuánta presión de aceite debe tener un motor en ralentí?"
    a: "La cifra exacta la da el fabricante de cada motor. Como referencia, el curso de lubricación consultado pide entre 1 y 2 kg/cm² en ralentí con el motor caliente, que son unos 14 a 28 psi o 98 a 196 kPa. Lo importante no es solo el número: al acelerar despacio la aguja debe subir de forma pareja, sin oscilar. Si en frío marca más, es normal, porque el aceite todavía está espeso."
  - q: "¿Puedo seguir manejando si la presión de aceite está baja?"
    a: "No es recomendable. Con poca presión, los cojinetes de bancada y de biela dejan de flotar sobre la película de aceite y empiezan a rozar metal contra metal, y el daño puede ser total en pocos minutos. Si el testigo enciende o el manómetro cae, detenga el vehículo en un lugar seguro, apague el motor y revise el nivel. Si el nivel está bien y el aviso seguía encendido, lo prudente es remolcar el vehículo hasta medir la presión real."
  - q: "¿Cómo sé si falla el sensor de presión de aceite o es el motor?"
    a: "Comparando con una medición independiente. Volvo, en su boletín para los motores D9, D12 y D16, compara primero el valor que lee el sistema de diagnóstico con el del tablero y, si hay duda, conecta un sensor de presión externo. Cuando la presión externa está dentro de tolerancia y la del sensor del motor no, el boletín indica cambiar el sensor. En un auto se hace lo mismo con un manómetro mecánico roscado en lugar del manocontacto."
  - q: "¿Un aceite más espeso soluciona la presión de aceite baja?"
    a: "Puede subir la lectura unos días, pero no corrige la causa. Si la presión cayó por cojinetes gastados, bomba con holgura, combustible en el aceite o una válvula reguladora que no asienta, el aceite más grueso solo disimula la falla y, en frío, llega más tarde a las piezas. Use el grado que pide el manual y busque el origen de la caída con un manómetro."
  - q: "¿La presión de aceite de un diésel es distinta a la de un motor de gasolina?"
    a: "El principio es el mismo: la bomba manda caudal y la presión depende de las holguras, la viscosidad y la temperatura. Cambian los regímenes de prueba, porque un diésel de camión gira mucho más lento que un motor de auto, y suele haber más consumidores, como el turbo y los surtidores que enfrían los pistones. Por eso la especificación siempre se toma del manual del motor concreto."
sources:
  - title: "Manual: presión de aceite del motor, localización de averías en camiones Volvo — Maquinarias Pesadas"
    url: "https://www.maquinariaspesadas.org/blog/1017-manual-presion-aceite-motor-camiones-volvo"
  - title: "Curso: sistemas de lubricación del motor — Maquinarias Pesadas"
    url: "https://www.maquinariaspesadas.org/blog/1119-curso-sistemas-lubricacion-motor"
  - title: "Material: sistema de lubricación del motor diésel, componentes y funciones — Maquinarias Pesadas"
    url: "https://www.maquinariaspesadas.org/blog/2453-material-sistema-lubricacion-motor-diesel-componentes-funciones"
related:
  - sistema-de-lubricacion-motor-bomba-aceite-presion-fallas
  - ciguenal-cojinetes-valvulas-motor-diesel
  - aceite-15w40-para-que-motor-es-diesel-gasolina-api
---

Cuando la presión de aceite del motor baja, casi siempre hay algo que deja
escapar el caudal de la bomba o que no le permite llegar: nivel bajo, aceite
diluido, un filtro tapado, una válvula que no asienta, una bomba gastada o
cojinetes con demasiada holgura. Encontrar la causa exige medir, no
adivinar, y hacerlo en orden.

Esta guía se apoya en tres fuentes técnicas. La principal es el boletín de
información de servicio de **Volvo Truck Corporation** grupo 221, n.º 14
(edición 02, fecha 8.03), "Presión de aceite del motor, localización de
averías — Lista de control J", para los motores diésel **D9A, D12C, D12D y
D16C**. Se completa con un curso de sistemas de lubricación, cuyas cifras
son de motores de auto, y con un material sobre la lubricación del motor
diésel. Sus datos son **ejemplos de ese fabricante o de ese curso**; manda el
manual de su motor. La explicación general del circuito está en la guía del
[sistema de lubricación del motor](/posts/sistema-de-lubricacion-motor-bomba-aceite-presion-fallas/);
aquí nos concentramos en el diagnóstico.

## Qué es la presión de aceite del motor

La bomba de aceite no produce presión por sí misma: produce **caudal**. La
presión aparece porque ese caudal tiene que pasar por pasos estrechos, sobre
todo la holgura entre el cigüeñal y sus cojinetes. Según el material
diésel, la bomba de engranajes aspira por el colador de succión, recibe el
giro de la distribución y empuja el aceite por la tubería de presión. De ahí
salen tres reglas:

- **Más rpm, más caudal y más presión**, hasta que la válvula reguladora
  empieza a descargar.
- **Más temperatura, aceite más fluido y menos presión.** El curso recuerda
  que la viscosidad disminuye con la temperatura.
- **Más holgura, más fuga y menos presión.** Por eso un motor gastado
  muestra la caída primero en ralentí y en caliente.

El curso ubica el lubricante entre **80 y 100 °C** en el cárter y entre
**100 y 180 °C** en zonas como el pistón; el material diésel exige que no
pierda sus propiedades hasta unos **200 °C** y que su punto de inflamación
supere los **250 °C**.

## Presión de aceite del motor normal: ralentí, altas rpm, frío y caliente

El curso de lubricación da una referencia clara para un motor de auto,
medida **con el motor caliente** y un manómetro en el lugar del manocontacto:

| Condición (motor caliente) | Valor en el curso | Equivalencia aproximada |
|---|---|---|
| Ralentí | 1 a 2 kg/cm² | 0,98 a 1,96 bar · 98 a 196 kPa · 14 a 28 psi |
| 4.000 rpm | más de 3,5 y menos de 5 kg/cm² | 3,43 a 4,90 bar · 343 a 490 kPa · 50 a 71 psi |
| Al acelerar lentamente | la presión debe subir sin oscilaciones de la aguja | — |

Con el motor **frío** la lectura es más alta porque el aceite está espeso, y
no es una falla. Según el material diésel, la válvula reguladora tiene un
muelle tarado a la presión nominal del sistema y, ante esa sobrepresión,
devuelve parte del aceite al cárter.

El boletín de Volvo no da la cifra: remite a "la especificación" del motor.
Tome los valores del curso como orden de magnitud y la especificación de su
motor como criterio de aprobación.

## Presión de aceite del motor diésel: qué cambia

El principio es el mismo que en gasolina, pero hay tres diferencias
prácticas:

1. **Régimen de prueba.** Un diésel de camión gira muy por debajo de las
   4.000 rpm del curso; se prueba a las rpm que fije su manual.
2. **Más consumidores.** El aceite alimenta también el turbo y, en muchos
   motores, surtidores que enfrían los pistones.
3. **Válvulas de prioridad y derivación.** El material diésel describe una
   válvula que da prioridad al turbo, porque necesita aceite en cuanto el
   motor gira, y una derivación del enfriador para el arranque en frío.

El tipo de aceite también importa. Para el grado más usado en diésel de
trabajo, vea [aceite 15W-40: para qué motor es](/posts/aceite-15w40-para-que-motor-es-diesel-gasolina-api/).

## El circuito de lubricación y sus componentes

Según el material diésel, el aceite sale del colector del cárter hacia la
bomba, pasa por el **enfriador**, donde el refrigerante le quita calor,
atraviesa los **filtros** y llega al **múltiple de aceite** (galería
principal). Ahí se divide: la mayor parte va a cojinetes, engranajes,
pistones, camisas y válvulas, y una parte más pequeña va directo al
**turbocargador**. Después todo vuelve al cárter. Dentro del cigüeñal, el
aceite viaja de los cojinetes de bancada a los de biela.

<figure class="diagram">
<svg viewBox="0 0 760 460" role="img" aria-label="Esquema del circuito de lubricación a presión: el aceite sale del cárter por el colador, la bomba lo envía al enfriador, al filtro y a la galería principal, donde está el sensor o manocontacto que sirve de punto de medición. Desde la galería se alimentan los cojinetes, el árbol de levas, los surtidores de los pistones y el turbocompresor. La válvula reguladora devuelve el exceso al cárter y todo el aceite vuelve al cárter por gravedad" style="width:100%;height:auto;font-family:inherit">
<rect x="0" y="0" width="760" height="460" rx="14" fill="#f8fafc"/>
<text x="380" y="30" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">Circuito de lubricación a presión (esquema)</text>
<text x="730" y="62" text-anchor="end" font-size="11" fill="#b45309">Sensor o manocontacto: aquí se conecta el manómetro</text>
<rect x="200" y="80" width="130" height="56" rx="8" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/>
<text x="265" y="104" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Enfriador</text>
<text x="265" y="122" text-anchor="middle" font-size="11" fill="#334155">aceite-refrigerante</text>
<rect x="380" y="80" width="130" height="56" rx="8" fill="#ecfccb" stroke="#4d7c0f" stroke-width="2"/>
<text x="445" y="104" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Filtro</text>
<text x="445" y="122" text-anchor="middle" font-size="11" fill="#334155">de aceite</text>
<rect x="560" y="80" width="170" height="56" rx="8" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
<text x="645" y="104" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Galería principal</text>
<text x="645" y="122" text-anchor="middle" font-size="11" fill="#334155">(múltiple de aceite)</text>
<circle cx="705" cy="80" r="7" fill="#f59e0b" stroke="#b45309" stroke-width="2"/>
<text x="265" y="154" text-anchor="middle" font-size="11" fill="#475569">derivación en frío</text>
<text x="445" y="154" text-anchor="middle" font-size="11" fill="#475569">derivación si se tapa</text>
<rect x="40" y="200" width="140" height="56" rx="8" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>
<text x="110" y="224" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Bomba de aceite</text>
<text x="110" y="242" text-anchor="middle" font-size="11" fill="#334155">engranajes o rotores</text>
<rect x="40" y="300" width="140" height="44" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
<text x="110" y="318" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Colador</text>
<text x="110" y="335" text-anchor="middle" font-size="11" fill="#334155">(chupador con malla)</text>
<rect x="200" y="290" width="130" height="44" rx="8" fill="#fee2e2" stroke="#b91c1c" stroke-width="2"/>
<text x="265" y="308" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Válvula reguladora</text>
<text x="265" y="325" text-anchor="middle" font-size="11" fill="#334155">limita la presión</text>
<rect x="400" y="200" width="140" height="44" rx="8" fill="#ede9fe" stroke="#6d28d9" stroke-width="2"/>
<text x="470" y="218" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Turbocompresor</text>
<text x="470" y="235" text-anchor="middle" font-size="11" fill="#334155">lubricación prioritaria</text>
<rect x="590" y="170" width="140" height="40" rx="8" fill="#ffffff" stroke="#b45309" stroke-width="2"/>
<text x="660" y="186" text-anchor="middle" font-size="11" fill="#0f172a">Cojinetes de bancada</text>
<text x="660" y="201" text-anchor="middle" font-size="11" fill="#0f172a">y de biela</text>
<rect x="590" y="222" width="140" height="40" rx="8" fill="#ffffff" stroke="#b45309" stroke-width="2"/>
<text x="660" y="238" text-anchor="middle" font-size="11" fill="#0f172a">Árbol de levas</text>
<text x="660" y="253" text-anchor="middle" font-size="11" fill="#0f172a">y balancines</text>
<rect x="590" y="274" width="140" height="40" rx="8" fill="#ffffff" stroke="#b45309" stroke-width="2"/>
<text x="660" y="290" text-anchor="middle" font-size="11" fill="#0f172a">Surtidores que</text>
<text x="660" y="305" text-anchor="middle" font-size="11" fill="#0f172a">enfrían los pistones</text>
<rect x="30" y="370" width="700" height="50" rx="8" fill="#fde68a" stroke="#b45309" stroke-width="2"/>
<text x="380" y="400" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Cárter (depósito de aceite)</text>
<line x1="110" y1="370" x2="110" y2="352" stroke="#b45309" stroke-width="3"/>
<path d="M104 354 L110 344 L116 354 Z" fill="#b45309"/>
<line x1="110" y1="300" x2="110" y2="264" stroke="#b45309" stroke-width="3"/>
<path d="M104 266 L110 256 L116 266 Z" fill="#b45309"/>
<path d="M110 200 V108 H190" fill="none" stroke="#b45309" stroke-width="3"/>
<path d="M190 102 L200 108 L190 114 Z" fill="#b45309"/>
<path d="M180 228 H265 V282" fill="none" stroke="#b45309" stroke-width="3"/>
<path d="M259 280 L265 290 L271 280 Z" fill="#b45309"/>
<line x1="265" y1="334" x2="265" y2="370" stroke="#64748b" stroke-width="2.5" stroke-dasharray="6 4"/>
<line x1="330" y1="108" x2="372" y2="108" stroke="#b45309" stroke-width="3"/>
<path d="M370 102 L380 108 L370 114 Z" fill="#b45309"/>
<line x1="510" y1="108" x2="552" y2="108" stroke="#b45309" stroke-width="3"/>
<path d="M550 102 L560 108 L550 114 Z" fill="#b45309"/>
<line x1="572" y1="136" x2="572" y2="294" stroke="#b45309" stroke-width="3"/>
<line x1="572" y1="190" x2="582" y2="190" stroke="#b45309" stroke-width="3"/>
<path d="M582 184 L590 190 L582 196 Z" fill="#b45309"/>
<line x1="572" y1="242" x2="582" y2="242" stroke="#b45309" stroke-width="3"/>
<path d="M582 236 L590 242 L582 248 Z" fill="#b45309"/>
<line x1="572" y1="294" x2="582" y2="294" stroke="#b45309" stroke-width="3"/>
<path d="M582 288 L590 294 L582 300 Z" fill="#b45309"/>
<path d="M572 172 H470 V192" fill="none" stroke="#b45309" stroke-width="3"/>
<path d="M464 190 L470 200 L476 190 Z" fill="#b45309"/>
<line x1="470" y1="244" x2="470" y2="370" stroke="#64748b" stroke-width="2.5" stroke-dasharray="6 4"/>
<line x1="660" y1="314" x2="660" y2="370" stroke="#64748b" stroke-width="2.5" stroke-dasharray="6 4"/>
<text x="380" y="446" text-anchor="middle" font-size="11" fill="#334155">Línea continua: aceite a presión · Línea discontinua: retorno al cárter por gravedad</text>
</svg>
<figcaption>Recorrido típico del aceite en un motor diésel con turbo, según el orden que describe el material de lubricación diésel: bomba, enfriador, filtros y galería. El manómetro de prueba se instala donde va el sensor o el manocontacto. Ilustración propia, no a escala; el orden y los componentes cambian según el motor.</figcaption>
</figure>

| Componente | Función | Qué pasa si falla |
|---|---|---|
| Colador de succión | Malla metálica que impide que entren restos a la bomba | Tapado: la bomba aspira poco y la presión cae |
| Bomba de aceite | Envía el caudal; de engranajes o de rotores | Holguras gastadas: menos caudal, presión baja en caliente |
| Válvula reguladora (de alivio) | Limita la presión máxima y descarga al cárter | Abierta o sucia: presión baja; pegada cerrada: presión alta |
| Enfriador y su derivación | Baja la temperatura del aceite; en frío se salta | Fuga interna: refrigerante en el aceite |
| Filtro y su derivación | Retiene partículas; si se tapa, el aceite lo rodea | Filtro dañado u obstruido: puede reducir la presión |
| Válvula del turbo | Da prioridad al turbo al arrancar | Turbo sin aceite en los primeros segundos |
| Manocontacto o sensor | Informa la presión al tablero | Lectura falsa: alarma sin falla real o al revés |

## Presión de aceite del motor baja: causas

El curso lista las causas de presión baja; Volvo las ordena de lo más
simple a lo más costoso.

| Causa | Por qué baja la presión | Cómo confirmarla |
|---|---|---|
| Nivel bajo | La bomba aspira aire cuando el colador queda descubierto | Varilla con el motor parado y nivelado |
| Aceite diluido con combustible | Baja la viscosidad y aumenta la fuga por las holguras | Olor a combustible, nivel que "sube", prueba de la gota |
| Refrigerante en el aceite | Según Volvo, obstruye los filtros y las válvulas de aceite | Aceite lechoso, pérdida de refrigerante |
| Aceite inadecuado o muy gastado | Muy fluido para la temperatura o la época del año | Grado usado frente al especificado |
| Filtro dañado u obstruido | El aceite no pasa bien por el filtro | Inspección del filtro y de su derivación |
| Válvula reguladora abierta o mal tarada | Devuelve al cárter aceite que debería ir a la galería | Asiento, cono y muelle de la válvula |
| Colador obstruido | Restringe la aspiración de la bomba | Desmontar el cárter o la bomba |
| Bomba con holgura | El aceite se recircula dentro de la bomba | Medición de holguras con galgas |
| Cojinetes de bancada o biela gastados | Holgura mayor: el aceite escapa sin resistencia | Presión baja en ralentí caliente; desarme |

Tres datos de las fuentes que no trae una lista genérica:

- **Nivel cerca del mínimo.** Volvo advierte que un nivel por debajo o cerca
  de la línea mínima puede afectar la presión "cuando se conduce por un
  terreno muy montañoso": en una pendiente larga el colador puede quedar
  descubierto.
- **Prueba de la gota.** El curso propone poner una gota de aceite de la
  varilla entre dos dedos: al separarlos, debe permanecer unida sin
  romperse. Si se corta, el aceite está muy gastado o diluido.
- **Origen del refrigerante.** Volvo enumera la junta del eje de la bomba de
  refrigerante, una fuga interna del enfriador de aceite, la culata, los
  anillos tóricos entre camisa y bloque, y grietas en culata, camisa o
  bloque. Para el combustible en el aceite remite a su lista de control C.

Para la contaminación, vea
[intervalos de cambio y contaminación del aceite](/posts/intervalos-cambio-contaminacion-aceite/)
y el [sistema de refrigeración del motor](/posts/sistema-de-refrigeracion-motor-componentes-refrigerante-fallas/).

## Presión de aceite del motor insuficiente: cómo leer el patrón

Cuándo aparece la caída orienta el diagnóstico antes de desarmar nada:

| Síntoma | Causa probable | Qué revisar primero |
|---|---|---|
| Baja solo en ralentí caliente, normal a altas rpm | Holgura en cojinetes, aceite diluido o muy fluido | Prueba de la gota, grado de aceite, presión en frío frente a caliente |
| Baja en todos los regímenes | Nivel, colador tapado, bomba gastada, válvula reguladora abierta | Nivel, válvula reguladora, bomba |
| Testigo que parpadea en curvas, frenadas o pendientes | Nivel cerca del mínimo | Varilla con el vehículo nivelado |
| Aguja que oscila al acelerar | Aire en la aspiración, válvula que vibra o no asienta | Nivel, colador, asiento de la válvula |
| Tablero marca bajo, manómetro externo normal | Sensor o manocontacto defectuoso | Cambiar el sensor según Volvo |
| Caída progresiva entre cambios de aceite | Dilución con combustible o refrigerante | Análisis del aceite |
| Presión baja con ruido de golpeteo en el bloque | Cojinetes ya dañados | Detener el motor; desarme |

El curso recuerda que el mayor desgaste ocurre en el arranque. Cómo se ven y
se miden los cojinetes dañados está en
[cigüeñal, cojinetes y válvulas del motor diésel](/posts/ciguenal-cojinetes-valvulas-motor-diesel/).

## Presión de aceite del motor alta: causas

Una presión alta es menos frecuente y suele tener una explicación sencilla:

- **Aceite frío.** Es la causa normal; el material diésel añade que la
  derivación del enfriador ayuda a que el circuito llegue antes a su presión
  nominal en frío.
- **Aceite más viscoso que el especificado**, sobre todo en clima frío.
- **Válvula reguladora pegada cerrada.** Si el émbolo o el cono no se mueve,
  nada limita la presión a altas rpm.
- **Conducto obstruido**, que puede dar una lectura alta mientras algún
  cojinete recibe poco aceite.
- **Sensor descalibrado**, que se descarta con una medición independiente.

Si la lectura alta solo aparece en frío y se normaliza al calentar, el
sistema trabaja como debe; sostenida, puede dañar la junta del filtro y los
retenes.

## Cómo medir la presión de aceite del motor con manómetro mecánico

El curso lo plantea como la primera verificación: un manómetro en el lugar
del manocontacto, lecturas a distintos regímenes y motor caliente. En la
práctica:

1. **Revise el nivel y el estado del aceite** antes de medir.
2. Con el motor apagado, **retire el manocontacto o el sensor** y rosque el
   adaptador del manómetro.
3. **Caliente el motor** hasta su temperatura normal de trabajo.
4. **Lea en ralentí** y anote el valor.
5. **Acelere lentamente** hasta el régimen de prueba del manual y observe que
   la aguja suba sin oscilar; anote el valor.
6. Compare con la especificación, reinstale el sensor como indique el
   manual y revise fugas. Aleje la manguera de poleas y del escape.

### El procedimiento de Volvo para los D9, D12 y D16

La **lista de control J** de Volvo tiene ocho puntos; se avanza al
siguiente solo si no aparece la avería:

1. Nivel de aceite entre las marcas "máx." y "mín.".
2. Calidad del aceite según la especificación de Volvo y sin contaminación
   de refrigerante ni combustible.
3. El manómetro del tablero muestra el valor correcto.
4. La presión cumple la especificación.
5. Filtros de aceite en buen estado y sin obturar.
6. Válvula reductora.
7. Válvula de seguridad.
8. Bomba de aceite: colador, conductos de presión, tubos sujetos y
   engranajes.

Para el punto 3, con VCADS Pro se ejecuta la prueba "Valores del sensor,
compruebe el motor en marcha" y se compara con el manómetro del tablero; si
no coinciden, se prueba el instrumento.

Para el punto 4 usa un **sensor de presión externo** con estas herramientas
especiales: racor **9992873**, manguera de aceite **9998493**, adaptador
**9998496** y multímetro **9510060**. En los D9A, D12D y D16A se quita el
sensor de presión del motor para conectar el externo; en el **D12C** se
quita un tapón del conducto de aceite en el bloque de cilindros. La lógica de
decisión es clara:

- Si la presión externa está **por debajo del mínimo** especificado, el
  diagnóstico sigue con los filtros.
- Si la presión externa está **dentro de tolerancia** pero la del sensor del
  motor no, se **sustituye el sensor**.

Para las válvulas, el boletín pide verificar la **marca de color**: la
válvula reductora debe tener una marca **azul**; la válvula de seguridad,
una marca **amarilla** en los D12C y D12D, y **lila** en los D9A y D16C. En
ambas se presiona el cono hacia adentro con un objeto romo y se comprueba que
no roce y que vuelva a sellar en su asiento.

## Ejemplo práctico: convertir y evaluar una lectura

En México muchos manómetros vienen en psi y el curso usa kg/cm². Suponga un
motor de auto, caliente, con estas lecturas:

- **Ralentí:** 12 psi.
- **4.000 rpm:** 55 psi.

Con 1 kg/cm² = 14,22 psi = 98,07 kPa:

- Ralentí: 12 ÷ 14,22 = **0,84 kg/cm²** (82,7 kPa; 0,83 bar). El mínimo del
  curso es 1 kg/cm², así que la lectura queda un **16 % por debajo**
  (1 − 0,84 = 0,16).
- 4.000 rpm: 55 ÷ 14,22 = **3,87 kg/cm²** (379 kPa; 3,79 bar), dentro del
  rango de 3,5 a 5 kg/cm².

**Interpretación:** la bomba da caudal suficiente cuando gira rápido, pero
en ralentí caliente el aceite escapa con facilidad. Apunta a aceite diluido
o muy fluido, o a holgura en cojinetes; con bomba o válvula reguladora
averiadas, también fallaría a 4.000 rpm. Si tras cambiar al aceite correcto
el ralentí sube a 20 psi (**1,41 kg/cm²**), vuelve al rango; si no cambia,
toca revisar cojinetes. Para convertir unidades use el
[conversor de presión y torque](/herramientas/conversor-presion-torque/).

## Holguras de la bomba de aceite según el curso

Si hay que desmontar la bomba, el curso da valores para verificarla con
galgas, tras limpiarla y revisar golpes, grietas y rayas:

| Bomba y medición | Valor habitual | Límite |
|---|---|---|
| Engranajes: holgura de los engranajes montados en su alojamiento | 0,1 mm | 0,2 mm máximo |
| Engranajes: juego entre engranajes y cuerpo de bomba | 0,1 a 0,15 mm | 0,2 mm máximo |
| Engranajes: juego entre la cara de los piñones y la tapa | 0,01 a 0,08 mm | ver corrección abajo |
| Rotores: cota A de la figura del curso | — | 0,04 mm mínimo, 0,3 mm máximo |
| Rotores: cota B de la figura del curso | — | 0,02 mm mínimo, 0,15 mm máximo |

Para una válvula de descarga mal tarada, el curso propone **interponer
arandelas** entre el muelle y el tapón. Hágalo solo si el fabricante lo
permite: en un motor gastado sube la lectura sin corregir la fuga.

## Qué hacer si se enciende el testigo de presión de aceite

1. **Detenga el vehículo** en un lugar seguro y apague el motor de
   inmediato.
2. Espere unos minutos para que el aceite baje al cárter y **revise el
   nivel** con el vehículo nivelado.
3. Si estaba bajo, complete con el aceite especificado y arranque: el
   testigo debe apagarse en segundos; si no, apague de nuevo.
4. Si el nivel era correcto, **no siga manejando**: remolque y mida con
   manómetro.
5. Busque fugas debajo del motor y alrededor del filtro.

## Errores comunes

- **Cambiar la bomba sin medir la presión.** Volvo la deja para el último
  punto de su lista.
- **Confiar solo en el sensor**, que puede dar una alarma falsa u ocultar
  una presión baja real.
- **Medir con el motor frío** y dar el motor por sano: en frío la presión
  siempre parece buena.
- **Subir la viscosidad para "tapar" la falla** en vez de buscar la causa.
- **Llenar con aceite nuevo sin limpiar el sistema** cuando la falla vino de
  aceite contaminado: Volvo exige limpiarlo a fondo antes, porque el aceite
  sucio también daña la bomba.

## Correcciones a la fuente

- Para la holgura entre la cara de los piñones y la tapa, el curso dice "si
  es inferior a 0,15, sustituir", con un valor habitual de 0,01 a 0,08 mm.
  Debe leerse **"superior a 0,15 mm"**: lo que obliga a cambiar piezas es el
  exceso de holgura.
- En la sección de la válvula de seguridad, Volvo escribe "válvula
  **reductora**" con marca lila para D9A y D16C; por el contexto, se refiere a
  la de seguridad. El boletín cita el D16C en la portada y el D16A al
  conectar el sensor externo.

## Para seguir leyendo

Para el circuito completo, lea el
[sistema de lubricación del motor](/posts/sistema-de-lubricacion-motor-bomba-aceite-presion-fallas/);
para motores enfriados por aire, el
[mantenimiento del motor Deutz](/posts/mantenimiento-motor-deutz-aceite-compresion-culata/),
y para el lubricante de un diésel de trabajo,
[aceite 15W-40](/posts/aceite-15w40-para-que-motor-es-diesel-gasolina-api/).

**Fuentes:** información de servicio de Volvo Truck Corporation, grupo 221,
n.º 14, "Presión de aceite del motor, localización de averías — Lista de
control J" (D9A, D12C, D12D, D16C), publicada en
[Maquinarias Pesadas](https://www.maquinariaspesadas.org/blog/1017-manual-presion-aceite-motor-camiones-volvo);
curso "Motores y sus sistemas auxiliares", tema 11, sistemas de lubricación
del motor, publicado en
[Maquinarias Pesadas](https://www.maquinariaspesadas.org/blog/1119-curso-sistemas-lubricacion-motor),
y material sobre el sistema de lubricación del motor diésel, componentes y
funciones, publicado en
[Maquinarias Pesadas](https://www.maquinariaspesadas.org/blog/2453-material-sistema-lubricacion-motor-diesel-componentes-funciones).
Las conversiones, el ejemplo resuelto y la comparación entre diésel y
gasolina son criterio general. Valores referenciales; prevalece el manual de
servicio del vehículo.
