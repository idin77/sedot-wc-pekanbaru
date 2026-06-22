import { Droplet, Wrench, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'motion/react';
import sedotWcImg from '../assets/images/sedot_wc_service_1782142773190.jpg';
import saluranMampetImg from '../assets/images/saluran_mampet_service_1782142790070.jpg';
import sedotLimbahImg from '../assets/images/sedot_limbah_service_1782142805546.jpg';

const services = [
  { icon: Droplet, title: 'SEDOT WC FULL', desc: 'Pengurasan Septic Tank Berkala', img: sedotWcImg },
  { icon: Wrench, title: 'SALURAN MAMPET', desc: 'Pelancaran WC, Wastafel, Got Tersumbat', img: saluranMampetImg },
  { icon: Trash2, title: 'SEDOT LIMBAH', desc: 'Penanganan Limbah Industri/Domestik', img: sedotLimbahImg },
];

function ServiceCard(props: { s: typeof services[0]; key?: number | string }) {
  const { s } = props;
  const [isLoaded, setIsLoaded] = useState(false);
  return (
    <div className="bg-white p-4 rounded-xl shadow-md border hover:shadow-lg hover:scale-[1.02] transition-all duration-300 ease-in-out cursor-pointer">
      {!isLoaded && <div className="w-full h-48 bg-gray-200 animate-pulse rounded-lg mb-4" />}
      <img
        src={s.img}
        alt={s.title}
        className={`w-full h-48 object-cover rounded-lg mb-4 ${isLoaded ? 'block' : 'hidden'}`}
        onLoad={() => setIsLoaded(true)}
      />
      <div className="flex items-center gap-2 mb-2">
        <s.icon className="text-blue-500" size={24} />
        <h3 className="font-bold text-lg">{s.title}</h3>
      </div>
      <p className="text-gray-600 mb-4">{s.desc}</p>
      <a href="#" className="text-blue-600 font-semibold underline">Selengkapnya {'>'}</a>
    </div>
  );
}

export default function Services() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="text-3xl font-bold mb-6 text-center">LAYANAN KAMI</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {services.map((s, i) => (
          <ServiceCard key={i} s={s} />
        ))}
      </div>
    </motion.section>
  );
}
