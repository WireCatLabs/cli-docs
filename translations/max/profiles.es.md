---
title: "Perfiles y bots"
---

Mantén una segunda cuenta, un bot o un agente con menos permisos separados de tu propio inicio de sesión. Un perfil es el nombre de un inicio de sesión de `max` en este ordenador: una cuenta MAX personal o un bot, con su propia sesión y su propia configuración.

El nombre lo eliges tú en el primer inicio de sesión —`max personal setup`— y lo repites en cada comando: `max` nunca elige un perfil por sí mismo, ni siquiera si solo hay uno. Para no escribir el nombre cada vez, define `MAX_PROFILE` para la sesión de la terminal.

**En esta página:**

1. Qué perfiles dan
2. Elegir un perfil
3. Cambiar a un bot
4. Ajustes y acceso

## ¿Qué perfiles dan?

| Necesidad | Cómo |
|---|---|
| Dos cuentas MAX en un ordenador | Iniciar sesión una vez por perfil: `max work session start qr` |
| Dar menos permisos al agente | Perfil con sus [permisos](./permissions.md) |
| Mantener al agente en ese perfil | `MAX_PROFILE_LOCK` ([perfiles y sesiones](./sessions.md#профили)) |
| Usar un bot junto a la cuenta personal | Perfil de bot: `max support bot api get-my-info` |
| Ver todos los perfiles locales | `max session list` |

## Elegir un perfil

Coloque el nombre del perfil delante del comando:

```sh
max work config show
```

`max session list` muestra los perfiles locales y sus cuentas; `max work session end` cierra la sesión MAX del perfil `work`.

La entrada en `profiles.work` en el archivo de configuración es válida para este perfil; `defaults` se utiliza cuando no hay ningún valor. Las reglas para los nombres de los perfiles y el orden en el que `max` selecciona un perfil se encuentran en la sección [perfiles en el inicio de sesión y las sesiones de](./sessions.md#профили).

El perfil no es un usuario de sistema operativo independiente: un agente con acceso completo a los archivos puede acceder a otros datos en esta computadora.

## Cambiar a un bot

Coloque `bot` después del nombre del perfil:

```sh
max support bot api get-my-info --json
```

Estos comandos requieren un perfil de bot ya conectado. Su cuenta y sus permisos los determina MAX, no su cuenta personal. [El bot MAX](./bot.md) explica la conexión y los ejemplos.

## Ajustes y acceso

- [Configuración](./configuration.md) explica el archivo, las variables de entorno y las opciones.
- [Permisos](./permissions.md) determinan las acciones de cada perfil.
- [Inicio de sesión, sesiones y perfiles](./sessions.md) explica cómo iniciar sesión en un perfil.
