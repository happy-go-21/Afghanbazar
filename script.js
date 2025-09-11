// Global variables
let currentLang = 'fa';
let marketplaceAPI;

// Sample data for fallback
let sampleProducts = [
  {
    id: 1,
    title: 'لباس مجلسی زنانه',
    price: '8000 افغانی',
    location: 'کابل',
    category: 'womens-clothing',
    city: 'kabul',
    image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300&h=200&fit=crop',
    description: 'لباس شب زیبا و شیک مناسب مهمانی‌ها'
  },
  {
    id: 2,
    title: 'خودروی تویوتا کرولا',
    price: '25000 دلار',
    location: 'هرات',
    category: 'vehicles',
    city: 'herat',
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=300&h=200&fit=crop',
    description: 'خودروی تمیز و بدون خرابی'
  },
  {
    id: 3,
    title: 'گوشی موبایل سامسونگ',
    price: '800 دلار',
    location: 'مزار شریف',
    category: 'electronics',
    city: 'mazar',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&h=200&fit=crop',
    description: 'گوشی جدید با گارانتی'
  },
  {
    id: 4,
    title: 'آپارتمان دو خوابه',
    price: '45000 دلار',
    location: 'قندهار',
    category: 'realestate',
    city: 'kandahar',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=300&h=200&fit=crop',
    description: 'آپارتمان نوساز در مرکز شهر'
  },
  {
    id: 5,
    title: 'کتاب آموزش زبان انگلیسی',
    price: '25 دلار',
    location: 'بامیان',
    category: 'books',
    city: 'bamyan',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=200&fit=crop',
    description: 'کتاب کامل آموزش زبان'
  },
  {
    id: 6,
    title: 'اسباب بازی کودک',
    price: '15 دلار',
    location: 'ننگرهار',
    category: 'kids',
    city: 'nangarhar',
    image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=300&h=200&fit=crop',
    description: 'اسباب بازی ایمن و سرگرم‌کننده'
  }
];

// Language translations
const translations = {
  fa: {
    home: 'خانه',
    postAd: 'ثبت آگهی',
    login: 'ورود / ثبت‌نام',
    about: 'درباره ما',
    contact: 'تماس',
    privacy: 'حریم خصوصی',
    feedback: 'نظرات',
    products: 'محصولات',
    services: 'خدمات',
    selectProvince: 'انتخاب ولایت',
    selectCategory: 'انتخاب دسته‌بندی',
    provinces: 'ولایات افغانستان',
    vehicles: 'وسایل نقلیه',
    'mens-clothing': 'لباس مردانه',
    'womens-clothing': 'لباس زنانه',
    'childrens-clothing': 'لباس کودکان',
    'gold-jewelry': 'طلا و جواهرات',
    electronics: 'الکترونیکی',
    realestate: 'املاک',
    mainMenu: 'منوی اصلی',
    searchMarket: 'جستجو در بازار',
    allCategories: 'همه دسته‌بندی‌ها',
    allProvinces: 'همه ولایات افغانستان',
    latestAds: 'آخرین آگهی‌ها',
    welcome: 'به بازار افغانستان خوش آمدید'
  },
  en: {
    home: 'Home',
    postAd: 'Post Ad',
    login: 'Login / Register',
    about: 'About Us',
    contact: 'Contact',
    privacy: 'Privacy Policy',
    feedback: 'Feedback',
    products: 'Products',
    services: 'Services',
    selectProvince: 'Select Province',
    selectCategory: 'Select Category',
    provinces: 'Afghanistan Provinces',
    vehicles: 'Vehicles',
    'mens-clothing': 'Men\'s Clothing',
    'womens-clothing': 'Women\'s Clothing',
    'childrens-clothing': 'Children\'s Clothing',
    'gold-jewelry': 'Gold & Jewelry',
    electronics: 'Electronics',
    realestate: 'Real Estate',
    mainMenu: 'Main Menu',
    searchMarket: 'Search Market',
    allCategories: 'All Categories',
    allProvinces: 'All Afghanistan Provinces',
    latestAds: 'Latest Ads',
    welcome: 'Welcome to Afghanistan Market'
  }
};

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
  console.log('DOM loaded, initializing...');

  // Load saved language
  const savedLang = localStorage.getItem('language') || 'fa';
  currentLang = savedLang;
  applyLanguage(currentLang);

  // Initialize MarketplaceAPI when available
  if (typeof MarketplaceAPI !== 'undefined') {
    marketplaceAPI = new MarketplaceAPI();
    console.log('MarketplaceAPI initialized');
  } else {
    console.log('MarketplaceAPI not available, using sample data');
  }

  // Load initial data
  loadInitialData();

  // Check authentication status
  checkAuthStatus();

  // Register service worker
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js')
      .then(() => console.log('ServiceWorker registration successful'))
      .catch(err => console.log('ServiceWorker registration failed: ', err));
  }

  // Setup search form
  setupSearchForm();

  // Setup theme toggle
  setupThemeToggle();
});

// Load initial data
async function loadInitialData() {
  try {
    if (marketplaceAPI) {
      const [categories, cities] = await Promise.all([
        marketplaceAPI.getCategories().catch(() => []),
        marketplaceAPI.getCities().catch(() => [])
      ]);

      if (categories.length > 0) {
        populateCategories(categories);
      } else {
        // Use sample categories from database.js
        loadSampleCategories();
      }
      
      if (cities.length > 0) {
        populateCities(cities);
      } else {
        // Use sample cities from database.js
        loadSampleCities();
      }
    } else {
      // Load sample data when API is not available
      loadSampleCategories();
      loadSampleCities();
    }

    // Load sample ads for demonstration
    loadSampleAds();
    console.log('Initial data loaded successfully');
  } catch (error) {
    console.log('Error loading initial data:', error);
    // Load fallback data
    loadSampleCategories();
    loadSampleCities();
    loadSampleAds();
    console.log('Initial data loaded successfully');
  }
}

// Load sample ads
function loadSampleAds() {
  const adsContainer = document.getElementById('adsContainer');
  if (adsContainer) {
    adsContainer.innerHTML = '';

    sampleProducts.forEach(product => {
      const adElement = createAdElement(product);
      adsContainer.appendChild(adElement);
    });
  }
}

// Create ad element
function createAdElement(ad) {
  const adDiv = document.createElement('div');
  adDiv.className = 'ad-item';
  adDiv.innerHTML = `
    <div class="ad-image">
      <img src="${ad.image}" alt="${ad.title}" onerror="this.src='https://via.placeholder.com/300x200?text=No+Image'">
    </div>
    <div class="ad-content">
      <h3 class="ad-title">${ad.title}</h3>
      <div class="ad-price">${ad.price}</div>
      <div class="ad-location">📍 ${ad.location}</div>
      <div class="ad-description">${ad.description}</div>
      <button class="buy-btn" onclick="handlePurchase('${ad.title}', '${ad.price}', '${ad.location}')">
        خرید محصول
      </button>
    </div>
  `;
  return adDiv;
}

// Handle purchase
function handlePurchase(title, price, location) {
  if (!isLoggedIn()) {
    showLoginModal(title, price, location);
  } else {
    showContactSellerModal(title, price, location);
  }
}

// Check if user is logged in
function isLoggedIn() {
  return localStorage.getItem('userToken') !== null;
}

// Show login modal
function showLoginModal(productTitle, productPrice, productLocation) {
  const modal = document.createElement('div');
  modal.className = 'modal';
  modal.innerHTML = `
    <div class="modal-content">
      <span class="close" onclick="this.parentElement.parentElement.remove()">&times;</span>
      <h2>برای خرید ابتدا وارد شوید</h2>
      <form onsubmit="handleLogin(event, '${productTitle}', '${productPrice}', '${productLocation}')">
        <input type="text" placeholder="نام کاربری" required>
        <input type="password" placeholder="رمز عبور" required>
        <button type="submit">ورود</button>
      </form>
      <p>حساب کاربری ندارید؟ <a href="#" onclick="showRegisterModal('${productTitle}', '${productPrice}', '${productLocation}')">ثبت‌نام کنید</a></p>
    </div>
  `;
  document.body.appendChild(modal);
}

// Show register modal
function showRegisterModal(productTitle, productPrice, productLocation) {
  // Remove existing modal
  const existingModal = document.querySelector('.modal');
  if (existingModal) existingModal.remove();

  const modal = document.createElement('div');
  modal.className = 'modal';
  modal.innerHTML = `
    <div class="modal-content">
      <span class="close" onclick="this.parentElement.parentElement.remove()">&times;</span>
      <h2>ثبت‌نام</h2>
      <form onsubmit="handleRegister(event, '${productTitle}', '${productPrice}', '${productLocation}')">
        <input type="text" placeholder="نام کاربری" required>
        <input type="email" placeholder="ایمیل" required>
        <input type="password" placeholder="رمز عبور" required>
        <button type="submit">ثبت‌نام</button>
      </form>
    </div>
  `;
  document.body.appendChild(modal);
}

// Handle login
function handleLogin(event, productTitle, productPrice, productLocation) {
  event.preventDefault();
  // Simulate login
  localStorage.setItem('userToken', 'sample-token');
  localStorage.setItem('username', event.target[0].value);

  // Remove modal
  document.querySelector('.modal').remove();

  // Show contact seller modal
  showContactSellerModal(productTitle, productPrice, productLocation);
}

// Handle register
function handleRegister(event, productTitle, productPrice, productLocation) {
  event.preventDefault();
  // Simulate registration
  localStorage.setItem('userToken', 'sample-token');
  localStorage.setItem('username', event.target[0].value);

  // Remove modal
  document.querySelector('.modal').remove();

  // Show contact seller modal
  showContactSellerModal(productTitle, productPrice, productLocation);
}

// Show contact seller modal
function showContactSellerModal(productTitle, productPrice, productLocation) {
  const modal = document.createElement('div');
  modal.className = 'modal';
  modal.innerHTML = `
    <div class="modal-content">
      <span class="close" onclick="this.parentElement.parentElement.remove()">&times;</span>
      <h2>تماس با فروشنده</h2>
      <div style="background: rgba(255,255,255,0.1); padding: 15px; border-radius: 8px; margin-bottom: 20px;">
        <h3 style="margin: 0 0 10px 0; color: #4CAF50;">${productTitle}</h3>
        <p style="margin: 5px 0; color: #fff;">قیمت: ${productPrice}</p>
        <p style="margin: 5px 0; color: #fff;">مکان: ${productLocation}</p>
      </div>
      <form onsubmit="sendMessage(event, '${productTitle}')">
        <textarea placeholder="پیام خود را بنویسید..." required style="width: 100%; height: 100px; margin-bottom: 10px; padding: 10px; border-radius: 5px; border: 1px solid #ddd;"></textarea>
        <button type="submit">ارسال پیام</button>
      </form>
    </div>
  `;
  document.body.appendChild(modal);
}

// Send message
function sendMessage(event, productTitle) {
  event.preventDefault();
  const message = event.target[0].value;

  // Simulate sending message
  alert(`پیام شما برای "${productTitle}" ارسال شد:\n${message}`);

  // Remove modal
  document.querySelector('.modal').remove();
}

// Check authentication status
function checkAuthStatus() {
  const token = localStorage.getItem('userToken');
  const loginBtn = document.querySelector('[data-translate="login"]');

  if (token && loginBtn) {
    const username = localStorage.getItem('username') || 'کاربر';
    loginBtn.textContent = `خوش آمدید ${username}`;
  }
}

// Setup search form
function setupSearchForm() {
  const searchForm = document.getElementById('searchForm');
  if (searchForm) {
    searchForm.addEventListener('submit', handleSearch);
  }
}

// Handle search
function handleSearch(event) {
  event.preventDefault();
  const formData = new FormData(event.target);
  const search = formData.get('search') || '';
  const category = formData.get('category') || '';
  const city = formData.get('city') || '';

  // Filter sample products
  let filteredProducts = sampleProducts;

  if (search) {
    filteredProducts = filteredProducts.filter(product => 
      product.title.includes(search) || product.description.includes(search)
    );
  }

  if (category) {
    filteredProducts = filteredProducts.filter(product => product.category === category);
  }

  if (city) {
    filteredProducts = filteredProducts.filter(product => product.city === city);
  }

  // Display results
  displaySearchResults(filteredProducts);
}

// Display search results
function displaySearchResults(products) {
  const adsContainer = document.getElementById('adsContainer');
  if (adsContainer) {
    adsContainer.innerHTML = '';

    if (products.length === 0) {
      adsContainer.innerHTML = '<p style="text-align: center; color: #666;">نتیجه‌ای یافت نشد</p>';
      return;
    }

    products.forEach(product => {
      const adElement = createAdElement(product);
      adsContainer.appendChild(adElement);
    });
  }
}

// Search by category
function searchCategory(category) {
  const filteredProducts = sampleProducts.filter(product => product.category === category);
  displaySearchResults(filteredProducts);
}

// Search by city
function searchCity(city) {
  const filteredProducts = sampleProducts.filter(product => product.city === city);
  displaySearchResults(filteredProducts);
}

// Show subcategory
function showSubcategory(category) {
  if (category === 'vehicles') {
    window.location.href = 'vehicles.html';
  } else if (category === 'mens-clothing') {
    window.location.href = 'mens-clothing.html';
  } else if (category === 'womens-clothing') {
    window.location.href = 'womens-clothing.html';
  } else if (category === 'childrens-clothing') {
    window.location.href = 'childrens-clothing.html';
  } else if (category === 'gold-jewelry') {
    window.location.href = 'gold-jewelry.html';
  }
}

// Language functions
function toggleLanguage() {
  currentLang = currentLang === 'fa' ? 'en' : 'fa';
  localStorage.setItem('language', currentLang);
  applyLanguage(currentLang);
}

function translate(key) {
  return translations[currentLang][key] || key;
}

function applyLanguage(lang) {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';

  // Update elements with data-translate attribute
  const translatableElements = document.querySelectorAll('[data-translate]');
  translatableElements.forEach(element => {
    const key = element.getAttribute('data-translate');
    element.textContent = translate(key);
  });

  // Update placeholders
  const placeholders = document.querySelectorAll('[data-translate-placeholder]');
  placeholders.forEach(element => {
    const key = element.getAttribute('data-translate-placeholder');
    element.placeholder = translate(key);
  });
}

// Theme functions
function setupThemeToggle() {
  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
  }

  // Load saved theme
  const savedTheme = localStorage.getItem('theme') || 'dark';
  applyTheme(savedTheme);
}

function toggleTheme() {
  const currentTheme = document.body.getAttribute('data-theme') || 'dark';
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  applyTheme(newTheme);
}

function applyTheme(theme) {
  document.body.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
}

// Populate categories and cities
function populateCategories(categories) {
  const categorySelect = document.getElementById('categorySelect');
  if (categorySelect) {
    categorySelect.innerHTML = '<option value="">انتخاب دسته‌بندی</option>';
    // Add "All Categories" option
    const allOption = document.createElement('option');
    allOption.value = 'all';
    allOption.textContent = 'همه دسته‌بندی‌ها';
    categorySelect.appendChild(allOption);
    
    categories.forEach(category => {
      const option = document.createElement('option');
      option.value = category.slug || category.id;
      option.textContent = category.name_fa || category.name;
      categorySelect.appendChild(option);
    });
  }
}

function populateCities(cities) {
  const citySelect = document.getElementById('citySelect');
  if (citySelect) {
    citySelect.innerHTML = '<option value="">انتخاب ولایت</option>';
    // Add "All Provinces" option
    const allOption = document.createElement('option');
    allOption.value = 'all';
    allOption.textContent = 'همه ولایات';
    citySelect.appendChild(allOption);
    
    cities.forEach(city => {
      const option = document.createElement('option');
      option.value = city.slug || city.id;
      option.textContent = city.name_fa || city.name;
      citySelect.appendChild(option);
    });
  }
}

// Load sample categories
function loadSampleCategories() {
  const sampleCategories = [
    { id: 1, slug: 'vehicles', name_fa: 'وسایط نقلیه', name_en: 'Vehicles', icon: '🚗' },
    { id: 2, slug: 'realestate', name_fa: 'املاک', name_en: 'Real Estate', icon: '🏠' },
    { id: 3, slug: 'electronics', name_fa: 'الکترونیکی', name_en: 'Electronics', icon: '📱' },
    { id: 4, slug: 'mens-clothing', name_fa: 'لباس مردانه', name_en: 'Men\'s Clothing', icon: '👔' },
    { id: 5, slug: 'womens-clothing', name_fa: 'لباس زنانه', name_en: 'Women\'s Clothing', icon: '👗' },
    { id: 6, slug: 'childrens-clothing', name_fa: 'لباس کودکان', name_en: 'Children\'s Clothing', icon: '👶' },
    { id: 7, slug: 'gold-jewelry', name_fa: 'طلا و جواهرات', name_en: 'Gold & Jewelry', icon: '💎' },
    { id: 8, slug: 'home', name_fa: 'لوازم خانگی', name_en: 'Home & Garden', icon: '🛋️' },
    { id: 9, slug: 'jobs', name_fa: 'استخدام', name_en: 'Jobs', icon: '💼' },
    { id: 10, slug: 'services', name_fa: 'خدمات', name_en: 'Services', icon: '🛠️' },
    { id: 11, slug: 'books', name_fa: 'کتاب و آموزش', name_en: 'Books & Education', icon: '📚' },
    { id: 12, slug: 'kids', name_fa: 'لوازم کودک', name_en: 'Kids', icon: '🧸' },
    { id: 13, slug: 'pets', name_fa: 'حیوانات', name_en: 'Pets', icon: '🐕' },
    { id: 14, slug: 'sports', name_fa: 'ورزشی', name_en: 'Sports', icon: '⚽' },
    { id: 15, slug: 'games', name_fa: 'سرگرمی', name_en: 'Games', icon: '🎮' }
  ];
  populateCategories(sampleCategories);
}

// Auto-load when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', function() {
    loadSampleCategories();
    loadSampleCities();
  });
} else {
  // DOM already loaded
  loadSampleCategories();
  loadSampleCities();
}

// Load sample cities
function loadSampleCities() {
  const sampleCities = [
    { id: 1, slug: 'kabul', name_fa: 'کابل', name_en: 'Kabul' },
    { id: 2, slug: 'herat', name_fa: 'هرات', name_en: 'Herat' },
    { id: 3, slug: 'balkh', name_fa: 'بلخ', name_en: 'Balkh' },
    { id: 4, slug: 'kandahar', name_fa: 'قندهار', name_en: 'Kandahar' },
    { id: 5, slug: 'nangarhar', name_fa: 'ننگرهار', name_en: 'Nangarhar' },
    { id: 6, slug: 'ghazni', name_fa: 'غزنی', name_en: 'Ghazni' },
    { id: 7, slug: 'bamyan', name_fa: 'بامیان', name_en: 'Bamyan' },
    { id: 8, slug: 'farah', name_fa: 'فراه', name_en: 'Farah' },
    { id: 9, slug: 'kunduz', name_fa: 'کندز', name_en: 'Kunduz' },
    { id: 10, slug: 'badakhshan', name_fa: 'بدخشان', name_en: 'Badakhshan' },
    { id: 11, slug: 'takhar', name_fa: 'تخار', name_en: 'Takhar' },
    { id: 12, slug: 'baghlan', name_fa: 'بغلان', name_en: 'Baghlan' },
    { id: 13, slug: 'faryab', name_fa: 'فاریاب', name_en: 'Faryab' },
    { id: 14, slug: 'jawzjan', name_fa: 'جوزجان', name_en: 'Jawzjan' },
    { id: 15, slug: 'sar-e-pol', name_fa: 'سرپل', name_en: 'Sar-e Pol' },
    { id: 16, slug: 'samangan', name_fa: 'سمنگان', name_en: 'Samangan' },
    { id: 17, slug: 'parwan', name_fa: 'پروان', name_en: 'Parwan' },
    { id: 18, slug: 'kapisa', name_fa: 'کاپیسا', name_en: 'Kapisa' },
    { id: 19, slug: 'panjshir', name_fa: 'پنجشیر', name_en: 'Panjshir' },
    { id: 20, slug: 'wardak', name_fa: 'وردک', name_en: 'Wardak' },
    { id: 21, slug: 'logar', name_fa: 'لوگر', name_en: 'Logar' },
    { id: 22, slug: 'khost', name_fa: 'خوست', name_en: 'Khost' },
    { id: 23, slug: 'paktya', name_fa: 'پکتیا', name_en: 'Paktya' },
    { id: 24, slug: 'paktika', name_fa: 'پکتیکا', name_en: 'Paktika' },
    { id: 25, slug: 'kunar', name_fa: 'کنر', name_en: 'Kunar' },
    { id: 26, slug: 'nuristan', name_fa: 'نورستان', name_en: 'Nuristan' },
    { id: 27, slug: 'laghman', name_fa: 'لغمان', name_en: 'Laghman' },
    { id: 28, slug: 'helmand', name_fa: 'هلمند', name_en: 'Helmand' },
    { id: 29, slug: 'nimroz', name_fa: 'نیمروز', name_en: 'Nimroz' },
    { id: 30, slug: 'zabul', name_fa: 'زابل', name_en: 'Zabul' },
    { id: 31, slug: 'uruzgan', name_fa: 'ارزگان', name_en: 'Uruzgan' },
    { id: 32, slug: 'ghor', name_fa: 'غور', name_en: 'Ghor' },
    { id: 33, slug: 'badghis', name_fa: 'بادغیس', name_en: 'Badghis' },
    { id: 34, slug: 'daykundi', name_fa: 'دایکندی', name_en: 'Daykundi' }
  ];
  populateCities(sampleCities);
}

// Filter products (for category pages)
function filterProducts(filter) {
  const productCards = document.querySelectorAll('.product-card');

  productCards.forEach(card => {
    if (filter === 'all') {
      card.style.display = 'block';
    } else {
      const cardCity = card.getAttribute('data-city');
      const cardCategory = card.getAttribute('data-category');

      if (cardCity === filter || cardCategory === filter) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    }
  });
}

// Add back button functionality
function goBack() {
  if (window.history.length > 1) {
    window.history.back();
  } else {
    window.location.href = 'index.html';
  }
}

// Buy product functionality
function buyProduct(title, price, location) {
  // Check if user is logged in
  const token = localStorage.getItem('userToken');
  if (!token) {
    showLoginModal(title, price, location);
  } else {
    showContactSellerModal(title, price, location);
  }
}