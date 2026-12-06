const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? '×' : '☰';
});
document.querySelectorAll('.nav a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.textContent = '☰';
  });
});
document.getElementById('year').textContent = new Date().getFullYear();


// Interactive credential details
const credentialModal = document.getElementById('credentialModal');
if (credentialModal) {
  const title = credentialModal.querySelector('#credentialModalTitle');
  const issuer = credentialModal.querySelector('.modal-issuer');
  const detail = credentialModal.querySelector('.modal-detail');
  const close = () => { credentialModal.classList.remove('open'); credentialModal.setAttribute('aria-hidden','true'); };
  document.querySelectorAll('.credential-card').forEach(card => card.addEventListener('click', () => {
    title.textContent = card.dataset.title;
    issuer.textContent = `${card.dataset.issuer} · ${card.dataset.date}`;
    detail.textContent = card.dataset.detail;
    credentialModal.classList.add('open'); credentialModal.setAttribute('aria-hidden','false');
  }));
  credentialModal.querySelector('.modal-close').addEventListener('click', close);
  credentialModal.addEventListener('click', event => { if (event.target === credentialModal) close(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') close(); });
}

// Motion system: reveal sections as they enter view, highlight active section,
// and give cards/buttons a small tactile wiggle on tap/click.
const revealTargets = document.querySelectorAll('.section-kicker, .section-heading, .section-grid, .education-card, .skill-card, .project-card, .achievement-card, .evidence-item, .credential-card, .timeline-item, .contact-section h2');
revealTargets.forEach((el, index) => {
  el.classList.add('js-reveal');
  el.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
});
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach(el => revealObserver.observe(el));
} else {
  revealTargets.forEach(el => el.classList.add('is-visible'));
}

const sections = [...document.querySelectorAll('main section[id]')];
const navLinks = [...document.querySelectorAll('.nav a[href^="#"]')];
if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
      }
    });
  }, { rootMargin: '-35% 0px -55% 0px' });
  sections.forEach(section => sectionObserver.observe(section));
}

document.querySelectorAll('.skill-card, .project-card, .achievement-card, .credential-card, .education-card, .evidence-item, .timeline-item, .button, .nav a').forEach(el => {
  el.addEventListener('click', () => {
    el.classList.remove('tap-wiggle');
    void el.offsetWidth;
    el.classList.add('tap-wiggle');
    window.setTimeout(() => el.classList.remove('tap-wiggle'), 460);
  });
});


// Photo gallery lightbox
const galleryLightbox = document.getElementById('galleryLightbox');
if (galleryLightbox) {
  const lightboxImage = galleryLightbox.querySelector('img');
  const lightboxCaption = galleryLightbox.querySelector('p');
  const closeGallery = () => { galleryLightbox.classList.remove('open'); galleryLightbox.setAttribute('aria-hidden','true'); lightboxImage.src=''; };
  document.querySelectorAll('.gallery-image-button').forEach(button => button.addEventListener('click', () => {
    const image = button.querySelector('img');
    const caption = button.closest('.evidence-item').querySelector('figcaption').innerText;
    lightboxImage.src = image.src; lightboxImage.alt = image.alt; lightboxCaption.textContent = caption;
    galleryLightbox.classList.add('open'); galleryLightbox.setAttribute('aria-hidden','false');
  }));
  galleryLightbox.querySelector('.gallery-lightbox-close').addEventListener('click', closeGallery);
  galleryLightbox.addEventListener('click', event => { if (event.target === galleryLightbox) closeGallery(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeGallery(); });
}
