import { Link } from 'react-router-dom';
import { instagramUrl, whatsAppUrl } from '../data/business';

export default function Footer() {
  const contact = whatsAppUrl('Hola, PYV. Tengo una consulta sobre su catálogo.');
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div><strong>PYV Renovador del Calzado</strong><p>Distribuidora familiar en Costa Rica</p></div>
        <nav aria-label="Información de PYV">
          <Link to="/productos">Catálogo</Link>
          <Link to="/guia">Guía de compra</Link>
          <Link to="/mayoreo">Venta mayorista</Link>
          {instagramUrl && <a href={instagramUrl}>Instagram</a>}
          {contact && <a href={contact}>WhatsApp</a>}
        </nav>
      </div>
    </footer>
  );
}
