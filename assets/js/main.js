// ========================================
// SHARED JAVASCRIPT - Dalalah Holding
// Matching Dallah Holding Media Reference
// ========================================

// ========================================
// FULLSCREEN MENU FUNCTIONALITY
// ========================================
const menuToggle = document.getElementById('menuToggle');
const fullscreenMenu = document.getElementById('fullscreenMenu');
const menuClose = document.getElementById('menuClose');

function openMenu() {
  if (!fullscreenMenu || !menuToggle) return;

  // Add active class for animation
  fullscreenMenu.classList.add('active');
  menuToggle.classList.add('active');
  document.body.style.overflow = 'hidden';

  // Trap focus within menu for accessibility
  const firstFocusable = fullscreenMenu.querySelector('button, a');
  if (firstFocusable) {
    setTimeout(() => firstFocusable.focus(), 100);
  }
}

function closeMenu() {
  if (!fullscreenMenu || !menuToggle) return;

  // Reset menu item animations before closing
  const menuItems = fullscreenMenu.querySelectorAll('.menu-nav li');
  menuItems.forEach(item => {
    item.style.transitionDelay = '0s';
  });

  fullscreenMenu.classList.remove('active');
  menuToggle.classList.remove('active');
  document.body.style.overflow = '';

  // Restore animation delays after menu closes
  setTimeout(() => {
    menuItems.forEach(item => {
      item.style.transitionDelay = '';
    });
  }, 450);

  // Return focus to menu toggle
  menuToggle.focus();
}

if (menuToggle) {
  menuToggle.addEventListener('click', function(e) {
    e.preventDefault();
    if (fullscreenMenu && fullscreenMenu.classList.contains('active')) {
      closeMenu();
    } else {
      openMenu();
    }
  });
}

if (menuClose) {
  menuClose.addEventListener('click', function(e) {
    e.preventDefault();
    closeMenu();
  });
}

// Close menu with Escape key
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape' && fullscreenMenu && fullscreenMenu.classList.contains('active')) {
    closeMenu();
  }
});

// Close menu when clicking on a link
document.querySelectorAll('.menu-nav a').forEach(link => {
  link.addEventListener('click', function() {
    // Small delay to show click feedback
    setTimeout(closeMenu, 150);
  });
});

// Set active link in menu
function setActiveMenuLink() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.menu-nav a').forEach(link => {
    link.classList.remove('active');
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}
setActiveMenuLink();

// ========================================
// LANGUAGE SWITCHER (Full Bilingual Support)
// ========================================
let currentLang = localStorage.getItem('dalalah-lang') || "ar";

// Initialize language on page load
document.addEventListener('DOMContentLoaded', function() {
  applyLanguage(currentLang, false);
});

function switchLanguage(lang) {
  if (currentLang === lang) return;
  applyLanguage(lang, true);
}

function applyLanguage(lang, showNotification = true) {
  currentLang = lang;
  localStorage.setItem('dalalah-lang', lang);

  // Update document direction and language
  document.documentElement.lang = lang;
  document.documentElement.dir = (lang === "ar") ? "rtl" : "ltr";
  document.body.setAttribute('data-lang', lang);

  // Update all elements with data-ar and data-en attributes
  document.querySelectorAll('[data-ar][data-en]').forEach(el => {
    const text = lang === 'ar' ? el.getAttribute('data-ar') : el.getAttribute('data-en');
    if (text) {
      // Handle input placeholders
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = text;
      } else {
        el.textContent = text;
      }
    }
  });

  // Update active state on language links
  document.querySelectorAll('.navbar-lang a').forEach(a => {
    a.classList.remove('active');
    if ((lang === 'ar' && a.textContent.trim() === 'AR') || (lang === 'en' && a.textContent.trim() === 'EN')) {
      a.classList.add('active');
    }
  });

  // Update language selector text if exists (show TARGET language to switch to)
  const langText = document.getElementById('langText');
  if (langText) {
    langText.textContent = lang === 'ar' ? 'EN' : 'AR';
  }

  // Update side menu language links
  document.querySelectorAll('.side-menu-lang a').forEach(a => {
    a.classList.remove('active');
    if ((lang === 'ar' && a.textContent.trim() === 'العربية') || (lang === 'en' && a.textContent.trim() === 'English')) {
      a.classList.add('active');
    }
  });

  // Show notification only when user manually switches
  if (showNotification) {
    showToast(lang === 'ar' ? 'تم تغيير اللغة إلى العربية' : 'Language changed to English', 'success');
  }
}

// Toggle language function for single button
function toggleLanguage() {
  const newLang = currentLang === 'ar' ? 'en' : 'ar';
  switchLanguage(newLang);
}

// Language link click handlers (navbar)
document.querySelectorAll('.navbar-lang a').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const lang = this.textContent.trim() === 'AR' ? 'ar' : 'en';
    switchLanguage(lang);
  });
});

// Language selector click handler (single button toggle)
const langSelector = document.getElementById('langSelector');
if (langSelector) {
  langSelector.addEventListener('click', function(e) {
    e.preventDefault();
    toggleLanguage();
  });
}

// Side menu language links
document.querySelectorAll('.side-menu-lang a').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const lang = this.textContent.trim() === 'العربية' ? 'ar' : 'en';
    switchLanguage(lang);
  });
});

// ========================================
// TOAST NOTIFICATION SYSTEM
// ========================================
function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

// ========================================
// LOADING SCREEN
// ========================================
window.addEventListener('load', function() {
  const loadingScreen = document.getElementById('loadingScreen');
  if (loadingScreen) {
    setTimeout(() => {
      loadingScreen.classList.add('hidden');
    }, 600);
  }
});

// ========================================
// COUNTER ANIMATION
// ========================================
function animateCounter(element) {
  const target = parseInt(element.dataset.target);
  if (!target) return;
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;

  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      element.textContent = target;
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(current);
    }
  }, 16);
}

// Trigger counter when visible
const counterElements = document.querySelectorAll('.counter-number');
if (counterElements.length > 0) {
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counterElements.forEach(el => counterObserver.observe(el));
}

// ========================================
// BACK TO TOP BUTTON
// ========================================
const backToTopBtn = document.getElementById('backToTop');
if (backToTopBtn) {
  window.addEventListener('scroll', function() {
    if (window.scrollY > 400) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  });

  backToTopBtn.addEventListener('click', function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ========================================
// NAVBAR - SOLID DARK BACKGROUND (NO SCROLL EFFECT)
// ========================================
// Navbar now has a consistent solid dark grey background at all times.
// No scroll-based color changes - the navbar remains fixed with the same appearance.

// ========================================
// PARALLAX EFFECT
// ========================================
const parallaxImages = document.querySelectorAll('.parallax-img');
if (parallaxImages.length > 0) {
  window.addEventListener('scroll', function() {
    parallaxImages.forEach(img => {
      const speed = parseFloat(img.dataset.speed) || 0.5;
      const yPos = -(window.scrollY * speed);
      img.style.transform = `translateY(${yPos}px) scale(1.1)`;
    });
  });
}

// ========================================
// SCROLL ANIMATIONS
// ========================================
const animatedItems = document.querySelectorAll('.animate-on-scroll');
if (animatedItems.length > 0) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  animatedItems.forEach((item) => observer.observe(item));
}

// ========================================
// NEWSLETTER SUBSCRIPTION
// ========================================
const subscribeBtn = document.getElementById('subscribeBtn');
const newsletterEmail = document.getElementById('newsletterEmail');

if (subscribeBtn && newsletterEmail) {
  subscribeBtn.addEventListener('click', function () {
    const email = newsletterEmail.value.trim();

    if (!email) {
      showToast('فضلاً أدخل بريدك الإلكتروني أولاً', 'error');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showToast('يرجى إدخال بريد إلكتروني صحيح', 'error');
      return;
    }

    showToast('تم الاشتراك بنجاح! شكراً لك', 'success');
    newsletterEmail.value = '';
  });

  newsletterEmail.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
      subscribeBtn.click();
    }
  });
}

// ========================================
// SOCIAL ICONS
// ========================================
document.querySelectorAll('.footer-social-icon').forEach(icon => {
  icon.addEventListener('click', function() {
    const platform = this.textContent.toLowerCase();
    showToast(`سيتم توجيهك إلى صفحتنا على ${platform}`, 'info');
  });
});

// ========================================
// CONTACT FORM
// ========================================
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('contactName')?.value.trim();
    const email = document.getElementById('contactEmail')?.value.trim();
    const message = document.getElementById('contactMessage')?.value.trim();

    if (!name || !email || !message) {
      showToast('يرجى ملء جميع الحقول المطلوبة', 'error');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showToast('يرجى إدخال بريد إلكتروني صحيح', 'error');
      return;
    }

    showToast('تم إرسال رسالتك بنجاح! سنتواصل معك قريباً', 'success');
    contactForm.reset();
  });
}

// ========================================
// KEYBOARD NAVIGATION
// ========================================
document.addEventListener('keydown', function(e) {
  if (e.key === 't' && !e.ctrlKey && !e.metaKey && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
});
