// ===== Artizen Landing Page Configuration =====
// This file contains all the configurable content for easy management
// Update the values below to customize your landing page

const CONFIG = {
    // ===== Brand Assets =====
    LOGO_URL: "https://i.ibb.co.com/B5d9ggtC/Logo-04.png",
    FAVICON_URL: "https://i.ibb.co.com/B5d9ggtC/Logo-04.png",
    COVER_URL: "https://i.ibb.co/wFcLr9HT/Cover.png",
    
    // ===== Contact Information =====
    EMAIL: "artizen.co.info@gmail.com",
    WHATSAPP: "+8801962417642",
    
    // ===== Services Configuration =====
    // Graphic Design Services
    SERVICE1: "Cover Design",
    SERVICE2: "Logo Design", 
    SERVICE3: "Post Design",
    
    // Content Writing Services
    SERVICE4: "Professional Content Writing",
    SERVICE5: "Copywriting",
    SERVICE6: "Post Writing",
    SERVICE7: "Content Calendar",
    
    // Web Development Services
    SERVICE8: "Landing Page Creation",
    
    // ===== Brand Information =====
    BRAND_NAME: "Artizen",
    TAGLINE: "Transforming Ideas Into Stunning Visuals",
    DESCRIPTION: "Professional creative services that bring your brand to life",
    
    // ===== Call-to-Action Messages =====
    CTA_TEXT: "Contact via WhatsApp",
    WHATSAPP_GREETING: "Hello! I'm interested in your creative services.",
    
    // ===== Social Media Links (Optional) =====
    FACEBOOK_URL: "#",
    INSTAGRAM_URL: "#",
    LINKEDIN_URL: "#",
    TWITTER_URL: "#",
    
    // ===== SEO & Meta Information =====
    META_TITLE: "Artizen - Creative Design & Content Services",
    META_DESCRIPTION: "Professional graphic design, content writing, and web development services. Transform your ideas into stunning visuals with Artizen.",
    META_KEYWORDS: "graphic design, logo design, content writing, landing pages, creative services",
    
    // ===== Color Scheme (CSS Custom Properties) =====
    COLORS: {
        PRIMARY: "#0057FF",     // Bright Blue
        SECONDARY: "#FFFFFF",   // White
        ACCENT: "#00CFFF",      // Light Cyan
        TEXT: "#0A0A0A",        // Dark Black
        LIGHT_GRAY: "#F8F9FA"
    },
    
    // ===== Dark Mode Colors =====
    DARK_COLORS: {
        PRIMARY: "#0057FF",     // Bright Blue (same)
        SECONDARY: "#1A1A1A",   // Dark Background
        ACCENT: "#00CFFF",      // Light Cyan (same)
        TEXT: "#FFFFFF",        // White Text
        LIGHT_GRAY: "#2D2D2D",  // Dark Gray
        CARD_BG: "#242424",     // Card Background
        NAVBAR_BG: "#1F1F1F"    // Navbar Background
    },
    
    // ===== Theme Settings =====
    THEME: {
        DEFAULT: "light",
        ENABLE_DARK_MODE: true,
        AUTO_DETECT_SYSTEM: true
    },
    
    // ===== Service Descriptions =====
    SERVICE_DESCRIPTIONS: {
        GRAPHIC_DESIGN: {
            COVER: "Eye-catching book covers, album artwork, and digital covers that captivate your audience",
            LOGO: "Memorable brand identities that represent your vision and values perfectly", 
            POST: "Engaging social media posts and marketing materials that drive engagement"
        },
        CONTENT_WRITING: {
            PROFESSIONAL: "High-quality articles, blogs, and web content that inform and engage",
            COPYWRITING: "Persuasive marketing copy that converts visitors into customers",
            POST_WRITING: "Compelling social media content that builds community and drives engagement",
            CALENDAR: "Strategic content planning and scheduling for consistent online presence"
        },
        WEB_DEVELOPMENT: {
            LANDING_PAGE: "Responsive, conversion-focused landing pages that drive results"
        }
    },
    
    // ===== Form Configuration =====
    CONTACT_FORM: {
        NAME_PLACEHOLDER: "Your Name",
        EMAIL_PLACEHOLDER: "Your Email", 
        MESSAGE_PLACEHOLDER: "Your Message",
        SUBMIT_TEXT: "Send via WhatsApp",
        SUCCESS_MESSAGE: "Message prepared! WhatsApp will open with your message.",
        ERROR_MESSAGES: {
            EMPTY_FIELDS: "Please fill in all fields",
            INVALID_EMAIL: "Please enter a valid email address"
        }
    },
    
    // ===== Animation Settings =====
    ANIMATIONS: {
        ENABLED: true,
        FADE_DURATION: 800,
        SLIDE_DURATION: 600,
        STAGGER_DELAY: 200
    },
    
    // ===== Performance Settings =====
    PERFORMANCE: {
        LAZY_LOADING: true,
        DEBOUNCE_DELAY: 250,
        THROTTLE_LIMIT: 100
    }
};

// ===== Configuration Validation =====
function validateConfig() {
    const required = ['LOGO_URL', 'COVER_URL', 'EMAIL', 'WHATSAPP'];
    const missing = required.filter(key => !CONFIG[key]);
    
    if (missing.length > 0) {
        console.warn('Missing required configuration:', missing);
    }
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (CONFIG.EMAIL && !emailRegex.test(CONFIG.EMAIL)) {
        console.warn('Invalid email format in configuration');
    }
    
    // Validate WhatsApp number format
    const phoneRegex = /^\+?[1-9]\d{1,14}$/;
    const cleanPhone = CONFIG.WHATSAPP?.replace(/[^0-9+]/g, '');
    if (CONFIG.WHATSAPP && !phoneRegex.test(cleanPhone)) {
        console.warn('Invalid WhatsApp number format in configuration');
    }
}

// ===== Dynamic Configuration Loading =====
function loadEnvironmentConfig() {
    // This function can be extended to load from environment variables
    // or external configuration files in a production environment
    
    // Example: Override config from URL parameters for testing
    const urlParams = new URLSearchParams(window.location.search);
    
    if (urlParams.get('logo')) {
        CONFIG.LOGO_URL = urlParams.get('logo');
    }
    
    if (urlParams.get('cover')) {
        CONFIG.COVER_URL = urlParams.get('cover');
    }
    
    if (urlParams.get('email')) {
        CONFIG.EMAIL = urlParams.get('email');
    }
    
    if (urlParams.get('whatsapp')) {
        CONFIG.WHATSAPP = urlParams.get('whatsapp');
    }
}

// ===== Configuration Helpers =====
const ConfigHelpers = {
    // Get formatted WhatsApp URL
    getWhatsAppURL: (message = CONFIG.WHATSAPP_GREETING) => {
        const phone = CONFIG.WHATSAPP.replace(/[^0-9]/g, '');
        return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    },
    
    // Get formatted email URL
    getEmailURL: (subject = 'Service Inquiry', body = '') => {
        return `mailto:${CONFIG.EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    },
    
    // Get service by index
    getService: (index) => {
        return CONFIG[`SERVICE${index}`] || `Service ${index}`;
    },
    
    // Get all services as array
    getAllServices: () => {
        const services = [];
        for (let i = 1; i <= 8; i++) {
            if (CONFIG[`SERVICE${i}`]) {
                services.push({
                    id: i,
                    name: CONFIG[`SERVICE${i}`],
                    category: i <= 3 ? 'graphic-design' : i <= 7 ? 'content-writing' : 'web-development'
                });
            }
        }
        return services;
    }
};

// ===== Initialize Configuration =====
document.addEventListener('DOMContentLoaded', function() {
    loadEnvironmentConfig();
    validateConfig();
    
    // Make CONFIG globally available
    window.CONFIG = CONFIG;
    window.ConfigHelpers = ConfigHelpers;
    
    console.log('Configuration loaded successfully');
});

// ===== Export for Node.js environments (optional) =====
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { CONFIG, ConfigHelpers };
}