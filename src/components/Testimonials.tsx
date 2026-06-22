import { motion } from 'motion/react';

export default function Testimonials() {
  const testimonials = [
    { name: "Budi Santoso", text: "Layanan sangat cepat dan profesional. Septic tank saya langsung lancar kembali!" },
    { name: "Siti Aminah", text: "Harga terjangkau dan tim sangat sopan. Sangat direkomendasikan." },
    { name: "Andi Wijaya", text: "Sudah langganan di sini berkali-kali. Selalu memuaskan." },
  ];
  return (
    <motion.section 
        className="mt-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
    >
        <h2 className="text-3xl font-bold mb-8 text-center">APA KATA PELANGGAN KAMI?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
                <div key={i} className="bg-white p-6 rounded-xl shadow-md border hover:shadow-lg transition">
                    <p className="text-gray-600 mb-4 italic">"{t.text}"</p>
                    <p className="font-bold text-blue-900">- {t.name}</p>
                </div>
            ))}
        </div>
    </motion.section>
  );
}
