# بازار افغانستان (Afghanistan Marketplace)

A beautiful Persian/Farsi marketplace mobile application for classified advertisements in Afghanistan. This Progressive Web App (PWA) provides a platform for buying and selling various items including real estate, vehicles, electronics, fashion, and more.

## ✨ Features

- 🌍 **Multi-language Support**: Persian (Farsi) and English
- 🌙 **Dark/Light Theme**: Toggle between themes with localStorage persistence
- 📱 **Mobile-First Design**: Responsive design optimized for mobile devices
- 🔄 **Offline Support**: Service worker for offline functionality
- 🏪 **Category Browser**: Organized by vehicles, real estate, electronics, fashion, etc.
- 🏙️ **City-based Search**: Browse items by Afghan cities
- 🎨 **Glass-morphism Design**: Modern UI with blur effects and gradients
- 📱 **PWA Features**: Can be installed as an app on mobile devices

## 🚀 Live Demo

You can use the web version directly in your browser, or install it as a PWA on your mobile device for a native app experience.

## 📱 Mobile App Installation

### Option 1: Progressive Web App (PWA)
1. Open the website in your mobile browser
2. Look for the "📱 نصب اپلیکیشن" (Install App) button
3. Tap it to install the app on your device
4. The app will work offline after installation

### Option 2: Android APK

To build the Android APK file:

#### Prerequisites
- Node.js (v16 or higher)
- Java Development Kit (JDK 11 or higher)
- Android SDK with API level 33 or higher
- Android Studio or Android command-line tools

#### Building the APK

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd afghanistan-marketplace
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Sync the project:**
   ```bash
   npx cap sync
   ```

4. **Set up Android SDK:**
   - Install Android Studio or set up Android SDK
   - Set environment variables:
     ```bash
     export ANDROID_HOME=/path/to/android-sdk
     export ANDROID_SDK_ROOT=/path/to/android-sdk
     ```

5. **Build the APK:**
   ```bash
   cd android
   ./gradlew assembleDebug
   ```

   The APK will be generated at: `android/app/build/outputs/apk/debug/app-debug.apk`

6. **For release build:**
   ```bash
   ./gradlew assembleRelease
   ```

## 🛠️ Development Setup

### Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run serve
   ```

3. **Preview on mobile:**
   ```bash
   npx cap run android
   ```

### Project Structure

```
├── dist/                   # Built web assets
├── android/               # Android project files
├── *.html                # Web pages
├── style.css             # Main stylesheet
├── script.js             # JavaScript functionality
├── manifest.json         # PWA manifest
├── sw.js                 # Service worker for offline support
├── capacitor.config.json # Capacitor configuration
└── package.json          # Project dependencies
```

## 🎨 Design Features

- **RTL Support**: Full right-to-left layout for Persian text
- **Glass-morphism**: Modern transparent elements with blur effects
- **Gradient Backgrounds**: Beautiful dark-to-purple gradients
- **Responsive Design**: Works on all screen sizes
- **Smooth Animations**: Hover effects and transitions

## 🌐 Supported Categories

- 🚗 وسایل نقلیه (Vehicles)
- 🏠 املاک (Real Estate)
- 📱 الکترونیکی (Electronics)
- 👗 مد و زیبایی (Fashion)
- 📚 کتاب و آموزش (Books & Education)
- 🧸 لوازم کودک (Kids Items)
- 🛋️ لوازم خانگی (Home & Furniture)
- 💼 استخدام (Jobs)
- 🛠️ خدمات (Services)
- 🐶 حیوانات (Pets)
- 🎮 سرگرمی (Games & Entertainment)
- ⚽ ورزشی (Sports)

## 🏙️ Supported Cities

- کابل (Kabul)
- هرات (Herat)
- مزار شریف (Mazar-i-Sharif)
- قندهار (Kandahar)
- جلال‌آباد (Jalalabad)
- غزنی (Ghazni)
- بامیان (Bamyan)
- فراه (Farah)
- کندز (Kunduz)
- بدخشان (Badakhshan)

## 💻 Technologies Used

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Mobile Framework**: Capacitor
- **PWA Features**: Service Worker, Web App Manifest
- **Design**: Glass-morphism, CSS Gradients, Flexbox
- **Language**: Persian (Farsi) with English support
- **Offline**: Service Worker caching

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For support or questions, please contact the Afghanistan Marketplace team.

---

**بازار افغانستان** - بزرگترین بازار آنلاین کشور 🇦🇫# BazarAfghanistan
