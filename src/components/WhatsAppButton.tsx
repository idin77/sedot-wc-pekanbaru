import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  const phoneNumber = '6285882448632'; // Indonesian format (no +)
  const message = 'Halo, saya ingin bertanya mengenai layanan sedot WC.';
  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 bg-green-500 p-4 rounded-full shadow-lg text-white hover:bg-green-600 transition z-50"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={32} />
    </a>
  );
}
