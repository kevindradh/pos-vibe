// src/components/cart/CartSummary.jsx
import { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { formatRupiah } from '../../utils/formatCurrency';
import { Banknote, Smartphone, Receipt } from 'lucide-react';

export default function CartSummary({ onCheckout }) {
  const {
    subtotal, discountAmount, taxAmount, total,
    discount, setDiscount, isEmpty, itemCount,
  } = useCart();

  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [amountPaid, setAmountPaid] = useState('');

  const change = paymentMethod === 'cash'
    ? Math.max(0, Number(amountPaid.replace(/\D/g, '')) - total)
    : 0;

  const isValid = !isEmpty && (paymentMethod === 'non-cash' || Number(amountPaid.replace(/\D/g, '')) >= total);

  const handleAmountChange = (e) => {
    const raw = e.target.value.replace(/\D/g, '');
    setAmountPaid(raw ? Number(raw).toLocaleString('id-ID') : '');
  };

  const handleCheckout = () => {
    if (!isValid) return;
    onCheckout({
      paymentMethod,
      amountPaid: paymentMethod === 'cash' ? Number(amountPaid.replace(/\D/g, '')) : total,
      change: paymentMethod === 'cash' ? change : 0,
    });
    setAmountPaid('');
    setDiscount(0);
    setPaymentMethod('cash');
  };

  return (
    <div className="border-t border-border px-4 py-4 space-y-3 flex-shrink-0 bg-white">
      {/* Discount */}
      <div className="flex items-center gap-3">
        <label className="text-xs font-semibold text-secondary uppercase tracking-wide w-24 flex-shrink-0">
          Diskon (%)
        </label>
        <input
          type="number"
          min="0"
          max="100"
          value={discount}
          onChange={(e) => setDiscount(Math.min(100, Math.max(0, Number(e.target.value))))}
          className="input-field text-sm"
          placeholder="0"
        />
      </div>

      {/* Totals */}
      <div className="bg-neutral rounded-xl p-3 space-y-1.5 text-sm">
        <div className="flex justify-between text-secondary">
          <span>Subtotal ({itemCount} item)</span>
          <span>{formatRupiah(subtotal)}</span>
        </div>
        {discountAmount > 0 && (
          <div className="flex justify-between text-success">
            <span>Diskon ({discount}%)</span>
            <span>− {formatRupiah(discountAmount)}</span>
          </div>
        )}
        <div className="flex justify-between text-secondary">
          <span>PPN (11%)</span>
          <span>{formatRupiah(taxAmount)}</span>
        </div>
        <div className="border-t border-border pt-1.5 flex justify-between font-bold text-primary text-base">
          <span>Total</span>
          <span className="text-tertiary">{formatRupiah(total)}</span>
        </div>
      </div>

      {/* Payment Method */}
      <div>
        <p className="label">Metode Pembayaran</p>
        <div className="grid grid-cols-2 gap-2">
          {[
            { value: 'cash', label: 'Tunai', icon: Banknote },
            { value: 'non-cash', label: 'Non-Tunai', icon: Smartphone },
          ].map((method) => (
            <button
              key={method.value}
              onClick={() => { setPaymentMethod(method.value); setAmountPaid(''); }}
              className={`py-2.5 rounded-lg text-sm font-semibold border-2 transition-all duration-150 flex items-center justify-center gap-2
                ${paymentMethod === method.value
                  ? 'border-tertiary bg-tertiary-light text-tertiary'
                  : 'border-border bg-white text-secondary hover:border-secondary'
                }`}
            >
              <method.icon size={18} />
              {method.label}
            </button>
          ))}
        </div>
      </div>

      {/* Cash Input */}
      {paymentMethod === 'cash' && (
        <div className="space-y-1.5">
          <label className="label">Uang Diterima</label>
          <input
            type="text"
            inputMode="numeric"
            value={amountPaid}
            onChange={handleAmountChange}
            placeholder="Masukkan nominal..."
            className="input-field text-sm"
          />
          {amountPaid && Number(amountPaid.replace(/\D/g, '')) >= total && (
            <div className="flex justify-between text-sm bg-success-light rounded-lg px-3 py-2">
              <span className="font-medium text-success">Kembalian</span>
              <span className="font-bold text-success">{formatRupiah(change)}</span>
            </div>
          )}
          {amountPaid && Number(amountPaid.replace(/\D/g, '')) < total && (
            <p className="text-xs text-danger">Uang kurang {formatRupiah(total - Number(amountPaid.replace(/\D/g, '')))}</p>
          )}
        </div>
      )}

      {/* Checkout Button */}
      <button
        onClick={handleCheckout}
        disabled={!isValid}
        className="btn-primary w-full text-base py-3 flex items-center justify-center gap-2"
      >
        <Receipt size={20} />
        Proses Transaksi
      </button>
    </div>
  );
}
