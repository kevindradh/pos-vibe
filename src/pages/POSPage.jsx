// src/pages/POSPage.jsx
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useApp } from '../context/AppContext';
import { useToast } from '../context/ToastContext';
import ProductGrid from '../components/product/ProductGrid';
import CartList from '../components/cart/CartList';
import CartSummary from '../components/cart/CartSummary';
import { formatRupiah } from '../utils/formatCurrency';
import { CheckCircle, Printer } from 'lucide-react';
import Icon from '../components/ui/Icon';

export default function POSPage() {
  const { cartItems, clearCart, subtotal, discountAmount, taxAmount, total, discount, itemCount } = useCart();
  const { addTransaction } = useApp();
  const { addToast } = useToast();
  const [receipt, setReceipt] = useState(null);

  const handleCheckout = ({ paymentMethod, amountPaid, change }) => {
    const transaction = addTransaction({
      items: cartItems.map(({ productId, name, price, qty, subtotal }) => ({
        productId, name, price, qty, subtotal,
      })),
      subtotal,
      discount: discountAmount,
      discountPct: discount,
      tax: taxAmount,
      total,
      paymentMethod,
      amountPaid,
      change,
    });
    setReceipt({ ...transaction, paymentMethod, amountPaid, change });
    clearCart();
    addToast('Transaksi berhasil!', 'success');
  };

  return (
    <div className="flex flex-1 min-h-0 overflow-hidden">
      {/* Left Panel — Products */}
      <div className="flex-1 flex flex-col min-h-0 min-w-0 bg-neutral">
        <ProductGrid />
      </div>

      {/* Divider */}
      <div className="w-px bg-border flex-shrink-0" />

      {/* Right Panel — Cart */}
      <div className="w-[360px] flex-shrink-0 flex flex-col min-h-0 bg-white">
        <div className="px-4 py-3 border-b border-border flex-shrink-0">
          <p className="font-bold text-primary text-base">Keranjang Belanja</p>
          {itemCount > 0 && (
            <p className="text-xs text-secondary mt-0.5">{itemCount} item dipilih</p>
          )}
        </div>
        <CartList />
        <CartSummary onCheckout={handleCheckout} />
      </div>

      {/* Receipt Modal */}
      {receipt && (
        <ReceiptModal receipt={receipt} onClose={() => setReceipt(null)} />
      )}
    </div>
  );
}

function ReceiptModal({ receipt, onClose }) {
  const handlePrint = () => window.print();

  const payLabel = receipt.paymentMethod === 'cash' ? 'Tunai' : 'Non-Tunai (QRIS/Transfer)';

  return (
    <div
      className="fixed inset-0 bg-primary/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 fade-in"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-2xl shadow-modal w-full max-w-sm slide-up overflow-hidden">
        {/* Header */}
        <div className="bg-tertiary px-6 py-5 text-center text-white">
          <div className="mb-2 flex justify-center">
            <CheckCircle size={48} />
          </div>
          <h2 className="font-bold text-lg">Transaksi Berhasil!</h2>
          <p className="text-white/70 text-sm mt-0.5">{receipt.id}</p>
        </div>

        {/* Receipt Content */}
        <div id="print-receipt" className="px-6 py-4">
          {/* Store name for print */}
          <div className="text-center mb-4 hidden print:block">
            <h2 className="font-bold text-lg">KasirKu</h2>
            <p className="text-sm">{new Date(receipt.date).toLocaleString('id-ID')}</p>
            <p className="text-sm">No: {receipt.id}</p>
            <hr className="my-2 border-dashed" />
          </div>

          {/* Items */}
          <div className="space-y-1.5 mb-4">
            {receipt.items.map((item, i) => (
              <div key={i} className="flex justify-between text-sm">
                <span className="text-primary">
                  {item.name} <span className="text-secondary">× {item.qty}</span>
                </span>
                <span className="font-medium text-primary">{formatRupiah(item.subtotal)}</span>
              </div>
            ))}
          </div>

          <hr className="border-dashed border-border mb-3" />

          {/* Totals */}
          <div className="space-y-1 text-sm mb-4">
            <div className="flex justify-between text-secondary">
              <span>Subtotal</span>
              <span>{formatRupiah(receipt.subtotal)}</span>
            </div>
            {receipt.discount > 0 && (
              <div className="flex justify-between text-success">
                <span>Diskon ({receipt.discountPct}%)</span>
                <span>− {formatRupiah(receipt.discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-secondary">
              <span>PPN (11%)</span>
              <span>{formatRupiah(receipt.tax)}</span>
            </div>
            <div className="flex justify-between font-bold text-primary text-base border-t border-border pt-1.5">
              <span>TOTAL</span>
              <span>{formatRupiah(receipt.total)}</span>
            </div>
          </div>

          {/* Payment */}
          <div className="bg-neutral rounded-xl px-4 py-3 space-y-1 text-sm">
            <div className="flex justify-between">
              <span className="text-secondary">Metode</span>
              <span className="font-semibold text-primary">{payLabel}</span>
            </div>
            {receipt.paymentMethod === 'cash' && (
              <>
                <div className="flex justify-between">
                  <span className="text-secondary">Dibayar</span>
                  <span className="font-semibold text-primary">{formatRupiah(receipt.amountPaid)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-secondary">Kembalian</span>
                  <span className="font-bold text-success">{formatRupiah(receipt.change)}</span>
                </div>
              </>
            )}
          </div>

          <p className="text-center text-xs text-secondary mt-4">
            {new Date(receipt.date).toLocaleString('id-ID', {
              day: 'numeric', month: 'long', year: 'numeric',
              hour: '2-digit', minute: '2-digit',
            })}
          </p>
        </div>

        {/* Actions */}
        <div className="px-6 pb-6 flex gap-3">
          <button onClick={handlePrint} className="btn-secondary flex-1 flex items-center justify-center gap-2">
            <Printer size={18} /> Cetak
          </button>
          <button onClick={onClose} className="btn-primary flex-1">
            Selesai
          </button>
        </div>
      </div>
    </div>
  );
}
