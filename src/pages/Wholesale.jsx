import { Link } from 'react-router-dom';
import ContactAction from '../components/ContactAction';

const message = [
  'Hola, PYV. Quisiera una cotización al por mayor.',
  'Nombre del negocio:',
  'Cantón:',
  'Productos, tallas o colores:',
  'Cantidad aproximada:',
].join('\n');

export default function Wholesale() {
  return (
    <div className="container page">
      <h1>Venta mayorista</h1>
      <p className="intro">Distribuimos insumos para zapaterías, talleres de reparación y comercios en Costa Rica.</p>
      <div className="panel wholesale-panel">
        <h2>Pedí una cotización</h2>
        <p>Indicá el nombre de tu negocio, cantón y qué productos necesitás, con tallas, colores y cantidades aproximadas. Así podemos confirmar presentaciones, disponibilidad y entrega.</p>
        <ContactAction label="Cotizar por WhatsApp" message={message} />
        <Link to="/productos" className="text-link continue">Ver catálogo</Link>
      </div>
    </div>
  );
}
