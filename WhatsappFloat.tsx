import { MessageCircle } from 'lucide-react';
import { WHATSAPP_NUMBER, type Translations } from '../i18n';

export function WhatsappFloat({ t }: { t: Translations }) {
  const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Bonjour Maison Safia, je souhaite réserver un soin.'
  )}`;

  return (
    <a
      href={waLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.whatsappFloat}
      className="fixed bottom-5 end-5 z-40 flex items-center gap-2 rounded-full bg-terracotta px-4 py-3.5 text-ivory shadow-softer transition-all hover:bg-terracotta-dark sm:px-5"
    >
      <MessageCircle className="h-6 w-6" />
      <span className="hidden text-sm font-medium sm:inline">{t.whatsappFloat}</span>
    </a>
  );
}
