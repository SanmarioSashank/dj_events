// ===================================
// PRODUCTS PAGE FUNCTIONALITY
// ===================================

let allProducts = [];
let filteredProducts = [];
let currentFilter = 'all';
let searchQuery = '';

// Initialize products page
document.addEventListener('DOMContentLoaded', () => {
    if (!window.location.pathname.includes('products.html')) return;

    initProductsPage();
});

async function initProductsPage() {
    // Load products
    await loadProducts();

    // Initialize filters
    initFilters();

    // Initialize search
    initSearch();

    // Render products
    renderProducts();
}

// Load products from store
async function loadProducts() {
    const products = await productsSlice.fetchProducts();
    allProducts = products.map(product => ({
        ...product,
        category: getCategoryFromProduct(product)
    }));
    filteredProducts = [...allProducts];
}

function getCategoryFromProduct(product) {
    if (product.popular) return 'popular';
    if (product.premium) return 'premium';
    if (product.traditional) return 'traditional';
    return 'all';
}

// Filter functionality
function initFilters() {
    const filterTabs = document.querySelectorAll('.filter-tab');

    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const filter = tab.dataset.filter;

            // Update active state
            filterTabs.forEach(t => {
                t.classList.remove('active');
                t.setAttribute('aria-selected', 'false');
            });
            tab.classList.add('active');
            tab.setAttribute('aria-selected', 'true');

            // Apply filter
            currentFilter = filter;
            applyFilters();

            // Announce to screen readers
            if (window.announce) {
                window.announce(`Showing ${filter} products`);
            }
        });
    });

    // Clear filters button
    const clearBtn = document.getElementById('clearFilters');
    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            currentFilter = 'all';
            searchQuery = '';
            document.getElementById('productSearch').value = '';

            filterTabs.forEach(t => t.classList.remove('active'));
            filterTabs[0].classList.add('active');

            applyFilters();
        });
    }
}

// Search functionality
function initSearch() {
    const searchInput = document.getElementById('productSearch');
    if (!searchInput) return;

    searchInput.addEventListener('input', debounce((e) => {
        searchQuery = e.target.value.toLowerCase().trim();
        applyFilters();

        if (window.announce) {
            window.announce(`${filteredProducts.length} products found`);
        }
    }, 300));
}

// Apply filters and search
function applyFilters() {
    filteredProducts = allProducts.filter(product => {
        // Filter by category
        const matchesFilter = currentFilter === 'all' || product.category === currentFilter;

        // Filter by search query
        const matchesSearch = !searchQuery ||
            product.name.toLowerCase().includes(searchQuery) ||
            product.description.toLowerCase().includes(searchQuery);

        return matchesFilter && matchesSearch;
    });

    renderProducts();
}

// Render products
function renderProducts() {
    const grid = document.getElementById('productsGrid');
    const emptyState = document.getElementById('emptyState');
    const productCards = document.querySelectorAll('.product-detailed-card');

    if (filteredProducts.length === 0) {
        // Show empty state
        if (grid) grid.style.display = 'none';
        if (emptyState) emptyState.style.display = 'block';
    } else {
        // Show products
        if (grid) grid.style.display = 'flex';
        if (emptyState) emptyState.style.display = 'none';

        // Show/hide product cards based on filter
        productCards.forEach(card => {
            const productId = parseInt(card.dataset.productId);
            const product = allProducts.find(p => p.id === productId);

            if (product && filteredProducts.includes(product)) {
                card.classList.remove('hidden');
                // Animate in
                card.style.animation = 'fadeInUp 0.4s ease-out forwards';
            } else {
                card.classList.add('hidden');
            }
        });
    }
}

// Lazy load images
function initLazyLoading() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
}

// Prefetch product images
function prefetchImages() {
    const images = [
        'assets/popcorn.jpg',
        'assets/cotton-candy.jpg',
        'assets/sweet-beeda.jpg',
        'assets/chocolate-fountain.jpg',
        'assets/welcome-drinks.jpg',
        'assets/ice-cream.jpg',
        'assets/balloon.jpg',
        'assets/retro-bites.png',
        'assets/chewy-candy.png'
    ];

    images.forEach(src => {
        const link = document.createElement('link');
        link.rel = 'prefetch';
        link.href = src;
        document.head.appendChild(link);
    });
}

// Initialize on page load
if (window.location.pathname.includes('products.html')) {
    prefetchImages();
}
