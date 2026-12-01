# Gisa Landing

Sitio web de **Gisa S.A.**, empresa dedicada a instalaciones de gas industrial, redes cloacales y pluviales, y conexiones de gas para loteos, barrios e industrias.

El proyecto está desarrollado con React y Create React App (`react-scripts` 5).

## Requisitos

- Node.js y npm compatibles con `react-scripts` 5.

## Instalación

```bash
npm install
```

## Desarrollo

```bash
npm start
```

Abre [http://localhost:3000](http://localhost:3000) para ver la aplicación. Los cambios se recargan automáticamente.

## Build de producción

```bash
npm run build
```

El resultado se genera en la carpeta `build/`.

## Estructura del proyecto

```text
public/                 Archivos estáticos, manifest y redirecciones de deploy
src/
  assets/css/           Estilos por sección
  assets/statics/       Imágenes y video
  components/           Header, secciones, Footer y botón de WhatsApp
  containers/           Página Home
  routes/               Configuración de React Router
```

## Deploy

El sitio está preparado para desplegarse en Netlify. El archivo `public/_redirects` incluye el fallback de SPA:

```text
/*    /index.html   200
```

Ese archivo se copia automáticamente a `build/` durante el build. Si se usa otro proveedor de hosting, se necesita configurar su equivalente para redirigir las rutas al `index.html`.

## Formulario de contacto

El envío usa EmailJS desde `src/components/Contacto.jsx`. Antes de publicar cambios de credenciales, conviene mover los identificadores a variables de entorno en lugar de dejarlos en el código.

## Accesibilidad y SEO

- HTML en español, título y meta description.
- Un solo H1 por página.
- Navegación y formulario accesibles por teclado.
- Imágenes con carga diferida y textos alternativos.
- Manifest con los datos del sitio.
