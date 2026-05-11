// src/components/layout/Header.jsx
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

const pageTitles = {
  '/':           { title: 'Kasir', subtitle: 'Proses transaksi penjualan' },
  '/produk':     { title: 'Manajemen Produk', subtitle: 'Kelola daftar produk' },
  '/transaksi':  { title: 'Riwayat Transaksi', subtitle: 'Semua riwayat transaksi' },
  '/dashboard':  { title: 'Dashboard', subtitle: 'Ringkasan & statistik penjualan' },
};

export default function Header() {
  const location = useLocation();
  const [now, setNow] = useState(new Date());
  const page = pageTitles[location.pathname] || pageTitles['/'];

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const dateStr = now.toLocaleDateString('id-ID', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  });
  const timeStr = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

  return (
    <header className="bg-white border-b border-border px-6 py-4 flex items-center justify-between flex-shrink-0">
      <div>
        <h1 className="text-xl font-bold text-primary leading-tight">{page.title}</h1>
        <p className="text-sm text-secondary mt-0.5">{page.subtitle}</p>
      </div>
      <div className="text-right">
        <p className="text-sm font-semibold text-primary">{timeStr}</p>
        <p className="text-xs text-secondary">{dateStr}</p>
      </div>
    </header>
  );
}
