/* ============================================
   NEXURA — Theme Toggle (Dark/Light)
   ============================================ */

(function initTheme() {
  const saved = localStorage.getItem('nexura-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
})();

function setupThemeToggle() {
  const toggle = document.getElementById('theme-toggle');
  if (!toggle) return;

  function updateIcon() {
    const current = document.documentElement.getAttribute('data-theme');
    toggle.innerHTML = current === 'dark' ? '☀️' : '🌙';
    toggle.setAttribute('aria-label', `Switch to ${current === 'dark' ? 'light' : 'dark'} mode`);
  }

  toggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('nexura-theme', next);
    updateIcon();
  });

  updateIcon();
}
