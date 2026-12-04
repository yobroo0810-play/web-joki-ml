/* ============================================================
   KONFIGURASI — GANTI DENGAN DATA KAMU
   ============================================================ */
const CONFIG = {
  email    : "EMAIL_ANDA@gmail.com",       // ← ganti dengan email kamu
  waNumber : "6281234567890",              // ← ganti no WA (format 62xxx)
  emailSubject: "ORDER JOKI MLBB — "
};

/* ============================================================
   1. PAGE TRANSITION (SMOOTH)
   ============================================================ */
const topLoader = document.getElementById('topLoader');

function setupPageTransitions(){
  document.querySelectorAll('a[href]').forEach(link => {
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#')) return;
    if (href.startsWith('mailto:') || href.startsWith('tel:')) return;
    if (href.startsWith('http') && !href.includes(location.hostname)) return;
    if (link.target === '_blank') return;
    if (link.hasAttribute('download')) return;
    if (link.closest('[data-no-transition]')) return;
    if (!href.endsWith('.html') && !href.endsWith('/')) return;

    link.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      document.body.classList.add('page-exit');
      if (topLoader) topLoader.classList.add('active');
      setTimeout(() => { window.location.href = href; }, 300);
    });
  });
}

window.addEventListener('pageshow', (e) => {
  if (e.persisted) {
    document.body.classList.remove('page-exit');
    if (topLoader) topLoader.classList.remove('active');
  }
});

window.addEventListener('load', () => {
  if (topLoader) topLoader.classList.remove('active');
});

/* ============================================================
   2. NAVBAR
   ============================================================ */
const header = document.getElementById('header');
const toTop  = document.getElementById('toTop');

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (header) header.classList.toggle('scrolled', y > 30);
  if (toTop) toTop.classList.toggle('show', y > 500);
});

if (toTop) {
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');

if (burger && navLinks) {
  burger.addEventListener('click', () => {
    burger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });
}

function setActiveNav(){
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    a.classList.toggle('active', href === path);
  });
}

/* ============================================================
   3. REVEAL ON SCROLL
   ============================================================ */
const io = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('in'), i * 70);
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

function observeReveals(){
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}

/* ============================================================
   4. COUNTER ANIMATION
   ============================================================ */
function animateCounters(){
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseFloat(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const prefix = el.dataset.prefix || '';
    const duration = 1600;
    const startTime = performance.now();
    const isFloat = target % 1 !== 0;

    function update(now){
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      el.textContent = prefix + (isFloat ? current.toFixed(1) : Math.round(current).toLocaleString('id-ID')) + suffix;
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  });
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      animateCounters();
      counterObserver.disconnect();
    }
  });
}, { threshold: 0.4 });

/* ============================================================
   5. TOAST
   ============================================================ */
function showToast(message, type = 'success'){
  const wrap = document.querySelector('.toast-wrap') || (() => {
    const w = document.createElement('div');
    w.className = 'toast-wrap';
    document.body.appendChild(w);
    return w;
  })();

  const icon = type === 'error' ? '⚠️' : '✅';
  const toast = document.createElement('div');
  toast.className = 'toast' + (type === 'error' ? ' error' : '');
  toast.innerHTML = `<span>${icon}</span><span>${message}</span>`;
  wrap.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
}

/* ============================================================
   6. FILTER TABS
   ============================================================ */
function setupFilters(){
  const tabs = document.querySelectorAll('.filter-tab');
  if (!tabs.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const cat = tab.dataset.filter;

      document.querySelectorAll('.cards .card').forEach(card => {
        if (cat === 'all' || card.dataset.cat === cat) {
          card.classList.remove('hidden');
          card.style.animation = 'none';
          void card.offsetHeight;
          card.style.animation = 'pageEnter .4s ease-out both';
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
}

/* ============================================================
   7. FAQ SEARCH
   ============================================================ */
function setupFaqSearch(){
  const searchInput = document.getElementById('faqSearch');
  if (!searchInput) return;

  const items = [...document.querySelectorAll('.faq-item')];
  const empty = document.querySelector('.search-empty');

  searchInput.addEventListener('input', () => {
    const q = searchInput.value.toLowerCase().trim();
    let visible = 0;

    items.forEach(item => {
      const text = item.textContent.toLowerCase();
      const match = !q || text.includes(q);
      item.style.display = match ? '' : 'none';
      if (match) visible++;
    });

    if (empty) empty.classList.toggle('show', visible === 0);
  });
}

/* ============================================================
   8. COPY BUTTONS
   ============================================================ */
function setupCopyButtons(){
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
      const text = btn.dataset.copy || btn.previousElementSibling?.textContent?.trim();
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        const original = btn.textContent;
        btn.textContent = '✓';
        showToast('Tersalin!', 'success');
        setTimeout(() => { btn.textContent = original; }, 1400);
      } catch {
        showToast('Gagal menyalin', 'error');
      }
    });
  });
}

/* ============================================================
   9. FORM ORDER
   ============================================================ */
function setupOrderForm(){
  const form = document.getElementById('orderForm');
  if (!form) return;

  const paketSelect = document.getElementById('paket');
  const namaInput   = document.getElementById('nama');
  const hpInput     = document.getElementById('hp');
  const emailInput  = document.getElementById('email');
  const rankAwal    = document.getElementById('rankAwal');
  const rankTarget  = document.getElementById('rankTarget');
  const catatan     = document.getElementById('catatan');

  function buildMessage(){
    return [
      "Halo Admin MLBB Joki Pro! 👋",
      "",
      "Saya ingin order jasa joki dengan detail berikut:",
      "",
      "━━━━━━━━━━━━━━━━━━━━",
      "📋 DETAIL PESANAN",
      "━━━━━━━━━━━━━━━━━━━━",
      "Nama          : " + (namaInput.value.trim()   || "-"),
      "No. HP / WA   : " + (hpInput.value.trim()     || "-"),
      "Email         : " + (emailInput.value.trim()  || "-"),
      "Paket         : " + (paketSelect.value        || "-"),
      "Rank Awal     : " + (rankAwal.value.trim()    || "-"),
      "Rank Target   : " + (rankTarget.value.trim()  || "-"),
      "Catatan       : " + (catatan.value.trim()     || "-"),
      "━━━━━━━━━━━━━━━━━━━━",
      "",
      "Mohon info selanjutnya ya. Terima kasih! 🙏"
    ].join("\n");
  }

  function validate(){
    const required = [
      { el: namaInput,   label: 'Nama Lengkap' },
      { el: hpInput,     label: 'No. HP / WhatsApp' },
      { el: emailInput,  label: 'Email' },
      { el: paketSelect, label: 'Paket Joki' }
    ];
    for (const f of required) {
      if (!f.el.value.trim()) {
        showToast('Mohon lengkapi: ' + f.label, 'error');
        f.el.focus();
        f.el.style.borderColor = '#ef4444';
        setTimeout(() => { f.el.style.borderColor = ''; }, 2200);
        return false;
      }
    }
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!re.test(emailInput.value.trim())) {
      showToast('Format email tidak valid', 'error');
      emailInput.focus();
      return false;
    }
    return true;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validate()) return;

    const subject = encodeURIComponent(
      CONFIG.emailSubject + paketSelect.value + " — " + namaInput.value.trim()
    );
    const body = encodeURIComponent(buildMessage());
    const mailto = `mailto:${CONFIG.email}?subject=${subject}&body=${body}`;
    showToast('Membuka aplikasi email...', 'success');
    window.location.href = mailto;
  });

  const waBtn = document.getElementById('waBtn');
  if (waBtn) {
    waBtn.addEventListener('click', () => {
      if (!validate()) return;
      const text = encodeURIComponent(buildMessage());
      showToast('Membuka WhatsApp...', 'success');
      window.open(`https://wa.me/${CONFIG.waNumber}?text=${text}`, '_blank');
    });
  }
}

/* ============================================================
   10. ORDER BTN (redirect ke kontak dengan paket)
   ============================================================ */
function setupOrderBtns(){
  document.querySelectorAll('.order-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const paket = btn.dataset.paket;
      const paketValue = encodeURIComponent(paket);
      document.body.classList.add('page-exit');
      if (topLoader) topLoader.classList.add('active');
      setTimeout(() => {
        window.location.href = 'kontak.html?paket=' + paketValue;
      }, 300);
    });
  });
}

/* ============================================================
   11. AUTO-FILL PAKET DARI URL
   ============================================================ */
function autoFillPaket(){
  const params = new URLSearchParams(window.location.search);
  const paket = params.get('paket');
  if (!paket) return;

  const select = document.getElementById('paket');
  if (!select) return;

  const decoded = decodeURIComponent(paket);
  [...select.options].forEach(opt => {
    if (opt.value === decoded || opt.text === decoded) {
      select.value = opt.value;
    }
  });

  setTimeout(() => {
    document.getElementById('orderForm')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    document.getElementById('nama')?.focus({ preventScroll: true });
  }, 400);
}

/* ============================================================
   12. TAHUN FOOTER
   ============================================================ */
function setYear(){
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
}

/* ============================================================
   13. BACKGROUND MUSIC PLAYER
   ============================================================ */
const MUSIC = {
  src       : "ml-theme.mp3",
  fallback  : "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  volume    : 0.35,
  storageKey: "mlbb_music_on",
  interacted: false
};

function setupMusic(){
  const audio = new Audio();
  audio.loop     = true;
  audio.volume   = MUSIC.volume;
  audio.preload  = 'auto';
  audio.src      = MUSIC.src;

  let usedFallback = false;
  audio.addEventListener('error', function onErr(){
    if (usedFallback) return;
    usedFallback = true;
    audio.removeEventListener('error', onErr);
    audio.src = MUSIC.fallback;
    audio.load();
    if (localStorage.getItem(MUSIC.storageKey) === 'true' && MUSIC.interacted) {
      audio.play().catch(()=>{});
    }
  });

  const btn = document.createElement('button');
  btn.id = 'musicBtn';
  btn.className = 'music-btn';
  btn.setAttribute('aria-label', 'Toggle musik');
  btn.setAttribute('aria-pressed', 'false');
  btn.title = 'Nyalakan musik';
  btn.innerHTML = `
    <div class="equalizer"><span></span><span></span><span></span><span></span></div>
    <div class="music-note">♪</div>
  `;
  document.body.appendChild(btn);

  const hint = document.createElement('div');
  hint.id = 'musicHint';
  hint.className = 'music-hint';
  hint.textContent = '🎵 Klik untuk menyalakan musik';
  document.body.appendChild(hint);

  function updateUI(playing){
    btn.classList.toggle('playing', playing);
    btn.title = playing ? 'Matikan musik' : 'Nyalakan musik';
    btn.setAttribute('aria-pressed', playing);
  }

  function playMusic(){
    audio.play().then(() => {
      updateUI(true);
      localStorage.setItem(MUSIC.storageKey, 'true');
      hint.classList.remove('show');
    }).catch(() => {
      updateUI(false);
      hint.classList.add('show');
      setTimeout(() => hint.classList.remove('show'), 4500);
    });
  }

  function pauseMusic(){
    audio.pause();
    updateUI(false);
    localStorage.setItem(MUSIC.storageKey, 'false');
  }

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (audio.paused) playMusic();
    else pauseMusic();
  });

  function tryAutoplay(){
    if (MUSIC.interacted) return;
    MUSIC.interacted = true;

    document.removeEventListener('click',      tryAutoplay);
    document.removeEventListener('touchstart', tryAutoplay);
    document.removeEventListener('keydown',    tryAutoplay);
    hint.classList.remove('show');

    if (localStorage.getItem(MUSIC.storageKey) === 'true' && audio.paused) {
      playMusic();
    }
  }
  document.addEventListener('click',      tryAutoplay);
  document.addEventListener('touchstart', tryAutoplay, { passive: true });
  document.addEventListener('keydown',    tryAutoplay);

  const savedState = localStorage.getItem(MUSIC.storageKey);
  if (!savedState) {
    setTimeout(() => {
      if (audio.paused) {
        hint.classList.add('show');
        setTimeout(() => hint.classList.remove('show'), 5500);
      }
    }, 1500);
  } else if (savedState === 'true') {
    setTimeout(() => {
      if (audio.paused) hint.classList.add('show');
    }, 1200);
  }

  updateUI(false);
}

/* ============================================================
   14. INIT
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  setupPageTransitions();
  setActiveNav();
  observeReveals();
  setupFilters();
  setupFaqSearch();
  setupCopyButtons();
  setupOrderForm();
  setupOrderBtns();
  autoFillPaket();
  setYear();
  setupMusic();

  const counterEl = document.querySelector('[data-count]');
  if (counterEl) counterObserver.observe(counterEl);
});