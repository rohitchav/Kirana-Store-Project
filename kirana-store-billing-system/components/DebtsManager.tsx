import React, { useState, useMemo } from 'react';
import { Customer, Debt } from '../types';
import PaymentModal from './PaymentModal';
import UsersIcon from './icons/UsersIcon';
import WarningIcon from './icons/WarningIcon';
import { useLanguage } from '../contexts/LanguageContext';

interface DebtsManagerProps {
  customers: Customer[];
  debts: Debt[];
  onRecordPayment: (debtId: number, amount: number) => void;
}

const DebtsManager: React.FC<DebtsManagerProps> = ({ customers, debts, onRecordPayment }) => {
  const { t } = useLanguage();
  const [selectedCustomerId, setSelectedCustomerId] = useState<number | null>(null);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [debtToPay, setDebtToPay] = useState<Debt | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const customersWithDebt = useMemo(() => {
    return customers
      .filter(c => c.outstandingBalance > 0)
      .filter(c => 
        c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        c.phone.includes(searchTerm)
      )
      .sort((a, b) => b.outstandingBalance - a.outstandingBalance);
  }, [customers, searchTerm]);

  const toggleCustomerDetails = (customerId: number) => {
    setSelectedCustomerId(prevId => (prevId === customerId ? null : customerId));
  };

  const handleOpenPaymentModal = (debt: Debt) => {
    setDebtToPay(debt);
    setIsPaymentModalOpen(true);
  };

  const handleProcessPayment = (amount: number) => {
    if (debtToPay) {
      onRecordPayment(debtToPay.id, amount);
    }
    setIsPaymentModalOpen(false);
    setDebtToPay(null);
  };
  
  return (
    <div className="bg-card p-4 rounded-lg shadow-md">
      <div className="flex flex-col md:flex-row justify-between items-center mb-4 border-b pb-2">
        <h2 className="text-xl font-bold text-textPrimary flex items-center gap-2">
            <UsersIcon className="w-6 h-6 text-primary" />
            {t('customerDebts')}
        </h2>
        <div className="relative mt-2 md:mt-0">
            <input
            type="text"
            placeholder={t('searchCustomers')}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full md:w-64 pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-primary focus:border-primary"
            />
            <svg className="w-5 h-5 text-textSecondary absolute left-3 top-1/2 -translate-y-1/2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
            </svg>
        </div>
      </div>
      
      <div className="space-y-4">
        {customersWithDebt.length > 0 ? customersWithDebt.map(customer => {
          const customerDebts = debts.filter(d => d.customerId === customer.id && d.pendingAmount > 0);
          const isExpanded = selectedCustomerId === customer.id;
          return (
            <div key={customer.id} className="border border-slate-200 rounded-lg">
              <button
                onClick={() => toggleCustomerDetails(customer.id)}
                className="w-full flex justify-between items-center p-4 text-left hover:bg-slate-50"
                aria-expanded={isExpanded}
              >
                <div>
                  <p className="font-semibold text-primary">{customer.name}</p>
                  <p className="text-sm text-textSecondary">{customer.phone}</p>
                </div>
                <div className="flex items-center gap-4">
                    <span className="text-lg font-bold text-red-600">
                        ₹{customer.outstandingBalance.toFixed(2)}
                    </span>
                    <svg
                        className={`w-5 h-5 text-textSecondary transform transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                        xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/>
                    </svg>
                </div>
              </button>

              {isExpanded && (
                <div className="p-4 bg-slate-50 border-t">
                  <h4 className="font-semibold mb-2">{t('pendingBills')}</h4>
                  <ul className="space-y-3">
                    {customerDebts.map(debt => (
                      <li key={debt.id} className="bg-white p-3 rounded-md shadow-sm flex flex-col md:flex-row justify-between md:items-center">
                        <div>
                          <p className="text-sm font-medium">{t('bill')} #{debt.billNumber}</p>
                          <p className="text-xs text-textSecondary">{new Date(debt.date).toLocaleDateString()}</p>
                          <p className="text-sm mt-1">
                            {t('totalAmount')}: ₹{debt.billAmount.toFixed(2)} | {t('paid')}: ₹{debt.amountPaid.toFixed(2)}
                          </p>
                        </div>
                        <div className="mt-2 md:mt-0 flex items-center gap-3">
                            <span className="font-semibold text-red-500">
                                {t('due')}: ₹{debt.pendingAmount.toFixed(2)}
                            </span>
                            <button
                                onClick={() => handleOpenPaymentModal(debt)}
                                className="px-3 py-1 text-sm bg-secondary text-white rounded-md hover:bg-orange-600"
                            >
                                {t('recordPayment')}
                            </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          );
        }) : (
            <div className="text-center py-12 text-textSecondary">
                <p>{t('noDebts')}</p>
            </div>
        )}
      </div>

      {isPaymentModalOpen && debtToPay && (
        <PaymentModal
          debt={debtToPay}
          onClose={() => setIsPaymentModalOpen(false)}
          onConfirmPayment={handleProcessPayment}
        />
      )}
    </div>
  );
};

export default DebtsManager;
