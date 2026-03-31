// =========================================
// SCROLL REVEAL
// =========================================
const revealEls = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
});

revealEls.forEach(el => observer.observe(el));

// =========================================
// NAVBAR SCROLL STYLE
// =========================================
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// =========================================
// MOBILE HAMBURGER MENU
// =========================================
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close nav when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

// =========================================
// SMOOTH ACTIVE LINK HIGHLIGHTING
// =========================================
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${entry.target.id}`) {
          link.classList.add('active');
        }
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));

// =========================================
// HERO IMAGE LOAD FADE-IN
// =========================================
window.addEventListener('DOMContentLoaded', () => {
  const heroImg = document.querySelector('.photo-frame img');
  if (heroImg) {
    heroImg.style.opacity = '0';
    heroImg.style.transition = 'opacity 0.8s ease 0.3s';
    if (heroImg.complete) {
      heroImg.style.opacity = '1';
    } else {
      heroImg.addEventListener('load', () => {
        heroImg.style.opacity = '1';
      });
    }
  }

  // Trigger hero reveals immediately
  document.querySelectorAll('#hero .reveal').forEach((el, i) => {
    setTimeout(() => el.classList.add('visible'), 100 + i * 130);
  });
});
