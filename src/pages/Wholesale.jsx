import { useState } from 'react';
import { Link } from 'react-router-dom';
import ContactAction from '../components/ContactAction';
import { imageFor } from '../data/imagery';

export default function Wholesale() {
  const [business, setBusiness] = useState('');
  const [canton, setCanton] = useState('');
  const [items, setItems] = useState('');
  const message = [
    'Hola, PYV. Quisiera una cotización al por mayor.',
    `Nombre del negocio: ${business.trim()}`.trimEnd(),
    `Cantón: ${canton.trim()}`.trimEnd(),
    'Productos, cantidades, tallas o colores:',
    items.trim(),
  ].join('\n').trimEnd();

  return (
    <div className="container page info-page">
      <div className="info-hero">
        <div>
          <p className="eyebrow">Distribución en Costa Rica</p>
          <h1>Venta mayorista</h1>
          <p className="intro">Insumos para zapaterías, talleres de reparación y otros comercios. Contanos qué necesitás reponer o incorporar a tu surtido.</p>
        </div>
        <img src={imageFor('mayoreo')} alt="" width="960" height="640" />
      </div>
      <section className="panel wholesale-panel" aria-labelledby="quote-title">
        <h2 id="quote-title">Armá tu cotización</h2>
        <p>Agregá los datos que tengás a mano. También podés completar el mensaje en WhatsApp.</p>
        <div className="quote-fields">
          <label>Nombre del negocio <input value={business} maxLength={120} onChange={event => setBusiness(event.target.value)} /></label>
          <label>Cantón <input value={canton} maxLength={100} onChange={event => setCanton(event.target.value)} /></label>
          <label className="quote-items">Productos y cantidades
            <textarea rows={3} value={items} maxLength={1000} placeholder="Ej. 12 plantillas para tenis, talla 40" onChange={event => setItems(event.target.value)} />
          </label>
        </div>
        <ContactAction label="Cotizar por WhatsApp" message={message} />
        <Link to="/productos" className="text-link continue">Revisar el catálogo</Link>
      </section>
    </div>
  );
}
