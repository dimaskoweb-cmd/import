(() => {
  'use strict';

  const SECTIONS = [
    {
      id: 'markets',
      icon: '🗺️',
      accent: '#8b6914',
      ru: { title: 'География', short: 'Карта', sub: 'Карта · 7 кластеров · 44 SKU' },
      en: { title: 'Geography', short: 'Map', sub: 'Map · 7 clusters · 44 SKUs' }
    },
    {
      id: 'importers',
      icon: '🏭',
      accent: '#4a6741',
      ru: { title: 'Производители', short: 'Заводы', sub: '30 заводов · 18 рычагов' },
      en: { title: 'Suppliers', short: 'Plants', sub: '30 plants · 18 leverage SKUs' }
    },
    {
      id: 'calendar',
      icon: '📅',
      accent: '#c27a10',
      ru: { title: 'Выставки', short: 'Выст.', sub: '10 событий · 2027–2028' },
      en: { title: 'Exhibitions', short: 'Events', sub: '10 events · 2027–2028' }
    },
    {
      id: 'strategy',
      icon: '🎯',
      accent: '#5c3d7a',
      ru: { title: 'Стратегия', short: 'Страт.', sub: 'Сценарии · SWOT · 30–60–90' },
      en: { title: 'Strategy', short: 'Strat.', sub: 'Scenarios · SWOT · 30-60-90' }
    },
    {
      id: 'downloads',
      icon: '📄',
      accent: '#6b4e0a',
      ru: { title: 'Документы', short: 'Доки', sub: 'PDF · Excel · CSV · JSON' },
      en: { title: 'Documents', short: 'Docs', sub: 'PDF · Excel · CSV · JSON' }
    },
    {
      id: 'cta',
      icon: '📞',
      accent: '#8b2020',
      ru: { title: 'Контакты', short: 'Контакт', sub: 'Dmitry Skobtsov · VIP-код' },
      en: { title: 'Contacts', short: 'Contact', sub: 'Dmitry Skobtsov · VIP code' }
    }
  ];

  const UI_TEXT = {
    ru: {
      homeShort: 'Обзор',
      back: '← Обзор',
      hubKicker: 'Выберите раздел аналитики',
      ctxShow: 'Паспорт отчёта и полный контекст ▾',
      ctxHide: 'Скрыть паспорт отчёта ▴',
      swipeHint: '← Листайте 18 точек переговорного рычага CN ↔ IN →',
      promoCode: 'Код',
      geoTabs: { routes: 'Маршруты', clusters: 'Кластеры (7)', skus: 'SKU (44)' },
      mapHide: '▴',
      mapShow: '🗺 ▾'
    },
    en: {
      homeShort: 'Home',
      back: '← Home',
      hubKicker: 'Choose analytics module',
      ctxShow: 'Report Passport & Full Context ▾',
      ctxHide: 'Hide Report Passport ▴',
      swipeHint: '← Swipe 18 CN ↔ IN negotiation leverage SKUs →',
      promoCode: 'Code',
      geoTabs: { routes: 'Routes', clusters: 'Clusters (7)', skus: 'SKUs (44)' },
      mapHide: '▴',
      mapShow: '🗺 ▾'
    }
  };

  let activeView = 'home';
  let activeGeoTab = 'routes';
  let mapCollapsed = false;
  let contextOpen = false;

  function getLang() {
    const enBtn = document.querySelector('.lang-btn[onclick*="en"]');
    return (enBtn && enBtn.classList.contains('active')) ? 'en' : 'ru';
  }

  function isMobile() {
    return window.matchMedia('(max-width: 860px)').matches;
  }

  function refreshGoogleMap() {
    const run = () => {
      try {
        if (window.google && window.google.maps && window.gMap) {
          window.google.maps.event.trigger(window.gMap, 'resize');
        }
        if (typeof window.renderLogisticsMap === 'function') {
          window.renderLogisticsMap();
        }
      } catch (_) {}
    };
    requestAnimationFrame(run);
    setTimeout(run, 180);
  }

  function buildMobileChrome() {
    document.body.classList.add('mob-shell');

    // 1. Top nav: add Back button (left) + Promo Code toggle button (right)
    const nav = document.querySelector('.nav');
    const promoBar = document.querySelector('.promo-bar');
    if (nav && !document.getElementById('mob-nav-back')) {
      const backBtn = document.createElement('button');
      backBtn.type = 'button';
      backBtn.id = 'mob-nav-back';
      backBtn.className = 'mob-nav-back';
      backBtn.addEventListener('click', () => setView('home', true));
      nav.insertBefore(backBtn, nav.firstChild);
    }

    if (nav && promoBar && !document.getElementById('mob-promo-toggle')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'mob-promo-toggle';
      btn.className = 'mob-promo-toggle';
      btn.innerHTML = '🔐 <span id="mob-promo-lbl">Код</span>';
      btn.addEventListener('click', () => {
        const open = promoBar.classList.toggle('mob-open');
        btn.classList.toggle('is-open', open);
        if (open) {
          const inp = document.getElementById('promoInput');
          if (inp) setTimeout(() => inp.focus(), 60);
        }
      });
      nav.appendChild(btn);
    }

    // 2. Permanent Bottom Navigation Bar (always reachable with 1 thumb)
    if (!document.getElementById('mob-bottom-nav')) {
      const bnav = document.createElement('nav');
      bnav.id = 'mob-bottom-nav';
      bnav.className = 'mob-bottom-nav';
      bnav.setAttribute('aria-label', 'Mobile navigation');
      document.body.appendChild(bnav);
    }

    // 3. First screen (Home): 6-key App Hub + Collapsible Context/Passport
    const heroContainer = document.querySelector('.hero .container');
    const heroGrid = document.querySelector('.hero .hero-grid');
    const kpiStrip = document.querySelector('.hero .kpi-strip');
    if (heroContainer && heroGrid && kpiStrip && !document.getElementById('mob-hub')) {
      const hub = document.createElement('div');
      hub.id = 'mob-hub';
      hub.className = 'mob-hub';
      hub.innerHTML = `
        <div class="mob-hub-kicker" id="mob-hub-kicker"></div>
        <div class="mob-hub-grid" id="mob-hub-grid"></div>
      `;

      const ctxBtn = document.createElement('button');
      ctxBtn.type = 'button';
      ctxBtn.id = 'mob-context-toggle';
      ctxBtn.className = 'mob-context-toggle';
      ctxBtn.setAttribute('aria-expanded', 'false');
      ctxBtn.addEventListener('click', () => {
        contextOpen = !contextOpen;
        heroGrid.classList.toggle('mob-open', contextOpen);
        ctxBtn.setAttribute('aria-expanded', String(contextOpen));
        renderLabels();
      });

      // Order on Home: Title -> KPI (2x2) -> 6 Keys -> Collapsible Passport/Context
      heroContainer.insertBefore(kpiStrip, heroGrid);
      heroContainer.insertBefore(hub, heroGrid);
      heroContainer.insertBefore(ctxBtn, heroGrid);
    }

    // 4. Section 01 (Geography): Wrap map controls + #logistics-map in sticky container
    const mapWrap = document.querySelector('#markets .cluster-svg-wrap');
    const mapControls = mapWrap && mapWrap.querySelector('.map-controls');
    const mapEl = document.getElementById('logistics-map');
    if (mapWrap && mapControls && mapEl && !document.getElementById('mob-sticky-map-box')) {
      const stickyBox = document.createElement('div');
      stickyBox.id = 'mob-sticky-map-box';
      stickyBox.className = 'mob-sticky-map-box';

      mapWrap.insertBefore(stickyBox, mapControls);
      stickyBox.appendChild(mapControls);
      stickyBox.appendChild(mapEl);

      // 3-tab switcher directly under pinned map + collapse toggle
      const geoTabs = document.createElement('div');
      geoTabs.id = 'mob-geo-tabs';
      geoTabs.className = 'mob-geo-tabs';
      geoTabs.innerHTML = `
        <button type="button" class="mob-geo-tab act" data-geo="routes" id="mob-geo-routes"></button>
        <button type="button" class="mob-geo-tab" data-geo="clusters" id="mob-geo-clusters"></button>
        <button type="button" class="mob-geo-tab" data-geo="skus" id="mob-geo-skus"></button>
        <button type="button" class="mob-map-collapse" id="mob-map-collapse" title="Свернуть/показать карту"></button>
      `;
      stickyBox.appendChild(geoTabs);

      geoTabs.querySelectorAll('.mob-geo-tab').forEach(btn => {
        btn.addEventListener('click', () => setGeoTab(btn.dataset.geo));
      });

      document.getElementById('mob-map-collapse').addEventListener('click', () => {
        mapCollapsed = !mapCollapsed;
        stickyBox.classList.toggle('is-collapsed', mapCollapsed);
        renderLabels();
        if (!mapCollapsed) refreshGoogleMap();
      });
    }

    // 5. Swipe hint above 18 leverage cards in Section 02
    const levGrid = document.getElementById('leverage-grid');
    if (levGrid && !document.getElementById('mob-swipe-hint')) {
      const hint = document.createElement('div');
      hint.id = 'mob-swipe-hint';
      hint.className = 'mob-swipe-hint';
      levGrid.parentNode.insertBefore(hint, levGrid);
    }

    document.body.setAttribute('data-geo-tab', activeGeoTab);
    renderLabels();
  }

  function setGeoTab(tab) {
    activeGeoTab = tab;
    document.body.setAttribute('data-geo-tab', tab);
    document.querySelectorAll('#mob-geo-tabs .mob-geo-tab').forEach(b => {
      b.classList.toggle('act', b.dataset.geo === tab);
    });
    // Auto-collapse map when browsing 44 SKUs, auto-expand when browsing Routes/Clusters
    const stickyBox = document.getElementById('mob-sticky-map-box');
    if (stickyBox) {
      mapCollapsed = (tab === 'skus');
      stickyBox.classList.toggle('is-collapsed', mapCollapsed);
      renderLabels();
      if (!mapCollapsed) refreshGoogleMap();
    }
    if (isMobile()) window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function renderLabels() {
    const lang = getLang();
    const T = UI_TEXT[lang] || UI_TEXT.ru;

    const navBack = document.getElementById('mob-nav-back');
    if (navBack) navBack.textContent = T.back;

    const kicker = document.getElementById('mob-hub-kicker');
    if (kicker) kicker.textContent = T.hubKicker;

    const grid = document.getElementById('mob-hub-grid');
    if (grid) {
      grid.innerHTML = SECTIONS.map(s => `
        <button type="button" class="mob-key" data-view="${s.id}" style="--key-accent:${s.accent}">
          <div class="mob-key-top">
            <span class="mob-key-ico">${s.icon}</span>
            <span class="mob-key-arr">›</span>
          </div>
          <div>
            <div class="mob-key-title">${s[lang].title}</div>
            <div class="mob-key-sub">${s[lang].sub}</div>
          </div>
        </button>
      `).join('');

      grid.querySelectorAll('.mob-key').forEach(btn => {
        btn.addEventListener('click', () => setView(btn.dataset.view, true));
      });
    }

    const bnav = document.getElementById('mob-bottom-nav');
    if (bnav) {
      const items = [
        { id: 'home', icon: '🏠', lbl: T.homeShort },
        ...SECTIONS.map(s => ({ id: s.id, icon: s.icon, lbl: s[lang].short }))
      ];
      bnav.innerHTML = items.map(it => `
        <button type="button" class="mob-bnav-btn${activeView === it.id ? ' act' : ''}" data-view="${it.id}">
          <span class="mob-bnav-ico">${it.icon}</span>
          <span class="mob-bnav-lbl">${it.lbl}</span>
        </button>
      `).join('');

      bnav.querySelectorAll('.mob-bnav-btn').forEach(btn => {
        btn.addEventListener('click', () => setView(btn.dataset.view, true));
      });
    }

    const gR = document.getElementById('mob-geo-routes');
    const gC = document.getElementById('mob-geo-clusters');
    const gS = document.getElementById('mob-geo-skus');
    const gCol = document.getElementById('mob-map-collapse');
    if (gR) gR.textContent = T.geoTabs.routes;
    if (gC) gC.textContent = T.geoTabs.clusters;
    if (gS) gS.textContent = T.geoTabs.skus;
    if (gCol) gCol.textContent = mapCollapsed ? T.mapShow : T.mapHide;

    const ctxBtn = document.getElementById('mob-context-toggle');
    if (ctxBtn) ctxBtn.textContent = contextOpen ? T.ctxHide : T.ctxShow;

    const sh = document.getElementById('mob-swipe-hint');
    if (sh) sh.textContent = T.swipeHint;

    syncAccessBadge();
  }

  function syncAccessBadge() {
    const toggleBtn = document.getElementById('mob-promo-toggle');
    const lbl = document.getElementById('mob-promo-lbl');
    const badge = document.getElementById('accessBadge');
    if (!toggleBtn || !lbl) return;

    const txt = (badge && badge.textContent) || '';
    const isFull = badge && badge.classList.contains('full');
    const isPreview = /PREVIEW/i.test(txt);
    const isVip = isFull || /VIP|ADMIN/i.test(txt);

    toggleBtn.classList.toggle('is-vip', isVip);
    if (isVip) lbl.textContent = 'VIP';
    else if (isPreview) lbl.textContent = 'PREVIEW';
    else lbl.textContent = (UI_TEXT[getLang()] || UI_TEXT.ru).promoCode;
  }

  function setView(viewId, pushHash) {
    const valid = viewId === 'home' || SECTIONS.some(s => s.id === viewId);
    activeView = valid ? viewId : 'home';
    document.body.setAttribute('data-mob-view', activeView);

    const promoBar = document.querySelector('.promo-bar');
    const promoBtn = document.getElementById('mob-promo-toggle');
    if (promoBar) promoBar.classList.remove('mob-open');
    if (promoBtn) promoBtn.classList.remove('is-open');

    document.querySelectorAll('#mob-bottom-nav .mob-bnav-btn').forEach(b => {
      b.classList.toggle('act', b.dataset.view === activeView);
    });

    if (pushHash) {
      const targetHash = activeView === 'home' ? '#home' : '#' + activeView;
      if (location.hash !== targetHash) {
        try { history.pushState({ view: activeView }, '', targetHash); } catch (_) { location.hash = targetHash; }
      }
    }

    if (isMobile()) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }

    if (activeView === 'markets') {
      if (mapCollapsed && activeGeoTab !== 'skus') {
        mapCollapsed = false;
        const stickyBox = document.getElementById('mob-sticky-map-box');
        if (stickyBox) stickyBox.classList.remove('is-collapsed');
        renderLabels();
      }
      refreshGoogleMap();
    }
  }

  function viewFromHash() {
    const h = (location.hash || '').replace(/^#/, '');
    if (SECTIONS.some(s => s.id === h)) return h;
    return 'home';
  }

  function hookGlobals() {
    if (typeof window.setLang === 'function') {
      const origSetLang = window.setLang;
      window.setLang = function (lang) {
        origSetLang(lang);
        renderLabels();
      };
    }

    if (typeof window.scrollToContacts === 'function') {
      const origScroll = window.scrollToContacts;
      window.scrollToContacts = function (e) {
        if (isMobile()) {
          if (e) e.preventDefault();
          setView('cta', true);
          return;
        }
        origScroll(e);
      };
    }

    if (typeof window.applyPromo === 'function') {
      const origApply = window.applyPromo;
      window.applyPromo = async function () {
        const res = await origApply.apply(this, arguments);
        syncAccessBadge();
        const badge = document.getElementById('accessBadge');
        if (badge && (badge.classList.contains('full') || /PREVIEW|VIP|ADMIN/i.test(badge.textContent || ''))) {
          setTimeout(() => {
            const promoBar = document.querySelector('.promo-bar');
            const promoBtn = document.getElementById('mob-promo-toggle');
            if (promoBar) promoBar.classList.remove('mob-open');
            if (promoBtn) promoBtn.classList.remove('is-open');
          }, 900);
        }
        return res;
      };
    }

    const badge = document.getElementById('accessBadge');
    if (badge) {
      new MutationObserver(syncAccessBadge).observe(badge, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['class']
      });
    }

    window.addEventListener('hashchange', () => {
      if (isMobile()) setView(viewFromHash(), false);
    });
    window.addEventListener('popstate', () => {
      if (isMobile()) setView(viewFromHash(), false);
    });
  }

  buildMobileChrome();
  hookGlobals();
  setView(viewFromHash(), false);
})();
