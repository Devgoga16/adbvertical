# ADB VERTICAL — Landing page

Sitio web de **ADB VERTICAL | Especialistas en ascensores** (Lima, Perú), construido con [Astro](https://astro.build).

## Comandos

| Comando           | Acción                                         |
| ----------------- | ---------------------------------------------- |
| `npm install`     | Instala dependencias (Node ≥ 22.23.4)          |
| `npm run dev`     | Servidor local en `http://localhost:4321`      |
| `npm run build`   | Genera el sitio estático en `./dist/`          |
| `npm run preview` | Previsualiza la versión compilada              |

## Dónde editar el contenido

Todo el contenido (textos, servicios, WhatsApp, Instagram, proyectos) está en
`src/data/site.ts`. La fuente es el Instagram oficial `@adb.vertical`: no agregar
servicios, certificaciones, precios ni proyectos que no estén confirmados.

- **Proyectos realizados:** agrega fotos reales en `src/assets/proyectos/` y regístralas
  en el arreglo `projects`. Mientras esté vacío, la sección muestra un mensaje temporal.
- **Logo:** `src/components/Logo.astro` contiene una versión SVG redibujada.
  Reemplazar por el archivo oficial cuando esté disponible.
- **Dominio:** cuando exista, configurarlo en `site` dentro de `astro.config.mjs`.

## Estructura

```
src/
  assets/       Imágenes (optimizadas automáticamente por Astro)
  components/   Secciones de la landing
  data/site.ts  Contenido central
  layouts/      Plantilla HTML, SEO y datos estructurados
  styles/       Estilos globales y paleta de marca
```
