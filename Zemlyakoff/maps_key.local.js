window.GOOGLE_MAPS_API_KEY = "AIzaSyClgwKKCKlY_sCmqe_i9_vUcFIvAVtrmMI";
(function () {
  function injectMobileAssets() {
    var h = document.head || document.documentElement;
    if (!document.getElementById('zml-mobile-css')) {
      var l = document.createElement('link');
      l.id = 'zml-mobile-css';
      l.rel = 'stylesheet';
      l.href = 'mobile-app.css?v=7';
      h.appendChild(l);
    }
    if (!document.getElementById('zml-mobile-js')) {
      var s = document.createElement('script');
      s.id = 'zml-mobile-js';
      s.src = 'mobile-app.js?v=7';
      s.onload = function () {
        if (!document.getElementById('zml-v2-core')) {
          var s2 = document.createElement('script');
          s2.id = 'zml-v2-core';
          s2.src = 'zml-v2-core.js?v=7';
          h.appendChild(s2);
        }
      };
      h.appendChild(s);
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectMobileAssets);
  } else {
    injectMobileAssets();
  }
})();
