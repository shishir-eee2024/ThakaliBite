import { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const translations = {
  en: {
    // Navbar
    menu: 'Menu', orders: 'Orders', adminPanel: 'Admin Panel', login: 'Login', register: 'Register', logout: 'Logout', cart: 'Cart',
    // Home
    heroSub: 'Authentic Nepali canteen — order online, skip the queue, track in real-time 🏔️',
    tagline1: 'Skip the Queue, Grab Your Bite 🚀',
    tagline2: 'Authentic Nepali canteen — order online, track in real-time 🏔️',
    getStarted: 'Get Started', browseMenu: 'Browse Menu', adminDashboard: 'Admin Dashboard',
    popularDishes: 'Popular Dishes', whyUs: 'Why ThakaliBite?', readyToOrder: 'Ready to order?',
    joinStudents: 'Join thousands of students enjoying authentic Nepali food',
    startOrdering: 'Start Ordering Now 🚀', viewFullMenu: 'View Full Menu →',
    items: 'Items', students: 'Customers', order: 'Order Time', rating: 'Rating',
    // Features
    f1t: 'Real-Time Updates', f1d: 'Instant notification when your food is ready.',
    f2t: 'Token System', f2d: 'Get a token number. No more pushing in line!',
    f3t: 'Queue Management', f3d: 'See estimated wait time before you order.',
    f4t: 'Pre-Order', f4d: 'Order before reaching canteen. Schedule pickup.',
    f5t: 'Rate & Review', f5d: 'Share your experience after every order.',
    f6t: 'Analytics', f6d: 'Admin dashboard with sales & peak hours.',
    // Menu
    ourMenu: 'Our Menu', searchPlaceholder: 'Search food...', itemsAvailable: 'items available',
    noItemsFound: 'No items found', liveQueue: 'Live Queue', estWait: 'Est. wait',
    ordersPrepared: 'orders being prepared',
    // Cart
    yourCart: 'Your Cart', cartEmpty: 'Your cart is empty',
    addFood: 'Add some delicious Nepali food!', couponCode: 'Coupon Code',
    apply: 'Apply', schedulePickup: 'Schedule Pickup',
    payment: 'Payment Method', payCounter: 'Pay at Counter', onlinePay: 'Online Pay',
    summary: 'Order Summary', subtotal: 'Subtotal', discount: 'Discount',
    total: 'Total', placeOrder: 'Place Order', placing: 'Placing...',
    // Orders
    myOrders: 'My Orders', noOrders: 'No orders yet', loadingOrders: 'Loading your orders...',
    rateOrder: 'Rate Order', qrCode: 'QR Code', submitFeedback: 'Submit', cancel: 'Cancel',
    rateYourOrder: 'Rate Your Order', tellExperience: 'Tell us about your experience...',
    tokenLabel: 'Token', showAtCounter: 'Show at counter',
    // Login
    welcomeBack: 'Welcome Back! 🙏', loginContinue: 'Login to continue',
    email: 'Email', password: 'Password', loggingIn: 'Logging in...', loginBtn: '🚀 Login',
    newHere: "New here?", createAccount: 'Create Account →', demoCredentials: 'Demo Credentials',
    // Register
    createAccountTitle: 'Create Account 🎉', freeAccount: "It's free!",
    fullName: 'Full Name', phone: 'Phone', creating: 'Creating...',
    registerBtn: '🎉 Register', alreadyAccount: 'Already have an account?', loginLink: 'Login →',
    // Status
    pending: 'Pending', accepted: 'Accepted', preparing: 'Preparing', ready: 'Ready',
    completed: 'Completed', rejected: 'Rejected',
    // Admin
    dashboard: 'Dashboard', ordersManagement: 'Orders Management', menuManagement: 'Menu Management',
    coupons: 'Coupons', administrator: 'Administrator', refresh: 'Refresh',
    todayOrders: "Today's Orders", todayRevenue: "Today's Revenue", pendingOrders: 'Pending Orders',
    totalOrders: 'Total Orders', weeklyRevenue: 'Weekly Revenue', peakHours: 'Peak Hours Today',
    mostPopular: 'Most Popular', noData: 'No data yet — place some orders!',
    addItem: 'Add Item', createCoupon: 'Create Coupon', noMenuItems: 'No menu items yet',
    noCoupons: 'No coupons yet', noOrdersFound: 'No orders found',
    accept: '✅ Accept', reject: '❌ Reject', startPreparing: '👨‍🍳 Start Preparing',
    markReady: '🔔 Mark Ready', complete: '✔️ Complete',
    footer: 'Made with ❤️ inspired by the flavors of Nepal 🏔️',
  },
  np: {
    menu: 'मेनु', orders: 'अर्डरहरू', adminPanel: 'एडमिन', login: 'लगइन', register: 'दर्ता', logout: 'बाहिर', cart: 'कार्ट',
    heroSub: 'प्रामाणिक नेपाली क्यान्टिन — अनलाइन अर्डर गर्नुहोस्, लाइनमा नबस्नुहोस् 🏔️',
    tagline1: 'लाइन छोड्नुहोस्, खाना लिनुहोस् 🚀',
    tagline2: 'प्रामाणिक नेपाली क्यान्टिन — अनलाइन अर्डर, रियल-टाइम ट्र्याक 🏔️',
    getStarted: 'सुरु गर्नुहोस्', browseMenu: 'मेनु हेर्नुहोस्', adminDashboard: 'एडमिन ड्यासबोर्ड',
    popularDishes: 'लोकप्रिय परिकार', whyUs: 'किन थकालीबाइट?', readyToOrder: 'अर्डर गर्न तयार?',
    joinStudents: 'हजारौं विद्यार्थीहरूसँग प्रामाणिक नेपाली खाना आनन्द लिनुहोस्',
    startOrdering: 'अहिले अर्डर गर्नुहोस् 🚀', viewFullMenu: 'पूरा मेनु हेर्नुहोस् →',
    items: 'परिकार', students: 'ग्राहक', order: 'अर्डर समय', rating: 'मूल्यांकन',
    f1t: 'तत्काल अपडेट', f1d: 'खाना तयार हुँदा तुरुन्त सूचना पाउनुहोस्।',
    f2t: 'टोकन प्रणाली', f2d: 'टोकन नम्बर पाउनुहोस्। लाइनमा धकेलाधकेल छैन!',
    f3t: 'लाइन व्यवस्थापन', f3d: 'अर्डर गर्नु अघि अनुमानित प्रतीक्षा समय हेर्नुहोस्।',
    f4t: 'अग्रिम अर्डर', f4d: 'क्यान्टिन पुग्नु अघि अर्डर गर्नुहोस्।',
    f5t: 'मूल्यांकन', f5d: 'प्रत्येक अर्डर पछि आफ्नो अनुभव साझा गर्नुहोस्।',
    f6t: 'विश्लेषण', f6d: 'बिक्री र व्यस्त समयसहित एडमिन ड्यासबोर्ड।',
    ourMenu: 'हाम्रो मेनु', searchPlaceholder: 'खाना खोज्नुहोस्...', itemsAvailable: 'परिकार उपलब्ध',
    noItemsFound: 'कुनै परिकार भेटिएन', liveQueue: 'लाइव लाइन', estWait: 'अनुमानित प्रतीक्षा',
    ordersPrepared: 'अर्डर तयार हुँदैछ',
    yourCart: 'तपाईंको कार्ट', cartEmpty: 'तपाईंको कार्ट खाली छ',
    addFood: 'केही स्वादिलो नेपाली खाना थप्नुहोस्!', couponCode: 'कुपन कोड',
    apply: 'लागू गर्नुहोस्', schedulePickup: 'पिकअप समय तय गर्नुहोस्',
    payment: 'भुक्तानी विधि', payCounter: 'काउन्टरमा तिर्नुहोस्', onlinePay: 'अनलाइन भुक्तानी',
    summary: 'सारांश', subtotal: 'उपजम्मा', discount: 'छुट',
    total: 'जम्मा', placeOrder: 'अर्डर गर्नुहोस्', placing: 'अर्डर गर्दै...',
    myOrders: 'मेरा अर्डरहरू', noOrders: 'अहिलेसम्म कुनै अर्डर छैन', loadingOrders: 'अर्डर लोड हुँदैछ...',
    rateOrder: 'मूल्यांकन गर्नुहोस्', qrCode: 'QR कोड', submitFeedback: 'पेश गर्नुहोस्', cancel: 'रद्द गर्नुहोस्',
    rateYourOrder: 'आफ्नो अर्डर मूल्यांकन गर्नुहोस्', tellExperience: 'आफ्नो अनुभव लेख्नुहोस्...',
    tokenLabel: 'टोकन', showAtCounter: 'काउन्टरमा देखाउनुहोस्',
    welcomeBack: 'फेरि स्वागत छ! 🙏', loginContinue: 'जारी राख्न लगइन गर्नुहोस्',
    email: 'इमेल', password: 'पासवर्ड', loggingIn: 'लगइन हुँदैछ...', loginBtn: '🚀 लगइन',
    newHere: 'नयाँ हुनुहुन्छ?', createAccount: 'खाता बनाउनुहोस् →', demoCredentials: 'डेमो प्रमाणपत्र',
    createAccountTitle: 'खाता बनाउनुहोस् 🎉', freeAccount: 'निःशुल्क!',
    fullName: 'पूरा नाम', phone: 'फोन', creating: 'बनाउँदैछ...', registerBtn: '🎉 दर्ता गर्नुहोस्',
    alreadyAccount: 'पहिले नै खाता छ?', loginLink: 'लगइन →',
    pending: 'पर्खिरहेको', accepted: 'स्वीकृत', preparing: 'तयार हुँदैछ', ready: 'तयार छ',
    completed: 'सम्पन्न', rejected: 'अस्वीकृत',
    dashboard: 'ड्यासबोर्ड', ordersManagement: 'अर्डर व्यवस्थापन', menuManagement: 'मेनु व्यवस्थापन',
    coupons: 'कुपनहरू', administrator: 'प्रशासक', refresh: 'ताजा गर्नुहोस्',
    todayOrders: 'आजका अर्डर', todayRevenue: 'आजको आम्दानी', pendingOrders: 'बाँकी अर्डर',
    totalOrders: 'जम्मा अर्डर', weeklyRevenue: 'साप्ताहिक आम्दानी', peakHours: 'आजको व्यस्त समय',
    mostPopular: 'सबैभन्दा लोकप्रिय', noData: 'अहिलेसम्म डेटा छैन!',
    addItem: 'परिकार थप्नुहोस्', createCoupon: 'कुपन बनाउनुहोस्', noMenuItems: 'अहिलेसम्म कुनै परिकार छैन',
    noCoupons: 'अहिलेसम्म कुनै कुपन छैन', noOrdersFound: 'कुनै अर्डर भेटिएन',
    accept: '✅ स्वीकार', reject: '❌ अस्वीकार', startPreparing: '👨‍🍳 तयार गर्न सुरु',
    markReady: '🔔 तयार भयो', complete: '✔️ सम्पन्न',
    footer: 'नेपालको स्वादबाट प्रेरित ❤️ 🏔️',
  }
};

export function AppProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem('lang') || 'en');
  const [dark, setDark] = useState(() => localStorage.getItem('dark') === 'true');

  useEffect(() => {
    localStorage.setItem('lang', lang);
    document.documentElement.setAttribute('data-lang', lang);
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('dark', dark);
    if (dark) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [dark]);

  const t = translations[lang];
  const toggleLang = () => setLang(l => l === 'en' ? 'np' : 'en');
  const toggleDark = () => setDark(d => !d);

  return (
    <AppContext.Provider value={{ lang, dark, t, toggleLang, toggleDark }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
