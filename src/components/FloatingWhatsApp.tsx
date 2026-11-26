import { MessageCircle } from 'lucide-react';
import { DEFAULT_WA_MESSAGE, buildWhatsAppUrl } from '../data/travelData';

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl(DEFAULT_WA_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat Admin Natura Tour & Travel via WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-900/25 transition-transform duration-150 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span className="text-sm font-semibold whitespace-nowrap">Chat WhatsApp</span>
    </a>
  );
}
