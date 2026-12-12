# Objetivo
Web visual de una sola página (sin backend) para "CAMELLIA accesorios": catálogo de accesorios hechos a mano con escallas de piedras naturales, significado de las piedras y contacto por WhatsApp/Instagram. Español rioplatense ("vos"). `npm run build` debe funcionar (deploy en Vercel más adelante).

# Decisiones
- **Sin router**: una sola página con secciones y anclas (`#catalogo`, `#piedras`, `#contacto`). El detalle de producto es un modal con el `<dialog>` nativo (`showModal()`: Esc, foco atrapado y backdrop vienen gratis). No agregamos dependencias.
- **Estilos**: tokens globales en `src/index.css` (variables CSS) y un **CSS Module** por componente (`Componente.module.css`). Mobile-first: estilos base para celular y `@media (min-width: 640px)` / `(min-width: 1024px)`.
- **Datos separados de la UI** (para migrar a Supabase después): `src/data/*.js` exportan arrays planos con forma de filas de tabla (ids string, sin JSX ni imports de imágenes). Las imágenes se referencian por ruta pública (`/images/...`). Los componentes solo leen los datos a través de `src/data/index.js` (`getProducts()`, `getStones()`, `getCategories()`) para que después ese archivo sea el único que cambie a llamadas de Supabase.
- **Precio**: `price: null` → la UI muestra "Consultar precio". Si en el futuro es número, formatear con `Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS' })`.
- **Contacto**: `src/config/contact.js` con placeholders `WHATSAPP_NUMBER = ''` (TODO) e `INSTAGRAM_USER = 'camellia.accesorios'` (TODO, placeholder). Helper `whatsappLink(mensaje)` → `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`. Mensaje por producto: `Hola! Me interesa el ${nombre}. ¿Me pasás el precio?`.
- **Tipografías** (Google Fonts vía `<link>` en `index.html`, con `preconnect` y `display=swap`): *Cormorant Garamond* (títulos, 400/500/600 + itálica 400/500) y *Jost* (texto, 300/400/500).
- **Paleta** (tokens en `:root`):
  - `--color-bg: #F7F2EA` (crema), `--color-surface: #FFFDF9`, `--color-linen: #EDE4D6` (lino), `--color-sand: #D8C6A8`
  - `--color-ink: #2E2622` (texto), `--color-ink-soft: #6B5E55`, `--color-black: #15110F` (negro del logo)
  - `--color-amber: #B07D3A` (ámbar/dorado del amonite, acentos y botones), `--color-amber-dark: #8C6128`
  - Pasteles para chips de piedras/categorías: `--pastel-rosa: #EBCFCB`, `--pastel-lavanda: #D6C8E3`, `--pastel-celeste: #C9DFE2`, `--pastel-salvia: #CFD7C1`, `--pastel-miel: #EED9B0`
  - También: `--font-serif`, `--font-sans`, `--radius: 14px`, `--shadow-soft`, `--space-1..8`, `--container: 1120px`.
- **Imágenes**: ~300 KB c/u, aceptable por ahora. Usar `loading="lazy"`, `decoding="async"`, `alt` descriptivo y `aspect-ratio` fijo (4/5) con `object-fit: cover` en las cards. El logo solo arriba con `loading="eager"`.
- **Piedras**: hay 6 con significado e imagen (`stones.js`). Otros materiales (hematita, aventurina, perlas, cristal craquelado) van como texto libre en `materials` del producto, no en `stones`.

## Modelo de datos
```js
// src/data/categories.js
{ id: 'collares', name: 'Collares', description: '...' } // ids: collares, straps, llaveros, pulseras, recuerdos

// src/data/stones.js  (ids = nombre de archivo en /images/info)
{ id: 'lapislazuli', name: 'Lapislázuli', tagline: 'Sabiduría y verdad', meaning: '<texto de la dueña>', image: '/images/info/lapislazuli.jpg', color: 'var(--pastel-celeste)' }

// src/data/products.js
{
  id: 'collar-amatista',            // = nombre de archivo
  name: 'Collar Amatista',
  category: 'collares',
  stones: ['amatista'],             // ids de stones.js (puede ser [])
  materials: ['Dije estrella de mar plateado'],
  summary: 'Una línea para la card',
  description: '2–3 frases para el modal',
  image: '/images/productos/collar-amatista.jpg',
  price: null,
  featured: false,
}
```
Textos de significado (copiar literal en `meaning`):
- Lapislázuli: "Piedra de la sabiduría y la verdad. Estimula la mente, promueve la comunicación clara y fortalece la intuición. Ayuda a controlar los nervios y a sentirnos seguros y protegidos."
- Coral rojo: "Piedra de la revitalización, la fuerza y la protección. Renueva la energía vital, ayuda a encontrar la fuerza interior y desvía las energías negativas del ambiente."
- Ojo de tigre: "Piedra de la protección, la percepción y el equilibrio. Protege la energía, limpia las vibraciones negativas y ayuda a resolver situaciones removiendo obstáculos."
- Cuarzo rosa: "Piedra del amor, la calma interior y el perdón. Ayuda a encontrar la paz interior, la aceptación y el amor incondicional, incluido hacia nosotros mismos. Ayuda al amor propio y libera emociones no expresadas."
- Amatista: "Transforma la energía negativa en positiva purificando el ambiente. Equilibra el estado de ánimo, relaja; es un tranquilizante natural y mejora la intuición."
- Citrino: "Piedra de la prosperidad, el éxito y la energía vital. Ayuda a canalizar y enfocar los deseos, fomentar la alegría y energizar cuerpo y mente."

Productos (18, id = archivo; categoría; piedras; materiales):
| id | categoría | stones | materiales |
|---|---|---|---|
| collar-amatista | collares | amatista | dije estrella de mar plateado |
| collar-citrino | collares | citrino | dije sol con cara plateado |
| collar-coral-rojo | collares | coral-rojo | dije estrella de mar plateado |
| collar-cuarzo-rosa | collares | cuarzo-rosa | dije estrella de mar plateado |
| collar-hematita-sol | collares | — | escallas negras (hematita/obsidiana), dije sol espiral |
| collar-lapislazuli | collares | lapislazuli | dije espiral grande plateado |
| collar-ojo-de-tigre | collares | ojo-de-tigre | dije sol con cara plateado |
| strap-coral-perlas | straps | coral-rojo | perlas, dije mariposa |
| strap-cuarzo-rosa | straps | cuarzo-rosa | — |
| strap-cuarzo-rosa-mono | straps | cuarzo-rosa | corazones, estrella y moño plateados |
| strap-llavero-gatito | straps | — | cristal craquelado, perlas rosas, moño de perlas, gatito de cristal |
| strap-mar-celeste | straps | — | cuentas craqueladas aqua, corazones, estrella de mar |
| strap-perlas-estrellas | straps | — | perlas crema/rosadas, estrellas, corazón plateado |
| straps-ojo-tigre-amatista | straps | ojo-de-tigre, amatista | dos straps de escallas |
| llavero-bun | llaveros | — | moño de cristales craquelados, corazón de cristal, gamuza bordó |
| llavero-mar | llaveros | — | cuentas aqua, caracola, estrella de mar, aventurina |
| pulseras-escallas | pulseras | amatista, cuarzo-rosa | aventurina, perla |
| llaveros-denarios | recuerdos | — | perlas, cruz con imagen religiosa, corazoncitos, aro dorado |

## Estructura de componentes
```
src/
  main.jsx, App.jsx, index.css (reset + tokens + utilidades: .container, .section, .btn, .btn--outline, .eyebrow)
  config/contact.js
  data/categories.js, stones.js, products.js, index.js
  utils/format.js            // formatPrice(price) -> 'Consultar precio' | '$ 12.000'
  components/
    Header/        logo (círculo 44px) + nav (Catálogo, Piedras, Contacto); menú hamburguesa en mobile; sticky con fondo crema translúcido
    Hero/          fondo lino (gradiente/textura CSS), título serif itálica "Accesorios hechos a mano con piedras naturales", subtítulo, CTA "Ver catálogo" + imagen destacada (collar)
    HandmadeValues/ "Hecho a mano": 3 items (Escallas de piedra natural / Gancho mosquetón / Hilo de tanza elástica) con ícono SVG inline simple
    Catalog/       título + CategoryFilter (chips: Todos + 5 categorías, aria-pressed) + grilla de ProductCard (1 col → 2 → 3); estado selectedCategory y selectedProduct
    ProductCard/   imagen 4/5, categoría (eyebrow), nombre serif, summary, chips de piedras, "Consultar precio", botón "Ver detalle" (toda la card es <button> o tiene botón accesible)
    ProductModal/  <dialog>: imagen, nombre, descripción, piedras (con meaning corto/tagline + link a #piedras), materiales, nota fija "Escallas de piedra natural · mosquetón · tanza elástica", precio, botones WhatsApp e Instagram; cierra con Esc, botón ×, click en backdrop
    Stones/        "Significado de las piedras": grilla de StoneCard (imagen info + nombre + tagline + meaning), id="piedras"
    Contact/       texto ("¿Te gustó algo? Escribinos y armamos tu pedido"), botones WhatsApp / Instagram, id="contacto"
    Footer/        logo chico, "CAMELLIA accesorios · Hecho a mano", links, año dinámico
```

# Tareas
- [x] T1 [helper] Limpiar template: borrar `src/assets/{hero.png,react.svg,vite.svg}`, `public/icons.svg`, vaciar `src/App.css` y borrarlo (y su import). En `index.html`: `lang="es"`, `<title>CAMELLIA accesorios · Hecho a mano</title>`, `<meta name="description">` en español, `<meta name="theme-color" content="#F7F2EA">`, favicon → `/images/brand/logo.jpg` (type image/jpeg), `<link>` de Google Fonts (Cormorant Garamond + Jost con preconnect). Borrar `public/favicon.svg`. — archivos: `index.html`, `src/App.jsx` (dejar un `App` mínimo que renderice `<main />`), `src/assets/`, `public/` — listo cuando: `npm run build` pasa y no quedan referencias a react.svg/vite.svg/hero.png/icons.svg (`grep`).
- [x] T2 [coder] Datos: `src/data/categories.js`, `stones.js`, `products.js` (los 18 de la tabla, con `summary` y `description` cálidos en "vos", sin inventar precios ni medidas), `src/data/index.js` (getters síncronos + `getStoneById`, `getCategoryById`), `src/config/contact.js`, `src/utils/format.js`. — listo cuando: los 18 ids coinciden con archivos en `public/images/productos`, todo `stones[]` existe en `stones.js`, todas las categorías existen; textos de significado literales.
- [x] T3 [coder] Estilos globales en `src/index.css`: reset breve, tokens (Decisiones), tipografía base (body Jost 16px/1.6, h1–h3 Cormorant), `.container`, `.section`, `.btn`/`.btn--outline`/`.btn--whatsapp`, `.eyebrow`, `.chip`, foco visible (`:focus-visible` ámbar), `scroll-behavior: smooth` + `scroll-margin-top` para el header sticky, `prefers-reduced-motion`. — listo cuando: la página en blanco ya muestra fondo crema y fuentes cargadas.
- [x] T4 [coder] Header, Hero, HandmadeValues (+ CSS Modules). Menú mobile con botón accesible (`aria-expanded`), se cierra al elegir un link. — depende de T1, T3 — listo cuando: se ve bien a 360px y 1280px.
- [x] T5 [coder] Catalog + CategoryFilter + ProductCard. Filtro con `useMemo`; contador "N productos". — depende de T2, T3 — listo cuando: filtrar por cada categoría muestra la cantidad correcta (collares 7, straps 7, llaveros 2, pulseras 1, recuerdos 1).
- [x] T6 [coder] ProductModal con `<dialog>` controlado desde Catalog (`useRef` + `useEffect` llamando `showModal()/close()`, escuchar evento `close`). Bloquear scroll del body mientras está abierto. Botones WhatsApp (mensaje con nombre del producto) e Instagram; si `WHATSAPP_NUMBER` está vacío, el link igual funciona (`wa.me/?text=`) y queda `// TODO` en config. — depende de T5 — listo cuando: abre/cierra con click, Esc, × y backdrop; foco vuelve a la card.
- [x] T7 [coder] Stones (StoneCard), Contact, Footer y armado final en `App.jsx` (orden: Header, main[Hero, HandmadeValues, Catalog, Stones, Contact], Footer). — depende de T2, T3 — listo cuando: los links del nav hacen scroll a cada sección.
- [x] T8 [coder] Verificación: `npm run build` y `npm run lint` sin errores; revisar en `npm run preview` a 360/768/1280px; sin overflow horizontal; imágenes con alt; contraste de texto ámbar sobre crema OK (usar `--color-amber-dark` para texto). Anotar en Registro lo que quede pendiente. — depende de T4–T7.
- [x] T9 [helper] Reescribir `README.md` en español: qué es, `npm install` / `npm run dev` / `npm run build`, dónde editar productos (`src/data/products.js`), piedras y contacto (`src/config/contact.js`, placeholders TODO), nota de próximas etapas (Supabase, Vercel). — listo cuando: README sin texto del template.

Paralelismo: T1, T2 y T3 son independientes. T4, T5 y T7 pueden hacerse en cualquier orden tras T1–T3. T6 después de T5. T9 en cualquier momento. T8 al final. No hacer commit salvo que el usuario lo pida.

# Registro
<!-- coder y helper añaden aquí sus notas: "T1 hecha: ...", "T2 bloqueada: ..." -->
- T1 hecha: index.html reescrito (lang es, title, description, theme-color, favicon logo.jpg, preconnect + Google Fonts). Borrados src/App.css, src/assets/ (hero.png, react.svg, vite.svg), public/icons.svg, public/favicon.svg. No toqué App.jsx, main.jsx ni index.css.
- T1 pendiente para coder: src/App.jsx todavía importa './assets/hero.png', './assets/react.svg', './assets/vite.svg' y './App.css' (ya borrados), así que `npm run build` FALLA hasta reescribir App.jsx. Al hacerlo, dejar `App` mínimo (o el armado final de T7) sin esos imports ni `/icons.svg`, y quitar el import de App.css. Tampoco existe ya `src/assets/`.
- T9 hecha: README.md reescrito en español (qué es, comandos, dónde editar productos/piedras/contacto con TODO, estructura, próximas etapas Supabase y Vercel).
T2 hecha: src/data/{categories,stones,products,index}.js, src/config/contact.js, src/utils/format.js; 18 productos verificados con node. Actualizado con campo `charm` (dije) y 'Separadores plateados' en materiales de los productos indicados por la dueña.
T3 hecha: src/index.css (tokens, reset, tipografía, utilidades, foco visible, reduced-motion).
T4 hecha: Header (menú mobile aria-expanded), Hero, HandmadeValues.
T5 hecha: Catalog, CategoryFilter, ProductCard (muestra "Dije: ...").
T6 hecha: ProductModal con dialog nativo (Esc, x, backdrop, scroll lock, muestra dije, botones WhatsApp/Instagram).
T7 hecha: Stones, StoneCard, Contact, Footer (con botones WhatsApp/Instagram), App.jsx.
T8 hecha: build y lint OK. Pendiente: revisión visual en preview a 360/768/1280px no realizada; WHATSAPP_NUMBER e INSTAGRAM_USER son placeholders TODO. Template ya limpiado por T1.
