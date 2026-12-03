---
title: "Instalar"
---

Deja `gthb` funcionando en tu ordenador en pocos minutos, para ti y para cada agente que trabaje en él. Se instala una
vez por ordenador, y una comprobación te dice que funciona.

Necesitas Node.js 22.16 o un 22.x posterior, o 24 o posterior. Node 23 no es compatible.

```sh
npm install -g @wirecat/github-cli
gthb --version
gthb doctor
```

`doctor` no usa la red ni abre el llavero. Muestra la versión, dónde están los ajustes, qué perfiles existen y si
otros usuarios del ordenador pueden leer los ajustes.

Los comandos que usan una cuenta empiezan por un perfil, un nombre que eliges para esa cuenta, como `personal`.
Siguiente paso: [úsalo](./usage.md).
