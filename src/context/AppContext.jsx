// src/context/AppContext.jsx
import { createContext, useContext, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { seedProducts } from '../data/seedProducts';
import { generateId, generateTransactionId } from '../utils/generateId';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [products, setProducts] = useLocalStorage('pos_products', seedProducts);
  const [transactions, setTransactions] = useLocalStorage('pos_transactions', []);

  // ── Products ──────────────────────────────────────────────
  const addProduct = useCallback((productData) => {
    const newProduct = { ...productData, id: generateId('prod') };
    setProducts((prev) => [...prev, newProduct]);
    return newProduct;
  }, [setProducts]);

  const updateProduct = useCallback((id, productData) => {
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...productData } : p)));
  }, [setProducts]);

  const deleteProduct = useCallback((id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  }, [setProducts]);

  // ── Transactions ───────────────────────────────────────────
  const addTransaction = useCallback((transactionData) => {
    const newTransaction = {
      ...transactionData,
      id: generateTransactionId(),
      date: new Date().toISOString(),
    };
    setTransactions((prev) => [newTransaction, ...prev]);
    return newTransaction;
  }, [setTransactions]);

  const getCategories = useCallback(() => {
    return [...new Set(products.map((p) => p.category))].filter(Boolean).sort();
  }, [products]);

  const value = {
    products,
    transactions,
    addProduct,
    updateProduct,
    deleteProduct,
    addTransaction,
    getCategories,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
