export default function Hero() {
  return (
    <section className="bg-blue-100 p-8 rounded-xl mb-8 flex flex-col md:flex-row items-center gap-6">
      <div className="flex-1">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">SEDOT WC MITRA BERSIH 24 JAM</h1>
        <p className="text-gray-700 mb-6">Solusi Kebersihan Septic Tank & Saluran Mampet Anda</p>
        <div className="flex gap-4">
          <button className="bg-blue-300 text-black px-6 py-3 rounded-full font-semibold">PESAN SEKARANG: 085882448632</button>
          <button className="bg-blue-900 text-white px-6 py-3 rounded-full font-semibold">HUBUNGI KAMI: 085882448632</button>
        </div>
      </div>
      <div className="flex-1">
        <img src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=400" alt="Truck" className="rounded-lg shadow-lg" />
      </div>
    </section>
  );
}
