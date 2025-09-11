require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const path = require('path');
const sampleDatabase = require('./database.js');

const app = express();
const port = process.env.PORT || 3000;

// Database connection - disable for now due to port issue
let pool = null;
let useDatabase = false;

// Try to create database connection if URL is valid
try {
  if (process.env.DATABASE_URL && !process.env.DATABASE_URL.includes('12344321')) {
    pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
    });

    // Test database connection
    pool.query('SELECT 1').then(() => {
      console.log('Database connected successfully');
      useDatabase = true;
    }).catch(err => {
      console.log('Database not available, using sample data:', err.message);
      useDatabase = false;
    });
  } else {
    console.log('Using sample data - database URL has invalid port');
  }
} catch (err) {
  console.log('Database connection failed, using sample data:', err.message);
}

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('.'));

// CORS middleware
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET,PUT,POST,DELETE,OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization, Content-Length, X-Requested-With');

  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
  } else {
    next();
  }
});

// Handle preflight requests - handled by middleware above

// JWT secret
const JWT_SECRET = process.env.JWT_SECRET || 'afghanistan_marketplace_secret_key';

// Authentication middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'دسترسی غیرمجاز' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'توکن نامعتبر' });
    }
    req.user = user;
    next();
  });
};

// Routes

// Get all categories
app.get('/api/categories', async (req, res) => {
  try {
    if (useDatabase && pool) {
      const result = await pool.query('SELECT * FROM categories ORDER BY name_fa');
      res.json(result.rows);
    } else {
      // Use sample data
      res.json(sampleDatabase.categories);
    }
  } catch (error) {
    console.error('Error fetching categories:', error);
    // Fallback to sample data
    res.json(sampleDatabase.categories);
  }
});

// Get all cities
app.get('/api/cities', async (req, res) => {
  try {
    if (useDatabase && pool) {
      const result = await pool.query('SELECT * FROM cities ORDER BY name_fa');
      res.json(result.rows);
    } else {
      // Use sample data
      res.json(sampleDatabase.cities);
    }
  } catch (error) {
    console.error('Error fetching cities:', error);
    // Fallback to sample data
    res.json(sampleDatabase.cities);
  }
});

// Get advertisements with filtering
app.get('/api/advertisements', async (req, res) => {
  try {
    const { category, city, search, limit = 20, offset = 0 } = req.query;

    if (useDatabase && pool) {
      let query = `
        SELECT a.*, c.name_fa as category_name, c.icon as category_icon, 
               ct.name_fa as city_name, u.username 
        FROM advertisements a
        LEFT JOIN categories c ON a.category_id = c.id
        LEFT JOIN cities ct ON a.city_id = ct.id
        LEFT JOIN users u ON a.user_id = u.id
        WHERE a.is_active = true
      `;

      const params = [];
      let paramCount = 0;

      if (category) {
        paramCount++;
        query += ` AND c.slug = $${paramCount}`;
        params.push(category);
      }

      if (city) {
        paramCount++;
        query += ` AND ct.slug = $${paramCount}`;
        params.push(city);
      }

      if (search) {
        paramCount++;
        query += ` AND (a.title ILIKE $${paramCount} OR a.description ILIKE $${paramCount})`;
        params.push(`%${search}%`);
      }

      query += ` ORDER BY a.created_at DESC LIMIT $${paramCount + 1} OFFSET $${paramCount + 2}`;
      params.push(limit, offset);

      const result = await pool.query(query, params);
      res.json(result.rows);
    } else {
      // Use sample data with filtering
      let ads = [...sampleDatabase.advertisements];
      
      if (category) {
        const categoryData = sampleDatabase.categories.find(c => c.slug === category);
        if (categoryData) {
          ads = ads.filter(ad => ad.category_id === categoryData.id);
        }
      }
      
      if (city) {
        const cityData = sampleDatabase.cities.find(c => c.slug === city);
        if (cityData) {
          ads = ads.filter(ad => ad.city_id === cityData.id);
        }
      }
      
      if (search) {
        ads = ads.filter(ad => 
          ad.title.toLowerCase().includes(search.toLowerCase()) || 
          ad.description.toLowerCase().includes(search.toLowerCase())
        );
      }
      
      // Add related data
      const enrichedAds = ads.map(ad => {
        const category = sampleDatabase.categories.find(c => c.id === ad.category_id);
        const city = sampleDatabase.cities.find(c => c.id === ad.city_id);
        return {
          ...ad,
          category_name: category ? category.name_fa : '',
          category_icon: category ? category.icon : '',
          city_name: city ? city.name_fa : '',
          username: 'کاربر نمونه'
        };
      });
      
      res.json(enrichedAds.slice(offset, offset + parseInt(limit)));
    }
  } catch (error) {
    console.error('Error fetching advertisements:', error);
    res.json(sampleDatabase.advertisements);
  }
});

// Get single advertisement
app.get('/api/advertisements/:id', async (req, res) => {
  try {
    const { id } = req.params;

    // Increment view count
    await pool.query('UPDATE advertisements SET views_count = views_count + 1 WHERE id = $1', [id]);

    const result = await pool.query(`
      SELECT a.*, c.name_fa as category_name, c.icon as category_icon,
             ct.name_fa as city_name, u.username 
      FROM advertisements a
      LEFT JOIN categories c ON a.category_id = c.id
      LEFT JOIN cities ct ON a.city_id = ct.id
      LEFT JOIN users u ON a.user_id = u.id
      WHERE a.id = $1 AND a.is_active = true
    `, [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'آگهی یافت نشد' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching advertisement:', error);
    res.status(500).json({ error: 'خطا در دریافت آگهی' });
  }
});

// Create new advertisement
app.post('/api/advertisements', async (req, res) => {
  try {
    const { title, description, price, currency, category_id, city_id, phone, email, user_id } = req.body;

    if (!title || !description || !category_id || !city_id) {
      return res.status(400).json({ error: 'فیلدهای ضروری وارد نشده' });
    }

    const result = await pool.query(`
      INSERT INTO advertisements (title, description, price, currency, category_id, city_id, user_id, phone, email)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
      RETURNING *
    `, [title, description, price, currency || 'AFN', category_id, city_id, user_id, phone, email]);

    res.status(201).json({ message: 'آگهی با موفقیت ثبت شد', advertisement: result.rows[0] });
  } catch (error) {
    console.error('Error creating advertisement:', error);
    res.status(500).json({ error: 'خطا در ثبت آگهی' });
  }
});

// User registration
app.post('/api/register', async (req, res) => {
  try {
    const { username, email, password, full_name, phone, city } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ error: 'نام کاربری، ایمیل و رمز عبور الزامی است' });
    }

    // Check if user already exists
    const existingUser = await pool.query(
      'SELECT id FROM users WHERE username = $1 OR email = $2',
      [username, email]
    );

    if (existingUser.rows.length > 0) {
      return res.status(400).json({ error: 'کاربر با این نام کاربری یا ایمیل قبلاً ثبت شده' });
    }

    // Hash password
    const saltRounds = 10;
    const password_hash = await bcrypt.hash(password, saltRounds);

    // Create user
    const result = await pool.query(`
      INSERT INTO users (username, email, password_hash, full_name, phone, city)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING id, username, email, full_name, phone, city, created_at
    `, [username, email, password_hash, full_name, phone, city]);

    const user = result.rows[0];
    const token = jwt.sign({ userId: user.id, username: user.username }, JWT_SECRET, { expiresIn: '24h' });

    res.status(201).json({
      message: 'ثبت‌نام با موفقیت انجام شد',
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        full_name: user.full_name,
        phone: user.phone,
        city: user.city
      }
    });
  } catch (error) {
    console.error('Error registering user:', error);
    res.status(500).json({ error: 'خطا در ثبت‌نام کاربر' });
  }
});

// User login
app.post('/api/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: 'نام کاربری و رمز عبور الزامی است' });
    }

    // Find user
    const result = await pool.query(
      'SELECT id, username, email, password_hash, full_name, phone, city FROM users WHERE username = $1 OR email = $1',
      [username]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'نام کاربری یا رمز عبور اشتباه است' });
    }

    const user = result.rows[0];

    // Check password
    const validPassword = await bcrypt.compare(password, user.password_hash);
    if (!validPassword) {
      return res.status(401).json({ error: 'نام کاربری یا رمز عبور اشتباه است' });
    }

    // Generate token
    const token = jwt.sign({ userId: user.id, username: user.username }, JWT_SECRET, { expiresIn: '24h' });

    res.json({
      message: 'ورود موفقیت‌آمیز',
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        full_name: user.full_name,
        phone: user.phone,
        city: user.city
      }
    });
  } catch (error) {
    console.error('Error logging in user:', error);
    res.status(500).json({ error: 'خطا در ورود کاربر' });
  }
});

// Get user's advertisements
app.get('/api/my-advertisements', authenticateToken, async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT a.*, c.name_fa as category_name, ct.name_fa as city_name
      FROM advertisements a
      LEFT JOIN categories c ON a.category_id = c.id
      LEFT JOIN cities ct ON a.city_id = ct.id
      WHERE a.user_id = $1
      ORDER BY a.created_at DESC
    `, [req.user.userId]);

    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching user advertisements:', error);
    res.status(500).json({ error: 'خطا در دریافت آگهی‌های کاربر' });
  }
});

// Statistics endpoint
app.get('/api/stats', async (req, res) => {
  try {
    const totalAds = await pool.query('SELECT COUNT(*) FROM advertisements WHERE is_active = true');
    const totalUsers = await pool.query('SELECT COUNT(*) FROM users');
    const totalCategories = await pool.query('SELECT COUNT(*) FROM categories');
    const recentAds = await pool.query('SELECT COUNT(*) FROM advertisements WHERE created_at > NOW() - INTERVAL \'7 days\' AND is_active = true');

    res.json({
      total_advertisements: parseInt(totalAds.rows[0].count),
      total_users: parseInt(totalUsers.rows[0].count),
      total_categories: parseInt(totalCategories.rows[0].count),
      recent_advertisements: parseInt(recentAds.rows[0].count)
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({ error: 'خطا در دریافت آمار' });
  }
});

// Health check
app.get('/api/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'healthy', database: 'connected' });
  } catch (error) {
    res.status(500).json({ status: 'unhealthy', database: 'disconnected' });
  }
});

// Serve index.html for the root route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});


// Serve static files
app.use(express.static('.'));

// Static files are served by express.static middleware above

// Start server
app.listen(port, '0.0.0.0', () => {
  console.log(`🚀 Afghanistan Marketplace API running on port ${port}`);
  console.log(`📱 Web interface: http://localhost:${port}`);
  console.log(`🔗 API endpoints: http://localhost:${port}/api`);
});