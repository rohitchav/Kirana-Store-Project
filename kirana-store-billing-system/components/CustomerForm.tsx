import React, { useState } from 'react';
import { Customer } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface CustomerFormProps {
  onClose: () => void;
  onAddCustomer: (customerData: Omit<Customer, 'id' | 'outstandingBalance'>) => void;
}

const CustomerForm: React.FC<CustomerFormProps> = ({ onClose, onAddCustomer }) => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
        alert(t('fillAllFieldsAlert'));
        return;
    }
    onAddCustomer(formData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-md">
        <form onSubmit={handleSubmit}>
          <div className="p-6">
            <h2 className="text-xl font-bold text-primary mb-4">{t('addNewCustomer')}</h2>
            <div className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-textSecondary mb-1">{t('customerNameLabel')}</label>
                <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} className="w-full border-slate-300 rounded-md shadow-sm" required />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-textSecondary mb-1">{t('phoneLabel')}</label>
                <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} className="w-full border-slate-300 rounded-md shadow-sm" required />
              </div>
            </div>
          </div>
          <div className="p-4 bg-slate-50 border-t flex justify-end gap-3">
            <button type="button" onClick={onClose} className="px-4 py-2 bg-slate-200 text-textPrimary rounded-md hover:bg-slate-300 transition-colors">
              {t('cancel')}
            </button>
            <button type="submit" className="px-4 py-2 bg-secondary text-white rounded-md hover:bg-orange-600 transition-colors">
              {t('addCustomer')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CustomerForm;
