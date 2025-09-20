import React, { useState, useCallback, useMemo, useEffect } from 'react';
import Header from './components/Header';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import BillModal from './components/BillModal';
import InventoryManager from './components/InventoryManager';
import ProductForm from './components/ProductForm';
import DebtsManager from './components/DebtsManager';
import CustomerForm from './components/CustomerForm';
import Notification from './components/Notification';
import Dashboard from './components/Dashboard';
import Login from './components/Login';
import { MOCK_PRODUCTS, MOCK_CUSTOMERS } from './constants';
import { CartItem, Product, Customer, Debt, Payment, Bill, PaymentMode } from './types';
import { useLanguage } from './contexts/LanguageContext';
import { loadState, saveState, AppState } from './lib/storage';

type View = 'billing' | 'inventory' | 'debts' | 'dashboard';

const initialLoadedState = loadState();

function App() {
  const { t } = useLanguage();
  const [isAuthenticated, setIsAuthenticated] = useState(initialLoadedState?.isAuthenticated ?? false);
  const [products, setProducts] = useState<Product[]>(initialLoadedState?.products ?? MOCK_PRODUCTS);
  const [cartItems, setCartItems] = useState<CartItem[]>(initialLoadedState?.cartItems ?? []);
  const [isBillModalOpen, setIsBillModalOpen] = useState(false);
  const [view, setView] = useState<View>('billing');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [discount, setDiscount] = useState(initialLoadedState?.discount ?? 0);
  
  const [isProductFormOpen, setIsProductFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const [customers, setCustomers] = useState<Customer[]>(initialLoadedState?.customers ?? MOCK_CUSTOMERS);
  const [debts, setDebts] = useState<Debt[]>(initialLoadedState?.debts ?? []);
  const [completedBills, setCompletedBills] = useState<Bill[]>(initialLoadedState?.completedBills ?? []);
  const [isCustomerFormOpen, setIsCustomerFormOpen] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  // Effect to save state to localStorage whenever it changes
  useEffect(() => {
    const stateToSave: AppState = {
      products,
      customers,
      debts,
      completedBills,
      isAuthenticated,
      cartItems,
      discount,
    };
    saveState(stateToSave);
  }, [products, customers, debts, completedBills, isAuthenticated, cartItems, discount]);


  const categories = useMemo(() => {
    const allCategories = products.map(p => p.category).filter(Boolean);
    return ['All', ...Array.from(new Set(allCategories))];
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [products, searchQuery, selectedCategory]);

  const handleAddToCart = useCallback((product: Product) => {
    if (product.stock <= 0) {
        setNotification(t('outOfStockError', { productName: product.name }));
        return;
    }

    const existingItem = cartItems.find((item) => item.id === product.id);

    if (existingItem) {
        if (existingItem.quantity >= product.stock) {
            setNotification(t('notEnoughStockError', { productName: product.name, stock: product.stock }));
            return;
        }
        setCartItems((prevItems) =>
            prevItems.map((item) =>
                item.id === product.id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            )
        );
        setNotification(t('anotherProductAddedToCart', { productName: product.name }));
    } else {
        setCartItems((prevItems) => [...prevItems, { ...product, quantity: 1 }]);
        setNotification(t('productAddedToCart', { productName: product.name }));
    }
  }, [cartItems, t]);

  const handleUpdateQuantity = useCallback((productId: number, newQuantity: number) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    if (newQuantity > product.stock) {
        setNotification(t('cannotAddMoreStock', { stock: product.stock, productName: product.name }));
        return;
    }

    setCartItems((prevItems) => {
      if (newQuantity <= 0) {
        return prevItems.filter((item) => item.id !== productId);
      }
      return prevItems.map((item) =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      );
    });
  }, [products, t]);
  
  const handleRemoveFromCart = useCallback((productId: number) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== productId));
  }, []);

  const handleClearCart = useCallback(() => {
    setCartItems([]);
    setDiscount(0);
  }, []);

  const handleGenerateBill = useCallback(() => {
    if (cartItems.length === 0) {
      alert(t('cartIsEmptyAlert'));
      return;
    }

    for (const item of cartItems) {
      const productInStock = products.find(p => p.id === item.id);
      if (!productInStock || productInStock.stock < item.quantity) {
          alert(t('notEnoughStockAlert', { productName: item.name, stock: productInStock?.stock || 0 }));
          return;
      }
    }

    setIsBillModalOpen(true);
  }, [cartItems, products, t]);

 const handleFinalizeSale = useCallback((paymentMode: PaymentMode, billNumber: string, customerId?: number) => {
    const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const total = subtotal - discount;
    const billDate = new Date();

    const newBill: Bill = {
        id: Date.now(),
        billNumber,
        billItems: [...cartItems],
        discount,
        subtotal,
        total,
        date: billDate,
        paymentMode,
        customerId,
    };

    setCompletedBills(prev => [...prev, newBill]);

    // If it's a credit sale, create a debt record
    if (paymentMode === 'Credit' && customerId) {
        const customer = customers.find(c => c.id === customerId);
        if (customer) {
            const newDebt: Debt = {
                id: newBill.id,
                customerId,
                billNumber: newBill.billNumber,
                billItems: newBill.billItems,
                discount: newBill.discount,
                billAmount: newBill.total,
                amountPaid: 0,
                pendingAmount: newBill.total,
                date: newBill.date,
                payments: [],
            };
            setDebts(prev => [...prev, newDebt]);
            setCustomers(prev => prev.map(c => 
                c.id === customerId ? { ...c, outstandingBalance: c.outstandingBalance + newBill.total } : c
            ));
        }
    }

    // Update stock
    setProducts(prevProducts => 
        prevProducts.map(p => {
            const cartItem = cartItems.find(item => item.id === p.id);
            if (cartItem) {
                return { ...p, stock: p.stock - cartItem.quantity };
            }
            return p;
        })
    );

    // Close modal and clear cart
    setIsBillModalOpen(false);
    handleClearCart();
    setNotification(t('transactionCompleted'));
}, [cartItems, discount, customers, handleClearCart, t]);


  // Inventory Management Handlers
  const handleAddProduct = (newProductData: Omit<Product, 'id'>) => {
    setProducts(prev => [
        ...prev,
        { ...newProductData, id: Date.now() + Math.random() }
    ]);
    setIsProductFormOpen(false);
  };

  const handleUpdateProduct = (updatedProduct: Product) => {
      setProducts(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
      setIsProductFormOpen(false);
  };

  const handleDeleteProduct = (productId: number) => {
      if (window.confirm(t('deleteProductConfirm'))) {
          setProducts(prev => prev.filter(p => p.id !== productId));
      }
  };

  const handleOpenAddProductModal = () => {
    setEditingProduct(null);
    setIsProductFormOpen(true);
  };

  const handleOpenEditProductModal = (product: Product) => {
      setEditingProduct(product);
      setIsProductFormOpen(true);
  };

  // Customer and Debt Handlers
  const handleAddCustomer = (customerData: Omit<Customer, 'id' | 'outstandingBalance'>) => {
    const newCustomer: Customer = {
        ...customerData,
        id: Date.now() + Math.random(),
        outstandingBalance: 0,
    };
    setCustomers(prev => [...prev, newCustomer]);
    setIsCustomerFormOpen(false);
    return newCustomer;
  };

  const handleRecordPayment = (debtId: number, amount: number) => {
      let customerIdToUpdate: number | null = null;
      let amountToUpdate = 0;

      setDebts(prevDebts => prevDebts.map(debt => {
          if (debt.id === debtId) {
              customerIdToUpdate = debt.customerId;
              const paymentAmount = Math.min(amount, debt.pendingAmount);
              amountToUpdate = paymentAmount;

              const newAmountPaid = debt.amountPaid + paymentAmount;
              const newPendingAmount = debt.pendingAmount - paymentAmount;
              const newPayment: Payment = { id: Date.now(), amount: paymentAmount, date: new Date() };
              
              return {
                  ...debt,
                  amountPaid: newAmountPaid,
                  pendingAmount: newPendingAmount,
                  payments: [...debt.payments, newPayment]
              };
          }
          return debt;
      }));

      if (customerIdToUpdate) {
          setCustomers(prevCustomers => prevCustomers.map(c =>
              c.id === customerIdToUpdate ? { ...c, outstandingBalance: c.outstandingBalance - amountToUpdate } : c
          ));
      }
  };

  const handleLogin = (username: string, password: string): boolean => {
    // Hardcoded credentials for this frontend-only app
    if (username === 'admin' && password === 'password') {
        setIsAuthenticated(true);
        return true;
    }
    return false;
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    // Reset state on logout
    handleClearCart();
    setView('billing');
    setSearchQuery('');
    setSelectedCategory('All');
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }


  const renderView = () => {
    switch (view) {
      case 'inventory':
        return (
          <InventoryManager
            products={products}
            onAddProduct={handleOpenAddProductModal}
            onEditProduct={handleOpenEditProductModal}
            onDeleteProduct={handleDeleteProduct}
          />
        );
      case 'debts':
        return (
          <DebtsManager 
            customers={customers}
            debts={debts}
            onRecordPayment={handleRecordPayment}
          />
        );
      case 'dashboard':
        return (
            <Dashboard bills={completedBills} products={products} customers={customers} />
        );
      case 'billing':
      default:
        return (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
               <div className="bg-card p-4 rounded-lg shadow-md">
                 <div className="flex flex-col sm:flex-row gap-4 mb-4">
                    <div className="relative flex-grow">
                      <input
                        type="text"
                        placeholder={t('searchForProducts')}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-primary focus:border-primary"
                      />
                      <svg className="w-5 h-5 text-textSecondary absolute left-3 top-1/2 -translate-y-1/2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                      </svg>
                    </div>
                    <div className="relative">
                      <select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="w-full sm:w-48 pl-3 pr-10 py-2 border border-slate-300 rounded-lg focus:ring-primary focus:border-primary appearance-none bg-white"
                        aria-label={t('filterByCategory')}
                      >
                        {categories.map(category => (
                          <option key={category} value={category}>
                            {category === 'All' ? t('allCategories') : category}
                          </option>
                        ))}
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-textSecondary">
                        <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                      </div>
                    </div>
                  </div>
                <ProductList products={filteredProducts} onAddToCart={handleAddToCart} />
              </div>
            </div>
            <div className="lg:col-span-1">
              <Cart
                cartItems={cartItems}
                products={products}
                discount={discount}
                onSetDiscount={setDiscount}
                onUpdateQuantity={handleUpdateQuantity}
                onRemoveFromCart={handleRemoveFromCart}
                onClearCart={handleClearCart}
                onGenerateBill={handleGenerateBill}
              />
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen font-sans text-textPrimary">
      <Header activeView={view} onSetView={setView} onLogout={handleLogout} />
      {notification && <Notification message={notification} onClose={() => setNotification(null)} />}
      <main className="container mx-auto p-4 lg:p-6">
        {renderView()}
      </main>
      {isBillModalOpen && (
        <BillModal
          cartItems={cartItems}
          discount={discount}
          customers={customers}
          onClose={() => setIsBillModalOpen(false)}
          onFinalizeSale={handleFinalizeSale}
          onAddNewCustomer={() => setIsCustomerFormOpen(true)}
        />
      )}
      {isProductFormOpen && (
        <ProductForm
          productToEdit={editingProduct}
          onClose={() => setIsProductFormOpen(false)}
          onAddProduct={handleAddProduct}
          onUpdateProduct={handleUpdateProduct}
        />
      )}
      {isCustomerFormOpen && (
        <CustomerForm
            onClose={() => setIsCustomerFormOpen(false)}
            onAddCustomer={handleAddCustomer}
        />
      )}
    </div>
  );
}

export default App;