// src/pages/DashboardPage.jsx
import { useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { formatRupiah } from '../utils/formatCurrency';
import { Banknote, ReceiptText, Package, TrendingUp, Trophy } from 'lucide-react';
import Icon from '../components/ui/Icon';

function getDateStr(d) {
  return new Date(d).toDateString();
}

function isToday(d) {
  return getDateStr(d) === getDateStr(new Date());
}

function getLast7Days() {
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    d.setHours(0, 0, 0, 0);
    days.push(d);
  }
  return days;
}

export default function DashboardPage() {
  const { transactions, products } = useApp();

  const todayTrx = useMemo(() => transactions.filter((t) => isToday(t.date)), [transactions]);
  const todayRevenue = useMemo(() => todayTrx.reduce((s, t) => s + t.total, 0), [todayTrx]);
  const avgTransaction = todayTrx.length > 0 ? Math.round(todayRevenue / todayTrx.length) : 0;

  // Top 3 products
  const topProducts = useMemo(() => {
    const countMap = {};
    transactions.forEach((t) => {
      t.items.forEach((item) => {
        countMap[item.productId] = (countMap[item.productId] || 0) + item.qty;
      });
    });
    return Object.entries(countMap)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 3)
      .map(([id, qty]) => {
        const product = products.find((p) => p.id === id);
        return { id, qty, name: product?.name || id, emoji: product?.emoji || '📦' };
      });
  }, [transactions, products]);

  // 7-day chart data
  const last7Days = getLast7Days();
  const chartData = useMemo(() => {
    return last7Days.map((day) => {
      const dayStr = day.toDateString();
      const dayTrx = transactions.filter((t) => getDateStr(t.date) === dayStr);
      const revenue = dayTrx.reduce((s, t) => s + t.total, 0);
      return {
        label: day.toLocaleDateString('id-ID', { weekday: 'short' }),
        date: day.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }),
        revenue,
        isToday: dayStr === new Date().toDateString(),
      };
    });
  }, [transactions]);

  const maxRevenue = Math.max(...chartData.map((d) => d.revenue), 1);

  const statCards = [
    {
      label: 'Pendapatan Hari Ini',
      value: formatRupiah(todayRevenue),
      icon: Banknote,
      color: 'text-tertiary',
      bg: 'bg-tertiary-light',
    },
    {
      label: 'Transaksi Hari Ini',
      value: todayTrx.length,
      icon: ReceiptText,
      color: 'text-success',
      bg: 'bg-success-light',
    },
    {
      label: 'Total Produk',
      value: products.length,
      icon: Package,
      color: 'text-warning',
      bg: 'bg-warning-light',
    },
    {
      label: 'Rata-rata Transaksi',
      value: formatRupiah(avgTransaction),
      icon: TrendingUp,
      color: 'text-primary',
      bg: 'bg-neutral',
    },
  ];

  return (
    <div className="flex-1 p-6 overflow-auto">
      {/* Stat Cards */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        {statCards.map((card) => (
          <div key={card.label} className="card p-5">
            <div className={`w-10 h-10 rounded-xl ${card.bg} ${card.color} flex items-center justify-center mb-3`}>
              <card.icon size={24} />
            </div>
            <p className={`font-bold text-xl ${card.color} leading-tight`}>{card.value}</p>
            <p className="text-xs text-secondary mt-1">{card.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Bar Chart */}
        <div className="card p-6 xl:col-span-2">
          <h2 className="font-bold text-primary text-base mb-1">Pendapatan 7 Hari Terakhir</h2>
          <p className="text-xs text-secondary mb-5">Dalam Rupiah</p>
          <div className="flex items-end gap-3 h-44">
            {chartData.map((day, i) => {
              const heightPct = maxRevenue > 0 ? (day.revenue / maxRevenue) * 100 : 0;
              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-1 group" title={`${day.date}: ${formatRupiah(day.revenue)}`}>
                  {/* Value tooltip */}
                  {day.revenue > 0 && (
                    <span className="text-[9px] text-secondary opacity-0 group-hover:opacity-100 transition-opacity font-medium">
                      {formatRupiah(day.revenue)}
                    </span>
                  )}
                  {day.revenue === 0 && <span className="text-[9px] opacity-0">0</span>}

                  {/* Bar */}
                  <div className="w-full flex-1 flex items-end">
                    <div
                      className={`w-full rounded-t-lg transition-all duration-500
                        ${day.isToday ? 'bg-tertiary' : 'bg-tertiary/20 group-hover:bg-tertiary/40'}`}
                      style={{ height: `${Math.max(heightPct, day.revenue > 0 ? 4 : 0)}%` }}
                    />
                  </div>

                  {/* Label */}
                  <p className={`text-[10px] font-semibold ${day.isToday ? 'text-tertiary' : 'text-secondary'}`}>
                    {day.label}
                  </p>
                  <p className="text-[9px] text-secondary/70">{day.date}</p>
                </div>
              );
            })}
          </div>

          {maxRevenue === 1 && (
            <p className="text-center text-xs text-secondary mt-4">
              Belum ada data penjualan. Mulai transaksi di halaman Kasir.
            </p>
          )}
        </div>

        {/* Top Products */}
        <div className="card p-6">
          <h2 className="font-bold text-primary text-base mb-1">Produk Terlaris</h2>
          <p className="text-xs text-secondary mb-5">Berdasarkan semua transaksi</p>

          {topProducts.length === 0 ? (
            <div className="text-center py-8">
              <div className="text-secondary/20 mb-3 flex justify-center">
                <Trophy size={48} />
              </div>
              <p className="text-sm text-secondary">Belum ada data penjualan</p>
            </div>
          ) : (
            <div className="space-y-4">
              {topProducts.map((product, i) => {
                const pInfo = products.find(p => p.id === product.id);
                return (
                  <div key={product.id} className="flex items-center gap-3">
                    {/* Rank */}
                    <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0
                      ${i === 0 ? 'bg-yellow-100 text-yellow-600' :
                        i === 1 ? 'bg-gray-100 text-gray-500' :
                        'bg-orange-50 text-orange-400'}`}>
                      {i + 1}
                    </span>

                    {/* Icon */}
                    <div className="text-tertiary flex-shrink-0">
                      <Icon name={pInfo?.icon || 'Package'} size={24} />
                    </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-primary text-sm truncate">{product.name}</p>
                    <div className="w-full bg-neutral rounded-full h-1.5 mt-1.5">
                      <div
                        className="bg-tertiary h-1.5 rounded-full"
                        style={{ width: `${(product.qty / topProducts[0].qty) * 100}%` }}
                      />
                    </div>
                  </div>

                  {/* Qty */}
                  <span className="text-sm font-bold text-primary flex-shrink-0">
                    {product.qty} <span className="text-xs text-secondary font-normal">terjual</span>
                  </span>
                  </div>
                );
              })}
            </div>
          )}

          {/* All-time stats */}
          <div className="mt-6 pt-4 border-t border-border space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-secondary">Total Semua Transaksi</span>
              <span className="font-semibold text-primary">{transactions.length}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-secondary">Total Pendapatan</span>
              <span className="font-semibold text-tertiary">
                {formatRupiah(transactions.reduce((s, t) => s + t.total, 0))}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
