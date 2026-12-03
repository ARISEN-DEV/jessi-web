# Requiem Tanatoestética

Sitio web construido con Astro y publicado en [GitHub Pages](https://www.requiemtanatoestetica.com.uy/).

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

El dominio personalizado se configura con un registro DNS `CNAME` para `www` que apunte a `arisen-dev.github.io`. GitHub Pages debe tener configurado el mismo dominio que figura en `public/CNAME` y `site` en `astro.config.mjs`.
