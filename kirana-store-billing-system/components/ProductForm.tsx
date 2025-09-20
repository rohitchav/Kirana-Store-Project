
import React, { useState, useEffect } from 'react';
import { Product } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface ProductFormProps {
  productToEdit: Product | null;
  onClose: () => void;
  onAddProduct: (productData: Omit<Product, 'id'>) => void;
  onUpdateProduct: (product: Product) => void;
}

const ProductForm: React.FC<ProductFormProps> = ({ 
  productToEdit, 
  onClose, 
  onAddProduct, 
  onUpdateProduct 
}) => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: '',
    stock: '',
    imageUrl: '',
  });

  const isEditMode = !!productToEdit;

  useEffect(() => {
    if (isEditMode) {
      setFormData({
        name: productToEdit.name,
        price: String(productToEdit.price),
        category: productToEdit.category,
        stock: String(productToEdit.stock),
        imageUrl: productToEdit.imageUrl,
      });
    }
  }, [productToEdit, isEditMode]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const productData = {
        name: formData.name,
        price: parseFloat(formData.price) || 0,
        category: formData.category,
        stock: parseInt(formData.stock, 10) || 0,
        imageUrl: formData.imageUrl || `https://picsum.photos/seed/${formData.name.replace(/\s+/g, '')}/400/300`,
    };

    if (isEditMode) {
        onUpdateProduct({ ...productData, id: productToEdit.id });
    } else {
        onAddProduct(productData);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-lg">
        <form onSubmit={handleSubmit}>
          <div className="p-6">
            <h2 className="text-xl font-bold text-primary mb-4">
              {isEditMode ? t('editProduct') : t('addNewProduct')}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-textSecondary mb-1">{t('productNameLabel')}</label>
                <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} className="w-full border-slate-300 rounded-md shadow-sm" required />
              </div>
              <div>
                <label htmlFor="category" className="block text-sm font-medium text-textSecondary mb-1">{t('categoryLabel')}</label>
                <input type="text" id="category" name="category" value={formData.category} onChange={handleChange} className="w-full border-slate-300 rounded-md shadow-sm" />
              </div>
              <div>
                <label htmlFor="price" className="block text-sm font-medium text-textSecondary mb-1">{t('priceLabel')}</label>
                <input type="number" id="price" name="price" value={formData.price} onChange={handleChange} className="w-full border-slate-300 rounded-md shadow-sm" required step="0.01" min="0" />
              </div>
              <div>
                <label htmlFor="stock" className="block text-sm font-medium text-textSecondary mb-1">{t('stockLabel')}</label>
                <input type="number" id="stock" name="stock" value={formData.stock} onChange={handleChange} className="w-full border-slate-300 rounded-md shadow-sm" required min="0" />
              </div>
              <div className="md:col-span-2">
                <label htmlFor="imageUrl" className="block text-sm font-medium text-textSecondary mb-1">{t('imageUrlLabel')}</label>
                <input type="text" id="imageUrl" name="imageUrl" value={formData.imageUrl} onChange={handleChange} className="w-full border-slate-300 rounded-md shadow-sm" />
              </div>
            </div>
          </div>
          <div className="p-4 bg-slate-50 border-t flex justify-end gap-3">
            <button type="button" onClick={onClose} className="px-4 py-2 bg-slate-200 text-textPrimary rounded-md hover:bg-slate-300 transition-colors">
              {t('cancel')}
            </button>
            <button type="submit" className="px-4 py-2 bg-secondary text-white rounded-md hover:bg-orange-600 transition-colors">
              {isEditMode ? t('saveChanges') : t('addProduct')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductForm;
