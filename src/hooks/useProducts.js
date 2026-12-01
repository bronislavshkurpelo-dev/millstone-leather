import { useState, useEffect } from 'react';
import {
  getProducts,
  addProduct,
  updateProduct,
  deleteProduct,
  resetToDefaults,
  subscribeToProducts,
  syncProductsFromServer
} from '../services/productStore';

export function useProducts() {
  const [products, setProducts] = useState(getProducts());

  useEffect(() => {
    syncProductsFromServer();

    const unsubscribe = subscribeToProducts((updated) => {
      setProducts(updated);
    });

    const handleStorage = (e) => {
      if (e.key === 'millstone_catalog_v5') {
        setProducts(getProducts());
      }
    };
    window.addEventListener('storage', handleStorage);

    return () => {
      unsubscribe();
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  return {
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    resetToDefaults
  };
}
