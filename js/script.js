// =============================================
// Putra Kiray Teknik - Landing Page JavaScript
// =============================================

/* ---- Navbar Scroll Effect (throttled) ---- */
const navbar = document.getElementById('navbar');
let navTicking = false;
window.addEventListener('scroll', () => {
  if (navTicking) return;
  navTicking = true;
  requestAnimationFrame(() => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
    navTicking = false;
  });
}, { passive: true });

/* ---- Hamburger Menu ---- */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

function setMenu(open) {
  navLinks.classList.toggle('open', open);
  hamburger.classList.toggle('open', open);
  hamburger.setAttribute('aria-expanded', String(open));
  hamburger.setAttribute('aria-label', open ? 'Tutup menu navigasi' : 'Buka menu navigasi');
}

hamburger.addEventListener('click', () => {
  setMenu(!navLinks.classList.contains('open'));
});

// Close menu when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => setMenu(false));
});

// Tutup menu dengan tombol Escape atau klik di luar area menu
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && navLinks.classList.contains('open')) setMenu(false);
});

document.addEventListener('click', (e) => {
  if (!navLinks.classList.contains('open')) return;
  if (navLinks.contains(e.target) || hamburger.contains(e.target)) return;
  setMenu(false);
});

/* ---- Active nav helper ---- */
let navLockUntil = 0;

function setActiveNav(id) {
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
  });
}

/* ---- Smooth Scroll for anchor links ---- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();

      // Langsung tandai link aktif agar tidak menunggu animasi scroll selesai
      navLockUntil = performance.now() + 900;
      setActiveNav(href.slice(1));

      // Section sudah punya padding internal, jadi cukup sejajarkan bagian atas
      // section dengan atas viewport agar konten tidak menyisakan ruang kosong.
      const offset = 0;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ---- Intersection Observer for Animations ---- */
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -60px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const delay = el.dataset.delay ? parseInt(el.dataset.delay) : 0;
      setTimeout(() => {
        el.classList.add('visible');
      }, delay);
      observer.unobserve(el);
    }
  });
}, observerOptions);

document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));

/* ---- Counter Animation ---- */
function animateCounter(el, target, duration = 2000) {
  const startTime = performance.now();
  const start = 0;

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // Easing function
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(start + (target - start) * eased);
    el.textContent = current.toLocaleString('id-ID');
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.dataset.count);
      animateCounter(el, target);
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('[data-count]').forEach(el => counterObserver.observe(el));

/* ---- Contact Form Handler ---- */
function handleSubmit(e) {
  e.preventDefault();
  const form = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  const btn = form.querySelector('button[type="submit"]');

  // Sembunyikan status lama agar tidak membingungkan saat kirim ulang
  success.style.display = 'none';

  const nama = (form.nama.value || '').trim();
  const telp = (form.telp.value || '').trim();
  const perangkat = form.perangkat.value || '';
  const masalah = (form.masalah.value || '').trim();

  // Validasi inline: pesan tampil di bawah field, bukan alert()
  const errors = {};
  const telpBersih = telp.replace(/[^\d+]/g, '');
  if (telp && !/^(\+?62|0)8[1-9][0-9]{6,11}$/.test(telpBersih.replace(/^\+62/, '0'))) {
    errors.telp = 'Nomor belum valid. Contoh: 08xxxxxxxxxx atau +62 8xx-xxxx-xxxx.';
  }
  if (!nama) errors.nama = 'Nama wajib diisi.';
  if (!perangkat) errors.perangkat = 'Pilih tipe perangkat.';
  if (!masalah) errors.masalah = 'Ceritakan keluhan atau gejala kerusakannya.';

  ['nama', 'telp', 'perangkat', 'masalah'].forEach((key) => {
    const field = form.elements[key];
    const box = document.getElementById('err-' + key);
    field.removeAttribute('aria-invalid');
    if (box) box.textContent = '';
    if (errors[key]) {
      field.setAttribute('aria-invalid', 'true');
      if (box) box.textContent = errors[key];
    }
  });

  const firstInvalid = ['nama', 'telp', 'perangkat', 'masalah'].find((key) => errors[key]);
  if (firstInvalid) {
    form.elements[firstInvalid].focus();
    return;
  }

  // Format pesan konsultasi WhatsApp
  const pesan = `*FORMULIR KONSULTASI*
*Putra Kiray Teknik - Semua Rusak? Kita Benerin!*
-----------------------------------------
👤 *Nama Pelanggan:* ${nama}
📱 *No. WhatsApp/HP:* ${telp || '-'}
🛠️ *Tipe Perangkat:* ${perangkat}
⚠️ *Keluhan / Gejala Kerusakan:*
"${masalah}"
-----------------------------------------
_Pesan ini dibuat otomatis dari formulir di situs Putra Kiray Teknik_`;

  // Nomor WhatsApp tujuan
  const waUrl = `https://wa.me/6285692499959?text=${encodeURIComponent(pesan)}`;

  // Update status tombol
  const originalText = btn.innerHTML;
  btn.textContent = 'Membuka WhatsApp...';
  btn.disabled = true;

  // Buka WhatsApp langsung secara sinkron (menghindari popup blocker browser)
  let waWindow = null;
  try {
    waWindow = window.open(waUrl, '_blank');
  } catch (err) {
    console.warn('Direct window.open blocked, using anchor fallback', err);
  }

  // Fallback jika window.open diblokir oleh browser
  if (!waWindow || waWindow.closed || typeof waWindow.closed === 'undefined') {
    const a = document.createElement('a');
    a.href = waUrl;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  // Tampilkan kotak sukses dan tombol langsung jika WhatsApp tidak otomatis terbuka
  success.innerHTML = `
    <div style="font-weight: 700; margin-bottom: 4px; color: var(--green);">
      ✓ Formulir Siap Dikirim!
    </div>
    <div style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 10px; line-height: 1.5;">
      Pesan konsultasi sudah disiapkan di WhatsApp Putra Kiray Teknik.<br>
      Jika WhatsApp belum terbuka otomatis, klik tombol di bawah ini:
    </div>
    <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="display: flex; justify-content: center; width: 100%; text-decoration: none; padding: 10px 16px; font-size: 0.9rem;">
      💬 Buka Chat WhatsApp ↗
    </a>
  `;
  success.style.display = 'block';

  // Kembalikan tombol setelah beberapa saat
  setTimeout(() => {
    btn.innerHTML = originalText;
    btn.disabled = false;
  }, 2500);
}

// Bersihkan pesan error begitu pengguna memperbaiki field terkait
['nama', 'telp', 'perangkat', 'masalah'].forEach((key) => {
  const form = document.getElementById('contactForm');
  if (!form) return;
  const field = form.elements[key];
  const box = document.getElementById('err-' + key);
  const clear = () => {
    field.removeAttribute('aria-invalid');
    if (box) box.textContent = '';
  };
  field.addEventListener('input', clear);
  field.addEventListener('change', clear);
});

/* ---- Service & Stat Cards Hover Tilt Effect (hover devices only, throttled) ---- */
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  document.querySelectorAll('.service-card, .stat-card').forEach(card => {
    let ticking = false;
    let lastEvent = null;

    function applyTilt() {
      ticking = false;
      const e = lastEvent;
      if (!e) return;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / centerY * -4;
      const rotateY = (x - centerX) / centerX * 4;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    }

    card.addEventListener('mousemove', (e) => {
      lastEvent = e;
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(applyTilt);
      }
    }, { passive: true });

    card.addEventListener('mouseleave', () => {
      lastEvent = null;
      card.style.transform = '';
    });
  });
}

/* ---- Active nav link on scroll ---- */
const sections = Array.from(document.querySelectorAll('section[id]'));

function updateActiveNav() {
  if (performance.now() < navLockUntil) return;

  // Section dianggap aktif saat bagian atasnya melewati 35% tinggi viewport
  const marker = window.innerHeight * 0.35;
  let current = sections[0];

  for (const section of sections) {
    if (section.getBoundingClientRect().top <= marker) {
      current = section;
    } else {
      break;
    }
  }

  // Saat sudah berada di dasar halaman, aktifkan section terakhir
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
    current = sections[sections.length - 1];
  }

  if (current) setActiveNav(current.id);
}

let activeNavTicking = false;
window.addEventListener('scroll', () => {
  if (activeNavTicking) return;
  activeNavTicking = true;
  requestAnimationFrame(() => {
    updateActiveNav();
    activeNavTicking = false;
  });
}, { passive: true });

updateActiveNav();

/* =============================================
   Interactive Water Bubbles Canvas (optimized)
   ============================================= */
(function initWaterBubblesCanvas() {
  const canvas = document.getElementById('bgCanvas');
  if (!canvas) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isSmallScreen = window.matchMedia('(max-width: 768px)').matches;

  // Hanya jalankan di desktop; hemat baterai di mobile / reduced-motion
  if (reduceMotion || isSmallScreen) {
    canvas.style.display = 'none';
    return;
  }

  const ctx = canvas.getContext('2d', { alpha: true, desynchronized: true });
  if (!ctx) return;

  let W = 0;
  let H = 0;
  const mouse = { x: -1000, y: -1000 };
  const bubbles = [];
  const FRAME_INTERVAL = 1000 / 30;
  let lastFrame = 0;
  let rafId = null;

  const bubbleCount = 22;

  // Pre-render gelembung ke sprite: jauh lebih murah daripada membuat gradient tiap frame
  function createSprite(size) {
    const c = document.createElement('canvas');
    c.width = c.height = size;
    const g = c.getContext('2d');
    const r = size / 2;
    const grad = g.createRadialGradient(r * 0.65, r * 0.65, r * 0.1, r, r, r);
    grad.addColorStop(0, 'rgba(255, 255, 255, 0.85)');
    grad.addColorStop(0.3, 'rgba(202, 209, 131, 0.35)');
    grad.addColorStop(0.85, 'rgba(15, 82, 186, 0.22)');
    grad.addColorStop(1, 'rgba(202, 209, 131, 0.7)');

    g.fillStyle = grad;
    g.beginPath();
    g.arc(r, r, r - 1, 0, Math.PI * 2);
    g.fill();

    g.lineWidth = 1;
    g.strokeStyle = 'rgba(202, 209, 131, 0.75)';
    g.stroke();

    g.beginPath();
    g.arc(r * 0.64, r * 0.64, Math.max(1, r * 0.22), 0, Math.PI * 2);
    g.fillStyle = 'rgba(255, 255, 255, 0.8)';
    g.fill();

    return c;
  }

  const sprites = [createSprite(24), createSprite(48), createSprite(80)];

  function resize() {
    const w = Math.floor(window.innerWidth);
    const h = Math.floor(window.innerHeight);
    if (w === W && h === H) return;
    W = canvas.width = w;
    H = canvas.height = h;
  }
  resize();

  function createBubble(initial = false) {
    const radius = Math.random() < 0.6 ? 3 + Math.random() * 6 : 9 + Math.random() * 12;
    return {
      x: Math.random() * W,
      y: initial ? Math.random() * H : H + radius + Math.random() * 80,
      radius,
      speedY: 0.35 + Math.random() * 0.85 * (14 / radius),
      wobbleSpeed: 0.01 + Math.random() * 0.02,
      wobbleAmp: 0.4 + Math.random() * 1.0,
      wobbleAngle: Math.random() * Math.PI * 2,
      baseAlpha: 0.18 + Math.random() * 0.28,
      vx: 0,
      vy: 0
    };
  }

  for (let i = 0; i < bubbleCount; i++) {
    bubbles.push(createBubble(true));
  }

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 200);
  }, { passive: true });

  window.addEventListener('pointermove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  }, { passive: true });
  window.addEventListener('pointerleave', () => {
    mouse.x = mouse.y = -1000;
  }, { passive: true });

  function draw(ts) {
    if (document.hidden) {
      rafId = null;
      return;
    }
    rafId = requestAnimationFrame(draw);
    if (ts - lastFrame < FRAME_INTERVAL) return;
    lastFrame = ts;

    ctx.clearRect(0, 0, W, H);

    for (let i = 0; i < bubbles.length; i++) {
      const b = bubbles[i];

      b.wobbleAngle += b.wobbleSpeed;
      b.y -= b.speedY;
      b.x += Math.sin(b.wobbleAngle) * b.wobbleAmp;

      // Interaksi kursor lembut
      const dx = b.x - mouse.x;
      const dy = b.y - mouse.y;
      const dist = Math.hypot(dx, dy);
      const reach = 90 + b.radius;
      if (dist < reach && dist > 0) {
        const force = (reach - dist) / reach;
        b.vx += (dx / dist) * force * 1.5;
        b.vy += (dy / dist) * force * 1.5;
      }
      b.vx *= 0.92;
      b.vy *= 0.92;
      b.x += b.vx;
      b.y += b.vy;

      // Respawn jika lewat atas
      if (b.y < -b.radius - 20) {
        bubbles[i] = createBubble(false);
        continue;
      }
      if (b.x < -b.radius) b.x = W + b.radius;
      if (b.x > W + b.radius) b.x = -b.radius;

      const sprite = b.radius < 6 ? sprites[0] : b.radius < 12 ? sprites[1] : sprites[2];
      const d = b.radius * 2;

      ctx.globalAlpha = Math.min(0.9, b.baseAlpha * 2);
      ctx.drawImage(sprite, b.x - b.radius, b.y - b.radius, d, d);
    }

    ctx.globalAlpha = 1;
  }

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && rafId === null) {
      lastFrame = 0;
      rafId = requestAnimationFrame(draw);
    }
  });

  rafId = requestAnimationFrame(draw);
})();

/* =============================================
   Cursor Spotlight (composited, pointer-driven)
   ============================================= */
(function initCursorGlow() {
  const glow = document.getElementById('cursorGlow');
  if (!glow) return;

  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!canHover || reduceMotion) {
    glow.style.display = 'none';
    return;
  }

  let x = 0;
  let y = 0;
  let pending = false;

  function apply() {
    pending = false;
    glow.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
    glow.style.opacity = '0.8';
  }

  window.addEventListener('pointermove', (e) => {
    x = e.clientX;
    y = e.clientY;
    if (!pending) {
      pending = true;
      requestAnimationFrame(apply);
    }
  }, { passive: true });

  window.addEventListener('pointerleave', () => {
    glow.style.opacity = '0';
  }, { passive: true });
})();

/* =============================================
   Facebook Updates Carousel (autoplay + prev/next)
   ============================================= */
(function initUpdateCarousel() {
  const outer = document.querySelector('.testi-slider-outer');
  const wrapper = document.querySelector('.testi-slider-wrapper');
  const track = wrapper ? wrapper.querySelector('.testi-track') : null;
  const prev = document.querySelector('.testi-prev');
  const next = document.querySelector('.testi-next');
  if (!outer || !wrapper || !track || !prev || !next) return;

  const AUTOPLAY_DELAY = 3500;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let autoplayTimer = null;

  function stepSize() {
    const card = track.querySelector('.testi-card');
    if (!card) return Math.round(wrapper.clientWidth * 0.8);
    const trackStyle = window.getComputedStyle(track);
    const gap = parseFloat(trackStyle.columnGap || trackStyle.gap) || 24;
    return card.getBoundingClientRect().width + gap;
  }

  function slide(direction) {
    const maxScroll = wrapper.scrollWidth - wrapper.clientWidth;
    if (maxScroll <= 0) return;

    // Loop ke ujung satunya agar navigasi terasa mulus
    if (direction > 0 && wrapper.scrollLeft >= maxScroll - 4) {
      wrapper.scrollTo({ left: 0, behavior: 'smooth' });
      return;
    }
    if (direction < 0 && wrapper.scrollLeft <= 4) {
      wrapper.scrollTo({ left: maxScroll, behavior: 'smooth' });
      return;
    }

    wrapper.scrollBy({ left: direction * stepSize(), behavior: 'smooth' });
  }

  function stopAutoplay() {
    if (autoplayTimer) {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
  }

  function startAutoplay() {
    stopAutoplay();
    if (reduceMotion) return;
    autoplayTimer = setInterval(() => slide(1), AUTOPLAY_DELAY);
  }

  // Saat kursor berada di area carousel: hentikan geser otomatis & tampilkan tombol
  outer.addEventListener('mouseenter', () => {
    outer.classList.add('show-nav');
    stopAutoplay();
  });

  outer.addEventListener('mouseleave', () => {
    outer.classList.remove('show-nav');
    if (!outer.contains(document.activeElement)) startAutoplay();
  });

  // Dukungan keyboard: fokus ke tombol juga menampilkan navigasi
  outer.addEventListener('focusin', () => {
    outer.classList.add('show-nav');
    stopAutoplay();
  });

  outer.addEventListener('focusout', (e) => {
    if (!outer.contains(e.relatedTarget)) {
      outer.classList.remove('show-nav');
      startAutoplay();
    }
  });

  // Hentikan saat tab tidak aktif, lanjutkan saat kembali
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopAutoplay();
    } else if (!outer.matches(':hover') && !outer.contains(document.activeElement)) {
      startAutoplay();
    }
  });

  prev.addEventListener('click', () => slide(-1));
  next.addEventListener('click', () => slide(1));

  startAutoplay();
})();