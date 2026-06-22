import { Phone } from 'lucide-react';
import logo from '../assets/images/logo.jpg';

export default function Navbar() {
  return (
    <nav className="bg-white shadow-sm p-4 sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <img src={logo} alt="Logo" className="h-12 w-12 rounded-full object-cover" />
          <span className="font-bold text-lg">SEDOT WC <br/><span className="text-sm font-normal">MITRA BERSIH 24 JAM</span></span>
        </div>
        <div className="hidden lg:flex items-center gap-2 px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-bold">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          OPEN 24/7
        </div>
        <div className="hidden md:flex gap-6 font-semibold text-gray-700">
          <a href="#" className="hover:text-blue-600">HOME</a>
          <a href="#" className="hover:text-blue-600">LAYANAN KAMI</a>
          <a href="#" className="hover:text-blue-600">WILAYAH KERJA</a>
          <a href="#" className="hover:text-blue-600">TENTANG KAMI</a>
          <a href="#" className="hover:text-blue-600">KONTAK</a>
        </div>
        <button className="bg-blue-400 text-white px-4 py-2 rounded-full flex items-center gap-2 font-semibold">
          <Phone size={18}/> HUBUNGI KAMI: 085882448632 (24 JAM)
        </button>
      </div>
    </nav>
  );
}
