# PYV Renovador del Calzado

Catálogo de insumos para calzado y cotizaciones por unidad o al por mayor.

## Desarrollo

```sh
npm ci
npm run dev
npm run build
```

Copiá `.env.example` a `.env.local` para probar los enlaces comerciales con los datos de PYV.

## Contenido del sitio

- `src/data/products.js` contiene las categorías, fichas, tallas y colores.
- `src/index.css` concentra la paleta y los estilos.
- `src/assets/` contiene imágenes ilustrativas generadas para la portada, el catálogo, la guía y mayoreo. Usá fotos verificadas de PYV para representar productos y empaques reales.
- [Referentes comerciales](docs/referentes-comerciales.md) documenta la investigación detrás del catálogo y la navegación.

## Publicación en Vercel

Seleccioná Vite como framework y `dist` como directorio de salida. `vercel.json` permite abrir el catálogo, las fichas y la página mayorista desde un enlace directo.

- `VITE_PYV_WHATSAPP`: número público comercial con código 506 y ocho dígitos. Si falta, el sitio permite copiar la consulta.
- `VITE_PYV_INSTAGRAM`: usuario comercial de Instagram. El pie de página muestra el enlace cuando está configurado.

Las variables de Vite son públicas y requieren volver a compilar después de cambiarlas. Antes de publicar, confirmá el catálogo, colores, tallas y materiales con PYV, y probá el envío de una consulta unitaria y de una cotización mayorista desde el celular.
