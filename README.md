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
- `src/pages/`: portada, archivo, series, acerca de, contacto, RSS;
- `src/styles/global.css`: el diseño;
- `src/data/site.ts`: nombre, series y contacto.

Las notas se escriben y revisan aparte y llegan aquí ya publicadas.

Educación financiera, no asesoramiento.

## Licencia

- **Código** (todo salvo `src/content/`): [MIT](LICENSE).
- **Contenido** (las notas y sus gráficos, en `src/content/`):
  [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/deed.es). Se puede compartir y adaptar citando la
  fuente y sin fines comerciales; ver [LICENSE-CONTENT](LICENSE-CONTENT).
