# CAMELLIA accesorios

Web de una sola página para **CAMELLIA accesorios**: accesorios hechos a mano con escallas de piedras naturales (collares, straps, llaveros, pulseras y recuerdos). Muestra el catálogo, el significado de las piedras y un contacto directo por WhatsApp e Instagram. No tiene backend: todo el contenido vive en archivos del proyecto.

Está hecha con Vite y React.

## Cómo correrla

Requisitos: Node.js 20 o superior y npm.

```bash
npm install      # instala dependencias
npm run dev      # servidor de desarrollo en http://localhost:5173
npm run build    # genera la versión de producción en dist/
npm run preview  # sirve el build generado para revisarlo
npm run lint     # revisa el código con oxlint
```

## Dónde editar

- **Productos**: `src/data/products.js`. Cada producto tiene `id` (igual al nombre de su imagen en `public/images/productos/`), nombre, categoría, piedras, materiales, descripción, imagen y precio. Un precio `null` muestra "Consultar precio".
- **Categorías**: `src/data/categories.js`.
- **Piedras y su significado**: `src/data/stones.js`. Las imágenes van en `public/images/info/`.
- **Contacto**: `src/config/contact.js`.
  - `WHATSAPP_NUMBER` está vacío y hay que completarlo con el número real (con código de país, sin `+`). // TODO
  - `INSTAGRAM_USER` es un valor de prueba. Reemplazarlo por el usuario real. // TODO
- **Imágenes**: van en `public/images/` (`brand/`, `info/`, `productos/`). Conviene que pesen alrededor de 300 KB para que la página cargue rápido.
- **Estilos**: los colores y tipografías están como variables en `src/index.css`. Cada componente tiene su propio archivo `.module.css`.

## Estructura

```
src/
  main.jsx, App.jsx, index.css
  config/      datos de contacto
  data/        categorías, piedras y productos
  utils/       formateo de precios
  components/  Header, Hero, Catalog, ProductCard, ProductModal, Stones, Contact, Footer...
public/
  images/      logo, piedras y productos
```

## Próximas etapas

- **Supabase**: los componentes leen los datos solo desde `src/data/index.js`. Para migrar a una base de datos, ese archivo es el único que debería cambiar.
- **Vercel**: el despliegue se hará conectando el repositorio a Vercel. `npm run build` es el comando de build y `dist` la carpeta de salida.
