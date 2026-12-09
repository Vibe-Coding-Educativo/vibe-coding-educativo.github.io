# 3. El tema sigue al del sistema

Fecha: 2026-12-09 · Estado: propuesto

## Contexto

Hasta la versión 1.6, el tema claro u oscuro era siempre el del sistema, sin
forma de cambiarlo. Las webs de Juanjo llevan un botón para cambiarlo, con el
criterio de que al abrir manda el del sistema.

## Decisión

- Al abrir la web, el tema es el del sistema.
- Un botón en la cabecera cambia entre claro y oscuro; su rótulo dice lo que
  hace pulsarlo («Cambia al tema oscuro»).
- Lo elegido se mantiene mientras el sistema no cambie el suyo (de día a noche,
  por ejemplo): entonces manda el del sistema. Se guarda en `sessionStorage`
  junto con el tema que tenía el sistema al elegir, así que solo dura lo que la
  pestaña y no se recuerda en otra visita.
- `assets/tema.js` se carga en el `<head>` para aplicar el tema antes de
  pintar la página y que no parpadee.

## Alternativas descartadas

- Recordar la elección en `localStorage`, como Sirena: la web volvería a otra
  visita con un tema distinto al del sistema.

## Consecuencias

La página de privacidad lo explica: el tema elegido no sale del dispositivo y
desaparece al cerrar la pestaña.

## Validación

Prueba con Playwright en los tres navegadores: el botón cambia el tema y su
rótulo, y el tema elegido sigue al recargar la misma pestaña.
