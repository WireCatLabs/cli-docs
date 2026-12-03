---
title: "Cuando algo falla"
---

Un comando se detuvo con un error, la terminal dice que no encuentra `gthb` o el agente dice que no puede cambiar
algo. Casi siempre se arregla en un paso, y el mensaje de error lo nombra.

Ejecuta el comando otra vez con `--json` para ver el código del error, como `configuration_error`. Guarda el código y
el nombre del perfil para una petición de ayuda.

**En esta página:**

1. [Qué pasó](#what-happened)
2. [Cómo arreglarlo](#ways-to-fix-it)
3. [Comprueba que está arreglado](#check-that-it-is-fixed)
4. [Códigos de error](#error-codes)

## Qué pasó

- **La terminal no encuentra `gthb`.** npm lo puso en una carpeta que esta terminal todavía no busca.
- **El comando te pide nombrar un perfil.** Un perfil es un nombre que eliges para una cuenta, y un comando que usa una
  cuenta nunca lo adivina.
- **El archivo de ajustes tiene un error**, o otros usuarios del ordenador pueden leerlo.
- **Se rechaza un cambio.** Los permisos del perfil, o `GTHB_READ_ONLY`, no lo permiten.
- **El servicio rechaza la petición.** Falta el inicio de sesión o ha caducado.

## Cómo arreglarlo

Empieza por la primera fila. `gthb doctor` no lee el llavero ni usa la red, así que puedes ejecutarlo cuando quieras.

| Lo que ves | Qué hacer |
| --- | --- |
| No sabes qué está configurado | Ejecuta `gthb doctor`. Muestra la versión, los perfiles y cada problema que encuentra. |
| No se encuentra `gthb` | Abre una terminal nueva. Si no basta, comprueba que la carpeta global de npm está en `PATH`. |
| "name a profile" | Pon el perfil primero, como en `gthb personal config show`, o define `GTHB_PROFILE=personal`. |
| `doctor` muestra `config.issues` | Ejecuta el `config unset` que da cada problema, o corrige `config.json` a mano. |
| `doctor` muestra `files.problems` | Ejecuta cada `chmod` que `doctor` imprime después de "to make it private:". `doctor` nunca cambia por sí mismo los permisos de un archivo. |
| Se rechaza una escritura | Cambia los permisos del perfil o quita `GTHB_READ_ONLY`. Consulta los [ajustes](./configuration.md#permissions). |
| El error pide iniciar sesión | Ejecuta el comando de inicio de sesión que nombra el error y luego tu comando otra vez. |

## Comprueba que está arreglado

Ejecuta otra vez `gthb doctor` y luego el comando que falló. Si los dos funcionan, ya está.

Si sigue fallando, [abre una incidencia](https://github.com/WireCatLabs/github-cli/issues) con el código de error, el
nombre del perfil y lo que ejecutaste. Nunca pegues ahí un token, una contraseña o contenido privado.

## Códigos de error

Con `--json`, un error es un único valor JSON en stderr, con un código para decidir qué hacer. La
[referencia de comandos](./commands.md#exit-codes) recoge cada código con su código de salida.
