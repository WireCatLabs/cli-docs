---
title: "Un contacto de Telegram, un remitente de correo y un cliente del CRM ahora son una sola persona"
description: "WireCat une por sí solo a las personas con el mismo nombre y apellido, aunque el nombre esté abreviado, en otro alfabeto o en otro orden. Cómo ver esa unión, cómo deshacerla y qué nunca se une."
seoTitle: Contactos de Telegram, correo y CRM unidos en una persona
seoDescription: WireCat une a las personas con el mismo nombre y apellido, aunque esté abreviado, en otro alfabeto o en otro orden. Cómo ver esa unión y cómo deshacerla.
date: 2026-12-06
tags: [release-notes, ai-agents]
cover: ./cover.jpg
coverAlt: "People 3 → 1. Sobre papel lila claro, una terminal con contactos unidos en una persona, y un gato de tinta con delantal azul que la señala con un lápiz"
author: viacheslav-ptsarev
draft: false
---

Si Kate Morgan te escribe por Telegram, te manda correos como Katherine Morgan y está en Bitrix24 como Morgan Katherine, tu agente ahora ve a una persona, no a tres. Pregúntale qué escribió esta semana y encontrará el chat y los correos, con su negociación al lado. WireCat une por sí solo a las personas con el mismo nombre y apellido, y si las unió por error, `wcat people show` lo dice y un comando lo deja todo como estaba.

## Por qué antes había 3 Kates

Cada mensajero, buzón y CRM guarda su propia ficha de una persona. WireCat las unía por sí mismo solo cuando coincidía una dirección de correo o un teléfono. Un mismo nombre sin teléfono ni dirección en común casi no servía de nada, como mucho una propuesta en `wcat people review` que te esperaba. Y Kate y Katherine contaban como nombres distintos, así que la Kate de Telegram y la Katherine del correo vivían por separado.

Vi cuánto molesta esto en un benchmark de memoria con datos sintéticos. Ahí Mem0 respondió preguntas que wcat no acertó, y una de las causas eran justo personas partidas en dos. De las 53 personas cuyo nombre estaba tanto en Telegram como en el correo, wcat tenía 52 como dos personas distintas (la 53 era el propio dueño de los datos, que ya era una sola). En una de las preguntas perdidas, el correo con la respuesta pertenecía solo a la mitad de correo de la persona, y el agente simplemente no lo vio.

Hace un mes escribí en un chat que una fusión por error es peor que un duplicado, porque el agente empieza a atribuirle a alguien palabras de otro. Después de esta prueba decidí lo contrario. Una unión que no se hace no es mejor, solo que no se ve. El agente ve la mitad de la conversación y responde con seguridad, pero a medias. Una unión por error al menos se ve, y se puede deshacer.

Con los mismos datos sintéticos, la nueva regla unió a las 52 personas en una pasada (y 132 de 132 en un conjunto 10 veces más grande), sin uniones de más. Pero en estos conjuntos no hay ningún tocayo, así que estas cifras no dicen nada sobre ellos.

## Qué se une y qué no

Se unen las personas con el mismo nombre y apellido, en una fuente o en varias, por ejemplo un contacto de Telegram y un remitente de correo, o dos contactos del CRM. No importa el orden del nombre y el apellido, ni si están en cirílico o en alfabeto latino (Аня Рябова es Anna Ryabova). Las formas cortas cuentan como las completas, Kate como Katherine, Bob como Robert.

Los tocayos también se unen. Si tienes dos Robert Hill distintos, primero se convierten en una sola persona y los separas a mano. Lo hice así a propósito, y por eso una unión por nombre lleva una marca y se puede deshacer.

Quedan aparte

- un nombre de pila solo, un simple Bob no se une con nadie por el nombre
- una forma corta que sirve para dos nombres, como las rusas Саша (Александр o Александра) y Женя
- un nombre con segundo nombre o patronímico, Katherine Anne Morgan no se une con Katherine Morgan, porque cuenta cada palabra
- los bots, los boletines y las empresas que WireCat ya reconoció como programa o como empresa
- tú
- un par que ya rechazaste o separaste

Una unión deshecha no vuelve sola. Ojo con los segundos nombres si usas Bitrix24, que da el nombre del contacto con el patronímico cuando el campo está relleno.

## Cómo ver una unión y deshacerla

`wcat people show` muestra a una persona con todas sus cuentas y marca en una línea aparte las que se le unieron solo por el nombre. Así se ve para Kate de Telegram y del correo, con datos inventados

```text
$ wcat people show telegram:"Kate Morgan"
person:41 Katherine Morgan
  telegram:5820193377  Kate Morgan
  email:katherine.morgan@example.com  Katherine Morgan
  merged: merge:41-57 (person:57) by rule via same-name, 2026-12-06
  joined by name only: person:57 may be someone else — undo: wcat people unmerge merge:41-57
```

Cuando un nombre tiene 3 fichas o más, la marca añade "one of several people with this name", aunque sea la misma persona desde tres fuentes. Solo significa que el nombre apareció más de 2 veces, no que la unión esté mal.

Si son dos personas distintas, copia el comando de la última línea

```sh
wcat people unmerge merge:41-57
```

Si la deshaces tú, se aplica al momento, y ese par nunca vuelve a unirse por el nombre. Eso sí, lánzalo en una terminal normal. En una terminal donde trabaja un agente (Claude Code, Codex) el comando cuenta como si lo lanzara el agente, y entonces necesita `--as-owner`. Cuando es un agente quien pide deshacer una unión, la petición te espera en `wcat people review`. El agente nunca la deshace por su cuenta.

La skill de wcat le dice al agente claramente que, si los registros bajo un nombre parecen de dos personas distintas, te lo diga a ti y no deshaga nada. `wcat context` también muestra la marca del nombre, al principio de la respuesta, junto a las cuentas de la persona.

Todavía no hay una lista de todas las uniones por nombre, se ven persona por persona. Si tienes muchos tocayos, yo después de actualizar revisaría los nombres más comunes en `wcat people list` y abriría cada uno con `wcat people show`.

## Cómo conseguirlo

Necesitas wcat 3.10.16 o más nuevo. En WireCat Desktop pulsa **Actualizar todo** en la página de herramientas, en una terminal es `wcat upgrade`.

El primer `wcat sync` después de actualizar une todos los pares que encajan y que ya tienes en el almacén. Quien une es wcat, la sincronización de un mensajero o de un CRM no une a nadie por el nombre, así que después hace falta un `wcat sync`. Si no quieres esperar, lanza tú la comprobación

```sh
wcat people scan
```

Te dice cuántas uniones hizo, cuántas coincidencias nuevas te esperan y cuántas dejó aparte. Cómo decide WireCat quién es quién está en la página [Personas](/es/docs/people), y los detalles por versión en el [CHANGELOG de wcat](https://github.com/WireCatLabs/wirecat/blob/main/CHANGELOG.md) y el [CHANGELOG de cli-core](https://github.com/WireCatLabs/cli-core/blob/main/CHANGELOG.md) (en inglés). La medición con datos sintéticos está [en GitHub](https://github.com/WireCatLabs/cli-testing/blob/main/performance/memory/people-across-sources/README.md).

Si algo se te unió mal, cuéntame en [Discord](https://discord.gg/DebENqbRrJ) qué se unió (no hace falta poner los nombres). Con esos ejemplos corregiré la regla.
