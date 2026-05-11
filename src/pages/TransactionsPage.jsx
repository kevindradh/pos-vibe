// src/pages/TransactionsPage.jsx
import { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { formatRupiah } from '../utils/formatCurrency';
import TransactionDetail from '../components/transaction/TransactionDetail';
import { ReceiptText, TrendingUp, Banknote, Smartphone, Calendar, Search } from 'lucide-react';

const FILTERS = [
  { label: 'Hari Ini', value: 'today' },
  { label: 'Minggu Ini', value: 'week' },
  { label: 'Bulan Ini', value: 'month' },
  { label: 'Semua', value: 'all' },
];

function isToday(date) {
  const d = new Date(date);
  const now = new Date();
  return d.toDateString() === now.toDateString();
}
function isThisWeek(date) {
  const d = new Date(date);
  const now = new Date();
  const startOfWeek = new Date(now);
  startOfWeek.setDate(now.getDate() - now.getDay());
  startOfWeek.setHours(0, 0, 0, 0);
  return d >= startOfWeek;
}
function isThisMonth(date) {
  const d = new Date(date);
  const now = new Date();
  return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
}

export default function TransactionsPage() {
  const { transactions } = useApp();
  const [filter, setFilter] = useState('today');
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(() => {
    return transactions.filter((t) => {
      if (filter === 'today') return isToday(t.date);
      if (filter === 'week') return isThisWeek(t.date);
      if (filter === 'month') return isThisMonth(t.date);
      return true;
    });
  }, [transactions, filter]);

  const totalRevenue = useMemo(() => filtered.reduce((s, t) => s + t.total, 0), [filtered]);

  const payBadge = {
    cash: 'bg-success-light text-success',
    'non-cash': 'bg-indigo-50 text-tertiary',
  };

  return (
    <div className="flex-1 p-6 overflow-auto">
      {/* Filter Tabs */}
      <div className="flex items-center gap-2 mb-6 flex-wrap">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-150
              ${filter === f.value
                ? 'bg-tertiary text-white shadow-btn'
                : 'bg-white text-secondary border border-border hover:border-secondary'
              }`}
          >
            {f.label}
          </button>
        ))}

        <div className="ml-auto text-right">
          <p className="text-xs text-secondary">Total Pendapatan</p>
          <p className="font-bold text-primary text-lg">{formatRupiah(totalRevenue)}</p>
        </div>
      </div>

      {/* Summary Strip */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="card px-4 py-3 flex items-center gap-3">
          <div className="text-tertiary bg-tertiary-light p-2 rounded-lg">
            <ReceiptText size={24} />
          </div>
          <div>
            <p className="font-bold text-primary text-2xl">{filtered.length}</p>
            <p className="text-xs text-secondary">Transaksi</p>
          </div>
        </div>
        <div className="card px-4 py-3 flex items-center gap-3">
          <div className="text-success bg-success-light p-2 rounded-lg">
            <TrendingUp size={24} />
          </div>
          <div>
            <p className="font-bold text-primary text-base">
              {filtered.length > 0 ? formatRupiah(Math.round(totalRevenue / filtered.length)) : 'Rp 0'}
            </p>
            <p className="text-xs text-secondary">Rata-rata Transaksi</p>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-secondary/20 mb-3 flex justify-center">
              <ReceiptText size={64} />
            </div>
            <p className="font-semibold text-primary">Belum ada transaksi</p>
            <p className="text-secondary text-sm mt-1">
              {filter === 'all' ? 'Lakukan transaksi pertama di halaman Kasir' : `Tidak ada transaksi untuk periode ini`}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-neutral border-b border-border">
                  <th className="text-left px-4 py-3 text-xs font-semibold text-secondary uppercase tracking-wide">ID Transaksi</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-secondary uppercase tracking-wide">Tanggal & Jam</th>
                  <th className="text-center px-4 py-3 text-xs font-semibold text-secondary uppercase tracking-wide">Item</th>
                  <th className="text-right px-4 py-3 text-xs font-semibold text-secondary uppercase tracking-wide">Total</th>
                  <th className="text-center px-4 py-3 text-xs font-semibold text-secondary uppercase tracking-wide">Bayar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((trx) => (
                  <tr
                    key={trx.id}
                    onClick={() => setSelected(trx)}
                    className="hover:bg-neutral/50 cursor-pointer transition-colors"
                  >
                    <td className="px-4 py-3">
                      <p className="font-mono text-xs text-primary font-semibold">{trx.id}</p>
                    </td>
                    <td className="px-4 py-3 text-secondary text-xs">
                      {new Date(trx.date).toLocaleString('id-ID', {
                        day: 'numeric', month: 'short', year: 'numeric',
                        hour: '2-digit', minute: '2-digit',
                      })}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className="badge bg-neutral text-secondary">
                        {trx.items.reduce((s, i) => s + i.qty, 0)} item
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right font-bold text-primary">
                      {formatRupiah(trx.total)}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className={`badge ${payBadge[trx.paymentMethod] || 'bg-neutral text-secondary'} flex items-center justify-center gap-1.5`}>
                        {trx.paymentMethod === 'cash' ? (
                          <><Banknote size={14} /> Tunai</>
                        ) : (
                          <><Smartphone size={14} /> Non-Tunai</>
                        )}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Detail Modal */}
      {selected && (
        <TransactionDetail transaction={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}
