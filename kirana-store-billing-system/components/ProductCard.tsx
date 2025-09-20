
import React from 'react';
import { Product } from '../types';
import PlusIcon from './icons/PlusIcon';
import { useLanguage } from '../contexts/LanguageContext';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  const { t } = useLanguage();
  const isOutOfStock = product.stock <= 0;

  return (
    <div className={`border rounded-lg p-2 flex flex-col items-center text-center shadow-sm hover:shadow-lg transition-shadow duration-300 bg-white relative ${isOutOfStock ? 'opacity-60' : 'border-slate-200'}`}>
      <div className="absolute top-1 right-1 bg-slate-100 text-textSecondary text-xs font-bold px-2 py-0.5 rounded-full">
        {t('stock')}: {product.stock}
      </div>
      <img 
        src={product.imageUrl} 
        alt={product.name} 
        className="w-full h-24 object-cover rounded-md mb-2" 
      />
      <h3 className="text-sm font-semibold text-textPrimary h-10 flex items-center justify-center">{product.name}</h3>
      <p className="text-xs text-textSecondary mb-2">{product.category}</p>
      <p className="text-lg font-bold text-primary mb-2">₹{product.price.toFixed(2)}</p>
      <button
        onClick={() => onAddToCart(product)}
        className="w-full bg-primary text-white py-1.5 px-3 rounded-md text-sm font-semibold hover:bg-blue-700 transition-colors duration-300 flex items-center justify-center gap-1 disabled:bg-slate-400 disabled:cursor-not-allowed"
        aria-label={`Add ${product.name} to cart`}
        disabled={isOutOfStock}
      >
        {isOutOfStock ? (
          <span>{t('outOfStock')}</span>
        ) : (
          <>
            <PlusIcon className="w-4 h-4" />
            <span>{t('addToCart')}</span>
          </>
        )}
      </button>
    </div>
  );
};

export default ProductCard;
