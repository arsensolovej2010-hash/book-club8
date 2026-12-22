// Об’єкт і масив (синтаксис, типи даних, оператори)
const club = { name: «Сторінка», activeColor: «#7c3f2c», altColor: «#1f5a4f» };
let isAltTheme = false;

// DOM та обробка події кліку (зміна стилів)
const cover = document.getElementById(«cover»);
const themeBtn = document.getElementById(«themeBtn»);

function toggleCoverStyle() {
  isAltTheme = !isAltTheme;
  cover.style.background = isAltTheme ? club.altColor : «#2d4356»;
  themeBtn.style.background = isAltTheme ? club.altColor : club.activeColor;
  console.log(«Змінено тему обкладинки:», isAltTheme ? «альтернативна» : «базова»);
}

themeBtn.addEventListener(«click», toggleCoverStyle);

// Підсвічування карток при наведенні
document.querySelectorAll(«.card»).forEach((card) => {
  card.addEventListener(«mouseenter», () => (card.style.borderColor = club.activeColor));
  card.addEventListener(«mouseleave», () => (card.style.borderColor = «#e0d6c8»));
});

// Динамічне створення елемента з форми
const form = document.getElementById(«bookForm»);
const archiveGrid = document.getElementById(«archiveGrid»);

function addBookCard(title, author) {
  const card = document.createElement(«article»);
  card.className = «card»;
  card.innerHTML = <b>${title}</b><p>${author} • ★ 5.0</p>;
  archiveGrid.append(card);
  console.log(«Додано книгу:», { title, author });
}

form.addEventListener(«submit», (e) => {
  e.preventDefault();
  const title = document.getElementById(«titleInput»).value.trim();
  const author = document.getElementById(«authorInput»).value.trim();
  if (!title || !author) return;
  addBookCard(title, author);
  form.reset();
});