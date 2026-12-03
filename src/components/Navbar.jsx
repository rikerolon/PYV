import { NavLink } from 'react-router-dom';
import useCartStore from '../context/CartContext';

export default function Navbar() {
  const count = useCartStore(state => state.items.reduce((total, item) => total + item.quantity, 0));
  return (
    <header className="site-header">
      <div className="container header-inner">
        <NavLink className="brand" to="/" end>PYV <span>Renovador del Calzado</span></NavLink>
        <nav aria-label="Menú principal">
          <NavLink to="/productos">Catálogo</NavLink>
          <NavLink to="/mayoreo">Venta mayorista</NavLink>
          <NavLink to="/carrito">Mi pedido{count > 0 && ` (${count})`}</NavLink>
        </nav>
      </div>
    </header>
  );
}
