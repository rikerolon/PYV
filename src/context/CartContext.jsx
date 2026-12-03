import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { findProduct } from '../data/products';

function itemKey(product, variant) {
  return JSON.stringify([product.id, variant?.type ?? null, variant?.value ?? null]);
}

export default create(persist(
  set => ({
    items: [],
    addItem: (product, variant, quantity) => set(state => {
      const key = itemKey(product, variant);
      if (state.items.some(item => item.key === key)) {
        return { items: state.items.map(item => item.key === key ? { ...item, quantity: item.quantity + quantity } : item) };
      }
      return { items: [...state.items, { key, product, variant, quantity }] };
    }),
    removeItem: key => set(state => ({ items: state.items.filter(item => item.key !== key) })),
    updateQuantity: (key, quantity) => set(state => ({
      items: state.items.map(item => item.key === key ? { ...item, quantity } : item),
    })),
  }),
  {
    name: 'pyv-cart',
    version: 1,
    migrate: saved => {
      const items = new Map();
      for (const item of saved?.items ?? []) {
        const product = findProduct(String(item.product?.id));
        if (!product || !Number.isSafeInteger(item.quantity) || item.quantity < 1) continue;
        const variant = item.variant ? { type: item.variant.type, value: String(item.variant.value) } : null;
        const key = itemKey(product, variant);
        items.set(key, { key, product, variant, quantity: (items.get(key)?.quantity ?? 0) + item.quantity });
      }
      return { items: [...items.values()] };
    },
  },
));
