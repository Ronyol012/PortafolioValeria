import React from 'react';
import { MessageCircle } from 'lucide-react';

const WhatsAppButton: React.FC = () => {
  const open = () => {
    const msg = encodeURIComponent('Hola Valentina, me interesa conocer más sobre tus servicios fotográficos.');
    window.open(`https://wa.me/573001234567?text=${msg}`, '_blank');
  };

  return (
    <button
      onClick={open}
      aria-label="Contactar por WhatsApp"
      className="fixed bottom-8 right-8 z-40 w-12 h-12 bg-[#25D366] flex items-center justify-center shadow-xl hover:scale-110 hover:bg-[#1ebe5d] transition-all duration-300"
    >
      <MessageCircle className="w-5 h-5 text-white" strokeWidth={2} />
    </button>
  );
};

export default WhatsAppButton;
