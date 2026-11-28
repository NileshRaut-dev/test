// Fills in the Status section so the page shows whether its assets loaded.
(function () {
  var cssLoaded =
    getComputedStyle(document.documentElement)
      .getPropertyValue('--css-loaded')
      .trim() === '1';
  if (cssLoaded) {
    document.getElementById('css-dot').classList.add('ok');
  }

  document.getElementById('js-dot').classList.add('ok');
  document.getElementById('js-text').textContent = 'JavaScript running';

  document.getElementById('loaded-at').textContent =
    'Page loaded at ' + new Date().toLocaleString();
})();
