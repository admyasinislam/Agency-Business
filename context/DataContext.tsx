import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product, SiteContent } from '../types';
import { PRODUCTS, INITIAL_CONTENT } from '../constants';

interface DataContextType {
  products: Product[];
  siteContent: SiteContent;
  addProduct: (product: Product) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  updateSiteContent: (content: Partial<SiteContent>) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const stored = localStorage.getItem('pixelforge_products');
      return stored ? JSON.parse(stored) : PRODUCTS;
    } catch {
      return PRODUCTS;
    }
  });

  const [siteContent, setSiteContent] = useState<SiteContent>(() => {
    try {
      const stored = localStorage.getItem('pixelforge_content');
      return stored ? JSON.parse(stored) : INITIAL_CONTENT;
    } catch {
      return INITIAL_CONTENT;
    }
  });

  useEffect(() => {
    localStorage.setItem('pixelforge_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('pixelforge_content', JSON.stringify(siteContent));
  }, [siteContent]);

  const addProduct = (product: Product) => {
    setProducts(prev => [product, ...prev]);
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  const updateSiteContent = (updates: Partial<SiteContent>) => {
    setSiteContent(prev => ({ ...prev, ...updates }));
  };

  return (
    <DataContext.Provider value={{ products, siteContent, addProduct, updateProduct, deleteProduct, updateSiteContent }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
