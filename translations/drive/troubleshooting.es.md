---
title: "Resolver conexión o búsqueda vacía"
---

Vuelve a poner `drive` en marcha cuando falla el inicio de sesión, una búsqueda no encuentra nada o falta un archivo
que esperabas. La mayoría de los arreglos lleva un minuto: un comando muestra qué está configurado, y otro muestra qué
hizo un comando que falló.

**En esta página:**

1. [Qué pasó](#what-happened)
2. [Cómo arreglarlo](#how-to-fix-it)
3. [Síntomas y soluciones](#symptoms-and-fixes)
4. [«Name a profile»](#name-a-profile)
5. [La configuración Google Cloud resulta confusa](#google-cloud-setup-is-confusing)
6. [Google sigue pidiendo que inicies sesión](#google-still-asks-you-to-sign-in)
7. [Google API está deshabilitada](#google-api-is-disabled)
8. [El contenido local difiere de Google](#offline-content-differs-from-google)
9. [El resultado de una escritura remota es desconocido](#a-remote-write-has-an-unknown-outcome)
10. [Otra herramienta dice que el almacén lo escribió una versión más nueva](#another-tool-says-the-store-was-written-by-a-newer-version)
11. [La actualización del almacén encuentra anotaciones](#the-store-upgrade-reports-existing-annotations)
12. [Códigos de error](#error-codes)
13. [Comprueba que funciona o pide ayuda](#check-that-it-works-or-ask-for-help)

## Qué pasó

Normalmente una de tres cosas: Google rechazó o terminó el inicio de sesión, la carpeta aún no se sincronizó (o un
archivo se guardó solo por su nombre), u otra herramienta de WireCat de este ordenador es más antigua que `drive`.

## Cómo arreglarlo

1. Ejecuta `drive doctor`. Lista cada problema de tus ajustes con el comando que lo corrige.
2. Ejecuta `drive personal status`. Muestra la última sincronización, los documentos importados y el trabajo pendiente.
3. Si un comando falló, `drive runs list status:failed` muestra qué hizo.
4. ¿Sigues atascado? Busca tu síntoma en la siguiente tabla, o [pide ayuda](#check-that-it-works-or-ask-for-help).

## Síntomas y soluciones

| Síntoma | Qué hacer |
| --- | --- |
| No sabes qué está configurado | Ejecuta `drive doctor`: versión, cada problema del archivo de ajustes con el comando que lo corrige, un archivo o carpeta de ajustes que otros usuarios pueden leer con el `chmod` que lo corrige, los perfiles existentes, el cliente OAuth y las rutas. No necesita perfil y no lee el llavero ni el almacén. `drive session list` muestra cada perfil y si tiene un acceso guardado aquí. |
| Un comando falló antes y necesitas saber qué hizo | Ejecuta `drive runs list status:failed` y luego `drive runs show` con el id de ejecución de esa lista: las llamadas a Google que hizo, su estado y duración, y su código de error. No necesita perfil; nunca se guardan nombres, ids ni texto de documentos. |
| No se encuentra `drive` | Vuelve a abrir la terminal o el agente. Comprueba que la carpeta de ejecutables globales de npm está en PATH y repite la [instalación](./installation.md). |
| Google bloquea el acceso | Revisa el error de Google en la pantalla y la política de tu Workspace. Con tu propio cliente, comprueba también las APIs habilitadas, la configuración de consentimiento y los usuarios de prueba. |
| El acceso ha caducado | Repite `drive personal session start`. Añade `--client-file` solo para tu propia aplicación. Los permisos External Testing suelen caducar a los siete días. |
| Búsqueda vacía | Ejecuta `status`, comprueba las carpetas elegidas con `folders list` y luego `sync`. Prueba una palabra conocida con `search --exact`. |
| Se omitió un archivo | Revisa su tipo y el permiso de descarga. Los PDF escaneados y las imágenes se leen por OCR: instala `tesseract`, o comprueba que `read_scans` no está en `off`. Un escaneo de más de 20 páginas, Slides y los accesos directos se guardan solo por su nombre. Consulta [escaneos e imágenes](./usage.md#scans-and-pictures). |
| Sync se detuvo con errores | Repite la sincronización: se reanuda el trabajo pendiente. Lee el informe en lugar de tratar una importación parcial como completa. |
| La búsqueda por significado indica que falta el modelo | Descarga el modelo compartido como se describe en [búsqueda](./search.md#search-by-meaning), o usa `--exact`. |
| Otra herramienta dice que el almacén lo escribió una versión más nueva | Ejecuta `upgrade` para esa herramienta, por ejemplo `wcat upgrade`. Consulta [la sección del almacén](#another-tool-says-the-store-was-written-by-a-newer-version). |
| No se encuentra el destino del vínculo | Usa una referencia de la base seleccionada. Comprueba que todas las herramientas usan el mismo MESSAGING_STORE antes de vincular personas o proyectos del servicio de mensajería. |

```sh
drive doctor --json
drive personal status --json
drive personal folders list --json
drive personal sync --json
drive personal search 'known word' --exact --json
```

## «Name a profile»

Ejecuta `drive personal status`, sustituyendo `personal` por tu cuenta, o define `DRIVE_PROFILE=personal`.
El error lista los perfiles existentes.
Para la primera conexión, consulta [acceso](./installation.md#connect-your-account).
`drive session list` muestra todos los nombres configurados.

## La configuración Google Cloud resulta confusa

Habilitar una API no crea un cliente OAuth. Configura **Google Auth platform → Branding**,
añade la cuenta en **Audience → Test users**, crea **Clients → Desktop app** y descarga JSON.
Sigue [los pasos de la consola](./installation.md#prepare-google-sign-in).
Necesitas JSON Desktop, no clave API ni de cuenta de servicio.

## Google sigue pidiendo que inicies sesión

Una aplicación de Google, la de WireCat o la tuya, no autoriza por sí sola tu cuenta ni este ordenador. Sigue el paso
de [conexión de la cuenta](./installation.md#connect-your-account) y aprueba el acceso en la pantalla de Google del
navegador. Con el cliente incluido de WireCat no configuras Google Cloud. Google puede seguir mostrando un aviso sobre
la aplicación; consulta [qué hacer](./installation.md#google-shows-an-unverified-app-warning). Las políticas de
Workspace también pueden limitar cuentas o autorizaciones disponibles.

## Google API está deshabilitada

La conexión puede ser válida aunque una API esté deshabilitada en el proyecto Google Cloud de
la aplicación. Por ejemplo, importar Sheets mediante la exportación XLSX de Drive puede funcionar
mientras fallan los comandos actuales `sheets`. `api.disabled` distingue este problema de
configuración del acceso al archivo o permisos OAuth. No confirma que exista una hoja concreta.

Con la aplicación incluida de WireCat, comunica a WireCat el comando y el error sin datos sensibles;
no necesitas crear su propia app para corregir el proyecto de WireCat. Con tu propia
app, selecciona su proyecto en Google Cloud Console, abre **APIs & Services → Library**, busca la API
y pulsa **Enable**. Para operaciones actuales de Sheets, abre la
[página de Google Sheets API](https://console.cloud.google.com/apis/library/sheets.googleapis.com).
Comprueba el selector de proyecto antes de habilitarla. Consulta las
[instrucciones oficiales de API](https://developers.google.com/workspace/guides/enable-apis).

Espera a que el ajuste se propague y repite una lectura como `sheets info` con la hoja seleccionada
y el mismo perfil explícito. Habilitar una API no concede acceso al archivo ni permiso de escritura;
este error por sí solo no justifica reconectar con permisos más amplios.

## El contenido local difiere de Google

Comprueba la última sincronización y el trabajo pendiente con `drive personal --offline status --json`.
Las lecturas locales muestran esa versión. Ejecuta `drive personal sync --json` conectado para
actualizarla y repite la búsqueda. Los metadatos actuales, comentarios e historial necesitan
Google y se rechazan con `--offline`; `documents show` lee una fuente importada.

## El resultado de una escritura remota es desconocido

Si un comando informa de un resultado incierto tras un tiempo de espera o respuesta interrumpida,
revisa el archivo en Google antes de repetirlo. Crear o copiar de nuevo puede duplicar una
operación que sí se completó. La [referencia de comandos](./commands.md) explica los errores;
comparte el código de error sin datos privados, no respuestas del SDK ni contenido sensible.

## Otra herramienta dice que el almacén lo escribió una versión más nueva

Tus documentos de Drive se guardan en su propia cuenta dentro del almacén compartido. Una versión actual de `drive`
los traslada allí la primera vez que abre el almacén. Después, una herramienta WireCat más antigua que usa el mismo
almacén, como `wcat`, se detiene con `the message store was written by a newer version` y pide actualizarla.
Ejecuta `upgrade` para esa herramienta, por ejemplo `wcat upgrade`. Los documentos, etiquetas, notas y referencias
`document:<id>` se conservan; no hay que importar nada de nuevo.

## La actualización del almacén encuentra anotaciones

`drive` conserva la base anterior si la reconstrucción dejaría fuera etiquetas, notas, recuerdos,
hechos o vínculos. Apunta `MESSAGING_STORE` al archivo anterior para seguir usando esas anotaciones.
Usa la misma ruta en las demás herramientas WireCat si deben buscar esos datos. No borres el archivo
anterior ni reinicies su punto de control para saltarte esta protección. Para copiar el contexto, ejecuta `drive personal status --json`: `store.checkpoint` muestra la
base anterior. Sigue [la receta de copia](./recipes.md#keep-notes-when-changing-databases).
`store check` previsualiza recuentos y conflictos sin cambiar archivos. `store import` exige su
fingerprint y solo guarda el punto de control después de confirmar la copia. Conserva el original.
Los proyectos/tareas ausentes necesitan correspondencias explícitas; resuelve primero las diferencias
de contenido, identidades o alias. Una copia interrumpida y sin cambios se reintenta sin duplicar notas.

Si el esquema de origen es anterior a la versión 2, actualiza primero una copia separada; la
transferencia no migra el original. Puedes indicar esa copia si sus hashes coinciden con la caché del
perfil. Los grafos grandes se rechazan sin copia parcial. Detén otros escritores del origen durante
el cambio: esta operación no mantiene sincronizadas dos bases.

Si el error indica que falta una copia, ejecuta `drive personal sync --rescan` para volver
a descargar el árbol seleccionado. Esto no omite la protección de las anotaciones.

## Códigos de error

| Código o mensaje | Qué hacer |
| --- | --- |
| `api.disabled` | El propietario del proyecto OAuth debe habilitar la API solicitada; consulta [configuración de API](#google-api-is-disabled). Volver a iniciar sesión o conceder escritura no la habilita. |
| "could not reach the OS keyring" | El llavero está bloqueado o no se está ejecutando. El acceso sigue funcionando: `drive` lo guarda en un archivo privado y responde `storage: "file"`. Desbloquea el llavero y vuelve a acceder para devolverlo allí. |
| `oauth.not-saved` | El archivo privado de credenciales no se puede leer. Cámbiale el nombre o muévelo, y vuelve a acceder. |

## Comprueba que funciona o pide ayuda

Vuelve a ejecutar el comando que falló y después `drive personal status`. Cuando aparezca el documento que esperabas,
vuelve a [búsqueda](./search.md).

¿Sigues atascado? Comparte el código de error y el comando cuando pidas ayuda. No incluyas JSON del cliente, tokens
ni texto privado de documentos.
