// ===================================
// DOM ELEMENTS
// ===================================
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');
const ctaButton = document.getElementById('ctaButton');
const logoImg = document.querySelector('.logo-img');
const logoText = document.querySelector('.logo-text');
const phoneImage = document.querySelector('.phone-image');
const phoneFallback = document.querySelector('.phone-mockup-fallback');

// ===================================
// MOBILE MENU TOGGLE
// ===================================
function toggleMobileMenu() {
    navLinks.classList.toggle('active');
    
    // Update menu button icon
    const icon = mobileMenuBtn.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('bi-list');
        icon.classList.add('bi-x-lg');
    } else {
        icon.classList.remove('bi-x-lg');
        icon.classList.add('bi-list');
    }
}

mobileMenuBtn.addEventListener('click', toggleMobileMenu);

// Close mobile menu when clicking a link
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 968) {
            navLinks.classList.remove('active');
            const icon = mobileMenuBtn.querySelector('i');
            icon.classList.remove('bi-x-lg');
            icon.classList.add('bi-list');
        }
    });
});

// ===================================
// PAGE NAVIGATION
// ===================================
function initPageNavigation() {
    const allNavLinks = document.querySelectorAll('nav a[data-page]');

    // Every switchable block
    const homeSections = [
        document.querySelector('.hero-section'),
        document.querySelector('.services-section'),
        document.querySelector('.consultation-section'),
        document.querySelector('.safipay-section'),
        document.querySelector('.mission-section')
    ];
    const aboutPage   = document.getElementById('about-page');
    const contactPage = document.getElementById('contact-page');
    const footer      = document.querySelector('footer');

    // ALL toggleable elements in one flat list
    const everything = [...homeSections, aboutPage, contactPage];

    function showPage(pageName) {
        // Hide everything first
        everything.forEach(el => { if (el) el.style.display = 'none'; });

        // Show the right set
        if (pageName === 'home') {
            homeSections.forEach(el => { if (el) el.style.display = 'block'; });
            // hero is a <main>, keep it flex
            const hero = document.querySelector('.hero-section');
            if (hero) hero.style.display = 'flex';
        } else if (pageName === 'about') {
            if (aboutPage) aboutPage.style.display = 'block';
        } else if (pageName === 'contact') {
            if (contactPage) contactPage.style.display = 'block';
        }
        // privacy / terms — show nothing for now (can add pages later)

        // Footer always visible
        if (footer) footer.style.display = 'block';

        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    allNavLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.getAttribute('data-page');
            showPage(page);
            allNavLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            // Close mobile menu
            const mobileNav = document.getElementById('navLinks');
            if (mobileNav && window.innerWidth <= 968) {
                mobileNav.classList.remove('active');
                const icon = document.getElementById('mobileMenuBtn')?.querySelector('i');
                if (icon) { icon.classList.remove('bi-x-lg'); icon.classList.add('bi-list'); }
            }
        });
    });

    // CTA button → contact page
    const ctaBtn = document.getElementById('ctaButton');
    if (ctaBtn) {
        ctaBtn.addEventListener('click', (e) => {
            e.preventDefault();
            showPage('contact');
            allNavLinks.forEach(l => {
                l.classList.remove('active');
                if (l.getAttribute('data-page') === 'contact') l.classList.add('active');
            });
        });
    }
}

// ===================================
// ACTIVE NAV LINK HANDLING
// ===================================
function setActiveNavLink() {
    // default — home is active on load
    const homeLink = document.querySelector('nav a[data-page="home"]');
    if (homeLink) homeLink.classList.add('active');
}

// Remove duplicate click handler block below (handled inside initPageNavigation)

// ===================================
// IMAGE FALLBACK HANDLING
// ===================================
function handleImageError() {
    // Logo fallback
    if (logoImg) {
        logoImg.addEventListener('error', function() {
            this.style.display = 'none';
            if (logoText) {
                logoText.style.display = 'block';
            }
        });
        
        // Check if logo loaded successfully
        if (logoImg.complete && logoImg.naturalWidth === 0) {
            logoImg.style.display = 'none';
            if (logoText) {
                logoText.style.display = 'block';
            }
        }
    }
    
    // Phone mockup fallback
    if (phoneImage) {
        phoneImage.addEventListener('error', function() {
            this.style.display = 'none';
            if (phoneFallback) {
                phoneFallback.style.display = 'flex';
            }
        });
        
        // Check if phone image loaded successfully
        if (phoneImage.complete && phoneImage.naturalWidth === 0) {
            phoneImage.style.display = 'none';
            if (phoneFallback) {
                phoneFallback.style.display = 'flex';
            }
        }
    }
}

// ===================================
// PARALLAX MOUSE EFFECT
// ===================================
function initParallaxEffect() {
    const phoneContainer = document.querySelector('.phone-container');
    
    if (phoneContainer && window.innerWidth > 968) {
        document.addEventListener('mousemove', (e) => {
            const { clientX, clientY } = e;
            const { innerWidth, innerHeight } = window;
            
            const moveX = (clientX - innerWidth / 2) / 80;
            const moveY = (clientY - innerHeight / 2) / 80;
            
            const phone = phoneImage || phoneFallback;
            if (phone) {
                phone.style.transform = `translate(${moveX}px, ${moveY}px) rotateY(${moveX * 0.5}deg) rotateX(${-moveY * 0.5}deg)`;
            }
        });
    }
}

// ===================================
// SMOOTH SCROLL FOR CTA BUTTON (handled inside initPageNavigation)
// ===================================
function initCTAScroll() { /* handled in initPageNavigation */ }

// ===================================
// SCROLL ANIMATION
// ===================================
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements with animation class
    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });
}

// ===================================
// WINDOW RESIZE HANDLER
// ===================================
function handleResize() {
    if (window.innerWidth > 968) {
        navLinks.classList.remove('active');
        const icon = mobileMenuBtn.querySelector('i');
        if (icon) {
            icon.classList.remove('bi-x-lg');
            icon.classList.add('bi-list');
        }
    }
}

// ===================================
// FORM SUBMISSION
// ===================================
function initFormHandler() {
    const submitBtn = document.getElementById('contactSubmitBtn');
    const formSuccess = document.getElementById('formSuccess');

    if (submitBtn) {
        submitBtn.addEventListener('click', function() {
            const name    = document.getElementById('contact-name')?.value.trim();
            const email   = document.getElementById('contact-email')?.value.trim();
            const subject = document.getElementById('contact-subject')?.value.trim();
            const message = document.getElementById('contact-message')?.value.trim();

            if (!name || !email || !message) {
                alert('Please fill in your name, email, and message before sending.');
                return;
            }

            console.log('Form submitted:', { name, email, subject, message });

            // Clear fields
            ['contact-name','contact-email','contact-subject','contact-message'].forEach(id => {
                const el = document.getElementById(id);
                if (el) el.value = '';
            });

            // Show success message
            if (formSuccess) {
                formSuccess.style.display = 'flex';
                setTimeout(() => { formSuccess.style.display = 'none'; }, 5000);
            }
        });
    }
}

// ===================================
// KEYBOARD NAVIGATION
// ===================================
function initKeyboardNav() {
    document.addEventListener('keydown', (e) => {
        // Close mobile menu on Escape key
        if (e.key === 'Escape' && navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            const icon = mobileMenuBtn.querySelector('i');
            icon.classList.remove('bi-x-lg');
            icon.classList.add('bi-list');
            mobileMenuBtn.focus();
        }
    });
}

// ===================================
// PERFORMANCE OPTIMIZATION
// ===================================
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

// ===================================
// INITIALIZATION
// ===================================
function init() {
    // Page navigation
    initPageNavigation();
    
    // Form handler
    initFormHandler();
    
    // Image error handling
    handleImageError();
    
    // Parallax effect
    initParallaxEffect();
    
    // CTA button functionality
    initCTAScroll();
    
    // Scroll animations
    initScrollAnimations();
    
    // Keyboard navigation
    initKeyboardNav();
    
    // Set initial active nav link
    setActiveNavLink();
    
    console.log('Nasteha Enterprises Limited - Website Initialized');
}

// ===================================
// EVENT LISTENERS
// ===================================
window.addEventListener('resize', debounce(handleResize, 250));

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!navLinks.contains(e.target) && 
        !mobileMenuBtn.contains(e.target) && 
        navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
        const icon = mobileMenuBtn.querySelector('i');
        icon.classList.remove('bi-x-lg');
        icon.classList.add('bi-list');
    }
});

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', init);

// Handle hash changes
window.addEventListener('hashchange', setActiveNavLink);