import React, { useRef, useEffect, useState } from 'react';
import { CartItem, Customer, PaymentMode } from '../types';
import { STORE_NAME, UPI_ID } from '../constants';
import UserPlusIcon from './icons/UserPlusIcon';
import CashIcon from './icons/CashIcon';
import CreditCardIcon from './icons/CreditCardIcon';
import { useLanguage } from '../contexts/LanguageContext';

declare global {
  interface Window {
    jspdf: any;
  }
}

declare const QRCode: any;

interface BillModalProps {
  cartItems: CartItem[];
  discount: number;
  customers: Customer[];
  onClose: () => void;
  onFinalizeSale: (paymentMode: PaymentMode, billNumber: string, customerId?: number) => void;
  onAddNewCustomer: () => void;
}

type ViewState = 'PAYMENT' | 'CREDIT_CUSTOMER_SELECT';

const BillModal: React.FC<BillModalProps> = ({ 
    cartItems, 
    discount, 
    customers,
    onClose, 
    onFinalizeSale,
    onAddNewCustomer
}) => {
  const { t } = useLanguage();
  const billContentRef = useRef<HTMLDivElement>(null);
  const qrCodeRef = useRef<HTMLDivElement>(null);
  const [viewState, setViewState] = useState<ViewState>('PAYMENT');
  const [selectedCustomerId, setSelectedCustomerId] = useState<string>('');

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const discountedSubtotal = subtotal - discount;
  const total = discountedSubtotal;
  const billDate = new Date();
  const billNumber = `INV-${billDate.getFullYear()}${(billDate.getMonth() + 1).toString().padStart(2, '0')}${billDate.getDate().toString().padStart(2, '0')}-${Math.floor(1000 + Math.random() * 9000)}`;
  
  useEffect(() => {
    if (qrCodeRef.current && total > 0) {
      qrCodeRef.current.innerHTML = ""; // Clear previous QR code
      const upiString = `upi://pay?pa=${UPI_ID}&pn=${encodeURIComponent(STORE_NAME)}&am=${total.toFixed(2)}&cu=INR&tn=${billNumber}`;
      new QRCode(qrCodeRef.current, {
        text: upiString,
        width: 128,
        height: 128,
      });
    }
  }, [total, billNumber]);

  const handlePrint = () => {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    const pageW = doc.internal.pageSize.getWidth();
    const pageH = doc.internal.pageSize.getHeight();

    // Set Font
    doc.setFont('helvetica', 'normal');

    // 1. Store Name (Header)
    doc.setFontSize(22);
    doc.setFont('helvetica', 'bold');
    doc.text(STORE_NAME, pageW / 2, 20, { align: 'center' });
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.text("123 Market St, Anytown, IN", pageW / 2, 28, { align: 'center' });

    // 2. Invoice Details
    doc.setFontSize(11);
    doc.text(`${t('billNo')}: ${billNumber}`, 15, 40);
    doc.text(`${t('date')}: ${billDate.toLocaleString()}`, pageW - 15, 40, { align: 'right' });
    
    // 3. Line separator
    doc.setLineWidth(0.2);
    doc.line(15, 45, pageW - 15, 45);

    // 4. Items Table
    doc.autoTable({
        startY: 50,
        head: [[t('itemName'), t('quantity'), t('pricePerItem'), t('totalAmount')]],
        body: cartItems.map(item => [
            item.name,
            item.quantity,
            item.price.toFixed(2),
            (item.price * item.quantity).toFixed(2)
        ]),
        theme: 'striped',
        headStyles: { fillColor: '#1d4ed8', textColor: '#ffffff' },
        styles: { fontSize: 10, cellPadding: 2.5 },
        columnStyles: {
            0: { cellWidth: 'auto' },
            1: { halign: 'center' },
            2: { halign: 'right' },
            3: { halign: 'right' }
        },
        margin: { left: 15, right: 15 },
    });

    const finalY = (doc as any).autoTable.previous.finalY;

    // 5. Totals section
    const totalsStartY = finalY + 10;
    const totalsBody = [
        [`${t('subtotal').replace(':', '')}`, subtotal.toFixed(2)],
        [`${t('discount').replace(':', '')}`, `- ${discount.toFixed(2)}`],
        [`${t('grandTotal')}`, total.toFixed(2)],
    ];
    doc.autoTable({
        startY: totalsStartY,
        body: totalsBody,
        theme: 'plain',
        tableWidth: 70,
        margin: { left: pageW - 85 }, // Align right
        styles: { fontSize: 11, cellPadding: 2 },
        columnStyles: { 
            0: { fontStyle: 'normal', halign: 'right' }, 
            1: { fontStyle: 'bold', halign: 'right' } 
        },
        didDrawCell: (data: any) => {
            if (data.row.index === totalsBody.length - 1) {
                doc.setLineWidth(0.3);
                doc.line(data.cell.x, data.cell.y, data.cell.x + data.cell.width, data.cell.y);
            }
        }
    });
    
    // 6. QR Code
    if (qrCodeRef.current?.querySelector('canvas')) {
        const qrCanvas = qrCodeRef.current.querySelector('canvas');
        if (qrCanvas) {
            const qrImage = qrCanvas.toDataURL('image/png');
            doc.addImage(qrImage, 'PNG', 15, totalsStartY, 40, 40);
            doc.setFontSize(10);
            doc.text(t('scanToPay'), 35, totalsStartY + 45, { align: 'center' });
        }
    }

    // 7. Thank You message
    doc.setFontSize(12);
    doc.text(t('thankYou'), pageW / 2, pageH - 15, { align: 'center' });
    
    doc.save(`invoice-${billNumber}.pdf`);
  };
  
  const handleConfirmCredit = () => {
    if (selectedCustomerId) {
        onFinalizeSale('Credit', billNumber, Number(selectedCustomerId));
    } else {
        alert(t('selectCustomerAlert'));
    }
  };

  const renderFooter = () => {
    if (viewState === 'CREDIT_CUSTOMER_SELECT') {
        return (
             <div className="p-4 bg-slate-50 border-t">
                <h3 className="text-lg font-semibold text-textPrimary mb-3">{t('selectCustomerForCredit')}</h3>
                <div className="flex gap-2">
                    <select
                        value={selectedCustomerId}
                        onChange={(e) => setSelectedCustomerId(e.target.value)}
                        className="w-full border-slate-300 rounded-md shadow-sm"
                    >
                        <option value="">{t('selectCustomer')}</option>
                        {customers.map(c => <option key={c.id} value={c.id}>{c.name} ({c.phone})</option>)}
                    </select>
                    <button onClick={onAddNewCustomer} className="p-2 bg-slate-200 text-textPrimary rounded-md hover:bg-slate-300 transition-colors" title={t('addNewCustomer')}>
                        <UserPlusIcon className="w-5 h-5"/>
                    </button>
                </div>
                <div className="mt-4 flex justify-end gap-3">
                    <button onClick={() => setViewState('PAYMENT')} className="px-4 py-2 bg-slate-200 text-textPrimary rounded-md hover:bg-slate-300 transition-colors">
                        {t('back')}
                    </button>
                    <button onClick={handleConfirmCredit} disabled={!selectedCustomerId} className="px-4 py-2 bg-secondary text-white rounded-md hover:bg-orange-600 transition-colors disabled:bg-slate-400">
                        {t('confirmCredit')}
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="p-4 bg-slate-50 border-t">
            <h3 className="text-lg font-semibold text-textPrimary mb-3 text-center">{t('completeTransaction')}</h3>
            <div className="flex justify-around items-center gap-3 mb-4">
                <button onClick={() => onFinalizeSale('Cash', billNumber)} className="flex-1 flex flex-col items-center gap-2 px-4 py-3 bg-green-500 text-white rounded-md hover:bg-green-600 transition-colors">
                    <CashIcon className="w-6 h-6"/>
                    <span className="font-semibold">{t('paidInCash')}</span>
                </button>
                <button onClick={() => onFinalizeSale('Online/UPI', billNumber)} className="flex-1 flex flex-col items-center gap-2 px-4 py-3 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors">
                    <CreditCardIcon className="w-6 h-6"/>
                    <span className="font-semibold">{t('paidOnlineUPI')}</span>
                </button>
                <button onClick={() => setViewState('CREDIT_CUSTOMER_SELECT')} className="flex-1 flex flex-col items-center gap-2 px-4 py-3 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors">
                    <UserPlusIcon className="w-6 h-6"/>
                    <span className="font-semibold">{t('addToCredit')}</span>
                </button>
            </div>
            <div className="flex justify-end gap-3 border-t pt-4">
                <button onClick={handlePrint} className="px-4 py-2 bg-primary text-white rounded-md hover:bg-blue-700 transition-colors">{t('downloadPDF')}</button>
                <button onClick={onClose} className="px-4 py-2 bg-slate-200 text-textPrimary rounded-md hover:bg-slate-300 transition-colors">{t('cancel')}</button>
            </div>
        </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-md max-h-[90vh] flex flex-col">
        <div className="overflow-y-auto">
            <div ref={billContentRef} className="p-8">
                <div className="text-center mb-6 border-b pb-4">
                    <h2 className="text-2xl font-bold text-primary">{t('invoice')}</h2>
                    <p className="text-sm text-textSecondary">{STORE_NAME}</p>
                    <p className="text-xs text-textSecondary">123 Market St, Anytown, IN</p>
                </div>
                <div className="flex justify-between text-xs text-textSecondary mb-4">
                    <span>{t('billNo')}: #{billNumber}</span>
                    <span>{t('date')}: {billDate.toLocaleDateString()} {billDate.toLocaleTimeString()}</span>
                </div>
                <table className="w-full text-sm mb-6">
                    <thead>
                    <tr className="border-b">
                        <th className="text-left font-semibold p-2">{t('item')}</th>
                        <th className="text-center font-semibold p-2">{t('qty')}</th>
                        <th className="text-right font-semibold p-2">{t('rate')}</th>
                        <th className="text-right font-semibold p-2">{t('amount')}</th>
                    </tr>
                    </thead>
                    <tbody>
                    {cartItems.map(item => (
                        <tr key={item.id} className="border-b border-slate-100">
                        <td className="p-2">{item.name}</td>
                        <td className="text-center p-2">{item.quantity}</td>
                        <td className="text-right p-2">₹{item.price.toFixed(2)}</td>
                        <td className="text-right p-2">₹{(item.price * item.quantity).toFixed(2)}</td>
                        </tr>
                    ))}
                    </tbody>
                </table>
                <div className="flex justify-between">
                    <div className="flex flex-col items-center">
                        <div ref={qrCodeRef} className="mb-2"></div>
                        <p className="text-xs font-semibold text-primary">{t('scanToPay')}</p>
                    </div>
                    <div className="space-y-2 text-sm w-1/2">
                        <div className="flex justify-between"><span className="text-textSecondary">{t('subtotal')}</span><span className="font-medium text-textPrimary">₹{subtotal.toFixed(2)}</span></div>
                        <div className="flex justify-between"><span className="text-textSecondary">{t('discount')}</span><span className="font-medium text-textPrimary">- ₹{discount.toFixed(2)}</span></div>
                        <div className="flex justify-between text-base font-bold text-primary border-t-2 border-dashed pt-2 mt-2"><span>{t('grandTotal')}</span><span>₹{total.toFixed(2)}</span></div>
                    </div>
                </div>
                <p className="text-center text-xs text-textSecondary mt-8">{t('thankYou')}</p>
            </div>
        </div>
        {renderFooter()}
      </div>
    </div>
  );
};

export default BillModal;
