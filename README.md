# CAMELLIA accesorios

Web de una sola página para **CAMELLIA accesorios**, un emprendimiento de accesorios hechos a mano con piedras naturales (collares, straps, llaveros, pulseras y recuerdos). Su lema: *"Donde el arte y la esencia natural se encuentran."*

- **Ubicación:** Campo Quijano, Salta (Argentina).
- **Instagram:** [@camelliaa444](https://instagram.com/camelliaa444). Los pedidos y encargos se hacen **por mensaje directo (MD)** en Instagram. También se hacen piezas personalizadas.
- **Sitio publicado:** https://camellia-accesorios.emad15ch.workers.dev
- **Repositorio:** https://github.com/SINCe03/camellia-accesorios

No tiene backend: todo el contenido vive en archivos del proyecto. Está hecha con Vite y React 19, sin router (las secciones se navegan con anclas).

## Cómo correrla

Requisitos: Node.js 20 o superior y npm.

```bash
npm install      # instala dependencias
npm run dev      # servidor de desarrollo en http://localhost:5173
npm run build    # genera la versión de producción en dist/
npm run preview  # sirve el build generado para revisarlo
npm run lint     # revisa el código con oxlint
```

## Secciones del sitio

En el orden en que aparecen, con sus anclas:

1. **Inicio** (`#top`): hero con el lema y los valores de la marca (hecho a mano).
2. **Catálogo** (`#catalogo`): productos con filtro por categoría. Cada producto abre una ventana con el detalle.
3. **Tu piedra** (`#quiz`): quiz de piedras (ver más abajo).
4. **Piedras** (`#piedras`): las piedras que se usan y su significado.
5. **Cuidados** (`#faq`): cuidados de las piezas y preguntas frecuentes (ver más abajo).
6. **Contacto** (`#contacto`): cómo pedir, con Instagram y, si está configurado, WhatsApp.

El menú de navegación (en el header y en el footer) lleva a estas secciones.

## Funcionalidades

### Quiz "Tu piedra"

Hace tres preguntas y sugiere una piedra y las piezas que la llevan:

- Preguntas 1 (qué estás buscando) y 2 (cómo te sentís): cada opción tiene `scores` en `src/data/quiz.js`, que dan 2 puntos a su piedra principal y 1 punto a dos piedras afines. Gana la piedra con más puntos (función `computeIntention`).
- Pregunta 3 (cómo te gusta llevarla) no suma puntos: solo ordena las piezas para mostrar primero la categoría elegida (collar, strap, pulsera) o ninguna preferencia.
- Si hay empate, gana la principal de la pregunta 1, después la de la pregunta 2.
- Para que una respuesta pese más o menos, cambiá los puntos en `scores`.

El resultado muestra la piedra (nombre, frase, significado e imagen) y sus piezas. Cada pieza tiene "Ver pieza", que abre el mismo detalle del catálogo.

**Dónde editar:** todo el contenido del quiz está en `src/data/quiz.js`:

- `intentions`: las intenciones, cada una con `id`, `label` y `stoneId` (la piedra que le corresponde). Si cambiás una piedra, tiene que existir en `src/data/stones.js`.
- `questions`: las tres preguntas, con sus opciones. Cada opción de las preguntas 1 y 2 tiene `intentionId`, que debe coincidir con un `id` de `intentions`. En la pregunta 3, `category` puede ser `null`.

El componente (`src/components/Quiz/`) no tiene textos ni reglas fijas: si querés cambiar preguntas o puntajes, se hace en ese archivo.

### Lista de consulta (♡)

Cada pieza tiene un botón de corazón (en la tarjeta del catálogo y en el detalle) para agregarla a la **lista de consulta**. El contador ♡ del header muestra cuántas piezas hay y abre la lista.

- La lista se guarda **en el navegador** (`localStorage`, clave `camellia:consulta`). Se mantiene al recargar la página, pero es propia de cada navegador y dispositivo. Si los datos guardados están dañados o tienen piezas que ya no existen, se descartan sin romper la página.
- Desde la lista se puede quitar una pieza, vaciarla o consultar por Instagram o WhatsApp.
- **Consultar por Instagram** copia al portapapeles un mensaje con la lista de piezas y abre Instagram. El mensaje se pega en el chat del MD (Instagram no permite precargarlo desde un link).
- La lista se guarda como un array de ids en `src/context/FavoritesProvider.jsx`. Los datos de cada pieza vienen de `src/data/products.js`.

### Cuidados y preguntas frecuentes (FAQ)

La sección **Cuidados** (`#faq`) tiene dos bloques desplegables ("Cuidados de tu pieza" y "Preguntas frecuentes") que se abren con el teclado o el mouse.

**Dónde editar:** `src/data/faq.js`.

- `care`: lista de `{ id, title, text }` con los cuidados de las piezas (tanza elástica, agua y deporte, perfumes, limpieza, etc.).
- `faq`: lista de `{ id, question, answer }` con las preguntas frecuentes.

> Confirmado por la dueña: entregas en persona y pago en efectivo o por transferencia. **TODO:** completar en `src/data/faq.js` los **tiempos y medidas**. No agregar estos datos sin confirmarlos.

### Vista previa al compartir (og-image)

Cuando alguien comparte el link en WhatsApp, Instagram o redes, aparece una imagen de vista previa con el título y la descripción de la marca.

- La imagen es `public/og-image.jpg` (1200 x 630 px, fondo crema con el logo centrado).
- Los metadatos (`og:*`, `twitter:*` y `<meta name="description">`) están en `index.html`. Las URLs apuntan a `https://camellia-accesorios.emad15ch.workers.dev/`. Si cambia el dominio, actualizarlas ahí.

Si se cambia el logo, hay que regenerar `public/og-image.jpg`. Para regenerarla se usa ffmpeg (no es una dependencia del proyecto): el logo `public/images/brand/logo.jpg` se escala a unos 420 px de alto y se centra sobre un fondo de color `#F7F2EA`.

### Botón flotante de Instagram

Un botón redondo fijo abajo a la derecha lleva a Instagram en otra pestaña. Está siempre visible en mobile y desktop, pero queda debajo del detalle de producto y de la lista de consulta, que se abren por encima. Se edita en `src/components/FloatingInstagram/`.

### WhatsApp (opcional)

Los botones de WhatsApp (en el detalle del producto, la lista de consulta, la sección de contacto y el footer) **solo aparecen si está completado el número**. Mientras `WHATSAPP_NUMBER` esté vacío, no se muestran.

Para activarlo, en `src/config/contact.js`:

```js
export const WHATSAPP_NUMBER = '5491112345678' // código de país, sin + ni espacios
```

La variable `hasWhatsapp` se calcula sola a partir de ese valor. No hace falta tocar nada más.

## Dónde editar

- **Productos**: `src/data/products.js`. Cada producto tiene `id` (igual al nombre de su imagen en `public/images/productos/`), nombre, categoría, piedras, materiales, descripción, imagen y precio. Un precio `null` muestra "Consultar precio". No inventar precios: si no están confirmados, dejar `null`. Las fotos van en WebP de 720 px de ancho: `ffmpeg -i foto.jpg -vf "scale=720:-2,hqdn3d=2" -c:v libwebp -quality 55 id.webp`.
- **Categorías**: `src/data/categories.js`.
- **Piedras y su significado**: `src/data/stones.js`. Las imágenes van en `public/images/info/`.
- **Quiz**: `src/data/quiz.js` (ver arriba).
- **Cuidados y preguntas frecuentes**: `src/data/faq.js` (ver arriba).
- **Contacto**: `src/config/contact.js`.
  - `INSTAGRAM_USER` es `camelliaa444`. Los pedidos van por Instagram.
  - `WHATSAPP_NUMBER` está vacío. Completarlo cuando la dueña confirme el número (ver "WhatsApp (opcional)"). // TODO
- **Imágenes**: van en `public/images/` (`brand/`, `info/`, `productos/`). Conviene que pesen alrededor de 300 KB para que la página cargue rápido.
- **Vista previa al compartir**: `public/og-image.jpg` e `index.html` (ver arriba).
- **Estilos**: los colores y tipografías están como variables en `src/index.css`. Cada componente tiene su propio archivo `.module.css`.

## Estructura

```
src/
  main.jsx, App.jsx, index.css
  config/      datos de contacto (contact.js)
  context/     contextos de React: modal de producto y lista de consulta
  hooks/       useProductModal, useFavorites
  data/        categorías, piedras, productos, quiz, cuidados y FAQ
               (todo se lee solo desde src/data/index.js)
  utils/       formateo de precios, portapapeles
  components/  Header, Hero, Catalog, ProductCard, ProductModal, Quiz,
               Stones, Care, Contact, FavoritesDrawer, FavoriteButton,
               FloatingInstagram, Toast, Footer...
public/
  images/      logo, piedras y productos
  og-image.jpg imagen para compartir el link
```

## Deploy

El sitio se publica en **Cloudflare Workers** (plan gratis, permite uso comercial): https://camellia-accesorios.emad15ch.workers.dev

- La configuración está en `wrangler.jsonc` (sirve la carpeta `dist`). En Cloudflare: Build command `npm run build`, Deploy command `npx wrangler deploy`.
- El proyecto está conectado al repositorio https://github.com/SINCe03/camellia-accesorios.
- **Cada push a la rama `main` publica una nueva versión automáticamente.** No hace falta subir nada a mano.
- El comando de build es `npm run build` y la carpeta de salida es `dist`.
- Antes de hacer push a `main`, conviene correr `npm run build` y `npm run lint` para evitar que el deploy falle.

## Próximas etapas

- **Supabase**: los componentes leen los datos solo desde `src/data/index.js`. Para migrar a una base de datos, ese archivo es el único que debería cambiar.
- **Datos pendientes con la dueña**: tiempos y medidas (en `src/data/faq.js`), y el número de WhatsApp (en `src/config/contact.js`).
