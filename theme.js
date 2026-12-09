(function() {
  const root = document.documentElement;
  const prefersLight = window.matchMedia('(prefers-color-scheme: light)');

  function followBrowserTheme() {
    root.dataset.theme = prefersLight.matches ? 'light' : 'dark';
  }

  followBrowserTheme();

  document.addEventListener('DOMContentLoaded', function() {
    const button = document.querySelector('.theme-switcher');

    function updateLabel() {
      const label = root.dataset.theme === 'dark' ? button.dataset.labelLight : button.dataset.labelDark;
      button.setAttribute('aria-label', label);
      button.title = label;
    }

    updateLabel();
    button.addEventListener('click', function() {
      root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      updateLabel();
    });

    prefersLight.addEventListener('change', function() {
      followBrowserTheme();
      updateLabel();
    });

    window.addEventListener('pageshow', function(event) {
      if (event.persisted) {
        followBrowserTheme();
        updateLabel();
      }
    });
  });
})();
