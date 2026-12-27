import { useEffect } from 'react';
import { X } from 'lucide-react';

export default function LightboxModal({ item, onClose }) {
  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-berryDark/95 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        aria-label="Close"
        className="absolute top-5 right-5 w-10 h-10 border border-white/30 text-white hover:bg-white hover:text-berryDark transition-colors flex items-center justify-center"
      >
        <X className="w-5 h-5" />
      </button>
      <div className="max-w-3xl w-full bg-blush p-3" onClick={(e) => e.stopPropagation()}>
        <img
          src={item.image}
          alt={item.title}
          className="w-full max-h-[75vh] object-contain bg-berryDark"
        />
        <p className="font-serif text-xl text-berry text-center py-3">{item.title}</p>
      </div>
    </div>
  );
}
