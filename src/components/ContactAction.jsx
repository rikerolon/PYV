import { useState } from 'react';
import { whatsAppUrl } from '../data/business';

export default function ContactAction({ message, label }) {
  const [status, setStatus] = useState('');
  const url = whatsAppUrl(message);

  if (url) return <a className="button" href={url} target="_blank" rel="noreferrer">{label}</a>;

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(message);
      setStatus('Mensaje copiado');
    } catch {
      setStatus('Podés seleccionar y copiar el mensaje del recuadro.');
    }
  }

  return (
    <div className="contact-draft">
      <label>
        Mensaje para PYV
        <textarea readOnly rows={4} value={message} />
      </label>
      <button className="button" onClick={copyMessage}>Copiar mensaje</button>
      <p className="muted" role="status">{status || 'El canal de WhatsApp de PYV está pendiente de configuración.'}</p>
    </div>
  );
}
