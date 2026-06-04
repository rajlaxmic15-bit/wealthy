// script.js - Core interactivity for Wealth Acumen site

// Navbar scroll effect: add .scrolled class when page is scrolled
window.addEventListener('scroll', function () {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 0) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Hamburger menu toggle for mobile navigation
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobile-nav');
if (hamburger && mobileNav) {
  hamburger.addEventListener('click', function () {
    const expanded = this.getAttribute('aria-expanded') === 'true';
    this.setAttribute('aria-expanded', String(!expanded));
    this.classList.toggle('open');
    mobileNav.classList.toggle('open');
    mobileNav.setAttribute('aria-hidden', String(expanded));
  });
}

// Mobile submenu toggle (About, Services, Learning, Downloads)
const mobToggles = document.querySelectorAll('.mob-toggle');
mobToggles.forEach(toggle => {
  toggle.addEventListener('click', function () {
    const sub = this.nextElementSibling; // .mob-sub
    const isOpen = sub.classList.contains('open');
    sub.classList.toggle('open', !isOpen);
    this.classList.toggle('active', !isOpen);
    // Rotate icon
    const icon = this.querySelector('i');
    if (icon) {
      icon.style.transform = isOpen ? 'rotate(0deg)' : 'rotate(45deg)';
    }
  });
});

// Initialize AOS (Animate On Scroll) library for data-aos attributes
if (typeof AOS !== 'undefined') {
  AOS.init({
    once: true,
    duration: 800,
    easing: 'ease-out-cubic'
  });
}

// Optional: smooth scroll for anchor links (fallback for older browsers)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href').substring(1);
    const target = document.getElementById(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
