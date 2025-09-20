import React, { useState, useMemo } from 'react';
import { Bill, Product, Customer } from '../types';
import CalendarIcon from './icons/CalendarIcon';
import CurrencyRupeeIcon from './icons/CurrencyRupeeIcon';
import ReceiptIcon from './icons/ReceiptIcon';
import CubeIcon from './icons/CubeIcon';
import { useLanguage } from '../contexts/LanguageContext';

interface DashboardProps {
  bills: Bill[];
  products: Product[];
  customers: Customer[];
}

// A simple line chart component
const SalesChart: React.FC<{ data: { date: string; total: number }[], noDataMessage: string }> = ({ data, noDataMessage }) => {
    if (data.length === 0) {
        return <div className="flex items-center justify-center h-64 text-textSecondary bg-slate-50 rounded-lg">{noDataMessage}</div>;
    }

    const maxSales = Math.max(...data.map(d => d.total), 0);
    const yAxisLabels = [0, maxSales / 2, maxSales].map(val => Math.round(val));

    const points = data.map((d, i) => {
        const x = (i / (data.length - 1 || 1)) * 100;
        const y = 100 - (d.total / (maxSales || 1)) * 100;
        return `${x},${y}`;
    }).join(' ');

    return (
        <div className="p-4 bg-slate-50 rounded-lg">
            <svg viewBox="0 0 100 100" className="w-full h-64" preserveAspectRatio="none">
                {/* Y-axis lines and labels */}
                {yAxisLabels.map((label, i) => (
                    <g key={i}>
                        <line x1="0" y1={100 - (i * 50)} x2="100" y2={100 - (i * 50)} stroke="#e2e8f0" strokeWidth="0.5" />
                        <text x="-1" y={100 - (i * 50)} dy="0.3em" textAnchor="end" fontSize="4" fill="#64748b">₹{label}</text>
                    </g>
                ))}
                
                {/* Polyline for the sales data */}
                <polyline
                    fill="none"
                    stroke="#1d4ed8"
                    strokeWidth="1.5"
                    points={points}
                    vectorEffect="non-scaling-stroke"
                />

                {/* Data points */}
                {data.map((d, i) => {
                     const x = (i / (data.length - 1 || 1)) * 100;
                     const y = 100 - (d.total / (maxSales || 1)) * 100;
                     return <circle key={i} cx={x} cy={y} r="2" fill="#1d4ed8" vectorEffect="non-scaling-stroke" />;
                })}

                 {/* X-axis labels (simplified) */}
                <text x="0" y="100" dy="1em" textAnchor="start" fontSize="4" fill="#64748b">{data[0]?.date}</text>
                <text x="100" y="100" dy="1em" textAnchor="end" fontSize="4" fill="#64748b">{data[data.length - 1]?.date}</text>
            </svg>
        </div>
    );
};


const Dashboard: React.FC<DashboardProps> = ({ bills, products, customers }) => {
  const { t } = useLanguage();
  const [filter, setFilter] = useState('7days');
  const [customStart, setCustomStart] = useState('');
  const [customEnd, setCustomEnd] = useState('');

  const filteredBills = useMemo(() => {
    const now = new Date();
    let startDate = new Date();
    
    switch(filter) {
        case 'today':
            startDate.setHours(0, 0, 0, 0);
            break;
        case '7days':
            startDate.setDate(now.getDate() - 7);
            startDate.setHours(0, 0, 0, 0);
            break;
        case 'month':
            startDate = new Date(now.getFullYear(), now.getMonth(), 1);
            break;
        case 'custom':
            startDate = customStart ? new Date(customStart) : new Date(0);
            const endDate = customEnd ? new Date(customEnd) : new Date();
            if (customEnd) endDate.setHours(23, 59, 59, 999);
            return bills.filter(b => {
                const billDate = new Date(b.date);
                return billDate >= startDate && billDate <= endDate;
            });
        case 'all':
        default:
            return bills;
    }

    return bills.filter(b => new Date(b.date) >= startDate);
  }, [bills, filter, customStart, customEnd]);

  const stats = useMemo(() => {
    const totalSales = filteredBills.reduce((sum, bill) => sum + bill.total, 0);
    const totalTransactions = filteredBills.length;
    const itemsSold = filteredBills.reduce((sum, bill) => sum + bill.billItems.reduce((itemSum, item) => itemSum + item.quantity, 0), 0);
    const avgTransaction = totalTransactions > 0 ? totalSales / totalTransactions : 0;
    return { totalSales, totalTransactions, itemsSold, avgTransaction };
  }, [filteredBills]);

  const topProducts = useMemo(() => {
    const productSales = new Map<number, { name: string; quantity: number; revenue: number }>();
    filteredBills.forEach(bill => {
        bill.billItems.forEach(item => {
            const existing = productSales.get(item.id) || { name: item.name, quantity: 0, revenue: 0 };
            existing.quantity += item.quantity;
            existing.revenue += item.quantity * item.price;
            productSales.set(item.id, existing);
        });
    });
    return Array.from(productSales.values())
        .sort((a, b) => b.quantity - a.quantity)
        .slice(0, 5);
  }, [filteredBills]);

  const topCustomersByDebt = useMemo(() => {
      return customers
        .filter(c => c.outstandingBalance > 0)
        .sort((a,b) => b.outstandingBalance - a.outstandingBalance)
        .slice(0, 5);
  }, [customers]);

   const chartData = useMemo(() => {
    const salesByDay = new Map<string, number>();
    filteredBills.forEach(bill => {
        const day = new Date(bill.date).toLocaleDateString('en-CA'); // YYYY-MM-DD
        const currentSales = salesByDay.get(day) || 0;
        salesByDay.set(day, currentSales + bill.total);
    });
    return Array.from(salesByDay.entries())
        .map(([date, total]) => ({ date, total }))
        .sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }, [filteredBills]);

  const getFilterButtonClasses = (f: string) => `px-3 py-1.5 text-sm rounded-md transition-colors ${filter === f ? 'bg-primary text-white font-semibold' : 'bg-slate-200 hover:bg-slate-300'}`;

  return (
    <div className="space-y-6">
      <div className="bg-card p-4 rounded-lg shadow-md">
        <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-xl font-bold text-textPrimary flex items-center gap-2">
                <CalendarIcon className="w-6 h-6 text-primary" />
                {t('transactionSummary')}
            </h2>
            <div className="flex flex-wrap items-center gap-2">
                <button onClick={() => setFilter('today')} className={getFilterButtonClasses('today')}>{t('today')}</button>
                <button onClick={() => setFilter('7days')} className={getFilterButtonClasses('7days')}>{t('last7Days')}</button>
                <button onClick={() => setFilter('month')} className={getFilterButtonClasses('month')}>{t('thisMonth')}</button>
                <button onClick={() => setFilter('all')} className={getFilterButtonClasses('all')}>{t('allTime')}</button>
                <div className="h-6 w-px bg-slate-300"></div>
                {filter === 'custom' ? (
                     <div className="flex items-center gap-2">
                        <input type="date" value={customStart} onChange={e => setCustomStart(e.target.value)} className="text-sm p-1 border-slate-300 rounded-md" />
                        <span>-</span>
                        <input type="date" value={customEnd} onChange={e => setCustomEnd(e.target.value)} className="text-sm p-1 border-slate-300 rounded-md" />
                     </div>
                ) : (
                    <button onClick={() => setFilter('custom')} className={getFilterButtonClasses('custom')}>{t('custom')}</button>
                )}
            </div>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-card p-4 rounded-lg shadow flex items-center gap-4">
            <div className="p-3 bg-blue-100 rounded-full"><CurrencyRupeeIcon className="w-6 h-6 text-blue-600" /></div>
            <div>
                <p className="text-sm text-textSecondary">{t('totalSales')}</p>
                <p className="text-2xl font-bold text-textPrimary">₹{stats.totalSales.toFixed(2)}</p>
            </div>
        </div>
         <div className="bg-card p-4 rounded-lg shadow flex items-center gap-4">
            <div className="p-3 bg-green-100 rounded-full"><ReceiptIcon className="w-6 h-6 text-green-600" /></div>
            <div>
                <p className="text-sm text-textSecondary">{t('transactions')}</p>
                <p className="text-2xl font-bold text-textPrimary">{stats.totalTransactions}</p>
            </div>
        </div>
         <div className="bg-card p-4 rounded-lg shadow flex items-center gap-4">
            <div className="p-3 bg-orange-100 rounded-full"><CubeIcon className="w-6 h-6 text-orange-600" /></div>
            <div>
                <p className="text-sm text-textSecondary">{t('itemsSold')}</p>
                <p className="text-2xl font-bold text-textPrimary">{stats.itemsSold}</p>
            </div>
        </div>
         <div className="bg-card p-4 rounded-lg shadow flex items-center gap-4">
            <div className="p-3 bg-purple-100 rounded-full"><CurrencyRupeeIcon className="w-6 h-6 text-purple-600" /></div>
            <div>
                <p className="text-sm text-textSecondary">{t('avgBillValue')}</p>
                <p className="text-2xl font-bold text-textPrimary">₹{stats.avgTransaction.toFixed(2)}</p>
            </div>
        </div>
      </div>

      {/* Charts and Lists */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-card p-4 rounded-lg shadow">
            <h3 className="text-lg font-semibold mb-3 text-textPrimary">{t('salesTrend')}</h3>
            <SalesChart data={chartData} noDataMessage={t('noSalesData')} />
        </div>
        <div className="space-y-6">
            <div className="bg-card p-4 rounded-lg shadow">
                <h3 className="text-lg font-semibold mb-3 text-textPrimary">{t('top5Selling')}</h3>
                <ul className="space-y-3">
                    {topProducts.map(p => (
                        <li key={p.name} className="flex justify-between items-center text-sm">
                            <span className="font-medium text-textPrimary">{p.name}</span>
                            <span className="font-bold text-primary bg-slate-100 px-2 py-0.5 rounded-full">{p.quantity} {t('sold')}</span>
                        </li>
                    ))}
                    {topProducts.length === 0 && <p className="text-sm text-textSecondary">{t('noProductsSold')}</p>}
                </ul>
            </div>
             <div className="bg-card p-4 rounded-lg shadow">
                <h3 className="text-lg font-semibold mb-3 text-textPrimary">{t('top5Customers')}</h3>
                <ul className="space-y-3">
                     {topCustomersByDebt.map(c => (
                        <li key={c.id} className="flex justify-between items-center text-sm">
                            <div>
                                <p className="font-medium text-textPrimary">{c.name}</p>
                                <p className="text-xs text-textSecondary">{c.phone}</p>
                            </div>
                            <span className="font-bold text-red-600">₹{c.outstandingBalance.toFixed(2)}</span>
                        </li>
                    ))}
                    {topCustomersByDebt.length === 0 && <p className="text-sm text-textSecondary">{t('noCustomersDebt')}</p>}
                </ul>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
