
import React from 'react';
import { CartItem } from '../types';
import PlusIcon from './icons/PlusIcon';
import MinusIcon from './icons/MinusIcon';
import TrashIcon from './icons/TrashIcon';
import { useLanguage } from '../contexts/LanguageContext';

interface CartItemProps {
  item: CartItem;
  stock: number;
  onUpdateQuantity: (productId: number, newQuantity: number) => void;
  onRemoveFromCart: (productId: number) => void;
}

const CartItemComponent: React.FC<CartItemProps> = ({ item, stock, onUpdateQuantity, onRemoveFromCart }) => {
  const { t } = useLanguage();
  return (
    <li className="flex items-center justify-between bg-slate-50 p-2 rounded-md">
      <div className="flex items-center gap-3">
        <img src={item.imageUrl} alt={item.name} className="w-12 h-12 object-cover rounded" />
        <div>
          <p className="text-sm font-semibold text-textPrimary">{item.name}</p>
          <p className="text-xs text-textSecondary">₹{item.price.toFixed(2)}</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <div className="flex items-center border border-slate-200 rounded">
          <button 
            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)} 
            className="p-1 hover:bg-slate-200"
            aria-label={t('decreaseQuantity')}
          >
            <MinusIcon className="w-4 h-4 text-textSecondary" />
          </button>
          <span className="px-2 text-sm font-medium">{item.quantity}</span>
          <button 
            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)} 
            className="p-1 hover:bg-slate-200 disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label={t('increaseQuantity')}
            disabled={item.quantity >= stock}
          >
            <PlusIcon className="w-4 h-4 text-textSecondary" />
          </button>
        </div>
        <button onClick={() => onRemoveFromCart(item.id)} className="p-1 hover:bg-red-100 rounded" aria-label={t('removeItem')}>
          <TrashIcon className="w-4 h-4 text-red-500" />
        </button>
      </div>
    </li>
  );
};

export default CartItemComponent;
