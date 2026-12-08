# Capítulo 9. Cowork — Encargar un trabajo completo

> **En una línea**: **Cowork** es una función con la que dices solo el resultado que quieres y Claude recorre varios pasos por sí mismo hasta devolverte el trabajo terminado.
> Puedes elegir cómo te pregunta (modo de permisos) y **programarlo** para que se ejecute en momentos fijos. Antes de confiarle tus archivos, lee también las **normas de seguridad** del [capítulo 10](10-cowork-browser-safety.md).

Las pantallas corresponden a la versión web de octubre de 2026. Se está desplegando poco a poco una pantalla nueva que une el chat y Cowork, así que la posición y el nombre de los menús pueden variar según la pantalla.

> **Comprueba esto primero.** La mayoría de las funciones de este capítulo son **exclusivas de los planes de pago**. Las diferencias entre planes están anotadas en cada apartado.[^cowork][^scheduled][^chrome]

## Qué es Cowork — no le hablas, le encargas un trabajo

Una conversación normal es una pregunta y una respuesta. **Cowork** es distinto. Dices el resultado que quieres, te ausentas y, cuando vuelves, recibes un documento o unos archivos ya ordenados.[^cowork]
Claude hace un plan, divide el trabajo en pasos pequeños y, si hace falta, avanza por varios caminos a la vez.[^cowork]

Por ejemplo, un trabajo como este:

```
Ordena la carpeta de descargas por tipo y por fecha.
```

Cowork trae a las tareas generales fuera de la programación la forma de trabajar de Claude Code, una herramienta para desarrolladores. No necesitas la pantalla negra donde se escriben comandos (el terminal).[^cowork]

- Solo se usa en los planes de pago (Pro, Max, Team y Enterprise).[^cowork]
- El trabajo se ejecuta en un espacio aislado de los servidores de Anthropic. Por eso **sigue aunque cierres el portátil.**[^cowork]
- El trabajo y los archivos se guardan en tu cuenta. Puedes abrir la misma tarea en otro dispositivo y seguirla.[^devices]
- La tarea en sí no se puede compartir con otras personas. Los artefactos que se crean durante el trabajo sí se pueden compartir ([capítulo 4](04-files-artifacts.md)).[^cowork]

### Qué conversar y qué encargar

Hay tres formas de trabajar con Claude. En este capítulo vemos dos.[^academy-desktop]
Una es el **trabajo en el que piensas yendo y viniendo**. Aquí entran los casos en que ves la respuesta y se te ocurre la siguiente pregunta, o en que pules una frase junto con Claude.
La otra es el **trabajo que encargas completo**. Dices el resultado y Claude hace el plan, lo ejecuta y vuelve con el resultado.

Si dudas si algo es para encargar, pregúntate:[^academy-desktop]

- ¿Es un trabajo que normalmente tiene varios pasos seguidos?
- ¿El resultado tiene que ser un archivo guardado en mi carpeta?
- ¿Hay que reunir material de varias aplicaciones?
- ¿Es algo que se repite en momentos fijos?

Si la respuesta a alguna es «sí», es un trabajo para encargar. En ese caso, en lugar de la primera pregunta, escribe **el resultado que quieres recibir**.[^academy-desktop] Si lanzas las preguntas una a una, tendrás que unir tú los pasos. Si dices el resultado, Claude recorre esos pasos.

- Ejemplo flojo: «Dime las cifras de ventas del último trimestre». Después tendrás que preguntar la comparación, luego el resumen y luego otra vez el formato.
- Ejemplo mejor: «Compara las tablas de la carpeta "Ventas del 3.er trimestre" y guarda en la misma carpeta un documento resumen de una página».

La diferencia es una sola: el ejemplo mejor dice qué vas a recibir al final.

En la pantalla nueva no existe la opción «Chat»/«Cowork» (mira abajo «Empezar con Cowork»). Por eso, piensa que «encargar» no es un botón, sino **una manera de pedir**. Cuando un desarrollador crea código, es la tercera forma. Se hace con una herramienta llamada Claude Code, y la vemos en la etapa 3 de esta guía.[^academy-shapes]

<Quiz id="ch209-what" />

## Empezar con Cowork

1. Abre la web (claude.ai), la aplicación de escritorio o la aplicación del teléfono.
2. En la pantalla nueva no hay nada que elegir. Cualquier conversación puede encargarse de un trabajo de Cowork.[^cowork]
3. Describe lo que hay que hacer.
4. Mira el plan que presenta Claude y, si está bien, dale paso.[^cowork]

En la pantalla que comprobamos para esta guía (plan gratuito) tampoco aparecía la opción «Chat»/«Cowork».[^screen]

::: details Si usas la pantalla antigua (pulsa para desplegar)
Si ves la opción «Chat»/«Cowork» en el cuadro de entrada, todavía tienes la pantalla antigua. En el paso 2, elige «Cowork» en el cuadro de entrada. Para volver a la conversación normal, elige «Chat».[^cowork] Cuando llega la pantalla nueva, ya no se puede volver a la antigua.[^one]
:::

### Cómo encargar

Explícalo como si le pasaras el trabajo a un compañero. Basta con decirle el resultado que quieres, el formato y el material necesario (archivos, enlaces, aplicaciones).[^one] Sirven tal cual los 5 elementos del [capítulo 4 de la etapa 1](../00-common/04-prompt-basics.md#los-5-elementos-de-un-buen-prompt).

Compara un ejemplo flojo y uno mejor.

```
Ordena los recibos.
```

```
Haz un informe de gastos con los recibos de la carpeta «Recibos de octubre».
En una tabla de Excel de cuatro columnas (fecha, tienda, importe y concepto), con el total al final.
Los recibos con el importe borroso y difícil de leer, avísame aparte en una lista.
```

::: details La respuesta que recibes será más o menos así (ejemplo — pulsa para desplegar)
Es un ejemplo hecho para esta guía. La respuesta real varía según el servicio y el momento.

> Con ○ recibos de la carpeta «Recibos de octubre» he hecho un informe de gastos.
>
> | Fecha | Tienda | Importe | Concepto |
> |---|---|---|---|
> | ○ de octubre | (nombre de la tienda del recibo) | ○○ wones | Comida |
> | ○ de octubre | (nombre de la tienda del recibo) | ○○ wones | Transporte |
> | Total | | ○○ wones | |
>
> **Recibos difíciles de leer**
> - (nombre del archivo): el importe está borroso y no lo he puesto en la tabla.

**Comprueba si lo recibiste bien**: ¿es una tabla de cuatro columnas con fecha, tienda, importe y concepto? ¿Hay un total al final? ¿Salió aparte el recibo borroso? Si sumas las filas de recibos de la tabla (sin la fila del total) y los recibos que se apartaron, ¿coincide con el número de recibos de la carpeta?

:::

El segundo ejemplo ya incluye el material, la forma y lo que hay que comprobar, así que no hace falta volver a preguntar cuando termina.

Al encargar, di tres cosas.[^academy-loop]

1. **El resultado que quieres recibir** — con su forma y extensión, como «un resumen de una página» o «una tabla de Excel de cuatro columnas».
2. **El material que debe usar** — qué carpeta, qué aplicación, qué periodo.
3. **Lo que solo sabes tú** — lo que Claude no puede saber solo con mirar el material.

La tercera es una línea como esta: «Calcula aparte también las tres tiendas que abrimos el 3.er trimestre del año pasado». Con esa línea, no tendrás que volver a pedir «ah, añade también eso» cuando todo ha terminado.

Al principio parece que cuesta más esfuerzo que conversar. Y es verdad. A cambio, terminas desde el principio todo lo que habría que ir y venir.[^academy-loop]

Antes de empezar, Claude puede hacerte algunas preguntas. En su mayoría basta con elegir entre dos o tres opciones. Si ninguna opción encaja, responde con tus palabras.[^academy-loop] Las preguntas no son una molestia. Son el proceso de rellenar los huecos antes de empezar el trabajo.

### Lo que conviene saber

- **Puedes intervenir mientras avanza.** Si la dirección es errónea, corrígela a mitad de camino.[^cowork]
- **Siempre pregunta antes de borrar un archivo para siempre.** Solo lo borra si pulsas «Permitir» (허용).[^cowork]
- **Gasta mucho uso.** Un trabajo de varios pasos que ejecuta código, crea archivos y usa aplicaciones gasta más del límite que una pregunta corta. Junta las tareas relacionadas en un solo trabajo. Puedes ver lo que te queda en Configuración → «Uso» (사용량).[^cowork]
- **Memoria**: los trabajos de Cowork que se ejecutan en la nube comparten la memoria con el chat. Los trabajos que se ejecutan en tu computadora no usan la memoria.[^memory] Si quieres hacer solo este trabajo sin memoria, desactiva «Memoria» (Memory) en «+» **antes** de enviar el primer mensaje. No se puede cambiar una vez empezado.[^cowork]
- **Las indicaciones que siempre debe respetar** se escriben en las instrucciones del [capítulo 5](05-memory.md). En la pantalla nueva, estas instrucciones también se aplican a Cowork.[^cowork][^cowork-instr-old]
- **Borrar un trabajo**: si pulsas «⋮» → «Delete» junto al trabajo, desaparece enseguida de la lista y en 30 días también se borra del servidor.[^cowork]

### Revisar el resultado recibido

Cuando termina, abre el resultado y léelo. Piensa que es el borrador de alguien en quien confías, pero a quien aún no conoces bien. Las primeras veces, revísalo con especial cuidado.[^academy-loop]

Pregúntate:[^academy-loop]

- ¿Es justo el resultado que quería? ¿No ha hecho algo parecido pero un poco distinto?
- ¿Están bien los números y los hechos?
- ¿Hay algo que parezca inventado? ¿Hay alguna fecha, nombre o cita que no esté en ninguno de los materiales que le di?

Para comprobar los números, empieza preguntando así.

```
Dime en una lista qué archivos consultaste para hacer este informe. Y añade, para cada número, de qué archivo lo sacaste.
```

Después abre tú esos archivos y compáralos.

Para corregir, distingue dos casos.[^academy-loop]

- **Si está más o menos bien**, di solo lo que hay que cambiar. Claude recuerda la conversación anterior, así que corregir es más rápido que rehacerlo desde el principio.
- **Si falla desde la estructura**, es que en la primera petición faltaba material o información importante. Dile lo que faltaba y pídele que lo corrija.

<Quiz id="ch209-start" />

## Elegir cómo te pregunta — modo de permisos

El **modo de permisos** es lo que decide cuándo Claude te pide permiso. Lo eliges con el botón de la derecha bajo el cuadro de entrada (al principio, «Manual» (수동)). Puedes cambiarlo en cualquier momento.[^screen][^cowork]

![Menú «Modo de permisos» que se abre al pulsar el botón «Manual» (수동) bajo el cuadro de entrada. ① «Manual» (con marca de verificación) y ② «Automático» (자동) llevan un número rojo](../../../guide/10-claude/assets/shot-04-permission-marked.png)

Es la pantalla del plan gratuito. **Los números rojos señalan los mismos sitios que los números de la lista de abajo.**

- ① **«Manual»** (수동): pregunta antes de usar una herramienta nueva o de abrir un sitio nuevo.[^screen]
- ② **«Automático»** (자동): avanza por sí mismo y, si ve algo que parece poco seguro, se detiene y pregunta.[^screen]

En esta pantalla (plan gratuito), «Manual» era el valor inicial.[^screen] La ayuda dice que el valor inicial es «Automático» en Pro, Max y Team, y «Manual» en Enterprise.[^cowork] Si tu pantalla es distinta, guíate por la tuya.

- En **«Automático»**, cada acción se revisa para ver si intenta sacar datos o si la ha engañado una instrucción oculta. Bloquea lo que considera peligroso.[^cowork]
- Según el plan y la pantalla, puede haber más opciones. Por ejemplo, al parecer existe «Omitir todas las aprobaciones» (모든 승인 건너뛰기), que ni pregunta ni revisa. Úsalo solo si confías por completo en todas las acciones, conectores, archivos y aplicaciones que intervienen en el trabajo.[^cowork]
- En cualquier modo, **siempre pregunta antes de borrar un archivo para siempre.**[^safe]

**¿Cuándo cambiar a «Manual»?** Pregúntate:[^safe][^cowork]
- ¿Es una herramienta, un complemento o un sitio que uso por primera vez?
- ¿Hay dinero de por medio, se envían mensajes en mi nombre o hay archivos importantes en juego?
- ¿Es algo difícil de deshacer?

Si la respuesta a alguna es «sí», déjalo en «Manual» y vigílalo de cerca. Ningún modo sustituye tu propio criterio.

<Quiz id="ch209-modes" />

## Dónde se ejecuta y qué cambia según el dispositivo

### Desde el 6 de octubre de 2026 — en la nube

Desde el 6 de octubre de 2026, todos los trabajos **nuevos** de Cowork en Pro y Max se ejecutan en la nube. La opción «solo en mi computadora» que había en Configuración desapareció y no se puede volver a cambiar.[^devices]
Los trabajos que empezaste antes en tu computadora siguen ahí y puedes terminarlos.[^devices]

Aun así, tus carpetas siguen en tu computadora. Claude solo llega a las carpetas que has conectado, y solo mientras la aplicación de escritorio está abierta. Se lleva copiados solo los archivos que el trabajo necesita, y si borras el trabajo, esas copias también se borran.[^devices]
Si es algo que debe ejecutarse solo dentro de tu computadora, usa Claude Code de la aplicación de escritorio.[^devices]

### Diferencias según el dispositivo

| Lo que puedes hacer | Web y teléfono | Aplicación de escritorio |
|---|---|---|
| Iniciar trabajos, conectores y skills | Sí | Sí |
| Tareas programadas y proyectos | Sí | Sí |
| Archivos, navegador y uso de la computadora | A través de la aplicación de escritorio | Sí |

Solo se llega a los archivos de tu computadora mientras la aplicación de escritorio de esa computadora está abierta. Además, el trabajo tiene que haber empezado en el escritorio o ser una tarea programada. Si la aplicación está cerrada, el trabajo sigue ejecutándose, pero no llega a tus archivos.[^devices]
Cuando el trabajo termina o necesita tu respuesta, te llega una notificación al teléfono.[^devices]

- La aplicación de escritorio (Mac, Windows y Linux en beta) se usa en todos los planes de pago. La web y el teléfono se usan en Pro, Max y Team (en Team, en beta), y en Enterprise si el administrador los activa.[^cowork]
- En la web, lo encuentras en la pestaña «Home» de claude.ai. En el teléfono y en la aplicación de escritorio, tienes que actualizar a la última versión para verlo.[^devices]
- Si quieres usarlo por separado en el trabajo y en casa, crea cuentas distintas. No se admite compartir el inicio de sesión de una misma cuenta.[^devices]

<Quiz id="ch209-devices" />

## Por sí solo en momentos fijos — tareas programadas

Una **tarea programada** (scheduled task) es un trabajo que describes una vez y que se ejecuta solo con la periodicidad que fijaste. Se usa en todos los planes de pago.[^scheduled]
Sirve, por ejemplo, para un resumen de los correos de las últimas 24 horas, un informe semanal o la búsqueda de noticias de un tema que te interesa.[^scheduled]
Las tareas programadas se ejecutan de forma remota, así que se ejecutan con su periodicidad incluso con la computadora en reposo o con la aplicación de escritorio cerrada.[^scheduled] Pero pueden ser una excepción las tareas programadas que se ejecutaban en tu computadora antes del 6 de octubre y las que necesitan tus archivos o aplicaciones (mira abajo).[^scheduled]

### Cómo crearlas

No hace falta crearlas como programadas desde el principio. Encárgalo primero una vez y mira si te gusta el resultado. Si te gusta, crea el mismo trabajo como tarea programada.[^academy-schedule] Se repetirá exactamente de la forma que ya comprobaste.

En la **pantalla nueva** basta con pedirlo en la conversación.[^scheduled]
1. Di qué quieres hacer y con qué frecuencia.
2. Si Claude pregunta por el calendario o el contenido, responde.
3. Mira el nombre, el calendario y las instrucciones que propone Claude y pulsa «Schedule».

```
Todos los lunes a las 9 de la mañana, resume los mensajes de la semana pasada del canal de Slack de nuestro equipo.
```

::: details Si usas el Cowork de la pantalla antigua (pulsa para desplegar)
En el Cowork de la pantalla antigua, pulsa «Scheduled» en el menú lateral → «New task» arriba a la derecha. Si eliges «Create with Claude», se crea por conversación; si eliges «Set up manually», lo rellenas tú.[^scheduled] Al rellenarlo tú, eliges la periodicidad entre cada hora, cada día, cada semana, días laborables o manual.[^scheduled]
:::

Las tareas programadas que creas se gestionan en la pantalla «Scheduled» (tareas programadas). En la pantalla antigua está en «Scheduled» del menú lateral, y en la pantalla nueva, en «Programadas» (예약됨) del menú lateral.[^screen-ultra] En esa pantalla puedes pausar un trabajo, volver a activarlo, borrarlo o ejecutarlo una vez ahora mismo.[^scheduled]

![Pantalla «Tareas programadas» (예약된 작업) que se abre al pulsar «Programadas» (예약됨) en el menú lateral. Con números rojos: ① «Programadas» (예약됨) en el menú lateral, ② el menú «⋯» de la tarjeta de una tarea («Ejecutar ahora» (지금 실행), «Pausar» (일시중지), «Editar» (편집), «Abrir en una pestaña nueva» (새 탭에서 열기), «Copiar enlace» (링크 복사), «Eliminar» (삭제)) y ③ el botón «Nueva tarea» (새 작업) arriba a la derecha](../../../guide/10-claude/assets/shot-18-scheduled-marked.png)

Es la pantalla nueva (plan Ultra). Los nombres y el contenido de las tareas se cambiaron por ejemplos. **Los números rojos señalan los mismos sitios que los números de la lista de abajo.**

- ① **«Programadas»** (예약됨): abre la pantalla de tareas programadas.[^screen-ultra]
- ② **El «⋯» de la tarjeta de una tarea**: aquí están «Ejecutar ahora» (지금 실행), «Pausar» (일시중지) y «Eliminar» (삭제).[^screen-ultra]
- ③ **«Nueva tarea»** (새 작업): crea una tarea programada nueva.[^screen-ultra]

> Si creaste una tarea programada que necesita tus archivos, comprueba sin falta que el resultado de la primera ejecución haya llegado bien.[^scheduled-where]

### Qué programar

Cuando se ejecuta una tarea programada, no puedes vigilarla. Por eso empieza **por trabajos de poco riesgo, como los resúmenes**.[^safe]
No programes trabajos que lleguen a archivos sensibles, que envíen mensajes en tu nombre, que compren cosas o que sean difíciles de deshacer.[^safe]

```
Todos los viernes a las 5 de la tarde, ordena en una tabla los eventos y los plazos de inscripción nuevos de esta semana de los avisos de la web de nuestro ayuntamiento de distrito.
Lo que no tenga fecha clara no lo inventes: escribe «a comprobar» y añade el enlace de la fuente. No te inscribas ni publiques nada.
```

> También existe **Dispatch** (una función en la que encargas un trabajo desde el teléfono y se hace en tu escritorio), pero es una beta limitada abierta solo a algunos Pro y Max, y los usuarios nuevos no pueden usarla.[^dispatch]

<Quiz id="ch209-scheduled" />

## Ver más en vídeo

Son vídeos de presentación hechos por la propia empresa. Las pantallas y los nombres de las funciones pueden ser distintos de los de la explicación de este capítulo.

> Todos los vídeos de abajo están en **inglés**. En YouTube, ve a la configuración del vídeo (la rueda dentada) → Subtítulos → **Traducción automática → Español** y podrás verlos con subtítulos en español. Los vídeos se reproducen directamente en esta página.

**[Getting started with Claude Cowork](https://www.youtube.com/watch?v=l9sZFo3TfRo)** · Claude · Para quien quiere ver los primeros pasos para modificar sus archivos con Cowork (mayo de 2026, 4 min)

<YouTube id="l9sZFo3TfRo" title="Getting started with Claude Cowork" />

**[Scheduled Tasks in Cowork: Set it once, Claude handles the rest](https://www.youtube.com/watch?v=b-ntWZqHF78)** · Claude · Para quien quiere ver brevemente cómo se ejecutan las tareas programadas (marzo de 2026, 30 s)

<YouTube id="b-ntWZqHF78" title="Scheduled Tasks in Cowork: Set it once, Claude handles the rest" />

## Pruébalo tú

Si tienes un plan de pago, pruébalo. Si tienes el plan gratuito, puedes solo leerlo y pasar al [capítulo 10](10-cowork-browser-safety.md).

1. Crea una carpeta de prácticas solo para Claude y mete unos diez archivos cualquiera. No metas archivos importantes ni archivos con información sensible.
2. Antes de encargarle que ordene, haz que primero lea la carpeta. Encárgaselo como abajo y compara el informe que recibas con los archivos que pusiste. ¿Encontró Claude algo que a ti se te escapó? ¿Qué se le escapó a Claude o qué dijo mal?[^academy-setup]

   ```
   Mira todo lo que hay en esta carpeta y hazme un informe breve. Dime qué archivos hay, cómo se relacionan entre sí y si hay algo que llame la atención.
   ```
3. Deja el modo de permisos en «Manual» y encárgale: «Divide los archivos de esta carpeta en subcarpetas por tipo».
4. Cada vez que pida permiso, lee qué quiere hacer y pulsa. Mira si hay algún archivo que quiera borrar.
5. Cuando termine, comprueba el resultado. Después, crea como tarea programada un trabajo que solo busque en la web y resuma, como el ejemplo de los «avisos del ayuntamiento de distrito» de arriba.
6. En la pantalla «Scheduled», pausa el trabajo que acabas de crear.

**Proyecto continuo** ([preparar el club de lectura](../00-common/practice-kit.md)): si tienes un plan de pago, en la aplicación de escritorio mete seis archivos de ejemplo en una carpeta de prácticas como la del paso 1 y, como en el paso 2, haz que primero lea la carpeta. Después encárgale: «Crea como archivos el aviso de noviembre, la tabla resumen de cuotas y la lista de tareas. No envíes ni borres nada». Comprueba los archivos recibidos con la lista de comprobación de la [tarea continua](../00-common/practice-kit.md#lo-que-te-queda-al-final).

## Resumen

- Cowork es una función con la que dices el resultado y recorre varios pasos por sí mismo hasta devolverte el trabajo terminado. Es exclusiva de los planes de pago.
- En la pantalla nueva, cualquier conversación se encarga de un trabajo de Cowork. En la pantalla antigua, eliges «Cowork» en el cuadro de entrada.
- El modo de permisos muestra en pantalla «Manual» y «Automático» (según el plan y la pantalla, puede haber más). Usa «Manual» con herramientas que usas por primera vez, con dinero, mensajes o archivos importantes, y con lo que es difícil de deshacer.
- Desde el 6 de octubre de 2026, los trabajos nuevos de Cowork en Pro y Max se ejecutan en la nube. Para tus archivos, el navegador y el uso de la computadora, la aplicación de escritorio tiene que estar abierta.
- La mayoría de las tareas programadas nuevas se ejecutan aunque la computadora esté en reposo (las que necesitan tus archivos pueden ser una excepción). Encarga primero trabajos de poco riesgo, como los resúmenes, y no programes enviar ni comprar.

## Glosario

| Término | En español | En una línea |
|---|---|---|
| Cowork | Cowork | Función que se encarga de un trabajo de varios pasos y devuelve el resultado terminado |
| Permission mode | Modo de permisos | Ajuste que decide cuándo Claude te pide permiso |
| Scheduled task | Tarea programada | Trabajo que se ejecuta solo con la periodicidad que fijaste |
| Cloud | Nube | Lo que se ejecuta en los servidores de la empresa y no en tu computadora |

<ChapterDone :chapter="209" />

Siguiente capítulo: [Capítulo 10. Encargar el navegador y la computadora, y la seguridad](10-cowork-browser-safety.md)

[^cowork]: Ayuda de Anthropic, «Get started with Claude Cowork». "Paid Claude subscription: Cowork is available to paid Claude plans (Pro, Max, Team, Enterprise) only." / "Web and Claude Mobile: Pro, Max, and Team plans (in beta on Team), and Enterprise plans when an owner enables it." / "Claude Cowork uses the same agentic architecture that powers Claude Code, with no terminal required." / "With Cowork, you can describe an outcome, step away, and come back to finished work" / "Work continues if you close your laptop, and you can open the same session from any surface." / "No session sharing: Sessions can't be shared with others, but you can share individual artifacts you create during a session." / "In the message box, select "Cowork."" / "If your message box no longer shows "Chat" and "Cowork" options, you have the new experience, and some steps in this article may look different." / "When using Cowork, Claude requires your explicit permission before permanently deleting any files." / "Multi-step tasks, like ones that run code, create files, or use your connected apps and browser, use more of your usage than a quick question." / "This is set when the task starts and can't be changed later." / "You can give Claude standing instructions that apply to every Cowork session." / "Note: In the new Claude experience, Global instructions are part of Instructions for Claude in Settings > Your Claude (or Settings > Account in the older Settings layout), and they apply to every conversation." / "Your Cowork task will be removed from your task history immediately, and deleted from our backend storage systems within 30 days, in accordance with our data retention periods." / "Cowork has three modes that control when Claude asks your permission before taking an action, like using your connectors." / "Instead, Claude reviews each action for safety (such as checking for data exfiltration or prompt injection) and automatically blocks anything it determines to be unsafe." / "Only use this when you completely trust every action, connector, file, app, etc. involved in the task." / "Note: If you have the new Claude experience, the permission setting in the message box offers Auto (default on Pro, Max, and Team plans) and Manual (default on Enterprise plans)." / "For work with real consequences—money, messages sent as you, important files—stay close and review what Claude does or consider switching back to "Manually approve."" https://support.claude.com/en/articles/13345190 (consultado el 2026-10-26)
[^one]: Ayuda de Anthropic, «Claude Cowork and chat are one Claude». "If you're on a Pro or Max plan and your message box still shows "Chat" and "Cowork" options, you don't have it yet." / "Open Claude and describe what you need, the way you'd brief a colleague." / "Once your account has the new experience, you can't switch back to separate "Chat" and "Cowork" options." https://support.claude.com/en/articles/16761823 (consultado el 2026-10-26)
[^safe]: Ayuda de Anthropic, «Use Claude Cowork safely». "When something goes wrong, the impact depends almost entirely on two things: what Claude can read and see, and what Claude is allowed to do." / "Write tools inherently carry more risk as they can result in undesired actions." / "A prompt injection attack occurs when malicious instructions are embedded in external content that Claude reads as part of a legitimate task." / "Consider creating a dedicated working folder for Claude rather than granting broad access, and keep backups of important files." / "If something feels off, stop the task immediately." / "Don't schedule tasks that access sensitive files, send messages on your behalf, make purchases, or take other actions that are difficult to undo." / "You're working with a new tool, plugin, or site for the first time." / "Claude always asks before permanently deleting files, in any mode." / "While we've enacted these safety measures to reduce risks, the chances of an attack are still non-zero." / "Block sensitive apps (healthcare portals, banking, dating apps) so Claude doesn't encounter information you'd rather keep private." / "we strongly advise against using either to manage or take actions involving sensitive information." / "You remain responsible for all actions taken by Claude performed on your behalf." / "If Claude suddenly starts discussing unrelated topics, attempts to access unexpected resources, or requests sensitive information unprompted, stop the task and report it" https://support.claude.com/en/articles/13364135 (consultado el 2026-10-26)
[^devices]: Ayuda de Anthropic, «Use Claude Cowork on web, desktop, and mobile». "On October 6, 2026, new Cowork tasks on Pro and Max plans run in the cloud." / "For new tasks that run only on your computer, use Claude Code in the desktop app." / "When you delete a session, the copies Claude fetched are deleted too, per our data retention practices." / "Your sessions and files live with your Claude account and go where you go, on any device." / "Web: Go to claude.ai and find the “Home” tab." / "*Local file access, local connectors, browser use, and computer use from web and mobile work through the Claude Desktop app." / "A cloud session can read and write files in folders you've connected on your computer only while the desktop app is open on that computer and the session was started on desktop or is a scheduled task." / "If the app is closed, the session keeps running but can't reach your local files." / "When Claude finishes a task or needs your input, you'll get a notification on your phone." / "If you use Claude at work and at home and want them separate, use a separate account for each. Shared logins aren't supported." https://support.claude.com/en/articles/15520349 (consultado el 2026-10-26)
[^scheduled]: Ayuda de Anthropic, «Schedule recurring tasks in Claude Cowork». "Scheduled tasks are available on all paid plans (Pro, Max, Team, and Enterprise), in Claude Cowork and in the new Claude experience." / "Daily briefings: Summarize Slack messages, emails, or calendar events from the past 24 hours." / "Scheduled tasks run remotely, so they run on their cadence even when your computer is asleep or the Claude Desktop app is closed." / "On Pro and Max plans, scheduled tasks you created before October 6 that run on your computer keep running there." / "Note: If a scheduled task requires local files or apps, it will only run locally." / "Describe the task and how often it should run, for example, "Every Monday at 9 AM, summarize last week's messages in my team's Slack channels."" / "Click “New task” in the upper right, then choose "Create with Claude."" / "How frequently the task will run (hourly, daily, weekly, on weekdays, or manually)" / "Run a task on demand" https://support.claude.com/en/articles/13854387 (consultado el 2026-10-26)
[^dispatch]: Ayuda de Anthropic, «Assign tasks from anywhere in Claude Cowork». "Dispatch is in limited beta on some Pro and Max plans, and it isn't available to new users." https://support.claude.com/en/articles/13947068 (consultado el 2026-10-26)
[^chrome]: Ayuda de Anthropic, «Get started with Claude in Chrome». "Claude in Chrome is a browser extension that allows Claude to read, click, and navigate websites alongside you." / "Claude in Chrome is available on paid plans (Pro, Max, Team, and Enterprise), in the Chrome side panel, Claude Cowork, and Claude Code." / "Note: Claude in Chrome is not supported on other Chromium-based web browsers or mobile devices." / "Click "Add to Chrome" to install the extension." / "Summarize or compare what's open across your tabs." / "The side panel starts in "Automatically approve" mode" https://support.claude.com/en/articles/12012173 (consultado el 2026-10-26)
[^screen]: Comprobado directamente en la pantalla web de Claude (plan gratuito, en coreano). "수동: Claude는 새 도구를 사용하거나 새 사이트를 열기 전에 확인을 요청합니다." (Manual: Claude pide confirmación antes de usar una herramienta nueva o de abrir un sitio nuevo.) / "자동: Claude가 자체적으로 실행되며 안전하지 않아 보이는 것이 있으면 일시 중지하고 확인합니다." (Automático: Claude se ejecuta por sí mismo y, si ve algo que parece poco seguro, se pausa y pide confirmación.) (consultado el 2026-10-26)
[^screen-ultra]: Comprobado directamente en la pantalla web de Claude (plan Ultra, en coreano, pantalla nueva). Menú lateral «예약됨» (Programadas) → pantalla «예약된 작업» (Tareas programadas); menú «⋯» de la tarjeta de una tarea: "지금 실행" (Ejecutar ahora) / "일시중지" (Pausar) / "편집" (Editar) / "새 탭에서 열기" (Abrir en una pestaña nueva) / "링크 복사" (Copiar enlace) / "삭제" (Eliminar); «새 작업» (Nueva tarea) arriba a la derecha (consultado el 2026-12-07)
[^memory]: Ayuda de Anthropic, «Use Claude’s chat search and memory to build on previous context». "Memory is shared between Chat and Claude Cowork when Cowork runs in the cloud; Cowork sessions that run locally on your computer don't use memory." https://support.claude.com/en/articles/11817273 (consultado el 2026-10-26)
[^academy-shapes]: Claude Academy, curso «Introduction to Claude Cowork», lección «What is Claude Cowork». "Chat is for thinking with Claude. Cowork is for delegating to Claude. Code is for building software with Claude." https://academy.claude.com/courses/introduction-to-claude-cowork/what-is-cowork (consultado el 2026-10-26)
[^academy-desktop]: Claude Academy, curso «Claude 101», lección «How you'll work with Claude on your desktop». "You describe an outcome — a finished brief, a formatted deliverable, a task that runs every Monday — and Claude plans it, does it, and comes back with the result." / "The task has several steps you'd normally do in sequence." / "The output is finished files, where you need them." / "The work spans your tools." / "It should happen on a schedule, or while you're doing something else." / "If yes to any, it's a hand-off — write down the outcome you'd describe to Claude, not the first question you'd ask." https://academy.claude.com/courses/claude-101/claude-desktop-app-chat-cowork-code (consultado el 2026-10-26)
[^academy-loop]: Claude Academy, curso «Introduction to Claude Cowork», lección «Hand Claude Cowork your first task». "That sentence directs Claude on the type of output you're looking for, and provides key insights from your expertise that Claude might not see." / "If you're used to prompting a chatbot, this will feel like more upfront work — it is." / "Most are easy: Claude presents a couple of options and you click the one that fits. If none of the options fit, you can answer in your own words." / "Review it the way you'd read a draft from someone you trust but don't yet fully know" / "Start by asking Claude to identify the docs it pulled from, then check them yourself." / "A specific date, name, or quote that you can't trace to an input is a flag, not a feature." / "If the draft is mostly right, tell Claude what to change rather than starting over. Claude remembers the conversation and edits faster than it regenerates." https://academy.claude.com/courses/introduction-to-claude-cowork/the-task-loop (consultado el 2026-10-26)
[^academy-schedule]: Claude Academy, curso «Introduction to Claude Cowork», lección «What Claude Cowork can do for you». "do the task once in Cowork, confirm the output looks right" https://academy.claude.com/courses/introduction-to-claude-cowork/scheduled-tasks (consultado el 2026-10-26)
[^academy-setup]: Claude Academy, curso «Introduction to Claude Cowork», lección «Setting up Claude Cowork». "Read the brief and check it against your own knowledge." / "What did Claude catch that you might have missed? What did it miss or get wrong?" https://academy.claude.com/courses/introduction-to-claude-cowork/getting-set-up (consultado el 2026-10-26)
[^cowork-instr-old]: En la pantalla antigua se escriben en Configuración → «Cowork» → Instrucciones globales, «Editar» (편집).
[^scheduled-where]: Los documentos describen de forma distinta dónde se ejecutan las tareas programadas que necesitan archivos o aplicaciones de tu computadora.
