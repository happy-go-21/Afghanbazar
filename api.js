// MarketplaceAPI class for handling backend communication
class MarketplaceAPI {
  constructor() {
    this.baseURL = window.location.origin;
    this.apiURL = `${this.baseURL}/api`;
    this.token = localStorage.getItem('auth_token');
    this.user = null;

    // Initialize with sample data if backend is not available
    this.initializeFallbackData();
  }

  // Initialize fallback data
  initializeFallbackData() {
    this.fallbackCategories = [
      { id: 1, slug: 'vehicles', name_fa: 'وسایط نقلیه', name_en: 'Vehicles' },
      { id: 2, slug: 'realestate', name_fa: 'املاک', name_en: 'Real Estate' },
      { id: 3, slug: 'electronics', name_fa: 'الکترونیکی', name_en: 'Electronics' },
      { id: 4, slug: 'fashion', name_fa: 'مد و لباس', name_en: 'Fashion' },
      { id: 5, slug: 'home', name_fa: 'لوازم خانگی', name_en: 'Home & Garden' },
      { id: 6, slug: 'jobs', name_fa: 'استخدام', name_en: 'Jobs' }
    ];

    this.fallbackAds = [
      {
        id: 1,
        title: '🚗 تویوتا کرولا ۲۰۱۸',
        price: 45000,
        currency: 'افغانی',
        location: 'کابل',
        category_name: 'وسایط نقلیه',
        city_name: 'کابل',
        description: 'موتر در حالت عالی با سرویس کامل',
        phone: '+93701234567',
        email: 'seller@example.com',
        views_count: 125,
        created_at: new Date().toISOString(),
        image: 'https://images.unsplash.com/photo-1551909114-fb31febe10d1?w=400&h=300&fit=crop'
      },
      {
        id: 2,
        title: '🏠 خانه ویلایی',
        price: 250000,
        currency: 'افغانی',
        location: 'کابل',
        category_name: 'املاک',
        city_name: 'کابل',
        description: 'ویلا ۴ خواب با حیاط بزرگ',
        phone: '+93701234568',
        views_count: 89,
        created_at: new Date().toISOString(),
        image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&h=300&fit=crop'
      },
      {
        id: 3,
        title: '📱 آیفون ۱۳ پرو',
        price: 45000,
        currency: 'افغانی',
        location: 'هرات',
        category_name: 'الکترونیکی',
        city_name: 'هرات',
        description: 'گوشی نو با ضمانت کامل',
        phone: '+93701234569',
        views_count: 156,
        created_at: new Date().toISOString(),
        image: 'https://images.unsplash.com/photo-1592910117752-7b2b29e3f83b?w=400&h=300&fit=crop'
      }
    ];
  }

  // Make HTTP request with error handling
  async request(endpoint, options = {}) {
    try {
      const url = `${this.apiURL}${endpoint}`;
      const defaultOptions = {
        headers: {
          'Content-Type': 'application/json',
          ...(this.token && { 'Authorization': `Bearer ${this.token}` })
        }
      };

      const response = await fetch(url, { ...defaultOptions, ...options });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.log('API Error:', error);
      throw error;
    }
  }

  // Get categories with fallback
  async getCategories() {
    try {
      const response = await this.request('/categories');
      return response.data || response;
    } catch (error) {
      console.log('Using fallback categories');
      return this.fallbackCategories;
    }
  }

  // Get advertisements with fallback
  async getAdvertisements(params = {}) {
    try {
      const queryString = new URLSearchParams(params).toString();
      const endpoint = `/advertisements${queryString ? `?${queryString}` : ''}`;
      const response = await this.request(endpoint);
      return response.data || response;
    } catch (error) {
      console.log('Using fallback advertisements');

      // Filter fallback data based on params
      let results = [...this.fallbackAds];

      if (params.category) {
        results = results.filter(ad => {
          const category = this.fallbackCategories.find(cat => cat.slug === params.category);
          return category && ad.category_name === category.name_fa;
        });
      }

      if (params.city) {
        results = results.filter(ad => ad.city_name.includes(params.city) || ad.location.includes(params.city));
      }

      if (params.search) {
        results = results.filter(ad => 
          ad.title.includes(params.search) || 
          ad.description.includes(params.search)
        );
      }

      return results;
    }
  }

  // Get single advertisement
  async getAdvertisement(id) {
    try {
      const response = await this.request(`/advertisements/${id}`);
      return response.data || response;
    } catch (error) {
      console.log('Using fallback advertisement');
      return this.fallbackAds.find(ad => ad.id == id) || this.fallbackAds[0];
    }
  }

  // Create advertisement
  async createAdvertisement(adData) {
    try {
      const response = await this.request('/advertisements', {
        method: 'POST',
        body: JSON.stringify(adData)
      });
      return response;
    } catch (error) {
      console.log('Advertisement creation failed');
      throw new Error('خطا در ایجاد آگهی');
    }
  }

  // User authentication methods
  async login(email, password) {
    try {
      const response = await this.request('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password })
      });

      if (response.token) {
        this.token = response.token;
        this.user = response.user;
        localStorage.setItem('auth_token', this.token);
        localStorage.setItem('user_data', JSON.stringify(this.user));
      }

      return response;
    } catch (error) {
      throw new Error('خطا در ورود');
    }
  }

  async register(userData) {
    try {
      const response = await this.request('/auth/register', {
        method: 'POST',
        body: JSON.stringify(userData)
      });

      if (response.token) {
        this.token = response.token;
        this.user = response.user;
        localStorage.setItem('auth_token', this.token);
        localStorage.setItem('user_data', JSON.stringify(this.user));
      }

      return response;
    } catch (error) {
      throw new Error('خطا در ثبت‌نام');
    }
  }

  // Check if user is authenticated
  isAuthenticated() {
    return !!this.token && !!localStorage.getItem('auth_token');
  }

  // Get current user
  getCurrentUser() {
    if (!this.user && localStorage.getItem('user_data')) {
      try {
        this.user = JSON.parse(localStorage.getItem('user_data'));
      } catch (error) {
        console.log('Error parsing user data');
      }
    }
    return this.user;
  }

  // Get user's advertisements
  async getMyAdvertisements() {
    try {
      const response = await this.request('/user/advertisements');
      return response.data || response;
    } catch (error) {
      console.log('Using fallback user advertisements');
      return this.fallbackAds.slice(0, 2); // Return first 2 as user's ads
    }
  }

  // Update user profile
  async updateProfile(profileData) {
    try {
      const response = await this.request('/user/profile', {
        method: 'PUT',
        body: JSON.stringify(profileData)
      });

      if (response.user) {
        this.user = response.user;
        localStorage.setItem('user_data', JSON.stringify(this.user));
      }

      return response;
    } catch (error) {
      throw new Error('خطا در به‌روزرسانی پروفایل');
    }
  }

  // Delete advertisement
  async deleteAdvertisement(id) {
    try {
      const response = await this.request(`/advertisements/${id}`, {
        method: 'DELETE'
      });
      return response;
    } catch (error) {
      throw new Error('خطا در حذف آگهی');
    }
  }

  // Update advertisement
  async updateAdvertisement(id, adData) {
    try {
      const response = await this.request(`/advertisements/${id}`, {
        method: 'PUT',
        body: JSON.stringify(adData)
      });
      return response;
    } catch (error) {
      throw new Error('خطا در به‌روزرسانی آگهی');
    }
  }

  // Contact seller
  async contactSeller(adId, message) {
    try {
      const response = await this.request('/contact', {
        method: 'POST',
        body: JSON.stringify({ advertisement_id: adId, message })
      });
      return response;
    } catch (error) {
      throw new Error('خطا در ارسال پیام');
    }
  }

  // Search suggestions
  async getSearchSuggestions(query) {
    try {
      const response = await this.request(`/search/suggestions?q=${encodeURIComponent(query)}`);
      return response.data || response;
    } catch (error) {
      console.log('Using fallback search suggestions');
      return ['کامپیوتر', 'موبایل', 'خانه', 'ماشین'].filter(item => item.includes(query));
    }
  }

  // Get popular searches
  async getPopularSearches() {
    try {
      const response = await this.request('/search/popular');
      return response.data || response;
    } catch (error) {
      console.log('Using fallback popular searches');
      return ['آیفون', 'خانه کرایی', 'ماشین', 'لپ‌تاپ', 'موتورسیکلت'];
    }
  }
}

// Global instance
window.MarketplaceAPI = MarketplaceAPI;