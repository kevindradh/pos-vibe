// src/components/layout/Sidebar.jsx
import { NavLink } from 'react-router-dom';
import { Store, Package, ReceiptText, LayoutDashboard, ShoppingCart } from 'lucide-react';

const navItems = [
  { to: '/',             icon: Store,           label: 'Kasir',       sublabel: 'POS' },
  { to: '/produk',       icon: Package,         label: 'Produk',      sublabel: 'Manajemen' },
  { to: '/transaksi',    icon: ReceiptText,     label: 'Transaksi',   sublabel: 'Riwayat' },
  { to: '/dashboard',    icon: LayoutDashboard, label: 'Dashboard',   sublabel: 'Laporan' },
];

export default function Sidebar() {
  return (
    <aside className="w-[220px] min-h-screen bg-sidebar flex flex-col flex-shrink-0 shadow-lg">
      {/* Logo */}
      <div className="px-6 py-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-tertiary rounded-lg flex items-center justify-center text-white shadow-btn">
            <ShoppingCart size={20} />
          </div>
          <div>
            <p className="text-white font-bold text-base leading-tight">KasirKu</p>
            <p className="text-white/40 text-xs">Point of Sale</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 flex flex-col gap-1">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-150 group
               ${isActive
                 ? 'bg-tertiary text-white shadow-btn'
                 : 'text-white/60 hover:bg-sidebar-hover hover:text-white'
               }`
            }
          >
            {({ isActive }) => (
              <>
                <item.icon 
                  size={20} 
                  className={isActive ? 'text-white' : 'text-white/60 group-hover:text-white'} 
                />
                <div className="min-w-0">
                  <p className="font-medium text-sm leading-tight">{item.label}</p>
                  <p className="text-[10px] opacity-60 leading-tight">{item.sublabel}</p>
                </div>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-5 py-4 border-t border-white/10">
        <p className="text-white/30 text-xs text-center">v1.0.0 • Static App</p>
      </div>
    </aside>
  );
}
