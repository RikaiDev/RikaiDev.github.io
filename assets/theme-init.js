/* Apply persisted display preferences before first paint. */
(function () {
  try {
    var root = document.documentElement;
    var storedTheme = localStorage.getItem('rk-theme');
    var systemDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (storedTheme === 'sumi' || (storedTheme !== 'washi' && systemDark)) {
      root.setAttribute('data-theme', 'sumi');
    }
    if (root.dataset.pageLanguageMode === 'toggle' && localStorage.getItem('rk-lang') === 'zh') {
      root.setAttribute('data-lang', 'zh');
      root.setAttribute('lang', 'zh-Hant');
    }
  } catch (_) {}
})();
