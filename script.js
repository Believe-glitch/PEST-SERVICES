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
    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    const scrollTop = window.scrollY;
    const viewHeight = window.innerHeight;
    const pageHeight = document.documentElement.scrollHeight - viewHeight;
    const nearBottom = pageHeight > 0 && scrollTop > pageHeight - 220;
    const shouldShow = scrollTop > 500 || nearBottom;
 
    backToTop?.classList.toggle('show', shouldShow);
    backToTop?.classList.toggle('is-compact', isMobile && shouldShow && !nearBottom);
  };
 
  window.addEventListener('scroll', handleScroll);
  window.addEventListener('resize', handleScroll);
  handleScroll();
 
  backToTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
 
  // Formulaire de contact : envoi réel des données via FormSubmit (AJAX),
  // avec message de succès ou d'erreur affiché directement dans la page.
  const form = document.querySelector('[data-contact-form]');
  if (form) {
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const status = document.querySelector('[data-form-status]');
      const bouton = form.querySelector('button[type="submit"]');
      const texteOriginal = bouton ? bouton.textContent : '';
 
      if (bouton) {
        bouton.disabled = true;
        bouton.textContent = 'Envoi en cours...';
      }
 
      try {
        const reponse = await fetch(form.action, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: new FormData(form)
        });
 
        if (!reponse.ok) throw new Error('Échec de l\'envoi');
 
        if (status) {
          status.textContent = 'Merci pour votre message. Notre équipe vous répondra rapidement.';
          status.classList.remove('hidden', 'bg-red-50', 'text-red-700');
          status.classList.add('bg-green-50', 'text-green-700');
        }
        form.reset();
      } catch (erreur) {
        if (status) {
          status.textContent = 'Une erreur est survenue. Merci de nous appeler ou d\'écrire sur WhatsApp directement.';
          status.classList.remove('hidden', 'bg-green-50', 'text-green-700');
          status.classList.add('bg-red-50', 'text-red-700');
        }
      } finally {
        if (bouton) {
          bouton.disabled = false;
          bouton.textContent = texteOriginal;
        }
      }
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
 