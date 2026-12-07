(function initTheme() {
var storageKey = 'vk-theme';
var theme = null;
try {
var saved = window.localStorage.getItem(storageKey);
if (saved === 'light' || saved === 'dark') {
theme = saved;
}
} catch (err) {
}
if (!theme) {
var prefersDark =
typeof window.matchMedia === 'function' &&
window.matchMedia('(prefers-color-scheme: dark)').matches;
theme = prefersDark ? 'dark' : 'light';
}
document.documentElement.dataset.theme = theme;
})();
