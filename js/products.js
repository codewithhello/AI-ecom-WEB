/* ============================================
   NEXURA — Products Rendering, Filters & Sort
   ============================================ */

/* ── State ── */
let currentCategory = 'All';
let currentSearch = '';
let currentSort = 'popularity';
let currentMaxPrice = 1500;

/* ── Render a single product card ── */
function createProductCard(product) {
  return `
    <div class="product-card reveal" onclick="openModal(${product.id})">
      <div class="product-card-image">
        <div class="product-emoji">${product.emoji}</div>
        ${product.isNew ? '<span class="product-badge">New</span>' : ''}
        <div class="product-card-actions">
          <button class="btn-icon" onclick="event.stopPropagation(); addToWishlist(${product.id})" aria-label="Add to wishlist">♡</button>
          <button class="btn-icon" onclick="event.stopPropagation(); openModal(${product.id})" aria-label="Quick view">👁</button>
        </div>
      </div>
      <div class="product-card-body">
        <div class="product-card-category">${product.category}</div>
        <div class="product-card-name">${product.name}</div>
        <div class="product-card-rating">
          ${renderStars(product.rating)}
          <span>(${product.reviews})</span>
        </div>
      </div>
      <div class="product-card-footer">
        <div class="product-card-price"><span class="currency">$</span>${product.price}</div>
        <button class="btn btn-primary btn-sm" onclick="event.stopPropagation(); addToCart(${product.id})">Add to Cart</button>
      </div>
    </div>
  `;
}

/* ── Filter & sort products ── */
function getFilteredProducts() {
  return products
    .filter(p => currentCategory === 'All' || p.category === currentCategory)
    .filter(p => p.name.toLowerCase().includes(currentSearch.toLowerCase()))
    .filter(p => p.price <= currentMaxPrice)
    .sort((a, b) => {
      switch (currentSort) {
        case 'price-asc': return a.price - b.price;
        case 'price-desc': return b.price - a.price;
        case 'popularity': return b.popularity - a.popularity;
        case 'new': return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
        case 'rating': return b.rating - a.rating;
        default: return 0;
      }
    });
}

/* ── Render products grid ── */
function renderProducts(containerId = 'products-grid') {
  const container = document.getElementById(containerId);
  if (!container) return;

  const filtered = getFilteredProducts();

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="no-results" style="grid-column: 1 / -1;">
        <div class="no-icon">🔍</div>
        <h3>No products found</h3>
        <p>Try adjusting your filters or search term.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(p => createProductCard(p)).join('');

  /* Re-trigger scroll reveal for new cards */
  setupScrollReveal();
}

/* ── Render featured products (home page) ── */
function renderFeaturedProducts() {
  const container = document.getElementById('featured-grid');
  if (!container) return;

  const featured = products
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, 6);

  container.innerHTML = featured.map(p => createProductCard(p)).join('');
  setupScrollReveal();
}

/* ── Render categories (home page) ── */
function renderCategories() {
  const container = document.getElementById('categories-grid');
  if (!container) return;

  container.innerHTML = categories.map(cat => `
    <a href="products.html?category=${cat.name}" class="category-card reveal">
      <div class="cat-icon">${cat.icon}</div>
      <div class="cat-name">${cat.name}</div>
    </a>
  `).join('');

  setupScrollReveal();
}

/* ── Setup filters (products page) ── */
function setupFilters() {
  /* Category buttons */
  const categoryBtns = document.querySelectorAll('.filter-btn[data-category]');
  categoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      categoryBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentCategory = btn.dataset.category;
      renderProducts();
    });
  });

  /* Search box */
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    let debounceTimer;
    searchInput.addEventListener('input', () => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        currentSearch = searchInput.value;
        renderProducts();
      }, 300);
    });
  }

  /* Sort select */
  const sortSelect = document.getElementById('sort-select');
  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      currentSort = sortSelect.value;
      renderProducts();
    });
  }

  /* Price range */
  const priceRange = document.getElementById('price-range');
  const priceLabel = document.getElementById('price-label');
  if (priceRange) {
    priceRange.addEventListener('input', () => {
      currentMaxPrice = parseInt(priceRange.value);
      if (priceLabel) priceLabel.textContent = `$${currentMaxPrice}`;
      renderProducts();
    });
  }

  /* Check URL for category pre-filter */
  const params = new URLSearchParams(window.location.search);
  const urlCat = params.get('category');
  if (urlCat) {
    currentCategory = urlCat;
    categoryBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.category === urlCat);
    });
  }
}

/* ── Wishlist (simple toast) ── */
function addToWishlist(productId) {
  const product = products.find(p => p.id === productId);
  if (product) showToast(`${product.name} added to wishlist ♡`, 'success');
}

/* ── Scroll Reveal (Intersection Observer) ── */
function setupScrollReveal() {
  const reveals = document.querySelectorAll('.reveal:not(.visible), .reveal-left:not(.visible), .reveal-right:not(.visible), .reveal-scale:not(.visible)');
  
  if (!reveals.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  reveals.forEach(el => observer.observe(el));
}
