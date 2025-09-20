export const translations = {
  // Header
  billing: { en: 'Billing', mr: 'बिलिंग' },
  inventory: { en: 'Inventory', mr: 'इन्व्हेंटरी' },
  debts: { en: 'Debts', mr: 'उधारी' },
  dashboard: { en: 'Dashboard', mr: 'डॅशबोर्ड' },
  kiranaStore: { en: 'Kirana Store', mr: 'किराणा स्टोअर' },

  // Billing Page (App.tsx)
  searchForProducts: { en: 'Search for products...', mr: 'उत्पादने शोधा...' },
  allCategories: { en: 'All Categories', mr: 'सर्व श्रेणी' },
  filterByCategory: { en: 'Filter by category', mr: 'श्रेणीनुसार फिल्टर करा' },

  // ProductList.tsx
  products: { en: 'Products', mr: 'उत्पादने' },

  // ProductCard.tsx
  stock: { en: 'Stock', mr: 'स्टॉक' },
  addToCart: { en: 'Add', mr: 'जोडा' },
  outOfStock: { en: 'Out of Stock', mr: 'स्टॉक नाही' },

  // Cart.tsx
  currentBill: { en: 'Current Bill', mr: 'सध्याचे बिल' },
  cartIsEmpty: { en: 'Your cart is empty.', mr: 'तुमची कार्ट रिकामी आहे.' },
  subtotal: { en: 'Subtotal:', mr: 'उपएकूण:' },
  discount: { en: 'Discount:', mr: 'सवलत:' },
  total: { en: 'Total:', mr: 'एकूण:' },
  generateBill: { en: 'Generate Bill', mr: 'बिल तयार करा' },
  clearCart: { en: 'Clear Cart', mr: 'कार्ट साफ करा' },

  // CartItem.tsx
  decreaseQuantity: { en: 'Decrease quantity', mr: 'प्रमाण कमी करा' },
  increaseQuantity: { en: 'Increase quantity', mr: 'प्रमाण वाढवा' },
  removeItem: { en: 'Remove item', mr: 'वस्तू काढा' },

  // BillModal.tsx
  invoice: { en: 'Invoice', mr: 'बिल' },
  billNo: { en: 'Bill No', mr: 'बिल क्र' },
  date: { en: 'Date', mr: 'तारीख' },
  item: { en: 'Item', mr: 'वस्तू' },
  itemName: { en: 'Item Name', mr: 'वस्तूचे नाव' },
  qty: { en: 'Qty', mr: 'प्रमाण' },
  quantity: { en: 'Quantity', mr: 'प्रमाण' },
  rate: { en: 'Rate', mr: 'दर' },
  pricePerItem: { en: 'Price per Item', mr: 'प्रति नग किंमत' },
  amount: { en: 'Amount', mr: 'रक्कम' },
  scanToPay: { en: 'Scan to Pay using UPI', mr: 'UPI ने पेमेंट करण्यासाठी स्कॅन करा' },
  grandTotal: { en: 'Grand Total:', mr: 'एकूण रक्कम:' },
  thankYou: { en: 'Thank you for your purchase!', mr: 'खरेदीबद्दल धन्यवाद!' },
  completeTransaction: { en: 'Complete Transaction', mr: 'व्यवहार पूर्ण करा' },
  paidInCash: { en: 'Paid in Cash', mr: 'रोख दिले' },
  paidOnlineUPI: { en: 'Paid Online/UPI', mr: 'ऑनलाइन/UPI दिले' },
  addToCredit: { en: 'Add to Credit', mr: 'उधारीवर जोडा' },
  downloadPDF: { en: 'Download PDF', mr: 'PDF डाउनलोड करा' },
  cancel: { en: 'Cancel', mr: 'रद्द करा' },
  selectCustomerForCredit: { en: 'Select Customer for Credit', mr: 'उधारीसाठी ग्राहक निवडा' },
  selectCustomer: { en: '-- Select Customer --', mr: '-- ग्राहक निवडा --' },
  addNewCustomer: { en: 'Add New Customer', mr: 'नवीन ग्राहक जोडा' },
  back: { en: 'Back', mr: 'मागे' },
  confirmCredit: { en: 'Confirm Credit', mr: 'उधारी निश्चित करा' },

  // InventoryManager.tsx
  inventoryManagement: { en: 'Inventory Management', mr: 'इन्व्हेंटरी व्यवस्थापन' },
  addNewProduct: { en: 'Add New Product', mr: 'नवीन उत्पादन जोडा' },
  lowStockWarning: { en: 'Low Stock Warning', mr: 'कमी स्टॉकचा इशारा' },
  lowStockWarningMessage: { en: '{count} {items} running low on stock. Consider reordering soon.', mr: '{count} {items} स्टॉक कमी होत आहे. लवकरच पुन्हा ऑर्डर करण्याचा विचार करा.' },
  item_singular: { en: 'item is', mr: 'वस्तूचा' },
  item_plural: { en: 'items are', mr: 'वस्तूंचा' },
  productName: { en: 'Product Name', mr: 'उत्पादनाचे नाव' },
  category: { en: 'Category', mr: 'श्रेणी' },
  price: { en: 'Price', mr: 'किंमत' },
  actions: { en: 'Actions', mr: 'क्रिया' },
  editProduct: { en: 'Edit Product', mr: 'उत्पादन संपादित करा' },
  deleteProduct: { en: 'Delete Product', mr: 'उत्पादन हटवा' },
  downloadLowStockReport: { en: 'Download Low Stock Report', mr: 'कमी स्टॉक अहवाल डाउनलोड करा'},
  
  // ProductForm.tsx
  productNameLabel: { en: 'Product Name', mr: 'उत्पादनाचे नाव' },
  categoryLabel: { en: 'Category', mr: 'श्रेणी' },
  priceLabel: { en: 'Price (₹)', mr: 'किंमत (₹)' },
  stockLabel: { en: 'Stock Quantity', mr: 'स्टॉक प्रमाण' },
  imageUrlLabel: { en: 'Image URL (Optional)', mr: 'प्रतिमा URL (ऐच्छिक)' },
  saveChanges: { en: 'Save Changes', mr: 'बदल जतन करा' },
  addProduct: { en: 'Add Product', mr: 'उत्पादन जोडा' },

  // DebtsManager.tsx
  customerDebts: { en: 'Customer Debts (Udhaar)', mr: 'ग्राहक उधारी' },
  searchCustomers: { en: 'Search customers...', mr: 'ग्राहक शोधा...' },
  pendingBills: { en: 'Pending Bills:', mr: 'प्रलंबित बिले:' },
  bill: { en: 'Bill', mr: 'बिल' },
  totalAmount: { en: 'Total', mr: 'एकूण' },
  paid: { en: 'Paid', mr: 'दिले' },
  due: { en: 'Due', mr: 'बाकी' },
  recordPayment: { en: 'Record Payment', mr: 'पेमेंट रेकॉर्ड करा' },
  noDebts: { en: 'No customers with outstanding debts found.', mr: 'उधारी असलेले ग्राहक आढळले नाहीत.' },
  
  // CustomerForm.tsx
  customerNameLabel: { en: 'Customer Name', mr: 'ग्राहकाचे नाव' },
  phoneLabel: { en: 'Phone Number', mr: 'फोन नंबर' },
  addCustomer: { en: 'Add Customer', mr: 'ग्राहक जोडा' },

  // PaymentModal.tsx
  forBill: { en: 'For Bill', mr: 'बिलसाठी' },
  pendingAmount: { en: 'Pending Amount', mr: 'बाकी रक्कम' },
  paymentAmount: { en: 'Payment Amount (₹)', mr: 'पेमेंट रक्कम (₹)' },
  confirmPayment: { en: 'Confirm Payment', mr: 'पेमेंट निश्चित करा' },
  
  // Dashboard.tsx
  transactionSummary: { en: 'Transaction Summary', mr: 'व्यवहार सारांश' },
  today: { en: 'Today', mr: 'आज' },
  last7Days: { en: 'Last 7 Days', mr: 'गेले ७ दिवस' },
  thisMonth: { en: 'This Month', mr: 'या महिन्यात' },
  allTime: { en: 'All Time', mr: 'सर्व वेळ' },
  custom: { en: 'Custom', mr: 'सानुकूल' },
  totalSales: { en: 'Total Sales', mr: 'एकूण विक्री' },
  transactions: { en: 'Transactions', mr: 'व्यवहार' },
  itemsSold: { en: 'Items Sold', mr: 'विकलेल्या वस्तू' },
  avgBillValue: { en: 'Avg. Bill Value', mr: 'सरासरी बिल मूल्य' },
  salesTrend: { en: 'Sales Trend', mr: 'विक्रीचा ट्रेंड' },
  top5Selling: { en: 'Top 5 Selling Products', mr: 'टॉप ५ विकणारी उत्पादने' },
  top5Customers: { en: 'Top 5 Customers (by Credit)', mr: 'टॉप ५ ग्राहक (उधारीनुसार)' },
  noSalesData: { en: 'No sales data for this period.', mr: 'या कालावधीसाठी कोणताही विक्री डेटा नाही.' },
  noProductsSold: { en: 'No products sold in this period.', mr: 'या कालावधीत कोणतीही उत्पादने विकली नाहीत.' },
  noCustomersDebt: { en: 'No customers with outstanding debt.', mr: 'उधारी असलेले ग्राहक नाहीत.' },
  sold: { en: 'sold', mr: 'विकले' },

  // Notifications
  productAddedToCart: { en: '"{productName}" added to cart', mr: '"{productName}" कार्टमध्ये जोडले' },
  anotherProductAddedToCart: { en: 'Added another "{productName}" to cart', mr: 'पुन्हा "{productName}" कार्टमध्ये जोडले' },
  outOfStockError: { en: '{productName} is out of stock.', mr: '{productName} स्टॉक संपला आहे.' },
  notEnoughStockError: { en: 'Not enough stock for {productName}. Only {stock} available.', mr: '{productName} साठी पुरेसा स्टॉक नाही. फक्त {stock} उपलब्ध आहे.' },
  cannotAddMoreStock: { en: 'Cannot add more than {stock} items for {productName}.', mr: '{productName} साठी {stock} पेक्षा जास्त वस्तू जोडू शकत नाही.' },
  transactionCompleted: { en: 'Transaction completed successfully!', mr: 'व्यवहार यशस्वीरित्या पूर्ण झाला!' },

  // Alerts
  cartIsEmptyAlert: { en: 'Cart is empty. Please add items to generate a bill.', mr: 'कार्ट रिकामी आहे. बिल तयार करण्यासाठी कृपया वस्तू जोडा.' },
  notEnoughStockAlert: { en: 'Sorry, not enough stock for {productName}. Only {stock} left.', mr: 'माफ करा, {productName} साठी पुरेसा स्टॉक नाही. फक्त {stock} शिल्लक आहेत.' },
  deleteProductConfirm: { en: 'Are you sure you want to delete this product? This action cannot be undone.', mr: 'तुम्हाला हे उत्पादन हटवायचे आहे का? ही क्रिया पूर्ववत केली जाऊ शकत नाही.' },
  selectCustomerAlert: { en: 'Please select a customer.', mr: 'कृपया ग्राहक निवडा.' },
  fillAllFieldsAlert: { en: 'Please fill out all fields.', mr: 'कृपया सर्व फील्ड भरा.' },
  validPaymentAlert: { en: 'Please enter a valid payment amount.', mr: 'कृपया वैध पेमेंट रक्कम प्रविष्ट करा.' },
  paymentMoreThanPendingAlert: { en: 'Payment cannot be more than the pending amount of ₹{amount}.', mr: 'पेमेंट प्रलंबित रकमेपेक्षा ₹{amount} जास्त असू शकत नाही.' },
  noLowStockProductsAlert: { en: 'There are no low stock products to report.', mr: 'अहवाल देण्यासाठी कमी स्टॉक असलेली कोणतीही उत्पादने नाहीत.'},
  
  // Login
  login: { en: 'Login', mr: 'लॉग इन करा' },
  logout: { en: 'Logout', mr: 'लॉग आउट करा' },
  username: { en: 'Username', mr: 'वापरकर्तानाव' },
  password: { en: 'Password', mr: 'पासवर्ड' },
  pleaseLogin: { en: 'Please log in to continue', mr: 'कृपया सुरू ठेवण्यासाठी लॉग इन करा' },
  loginFailed: { en: 'Invalid username or password.', mr: 'अवैध वापरकर्तानाव किंवा पासवर्ड.' },
};