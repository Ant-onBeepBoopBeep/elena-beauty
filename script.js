// Add the real booking URL or phone before accepting appointment requests.
const CONTACT = { bookingUrl: '', phone: '' };
const dialog = document.querySelector('#booking');
const procedure = document.querySelector('#procedure');
const descriptions = {
  'Холодная плазма': 'Уход, направленный на омоложение и восстановление кожи. Возможность проведения и курс обсудим на консультации.',
  'Массажи лица и тела': 'Бережные массажные техники для ощущения гармонии и ухоженной кожи. Подберём подходящий вам уход.',
  'Пилинги': 'Обновление кожи и уход для её сияния. Вид и интенсивность процедуры подбираются индивидуально.',
  'Чистки лица': 'Профессиональное очищение и свежесть кожи. Подберём метод с учётом её состояния.',
  'Подбор индивидуального ухода': 'Подберём уход с учётом особенностей вашей кожи и ваших пожеланий.'
};
function updateProcedure() { document.querySelector('#procedure-description').textContent = descriptions[procedure.value]; }
document.querySelectorAll('[data-book]').forEach(button => button.addEventListener('click', () => {
  procedure.value = button.dataset.service || 'Подбор индивидуального ухода';
  updateProcedure();
  dialog.showModal();
}));
procedure.addEventListener('change', updateProcedure);
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) { const rect = dialog.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close(); } });
const contact = document.querySelector('#booking-contact');
if (CONTACT.bookingUrl || CONTACT.phone) {
  const link = document.createElement('a');
  link.className = 'button button-filled';
  link.href = CONTACT.bookingUrl || `tel:${CONTACT.phone.replace(/[^+\d]/g, '')}`;
  link.textContent = CONTACT.bookingUrl ? 'Перейти к записи' : `Позвонить ${CONTACT.phone}`;
  contact.append(link);
} else {
  const note = document.createElement('p');
  note.textContent = 'Контакты для записи скоро появятся. Онлайн-запись пока недоступна.';
  contact.append(note);
}
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
function closeMenu() { nav.classList.remove('is-open'); menu.setAttribute('aria-expanded', 'false'); menu.setAttribute('aria-label', 'Открыть меню'); }
menu.addEventListener('click', () => { const opened = nav.classList.toggle('is-open'); menu.setAttribute('aria-expanded', String(opened)); menu.setAttribute('aria-label', opened ? 'Закрыть меню' : 'Открыть меню'); });
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
document.addEventListener('click', event => { if (!event.target.closest('.header')) closeMenu(); });
const sticky = document.querySelector('.mobile-book');
new IntersectionObserver(entries => { sticky.classList.toggle('visible', !entries[0].isIntersecting); }, { threshold: 0 }).observe(document.querySelector('.hero'));
document.querySelector('#year').textContent = new Date().getFullYear();
