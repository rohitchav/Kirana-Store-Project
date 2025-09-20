import React from 'react';
import { CartItem, Product } from '../types';
import CartItemComponent from './CartItem';
import ShoppingCartIcon from './icons/ShoppingCartIcon';
import { useLanguage } from '../contexts/LanguageContext';

interface CartProps {
  cartItems: CartItem[];
  products: Product[];
  discount: number;
  onSetDiscount: (discount: number) => void;
  onUpdateQuantity: (productId: number, newQuantity: number) => void;
  onRemoveFromCart: (productId: number) => void;
  onClearCart: () => void;
  onGenerateBill: () => void;
}

const Cart: React.FC<CartProps> = ({
  cartItems,
  products,
  discount,
  onSetDiscount,
  onUpdateQuantity,
  onRemoveFromCart,
  onClearCart,
  onGenerateBill,
}) => {
  const { t } = useLanguage();
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const discountedSubtotal = subtotal - discount;
  const total = discountedSubtotal;
  
  const handleDiscountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let newDiscount = parseFloat(e.target.value) || 0;
    if (newDiscount < 0) newDiscount = 0;
    if (newDiscount > subtotal) newDiscount = subtotal;
    onSetDiscount(newDiscount);
  };

  return (
    <div className="bg-card p-4 rounded-lg shadow-md sticky top-20">
      <h2 className="text-xl font-bold mb-4 text-textPrimary border-b pb-2 flex items-center gap-2">
        <ShoppingCartIcon className="w-6 h-6 text-primary" />
        {t('currentBill')}
      </h2>
      <div className="max-h-60 overflow-y-auto pr-2 mb-4">
        {cartItems.length === 0 ? (
          <p className="text-textSecondary text-center py-8">{t('cartIsEmpty')}</p>
        ) : (
          <ul className="space-y-3">
            {cartItems.map((item) => {
              const productInStock = products.find(p => p.id === item.id);
              return (
                <CartItemComponent
                  key={item.id}
                  item={item}
                  stock={productInStock?.stock ?? 0}
                  onUpdateQuantity={onUpdateQuantity}
                  onRemoveFromCart={onRemoveFromCart}
                />
              )
            })}
          </ul>
        )}
      </div>
      {cartItems.length > 0 && (
        <>
          <div className="border-t pt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-textSecondary">{t('subtotal')}</span>
              <span className="font-medium text-textPrimary">₹{subtotal.toFixed(2)}</span>
            </div>
             <div className="flex justify-between items-center">
              <label htmlFor="discount" className="text-textSecondary">{t('discount')}</label>
              <div className="flex items-center">
                  <span className="mr-1 font-medium text-textPrimary">₹</span>
                  <input
                    type="number"
                    id="discount"
                    value={discount}
                    onChange={handleDiscountChange}
                    className="w-20 text-right font-medium text-textPrimary border-slate-300 rounded-md shadow-sm p-1"
                    min="0"
                    max={subtotal}
                    step="1"
                    />
              </div>
            </div>
            <div className="flex justify-between text-lg font-bold text-primary border-t pt-2 mt-2">
              <span>{t('total')}</span>
              <span>₹{total.toFixed(2)}</span>
            </div>
          </div>
          <div className="mt-6 flex flex-col gap-3">
            <button
              onClick={onGenerateBill}
              className="w-full bg-secondary text-white py-2 px-4 rounded-md font-bold hover:bg-orange-600 transition-colors duration-300"
            >
              {t('generateBill')}
            </button>
            <button
              onClick={onClearCart}
              className="w-full bg-red-500 text-white py-2 px-4 rounded-md font-semibold hover:bg-red-600 transition-colors duration-300"
            >
              {t('clearCart')}
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
