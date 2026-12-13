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
      footerNameHtml: '© 2026 Скобцов Дмитрий Олегович <span class="fl-nowrap">(Dmitry Skobtsov)</span>',
      footerMeta: 'Import Intelligence Platform · ГК «ЗемлякоФФ» · v2.8.5 · 12.12.2026 · ZML-2026',
      footerIp: 'Все интеллектуальные права принадлежат Дмитрию',
      mapBtns: ['Все маршруты', '🚢 Море + авто', '🚢🚆 Море + Ж/Д', '🚆 Прямое Ж/Д', '🚛 Автофуры (ADR)', '⌖ Вся карта'],
      exTabs: ['Все события (10)', 'Китай (CAC / ACE)', 'Индия / ОАЭ (ICSCE)', 'РФ / РБ (Невинномысск / ЮГАГРО)', 'Европа (Chemspec)'],
      swotTabs: ['Китай (База)', 'Индия (Бэкап)', 'Локализация РФ'],
      ctaTitle: 'Следующий шаг: аудит ~80 SKU и запуск квалификации',
      ctaText: 'Готов провести калибровку матрицы на фактической истории закупок ГК «ЗемлякоФФ», запустить RFI/RFQ по топ-30 заводам Китая и Индии и подготовить цепочки снабжения к выходу Невинномысска на 8 000 т/год.',
      ctaTg: '✈ Написать в Telegram (@dimasko)',
      roadmapTitle: 'ДОРОЖНАЯ КАРТА · 30–60–90 ДНЕЙ (СТАРТ: КОНЕЦ ДЕКАБРЯ · ПОСЕВНАЯ: ЮГ III → ЦЕНТР/ПОВОЛЖЬЕ IV–V → СИБИРЬ/УРАЛ V)',
      roadmap: [
        '<strong>Дни 1–30 (Конец дек. — янв.) · Закрытие Юга РФ (март) до Китайского НГ:</strong> Экспресс-аудит ~80 SKU, остатков и грузов в пути; экстренное закрытие дефицита под <strong>Юг РФ (март)</strong> через спот РФ/РБ и ускоренные отгрузки (авто ADR 16–22 дн. / прямое Ж/Д 20–26 дн.) <em>до остановки заводов КНР на CNY</em>; параллельный запрос ICAMA/CIBRC/COA и авиа-отправка образцов под Центр, Поволжье и Урал.',
        '<strong>Дни 31–60 (Февраль) · Центр и Поволжье (апрель–май) + испытания и договоры:</strong> Обеспечение поставок под <strong>Центр и Поволжье (апрель–май)</strong> (контроль партий до CNY + подстраховка из Индии, не стоящей в CNY); входные лабораторные испытания образцов (G1–G5), синхронизация R&amp;D и закупок, прохождение юридико-банковского согласования новых ВЭД-контрактов (CNY/INR/AED).',
        '<strong>Дни 61–90 (Март) · Сибирь/Урал (май) + фундамент под Невинномысск (07.2027):</strong> Фиксация производства, оплат и отгрузок под <strong>Сибирь и Урал (май)</strong>; запуск параллельных тендеров CN↔IN по 18 конкурентным молекулам (сплит 60/40), перевод растворителей G5 на НПЗ РФ и тест-отгрузка IMO 6.1 к запуску Невинномысска.'
      ],
      swotTitle: 'SWOT-АНАЛИЗ · КИТАЙ / ИНДИЯ / НЕВИННОМЫССК',
      swotLabels: { s: 'S · Сильные стороны', w: 'W · Слабые стороны', o: 'O · Возможности', t: 'T · Угрозы и риски' },
      swot: {
        cn: {
          s: '86% охвата каталога G1–G5, 18 верифицированных прямых заводов (Yangnong, Rainbow, Wynca), прямые регистрации ICAMA TC и расчёты в CNY.',
          w: 'Остановка заводов на Китайский Новый год (янв.–фев.) прямо перед посевной Юга РФ (март), внутренняя бюрократия подписания ВЭД-договоров и риск несогласованности протоколов испытаний между R&amp;D и закупками.',
          o: 'Раннее бронирование слотов до CNY, быстрые плечи (авто ADR 16–22 дн. / прямое Ж/Д 20–26 дн.) для спасения сезонных окон и прямые годовые контракты с Tier-1 заводами.',
          t: 'Срыв окна посевной Юга РФ (март) и Центра/Поволжья (апрель–май) из-за задержки образцов, испытаний, бюрократии валютного контроля, зимних остановок химпарков Цзянсу/Шаньдуна и ставок DG IMO 6.1/9.'
        },
        in: {
          s: '12 прямых заводов (UPL, Meghmani, Tagros, Unitop, Sterling) — работают без паузы в Китайский Новый год; лидерство в пиретроидах, триазолах, 2,4-Д, метрибузине и ПАВ.',
          w: 'Длинное морское плечо через Нава-Шева/Мундра (45–65 дн. — не закрывает Юг РФ в марте при заказе в январе), сложный комплаенс INR/AED и бюрократия согласования новых спецификаций.',
          o: '18 точек переговорного рычага CN↔IN: страховка поставок на Центр/Поволжье (апрель–май) и Сибирь/Урал (май), когда КНР стоит на CNY, и сплит 60/40.',
          t: 'Опоздание к посевной из-за задержек в портах Западной Индии, муссонов (VI–IX), несогласованности лабораторных подтверждений и зависимости части заводов от китайских интермедиатов.'
        },
        rf: {
          s: 'Запуск собственной площадки в Невинномысске (июль 2027, до 8 000 т/год) прямо в южном аграрном поясе РФ снимает зависимость от толлинга ЕС.',
          w: 'Критически сжатый горизонт от старта в конце декабря до посевной Юга (март), бюрократия согласования договоров/оплат и риск несогласованности графиков испытаний между лабораторией, производством и ВЭД.',
          o: 'Поэтапное закрытие посевной по регионам (Юг III → Центр/Поволжье IV–V → Сибирь/Урал V), перевод растворителей G5 на НПЗ РФ и прямые закупки TC.',
          t: 'Потеря маржи или дефицит на Юге РФ (март) при задержке образцов/испытаний, затягивании ВЭД-договоров и кассовом разрыве при масштабировании до 300+ конт./год.'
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
      footerNameHtml: '© 2026 <span class="fl-nowrap">Dmitry Skobtsov</span>',
      footerMeta: 'Import Intelligence Platform · Zemlyakoff Group · v2.8.5 · 12.12.2026 · ZML-2026',
      footerIp: 'All intellectual property rights belong to Dmitry',
      mapBtns: ['All routes', '🚢 Sea + Truck', '🚢🚆 Sea + Rail', '🚆 Direct Rail', '🚛 ADR Truck', '⌖ Full map'],
      exTabs: ['All events (10)', 'China (CAC / ACE)', 'India / UAE (ICSCE)', 'RF / BY (YUGAGRO)', 'Europe (Chemspec)'],
      swotTabs: ['China (Core)', 'India (Backup)', 'RF Localization'],
      ctaTitle: 'Next Step: ~80 SKU Audit & Supplier Qualification',
      ctaText: 'Ready to calibrate the procurement matrix against Zemlyakoff actual purchase history, launch RFI/RFQ across top-30 CN/IN plants, and prepare supply chains for the 8,000 t/yr Nevinnomyssk launch.',
      ctaTg: '✈ Message on Telegram (@dimasko)',
      roadmapTitle: '30–60–90 DAY ROADMAP (LATE DEC START · SOWING: SOUTH MAR → CENTER/VOLGA APR–MAY → SIBERIA/URAL MAY)',
      roadmap: [
        '<strong>Days 1–30 (Late Dec – Jan) · Cover South RF (March) Before CNY:</strong> Express audit of ~80 SKUs, stock & cargo in transit; close urgent <strong>South RF (March)</strong> gaps via local RF/BY spot and fast lanes (ADR truck 16–22 d / direct rail 20–26 d) <em>before Chinese New Year shutdowns</em>; request ICAMA/CIBRC/COA and air-ship lab samples for Center/Volga & Siberia.',
        '<strong>Days 31–60 (February) · Center & Volga (Apr–May) + Trials & Contracts:</strong> Secure <strong>Center & Volga (Apr–May)</strong> supply (pre-CNY shipments + India backup unaffected by CNY); run lab trials (G1–G5), align R&amp;D with procurement, clear legal/banking approval for new CN/IN contracts (CNY/INR/AED).',
        '<strong>Days 61–90 (March) · Siberia/Ural (May) + Nevinnomyssk Base (07.2027):</strong> Lock production, payments & shipments for <strong>Siberia & Ural (May)</strong>; run dual CN↔IN tenders across 18 leverage SKUs (60/40 split), localize G5 solvents in RF, and execute IMO 6.1 trial shipment for July 2027 launch.'
      ],
      swotTitle: 'SWOT ANALYSIS · CHINA / INDIA / NEVINNOMYSSK',
      swotLabels: { s: 'S · Strengths', w: 'W · Weaknesses', o: 'O · Opportunities', t: 'T · Threats & Risks' },
      swot: {
        cn: {
          s: '86% catalog coverage across G1–G5, 18 verified direct plants (Yangnong, Rainbow, Wynca), direct ICAMA TC registrations, and CNY settlements.',
          w: 'Chinese New Year plant shutdowns (Jan–Feb) right before South RF sowing (March), internal contract approval bureaucracy, and R&amp;D vs procurement misalignment on lab trials.',
          o: 'Pre-CNY slot booking, fast overland lanes (ADR truck 16–22 d / direct rail 20–26 d) to protect seasonal windows, and direct annual Tier-1 contracts.',
          t: 'Missing South RF (March) or Center/Volga (Apr–May) sowing due to sample/trial delays, FX/contract compliance bureaucracy, winter chemical park curbs, and IMO 6.1/9 freight spikes.'
        },
        in: {
          s: '12 direct plants (UPL, Meghmani, Tagros, Unitop, Sterling) — operate without CNY shutdown; strong in pyrethroids, triazoles, 2,4-D, metribuzin, and surfactants.',
          w: 'Long sea lead time via Nhava Sheva/Mundra (45–65 d — cannot cover South RF March window if ordered in Jan), INR/AED compliance, and bureaucracy around spec sign-offs.',
          o: '18 CN↔IN leverage SKUs: reliable backup for Center/Volga (Apr–May) and Siberia/Ural (May) during CNY, enabling a resilient 60/40 split.',
          t: 'Missing sowing deadlines due to West India port congestion, monsoons (Jun–Sep), misaligned lab approvals, and reliance on Chinese intermediates.'
        },
        rf: {
          s: 'July 2027 Nevinnomyssk plant (8,000 t/yr) right in Russia’s southern farming belt eliminates EU tolling dependence.',
          w: 'Tight window from late-December start to South RF sowing (March), contracting/payment bureaucracy, and trial schedule misalignment across R&amp;D, plant, and FEA.',
          o: 'Staged regional sowing coverage (South Mar → Center/Volga Apr–May → Siberia/Ural May), RF refinery G5 solvents, and direct TC purchasing.',
          t: 'Margin loss or South RF March stockouts if sample trials or foreign-trade contract signing slip, plus working-capital strain at 300+ containers/year.'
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

  function getMapInstance() {
    try { return (typeof gMap !== 'undefined' && gMap) ? gMap : null; } catch (_) { return null; }
  }

  function getMapLibs() {
    try { return (typeof GMapLibs !== 'undefined' && GMapLibs) ? GMapLibs : null; } catch (_) { return null; }
  }

  function patchMapRendering() {
    try {
      if (typeof ROUTE_STYLES !== 'undefined' && ROUTE_STYLES && ROUTE_STYLES.direct_rail) {
        ROUTE_STYLES.direct_rail.dashed = true;
        ROUTE_STYLES.direct_rail.dashType = 'dashed';
      }
    } catch (_) {}

    window.buildPolylineIcons = function (st, opacity) {
      var op = (opacity == null) ? 1 : opacity;
      if (!st.dashed) {
        return [{
          icon: {
            path: google.maps.SymbolPath.FORWARD_CLOSED_ARROW,
            scale: 2.5,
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
            path: 'M 0,-0.5 0,0.5',
            scale: 1.4,
            strokeOpacity: op,
            strokeWeight: 3.4,
            strokeColor: st.color
          },
          offset: '0',
          repeat: '12px'
        }];
      }
      return [{
        icon: {
          path: 'M 0,-2 0,2',
          scale: 2,
          strokeOpacity: op,
          strokeWeight: 3.0,
          strokeColor: st.color
        },
        offset: '0',
        repeat: '18px'
      }];
    };
  }

  function zoomOutWideView() {
    try {
      const map = getMapInstance();
      if (!map) return;
      map.setOptions({ minZoom: 1 });
      if (window.google && window.google.maps) {
        window.google.maps.event.trigger(map, 'resize');
      }
      if (isMobile()) {
        map.setCenter({ lat: 38, lng: 76 });
        map.setZoom(1.65);
      } else {
        map.setCenter({ lat: 39, lng: 76 });
        map.setZoom(2.6);
      }
    } catch (_) {}
  }

  function refreshGoogleMap() {
    const run = () => {
      try {
        patchMapRendering();
        if (typeof window.renderLogisticsMap === 'function') window.renderLogisticsMap();
        zoomOutWideView();
      } catch (_) {}
    };
    requestAnimationFrame(run);
    setTimeout(run, 220);
  }

  function upgradeStaticContent() {
    const lang = getLang();
    const T = UI_TEXT[lang] || UI_TEXT.ru;

    const briefSpans = document.querySelectorAll('.hero-brief span');
    if (briefSpans.length >= 3) {
      const provSpan = briefSpans[2];
      provSpan.setAttribute('data-ru', UI_TEXT.ru.provenance);
      provSpan.setAttribute('data-en', UI_TEXT.en.provenance);
      provSpan.textContent = T.provenance;
    }

    const heroMeta = document.querySelector('.hero-meta');
    if (heroMeta) {
      if (!heroMeta.querySelector('.hero-meta-stack')) {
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

    const footer = document.querySelector('.footer-legal');
    if (footer) {
      footer.innerHTML = `
        <div class="fl-name">${T.footerNameHtml}</div>
        <div class="fl-meta">${T.footerMeta}</div>
        <div class="fl-ip">${T.footerIp}</div>
      `;
    }

    const kpiCells = document.querySelectorAll('.kpi-strip .kpi-cell');
    if (kpiCells[7]) {
      const v = kpiCells[7].querySelector('.kpi-val');
      const l = kpiCells[7].querySelector('.kpi-lbl');
      if (v) v.innerHTML = lang === 'en' ? '30–60–90 <span>days</span>' : '30–60–90 <span>дней</span>';
      if (l) l.textContent = lang === 'en' ? 'Late Dec start · South Mar → Ural May' : 'Старт кон. дек. · Юг III → Урал V';
    }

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

    const mapBtns = document.querySelectorAll('.map-controls .map-mode-btn');
    mapBtns.forEach((btn, i) => {
      if (!T.mapBtns[i]) return;
      const dot = btn.querySelector('.mode-dot');
      if (dot) {
        btn.innerHTML = dot.outerHTML + T.mapBtns[i];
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
      const dlTitles = lang === 'en'
        ? ['Markets & G1–G5 Cards', 'Exhibition Calendar 2027–2028', 'Manufacturer Registry & Dossiers', 'Strategy 2027 & Exec. Summary']
        : ['Рынки и карточки G1–G5', 'Календарь выставок 2027–2028', 'Реестр заводов и Vendor Dossier', 'Стратегия 2027 и Exec. Summary'];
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

  function buildMobileChrome() {
    document.body.classList.add('mob-shell');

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

      nav.insertBefore(row1, nav.firstChild);
      row1.appendChild(backBtn);
      row1.appendChild(brand);
      nav.appendChild(row2);
      row2.appendChild(langToggle);
      row2.appendChild(promoBtn);
    }

    if (!document.getElementById('mob-bottom-nav')) {
      const bnav = document.createElement('nav');
      bnav.id = 'mob-bottom-nav';
      bnav.className = 'mob-bottom-nav';
      bnav.setAttribute('aria-label', 'Mobile navigation');
      document.body.appendChild(bnav);
    }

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

    ['setRouteMode', 'setDestPlant', 'selectCluster', 'resetMapView'].forEach(fnName => {
      if (typeof window[fnName] === 'function') {
        const orig = window[fnName];
        window[fnName] = function () {
          patchMapRendering();
          const res = orig.apply(this, arguments);
          setTimeout(zoomOutWideView, 70);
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

  function waitForMapReady() {
    let tries = 0;
    const timer = setInterval(() => {
      tries++;
      if (getMapInstance() && getMapLibs()) {
        clearInterval(timer);
        refreshGoogleMap();
      } else if (tries > 50) {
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
