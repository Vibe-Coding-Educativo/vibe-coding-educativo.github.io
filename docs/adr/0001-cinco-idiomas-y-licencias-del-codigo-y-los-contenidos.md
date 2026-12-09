# 1. Cinco idiomas y licencias del código y los contenidos

Fecha: 2026-12-09 · Estado: aceptado (recoge decisiones de 2025)

## Contexto

La web es la puerta de entrada de la comunidad Vibe Coding Educativo, que
reúne a docentes de toda España. Este registro empezó el 09-12-2026, con la
versión 1.7; las decisiones de este ADR ya estaban tomadas y se apuntan aquí
para que no se pierdan.

## Decisión

- La web está en cinco idiomas: castellano, català, galego, euskara e inglés.
  Todos los textos se traducen a la vez que cambia el original, en
  `assets/main.js`. El idioma de partida es el del navegador, y el que se elige
  se recuerda en el navegador (`localStorage`, clave `vibeLang`).
- El nombre del grupo se traduce en cada idioma, como ya hacía la web
  (Vibe Coding Educatiu, Vibe Coding Hezitzailea, Educational Vibe Coding).
  Los nombres propios de otras piezas (Bot de IA Educativa, Diario de IA
  Educativa) no se traducen.
- El código va con GPL v3 (`LICENSE.txt`, desde el 05-09-2025) y los
  contenidos con CC BY-SA 4.0 (`LICENSE-CONTENIDOS`). Las dos aparecen en el
  pie, como en la versión 1.1.

## Alternativas descartadas

- MIT para el código: se usó unas horas el 05-09-2025 y se cambió a GPL v3 el
  mismo día (commits `a3cec67` y `ad36440`).

## Consecuencias

Cada texto nuevo necesita sus cinco versiones antes de publicarse. Los
artículos de las guías solo existen en castellano, y la web lo dice en los
otros idiomas.
