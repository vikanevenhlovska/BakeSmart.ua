# BakeSmart.ua
Project for web design and development lab course featuring baking calculator and recipe catalog.

# BakeSmart.ua: форма зворотного зв'язку

Лабораторна робота №9: адаптивна форма (HTML5 + Tailwind CSS) із клієнтською валідацією (Vanilla JS).

## Проєкт
Українська платформа для випічки: рецепти, точні пропорції та зручні сервіси для домашніх кондитерів.

## Структура
- `index.html`: лендинг, форма `#feedbackForm` і модальне вікно `#successModal`
- `css/style.css`: стилі та UI-стани (normal / focus / error / success)
- `assets/js/validation.js`: RegEx, функції валідації, керування станами, submit
- `assets/js/widget.js`: логіка калькулятора форм (ЛР №11)

## Правила валідації форми
| Поле | Правило |
|---|---|
| Ім'я | 2–50 символів, мінімум 2 літери, без цифр і спецсимволів |
| Email | Коректний формат `user@domain.tld` |
| Телефон | Формат `+380` і рівно 9 цифр (`0501234567` автоматично приводиться до `+380501234567`) |
| Повідомлення | Не менше 10 символів |
| Згода | Обов'язково `checked` |

## Примітка
Дані нікуди не надсилаються на сервер: це імітація успішного надсилання після успішного проходження клієнтської валідації.

# ЛР №11: інтерактивний віджет і Edge Cases

Віджет: **калькулятор пропорцій та форм** (секція `#calculator`). Логіка в `assets/js/widget.js` (Vanilla JS, IIFE без глобальних змінних).

## Параметри, що впливають на результат
| Параметр | Елемент | Значення | Вплив |
|---|---|---|---|
| Рецепт | `select` | 6 рецептів | інгредієнти, форма й кількість порцій з рецепта, алергени |
| Режим | кнопки `.modes` | за формою / за порціями | спосіб розрахунку коефіцієнта |
| Тип форми (рецепт і ваша) | `select` | кругла / квадратна / прямокутна | формула площі |
| Розміри форми | `input number` | 5–80 см, крок 0,5 | площа → коефіцієнт |
| Порції (рецепт і потрібно) | `input number` | 1–100, цілі | коефіцієнт = потрібно / у рецепті |

Формула: `коефіцієнт = площа вашої форми / площа форми з рецепта` (або `порції_потрібно / порції_у_рецепті`), кількість інгредієнта = `базова вага × коефіцієнт`.

## Захист (Defensive Programming)
1. HTML5: `type="number"`, `min`, `max`, `step`, `required`.
2. JavaScript: `readNumber()` відсікає порожнє значення, текст, `NaN`, `Infinity`; `inRange()` перевіряє діапазон; дробові порції округлюються до цілих; невідоме значення `select` скидається до «Кругла»; весь розрахунок у `try/catch`; якщо потрібного DOM-елемента немає, віджет вимикається з попередженням у консоль.
3. Безпечний вивід: результат формується через `textContent` / `createElement`, без `innerHTML`.
4. UI: помилка під полем (`aria-describedby`, `aria-invalid`), червона рамка `!border-red-500` (Tailwind), підсумкове повідомлення в `#err`.


# ЛР №12: аудит, оптимізація та CI/CD

- **Performance:** `defer` для скриптів Swiper, Fancybox, Typed.js і `plugins.js`; CSS Fancybox підвантажується неблокуючи; `preload="metadata"` для відео в Hero; прибрано `fetchpriority="high"` з логотипа (пріоритет мають Hero-зображення); кешування статики через `vercel.json`.
- **Accessibility:** елементи керування мінімум 48 × 48 px; контраст зірок відгуків ≥ 4,5:1; унікальні `aria-label` для 12 посилань «Знайти рецепти».
- **SEO:** змістовний `<title>`, `canonical`, Open Graph, `twitter:card`, `theme-color`, `robots.txt`, `sitemap.xml`.
- **Best Practices:** відео YouTube через `youtube-nocookie.com`; заголовки безпеки у `vercel.json`.
- **CI/CD:** `.github/workflows/deploy.yml` (перевірка файлів і синтаксису JS, далі деплой на Vercel). Потрібні секрети репозиторію: `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`.

## ЛР №12: оптимізація зображень і відео
- Фото рецептів: WebP 860 × 506 для карток і 1600 px для Fancybox (`*-large.webp`); Hero: `hero.webp` (1440) і `hero-800.webp` (мобільні); `hero.jpg` лишився лише для Open Graph.
- Відео Hero: 1280 × 720, без звуку, ≈ 0,6 МБ (було ≈ 20 МБ); підвантажується після події `load`, не запускається при «зменшити рух» та «економії трафіку».
- Шрифти Google і CSS Swiper підвантажуються неблокуючи; крапки пагінації мають зону натискання 40 × 48 px.

## ЛР №12: Tailwind без CDN
- `cdn.tailwindcss.com` (Play CDN: ≈ 124 КБ JS, блокує рендер, збільшує TBT, ставить cookie) замінено локальним `css/tailwind.css` (≈ 4 КБ: preflight + використані утиліти). Підключено після `css/style.css`.
- Якщо в розмітку додаються нові Tailwind-класи, файл можна перезібрати справжнім CLI: `npx tailwindcss@3.4.17 -c tailwind.config.js -i src/input.css -o css/tailwind.css --minify` (потрібен Node.js).
- Hero-картинка: `<picture><img fetchpriority="high">` замість CSS-фону (LCP). Swiper, Fancybox і Typed.js підвантажуються з CDN у `plugins.js` лише коли потрібні (менший TBT).

## Самостійна робота: фінальна версія
- **Структура (SPA з hash-маршрутизацією):** 7 сторінок в одному `index.html`: `#/` (Головна), `#/recipes` (Рецепти), `#/calculator` (Калькулятор), `#/products` (Продукти), `#/about` (Відгуки та про нас), `#/contacts` (Контакти), `#/account` (Акаунт і правова інформація). Маршрутизатор: `assets/js/router.js` (зміна `title`, `aria-current` у меню, перенос фокуса, обробка невідомих адрес). Адреси з id секцій (`#calculator`, `#hero-search`) теж відкривають потрібну сторінку.
- **Mock-дані:** рецепти й кроки приготування лежать у `data/data.json` і завантажуються асинхронно (`fetch` + `async/await`); якщо дані не завантажились, показується повідомлення з кнопкою «Спробувати знову». Для локального перегляду потрібен сервер (Live Server): `fetch` не працює з `file://`.
- **Dark/Light:** кнопка в шапці, вибір зберігається в `localStorage` (`bs-theme`); утиліти Tailwind `dark:` працюють через `darkMode: ['selector', '[data-theme="dark"]']` у `tailwind.config.js` (`dark:bg-black/80`, `dark:!border-red-400`, `dark:!border-green-400`).
- **Аналітика та SEO:** Vercel Web Analytics (`/_vercel/insights/script.js`; увімкнути в Vercel: Project → Analytics → Enable), повний набір Open Graph і Twitter Card.
- **CI/CD:** `.github/workflows/deploy.yml` додатково перевіряє наявність `router.js` і `data/data.json` та валідність JSON.
- **Версії файлів:** у `index.html` до CSS і JS додано `?v=4`; після змін збільшуйте номер, щоб браузер не брав старий кеш.