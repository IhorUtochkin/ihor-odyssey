// Day side / night side. The choice is remembered in this browser.
export function initTheme(onChange?: (day: boolean) => void) {
  const root = document.documentElement;
  const apply = (day: boolean, animate: boolean) => {
    if (animate) { root.classList.add('theme-anim'); setTimeout(() => root.classList.remove('theme-anim'), 900); }
    if (day) root.dataset.theme = 'day'; else delete root.dataset.theme;
    try { localStorage.setItem('iu-theme', day ? 'day' : 'night'); } catch {}
    document.querySelectorAll<HTMLElement>('[data-theme-toggle]').forEach((b) => b.setAttribute('aria-label', day ? 'Switch to night side' : 'Switch to day side'));
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', day ? '#ece3d2' : '#05060a');
    onChange?.(day);
  };
  apply(root.dataset.theme === 'day', false);
  document.querySelectorAll('[data-theme-toggle]').forEach((b) => b.addEventListener('click', () => apply(root.dataset.theme !== 'day', true)));
}
export const isDay = () => document.documentElement.dataset.theme === 'day';
