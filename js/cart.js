/* ============================================
   NEXURA — Cart System (localStorage CRUD)
   ============================================ */

const CART_KEY = 'nexura-cart';

/* ── Get cart from localStorage ── */
function getCart() {
  return JSON.parse(localStorage.getItem(CART_KEY) || '[]');
}

/* ── Save cart to localStorage ── */
function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
}

/* ── Add product to cart ── */
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const cart = getCart();
  const existing = cart.find(item => item.id === productId);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: productId, qty: 1 });
  }

  saveCart(cart);
  showToast(`${product.name} added to cart`, 'success');
  renderCartSidebar();
}

/* ── Remove from cart ── */
function removeFromCart(productId) {
  let cart = getCart();
  const product = products.find(p => p.id === productId);
  cart = cart.filter(item => item.id !== productId);
  saveCart(cart);
  if (product) showToast(`${product.name} removed`, 'info');
  renderCartSidebar();
  if (typeof renderCartPage === 'function') renderCartPage();
}

/* ── Update quantity ── */
function updateQuantity(productId, delta) {
  const cart = getCart();
  const item = cart.find(i => i.id === productId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(productId);
    return;
  }

  saveCart(cart);
  renderCartSidebar();
  if (typeof renderCartPage === 'function') renderCartPage();
}

/* ── Calculate total ── */
function getCartTotal() {
  const cart = getCart();
  return cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.id);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);
}

/* ── Cart sidebar toggle ── */
function toggleCartSidebar() {
  const sidebar = document.querySelector('.cart-sidebar');
  const overlay = document.querySelector('.cart-overlay');
  if (!sidebar) return;

  const isOpen = sidebar.classList.contains('open');

  if (isOpen) {
    sidebar.classList.remove('open');
    if (overlay) overlay.classList.remove('show');
    document.body.style.overflow = '';
  } else {
    renderCartSidebar();
    sidebar.classList.add('open');
    if (overlay) overlay.classList.add('show');
    document.body.style.overflow = 'hidden';
  }
}

/* ── Render cart sidebar items ── */
function renderCartSidebar() {
  const container = document.querySelector('.cart-sidebar-items');
  const totalEl = document.querySelector('.cart-sidebar-total');
  if (!container) return;

  const cart = getCart();

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-sidebar-empty">
        <div class="empty-icon">🛒</div>
        <p>Your cart is empty</p>
      </div>
    `;
    if (totalEl) totalEl.textContent = '$0';
    return;
  }

  container.innerHTML = cart.map(item => {
    const p = products.find(prod => prod.id === item.id);
    if (!p) return '';
    return `
      <div class="cart-item">
        <div class="cart-item-image">${p.emoji}</div>
        <div class="cart-item-info">
          <div class="cart-item-name">${p.name}</div>
          <div class="cart-item-price">$${p.price * item.qty}</div>
          <div class="cart-item-qty">
            <button onclick="updateQuantity(${p.id}, -1)" aria-label="Decrease quantity">−</button>
            <span>${item.qty}</span>
            <button onclick="updateQuantity(${p.id}, 1)" aria-label="Increase quantity">+</button>
          </div>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart(${p.id})" aria-label="Remove item">✕</button>
      </div>
    `;
  }).join('');

  if (totalEl) totalEl.textContent = `$${getCartTotal()}`;
}

/* ── Setup cart sidebar events ── */
function setupCartSidebar() {
  const cartBtn = document.querySelector('.cart-icon');
  const closeBtn = document.querySelector('.cart-sidebar-close');
  const overlay = document.querySelector('.cart-overlay');
  const checkoutBtn = document.querySelector('.cart-sidebar-checkout');

  if (cartBtn) cartBtn.addEventListener('click', toggleCartSidebar);
  if (closeBtn) closeBtn.addEventListener('click', toggleCartSidebar);
  if (overlay) overlay.addEventListener('click', toggleCartSidebar);
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      toggleCartSidebar();
      window.location.href = 'cart.html';
    });
  }
}
