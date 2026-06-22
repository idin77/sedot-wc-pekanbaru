import { motion } from 'motion/react';

export default function ServiceArea() {
  const districts = [
    'Bukit Raya', 'Lima Puluh', 'Marpoyan Damai', 'Payung Sekaki',
    'Pekanbaru Kota', 'Rumbai', 'Sail', 'Senapelan',
    'Sukajadi', 'Tuah Madani', 'Tenayan Raya'
  ];

  return (
    <motion.section 
        className="mt-16 bg-white p-8 rounded-xl shadow-md border"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
    >
        <h2 className="text-3xl font-bold mb-4 text-center">WILAYAH LAYANAN KAMI</h2>
        <p className="text-gray-700 text-center mb-6">Kami melayani pengerjaan sedot WC dan saluran mampet 24 Jam di wilayah Pekanbaru:</p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {districts.map((d) => (
                <div key={d} className="bg-blue-50 text-blue-900 font-semibold p-3 rounded-lg text-center">
                    {d}
                </div>
            ))}
        </div>
    </motion.section>
  );
}
