/* ============================================================
   app.js — Dominova Precision Light Mode Fix & Enhancements
   ============================================================ */

const navbar      = document.getElementById('navbar');
const scrollTopBtn = document.getElementById('scroll-top');

// Scroll handler
window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    if (window.scrollY > 400) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
});

// Scroll to top
scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Mobile menu logic
const mobileMenu  = document.getElementById('mobile-menu');
const mobileOverlay = document.getElementById('mobile-overlay');
const mobileClose = document.getElementById('mobile-close-btn');

document.querySelectorAll('.menu-icon').forEach(btn => {
    btn.addEventListener('click', () => {
        mobileMenu.classList.add('active');
        mobileOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
});

const closeMenu = () => {
    mobileMenu.classList.remove('active');
    mobileOverlay.classList.remove('active');
    document.body.style.overflow = '';
};

if (mobileClose) {
    mobileClose.addEventListener('click', closeMenu);
}
if (mobileOverlay) {
    mobileOverlay.addEventListener('click', closeMenu);
}
document.querySelectorAll('.mobile-link').forEach(link => link.addEventListener('click', closeMenu));

// Theme toggle functionality
document.querySelectorAll(".theme-toggle").forEach(toggleBtn => {
    toggleBtn.addEventListener("click", () => {
      document.body.classList.toggle("dark");
    
      const isDark = document.body.classList.contains("dark");
      document.querySelectorAll(".theme-toggle").forEach(btn => {
          btn.textContent = isDark ? "☀️" : "🌙";
      });
    });
});

// Intersection Observer for Reveal, Navbar Highlight, and Progress Bars
document.addEventListener('DOMContentLoaded', () => {
    // 1. Scroll Reveal
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

    document.querySelectorAll('.revealing').forEach(el => revealObserver.observe(el));

    // 2. Navbar Active Highlight
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a, .mobile-links a');

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                let id = entry.target.getAttribute('id');
                if (id) {
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${id}`) {
                            link.classList.add('active');
                        }
                    });
                }
            }
        });
    }, { threshold: 0.3, rootMargin: "-10% 0px -50% 0px" });

    sections.forEach(sec => sectionObserver.observe(sec));

    // 3. Progress Bar Animation
    const barFills = document.querySelectorAll('.bar-fill');
    const barObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const targetWidth = entry.target.style.getPropertyValue('--target-width');
                if (targetWidth) {
                    entry.target.style.width = targetWidth;
                }
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    barFills.forEach(bar => barObserver.observe(bar));
});

// Button Ripple Effect
document.querySelectorAll('.btn, .apply-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const ripple = document.createElement('span');
        ripple.className = 'ripple';
        ripple.style.left = `${x}px`;
        ripple.style.top = `${y}px`;

        this.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Gallery Modal Logic
const modalOverlay = document.getElementById('gallery-modal');
const modalImg = document.getElementById('gallery-modal-img');
const modalClose = document.getElementById('gallery-modal-close');
const galleryImages = document.querySelectorAll('.gallery-img');

if (modalOverlay && modalImg) {
    galleryImages.forEach(img => {
        img.addEventListener('click', () => {
            modalImg.src = img.src;
            modalOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    const closeModal = () => {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
        setTimeout(() => { modalImg.src = ''; }, 300);
    };

    if (modalClose) modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeModal();
    });
}

// Typing Effect logic
const texts = [
  "Grow Your Career",
  "Join Dominova Community",
  "Become Campus Ambassador",
  "Lead Your Campus",
  "Build Real Skills"
];

let index = 0;
let charIndex = 0;
let currentText = "";
let isDeleting = false;

function typeEffect() {
  const changingText = document.getElementById("changing-text");
  if (!changingText) return;

  let fullText = texts[index];

  if (isDeleting) {
    charIndex--;
    currentText = fullText.substring(0, charIndex);
  } else {
    charIndex++;
    currentText = fullText.substring(0, charIndex);
  }

  changingText.textContent = currentText;

  let speed = isDeleting ? 60 : 120;

  if (!isDeleting && charIndex === fullText.length) {
    speed = 1500; 
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    index = (index + 1) % texts.length;
  }

  setTimeout(typeEffect, speed);
}

document.addEventListener('DOMContentLoaded', typeEffect);
