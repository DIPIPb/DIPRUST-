// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const siteNav = document.querySelector('header nav');

if (navToggle && siteNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('open');
    if (isOpen) {
      siteNav.style.cssText = `
        display:flex; position:absolute; top:70px; left:20px; right:20px;
        flex-direction:column; gap:0; background:#0d0e0e; border:1px solid rgba(255,255,255,.09);
        border-radius:12px; padding:8px; z-index:60;
      `;
      siteNav.querySelectorAll('a').forEach(a => a.style.padding = '14px 12px');
    } else {
      siteNav.removeAttribute('style');
    }
  });

  siteNav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      siteNav.classList.remove('open');
      siteNav.removeAttribute('style');
    });
  });
}

// Small organic wobble on the online counter so the page feels alive
const onlineEl = document.getElementById('onlineCount');
if (onlineEl) {
  const base = parseInt(onlineEl.textContent, 10) || 200;
  setInterval(() => {
    const delta = Math.floor(Math.random() * 7) - 3;
    onlineEl.textContent = Math.max(base - 15, base + delta);
  }, 4000);
}

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('header nav a');

function onScroll() {
  const pos = window.scrollY + 140;
  sections.forEach(sec => {
    const top = sec.offsetTop;
    const bottom = top + sec.offsetHeight;
    const link = document.querySelector(`header nav a[href="#${sec.id}"]`);
    if (!link) return;
    if (pos >= top && pos < bottom) {
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    }
  });
}
window.addEventListener('scroll', onScroll, { passive: true });

// Download modal
const downloadModal = document.getElementById('downloadModal');
const modalClose = document.getElementById('modalClose');
const downloadTriggers = document.querySelectorAll('.js-download-trigger');

function openDownloadModal(e) {
  e.preventDefault();
  downloadModal.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeDownloadModal() {
  downloadModal.classList.remove('open');
  document.body.style.overflow = '';
}

downloadTriggers.forEach(btn => btn.addEventListener('click', openDownloadModal));
if (modalClose) modalClose.addEventListener('click', closeDownloadModal);
if (downloadModal) {
  downloadModal.addEventListener('click', (e) => {
    if (e.target === downloadModal) closeDownloadModal();
  });
}
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && downloadModal && downloadModal.classList.contains('open')) {
    closeDownloadModal();
  }
});
