---
title: "Solución de problemas"
---

Empieza por el síntoma, haz la comprobación y vuelve a ejecutar el comando. Guarda el código de error y el nombre del
perfil para una solicitud de soporte.

| Síntoma | Qué hacer |
| --- | --- |
| No sabes qué está configurado | Ejecuta `files doctor`. No lee ningún llavero y no usa la red. |
| No se encuentra `files` | Abre un terminal nuevo y comprueba que la carpeta global de npm está en `PATH`. |
| "name a profile" | Pon el perfil primero, como en `files personal config show`, o define `FILES_PROFILE`. |
| El archivo de ajustes no se lee | `doctor` lista cada problema del archivo en `config.issues`. Ejecuta el `config unset` que indica cada uno, o arregla el archivo a mano. |
| `doctor` muestra `files.problems` | Otros usuarios del ordenador pueden leer `config.json` o entrar en su carpeta. Ejecuta cada `chmod` que `doctor` imprime después de "to make it private:". `doctor` nunca cambia por sí mismo los permisos de un archivo. |
| `doctor` muestra `problems` y sale con 1 | Falta una carpeta de notas, se solapa con otra o no tiene ID de carpeta. Ejecuta el comando que `doctor` imprime tras cada problema, como `files folders update <id> <new path>` para una carpeta que se movió. |
| Se rechaza una escritura | Lo impiden los permisos del perfil o `FILES_READ_ONLY`. Consulta los [ajustes](./configuration.md#permissions). |

Nunca pegues un token, una contraseña ni contenido privado en una solicitud de soporte.
