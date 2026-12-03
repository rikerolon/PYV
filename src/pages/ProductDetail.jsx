import { useState } from 'react';
import { Link } from 'react-router-dom';
import { findProduct, CATEGORIES } from '../data/products';
import { imageFor } from '../data/imagery';
import useCartStore from '../context/CartContext';

export default function ProductDetail({ id }) {
  const product = findProduct(id);
  const addItem = useCartStore(state => state.addItem);
  const [variant, setVariant] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [status, setStatus] = useState('');

  if (!product) return <div className="container page"><h1>Producto no encontrado</h1><Link to="/productos" className="button">Ver catálogo</Link></div>;

  const kind = product.variants.type;
  const isColor = kind === 'color';
  const sizes = kind === 'size-dual' ? product.variants.sizeGroups.flatMap(group => group.sizes) : product.variants.sizes;
  const options = isColor ? product.variants.colors.map(color => color.name) : sizes;
  const category = CATEGORIES.find(item => item.id === product.category);

  function submit(event) {
    event.preventDefault();
    if (options && !options.some(option => String(option) === variant)) return;
    if (!Number.isSafeInteger(quantity) || quantity < 1) return;
    addItem(product, options ? { type: isColor ? 'color' : 'size', value: variant } : null, quantity);
    setStatus(`Agregaste ${quantity} a tu pedido.`);
  }

  return (
    <div className="container page">
      <nav className="breadcrumbs" aria-label="Ruta del producto">
        <Link to="/productos">Catálogo</Link>
        <Link to={`/productos?cat=${category.id}`}>{category.label}</Link>
      </nav>
      <div className="product-detail">
        <figure className="detail-photo">
          <img src={imageFor(product.slug)} alt="" width="880" height="660" />
          <figcaption>Imagen ilustrativa del tipo de producto</figcaption>
        </figure>
        <div className="detail-content">
          <p className="eyebrow">{category.label}</p>
          <h1>{product.name}</h1>
          <p className="intro">{product.description}</p>
          <form className="panel order-form" onSubmit={submit}>
            {options && (
              <label>{isColor ? 'Color' : 'Talla'}
                <select required value={variant} onChange={event => { setVariant(event.target.value); setStatus(''); }}>
                  <option value="">Seleccioná una opción</option>
                  {options.map(option => <option key={option}>{option}</option>)}
                </select>
              </label>
            )}
            {isColor && (
              <div className="color-picker" role="group" aria-label="Carta de colores">
                {product.variants.colors.map(color => (
                  <button type="button" key={color.name} title={color.name} aria-label={color.name} aria-pressed={variant === color.name}
                    style={{ background: color.hex }} onClick={() => { setVariant(color.name); setStatus(''); }} />
                ))}
              </div>
            )}
            <label>Cantidad <input type="number" min="1" step="1" required value={quantity || ''} onChange={event => { setQuantity(event.target.valueAsNumber); setStatus(''); }} /></label>
            <p className="muted">Precio y disponibilidad por confirmar con PYV.</p>
            <div className="actions">
              <button className="button" type="submit">Agregar al pedido</button>
              <Link className="button secondary" to="/carrito">Ver mi pedido</Link>
            </div>
            <p className={status ? "order-confirmation" : "sr-only"} role="status">{status}</p>
          </form>
          <Link to="/guia" className="text-link continue">Ver guía de compra</Link>
        </div>
      </div>
    </div>
  );
}
