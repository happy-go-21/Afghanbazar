# Overview

This is "بازار افغانستان" (Afghanistan Marketplace), a Persian/Farsi marketplace web application that serves as a platform for posting and browsing classified advertisements. The application is designed as a multi-page website with RTL (Right-to-Left) text direction support and features a modern dark gradient theme with glass-morphism design elements.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

The application follows a traditional multi-page website architecture using pure HTML, CSS, and JavaScript:

- **Static HTML Pages**: Each section of the application is implemented as a separate HTML file (index.html, post.html, login.html, etc.)
- **Shared Styling**: Common CSS styles are defined across pages with consistent theming
- **Client-side JavaScript**: Basic interactive features like theme toggling and language switching

## Design System

The application uses a modern glass-morphism design approach:

- **Dark Gradient Background**: Linear gradient from dark blues to purples (#0f0c29, #302b63, #24243e)
- **Glass Elements**: Semi-transparent boxes with backdrop-filter blur effects
- **RTL Layout**: Full right-to-left text direction support for Persian language
- **Responsive Design**: Flexible layout that adapts to different screen sizes

## Page Structure

The application consists of the following main pages:

- **Home Page (index.html)**: Main landing page with navigation
- **Post Advertisement (post.html)**: Form for creating new listings
- **Login/Registration (login.html)**: User authentication pages
- **About Us (about.html)**: Company information
- **Contact (contact.html)**: Support and contact information
- **Privacy Policy (privacy.html)**: Terms of service and privacy information
- **Feedback (feedback.html)**: User feedback and suggestions form
- **Products (products.html)**: Product catalog or listings

## Interactive Features

- **Theme Toggle**: Dark/light mode switching with localStorage persistence
- **Language Toggle**: Persian/English language switching capability
- **Navigation System**: Consistent navigation bar across all pages
- **Smooth Scrolling**: Enhanced user experience with smooth scroll-to-top functionality

## Styling Architecture

- **CSS Custom Properties**: Consistent color scheme and spacing
- **Hover Effects**: Interactive elements with smooth transitions
- **Box Shadow System**: Layered shadow effects for depth
- **Border Radius Standards**: Consistent rounded corners (12px for main elements, 8px for buttons)

# External Dependencies

## Core Technologies

- **HTML5**: Semantic markup with proper meta tags and accessibility features
- **CSS3**: Modern CSS features including gradients, backdrop-filter, and flexbox
- **Vanilla JavaScript**: Client-side functionality without external frameworks
- **Capacitor**: Cross-platform mobile app development framework for generating native apps
- **Service Worker**: Offline functionality and PWA features

## Mobile App Technologies

- **Capacitor Framework**: v7.4.3 - Native mobile app wrapper
- **Android SDK**: For building Android APK files
- **Progressive Web App (PWA)**: Web manifest and service worker for installable web app

## Font System

- **Tahoma Font Family**: Primary font choice optimized for Persian text rendering
- **Sans-serif Fallback**: Standard fallback font family for cross-browser compatibility

## Browser APIs

- **localStorage API**: For persisting user theme preferences
- **Window Scroll API**: For smooth scrolling functionality
- **DOM Manipulation**: Standard browser APIs for interactive features
- **Service Worker API**: For offline caching and background functionality
- **Web App Manifest**: For PWA installation capabilities

## Design Assets

- **SVG Data URLs**: Inline SVG patterns for background textures and app icons
- **CSS Gradients**: Complex multi-stop gradients for visual effects
- **Unicode Emoji**: For UI icons (🌐 for language, 🌙 for theme)

## Mobile App Features

- **Offline Support**: Full app functionality works offline via service worker
- **Native Installation**: Can be installed as native app on Android devices
- **APK Generation**: Ready for Android app store distribution
- **RTL Support**: Proper right-to-left layout for Persian language
- **Multi-language**: Supports both Persian and English languages

The application now supports both web browser usage and mobile app installation, with offline capabilities and native Android APK generation.