/**
 * SwarnaERP Mobile App - Shared Core & Page Renderers
 */
window.ERP = window.ERP || {};

(function () {
  function showToast(msg) {
    const el = document.getElementById('mToast');
    if (!el) return;
    el.textContent = msg;
    el.style.display = 'block';
    setTimeout(() => { el.style.display = 'none'; }, 2800);
  }

  function openSheet(html) {
    document.getElementById('mSheetContent').innerHTML = `<div class="m-sheet-handle"></div>${html}`;
    document.getElementById('mSheetBackdrop').classList.add('open');
  }

  function closeSheet() {
    document.getElementById('mSheetBackdrop').classList.remove('open');
  }

  function renderRates() {
    const r = window.ERP.Data.rates;
    const strip = document.getElementById('mRatesStrip');
    if (!strip) return;
    strip.innerHTML = `
      <span class="m-rate-chip">24K: ₹${Number(r.gold24k).toLocaleString('en-IN')}/g</span>
      <span class="m-rate-chip">22K: ₹${Number(r.gold22k).toLocaleString('en-IN')}/g</span>
      <span class="m-rate-chip">18K: ₹${Number(r.gold18k).toLocaleString('en-IN')}/g</span>
      <span class="m-rate-chip">Silver 999: ₹${Number(r.silver999).toFixed(2)}/g</span>
    `;
  }

  function openRatesSheet() {
    const r = window.ERP.Data.rates;
    openSheet(`
      <h6 class="fw-bold mb-3"><i class="bi bi-coin text-warning me-2"></i>Update Today's Metal Rates</h6>
      <form id="mRatesForm" class="row g-2">
        <div class="col-6"><label class="form-label small fw-semibold">Gold 24K (₹/g)</label><input type="number" step="0.01" id="mr24" class="form-control form-control-sm" value="${r.gold24k}" required /></div>
        <div class="col-6"><label class="form-label small fw-semibold">Gold 22K (₹/g)</label><input type="number" step="0.01" id="mr22" class="form-control form-control-sm" value="${r.gold22k}" required /></div>
        <div class="col-6"><label class="form-label small fw-semibold">Gold 18K (₹/g)</label><input type="number" step="0.01" id="mr18" class="form-control form-control-sm" value="${r.gold18k}" required /></div>
        <div class="col-6"><label class="form-label small fw-semibold">Silver 999 (₹/g)</label><input type="number" step="0.01" id="mrAg" class="form-control form-control-sm" value="${r.silver999}" required /></div>
        <div class="col-6 mt-3"><button type="button" id="mBtnSyncApi" class="btn btn-outline-primary w-100 py-2" style="border-radius:10px;">Sync Live API</button></div>
        <div class="col-6 mt-3"><button type="submit" class="btn btn-gold w-100 py-2">Save Rates</button></div>
      </form>
    `);
    document.getElementById('mBtnSyncApi')?.addEventListener('click', async () => {
      const res = await window.ERP.LiveRates?.fetchAndApply({ force: true, silent: false });
      if (res && res.ok) {
        const nr = window.ERP.Data.rates;
        document.getElementById('mr24').value = nr.gold24k;
        document.getElementById('mr22').value = nr.gold22k;
        document.getElementById('mr18').value = nr.gold18k;
        document.getElementById('mrAg').value = nr.silver999;
      }
    });
    document.getElementById('mRatesForm').addEventListener('submit', e => {
      e.preventDefault();
      r.gold24k = Number(document.getElementById('mr24').value);
      r.gold22k = Number(document.getElementById('mr22').value);
      r.gold18k = Number(document.getElementById('mr18').value);
      r.silver999 = Number(document.getElementById('mrAg').value);
      window.ERP.Store.save(window.ERP.Data);
      renderRates();
      closeSheet();
      showToast('Metal rates updated!');
      setTimeout(() => window.location.reload(), 400);
    });
  }

  function applyOsMode() {
    const params = new URLSearchParams(window.location.search);
    if (params.get('os')) localStorage.setItem('swarna_ui_os', params.get('os'));
    const isIos = (localStorage.getItem('swarna_ui_os') || 'android') === 'ios';
    document.body.classList.toggle('ios-mode', isIos);
    const btn = document.getElementById('mBtnOsToggle');
    if (btn) btn.innerHTML = isIos ? '<i class="bi bi-android2"></i>' : '<i class="bi bi-apple"></i>';
  }

  document.addEventListener('DOMContentLoaded', () => {
    applyOsMode();
    window.ERP.Data = window.ERP.Store.load();
    const sess = window.ERP.Auth.getSession();
    if (!sess) {
      window.location.href = 'login.php';
      return;
    }
    document.getElementById('mCompanySub').textContent = window.ERP.Data.company.name;
    renderRates();
    window.addEventListener('erp:ratesUpdated', renderRates);

    document.getElementById('mBtnOsToggle')?.addEventListener('click', () => {
      const cur = localStorage.getItem('swarna_ui_os') || 'ios';
      localStorage.setItem('swarna_ui_os', cur === 'ios' ? 'android' : 'ios');
      applyOsMode();
      showToast(`Switched to ${cur === 'ios' ? 'Android Material' : 'Apple iOS'} UI`);
    });

    document.getElementById('mSheetBackdrop')?.addEventListener('click', e => {
      if (e.target.id === 'mSheetBackdrop') closeSheet();
    });
    document.getElementById('mBtnRates')?.addEventListener('click', openRatesSheet);
    document.getElementById('mRatesStrip')?.addEventListener('click', openRatesSheet);

    const body = document.getElementById('mBody');
    const page = body?.dataset.mobilePage;
    if (page && typeof window.ERP.MobilePages?.[page] === 'function') {
      window.ERP.MobilePages[page](body, sess);
    }
  });

  window.ERP.MobileUI = { showToast, openSheet, closeSheet, renderRates };
  window.ERP.MobilePages = window.ERP.MobilePages || {};
})();
