(() => {
  'use strict';

  const SECTIONS = [
    {
      id: 'markets',
      icon: '🗺️',
      accent: '#8b6914',
      ru: { title: 'География', sub: 'Карта · 7 кластеров · 44 SKU' },
      en: { title: 'Geography', sub: 'Map · 7 clusters · 44 SKUs' }
    },
    {
      id: 'importers',
      icon: '🏭',
      accent: '#4a6741',
      ru: { title: 'Производители', sub: '30 заводов · 18 рычагов' },
      en: { title: 'Suppliers', sub: '30 plants · 18 leverage SKUs' }
    },
    {
      id: 'calendar',
      icon: '📅',
      accent: '#c27a10',
      ru: { title: 'Выставки', sub: '10 событий · 2027–2028' },
      en: { title: 'Exhibitions', sub: '10 events · 2027–2028' }
    },
    {
      id: 'strategy',
      icon: '🎯',
      accent: '#5c3d7a',
      ru: { title: 'Стратегия', sub: 'Сценарии · SWOT · 30–60–90' },
      en: { title: 'Strategy', sub: 'Scenarios · SWOT · 30-60-90' }
    },
    {
      id: 'downloads',
      icon: '📄',
      accent: '#6b4e0a',
      ru: { title: 'Документы', sub: 'PDF · Excel · CSV · JSON' },
      en: { title: 'Documents', sub: 'PDF · Excel · CSV · JSON' }
    },
    {
      id: 'cta',
      icon: '📞',
      accent: '#8b2020',
      ru: { title: 'Контакты', sub: 'Dmitry Skobtsov · VIP-код' },
      en: { title: 'Contacts', sub: 'Dmitry Skobtsov · VIP code' }
    }
  ];

  const UI_TEXT = {
    ru: {
      hubKicker: 'Разделы аналитики · выберите блок',
      back: '← Обзор',
      mapKicker: 'Интерактивная карта логистики',
      mapTitle: '7 кластеров CN/IN → 4 площадки',
      mapSub: 'Море + авто · Море + Ж/Д · Прямое Ж/Д · Авто ADR',
      mapBtn: 'Открыть →',
      ctxShow: 'Паспорт отчёта и полный контекст ▾',
      ctxHide: 'Скрыть паспорт отчёта ▴',
      swipeHint: '← Листайте 18 точек переговорного рычага CN ↔ IN →',
      promoCode: 'Код'
    },
    en: {
      hubKicker: 'Analytics modules · tap to open',
      back: '← Overview',
      mapKicker: 'Interactive Logistics Map',
      mapTitle: '7 CN/IN Clusters → 4 Plants',
      mapSub: 'Sea+Truck · Sea+Rail · Direct Rail · ADR Truck',
      mapBtn: 'Open →',
      ctxShow: 'Report Passport & Full Context ▾',
      ctxHide: 'Hide Report Passport ▴',
      swipeHint: '← Swipe 18 CN ↔ IN negotiation leverage SKUs →',
      promoCode: 'Code'
    }
  };

  let activeView = 'home';
  let contextOpen = false;

  function getLang() {
    const enBtn = document.querySelector('.lang-btn[onclick*="en"]');
    return (enBtn && enBtn.classList.contains('active')) ? 'en' : 'ru';
  }

  function isMobile() {
    return window.matchMedia('(max-width: 860px)').matches;
  }

  function buildMobileChrome() {
    document.body.classList.add('mob-shell');

    // 1. Add compact Promo Code toggle button into top nav
    const nav = document.querySelector('.nav');
    const promoBar = document.querySelector('.promo-bar');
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

    // 2. Build sticky sub-navigation bar inside <main>
    const main = document.querySelector('main.main');
    if (main && !document.getElementById('mob-subnav')) {
      const subnav = document.createElement('div');
      subnav.id = 'mob-subnav';
      subnav.className = 'mob-subnav';
      subnav.innerHTML = `
        <div class="mob-subnav-top">
          <button type="button" class="mob-back-btn" id="mob-back-btn">← Обзор</button>
          <span class="mob-cur-title" id="mob-cur-title"></span>
        </div>
        <div class="mob-pills" id="mob-pills"></div>
      `;
      main.insertBefore(subnav, main.firstChild);

      document.getElementById('mob-back-btn').addEventListener('click', () => {
        setView('home', true);
      });
    }

    // 3. Build 6-key App Hub + Map Teaser + Context Drawer inside Hero
    const heroContainer = document.querySelector('.hero .container');
    const heroGrid = document.querySelector('.hero .hero-grid');
    const kpiStrip = document.querySelector('.hero .kpi-strip');
    if (heroContainer && heroGrid && kpiStrip && !document.getElementById('mob-hub')) {
      // Place KPI strip right above the 6 keys on mobile while preserving desktop order via CSS?
      // Better: insert mob-hub, mob-map-teaser, and mob-context-toggle cleanly right after .hero-title!
      const heroTitle = heroContainer.querySelector('.hero-title');

      const hub = document.createElement('div');
      hub.id = 'mob-hub';
      hub.className = 'mob-hub';
      hub.innerHTML = `
        <div class="mob-hub-kicker" id="mob-hub-kicker"></div>
        <div class="mob-hub-grid" id="mob-hub-grid"></div>
      `;

      const mapTeaser = document.createElement('button');
      mapTeaser.type = 'button';
      mapTeaser.id = 'mob-map-teaser';
      mapTeaser.className = 'mob-map-teaser';
      mapTeaser.innerHTML = `
        <div class="mob-map-teaser-l">
          <div class="mob-map-teaser-kicker" id="mob-map-kicker"></div>
          <div class="mob-map-teaser-title" id="mob-map-title"></div>
          <div class="mob-map-teaser-sub" id="mob-map-sub"></div>
        </div>
        <span class="mob-map-teaser-btn" id="mob-map-btn"></span>
      `;
      mapTeaser.addEventListener('click', () => setView('markets', true));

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

      if (heroTitle && heroTitle.nextSibling) {
        heroContainer.insertBefore(hub, heroTitle.nextSibling);
        heroContainer.insertBefore(mapTeaser, hub.nextSibling);
        heroContainer.insertBefore(ctxBtn, heroGrid);
      }
    }

    // 4. Add swipe hint above leverage carousel in Section 02
    const levGrid = document.getElementById('leverage-grid');
    if (levGrid && !document.getElementById('mob-swipe-hint')) {
      const hint = document.createElement('div');
      hint.id = 'mob-swipe-hint';
      hint.className = 'mob-swipe-hint';
      levGrid.parentNode.insertBefore(hint, levGrid);
    }

    renderLabels();
  }

  function renderLabels() {
    const lang = getLang();
    const T = UI_TEXT[lang] || UI_TEXT.ru;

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

    const pills = document.getElementById('mob-pills');
    if (pills) {
      pills.innerHTML = SECTIONS.map(s => `
        <button type="button" class="mob-pill${activeView === s.id ? ' act' : ''}" data-view="${s.id}">
          ${s.icon} ${s[lang].title}
        </button>
      `).join('');

      pills.querySelectorAll('.mob-pill').forEach(btn => {
        btn.addEventListener('click', () => setView(btn.dataset.view, true));
      });
    }

    const backBtn = document.getElementById('mob-back-btn');
    if (backBtn) backBtn.textContent = T.back;

    const curTitle = document.getElementById('mob-cur-title');
    if (curTitle) {
      const sec = SECTIONS.find(s => s.id === activeView);
      curTitle.textContent = sec ? sec[lang].title : '';
    }

    const mk = document.getElementById('mob-map-kicker');
    const mt = document.getElementById('mob-map-title');
    const ms = document.getElementById('mob-map-sub');
    const mb = document.getElementById('mob-map-btn');
    if (mk) mk.textContent = T.mapKicker;
    if (mt) mt.textContent = T.mapTitle;
    if (ms) ms.textContent = T.mapSub;
    if (mb) mb.textContent = T.mapBtn;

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

    // Close promo drawer when navigating
    const promoBar = document.querySelector('.promo-bar');
    const promoBtn = document.getElementById('mob-promo-toggle');
    if (promoBar) promoBar.classList.remove('mob-open');
    if (promoBtn) promoBtn.classList.remove('is-open');

    // Update active pill & header title
    document.querySelectorAll('#mob-pills .mob-pill').forEach(p => {
      const on = p.dataset.view === activeView;
      p.classList.toggle('act', on);
      if (on && p.scrollIntoView) {
        try { p.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' }); } catch (_) {}
      }
    });

    const curTitle = document.getElementById('mob-cur-title');
    if (curTitle) {
      const sec = SECTIONS.find(s => s.id === activeView);
      curTitle.textContent = sec ? sec[getLang()].title : '';
    }

    if (pushHash) {
      const targetHash = activeView === 'home' ? '#home' : '#' + activeView;
      if (location.hash !== targetHash) {
        try { history.pushState({ view: activeView }, '', targetHash); } catch (_) { location.hash = targetHash; }
      }
    }

    if (isMobile()) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }

    // Ensure Google Maps recalculates container size when Geography opens
    if (activeView === 'markets') {
      const refreshMap = () => {
        try {
          if (window.google && window.google.maps && window.gMap) {
            window.google.maps.event.trigger(window.gMap, 'resize');
            window.gMap.setCenter({ lat: 37, lng: 74 });
          }
          if (typeof window.renderLogisticsMap === 'function') {
            window.renderLogisticsMap();
          }
        } catch (_) {}
      };
      requestAnimationFrame(refreshMap);
      setTimeout(refreshMap, 180);
    }
  }

  function viewFromHash() {
    const h = (location.hash || '').replace(/^#/, '');
    if (SECTIONS.some(s => s.id === h)) return h;
    return 'home';
  }

  // Wrap global functions cleanly so existing buttons & language switcher sync with mobile shell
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

    // Observe accessBadge mutations as a fallback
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

  function init() {
    buildMobileChrome();
    hookGlobals();
    setView(viewFromHash(), false);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
