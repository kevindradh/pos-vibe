// src/components/product/ProductForm.jsx
import { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import Icon from '../ui/Icon';

const COMMON_CATEGORIES = ['Minuman', 'Makanan', 'Snack', 'Dessert', 'Lainnya'];
const COMMON_ICONS = ['Coffee', 'Milk', 'CupSoda', 'Droplets', 'Utensils', 'Soup', 'Beef', 'Pizza', 'Cake', 'Cookie', 'Apple', 'Banana', 'Carrot', 'Egg', 'IceCream'];

export default function ProductForm({ product, onClose, onSave }) {
  const { getCategories } = useApp();
  const existingCategories = getCategories();

  const allCategories = [...new Set([...COMMON_CATEGORIES, ...existingCategories])];

  const [form, setForm] = useState({
    name: product?.name || '',
    category: product?.category || 'Minuman',
    price: product ? String(product.price) : '',
    stock: product ? String(product.stock ?? '') : '',
    icon: product?.icon || 'Coffee',
  });
  const [errors, setErrors] = useState({});
  const [customCategory, setCustomCategory] = useState(false);

  useEffect(() => {
    if (product && !allCategories.includes(product.category)) {
      setCustomCategory(true);
    }
  }, []);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Nama produk wajib diisi';
    if (!form.price || isNaN(Number(form.price)) || Number(form.price) <= 0)
      e.price = 'Harga harus berupa angka positif';
    return e;
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: null }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    onSave({
      name: form.name.trim(),
      category: form.category.trim() || 'Lainnya',
      price: Number(form.price),
      stock: form.stock ? Number(form.stock) : 0,
      icon: form.icon || 'Package',
    });
  };

  return (
    <div
      className="fixed inset-0 bg-primary/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 fade-in"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-2xl shadow-modal w-full max-w-md slide-up">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <h2 className="font-bold text-primary text-lg">
            {product ? 'Edit Produk' : 'Tambah Produk Baru'}
          </h2>
          <button onClick={onClose} className="text-secondary hover:text-primary text-2xl leading-none">×</button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
          {/* Icon picker */}
          <div>
            <label className="label">Ikon Produk</label>
            <div className="flex flex-wrap gap-2 mb-2">
              {COMMON_ICONS.map((ic) => (
                <button
                  key={ic}
                  type="button"
                  onClick={() => handleChange('icon', ic)}
                  className={`w-10 h-10 flex items-center justify-center rounded-lg transition-all duration-100
                    ${form.icon === ic
                      ? 'bg-tertiary text-white ring-2 ring-tertiary ring-offset-2'
                      : 'bg-neutral text-secondary hover:bg-tertiary-light hover:text-tertiary'
                    }`}
                >
                  <Icon name={ic} size={20} />
                </button>
              ))}
            </div>
            <input
              type="text"
              value={form.icon}
              onChange={(e) => handleChange('icon', e.target.value)}
              className="input-field text-sm"
              placeholder="Atau ketik nama icon Lucide (cth: Coffee)..."
            />
          </div>

          {/* Name */}
          <div>
            <label className="label">Nama Produk *</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => handleChange('name', e.target.value)}
              className={`input-field ${errors.name ? 'border-danger focus:border-danger focus:ring-danger/20' : ''}`}
              placeholder="Cth: Kopi Susu"
            />
            {errors.name && <p className="text-xs text-danger mt-1">{errors.name}</p>}
          </div>

          {/* Category */}
          <div>
            <label className="label">Kategori</label>
            {!customCategory ? (
              <div className="flex gap-2">
                <select
                  value={form.category}
                  onChange={(e) => handleChange('category', e.target.value)}
                  className="input-field flex-1"
                >
                  {allCategories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => { setCustomCategory(true); handleChange('category', ''); }}
                  className="btn-secondary text-xs px-3 flex-shrink-0"
                >
                  + Baru
                </button>
              </div>
            ) : (
              <div className="flex gap-2">
                <input
                  type="text"
                  value={form.category}
                  onChange={(e) => handleChange('category', e.target.value)}
                  className="input-field flex-1"
                  placeholder="Ketik kategori baru..."
                  autoFocus
                />
                <button
                  type="button"
                  onClick={() => { setCustomCategory(false); handleChange('category', 'Minuman'); }}
                  className="btn-secondary text-xs px-3 flex-shrink-0"
                >
                  Pilih
                </button>
              </div>
            )}
          </div>

          {/* Price & Stock */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Harga (Rp) *</label>
              <input
                type="number"
                min="0"
                value={form.price}
                onChange={(e) => handleChange('price', e.target.value)}
                className={`input-field ${errors.price ? 'border-danger focus:border-danger focus:ring-danger/20' : ''}`}
                placeholder="15000"
              />
              {errors.price && <p className="text-xs text-danger mt-1">{errors.price}</p>}
            </div>
            <div>
              <label className="label">Stok (Opsional)</label>
              <input
                type="number"
                min="0"
                value={form.stock}
                onChange={(e) => handleChange('stock', e.target.value)}
                className="input-field"
                placeholder="100"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="btn-secondary flex-1">
              Batal
            </button>
            <button type="submit" className="btn-primary flex-1">
              {product ? 'Simpan Perubahan' : 'Tambah Produk'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
