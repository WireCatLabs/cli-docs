---
title: "Comparado con el archivo de LinkedIn"
---

Elige la forma de llevar tus datos de LinkedIn a tu ordenador que encaja contigo: `lnkd`, que mantiene una copia al
día con la API de LinkedIn, o el archivo que LinkedIn deja descargar a cada miembro, cargado una vez con `wcat`. Los
dos ponen tus contactos y tus mensajes en el mismo almacén local, donde tu agente de IA los encuentra junto a tu correo
y tus chats. La tabla muestra qué da cada uno y qué necesita.

Las marcas de `lnkd` salen de su documentación y su historial de cambios de lnkd 0.1.0, comprobados el 7 de diciembre
de 2026. Las marcas del archivo salen de [carga tus exportaciones](/es/docs/load-exports#linkedin) y de la
[página de ayuda de LinkedIn sobre descargar tus datos](https://www.linkedin.com/help/linkedin/answer/a1339364). Para
esta página no se probó nada en una cuenta real.

**En esta página:**

1. [Funciones](#funciones)
2. [Cuándo encaja mejor el archivo](#cuándo-encaja-mejor-el-archivo)

✅ sí · 🟡 en parte · ❌ no

## Funciones

| Tarea | lnkd | Archivo de LinkedIn con `wcat` |
|---|:-:|:-:|
| Mensajes y contactos en el almacén local | ✅ | ✅ |
| Invitaciones en el almacén local | ✅ | 🟡 solo las que llevan una nota, guardadas como mensajes |
| Tu perfil y las demás tablas de LinkedIn, que se pueden buscar | ✅ | ✅ |
| Los mensajes nuevos y los borrados llegan a la copia sin una descarga nueva | ✅ | ❌ |
| Publicar lo que escribiste | ✅ | ❌ |
| Funciona para miembros de fuera del Espacio Económico Europeo (EEE) y Suiza | ❌ | ✅ |
| Sin app ni token de LinkedIn que crear | ❌ | ✅ |

| | lnkd | Archivo de LinkedIn con `wcat` |
|---|---|---|
| Cómo obtienes los datos | `lnkd personal sync`, otra vez cuando quieras datos recientes | **Download your data** en los ajustes de LinkedIn, y luego `wcat records import` |
| Cuánto tarda | Los datos pueden tardar horas en aparecer después de que permitas el acceso, y luego cada `sync` los lee | LinkedIn envía un enlace por correo, en unos 10 minutos para unos pocos tipos de datos, y en 24 horas como mucho para el archivo completo |
| Qué necesitas | Una app de LinkedIn propia y su token, en el EEE o Suiza | Una cuenta de LinkedIn y `wcat` |

`wcat search all` encuentra los datos en los dos casos. Desde el 20 de diciembre de 2026, LinkedIn deja fuera del
archivo de contactos las direcciones de correo, las empresas y los cargos. Un archivo pedido antes de esa fecha todavía
los tiene.

## Cuándo encaja mejor el archivo

- **Vives fuera del EEE y Suiza.** LinkedIn abre su API solo allí. El archivo funciona en todas partes.
- **Necesitas los datos una vez.** Un archivo, cargado una vez, basta para encontrar conversaciones y contactos
  antiguos.
- **No quieres crear una app de LinkedIn.** El archivo solo necesita tu cuenta de LinkedIn.

Si `lnkd` encaja, empieza por [instalar](./installation.md).
