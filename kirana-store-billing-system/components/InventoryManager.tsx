import React from 'react';
import { Product } from '../types';
import { LOW_STOCK_THRESHOLD, STORE_NAME } from '../constants';
import PlusIcon from './icons/PlusIcon';
import PencilIcon from './icons/PencilIcon';
import TrashIcon from './icons/TrashIcon';
import WarningIcon from './icons/WarningIcon';
import DownloadIcon from './icons/DownloadIcon';
import { useLanguage } from '../contexts/LanguageContext';

declare global {
  interface Window {
    jspdf: any;
  }
}

interface InventoryManagerProps {
  products: Product[];
  onAddProduct: () => void;
  onEditProduct: (product: Product) => void;
  onDeleteProduct: (productId: number) => void;
}

const InventoryManager: React.FC<InventoryManagerProps> = ({
  products,
  onAddProduct,
  onEditProduct,
  onDeleteProduct,
}) => {
  const { t } = useLanguage();
  const lowStockProducts = products.filter(
    (p) => p.stock > 0 && p.stock <= LOW_STOCK_THRESHOLD
  );

  const handleDownloadReport = () => {
    if (lowStockProducts.length === 0) {
      alert(t('noLowStockProductsAlert'));
      return;
    }

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    const pageW = doc.internal.pageSize.getWidth();

    // 1. Store Name (Header) & Logo
    doc.setFontSize(22);
    doc.setFont('helvetica', 'bold');
    doc.text(STORE_NAME, pageW / 2, 20, { align: 'center' });
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(14);
    doc.text('Low Stock Report', pageW / 2, 30, { align: 'center' });
    doc.setFontSize(10);
    const reportDate = new Date().toLocaleDateString();
    doc.text(`Date: ${reportDate}`, pageW - 15, 40, { align: 'right' });


    // 2. Table of low stock items
    doc.autoTable({
        startY: 50,
        head: [['Product Name', 'Current Stock', 'Minimum Threshold']],
        body: lowStockProducts.map(p => [
            p.name,
            p.stock,
            LOW_STOCK_THRESHOLD
        ]),
        theme: 'striped',
        headStyles: { fillColor: '#1d4ed8', textColor: '#ffffff' },
        styles: { fontSize: 10, cellPadding: 2.5 },
        columnStyles: {
            0: { cellWidth: 'auto' },
            1: { halign: 'right' },
            2: { halign: 'right' }
        },
        margin: { left: 15, right: 15 },
    });
    
    // 3. Save the PDF
    const date = new Date();
    const formattedDate = `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}-${date.getDate().toString().padStart(2, '0')}`;
    doc.save(`low-stock-report-${formattedDate}.pdf`);
  };

  return (
    <div className="bg-card p-4 rounded-lg shadow-md">
      <div className="flex justify-between items-center mb-4 border-b pb-2">
        <h2 className="text-xl font-bold text-textPrimary">{t('inventoryManagement')}</h2>
        <button
          onClick={onAddProduct}
          className="bg-primary text-white py-2 px-4 rounded-md text-sm font-semibold hover:bg-blue-700 transition-colors duration-300 flex items-center gap-2"
        >
          <PlusIcon className="w-5 h-5" />
          {t('addNewProduct')}
        </button>
      </div>

      {lowStockProducts.length > 0 && (
        <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-800 p-4 mb-4 rounded-md shadow" role="alert">
            <div className="flex items-center">
                <WarningIcon className="w-6 h-6 mr-3 text-yellow-600"/>
                <div>
                    <p className="font-bold">{t('lowStockWarning')}</p>
                    <p className="text-sm">
                        {t('lowStockWarningMessage', {
                            count: lowStockProducts.length,
                            items: t(lowStockProducts.length > 1 ? 'item_plural' : 'item_singular')
                        })}
                    </p>
                </div>
            </div>
        </div>
      )}

      <div className="max-h-[70vh] overflow-x-auto">
        <table className="w-full text-sm text-left text-textSecondary">
          <thead className="text-xs text-textPrimary uppercase bg-slate-100 sticky top-0">
            <tr>
              <th scope="col" className="px-6 py-3">{t('productName')}</th>
              <th scope="col" className="px-6 py-3">{t('category')}</th>
              <th scope="col" className="px-6 py-3 text-right">{t('price')}</th>
              <th scope="col" className="px-6 py-3 text-right">{t('stock')}</th>
              <th scope="col" className="px-6 py-3 text-center">{t('actions')}</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => {
              const isLowStock = product.stock > 0 && product.stock <= LOW_STOCK_THRESHOLD;
              const isOutOfStock = product.stock === 0;

              return (
                <tr key={product.id} className={`border-b hover:bg-slate-50 ${isLowStock ? 'bg-yellow-50' : 'bg-white'} ${isOutOfStock ? 'opacity-60' : ''}`}>
                  <th scope="row" className="px-6 py-4 font-medium text-textPrimary whitespace-nowrap flex items-center gap-3">
                     <img src={product.imageUrl} alt={product.name} className="w-10 h-10 object-cover rounded-md" />
                     {product.name}
                  </th>
                  <td className="px-6 py-4">{product.category}</td>
                  <td className="px-6 py-4 text-right font-mono">₹{product.price.toFixed(2)}</td>
                  <td className={`px-6 py-4 text-right font-semibold ${product.stock <= LOW_STOCK_THRESHOLD ? 'text-red-500' : 'text-textPrimary'}`}>
                    <div className="flex items-center justify-end gap-1">
                      {isLowStock && <span title={`Stock is low: ${product.stock}`}><WarningIcon className="w-4 h-4 text-yellow-500" /></span>}
                      {product.stock}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <button onClick={() => onEditProduct(product)} className="p-2 text-blue-600 hover:bg-blue-100 rounded-full" aria-label={t('editProduct')}>
                        <PencilIcon className="w-5 h-5" />
                      </button>
                      <button onClick={() => onDeleteProduct(product.id)} className="p-2 text-red-600 hover:bg-red-100 rounded-full" aria-label={t('deleteProduct')}>
                        <TrashIcon className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      <div className="mt-4 pt-4 border-t flex justify-end">
        <button
          onClick={handleDownloadReport}
          disabled={lowStockProducts.length === 0}
          className="bg-secondary text-white py-2 px-4 rounded-md text-sm font-semibold hover:bg-orange-600 transition-colors duration-300 flex items-center gap-2 disabled:bg-slate-400 disabled:cursor-not-allowed"
        >
          <DownloadIcon className="w-5 h-5" />
          {t('downloadLowStockReport')}
        </button>
      </div>
    </div>
  );
};

export default InventoryManager;
