/* ============================================
   NEXURA — Quick Preview Modal
   ============================================ */

function setupModal() {
  /* Create modal overlay if not present */
  if (document.querySelector('.modal-overlay')) return;

  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.id = 'product-modal';
  overlay.innerHTML = `
    <button class="modal-close" id="modal-close" aria-label="Close modal">✕</button>
    <div class="modal-content">
      <div class="modal-image" id="modal-image"></div>
      <div class="modal-body">
        <div class="modal-category" id="modal-category"></div>
        <h2 class="modal-title" id="modal-title"></h2>
        <div class="modal-rating" id="modal-rating"></div>
        <p class="modal-description" id="modal-description"></p>
        <div class="modal-footer">
          <div class="modal-price" id="modal-price"></div>
          <button class="btn btn-primary" id="modal-add-cart">Add to Cart</button>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);

  /* Close handlers */
  document.getElementById('modal-close').addEventListener('click', closeModal);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
}

function openModal(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  document.getElementById('modal-image').textContent = product.emoji;
  document.getElementById('modal-category').textContent = product.category;
  document.getElementById('modal-title').textContent = product.name;
  document.getElementById('modal-rating').innerHTML = renderStars(product.rating) + ` <span style="color:var(--text-tertiary);font-size:var(--fs-sm)">(${product.reviews} reviews)</span>`;
  document.getElementById('modal-description').textContent = product.description;
  document.getElementById('modal-price').textContent = `$${product.price}`;

  const addBtn = document.getElementById('modal-add-cart');
  addBtn.onclick = () => {
    addToCart(productId);
    closeModal();
  };

  document.getElementById('product-modal').classList.add('show');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const modal = document.getElementById('product-modal');
  if (modal) {
    modal.classList.remove('show');
    document.body.style.overflow = '';
  }
}

function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
}
