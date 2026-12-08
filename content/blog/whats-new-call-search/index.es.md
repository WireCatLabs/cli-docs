---
title: "Encuentra una llamada por su título, un participante o un empleado, y recibe las reuniones de Attio con transcripción"
description: "Beeline encuentra una llamada por su título y el nombre de un participante, y Bitrix24 busca en el portal las llamadas de cualquier empleado por fecha y duración y copia solo la que eliges. Las reuniones de Attio llegan con su transcripción y se ven en la negociación, y Asterisk ahora sigue el ajuste compartido de transcripción."
seoTitle: Busca llamadas por título o participante en Bitrix24 y más
seoDescription: Beeline encuentra una llamada por título o participante, Bitrix24 busca las llamadas de cualquier empleado y las reuniones de Attio llegan con su transcripción.
date: 2026-12-12
tags: [release-notes, search]
cover: ./cover.jpg
coverAlt: "Calls find. Sobre papel lila claro, una terminal con comandos para buscar llamadas, y un gato de tinta con delantal azul que cuelga del borde de abajo"
author: viacheslav-ptsarev
draft: false
---

Ahora puedes encontrar una llamada aunque no recuerdes de qué se habló en ella. En Beeline se encuentra por su título y por el nombre de un participante, en Bitrix24 puedes repasar las llamadas de un empleado en el portal en los días que necesitas y copiar solo una, y las reuniones de Attio llegan con su transcripción y van a la negociación. Tu agente usa los mismos comandos, así que también puedes pedirle "encuentra la llamada con el cliente sobre la entrega de la semana pasada".

El 4 de diciembre escribí sobre las reglas para grabaciones y el ajuste compartido de transcripción. Pero antes de cualquier regla, la llamada hay que encontrarla y copiarla a tu ordenador. Parte de esto ya salió en el tema Releases de Telegram, aquí va con más detalle y con comandos.

## Beeline: por título y por participante

Antes `search meetings` miraba solo las palabras de la transcripción. Ahora mira también el título de la llamada y los nombres de los participantes, y cambia una errata por la forma más cercana que aparece en tus llamadas.

```sh
beeline work search meetings "entrega"
```

Primero van los resultados de la transcripción, luego los del título y los nombres. Dentro de cada grupo, una palabra entera va antes que el comienzo de una palabra, y el comienzo antes que un trozo de 3 letras o más en medio. Si quieres solo palabras enteras, está `exact:`. Una consulta con `OR`, `-palabra` o `from:` sigue buscando solo en el texto de la transcripción, como antes.

Una llamada se encuentra por un nombre solo si el participante está vinculado a una persona en WireCat, un número de teléfono suelto no se encuentra por nombre.

`search meetings` busca en las llamadas ya copiadas a tu ordenador y no necesita red. Si una llamada aún no está, `meetings sync --query` pregunta a Beeline y copia solo lo que coincide con la consulta, por ejemplo las llamadas de unos días concretos

```sh
beeline work meetings sync --query 'started_at:[2026-11-20 TO 2026-11-25]'
```

Esta consulta es sobre la llamada en sí (fecha, duración, título), no sobre las palabras dichas. El texto llega después de `meetings transcribe`, y entonces la llamada también se encuentra por sus palabras.

## Bitrix24: llamadas del portal por empleado y fecha

Una sincronización normal copia solo tus llamadas o las de las personas que elegiste en los ajustes. Pero a veces necesitas la llamada de un compañero, y copiar las de todo el departamento por una sola es demasiado. Ahora puedes encontrar esa llamada directamente en el portal

```sh
b24 work users list
b24 work meetings list --backend server 'manager:10365 started_at:[2026-11-20 TO 2026-11-25] duration_ms>20000'
b24 work meetings sync --meeting 85746065432
```

El primer comando muestra los empleados con sus ids. El segundo encuentra en el portal las llamadas del empleado 10365 en esos días que duran más de 20 segundos, y no guarda nada. Cada fila tiene un `provider_id`, el id de la llamada en Bitrix24 (CALL_ID), y el tercer comando copia solo esa llamada.

`manager:` de momento acepta solo un id, no se puede buscar por el nombre del empleado. El portal devuelve primero las llamadas más nuevas y no más de unas pocas páginas por búsqueda, así que si la respuesta dice que la lista puede estar incompleta, acota las fechas. Todavía no hay un filtro de "solo con grabación".

El portal muestra solo lo que puede ver el usuario del webhook. Hace falta el permiso `telephony`, y el empleado que creó el webhook necesita el derecho de ver las estadísticas de llamadas. Si solo puede ver sus propias llamadas, solo encontrará las suyas. La búsqueda no necesita el permiso `api`. Buscar y copiar solo leen - WireCat no hace llamadas ni toca tus líneas. La grabación de una llamada se queda en el portal hasta que actives la descarga (`download_recordings`).

Las mismas versiones ponen además el nombre del empleado en la llamada, y el título ahora dice Incoming call u Outgoing call en vez del número del cliente, así el número no va al modelo con cada prompt. Las llamadas que copiaste antes conservan el título viejo hasta `meetings sync --rescan`. En una grabación estéreo los canales se llaman Manager y Client. Es una suposición según quién habló primero, y desde la 0.36.3 una grabación que empieza a mitad de la conversación se queda con Channel 1 y Channel 2, para que los roles no se inviertan.

## Attio: reuniones con lo que se dijo en ellas

Si el grabador integrado de Attio graba tus reuniones (entra en Zoom, Google Meet y Microsoft Teams), WireCat copia esas reuniones junto con lo que se dijo en ellas. Una reunión va a las personas y empresas que participaron y a sus negociaciones. `deals show` lista las reuniones de una negociación, y `search all` encuentra una negociación por una palabra dicha en una llamada. Esto salió ya a finales de noviembre, pero no escribí sobre ello por separado.

Es un solo ajuste. Cambia el id del ejemplo por el id de tu espacio de trabajo que da `attio work session status --check --json`

```sh
attio work config set crm.attio:0f3c1a2b-0000-4000-8000-000000000000.activities on
attio work sync
```

Solo tú puedes activarlo. Si lo intenta un agente, se le deniega. El token de Attio necesita además los permisos `meeting:read` y `call_recording:read`. Sin `meeting:read` no se copia ninguna reunión, y todo lo demás se copia como siempre. El mismo ajuste copia las notas y tareas de negociaciones, personas y empresas, que necesitan `note:read` y `task:read`.

La grabación de llamadas en Attio viene con el plan Pro o superior. La transcripción llega solo para una llamada cuya grabación ya está lista, y de una llamada larga se quedan los primeros 20.000 caracteres, unos 20 minutos de conversación. La API de reuniones de Attio sigue en beta, así que algo aún puede cambiar por su parte.

## Asterisk: el ajuste compartido de transcripción

El 4 de diciembre Zoom, Beeline y Bitrix24 usaban el ajuste compartido de transcripción (`wcat models speech`), y Asterisk transcribía como decía su perfil. Ese mismo día salió Asterisk 0.17.0, y ahora también sigue el ajuste compartido. Un valor puesto en el propio perfil sigue mandando, y solo tú puedes cambiar estos ajustes.

Cuando una llamada no se transcribe, el error ahora dice con qué se transcribió y qué comando lo arregla. Y si se rechaza la clave, la cuenta del servicio se queda sin saldo o el servicio no responde, la transcripción se para en esa llamada en vez de fallar en todas las siguientes una por una. Desde la 0.17.1 `meetings transcribe --offline` se niega a enviar audio a un servicio, aunque el perfil esté configurado con uno.

## Cómo conseguirlo

En WireCat Desktop pulsa **Actualizar todo** en la página de herramientas. En una terminal cada herramienta tiene su propio comando

```sh
beeline upgrade
b24 upgrade
attio upgrade
pbx upgrade
```

| Herramienta | Qué hay de nuevo | Versión |
| --- | --- | --- |
| Beeline | búsqueda por título y participante | 0.10.0 |
| Bitrix24 | búsqueda de llamadas en el portal, nombre del empleado, Manager y Client | 0.36.2 |
| Bitrix24 | Channel 1 y Channel 2 para una grabación que empieza a mitad de la conversación | 0.36.3 |
| Attio | reuniones con transcripción | 0.8.0 |
| Asterisk | ajuste compartido de transcripción | 0.17.0 |

Más detalles en la documentación de [Attio](https://github.com/WireCatLabs/attio-cli/blob/main/docs/usage.md) y de [las llamadas de Bitrix24](https://github.com/WireCatLabs/bitrix24-cli/blob/main/docs/calls.md) y en los CHANGELOG de [Beeline](https://github.com/WireCatLabs/beeline-cli/blob/main/CHANGELOG.md), [Bitrix24](https://github.com/WireCatLabs/bitrix24-cli/blob/main/CHANGELOG.md), [Attio](https://github.com/WireCatLabs/attio-cli/blob/main/CHANGELOG.md) y [Asterisk](https://github.com/WireCatLabs/asterisk-cli/blob/main/CHANGELOG.md) (en inglés).

Si buscas llamadas de otra forma y te falta algo, por ejemplo buscar por el nombre de un empleado en Bitrix24, cuéntamelo en [Discord](https://discord.gg/DebENqbRrJ).
