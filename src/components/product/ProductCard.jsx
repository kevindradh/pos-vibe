// src/components/product/ProductCard.jsx
import { memo } from 'react';
import { useCart } from '../../context/CartContext';
import { formatRupiah } from '../../utils/formatCurrency';
import Icon from '../ui/Icon';

const ProductCard = memo(function ProductCard({ product }) {
  const { addToCart, cartItems } = useCart();

  const cartItem = cartItems.find((i) => i.productId === product.id);
  const inCart = cartItem ? cartItem.qty : 0;

  return (
    <button
      onClick={() => addToCart(product)}
      className="card p-4 text-left w-full transition-all duration-150 hover:-translate-y-0.5 
                 hover:shadow-md active:scale-95 cursor-pointer group relative overflow-hidden"
    >
      {/* Cart badge */}
      {inCart > 0 && (
        <span className="absolute top-2 right-2 bg-tertiary text-white text-xs font-bold 
                          w-5 h-5 rounded-full flex items-center justify-center shadow-btn">
          {inCart}
        </span>
      )}

      {/* Icon */}
      <div className="text-tertiary mb-3">
        <Icon name={product.icon} size={32} />
      </div>

      {/* Name */}
      <p className="font-semibold text-primary text-sm leading-tight mb-1 line-clamp-2">
        {product.name}
      </p>

      {/* Category */}
      <p className="text-xs text-secondary mb-2">{product.category}</p>

      {/* Price */}
      <p className="font-bold text-tertiary text-sm">{formatRupiah(product.price)}</p>

      {/* Hover overlay */}
      <div className="absolute inset-0 bg-tertiary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-150 rounded-xl" />
    </button>
  );
});

export default ProductCard;
