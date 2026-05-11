// src/components/product/ProductGrid.jsx
import { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import ProductCard from './ProductCard';
import { Search, Inbox } from 'lucide-react';

export default function ProductGrid() {
  const { products, getCategories } = useApp();
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('Semua');

  const categories = useMemo(() => ['Semua', ...getCategories()], [getCategories]);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
      const matchCat = activeCategory === 'Semua' || p.category === activeCategory;
      return matchSearch && matchCat;
    });
  }, [products, search, activeCategory]);

  return (
    <div className="flex flex-col h-full min-h-0">
      {/* Search & Filter */}
      <div className="p-4 space-y-3 flex-shrink-0 bg-white border-b border-border">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary" size={18} />
          <input
            type="text"
            placeholder="Cari produk..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field pl-9"
          />
        </div>

        {/* Category Filter */}
        <div className="flex gap-2 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-150
                ${activeCategory === cat
                  ? 'bg-tertiary text-white shadow-btn'
                  : 'bg-neutral text-secondary hover:bg-tertiary-light hover:text-tertiary'
                }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="flex-1 overflow-y-auto p-4">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center py-12">
            <div className="text-secondary/20 mb-4">
              <Inbox size={64} />
            </div>
            <p className="text-primary font-semibold">Produk tidak ditemukan</p>
            <p className="text-secondary text-sm mt-1">Coba kata kunci atau kategori lain</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 xl:grid-cols-3 gap-3">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
