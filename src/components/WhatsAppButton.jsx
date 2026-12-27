import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      aria-label="Chat on WhatsApp"
      className="wa-pulse fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-white shadow-xl flex items-center justify-center transition-transform hover:scale-105"
    >
      <MessageCircle className="w-6 h-6 fill-current" />
    </button>
  );
}
