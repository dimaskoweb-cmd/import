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
      levMore: 'Показать все 18 точек рычага ▾',
      levLess: 'Свернуть список рычагов ▴',
      promoCode: 'Код',
      geoTabs: { routes: 'Маршруты', clusters: 'Кластеры (7)', skus: 'SKU (44)' },
      mapHide: '▴',
      mapShow: '🗺 ▾',
      heroMetaTop: 'Import Intelligence Platform',
      heroMetaOrg: 'ГК «ЗемлякоФФ» (ООО «Землякофф ФитоФармация»)',
      provenance: '[Открытые данные ICAMA/CIBRC/CAS] · [Гипотеза до аудита]. Без вымышленных цен.',
      footerName: '© 2026 Скобцов Дмитрий Олегович (Dmitry Skobtsov)',
      footerMeta: 'Import Intelligence Platform · ГК «ЗемлякоФФ» · v2.8.5 · 12.12.2026 · ZML-2026',
      footerIp: 'Все интеллектуальные права принадлежат Дмитрию',
      mapBtns: ['Все маршруты', '🚢 Море + авто', '🚢🚆 Море + Ж/Д', '🚆 Прямое Ж/Д', '🚛 Автофуры (ADR)', '⌖ Вся карта'],
      exTabs: ['Все события (10)', 'Китай (CAC / ACE)', 'Индия / ОАЭ (ICSCE)', 'РФ / РБ (Невинномысск / ЮГАГРО)', 'Европа (Chemspec)'],
      swotTabs: ['Китай (База)', 'Индия (Бэкап)', 'Локализация РФ'],
      ctaTitle: 'Следующий шаг: аудит ~80 SKU и запуск квалификации',
      ctaText: 'Готов провести калибровку матрицы на фактической истории закупок ГК «ЗемлякоФФ», запустить RFI/RFQ по топ-30 заводам Китая и Индии и подготовить цепочки снабжения к выходу Невинномысска на 8 000 т/год.',
      ctaTg: '✈ Написать в Telegram (@dimasko)',
      roadmapTitle: 'ДОРОЖНАЯ КАРТА ВХОЖДЕНИЯ · 30–60–90 ДНЕЙ',
      roadmap: [
        '<strong>Дни 1–30 · Аудит ~80 SKU:</strong> Выгрузка фактических объёмов и цен за 12–24 мес., выделение позиций с 1 поставщиком, проверка ставок DG.',
        '<strong>Дни 31–60 · Квалификация:</strong> Запрос ICAMA/CIBRC/COA/MSDS у Top-15 заводов, доставка образцов (G3/G4/G5) в лабораторию Невинномысска.',
        '<strong>Дни 61–90 · Сплит 60/40:</strong> Параллельные тендеры CN↔IN по 18 конкурентным молекулам, перевод растворителей G5 на НПЗ РФ, тест-отгрузка IMO 6.1.'
      ],
      swotTitle: 'SWOT-АНАЛИЗ · КИТАЙ / ИНДИЯ / НЕВИННОМЫССК',
      swotLabels: { s: 'S · Сильные стороны', w: 'W · Слабые стороны', o: 'O · Возможности', t: 'T · Угрозы' },
      swot: {
        cn: {
          s: '86% охвата каталога G1–G5, 18 верифицированных прямых заводов (Yangnong, Rainbow, Wynca), прямые регистрации ICAMA TC и расчёты в CNY.',
          w: 'Высокая концентрация синтеза в 2 провинциях (Цзянсу и Шаньдун), зависимость от портов Шанхай/Циндао и пиков перед Китайским Новым годом.',
          o: 'Прямые годовые контракты с Tier-1 производителями, консолидация LCL/FCL и комбинированные маршруты Море+Ж/Д и прямое Ж/Д для срочных партий.',
          t: 'Зимне-экологические остановки химических парков, колебания цен на жёлтый фосфор и фосген, удорожание фрахта по опасным грузам IMO 6.1/9.'
        },
        in: {
          s: '12 прямых заводов (UPL, Meghmani, Tagros, Unitop, Sterling) — сильные позиции в пиретроидах, триазолах, 2,4-Д, метрибузине и линейке ПАВ.',
          w: 'Более узкий ассортимент по сравнению с КНР (14% базового каталога), длиннее плечо через Нава-Шева/Мундра и комплаенс расчётов в INR/AED.',
          o: '18 точек переговорного рычага CN↔IN: параллельные тендеры позволяют снижать цену китайских поставщиков и диверсифицировать риски 60/40.',
          t: 'Муссонные ограничения логистики (июнь–сентябрь), перегрузка портов Западной Индии и зависимость части индийских заводов от китайских интермедиатов.'
        },
        rf: {
          s: 'Запуск собственной площадки в Невинномысске (июль 2027, до 8 000 т/год жидких форм) снимает зависимость от толлинга ЕС по запрещённым там д.в.',
          w: 'Необходимость заранее квалифицировать в лаборатории 30+ азиатских д.в. и ПАВ и отладить круглогодичный приём опасных грузов (DG).',
          o: 'Перевод базовых растворителей G5 на российские НПЗ и переход на прямые закупки технических субстанций (TC) с ростом маржинальности.',
          t: 'Сдвиг сроков лабораторной квалификации образцов перед сезоном 2027/28 и кассовый разрыв при росте потока до 300+ контейнеров/год.'
        }
      }
    },
    en: {
      homeShort: 'Home',
      back: '← Home',
      hubKicker: 'Choose analytics module',
      ctxShow: 'Report Passport & Full Context ▾',
      ctxHide: 'Hide Report Passport ▴',
      levMore: 'Show all 18 leverage SKUs ▾',
      levLess: 'Collapse leverage list ▴',
      promoCode: 'Code',
      geoTabs: { routes: 'Routes', clusters: 'Clusters (7)', skus: 'SKUs (44)' },
      mapHide: '▴',
      mapShow: '🗺 ▾',
      heroMetaTop: 'Import Intelligence Platform',
      heroMetaOrg: 'Zemlyakoff Group (Zemlyakoff Phytopharmacy LLC)',
      provenance: '[Open ICAMA/CIBRC/CAS Data] · [Pre-audit Hypothesis]. Zero fabricated pricing.',
      footerName: '© 2026 Dmitry Skobtsov',
      footerMeta: 'Import Intelligence Platform · Zemlyakoff Group · v2.8.5 · 12.12.2026 · ZML-2026',
      footerIp: 'All intellectual property rights belong to Dmitry',
      mapBtns: ['All routes', '🚢 Sea + Truck', '🚢🚆 Sea + Rail', '🚆 Direct Rail', '🚛 ADR Truck', '⌖ Full map'],
      exTabs: ['All events (10)', 'China (CAC / ACE)', 'India / UAE (ICSCE)', 'RF / BY (YUGAGRO)', 'Europe (Chemspec)'],
      swotTabs: ['China (Core)', 'India (Backup)', 'RF Localization'],
      ctaTitle: 'Next Step: ~80 SKU Audit & Supplier Qualification',
      ctaText: 'Ready to calibrate the procurement matrix against Zemlyakoff actual purchase history, launch RFI/RFQ across top-30 CN/IN plants, and prepare supply chains for the 8,000 t/yr Nevinnomyssk launch.',
      ctaTg: '✈ Message on Telegram (@dimasko)',
      roadmapTitle: 'ONBOARDING ROADMAP · 30–60–90 DAYS',
      roadmap: [
        '<strong>Days 1–30 · ~80 SKU Audit:</strong> Extract 12–24m actual volumes & prices, flag single-source actives, benchmark DG freight rates.',
        '<strong>Days 31–60 · Qualification:</strong> Collect ICAMA/CIBRC/COA/MSDS from Top-15 plants, ship lab samples (G3/G4/G5) to Nevinnomyssk.',
        '<strong>Days 61–90 · 60/40 Split:</strong> Run parallel CN↔IN tenders across 18 leverage molecules, localize G5 solvents in RF, execute IMO 6.1 trial shipment.'
      ],
      swotTitle: 'SWOT ANALYSIS · CHINA / INDIA / NEVINNOMYSSK',
      swotLabels: { s: 'S · Strengths', w: 'W · Weaknesses', o: 'O · Opportunities', t: 'T · Threats' },
      swot: {
        cn: {
          s: '86% catalog coverage across G1–G5, 18 verified direct plants (Yangnong, Rainbow, Wynca), direct ICAMA TC registrations, and CNY settlements.',
          w: 'High synthesis concentration in Jiangsu & Shandong, reliance on Shanghai/Qingdao ports, and pre-CNY production bottlenecks.',
          o: 'Direct annual contracts with Tier-1 plants, FCL/LCL consolidation, and multi-modal Sea+Rail or Direct Rail for urgent shipments.',
          t: 'Winter environmental shutdowns in chemical parks, yellow phosphorus & phosgene price swings, and IMO 6.1/9 DG freight surcharges.'
        },
        in: {
          s: '12 direct plants (UPL, Meghmani, Tagros, Unitop, Sterling) — strong leadership in pyrethroids, triazoles, 2,4-D, metribuzin, and surfactants.',
          w: 'Narrower core catalog coverage vs China (14% baseline), longer transit via Nhava Sheva/Mundra, and INR/AED settlement compliance.',
          o: '18 CN↔IN competitive leverage SKUs: dual tenders compress Chinese pricing and enable resilient 60/40 multi-sourcing.',
          t: 'Monsoon logistics delays (Jun–Sep), West India port congestion, and reliance of some Indian formulators on Chinese intermediates.'
        },
        rf: {
          s: 'July 2027 Nevinnomyssk launch (up to 8,000 t/yr liquid formulations) removes dependence on EU tolling for EU-restricted actives.',
          w: 'Requires pre-launch lab qualification of 30+ Asian actives & surfactants plus year-round DG receiving and storage readiness.',
          o: 'Shift bulk G5 solvents to Russian refineries and source technical-grade actives (TC) directly to expand formulation margins.',
          t: 'Sample qualification delays ahead of the 2027/28 season and working-capital stretch as volume scales to 300+ containers/year.'
        }
      }
    }
  };

  let activeView = 'home';
  let activeGeoTab = 'routes';
  let mapCollapsed = false;
  let contextOpen = false;
  let levExpanded = false;

  function getLang() {
    const enBtn = document.querySelector('.lang-btn[onclick*="en"]');
    return (enBtn && enBtn.classList.contains('active')) ? 'en' : 'ru';
  }

  function isMobile() {
    return window.matchMedia('(max-width: 860px)').matches;
  }

  /* ── ITEM 8 & 9: MAP ZOOM-OUT WITH MARGIN + DASHED DIRECT RAIL ────── */
  function patchMapRendering() {
    if (typeof window.ROUTE_STYLES === 'object' && window.ROUTE_STYLES.direct_rail) {
      window.ROUTE_STYLES.direct_rail.dashed = true;
      window.ROUTE_STYLES.direct_rail.dashType = 'dashed';
    }

    // Override buildPolylineIcons so Direct Rail (red) renders as crisp dashed line matching legend
    window.buildPolylineIcons = function (st, opacity) {
      var op = (opacity == null) ? 1 : opacity;
      if (!st.dashed) {
        return [{
          icon: {
            path: google.maps.SymbolPath.FORWARD_CLOSED_ARROW,
            scale: 2.6,
            strokeColor: st.color,
            strokeOpacity: op,
            fillColor: st.color,
            fillOpacity: op
          },
          offset: '50%',
          repeat: '160px'
        }];
      }
      if (st.dashType === 'dotted') {
        return [{
          icon: {
            path: 'M 0,-0.4 0,0.4',
            strokeOpacity: op,
            strokeWeight: 3.4,
            strokeColor: st.color
          },
          offset: '0',
          repeat: '12px'
        }];
      }
      // Crisp visible dashes for both Sea+Rail (purple) and Direct Rail (red)
      return [{
        icon: {
          path: 'M 0,-2.2 0,2.2',
          strokeOpacity: op,
          strokeWeight: 3.4,
          strokeColor: st.color
        },
        offset: '0',
        repeat: '18px'
      }];
    };
  }

  function fitMapWithMargin() {
    try {
      if (!window.gMap || !window.GMapLibs) return;
      window.gMap.setOptions({ minZoom: 1 });
      window.google.maps.event.trigger(window.gMap, 'resize');

      const routes = (typeof window.getFilteredRoutes === 'function') ? window.getFilteredRoutes() : [];
      const bounds = new window.GMapLibs.LatLngBounds();
      let hasPts = false;

      if (routes.length) {
        routes.forEach(r => {
          (r.waypoints || []).forEach(pt => {
            bounds.extend({ lat: pt[0], lng: pt[1] });
            hasPts = true;
          });
        });
      }

      if (!hasPts) {
        // Full Eurasia trade corridor with generous margin
        bounds.extend({ lat: 10, lng: 14 });
        bounds.extend({ lat: 60, lng: 128 });
      } else {
        // Add generous geographic padding around active routes
        const ne = bounds.getNorthEast();
        const sw = bounds.getSouthWest();
        const dLat = Math.max(6, (ne.lat() - sw.lat()) * 0.16);
        const dLng = Math.max(10, (ne.lng() - sw.lng()) * 0.12);
        bounds.extend({ lat: Math.min(72, ne.lat() + dLat), lng: Math.min(145, ne.lng() + dLng) });
        bounds.extend({ lat: Math.max(2, sw.lat() - dLat), lng: Math.max(4, sw.lng() - dLng) });
      }

      window.gMap.fitBounds(bounds, { top: 18, right: 16, bottom: 18, left: 16 });
      window.google.maps.event.addListenerOnce(window.gMap, 'idle', () => {
        const maxZ = isMobile() ? 3 : 4;
        if (window.gMap.getZoom() > maxZ) window.gMap.setZoom(maxZ);
      });
    } catch (_) {}
  }

  function refreshGoogleMap() {
    const run = () => {
      try {
        if (typeof window.renderLogisticsMap === 'function') window.renderLogisticsMap();
        fitMapWithMargin();
      } catch (_) {}
    };
    requestAnimationFrame(run);
    setTimeout(run, 220);
  }

  /* ── ITEMS 1, 2, 3, 6, 10: CONTENT & STRUCTURE UPGRADES ────────────── */
  function upgradeStaticContent() {
    const lang = getLang();
    const T = UI_TEXT[lang] || UI_TEXT.ru;

    // Item 1: Remove [Факт из ТЗ/ANCOR] from Hero Brief
    const briefSpans = document.querySelectorAll('.hero-brief span');
    if (briefSpans.length >= 3) {
      const provSpan = briefSpans[2];
      provSpan.setAttribute('data-ru', UI_TEXT.ru.provenance);
      provSpan.setAttribute('data-en', UI_TEXT.en.provenance);
      provSpan.textContent = T.provenance;
    }

    // Item 6: Split hero-meta cleanly into 2 lines so org name never breaks mid-phrase
    const heroMeta = document.querySelector('.hero-meta');
    if (heroMeta) {
      let stack = heroMeta.querySelector('.hero-meta-stack');
      if (!stack) {
        heroMeta.innerHTML = `<div class="hero-meta-stack">
          <span class="hero-meta-top" id="hero-meta-top"></span>
          <span class="hero-meta-org" id="hero-meta-org"></span>
        </div>`;
      }
      const topEl = document.getElementById('hero-meta-top');
      const orgEl = document.getElementById('hero-meta-org');
      if (topEl) topEl.textContent = T.heroMetaTop;
      if (orgEl) orgEl.textContent = T.heroMetaOrg;
    }

    // Items 2 & 3: Symmetrical footer everywhere + IP phrase
    const footer = document.querySelector('.footer-legal');
    if (footer) {
      footer.innerHTML = `
        <div class="fl-name">${T.footerName}</div>
        <div class="fl-meta">${T.footerMeta}</div>
        <div class="fl-ip">${T.footerIp}</div>
      `;
    }

    // Item 10: Rich 4-quadrant SWOT in Strategy (both RU and EN)
    const renderSwot = (data) => `
      <div class="swot-grid">
        <div class="swot-box sw-s"><div class="swot-box-hd">${T.swotLabels.s}</div>${data.s}</div>
        <div class="swot-box sw-w"><div class="swot-box-hd">${T.swotLabels.w}</div>${data.w}</div>
        <div class="swot-box sw-o"><div class="swot-box-hd">${T.swotLabels.o}</div>${data.o}</div>
        <div class="swot-box sw-t"><div class="swot-box-hd">${T.swotLabels.t}</div>${data.t}</div>
      </div>
    `;
    const swCn = document.getElementById('swot-swot-cn');
    const swIn = document.getElementById('swot-swot-in');
    const swRf = document.getElementById('swot-swot-rf');
    if (swCn) swCn.innerHTML = renderSwot(T.swot.cn);
    if (swIn) swIn.innerHTML = renderSwot(T.swot.in);
    if (swRf) swRf.innerHTML = renderSwot(T.swot.rf);

    // Item 4: Translate remaining elements without data-en attributes
    const mapBtns = document.querySelectorAll('.map-controls .map-mode-btn');
    mapBtns.forEach((btn, i) => {
      if (!T.mapBtns[i]) return;
      const dot = btn.querySelector('.mode-dot');
      if (dot) {
        const dotHtml = dot.outerHTML;
        btn.innerHTML = dotHtml + T.mapBtns[i];
      } else {
        btn.textContent = T.mapBtns[i];
      }
    });

    const exBtns = document.querySelectorAll('#calendar .tab-strip .tab-btn');
    exBtns.forEach((btn, i) => {
      if (T.exTabs[i]) btn.textContent = T.exTabs[i];
    });

    const swotCard = swCn && swCn.closest('.card');
    if (swotCard) {
      const sub = swotCard.querySelector('.card-sub');
      if (sub) sub.textContent = T.swotTitle;
      swotCard.querySelectorAll('.tab-strip .tab-btn').forEach((btn, i) => {
        if (T.swotTabs[i]) btn.textContent = T.swotTabs[i];
      });
    }

    const stratCards = document.querySelectorAll('#strat-steps-inner .grid-2 > .card');
    if (stratCards[1]) {
      const rSub = stratCards[1].querySelector('.card-sub');
      if (rSub) rSub.textContent = T.roadmapTitle;
      const rItems = stratCards[1].querySelectorAll('div[style*="border-radius:6px"]');
      rItems.forEach((el, i) => {
        if (T.roadmap[i]) el.innerHTML = T.roadmap[i];
      });
    }

    const ctaSec = document.getElementById('cta');
    if (ctaSec) {
      const h2 = ctaSec.querySelector('h2');
      const p = ctaSec.querySelector('p');
      const tg = ctaSec.querySelector('.cta-btn-primary');
      if (h2) h2.textContent = T.ctaTitle;
      if (p) p.textContent = T.ctaText;
      if (tg) tg.textContent = T.ctaTg;
    }

    const dlCards = document.querySelectorAll('#downloads .card');
    if (dlCards.length >= 5) {
      const dlTitlesRu = ['Рынки и карточки G1–G5', 'Календарь выставок 2027–2028', 'Реестр заводов и Vendor Dossier', 'Стратегия 2027 и Exec. Summary'];
      const dlTitlesEn = ['Markets & G1–G5 Cards', 'Exhibition Calendar 2027–2028', 'Manufacturer Registry & Dossiers', 'Strategy 2027 & Exec. Summary'];
      const dlTitles = lang === 'en' ? dlTitlesEn : dlTitlesRu;
      for (let i = 0; i < 4; i++) {
        const ct = dlCards[i].querySelector('.card-title');
        if (ct) ct.textContent = dlTitles[i];
      }
      const expSub = dlCards[4].querySelector('.card-sub');
      const expTitle = dlCards[4].querySelector('div[style*="font-weight:600"]');
      if (expSub) expSub.textContent = lang === 'en' ? 'STRUCTURED DATABASE EXPORTS (VIP / ADMIN)' : 'СТРУКТУРИРОВАННАЯ БАЗА ДАННЫХ (VIP / ADMIN)';
      if (expTitle) expTitle.textContent = lang === 'en' ? 'Procurement matrix export for Excel / BI / ERP (6-sheet .xlsx + CSV + JSON)' : 'Выгрузка матрицы закупок для Excel / BI / ERP (6 листов .xlsx + CSV + JSON)';
    }

    const searchSku = document.getElementById('sku-search');
    const searchMfr = document.getElementById('mfr-search');
    if (searchSku) searchSku.placeholder = lang === 'en' ? 'Search active ingredient, CAS, product...' : 'Поиск по д.в., CAS, препарату («Модерн», 107534-96-3)...';
    if (searchMfr) searchMfr.placeholder = lang === 'en' ? 'Search plant, cluster, active (Rainbow, Meghmani)...' : 'Поиск завода, кластера или д.в. (Rainbow, Meghmani, тебуконазол)...';
  }

  /* ── BUILD MOBILE CHROME ───────────────────────────────────────────── */
  function buildMobileChrome() {
    document.body.classList.add('mob-shell');

    // Item 5: 2-row mobile nav (Row 1: Back + Brand, Row 2: RU/EN + Code)
    const nav = document.querySelector('.nav');
    const brand = nav && nav.querySelector('.nav-brand');
    const langToggle = nav && nav.querySelector('.lang-toggle');
    const promoBar = document.querySelector('.promo-bar');

    if (nav && brand && langToggle && !document.getElementById('mob-nav-row1')) {
      const row1 = document.createElement('div');
      row1.id = 'mob-nav-row1';
      row1.className = 'mob-nav-row1';

      const backBtn = document.createElement('button');
      backBtn.type = 'button';
      backBtn.id = 'mob-nav-back';
      backBtn.className = 'mob-nav-back';
      backBtn.addEventListener('click', () => setView('home', true));

      const row2 = document.createElement('div');
      row2.id = 'mob-nav-row2';
      row2.className = 'mob-nav-row2';

      const promoBtn = document.createElement('button');
      promoBtn.type = 'button';
      promoBtn.id = 'mob-promo-toggle';
      promoBtn.className = 'mob-promo-toggle';
      promoBtn.innerHTML = '🔐 <span id="mob-promo-lbl">Код</span>';
      promoBtn.addEventListener('click', () => {
        if (!promoBar) return;
        const open = promoBar.classList.toggle('mob-open');
        promoBtn.classList.toggle('is-open', open);
        if (open) {
          const inp = document.getElementById('promoInput');
          if (inp) setTimeout(() => inp.focus(), 60);
        }
      });

      // Only restructure DOM visually on mobile while keeping desktop nav intact via CSS!
      // Wait: if we move brand & langToggle into row1/row2, we should keep desktop layout working cleanly:
      // Let's keep desktop working by setting display: contents on row1/row2 on desktop!
      nav.insertBefore(row1, nav.firstChild);
      row1.appendChild(backBtn);
      row1.appendChild(brand);
      nav.appendChild(row2);
      row2.appendChild(langToggle);
      row2.appendChild(promoBtn);
    }

    // Permanent Bottom Navigation Bar
    if (!document.getElementById('mob-bottom-nav')) {
      const bnav = document.createElement('nav');
      bnav.id = 'mob-bottom-nav';
      bnav.className = 'mob-bottom-nav';
      bnav.setAttribute('aria-label', 'Mobile navigation');
      document.body.appendChild(bnav);
    }

    // First screen (Home): KPI -> 6 Keys -> Collapsible Context/Passport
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

      heroContainer.insertBefore(kpiStrip, heroGrid);
      heroContainer.insertBefore(hub, heroGrid);
      heroContainer.insertBefore(ctxBtn, heroGrid);
    }

    // Sticky Map Box in Geography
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

    // Item 7: Vertical collapsible leverage list (zero horizontal scroll)
    const levGrid = document.getElementById('leverage-grid');
    if (levGrid && !document.getElementById('mob-lev-more')) {
      levGrid.classList.add('mob-collapsed');
      const moreBtn = document.createElement('button');
      moreBtn.type = 'button';
      moreBtn.id = 'mob-lev-more';
      moreBtn.className = 'mob-lev-more';
      moreBtn.addEventListener('click', () => {
        levExpanded = !levExpanded;
        levGrid.classList.toggle('mob-collapsed', !levExpanded);
        renderLabels();
      });
      levGrid.parentNode.insertBefore(moreBtn, levGrid.nextSibling);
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

    const levMore = document.getElementById('mob-lev-more');
    if (levMore) levMore.textContent = levExpanded ? T.levLess : T.levMore;

    upgradeStaticContent();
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

    // Hook map filters to auto-fit map with generous region margin (Item 8)
    ['setRouteMode', 'setDestPlant', 'selectCluster', 'resetMapView'].forEach(fnName => {
      if (typeof window[fnName] === 'function') {
        const orig = window[fnName];
        window[fnName] = function () {
          const res = orig.apply(this, arguments);
          setTimeout(fitMapWithMargin, 60);
          return res;
        };
      }
    });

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

  // Wait briefly for Google Maps async init, then apply dashed rail + zoom-out
  function waitForMapReady() {
    let tries = 0;
    const timer = setInterval(() => {
      tries++;
      if (window.gMap && window.GMapLibs) {
        clearInterval(timer);
        patchMapRendering();
        refreshGoogleMap();
      } else if (tries > 40) {
        clearInterval(timer);
      }
    }, 250);
  }

  patchMapRendering();
  buildMobileChrome();
  hookGlobals();
  setView(viewFromHash(), false);
  waitForMapReady();
})();
