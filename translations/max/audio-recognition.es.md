---
title: "Mensajes de voz: reconocimiento de voz"
---

Lee como texto los mensajes de voz de MAX, tú mismo o mediante tu agente de IA, sin enviar la grabación fuera del ordenador. El modelo de voz es un archivo que convierte audio en texto: se descarga una vez, después funciona sin internet y no consume límites de una API externa.

Elige un modelo adecuado al idioma de la grabación, descárgalo y convierte en texto un mensaje de voz o todos los de una lista de mensajes. `max` guarda la transcripción terminada para no volver a procesar la misma grabación.

**En esta página:**

1. Qué puedes hacer
2. Inicio rápido
3. Elegir un modelo
4. Varios mensajes
5. Formatos y límites
6. Calidad

## Qué puedes hacer

| Tarea | Comando |
| --- | --- |
| Ver modelos, tamaños y descargas | `max personal models list kind:audio` |
| Descargar un modelo | `max personal models download <модель>` |
| Transcribir una nota de voz | `max personal messages transcribe <чат> <сообщение>` |
| Transcribir notas de la lista mostrada | `--transcribe` en `messages list` e `inbox` |
| Elegir el modelo para siguientes ejecuciones | `max config set --defaults transcribe_model <модель>` |

## Inicio rápido

```sh
max personal models list kind:audio --json
max personal models download gigaam-v3
max personal messages transcribe "Учебная группа" 204 --json
```

`max` obtiene el audio de MAX, cierra la conexión y después ejecuta el modelo. No lo descarga automáticamente al leer un chat: ejecuta antes `models download`. Reutiliza los archivos descargados y comprueba su suma de verificación al instalarlos.

## Elegir un modelo

| Modelo | Uso |
| --- | --- |
| `gigaam-v3` | Voz en ruso; predeterminado |
| `gigaam-v3-ctc` | Otra variante rusa; el texto y su formato pueden variar |
| `parakeet-v3` | Varios idiomas, incluidos español, inglés y ruso; necesita más disco y memoria |

`models list kind:audio` muestra el tamaño exacto y las descargas. Elige un modelo que conozca el idioma de la grabación. Para una ejecución:

```sh
max personal models download parakeet-v3
max personal messages transcribe "Учебная группа" 204 --model parakeet-v3 --json
```

Para todas las ejecuciones siguientes:

```sh
max config set --defaults transcribe_model parakeet-v3
```

`models.ocr` para imágenes no afecta a la voz.

## Varios mensajes

```sh
max personal messages list "Учебная группа" --limit 20 --transcribe --json
max personal inbox --transcribe --json
```

`--transcribe` solo procesa las notas sin texto de la lista mostrada, no todo el historial. Descarga el audio, cierra la conexión y ejecuta el modelo. `--model` elige otro para una ejecución.

El texto se guarda bajo tu cuenta en el archivo local común. Lo ven las vistas de mensajes, la bandeja de entrada, el resumen y el servidor MCP. Si ese mensaje ya se transcribió con el mismo modelo, `max` puede devolver el texto guardado. En JSON aparece en `transcript`. Las notas no reconocidas y el motivo aparecen en `missing`.

## Formatos y límites

Se transcriben mensajes que MAX identifica como `kind: voice`. Un MP3 o WAV enviado como documento no se transcribe por esta vía, ni se extrae la voz de vídeos. El agente necesita otra herramienta: extraer el audio, convertirlo y ejecutar un modelo de voz adecuado.

La transcripción local admite una grabación Ogg Opus completa, mono o estéreo, sin un límite de duración independiente. Las grabaciones largas requieren más memoria y tiempo de procesamiento.

Los modelos comparten carpeta para MAX y Telegram; `WIRECAT_STATE_DIR` cambia su ubicación. Necesitan disco para guardarse, y memoria y CPU para transcribir. La velocidad depende de la duración, el modelo y el ordenador.

## Calidad

Influyen el idioma, ruido, voces simultáneas, micrófono, ritmo, nombres y términos poco comunes. Un modelo mayor no siempre es mejor para un idioma concreto. Contrasta cifras, nombres y acuerdos importantes con el audio: guardar texto no demuestra que cada palabra sea correcta.

El agente puede leer la transcripción y detectar errores. Para contrastarla con el audio necesita la grabación y herramientas propias para escucharla o reconocerla; depende del agente.

El texto de documentos e imágenes se explica en [adjuntos](./attachments.md). Para conectar un modelo externo por API, consulta [modelos externos](./external-models.md).
