
// Sample database for testing when PostgreSQL is not available
const sampleDatabase = {
  categories: [
    { id: 1, slug: 'vehicles', name_fa: 'وسایط نقلیه', name_en: 'Vehicles', icon: '🚗' },
    { id: 2, slug: 'realestate', name_fa: 'املاک', name_en: 'Real Estate', icon: '🏠' },
    { id: 3, slug: 'electronics', name_fa: 'الکترونیکی', name_en: 'Electronics', icon: '📱' },
    { id: 4, slug: 'fashion', name_fa: 'مد و لباس', name_en: 'Fashion', icon: '👗' },
    { id: 5, slug: 'home', name_fa: 'لوازم خانگی', name_en: 'Home & Garden', icon: '🛋️' },
    { id: 6, slug: 'jobs', name_fa: 'استخدام', name_en: 'Jobs', icon: '💼' },
    { id: 7, slug: 'services', name_fa: 'خدمات', name_en: 'Services', icon: '🛠️' },
    { id: 8, slug: 'books', name_fa: 'کتاب و آموزش', name_en: 'Books & Education', icon: '📚' }
  ],

  cities: [
    { id: 1, slug: 'kabul', name_fa: 'کابل', name_en: 'Kabul' },
    { id: 2, slug: 'herat', name_fa: 'هرات', name_en: 'Herat' },
    { id: 3, slug: 'balkh', name_fa: 'بلخ', name_en: 'Balkh' },
    { id: 4, slug: 'kandahar', name_fa: 'قندهار', name_en: 'Kandahar' },
    { id: 5, slug: 'nangarhar', name_fa: 'ننگرهار', name_en: 'Nangarhar' },
    { id: 6, slug: 'ghazni', name_fa: 'غزنی', name_en: 'Ghazni' },
    { id: 7, slug: 'bamyan', name_fa: 'بامیان', name_en: 'Bamyan' },
    { id: 8, slug: 'farah', name_fa: 'فراه', name_en: 'Farah' }
  ],

  advertisements: [
    {
      id: 1,
      title: '🚗 تویوتا کرولا ۲۰۱۸',
      description: 'موتر در حالت عالی با سرویس کامل، تمام اسناد موجود',
      price: 45000,
      currency: 'افغانی',
      category_id: 1,
      city_id: 1,
      user_id: 1,
      phone: '+93700123456',
      email: 'seller1@example.com',
      is_active: true,
      views_count: 25,
      created_at: new Date().toISOString()
    },
    {
      id: 2,
      title: '📱 آیفون ۱۳ پرو',
      description: 'گوشی نو با ضمانت، تمام لوازم اصلی',
      price: 45000,
      currency: 'افغانی',
      category_id: 3,
      city_id: 2,
      user_id: 2,
      phone: '+93700654321',
      email: 'seller2@example.com',
      is_active: true,
      views_count: 18,
      created_at: new Date().toISOString()
    }
  ],

  users: [
    {
      id: 1,
      username: 'ali_ahmad',
      email: 'ali@example.com',
      full_name: 'علی احمد',
      phone: '+93700123456',
      city: 'کابل',
      created_at: new Date().toISOString()
    }
  ]
};

module.exports = sampleDatabase;
