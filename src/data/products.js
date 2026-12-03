export const CATEGORIES = [
  { id: 'plantillas', label: 'Plantillas', summary: 'Tres modelos para calzado de uso diario y tenis.' },
  { id: 'antideslizante', label: 'Antideslizantes', summary: 'Protectores para la suela del calzado.' },
  { id: 'tintes', label: 'Tintes', summary: 'Opciones para renovar el color del calzado.' },
  { id: 'esmaltes', label: 'Esmaltes', summary: 'Acabados en negro y café.' },
];

// Tallas para calzado adulto
export const ADULT_SIZES = [34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44];
// Tallas para pie pequeño (niños)
export const KIDS_SIZES = [20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33];

// Colores para tintes
export const TINT_COLORS = [
  { name: 'Negro', hex: '#000000' },
  { name: 'Blanco', hex: '#FFFFFF', border: true },
  { name: 'Café', hex: '#8B4513' },
  { name: 'Terracota', hex: '#E2725B' },
  { name: 'Vaqueta', hex: '#C4A882' },
  { name: 'Beige', hex: '#F5F5DC', border: true },
  { name: 'Arena', hex: '#C2B280' },
  { name: 'Cordovan', hex: '#814141' },
  { name: 'Vino', hex: '#722F37' },
  { name: 'Rojo', hex: '#FF0000' },
  { name: 'Gris Claro', hex: '#D3D3D3' },
  { name: 'Gris Oscuro', hex: '#696969' },
  { name: 'Azul Rey', hex: '#4169E1' },
  { name: 'Azul Oscuro', hex: '#00008B' },
  { name: 'Turquesa', hex: '#40E0D0' },
  { name: 'Celeste', hex: '#87CEEB' },
  { name: 'Lila', hex: '#C8A2C8' },
  { name: 'Morado', hex: '#800080' },
  { name: 'Amarillo', hex: '#FFFF00', border: true },
  { name: 'Verde Musgo', hex: '#8A9A5B' },
  { name: 'Verde', hex: '#008000' },
  { name: 'Rosado Claro', hex: '#FFB6C1' },
  { name: 'Rosado Fuerte', hex: '#FF69B4' },
  { name: 'Fucsia', hex: '#FF00FF' },
];

// Colores para esmaltes
export const ENAMEL_COLORS = [
  { name: 'Negro', hex: '#000000' },
  { name: 'Café', hex: '#8B4513' },
];

export const PRODUCTS = [
  {
    id: 1,
    slug: 'plantilla-perforada',
    name: 'Plantilla perforada',
    category: 'plantillas',
    description: 'Plantilla de reemplazo perforada para calzado.',
    variants: { type: 'size', sizes: ADULT_SIZES },
  },
  {
    id: 2,
    slug: 'plantilla-tenis',
    name: 'Plantilla para tenis',
    category: 'plantillas',
    description: 'Plantilla de reemplazo para tenis.',
    variants: { type: 'size', sizes: ADULT_SIZES },
  },
  {
    id: 3,
    slug: 'plantilla-negra',
    name: 'Plantilla negra',
    category: 'plantillas',
    description: 'Plantilla negra en tallas pequeñas y grandes.',
    variants: {
      type: 'size-dual',
      sizeGroups: [
        { label: 'Tallas pequeñas', sizes: KIDS_SIZES },
        { label: 'Tallas grandes', sizes: ADULT_SIZES },
      ],
    },
  },
  {
    id: 4,
    slug: 'antideslizante',
    name: 'Protector antideslizante',
    category: 'antideslizante',
    description: 'Protector para la suela. Consultá la compatibilidad y la forma de aplicación.',
    variants: { type: 'none' },
  },
  {
    id: 5,
    slug: 'tinte-calzado',
    name: 'Tinte para calzado',
    category: 'tintes',
    description: 'Para renovar el color del calzado. Antes de pedirlo, indicá el material para confirmar cuál opción te sirve.',
    variants: { type: 'color', colors: TINT_COLORS },
  },
  {
    id: 6,
    slug: 'esmalte-calzado',
    name: 'Esmalte para calzado',
    category: 'esmaltes',
    description: 'Esmalte para el acabado del calzado. Consultá qué materiales admite.',
    variants: { type: 'color', colors: ENAMEL_COLORS },
  },
];

export function findProduct(idOrSlug) {
  return PRODUCTS.find(product => String(product.id) === idOrSlug || product.slug === idOrSlug);
}
