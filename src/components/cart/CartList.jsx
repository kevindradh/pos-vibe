// src/components/cart/CartList.jsx
import { useCart } from '../../context/CartContext';
import CartItem from './CartItem';
import { ShoppingCart } from 'lucide-react';

export default function CartList() {
  const { cartItems, clearCart, isEmpty } = useCart();

  if (isEmpty) {
    return (
      <div className="flex flex-col items-center justify-center flex-1 py-12 text-center">
        <div className="text-secondary/20 mb-4">
          <ShoppingCart size={64} />
        </div>
        <p className="font-semibold text-primary">Keranjang kosong</p>
        <p className="text-secondary text-sm mt-1">Klik produk untuk menambahkan</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col flex-1 min-h-0">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2.5 flex-shrink-0 border-b border-border">
        <p className="text-xs font-semibold text-secondary uppercase tracking-wide">
          {cartItems.length} jenis produk
        </p>
        <button
          onClick={clearCart}
          className="text-xs text-danger/70 hover:text-danger font-medium transition-colors"
        >
          Kosongkan
        </button>
      </div>

      {/* Items */}
      <div className="flex-1 overflow-y-auto px-4">
        {cartItems.map((item) => (
          <CartItem key={item.productId} item={item} />
        ))}
      </div>
    </div>
  );
}
