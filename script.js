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
