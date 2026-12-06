import {MessageCircle} from 'lucide-react';
import {buildWhatsAppUrl} from '../config/siteConfig';

export function FloatingWhatsApp() {
  const url = buildWhatsAppUrl(
    'Olá, Douglas! Conheci seu site e gostaria de informações sobre as aulas de música.'
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar com o Professor Douglas pelo WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex h-12 items-center gap-2.5 rounded-md border border-white/15 bg-[#0A192F] px-3.5 text-sm font-medium text-white shadow-md transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#112647]"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="hidden whitespace-nowrap sm:inline">WhatsApp</span>
    </a>
  );
}
