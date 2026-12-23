# Página Principal de Vibe Coding Educativo

Este repositorio contiene la página principal de la comunidad **Vibe Coding Educativo**: la puerta de entrada que explica qué es y lleva a sus piezas (el grupo de Telegram, el repositorio de recursos, el bot, el diario y las guías).

## Qué hay en la página

1. **Presentación** de la comunidad y enlace al grupo de Telegram.
2. **Las guías «Vibe coding en marcha»**, para empezar, **y «Vibe coding responsable»**, destacadas.
3. **Qué es el vibe coding educativo**, en cuatro pasos.
4. **El repositorio de recursos** y su **campus en 3D**.
5. **Cada semana, en el Diario de IA Educativa**, con los boletines anteriores.
6. **El Bot de IA Educativa**, que responde por privado a quien forma parte del grupo.
7. **Guías** para empezar y **la comunidad**.

## Características

* En cinco idiomas: castellano, català, galego, euskara e inglés.
* Tema claro u oscuro: al abrir, el del sistema; con un botón para cambiarlo.
* Sin dependencias externas ni datos de quien la visita: estilos propios, la
  tipografía Lexend servida desde la propia web y ninguna analítica. Ver
  `privacidad.html`.
* Accesible (revisada con axe-core) y adaptada a móvil y tableta.
* Imagen propia para redes sociales.

## Estructura

Ver `AGENTS.md`. El porqué de cada decisión está en `docs/adr/`.

## Desarrollo local

```bash
python3 -m http.server 8765
```

y abrir <http://localhost:8765>.

## Versiones

- v1.8 (23-12-2026): la guía «Vibe coding en marcha», destacada para empezar.
- v1.7 (09-12-2026): portada renovada. Estilos propios sin Tailwind ni Google
  Fonts, botón de tema, el bot en lugar del agente de NotebookLM, cada semana en
  el Diario de IA Educativa, el campus en 3D, guías nuevas, página de
  privacidad e imagen para redes. Notas:
  https://github.com/Vibe-Coding-Educativo/vibe-coding-educativo.github.io/releases/tag/v1.7
- Anteriores: https://github.com/Vibe-Coding-Educativo/vibe-coding-educativo.github.io/tags

## Autor

* **Juan José de Haro**: <https://bilateria.org>

## Licencia

- Código (HTML/CSS/JS): **GPL v3.0**. Ver `LICENSE.txt`.
- Contenidos (textos e imágenes propias): **CC BY-SA 4.0**. Ver `LICENSE-CONTENIDOS`.
- Tipografía Lexend: SIL Open Font License 1.1 (`assets/fuentes/OFL.txt`).
  Iconos: Lucide, licencia ISC.

Notas:
- CC no es adecuada para software; por eso el código usa GPL v3.
- Las versiones anteriores pueden mantener su licencia original.
