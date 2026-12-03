import { Link, useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { CATEGORIES, PRODUCTS } from '../data/products';

function normalize(text) {
  return text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
}

export default function Products() {
  const [params, setParams] = useSearchParams();
  const category = CATEGORIES.find(item => item.id === params.get('cat'));
  const query = params.get('q') ?? '';
  const words = normalize(query.trim()).split(/\s+/);
  const products = PRODUCTS.filter(product => {
    const group = CATEGORIES.find(item => item.id === product.category);
    const colors = product.variants.colors?.map(color => color.name).join(' ') ?? '';
    const searchable = normalize(`${product.name} ${product.description} ${group.label} ${colors}`);
    return (!category || product.category === category.id) && words.every(word => searchable.includes(word));
  });

  function search(nextQuery) {
    const next = new URLSearchParams(params);
    if (nextQuery) next.set('q', nextQuery);
    else next.delete('q');
    setParams(next, { replace: true, preventScrollReset: true });
  }

  return (
    <div className="container page catalog-page">
      <div className="catalog-heading">
        <div>
          {category && <Link className="text-link catalog-parent" to="/productos">Catálogo</Link>}
          <h1>{category?.label ?? 'Catálogo'}</h1>
          <p className="intro">{category?.summary ?? 'Encontrá insumos para restaurar el color, proteger la suela o cambiar las plantillas.'}</p>
        </div>
        <Link className="button secondary" to="/mayoreo">Compras al por mayor</Link>
      </div>

      <div className="catalog-tools">
        <label className="catalog-search">
          Buscar en el catálogo
          <input type="search" placeholder="Ej. plantilla para tenis o tinte negro" value={query} onChange={event => search(event.target.value)} />
        </label>
        <nav className="category-pills" aria-label="Categorías del catálogo">
          {[{ id: '', label: 'Todos' }, ...CATEGORIES].map(item => {
            const next = new URLSearchParams(params);
            if (item.id) next.set('cat', item.id);
            else next.delete('cat');
            const active = (category?.id ?? '') === item.id;
            return (
              <Link key={item.id} className={active ? 'selected' : ''} aria-current={active ? 'true' : undefined}
                to={{ pathname: '/productos', search: next.toString() }} preventScrollReset>
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="catalog-results">
        <p role="status">{products.length === 1 ? '1 producto' : `${products.length} productos`}</p>
        {!!products.length && <p className="photo-note">Imágenes ilustrativas</p>}
      </div>
      {products.length ? (
        <div className="product-grid">
          {products.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}
        </div>
      ) : (
        <div className="panel empty-state">
          <h2>No encontramos productos</h2>
          <p>Probá con otro nombre o repasá el catálogo completo.</p>
          <Link className="button" to="/productos">Limpiar filtros</Link>
        </div>
      )}
    </div>
  );
}
