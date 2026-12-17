---
title: "Sensor CKP (posición del cigüeñal): para qué sirve, síntomas y cómo probarlo"
published: 2026-12-16
draft: false
featured: false
description: "Sensor CKP (posición del cigüeñal): para qué sirve, tipos inductivo y Hall, ubicación, forma de onda, prueba con multímetro y osciloscopio y síntomas de falla."
category: mecanica-automotriz
formato: guia
nivel: intermedio
tags:
  - "sensor-ckp"
  - "inyeccion-electronica"
  - "sistema-de-encendido"
  - "diagnostico-obd"
  - "mecanica-automotriz"
image: https://res.cloudinary.com/vadks4nc/image/upload/f_auto,q_auto/mundo-ingenieria/inyeccion-electronica/sensor-ckp-posicion-ciguenal-funcionamiento-sintomas-prueba
author: redaccion-tecnica
reviewedBy: redaccion-tecnica
aiAssisted: true
faq:
  - q: "¿Un carro puede arrancar sin sensor CKP?"
    a: "En la gran mayoría de los motores con inyección electrónica, no. Sin la señal del cigüeñal la computadora no sabe si el motor gira ni en qué punto del ciclo está, así que no dispara bobinas ni inyectores. El motor de arranque mueve el cigüeñal con normalidad, pero no hay chispa ni combustible. El curso de Toyota usado como fuente lo deja claro en su cuestionario: el motor no puede seguir funcionando con la señal del árbol de levas si se pierde la del cigüeñal."
  - q: "¿Qué diferencia hay entre el sensor CKP y el sensor CMP?"
    a: "El CKP lee la rueda dentada del cigüeñal y da la velocidad del motor y el ángulo fino, diente por diente. El CMP lee el árbol de levas, que gira a la mitad de vueltas, y dice si el pistón de referencia está en compresión o en escape. La computadora necesita los dos para la inyección secuencial y la chispa individual; si falla el CMP, muchos motores siguen andando, pero si falla el CKP casi todos se detienen."
  - q: "¿Qué código de falla marca un sensor CKP dañado?"
    a: "En el estándar OBD II el grupo típico es P0335 (circuito del sensor de posición del cigüeñal) y P0336 (rango o desempeño de la señal), con variantes P0337 a P0339 para señal baja, alta o intermitente. También aparece el P0016 cuando la correlación entre cigüeñal y árbol de levas no cuadra. El código indica dónde buscar, no que el sensor esté malo: un conector flojo o una rueda dañada producen el mismo registro."
  - q: "¿Cuántos cables tiene el sensor CKP?"
    a: "El inductivo suele llevar dos cables, a veces con una malla de blindaje que es un tercer terminal, porque genera su propio voltaje. El de efecto Hall necesita tres: alimentación desde la computadora, masa y señal. Contar los cables en el conector es la forma más rápida de saber qué tipo tiene su motor antes de medir, aunque el diagrama eléctrico del modelo es lo que confirma la función de cada uno."
  - q: "¿Hay que programar el sensor CKP después de cambiarlo?"
    a: "En muchos vehículos basta con instalarlo, borrar códigos y probar. Algunos fabricantes, en cambio, piden un aprendizaje con escáner para que la computadora corrija las pequeñas diferencias entre dientes de la rueda; sin él puede quedar un código o una detección de fallas de encendido poco confiable. Revise el manual de servicio de su modelo antes de entregar el vehículo."
sources:
  - title: "Curso de interruptores y sensores de posición — Mecánico Automotriz"
    url: "https://www.mecanicoautomotriz.org/948-curso-sensores-interruptores-sensores-posicion"
  - title: "Manual de uso del osciloscopio: formas de onda de señales y comprobación de sensores — Mecánico Automotriz"
    url: "https://www.mecanicoautomotriz.org/1441-manual-uso-osciloscopio-formas-onda-senales-sensores-comprobacion"
  - title: "Manual del sistema de control electrónico del motor de gasolina: sensores y señales — Mecánico Automotriz"
    url: "https://www.mecanicoautomotriz.org/1174-manual-sistema-control-electronico-motor-gasolina-sensores-senales"
  - title: "Manual del sistema de control electrónico del motor: circuitos, sensores y partes — Mecánico Automotriz"
    url: "https://www.mecanicoautomotriz.org/1090-manual-sistema-control-electronico-motor-circuitos-sensores-partes"
related:
  - sensores-senales-sistema-de-control-electronico-motor
  - pruebas-sensores-inyeccion-electronica-gasolina-multimetro
  - sistema-de-encendido-convencional-transistorizado-electronico
---

El **sensor CKP (posición del cigüeñal)**, del inglés *Crankshaft Position*,
le dice a la computadora del motor a qué velocidad gira el cigüeñal y en qué
ángulo está en cada instante. Con ese dato se decide cuándo saltar la chispa y
cuándo abrir cada inyector. Por eso, cuando el CKP falla, el síntoma más
común es tajante: el motor da marcha pero no arranca, o se apaga de golpe
andando.

Esta guía se apoya en el curso técnico de Toyota sobre el control
electrónico del motor de gasolina (dos ediciones), un manual de osciloscopio
con formas de onda de referencia y un curso de interruptores y sensores de
posición. El ejemplo de cálculo y los códigos OBD son criterio general.

## Sensor CKP (posición del cigüeñal): para qué sirve

En la nomenclatura del curso de Toyota, el CKP genera la **señal NE**, que la
ECU (la computadora del motor, también llamada PCM o ECM) usa para detectar
el **ángulo del cigüeñal y la velocidad del motor**. Con la señal NE y la
**señal G** del sensor del árbol de levas (CMP) la ECU calcula la duración
básica de la inyección y el ángulo básico de avance del encendido. El curso
subraya que ambas señales son críticas no solo para la inyección (EFI) sino
también para el encendido electrónico (ESA).

En resumen, el CKP sirve para:

- **Medir las rpm** que ve en el tacómetro y en el escáner.
- **Sincronizar la chispa**, porque el avance se cuenta en grados de
  cigüeñal (°CA) desde una referencia.
- **Sincronizar la inyección** secuencial, junto con el CMP.
- **Informar a otros módulos.** Según la edición de circuitos del curso
  Toyota (p. 22), la señal NE entra a la ECU del motor y se envía rectificada
  a otras unidades, como la ECU de control de deslizamiento.

## Tipos de sensor de posición del cigüeñal: inductivo y de efecto Hall

| Característica | Inductivo (bobina captadora) | Efecto Hall |
|---|---|---|
| Cómo genera la señal | Un imán y una bobina; cada diente que pasa cambia el entrehierro e induce voltaje | Un chip Hall conmuta un transistor cuando cambia el campo magnético |
| Alimentación | No necesita: produce su propio voltaje | La ECU le da voltaje (5 V en muchos casos, 12 V en algunos) |
| Cables típicos | 2 (a veces con malla) | 3: alimentación, masa y señal |
| Forma de onda | Alterna, parecida a una senoide | Cuadrada, de nivel bajo a nivel alto |
| Amplitud | Sube con las rpm | Fija, no depende de las rpm |
| Señal a muy bajas rpm | Débil o nula | Completa, aun girando lento |
| Prueba con multímetro | Resistencia, aislamiento y V CA al dar marcha | Alimentación, masa y conmutación de la señal |

**El inductivo** es el que describe el curso de Toyota. El cambio del espacio
de aire entre las protuberancias del rotor y el sensor genera un voltaje en
la bobina de captación. La edición de circuitos (p. 5) lo clasifica junto a
las señales G, de oxígeno y de detonación como un sensor que "genera y emite
electricidad", al que no hace falta aplicarle voltaje; la ECU juzga su estado
por el **voltaje y la frecuencia** de lo que recibe.

**El de efecto Hall** se basa en el principio que el mismo curso explica para
sensores de posición (p. 12): al cruzar un campo magnético con una corriente
aparece una diferencia de potencial proporcional a la densidad del flujo. En
un CKP ese voltaje diminuto lo procesa un circuito integrado que entrega pulsos
limpios. El curso describe los dispositivos de salida por transistor así: la
ECU aplica 5 V a la línea, lee 5 V con el transistor apagado y 0 V cuando
conduce; algunos usan 12 V.

El manual de osciloscopio añade un tercer tipo, el **óptico**, que también
da onda cuadrada. Para comparar generaciones de encendido, vea
[el sistema de encendido convencional, transistorizado y electrónico](/posts/sistema-de-encendido-convencional-transistorizado-electronico/).

## La rueda fónica: dientes, hueco y precisión

El CKP no lee el cigüeñal liso; lee una **rueda dentada** (rueda fónica,
reluctor o rotor de sincronización) montada en él. El curso de Toyota (p. 15)
muestra un rotor de **34 protuberancias con un área de dos dientes menos**.
Como cada posición ocupa 10 °CA, la rueda equivale a 36 posiciones, y el
hueco mide 30 °CA. Es lo que en el taller se llama una rueda **36-2**; otros
fabricantes usan 60-2, con dientes cada 6°.

El hueco es la referencia: la ECU detecta un intervalo más largo y desde ahí
cuenta dientes. Pero el curso advierte un límite: el
hueco permite conocer el ángulo del cigüeñal, **no si el pistón está en el
punto muerto superior de compresión o de escape**, porque el cigüeñal da dos
vueltas por ciclo. Por eso existe la señal G: la placa del árbol de levas
tiene 1, 3 u otro número de protuberancias según el motor (p. 14), y como el
árbol de levas gira a la mitad de velocidad, su patrón se repite cada 720 °CA,
contra 360 °CA de la señal NE.

El número de dientes fija la precisión. El curso cita rotores de 12, 24 u
otra cantidad de dientes, y aclara que los de **12 protuberancias detectan el
ángulo con una precisión de 30 °CA**. En los motores más antiguos con
distribuidor, el mismo curso (p. 14) muestra los rotores G y NE dentro del
distribuidor: la señal G aparece cada 180 °CA y la NE cada 30 °CA.

<figure class="diagram">
<svg viewBox="0 0 760 470" role="img" aria-label="Rueda fónica de 34 dientes con un hueco de dos dientes frente a un sensor CKP inductivo conectado a la ECU por los terminales NE+ y NE−. Cada diente ocupa 10 grados de cigüeñal y el hueco 30 grados. Debajo, la señal alterna del sensor: ondas regulares que se interrumpen en el hueco, la marca de referencia que usa la ECU" style="width:100%;height:auto;font-family:inherit">
<rect x="0" y="0" width="760" height="470" rx="14" fill="#f8fafc"/>
<text x="380" y="32" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">Sensor CKP inductivo y rueda fónica 36-2 (34 dientes)</text>
<circle cx="170" cy="180" r="80" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
<circle cx="170" cy="180" r="22" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>
<text x="170" y="184" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">eje</text>
<rect x="250" y="176" width="16" height="8" fill="#475569" transform="rotate(-180 170 180)"/>
<rect x="250" y="176" width="16" height="8" fill="#475569" transform="rotate(-170 170 180)"/>
<rect x="250" y="176" width="16" height="8" fill="#475569" transform="rotate(-160 170 180)"/>
<rect x="250" y="176" width="16" height="8" fill="#475569" transform="rotate(-150 170 180)"/>
<rect x="250" y="176" width="16" height="8" fill="#475569" transform="rotate(-140 170 180)"/>
<rect x="250" y="176" width="16" height="8" fill="#475569" transform="rotate(-130 170 180)"/>
<rect x="250" y="176" width="16" height="8" fill="#475569" transform="rotate(-120 170 180)"/>
<rect x="250" y="176" width="16" height="8" fill="#475569" transform="rotate(-110 170 180)"/>
<rect x="250" y="176" width="16" height="8" fill="#475569" transform="rotate(-100 170 180)"/>
<rect x="250" y="176" width="16" height="8" fill="#475569" transform="rotate(-90 170 180)"/>
<rect x="250" y="176" width="16" height="8" fill="#475569" transform="rotate(-80 170 180)"/>
<rect x="250" y="176" width="16" height="8" fill="#475569" transform="rotate(-50 170 180)"/>
<rect x="250" y="176" width="16" height="8" fill="#475569" transform="rotate(-40 170 180)"/>
<rect x="250" y="176" width="16" height="8" fill="#475569" transform="rotate(-30 170 180)"/>
<rect x="250" y="176" width="16" height="8" fill="#475569" transform="rotate(-20 170 180)"/>
<rect x="250" y="176" width="16" height="8" fill="#475569" transform="rotate(-10 170 180)"/>
<rect x="250" y="176" width="16" height="8" fill="#475569" transform="rotate(0 170 180)"/>
<rect x="250" y="176" width="16" height="8" fill="#475569" transform="rotate(10 170 180)"/>
<rect x="250" y="176" width="16" height="8" fill="#475569" transform="rotate(20 170 180)"/>
<rect x="250" y="176" width="16" height="8" fill="#475569" transform="rotate(30 170 180)"/>
<rect x="250" y="176" width="16" height="8" fill="#475569" transform="rotate(40 170 180)"/>
<rect x="250" y="176" width="16" height="8" fill="#475569" transform="rotate(50 170 180)"/>
<rect x="250" y="176" width="16" height="8" fill="#475569" transform="rotate(60 170 180)"/>
<rect x="250" y="176" width="16" height="8" fill="#475569" transform="rotate(70 170 180)"/>
<rect x="250" y="176" width="16" height="8" fill="#475569" transform="rotate(80 170 180)"/>
<rect x="250" y="176" width="16" height="8" fill="#475569" transform="rotate(90 170 180)"/>
<rect x="250" y="176" width="16" height="8" fill="#475569" transform="rotate(100 170 180)"/>
<rect x="250" y="176" width="16" height="8" fill="#475569" transform="rotate(110 170 180)"/>
<rect x="250" y="176" width="16" height="8" fill="#475569" transform="rotate(120 170 180)"/>
<rect x="250" y="176" width="16" height="8" fill="#475569" transform="rotate(130 170 180)"/>
<rect x="250" y="176" width="16" height="8" fill="#475569" transform="rotate(140 170 180)"/>
<rect x="250" y="176" width="16" height="8" fill="#475569" transform="rotate(150 170 180)"/>
<rect x="250" y="176" width="16" height="8" fill="#475569" transform="rotate(160 170 180)"/>
<rect x="250" y="176" width="16" height="8" fill="#475569" transform="rotate(170 170 180)"/>
<line x1="214" y1="86" x2="276" y2="74" stroke="#b91c1c" stroke-width="1.5"/>
<text x="280" y="70" font-size="12" font-weight="700" fill="#b91c1c">Hueco de 2 dientes</text>
<text x="280" y="85" font-size="11" fill="#b91c1c">30 °CA sin diente</text>
<rect x="280" y="166" width="74" height="28" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
<text x="317" y="184" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">CKP</text>
<text x="317" y="216" text-anchor="middle" font-size="11" fill="#334155">bobina + imán</text>
<text x="317" y="231" text-anchor="middle" font-size="11" fill="#334155">entrehierro</text>
<line x1="354" y1="174" x2="430" y2="174" stroke="#0369a1" stroke-width="2"/>
<line x1="354" y1="186" x2="430" y2="186" stroke="#0369a1" stroke-width="2"/>
<rect x="430" y="150" width="110" height="60" rx="8" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/>
<text x="485" y="174" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">ECU</text>
<text x="485" y="192" text-anchor="middle" font-size="11" fill="#334155">NE+ / NE−</text>
<rect x="556" y="62" width="186" height="200" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
<text x="568" y="84" font-size="12" font-weight="700" fill="#0f172a">Rueda del ejemplo (Toyota)</text>
<text x="568" y="102" font-size="12" fill="#0f172a">34 dientes + hueco de 2</text>
<text x="568" y="120" font-size="12" fill="#0f172a">= 36 posiciones</text>
<text x="568" y="138" font-size="12" fill="#0f172a">1 diente cada 10 °CA</text>
<text x="568" y="156" font-size="12" fill="#0f172a">Hueco: 30 °CA</text>
<text x="568" y="174" font-size="12" font-weight="700" fill="#0f172a">Rueda de 12 dientes:</text>
<text x="568" y="192" font-size="12" fill="#0f172a">precisión de 30 °CA</text>
<text x="568" y="210" font-size="12" font-weight="700" fill="#0f172a">Señal G (CMP): 1, 3 u</text>
<text x="568" y="228" font-size="12" fill="#0f172a">otro número de pulsos</text>
<text x="568" y="246" font-size="12" fill="#0f172a">cada 720 °CA</text>
<rect x="30" y="300" width="700" height="150" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
<text x="46" y="322" font-size="12" font-weight="700" fill="#0f172a">Señal NE en el osciloscopio (tensión alterna)</text>
<line x1="60" y1="380" x2="710" y2="380" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 4"/>
<text x="48" y="384" text-anchor="middle" font-size="11" fill="#334155">0</text>
<path d="M70 380 L72.0 365.0 L74.0 354.0 L76.0 350.0 L78.0 354.0 L80.0 365.0 L82.0 380.0 L84.0 395.0 L86.0 406.0 L88.0 410.0 L90.0 406.0 L92.0 395.0 L94.0 380.0 L96.0 365.0 L98.0 354.0 L100.0 350.0 L102.0 354.0 L104.0 365.0 L106.0 380.0 L108.0 395.0 L110.0 406.0 L112.0 410.0 L114.0 406.0 L116.0 395.0 L118.0 380.0 L120.0 365.0 L122.0 354.0 L124.0 350.0 L126.0 354.0 L128.0 365.0 L130.0 380.0 L132.0 395.0 L134.0 406.0 L136.0 410.0 L138.0 406.0 L140.0 395.0 L142.0 380.0 L144.0 365.0 L146.0 354.0 L148.0 350.0 L150.0 354.0 L152.0 365.0 L154.0 380.0 L156.0 395.0 L158.0 406.0 L160.0 410.0 L162.0 406.0 L164.0 395.0 L166.0 380.0 L168.0 365.0 L170.0 354.0 L172.0 350.0 L174.0 354.0 L176.0 365.0 L178.0 380.0 L180.0 395.0 L182.0 406.0 L184.0 410.0 L186.0 406.0 L188.0 395.0 L190.0 380.0 L192.0 365.0 L194.0 354.0 L196.0 350.0 L198.0 354.0 L200.0 365.0 L202.0 380.0 L204.0 395.0 L206.0 406.0 L208.0 410.0 L210.0 406.0 L212.0 395.0 L214.0 380.0 L216.0 365.0 L218.0 354.0 L220.0 350.0 L222.0 354.0 L224.0 365.0 L226.0 380.0 L228.0 395.0 L230.0 406.0 L232.0 410.0 L234.0 406.0 L236.0 395.0 L238.0 380.0 L240.0 365.0 L242.0 354.0 L244.0 350.0 L246.0 354.0 L248.0 365.0 L250.0 380.0 L252.0 395.0 L254.0 406.0 L256.0 410.0 L258.0 406.0 L260.0 395.0 L262.0 380.0 L264.0 365.0 L266.0 354.0 L268.0 350.0 L270.0 354.0 L272.0 365.0 L274.0 380.0 L276.0 395.0 L278.0 406.0 L280.0 410.0 L282.0 406.0 L284.0 395.0 L286.0 380.0 L288.0 365.0 L290.0 354.0 L292.0 350.0 L294.0 354.0 L296.0 365.0 L298.0 380.0 L300.0 395.0 L302.0 406.0 L304.0 410.0 L306.0 406.0 L308.0 395.0 L310.0 380.0 L312.0 365.0 L314.0 354.0 L316.0 350.0 L318.0 354.0 L320.0 365.0 L322.0 380.0 L324.0 395.0 L326.0 406.0 L328.0 410.0 L330.0 406.0 L332.0 395.0 L334.0 380.0 L336.0 365.0 L338.0 354.0 L340.0 350.0 L342.0 354.0 L344.0 365.0 L346.0 380.0 L348.0 395.0 L350.0 406.0 L352.0 410.0 L354.0 406.0 L356.0 395.0 L358.0 380.0 L360.0 365.0 L362.0 354.0 L364.0 350.0 L366.0 354.0 L368.0 365.0 L370.0 380.0 L372.0 395.0 L374.0 406.0 L376.0 410.0 L378.0 406.0 L380.0 395.0 L382.0 380.0 L385.0 379.2 L388.0 378.4 L391.0 377.7 L394.0 377.0 L397.0 376.3 L400.0 375.8 L403.0 375.2 L406.0 374.8 L409.0 374.5 L412.0 374.2 L415.0 374.1 L418.0 374.0 L421.0 374.1 L424.0 374.2 L427.0 374.5 L430.0 374.8 L433.0 375.2 L436.0 375.8 L439.0 376.3 L442.0 377.0 L445.0 377.7 L448.0 378.4 L451.0 379.2 L454.0 380.0 L456.0 365.0 L458.0 354.0 L460.0 350.0 L462.0 354.0 L464.0 365.0 L466.0 380.0 L468.0 395.0 L470.0 406.0 L472.0 410.0 L474.0 406.0 L476.0 395.0 L478.0 380.0 L480.0 365.0 L482.0 354.0 L484.0 350.0 L486.0 354.0 L488.0 365.0 L490.0 380.0 L492.0 395.0 L494.0 406.0 L496.0 410.0 L498.0 406.0 L500.0 395.0 L502.0 380.0 L504.0 365.0 L506.0 354.0 L508.0 350.0 L510.0 354.0 L512.0 365.0 L514.0 380.0 L516.0 395.0 L518.0 406.0 L520.0 410.0 L522.0 406.0 L524.0 395.0 L526.0 380.0 L528.0 365.0 L530.0 354.0 L532.0 350.0 L534.0 354.0 L536.0 365.0 L538.0 380.0 L540.0 395.0 L542.0 406.0 L544.0 410.0 L546.0 406.0 L548.0 395.0 L550.0 380.0 L552.0 365.0 L554.0 354.0 L556.0 350.0 L558.0 354.0 L560.0 365.0 L562.0 380.0 L564.0 395.0 L566.0 406.0 L568.0 410.0 L570.0 406.0 L572.0 395.0 L574.0 380.0 L576.0 365.0 L578.0 354.0 L580.0 350.0 L582.0 354.0 L584.0 365.0 L586.0 380.0 L588.0 395.0 L590.0 406.0 L592.0 410.0 L594.0 406.0 L596.0 395.0 L598.0 380.0 L600.0 365.0 L602.0 354.0 L604.0 350.0 L606.0 354.0 L608.0 365.0 L610.0 380.0 L612.0 395.0 L614.0 406.0 L616.0 410.0 L618.0 406.0 L620.0 395.0 L622.0 380.0 L624.0 365.0 L626.0 354.0 L628.0 350.0 L630.0 354.0 L632.0 365.0 L634.0 380.0 L636.0 395.0 L638.0 406.0 L640.0 410.0 L642.0 406.0 L644.0 395.0 L646.0 380.0 L648.0 365.0 L650.0 354.0 L652.0 350.0 L654.0 354.0 L656.0 365.0 L658.0 380.0 L660.0 395.0 L662.0 406.0 L664.0 410.0 L666.0 406.0 L668.0 395.0 L670.0 380.0" fill="none" stroke="#dc2626" stroke-width="2"/>
<line x1="166" y1="420" x2="190" y2="420" stroke="#0f172a" stroke-width="1.2"/>
<line x1="166" y1="414" x2="166" y2="426" stroke="#0f172a" stroke-width="1.2"/>
<line x1="190" y1="414" x2="190" y2="426" stroke="#0f172a" stroke-width="1.2"/>
<text x="178" y="440" text-anchor="middle" font-size="11" fill="#0f172a">10 °CA</text>
<line x1="382" y1="420" x2="454" y2="420" stroke="#b91c1c" stroke-width="1.2"/>
<line x1="382" y1="414" x2="382" y2="426" stroke="#b91c1c" stroke-width="1.2"/>
<line x1="454" y1="414" x2="454" y2="426" stroke="#b91c1c" stroke-width="1.2"/>
<text x="418" y="440" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">hueco 30 °CA</text>
<text x="418" y="336" text-anchor="middle" font-size="11" fill="#b91c1c">referencia</text>
<text x="712" y="336" text-anchor="end" font-size="11" fill="#334155">más rpm = más amplitud y frecuencia</text>
</svg>
<figcaption>Rueda fónica de 34 dientes con hueco de dos, como la del curso de Toyota, y la señal NE que produce un CKP inductivo. El tramo sin pulsos marca la referencia de posición. Ilustración propia, no a escala.</figcaption>
</figure>

## Ejemplo práctico: de la frecuencia del CKP a las rpm

Con la rueda del curso (36 posiciones de 10 °CA, 34 dientes reales) se puede
pasar de lo que muestra el osciloscopio a las rpm, y al revés.

**Motor en ralentí a 750 rpm:**

- Vueltas por segundo: 750 ÷ 60 = **12,5 rev/s**.
- Tiempo de una vuelta: 1 ÷ 12,5 = **80 ms**.
- Frecuencia de los dientes: 12,5 × 36 = **450 Hz** (un diente cada
  1 ÷ 450 ≈ **2,2 ms**).
- Duración del hueco de 30 °CA: 80 × 30 ÷ 360 ≈ **6,7 ms**, tres veces el
  período normal.

**Al dar marcha a unas 200 rpm:** 3,33 rev/s, 120 Hz, un diente cada
8,3 ms y el hueco cada 300 ms. Para ver dos huecos seguidos en pantalla
necesita más de 300 ms de barrido; por ejemplo, 50 ms por división en una
pantalla de 10 divisiones.

**Al revés:** un período entre dientes de 1,11 ms equivale a unos 900 Hz;
entre 36 posiciones da 25 rev/s, es decir, **1.500 rpm**. Si el escáner marca
otra cosa, desconfíe del dato o del cableado.

## Sensor CKP: ubicación y cómo encontrarlo

En la ilustración del curso de Toyota (p. 13) el CKP está en la parte baja y
delantera del motor, junto al extremo del cigüeñal, mientras el CMP va en la culata, al final del árbol de levas.
En general, el sensor de posición del cigüeñal suele estar en uno de estos
lugares:

1. **Junto a la polea del cigüeñal**, en la tapa de distribución o el bloque.
2. **Cerca del volante**, a través de la carcasa del embrague o del
   convertidor.
3. **En un costado del bloque**, leyendo una rueda montada en el cigüeñal
   dentro del cárter.
4. **Dentro del distribuidor**, en motores antiguos, como el tipo de
   referencia del curso.

Para un modelo concreto, como "sensor CKP Chevy" o "sensor CKP Tsuru 3",
busque un conector de 2 o 3 cables cerca del cigüeñal o del volante,
confírmelo con el diagrama eléctrico de su motor y revise si trae
distribuidor. La ubicación depende del motor, no de la marca.

## Señal y forma de onda del CKP

El manual de osciloscopio clasifica al CKP inductivo como una **señal
modulada por frecuencia**: hay que observar amplitud, frecuencia, forma y
anchura del impulso. Su oscilograma de referencia (p. 5) muestra ondas
alternas regulares que se interrumpen en un tramo casi plano: el hueco de la
rueda. El de efecto Hall (p. 6) es una serie de pulsos rectangulares entre
0 V y un nivel fijo.

Tres reglas del manual (p. 11) ayudan a no confundirse:

- En un CKP inductivo, **la amplitud y la frecuencia aumentan con las rpm**.
  Una onda pequeña al dar marcha no es por sí sola una falla.
- Si la onda sale **invertida**, el componente está conectado con la polaridad
  opuesta a la de referencia y "no indica un fallo en sí".
- Si la imagen es muy alta o se corta arriba, aumente la escala de tensión;
  si está muy comprimida, reduzca la escala de tiempo.

Sí es anormal: pulsos que faltan fuera del hueco, picos muy desiguales en
una vuelta, ruido montado o una línea plana mientras el motor gira.

## Cómo probar el sensor CKP con multímetro

El manual de osciloscopio recuerda que el multímetro sirve para pruebas
estáticas y cambios graduales, y el osciloscopio para señales rápidas e
intermitentes. Aun así, el multímetro descarta muchas fallas; para repasar su
manejo, vea
[cómo usar un multímetro automotriz](/posts/como-usar-un-multimetro-automotriz-voltaje-bateria-continuidad/).

**Sensor inductivo (2 cables):**

1. **Resistencia de la bobina** con el conector suelto. Compare con el valor
   del manual del vehículo; una lectura infinita es bobina abierta y una
   cercana a cero, bobina en corto. En la
   [guía de pruebas de sensores de inyección con multímetro](/posts/pruebas-sensores-inyeccion-electronica-gasolina-multimetro/)
   citamos el ejemplo de otro curso, de unos 700 Ω.
2. **Aislamiento a masa:** entre cualquier terminal y la carcasa o el bloque
   no debe haber continuidad.
3. **Voltaje alterno (V CA)** en los terminales mientras otra persona da
   marcha. Debe aparecer una lectura que sube con las rpm.
4. **Frecuencia (Hz)**, si su multímetro la mide: compárela con la cuenta del
   ejemplo anterior.

**Sensor de efecto Hall (3 cables):**

1. **Alimentación:** llave en contacto, mida entre el cable de alimentación
   del conector y masa (5 V o 12 V según el sistema).
2. **Masa:** el curso de Toyota (p. 3) explica que las masas de sensores (E2,
   E21) van unidas a la masa E1 de la ECU para mantener el mismo potencial.
   Una masa con resistencia altera la señal.
3. **Línea de señal con el sensor desconectado:** en los diseños de salida por
   transistor, la ECU aplica su voltaje a esa línea, igual que con el
   interruptor del lado de masa del curso de interruptores (p. 5): abierto,
   la PCM lee el voltaje suministrado; cerrado, casi 0 V. Sin voltaje, la
   falla está en el cable o en la ECU.
4. **Conmutación:** con el sensor conectado, gire el cigüeñal despacio con
   una llave sobre el perno de la polea. La señal debe alternar entre casi 0 V
   y el nivel alto.

## Cómo probar el sensor CKP con osciloscopio

El procedimiento general del manual para sensores inductivos (p. 13) es:

1. Busque en la tabla de terminales cuál corresponde al sensor.
2. Conecte una sonda del osciloscopio al terminal del módulo de control y la
   otra a masa. El manual indica el cable rojo al terminal de la ECU y el
   negro a una buena masa; si los invierte, solo verá la onda invertida.
3. Arranque el motor (o dé marcha si no arranca) y observe la señal.
4. Compare con la forma de onda de referencia.
5. Suba las rpm y compruebe que la amplitud aumenta.

La edición de circuitos del curso de Toyota (p. 5) coincide: al medir el
voltaje en el terminal de la ECU, las señales NE y de detonación aparecen como
ondas de corriente alterna, y con un osciloscopio "se pueden tomar medidas muy
precisas". Si puede, mida CKP y CMP en dos canales: el pulso G debe caer
siempre en el mismo punto respecto del hueco.

Para un CKP Hall, ajuste la escala a 0-5 V o 0-12 V, que según el manual son
los rangos bajos habituales de los osciloscopios digitales, y verifique pulsos
de altura constante, flancos rectos y el hueco en su lugar.

## Síntomas de un sensor CKP dañado

El curso de Toyota es claro (p. 15): **si la ECU no recibe la señal NE,
determina que el motor se ha detenido y lo para**; su cuestionario (p. 24)
descarta que pueda seguir con la señal G. Si falta la G, en cambio, unos
modelos siguen funcionando y otros se detienen.

Los síntomas típicos son:

- **No arranca: da marcha, pero no hay chispa ni inyección.** El tacómetro
  queda en cero durante la marcha y el escáner muestra 0 rpm.
- **Se apaga de golpe andando**, a menudo al calentarse, y vuelve a arrancar
  cuando se enfría; es clásico de una bobina que se abre con la temperatura.
- **Tirones, fallas de encendido o corte** a cierta velocidad, por una señal
  ruidosa o dientes dañados.
- **Tacómetro que salta o cae a cero** de forma intermitente.
- **Testigo Check Engine** con códigos del grupo P0335-P0339 o de
  correlación cigüeñal-árbol de levas. Para entender cómo se registran, lea
  [el principio del OBD](/posts/principio-del-obd-como-funciona-el-diagnostico-a-bordo-vehiculos/).

Ojo con el diagnóstico de "no hay chispa ni inyección": el inmovilizador
produce lo mismo. La edición de circuitos del curso (p. 22) indica que, si se
intenta arrancar con una llave no registrada, la ECU prohíbe la inyección y el
encendido. Si el escáner muestra rpm durante la marcha, el CKP está
entregando señal; revise el
[sistema inmovilizador](/posts/sistema-inmovilizador-motor-componentes-funcionamiento/).

El curso de interruptores aporta otro dato útil (p. 6): al girar la llave a
arranque, la terminal STA de la PCM recibe voltaje de batería. Con escáner,
ver la señal de arranque activa y 0 rpm al mismo tiempo apunta directo al
circuito del CKP.

## Tabla de diagnóstico del sensor CKP

| Lo que observa | Causa probable | Qué revisar |
|---|---|---|
| Da marcha, 0 rpm en el escáner, sin chispa ni pulso de inyector | CKP abierto, conector suelto o rueda dañada | Resistencia o alimentación, conector y onda al dar marcha |
| Da marcha, el escáner sí muestra rpm, sin chispa ni inyección | Inmovilizador o falla aguas abajo | Testigo de llave, códigos del inmovilizador, relé principal |
| Se apaga en caliente y arranca en frío | Bobina del inductivo que se abre con el calor | Resistencia en frío y en caliente; onda con el motor caliente |
| Arranca y anda, pero con código de correlación | Rueda o cadena desfasadas, CMP | CKP y CMP en dos canales; marcas de distribución |
| Tironeo o fallas a cierta velocidad | Ruido en la señal, entrehierro, dientes dañados | Blindaje y ruta del arnés, virutas en el imán |
| Onda invertida pero estable | Sondas o polaridad del sensor al revés | Ninguna falla por sí misma, según el manual |
| Hall sin voltaje en la línea de señal | Cable abierto o ECU sin salida | Continuidad del arnés y alimentación de la ECU |

## Reemplazo del sensor CKP: consejos

- **Confirme antes de comprar:** muchas fallas atribuidas al sensor están en
  el conector, un arnés rozado o la masa.
- **Limpie la punta y revise la rueda fónica.** El imán del inductivo atrae
  virutas, y un diente doblado o agrietado deforma la señal.
- **Respete el entrehierro** del manual; un sensor mal asentado da señal débil.
- **Use el tipo correcto:** inductivo y Hall no son intercambiables aunque se
  parezcan.
- **Cambie el anillo O**, aplique el par indicado y haga el aprendizaje si el
  fabricante lo exige.

## Errores comunes

- **Medir un CKP inductivo con el motor detenido** y concluir que no tiene
  señal: solo genera voltaje cuando gira.
- **Buscar voltaje de alimentación en un inductivo.** No lo tiene; los dos
  cables son la salida de la bobina.
- **Tomar como falla una onda invertida** en el osciloscopio.
- **Olvidar el CMP.** Sin él, el hueco no basta para saber si el cilindro está
  en compresión o en escape.
- **Pasar el arnés del CKP junto a los cables de alta tensión**, que meten
  ruido en la señal.

## Para seguir leyendo

Para el panorama de señales que recibe la computadora, siga con
[sensores y señales del sistema de control electrónico del motor](/posts/sensores-senales-sistema-de-control-electronico-motor/).
Los elementos Hall y la referencia de 5 V reaparecen en el
[sensor TPS](/posts/sensor-tps-funcionamiento-voltaje-sintomas-diagnostico/).

**Fuentes:** curso técnico de Toyota del sistema de control electrónico del
motor de gasolina, en sus ediciones de
[sensores y señales](https://www.mecanicoautomotriz.org/1174-manual-sistema-control-electronico-motor-gasolina-sensores-senales)
y de
[circuitos, sensores y partes](https://www.mecanicoautomotriz.org/1090-manual-sistema-control-electronico-motor-circuitos-sensores-partes);
[manual de uso del osciloscopio con formas de onda de sensores](https://www.mecanicoautomotriz.org/1441-manual-uso-osciloscopio-formas-onda-senales-sensores-comprobacion),
y [curso de interruptores y sensores de posición](https://www.mecanicoautomotriz.org/948-curso-sensores-interruptores-sensores-posicion),
publicados en Mecánico Automotriz. Las ruedas de 34 y 12 dientes, los grados de
cigüeñal y los terminales son ejemplos de Toyota; la rueda 60-2, el cálculo de
frecuencias, los códigos OBD y los consejos de reemplazo son criterio general
no incluido en las fuentes. Valores referenciales; prevalece el manual de
servicio del vehículo.
