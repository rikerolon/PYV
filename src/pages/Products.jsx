import { Link, useSearchParams } from 'react-router-dom';
import { CATEGORIES, PRODUCTS } from '../data/products';

function normalize(text) {
  return text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
}

export default function Products() {
  const [params, setParams] = useSearchParams();
  const category = CATEGORIES.find(item => item.id === params.get('cat'));
  const categoryId = category?.id ?? '';
  const query = params.get('q') ?? '';
  const products = PRODUCTS.filter(product =>
    (!categoryId || product.category === categoryId) &&
    normalize(`${product.name} ${product.description} ${product.category}`).includes(normalize(query.trim()))
  );

  function setFilter(key, value) {
    const updated = new URLSearchParams(params);
    if (value) updated.set(key, value);
    else updated.delete(key);
    setParams(updated, { replace: true });
  }

  return (
    <div className="container page">
      <h1>{category?.label ?? 'Catálogo'}</h1>
      <p className="intro">Elegí un producto para consultar su precio y disponibilidad.</p>
      <div className="catalog-filters">
        <label>Buscar producto <input type="search" value={query} onChange={event => setFilter('q', event.target.value)} /></label>
        <label>Categoría
          <select value={categoryId} onChange={event => setFilter('cat', event.target.value)}>
            <option value="">Todas</option>
            {CATEGORIES.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}
          </select>
        </label>
      </div>
      {products.length ? (
        <div className="product-grid">
          {products.map(product => (
            <Link className="catalog-card product-card" key={product.id} to={`/producto/${product.slug}`}>
              <p className="product-category">{CATEGORIES.find(item => item.id === product.category).label}</p>
              <h2>{product.name}</h2>
              <p>{product.description}</p>
              <span className="text-link">Ver producto</span>
            </Link>
          ))}
        </div>
      ) : <p role="status">No encontramos productos. Probá con otra búsqueda o categoría.</p>}
    </div>
  );
}
