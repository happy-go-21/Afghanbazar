# 🔧 Build Instructions for Afghanistan Marketplace APK

This document provides detailed instructions for building the Android APK file for the Afghanistan Marketplace app.

## 📋 Prerequisites

Before building the APK, ensure you have the following installed:

### Required Software
- **Node.js**: Version 16 or higher
- **Java Development Kit (JDK)**: Version 11 or higher
- **Android SDK**: API level 33 or higher
- **Gradle**: Will be downloaded automatically by the Gradle wrapper

### Setting up Android SDK

#### Option 1: Android Studio (Recommended)
1. Download and install [Android Studio](https://developer.android.com/studio)
2. During installation, make sure to install:
   - Android SDK
   - Android SDK Platform-Tools
   - Android SDK Build-Tools
   - Android Emulator

#### Option 2: Command Line Tools Only
1. Download [Android SDK Command Line Tools](https://developer.android.com/studio#command-tools)
2. Extract to a directory (e.g., `/opt/android-sdk`)
3. Install required components:
   ```bash
   sdkmanager "platform-tools" "platforms;android-33" "build-tools;33.0.0"
   ```

## 🌍 Environment Variables

Set the following environment variables:

### On Linux/macOS:
```bash
export ANDROID_HOME=/path/to/android-sdk
export ANDROID_SDK_ROOT=/path/to/android-sdk
export PATH=$PATH:$ANDROID_HOME/platform-tools:$ANDROID_HOME/tools
```

Add these to your `~/.bashrc` or `~/.zshrc` to make them permanent.

### On Windows:
```cmd
set ANDROID_HOME=C:\path\to\android-sdk
set ANDROID_SDK_ROOT=C:\path\to\android-sdk
set PATH=%PATH%;%ANDROID_HOME%\platform-tools;%ANDROID_HOME%\tools
```

## 🚀 Building the APK

### Step 1: Clone and Setup
```bash
# Clone the repository
git clone <repository-url>
cd afghanistan-marketplace

# Install Node.js dependencies
npm install
```

### Step 2: Sync Capacitor
```bash
# Sync web assets to Android project
npx cap sync
```

### Step 3: Build APK

#### Debug APK (for testing)
```bash
cd android
./gradlew assembleDebug
```

The debug APK will be located at:
`android/app/build/outputs/apk/debug/app-debug.apk`

#### Release APK (for distribution)
```bash
cd android
./gradlew assembleRelease
```

The release APK will be located at:
`android/app/build/outputs/apk/release/app-release-unsigned.apk`

### Step 4: Sign the Release APK (Optional)

For distribution, you should sign the release APK:

1. **Generate a keystore:**
   ```bash
   keytool -genkey -v -keystore afghanistan-marketplace.keystore -alias afghanistan-key -keyalg RSA -keysize 2048 -validity 10000
   ```

2. **Sign the APK:**
   ```bash
   jarsigner -verbose -sigalg SHA1withRSA -digestalg SHA1 -keystore afghanistan-marketplace.keystore app-release-unsigned.apk afghanistan-key
   ```

3. **Align the APK:**
   ```bash
   zipalign -v 4 app-release-unsigned.apk afghanistan-marketplace.apk
   ```

## 📱 Testing the APK

### Install on Device
```bash
# Enable USB debugging on your Android device
adb install android/app/build/outputs/apk/debug/app-debug.apk
```

### Install on Emulator
```bash
# Start an Android emulator
emulator -avd <avd-name>

# Install the APK
adb install android/app/build/outputs/apk/debug/app-debug.apk
```

## 🔧 Troubleshooting

### Common Issues

#### 1. SDK Location Not Found
**Error**: `SDK location not found`
**Solution**: Ensure `ANDROID_HOME` is set correctly and points to your Android SDK directory.

#### 2. Build Tools Not Found
**Error**: `Failed to find Build Tools`
**Solution**: Install build tools via SDK Manager:
```bash
sdkmanager "build-tools;33.0.0"
```

#### 3. Gradle Permission Denied
**Error**: `Permission denied: ./gradlew`
**Solution**: Make gradlew executable:
```bash
chmod +x android/gradlew
```

#### 4. OutOfMemoryError
**Error**: `OutOfMemoryError` during build
**Solution**: Increase heap size in `android/gradle.properties`:
```properties
org.gradle.jvmargs=-Xmx4096m -XX:MaxPermSize=512m
```

### Build Variants

The project supports different build variants:

- **debug**: For development and testing
- **release**: For production distribution

### Clean Build

If you encounter issues, try a clean build:
```bash
cd android
./gradlew clean
./gradlew assembleDebug
```

## 📋 Build Configuration

The APK is configured with:
- **Package Name**: `com.marketplace.afghanistan`
- **App Name**: `بازار افغانستان`
- **Target SDK**: 33
- **Minimum SDK**: 22
- **RTL Support**: Enabled
- **Internet Permission**: Enabled

## 🎯 Build Output

After a successful build, you'll have:
- Debug APK (~8-15 MB)
- All web assets embedded
- Offline capabilities included
- Persian language support
- RTL layout support

The APK is ready for installation on Android devices running Android 5.1 (API 22) or higher.

## 📚 Additional Resources

- [Capacitor Documentation](https://capacitorjs.com/docs)
- [Android Developer Guide](https://developer.android.com/guide)
- [Gradle Build Guide](https://docs.gradle.org/current/userguide/userguide.html)