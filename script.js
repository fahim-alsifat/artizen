// ===== Configuration Loading =====
// Wait for config to be loaded before initializing
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Load configuration
    loadConfiguration();
    
    // Initialize all components
    initializeNavigation();
    initializeScrollAnimations();
    initializeContactForm();
    initializeWhatsAppLinks();
    initializeDarkMode();
    
    console.log('Artizen landing page initialized successfully');
}

// ===== Configuration Loading =====
function loadConfiguration() {
    if (typeof CONFIG !== 'undefined') {
        // Logo images
        const logoImg = document.getElementById('logo-img');
        const footerLogoImg = document.getElementById('footer-logo-img');
        const coverImg = document.getElementById('cover-img');
        const faviconLink = document.getElementById('favicon-link');
        
        if (logoImg) logoImg.src = CONFIG.LOGO_URL;
        if (footerLogoImg) footerLogoImg.src = CONFIG.LOGO_URL;
        if (coverImg) coverImg.src = CONFIG.COVER_URL;
        if (faviconLink) faviconLink.href = CONFIG.FAVICON_URL || CONFIG.LOGO_URL;
        
        // Contact information
        const emailLink = document.getElementById('email-link');
        const whatsappLink = document.getElementById('whatsapp-link');
        
        if (emailLink) {
            emailLink.textContent = CONFIG.EMAIL;
            emailLink.href = `mailto:${CONFIG.EMAIL}`;
        }
        
        if (whatsappLink) {
            whatsappLink.textContent = CONFIG.WHATSAPP;
            whatsappLink.href = `https://wa.me/${CONFIG.WHATSAPP.replace(/[^0-9]/g, '')}`;
        }
        
        // Services
        const services = [
            'SERVICE1', 'SERVICE2', 'SERVICE3', 'SERVICE4',
            'SERVICE5', 'SERVICE6', 'SERVICE7', 'SERVICE8'
        ];
        
        services.forEach((service, index) => {
            const serviceElement = document.getElementById(`service-${index + 1}`);
            if (serviceElement && CONFIG[service]) {
                serviceElement.textContent = CONFIG[service];
            }
        });
        
        // WhatsApp CTA button
        const whatsappCTA = document.getElementById('whatsapp-cta');
        if (whatsappCTA) {
            whatsappCTA.href = `https://wa.me/${CONFIG.WHATSAPP.replace(/[^0-9]/g, '')}?text=Hello! I'm interested in your creative services.`;
        }
    }
}

// ===== Navigation Functionality =====
function initializeNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Mobile menu toggle
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }
    
    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });
    
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.style.background = 'rgba(255, 255, 255, 0.98)';
                navbar.style.boxShadow = '0 4px 20px rgba(0, 87, 255, 0.15)';
            } else {
                navbar.style.background = 'rgba(255, 255, 255, 0.95)';
                navbar.style.boxShadow = '0 4px 6px rgba(0, 87, 255, 0.1)';
            }
        });
    }
}

// ===== Scroll Animations =====
function initializeScrollAnimations() {
    const animatedElements = document.querySelectorAll('.animate-slide-up');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    animatedElements.forEach(el => {
        observer.observe(el);
    });
}

// ===== WhatsApp Integration =====
function initializeWhatsAppLinks() {
    const whatsappLinks = document.querySelectorAll('a[href*="wa.me"]');
    
    whatsappLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Add tracking or analytics here if needed
            console.log('WhatsApp link clicked');
        });
    });
}

// ===== Contact Form Handling =====
function initializeContactForm() {
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleFormSubmission();
        });
    }
}

function handleFormSubmission() {
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    
    // Basic validation
    if (!name || !email || !message) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    // Prepare WhatsApp message
    const whatsappMessage = formatWhatsAppMessage(name, email, message);
    const whatsappNumber = CONFIG ? CONFIG.WHATSAPP.replace(/[^0-9]/g, '') : '8801962417642';
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
    
    // Show loading state
    const submitBtn = document.querySelector('.submit-btn');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitBtn.disabled = true;
    
    // Simulate processing delay
    setTimeout(() => {
        // Open WhatsApp
        window.open(whatsappURL, '_blank');
        
        // Reset form
        document.getElementById('contact-form').reset();
        
        // Restore button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Show success message
        showNotification('Message prepared! WhatsApp will open with your message.', 'success');
    }, 1000);
}

function formatWhatsAppMessage(name, email, message) {
    return `Hello! I'm ${name} and I'm interested in your services.

Email: ${email}

Message: ${message}

Looking forward to hearing from you!`;
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// ===== Notification System =====
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas ${getNotificationIcon(type)}"></i>
        <span>${message}</span>
        <button class="notification-close">&times;</button>
    `;
    
    // Add styles
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        background: type === 'error' ? '#ff4757' : type === 'success' ? '#2ed573' : '#0057FF',
        color: 'white',
        padding: '1rem 1.5rem',
        borderRadius: '10px',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)',
        zIndex: '9999',
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        maxWidth: '400px',
        animation: 'slideInRight 0.3s ease',
        fontSize: '0.9rem',
        fontWeight: '500'
    });
    
    // Add close functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.style.cssText = `
        background: none;
        border: none;
        color: white;
        font-size: 1.2rem;
        cursor: pointer;
        margin-left: 0.5rem;
        padding: 0;
        width: 20px;
        height: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
    `;
    
    closeBtn.addEventListener('click', () => notification.remove());
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

function getNotificationIcon(type) {
    switch (type) {
        case 'success': return 'fa-check-circle';
        case 'error': return 'fa-exclamation-circle';
        case 'warning': return 'fa-exclamation-triangle';
        default: return 'fa-info-circle';
    }
}

// ===== Smooth Scrolling Enhancement =====
function smoothScrollTo(target) {
    const element = document.querySelector(target);
    if (element) {
        const headerOffset = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        
        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
}

// ===== Performance Optimizations =====
// Debounce function for scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for resize events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ===== Image Loading Optimization =====
function initializeImageLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    } else {
        // Fallback for older browsers
        images.forEach(img => {
            img.src = img.dataset.src;
        });
    }
}

// ===== Error Handling =====
window.addEventListener('error', function(e) {
    console.error('JavaScript error:', e.error);
    // You can add error reporting here
});

// ===== Accessibility Enhancements =====
function initializeAccessibility() {
    // Add keyboard navigation for mobile menu
    const navToggle = document.querySelector('.nav-toggle');
    if (navToggle) {
        navToggle.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    }
    
    // Add focus indicators for better keyboard navigation
    const focusableElements = document.querySelectorAll('a, button, input, textarea, [tabindex]');
    focusableElements.forEach(element => {
        element.addEventListener('focus', function() {
            this.style.outline = '2px solid #0057FF';
            this.style.outlineOffset = '2px';
        });
        
        element.addEventListener('blur', function() {
            this.style.outline = '';
            this.style.outlineOffset = '';
        });
    });
}

// ===== Animation Styles for Notifications =====
const animationStyles = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;

// Inject animation styles
if (!document.getElementById('notification-styles')) {
    const styleElement = document.createElement('style');
    styleElement.id = 'notification-styles';
    styleElement.textContent = animationStyles;
    document.head.appendChild(styleElement);
}

// ===== Dark Mode Functionality =====
function initializeDarkMode() {
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const body = document.body;
    
    // Check for saved theme preference or default to light mode
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    let currentTheme = savedTheme;
    if (!currentTheme && CONFIG?.THEME?.AUTO_DETECT_SYSTEM) {
        currentTheme = systemPrefersDark ? 'dark' : 'light';
    }
    if (!currentTheme) {
        currentTheme = CONFIG?.THEME?.DEFAULT || 'light';
    }
    
    // Apply theme
    applyTheme(currentTheme);
    
    // Theme toggle event listener
    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            const newTheme = body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            applyTheme(newTheme);
            localStorage.setItem('theme', newTheme);
        });
    }
    
    // Listen for system theme changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function(e) {
        if (CONFIG?.THEME?.AUTO_DETECT_SYSTEM && !localStorage.getItem('theme')) {
            applyTheme(e.matches ? 'dark' : 'light');
        }
    });
}

function applyTheme(theme) {
    const body = document.body;
    const themeIcon = document.getElementById('theme-icon');
    
    body.setAttribute('data-theme', theme);
    
    if (themeIcon) {
        if (theme === 'dark') {
            themeIcon.className = 'fas fa-sun';
        } else {
            themeIcon.className = 'fas fa-moon';
        }
    }
    
    // Update navbar scroll effect for dark mode
    updateNavbarScrollEffect(theme);
}

function updateNavbarScrollEffect(theme) {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    
    const scrollHandler = function() {
        if (window.scrollY > 50) {
            if (theme === 'dark') {
                navbar.style.background = 'rgba(31, 31, 31, 0.98)';
                navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.4)';
            } else {
                navbar.style.background = 'rgba(255, 255, 255, 0.98)';
                navbar.style.boxShadow = '0 4px 20px rgba(0, 87, 255, 0.15)';
            }
        } else {
            if (theme === 'dark') {
                navbar.style.background = 'rgba(31, 31, 31, 0.95)';
                navbar.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.3)';
            } else {
                navbar.style.background = 'rgba(255, 255, 255, 0.95)';
                navbar.style.boxShadow = '0 4px 6px rgba(0, 87, 255, 0.1)';
            }
        }
    };
    
    // Remove existing scroll listeners and add new one
    window.removeEventListener('scroll', window.navbarScrollHandler);
    window.navbarScrollHandler = scrollHandler;
    window.addEventListener('scroll', scrollHandler);
}

// Initialize accessibility when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeAccessibility);