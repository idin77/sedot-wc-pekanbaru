import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    question: "Bagaimana cara booking layanan?",
    answer: "Anda dapat menghubungi kami langsung melalui WhatsApp dengan menekan tombol yang tersedia di halaman ini, dan tim kami akan segera memproses permintaan Anda."
  },
  {
    question: "Apakah harga layanan transparan?",
    answer: "Ya, kami menjunjung tinggi transparansi harga. Biaya layanan akan diinformasikan berdasarkan jenis kebutuhan dan volume pekerjaan secara jelas sebelum kami memulai."
  },
  {
    question: "Di mana saja area layanan kami?",
    answer: "Kami melayani area yang luas. Silakan hubungi kami untuk memastikan apakah lokasi Anda masuk dalam jangkauan operasional kami."
  },
  {
    question: "Kapan tim kami bisa datang?",
    answer: "Kami menerima pesanan 24/7 dan kami siap merespons kebutuhan Anda secepat mungkin sesuai dengan antrian dan urgensi pekerjaan."
  }
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <motion.section 
      className="mt-16 bg-white p-8 rounded-xl shadow-md border"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="text-3xl font-bold mb-8 text-center text-blue-900">PERTANYAAN UMUM</h2>
      <div className="space-y-4">
        {faqData.map((item, index) => (
          <div key={index} className="border rounded-lg overflow-hidden">
            <button
              onClick={() => setActiveIndex(activeIndex === index ? null : index)}
              className="w-full flex justify-between items-center p-4 bg-gray-50 hover:bg-gray-100 transition font-semibold text-left"
            >
              {item.question}
              <ChevronDown 
                className={`transition-transform ${activeIndex === index ? 'rotate-180' : ''}`} 
              />
            </button>
            <AnimatePresence>
              {activeIndex === index && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                >
                  <p className="p-4 bg-white text-gray-700">{item.answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </motion.section>
  );
}
