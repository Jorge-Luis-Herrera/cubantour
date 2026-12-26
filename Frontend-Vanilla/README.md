# Cuba Yerdys Tour — Frontend v2.1

Reconstrucción completa del sitio (antes un único HTML con Three.js y navegación SPA) como
sitio estático multipágina, rápido, accesible y responsive — ahora **en cuatro idiomas**
(nl · es · en · it) con un mapa de Cuba geográficamente preciso.

## Estructura

```
cuba-yerdys/
├── index.html          # Home
├── reis.html           # 21-daagse reis / viaje de 21 días
├── excursies.html      # Excursiones
├── duurzaam.html       # Viaje sostenible + FAQ
├── over-ons.html       # Sobre nosotros
├── contact.html        # Contacto (formulario validado + mailto multiidioma)
├── css/styles.css      # Sistema de diseño (tokens, componentes, breakpoints)
├── js/main.js          # Navegación, drawer, reveals, formulario, utilidades
├── js/i18n.js         # Motor de i18n (detección, switcher, aplicación al DOM)
├── js/lang/           # Diccionarios: nl.js · es.js · en.js · it.js
├── images/            # 23 fotografías reales optimizadas (JPEG progressive)
├── favicon.svg
└── robots.txt
```

## Cómo servir

Cualquier servidor estático sirve el sitio. Localmente:

```bash
python3 -m http.server 3000
# o
node scripts/serve.cjs   # incluido en la carpeta de scripts del proyecto
```

## Novedades v2.1

### Internacionalización (4 idiomas)
- **Idiomas**: Nederlands · Español · English · Italiano.
- **Selector de idioma** en el header (desplegable con globos, cerrable con `Esc`
  y clic fuera) y en el drawer móvil (chips NL/ES/EN/IT).
- **Todo se traduce**: navegación, héroes, tarjetas, itinerario día a día, FAQ,
  formulario (etiquetas, placeholders, opciones, errores de validación, correo
  `mailto:`), textos alternativos de imágenes (`alt`), `aria-label`s, título
  y meta description de cada página, leyenda del mapa.
- **Detección**: `?lang=xx` en la URL → `localStorage` → idioma del navegador →
  neerlandés por defecto. Elección persistente entre páginas; `?lang=` se
  sincroniza con la URL (compartible y con `hreflang` + `og:locale:alternate`).
- **Motor**: `js/i18n.js` (~4 KB) + 4 diccionarios (`js/lang/*.js`). El HTML
  fuente permanece en neerlandés como fallback; atributos `data-i18n`,
  `data-i18n-html` (marcado simple) y `data-i18n-attr="alt:clave;…"`.

### Mapa real de Cuba
- Generado a partir de **datos geográficos reales** (Natural Earth 10 m,
  TopoJSON): contorno costero preciso con ~1.100 puntos, Isla de la Juventud
  y cayos.
- **Pines en coordenadas reales** (Viñales, La Habana, Varadero, Zapata ·
  Playa Girón, Cienfuegos, Trinidad, Camagüey, Bayamo, Sierra Maestra,
  Santiago de Cuba) y ruta oeste → este (línea discontinua coral) con
  regreso a Varadero (línea punteada azul marino).
- Etiquetas con halo legible, rosa de los vientos, título "C U B A", olas de
  mar sutiles y leyenda traducida. En pantallas < 700 px las etiquetas se
  ocultan automáticamente y queda pin + ruta + leyenda.
- Presente en `index.html` (sección "La isla") y `reis.html` (sección "La ruta").

### Responsividad corregida
- Navegación de escritorio ahora aparece a **1200 px** (antes 1024) para dar
  sitio al selector de idioma y evitar solapamientos con textos largos
  ( italiano/español). El drawer móvil y el JS (`main.js`) usan el mismo
  breakpoint.
- Header con `gap` fluido y marca con tipografía fluida; el selector de idioma
  se compacta < 480 px.
- Botones flotantes respetan `env(safe-area-inset-bottom)` (iPhone).
- Estilos del mapa y tarjetas de día centralizados en `styles.css`
  (antes inline en dos páginas, con duplicados).
- Sin desbordamiento horizontal verificado en 375 / 768 / 1220 / 1440 px.

### Correcciones varias
- IDs SVG duplicados (`lg-bg` en header y footer) corregidos (`lg-bg2`).
- Erratas del original corregidas ("Weedicht" → "Wijd", "wnensen" → "wensen").
- Badge "Onze keus / Nuestra elección / Our choice / La nostra scelta" ahora
  es un elemento HTML traducible (antes `content:` fijo en CSS).
- Botones con icono conservan su SVG al cambiar de idioma (traducción de nodo
  de texto, no `textContent` completo).

## Cambios principales respecto a la versión original (v2.0)

- **Navegación real**: nav horizontal de escritorio + drawer móvil accesible (foco
  atrapado, `Esc`, `aria-expanded`, scroll bloqueado).
- **6 páginas reales** en lugar de SPA con `display:none` → URLs compartibles,
  back/forward del navegador y SEO por página.
- **Fotografía real** de Cuba en héroes, tarjetas y destinos. Todas las imágenes
  fueron verificadas sin marcas de agua.
- **Three.js eliminado** (~600 KB). Hero fotográfico con Ken Burns (se respeta
  `prefers-reduced-motion`).
- **Rendimiento**: `loading="lazy"` + `decoding="async"` + dimensiones fijas (sin CLS),
  `fetchpriority=high` en héroes, JS vanilla.
- **Accesibilidad**: skip-link, landmarks, un solo `h1` por página, `alt` en todo
  (y traducido), foco visible, `aria-current` en nav activa, contraste AA.
- **SEO**: meta description, Open Graph, Twitter card, canonical y JSON-LD
  (TravelAgency) por página; `hreflang` nl/es/en/it.
- **FAQ funcional** con respuestas reales.
- **Formulario** con validación en cliente, mensajes de error por campo (multiidioma)
  y composición automática del correo (`mailto:`) — funciona sin backend.
- Sistema de iconos SVG inline (sin emojis), paleta y tipografía refinadas
  (Playfair Display + Inter), botón "volver arriba", barra de progreso de scroll.

## Guía para el desarrollador backend

Este frontend es **100 % estático y sin dependencias**: no hay build step, ni
npm, ni frameworks. Cualquier backend (Express, Django, Laravel, Spring…) solo
tiene que servir estos archivos. Puntos de integración:

### 1. Formulario de contacto (`contact.html` → `js/main.js`)
- Funciona **sin backend**: valida en cliente y compone un `mailto:` a
  `info@solutionsforcarbon.com`.
- **Campos** (names del DOM): `naam`*, `email`*, `telefoon`, `gezelschap`,
  `land`, `interesse` (select: viaje / excursiones / medida), `bericht`*.
- **Validación actual en cliente**: nombre ≥ 2 caracteres, email por regex,
  mensaje ≥ 10 caracteres.
- **Para conectarlo al backend**: añade `action="/api/contact" method="POST"`
  al `<form id="contactForm">` y sustituye el handler `submit` de `main.js`
  (líneas ~199-250) por un `fetch()` al endpoint. El resto (validación,
  mensajes de error multiidioma) puedes reutilizarlo tal cual.

### 2. Internacionalización (i18n)
- Motor en `js/i18n.js`; diccionarios completos en `js/lang/{nl,es,en,it}.js`
  con claves planas (`'nav.home': '...'`).
- Si el backend renderiza plantillas, el HTML fuente está en **neerlandés**
  (fallback) y las claves `data-i18n` de cada nodo indican qué texto es
  traducible. Persistencia: `?lang=xx` → `localStorage` → idioma del navegador.
- Preferencia de idioma del usuario disponible en backend leyendo la cookie
  `localStorage` no es accesible — añade `document.cookie` o envíalo como
  header si necesitas el idioma en el servidor.

### 3. Contenido dinámico
- Tarjetas, itinerario (21 días), excursiones y FAQ viven en el HTML y en los
  diccionarios. Si pasan a base de datos, genera el HTML con las mismas clases
  CSS y atributos `data-i18n` y el diseño se mantiene intacto.
- El mapa de Cuba es un SVG inline autónomo (datos: `scripts/build_cuba_map.py`);
  no requiere servicios externos ni APIs.

### 4. SEO / rutas
- Rutas planas (`/index.html`, `/reis.html`, …) con `canonical`, Open Graph y
  `hreflang` nl/es/en/it ya declarados. Configura redirects equivalentes si
  sirves con URLs limpias (p. ej. `/reis` → `/reis.html`).

## Personalización rápida

- **Colores y tokens**: bloque `:root` en `css/styles.css`.
- **Textos/páginas**: edita el HTML directamente (los textos neerlandeses son la
  base) y sus claves correspondientes en `js/lang/*.js` para el resto de idiomas.
- **Mapa**: los datos provienen de `scripts/build_cuba_map.py` +
  `scripts/build_map_component.py` (Natural Earth 10 m, TopoJSON). Regenera el
  SVG con esos scripts si quieres cambiar pines o ruta.
- **Imágenes**: sustituye archivos en `images/` manteniendo nombres.
