import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import Reveal from '../components/Reveal';
import { CATEGORIES, PRODUCTS, TINT_COLORS } from '../data/products';
import { imageFor } from '../data/imagery';

export default function Home() {
  const featured = ['plantilla-tenis', 'tinte-calzado', 'antideslizante'].map(slug =>
    PRODUCTS.find(product => product.slug === slug)
  );

  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">Distribuidora familiar en Costa Rica</p>
            <h1>Insumos para <em>renovar</em> tu calzado</h1>
            <p className="intro">Plantillas, tintes, esmaltes y protectores para suela. Comprá por unidad o cotizá para tu negocio.</p>
            <div className="actions">
              <Link className="button accent" to="/productos">Ver catálogo</Link>
              <Link className="button secondary" to="/mayoreo">Cotizar al por mayor</Link>
            </div>
          </div>
          <div className="hero-media">
            <img className="hero-photo" src={imageFor('cuidado-del-calzado')} alt="" width="1200" height="900" fetchPriority="high" />
          </div>
        </div>
      </section>

      <Reveal className="container section-pad" aria-labelledby="categorias">
        <div className="section-heading">
          <h2 id="categorias">¿Qué necesitás?</h2>
          <Link className="text-link" to="/productos">Ver todo el catálogo</Link>
        </div>
        <div className="category-grid">
          {CATEGORIES.map(category => {
            const photo = PRODUCTS.find(product => product.category === category.id).slug;
            return (
              <Link key={category.id} className={`category-tile category-${category.id}`} to={`/productos?cat=${category.id}`}>
                <div className="tile-photo"><img src={imageFor(photo)} alt="" width="880" height="660" loading="lazy" /></div>
                <div className="category-caption">
                  <h3>{category.label}</h3>
                  <i className="chevron" aria-hidden="true" />
                </div>
              </Link>
            );
          })}
        </div>
      </Reveal>

      <Reveal className="container spotlight" aria-labelledby="carta-de-colores">
        <div className="spotlight-copy">
          <p className="eyebrow">Tintes para calzado</p>
          <h2 id="carta-de-colores">Encontrá tu color</h2>
          <p>Explorá los tonos de la carta y elegí cuál querés consultar.</p>
          <Link className="button accent" to="/producto/tinte-calzado">Ver carta de colores</Link>
        </div>
        <div className="swatch-board" aria-hidden="true">
          {TINT_COLORS.map(color => <span key={color.name} style={{ background: color.hex }} />)}
        </div>
      </Reveal>

      <Reveal className="container section-pad" aria-labelledby="seleccion">
        <div className="section-heading">
          <h2 id="seleccion">Del catálogo</h2>
          <Link className="text-link" to="/productos">Ver todos los productos</Link>
        </div>
        <div className="product-grid">
          {featured.map((product, index) => <ProductCard key={product.id} product={product} heading="h3" index={index} />)}
        </div>
      </Reveal>

      <Reveal className="container feature-grid" aria-label="Guía y venta mayorista">
        <article className="feature-tile">
          <img src={imageFor('guia-calzado')} alt="" width="960" height="640" loading="lazy" />
          <div>
            <h2>Elegí el insumo adecuado</h2>
            <p>Cómo comparar plantillas, protectores, tintes y esmaltes antes de pedir.</p>
            <Link className="button secondary" to="/guia">Ver guía de compra</Link>
          </div>
        </article>
        <article className="feature-tile wholesale-feature">
          <img src={imageFor('mayoreo')} alt="" width="960" height="640" loading="lazy" />
          <div>
            <h2>Insumos para tu negocio</h2>
            <p>Cotizá para tu zapatería, taller de reparación o comercio en Costa Rica.</p>
            <Link className="button accent" to="/mayoreo">Ver venta mayorista</Link>
          </div>
        </article>
      </Reveal>
    </>
  );
}
