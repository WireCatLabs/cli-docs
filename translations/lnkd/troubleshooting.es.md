---
title: "Cuando algo falla"
---

Un comando se detuvo con un error, la terminal dice que no encuentra `lnkd` o el agente dice que no puede cambiar
algo. Casi todo se arregla en un paso, y el mensaje de error nombra ese paso.

Ejecuta el comando otra vez con `--json` para ver el código del error, como `configuration_error`. Guarda el código y
el nombre del perfil para una petición de ayuda.

**En esta página:**

1. [Qué pasó](#what-happened)
2. [Cómo arreglarlo](#ways-to-fix-it)
3. [Comprueba que está arreglado](#check-that-it-is-fixed)
4. [Códigos de error](#error-codes)

## Qué pasó

- **La terminal no encuentra `lnkd`.** npm lo puso en una carpeta en la que esta terminal todavía no busca.
- **El comando te pide que nombres un perfil.** Un perfil es un nombre que eliges para una cuenta, y un comando que usa
  una cuenta nunca lo adivina.
- **El archivo de ajustes tiene un error**, u otros usuarios del ordenador pueden leerlo.
- **Se rechaza un cambio.** Los permisos del perfil, o `LNKD_READ_ONLY`, no lo permiten.
- **El servicio rechaza la petición.** Falta el inicio de sesión o ha terminado.

## Cómo arreglarlo

Empieza por la primera fila. `lnkd doctor` no lee ningún llavero ni usa la red, así que puedes ejecutarlo en cualquier
momento.

| Lo que ves | Qué hacer |
| --- | --- |
| No sabes qué está configurado | Ejecuta `lnkd doctor`. Muestra la versión, los perfiles y cada problema que encuentra. |
| No se encuentra `lnkd` | Abre una terminal nueva. Si no basta, comprueba que la carpeta global de npm está en `PATH`. |
| "name a profile" | Pon el perfil primero, como en `lnkd personal config show`, o define `LNKD_PROFILE=personal`. |
| `doctor` muestra `config.issues` | Ejecuta el `config unset` que da cada problema, o corrige `config.json` a mano. |
| `doctor` muestra `files.problems` | Ejecuta cada `chmod` que `doctor` imprime después de "to make it private:". `doctor` nunca cambia por sí mismo los permisos de un archivo. |
| Se rechaza una escritura | Cambia los permisos del perfil, o quita `LNKD_READ_ONLY`. Consulta los [ajustes](./configuration.md#permissions). |
| El error dice que inicies sesión | Ejecuta el comando de inicio de sesión que nombra el error, y luego el comando otra vez. |
| `sync` dice que LinkedIn todavía no ha activado los datos (`snapshot.not-enabled`) | Espera unas horas y ejecuta `sync` otra vez. En nuestra prueba, los datos de una app nueva tardaron de 18 minutos a 7 horas. Conserva el token. |
| `sync` dice que LinkedIn no devolvió ninguna página de la instantánea o ninguna fila (`snapshot.empty`) | Ejecuta `sync` otra vez más tarde. No cambió nada en el almacén. |
| `sync` dice que la instantánea terminó antes de sus páginas (`snapshot.incomplete`) | Ejecuta `sync` otra vez más tarde. No cambió nada en el almacén, y la siguiente sincronización lee la instantánea desde su primera página. |
| `sync` responde `state: "partial"` | Se detuvo antes de su límite de tiempo. Ejecuta el mismo `sync` otra vez y sigue desde donde se detuvo. `status` muestra cuánto lleva. |
| `sync` responde `state: "partial"` con el problema `sync.no-progress` | La ejecución terminó antes de poder leer una página. Ejecuta `sync` otra vez con un `--timeout` más largo. |
| `sync` responde `restarted: true` | LinkedIn rehízo su instantánea desde la última ejecución, así que la ronda empezó de nuevo desde su primera página. No pasa nada malo. Ejecuta `sync` otra vez si sigue en parcial. |
| `sync` vuelve a empezar una y otra vez (`snapshot.restarting`) | LinkedIn cambia la instantánea más rápido de lo que la leen las ejecuciones cortas. Ejecuta un solo `sync` con un `--timeout` largo, como `--timeout 30m`, y sin `--max-pages`. |
| `sync` responde `complete: false` con problemas | El almacén rechazó una parte de la instantánea, o el número de páginas de LinkedIn cambió durante la ronda (`snapshot.unsteady`). El resto se guarda y se puede buscar. Los problemas nombran lo que se rechazó. |
| `sync` dice que el token es de otro miembro (`sync.other-member`) | Ejecuta otra vez `session start` en este perfil con tu propio token. |

## Comprueba que está arreglado

Ejecuta `lnkd doctor` otra vez, y luego el comando que falló. Si los dos funcionan, ya está.

Si sigue fallando, [abre una incidencia](https://github.com/WireCatLabs/linkedin-cli/issues) con el código de error,
el nombre del perfil y lo que ejecutaste. Nunca pegues en ella un token, una contraseña o contenido privado.

## Códigos de error

Con `--json`, un error es un único valor JSON en stderr, con un código para decidir qué hacer. La
[referencia de comandos](./commands.md#exit-codes) recoge cada código con su código de salida.
