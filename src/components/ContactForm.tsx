import React, { useState } from 'react';
import { motion } from 'motion/react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    serviceType: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call for form submission
    console.log('Form submission:', formData);
    setSubmitted(true);
    setFormData({ name: '', phone: '', email: '', serviceType: '' });
  };

  return (
    <motion.section 
      className="mt-16 bg-blue-50 p-8 rounded-xl shadow-md border"
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="text-3xl font-bold mb-6 text-center text-blue-900">FORMULIR KONTAK</h2>
      {submitted ? (
        <div className="text-center text-green-700 font-bold p-6">
          Terima kasih! Pesan Anda telah terkirim. Kami akan segera menghubungi Anda.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input 
            type="text" placeholder="Nama Lengkap" required
            className="p-3 rounded-lg border focus:ring-2 focus:ring-blue-500"
            value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})}
          />
          <input 
            type="tel" placeholder="Nomor Telepon (WhatsApp)" required
            className="p-3 rounded-lg border focus:ring-2 focus:ring-blue-500"
            value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})}
          />
          <input 
            type="email" placeholder="Email (Opsional)"
            className="p-3 rounded-lg border focus:ring-2 focus:ring-blue-500 col-span-1 md:col-span-2"
            value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})}
          />
          <select 
            required className="p-3 rounded-lg border focus:ring-2 focus:ring-blue-500 col-span-1 md:col-span-2"
            value={formData.serviceType} onChange={e => setFormData({...formData, serviceType: e.target.value})}
          >
            <option value="">Pilih Jenis Layanan</option>
            <option value="sedot_wc">Sedot WC</option>
            <option value="saluran_mampet">Saluran Mampet</option>
            <option value="sedot_limbah">Sedot Limbah</option>
          </select>
          <button 
            type="submit" 
            className="col-span-1 md:col-span-2 bg-blue-600 text-white p-3 rounded-lg font-bold hover:bg-blue-700 transition"
          >
            KIRIM PERMINTAAN
          </button>
        </form>
      )}
    </motion.section>
  );
}
