---
title: "Datos y permisos"
---

Decide qué puede leer o cambiar tu agente en tu cuenta de Google antes de conectar carpetas con documentos
sensibles. Verás qué permite cada permiso de Google, qué se guarda en tu ordenador, qué sale de él y cómo
desconectar.

`drive` pide a Google solo acceso de lectura, salvo que concedas escritura. Tus documentos se guardan como texto en el
almacén local de tu ordenador, y nada va a un servidor de WireCat. La [guía de seguridad compartida de
WireCat](https://wirecat.dev/en/docs/security) cubre las protecciones que comparten todas las herramientas.

**En esta página:**

1. [Acceso a Google y permisos de comandos](#google-access-and-command-permissions)
2. [Qué se guarda localmente](#what-is-stored-locally)
3. [Qué se envía a otros servicios](#what-goes-to-other-services)
4. [Desconectar o eliminar la copia local](#disconnect-or-remove-your-local-copy)

## Acceso a Google y permisos de comandos

La autorización predeterminada es `drive.readonly` sobre el Drive de la cuenta. Las carpetas
seleccionadas limitan la importación, no el permiso de Google. Siguen aplicándose las funciones
del archivo y las políticas de la organización. Editar requiere conectar con `--grant write` y permiso
del comando. La actividad y los metadatos de aplicaciones instaladas tienen permisos opcionales separados.

```sh
drive personal --read-only files get FILE_ID --json
drive personal --offline documents show DOC_ID --json
```

`--read-only` bloquea cambios locales y remotos, incluida la sincronización, etiquetas y notas.
`--offline` bloquea operaciones que necesitan Google o el proveedor de extracción configurado.
Para un agente que pueda indexar y organizar localmente pero no editar Google, usa los permisos
específicos de [configuración](./configuration.md#change-and-check-a-value). El CLI no controla
lo que haga el agente fuera de esta herramienta.

## Qué se guarda localmente

El ID de cliente Desktop OAuth y el client secret incluido identifican la aplicación pública
WireCat. No conceden acceso a una cuenta. Google trata las aplicaciones instaladas como clientes
públicos que no pueden mantener confidencial esta identidad; cada usuario concede su propio
acceso. Los tokens de acceso y actualización son privados y nunca se incluyen en el paquete.
`session start` elige la aplicación en este orden: `--client-file` o `--client-id`, luego `DRIVE_GOOGLE_CLIENT_ID`, luego el
ajuste `google_client_id` del perfil o de los defaults, y por último la identidad incluida de WireCat. `drive doctor` indica
cuál usaría un perfil sin ajuste propio, como `oauth_client.source`: `flag`, `env`, `config` o `constants`. Se rechaza
un `--client-file` que otros usuarios del ordenador puedan leer (aplícale antes `chmod 600`). Consulta [la explicación de OAuth nativo de Google](https://developers.google.com/identity/protocols/oauth2/native-app).

| Datos | Ubicación y protección |
| --- | --- |
| Tokens de Google | Almacén de credenciales del sistema; `credentials.json` (modo 600) en el directorio de configuración si el almacén falla o se eligió `--credential-storage file` |
| Perfiles y raíces elegidas | `config.json` en el directorio de configuración |
| Texto, fragmentos, vectores y contexto local | La base WireCat compartida, seleccionada por `MESSAGING_STORE` |
| Copias de fuentes y relaciones de carpetas | Documentos del perfil y estado de sincronización en el directorio de datos |
| Exportaciones Markdown adicionales | La ruta solicitada; no sobrescribe archivos existentes |

Las copias locales contienen texto y metadatos personales. Los permisos privados limitan el
acceso; no cifran la base ni protegen un ordenador desbloqueado de los procesos del propietario.
Usa cifrado del dispositivo y de las copias de seguridad cuando sea necesario. Consulta
[las ubicaciones](./configuration.md#where-the-files-live).

## Qué se envía a otros servicios

La sincronización y los comandos en Google envían peticiones directamente desde este ordenador.
La búsqueda por palabras y los embeddings locales no envían texto a un proveedor de IA. La
extracción explícita de recuerdos envía el texto local elegido al proveedor configurado y
muestra propuestas antes de guardarlas. Un agente de terminal o MCP puede enviar resultados
a su propio proveedor de forma independiente.

Las etiquetas, notas y recuerdos locales no editan Docs ni notifican a sus editores. Los
propietarios y el último editor guardados son observaciones, no una auditoría completa. Consulta
la [Política de privacidad](https://wirecat.dev/en/privacy) para datos de Google y uso limitado.

## Desconectar o eliminar la copia local

```sh
drive personal session end
```

Elimina las credenciales locales del perfil y conserva ajustes y documentos.
Una ejecución con carpetas movidas (`DRIVE_CONFIG_DIR` y las demás variables `DRIVE_*_DIR`, o un `HOME` o carpeta XDG
distintos) usa tu propio acceso pero nunca lo elimina: ahí `session end` responde `ended: false` con un `why`
que lo explica, y solo elimina un acceso hecho en esa ejecución.
Para quitar una cuenta y conservar las demás, ejecuta `drive personal account remove --keep-data` (sus documentos
se pueden seguir buscando) o `--delete-data`. Primero cierra la sesión del perfil. Añade `--dry-run` para ver qué
quitaría. Quita la aplicación
de las [conexiones de Google](https://myaccount.google.com/connections) para revocar su acceso.
Una carpeta que quitas sale de la búsqueda tras la siguiente sincronización; tus propias notas, recuerdos,
exportaciones y copias de seguridad pueden permanecer.

Para eliminar todos los datos locales, identifica primero los directorios y la base configurados.
No borres un almacén compartido salvo que también quieras eliminar los datos de otras herramientas.
Desinstalar el paquete npm no borra esos archivos. Continúa con [ajustes](./configuration.md) o
[recuperar la conexión](./troubleshooting.md).
