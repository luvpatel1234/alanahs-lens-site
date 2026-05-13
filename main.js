import { services, portfolio, testimonials } from './data.js';

gsap.registerPlugin(ScrollTrigger);

function renderServices() {
  const grid = document.getElementById('servicesGrid');
  grid.innerHTML = services.map(s => `
    <div class="service-card">
      <img src="${s.img}" alt="${s.title}" loading="lazy" class="absolute inset-0 w-full h-full object-cover"/>
      <div class="overlay">
        <i data-lucide="${s.icon}" class="w-6 h-6 text-softgold mb-3"></i>
        <p class="text-xs tracking-[0.25em] uppercase text-softgold">${s.tag}</p>
        <h3 class="font-serif text-3xl md:text-4xl text-white mt-2 font-light">${s.title}</h3>
        <p class="service-desc text-cream/85 text-sm leading-relaxed">${s.desc}</p>
        <div class="gold-line"></div>
      </div>
    </div>
  `).join('');
}

function renderPortfolio(filter = 'All') {
  const cats = ['All', ...new Set(portfolio.map(p => p.cat))];
  const filters = document.getElementById('filters');
  filters.innerHTML = cats.map(c => `<button class="filter-btn ${c === filter ? 'active' : ''}" data-cat="${c}">${c}</button>`).join('');
  filters.querySelectorAll('.filter-btn').forEach(b => b.addEventListener('click', () => renderPortfolio(b.dataset.cat)));

  const items = filter === 'All' ? portfolio : portfolio.filter(p => p.cat === filter);
  const masonry = document.getElementById('masonry');
  masonry.innerHTML = items.map(p => `
    <div class="masonry-item" data-src="${p.img}">
      <img src="${p.img}" alt="${p.label}" loading="lazy"/>
      <span class="label">${p.label}</span>
    </div>
  `).join('');
  masonry.querySelectorAll('.masonry-item').forEach(el => {
    el.addEventListener('click', () => openLightbox(el.dataset.src));
  });
}

function renderTestimonials() {
  const grid = document.getElementById('testimonialsGrid');
  grid.innerHTML = testimonials.map((t, i) => `
    <div class="testimonial-card reveal" style="transition-delay:${i * 80}ms">
      <div class="flex gap-1 mb-5 text-gold">
        ${'<i data-lucide="star" class="w-4 h-4 fill-current"></i>'.repeat(5)}
      </div>
      <p class="font-serif text-xl leading-relaxed text-ink italic mb-6">"${t.text}"</p>
      <div class="border-t border-ink/10 pt-5">
        <p class="font-medium text-ink">${t.name}</p>
        <p class="text-xs tracking-[0.2em] uppercase text-gold mt-1">${t.service}</p>
      </div>
    </div>
  `).join('');
}

function openLightbox(src) {
  const lb = document.getElementById('lightbox');
  document.getElementById('lbImg').src = src;
  lb.classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  document.getElementById('lightbox').classList.remove('active');
  document.body.style.overflow = '';
}

function initNav() {
  const nav = document.getElementById('navbar');
  const menuBtn = document.getElementById('menuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 80) nav.classList.add('nav-scrolled');
    else nav.classList.remove('nav-scrolled');
  });
  menuBtn.addEventListener('click', () => mobileMenu.classList.toggle('hidden'));
  mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileMenu.classList.add('hidden')));
}

function initReveal() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
}

function initHero() {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  tl.to('.hero-fade', { opacity: 1, y: 0, duration: 1.2, stagger: 0.15, delay: 0.3 })
    .to('.hero-title', { opacity: 1, y: 0, duration: 1.4 }, 0.5);

  gsap.to('#heroImg', {
    yPercent: 15,
    ease: 'none',
    scrollTrigger: { trigger: '#home', start: 'top top', end: 'bottom top', scrub: true }
  });
}

function initForm() {
  const form = document.getElementById('bookForm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    document.getElementById('formMsg').classList.remove('hidden');
    form.reset();
    setTimeout(() => document.getElementById('formMsg').classList.add('hidden'), 5000);
  });
}

function init() {
  renderServices();
  renderPortfolio();
  renderTestimonials();
  initNav();
  initHero();
  initReveal();
  initForm();
  document.getElementById('lbClose').addEventListener('click', closeLightbox);
  document.getElementById('lightbox').addEventListener('click', (e) => { if (e.target.id === 'lightbox') closeLightbox(); });
  setTimeout(() => lucide.createIcons(), 50);
}

init();
