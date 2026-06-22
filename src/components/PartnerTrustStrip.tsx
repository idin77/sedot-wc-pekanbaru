import { Award, ShieldCheck, Leaf, Clock } from 'lucide-react';

export default function PartnerTrustStrip() {
  const partners = [
    { icon: Award, label: 'Bersertifikat Resmi' },
    { icon: ShieldCheck, label: 'Layanan Terjamin' },
    { icon: Leaf, label: 'Ramah Lingkungan' },
    { icon: Clock, label: 'Siap 24/7' },
  ];

  return (
    <section className="bg-white border-y border-gray-100 py-6 my-8">
      <div className="container mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
        {partners.map((p, i) => (
          <div key={i} className="flex items-center justify-center gap-2 text-gray-600">
            <p.icon className="text-blue-500" size={24} />
            <span className="font-semibold text-sm">{p.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
