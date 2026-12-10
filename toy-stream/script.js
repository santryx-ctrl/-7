// Данные для поп-апа
const games = {
  design: {t:'Design Masters', p:'Станьте дизайнером интерьеров! Проходите уровни матч-3, создавайте собственные дизайны и интерьеры, следите за историей и знакомьтесь с персонажами.', i:'images/design-masters.jpg'},
  makeup: {t:'Perfect Makeup 3D', p:'Добро пожаловать в мир макияжа! Выбирайте кисти, цвета и оттенки губной помады, подводки для глаз и пудры, чтобы добиться превосходного результата.', i:'images/perfect-makeup.jpg'},
  escape: {t:'Escape Masters', p:'Совершите идеальный побег! Спаси напарников, собери сокровища и прокопай путь к свободе, но опасайся ловушек.', i:'images/escape-masters.jpg'},
  hit:    {t:'Hitmasters', p:'Стань стрелком и срази всех врагов! Целься метко, используй объекты на уровнях и не дай никому спастись! Открывай новое оружие, пополняй свой арсенал и проходи головоломки.', i:'images/hitmasters.jpg'}
};
const popup = document.getElementById('popup');
document.querySelectorAll('[data-popup]').forEach(b => b.addEventListener('click', () => {
  const g = games[b.dataset.popup];
  document.getElementById('pTitle').textContent = g.t;
  document.getElementById('pText').textContent = g.p;
  const img = document.getElementById('pImg'); img.src = g.i; img.alt = g.t;
  popup.showModal();
}));
document.getElementById('popupClose').addEventListener('click', () => popup.close());
popup.addEventListener('click', e => { if (e.target === popup) popup.close(); });

// Слайдер «Последние проекты»
const cards = document.getElementById('cards');
const step = () => cards.querySelector('.card').offsetWidth + 40;
document.getElementById('next').addEventListener('click', () => cards.scrollBy({left: step(), behavior: 'smooth'}));
document.getElementById('prev').addEventListener('click', () => cards.scrollBy({left: -step(), behavior: 'smooth'}));

// Индикатор разделов справа
const labels = {hero:'наши работы', games:'ИГРы', projects:'проекты'};
const dots = document.querySelectorAll('.pager__dots i');
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) {
    dots.forEach(d => d.classList.toggle('is-active', d.dataset.s === e.target.id));
    document.getElementById('pagerLabel').textContent = labels[e.target.id];
  }
}), {threshold:.4});
['hero','games','projects'].forEach(id => io.observe(document.getElementById(id)));
