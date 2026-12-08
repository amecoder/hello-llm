# Capítulo 7. Proyectos: materiales e instrucciones en un solo sitio

> **En una línea**: los materiales y las instrucciones que usas para una misma tarea, agrúpalos en un **proyecto**. Cada conversación que abras dentro empieza conociendo esos materiales e instrucciones.

Las pantallas corresponden a la versión web de octubre de 2026. Se está desplegando por turnos una nueva pantalla que une el chat y Cowork, así que la posición y el nombre de los menús pueden variar según la pantalla.
Las imágenes de este capítulo son de la versión web del plan gratuito. Para los menús uso los nombres que se ven en las imágenes. Los otros nombres que aparecen en la ayuda los he reunido en las notas al pie.

En este capítulo usamos «Proyectos» (프로젝트) del menú lateral.[^screen] En la imagen de abajo está marcado como ③.

## Proyectos: materiales e instrucciones en un solo sitio

Un **proyecto** (project) es un espacio de trabajo para una sola tarea. Cada proyecto tiene su propio historial de conversaciones y su **conocimiento** (knowledge, el lugar donde guardas materiales de consulta).[^projects]
Por ejemplo, guarda el archivo de la plantilla de informe en un proyecto «Informe semanal de la empresa». Cada conversación que abras dentro empezará ya conociendo esa plantilla.

Los proyectos se pueden crear también en el plan gratuito. En el gratuito, hasta 5.[^projects-how][^projects-limit]
En los planes Pro, Max y Ultra, los proyectos están pasando a una nueva versión (beta).[^projects] Si en la pantalla «Proyectos» ves «¿Empezamos un proyecto?» (프로젝트를 시작해 볼까요?), tienes la nueva versión. Mira [«Nueva versión de proyectos»](#nueva-version-de-proyectos-—-repartir-el-trabajo), al final de esta sección.[^screen-new-project]

### Cómo crearlo y llenarlo

1. Abre ③ «Proyectos» (claude.ai/projects) en el menú lateral. Pulsa ① «Nuevo proyecto» (새 프로젝트), arriba a la derecha.[^screen][^projects-how][^new-project-name]
2. Escribe el nombre y la descripción. **Claude no puede leer** el nombre ni la descripción. Lo que haga falta para trabajar ponlo en el conocimiento o en las instrucciones.[^projects-how]
3. Sube archivos o texto con el «+» de **Conocimiento del proyecto** (프로젝트 지식), a la derecha de la pantalla del proyecto. Lo que subas aquí se usa en todas las conversaciones de ese proyecto.[^projects-how]
4. En «Configurar instrucciones del proyecto» (프로젝트 지침 설정), escribe las reglas que se seguirán en este proyecto y pulsa «Guardar instrucciones» (지침 저장).[^projects-how]
5. Una conversación que ya existe se pasa con la flecha junto al nombre de la conversación → «Añadir al proyecto» (프로젝트에 추가).[^projects-how]

Los materiales que solo vas a ver en esta conversación no los pongas en el conocimiento del proyecto: súbelos directamente a esa conversación. Así el conocimiento no se llena de cosas.[^academy-projects]

![Pantalla «Proyectos» (프로젝트). Con números rojos: ① botón «Nuevo proyecto» (새 프로젝트) arriba a la derecha, ② lista de proyectos en el centro (algunos con la marca «Proyecto de ejemplo» (예제 프로젝트)), ③ «Proyectos» en el menú lateral](../../../guide/10-claude/assets/shot-10-projects-marked.png)

Es una pantalla con los nombres de proyectos y los títulos de conversaciones cambiados por ejemplos (plan gratuito). **Los números rojos son los mismos que los de la lista de abajo.**

- ① «Nuevo proyecto»: crea un proyecto nuevo
- ② Lista de proyectos: se ven los proyectos que has creado, con su fecha
- ③ «Proyectos» del menú lateral: el sitio desde donde se abre esta pantalla

En la lista hay también elementos con la marca «Proyecto de ejemplo».[^screen] No te sorprendas si ves proyectos que no has creado tú.

<!-- Falta captura de pantalla: pantalla de un proyecto. El recuadro «Conocimiento del proyecto» (프로젝트 지식) a la derecha, el «+» y el botón «Configurar instrucciones del proyecto» (프로젝트 지침 설정) -->

Las instrucciones del [capítulo 5](05-memory.md) se aplican a todas las conversaciones. Las instrucciones del proyecto se aplican **solo a las conversaciones dentro de ese proyecto**.[^personal][^project-instr-free]

### Aunque sea el mismo proyecto, el contenido de las conversaciones no se comparte tal cual

Incluso dentro de un mismo proyecto, **el contenido de una conversación no pasa entero a la siguiente.** Lo que también debe saberse en otras conversaciones, ponlo en el conocimiento del proyecto.[^projects-how]
Por ejemplo, lo que decidiste ayer, "las tablas con 3 columnas", puede saberlo la conversación nueva de hoy si la memoria está activada. Pero si es una regla que se debe cumplir sí o sí, déjala escrita en las instrucciones o en el conocimiento. Así la conocerán todas las conversaciones.

La memoria es independiente en cada proyecto. Dentro de un proyecto se usan juntas la memoria de ese proyecto y la de las conversaciones de fuera de los proyectos. La memoria de otros proyectos no se usa.[^projects-how]
Si quieres dejar el proyecto totalmente aparte, desactiva «Usar la memoria de la cuenta» (계정 메모리 사용) en la memoria de la pantalla del proyecto.[^projects-how] La memoria en sí se trata en el [capítulo 5](05-memory.md).

### Cuando los materiales aumentan: RAG

En los planes de pago, cuando el conocimiento crece y se acerca al límite, el sistema cambia solo a **RAG** (Retrieval Augmented Generation, un método que no lee todo el material, sino que busca y lee solo las partes necesarias). Entonces la cantidad que cabe aumenta hasta 10 veces. No hay nada que activar ni desactivar.[^rag]
Cuando tengas muchos materiales, haz esto: ponles nombres fáciles de reconocer a los archivos y, al preguntar, señala el nombre del documento. Así Claude puede acotar dónde buscar.[^rag]

```
Del archivo «Informe de ventas del 3.er trimestre de 2026», extrae en una tabla solo las ventas por región.
```

### Para ordenar

- **Empieza por una sola tarea.** Es mejor empezar por un proyecto estrecho, como «Informe semanal», que por un único proyecto que lo abarque todo. Los materiales los vas añadiendo según los usas.[^academy-projects]
- **Cambia de vez en cuando los materiales viejos.** Si en el conocimiento del proyecto quedan materiales anticuados, las respuestas también pueden salir con contenido anticuado. De vez en cuando repasa la lista del conocimiento y corrígela.[^academy-projects]
- Si le pones una **estrella**, lo encuentras rápido en el menú lateral.[^projects-how]
- Los proyectos terminados se pueden **archivar**. Un proyecto archivado no se puede borrar directamente. Bórralo después de «Desarchivar» (보관 해제).[^projects-how]
- La función de compartir un proyecto con otras personas solo existe en Team y Enterprise (planes de empresa).[^projects]

### Poner en las instrucciones una plantilla para reutilizar

En el [capítulo 8 de la etapa 1](../00-common/08-meta-prompting.md#_4-convertirlo-en-una-plantilla-para-reutilizar) convertiste una petición que había salido bien en una **plantilla** que se reutiliza cambiando solo los huecos. Pon esa plantilla en las instrucciones del proyecto. Así no hace falta pegar la plantilla en cada conversación.

```
En las conversaciones de este proyecto, organiza en un informe semanal las notas de trabajo que te envíe.
- Hazlo en una tabla de tres columnas: "Terminado / En curso / Plan de la próxima semana"
- Escribe una línea por elemento
- Lo que no esté en las notas no te lo inventes: márcalo como [por confirmar]
```

::: details La respuesta que recibes será más o menos así (ejemplo, haz clic para desplegar)
Este es un ejemplo hecho por esta guía. La respuesta real varía según el servicio y cada momento.

Por ejemplo, si las notas de esta semana son "enviados presupuestos a dos sitios. Cambiando las fotos de la web. Reunión con proveedores la semana que viene", llega una respuesta como esta.

> | Terminado | En curso | Plan de la próxima semana |
> |---|---|---|
> | Presupuestos enviados a dos sitios | Cambio de fotos de la web | Reunión con proveedores (fecha [por confirmar]) |

**Comprueba si lo has recibido bien**: ¿llegó en una tabla de tres columnas? ¿Una línea por elemento? ¿Se coló algo que no estaba en las notas? ¿Se puso [por confirmar] en los huecos, como una fecha que no estaba en las notas?

:::

Ahora, en una conversación nueva dentro del proyecto solo tienes que pegar las notas de esta semana.

<Quiz id="ch207-projects" />

## Nueva versión de proyectos — repartir el trabajo

En los planes Pro, Max y Ultra se está abriendo por turnos la **nueva versión de proyectos** (beta). El plan gratuito sigue con los proyectos que has visto arriba.[^projects]

En la nueva versión, **un proyecto es una sola conversación**. Dices lo que tienes que hacer según se te ocurre, y Claude reparte el trabajo en varias líneas. Cada línea se llama **hilo** (thread). Los hilos funcionan a la vez en la nube (ordenadores al otro lado de internet).[^projects]
Aunque cierres el portátil, los hilos siguen trabajando. Claude te avisa de qué ha terminado y qué espera tu respuesta.[^projects] Por eso va bien para encargar trabajos grandes que llevan más de un día.

![Pantalla «Proyectos» de la nueva versión tras pulsar «Nuevo proyecto» (새 프로젝트). Detrás se ve el aviso «¿Empezamos un proyecto?» (프로젝트를 시작해 볼까요?) y, en la ventana del centro, los campos ① «Nombre» (이름), ② «¿Qué trabajo quieres hacer? (opcional)» (어떤 작업을 하고 싶으신가요? (선택 사항)) y ③ «Contexto (opcional)» (컨텍스트 (선택 사항)), con el botón «Crear proyecto» (프로젝트 생성)](../../../guide/10-claude/assets/shot-new-project-marked.png)

*Es una pantalla web del plan Ultra (2026-12-08). No se creó ningún proyecto: solo se abrió la ventana para la captura.*[^screen-new-project]

- ① «Nombre»: el nombre del proyecto
- ② «¿Qué trabajo quieres hacer?»: el campo donde escribes lo que vas a encargar. Puedes dejarlo vacío
- ③ «Contexto»: donde pones archivos o carpetas. Aquí se reúnen los archivos que subes tú y los que crea Claude[^projects]

Esto es lo que cambia respecto a la versión anterior.

- **Las instrucciones y los archivos se usan igual.** Todos los hilos empiezan conociendo las instrucciones del proyecto.[^projects]
- **Los proyectos antiguos se pasan por turnos.** Las instrucciones, los archivos, el historial de conversaciones y las tareas programadas van todos juntos, y no se pierde nada. Si usaste un proyecto en los últimos 30 días, te avisan por correo antes de pasarlo.[^projects]
- **No se puede compartir con otras personas.**[^projects]
- **El uso se gasta más rápido.** Es porque funcionan varios hilos a la vez. Al principio, empieza con un trabajo pequeño.[^projects]

<Quiz id="ch207-new-version" />

## Más en vídeo

Son vídeos de presentación hechos por las propias empresas. Las pantallas y los nombres de las funciones pueden diferir de lo explicado en este capítulo.

> Todos los vídeos de abajo están en **inglés**. En YouTube, si eliges en los ajustes del vídeo (la rueda dentada) → Subtítulos → **Traducción automática → español**, puedes verlo con subtítulos en español. El vídeo se reproduce directamente dentro de esta página.

**[Projects are now a conversation with Claude](https://www.youtube.com/watch?v=5qt_aGyAsKk)** · Claude · Para quien quiera ver cómo han cambiado los proyectos (septiembre de 2026, 1 minuto)

<YouTube id="5qt_aGyAsKk" title="Projects are now a conversation with Claude" />

Este vídeo presenta el proyecto como "una sola conversación". Si tu pantalla es distinta de la del vídeo, sigue la explicación de este capítulo.

## Prueba tú

1. Con «Nuevo proyecto», crea un proyecto «Informe semanal» y pon la plantilla de arriba en las instrucciones del proyecto. Si no hay casilla de instrucciones, escribe la plantilla como texto y súbela al conocimiento del proyecto.
2. Dentro del proyecto, abre una conversación nueva y envía cinco líneas cualesquiera con lo que has hecho esta semana. Mira si la tabla sale como dicen las instrucciones.
3. Dentro del proyecto, abre otra conversación nueva y, antes de enviar el primer mensaje, desactiva «+» → «Memoria» (Memory) ([capítulo 5](05-memory.md#desactivar-la-memoria-solo-en-un-chat)). Después pregunta: "¿qué dije en la conversación de antes?". Comprueba que una conversación con la memoria desactivada no sabe lo de la anterior.

**Proyecto continuo** ([Preparar un club de lectura](../00-common/practice-kit.md)): antes de subir members.csv, ábrelo y mira que no tenga datos personales como nombres o contactos. Después crea un proyecto «Club de lectura», sube a «Conocimiento del proyecto» los 4 archivos de ejemplo (memo-next-month.txt, minutes-last-meeting.txt, members.csv, fees.csv) y pon en las instrucciones del proyecto la línea de instrucciones del capítulo 5. En una conversación nueva dentro del proyecto, envía solo "escribe un borrador del aviso de noviembre" y mira si entra el contenido de la nota y del acta.

## Resumen

- El proyecto es un espacio de trabajo que reúne conversaciones, conocimiento e instrucciones. En el plan gratuito se crean hasta 5 (según la ayuda).
- Claude no puede leer el nombre ni la descripción del proyecto. Aunque sea el mismo proyecto, el contenido de las conversaciones no pasa entero, así que lo que deben saber todas va al conocimiento o a las instrucciones.
- En los planes de pago, cuando los materiales aumentan se cambia solo a RAG. Ponles a los archivos nombres fáciles de reconocer.

## Glosario

| Término | En español | En una línea |
|---|---|---|
| Project | Proyecto | Espacio de trabajo con su propio historial de conversaciones y su conocimiento |
| Project knowledge | Conocimiento del proyecto | Materiales de consulta que comparten todas las conversaciones del proyecto |
| RAG | RAG | Método que no lee todo el material, sino que busca y lee solo las partes necesarias |

<ChapterDone :chapter="207" />

Siguiente capítulo: [Capítulo 8. Conectores, skills y plugins: conectar otras aplicaciones y tu forma de trabajar](08-connectors-skills.md)

[^screen]: Comprobado directamente en la pantalla web de Claude (plan gratuito, en coreano). «Proyectos» (프로젝트) y «Personalizar» (사용자 지정) en el menú lateral / «Nuevo proyecto» (새 프로젝트) y la marca «Proyecto de ejemplo» (예제 프로젝트) en la pantalla «Proyectos» / «Skills», «Añadir conectores» (커넥터 추가) y «Añadir plugins» (플러그인 추가) en el menú «+» / en la pantalla «Personalizar», las pestañas «Skills», «Conectores» (커넥터) y «Plugins» (플러그인), «Mis elementos» (내 항목), «Explorar» (탐색), «+ Añadir» (+ 추가) y «Probar» (체험) (consultado el 2026-10-26)
[^projects]: Ayuda de Anthropic, «What are projects?». "Projects allow you to create self-contained workspaces with their own chat histories and knowledge bases." / "For users on Team and Enterprise plans, projects can be shared with other members of your organization" / "Nothing is lost or deleted in the move." / "The new version of projects is rolling out in beta on Pro, Max, and Ultra plans in chat, Cowork, and Claude Code." / "a project is one conversation: you say what you need as it comes to you, and Claude breaks the work into parallel threads that run in the cloud." / "if you close your laptop, the threads keep going." / "Every thread starts with the project's instructions" / "Context collects the files you add and the files Claude produces." / "we’ll email you before we move your projects." / "Projects on the new version (beta) can't be shared with other members." / "running several threads at once uses it faster." https://support.claude.com/en/articles/9517075 (consultado el 2026-10-26; lo de la nueva versión, el 2026-12-08)
[^projects-how]: Ayuda de Anthropic, «How can I create and manage projects?». "Free users can create a maximum of five projects." / "Click "+ New Project" in the upper right corner." / "Give your project a name and description (note that Claude will not have access to these details)." / "Anything you upload to this space will be used across all of your chats within that project." / "Claude will use these instructions for all the chats within the project." / "Note: Context is not shared across chats within a project unless the information is added into the project knowledge base." / "While working in a project, Claude uses the project's memory alongside your memory from chats outside of projects, but not memory from other projects." / "There is no way to delete archived projects at this time (you must unarchive it first)." https://support.claude.com/en/articles/9519177 (consultado el 2026-10-26)
[^personal]: Ayuda de Anthropic, «Understanding Claude's personalization features». "These instructions only apply to chats within that project." https://support.claude.com/en/articles/10185728 (consultado el 2026-10-26)
[^rag]: Ayuda de Anthropic, «Retrieval augmented generation (RAG) for projects». "RAG for projects is available on paid plans (Pro, Max, Team, and Enterprise)." / "When your project knowledge approaches the context window limit, Claude will automatically enable RAG mode to expand your project's capacity by up to 10x while maintaining quality responses." / "When asking questions, you can reference specific documents by name to help Claude focus its search." https://support.claude.com/en/articles/11473015 (consultado el 2026-10-26)
[^academy-projects]: Claude Academy, curso «Claude 101», lección «Introduction to projects». "Simply upload it during the conversation and it stays separate from your project knowledge. It's a perfect way to share context or examples without cluttering the knowledge base." / "Begin with a specific use case rather than trying to create one project for everything. You can always add more content as you go." / "Outdated documents can lead to outdated responses. Review and update your project knowledge periodically." https://academy.claude.com/courses/claude-101/introduction-to-projects (consultado el 2026-10-26)
[^projects-limit]: Puede ser distinto de lo que dice la página de precios, así que compruébalo en tu pantalla.
[^new-project-name]: En la ayuda aparece como «+ New Project».
[^project-instr-free]: Los documentos no coinciden en si las instrucciones del proyecto se pueden usar en el plan gratuito.
[^screen-new-project]: Comprobado directamente en la pantalla web de Claude (plan Ultra, en coreano). Tanto `claude.ai/projects` como `claude.ai/cowork/projects` muestran la pantalla «¿Empezamos un proyecto?» (프로젝트를 시작해 볼까요?) y el aviso "Claude에게 더 큰 작업을 맡겨 보세요. Claude가 작업을 나누고, 여러 스레드를 동시에 실행하며, 백그라운드에서 계속 작업합니다." («Encárgale a Claude trabajos más grandes. Claude reparte el trabajo, ejecuta varios hilos a la vez y sigue trabajando en segundo plano.») / en la ventana «Nuevo proyecto», «Nombre» (이름), «¿Qué trabajo quieres hacer? (opcional)» (어떤 작업을 하고 싶으신가요? (선택 사항)) y «Contexto (opcional)» (컨텍스트 (선택 사항)). La ayuda dice que, al crear un proyecto nuevo, si desactivas «Project coordinator» se crea la versión anterior, pero en esta pantalla no estaba ese interruptor (consultado el 2026-12-08)
