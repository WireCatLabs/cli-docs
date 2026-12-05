---
title: "Cuando algo falla"
---

Haz que vuelvan a llegar tus llamadas a partir del mensaje que muestra `pbx`. Las horas desplazadas, una base de
datos que rechaza al usuario y una llamada sin grabación tienen cada una su propio mensaje y su propio arreglo.

Busca tu síntoma en la tabla, haz la comprobación que indica y repite el comando. Si sigue fallando, ya tienes el
código de error y el nombre del perfil para una consulta de soporte. Un perfil es el nombre que das a la conexión con
la centralita. Tu agente puede hacer lo mismo: cada error nombra su motivo, como `db.refused`, así que sabe qué pasó.

`pbx doctor` muestra qué está configurado sin la red ni el llavero, y `pbx office session status --check` comprueba
la conexión con los registros de llamadas.

**En esta página:**

1. [Síntomas y qué hacer](#symptoms-and-what-to-do)
2. [Pedir ayuda](#asking-for-help)

## Síntomas y qué hacer

| Síntoma | Qué hacer |
| --- | --- |
| No sabes qué está configurado | Ejecuta `pbx doctor`. No lee el llavero (donde el sistema guarda las contraseñas) ni usa la red. |
| No se encuentra `pbx` | Abre una terminal nueva. Comprueba que la carpeta global de npm está en el `PATH`, la lista de carpetas donde el sistema busca programas. |
| `pbx` ejecuta otro programa | Otra herramienta usa ese nombre. Escribe `wcat-pbx`. |
| «name a profile» | Pon el perfil primero, como en `pbx office meetings list`, o define `PBX_PROFILE`. |
| `source.not-configured` | Un perfil que nunca se conectó lo dice: haz la conexión en WireCat Desktop, o define su fuente como muestra [conectar desde la terminal](./installation.md#connect-from-the-terminal). Si no, el mensaje nombra el ajuste que falta y el `config set` que lo rellena. |
| `cdr.unknown-columns` | Master.csv tiene un número de columnas que el módulo `cdr_csv` nunca escribe. Nombra las columnas en `cdr_csv_columns`. |
| Las horas están desplazadas varias horas | Pon en `cdr_timezone` la zona horaria de la centralita. Si `cdr.conf` tiene `usegmtime=yes`, pon `UTC`. Luego vuelve a ejecutar `meetings sync --since-time`: los registros se actualizan, no se duplican. |
| «N call records could not be read» | Esas filas no tienen hora de inicio. El resto de llamadas se importó. |
| `db.refused` | La base de datos rechazó el usuario o la contraseña. Vuelve a ejecutar `session start`. |
| `db.no-table`, `db.no-select` | Define `db_table` o da al usuario el permiso `SELECT` sobre la tabla. |
| `network.failed` de la base de datos | El servidor de la base de datos no es accesible desde este ordenador. Llega a él por el acceso SSH de la centralita, como muestra [una base de datos detrás del SSH de la centralita](./installation.md#a-database-behind-the-phone-systems-ssh). |
| `sftp.host-key-missing` | La clave del servidor SFTP o SSH aún no está fijada. Compara la huella de la clave del mensaje con la salida de `ssh-keygen -lf` en el servidor. Luego ejecuta el `config set` que nombra el mensaje. |
| «this profile needs 2 passwords» | Escribe cada contraseña cuando se pida. O pásalas una por línea, en el orden que da el mensaje. |
| `transcription.no-key` | El perfil transcribe con un servicio y no hay clave guardada para su dirección. Ejecuta el `wcat models ai keys set <address>` que indica el mensaje, pasa la clave propia de OpenAI en `OPENAI_API_KEY`, o ejecuta `config set transcribe_engine local`. |
| Una llamada no tiene grabación | Revisa `recordings_path` y luego `recordings_pattern`. Un archivo modificado en los últimos dos minutos se deja para la siguiente sincronización. |
| `model.not-downloaded` | Ejecuta `pbx models download gigaam-v3`, o descarga el modelo que nombra el mensaje. |
| Una llamada WAV, GSM o M4A no se transcribe | Instala `ffmpeg`, un programa para trabajar con audio. |
| Una grabación aparece como demasiado larga | Una grabación de más de una hora no se transcribe. Tampoco un archivo MP3, Ogg o FLAC de más de 640 MB. |
| `search meetings --model` o `meetings embed` dice que falta el modelo | Ejecuta `pbx models download embeddinggemma`, o descarga el modelo que nombraste. |
| El archivo de ajustes no se lee | `doctor` lista cada problema del archivo en `config.issues`. Ejecuta el `config unset` que indica cada uno. |

## Pedir ayuda

Guarda el código de error y el nombre del perfil. `pbx doctor reports create` escribe un informe del problema en un
archivo y dice adónde enviarlo. Pregunta en [Discord](https://discord.gg/DebENqbRrJ) o abre una incidencia en el
[repositorio de asterisk-cli](https://github.com/WireCatLabs/asterisk-cli/issues).

Nunca pegues una contraseña, una grabación o una transcripción en una consulta de soporte.
