# PYV Renovador del Calzado

Catálogo de insumos para calzado y cotizaciones por unidad o al por mayor.

## Desarrollo

```sh
npm install
npm run dev
npm run build
```

## Publicación en Vercel

Seleccioná Vite como framework y `dist` como directorio de salida. `vercel.json` permite abrir el catálogo, las fichas y la página mayorista desde un enlace directo.

- `VITE_PYV_WHATSAPP`: número público comercial con código 506 y ocho dígitos. Si falta, el sitio permite copiar la consulta.
- `VITE_PYV_INSTAGRAM`: usuario comercial de Instagram. El pie de página muestra el enlace cuando está configurado.

Las variables de Vite son públicas y requieren volver a compilar después de cambiarlas. Antes de publicar, confirmá el catálogo, colores, tallas y materiales con PYV, y probá el envío de una consulta unitaria y de una cotización mayorista desde el celular.
