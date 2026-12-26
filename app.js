(() => {
  const state = {
    activeTab: 'models',
    modelCategory: 'all',
    modelSize: 'all',
    searchQuery: '',
    selectedBrand: 'hisense',
    compareCategory: 'all',
    compareSize: 'all',
    deferredPrompt: null
  };

  // Elements
  const headerTitle = document.getElementById('headerTitle');
  const headerSub = document.getElementById('headerSub');
  const searchWrap = document.getElementById('searchWrap');
  const searchInput = document.getElementById('searchInput');
  const clearSearch = document.getElementById('clearSearch');

  const modelCategoryChips = document.getElementById('modelCategoryChips');
  const modelSizeChips = document.getElementById('modelSizeChips');
  const modelsList = document.getElementById('modelsList');

  const distToggle = document.getElementById('distToggle');
  const distArrow = document.getElementById('distArrow');
  const distPanel = document.getElementById('distPanel');
  const distSlider = document.getElementById('distSlider');
  const distMeters = document.getElementById('distMeters');
  const distRecSize = document.getElementById('distRecSize');
  const distApplyBtn = document.getElementById('distApplyBtn');

  const brandSwitcher = document.getElementById('brandSwitcher');
  const compareCategoryChips = document.getElementById('compareCategoryChips');
  const compareSizeChips = document.getElementById('compareSizeChips');
  const compareList = document.getElementById('compareList');

  const detailModal = document.getElementById('detailModal');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const closeModal = document.getElementById('closeModal');
  const sheetBadges = document.getElementById('sheetBadges');
  const sheetTitle = document.getElementById('sheetTitle');
  const sheetSubtitle = document.getElementById('sheetSubtitle');
  const sheetBody = document.getElementById('sheetBody');

  const navItems = document.querySelectorAll('.nav-item');
  const tabPanels = document.querySelectorAll('.tab-panel');
  const toastEl = document.getElementById('toast');
  const installBtn = document.getElementById('installBtn');

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.remove('hidden');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toastEl.classList.add('hidden'), 2000);
  }

  function matchesSize(model, selectedSize) {
    if (selectedSize === 'all') return true;
    const nums = model.sizeNums || [];
    if (Number(selectedSize) === 98) {
      return nums.some(n => n >= 98);
    }
    return nums.includes(Number(selectedSize));
  }

  function buildWhatsAppCompareUrl(model, brand) {
    const comp = model.competitors[brand.id];
    const lines = [
      `*مقارنة Samsung ${model.name} VS ${brand.short}*`,
      `الفئة: ${model.category}`,
      '',
      `*سامسونج ${model.name}:*`,
      `• المقاسات: ${model.sizes}`,
      `• اللوحة: ${model.panel}`,
      `• المعالج: ${model.processor}`,
      `• التردد: ${model.refresh}`,
      `• الصوت: ${model.sound}`,
      '',
      `*${brand.ar} (${brand.short}) — ${comp.model}:*`,
      `• اللوحة: ${comp.panel}`,
      `• التردد: ${comp.refresh}`,
      `• الصوت: ${comp.sound}`,
      '',
      `*ليه تختار سامسونج ${model.name}؟*`,
      ...comp.wins.slice(0, 3).map(w => `✅ ${w}`)
    ];
    return `https://wa.me/?text=${encodeURIComponent(lines.join('\n'))}`;
  }

  function buildWhatsAppModelUrl(model) {
    const lines = [
      `*Samsung ${model.name} (${model.category})*`,
      model.tagline,
      '',
      `• المقاسات: ${model.sizes}`,
      `• اللوحة: ${model.panel}`,
      `• المعالج: ${model.processor}`,
      `• التردد: ${model.refresh}`,
      `• الصوت: ${model.sound}`,
      `• النظام: ${model.os}`,
      '',
      `*أهم المميزات:*`,
      ...model.ksps.slice(0, 3).map(k => `✅ ${k.title}: ${k.desc}`)
    ];
    return `https://wa.me/?text=${encodeURIComponent(lines.join('\n'))}`;
  }

  // ===== TAB 1: SAMSUNG MODELS ONLY =====
  function renderModelCategoryChips() {
    modelCategoryChips.innerHTML = CATEGORIES.map(cat => `
      <button class="chip ${state.modelCategory === cat.id ? 'active' : ''}" data-cat="${esc(cat.id)}">
        ${esc(cat.label)}
      </button>
    `).join('');

    modelCategoryChips.querySelectorAll('.chip').forEach(btn => {
      btn.addEventListener('click', () => {
        state.modelCategory = btn.dataset.cat;
        renderModelCategoryChips();
        renderModels();
      });
    });
  }

  function renderModelSizeChips() {
    modelSizeChips.innerHTML = SIZE_FILTERS.map(s => `
      <button class="size-chip ${String(state.modelSize) === String(s.id) ? 'active' : ''}" data-size="${esc(s.id)}">
        ${esc(s.label)}
      </button>
    `).join('');

    modelSizeChips.querySelectorAll('.size-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        state.modelSize = btn.dataset.size;
        renderModelSizeChips();
        renderModels();
      });
    });
  }

  function renderModels() {
    const q = state.searchQuery.trim().toLowerCase();
    const filtered = SAMSUNG_MODELS.filter(m => {
      if (state.modelCategory !== 'all' && m.category !== state.modelCategory) return false;
      if (!matchesSize(m, state.modelSize)) return false;
      if (!q) return true;
      return [m.name, m.category, m.tier, m.tagline, m.sizes, m.panel, m.processor, m.refresh, m.sound, m.keywords]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });

    if (!filtered.length) {
      modelsList.innerHTML = `<div class="empty-state">مفيش موديل مطابق للبحث أو المقاس ده.<br/>جرّب تغيّر المقاس أو الفئة.</div>`;
      return;
    }

    modelsList.innerHTML = filtered.map(m => `
      <article class="model-card" data-id="${esc(m.id)}">
        <div class="card-top">
          <div class="model-title-wrap">
            <h3>${esc(m.name)}</h3>
            <p class="model-tagline">${esc(m.tagline)}</p>
          </div>
          <span class="cat-badge">${esc(m.category)}</span>
        </div>
        <div class="spec-grid-3">
          <div class="spec-mini">
            <span>المقاسات</span>
            <strong>${esc(m.sizes)}</strong>
          </div>
          <div class="spec-mini">
            <span>التردد</span>
            <strong>${esc(m.refresh.split('•')[0].trim())}</strong>
          </div>
          <div class="spec-mini">
            <span>الصوت</span>
            <strong>${esc(m.sound.split('•')[0].trim())}</strong>
          </div>
        </div>
        <div class="card-foot">
          <span>${esc(m.processor)}</span>
          <span class="open-cta">المواصفات كاملة ←</span>
        </div>
      </article>
    `).join('');

    modelsList.querySelectorAll('.model-card').forEach(card => {
      card.addEventListener('click', () => openSamsungDetail(card.dataset.id));
    });
  }

  function openSamsungDetail(modelId) {
    const m = SAMSUNG_MODELS.find(x => x.id === modelId);
    if (!m) return;

    sheetBadges.innerHTML = `
      <span class="cat-badge">${esc(m.category)}</span>
      <span class="cat-badge">${esc(m.tier)}</span>
    `;
    sheetTitle.textContent = m.name;
    sheetSubtitle.textContent = m.tagline;

    sheetBody.innerHTML = `
      <div class="specs-grid-2">
        <div class="spec-tile"><span>المقاسات (بوصة)</span><strong>${esc(m.sizes)}</strong></div>
        <div class="spec-tile"><span>نوع اللوحة</span><strong>${esc(m.panel)}</strong></div>
        <div class="spec-tile"><span>المعالج</span><strong>${esc(m.processor)}</strong></div>
        <div class="spec-tile"><span>التردد / HDMI</span><strong>${esc(m.refresh)}</strong></div>
        <div class="spec-tile"><span>الصوت</span><strong>${esc(m.sound)}</strong></div>
        <div class="spec-tile"><span>النظام والأمان</span><strong>${esc(m.os)}</strong></div>
      </div>

      <div class="pitch-box">
        <div class="pitch-box-head">
          <strong>💬 جملة البيع في 10 ثواني</strong>
          <button class="copy-btn" data-copy="${esc(m.name + ': ' + m.pitch)}">نسخ</button>
        </div>
        <p>${esc(m.pitch)}</p>
      </div>

      <div class="ksp-list">
        ${m.ksps.map((k, i) => `
          <div class="ksp-item">
            <span class="ksp-num">${i + 1}</span>
            <div>
              <strong>${esc(k.title)}</strong>
              <p>${esc(k.desc)}</p>
            </div>
          </div>
        `).join('')}
      </div>

      <div class="extras-box">🎁 <strong>مزايا إضافية:</strong> ${esc(m.extras)}</div>

      <div class="sheet-actions">
        <a class="wa-share-btn" href="${buildWhatsAppModelUrl(m)}" target="_blank" rel="noopener">
          📲 مشاركة مواصفات ${esc(m.name)} على واتساب
        </a>
        <button class="jump-compare-btn" id="jumpToCompareBtn">⚔️ شوف مقارنات ${esc(m.name)} مع المنافسين</button>
      </div>
    `;

    const copyBtn = sheetBody.querySelector('.copy-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(copyBtn.dataset.copy);
          showToast('تم نسخ جملة البيع ✅');
        } catch {
          showToast('انسخ النص يدوياً');
        }
      });
    }

    sheetBody.querySelector('#jumpToCompareBtn').addEventListener('click', () => {
      closeDetail();
      state.compareCategory = m.category;
      switchTab('compare');
      renderCompareCategoryChips();
      renderComparisons();
    });

    detailModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeDetail() {
    detailModal.classList.add('hidden');
    document.body.style.overflow = '';
  }

  // ===== TAB 2: COMPARISONS (SIDE-BY-SIDE COLUMNS) =====
  function renderBrandSwitcher() {
    brandSwitcher.innerHTML = BRANDS.map(b => `
      <button class="brand-btn ${state.selectedBrand === b.id ? 'active' : ''}" data-brand="${b.id}">
        <span class="b-dot" style="background:${b.color}"></span>
        <span>${esc(b.label)}</span>
      </button>
    `).join('');

    brandSwitcher.querySelectorAll('.brand-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.selectedBrand = btn.dataset.brand;
        renderBrandSwitcher();
        renderComparisons();
      });
    });
  }

  function renderCompareCategoryChips() {
    compareCategoryChips.innerHTML = CATEGORIES.map(cat => `
      <button class="chip ${state.compareCategory === cat.id ? 'active' : ''}" data-cat="${esc(cat.id)}">
        ${esc(cat.label)}
      </button>
    `).join('');

    compareCategoryChips.querySelectorAll('.chip').forEach(btn => {
      btn.addEventListener('click', () => {
        state.compareCategory = btn.dataset.cat;
        renderCompareCategoryChips();
        renderComparisons();
      });
    });
  }

  function renderCompareSizeChips() {
    compareSizeChips.innerHTML = SIZE_FILTERS.map(s => `
      <button class="size-chip ${String(state.compareSize) === String(s.id) ? 'active' : ''}" data-size="${esc(s.id)}">
        ${esc(s.label)}
      </button>
    `).join('');

    compareSizeChips.querySelectorAll('.size-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        state.compareSize = btn.dataset.size;
        renderCompareSizeChips();
        renderComparisons();
      });
    });
  }

  function renderComparisons() {
    const brand = BRANDS.find(b => b.id === state.selectedBrand) || BRANDS[0];

    const list = SAMSUNG_MODELS.filter(m => {
      if (state.compareCategory !== 'all' && m.category !== state.compareCategory) return false;
      return matchesSize(m, state.compareSize);
    });

    if (!list.length) {
      compareList.innerHTML = `<div class="empty-state">مفيش موديل سامسونج بالمقاس ده في الفئة المختارة.<br/>جرّب اختيار <strong>كل المقاسات</strong> أو فئة تانية.</div>`;
      return;
    }

    compareList.innerHTML = list.map(m => {
      const comp = m.competitors[brand.id];
      return `
        <article class="pair-card">
          <div class="pair-head">
            <span class="cat-tag">${esc(m.category)}</span>
            <span class="pair-vs">Samsung ${esc(m.name)} VS ${esc(brand.short)}</span>
          </div>

          <div class="pair-columns">
            <div class="col-box col-samsung">
              <span class="col-brand-label sam">سامسونج</span>
              <div class="col-model">${esc(m.name)}</div>
              <div class="col-spec"><span>المقاسات</span><strong>${esc(m.sizes)}</strong></div>
              <div class="col-spec"><span>اللوحة</span><strong>${esc(m.panel)}</strong></div>
              <div class="col-spec"><span>المعالج</span><strong>${esc(m.processor)}</strong></div>
              <div class="col-spec"><span>التردد</span><strong>${esc(m.refresh)}</strong></div>
              <div class="col-spec"><span>الصوت</span><strong>${esc(m.sound)}</strong></div>
              <div class="col-spec"><span>النظام</span><strong>${esc(m.os)}</strong></div>
            </div>

            <div class="col-box col-comp">
              <span class="col-brand-label oth">${esc(brand.ar)} (${esc(brand.short)})</span>
              <div class="col-model">${esc(comp.model)}</div>
              <div class="col-spec"><span>المقاسات</span><strong>${esc(comp.sizes)}</strong></div>
              <div class="col-spec"><span>اللوحة</span><strong>${esc(comp.panel)}</strong></div>
              <div class="col-spec"><span>المعالج</span><strong>${esc(comp.processor)}</strong></div>
              <div class="col-spec"><span>التردد</span><strong>${esc(comp.refresh)}</strong></div>
              <div class="col-spec"><span>الصوت</span><strong>${esc(comp.sound)}</strong></div>
              <div class="col-spec"><span>النظام</span><strong>${esc(comp.os)}</strong></div>
            </div>
          </div>

          <div class="win-box">
            <h4>✅ إيه اللي بيميز سامسونج ${esc(m.name)} عن ${esc(brand.short)}؟</h4>
            <ul>
              ${comp.wins.map(w => `<li>${esc(w)}</li>`).join('')}
            </ul>
            <a class="wa-share-btn" href="${buildWhatsAppCompareUrl(m, brand)}" target="_blank" rel="noopener">
              📲 مشاركة المقارنة للعميل على واتساب
            </a>
          </div>
        </article>
      `;
    }).join('');
  }

  // Navigation
  function switchTab(tab) {
    state.activeTab = tab;
    navItems.forEach(item => item.classList.toggle('active', item.dataset.tab === tab));
    tabPanels.forEach(panel => panel.classList.toggle('active', panel.id === `tab-${tab}`));
    searchWrap.classList.toggle('hidden', tab !== 'models');

    if (tab === 'models') {
      headerTitle.textContent = 'موديلات سامسونج 2026';
      headerSub.textContent = '15 موديل بمواصفاتها الكاملة';
    } else {
      headerTitle.textContent = 'مقارنة سامسونج بالمنافسين';
      headerSub.textContent = 'LG • Hisense • Haier • Toshiba (السوق المصري)';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  navItems.forEach(item => item.addEventListener('click', () => switchTab(item.dataset.tab)));

  // Search
  searchInput.addEventListener('input', () => {
    state.searchQuery = searchInput.value;
    clearSearch.classList.toggle('hidden', !state.searchQuery);
    renderModels();
  });

  clearSearch.addEventListener('click', () => {
    searchInput.value = '';
    state.searchQuery = '';
    clearSearch.classList.add('hidden');
    renderModels();
    searchInput.focus();
  });

  // Modal close
  modalBackdrop.addEventListener('click', closeDetail);
  closeModal.addEventListener('click', closeDetail);

  // PWA Install
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    state.deferredPrompt = e;
    installBtn.classList.remove('hidden');
  });
  installBtn.addEventListener('click', async () => {
    if (!state.deferredPrompt) return;
    state.deferredPrompt.prompt();
    const { outcome } = await state.deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      showToast('تم تثبيت التطبيق 📱');
      installBtn.classList.add('hidden');
    }
    state.deferredPrompt = null;
  });

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
  }

  // ===== VIEWING DISTANCE CALCULATOR =====
  function getRecommendedSize(meters) {
    if (meters < 1.9) return { label: '32" – 43"', filter: 43 };
    if (meters < 2.3) return { label: '50"', filter: 50 };
    if (meters < 2.7) return { label: '55"', filter: 55 };
    if (meters < 3.2) return { label: '65"', filter: 65 };
    if (meters < 3.7) return { label: '75"', filter: 75 };
    if (meters < 4.3) return { label: '85"', filter: 85 };
    return { label: '98" – 115"', filter: 98 };
  }

  function updateDistanceCalc() {
    const val = parseFloat(distSlider.value);
    const rec = getRecommendedSize(val);
    distMeters.textContent = `${val.toFixed(2).replace(/\.00$/, '').replace(/(\.\d)0$/, '$1')} م`;
    distRecSize.textContent = rec.label;
    distApplyBtn.dataset.filterSize = String(rec.filter);
    distApplyBtn.textContent = `اعرض موديلات ${rec.filter === 98 ? '98"+' : rec.filter + '"'}`;
  }

  distToggle.addEventListener('click', () => {
    const isHidden = distPanel.classList.toggle('hidden');
    distArrow.classList.toggle('open', !isHidden);
  });

  distSlider.addEventListener('input', updateDistanceCalc);

  distApplyBtn.addEventListener('click', () => {
    state.modelCategory = 'all';
    state.modelSize = distApplyBtn.dataset.filterSize || 'all';
    renderModelCategoryChips();
    renderModelSizeChips();
    renderModels();
    modelsList.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  // Init
  updateDistanceCalc();
  renderModelCategoryChips();
  renderModelSizeChips();
  renderModels();
  renderBrandSwitcher();
  renderCompareCategoryChips();
  renderCompareSizeChips();
  renderComparisons();
})();
