import { NavLink } from 'react-router-dom';
import useCartStore from '../context/CartContext';

export default function Navbar() {
  const count = useCartStore(state => state.items.reduce((total, item) => total + item.quantity, 0));
  return (
    <header className="site-header">
      <div className="container header-inner">
        <NavLink className="brand" to="/" end>
          <span className="brand-mark">PYV</span>
          <span className="brand-name">Renovador<br /> del Calzado</span>
        </NavLink>
        <nav aria-label="Menú principal">
          <NavLink to="/productos">Catálogo</NavLink>
          <NavLink to="/guia">Guía de compra</NavLink>
          <NavLink to="/mayoreo">Venta mayorista</NavLink>
        </nav>
        <NavLink className="order-nav" to="/carrito">Mi pedido{count > 0 && <span className="order-count"> {count}</span>}</NavLink>
      </div>
    </header>
  );
}
