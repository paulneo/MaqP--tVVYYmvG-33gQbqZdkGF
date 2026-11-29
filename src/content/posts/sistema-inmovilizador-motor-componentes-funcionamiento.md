---
title: "Sistema inmovilizador del motor: componentes, funcionamiento y fallas"
published: 2026-11-30
draft: false
featured: false
description: "Qué es el inmovilizador del motor, qué hacen la llave con chip, la bobina, el amplificador y las ECU, cómo se autoriza el arranque y cómo diagnosticar fallas."
category: mecanica-automotriz
formato: guia
nivel: intermedio
tags:
  - "inmovilizador"
  - "llave-con-transpondedor"
  - "ecu-del-motor"
  - "electricidad-automotriz"
  - "diagnostico-automotriz"
image: https://res.cloudinary.com/vadks4nc/image/upload/f_auto,q_auto/mundo-ingenieria/electricidad-automotriz/sistema-inmovilizador-motor-componentes-funcionamiento
author: redaccion-tecnica
reviewedBy: redaccion-tecnica
aiAssisted: true
faq:
  - q: "¿Cómo saber si el inmovilizador es el que impide arrancar el motor?"
    a: "La pista principal es que el motor de arranque hace girar el motor con normalidad pero este no prende, y que el testigo de seguridad no se comporta como de costumbre al dar contacto: sigue parpadeando o queda encendido. Si además el problema desaparece con otra llave registrada del mismo vehículo, la sospecha se concentra en la llave. Confírmelo leyendo los códigos de falla con un escáner antes de cambiar piezas."
  - q: "¿El chip de la llave necesita batería?"
    a: "No. El transpondedor se energiza con el campo magnético que crea la bobina alrededor del cilindro de encendido y con esa energía devuelve su código. Por eso una pila agotada en el control remoto de apertura no debería dejar el vehículo inmovilizado: son funciones distintas, aunque compartan la carcasa de la llave."
  - q: "¿Por qué el motor de arranque gira si el inmovilizador está activo?"
    a: "Porque en el sistema descrito el bloqueo actúa sobre el encendido y la inyección, no sobre el motor de arranque. La ECU del motor no dispara las bujías ni abre los inyectores hasta recibir el permiso de arranque, así que el cigüeñal gira sin que haya combustión. Algunos fabricantes bloquean también el arranque, de modo que el síntoma depende del vehículo."
  - q: "¿Qué pasa si se cambia la ECU del motor?"
    a: "La ECU nueva no conoce las llaves del vehículo ni el identificador que la empareja con la ECU de la llave, así que hay que registrarlas. El curso de referencia describe un modo de registro automático que se activa al sustituir la ECU y advierte que en algunos modelos la comparación entre ambas ECU tarda unos 30 minutos. Siga siempre el manual o boletín de servicio del modelo."
  - q: "¿Se puede hacer una llave nueva si se perdieron todas las llaves principales?"
    a: "Sí, pero no basta con copiar el metal. En el sistema estudiado, perder todas las llaves principales obliga a reemplazar la ECU de la llave o la ECU del motor junto con un juego de llaves, porque solo una llave principal puede autorizar el registro de otras. Algunos modelos de ciertos mercados tienen una función para restablecer el código, que se realiza con herramientas del concesionario."
sources:
  - title: "Manual: sistema inmovilizador del motor, ECU, componentes y funcionamiento — Mecánico Automotriz"
    url: "https://www.mecanicoautomotriz.org/1188-manual-sistema-inmovilizador-motor-ecu-componentes-funcionamiento"
related:
  - sistema-de-diagnostico-electronico-en-vehiculos
  - comprobador-de-mano-herramienta-clave-para-el-diagnostico-automotriz
  - circuitos-alimentacion-tierra-control-electronico-motor
---

Un vehículo que hace girar el motor de arranque con fuerza, pero que no
prende, suele mandar al técnico a revisar combustible, chispa y compresión.
En los autos con **sistema inmovilizador del motor** hay otra posibilidad
igual de frecuente: la electrónica no reconoció la llave y, por diseño, no
permite encender ni inyectar. Entender cómo se autoriza el arranque ahorra
horas de diagnóstico y evita cambiar componentes que están sanos.

Esta guía se basa en un curso de capacitación en electricidad automotriz de
un fabricante, que explica el sistema con un ejemplo concreto: la llave con
chip transmisor, la bobina y el amplificador de la llave, la ECU de la llave
transmisora y la ECU del motor. Los tiempos y nombres de terminales que se
citan son de ese ejemplo y sirven como **referencia**; cada marca y modelo
tiene su propio diseño, y el manual de reparación del vehículo prevalece.

El artículo se queda en el nivel conceptual y de diagnóstico. No trata
métodos para anular, puentear o duplicar la llave fuera de los procedimientos
del fabricante.

## Qué es el inmovilizador y qué bloquea

El inmovilizador es un **sistema antirrobo**. Impide que el motor arranque
cuando se usa una llave distinta a las que tienen un código de identificación
registrado en el vehículo. La idea es simple: tener una llave que gire el
cilindro ya no basta, porque la llave también tiene que "presentarse"
electrónicamente.

En el sistema que describe el curso, el bloqueo no actúa sobre el motor de
arranque, sino sobre **el encendido y la inyección de combustible**. El
propio material lo ilustra con un caso extremo: si alguien retira el
interruptor de encendido del cilindro y lo gira con un destornillador hasta
la posición START, el motor de arranque hace girar el cigüeñal, pero el
motor no prende porque las bujías no saltan y los inyectores no inyectan.
Ese detalle es la base del diagnóstico: **arranque que gira sin combustión**
es el síntoma típico de un inmovilizador conectado.

Un **testigo o luz indicadora de seguridad** en el tablero informa el
estado. Mientras el sistema está conectado, la luz parpadea, lo que además
sirve como disuasivo visible desde fuera del vehículo.

### Dos arquitecturas

El curso distingue dos tipos:

- **Control mediante una ECU independiente**, la ECU de la llave
  transmisora, que valida la llave y luego le da permiso a la ECU del motor.
- **Control integrado en la ECU del motor**, que reúne en un solo módulo las
  funciones de la ECU de la llave y la gestión del motor.

En ambos casos la lógica es la misma; cambia dónde vive la comparación de
códigos y, por lo tanto, qué módulo hay que registrar o reemplazar cuando
algo falla. Los ejemplos de esta guía corresponden al tipo con ECU
independiente, que es el que el curso detalla terminal por terminal.

## Componentes del sistema

| N.º | Componente | Función |
|---|---|---|
| 1 | Llave de encendido con chip transmisor | Guarda el código de identificación y lo devuelve cuando recibe energía del campo magnético |
| 2 | Bobina de la llave transmisora | Rodea el cilindro de encendido, crea el campo magnético y recibe el código de la llave |
| 3 | Amplificador de la llave transmisora | Alimenta la bobina por orden de la ECU y le pasa a esta el código recibido |
| 4 | ECU de la llave transmisora | Compara el código recibido con los registrados, decide si permite el arranque y maneja el testigo |
| 5 | ECU del motor | Habilita encendido e inyección solo con el permiso de arranque |
| 6 | Interruptor de advertencia de desbloqueo de la llave | Avisa a la ECU de la llave que hay una llave en el cilindro |
| 7 | Luz indicadora de seguridad | Parpadea con el sistema conectado y se apaga al desconectarse |

### La llave y su chip

El chip transmisor (en el taller se le dice **transpondedor**) va dentro de
la cabeza de la llave. Tiene su propia bobina diminuta que reacciona al campo
magnético de la bobina del cilindro: se carga con esa energía y transmite su
código de identificación. Por eso **no usa batería**. El curso señala además
que hay llaves de tipo universal y de tipo independiente; en las de tipo
independiente, el chip va integrado en el transmisor del control remoto.

### Bobina y amplificador

La bobina de la llave transmisora es un anillo montado alrededor del
cilindro de encendido. El amplificador hace dos trabajos: por orden de la
ECU de la llave deja pasar corriente a la bobina para que genere el campo, y
envía a la ECU el código que la bobina recibió del chip. Es, en la práctica,
la interfaz de radio del sistema.

### ECU de la llave y ECU del motor

La ECU de la llave transmisora recibe el código, lo compara con los
registrados en su memoria y, según el resultado, decide si el motor puede
arrancar. Si la respuesta es sí, se lo comunica a la ECU del motor por una
**línea de comunicación exclusiva** entre ambos módulos. La ECU del motor,
con ese permiso, habilita el encendido y la inyección. Esta segunda
comprobación es la que hace inútil cambiar solo una de las dos piezas: cada
una espera hablar con su pareja.

## Cómo se autoriza el arranque

<figure class="diagram">
<svg viewBox="0 0 760 452" role="img" aria-label="Diagrama de bloques del inmovilizador con ECU de la llave transmisora: el chip de la llave y la bobina del cilindro, el amplificador conectado por VC5, TXCT y CODE a la ECU de la llave, el interruptor de desbloqueo en KSW, el testigo en IND y la línea EFIO/EFII hacia la ECU del motor, que habilita bujías e inyectores" style="width:100%;height:auto;font-family:inherit">
<rect x="0" y="0" width="760" height="452" rx="14" fill="#f8fafc"/>
<text x="380" y="30" text-anchor="middle" font-size="17" font-weight="700" fill="#0f172a">Inmovilizador con ECU de la llave transmisora</text>
<rect x="30" y="150" width="130" height="90" rx="10" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
<text x="95" y="182" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Llave con</text>
<text x="95" y="199" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">chip transmisor</text>
<text x="95" y="220" text-anchor="middle" font-size="11" fill="#475569">sin batería</text>
<ellipse cx="225" cy="195" rx="38" ry="58" fill="none" stroke="#0369a1" stroke-width="4"/>
<ellipse cx="225" cy="195" rx="24" ry="40" fill="none" stroke="#0369a1" stroke-width="1.5" stroke-dasharray="4 4"/>
<text x="225" y="275" text-anchor="middle" font-size="12" fill="#0f172a">Bobina en el</text>
<text x="225" y="291" text-anchor="middle" font-size="12" fill="#0f172a">cilindro</text>
<path d="M162 180 Q180 170 188 180 M162 210 Q180 220 188 210" fill="none" stroke="#0369a1" stroke-width="1.5"/>
<rect x="290" y="150" width="120" height="90" rx="10" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/>
<text x="350" y="190" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Amplificador</text>
<text x="350" y="207" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">de la llave</text>
<line x1="263" y1="195" x2="290" y2="195" stroke="#334155" stroke-width="2"/>
<rect x="470" y="130" width="120" height="130" rx="10" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
<text x="530" y="185" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">ECU de la</text>
<text x="530" y="202" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">llave</text>
<text x="530" y="219" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">transmisora</text>
<g stroke="#334155" stroke-width="2">
<line x1="410" y1="165" x2="470" y2="165"/>
<line x1="410" y1="195" x2="470" y2="195"/>
<line x1="410" y1="225" x2="470" y2="225"/>
</g>
<g font-size="11" fill="#0f172a" text-anchor="middle">
<text x="440" y="160">VC5</text>
<text x="440" y="190">TXCT</text>
<text x="440" y="220">CODE</text>
</g>
<rect x="640" y="130" width="100" height="130" rx="10" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>
<text x="690" y="192" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">ECU del</text>
<text x="690" y="209" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">motor</text>
<g stroke="#15803d" stroke-width="2.5">
<line x1="590" y1="175" x2="640" y2="175"/>
<line x1="590" y1="215" x2="640" y2="215"/>
</g>
<g font-size="11" fill="#0f172a" text-anchor="middle">
<text x="615" y="169">EFIO</text>
<text x="615" y="209">EFII</text>
</g>
<rect x="470" y="60" width="120" height="40" rx="8" fill="#fee2e2" stroke="#b91c1c" stroke-width="2"/>
<text x="530" y="85" text-anchor="middle" font-size="12" fill="#0f172a">Testigo de seguridad</text>
<line x1="530" y1="100" x2="530" y2="130" stroke="#334155" stroke-width="2"/>
<text x="540" y="120" font-size="11" fill="#0f172a">IND</text>
<rect x="430" y="300" width="200" height="40" rx="8" fill="#f1f5f9" stroke="#334155" stroke-width="2"/>
<text x="530" y="318" text-anchor="middle" font-size="12" fill="#0f172a">Interruptor de advertencia</text>
<text x="530" y="333" text-anchor="middle" font-size="12" fill="#0f172a">de desbloqueo de la llave</text>
<line x1="530" y1="260" x2="530" y2="300" stroke="#334155" stroke-width="2"/>
<text x="540" y="285" font-size="11" fill="#0f172a">KSW</text>
<rect x="650" y="300" width="90" height="40" rx="8" fill="#f1f5f9" stroke="#15803d" stroke-width="2"/>
<text x="695" y="318" text-anchor="middle" font-size="12" fill="#0f172a">Bujías e</text>
<text x="695" y="333" text-anchor="middle" font-size="12" fill="#0f172a">inyectores</text>
<line x1="695" y1="260" x2="695" y2="300" stroke="#15803d" stroke-width="2.5"/>
<g font-size="12" fill="#0f172a">
<text x="30" y="372" font-weight="700">Secuencia de desconexión</text>
<text x="30" y="392">1. Llave en el cilindro: KSW avisa a la ECU, que alimenta el amplificador (VC5) y activa la bobina (TXCT).</text>
<text x="30" y="410">2. El campo energiza el chip; su código llega a la ECU por CODE y se compara con los registrados.</text>
<text x="30" y="428">3. Si coinciden, la ECU da "permiso de arranque" por EFIO/EFII, el testigo se apaga y el motor puede prender.</text>
</g>
</svg>
<figcaption>Diagrama de bloques del inmovilizador del tipo con ECU de la llave transmisora, con los nombres de terminales del curso de referencia (KSW, VC5, TXCT, CODE, IND, EFIO, EFII). Ilustración propia y simplificada; los terminales y su ubicación cambian según el fabricante.</figcaption>
</figure>

El sistema tiene dos estados: **conectado** (motor bloqueado) y
**desconectado** (motor habilitado). Conocer qué dispara cada uno ayuda a
interpretar lo que ve el cliente.

### Cuándo se conecta

Según el curso, el inmovilizador se conecta en dos situaciones:

- **Al retirar la llave del cilindro.** El interruptor de advertencia de
  desbloqueo de la llave se abre, la ECU de la llave lo detecta, conecta el
  sistema y el testigo empieza a parpadear.
- **Veinte segundos después de pasar la llave de ON a ACC o LOCK.** La ECU lo
  detecta por su terminal IG y conecta el sistema aunque la llave siga
  puesta.

Con el sistema conectado, el encendido y la inyección quedan deshabilitados.

### Cuándo se desconecta

1. **Introducción de la llave.** El interruptor de desbloqueo se cierra. La
   ECU de la llave detecta la señal (terminal KSW), alimenta al amplificador
   por el terminal VC5 y le envía la señal de funcionamiento por TXCT. La
   bobina recibe corriente y crea un campo magnético alrededor del cilindro.
2. **Lectura y comparación.** El campo energiza el chip, que transmite su
   código a la bobina. El amplificador lo envía al terminal CODE de la ECU de
   la llave, que lo compara con los códigos registrados. El curso precisa que
   el código debe **coincidir dos veces seguidas** para desconectar el
   sistema.
3. **Permiso de arranque.** Si coinciden, la ECU de la llave intercambia
   señales con la ECU del motor por la línea exclusiva (terminales EFIO y
   EFII) y le da la instrucción de "permiso de arranque del motor". El
   inmovilizador queda desconectado.
4. **Testigo apagado.** Termina el control de parpadeo y la luz se apaga.

El curso agrega un dato útil para el diagnóstico eléctrico: si el circuito
del terminal **+B** de la ECU de la llave está abierto, al poner el contacto
en ON se activa una alimentación de reserva y la comparación de códigos se
inicia igual. En otras palabras, un fusible o cable +B dañado puede pasar
desapercibido en el arranque, pero cambia el comportamiento con el contacto
apagado. Para revisar alimentaciones y masas de los módulos, vea
[circuitos de alimentación y tierra del control electrónico](/posts/circuitos-alimentacion-tierra-control-electronico-motor/).

## Registro de llaves: lo que el técnico debe saber

El sistema guarda una lista de códigos de llave autorizados. El curso
describe tres funciones, que en cada modelo se ejecutan con un procedimiento
propio (por accionamientos del interruptor de encendido y de la puerta, por
los pedales en el tipo integrado a la ECU del motor, o con un comprobador de
mano):

- **Registro inicial (automático).** Se activa cuando se sustituye la ECU.
  Con el contacto en ON el testigo parpadea, y cada llave que se introduce
  queda registrada en aproximadamente un segundo. En este modo pueden
  registrarse tres o cuatro llaves; la última entra como subllave. El curso
  advierte que en algunos modelos la ECU de la llave y la ECU del motor tardan
  unos **30 minutos** en comparar su identificador de comunicación después
  del registro inicial.
- **Registro adicional.** Añade una llave nueva a las existentes y exige una
  **llave principal** ya registrada.
- **Borrado.** Elimina todos los códigos excepto el de la llave principal con
  la que se hace el borrado. Es útil cuando el cliente perdió una llave y
  quiere que deje de funcionar.

### Llave principal y subllave

En el ejemplo hay dos o tres llaves principales y una subllave. Solo una
llave principal puede registrar o borrar otras; la subllave arranca el motor,
pero no administra el sistema. Si se pierden **todas** las llaves
principales, el registro de una llave nueva requiere sustituir la ECU de la
llave transmisora (o la ECU del motor, en el tipo integrado) y un juego de
llaves. En algunos mercados, ciertos modelos tienen una función para
restablecer el código.

Los pasos exactos de cada registro no se reproducen aquí: dependen del
modelo, se publican en el manual de reparación o en boletines de servicio, y
en muchos vehículos requieren herramientas y credenciales del concesionario.
Antes de registrar o borrar llaves, verifique la propiedad del vehículo y
documente el trabajo.

## Síntomas y diagnóstico

La fuente explica cómo funciona el sistema, pero no trae una guía de fallas.
La tabla siguiente aplica esa lógica a los síntomas que se ven en el taller;
es orientativa y debe completarse con el procedimiento del fabricante.

| Síntoma | Causa probable | Qué revisar |
|---|---|---|
| El arranque gira, el motor no prende y el testigo sigue parpadeando | Llave no reconocida o sin registrar | Probar otra llave registrada; leer códigos de falla del inmovilizador |
| Falla solo con una llave | Chip dañado por golpe o humedad, llave no registrada | Cambiar o registrar la llave según el manual |
| Falla intermitente, a veces arranca al segundo intento | Interferencia de otra llave con chip o de accesorios metálicos cerca del cilindro, bobina o conector flojo | Probar la llave sola, revisar conector de bobina y amplificador |
| Testigo encendido fijo o comportamiento anormal | Falla registrada en la ECU de la llave | Leer códigos y datos con el escáner |
| No arranca con ninguna llave tras cambiar una ECU | ECU sin llaves registradas o sin emparejar con la otra ECU | Procedimiento de registro inicial y tiempo de comparación |
| No arranca tras una descarga de batería o arranque con cables | Tensión baja durante la comparación, módulo reiniciado | Estado de la batería, alimentación +B y masas de las ECU |

### Orden de trabajo recomendado

1. **Observe el síntoma con precisión.** ¿El motor de arranque gira? ¿Hay
   intentos de combustión? ¿Qué hace el testigo de seguridad al dar
   contacto? Un motor que no gira apunta primero a la batería y al circuito
   de arranque, no al inmovilizador. Para ese circuito, consulte
   [funcionamiento y tipos de motores de arranque](/posts/funcionamiento-y-tipos-de-motores-de-arranque/).
2. **Pruebe con otra llave registrada.** Si con la de repuesto arranca, el
   problema está en la llave y no en el vehículo.
3. **Verifique la batería.** Una tensión baja durante el arranque puede
   interrumpir la comunicación entre módulos. Revise el estado de carga y los
   bornes; la guía de
   [batería automotriz: partes, funcionamiento y electrolito](/posts/bateria-automotriz-partes-funcionamiento-electrolito/)
   explica cómo probarla.
4. **Lea los códigos de falla.** El escáner o
   [comprobador de mano](/posts/comprobador-de-mano-herramienta-clave-para-el-diagnostico-automotriz/)
   suele mostrar códigos específicos del inmovilizador (llave no registrada,
   falla de comunicación entre ECU, bobina o amplificador). Los códigos y su
   significado los define cada fabricante. Para el contexto general, vea
   [sistemas de diagnóstico electrónico en vehículos](/posts/sistema-de-diagnostico-electronico-en-vehiculos/).
5. **Revise el cableado con el diagrama del modelo.** Conectores de la bobina
   y del amplificador, alimentación y masa de la ECU de la llave, la línea
   exclusiva hacia la ECU del motor y el interruptor de desbloqueo. Mida con
   el multímetro siguiendo el manual; no aplique tensión a los terminales de
   señal.
6. **Registre o reemplace solo con diagnóstico confirmado.** Cambiar una ECU
   "a ver si es eso" obliga a registrar llaves y emparejar módulos, y puede
   dejar el vehículo inmovilizado del todo.

### Diferenciar una falla del inmovilizador de otras causas

Cuando el motor gira pero no prende, el inmovilizador comparte síntomas con
la falta de combustible, una falla del sensor de posición del cigüeñal o un
problema de alimentación de la ECU del motor. Dos señales lo distinguen: el
comportamiento del testigo de seguridad y la presencia de códigos del
inmovilizador. Si el testigo se apaga con normalidad al poner la llave y no
hay códigos del sistema, es probable que la causa esté en otra parte del
control del motor.

## Errores comunes

- **Diagnosticar "no arranca" sin mirar el testigo de seguridad.** Es el
  indicio más rápido de que el sistema no reconoció la llave.
- **Copiar solo el metal de la llave.** La llave gira el cilindro, pero sin
  un chip registrado el motor no prende.
- **Llevar varias llaves con chip juntas en el llavero.** Dos transpondedores
  cerca de la bobina pueden interferir en la lectura.
- **Reemplazar la ECU del motor o de la llave sin planificar el registro.**
  La pieza nueva no conoce las llaves ni a su pareja.
- **No esperar el tiempo de comparación** que algunos modelos necesitan
  después del registro inicial, y concluir que el procedimiento falló.
- **Confundir la pila del control remoto con el inmovilizador.** El chip no
  usa batería; un control remoto sin pila puede impedir abrir las puertas a
  distancia, pero no debería impedir el arranque en un sistema con llave de
  cilindro como el descrito.
- **Borrar llaves sin tener todas las del cliente a mano.** Las que no se
  vuelvan a registrar dejarán de arrancar el motor.
- **Medir terminales de la ECU con una lámpara de prueba.** Puede dañar
  circuitos de señal; use un multímetro de alta impedancia.

## Para seguir leyendo

El inmovilizador es una pieza más dentro de la electrónica de seguridad del
vehículo; para el panorama completo, lea
[cómo la electrónica mejora la seguridad en los automóviles modernos](/posts/como-la-electronica-mejora-la-seguridad-en-los-automoviles-modernos/).
Para el uso del escáner y la lectura de códigos, siga con
[sistemas de diagnóstico electrónico en vehículos](/posts/sistema-de-diagnostico-electronico-en-vehiculos/)
y con la guía del
[comprobador de mano](/posts/comprobador-de-mano-herramienta-clave-para-el-diagnostico-automotriz/).
Si sospecha de alimentaciones o masas de los módulos, la referencia es
[circuitos de alimentación y tierra del control electrónico](/posts/circuitos-alimentacion-tierra-control-electronico-motor/).

**Fuentes:** curso de capacitación de electricidad automotriz sobre el
sistema inmovilizador del motor publicado en
[Mecánico Automotriz](https://www.mecanicoautomotriz.org/1188-manual-sistema-inmovilizador-motor-ecu-componentes-funcionamiento),
secciones de resumen, componentes y principio de funcionamiento. Los tiempos
(20 segundos, unos 30 minutos) y los nombres de terminales corresponden al
ejemplo del curso; la tabla de síntomas y el orden de diagnóstico son
criterios generales de taller que no forman parte de la fuente. Valores
referenciales; prevalece el manual de servicio del vehículo.
