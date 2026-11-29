---
title: "Permisos"
---

Decide para cada perfil qué puede solo leer un agente de IA, un script u otra persona, antes de qué debe preguntarte y qué puede hacer sin preguntar. Haz que el perfil sea de solo lectura o permite una sola acción, como enviar. La lista de destinatarios y el límite por hora se aplican igualmente.

Un perfil es un conjunto de ajustes con nombre para una cuenta o un bot, por ejemplo `work` ([perfiles y bots](./profiles.md)). Una clave de permiso es el nombre de un comando o grupo de comandos, por ejemplo `messages` o `messages.send`. Cuanto más larga es la clave, más precisa es. El nivel de acceso dice qué pasa al ejecutar el comando: `deny`, `readonly`, `ask` o `allow`. Empieza por la lectura y permite los cambios cuando los necesites.

**En esta página:**

1. Elegir un nivel de acceso
2. Permitir una acción
3. Permisos del bot
4. Limitar los destinatarios y los envíos repetidos
5. Cambiar temporalmente los permisos del servidor MCP
6. Limitaciones y reglas detalladas

## Elegir un nivel de acceso

| Nivel | Comportamiento |
|---|---|
| `deny` | La acción está prohibida, incluida la lectura. |
| `readonly` | Se permite leer; se prohíben los cambios. |
| `ask` | Los cambios piden confirmación en el terminal. Por MCP se ejecutan sin preguntar. |
| `allow` | La acción puede ejecutarse sin otra confirmación. |

Si se deniega una acción, revisa la acción y los ajustes. No significa que haya un problema de conexión. No pidas al agente que elimine la restricción solo para completar la tarea.

## Permitir una acción

```sh
max work config set permissions.messages.send ask
```

Sustituye `work` por el nombre de tu perfil. Para permitir la lectura de mensajes y prohibir los cambios de forma predeterminada:

```sh
max work config set permissions.messages readonly
```

Una clave más específica tiene prioridad: `permissions.messages.send ask` mantiene la confirmación antes de enviar en el terminal. Por MCP no hay pregunta, y el envío del agente sigue adelante. Para prohibir el envío, establece esta clave en `readonly`. Comprueba las demás excepciones con `config show`.

Estos son los permisos de mensajes. Las reacciones y la gestión del chat tienen claves independientes. Todas las claves y un perfil de solo lectura de ejemplo se encuentran en la [referencia de permisos](./configuration-reference.md#права-доступа).

## Permisos del bot

Los permisos y límites del bot se establecen en la sección del bot. Para pedir confirmación antes de enviar en el terminal:

```sh
max support config set permissions.bot.messages.send ask --bot
max support config set sends_per_hour 30 --bot
```

## Limitar los destinatarios y los envíos repetidos

La lista de destinatarios limita los chats a los que puede enviar un perfil. El límite horario ayuda a detener el ciclo de envío. Estas comprobaciones también se aplican a un comando permitido. Comandos de control: en la sección [protección contra envío al lugar equivocado](./security.md#защита-от-отправки-не-туда).

## Cambiar temporalmente los permisos del servidor MCP

Añade `--permission messages.send=deny` al iniciar el servidor para prohibir que ese proceso envíe mensajes. Los ajustes guardados no cambian. La opción solo endurece los permisos: un servidor con una sustitución que relajaría el nivel del perfil no se inicia. Por MCP, un cambio en `ask` se ejecuta sin preguntarte: nadie está en un terminal para responder y el servidor no muestra ningún formulario. Solo la aplicación del agente puede preguntarte, si no apruebas antes su herramienta de escritura. Para prohibir cambios, usa `deny` o `readonly`. [Configuración para el navegador](./remote.md) explica todo el proceso de conexión.

## Limitaciones y reglas detalladas

Un agente con acceso a los archivos de configuración o a un terminal sin restricciones puede cambiar estos permisos. Antes de dar ese acceso, consulta [seguridad](./security.md). Los permisos anidados y las claves exactas se explican en la [referencia de permisos](./configuration-reference.md#права-доступа).
