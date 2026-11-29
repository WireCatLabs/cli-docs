---
title: "Respuestas automáticas"
---

Responde automáticamente a los mensajes en MAX cuando no puedas hacerlo tú, por ejemplo con un breve «Te responderé por la mañana» a quien escribe fuera del horario de trabajo. Crearás una regla con tu texto, elegirás quién puede recibir la respuesta y comprobarás de antemano qué respondería, sin enviar nada. Hay textos listos en la página [Borradores y plantillas](https://wirecat.dev/ru/docs/drafts-and-templates).

La regla indica a qué mensajes entrantes reaccionar y qué hacer: responder, abrir una tarea o ambas cosas. La plantilla es el texto de la respuesta, y en ella se pueden sustituir el nombre del remitente y la hora. La audiencia son las personas y los chats a los que se puede responder, diga lo que diga la regla. Las reglas las aplica `max personal serve`, un proceso en segundo plano que recibe los mensajes nuevos.

Quién recibe la respuesta y cuándo se envía algo:

- **Todos los seleccionados según las reglas obtienen una respuesta, a menos que limites la audiencia.** Responder solo a personas seleccionadas: `max personal replies audience --reply listed --allow-people …`; excluir a alguien: `--deny-people` y `--deny-chats`.
- **No se envía nada hasta que habilites el envío.** Necesita `permissions.replies.send allow`; `ask` también prohíbe el envío, porque no hay nadie a quien preguntarle al servidor en segundo plano. La nueva regla también estará deshabilitada hasta que la habilites.

Ayuda completa: [comandos de respuesta automática](./commands.md#max-replies).

**En esta página:**

1. Crear y activar una regla
2. Editar las condiciones y la audiencia
3. Plantillas Liquid y modelos
4. Qué omiten las reglas

## Crear y activar una regla

```sh
max personal replies add away
max personal replies edit away --template 'Спасибо, {{ sender.firstName | default: "вам" }}! Отвечу утром.'
max personal replies edit away --outside 09:00-19:00 --days mon-fri --timezone Europe/Madrid
max personal replies edit away --per-chat 1/12h --per-person 1/1d
```

`add` crea una regla desactivada con todos sus ajustes actuales. El archivo `<профиль>.replies.json` está junto al `config_file` que muestra `max config show --json`. Por defecto puede responder a cualquiera que coincida con la regla. Para limitarlo a personas elegidas, indica sus ID de MAX separados por comas; `max personal contacts show <имя> --json` muestra el ID en `id`:

```sh
max personal replies audience --reply listed --allow-people 1000001
```

Para responder a todos excepto a algunas personas o chats, deja `--reply all` y banéalos:

```sh
max personal replies audience --deny-people 1000002 --deny-chats 1000003
```

Después del primer comando en el archivo:

```json
{
  "audience": {
    "reply": "listed",
    "allow": { "people": ["1000001"], "chats": [] },
    "deny": { "people": [], "chats": [] }
  },
  "rules": [ … ]
}
```

Los nombres de las reglas son letras minúsculas, números y guiones; Se rechaza la identificación repetida. No se puede habilitar una regla con la acción `reply` sin texto de plantilla. Para una regla y acción deshabilitadas `task`, se acepta texto vacío.

```sh
max personal replies test --since-time 7d
max personal replies on away
max personal config set permissions.replies.send allow
max personal serve
```

`replies test` solo lee mensajes guardados: no envía nada, no cambia nada y no se conecta a MAX. Sin permiso para enviar, el servidor permanece en silencio. `max personal replies off away` deshabilita una regla.

## Editar las condiciones y la audiencia

`replies edit` cambia solo los campos proporcionados. Las listas separadas por comas se sustituyen por completo; una cadena vacía borra una lista. Los ID siguen siendo cadenas, incluidos los números grandes.

| Campos | Opciones |
|---|---|
| Acciones | `--do reply,task`: respuesta, tarea o ambas |
| Chats | `--kinds dialog,group`, `--allow-chats`, `--deny-chats` |
| Condiciones | `--words`, `--question` / `--no-question`, `--mentions-me` / `--no-mentions-me` |
| Remitentes | `--allow-people`, `--deny-people`, `--contacts-only` / `--no-contacts-only` |
| Respuesta | `--template`, `--as-reply` / `--no-as-reply` |
| Límites | `--per-chat`, `--per-person`, por ejemplo `1/12h` |
| Horario laboral | `--outside`, `--days`, `--timezone`, `--no-hours` |

La primera especificación horaria requiere ventana, días y zona horaria juntos; Puede cambiar un campo más tarde. `--no-hours` borra la ventana y es incompatible con sus campos. Antes de grabar, se verifican el archivo fuente y el resultado completo. Una edición incorrecta no sobrescribe el archivo; Se conservan otras reglas, audiencia, orden de reglas e historial de respuestas.

`max personal replies audience` muestra la audiencia total del archivo. El nuevo archivo es `--reply all`: coincide con quien seleccione la regla. `--reply listed` solo responde a personas y chats aprobados. Las opciones `--allow-people`, `--allow-chats`, `--deny-people`, `--deny-chats` reemplazan las listas correspondientes. La prohibición vence el permiso. Con `listed` con una lista vacía, nadie obtiene respuesta; El comando advierte sobre esto. La acción `task` abre una tarea local y no se limita a la audiencia de respuesta.

## Plantillas Liquid y modelos

Ejemplos de textos de respuesta para casos frecuentes y cuándo es mejor dejar un borrador se encuentran en la página [Borradores y plantillas de respuesta](https://wirecat.dev/ru/docs/drafts-and-templates).

Las variables disponibles son `sender.firstName`, `sender.name`, `chat.title`, `chat.kind` y `now` en la zona horaria de la regla, o UTC si no hay franja horaria. Se admiten filtros, por ejemplo `{{ now | date: "%H:%M" }}`. El texto del mensaje entrante no se sustituye en la plantilla. Se rechazan las variables y los filtros desconocidos; `default` gestiona los valores ausentes. Las plantillas no pueden leer archivos y tienen límites de tiempo, memoria y longitud de salida.

Un modelo solo puede cambiar el bloque `ai`; el texto fuera de él sigue siendo tu texto con las sustituciones habituales:

```liquid
Спасибо, {{ sender.firstName | default: "вам" }}!
{% ai %}Коротко подтвердите получение; я отвечу завтра.{% else %}Отвечу завтра.{% endai %}
```

El cuerpo del bloque después de las sustituciones es la instrucción. El texto entrante se envía al modelo por separado como datos. Su respuesta no se ejecuta como Liquid; se rechaza una respuesta demasiado larga o que repita por completo el texto entrante. Si no hay proveedor configurado, falta consentimiento o falla la llamada, se utiliza `else`. Sin él, se omite la respuesta y se explica el motivo.

Configura `models.replies.provider` (`openai` o `anthropic`), el ID exacto del modelo en `models.replies.model` y, si lo necesitas, `models.replies.base_url`. Los valores compartidos proceden de `models.default`; `provider off` desactiva la asignación. `config set` y `config unset` admiten estas claves; `config show` muestra el origen de cada campo. Guarda la clave con `max personal models keys set`; para un servidor propio, el nombre de la clave es su host con el puerto, y no se envía allí la clave del proveedor público.

El consentimiento para el modelo es independiente del permiso para enviar respuestas:

```sh
max personal replies consents show
max personal replies consents grant
max personal replies consents revoke
```

`grant` permite enviar los datos entrantes al proveedor elegido para todo el perfil. `replies consents deny` con un ID de chat prohíbe usar el modelo para ese chat; `allow` con un ID elimina esa prohibición, pero no otorga consentimiento al perfil. Las prohibiciones se conservan al aplicar grant/revoke. Cambiar de proveedor o endpoint requiere nuevo consentimiento. Antes de enviar el resultado, se comprueban los cambios en el consentimiento, los ajustes, la regla, la audiencia o pause que se hayan producido durante la llamada al modelo.

`max personal replies test` muestra las instrucciones y el texto alternativo sin llamar a un modelo. `max personal replies test --ai` permite explícitamente enviar mensajes guardados al modelo configurado con consentimiento vigente. No envía respuestas al servicio de mensajería ni cambia el historial de respuestas; `--ai` no se puede combinar con `--offline`. Los antiguos `{firstName}`, `{name}` y `model: may-reword` se leen con un aviso: la plantilla original con sus valores sustituidos sigue siendo el texto alternativo. Los archivos nuevos no necesitan el campo `model`.

## Qué omiten las reglas

- Destinatarios excluidos por la audiencia.
- Tus mensajes, canales, bots y mensajes en nombre de un chat.
- Mensajes editados, ya procesados o anteriores al inicio de `serve`.
- En grupos, mensajes sin mención ni respuesta a ti, salvo que la regla incluya el grupo en `chats`.

Los límites `perChat` y `perPerson` son obligatorios. Dos sistemas de respuesta automática se detienen al alcanzar el primer límite.

`max personal replies pause` detiene inmediatamente todas las reglas; `resume` levanta la pausa sin reiniciar. `status` muestra el permiso de envío, las reglas activadas y la audiencia. `max personal sends list` muestra las respuestas enviadas con la regla correspondiente.
