---
title: "323 worktrees y un disco lleno: los agentes no recogen lo suyo"
description: "WireCat lo escriben muchos agentes a la vez, cada tarea tiene su propio git worktree y ningún agente borra el suyo. El 1 de diciembre ocupaban unos 130 GB, /home llegó al 100% y las versiones se pararon. Qué ayudó, qué no y qué se saca de esto."
seoTitle: "323 worktrees de git de agentes de IA: el disco se llenó"
seoDescription: Muchos agentes escriben WireCat, cada tarea en su git worktree, y ninguno lo borra. Llegaron a 130 GB, /home al 100% y las versiones se pararon. Qué ayudó.
date: 2026-12-16
tags: [ai-agents, cli]
cover: ./cover.jpg
coverAlt: "Worktrees 323, 130 GB, /home al 100%. Una tarjeta oscura con una tabla, Worktrees en un disco, y un gato de tinta con delantal azul que barre tres cajas con una escoba"
author: viacheslav-ptsarev
draft: false
---

El 1 de diciembre la partición /home de mi ordenador llegó al 100%, y las versiones de WireCat se pararon. La mayor parte del espacio la ocupaban 323 git worktrees que los agentes crearon para sus tareas y nunca borraron. Unos 130 GB. En este post:

- por qué limpiar las cachés no sirvió,
- por qué un script solo podía borrar 35 worktrees de 323,
- qué se saca de esto, y por qué un disco más grande no ayuda aquí.

## De dónde salen 323 copias del mismo código

WireCat lo escriben agentes, muchos a la vez. Para que no se estorben, cada tarea tiene su propio git worktree. Es una copia aparte del repositorio en su propia carpeta, con su rama y su node_modules, y en las apps con Tauri también una carpeta de compilación de Rust de 5-12 GB.

El esquema en sí está bien, los agentes no tocan los archivos de otros ni les cambian la rama. El problema está al final de la tarea. El PR se fusiona, el agente escribe su informe y termina, y la carpeta se queda ahí. Ningún agente borra nunca su worktree.

Los agentes tienen una regla - con menos de 2 GB libres, no se compila nada. Es una buena regla, pero esta vez saltó para todos a la vez, y las versiones simplemente se pararon.

Conté los worktrees en todos mis proyectos. Había 323, unos 130 GB.

## Limpié las cachés y quedó menos espacio

Primero vacié las cachés de los gestores de paquetes (npm, pnpm, bun, etc.). Es lo más seguro de borrar, todo se descarga otra vez en la siguiente instalación.

Antes de la limpieza había 3.0 GB libres. Después, 0.98 GB. O sea, yo borraba y acabé con menos espacio que al empezar. Mientras la limpieza corría, otras sesiones de agentes seguían trabajando y en pocos minutos lo llenaron todo de nuevo, y un poco más.

Aquí las cachés casi nunca ayudan. El 19 de noviembre limpiarlas liberó menos de 1 GB. Cuando cada worktree arrastra su propio node_modules, las cachés son calderilla.

## 35 se pueden borrar, 286 no

Luego revisé los worktrees. Un script solo puede borrar sin riesgo los que tienen la rama ya en main o fusionada con un PR, sin archivos sin commit ni commits sin subir, y que nadie ha tocado en más de un día. Además, dentro no puede haber ningún proceso en marcha. El script los borra con un `git worktree remove` normal, sin `--force`, y deja las ramas.

Salieron 35, 18 GB.

Otros 286, 114 GB, tienen archivos sin commit o commits que no están en ningún remote. Puede ser una tarea a medias o basura de un experimento, desde fuera no se ve. Y cada uno lo decido yo, no un script. Si borras un worktree así con `--force`, los archivos sin commit se pierden para siempre, no están en ninguna rama.

O sea, 130 GB ocupados, y se podían liberar sin riesgo 18.

## Qué se puede borrar en los que se quedan

Los worktrees que hay que conservar siguen teniendo node_modules, carpetas de compilación, el target de Rust y cosas así. Todo eso se reconstruye con el siguiente install o build, y en esas carpetas no vive código.

Ya lo había mirado antes, el 24 de noviembre. Aquella vez estas carpetas sumaban 40 GB en 142 worktrees de este tipo.

Es un truco útil, pero trata el síntoma. Cada día aparecen worktrees nuevos, cada uno con su node_modules.

## Lo que saqué de esto

- **Un agente borra su propio worktree al final de la tarea.** No la siguiente limpieza ni yo, sino el agente que lo creó, mientras todavía sabe qué hay dentro y si se fusionó.
- **Una copia de la base de datos para tests no debería pesar 500 MB.** Los agentes también copian la base de datos para los tests. No hace falta una copia completa, bastan 70 MB de la base de datos en sí y enlaces al resto.
- **Un disco más grande no resuelve nada.** A este ritmo se llena igual, solo un poco más tarde.

Ahora además tengo una skill de agente para limpiar el disco. Muestra qué se puede borrar sin riesgo y cuántos GB son, y qué retiene cada worktree que queda. Solo borra después de que yo diga que sí, incluso lo seguro. Y nunca borra por su cuenta un worktree con trabajo sin commit, solo los lista, y decido yo. O sea, la limpieza de lo que dejan los agentes también se la di a un agente, pero con un botón.

## Lo que no medí

- Cuántos worktrees hacen falta de verdad. 286 tienen trabajo sin commit, pero cuánto de eso importa y cuánto es basura no lo he revisado uno por uno todavía.
- Cuánto espacio ocuparán los worktrees dentro de un mes si los agentes empiezan a borrar los suyos. Lo del disco más grande es mi opinión, no una medición.
- 35 y 286 no suman 323. Mis notas no dicen qué pasa con los otros dos, así que no los cuento ni en un lado ni en otro.
- Cuánto espacio ahorran en total las copias de 70 MB. 70 y 500 MB es el tamaño de una copia, no una medición sobre todos los agentes.

No hay una página pública con estas cifras, es mi disco y son mis scripts. Si tú también tienes muchos agentes en worktrees y te salen otras cifras, u otra forma de limpiar lo que dejan, escríbeme, me interesa de verdad.
