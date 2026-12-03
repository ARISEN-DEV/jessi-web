# Requiem Tanatoestética

Sitio web construido con Astro y publicado en [GitHub Pages](https://arisen-dev.github.io/jessi-web/).

## Desarrollo

```sh
npm ci
npm run dev
```

Para generar y previsualizar la versión de producción:

```sh
npm run build
npm run preview
```

## Publicación

Cada cambio enviado a la rama `master` se compila y publica automáticamente mediante GitHub Actions. En la configuración del repositorio, **Settings → Pages → Build and deployment → Source** debe estar en **GitHub Actions**.

El sitio usa `/jessi-web/` como ruta base. Si cambia el nombre del repositorio o se configura un dominio propio, hay que actualizar `site` y `base` en `astro.config.mjs`.
