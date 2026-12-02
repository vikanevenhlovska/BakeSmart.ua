/* BakeSmart.ua, самостійна робота: SPA-маршрутизація на hash-адресах.
   Сайт складається з 7 сторінок (views): home, recipes, calculator, products, about, contacts, account.
   Кожна сторінка — це група секцій з атрибутом data-view. Адреса вигляду #/recipes відкриває сторінку,
   а адреса з id секції (наприклад #calculator, #hero-search) відкриває сторінку, де ця секція розташована, і прокручує до неї.
   Початковий маршрут виставляє маленький inline-скрипт у <head>, щоб не було «блимання» всієї сторінки. */
(function () {
  'use strict';

  var BASE_TITLE = 'BakeSmart.ua: рецепти випічки та калькулятор форм';
  var ROUTES = {
    home: 'Головна',
    recipes: 'Рецепти випічки',
    calculator: 'Калькулятор форм і порцій',
    products: 'Продукти та заміни',
    about: 'Відгуки та про нас',
    contacts: 'Контакти',
    account: 'Акаунт і правова інформація'
  };
  var root = document.documentElement;
  var firstRun = true;

  function currentRoute() {
    var r = root.getAttribute('data-route');
    return ROUTES[r] ? r : 'home';
  }

  /* Розбирає location.hash: повертає { route, target, unknown } */
  function parseHash() {
    var h = location.hash.slice(1);
    try { h = decodeURIComponent(h); } catch (e) { /* залишаємо як є */ }
    if (h.charAt(0) === '/') {                          // #/recipes
      var name = h.slice(1).replace(/\/+$/, '') || 'home';
      return ROUTES[name] ? { route: name, target: null } : { route: 'home', target: null, unknown: true };
    }
    if (!h) return { route: 'home', target: null };     // порожня адреса = головна
    var el = document.getElementById(h);
    if (!el) return { route: currentRoute(), target: null };
    var view = el.closest('[data-view]');               // секція належить певній сторінці
    return { route: view ? view.getAttribute('data-view') : currentRoute(), target: el };
  }

  function focusHeading(route) {
    var first = document.querySelector('main > [data-view="' + route + '"]');
    var h = first && first.querySelector('h1, h2');
    if (!h) return;
    h.setAttribute('tabindex', '-1');                   // фокус для скрінрідерів і клавіатури після переходу
    h.focus({ preventScroll: true });
  }

  function apply() {
    var p = parseHash();
    if (p.unknown) {                                    // невідомий маршрут: показуємо головну й виправляємо адресу
      try { history.replaceState(null, '', '#/'); } catch (e) { /* ігноруємо */ }
    }
    var changed = p.route !== root.getAttribute('data-route');
    root.setAttribute('data-route', p.route);
    document.title = p.route === 'home' ? BASE_TITLE : ROUTES[p.route] + ' | BakeSmart.ua';

    Array.prototype.forEach.call(document.querySelectorAll('[data-route-link]'), function (a) {
      if (a.getAttribute('data-route-link') === p.route) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });

    if (changed && !firstRun) {
      if (p.target) p.target.scrollIntoView();          // перехід до конкретної секції нової сторінки
      else window.scrollTo(0, 0);                        // перехід на нову сторінку: починаємо зверху
      focusHeading(p.route);
    } else if (changed && p.target) {
      p.target.scrollIntoView();
    }
    firstRun = false;
  }

  window.addEventListener('hashchange', apply);
  apply();
})();
