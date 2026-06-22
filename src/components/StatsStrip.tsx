import { motion } from 'motion/react';

export default function StatsStrip() {
  const stats = [
    { label: 'Proyek Selesai', value: '500+' },
    { label: 'Pelanggan Puas', value: '450+' },
    { label: 'Tahun Pengalaman', value: '5+' },
  ];

  return (
    <motion.section 
      className="bg-blue-900 text-white p-8 rounded-xl shadow-md my-8"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
        {stats.map((s, i) => (
          <div key={i}>
            <div className="text-4xl font-bold mb-1">{s.value}</div>
            <div className="text-blue-200">{s.label}</div>
          </div>
        ))}
      </div>
    </motion.section>
  );
}
