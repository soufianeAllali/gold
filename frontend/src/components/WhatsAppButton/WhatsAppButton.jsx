import { MessageCircle } from 'lucide-react';
import { whatsappUrl } from '../../data/siteData';

export default function WhatsAppButton() {
  return (
    <a
      className="whatsapp-button"
      href={whatsappUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="Écrire à Maison Vitchi sur WhatsApp"
    >
      <MessageCircle size={24} />
    </a>
  );
}
