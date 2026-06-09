// NAV scroll effect
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

// Mobile menu
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');
burger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
  document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
});
document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// Menu data
const menuData = {
  cold: [
    { name: 'Тартар из говядины', price: '890 ₽', desc: 'Говядина prime, каперсы, желток, горчица дижонская', tag: 'Хит' },
    { name: 'Крудо из морского гребешка', price: '1 100 ₽', desc: 'Гребешок, юзу, дайкон, икра тобико, соус понзу', tag: null },
    { name: 'Свекольный карпаччо', price: '650 ₽', desc: 'Запечённая свёкла, козий сыр, грецкий орех, арония', tag: 'Вегетарианское' },
    { name: 'Брускетта с угрём', price: '780 ₽', desc: 'Ржаной хлеб, копчёный угорь, крем-сыр, микрогрин', tag: null },
    { name: 'Сашими микс', price: '1 450 ₽', desc: 'Лосось, тунец, хамачи, гребешок — 12 позиций', tag: null },
    { name: 'Паштет из фуа-гра', price: '960 ₽', desc: 'Фуа-гра, бриошь, конфитюр из инжира, хрустящий бекон', tag: null },
  ],
  hot: [
    { name: 'Утиная грудка', price: '1 350 ₽', desc: 'Конфи из утки, вишнёвый соус, пюре из пастернака', tag: 'Хит' },
    { name: 'Рибай 350г', price: '3 200 ₽', desc: 'Black Angus prime, соус демигляс, картофель фри', tag: 'Гриль' },
    { name: 'Дорада на пару', price: '1 680 ₽', desc: 'Дорада, шпинат, лимонное масло, томаты конфи', tag: null },
    { name: 'Ризотто с белыми грибами', price: '890 ₽', desc: 'Карнароли, белые грибы, трюфельное масло, пармезан', tag: 'Вегетарианское' },
    { name: 'Каре ягнёнка', price: '2 100 ₽', desc: 'Каре ягнёнка, соус чимичурри, овощи гриль', tag: null },
    { name: 'Паста с трюфелем', price: '1 100 ₽', desc: 'Свежая паста, чёрный трюфель, пармезан, масло', tag: null },
  ],
  dessert: [
    { name: 'Крем-брюле', price: '450 ₽', desc: 'Классический ванильный, карамельная корочка', tag: null },
    { name: 'Шоколадная лава', price: '520 ₽', desc: 'Горький шоколад 72%, ванильное мороженое', tag: 'Хит' },
    { name: 'Тирамису', price: '480 ₽', desc: 'Маскарпоне, эспрессо, савоярди, какао', tag: null },
    { name: 'Тарт татен', price: '490 ₽', desc: 'Яблочный тарт, карамель, взбитые сливки', tag: 'Сезонное' },
    { name: 'Сорбе из юзу', price: '380 ₽', desc: 'Юзу, имбирь, шисо — освежающий финал', tag: 'Веган' },
    { name: 'Сырная тарелка', price: '1 200 ₽', desc: '5 видов сыра, мёд, грецкий орех, виноград', tag: null },
  ],
  drinks: [
    { name: 'Авторский лимонад', price: '320 ₽', desc: 'Лимон, базилик, имбирь, тоник — на выбор 6 вкусов', tag: null },
    { name: 'Матча латте', price: '290 ₽', desc: 'Церемониальная матча, овсяное молоко', tag: null },
    { name: 'Холодный чай', price: '280 ₽', desc: 'Улун, перо мяты, личи — 750 мл', tag: null },
    { name: 'Вино бокал', price: 'от 450 ₽', desc: 'Подбор сомелье под блюдо, более 80 позиций', tag: null },
    { name: 'Коктейльная карта', price: 'от 550 ₽', desc: 'Авторские коктейли от бар-менеджера', tag: null },
    { name: 'Безалкогольный микс', price: '380 ₽', desc: 'Комбуча, колд-брю, натуральные соки', tag: 'Здоровое' },
  ],
};

function renderMenu(cat) {
  const grid = document.getElementById('menuGrid');
  grid.innerHTML = menuData[cat].map(item => `
    <div class="menu__item">
      <div class="menu__item-header">
        <span class="menu__item-name">${item.name}</span>
        <span class="menu__item-price">${item.price}</span>
      </div>
      <p class="menu__item-desc">${item.desc}</p>
      ${item.tag ? `<span class="menu__item-tag">${item.tag}</span>` : ''}
    </div>
  `).join('');
}

document.querySelectorAll('.menu__tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.menu__tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    renderMenu(tab.dataset.cat);
  });
});

renderMenu('cold');

// Date input min = today
const dateInput = document.getElementById('date');
const today = new Date().toISOString().split('T')[0];
dateInput.min = today;

// Form submit
const reserveForm = document.getElementById('reserveForm');
const modal = document.getElementById('modal');
const modalClose = document.getElementById('modalClose');

reserveForm.addEventListener('submit', e => {
  e.preventDefault();
  modal.classList.add('open');
});

modalClose.addEventListener('click', () => {
  modal.classList.remove('open');
  reserveForm.reset();
});

modal.addEventListener('click', e => {
  if (e.target === modal) modal.classList.remove('open');
});

// Intersection Observer for subtle entrance animations
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.about__grid, .reserve__inner, .contact__grid').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
  observer.observe(el);
});
