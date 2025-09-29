# Artizen - Creative Services Landing Page

A modern, professional, and fully responsive landing page for Artizen creative services. Built with pure HTML, CSS, and JavaScript for optimal performance and easy customization.

## 🚀 Features

- **Fully Responsive**: Optimized for desktop, tablet, and mobile devices
- **Modern Design**: Clean, professional aesthetic with smooth animations
- **WhatsApp Integration**: Direct contact through WhatsApp with pre-filled messages
- **Easy Configuration**: Simple config system for quick content updates
- **Performance Optimized**: Fast loading with lazy loading and optimization techniques
- **Accessible**: Keyboard navigation and screen reader friendly
- **SEO Ready**: Proper meta tags and semantic HTML structure

## 🎨 Design Specifications

### Color Palette
- **Primary**: #0057FF (Bright Blue)
- **Secondary**: #FFFFFF (White)  
- **Accent**: #00CFFF (Light Cyan)
- **Text**: #0A0A0A (Dark Black)

### Typography
- **Headings**: Bold, modern sans-serif
- **Body Text**: Clean, readable sans-serif

## 📁 Project Structure

```
artizen-web/
├── index.html          # Main HTML file
├── styles.css          # Complete stylesheet
├── script.js           # JavaScript functionality
├── config.js           # Configuration management
├── .env.sample         # Environment variables template
└── README.md           # This file
```

## ⚙️ Configuration

### Quick Setup

1. **Update config.js** - Modify the CONFIG object with your information:
```javascript
const CONFIG = {
    LOGO_URL: "your-logo-url",
    COVER_URL: "your-cover-image-url", 
    EMAIL: "your-email@domain.com",
    WHATSAPP: "+1234567890",
    SERVICE1: "Your Service 1",
    // ... add your services
};
```

2. **Or use environment variables** - Copy `.env.sample` to `.env.local` and update values:
```env
LOGO_URL=https://your-domain.com/logo.png
COVER_URL=https://your-domain.com/cover.jpg
EMAIL=contact@your-domain.com
WHATSAPP=+1234567890
```

### Current Configuration
- **Logo**: https://i.ibb.co/B6d9ggtC/Logo-04.png
- **Cover**: https://i.ibb.co/wFcLr9HT/Cover.png
- **Email**: artizen.co.info@gmail.com
- **WhatsApp**: +8801962417642

## 🛠️ Services Included

### Graphic Design
- Cover Design
- Logo Design  
- Post Design

### Content Writing
- Professional Content Writing
- Copywriting
- Post Writing
- Content Calendar

### Web Development
- Landing Page Creation

## 🚀 Installation & Usage

### Option 1: Direct Use
1. Download all files
2. Update `config.js` with your information
3. Open `index.html` in your browser
4. Upload to your web server

### Option 2: With Environment Variables
1. Copy `.env.sample` to `.env.local`
2. Update your configuration in `.env.local`
3. Use a build tool to inject environment variables (optional)

### Option 3: Live Server (Recommended for Development)
1. Install Live Server extension in VS Code
2. Right-click `index.html` and select "Open with Live Server"
3. Make changes and see them instantly

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px

## 🔧 Customization

### Colors
Update CSS custom properties in `styles.css`:
```css
:root {
    --primary-color: #0057FF;
    --secondary-color: #FFFFFF;
    --accent-color: #00CFFF;
    --text-color: #0A0A0A;
}
```

### Animations
Control animations in `config.js`:
```javascript
ANIMATIONS: {
    ENABLED: true,
    FADE_DURATION: 800,
    SLIDE_DURATION: 600
}
```

### Services
Add or modify services in `config.js`:
```javascript
SERVICE1: "Your Custom Service",
SERVICE2: "Another Service",
// Add up to SERVICE8
```

## 📞 Contact Integration

### WhatsApp
- Automatically formats phone numbers
- Pre-fills messages from contact form
- Opens native WhatsApp app/web

### Email
- Direct mailto links
- Contact form with validation
- Professional formatting

## 🎯 Performance Features

- **Lazy Loading**: Images load as needed
- **Debounced Scrolling**: Smooth scroll performance
- **Optimized Animations**: Hardware-accelerated CSS
- **Minimal Dependencies**: No heavy frameworks

## 🔍 SEO Optimization

- Semantic HTML structure
- Meta tags for social sharing
- Proper heading hierarchy
- Alt text for images
- Schema markup ready

## 🌐 Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📝 Customization Guide

### Adding New Services
1. Open `config.js`
2. Add new service: `SERVICE9: "New Service Name"`
3. Update HTML if needed for additional categories
4. Services automatically populate from config

### Changing Contact Information
1. Update `EMAIL` and `WHATSAPP` in `config.js`
2. All contact links update automatically
3. WhatsApp integration works globally

### Modifying Design
1. Colors: Update CSS custom properties
2. Fonts: Change font-family in CSS
3. Layout: Modify grid and flexbox properties
4. Animations: Adjust timing in config

## 🚨 Troubleshooting

### Images Not Loading
- Check image URLs in config.js
- Verify images are publicly accessible
- Use fallback images if needed

### WhatsApp Not Opening
- Verify phone number format: +countrycode1234567890
- Check for special characters in phone number
- Test WhatsApp web compatibility

### Form Not Working
- Check JavaScript console for errors
- Verify WhatsApp integration setup
- Ensure all form fields have proper IDs

## 📋 To-Do for Production

- [ ] Replace demo images with your own
- [ ] Update all contact information
- [ ] Customize services to match your offerings
- [ ] Set up proper domain and hosting
- [ ] Add Google Analytics (optional)
- [ ] Set up social media links
- [ ] Test on all devices and browsers
- [ ] Optimize images for web
- [ ] Set up proper SSL certificate

## 📄 License

This project is created for Artizen creative services. Feel free to customize and use for your own business needs.

## 🤝 Support

For technical support or customization requests, contact:
- Email: artizen.co.info@gmail.com
- WhatsApp: +8801962417642

---

**Built with ❤️ for Artizen Creative Services**