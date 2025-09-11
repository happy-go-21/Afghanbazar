
let currentLang = localStorage.getItem('language') || 'fa';
let currentTheme = localStorage.getItem('theme') || 'light';

// Initialize theme on page load
document.addEventListener('DOMContentLoaded', function() {
  if (currentTheme === 'dark') {
    document.body.classList.add('dark-mode');
  }
  
  // Apply language settings
  applyLanguage(currentLang);
  
  // Register service worker for offline support
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
      navigator.serviceWorker.register('/sw.js')
        .then(function(registration) {
          console.log('ServiceWorker registration successful');
        })
        .catch(function(error) {
          console.log('ServiceWorker registration failed: ', error);
        });
    });
  }
  
  // PWA Install functionality
  let deferredPrompt;
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    showInstallButton();
  });
  
  function showInstallButton() {
    const installBtn = document.createElement('button');
    installBtn.textContent = '📱 نصب اپلیکیشن';
    installBtn.style.cssText = `
      position: fixed;
      top: 70px;
      right: 15px;
      padding: 8px 14px;
      border: none;
      border-radius: 20px;
      background-color: rgba(76, 175, 80, 0.9);
      color: white;
      font-weight: bold;
      cursor: pointer;
      box-shadow: 0 4px 8px rgba(0,0,0,0.2);
      transition: all 0.3s ease;
      z-index: 1000;
    `;
    
    installBtn.addEventListener('click', async () => {
      if (deferredPrompt) {
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        if (outcome === 'accepted') {
          console.log('User installed the app');
        }
        deferredPrompt = null;
        installBtn.remove();
      }
    });
    
    document.body.appendChild(installBtn);
  }
});

// Language content
const content = {
  fa: {
    title: 'بازار افغانستان',
    search: 'چی می‌گردی؟',
    searchBtn: 'جستجو',
    categories: 'همه دسته‌بندی‌ها',
    cities: 'شهرهای افغانستان',
    home: 'خانه',
    post: 'ثبت آگهی',
    login: 'ورود / ثبت‌نام',
    about: 'درباره ما',
    contact: 'تماس با ما',
    privacy: 'قوانین و حریم خصوصی',
    feedback: 'ارسال نظرات',
    products: 'محصولات'
  },
  en: {
    title: 'Afghanistan Market',
    search: 'What are you looking for?',
    searchBtn: 'Search',
    categories: 'All Categories',
    cities: 'Afghanistan Cities',
    home: 'Home',
    post: 'Post Ad',
    login: 'Login / Register',
    about: 'About Us',
    contact: 'Contact',
    privacy: 'Privacy Policy',
    feedback: 'Feedback',
    products: 'Products'
  }
};

function toggleLanguage() {
  currentLang = currentLang === 'fa' ? 'en' : 'fa';
  localStorage.setItem('language', currentLang);
  applyLanguage(currentLang);
}

function applyLanguage(lang) {
  // Change document direction
  document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
  
  // Update content
  const langContent = content[lang];
  
  // Update title
  const titleElements = document.querySelectorAll('h1, title');
  titleElements.forEach(el => {
    if (el.tagName === 'TITLE') {
      el.textContent = langContent.title;
    }
  });
  
  // Update navigation
  const navLinks = document.querySelectorAll('.nav-bar a');
  const navTexts = [
    langContent.home, langContent.post, langContent.login,
    langContent.about, langContent.contact, langContent.privacy,
    langContent.feedback, langContent.products
  ];
  
  navLinks.forEach((link, index) => {
    if (navTexts[index]) {
      const icon = link.textContent.split(' ')[0];
      link.textContent = icon + ' ' + navTexts[index];
    }
  });
  
  // Update search elements
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.placeholder = langContent.search;
  }
  
  const searchBtn = document.querySelector('button[type="submit"]');
  if (searchBtn && searchBtn.textContent.includes('🔍')) {
    searchBtn.textContent = '🔍 ' + langContent.searchBtn;
  }
}

function toggleTheme() {
  document.body.classList.toggle('dark-mode');
  currentTheme = document.body.classList.contains('dark-mode') ? 'dark' : 'light';
  localStorage.setItem('theme', currentTheme);
}

function scrollToHome() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function handleSearch(event) {
  event.preventDefault();
  const searchTerm = document.getElementById('searchInput').value;
  const category = document.getElementById('categorySelect').value;
  alert(`جستجو برای: ${searchTerm} در دسته‌بندی: ${category || 'همه'}`);
}

// Sample products for different categories
const sampleProducts = {
  vehicles: [
    { title: '🚗 تویوتا کرولا ۲۰۱۸', price: '۴۵,۰۰۰', location: 'کابل', desc: 'خودرو در حالت عالی با سرویس کامل' },
    { title: '🏍️ موتورسیکلت Honda CBR', price: '۳۵,۰۰۰', location: 'هرات', desc: 'موتور ورزشی با قدرت بالا' },
    { title: '🚚 کامیون نیسان', price: '۸۰,۰۰۰', location: 'مزار شریف', desc: 'کامیون باری سالم و قوی' },
    { title: '🚲 دوچرخه کوهستان', price: '۵,۰۰۰', location: 'قندهار', desc: 'دوچرخه حرفه‌ای برای کوهنوردی' },
    { title: '🛻 پیکاپ فورد', price: '۶۰,۰۰۰', location: 'جلال‌آباد', desc: 'پیکاپ چهار چرخ محرک' },
    { title: '🏍️ موتورسیکلت یاماها', price: '۲۸,۰۰۰', location: 'غزنی', desc: 'موتور سبک و اقتصادی' },
    { title: '🚗 هوندا آکورد', price: '۳۸,۰۰۰', location: 'بامیان', desc: 'سدان لوکس و راحت' },
    { title: '🚐 مینی‌بوس', price: '۵۵,۰۰۰', location: 'فراه', desc: 'مینی‌بوس ۱۲ نفره' },
    { title: '🏍️ موتور سه چرخ', price: '۲۲,۰۰۰', location: 'کندز', desc: 'ریکشا برای حمل بار' },
    { title: '🚗 نیسان سنترا', price: '۴۲,۰۰۰', location: 'بدخشان', desc: 'خودرو خانوادگی مقرون‌به‌صرفه' }
  ],
  realestate: [
    { title: '🏠 خانه ویلایی', price: '۲۵۰,۰۰۰', location: 'کابل', desc: 'ویلا ۴ خواب با حیاط بزرگ' },
    { title: '🏢 آپارتمان مدرن', price: '۱۸۰,۰۰۰', location: 'هرات', desc: 'آپارتمان ۳ خواب طبقه ۵' },
    { title: '🏬 مغازه تجاری', price: '۳۰۰,۰۰۰', location: 'مزار شریف', desc: 'مغازه در مرکز شهر' },
    { title: '🏡 خانه سنتی', price: '۱۵۰,۰۰۰', location: 'قندهار', desc: 'خانه با معماری محلی' },
    { title: '🏬 انبار بزرگ', price: '۲۰۰,۰۰۰', location: 'جلال‌آباد', desc: 'انبار ۵۰۰ متری' },
    { title: '🏠 خانه کوچک', price: '۱۲۰,۰۰۰', location: 'غزنی', desc: 'خانه ۲ خواب مناسب زوج جوان' },
    { title: '🏢 ساختمان اداری', price: '۴۵۰,۰۰۰', location: 'بامیان', desc: 'ساختمان ۳ طبقه برای دفتر' },
    { title: '🏡 خانه باغی', price: '۲۸۰,۰۰۰', location: 'فراه', desc: 'خانه با باغ میوه' },
    { title: '🏬 مجتمع تجاری', price: '۶۰۰,۰۰۰', location: 'کندز', desc: 'مجتمع ۱۰ واحد تجاری' },
    { title: '🏠 خانه دوبلکس', price: '۳۲۰,۰۰۰', location: 'بدخشان', desc: 'دوبلکس مدرن با امکانات' }
  ],
  electronics: [
    { title: '📱 آیفون ۱۳ پرو', price: '۴۵,۰۰۰', location: 'کابل', desc: 'گوشی نو با ضمانت' },
    { title: '💻 لپ‌تاپ Dell XPS', price: '۳۵,۰۰۰', location: 'هرات', desc: 'لپ‌تاپ گیمینگ قدرتمند' },
    { title: '📺 تلویزیون ۵۵ اینچ', price: '۲۵,۰۰۰', location: 'مزار شریف', desc: 'تلویزیون 4K هوشمند' },
    { title: '🎧 هدفون بی‌سیم', price: '۳,۵۰۰', location: 'قندهار', desc: 'هدفون نویزکنسلینگ' },
    { title: '⌚ ساعت هوشمند', price: '۸,۰۰۰', location: 'جلال‌آباد', desc: 'ساعت اپل واچ سری ۷' },
    { title: '🖥️ مانیتور گیمینگ', price: '۱۵,۰۰۰', location: 'غزنی', desc: 'مانیتور ۲۷ اینچ 144Hz' },
    { title: '📷 دوربین کانن', price: '۲۸,۰۰۰', location: 'بامیان', desc: 'دوربین DSLR حرفه‌ای' },
    { title: '🔌 پاوربانک', price: '۱,۲۰۰', location: 'فراه', desc: 'پاوربانک ۲۰۰۰۰ میلی‌آمپر' },
    { title: '🖨️ پرینتر رنگی', price: '۶,۰۰۰', location: 'کندز', desc: 'پرینتر چندکاره HP' },
    { title: '🔊 اسپیکر بلوتوث', price: '۲,۸۰۰', location: 'بدخشان', desc: 'اسپیکر پرتابل قدرتمند' }
  ],
  fashion: [
    { title: '👗 لباس مجلسی', price: '۴,۵۰۰', location: 'کابل', desc: 'لباس شب زنانه شیک' },
    { title: '👔 کت و شلوار', price: '۸,۰۰۰', location: 'هرات', desc: 'کت شلوار مردانه رسمی' },
    { title: '👟 کفش ورزشی نایک', price: '۶,۲۰۰', location: 'مزار شریف', desc: 'کفش اورجینال نایک' },
    { title: '👜 کیف زنانه', price: '۳,۰۰۰', location: 'قندهار', desc: 'کیف چرمی دستی' },
    { title: '🧥 کاپشن زمستانی', price: '۵,۵۰۰', location: 'جلال‌آباد', desc: 'کاپشن گرم و ضدآب' },
    { title: '👒 کلاه آفتابی', price: '۱,۵۰۰', location: 'غزنی', desc: 'کلاه تابستانی شیک' },
    { title: '👖 شلوار جین', price: '۲,۸۰۰', location: 'بامیان', desc: 'شلوار جین کلاسیک' },
    { title: '👕 تی‌شرت برند', price: '۱,۸۰۰', location: 'فراه', desc: 'تی‌شرت پنبه‌ای نرم' },
    { title: '🥿 کفش رسمی', price: '۷,۰۰۰', location: 'کندز', desc: 'کفش چرمی مردانه' },
    { title: '🧣 شال و کلاه', price: '۲,۲۰۰', location: 'بدخشان', desc: 'ست زمستانی بافتنی' }
  ],
  home: [
    { title: '🛋️ مبل راحتی', price: '۲۵,۰۰۰', location: 'کابل', desc: 'مبل ۷ نفره چرمی' },
    { title: '🍽️ میز ناهارخوری', price: '۸,۰۰۰', location: 'هرات', desc: 'میز چوبی ۶ نفره' },
    { title: '❄️ یخچال فریزر', price: '۲۲,۰۰۰', location: 'مزار شریف', desc: 'یخچال دوقلوی بزرگ' },
    { title: '🛏️ تختخواب دونفره', price: '۱۲,۰۰۰', location: 'قندهار', desc: 'تخت با تشک طبی' },
    { title: '🪑 صندلی اداری', price: '۳,۵۰۰', location: 'جلال‌آباد', desc: 'صندلی ارگونومیک' },
    { title: '🔥 بخاری گازی', price: '۴,۲۰۰', location: 'غزنی', desc: 'بخاری ایمن و اقتصادی' },
    { title: '🌡️ کولر آبی', price: '۶,۸۰۰', location: 'بامیان', desc: 'کولر صنعتی قدرتمند' },
    { title: '🍳 سرویس آشپزخانه', price: '۵,۰۰۰', location: 'فراه', desc: 'سرویس کامل پخت‌وپز' },
    { title: '🪟 پرده‌های مخملی', price: '۳,۲۰۰', location: 'کندز', desc: 'پرده لوکس اتاق خواب' },
    { title: '🕯️ لوستر کریستالی', price: '۹,۰۰۰', location: 'بدخشان', desc: 'لوستر زیبا برای سالن' }
  ],
  jobs: [
    { title: '💼 مدیر فروش', price: 'توافقی', location: 'کابل', desc: 'نیاز به مدیر با تجربه' },
    { title: '👨‍💻 برنامه‌نویس وب', price: '۳۰,۰۰۰', location: 'هرات', desc: 'برنامه‌نویس React' },
    { title: '👩‍⚕️ پرستار', price: '۲۰,۰۰۰', location: 'مزار شریف', desc: 'پرستار بخش اطفال' },
    { title: '🚗 راننده تاکسی', price: '۱۵,۰۰۰', location: 'قندهار', desc: 'راننده با گواهینامه' },
    { title: '👨‍🍳 آشپز', price: '۱۸,۰۰۰', location: 'جلال‌آباد', desc: 'آشپز رستوران' },
    { title: '👩‍🏫 معلم ریاضی', price: '۲۵,۰۰۰', location: 'غزنی', desc: 'معلم دبیرستان' },
    { title: '🔧 تعمیرکار', price: '۱۲,۰۰۰', location: 'بامیان', desc: 'تعمیرکار خودرو' },
    { title: '💅 آرایشگر', price: '۱۰,۰۰۰', location: 'فراه', desc: 'آرایشگر زنانه' },
    { title: '📊 حسابدار', price: '۲۲,۰۰۰', location: 'کندز', desc: 'حسابدار با تجربه' },
    { title: '👮‍♂️ نگهبان', price: '۱۴,۰۰۰', location: 'بدخشان', desc: 'نگهبان شبانه' }
  ]
};

function searchCategory(category) {
  showSampleProducts(category);
}

function searchCity(city) {
  // Show products for all categories in the selected city
  const cityProducts = [];
  Object.keys(sampleProducts).forEach(cat => {
    const filtered = sampleProducts[cat].filter(product => 
      product.location.includes(city) || 
      product.location === getCityName(city)
    );
    cityProducts.push(...filtered);
  });
  
  if (cityProducts.length > 0) {
    displayProducts(cityProducts, `آگهی‌های ${getCityName(city)}`);
  } else {
    alert(`متأسفانه آگهی‌ای در ${getCityName(city)} یافت نشد.`);
  }
}

function getCityName(cityKey) {
  const cityNames = {
    'kabul': 'کابل',
    'herat': 'هرات',
    'mazar': 'مزار شریف',
    'kandahar': 'قندهار',
    'jalalabad': 'جلال‌آباد',
    'ghazni': 'غزنی',
    'bamyan': 'بامیان',
    'farah': 'فراه',
    'kunduz': 'کندز',
    'badakhshan': 'بدخشان'
  };
  return cityNames[cityKey] || cityKey;
}

function showSampleProducts(category) {
  const products = sampleProducts[category];
  if (products) {
    displayProducts(products, `نمونه آگهی‌های ${getCategoryName(category)}`);
  } else {
    alert(`متأسفانه نمونه‌ای برای این دسته‌بندی یافت نشد.`);
  }
}

function getCategoryName(categoryKey) {
  const categoryNames = {
    'vehicles': 'وسایل نقلیه',
    'realestate': 'املاک',
    'electronics': 'الکترونیکی',
    'fashion': 'مد و زیبایی',
    'home': 'لوازم خانگی',
    'jobs': 'استخدام و کاریابی'
  };
  return categoryNames[categoryKey] || categoryKey;
}

function displayProducts(products, title) {
  // Create modal for displaying products
  const modal = document.createElement('div');
  modal.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0,0,0,0.8);
    z-index: 10000;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
    box-sizing: border-box;
  `;
  
  const content = document.createElement('div');
  content.style.cssText = `
    background: linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%);
    border-radius: 12px;
    padding: 30px;
    max-width: 800px;
    max-height: 80vh;
    overflow-y: auto;
    color: white;
    position: relative;
    border: 2px solid rgba(255, 255, 255, 0.3);
    backdrop-filter: blur(8px);
  `;
  
  let html = `
    <button onclick="this.parentElement.parentElement.remove()" style="position: absolute; top: 15px; right: 15px; background: #ff4444; color: white; border: none; border-radius: 50%; width: 30px; height: 30px; cursor: pointer; font-weight: bold;">×</button>
    <h2 style="margin-top: 0; text-align: center; border-bottom: 1px solid rgba(255,255,255,0.3); padding-bottom: 15px;">${title}</h2>
    <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(350px, 1fr)); gap: 15px;">
  `;
  
  products.forEach(product => {
    html += `
      <div style="background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.3); border-radius: 8px; padding: 15px;">
        <h3 style="margin: 0 0 10px 0; font-size: 16px;">${product.title}</h3>
        <p style="color: #4CAF50; font-weight: bold; margin: 5px 0;">قیمت: ${product.price} افغانی</p>
        <p style="color: #ff9800; font-size: 14px; margin: 5px 0;">📍 ${product.location}</p>
        <p style="margin: 10px 0 0 0; font-size: 14px; line-height: 1.4;">${product.desc}</p>
      </div>
    `;
  });
  
  html += '</div>';
  content.innerHTML = html;
  modal.appendChild(content);
  document.body.appendChild(modal);
  
  // Close modal when clicking outside
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.remove();
    }
  });
}
