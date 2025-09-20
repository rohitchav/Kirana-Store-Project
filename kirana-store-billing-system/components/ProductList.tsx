
import React from 'react';
import { Product } from '../types';
import ProductCard from './ProductCard';
import { useLanguage } from '../contexts/LanguageContext';

interface ProductListProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
}

const ProductList: React.FC<ProductListProps> = ({ products, onAddToCart }) => {
  const { t } = useLanguage();
  return (
    <div className="bg-card p-4 rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-4 text-textPrimary border-b pb-2">{t('products')}</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 max-h-[75vh] overflow-y-auto pr-2">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
        ))}
      </div>
    </div>
  );
};

export default ProductList;
