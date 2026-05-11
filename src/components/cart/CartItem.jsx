// src/components/cart/CartItem.jsx
import { useCart } from '../../context/CartContext';
import { formatRupiah } from '../../utils/formatCurrency';
import Icon from '../ui/Icon';
import { Minus, Plus, X } from 'lucide-react';

export default function CartItem({ item }) {
  const { updateQty, removeFromCart } = useCart();

  return (
    <div className="flex items-center gap-3 py-2.5 border-b border-border last:border-0">
      {/* Icon */}
      <div className="text-tertiary flex-shrink-0 w-8 flex justify-center">
        <Icon name={item.icon} size={24} />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-primary leading-tight truncate">{item.name}</p>
        <p className="text-xs text-secondary mt-0.5">{formatRupiah(item.price)} / pcs</p>
      </div>

      {/* Qty Controls */}
      <div className="flex items-center gap-1.5 flex-shrink-0">
        <button
          onClick={() => updateQty(item.productId, item.qty - 1)}
          className="w-7 h-7 rounded-lg bg-neutral hover:bg-tertiary-light hover:text-tertiary 
                     text-secondary flex items-center justify-center 
                     transition-all duration-100 active:scale-90"
        >
          <Minus size={14} />
        </button>
        <span className="w-8 text-center text-sm font-bold text-primary">{item.qty}</span>
        <button
          onClick={() => updateQty(item.productId, item.qty + 1)}
          className="w-7 h-7 rounded-lg bg-neutral hover:bg-tertiary-light hover:text-tertiary 
                     text-secondary flex items-center justify-center 
                     transition-all duration-100 active:scale-90"
        >
          <Plus size={14} />
        </button>
      </div>

      {/* Subtotal */}
      <div className="text-right flex-shrink-0 min-w-[72px]">
        <p className="text-sm font-bold text-primary">{formatRupiah(item.subtotal)}</p>
      </div>

      {/* Delete */}
      <button
        onClick={() => removeFromCart(item.productId)}
        className="text-danger/50 hover:text-danger transition-colors duration-100 flex-shrink-0"
        title="Hapus item"
      >
        <X size={18} />
      </button>
    </div>
  );
}
