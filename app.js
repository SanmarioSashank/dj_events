// ===================================
// STATE MANAGEMENT (Redux-like pattern)
// ===================================
const store = {
    state: {
        theme: localStorage.getItem('theme') || 'dark',
        user: null,
        products: [],
        cart: [],
        loading: false
    },

    listeners: [],

    getState() {
        return this.state;
    },

    setState(updates) {
        this.state = { ...this.state, ...updates };
        this.listeners.forEach(listener => listener(this.state));
    },

    subscribe(listener) {
        this.listeners.push(listener);
        return () => {
            this.listeners = this.listeners.filter(l => l !== listener);
        };
    }
};



// ===================================
// PRODUCTS SLICE
// ===================================
const productsSlice = {
    products: [
        {
            id: 1,
            name: 'Pop Corn',
            category: 'popular',
            description: 'Freshly popped, crunchy kernels served in festive buckets, perfect for adding a fun theater-style atmosphere to your event',
            image: 'assets/popcorn.jpg',
            popular: true
        },
        {
            id: 2,
            name: 'Cotton Candy',
            category: 'popular',
            description: 'Enchanting swirls of fluffy cotton candy spun fresh on-site, made with no artificial colours added',
            image: 'assets/cotton-candy.jpg',
            popular: true
        },
        {
            id: 3,
            name: 'Sweet Beeda',
            category: 'traditional',
            description: 'Authentic traditional betel leaf preparations with premium sweet ingredients, offering a perfect cultural finish to your celebration',
            image: 'assets/sweet-beeda.jpg',
            traditional: true
        },
        {
            id: 4,
            name: 'Chocolate Fountain',
            category: 'premium',
            description: 'A luxurious cascading fountain of premium Belgian chocolate with fresh fruits and marshmallows for an elegant dipping experience',
            image: 'assets/chocolate-fountain.jpg',
            premium: true
        },
        {
            id: 5,
            name: 'Welcome Drink',
            category: 'popular',
            description: 'Refreshing and vibrant welcome beverages, including lemon, mint, & watermelon drinks, served chilled with fresh garnish',
            image: 'assets/welcome-drinks.jpg',
            popular: true
        },
        {
            id: 6,
            name: 'Ice Cream',
            category: 'popular',
            description: 'Delightful variety of premium ice cream flavors served with various toppings to bring joy and refreshment to your guests',
            image: 'assets/ice-cream.jpg',
            popular: true
        },
        {
            id: 7,
            name: 'Balloon',
            category: 'popular',
            description: 'Vibrant and festive balloon decorations including custom arches, bouquets, and centerpieces to transform your venue',
            image: 'assets/balloon.jpg',
            popular: true
        },
        {
            id: 8,
            name: 'Retro Bites',
            category: 'traditional',
            description: 'Nostalgic 90s candy shop experience featuring classic retro sweets, candy whistles, and vintage treats that take your guests back in time',
            image: 'assets/retro-bites.png',
            traditional: true
        },
        {
            id: 9,
            name: 'Chewy Candy',
            category: 'popular',
            description: 'A colorful and mouth-watering assortment of premium gummy bears, sour belts, and soft chewy candies loved by kids and adults alike',
            image: 'assets/chewy-candy.png',
            popular: true
        }
    ],

    fetchProducts: async () => {
        store.setState({ loading: true });

        try {
            // Simulate API call with caching
            const cached = sessionStorage.getItem('products');
            if (cached) {
                const products = JSON.parse(cached);
                store.setState({ products, loading: false });
                return products;
            }

            await new Promise(resolve => setTimeout(resolve, 800));

            const products = productsSlice.products;
            sessionStorage.setItem('products', JSON.stringify(products));

            store.setState({ products, loading: false });
            return products;
        } catch (error) {
            store.setState({ loading: false });
            showToast('Failed to load products', 'error');
            return [];
        }
    }
};

// ===================================
// UTILITY FUNCTIONS
// ===================================
function getCookie(name) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
}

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
// THEME MANAGEMENT
// ===================================
function initTheme() {
    const theme = store.getState().theme;
    document.documentElement.setAttribute('data-theme', theme);

    const themeToggle = document.querySelector('.theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
}

function toggleTheme() {
    const currentTheme = store.getState().theme;
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    store.setState({ theme: newTheme });

    showToast(`Switched to ${newTheme} mode`, 'success');
}

// ===================================
// NAVIGATION
// ===================================
function initNavigation() {
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', () => {
            const isExpanded = mobileToggle.getAttribute('aria-expanded') === 'true';
            mobileToggle.setAttribute('aria-expanded', !isExpanded);
            navLinks.classList.toggle('active');
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!mobileToggle.contains(e.target) && !navLinks.contains(e.target)) {
                mobileToggle.setAttribute('aria-expanded', 'false');
                navLinks.classList.remove('active');
            }
        });
    }

    // Highlight active page
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// ===================================
// MODAL MANAGEMENT
// ===================================
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';

        // Focus first input
        const firstInput = modal.querySelector('input');
        if (firstInput) {
            setTimeout(() => firstInput.focus(), 100);
        }

        // Trap focus
        trapFocus(modal);
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

function trapFocus(element) {
    const focusableElements = element.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstFocusable = focusableElements[0];
    const lastFocusable = focusableElements[focusableElements.length - 1];

    element.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            if (e.shiftKey) {
                if (document.activeElement === firstFocusable) {
                    lastFocusable.focus();
                    e.preventDefault();
                }
            } else {
                if (document.activeElement === lastFocusable) {
                    firstFocusable.focus();
                    e.preventDefault();
                }
            }
        }

        if (e.key === 'Escape') {
            closeModal(element.id);
        }
    });
}

function initModals() {
    // Close buttons
    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const modal = e.target.closest('.modal');
            if (modal) {
                closeModal(modal.id);
            }
        });
    });

    // Close on overlay click
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            const modal = e.target.closest('.modal');
            if (modal) {
                closeModal(modal.id);
            }
        });
    });
}

// ===================================
// FORM VALIDATION
// ===================================
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validateForm(form) {
    let isValid = true;
    const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');

    inputs.forEach(input => {
        const errorSpan = input.nextElementSibling;

        // Clear previous errors
        input.classList.remove('error');
        if (errorSpan && errorSpan.classList.contains('form-error')) {
            errorSpan.textContent = '';
        }

        // Validate
        if (!input.value.trim()) {
            isValid = false;
            input.classList.add('error');
            if (errorSpan) {
                errorSpan.textContent = 'This field is required';
            }
        } else if (input.type === 'email' && !validateEmail(input.value)) {
            isValid = false;
            input.classList.add('error');
            if (errorSpan) {
                errorSpan.textContent = 'Please enter a valid email address';
            }
        } else if (input.type === 'password' && input.value.length < 6) {
            isValid = false;
            input.classList.add('error');
            if (errorSpan) {
                errorSpan.textContent = 'Password must be at least 6 characters';
            }
        }
    });

    return isValid;
}

function initForms() {
    // Contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            if (!validateForm(contactForm)) {
                return;
            }

            const submitBtn = contactForm.querySelector('button[type="submit"]');
            submitBtn.classList.add('loading');

            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1500));

            submitBtn.classList.remove('loading');
            showToast('Message sent successfully! We\'ll get back to you soon.', 'success');
            contactForm.reset();
        });

        // Real-time validation
        contactForm.querySelectorAll('input, textarea').forEach(input => {
            input.addEventListener('blur', () => {
                validateForm(contactForm);
            });
        });
    }
}

// ===================================
// TOAST NOTIFICATIONS
// ===================================
function showToast(message, type = 'success') {
    const container = document.querySelector('.toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.setAttribute('role', 'alert');

    const icons = {
        success: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>',
        error: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>',
        warning: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>'
    };

    toast.innerHTML = `
        <div class="toast-icon">${icons[type] || icons.success}</div>
        <div class="toast-message">${message}</div>
        <button class="toast-close" aria-label="Close notification">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
        </button>
    `;

    const closeBtn = toast.querySelector('.toast-close');
    closeBtn.addEventListener('click', () => {
        toast.style.animation = 'slideOutRight 0.3s ease-out forwards';
        setTimeout(() => toast.remove(), 300);
    });

    container.appendChild(toast);

    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (toast.parentElement) {
            toast.style.animation = 'slideOutRight 0.3s ease-out forwards';
            setTimeout(() => toast.remove(), 300);
        }
    }, 5000);
}

// Add slideOutRight animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideOutRight {
        to {
            opacity: 0;
            transform: translateX(100%);
        }
    }
`;
document.head.appendChild(style);

// ===================================
// ONBOARDING TOOLTIP
// ===================================
function initOnboarding() {
    const tooltip = document.getElementById('onboardingTooltip');
    if (!tooltip) return;

    const hasSeenTooltip = localStorage.getItem('hasSeenOnboarding');

    if (!hasSeenTooltip && window.location.pathname.includes('index.html') || window.location.pathname === '/') {
        setTimeout(() => {
            tooltip.classList.add('active');
        }, 2000);

        const closeBtn = tooltip.querySelector('.tooltip-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                tooltip.classList.remove('active');
                localStorage.setItem('hasSeenOnboarding', 'true');
            });
        }
    }
}

// ===================================
// SCROLL ANIMATIONS
// ===================================
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.feature-card, .product-card').forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
}

// ===================================
// LOADING STATES
// ===================================
function showLoadingState(element) {
    if (!element) return;

    const skeleton = document.createElement('div');
    skeleton.className = 'skeleton';
    skeleton.innerHTML = '<div class="skeleton-loader"></div>';
    element.appendChild(skeleton);
}

function hideLoadingState(element) {
    if (!element) return;

    const skeleton = element.querySelector('.skeleton');
    if (skeleton) {
        skeleton.remove();
    }
}

// ===================================
// PREFETCH CRITICAL DATA
// ===================================
async function prefetchData() {
    // Prefetch products for products page
    if (window.location.pathname.includes('products.html')) {
        await productsSlice.fetchProducts();
    }
}

// ===================================
// PERFORMANCE MONITORING
// ===================================
function measureWebVitals() {
    if ('PerformanceObserver' in window) {
        // Largest Contentful Paint
        const lcpObserver = new PerformanceObserver((list) => {
            const entries = list.getEntries();
            const lastEntry = entries[entries.length - 1];
            console.log('LCP:', lastEntry.renderTime || lastEntry.loadTime);
        });
        lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });

        // First Input Delay
        const fidObserver = new PerformanceObserver((list) => {
            const entries = list.getEntries();
            entries.forEach(entry => {
                console.log('FID:', entry.processingStart - entry.startTime);
            });
        });
        fidObserver.observe({ entryTypes: ['first-input'] });

        // Cumulative Layout Shift
        let clsScore = 0;
        const clsObserver = new PerformanceObserver((list) => {
            for (const entry of list.getEntries()) {
                if (!entry.hadRecentInput) {
                    clsScore += entry.value;
                }
            }
            console.log('CLS:', clsScore);
        });
        clsObserver.observe({ entryTypes: ['layout-shift'] });
    }
}

// ===================================
// ACCESSIBILITY ENHANCEMENTS
// ===================================
function initAccessibility() {
    // Announce dynamic content changes
    const announcer = document.createElement('div');
    announcer.setAttribute('role', 'status');
    announcer.setAttribute('aria-live', 'polite');
    announcer.setAttribute('aria-atomic', 'true');
    announcer.className = 'sr-only';
    announcer.style.cssText = 'position:absolute;left:-10000px;width:1px;height:1px;overflow:hidden;';
    document.body.appendChild(announcer);

    window.announce = (message) => {
        announcer.textContent = message;
        setTimeout(() => {
            announcer.textContent = '';
        }, 1000);
    };

    // Skip to main content link
    const skipLink = document.createElement('a');
    skipLink.href = '#main-content';
    skipLink.textContent = 'Skip to main content';
    skipLink.className = 'skip-link';
    skipLink.style.cssText = 'position:absolute;top:-40px;left:0;background:rgb(240, 4, 4);color:white;padding:8px;z-index:1000;';
    skipLink.addEventListener('focus', () => {
        skipLink.style.top = '0';
    });
    skipLink.addEventListener('blur', () => {
        skipLink.style.top = '-40px';
    });
    document.body.insertBefore(skipLink, document.body.firstChild);
}

// ===================================
// INITIALIZATION
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    // Initialize all modules
    initTheme();
    initNavigation();
    initModals();
    initForms();
    initOnboarding();
    initScrollAnimations();
    initAccessibility();

    // Prefetch data
    prefetchData();

    // Measure performance (development only)
    if (window.location.hostname === 'localhost') {
        measureWebVitals();
    }

    // Subscribe to state changes
    store.subscribe((state) => {
        console.log('State updated:', state);
    });
});

// ===================================
// SERVICE WORKER (for caching)
// ===================================
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment to enable service worker
        // navigator.serviceWorker.register('/sw.js')
        //     .then(reg => console.log('Service Worker registered'))
        //     .catch(err => console.log('Service Worker registration failed'));
    });
}
