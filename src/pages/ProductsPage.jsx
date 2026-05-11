// src/pages/ProductsPage.jsx
import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useToast } from '../context/ToastContext';
import ProductForm from '../components/product/ProductForm';
import { formatRupiah } from '../utils/formatCurrency';
import { Search, Package, Tag, Banknote, Plus, Pencil, Trash2, Inbox } from 'lucide-react';
import Icon from '../components/ui/Icon';

export default function ProductsPage() {
  const { products, addProduct, updateProduct, deleteProduct } = useApp();
  const { addToast } = useToast();
  const [showForm, setShowForm] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [search, setSearch] = useState('');

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  );

  const handleSave = (data) => {
    if (editProduct) {
      updateProduct(editProduct.id, data);
      addToast('Produk berhasil diperbarui!', 'success');
    } else {
      addProduct(data);
      addToast('Produk berhasil ditambahkan!', 'success');
    }
    setShowForm(false);
    setEditProduct(null);
  };

  const handleEdit = (product) => {
    setEditProduct(product);
    setShowForm(true);
  };

  const handleDelete = (product) => {
    setDeleteConfirm(product);
  };

  const confirmDelete = () => {
    deleteProduct(deleteConfirm.id);
    addToast(`"${deleteConfirm.name}" dihapus`, 'info');
    setDeleteConfirm(null);
  };

  const categoryColors = {
    Minuman: 'badge-indigo',
    Makanan: 'badge-green',
    Snack: 'badge-yellow',
  };

  return (
    <div className="flex-1 p-6 overflow-auto">
      {/* Toolbar */}
      <div className="flex items-center gap-4 mb-6 flex-wrap">
        <div className="flex-1 min-w-[200px] relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary" size={18} />
          <input
            type="text"
            placeholder="Cari produk..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field pl-9"
          />
        </div>
        <button
          onClick={() => { setEditProduct(null); setShowForm(true); }}
          className="btn-primary flex items-center gap-2 flex-shrink-0"
        >
          <Plus size={18} /> Tambah Produk
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="card px-4 py-3 flex items-center gap-3">
          <div className="text-tertiary bg-tertiary-light p-2 rounded-lg">
            <Package size={24} />
          </div>
          <div>
            <p className="text-2xl font-bold text-primary">{products.length}</p>
            <p className="text-xs text-secondary">Total Produk</p>
          </div>
        </div>
        <div className="card px-4 py-3 flex items-center gap-3">
          <div className="text-success bg-success-light p-2 rounded-lg">
            <Tag size={24} />
          </div>
          <div>
            <p className="text-2xl font-bold text-primary">
              {[...new Set(products.map((p) => p.category))].length}
            </p>
            <p className="text-xs text-secondary">Kategori</p>
          </div>
        </div>
        <div className="card px-4 py-3 flex items-center gap-3">
          <div className="text-warning bg-warning-light p-2 rounded-lg">
            <Banknote size={24} />
          </div>
          <div>
            <p className="text-sm font-bold text-primary">
              {products.length > 0
                ? formatRupiah(Math.round(products.reduce((s, p) => s + p.price, 0) / products.length))
                : 'Rp 0'}
            </p>
            <p className="text-xs text-secondary">Rata-rata Harga</p>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-secondary/20 mb-3 flex justify-center">
              <Inbox size={64} />
            </div>
            <p className="font-semibold text-primary">Tidak ada produk</p>
            <p className="text-secondary text-sm mt-1">
              {search ? 'Coba ubah kata kunci pencarian' : 'Klik "Tambah Produk" untuk mulai'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-neutral border-b border-border">
                  <th className="text-left px-4 py-3 text-xs font-semibold text-secondary uppercase tracking-wide">Produk</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-secondary uppercase tracking-wide">Kategori</th>
                  <th className="text-right px-4 py-3 text-xs font-semibold text-secondary uppercase tracking-wide">Harga</th>
                  <th className="text-right px-4 py-3 text-xs font-semibold text-secondary uppercase tracking-wide">Stok</th>
                  <th className="text-center px-4 py-3 text-xs font-semibold text-secondary uppercase tracking-wide">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((product) => (
                  <tr key={product.id} className="hover:bg-neutral/50 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <Icon name={product.icon} size={24} className="text-tertiary" />
                        <div>
                          <p className="font-semibold text-primary">{product.name}</p>
                          <p className="text-xs text-secondary">{product.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`badge ${categoryColors[product.category] || 'bg-neutral text-secondary'}`}>
                        {product.category}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right font-semibold text-primary">
                      {formatRupiah(product.price)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span className={`font-semibold ${product.stock > 10 ? 'text-success' : product.stock > 0 ? 'text-warning' : 'text-danger'}`}>
                        {product.stock ?? '∞'}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => handleEdit(product)}
                          className="btn-ghost text-xs py-1.5 px-3 flex items-center gap-1.5"
                        >
                          <Pencil size={14} /> Edit
                        </button>
                        <button
                          onClick={() => handleDelete(product)}
                          className="text-danger/60 hover:text-danger text-xs font-medium px-3 py-1.5 
                                     rounded-lg hover:bg-danger-light transition-all duration-150 flex items-center gap-1.5"
                        >
                          <Trash2 size={14} /> Hapus
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Product Form Modal */}
      {showForm && (
        <ProductForm
          product={editProduct}
          onClose={() => { setShowForm(false); setEditProduct(null); }}
          onSave={handleSave}
        />
      )}

      {/* Delete Confirm Modal */}
      {deleteConfirm && (
        <div
          className="fixed inset-0 bg-primary/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 fade-in"
          onClick={(e) => e.target === e.currentTarget && setDeleteConfirm(null)}
        >
          <div className="bg-white rounded-2xl shadow-modal w-full max-w-sm p-6 slide-up text-center">
            <div className="text-danger/20 mb-3 flex justify-center">
              <Trash2 size={64} />
            </div>
            <h3 className="font-bold text-primary text-lg mb-2">Hapus Produk?</h3>
            <p className="text-secondary text-sm mb-6">
              "<strong>{deleteConfirm.name}</strong>" akan dihapus secara permanen.
            </p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteConfirm(null)} className="btn-secondary flex-1">
                Batal
              </button>
              <button onClick={confirmDelete} className="btn-danger flex-1">
                Hapus
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
