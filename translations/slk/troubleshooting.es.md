---
title: "Cuando algo falla"
---

Un comando de Slack falló o la bandeja de entrada parece incompleta. Casi siempre basta un paso: busca en la tabla lo
que ves y haz lo que dice su fila. Guarda el código de error y el nombre del perfil si nos escribes.

| Síntoma | Qué hacer |
| --- | --- |
| No sabes qué está configurado | Ejecuta `slk doctor`. No lee el llavero ni usa la red. |
| No se encuentra `slk` | Abre una terminal nueva y comprueba que la carpeta global de npm está en `PATH`. |
| "name a profile" | Pon el perfil primero, como en `slk personal config show`, o define `SLACK_PROFILE`. |
| "this is a bot token (`xoxb-`)" | Un bot solo ve los canales a los que lo añadieron y nunca tus mensajes directos, así que `slk` usa el User OAuth Token de la app. En la página **OAuth & Permissions** de la app, en **OAuth Tokens**, copia el token que empieza por `xoxp-` y vuelve a ejecutar `slk personal session start`. |
| "this is a rotating token (`xoxe.`)" | La app tiene activada la rotación de tokens, y un token así caduca en 12 horas. Slack no deja desactivar la rotación una vez activada, así que crea una app nueva desde [el manifiesto](https://github.com/WireCatLabs/slack-cli/blob/v0.8.5/docs/slack-app-manifest.json), que deja la rotación desactivada, y pega su User OAuth Token. |
| El botón de instalar dice **Request to install** | El espacio de trabajo exige que un administrador apruebe las apps nuevas, y nada más lo evita. Envía la solicitud. Cuando la apruebe, vuelve a abrir **OAuth & Permissions** y pulsa **Install to Workspace**. |
| `chat.not-joined` al enviar | No estás en ese canal. Únete con `slk personal chats join "#general"` y vuelve a enviar. |
| `chat.archived` o `chat.restricted` | El canal está archivado, o un ajuste del espacio de trabajo o del canal impide la acción. El código propio de Slack está en `details.slack_error`. |
| `oauth.scope-missing` | A la app le falta un scope que el comando necesita; el error lo nombra. Crea la app de nuevo desde [el manifiesto](https://github.com/WireCatLabs/slack-cli/blob/v0.8.5/docs/slack-app-manifest.json), instálala e inicia sesión con su token nuevo. |
| La respuesta de la bandeja de entrada lista `missing` | Cada línea dice qué dejó fuera la bandeja de entrada y por qué. Se quedó sin tiempo, unos 15 segundos, o Slack rechazó una llamada: vuelve a ejecutar `inbox`, o nombra los canales que te importan en `inbox_channels`. Mira los [ajustes](./configuration.md#inbox). Los chats silenciados o archivados se dejaron fuera: añade `--all`. |
| A la bandeja de entrada le falta una respuesta en un hilo de un mensaje directo | Las respuestas en hilos de mensajes directos y de grupo todavía no se leen. Lee el hilo con `slk personal messages list "Anna" topic:1732791234.123456`. |
| Un envío termina con el código 14 | Slack no respondió, así que nadie sabe si el mensaje llegó. Nunca se vuelve a enviar por sí solo: lee primero el chat y repítelo si no está. |
| El archivo de ajustes no se lee | `doctor` enumera cada problema del archivo en `config.issues`. Ejecuta el `config unset` que indica para cada uno, o corrige el archivo a mano. |
| `doctor` muestra `files.problems` | Otros usuarios del ordenador pueden leer `config.json` o entrar en su carpeta. Ejecuta cada `chmod` que `doctor` imprime después de "to make it private:". `doctor` nunca cambia por sí mismo los permisos de un archivo. |
| Se rechaza una escritura | La detienen los permisos del perfil o `SLACK_READ_ONLY`. Mira los [ajustes](./configuration.md#permissions). |

Nunca pegues un token, una contraseña ni contenido privado en una petición de ayuda.
