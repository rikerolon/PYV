import { Link } from 'react-router-dom';
import { CATEGORIES, TINT_COLORS } from '../data/products';
import shoeCare from '../assets/cuidado-del-calzado.webp';

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">Distribuidora familiar en Costa Rica</p>
            <h1>Insumos para renovar tu calzado</h1>
            <p className="intro">Plantillas, tintes, esmaltes y protectores para suela. Comprá por unidad o cotizá para tu negocio.</p>
            <div className="actions">
              <Link className="button accent" to="/productos">Ver catálogo</Link>
              <Link className="button secondary" to="/mayoreo">Cotizar al por mayor</Link>
            </div>
          </div>
          <img className="hero-photo" src={shoeCare} alt="" width="1200" height="900" fetchPriority="high" />
        </div>
      </section>

      <section className="container page" aria-labelledby="categorias">
        <h2 id="categorias">Explorá el catálogo</h2>
        <div className="category-grid">
          {CATEGORIES.map(category => (
            <Link key={category.id} className="catalog-card category-card" to={`/productos?cat=${category.id}`}>
              <h3>{category.label}</h3>
              <p>{category.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="container home-feature" aria-labelledby="carta-de-colores">
        <div className="feature-copy">
          <h2 id="carta-de-colores">Carta de colores</h2>
          <p>Explorá los tonos del tinte para calzado y elegí el que querés consultar.</p>
          <Link className="button secondary" to="/producto/tinte-calzado">Ver tintes</Link>
        </div>
        <div className="swatch-board" aria-hidden="true">
          {TINT_COLORS.map(color => <span key={color.name} style={{ background: color.hex }} />)}
        </div>
      </section>

      <section className="container wholesale-banner" aria-labelledby="venta-mayorista">
        <div>
          <h2 id="venta-mayorista">Insumos para tu negocio</h2>
          <p>Cotizaciones para zapaterías, talleres de reparación y comercios.</p>
        </div>
        <Link className="button accent" to="/mayoreo">Ver venta mayorista</Link>
      </section>
    </>
  );
}
