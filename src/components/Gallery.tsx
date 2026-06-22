import { motion } from 'motion/react';
import gallery1 from '../assets/images/gallery_1.jpeg';
import gallery2 from '../assets/images/gallery_2.jpeg';
import gallery3 from '../assets/images/gallery_3.jpeg';
import gallery4 from '../assets/images/gallery_4.jpeg';

export default function Gallery() {
  const images = [gallery1, gallery2, gallery3, gallery4];

  return (
    <motion.section 
      className="mt-16"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {images.map((img, i) => (
          <img 
            key={i} 
            src={img} 
            alt={`Kegiatan ${i + 1}`} 
            className="w-full h-48 object-cover rounded-lg shadow-sm"
          />
        ))}
      </div>
    </motion.section>
  );
}
