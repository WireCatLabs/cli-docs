---
title: "Próximas mejoras"
---

<a id="lo-que-funciona-hoy" />
<a id="en-curso" />
<a id="próximamente" />
<a id="más-adelante" />
<a id="what-works-today" />
<a id="in-progress" />
<a id="next" />
<a id="later" />


Mira aquí antes de crear una solución alternativa para algo que `drive` aún no hace: puede que ya esté planeado. El orden es aproximado y puede cambiar. Para sugerir algo, abre una [incidencia en GitHub](https://github.com/WireCatLabs/drive-cli/issues).

## Lo que funciona hoy

- **Una copia local de las carpetas que elijas.** Los Documentos y Hojas de cálculo de Google y los archivos PDF, Word,
  Excel, CSV y Markdown se guardan como texto en tu ordenador, y los escaneos se leen por OCR.
- **Búsqueda y notas.** Busca por palabras o por significado, lee documentos sin conexión y añade etiquetas, notas y
  recuerdos.
- **Cambios en Google.** Lee y edita rangos de Hojas de cálculo de Google, gestiona archivos, descarga archivos
  subidos, exporta documentos como PDF, DOCX, XLSX o CSV, y responde, resuelve y reabre comentarios.
- **Espejos.** Las carpetas locales de Markdown y CSV se mantienen espejadas con Documentos y Hojas de cálculo de
  Google, en ambos sentidos, al ejecutar `mirrors sync` o mientras funciona `mirrors watch`. Mira la
  [guía de espejos](./mirrors.md).
- **Agentes en un navegador o en un teléfono.** El [servidor MCP remoto](./remote.md) los conecta mediante tu túnel
  HTTPS, con un inicio de sesión por código de acceso y los permisos del perfil.

Todos los comandos están en la [referencia](./commands.md).

## Próximamente

- **`mirrors watch` como servicio en segundo plano** que arranque con el ordenador, en lugar de mantener un comando abierto en una terminal.

## Más adelante

- **Copiar conjuntos mayores de etiquetas, notas y recuerdos** entre almacenes.
- **Borrado a través de los espejos**, si lo activas, con un archivo local.

Lo que cambió cada versión publicada está en el [registro de cambios](./changelog.md).
