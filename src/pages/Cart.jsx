import { Link } from 'react-router-dom';
import ContactAction from '../components/ContactAction';
import { imageFor } from '../data/imagery';
import useCartStore from '../context/CartContext';

export default function Cart() {
  const { items, removeItem, updateQuantity } = useCartStore();

  const lines = items.map(({ product, variant, quantity }) =>
    `- ${quantity} × ${product.name}${variant ? ` (${variant.type === 'size' ? 'Talla' : 'Color'} ${variant.value})` : ''}`
  );
  const message = ['Hola, PYV. Quisiera consultar este pedido:', ...lines, '', '¿Me confirman precio en colones, disponibilidad y opciones de entrega?'].join('\n');

  return (
    <div className="container page">
      <h1>Mi pedido</h1>
      {items.length ? (
        <>
          <ul className="order-list">
            {items.map(({ key, product, variant, quantity }) => (
              <li key={key} className="panel order-row">
                <div className="order-item">
                  <img src={imageFor(product.slug)} alt="" width="84" height="63" />
                  <div><Link className="text-link" to={`/producto/${product.slug}`}>{product.name}</Link>{variant && <p className="muted">{variant.type === 'size' ? 'Talla' : 'Color'} {variant.value}</p>}</div>
                </div>
                <div className="actions qty">
                  <button type="button" aria-label={`Reducir cantidad de ${product.name}`} disabled={quantity === 1} onClick={() => updateQuantity(key, quantity - 1)}>−</button>
                  <span aria-label="Cantidad">{quantity}</span>
                  <button type="button" aria-label={`Aumentar cantidad de ${product.name}`} onClick={() => updateQuantity(key, quantity + 1)}>+</button>
                  <button type="button" onClick={() => removeItem(key)}>Quitar</button>
                </div>
              </li>
            ))}
          </ul>
          <p className="intro">PYV confirma el precio, la disponibilidad y la entrega antes de cerrar el pedido.</p>
          <ContactAction key={message} label="Consultar pedido por WhatsApp" message={message} />
        </>
      ) : <p>Tu pedido está vacío.</p>}
      <Link to="/productos" className="text-link continue">Seguir viendo el catálogo</Link>
    </div>
  );
}
