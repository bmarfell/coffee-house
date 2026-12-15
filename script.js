const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuButton.addEventListener('click', () => {
  const expanded = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(expanded));
  menuButton.setAttribute('aria-label', expanded ? 'Закрыть меню' : 'Открыть меню');
});

nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Открыть меню');
  });
});

document.querySelector('#contactForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const name = document.querySelector('#name').value.trim();
  const email = document.querySelector('#email').value.trim();
  const message = document.querySelector('#message').value.trim();
  const status = document.querySelector('#formStatus');

  if (!name || !email || !message) {
    status.textContent = 'Заполни, пожалуйста, все поля.';
    return;
  }
  if (!email.includes('@') || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    status.textContent = 'Проверь адрес электронной почты.';
    return;
  }

  status.textContent = 'Данные проверены. Открываем почтовое приложение…';
  const subject = encodeURIComponent('Сообщение с сайта COFFEE HOUSE');
  const body = encodeURIComponent(`Имя: ${name}\nEmail: ${email}\n\n${message}`);
  window.location.href = `mailto:hello@coffeehouse.example?subject=${subject}&body=${body}`;
});
