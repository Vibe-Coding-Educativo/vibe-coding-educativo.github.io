# 5. Imagen para redes sociales generada desde una plantilla

Fecha: 2026-12-09 · Estado: propuesto

## Contexto

Al compartir la web en redes o en Telegram salía el logotipo cuadrado (600×600)
con una tarjeta pequeña.

## Decisión

- `assets/redes.jpg`, de 1200×630, con el escudo, el nombre, una frase y las
  cuatro piezas de la comunidad (grupo, repositorio, campus y guías), con los
  colores y la tipografía de la portada.
- Se genera desde `herramientas/redes.html` con `node herramientas/redes.js`
  (Playwright con Chromium), para poder rehacerla al cambiar el texto.
- La portada la declara con Open Graph y `twitter:card` de imagen grande, con
  su texto alternativo.

## Alternativas descartadas

- Una captura de la portada: con la cabecera y los botones, se lee peor en
  pequeño.
- La imagen del campus (`app_edu/campus/redes.jpg`): es la del campus, no la de
  la comunidad.

## Consecuencias

La imagen está solo en castellano, como la descripción de Open Graph: las
redes no eligen idioma.

## Validación

Imagen revisada a la vista: 75 KB, texto legible y escudo nítido a partir del
PNG de 600 px.
