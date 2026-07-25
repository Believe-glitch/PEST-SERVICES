document.addEventListener('DOMContentLoaded', () => {
  const mobileToggle = document.querySelector('[data-mobile-toggle]');
  const mobileMenu = document.querySelector('[data-mobile-menu]');
  const faqItems = document.querySelectorAll('.faq-item');
  const backToTop = document.querySelector('[data-back-to-top]');
  const revealElements = document.querySelectorAll('.fade-in');
  const counters = document.querySelectorAll('[data-counter]');
  const year = document.querySelector('[data-year]');

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
  }

  faqItems.forEach((item) => {
    item.querySelector('button').addEventListener('click', () => {
      faqItems.forEach((entry) => {
        if (entry !== item) {
          entry.classList.remove('active');
        }
      });
      item.classList.toggle('active');
    });
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        if (entry.target.hasAttribute('data-counter')) {
          animateCounter(entry.target);
        }
      }
    });
  }, { threshold: 0.2 });

  revealElements.forEach((el) => observer.observe(el));

  const animateCounter = (element) => {
    const target = Number(element.getAttribute('data-counter'));
    const suffix = element.getAttribute('data-suffix') || '';
    const duration = 1400;
    let start = 0;
    const startTime = performance.now();

    const step = (currentTime) => {
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const value = Math.floor(progress * target);
      element.textContent = `${value}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        element.textContent = `${target}${suffix}`;
      }
    };

    requestAnimationFrame(step);
  };

  const handleScroll = () => {
    if (window.scrollY > window.innerHeight / 2) {
      backToTop?.classList.add('show');
    } else {
      backToTop?.classList.remove('show');
    }
  };

  window.addEventListener('scroll', handleScroll);
  handleScroll();

  backToTop?.addEventListener('click', () => {
    const isHome = window.location.pathname.endsWith('index.html') || window.location.pathname === '/' || window.location.pathname === '';
    window.scrollTo({ top: isHome ? 120 : 0, behavior: 'smooth' });
  });

  const form = document.querySelector('[data-contact-form]');
  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const status = document.querySelector('[data-form-status]');
      if (status) {
        status.textContent = 'Merci pour votre message. Notre équipe vous répondra rapidement.';
        status.classList.remove('hidden');
      }
      form.reset();
    });
  }

  const lightbox = document.querySelector('[data-lightbox]');
  const lightboxImage = document.querySelector('[data-lightbox-image]');
  const galleryImages = document.querySelectorAll('[data-gallery-image]');

  galleryImages.forEach((img) => {
    img.addEventListener('click', () => {
      if (lightbox && lightboxImage) {
        lightboxImage.src = img.src;
        lightboxImage.alt = img.alt;
        lightbox.classList.remove('hidden');
      }
    });
  });

  lightbox?.addEventListener('click', () => {
    lightbox.classList.add('hidden');
  });
});
