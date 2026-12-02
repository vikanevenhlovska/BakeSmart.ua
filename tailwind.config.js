/** Конфіг Tailwind CSS v3 для справжньої збірки через CLI (css/tailwind.css уже зібрано вручну з тих самих утиліт) */
module.exports = {
  content: ['./index.html', './assets/js/**/*.js'],
  darkMode: ['selector', '[data-theme="dark"]'],   // dark: працює, коли на <html> стоїть data-theme="dark" (зберігається в localStorage)
  theme: { extend: {} },
  plugins: []
};