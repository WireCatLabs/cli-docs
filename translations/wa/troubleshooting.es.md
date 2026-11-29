---
title: "Solucionar problemas"
---

La mayoría de los problemas de `wa` se arreglan en un minuto: el teléfono dejó de enviar, otro comando retiene la conexión o el comando no tiene nombre de perfil. Busca el mensaje que ves en [mensajes y qué hacer](#messages-and-what-to-do), y obtendrás la causa y el siguiente comando que ejecutar.

En la salida `--json`, un error que finaliza el comando es una línea en stderr, `{"error":{"code":"…","reason":"…",
"message":"…"}}`, y el código de salida, el número que devuelve un comando cuando finaliza, dice lo mismo que el `code`.

**En esta página:**

1. Lo que suele haber pasado
2. Arréglalo, lo más rápido primero
3. Mensajes y qué hacer
4. Comprueba que vuelve a funcionar
5. Si sigue fallando
6. Códigos de salida

## Lo que suele haber pasado

- El teléfono está sin conexión o WhatsApp está cerrado en él, así que el historial y los mensajes antiguos dejan de llegar ([después de vincular](./installation.md#after-linking-keep-serve-running)).
- Otro comando `wa`, o `serve`, retiene la única conexión del dispositivo ([una conexión por dispositivo](./sessions.md#one-connection-per-device)).
- El comando no tiene un nombre de perfil como primera palabra.
- WhatsApp cerró la sesión del dispositivo, o retuvo las escrituras después de muchos envíos ([escrituras](./limits.md#writes)).
- Una búsqueda no encuentra nada porque el almacén local aún no contiene ese tramo del chat ([cuánto se guarda](./archive.md#how-much-is-kept)).

## Arréglalo, lo más rápido primero

1. Lee la sugerencia bajo el error: a menudo nombra el comando que ejecutar.
2. Ejecuta `wa personal doctor`. No se conecta a nada y muestra si el motor está instalado, si las claves del dispositivo existen con modos de archivos privados y quién mantuvo la última conexión del dispositivo. `wa personal doctor --online` también se conecta una vez y lee la cuenta. No envía nada ([lo que muestra `doctor`](./diagnostics.md#check-the-installation-wa-doctor)).
3. Busca tu mensaje en [mensajes y qué hacer](#messages-and-what-to-do).
4. Si sigues atascado, ejecuta el comando de nuevo con `--debug` para ver el fallo completo.

## Mensajes y qué hacer

Los mensajes se quedan en inglés, tal como los imprime `wa`.

### "nothing recorded for profile … yet"

El almacén local no tiene nada para este perfil. Lee la respuesta solo del almacén local, que `wa <profile> serve` completa desde tu teléfono. Vincula el perfil primero con `wa <profile> setup`.

### "this WhatsApp login is in use by serve (pid …)"

WhatsApp permite una conexión por dispositivo vinculado y otro comando `wa` la retiene. Detenga ese comando o espere a que finalice. Cuando el titular es `serve`, los comandos normalmente pasan por él; Esto se ve en Windows, donde los comandos no pasan por `serve`, o mientras `serve` aún se está iniciando ([una conexión por dispositivo](./sessions.md#one-connection-per-device)). `wa <profile> doctor` nombra al último titular y dice si su proceso aún se ejecuta.

### "the WhatsApp engine is not installed"

`wa` ejecuta el protocolo de WhatsApp en un programa independiente, el motor. npm lo instala con `wa` como un pequeño paquete para su sistema, `@wirecat/whatsapp-engine-<system>-<processor>`; el mensaje nombra el que buscaba. Falta cuando la instalación omitió paquetes opcionales (`--omit=optional` o `optional=false` en `.npmrc`): reinstale sin eso. Existen paquetes de motor para Linux, macOS y Windows en x64 y arm64. En una compra de origen, compílelo con `pnpm engine:build` (necesita Go). De cualquier manera, `WA_ENGINE` configurado en una ruta ejecuta ese motor. `wa doctor` dice si encuentra el motor y dónde buscó.

### "WhatsApp logged this device out"

El dispositivo fue eliminado del teléfono o WhatsApp lo finalizó. Ejecuta `wa <profile> session end`, luego `wa <profile> session start`.

### `serve` se detuvo solo

`wa <profile> server logs` dice por qué. Una caída de la red no lo detiene: se vuelve a conectar y sigue guardando. Se detiene cuando el motor se apaga (salida 12) y cuando WhatsApp finaliza la conexión: desconectado (salida 4), baneado (salida 5), ​​otra conexión tomó el inicio de sesión o WhatsApp ya no acepta esta versión (salida 12). Su unidad lo inicia nuevamente 30 segundos después, excepto después de la salida 4 o 5: para 4, ejecute `wa <profile> session start`, luego `wa <profile> server start`; para 5, mira el teléfono y reinícialo una vez que finalice la prohibición. Después de una adquisición, detenga primero la otra conexión. En macOS la unidad no la reinicia después de cualquier falla, ya que launchd no puede omitir un código de salida.

### "wa setup needs a terminal to link a device"

Un enlace de código de emparejamiento solicita su número de teléfono, por lo que necesita una terminal. Ejecuta `setup` en una terminal, o enlace por QR: sin terminal el código QR se imprime como texto para escanear. Un dispositivo vinculado anteriormente no necesita terminal.

### "the terminal is 40 columns wide and the QR code needs 69"

El código no se dibuja porque un código empaquetado no se puede escanear. Amplía el terminal: el siguiente código que envía WhatsApp se dibuja.

### "name a profile"

Cada comando de cuenta nombra tu perfil con la primera palabra: `wa personal chats list`. `wa` nunca elige uno por ti.

## Comprueba que vuelve a funcionar

```sh
wa personal doctor --online
wa personal chats list --limit 5
```

`doctor --online` lee la cuenta, y `chats list` responde desde el almacén local con tus chats más recientes.

## Si sigue fallando

Crea un informe de problema con `wa personal doctor reports create`. Escribe un archivo sobre la ejecución fallida más reciente, sin texto de mensajes, para que lo leas y lo adjuntes ([un informe de problema](./diagnostics.md#a-problem-report)). Informa del problema en el [rastreador de problemas](https://github.com/WireCatLabs/whatsapp-cli/issues/new).

## Códigos de salida

| Código | Nombre | Lo que suele significar | Dónde |
|---|---|---|---|
| `1` | `internal_error` | un fallo en el propio `wa` | [si sigue fallando](#if-it-still-fails) |
| `2` | `validation_error` | un valor u opción que `wa` no acepta, un nombre que cabe en varios chats, ningún perfil nombrado o un comando que WhatsApp no ​​puede ejecutar | [nombra un perfil](#name-a-profile), [aún no está en wa](./usage.md#not-in-wa-yet) |
| `3` | `configuration_error` | el archivo de configuración es incorrecto o el almacén local es más nueva que este `wa` | [el almacén local y otras versiones](./archive.md#the-store-and-other-versions) |
| `4` | `authentication_error` | el perfil no está vinculado o WhatsApp cerró sesión en el dispositivo | [desconectado](#whatsapp-logged-this-device-out) |
| `5` | `permission_error` | el perfil `permissions` lo rechazó, o WhatsApp baneó o restringió la cuenta | [permisos](./permissions.md), [escribe](./limits.md#writes) |
| `6` | `not_found` | no existe tal chat, mensaje o persona en el almacén local; nada almacenado todavía | [nada registrado](#nothing-recorded-for-profile--yet) |
| `7` | `confirmation_required` | el chat no está en la lista de destinatarios, o el cambio pregunta primero y nadie pudo responder | [preguntas en scripts](./permissions.md#questions-in-scripts) |
| `8` | `rate_limited` | el límite de envío por horas, o WhatsApp pidió que la cuenta fuera más lenta | [escribe](./limits.md#writes) |
| `9` | `timeout` | el teléfono no respondió a tiempo o `--timeout` finalizó el comando | [historia anterior](./archive.md#older-history-from-your-phone) |
| `10` | `network_error` | `wa` no pudo conectarse a WhatsApp a tiempo | [si sigue fallando](#if-it-still-fails) |
| `11` | `provider_error` | WhatsApp rechazó la solicitud o el motor no pudo hacerlo | [si sigue fallando](#if-it-still-fails) |
| `12` | `provider_unavailable` | otro comando retiene el dispositivo, el motor se para o WhatsApp ya no acepta esta versión | [iniciar sesión en uso](#this-whatsapp-login-is-in-use-by-serve-pid-) |
| `14` | `outcome_unknown` | la conexión se cortó después de que se fue una escritura: puede haber sucedido | [reintentos seguros](./cli-contract.md#previews-and-safe-retries) |
| `130` | `cancelled` | presionó Ctrl+C o respondió no a una pregunta | |

Cada código también se encuentra en la [referencia del código de salida](./commands.md#exit-codes).
