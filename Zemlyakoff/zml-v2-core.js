(() => {
  'use strict';

  /* ═══════════════════════════════════════════════════════════════════════
     ZML-2026 v2.0 CORE — REAL OPERATING & FEA MODEL OF ZEMLYAKOFF GROUP
     5 Destination Sites · Pipeline Radar (RB/RM -> RF) · G5 Dual-Contour
     Emergency Buffer (6 actives) · Lead Time 75-90d vs 120d Stress Calc
     Updated SWOT v2.0 · Email fix (dimasko.web@gmail.com)
     ═══════════════════════════════════════════════════════════════════════ */

  const DESTINATION_SITES = [
    {
      id: 'DEST-BY',
      code: 'BY_GRODNO',
      name_ru: 'РБ · Гродно (80–90%)',
      name_en: 'BY · Grodno (80–90%)',
      lat: 53.68,
      lon: 23.83,
      role_ru: 'Опорный формуляционный хаб (загрузка 80–90%), основная масса текущих формуляций под ЕАЭС',
      role_en: 'Core formulation hub (80–90% utilization), primary volume of current EAEU formulations'
    },
    {
      id: 'DEST-PL',
      code: 'PL_TOLLING',
      name_ru: 'Польша · Фунгициды',
      name_en: 'Poland · Fungicides',
      lat: 50.03,
      lon: 19.21,
      role_ru: 'Толлинговое производство сложных фунгицидов с европейскими ко-формулянтами (ЗемлякоФФ Европа)',
      role_en: 'Tolling production of complex fungicides using EU specialty co-formulants'
    },
    {
      id: 'DEST-RS',
      code: 'RS_TOLLING',
      name_ru: 'Сербия · Гербициды',
      name_en: 'Serbia · Herbicides',
      lat: 44.81,
      lon: 20.46,
      role_ru: 'Толлинговое производство гербицидов (европейская химшкола вне ЕС, сниженные санкционные барьеры)',
      role_en: 'Tolling production of herbicides (non-EU European chemical base, lower sanctions friction)'
    },
    {
      id: 'DEST-CN',
      code: 'CN_TOLLING',
      name_ru: 'Китай · Толлинг',
      name_en: 'China · Tolling',
      lat: 32.06,
      lon: 120.89,
      role_ru: 'Контрактная формуляция наиболее простых продуктов непосредственно в Китае',
      role_en: 'Contract formulation of simpler standard products directly in China'
    },
    {
      id: 'DEST-RF',
      code: 'RU_NEVINNOMYSSK',
      name_ru: 'РФ · Невинномысск',
      name_en: 'RF · Nevinnomyssk',
      lat: 44.63,
      lon: 41.94,
      role_ru: 'Собственный завод «ЗемлякоФФ ФитоФармация» (до 25 000 т/год, 1-я очередь ~8 000 т/год): локализация СЭ, МКС, МСК, КС',
      role_en: 'Own plant Zemlyakoff Phytopharmacy (up to 25,000 t/yr, Phase 1 ~8,000 t/yr): SE, CS, OD, SC localization'
    }
  ];

  const PIPELINE_SKUS = [
    {
      id: 'PL-01', group: 'G3', stage: 'RF_AUG_2026', stage_ru: 'Рег. РФ · авг. 2026', stage_en: 'RF Reg · Aug 2026',
      name_ru: 'Мефеноксам (Металаксил-М)', name_en: 'Mefenoxam (Metalaxyl-M)',
      cas: '70630-17-0', form: 'КС', product: 'Плагин, КС',
      site: 'RU_NEVINNOMYSSK / PL_TOLLING', origin: 'Китай / Индия', dg: 'Non-DG',
      emergency: false, note_ru: 'Свежая регистрация РФ (авг. 2026) · системный фунгицид/протравитель',
      note_en: 'Fresh RF registration (Aug 2026) · systemic fungicide / seed treatment'
    },
    {
      id: 'PL-02', group: 'G2', stage: 'RF_AUG_2026', stage_ru: 'Рег. РФ · авг. 2026', stage_en: 'RF Reg · Aug 2026',
      name_ru: 'Метрибузин + Флумиоксазин', name_en: 'Metribuzin + Flumioxazin',
      cas: '21087-64-9 / 103361-09-7', form: 'КС', product: 'Импульс Макс, КС',
      site: 'RU_NEVINNOMYSSK / RS_TOLLING', origin: 'Китай + Индия (рычаг)', dg: 'DG · IMO 9',
      emergency: false, note_ru: 'Свежая регистрация РФ (авг. 2026) · программа 17 продуктов по сое',
      note_en: 'Fresh RF registration (Aug 2026) · 17-product soybean pipeline'
    },
    {
      id: 'PL-03', group: 'G2', stage: 'RF_AUG_2026', stage_ru: 'Рег. РФ · авг. 2026', stage_en: 'RF Reg · Aug 2026',
      name_ru: 'С-метолахлор + Изоксафлютол', name_en: 'S-Metolachlor + Isoxaflutole',
      cas: '87392-12-9 / 141112-29-0', form: 'МСК', product: 'Адвайзер, МСК',
      site: 'RU_NEVINNOMYSSK / BY_GRODNO', origin: 'Китай (изоксафлютол) / Индия', dg: 'DG · IMO 9',
      emergency: false, note_ru: 'Свежая рег. РФ (авг. 2026) · сложная МСК-форма (MSO + органоглины, QC Воронеж)',
      note_en: 'Fresh RF reg (Aug 2026) · complex OD formulation (MSO + organoclays, QC Voronezh)'
    },
    {
      id: 'PL-04', group: 'G2', stage: 'RF_AUG_2026', stage_ru: 'Рег. РФ · авг. 2026', stage_en: 'RF Reg · Aug 2026',
      name_ru: 'Этефон', name_en: 'Ethephon',
      cas: '16672-87-0', form: 'ВР', product: 'Стоик, ВР',
      site: 'CN_TOLLING / BY_GRODNO', origin: 'Китай (базовый синтез)', dg: 'DG · IMO 8',
      emergency: false, note_ru: 'Свежая рег. РФ (авг. 2026) · регулятор роста, коррозионный груз IMO 8',
      note_en: 'Fresh RF reg (Aug 2026) · plant growth regulator, corrosive IMO 8'
    },
    {
      id: 'PL-05', group: 'G3', stage: 'RF_AUG_2026', stage_ru: 'Рег. РФ · авг. 2026', stage_en: 'RF Reg · Aug 2026',
      name_ru: 'Боскалид + Дифеноконазол', name_en: 'Boscalid + Difenoconazole',
      cas: '188425-85-6 / 119446-68-3', form: 'КС', product: 'Эквинокс, КС',
      site: 'PL_TOLLING → RU_NEVINNOMYSSK', origin: 'Китай (боскалид) + Индия', dg: 'DG · IMO 9',
      emergency: true, note_ru: 'Свежая рег. РФ (авг. 2026) · критичен при вспышках склеротиниоза (пожарный буфер)',
      note_en: 'Fresh RF reg (Aug 2026) · critical for sclerotinia outbreaks (Emergency Buffer)'
    },
    {
      id: 'PL-06', group: 'G4', stage: 'RB_RM_RADAR', stage_ru: 'Радар РБ/РМ → РФ', stage_en: 'RB/MD Radar → RF',
      name_ru: 'Хлорантранилипрол', name_en: 'Chlorantraniliprole',
      cas: '500008-45-7', form: 'МКС', product: 'Снеир, МКС',
      site: 'RU_NEVINNOMYSSK / BY_GRODNO', origin: 'Китай (монопольный синтез)', dg: 'DG · IMO 9',
      emergency: false, note_ru: 'Фора 6–24 мес. до РФ · микрокапсульная МКС (изоцианаты/полиамины, QC Воронеж)',
      note_en: '6–24 mo lead ahead of RF · CS microcapsule form (isocyanates/polyamines, QC Voronezh)'
    },
    {
      id: 'PL-07', group: 'G2', stage: 'RB_RM_RADAR', stage_ru: 'Радар РБ/РМ → РФ', stage_en: 'RB/MD Radar → RF',
      name_ru: 'С-метолахлор + Квинмерак', name_en: 'S-Metolachlor + Quinmerac',
      cas: '87392-12-9 / 90717-03-6', form: 'МСК', product: 'Амадеус Форте, МСК',
      site: 'RS_TOLLING / RU_NEVINNOMYSSK', origin: 'Китай / Индия', dg: 'DG · IMO 9',
      emergency: false, note_ru: 'Зарегистрирован в РБ/РМ · масляная суспензия (МСК) для рапса/свеклы',
      note_en: 'Registered in BY/MD · OD formulation for rapeseed / sugar beet'
    },
    {
      id: 'PL-08', group: 'G2', stage: 'RB_RM_RADAR', stage_ru: 'Радар РБ/РМ → РФ', stage_en: 'RB/MD Radar → RF',
      name_ru: 'Тифенсульфурон-метил + Амидосульфурон', name_en: 'Thifensulfuron-methyl + Amidosulfuron',
      cas: '79277-27-3 / 120923-37-7', form: 'ВДГ', product: 'Эсквайр, ВДГ',
      site: 'RS_TOLLING / BY_GRODNO', origin: 'Китай', dg: 'Non-DG',
      emergency: false, note_ru: 'Зарегистрирован в РБ/РМ · сульфонилмочевинный гербицид (ВДГ)',
      note_en: 'Registered in BY/MD · sulfonylurea WDG herbicide'
    },
    {
      id: 'PL-09', group: 'G4', stage: 'RB_RM_RADAR', stage_ru: 'Радар РБ/РМ → РФ', stage_en: 'RB/MD Radar → RF',
      name_ru: 'Флоникамид', name_en: 'Flonicamid',
      cas: '158062-67-0', form: 'ВДГ', product: 'Флай',
      site: 'BY_GRODNO / RU_NEVINNOMYSSK', origin: 'Китай', dg: 'Non-DG',
      emergency: false, note_ru: 'Зарегистрирован в РБ/РМ · селективный инсектицид против сосущих вредителей',
      note_en: 'Registered in BY/MD · selective aphicide / sucking-pest insecticide'
    },
    {
      id: 'PL-10', group: 'G4', stage: 'RB_RM_RADAR', stage_ru: 'Радар РБ/РМ → РФ', stage_en: 'RB/MD Radar → RF',
      name_ru: 'Эмамектин бензоат', name_en: 'Emamectin Benzoate',
      cas: '155569-91-8', form: 'ВГ', product: 'Эклипс, ВГ',
      site: 'CN_TOLLING / BY_GRODNO', origin: 'Китай (ферментация)', dg: 'DG · IMO 6.1',
      emergency: false, note_ru: 'Зарегистрирован в РБ/РМ · био-инсектицид, высокий класс опасности IMO 6.1',
      note_en: 'Registered in BY/MD · fermentation insecticide, high-hazard IMO 6.1'
    }
  ];

  const EMERGENCY_MOLECULES = [
    { key: 'боскалид', en: 'Boscalid', ru: 'Боскалид', cas: '188425-85-6', trigger_ru: 'Вспышки склеротиниоза', trigger_en: 'Sclerotinia outbreaks', action_ru: 'Буфер в РФ/РБ + авто ADR / прямое Ж/Д', action_en: 'RF/BY safety stock + ADR truck / direct rail' },
    { key: 'протиоконазол', en: 'Prothioconazole', ru: 'Протиоконазол', cas: '178928-70-6', trigger_ru: 'Эпифитотии фузариоза', trigger_en: 'Fusarium epiphytotics', action_ru: 'Неснижаемый остаток + слоты PL/РФ', action_en: 'Minimum stock buffer + PL/RF slots' },
    { key: 'фипронил', en: 'Fipronil', ru: 'Фипронил', cas: '120068-37-3', trigger_ru: 'Вспышки почвенных и вредителей', trigger_en: 'Acute pest outbreaks', action_ru: 'Авиа / авто ADR (IMO 6.1) + резерв РБ', action_en: 'Air / ADR truck (IMO 6.1) + BY reserve' },
    { key: 'ацетамиприд', en: 'Acetamiprid', ru: 'Ацетамиприд', cas: '135410-20-7', trigger_ru: 'Массовые вспышки шипоноски / вредителей', trigger_en: 'Outbreaks of beetles / sucking pests', action_ru: 'Дуал-сорсинг CN+IN + буфер в Гродно', action_en: 'Dual CN+IN sourcing + Grodno buffer' },
    { key: 'лямбда-цигалотрин', en: 'Lambda-Cyhalothrin', ru: 'Лямбда-цигалотрин', cas: '91465-08-6', trigger_ru: 'Резкие температурные вспышки вредителей', trigger_en: 'Sudden warm-weather pest spikes', action_ru: 'Индия (без паузы CNY) + быстрый авто-канал', action_en: 'India (no CNY pause) + fast truck lane' },
    { key: 'бродифакум', en: 'Brodifacoum', ru: 'Бродифакум', cas: '56073-10-0', trigger_ru: 'Вспышки мышевидных грызунов (Юг РФ)', trigger_en: 'Rodent population spikes (South RF)', action_ru: 'Неснижаемый запас концентрата в РФ', action_en: 'Permanent concentrate safety stock in RF' }
  ];

  let skuViewMode = 'current'; // 'current' | 'pipeline' | 'emergency'
  let calcMode = 'stress';     // 'base' (80d) | 'stress' (120d)
  let calcRegion = 'south';    // 'south' | 'center' | 'siberia'

  function getLang() {
    const enBtn = document.querySelector('.lang-btn[onclick*="en"]');
    return (enBtn && enBtn.classList.contains('active')) ? 'en' : 'ru';
  }

  function inferDestinationSite(sku) {
    if (!sku) return 'BY_GRODNO';
    if (sku.group === 'G3') return 'PL_TOLLING → RU_NEVINNOMYSSK';
    if (sku.group === 'G1') return 'CN_TOLLING / BY_GRODNO';
    if (sku.group === 'G2') return 'RS_TOLLING / BY_GRODNO';
    if (sku.group === 'G5') return 'EU-Specialties → RU_NEVINNOMYSSK';
    return 'BY_GRODNO / RU_NEVINNOMYSSK';
  }

  function isEmergencySku(sku) {
    if (!sku) return false;
    const hay = ((sku.name_ru || '') + ' ' + (sku.name_en || '')).toLowerCase();
    return EMERGENCY_MOLECULES.some(m => hay.includes(m.key) || hay.includes(m.en.toLowerCase()));
  }

  /* ── 1. FIX EMAIL EVERYWHERE (dimasko@gmail.com -> dimasko.web@gmail.com) ── */
  function fixEmails() {
    document.querySelectorAll('a[href*="dimasko@gmail.com"]').forEach(a => {
      a.href = 'mailto:dimasko.web@gmail.com';
      if (a.textContent.includes('dimasko@gmail.com')) {
        a.textContent = a.textContent.replace('dimasko@gmail.com', 'dimasko.web@gmail.com');
      }
    });
  }

  /* ── 2. UPDATE 5 REAL DESTINATION SITES & HERO/PASSPORT FACTS ──────── */
  function patchDestinationSites() {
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
      }
    } catch (_) {}

    // Update destination dropdown (#map-dest-select) with all 5 real nodes
    const sel = document.getElementById('map-dest-select');
    if (sel) {
      const curVal = sel.value || 'ALL';
      sel.innerHTML = (lang === 'en')
        ? `<option value="ALL">All 5 production sites</option>
           <option value="DEST-BY">BY · Grodno (80–90% hub)</option>
           <option value="DEST-PL">PL · Tolling (Fungicides)</option>
           <option value="DEST-RS">RS · Tolling (Herbicides)</option>
           <option value="DEST-CN">CN · Tolling (Simple forms)</option>
           <option value="DEST-RF">RF · Nevinnomyssk (up to 25k t/yr)</option>`
        : `<option value="ALL">Все 5 производственных узлов</option>
           <option value="DEST-BY">РБ · Гродно (80–90% загрузки)</option>
           <option value="DEST-PL">Польша · Толлинг (Фунгициды)</option>
           <option value="DEST-RS">Сербия · Толлинг (Гербициды)</option>
           <option value="DEST-CN">Китай · Толлинг (Простые формы)</option>
           <option value="DEST-RF">РФ · Невинномысск (до 25 000 т/г)</option>`;
      sel.value = curVal;
    }

    // Update Hero Brief & KPI #2 (Nevinnomyssk up to 25,000 t/yr, Phase 1 ~8,000 t/yr)
    const briefSpans = document.querySelectorAll('.hero-brief span');
    if (briefSpans[0]) {
      const ru = 'ГК «ЗемлякоФФ» · Толлинг по собственным рецептурам (Гродно 80–90%, Польша, Сербия, Китай) + новый завод в Невинномысске до 25 000 т/год (1-я очередь ~8 000 т/год)';
      const en = 'Zemlyakoff Group · Proprietary-formula tolling (Grodno 80–90%, Poland, Serbia, China) + new Nevinnomyssk plant up to 25,000 t/yr (Phase 1 ~8,000 t/yr)';
      briefSpans[0].setAttribute('data-ru', ru);
      briefSpans[0].setAttribute('data-en', en);
      briefSpans[0].textContent = lang === 'en' ? en : ru;
    }

    const kpiCells = document.querySelectorAll('.kpi-strip .kpi-cell');
    if (kpiCells[1]) {
      const v = kpiCells[1].querySelector('.kpi-val');
      const l = kpiCells[1].querySelector('.kpi-lbl');
      if (v) v.innerHTML = '25 000 т <span>1-я оч. 8к</span>';
      if (l) {
        const ru = 'Невинномысск · СЭ / МКС / МСК / КС';
        const en = 'Nevinnomyssk · SE / CS / OD / SC';
        l.setAttribute('data-ru', ru);
        l.setAttribute('data-en', en);
        l.textContent = lang === 'en' ? en : ru;
      }
    }

    // Update Passport plants row to include China Tolling + Grodno 80-90%
    const metaRows = document.querySelectorAll('.meta-card .meta-row');
    if (metaRows[3]) {
      const val = metaRows[3].querySelector('.meta-val');
      if (val) {
        val.innerHTML = `
          <span class="meta-country"><span class="cc-flag" data-country="BY"></span>${lang === 'en' ? 'Grodno (80–90%)' : 'Гродно (80–90%)'}</span>
          <span class="meta-country"><span class="cc-flag" data-country="PL"></span>${lang === 'en' ? 'Poland (Fung.)' : 'Польша (Фунг.)'}</span>
          <span class="meta-country"><span class="cc-flag" data-country="RS"></span>${lang === 'en' ? 'Serbia (Herb.)' : 'Сербия (Герб.)'}</span>
          <span class="meta-country"><span class="cc-flag" data-country="CN"></span>${lang === 'en' ? 'China (Tolling)' : 'Китай (Толлинг)'}</span>
          <span class="meta-country"><span class="cc-flag" data-country="RU"></span>${lang === 'en' ? 'Nevinnomyssk' : 'Невинномысск'}</span>
        `;
      }
    }
  }

  /* ── 3. INJECT PIPELINE RADAR + G5 DUAL-CONTOUR + EMERGENCY BUFFER ─── */
  function injectSkuV2Controls() {
    const filterBar = document.querySelector('#markets .filter-bar');
    if (!filterBar || document.getElementById('zml-sku-mode-bar')) return;

    const modeBar = document.createElement('div');
    modeBar.id = 'zml-sku-mode-bar';
    modeBar.className = 'zml-mode-bar';
    filterBar.parentNode.insertBefore(modeBar, filterBar);

    const g5Card = document.createElement('div');
    g5Card.id = 'zml-g5-panel';
    g5Card.className = 'zml-g5-panel';
    filterBar.parentNode.insertBefore(g5Card, filterBar);

    renderSkuModeBar();
    renderG5Panel();
  }

  function renderSkuModeBar() {
    const lang = getLang();
    const bar = document.getElementById('zml-sku-mode-bar');
    if (!bar) return;
    const items = [
      { id: 'current',   ru: '📦 Текущий портфель РФ (44 SKU)', en: '📦 Current RF Portfolio (44 SKUs)' },
      { id: 'pipeline',  ru: '📡 Pipeline Radar 2027–2028 (10 новинок РБ/РМ → РФ)', en: '📡 Pipeline Radar 2027–2028 (10 RB/MD → RF)' },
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
        <span class="tag tag-hyp">🧪 QC_Validation_Required: True (Voronezh Lab)</span>
      </div>
      <div class="zml-g5-grid">
        <div class="zml-g5-box"><b>Contour A · EU-Specialties</b><span>Current standard at PL / RS / Grodno plants. High stability for SE, CS, OD, SC.</span></div>
        <div class="zml-g5-box"><b>Contour B · Asia/RF-Substitution</b><span>Localization track for Nevinnomyssk (up to 25k t/yr). Mandatory Voronezh lab validation before switch.</span></div>
        <div class="zml-g5-box"><b>For CS (Agent Power, Sneir)</b><span>Microcapsule wall formers (isocyanates / polyamines), protective colloids.</span></div>
        <div class="zml-g5-box"><b>For OD (Advisor, Amadeus Forte)</b><span>Methylated seed oils (MSO), organoclays (bentonites), oil-dispersion emulsifiers.</span></div>
        <div class="zml-g5-box"><b>For SE / SC (Norton Pro, Equinox)</b><span>Polycarboxylate dispersants, xanthan gum, antifoams, antifreeze agents.</span></div>
      </div>
    ` : `
      <div class="zml-g5-hd">
        <strong>КАТЕГОРИЯ G5 · ДВА КОНТУРА КО-ФОРМУЛЯНТОВ (СЭ / МКС / МСК / КС)</strong>
        <span class="tag tag-hyp">🧪 QC_Validation_Required: True (Лаборатория Воронеж)</span>
      </div>
      <div class="zml-g5-grid">
        <div class="zml-g5-box"><b>Контур A · EU-Specialties</b><span>Текущий стандарт европлощадок (Польша, Сербия, Гродно). Уход новинок РФ 2024–2026 от КЭ в СЭ, МКС, МСК, КС.</span></div>
        <div class="zml-g5-box"><b>Контур B · Asia/RF-Substitution</b><span>Замещение под собственный завод в Невинномысске (до 25 000 т/г). Обязательная валидация в лаборатории Воронежа.</span></div>
        <div class="zml-g5-box"><b>Для МКС (Агент Пауер, Снеир)</b><span>Стенкообразователи микрокапсул (изоцианаты/полиамины), защитные коллоиды.</span></div>
        <div class="zml-g5-box"><b>Для МСК (Адвайзер, Амадеус Форте)</b><span>Метилированные растительные масла (MSO), органоглины (бентониты), эмульгаторы масляных суспензий.</span></div>
        <div class="zml-g5-box"><b>Для СЭ / КС (Нортон Про, Статус Крос, Эквинокс)</b><span>Поликарбоксилатные диспергаторы, ксантановая камедь, пеногасители, антифризы.</span></div>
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
        const list = PIPELINE_SKUS.filter(p => !q || (p.name_ru + ' ' + p.name_en + ' ' + p.product + ' ' + p.cas).toLowerCase().includes(q));
        if (countEl) countEl.textContent = lang === 'en' ? `Pipeline Radar: ${list.length} / 10 (35 in reg. · 17 soy by 2027)` : `Pipeline Radar: ${list.length} / 10 (35 в рег. · 17 по сое до 2027)`;
        if (lockEl) lockEl.classList.remove('visible');
        if (tbody) {
          tbody.innerHTML = list.map(p => `
            <tr>
              <td><strong class="mono">${p.id}</strong><br><span class="tag tag-lev">${lang === 'en' ? p.stage_en : p.stage_ru}</span></td>
              <td><strong>${lang === 'en' ? p.name_en : p.name_ru}</strong><br><span class="mono" style="font-size:10.5px;color:var(--dim)">CAS ${p.cas} · ${p.form}</span>${p.emergency ? '<br><span class="tag tag-emg">🔥 Пожарный буфер</span>' : ''}</td>
              <td><span class="tag ${p.dg.startsWith('DG') ? 'tag-dg' : 'tag-ok'}">${p.dg}</span></td>
              <td><strong>${p.product}</strong><br><span style="font-size:11px;color:var(--dim)">${lang === 'en' ? p.note_en : p.note_ru}</span></td>
              <td><span class="tag tag-site">${p.site}</span><br><span style="font-size:11px;color:var(--dim)">${p.origin}</span></td>
              <td><span class="tag tag-hyp">🧪 QC Воронеж</span><br><span style="font-size:11px;color:var(--blue)">${lang === 'en' ? 'Lead window: 6–24 mo' : 'Фора ВЭД: 6–24 мес.'}</span></td>
            </tr>
          `).join('');
        }
        return;
      }

      if (skuViewMode === 'emergency') {
        if (countEl) countEl.textContent = lang === 'en' ? 'Emergency Buffer: 6 critical outbreak actives' : 'Пожарный буфер: 6 критических д.в. при аномалиях';
        if (lockEl) lockEl.classList.remove('visible');
        if (tbody) {
          tbody.innerHTML = EMERGENCY_MOLECULES.map((m, i) => `
            <tr>
              <td><strong class="mono">EMG-0${i + 1}</strong><br><span class="tag tag-emg">🔥 Emergency_Buffer</span></td>
              <td><strong>${lang === 'en' ? m.en : m.ru}</strong><br><span class="mono" style="font-size:10.5px;color:var(--dim)">CAS ${m.cas}</span></td>
              <td><span class="tag tag-dg">${lang === 'en' ? '120d sea risk' : 'Риск 120 дн. моря'}</span></td>
              <td><strong>${lang === 'en' ? m.trigger_en : m.trigger_ru}</strong></td>
              <td><span class="tag tag-site">RU_NEVINNOMYSSK / BY_GRODNO</span></td>
              <td><strong style="color:var(--red);font-size:11.5px">${lang === 'en' ? m.action_en : m.action_ru}</strong></td>
            </tr>
          `).join('');
        }
        return;
      }

      // Default mode: Current RF Portfolio (44 SKUs) + enrich rows with Destination_Site, Emergency_Buffer & G5 QC tag
      origRender.apply(this, arguments);
      if (!tbody) return;
      try {
        const rows = tbody.querySelectorAll('tr');
        const allSkus = (typeof MATRIX_DATA !== 'undefined' && MATRIX_DATA.skus) ? MATRIX_DATA.skus : [];
        rows.forEach(tr => {
          const idEl = tr.querySelector('td:first-child strong');
          const id = idEl ? idEl.textContent.trim() : '';
          const sku = allSkus.find(x => x.id === id);
          if (!sku) return;
          const td2 = tr.querySelector('td:nth-child(2)');
          const td5 = tr.querySelector('td:nth-child(5)');
          if (td2 && isEmergencySku(sku) && !td2.querySelector('.tag-emg')) {
            td2.insertAdjacentHTML('beforeend', ' <span class="tag tag-emg">🔥 Пожарный буфер</span>');
          }
          if (td2 && sku.group === 'G5' && !td2.querySelector('.tag-qc')) {
            td2.insertAdjacentHTML('beforeend', ' <span class="tag tag-hyp tag-qc">🧪 QC_Validation: True</span>');
          }
          if (td5 && !td5.querySelector('.tag-site')) {
            td5.insertAdjacentHTML('beforeend', `<br><span class="tag tag-site">${inferDestinationSite(sku)}</span>`);
          }
        });
      } catch (_) {}
    };
  }

  /* ── 4. LEAD TIME ORDER-WINDOW CALCULATOR (75–90d vs 120d STRESS) ──── */
  function injectLeadTimeCalculator() {
    const stratSec = document.getElementById('strategy');
    const scenCard = stratSec && stratSec.querySelector('.card');
    if (!scenCard || document.getElementById('zml-lt-calc')) return;

    const card = document.createElement('div');
    card.id = 'zml-lt-calc';
    card.className = 'card zml-lt-card';
    scenCard.parentNode.insertBefore(card, scenCard);
    renderLeadTimeCalculator();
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
      south:   { ru: 'Юг РФ (Март)',           en: 'South RF (March)',       targetMonth: 2,  baseOrderRu: 'Октябрь',   stressOrderRu: 'Август – нач. сентября', baseOrderEn: 'October',   stressOrderEn: 'August – early Sept' },
      center:  { ru: 'Центр / Поволжье (Апр–Май)', en: 'Center / Volga (Apr–May)', targetMonth: 3.5, baseOrderRu: 'Ноябрь',    stressOrderRu: 'Сентябрь – нач. октября', baseOrderEn: 'November',  stressOrderEn: 'September – early Oct' },
      siberia: { ru: 'Сибирь / Урал (Май)',    en: 'Siberia / Ural (May)',   targetMonth: 4,  baseOrderRu: 'Декабрь',   stressOrderRu: 'Октябрь',                 baseOrderEn: 'December',  stressOrderEn: 'October' }
    };
    const r = regions[calcRegion] || regions.south;
    const orderWindow = calcMode === 'stress'
      ? (lang === 'en' ? r.stressOrderEn : r.stressOrderRu)
      : (lang === 'en' ? r.baseOrderEn : r.baseOrderRu);

    const pPct = Math.round((prodDays / totalDays) * 100);
    const tPct = Math.round((transitDays / totalDays) * 100);
    const qPct = 100 - pPct - tPct;

    card.innerHTML = `
      <div class="card-sub">${lang === 'en' ? 'ORDER-WINDOW CALCULATOR (S&OP LEAD TIME · BASE vs 120-DAY STRESS)' : 'КАЛЬКУЛЯТОР ОКНА ЗАКАЗА (S&OP LEAD TIME · БАЗОВЫЙ vs СТРЕСС 120 ДНЕЙ)'}</div>
      <div class="zml-lt-controls">
        <div class="zml-lt-group">
          <button type="button" class="tab-btn${calcMode === 'base' ? ' act' : ''}" data-cmode="base">${lang === 'en' ? 'Base (75–90 d transit)' : 'Базовый (75–90 дн.)'}</button>
          <button type="button" class="tab-btn zml-stress-btn${calcMode === 'stress' ? ' act' : ''}" data-cmode="stress">${lang === 'en' ? '⚠ Stress: A. Zemlyakov (120 d CN→RF)' : '⚠ Стресс А. Землякова (120 дн. КНР→РФ)'}</button>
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
        <span><i class="dot-prod"></i>${lang === 'en' ? 'CN Plant Production (30 d)' : 'Производство КНР (30 дн.)'}</span>
        <span><i class="dot-ship${calcMode === 'stress' ? ' is-stress' : ''}"></i>${lang === 'en' ? `Transit & Customs (${transitDays} d)` : `Доставка КНР→РФ и таможня (${transitDays} дн.)`}</span>
        <span><i class="dot-qc"></i>${lang === 'en' ? 'Formulation + QC Voronezh (35 d)' : 'Формуляция + QC Воронеж (35 дн.)'}</span>
      </div>
    `;

    card.querySelectorAll('[data-cmode]').forEach(b => {
      b.addEventListener('click', () => { calcMode = b.dataset.cmode; renderLeadTimeCalculator(); });
    });
    card.querySelectorAll('[data-creg]').forEach(b => {
      b.addEventListener('click', () => { calcRegion = b.dataset.creg; renderLeadTimeCalculator(); });
    });
  }

  /* ── 5. UPDATED SWOT v2.0 (PRIMARY TAB WITH EXACT TZ §3 MODEL) ─────── */
  function upgradeSwotV2() {
    const lang = getLang();
    const swCn = document.getElementById('swot-swot-cn');
    const swotCard = swCn && swCn.closest('.card');
    if (!swotCard) return;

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
    if (v2Btn) v2Btn.textContent = lang === 'en' ? 'FEA Model v2.0 (Core)' : 'ВЭД-модель v2.0 (Общий)';

    if (paneV2) {
      paneV2.innerHTML = (lang === 'en') ? `
        <div class="swot-grid">
          <div class="swot-box sw-s">
            <div class="swot-box-hd">S · Strengths</div>
            • <strong>Proprietary formulas (60% → 80%+):</strong> direct active sourcing via Zemlyakoff Europe.<br>
            • <strong>4+1 tolling network:</strong> Grodno (80–90%), Poland (fungicides), Serbia (herbicides), China (simple forms).<br>
            • <strong>RB/MD → RF Registration Radar:</strong> 6–24 mo lead time to audit &amp; qualify suppliers.<br>
            • <strong>Voronezh QC Lab:</strong> particle size, stability &amp; assay check on every batch.
          </div>
          <div class="swot-box sw-w">
            <div class="swot-box-hd">W · Weaknesses</div>
            • <strong>China dependency on new actives:</strong> pinoxaden, boscalid, prothioconazole, chlorantraniliprole, isoxaflutole, flumioxazin.<br>
            • <strong>EU co-formulant dependency:</strong> shifting SE/CS/OD/SC to Nevinnomyssk requires lab re-qualification.<br>
            • <strong>Long QC validation cycle:</strong> no fast supplier switch without stability trials.
          </div>
          <div class="swot-box sw-o">
            <div class="swot-box-hd">O · Opportunities</div>
            • <strong>Nevinnomyssk plant (up to 25,000 t/yr):</strong> raw-material consolidation &amp; direct schedule control.<br>
            • <strong>China ↔ India dual-sourcing (18+ SKUs):</strong> triazoles, pyrethroids, acetamiprid, metribuzin, S-metolachlor.<br>
            • <strong>S&amp;OP "August Window":</strong> align purchasing with RB/MD/RF pipeline &amp; 17-product soy program.
          </div>
          <div class="swot-box sw-t">
            <div class="swot-box-hd">T · Critical Threats</div>
            • <strong>CN → RF transit up to 120 days [Fact: A. Zemlyakov, Jan 2025]:</strong> late orders miss the entire March–May sowing season.<br>
            • <strong>Outbreak spikes at 120d lead time:</strong> without Emergency Buffer on 6 actives (boscalid, prothioconazole, fipronil, acetamiprid, lambda-cyhalothrin, brodifacoum), market share is lost.<br>
            • <strong>EU sanctions/payments friction</strong> on PL tolling &amp; EU specialties + CN cluster price volatility.
          </div>
        </div>
      ` : `
        <div class="swot-grid">
          <div class="swot-box sw-s">
            <div class="swot-box-hd">S · Сильные стороны</div>
            • <strong>Собственные рецептуры (60% → цель 80%+):</strong> контроль через «ЗемлякоФФ Европа» и прямую закупку д.в.<br>
            • <strong>Диверсифицированный толлинг:</strong> Гродно (80–90%), Польша (фунгициды), Сербия (гербициды), Китай.<br>
            • <strong>Опережающий радар РБ/РМ → РФ:</strong> фора 6–24 мес. на аудит и квалификацию поставщиков до продаж в РФ.<br>
            • <strong>Сильный внутренний QC (Воронеж):</strong> контроль каждой партии по размеру частиц, стабильности и д.в.
          </div>
          <div class="swot-box sw-w">
            <div class="swot-box-hd">W · Слабые стороны</div>
            • <strong>Зависимость от КНР по новым д.в.:</strong> пиноксаден, боскалид, протиоконазол, хлорантранилипрол, изоксафлютол, флумиоксазин.<br>
            • <strong>Зависимость от EU ко-формулянтов:</strong> перенос СЭ/МКС/МСК/КС в Невинномысск требует переквалификации ПАВ.<br>
            • <strong>Длинный цикл QC-валидации:</strong> невозможность быстро сменить поставщика без тестов стабильности.
          </div>
          <div class="swot-box sw-o">
            <div class="swot-box-hd">O · Возможности</div>
            • <strong>Завод в Невинномысске (до 25 000 т/год):</strong> консолидация сырья, снижение толлинга и контроль графика.<br>
            • <strong>Дуал-сорсинг КНР ↔ Индия (18+ рычагов):</strong> триазолы, пиретроиды, ацетамиприд, метрибузин, С-метолахлор.<br>
            • <strong>S&amp;OP по «августовскому окну»:</strong> синхронизация с радаром РБ/РМ и программой 17 продуктов по сое.
          </div>
          <div class="swot-box sw-t">
            <div class="swot-box-hd">T · Критические угрозы</div>
            • <strong>Доставка КНР → РФ до 120 дней [Факт: А. Земляков, янв. 2025]:</strong> задержка заказа ведёт к полному выпадению из посевной (март–май).<br>
            • <strong>«Пожарные» вспышки при 120-дневном плече:</strong> без буфера по 6 д.в. (боскалид, протиоконазол, фипронил, ацетамиприд, лямбда-цигалотрин, бродифакум) — потеря доли рынка.<br>
            • <strong>Санкционные и платёжные ограничения EU-контура</strong> (Польша / EU-добавки) и волатильность цен КНР.
          </div>
        </div>
      `;
    }
  }

  function applyAllV2() {
    fixEmails();
    patchDestinationSites();
    injectSkuV2Controls();
    renderSkuModeBar();
    renderG5Panel();
    injectLeadTimeCalculator();
    renderLeadTimeCalculator();
    upgradeSwotV2();
    if (typeof window.renderSkuTable === 'function') window.renderSkuTable();
    if (typeof window.renderLogisticsMap === 'function') window.renderLogisticsMap();
  }

  // Hook language switch so v2.0 modules re-render cleanly in RU/EN
  if (typeof window.setLang === 'function') {
    const prevSetLang = window.setLang;
    window.setLang = function (lang) {
      prevSetLang(lang);
      applyAllV2();
    };
  }

  hookRenderSkuTable();
  applyAllV2();
})();
