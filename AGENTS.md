# AGENTS.md

Página principal de la comunidad Vibe Coding Educativo
(<https://vibe-coding-educativo.github.io/>). Estática, servida tal cual por
GitHub Pages, sin paso de construcción ni dependencias externas.

## Archivos

- `index.html`: la portada. `privacidad.html`: la política de privacidad,
  enlazada en el pie.
- `assets/styles.css`: todos los estilos, con variables para los temas claro
  y oscuro (`html[data-theme="dark"]`). Sin Tailwind ni Google Fonts (ADR 0002).
- `assets/main.js`: los textos en cinco idiomas (objeto `translations`), el
  selector de idioma, el menú del móvil y el rótulo del botón de tema.
- `assets/tema.js`: el tema; se carga en el `<head>` (ADR 0003).
- `assets/fuentes/`: Lexend (OFL), la misma que usa el campus.
- `assets/escudo.webp`, `campus.webp`, `repositorio.webp`: imágenes de la
  página. `assets/redes.jpg`: la de redes sociales, que se rehace con
  `node herramientas/redes.js` desde `herramientas/redes.html` (ADR 0005).
- `vibe_coding_educativo.png` y `favicon.ico`: se quedan en la raíz porque los
  enlazan otras webs.
- `docs/adr/`: el porqué de cada decisión. Se crean con `nuevo-adr "Título"`.

## Al cambiar la página

- Todo texto visible lleva `data-lang="clave"` (o `data-lang-attr` para
  atributos) y su clave en los cinco idiomas de `main.js`: castellano,
  català, galego, euskara e inglés (ADR 0001). Se traduce en el mismo cambio.
- Lo que la portada cuenta de otras piezas (el bot, el diario, el repositorio,
  el campus) tiene que coincidir con lo que hacen hoy (ADR 0004).
- Nada que cargue recursos de terceros ni recoja datos de quien visita la web;
  si cambia lo que se guarda en el navegador, se cambia también
  `privacidad.html`.
- Al publicar una versión: número en el pie de las dos páginas, `?v=` de los
  recursos, etiqueta `vX.Y` y notas en GitHub, y fila en el README.

## Probar

```bash
python3 -m http.server 8765
probar-web http://localhost:8765/ -t ambos -c
probar-web http://localhost:8765/privacidad.html -d escritorio,movil -t ambos
```

Además, axe-core sin fallos en las dos páginas, también en el móvil.

## Commits

Mensajes claros en imperativo, en castellano o inglés, con un ámbito corto
(`ui:`, `i18n:`, `docs:`).
