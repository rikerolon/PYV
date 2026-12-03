const files = import.meta.glob('../assets/*.webp', { eager: true, import: 'default', query: '?url' });

export const imageFor = name => files[`../assets/${name}.webp`];
