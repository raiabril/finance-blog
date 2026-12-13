# finance-blog

Código de la web del blog: un cuaderno de investigación sobre mercados (liquidez, Fed, inflación, ciclos y fondos)
con datos abiertos y gráficos reproducibles. Hecho con [Astro](https://astro.build) y publicado en GitHub Pages por
GitHub Actions (`.github/workflows/deploy.yml`) en cada push a `main`.

## En local

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # dist/
```

Necesita Node 20 o superior.

## Estructura

- `src/content/notas/`: las notas, en Markdown, con sus gráficos en `img/`;
- `scripts/comprobar.mjs`: la revisión de privacidad e imágenes antes de cada build;
- `src/pages/`: portada, archivo, series, acerca de, contacto, RSS;
- `src/styles/global.css`: el diseño;
- `src/data/site.ts`: nombre, series y contacto.

## Escribir una nota

1. Crea `src/content/notas/<slug>.md` con su cabecera (`title`, `description`, `date`, `serie`, `numero`, `datos` y
   `draft: true` mientras sea borrador). Los gráficos van en `src/content/notas/img/` y se enlazan como `img/<nombre>.png`.
   Cada imagen se convierte en «Figura N.» con su texto alternativo como pie.
2. `npm run dev` la muestra aunque sea borrador; `npm run build` la deja fuera.
3. Para publicarla: `draft: false` y la fecha, y push a `main`. Antes de construir, `scripts/comprobar.mjs` revisa
   que ninguna nota mencione material privado y que existan sus imágenes.

Los borradores no salen en la web, pero se ven en el repositorio, que es público.

Educación financiera, no asesoramiento.

## Licencia

- **Código** (todo salvo `src/content/`): [MIT](LICENSE).
- **Contenido** (las notas y sus gráficos, en `src/content/`):
  [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/deed.es). Se puede compartir y adaptar citando la
  fuente y sin fines comerciales; ver [LICENSE-CONTENT](LICENSE-CONTENT).
