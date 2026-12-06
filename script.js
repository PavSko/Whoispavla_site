// Menu
const menuBtn = document.querySelector('.menu-btn');
const menu = document.getElementById('menu');
menuBtn.addEventListener('click', () => {
  const open = menu.hidden;
  menu.hidden = !open;
  menuBtn.setAttribute('aria-expanded', String(open));
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  menu.hidden = true;
  menuBtn.setAttribute('aria-expanded', 'false');
}));
document.addEventListener('click', e => {
  if (!menu.hidden && !menu.contains(e.target) && e.target !== menuBtn) {
    menu.hidden = true;
    menuBtn.setAttribute('aria-expanded', 'false');
  }
});

// Tabs
const tabs = document.querySelectorAll('[role="tab"]');
tabs.forEach(tab => tab.addEventListener('click', () => {
  tabs.forEach(t => {
    const selected = t === tab;
    t.setAttribute('aria-selected', String(selected));
    document.getElementById(t.getAttribute('aria-controls')).hidden = !selected;
  });
}));

// References slider
const slides = [...document.querySelectorAll('.slides img')];
const dotsBox = document.querySelector('.dots');
let current = 0;
const dots = slides.map((_, i) => {
  const d = document.createElement('button');
  d.setAttribute('aria-label', 'Show reference ' + (i + 1));
  d.addEventListener('click', () => show(i));
  dotsBox.appendChild(d);
  return d;
});
function show(i) {
  current = (i + slides.length) % slides.length;
  slides.forEach((s, j) => s.classList.toggle('active', j === current));
  dots.forEach((d, j) => d.setAttribute('aria-selected', String(j === current)));
}
document.querySelector('.slider-btn.prev').addEventListener('click', () => show(current - 1));
document.querySelector('.slider-btn.next').addEventListener('click', () => show(current + 1));
show(0);
