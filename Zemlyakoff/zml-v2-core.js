(() => {
  'use strict';

  /* ═══════════════════════════════════════════════════════════════════════
     ZML-2026 v2.1 (v8) — CONTRACT MANUFACTURING & OTIF SYNCHRONIZATION MODEL
     NDA-safe public layer:
     - 100% contract manufacturing outside RF (PL, RS, BY, CN) -> Sales in RF
     - Two planning horizons: 2026-2027 (OTIF) & 2028+ (localization)
     - Inbound Raw Materials (bypassing RF) vs Inbound Finished Goods (-> RF)
     - Risk Bottleneck marker on map (Supplier-managed CIF/DAP slot loss risk)
     - Freight Control filter (Supplier-managed vs Buyer-managed FOB/EXW)
     - 3 Leverage Tools (CN<->IN, Qualified Backup Plant, Pre-shipment Check)
     - Structural Risk & SWOT block + 30-60-90 OTIF Roadmap
     ═══════════════════════════════════════════════════════════════════════ */

  const DESTINATION_SITES = [
    {
      id: 'DEST-PL',
      code: 'PL_CONTRACT',
      name_ru: 'Польша · Контракт (Фунгициды)',
      name_en: 'Poland · Contract (Fungicides)',
      lat: 50.03,
      lon: 19.21,
      role_ru: 'Контрактная площадка ЕС (сложные фунгициды): жёсткие производственные слоты, сырьё поступает напрямую из КНР/Индии, минуя РФ',
      role_en: 'EU contract site (complex fungicides): strict production slots; raw materials ship directly from CN/IN bypassing RF'
    },
    {
      id: 'DEST-RS',
      code: 'RS_CONTRACT',
      name_ru: 'Сербия · Контракт (Гербициды)',
      name_en: 'Serbia · Contract (Herbicides)',
      lat: 44.81,
      lon: 20.46,
      role_ru: 'Контрактная площадка (гербициды, европейская химшкола вне ЕС): прямой ввоз сырья из КНР/Индии, минуя РФ',
      role_en: 'Contract site (herbicides, non-EU European base): direct raw-material inbound from CN/IN bypassing RF'
    },
    {
      id: 'DEST-BY',
      code: 'BY_CONTRACT',
      name_ru: 'Беларусь · Контракт (ЕАЭС)',
      name_en: 'Belarus · Contract (EAEU)',
      lat: 53.68,
      lon: 23.83,
      role_ru: 'Опорная контрактная площадка ЕАЭС: массовые формуляции, сырьё поступает напрямую из Азии',
      role_en: 'Core EAEU contract hub: high-volume formulations with direct Asian raw-material inbound'
    },
    {
      id: 'DEST-CN',
      code: 'CN_CONTRACT',
      name_ru: 'Китай · Контракт (Простые формы)',
      name_en: 'China · Contract (Simple forms)',
      lat: 32.06,
      lon: 120.89,
      role_ru: 'Контрактная формуляция базовых продуктов на месте в КНР с последующим ввозом готовых СЗР в РФ',
      role_en: 'Local contract formulation of standard products in China followed by finished-goods import into RF'
    },
    {
      id: 'DEST-RF',
      code: 'RF_HUB_2028',
      name_ru: 'РФ · Склад ГП (2028+ пр-во)',
      name_en: 'RF · FG Hub (2028+ plant)',
      lat: 44.63,
      lon: 41.94,
      role_ru: 'Горизонт 1 (2026–2027): ввоз и распределение готовой продукции (ГП) в РФ. Горизонт 2 (2028+): перспективный запуск первых 3–4 линий локального производства',
      role_en: 'Horizon 1 (2026–2027): finished-goods import & distribution in RF. Horizon 2 (2028+): planned launch of initial 3–4 local formulation lines'
    }
  ];

  const FINISHED_GOODS_ROUTES = [
    {
      id: 'R-FG-EU-RF',
      mode: 'truck',
      mode_label: 'ГП → РФ (Логистика)',
      name: '[ГП · Готовая продукция] Польша / Сербия / Беларусь → Центральный склад РФ',
      clusters: ['CL-CN-JS', 'CL-CN-SD', 'CL-IN-GJ'],
      dest: 'DEST-RF',
      dist_km: 1950,
      legs: 'Ввоз готовых СЗР (отдел международной логистики: транспорт + таможня РФ)',
      days: '7–14 дн.',
      dg: 'Готовые СЗР (ADR / Non-DG) · зона отдела логистики',
      data_tag: 'Контрактная модель',
      waypoints: [[50.03, 19.21], [53.68, 23.83], [55.75, 37.62], [44.63, 41.94]]
    },
    {
      id: 'R-RAW-CN-PL',
      mode: 'sea_auto',
      mode_label: 'Сырьё → ЕС (CIF/DAP)',
      name: '[Сырьё, минуя РФ] Китай (Шанхай/Циндао) → Гданьск / Копер → Польша / Сербия',
      clusters: ['CL-CN-JS', 'CL-CN-SD', 'CL-CN-ZJ', 'CL-CN-AH'],
      dest: 'DEST-PL',
      dist_km: 18400,
      legs: 'Море 17 900 км + авто 500 км (преимущественно силами поставщика CIF/DAP · ⚠ риск потери слота)',
      days: '48–68 дн. (стресс до 120 дн.)',
      dg: 'Сырьё д.в. (IMO 6.1 / 9) · зона закупок',
      data_tag: 'Контрактная модель',
      waypoints: [[31.23, 121.47], [1.26, 103.82], [29.96, 32.55], [45.55, 13.73], [44.81, 20.46], [50.03, 19.21]]
    }
  ];

  const PIPELINE_SKUS = [
    {
      id: 'PL-01', group: 'G3', stage_ru: 'Рег. РФ · авг. 2026', stage_en: 'RF Reg · Aug 2026',
      name_ru: 'Мефеноксам (Металаксил-М)', name_en: 'Mefenoxam (Metalaxyl-M)',
      cas: '70630-17-0', form: 'КС', product: 'Плагин, КС',
      site: 'PL_CONTRACT / BY_CONTRACT', freight: 'Buyer-managed (FOB/EXW)', origin: 'Китай / Индия', dg: 'Non-DG',
      emergency: false, note_ru: 'Системный фунгицид · обязателен лаб. тест пробной партии под рецептуру площадки',
      note_en: 'Systemic fungicide · lab trial of sample batch required before supplier switch'
    },
    {
      id: 'PL-02', group: 'G2', stage_ru: 'Рег. РФ · авг. 2026', stage_en: 'RF Reg · Aug 2026',
      name_ru: 'Метрибузин + Флумиоксазин', name_en: 'Metribuzin + Flumioxazin',
      cas: '21087-64-9 / 103361-09-7', form: 'КС', product: 'Импульс Макс, КС',
      site: 'RS_CONTRACT / BY_CONTRACT', freight: 'Supplier-managed (CIF/DAP)', origin: 'Китай + Индия (бэкап)', dg: 'DG · IMO 9',
      emergency: false, note_ru: 'Соевая линейка · квалифицированный бэкап-завод в Индии как рычаг сроков',
      note_en: 'Soybean lineup · qualified India backup plant as OTIF discipline lever'
    },
    {
      id: 'PL-03', group: 'G2', stage_ru: 'Рег. РФ · авг. 2026', stage_en: 'RF Reg · Aug 2026',
      name_ru: 'С-метолахлор + Изоксафлютол', name_en: 'S-Metolachlor + Isoxaflutole',
      cas: '87392-12-9 / 141112-29-0', form: 'МСК', product: 'Адвайзер, МСК',
      site: 'RS_CONTRACT / BY_CONTRACT', freight: 'Buyer-managed (FOB/EXW)', origin: 'Китай / Индия', dg: 'DG · IMO 9',
      emergency: false, note_ru: 'Сложная МСК-форма (MSO + органоглины) · высокий риск срыва слота при задержке КНР',
      note_en: 'Complex OD form (MSO + organoclays) · high slot-loss risk if China shipment slips'
    },
    {
      id: 'PL-04', group: 'G2', stage_ru: 'Рег. РФ · авг. 2026', stage_en: 'RF Reg · Aug 2026',
      name_ru: 'Этефон', name_en: 'Ethephon',
      cas: '16672-87-0', form: 'ВР', product: 'Стоик, ВР',
      site: 'CN_CONTRACT / BY_CONTRACT', freight: 'Supplier-managed (CIF/DAP)', origin: 'Китай', dg: 'DG · IMO 8',
      emergency: false, note_ru: 'Регулятор роста · контрактная формуляция в КНР / ЕАЭС, IMO 8',
      note_en: 'Plant growth regulator · CN / EAEU contract formulation, IMO 8'
    },
    {
      id: 'PL-05', group: 'G3', stage_ru: 'Рег. РФ · авг. 2026', stage_en: 'RF Reg · Aug 2026',
      name_ru: 'Боскалид + Дифеноконазол', name_en: 'Boscalid + Difenoconazole',
      cas: '188425-85-6 / 119446-68-3', form: 'КС', product: 'Эквинокс, КС',
      site: 'PL_CONTRACT', freight: 'Buyer-managed (FOB/EXW)', origin: 'Китай + Индия', dg: 'DG · IMO 9',
      emergency: true, note_ru: 'Критичен при вспышках склеротиниоза · перевод на контролируемый фрахт + буфер',
      note_en: 'Critical for sclerotinia spikes · target for buyer-managed freight + safety buffer'
    },
    {
      id: 'PL-06', group: 'G4', stage_ru: 'Радар РБ/РМ → РФ', stage_en: 'RB/MD Radar → RF',
      name_ru: 'Хлорантранилипрол', name_en: 'Chlorantraniliprole',
      cas: '500008-45-7', form: 'МКС', product: 'Снеир, МКС',
      site: 'BY_CONTRACT / 2028+ RF', freight: 'Buyer-managed (FOB/EXW)', origin: 'Китай', dg: 'DG · IMO 9',
      emergency: false, note_ru: 'Фора 6–24 мес. до РФ · МКС требует pre-shipment check и лаб. валидации образца',
      note_en: '6–24 mo lead ahead of RF · CS form requires pre-shipment check & lab sample test'
    },
    {
      id: 'PL-07', group: 'G2', stage_ru: 'Радар РБ/РМ → РФ', stage_en: 'RB/MD Radar → RF',
      name_ru: 'С-метолахлор + Квинмерак', name_en: 'S-Metolachlor + Quinmerac',
      cas: '87392-12-9 / 90717-03-6', form: 'МСК', product: 'Амадеус Форте, МСК',
      site: 'RS_CONTRACT', freight: 'Supplier-managed (CIF/DAP)', origin: 'Китай / Индия', dg: 'DG · IMO 9',
      emergency: false, note_ru: 'Зарегистрирован в РБ/РМ · масляная суспензия (МСК) для рапса/свеклы',
      note_en: 'Registered in BY/MD · OD formulation for rapeseed / sugar beet'
    },
    {
      id: 'PL-08', group: 'G2', stage_ru: 'Радар РБ/РМ → РФ', stage_en: 'RB/MD Radar → RF',
      name_ru: 'Тифенсульфурон-метил + Амидосульфурон', name_en: 'Thifensulfuron-methyl + Amidosulfuron',
      cas: '79277-27-3 / 120923-37-7', form: 'ВДГ', product: 'Эсквайр, ВДГ',
      site: 'RS_CONTRACT / BY_CONTRACT', freight: 'Supplier-managed (CIF/DAP)', origin: 'Китай', dg: 'Non-DG',
      emergency: false, note_ru: 'Зарегистрирован в РБ/РМ · сульфонилмочевины (ВДГ)',
      note_en: 'Registered in BY/MD · sulfonylurea WDG herbicide'
    },
    {
      id: 'PL-09', group: 'G4', stage_ru: 'Радар РБ/РМ → РФ', stage_en: 'RB/MD Radar → RF',
      name_ru: 'Флоникамид', name_en: 'Flonicamid',
      cas: '158062-67-0', form: 'ВДГ', product: 'Флай',
      site: 'BY_CONTRACT', freight: 'Supplier-managed (CIF/DAP)', origin: 'Китай', dg: 'Non-DG',
      emergency: false, note_ru: 'Зарегистрирован в РБ/РМ · селективный инсектицид',
      note_en: 'Registered in BY/MD · selective insecticide'
    },
    {
      id: 'PL-10', group: 'G4', stage_ru: 'Радар РБ/РМ → РФ', stage_en: 'RB/MD Radar → RF',
      name_ru: 'Эмамектин бензоат', name_en: 'Emamectin Benzoate',
      cas: '155569-91-8', form: 'ВГ', product: 'Эклипс, ВГ',
      site: 'CN_CONTRACT / BY_CONTRACT', freight: 'Buyer-managed (FOB/EXW)', origin: 'Китай (ферментация)', dg: 'DG · IMO 6.1',
      emergency: false, note_ru: 'Зарегистрирован в РБ/РМ · IMO 6.1, приоритет контроля отгрузки',
      note_en: 'Registered in BY/MD · IMO 6.1, priority for shipment-readiness control'
    }
  ];

  const EMERGENCY_MOLECULES = [
    { key: 'боскалид', en: 'Boscalid', ru: 'Боскалид', cas: '188425-85-6', trigger_ru: 'Вспышки склеротиниоза', trigger_en: 'Sclerotinia outbreaks', action_ru: 'Целевой перевод на FOB/EXW + страховой буфер ГП/сырья', action_en: 'Target FOB/EXW switch + safety stock buffer' },
    { key: 'протиоконазол', en: 'Prothioconazole', ru: 'Протиоконазол', cas: '178928-70-6', trigger_ru: 'Эпифитотии фузариоза', trigger_en: 'Fusarium epiphytotics', action_ru: 'Pre-shipment контроль в КНР + защита слота в Польше', action_en: 'CN pre-shipment check + Poland slot protection' },
    { key: 'фипронил', en: 'Fipronil', ru: 'Фипронил', cas: '120068-37-3', trigger_ru: 'Вспышки почвенных вредителей', trigger_en: 'Acute pest outbreaks', action_ru: 'Авиа / авто ADR (IMO 6.1) + квалифицированный бэкап', action_en: 'Air / ADR truck (IMO 6.1) + qualified backup' },
    { key: 'ацетамиприд', en: 'Acetamiprid', ru: 'Ацетамиприд', cas: '135410-20-7', trigger_ru: 'Вспышки шипоноски / вредителей', trigger_en: 'Beetle / sucking-pest spikes', action_ru: 'Дуал-сорсинг КНР ↔ Индия + переброска при срыве', action_en: 'CN ↔ IN dual-sourcing + fast reallocation' },
    { key: 'лямбда-цигалотрин', en: 'Lambda-Cyhalothrin', ru: 'Лямбда-цигалотрин', cas: '91465-08-6', trigger_ru: 'Резкие температурные вспышки', trigger_en: 'Warm-weather pest spikes', action_ru: 'Индия (без паузы CNY) + быстрый авто-канал', action_en: 'India (no CNY pause) + fast truck lane' },
    { key: 'бродифакум', en: 'Brodifacoum', ru: 'Бродифакум', cas: '56073-10-0', trigger_ru: 'Вспышки мышевидных грызунов', trigger_en: 'Rodent population spikes', action_ru: 'Неснижаемый остаток концентрата + FOB контроль', action_en: 'Permanent concentrate safety stock + FOB control' }
  ];

  let skuViewMode = 'current'; // 'current' | 'pipeline' | 'emergency'
  let freightFilter = 'ALL';   // 'ALL' | 'supplier' | 'buyer'
  let calcMode = 'stress';     // 'base' | 'stress'
  let calcRegion = 'south';    // 'south' | 'center' | 'siberia'
  let bottleneckMarker = null;

  function getLang() {
    const enBtn = document.querySelector('.lang-btn[onclick*="en"]');
    return (enBtn && enBtn.classList.contains('active')) ? 'en' : 'ru';
  }

  function inferDestinationSite(sku) {
    if (!sku) return 'BY_CONTRACT';
    if (sku.group === 'G3') return 'PL_CONTRACT (Фунгициды)';
    if (sku.group === 'G1') return 'CN_CONTRACT / BY_CONTRACT';
    if (sku.group === 'G2') return 'RS_CONTRACT / BY_CONTRACT';
    if (sku.group === 'G5') return 'EU-Specialties → PL/RS/BY';
    return 'BY_CONTRACT / PL_CONTRACT';
  }

  function isEmergencySku(sku) {
    if (!sku) return false;
    const hay = ((sku.name_ru || '') + ' ' + (sku.name_en || '')).toLowerCase();
    return EMERGENCY_MOLECULES.some(m => hay.includes(m.key) || hay.includes(m.en.toLowerCase()));
  }

  function getFreightControl(sku) {
    // Critical / DG IMO 6.1 / Emergency SKUs are prime targets for Buyer-managed FOB/EXW
    if (isEmergencySku(sku) || (sku && String(sku.imo_class || '').includes('6.1'))) {
      return 'buyer';
    }
    return 'supplier';
  }

  function fixEmails() {
    document.querySelectorAll('a[href*="dimasko@gmail.com"]').forEach(a => {
      a.href = 'mailto:dimasko.web@gmail.com';
      if (a.textContent.includes('dimasko@gmail.com')) {
        a.textContent = a.textContent.replace('dimasko@gmail.com', 'dimasko.web@gmail.com');
      }
    });
  }

  /* ── BLOCK 1: EXECUTIVE SUMMARY, TWO HORIZONS & OTIF FOCUS ─────────── */
  function patchExecutiveSummary() {
    const lang = getLang();

    // Update Hero Brief (100% contract model outside RF + two horizons, NDA-clean)
    const briefSpans = document.querySelectorAll('.hero-brief span');
    if (briefSpans[0]) {
      const ru = 'Модель контрактного производства в ЕС / СНГ / Азии (Польша, Сербия, Беларусь, Китай) → Сбыт готовых СЗР в РФ. Перспективная локализация в РФ — горизонт 2028+.';
      const en = 'Contract manufacturing model across EU / CIS / Asia (Poland, Serbia, Belarus, China) → Finished crop-protection sales in RF. Local RF plant horizon: 2028+.';
      briefSpans[0].setAttribute('data-ru', ru);
      briefSpans[0].setAttribute('data-en', en);
      briefSpans[0].textContent = lang === 'en' ? en : ru;
    }
    if (briefSpans[1]) {
      const ru = '250–300 конт./год (~80 SKU), круглогодичный поток сырья (DG + Non-DG) напрямую на контрактные площадки, минуя РФ. Главный фокус: синхронизация отгрузок в производственные слоты (OTIF).';
      const en = '250–300 containers/year (~80 SKUs), year-round raw-material flow (DG + Non-DG) directly to contract sites bypassing RF. Primary focus: OTIF slot synchronization.';
      briefSpans[1].setAttribute('data-ru', ru);
      briefSpans[1].setAttribute('data-en', en);
      briefSpans[1].textContent = lang === 'en' ? en : ru;
    }

    // Inject Two Horizons + Role Task Hierarchy card inside Hero
    const heroContainer = document.querySelector('.hero .container');
    const kpiStrip = heroContainer && heroContainer.querySelector('.kpi-strip');
    if (heroContainer && kpiStrip) {
      let hzBox = document.getElementById('zml-horizons-box');
      if (!hzBox) {
        hzBox = document.createElement('div');
        hzBox.id = 'zml-horizons-box';
        hzBox.className = 'zml-horizons-box';
        heroContainer.insertBefore(hzBox, kpiStrip);
      }
      hzBox.innerHTML = (lang === 'en') ? `
        <div class="zml-hz-card is-h1">
          <div class="zml-hz-kicker">HORIZON 1 · 2026–2027 (PRIORITY)</div>
          <div class="zml-hz-title">OTIF Slot Synchronization · Contract Plants</div>
          <div class="zml-hz-text">Uninterrupted raw-material supply to Poland, Serbia, Belarus &amp; China (250–300 cont./yr, ~80 SKUs). Task #1: full audit of current model; Task #2: OTIF discipline backed by real operational levers.</div>
        </div>
        <div class="zml-hz-card is-h2">
          <div class="zml-hz-kicker">HORIZON 2 · 2028+ (PROSPECTIVE)</div>
          <div class="zml-hz-title">Supply-Chain Redesign for Local RF Lines</div>
          <div class="zml-hz-text">Prospective transition of initial 3–4 liquid formulation lines (SE/CS/OD/SC) in Nevinnomyssk (2028+), requiring dedicated FEA routing &amp; lab re-qualification.</div>
        </div>
      ` : `
        <div class="zml-hz-card is-h1">
          <div class="zml-hz-kicker">ГОРИЗОНТ 1 · 2026–2027 (ПРИОРИТЕТ)</div>
          <div class="zml-hz-title">Синхронизация отгрузок в слоты (OTIF)</div>
          <div class="zml-hz-text">Бесперебойное обеспечение сырьём контрактных площадок (Польша, Сербия, Беларусь, Китай) — 250–300 конт./год. Задача №1: аудит текущей модели; Задача №2: OTIF-дисциплина с реальными инструментами влияния.</div>
        </div>
        <div class="zml-hz-card is-h2">
          <div class="zml-hz-kicker">ГОРИЗОНТ 2 · 2028+ (ПЕРСПЕКТИВА)</div>
          <div class="zml-hz-title">Перепроектирование под запуск 3–4 линий в РФ</div>
          <div class="zml-hz-text">Перспективная локализация жидких форм (СЭ/МКС/МСК/КС) в Невинномысске (середина–конец 2028 г.) с отдельной схемой ВЭД и лабораторной переквалификацией.</div>
        </div>
      `;
    }

    // Update KPI strip: OTIF focus instead of July 2027 launch
    const kpiCells = document.querySelectorAll('.kpi-strip .kpi-cell');
    if (kpiCells[0]) {
      const l = kpiCells[0].querySelector('.kpi-lbl');
      if (l) l.textContent = lang === 'en' ? 'Annual flow (~80 SKUs · contract sites)' : 'Годовой поток (~80 SKU · контрактные пл.)';
    }
    if (kpiCells[1]) {
      const v = kpiCells[1].querySelector('.kpi-val');
      const l = kpiCells[1].querySelector('.kpi-lbl');
      if (v) v.innerHTML = 'OTIF <span>KPI №1</span>';
      if (l) {
        const ru = 'Синхронизация сырья в слоты (2026–2027)';
        const en = 'Raw-material sync into plant slots (2026–27)';
        l.setAttribute('data-ru', ru);
        l.setAttribute('data-en', en);
        l.textContent = lang === 'en' ? en : ru;
      }
    }
    if (kpiCells[7]) {
      const v = kpiCells[7].querySelector('.kpi-val');
      const l = kpiCells[7].querySelector('.kpi-lbl');
      if (v) v.innerHTML = '2028+ <span>3–4 лин.</span>';
      if (l) l.textContent = lang === 'en' ? 'Prospective RF localization horizon' : 'Горизонт 2: перспективный запуск в РФ';
    }

    // Update Passport plants row
    const metaRows = document.querySelectorAll('.meta-card .meta-row');
    if (metaRows[3]) {
      const val = metaRows[3].querySelector('.meta-val');
      if (val) {
        val.innerHTML = `
          <span class="meta-country"><span class="cc-flag" data-country="PL"></span>${lang === 'en' ? 'Poland (Contract)' : 'Польша (Контракт)'}</span>
          <span class="meta-country"><span class="cc-flag" data-country="RS"></span>${lang === 'en' ? 'Serbia (Contract)' : 'Сербия (Контракт)'}</span>
          <span class="meta-country"><span class="cc-flag" data-country="BY"></span>${lang === 'en' ? 'Belarus (Contract)' : 'Беларусь (Контракт)'}</span>
          <span class="meta-country"><span class="cc-flag" data-country="CN"></span>${lang === 'en' ? 'China (Contract)' : 'Китай (Контракт)'}</span>
          <span class="meta-country"><span class="cc-flag" data-country="RU"></span>${lang === 'en' ? 'RF (FG Hub / 2028+)' : 'РФ (Склад ГП / 2028+)'}</span>
        `;
      }
    }

    // Update CTA text (remove July 2027 urgency, align to OTIF audit)
    const ctaSec = document.getElementById('cta');
    if (ctaSec) {
      const h2 = ctaSec.querySelector('h2');
      const p = ctaSec.querySelector('p');
      if (h2) h2.textContent = lang === 'en'
        ? 'Next Step: ~80 SKU Model Audit & OTIF Slot Protection'
        : 'Следующий шаг: аудит модели ~80 SKU и защита слотов (OTIF)';
      if (p) p.textContent = lang === 'en'
        ? 'Step 1: detailed audit of the active contract-manufacturing model (~80 SKUs, CIF/DAP terms, supplier delay history). Step 2: implement pre-shipment control, qualified backup plants, and selective FOB/EXW transition.'
        : 'Первоначальная задача — детальный аудит работающей контрактной модели (~80 SKU, базисы CIF/DAP, история срывов). Основная задача — синхронизация отгрузок в производственные слоты (OTIF) через реальные инструменты влияния.';
    }
  }

  /* ── BLOCK 2: SUPPLY CHAIN MAP (RAW BYPASSING RF + FG -> RF + BOTTLENECK) ─ */
  function patchSupplyChainMap() {
    const lang = getLang();
    try {
      if (typeof MATRIX_DATA !== 'undefined' && MATRIX_DATA) {
        MATRIX_DATA.destinations = DESTINATION_SITES.map(d => ({
          id: d.id,
          name_ru: lang === 'en' ? d.name_en : d.name_ru,
          lat: d.lat,
          lon: d.lon,
          role: lang === 'en' ? d.role_en : d.role_ru
        }));

        // Ensure contract-model routes (Raw bypassing RF + FG -> RF) exist once
        FINISHED_GOODS_ROUTES.forEach(nr => {
          if (!MATRIX_DATA.routes.some(r => r.id === nr.id)) {
            MATRIX_DATA.routes.unshift(nr);
          }
        });
      }
    } catch (_) {}

    const sel = document.getElementById('map-dest-select');
    if (sel) {
      const curVal = sel.value || 'ALL';
      sel.innerHTML = (lang === 'en')
        ? `<option value="ALL">All contract sites + RF FG Hub</option>
           <option value="DEST-PL">PL · Contract (Fungicides · raw bypasses RF)</option>
           <option value="DEST-RS">RS · Contract (Herbicides · raw bypasses RF)</option>
           <option value="DEST-BY">BY · Contract (EAEU · raw bypasses RF)</option>
           <option value="DEST-CN">CN · Contract (Simple forms)</option>
           <option value="DEST-RF">RF · Finished Goods Hub (2028+ plant)</option>`
        : `<option value="ALL">Все контрактные площадки + Склад ГП РФ</option>
           <option value="DEST-PL">Польша · Контракт (сырьё минуя РФ)</option>
           <option value="DEST-RS">Сербия · Контракт (сырьё минуя РФ)</option>
           <option value="DEST-BY">Беларусь · Контракт (сырьё минуя РФ)</option>
           <option value="DEST-CN">Китай · Контракт (простые формы)</option>
           <option value="DEST-RF">РФ · Склад ГП (2028+ пр-во)</option>`;
      sel.value = curVal;
    }

    // Add clear 2-flow responsibility banner directly under map legend
    const mapLegend = document.querySelector('#markets .map-legend');
    if (mapLegend) {
      let flowBanner = document.getElementById('zml-flow-banner');
      if (!flowBanner) {
        flowBanner = document.createElement('div');
        flowBanner.id = 'zml-flow-banner';
        flowBanner.className = 'zml-flow-banner';
        mapLegend.parentNode.insertBefore(flowBanner, mapLegend.nextSibling);
      }
      flowBanner.innerHTML = (lang === 'en') ? `
        <div class="zml-fb-item">
          <span class="tag tag-lev">FLOW 1 · INBOUND RAW MATERIALS</span>
          <div><strong>China / India → PL / RS / BY / CN (bypassing RF)</strong> · Managed by International Purchasing, predominantly supplier-arranged (CIF/DAP).</div>
        </div>
        <div class="zml-fb-item">
          <span class="tag tag-site">FLOW 2 · INBOUND FINISHED GOODS</span>
          <div><strong>Contract Plants (PL / RS / BY / CN) → Central Warehouse RF</strong> · Managed by International Logistics (transport + RF customs).</div>
        </div>
        <div class="zml-fb-item is-risk">
          <span class="tag tag-emg">⚠ RISK BOTTLENECK</span>
          <div><strong>China Supplier → Supplier-managed delivery (CIF/DAP):</strong> 7+ day shipping slip breaks the booked European production slot and cascades into missed RF sowing season.</div>
        </div>
      ` : `
        <div class="zml-fb-item">
          <span class="tag tag-lev">ПОТОК 1 · СЫРЬЁ (МИНУЯ РФ)</span>
          <div><strong>Китай / Индия → Польша / Сербия / Беларусь / Китай</strong> · Курирует отдел международных закупок, преимущественно силами поставщика (CIF/DAP).</div>
        </div>
        <div class="zml-fb-item">
          <span class="tag tag-site">ПОТОК 2 · ГОТОВАЯ ПРОДУКЦИЯ → РФ</span>
          <div><strong>Контрактные площадки (PL / RS / BY / CN) → Центральный склад в РФ</strong> · Курирует отдел международной логистики (транспорт + таможня РФ).</div>
        </div>
        <div class="zml-fb-item is-risk">
          <span class="tag tag-emg">⚠ ТОЧКА ПОТЕРИ КОНТРОЛЯ (BOTTLENECK)</span>
          <div><strong>Поставщик КНР → Доставка силами поставщика (CIF/DAP):</strong> сдвиг отгрузки на 7+ дней ведёт к потере слота на контрактной площадке и каскадному срыву сезона в РФ.</div>
        </div>
      `;
    }

    // Add interactive Risk Bottleneck pin onto Google Map once initialized
    placeBottleneckMarker();
  }

  function placeBottleneckMarker() {
    try {
      const map = (typeof gMap !== 'undefined' && gMap) ? gMap : null;
      const libs = (typeof GMapLibs !== 'undefined' && GMapLibs) ? GMapLibs : null;
      if (!map || !libs || !libs.AdvancedMarkerElement) return;
      if (bottleneckMarker) { bottleneckMarker.map = null; bottleneckMarker = null; }

      const lang = getLang();
      const el = document.createElement('div');
      el.className = 'zml-pin-bottleneck';
      el.textContent = lang === 'en' ? '⚠ CIF/DAP Risk' : '⚠ Риск сроков КНР';
      el.title = lang === 'en' ? 'Risk Bottleneck: Supplier-managed delivery' : 'Точка потери контроля: доставка силами поставщика (CIF/DAP)';

      bottleneckMarker = new libs.AdvancedMarkerElement({
        map: map,
        position: { lat: 31.8, lng: 117.2 },
        title: el.title
      });
      bottleneckMarker.append(el);
      bottleneckMarker.addListener('click', () => {
        if (typeof openMapInfoWindow === 'function') {
          openMapInfoWindow(
            lang === 'en'
              ? `<div style="font-family:Manrope,sans-serif;font-size:12px;line-height:1.45"><strong style="color:#8b2020">⚠ Risk Bottleneck: Supplier-Managed Delivery (CIF/DAP)</strong><br>Conflict between supplier rhythm ("today–tomorrow") and rigid European contract-plant slots. A 7+ day delay cancels the booked slot and jeopardizes the RF season.</div>`
              : `<div style="font-family:Manrope,sans-serif;font-size:12px;line-height:1.45"><strong style="color:#8b2020">⚠ Точка потери контроля (CIF/DAP силами поставщика)</strong><br>Разрыв между ритмом поставщика («сегодня–завтра–послезавтра») и жёстким слотом на контрактной площадке. Задержка 7+ дн. → потеря слота → срыв сезона в РФ.</div>`,
            null,
            bottleneckMarker
          );
        }
      });
    } catch (_) {}
  }

  /* ── BLOCK 3: FREIGHT CONTROL FILTER, LEVERAGE TOOLS & LAB TRIAL NOTE ── */
  function injectSkuV2Controls() {
    const filterBar = document.querySelector('#markets .filter-bar');
    if (!filterBar) return;

    if (!document.getElementById('zml-sku-mode-bar')) {
      const modeBar = document.createElement('div');
      modeBar.id = 'zml-sku-mode-bar';
      modeBar.className = 'zml-mode-bar';
      filterBar.parentNode.insertBefore(modeBar, filterBar);
    }

    if (!document.getElementById('zml-g5-panel')) {
      const g5Card = document.createElement('div');
      g5Card.id = 'zml-g5-panel';
      g5Card.className = 'zml-g5-panel';
      filterBar.parentNode.insertBefore(g5Card, filterBar);
    }

    // Add Freight Control dropdown inside filterBar
    if (!document.getElementById('sku-freight')) {
      const sel = document.createElement('select');
      sel.id = 'sku-freight';
      sel.className = 'filter-select';
      sel.addEventListener('change', () => {
        freightFilter = sel.value;
        if (typeof window.renderSkuTable === 'function') window.renderSkuTable();
      });
      const dgSel = document.getElementById('sku-dg');
      if (dgSel && dgSel.nextSibling) filterBar.insertBefore(sel, dgSel.nextSibling);
      else filterBar.appendChild(sel);
    }

    // Add 3 Leverage / Influence Tools panel above leverage-grid in Section 02
    const levGrid = document.getElementById('leverage-grid');
    if (levGrid && !document.getElementById('zml-lev-tools')) {
      const tools = document.createElement('div');
      tools.id = 'zml-lev-tools';
      tools.className = 'zml-lev-tools';
      levGrid.parentNode.insertBefore(tools, levGrid);
    }

    renderSkuModeBar();
    renderFreightSelect();
    renderG5Panel();
    renderLeverageTools();
  }

  function renderFreightSelect() {
    const sel = document.getElementById('sku-freight');
    if (!sel) return;
    const lang = getLang();
    sel.innerHTML = (lang === 'en')
      ? `<option value="ALL">All Freight Control</option>
         <option value="supplier">Supplier-managed (CIF/DAP · high delay risk)</option>
         <option value="buyer">Buyer-managed (FOB/EXW · target control)</option>`
      : `<option value="ALL">Контроль фрахта: все</option>
         <option value="supplier">Supplier-managed (CIF/DAP — риск задержки)</option>
         <option value="buyer">Buyer-managed (FOB/EXW — целевой контроль)</option>`;
    sel.value = freightFilter;
  }

  function renderLeverageTools() {
    const el = document.getElementById('zml-lev-tools');
    if (!el) return;
    const lang = getLang();
    el.innerHTML = (lang === 'en') ? `
      <div class="zml-lt-tool">
        <b>⚖ 1. Price &amp; Volume Competition (CN ↔ IN)</b>
        <span>18+ dual-sourced molecules allowing competitive tenders between China and India.</span>
      </div>
      <div class="zml-lt-tool">
        <b>🔄 2. Qualified Backup Plant (OTIF Lever)</b>
        <span>Fast order reallocation from Supplier 1 to Supplier 3 on shipping slips. <em>Note: COA/MSDS alone is insufficient — lab trial of a sample batch under the plant’s recipe is mandatory.</em></span>
      </div>
      <div class="zml-lt-tool">
        <b>🔍 3. Independent Pre-Shipment Control</b>
        <span>On-site readiness check via local agent / forwarder and selective switch of slot-critical SKUs from CIF/DAP to controlled FOB/EXW.</span>
      </div>
    ` : `
      <div class="zml-lt-tool">
        <b>⚖ 1. Ценовая конкуренция (Китай ↔ Индия)</b>
        <span>18+ позиций прямого дуал-сорсинга для тендерного давления на цену и условия.</span>
      </div>
      <div class="zml-lt-tool">
        <b>🔄 2. Квалифицированный бэкап-завод (рычаг сроков)</b>
        <span>Быстрая переброска заказа с Поставщика 1 на Поставщика 3 при срыве сроков. <em>Важно: COA/MSDS недостаточно — обязателен лабораторный тест пробной партии под рецептуру площадки.</em></span>
      </div>
      <div class="zml-lt-tool">
        <b>🔍 3. Независимый контроль готовности на месте</b>
        <span>Pre-shipment check через локального агента/перевозчика и точечный перевод критичных SKU с CIF/DAP на управляемый FOB/EXW.</span>
      </div>
    `;
  }

  function renderSkuModeBar() {
    const lang = getLang();
    const bar = document.getElementById('zml-sku-mode-bar');
    if (!bar) return;
    const items = [
      { id: 'current',   ru: '📦 Текущий портфель (44 SKU)', en: '📦 Current Portfolio (44 SKUs)' },
      { id: 'pipeline',  ru: '📡 Pipeline Radar (10 новинок РБ/РМ → РФ)', en: '📡 Pipeline Radar (10 RB/MD → RF)' },
      { id: 'emergency', ru: '🔥 Пожарный буфер (6 критических д.в.)', en: '🔥 Emergency Buffer (6 critical actives)' }
    ];
    bar.innerHTML = items.map(it => `
      <button type="button" class="zml-mode-btn${skuViewMode === it.id ? ' act' : ''}${it.id === 'emergency' ? ' is-emg' : ''}" data-mode="${it.id}">
        ${lang === 'en' ? it.en : it.ru}
      </button>
    `).join('');

    bar.querySelectorAll('.zml-mode-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        skuViewMode = btn.dataset.mode;
        renderSkuModeBar();
        if (typeof window.renderSkuTable === 'function') window.renderSkuTable();
      });
    });
  }

  function renderG5Panel() {
    const lang = getLang();
    const el = document.getElementById('zml-g5-panel');
    if (!el) return;
    const grpSel = document.getElementById('sku-group');
    const isG5 = grpSel && grpSel.value === 'G5';
    el.style.display = (skuViewMode === 'current' && isG5) ? 'block' : 'none';

    el.innerHTML = (lang === 'en') ? `
      <div class="zml-g5-hd">
        <strong>G5 CO-FORMULANTS · DUAL CONTOUR (SE / CS / OD / SC)</strong>
        <span class="tag tag-hyp">🧪 Sample Lab Trial Required (COA/MSDS alone insufficient)</span>
      </div>
      <div class="zml-g5-grid">
        <div class="zml-g5-box"><b>Contour A · EU-Specialties (2026–2027)</b><span>Current standard at European contract sites (PL / RS / BY) for SE, CS, OD, SC.</span></div>
        <div class="zml-g5-box"><b>Contour B · Asia/RF-Substitution (2028+)</b><span>Prospective localization track for 2028+ RF lines. Mandatory lab validation of trial batch before switch.</span></div>
        <div class="zml-g5-box"><b>For CS / OD / SE-SC</b><span>Microcapsule wall formers (CS), MSO &amp; organoclays (OD), polycarboxylate dispersants &amp; xanthan (SE/SC).</span></div>
      </div>
    ` : `
      <div class="zml-g5-hd">
        <strong>КАТЕГОРИЯ G5 · ДВА КОНТУРА КО-ФОРМУЛЯНТОВ (СЭ / МКС / МСК / КС)</strong>
        <span class="tag tag-hyp">🧪 COA/MSDS недостаточно — обязателен лаб. тест пробной партии</span>
      </div>
      <div class="zml-g5-grid">
        <div class="zml-g5-box"><b>Контур A · EU-Specialties (2026–2027)</b><span>Текущий стандарт на контрактных площадках (Польша, Сербия, Беларусь) под сложные формы СЭ, МКС, МСК, КС.</span></div>
        <div class="zml-g5-box"><b>Контур B · Asia/RF-Substitution (2028+)</b><span>Перспективное замещение под запуск локальных линий в РФ (2028+). Смена поставщика только после лаб. теста пробной партии.</span></div>
        <div class="zml-g5-box"><b>Специализация по формам</b><span>МКС: изоцианаты/полиамины · МСК: MSO и органоглины · СЭ/КС: поликарбоксилатные диспергаторы, ксантан, антифризы.</span></div>
      </div>
    `;
  }

  function hookRenderSkuTable() {
    if (typeof window.renderSkuTable !== 'function') return;
    const origRender = window.renderSkuTable;
    window.renderSkuTable = function () {
      renderG5Panel();
      const tbody = document.getElementById('sku-tbody');
      const countEl = document.getElementById('sku-count');
      const lockEl = document.getElementById('lock-markets');
      const lang = getLang();

      if (skuViewMode === 'pipeline') {
        const q = (document.getElementById('sku-search')?.value || '').toLowerCase();
        const list = PIPELINE_SKUS.filter(p => {
          if (q && !(p.name_ru + ' ' + p.name_en + ' ' + p.product + ' ' + p.cas).toLowerCase().includes(q)) return false;
          if (freightFilter === 'buyer' && !p.freight.startsWith('Buyer')) return false;
          if (freightFilter === 'supplier' && !p.freight.startsWith('Supplier')) return false;
          return true;
        });
        if (countEl) countEl.textContent = lang === 'en' ? `Pipeline Radar: ${list.length} / 10` : `Pipeline Radar: ${list.length} / 10 новинок`;
        if (lockEl) lockEl.classList.remove('visible');
        if (tbody) {
          tbody.innerHTML = list.map(p => `
            <tr>
              <td><strong class="mono">${p.id}</strong><br><span class="tag tag-lev">${lang === 'en' ? p.stage_en : p.stage_ru}</span></td>
              <td><strong>${lang === 'en' ? p.name_en : p.name_ru}</strong><br><span class="mono" style="font-size:10.5px;color:var(--dim)">CAS ${p.cas} · ${p.form}</span>${p.emergency ? '<br><span class="tag tag-emg">🔥 Пожарный буфер</span>' : ''}</td>
              <td><span class="tag ${p.dg.startsWith('DG') ? 'tag-dg' : 'tag-ok'}">${p.dg}</span></td>
              <td><strong>${p.product}</strong><br><span style="font-size:11px;color:var(--dim)">${lang === 'en' ? p.note_en : p.note_ru}</span></td>
              <td><span class="tag tag-site">${p.site}</span><br><span class="tag ${p.freight.startsWith('Buyer') ? 'tag-ok' : 'tag-hyp'}">${p.freight}</span></td>
              <td><span class="tag tag-hyp">🧪 Лаб. тест пробы</span><br><span style="font-size:11px;color:var(--dim)">${p.origin}</span></td>
            </tr>
          `).join('');
        }
        return;
      }

      if (skuViewMode === 'emergency') {
        if (countEl) countEl.textContent = lang === 'en' ? 'Emergency Buffer: 6 critical actives' : 'Пожарный буфер: 6 критических д.в.';
        if (lockEl) lockEl.classList.remove('visible');
        if (tbody) {
          tbody.innerHTML = EMERGENCY_MOLECULES.map((m, i) => `
            <tr>
              <td><strong class="mono">EMG-0${i + 1}</strong><br><span class="tag tag-emg">🔥 Emergency_Buffer</span></td>
              <td><strong>${lang === 'en' ? m.en : m.ru}</strong><br><span class="mono" style="font-size:10.5px;color:var(--dim)">CAS ${m.cas}</span></td>
              <td><span class="tag tag-dg">Target: Buyer-managed (FOB/EXW)</span></td>
              <td><strong>${lang === 'en' ? m.trigger_en : m.trigger_ru}</strong></td>
              <td><span class="tag tag-site">PL / RS / BY → RF</span></td>
              <td><strong style="color:var(--red);font-size:11.5px">${lang === 'en' ? m.action_en : m.action_ru}</strong></td>
            </tr>
          `).join('');
        }
        return;
      }

      origRender.apply(this, arguments);
      if (!tbody) return;
      try {
        const allSkus = (typeof MATRIX_DATA !== 'undefined' && MATRIX_DATA.skus) ? MATRIX_DATA.skus : [];
        let visibleCount = 0;
        tbody.querySelectorAll('tr').forEach(tr => {
          const idEl = tr.querySelector('td:first-child strong');
          const id = idEl ? idEl.textContent.trim() : '';
          const sku = allSkus.find(x => x.id === id);
          if (!sku) return;
          const fc = getFreightControl(sku);
          if (freightFilter !== 'ALL' && fc !== freightFilter) {
            tr.style.display = 'none';
            return;
          }
          visibleCount++;
          const td2 = tr.querySelector('td:nth-child(2)');
          const td5 = tr.querySelector('td:nth-child(5)');
          const td6 = tr.querySelector('td:nth-child(6)');
          if (td2 && isEmergencySku(sku) && !td2.querySelector('.tag-emg')) {
            td2.insertAdjacentHTML('beforeend', ' <span class="tag tag-emg">🔥 Пожарный буфер</span>');
          }
          if (td5 && !td5.querySelector('.tag-site')) {
            const fcTag = fc === 'buyer'
              ? '<span class="tag tag-ok">Target: Buyer-managed (FOB/EXW)</span>'
              : '<span class="tag tag-hyp">Supplier-managed (CIF/DAP)</span>';
            td5.insertAdjacentHTML('beforeend', `<br><span class="tag tag-site">${inferDestinationSite(sku)}</span><br>${fcTag}`);
          }
          if (td6 && !td6.querySelector('.tag-lab')) {
            td6.insertAdjacentHTML('beforeend', `<br><span class="tag tag-lab" style="font-size:9.5px">${lang === 'en' ? '🧪 Lab sample test req.' : '🧪 Нужен лаб. тест пробы'}</span>`);
          }
        });
        if (freightFilter !== 'ALL' && countEl) {
          countEl.textContent = lang === 'en' ? `Filtered by freight: ${visibleCount} SKUs` : `Фильтр по фрахту: ${visibleCount} SKU`;
        }
      } catch (_) {}
    };
  }

  /* ── BLOCK 4: LEAD TIME CALCULATOR + STRUCTURAL RISK + SWOT + 30-60-90 ── */
  function injectLeadTimeCalculator() {
    const stratSec = document.getElementById('strategy');
    const scenCard = stratSec && stratSec.querySelector('.card');
    if (!scenCard) return;

    if (!document.getElementById('zml-struct-risk')) {
      const riskBox = document.createElement('div');
      riskBox.id = 'zml-struct-risk';
      riskBox.className = 'card zml-risk-banner';
      scenCard.parentNode.insertBefore(riskBox, scenCard);
    }

    if (!document.getElementById('zml-lt-calc')) {
      const card = document.createElement('div');
      card.id = 'zml-lt-calc';
      card.className = 'card zml-lt-card';
      scenCard.parentNode.insertBefore(card, scenCard);
    }

    renderStructuralRisk();
    renderLeadTimeCalculator();
  }

  function renderStructuralRisk() {
    const box = document.getElementById('zml-struct-risk');
    if (!box) return;
    const lang = getLang();
    box.innerHTML = (lang === 'en') ? `
      <div class="card-sub" style="color:var(--red)">KEY STRUCTURAL RISK · SYSTEMIC LOSS OF SCHEDULE CONTROL (OTIF)</div>
      <div class="zml-risk-grid">
        <div class="zml-risk-col">
          <b>Root Cause</b>
          <p>Control over delivery timelines is objectively lost when raw-material freight and plant synchronization are left to Chinese suppliers (CIF/DAP).</p>
        </div>
        <div class="zml-risk-col">
          <b>Rhythm Conflict</b>
          <p>For a supplier, a "today–tomorrow" slip of 7+ days is routine business practice; for a European contract plant, it cancels the booked production slot and cascades into a missed RF sales season.</p>
        </div>
        <div class="zml-risk-col">
          <b>Management Principle</b>
          <p>A "reverse salesperson" cannot guarantee OTIF through goodwill alone — accountability must be backed by real tools: freight/agent control, financial levers, and a lab-qualified backup plant.</p>
        </div>
      </div>
    ` : `
      <div class="card-sub" style="color:var(--red)">КЛЮЧЕВОЙ СТРУКТУРНЫЙ РИСК · СИСТЕМНАЯ ПОТЕРЯ КОНТРОЛЯ СРОКОВ (OTIF)</div>
      <div class="zml-risk-grid">
        <div class="zml-risk-col">
          <b>Суть проблемы</b>
          <p>Контроль сроков объективно теряется, когда доставка сырья и её стыковка с контрактными площадками отданы на сторону поставщиков (CIF/DAP).</p>
        </div>
        <div class="zml-risk-col">
          <b>Конфликт культур и ритмов</b>
          <p>Для поставщика сдвиг «сегодня — завтра — послезавтра» на 1 неделю — норма; для контрактного производства это потеря забронированного слота и каскадный срыв сезона продаж в РФ.</p>
        </div>
        <div class="zml-risk-col">
          <b>Управленческий принцип</b>
          <p>«Продажник наоборот» не может отвечать за сроки только за счёт «хороших отношений» — кроме обязанностей нужны реальные инструменты: контроль фрахта/агента, финансовые рычаги и квалифицированный бэкап-завод.</p>
        </div>
      </div>
    `;
  }

  function renderLeadTimeCalculator() {
    const card = document.getElementById('zml-lt-calc');
    if (!card) return;
    const lang = getLang();

    const prodDays = 30;
    const transitDays = calcMode === 'stress' ? 120 : 80;
    const qcDays = 35;
    const totalDays = prodDays + transitDays + qcDays;

    const regions = {
      south:   { ru: 'Юг РФ (Март)',                en: 'South RF (March)',        baseOrderRu: 'Октябрь', stressOrderRu: 'Август – нач. сентября', baseOrderEn: 'October',  stressOrderEn: 'August – early Sept' },
      center:  { ru: 'Центр / Поволжье (Апр–Май)',  en: 'Center / Volga (Apr–May)', baseOrderRu: 'Ноябрь',  stressOrderRu: 'Сентябрь – нач. октября', baseOrderEn: 'November', stressOrderEn: 'September – early Oct' },
      siberia: { ru: 'Сибирь / Урал (Май)',         en: 'Siberia / Ural (May)',    baseOrderRu: 'Декабрь', stressOrderRu: 'Октябрь',                 baseOrderEn: 'December', stressOrderEn: 'October' }
    };
    const r = regions[calcRegion] || regions.south;
    const orderWindow = calcMode === 'stress'
      ? (lang === 'en' ? r.stressOrderEn : r.stressOrderRu)
      : (lang === 'en' ? r.baseOrderEn : r.baseOrderRu);

    const pPct = Math.round((prodDays / totalDays) * 100);
    const tPct = Math.round((transitDays / totalDays) * 100);
    const qPct = 100 - pPct - tPct;

    card.innerHTML = `
      <div class="card-sub">${lang === 'en' ? 'ORDER-WINDOW CALCULATOR (S&OP LEAD TIME · BASE 75–90d vs 120d STRESS)' : 'КАЛЬКУЛЯТОР ОКНА ЗАКАЗА (S&OP LEAD TIME · БАЗОВЫЙ 75–90 ДН. vs СТРЕСС 120 ДН.)'}</div>
      <div class="zml-lt-controls">
        <div class="zml-lt-group">
          <button type="button" class="tab-btn${calcMode === 'base' ? ' act' : ''}" data-cmode="base">${lang === 'en' ? 'Base (75–90 d transit)' : 'Базовый (75–90 дн.)'}</button>
          <button type="button" class="tab-btn zml-stress-btn${calcMode === 'stress' ? ' act' : ''}" data-cmode="stress">${lang === 'en' ? '⚠ Stress Scenario (120 d transit)' : '⚠ Стресс-сценарий (120 дн. доставка)'}</button>
        </div>
        <div class="zml-lt-group">
          <button type="button" class="tab-btn${calcRegion === 'south' ? ' act' : ''}" data-creg="south">${lang === 'en' ? regions.south.en : regions.south.ru}</button>
          <button type="button" class="tab-btn${calcRegion === 'center' ? ' act' : ''}" data-creg="center">${lang === 'en' ? regions.center.en : regions.center.ru}</button>
          <button type="button" class="tab-btn${calcRegion === 'siberia' ? ' act' : ''}" data-creg="siberia">${lang === 'en' ? regions.siberia.en : regions.siberia.ru}</button>
        </div>
      </div>

      <div class="zml-lt-result">
        <div class="zml-lt-metric">
          <span>${lang === 'en' ? 'TOTAL LEAD TIME' : 'ПОЛНЫЙ ЦИКЛ'}</span>
          <strong>${totalDays} ${lang === 'en' ? 'days' : 'дн.'} (~${(totalDays / 30).toFixed(1)} ${lang === 'en' ? 'mos' : 'мес.'})</strong>
        </div>
        <div class="zml-lt-metric is-accent">
          <span>${lang === 'en' ? 'LATEST ORDER POINT' : 'КРАЙНЯЯ ТОЧКА ЗАКАЗА'}</span>
          <strong>${orderWindow}</strong>
        </div>
      </div>

      <div class="zml-lt-bar" aria-label="Lead time breakdown">
        <div class="zml-lt-seg seg-prod" style="width:${pPct}%">${prodDays}д</div>
        <div class="zml-lt-seg seg-ship${calcMode === 'stress' ? ' is-stress' : ''}" style="width:${tPct}%">${transitDays}д</div>
        <div class="zml-lt-seg seg-qc" style="width:${qPct}%">${qcDays}д</div>
      </div>
      <div class="zml-lt-legend">
        <span><i class="dot-prod"></i>${lang === 'en' ? 'Synthesis Production (30 d)' : 'Производство д.в. (30 дн.)'}</span>
        <span><i class="dot-ship${calcMode === 'stress' ? ' is-stress' : ''}"></i>${lang === 'en' ? `Transit to Contract Site (${transitDays} d)` : `Доставка на площадку и таможня (${transitDays} дн.)`}</span>
        <span><i class="dot-qc"></i>${lang === 'en' ? 'Formulation Slot + QC + FG to RF (35 d)' : 'Слот формуляции + QC + ввоз ГП в РФ (35 дн.)'}</span>
      </div>
    `;

    card.querySelectorAll('[data-cmode]').forEach(b => {
      b.addEventListener('click', () => { calcMode = b.dataset.cmode; renderLeadTimeCalculator(); });
    });
    card.querySelectorAll('[data-creg]').forEach(b => {
      b.addEventListener('click', () => { calcRegion = b.dataset.creg; renderLeadTimeCalculator(); });
    });
  }

  /* ── UPDATED SWOT (CURRENT CONTRACT MODEL) & 30-60-90 OTIF ROADMAP ─── */
  function upgradeSwotAndRoadmap() {
    const lang = getLang();
    const swCn = document.getElementById('swot-swot-cn');
    const swotCard = swCn && swCn.closest('.card');
    if (swotCard) {
      const strip = swotCard.querySelector('.tab-strip');
      let paneV2 = document.getElementById('swot-swot-v2');
      if (strip && !document.getElementById('zml-swot-v2-btn')) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.id = 'zml-swot-v2-btn';
        btn.className = 'tab-btn act';
        btn.setAttribute('onclick', "showTab('swot-v2', this, 'swot')");
        strip.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('act'));
        strip.insertBefore(btn, strip.firstChild);

        paneV2 = document.createElement('div');
        paneV2.id = 'swot-swot-v2';
        paneV2.className = 'tab-pane act';
        swotCard.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('act'));
        swotCard.insertBefore(paneV2, swCn);
      }

      const v2Btn = document.getElementById('zml-swot-v2-btn');
      if (v2Btn) v2Btn.textContent = lang === 'en' ? 'Risks & SWOT (Current Model)' : 'Риски и SWOT (Текущая модель)';

      if (paneV2) {
        paneV2.innerHTML = (lang === 'en') ? `
          <div class="swot-grid">
            <div class="swot-box sw-s">
              <div class="swot-box-hd">S · Strengths</div>
              • Established year-round flow (250–300 containers/year, ~80 SKUs).<br>
              • Proven network of contract manufacturing sites (Poland, Serbia, Belarus, China).<br>
              • Structured administrative and contractual purchasing base.
            </div>
            <div class="swot-box sw-w">
              <div class="swot-box-hd">W · Weaknesses</div>
              • <strong>Loss of schedule control:</strong> raw-material logistics and plant sync are left to Chinese suppliers (CIF/DAP).<br>
              • Lack of hard operational tools for the "reverse salesperson" to enforce shipment dates.<br>
              • Dependence on supplier goodwill despite high sensitivity of booked plant slots.
            </div>
            <div class="swot-box sw-o">
              <div class="swot-box-hd">O · Opportunities</div>
              • Detailed audit of the working model &amp; selective switch of critical SKUs to controlled freight (FOB/EXW + local agents).<br>
              • Pool of lab-qualified backup plants (China ↔ India) as a real discipline lever.<br>
              • Building a manageable raw-material architecture ahead of 2028+ RF localization.
            </div>
            <div class="swot-box sw-t">
              <div class="swot-box-hd">T · Threats</div>
              • Loss of booked contract-plant slot due to a 7+ day raw-material delay.<br>
              • Cascading delay of finished crop-protection delivery into RF ahead of the sowing season &amp; revenue loss.<br>
              • Team burnout when carrying OTIF responsibility without operational levers.
            </div>
          </div>
        ` : `
          <div class="swot-grid">
            <div class="swot-box sw-s">
              <div class="swot-box-hd">S · Сильные стороны</div>
              • Отлаженный круглогодичный поток (250–300 конт./год, ~80 SKU).<br>
              • Работа с проверенными контрактными площадками (Польша, Сербия, Беларусь, Китай).<br>
              • Сформированная административная и договорная база в контуре закупок.
            </div>
            <div class="swot-box sw-w">
              <div class="swot-box-hd">W · Слабые стороны</div>
              • <strong>Потеря контроля над сроками:</strong> логистика сырья и её стыковка с производством отданы на сторону поставщиков (CIF/DAP).<br>
              • Отсутствие у «продажника наоборот» жёстких операционных инструментов влияния на отгрузку.<br>
              • Зависимость от «доброй воли» поставщика при высокой чувствительности производственных слотов.
            </div>
            <div class="swot-box sw-o">
              <div class="swot-box-hd">O · Возможности</div>
              • Детальный аудит текущей модели и точечный перевод критичных позиций под собственный контроль (FOB/EXW + локальные агенты/перевозчики).<br>
              • Пул лабораторно проверенных бэкап-заводов (Китай ↔ Индия) как реальный рычаг дисциплины.<br>
              • Подготовка управляемой сырьевой архитектуры к перспективному запуску линий в РФ (2028+).
            </div>
            <div class="swot-box sw-t">
              <div class="swot-box-hd">T · Угрозы</div>
              • Срыв производственного слота на контрактной площадке из-за задержки сырья на 7+ дней.<br>
              • Каскадный срыв сроков поставки готовых СЗР в РФ к посевному сезону и потеря выручки.<br>
              • Выгорание команды закупок из-за ответственности за сроки без реальных рычагов управления.
            </div>
          </div>
        `;
      }
    }

    // Update Roadmap 30-60-90 strictly per TZ §4 Block 4
    const stratCards = document.querySelectorAll('#strat-steps-inner .grid-2 > .card');
    if (stratCards[1]) {
      const rSub = stratCards[1].querySelector('.card-sub');
      if (rSub) {
        rSub.textContent = lang === 'en'
          ? 'ROADMAP · 30–60–90 DAYS (AUDIT → OTIF SYNC → CONTROLLED FREIGHT)'
          : 'ДОРОЖНАЯ КАРТА · 30–60–90 ДНЕЙ (АУДИТ МОДЕЛИ → OTIF-СИНХРОНИЗАЦИЯ → ЗАЩИТА СРОКОВ)';
      }
      const steps = (lang === 'en') ? [
        '<strong>Days 1–30 (Primary Task — Detailed Audit of Active Model):</strong> Audit the 250–300 container flow (~80 SKUs), log supplier delay statistics, map current Incoterms (CIF/DAP) and exact schedule-control loss points.',
        '<strong>Days 31–60 (OTIF Synchronization Tools):</strong> Set up pre-shipment readiness checkpoints, launch an Early Warning System for the production and planning blocks, and initiate lab qualification of backup suppliers for slot-critical SKUs.',
        '<strong>Days 61–90 (Schedule Protection &amp; Selective Redesign):</strong> Present an evidence-based cost/benefit calculation to the Production Director for shifting the most delay-sensitive SKUs from supplier-managed delivery to controlled freight (FOB/EXW + on-site agent).'
      ] : [
        '<strong>Дни 1–30 (Первоначальная задача — детальный анализ работающей модели):</strong> Аудит текущего потока (250–300 конт., ~80 SKU), фиксация статистики срывов по поставщикам, анализ действующих базисов (CIF/DAP) и точек потери контроля.',
        '<strong>Дни 31–60 (Внедрение инструментов синхронизации OTIF):</strong> Настройка контрольных точек готовности груза до отгрузки (Pre-shipment check), запуск Early Warning System для производственного блока и планирования, лабораторная квалификация бэкап-поставщиков по критичным SKU.',
        '<strong>Дни 61–90 (Защита сроков и точечная перестройка):</strong> Представление директору по производству расчёта «плюсы/минусы» по переводу наиболее чувствительных к срокам позиций с логистики поставщика на контролируемый фрахт (FOB/EXW + агент контроля отгрузки).'
      ];
      const rItems = stratCards[1].querySelectorAll('div[style*="border-radius:6px"]');
      rItems.forEach((el, i) => {
        if (steps[i]) el.innerHTML = steps[i];
      });
    }

    // Update Strategy Section Title & Subtitle (remove July 2027 urgency)
    const stratTitle = document.querySelector('#strategy .sec-title span[data-ru]');
    const stratSub = document.querySelector('#strategy .sec-sub');
    if (stratTitle) {
      const ru = 'Риски, SWOT-анализ, Lead Time и Roadmap 30–60–90';
      const en = 'Risks, SWOT Analysis, Lead Time & 30–60–90 Roadmap';
      stratTitle.setAttribute('data-ru', ru);
      stratTitle.setAttribute('data-en', en);
      stratTitle.textContent = lang === 'en' ? en : ru;
    }
    if (stratSub) {
      const ru = 'Синхронизация отгрузок в контрактные слоты (OTIF) · Управление рисками CIF/DAP · Горизонт 2028+';
      const en = 'Contract-slot OTIF synchronization · CIF/DAP risk mitigation · 2028+ localization horizon';
      stratSub.setAttribute('data-ru', ru);
      stratSub.setAttribute('data-en', en);
      stratSub.textContent = lang === 'en' ? en : ru;
    }
  }

  function applyAllV2() {
    fixEmails();
    patchExecutiveSummary();
    patchSupplyChainMap();
    injectSkuV2Controls();
    renderSkuModeBar();
    renderFreightSelect();
    renderG5Panel();
    renderLeverageTools();
    injectLeadTimeCalculator();
    upgradeSwotAndRoadmap();
    if (typeof window.renderSkuTable === 'function') window.renderSkuTable();
    if (typeof window.renderLogisticsMap === 'function') window.renderLogisticsMap();
  }

  if (typeof window.setLang === 'function') {
    const prevSetLang = window.setLang;
    window.setLang = function (lang) {
      prevSetLang(lang);
      applyAllV2();
    };
  }

  // Re-place bottleneck pin whenever map finishes initializing or re-renders
  if (typeof window.renderLogisticsMap === 'function') {
    const origMapRender = window.renderLogisticsMap;
    window.renderLogisticsMap = function () {
      const res = origMapRender.apply(this, arguments);
      placeBottleneckMarker();
      return res;
    };
  }

  hookRenderSkuTable();
  applyAllV2();
})();
