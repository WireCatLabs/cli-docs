---
title: "Instalar"
---

Pon `lnkd` en marcha en tu ordenador en unos minutos, para ti y para cada agente que se ejecuta en él. Lo instalas
una vez por ordenador, y una comprobación te dice que funciona.

Necesitas Node.js 22.16 o un 22.x posterior, o 24 o posterior. Node 23 no es compatible.

```sh
npm install -g @wirecat/linkedin-cli
lnkd --version
lnkd doctor
```

`doctor` no necesita red y no abre ningún llavero. Muestra la versión, dónde están los ajustes, los perfiles que
existen y si otros usuarios del ordenador pueden leer los ajustes.

Los comandos que usan una cuenta empiezan por un perfil, un nombre que eliges para esa cuenta, como `personal`.
Siguiente: [úsalo](./usage.md).
