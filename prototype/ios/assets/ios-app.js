/**
 * SwarnaERP iOS (iPhone & iPadOS) - Shared Core
 */
window.ERP = window.ERP || {};
window.ERP.IosPages = window.ERP.IosPages || {};

(function () {
  function showToast(msg) {
    const el = document.getElementById('iosToast');
    if (!el) return;
    el.textContent = msg;
    el.style.display = 'block';
    setTimeout(() => { el.style.display = 'none'; }, 2800);
  }

  function openSheet(html) {
    document.getElementById('iosSheetContent').innerHTML = `<div class="ios-sheet-handle"></div>${html}`;
    document.getElementById('iosSheetBackdrop').classList.add('open');
  }

  function closeSheet() {
    document.getElementById('iosSheetBackdrop').classList.remove('open');
  }

  function applyDeviceView() {
    const isIpad = localStorage.getItem('swarna_ios_device') === 'ipad';
    document.body.classList.toggle('ipad-view', isIpad);
    const btn = document.getElementById('iosDeviceToggle');
    if (btn) btn.innerHTML = isIpad ? '<i class="bi bi-phone me-1"></i>iPhone' : '<i class="bi bi-tablet me-1"></i>iPad';
  }

  function renderRates() {
    const r = window.ERP.Data.rates;
    const strip = document.getElementById('iosRatesStrip');
    if (!strip) return;
    strip.innerHTML = `
      <span class="ios-rate-chip">24K: ₹${Number(r.gold24k).toLocaleString('en-IN')}/g</span>
      <span class="ios-rate-chip">22K: ₹${Number(r.gold22k).toLocaleString('en-IN')}/g</span>
      <span class="ios-rate-chip">18K: ₹${Number(r.gold18k).toLocaleString('en-IN')}/g</span>
      <span class="ios-rate-chip">Silver 999: ₹${Number(r.silver999).toFixed(2)}/g</span>
    `;
  }

  function openRatesSheet() {
    const r = window.ERP.Data.rates;
    openSheet(`
      <h6 class="fw-bold mb-3"><i class="bi bi-coin text-warning me-2"></i>Update Today's Metal Rates</h6>
      <form id="iosRatesForm" class="row g-2">
        <div class="col-6"><label class="form-label small fw-semibold">Gold 24K (₹/g)</label><input type="number" step="0.01" id="ir24" class="form-control form-control-sm" value="${r.gold24k}" required /></div>
        <div class="col-6"><label class="form-label small fw-semibold">Gold 22K (₹/g)</label><input type="number" step="0.01" id="ir22" class="form-control form-control-sm" value="${r.gold22k}" required /></div>
        <div class="col-6"><label class="form-label small fw-semibold">Gold 18K (₹/g)</label><input type="number" step="0.01" id="ir18" class="form-control form-control-sm" value="${r.gold18k}" required /></div>
        <div class="col-6"><label class="form-label small fw-semibold">Silver 999 (₹/g)</label><input type="number" step="0.01" id="irAg" class="form-control form-control-sm" value="${r.silver999}" required /></div>
        <div class="col-6 mt-3"><button type="button" id="iBtnSyncApi" class="btn btn-outline-primary w-100 py-2" style="border-radius:11px;">Sync Live API</button></div>
        <div class="col-6 mt-3"><button type="submit" class="btn btn-gold w-100 py-2">Save Rates</button></div>
      </form>
    `);
    document.getElementById('iBtnSyncApi')?.addEventListener('click', async () => {
      const res = await window.ERP.LiveRates?.fetchAndApply({ force: true, silent: false });
      if (res && res.ok) {
        const nr = window.ERP.Data.rates;
        document.getElementById('ir24').value = nr.gold24k;
        document.getElementById('ir22').value = nr.gold22k;
        document.getElementById('ir18').value = nr.gold18k;
        document.getElementById('irAg').value = nr.silver999;
      }
    });
    document.getElementById('iosRatesForm').addEventListener('submit', e => {
      e.preventDefault();
      r.gold24k = Number(document.getElementById('ir24').value);
      r.gold22k = Number(document.getElementById('ir22').value);
      r.gold18k = Number(document.getElementById('ir18').value);
      r.silver999 = Number(document.getElementById('irAg').value);
      window.ERP.Store.save(window.ERP.Data);
      renderRates();
      closeSheet();
      showToast('Metal rates updated!');
      setTimeout(() => window.location.reload(), 400);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    applyDeviceView();
    window.ERP.Data = window.ERP.Store.load();
    const sess = window.ERP.Auth.getSession();
    if (!sess) {
      window.location.href = 'login.php';
      return;
    }
    document.getElementById('iosCompanySub').textContent = window.ERP.Data.company.name;
    renderRates();
    window.addEventListener('erp:ratesUpdated', renderRates);

    document.getElementById('iosDeviceToggle')?.addEventListener('click', () => {
      const cur = localStorage.getItem('swarna_ios_device') === 'ipad' ? 'iphone' : 'ipad';
      localStorage.setItem('swarna_ios_device', cur);
      applyDeviceView();
    });
    document.getElementById('iosSheetBackdrop')?.addEventListener('click', e => {
      if (e.target.id === 'iosSheetBackdrop') closeSheet();
    });
    document.getElementById('iosBtnRates')?.addEventListener('click', openRatesSheet);
    document.getElementById('iosRatesStrip')?.addEventListener('click', openRatesSheet);

    const body = document.getElementById('iosBody');
    const page = body?.dataset.iosPage;
    if (page && typeof window.ERP.IosPages[page] === 'function') {
      window.ERP.IosPages[page](body, sess);
    }
  });

  window.ERP.IosUI = { showToast, openSheet, closeSheet, renderRates };
})();
