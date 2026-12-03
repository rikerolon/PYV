import { Link } from 'react-router-dom';
import { CATEGORIES, TINT_COLORS } from '../data/products';

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div>
            <p className="eyebrow">Distribuidora familiar en Costa Rica</p>
            <h1>Insumos para renovar tu calzado</h1>
            <p className="intro">Plantillas, tintes, esmaltes y protectores para suela. Comprá por unidad o solicitá una cotización para tu negocio.</p>
            <div className="actions">
              <Link className="button" to="/productos">Ver catálogo</Link>
              <Link className="button secondary" to="/mayoreo">Cotizar al por mayor</Link>
            </div>
          </div>
          <Link className="tint-board" to="/producto/tinte-calzado">
            <div className="swatch-board" aria-hidden="true">
              {TINT_COLORS.map(color => <span key={color.name} style={{ background: color.hex }} />)}
            </div>
            <div className="board-label"><strong>Tintes para calzado</strong><span>Ver carta de colores</span></div>
          </Link>
        </div>
      </section>

      <section className="container page">
        <h2>Explorá el catálogo</h2>
        <div className="category-grid">
          {CATEGORIES.map(category => (
            <Link key={category.id} className="catalog-card" to={`/productos?cat=${category.id}`}>
              <h3>{category.label}</h3><p>{category.summary}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
