'use client';

import { MessageCircle } from 'lucide-react';
import { useState } from 'react';

export default function WhatsAppButton() {
  const [isHovered, setIsHovered] = useState(false);

  const phoneNumber = '+14158346442';
  const message = 'Hello! I would like to inquire about your services.';

  const handleClick = () => {
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <button
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-[#25D366] hover:bg-[#20BA5A] text-white rounded-full shadow-2xl transition-all duration-300 ease-in-out group"
      style={{
        padding: isHovered ? '14px 24px 14px 16px' : '16px',
        boxShadow: '0 8px 24px rgba(37, 211, 102, 0.4)',
      }}
      aria-label="Contact us on WhatsApp"
    >
      <div className="relative">
        <MessageCircle
          className="w-7 h-7 transition-transform duration-300 group-hover:scale-110"
          fill="currentColor"
        />
        <span className="absolute -top-1 -right-1 w-3 h-3 bg-white rounded-full animate-ping" />
        <span className="absolute -top-1 -right-1 w-3 h-3 bg-white rounded-full" />
      </div>

      <span
        className={`font-medium whitespace-nowrap transition-all duration-300 overflow-hidden ${
          isHovered ? 'max-w-[200px] opacity-100' : 'max-w-0 opacity-0'
        }`}
      >
        Chat with us
      </span>
    </button>
  );
}
