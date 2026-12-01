---
name: Gisa Design
description: Reglas visuales, tokens, componentes y QA para la landing industrial premium de Gisa
---

# Gisa Design

## Dirección visual

- Industrial premium: sólido, preciso, seguro y cercano.
- Priorizar fotografía, estructura, tipografía y espacio en blanco.
- Usar el violeta de marca como acento, no como fondo dominante.
- Evitar decoración innecesaria, degradados excesivos y estilos playful.

## Paleta

- `--color-brand`: `#9484FF`, acento y detalles.
- `--color-brand-strong`: `#6F5BE8`, botones y enlaces de acento.
- `--color-brand-deep`: `#5A48D6`, hover.
- `--color-brand-soft`: `#EEEBFF`, fondos suaves.
- `--color-ink`: `#12141A`, superficies oscuras.
- `--color-ink-soft`: `#1B1E26`.
- `--color-steel`: `#3D4452`.
- `--color-text`: `#1C1F26`.
- `--color-muted`: `#667085`.
- `--color-bg`: `#F7F8FA`.
- `--color-surface`: `#FFFFFF`.
- `--color-line`: `#E4E7EC`.
- `--color-success`: `#1F9D6A`.
- `--color-error`: `#C94A4A`.

## Tipografía

- Títulos: Barlow Condensed, pesos 500/600/700.
- Texto y UI: Inter, pesos 400/500/600/700.
- Títulos en mayúsculas, con tracking negativo y `line-height` bajo.
- Texto de párrafo con `line-height` 1.7–1.8 y ancho máximo de 60–65ch.

## Layout

- Contenedor máximo: 1180px.
- Espaciado vertical de secciones: `clamp(4.5rem, 8vw, 7.5rem)`.
- Escala de espaciado basada en 4/8/12/16/24/32/48/64/96.
- Sin alturas fijas de viewport para secciones de contenido.
- Breakpoints: 480px, 640px, 768px, 900px, 1024px, 1280px.

## Componentes

- Header fijo y transparente sobre el hero; fondo oscuro al hacer scroll.
- Hero con H1 visible, bajada, CTA principal y secundario.
- Cards de servicios con imagen 4:3, número, título y descripción.
- Contacto en dos columnas: copy oscuro + formulario en tarjeta blanca.
- Footer estático oscuro, sin posición fija.
- WhatsApp flotante con tooltip en desktop.

## Accesibilidad

- Un solo H1 por página.
- Foco visible en todos los enlaces, botones e inputs.
- Contraste mínimo AA.
- Labels asociados y mensajes de error con `role="alert"`.
- Respetar `prefers-reduced-motion`.
- No depender solo del color para comunicar estados.

## Reglas de implementación

- Usar CSS puro y variables definidas en `src/assets/css/base.css`.
- No agregar dependencias npm sin aprobación.
- Mantener el contenido y la funcionalidad de EmailJS.
- No usar el footer en `position: fixed`.
- No usar `height: 90vh`, `140vh` o similares para layout de contenido.

## QA

- Revisar 375px, 768px, 1024px y 1440px.
- Verificar que no haya scroll horizontal.
- Verificar navegación por teclado y foco visible.
- Verificar estados de éxito y error del formulario.
- Ejecutar `npm run build` antes de cerrar el trabajo.
