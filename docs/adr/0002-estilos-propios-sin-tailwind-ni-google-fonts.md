# 2. Estilos propios sin Tailwind ni Google Fonts

Fecha: 2026-12-09 · Estado: propuesto

## Contexto

Hasta la versión 1.6, la página cargaba Tailwind desde su CDN de pruebas
(`cdn.tailwindcss.com`) y dos tipografías (Inter y Poppins) desde Google Fonts.
Eso tenía tres problemas:

- Cada visita mandaba a Google la dirección IP de quien leía, en una web de una
  comunidad que defiende la soberanía digital y que recomienda en su guía
  «Vibe coding responsable» no enviar nada a terceros.
- El CDN de Tailwind compila los estilos en el navegador y su propia
  documentación dice que no es para producción.
- El logotipo (`vibe_coding_educativo.png`) pesaba 525 KB y se cargaba tres
  veces en la página.

## Decisión

- Una hoja de estilos propia, `assets/styles.css`, con variables para los dos
  temas y sin dependencias.
- Una sola tipografía, Lexend (licencia OFL), servida desde `assets/fuentes/`:
  la misma que usa el campus del repositorio, para que las dos webs se
  reconozcan como de la misma comunidad.
- El escudo, en `assets/escudo.webp` (7 KB), copiado del campus. El PNG
  original se queda en la raíz porque lo enlazan otras webs.
- Iconos de Lucide (licencia ISC) dentro del propio HTML.

## Alternativas descartadas

- Compilar Tailwind con Node, como el boletín: añade un paso de construcción a
  una página que no lo necesita.
- Tipografías del sistema: no hace falta descargar nada, pero se pierde la
  unidad con el campus por 40 KB.

## Consecuencias

La página no pide nada a ningún servidor que no sea GitHub Pages. Los estilos
se cambian en un solo archivo, sin clases de utilidad en el HTML.

## Evidencia

- Aviso de Tailwind: <https://tailwindcss.com/docs/installation/play-cdn>
  («not intended for production»).
- Pesos medidos el 09-12-2026: logotipo PNG 525 597 bytes; escudo WebP 7248;
  Lexend 39 680; `styles.css` unos 19 KB sin comprimir.

## Riesgos y limitaciones

Lexend solo lleva el juego latino: cubre los cinco idiomas, pero no otros
alfabetos.

## Validación

`probar-web` en Chromium, Firefox y WebKit, escritorio, móvil y tableta, con
tema claro y oscuro, sin errores ni recursos que fallen ni desbordamiento
horizontal; axe-core (WCAG 2.1 AA y buenas prácticas) sin fallos en la portada
y en la página de privacidad.
