// ========================================
// SHARED JAVASCRIPT - Dalalah Holding
// ========================================

// ========================================
// SIDE MENU FUNCTIONALITY
// ========================================
const menuToggle = document.getElementById('menuToggle');
const sideMenu = document.getElementById('sideMenu');
const menuOverlay = document.getElementById('menuOverlay');
const menuClose = document.getElementById('menuClose');

function openMenu() {
  sideMenu.classList.add('active');
  menuOverlay.classList.add('active');
  menuToggle.classList.add('active');
  document.body.classList.add('menu-open');
}

function closeMenu() {
  sideMenu.classList.remove('active');
  menuOverlay.classList.remove('active');
  menuToggle.classList.remove('active');
  document.body.classList.remove('menu-open');
}

if (menuToggle) {
  menuToggle.addEventListener('click', function() {
    if (sideMenu.classList.contains('active')) {
      closeMenu();
    } else {
      openMenu();
    }
  });
}

if (menuClose) {
  menuClose.addEventListener('click', closeMenu);
}

if (menuOverlay) {
  menuOverlay.addEventListener('click', closeMenu);
}

// Close menu with Escape key
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape' && sideMenu && sideMenu.classList.contains('active')) {
    closeMenu();
  }
});

// Close menu when clicking on a link
document.querySelectorAll('.side-menu-nav a').forEach(link => {
  link.addEventListener('click', function() {
    closeMenu();
  });
});

// Set active link in side menu
function setActiveSideMenuLink() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.side-menu-nav a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}
setActiveSideMenuLink();

// TOAST NOTIFICATION SYSTEM
function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

// LOADING SCREEN
window.addEventListener('load', function() {
  const loadingScreen = document.getElementById('loadingScreen');
  if (loadingScreen) {
    setTimeout(() => {
      loadingScreen.classList.add('hidden');
    }, 600);
  }
});

// COUNTER ANIMATION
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

// BACK TO TOP BUTTON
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

// NAVBAR SCROLL EFFECT
const navbar = document.querySelector('.top-navbar');
if (navbar) {
  window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

// PARALLAX EFFECT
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

// SCROLL ANIMATIONS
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

// NEWSLETTER SUBSCRIPTION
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

// SOCIAL ICONS
document.querySelectorAll('.footer-social-icon').forEach(icon => {
  icon.addEventListener('click', function() {
    const platform = this.textContent.toLowerCase();
    showToast(`سيتم توجيهك إلى صفحتنا على ${platform}`, 'info');
  });
});

// LANGUAGE SWITCHER
let currentLang = "ar";

function switchLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = (lang === "ar") ? "rtl" : "ltr";
  showToast(lang === 'ar' ? 'تم تغيير اللغة إلى العربية' : 'Language changed to English', 'success');
}

const langSwitch = document.querySelector('.lang-switch');
if (langSwitch) {
  langSwitch.addEventListener('click', function() {
    const newLang = currentLang === 'ar' ? 'en' : 'ar';
    this.textContent = newLang === 'ar' ? 'EN' : 'AR';
    switchLanguage(newLang);
  });
}

// CONTACT FORM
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

// KEYBOARD NAVIGATION
document.addEventListener('keydown', function(e) {
  if (e.key === 't' && !e.ctrlKey && !e.metaKey && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
});

// ACTIVE NAV LINK
function setActiveNavLink() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}
setActiveNavLink();
