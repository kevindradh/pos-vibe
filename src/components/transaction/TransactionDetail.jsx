// src/components/transaction/TransactionDetail.jsx
import { formatRupiah } from '../../utils/formatCurrency';
import { Calendar, X } from 'lucide-react';

export default function TransactionDetail({ transaction, onClose }) {
  if (!transaction) return null;

  const payLabel = transaction.paymentMethod === 'cash' ? 'Tunai' : 'Non-Tunai (QRIS/Transfer)';
  const dateStr = new Date(transaction.date).toLocaleString('id-ID', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });

  return (
    <div
      className="fixed inset-0 bg-primary/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 fade-in"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-2xl shadow-modal w-full max-w-md slide-up overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="bg-sidebar px-6 py-4 text-white flex items-center justify-between flex-shrink-0">
          <div>
            <p className="font-bold text-base">Detail Transaksi</p>
            <p className="text-white/60 text-xs mt-0.5">{transaction.id}</p>
          </div>
          <button onClick={onClose} className="text-white/60 hover:text-white transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* Date */}
        <div className="px-6 py-3 bg-neutral flex-shrink-0 border-b border-border flex items-center gap-2">
          <Calendar size={16} className="text-secondary" />
          <p className="text-sm text-secondary">{dateStr}</p>
        </div>

        {/* Content */}
        <div className="overflow-y-auto flex-1 px-6 py-4">
          {/* Items */}
          <p className="label mb-3">Item Pembelian ({transaction.items.length} jenis)</p>
          <div className="space-y-2 mb-5">
            {transaction.items.map((item, i) => (
              <div key={i} className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-primary">{item.name}</p>
                  <p className="text-xs text-secondary">{formatRupiah(item.price)} × {item.qty}</p>
                </div>
                <p className="text-sm font-semibold text-primary">{formatRupiah(item.subtotal)}</p>
              </div>
            ))}
          </div>

          {/* Totals */}
          <div className="bg-neutral rounded-xl p-4 space-y-2 text-sm">
            <div className="flex justify-between text-secondary">
              <span>Subtotal</span>
              <span>{formatRupiah(transaction.subtotal)}</span>
            </div>
            {transaction.discount > 0 && (
              <div className="flex justify-between text-success">
                <span>Diskon ({transaction.discountPct}%)</span>
                <span>− {formatRupiah(transaction.discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-secondary">
              <span>PPN (11%)</span>
              <span>{formatRupiah(transaction.tax)}</span>
            </div>
            <div className="border-t border-border pt-2 flex justify-between font-bold text-base text-primary">
              <span>TOTAL</span>
              <span className="text-tertiary">{formatRupiah(transaction.total)}</span>
            </div>
          </div>

          {/* Payment */}
          <div className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-secondary">Metode Pembayaran</span>
              <span className="font-semibold text-primary">{payLabel}</span>
            </div>
            {transaction.paymentMethod === 'cash' && (
              <>
                <div className="flex justify-between">
                  <span className="text-secondary">Uang Diterima</span>
                  <span className="font-semibold">{formatRupiah(transaction.amountPaid)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-secondary">Kembalian</span>
                  <span className="font-bold text-success">{formatRupiah(transaction.change)}</span>
                </div>
              </>
            )}
          </div>
        </div>

        <div className="px-6 pb-5 flex-shrink-0">
          <button onClick={onClose} className="btn-primary w-full">Tutup</button>
        </div>
      </div>
    </div>
  );
}
