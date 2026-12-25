const root = document.documentElement;
const toggle = document.getElementById('theme');
const preference = window.matchMedia('(prefers-color-scheme: dark)');
let chosen;
try { chosen = localStorage.getItem('portfolio-theme'); } catch {}
function applyTheme() {
  const theme = chosen || (preference.matches ? 'dark' : 'light');
  root.dataset.theme = theme;
  toggle.textContent = theme === 'dark' ? 'Light theme' : 'Dark theme';
}
toggle.addEventListener('click', () => {
  chosen = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('portfolio-theme', chosen); } catch {}
  applyTheme();
});
preference.addEventListener('change', applyTheme);
applyTheme();
toggle.hidden = false;
