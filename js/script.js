/* =========================================================
   Shared site behaviour: mobile nav, service accordion,
   team slider controls, marquee duplication, scroll reveal.
   Edit CONTENT DATA in each page's own <script> block, not here.
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- Mobile nav toggle ---- */
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }));
  }

  /* ---- Service accordion (big buttons -> expand detail) ---- */
  document.querySelectorAll('.service-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.service-item');
      const panel = item.querySelector('.service-panel');
      const isOpen = item.classList.contains('open');

      // close others (accordion behaviour) — comment out this loop to allow multiple open at once
      document.querySelectorAll('.service-item.open').forEach(other => {
        if (other !== item) {
          other.classList.remove('open');
          other.querySelector('.service-toggle').setAttribute('aria-expanded', 'false');
          other.querySelector('.service-panel').style.maxHeight = null;
        }
      });

      if (isOpen) {
        item.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
        panel.style.maxHeight = null;
      } else {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    });
  });

  /* ---- Team / people rotating carousel ---- */
  document.querySelectorAll('.team-carousel').forEach(carousel => {
    const slides = Array.from(carousel.querySelectorAll('.team-slide'));
    const dots = Array.from(carousel.querySelectorAll('.dot'));
    const prevBtn = carousel.querySelector('.slider-btn.prev');
    const nextBtn = carousel.querySelector('.slider-btn.next');
    if (!slides.length) return;

    let current = slides.findIndex(s => s.classList.contains('active'));
    if (current < 0) current = 0;

    const show = (index) => {
      current = (index + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle('active', i === current));
      dots.forEach((d, i) => d.classList.toggle('active', i === current));
    };

    prevBtn?.addEventListener('click', () => show(current - 1));
    nextBtn?.addEventListener('click', () => show(current + 1));
    dots.forEach((dot, i) => dot.addEventListener('click', () => show(i)));

    // Autoplay, paused on hover/focus, skipped entirely if the user prefers reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (slides.length > 1 && !prefersReducedMotion) {
      let timer = setInterval(() => show(current + 1), 6000);
      const pause = () => clearInterval(timer);
      const resume = () => { clearInterval(timer); timer = setInterval(() => show(current + 1), 6000); };
      carousel.addEventListener('mouseenter', pause);
      carousel.addEventListener('mouseleave', resume);
      carousel.addEventListener('focusin', pause);
      carousel.addEventListener('focusout', resume);
    }
  });

  /* ---- Marquee: duplicate track content once so the CSS loop is seamless ---- */
  document.querySelectorAll('.marquee-track').forEach(track => {
    track.innerHTML += track.innerHTML;
  });

  /* ---- Scroll reveal ---- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in'));
  }

});
