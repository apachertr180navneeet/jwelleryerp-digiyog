/**
 * SwarnaERP - Live Gold & Silver Rate API Client
 */
window.ERP = window.ERP || {};

(function () {
  const LAST_SYNC_KEY = 'swarna_live_rates_last_sync';

  function getApiBase() {
    if (window.ERP_BASE_PATH) return window.ERP_BASE_PATH;
    const p = window.location.pathname;
    if (p.includes('/mobile/') || p.includes('/tablet/') || p.includes('/ios/')) return '../';
    if (p.includes('/pages/')) return '../../';
    return './';
  }

  async function fetchAndApply(opts = {}) {
    const { force = false, silent = false } = opts;
    const d = window.ERP.Data || window.ERP.Store.load();
    const cfg = (d.settings && d.settings.liveRateApi) || { autoSync: true, premiumPercent: 0, apiKey: '' };

    const qs = new URLSearchParams({
      premium: String(cfg.premiumPercent || 0),
      apikey: cfg.apiKey || '',
      force: force ? '1' : '0'
    });

    const url = `${getApiBase()}api/live-rates.php?${qs.toString()}`;
    try {
      const resp = await fetch(url, { cache: 'no-store' });
      const json = await resp.json();
      if (!resp.ok || !json.ok || !json.rates) {
        if (!silent && window.ERP.UI?.toast) {
          window.ERP.UI.toast(json.message || 'Live rate fetch failed.', 'warning');
        }
        return { ok: false, message: json.message || 'Failed' };
      }

      Object.assign(d.rates, {
        gold24k: json.rates.gold24k,
        gold22k: json.rates.gold22k,
        gold20k: json.rates.gold20k,
        gold18k: json.rates.gold18k,
        gold14k: json.rates.gold14k,
        silver999: json.rates.silver999,
        silver925: json.rates.silver925,
        updatedAt: json.updatedAt,
        source: json.source
      });

      window.ERP.Store.save(d);
      localStorage.setItem(LAST_SYNC_KEY, String(Date.now()));

      // Update any active UI rate tickers
      if (window.ERP.App?.updateTopbarMeta) window.ERP.App.updateTopbarMeta();
      if (window.ERP.TabletUI?.renderRates) window.ERP.TabletUI.renderRates();
      if (window.ERP.MobileUI?.renderRates) window.ERP.MobileUI.renderRates();
      if (window.ERP.IosUI?.renderRates) window.ERP.IosUI.renderRates();
      window.dispatchEvent(new CustomEvent('erp:ratesUpdated', { detail: d.rates }));

      if (!silent) {
        const msg = `Live Rates Synced (${json.source}): 24K ₹${json.rates.gold24k}/g • 22K ₹${json.rates.gold22k}/g`;
        if (window.ERP.UI?.toast) window.ERP.UI.toast(msg, 'success');
        else if (window.ERP.MobileUI?.showToast) window.ERP.MobileUI.showToast(msg);
        else if (window.ERP.TabletUI?.toast) window.ERP.TabletUI.toast(msg);
        else if (window.ERP.IosUI?.showToast) window.ERP.IosUI.showToast(msg);
      }
      return { ok: true, data: json };
    } catch (err) {
      if (!silent && window.ERP.UI?.toast) {
        window.ERP.UI.toast('Network error fetching live gold rates.', 'danger');
      }
      return { ok: false, message: err.message };
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    const d = window.ERP.Data || window.ERP.Store.load();
    const cfg = (d.settings && d.settings.liveRateApi) || { autoSync: true };
    if (cfg.autoSync !== false) {
      const last = Number(localStorage.getItem(LAST_SYNC_KEY) || 0);
      // Auto-sync silently if > 5 minutes since last sync or never synced from live API
      if (!d.rates?.source || (Date.now() - last > 5 * 60 * 1000)) {
        fetchAndApply({ force: false, silent: true });
      }
    }
  });

  window.ERP.LiveRates = { fetchAndApply };
})();
