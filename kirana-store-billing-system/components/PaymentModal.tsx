import React, { useState } from 'react';
import { Debt } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface PaymentModalProps {
  debt: Debt;
  onClose: () => void;
  onConfirmPayment: (amount: number) => void;
}

const PaymentModal: React.FC<PaymentModalProps> = ({ debt, onClose, onConfirmPayment }) => {
  const { t } = useLanguage();
  const [amount, setAmount] = useState<string>(debt.pendingAmount.toFixed(2));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const paymentAmount = parseFloat(amount);
    if (isNaN(paymentAmount) || paymentAmount <= 0) {
      alert(t('validPaymentAlert'));
      return;
    }
     if (paymentAmount > debt.pendingAmount) {
      alert(t('paymentMoreThanPendingAlert', {amount: debt.pendingAmount.toFixed(2)}));
      return;
    }
    onConfirmPayment(paymentAmount);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-sm">
        <form onSubmit={handleSubmit}>
          <div className="p-6">
            <h2 className="text-xl font-bold text-primary mb-2">{t('recordPayment')}</h2>
            <p className="text-sm text-textSecondary mb-4">{t('forBill')} #{debt.billNumber}</p>
            <p className="mb-2">{t('pendingAmount')}: <span className="font-bold">₹{debt.pendingAmount.toFixed(2)}</span></p>
            <div>
              <label htmlFor="paymentAmount" className="block text-sm font-medium text-textSecondary mb-1">{t('paymentAmount')}</label>
              <input
                type="number"
                id="paymentAmount"
                name="paymentAmount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full border-slate-300 rounded-md shadow-sm text-lg"
                required
                step="0.01"
                min="0.01"
                max={debt.pendingAmount.toFixed(2)}
                autoFocus
              />
            </div>
          </div>
          <div className="p-4 bg-slate-50 border-t flex justify-end gap-3">
            <button type="button" onClick={onClose} className="px-4 py-2 bg-slate-200 text-textPrimary rounded-md hover:bg-slate-300 transition-colors">
              {t('cancel')}
            </button>
            <button type="submit" className="px-4 py-2 bg-secondary text-white rounded-md hover:bg-orange-600 transition-colors">
              {t('confirmPayment')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PaymentModal;
