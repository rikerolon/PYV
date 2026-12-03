import { Link } from 'react-router-dom';
import { imageFor } from '../data/imagery';

const topics = [
  ['Cambiar una plantilla', 'Usá tu talla como punto de partida. Si tenés la plantilla anterior, podés comparar su forma y tamaño con lo que necesitás.', '/productos?cat=plantillas', 'Ver plantillas'],
  ['Proteger la suela', 'Indicá de qué material es la suela y en qué parte querés colocar el protector para consultar si es compatible.', '/productos?cat=antideslizante', 'Ver protectores'],
  ['Renovar el color', 'Buscá un tono en la carta y, al consultar, indicá el material, el color actual y el color que querés lograr.', '/producto/tinte-calzado', 'Ver carta de tintes'],
  ['Elegir un esmalte', 'El esmalte se ofrece para el acabado. Antes de pedir, consultá si sirve para el material y el resultado que buscás.', '/productos?cat=esmaltes', 'Ver esmaltes'],
];

const questions = [
  ['¿Cómo hago un pedido?', 'Elegí el producto, la variante y la cantidad. Agregalo a Mi pedido y enviá la consulta. PYV confirma el precio, la disponibilidad y las opciones de entrega antes de cerrar el pedido.'],
  ['¿Cómo cotizo para un negocio?', 'Abrí Venta mayorista e indicá el nombre del negocio, el cantón, los productos y las cantidades aproximadas. Podés incluir tallas o colores.'],
  ['¿Los colores se ven igual en persona?', 'La carta muestra referencias. El tono que ves puede variar según la pantalla y el acabado depende del material. Consultá con PYV si necesitás igualar un color.'],
];

export default function Guide() {
  return (
    <div className="container page info-page">
      <div className="info-hero">
        <div>
          <p className="eyebrow">Guía de compra</p>
          <h1>¿Qué necesita tu calzado?</h1>
          <p className="intro">Empezá por lo que querés cambiar y revisá qué datos conviene tener a mano antes de pedir.</p>
        </div>
        <img src={imageFor('guia-calzado')} alt="" width="960" height="640" />
      </div>
      <section className="guide-grid" aria-label="Cómo elegir un producto">
        {topics.map(([title, description, url, label]) => (
          <article className="panel" key={title}>
            <h2>{title}</h2>
            <p>{description}</p>
            <Link className="text-link" to={url}>{label}</Link>
          </article>
        ))}
      </section>
      <section className="faq" aria-labelledby="faq-title">
        <h2 id="faq-title">Preguntas frecuentes</h2>
        {questions.map(([question, answer]) => (
          <details key={question}><summary>{question}</summary><p>{answer}</p></details>
        ))}
      </section>
    </div>
  );
}
