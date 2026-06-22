import { Phone, Users, Zap, Wrench, DollarSign } from 'lucide-react';

export default function Sidebar() {
  return (
    <div className="space-y-8">
      <div className="bg-blue-100 p-6 rounded-xl text-center shadow-md">
        <h3 className="font-bold text-xl mb-2">HUBUNGI KAMI:</h3>
        <p className="text-2xl font-bold text-blue-900">085882448632 (24 JAM)</p>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-md border">
        <h3 className="font-bold text-xl mb-4">MENGAPA MEMILIH KAMI?</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center text-sm"><Zap className="mx-auto text-blue-500"/>Respon Cepat</div>
          <div className="text-center text-sm"><Users className="mx-auto text-blue-500"/>Tim Profesional</div>
          <div className="text-center text-sm"><Wrench className="mx-auto text-blue-500"/>Peralatan Modern</div>
          <div className="text-center text-sm"><DollarSign className="mx-auto text-blue-500"/>Harga Terjangkau</div>
        </div>
      </div>
      
      <div className="bg-white p-6 rounded-xl shadow-md border">
        <h3 className="font-bold text-xl mb-4">GALERI KEGIATAN</h3>
        <div className="grid grid-cols-2 gap-2">
            <div className="bg-gray-200 h-20 rounded"></div>
            <div className="bg-gray-200 h-20 rounded"></div>
            <div className="bg-gray-200 h-20 rounded"></div>
            <div className="bg-gray-200 h-20 rounded"></div>
        </div>
      </div>
    </div>
  );
}
