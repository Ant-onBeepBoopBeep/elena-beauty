const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
function closeMenu() { nav.classList.remove('is-open'); menu.setAttribute('aria-expanded', 'false'); menu.setAttribute('aria-label', 'Открыть меню'); }
menu.addEventListener('click', () => { const opened = nav.classList.toggle('is-open'); menu.setAttribute('aria-expanded', String(opened)); menu.setAttribute('aria-label', opened ? 'Закрыть меню' : 'Открыть меню'); });
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
document.addEventListener('click', event => { if (!event.target.closest('.header')) closeMenu(); });
const track = document.querySelector('.service-track');
const slides = [...track.querySelectorAll('.service-slide')];
const dots = [...document.querySelectorAll('[data-slide]')];
const previous = document.querySelector('.carousel-prev');
const next = document.querySelector('.carousel-next');
const status = document.querySelector('.carousel-status');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let activeSlide = 0;
function showSlide(index) {
  const target = Math.max(0, Math.min(slides.length - 1, index));
  track.scrollTo({ left: slides[target].offsetLeft - slides[0].offsetLeft, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
}
function updateSlide() {
  const index = slides.reduce((nearest, slide, i) => Math.abs(slide.offsetLeft - slides[0].offsetLeft - track.scrollLeft) < Math.abs(slides[nearest].offsetLeft - slides[0].offsetLeft - track.scrollLeft) ? i : nearest, 0);
  activeSlide = index;
  dots.forEach((dot, i) => { if (i === index) dot.setAttribute('aria-current', 'true'); else dot.removeAttribute('aria-current'); });
  previous.disabled = index === 0;
  next.disabled = index === slides.length - 1;
  status.textContent = `${slides[index].querySelector('h3').textContent} — ${index + 1} из ${slides.length}`;
}
previous.addEventListener('click', () => showSlide(activeSlide - 1));
next.addEventListener('click', () => showSlide(activeSlide + 1));
dots.forEach((dot, i) => dot.addEventListener('click', () => showSlide(i)));
track.addEventListener('scroll', updateSlide, { passive: true });
track.addEventListener('keydown', event => {
  if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
    event.preventDefault();
    showSlide(activeSlide + (event.key === 'ArrowRight' ? 1 : -1));
  }
});
new ResizeObserver(() => { track.scrollTo({ left: slides[activeSlide].offsetLeft - slides[0].offsetLeft, behavior: 'instant' }); }).observe(track);
