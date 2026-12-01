/* ============================================================
   Gartenpflege Buzhala · Cookie-Banner + Consent-Manager
   ------------------------------------------------------------
   Wird auf allen Seiten per <script defer> geladen.

   WICHTIG (DSGVO/TDDDG):
   - Nicht-essenzielle Dienste (Cloudflare Web Analytics) werden ERST NACH
     ausdrücklicher Einwilligung geladen.
   - Das Skript-Tag des Beacon liegt in der HTML-Datei als "Data-Block"
     (type="text/plain") vor → der Browser stellt vor der Einwilligung
     KEINEN Request an static.cloudflareinsights.com ab.
   - Nach Einwilligung wird der Data-Block durch ein echtes <script>
     ersetzt und der Beacon startet.
   - Widerruf: Beacon-Skript wird entfernt und die Seite neu geladen,
     damit keine Messdaten mehr gesendet werden.
   - Die Einwilligung wird mit Zeitstempel + Version + Kategorien
     lokal gespeichert (Nachweis der Einwilligung).
   ============================================================ */
(function () {
  'use strict';

  var KEY = 'buzhala_cookie_consent_v1';
  var EXT_KEY = 'buzhala_ext_consent_v1';   // 2-Klick-Bestaetigungen externer Dienste
  var CONSENT_VERSION = 2;
  var CATEGORIES = ['necessary', 'statistics'];

  var HTML = [
    '<div id="cookie-banner" class="cookie-banner" role="dialog" aria-live="polite" aria-label="Cookie-Einstellungen" hidden>',
    '    <div class="cookie-inner">',
    '      <div class="cookie-text">',
    '        <strong>🍪 Cookies &amp; Datenschutz</strong>',
    '        <p>Diese Website verwendet Cookies und vergleichbare Technologien. <strong>Notwendige</strong> Cookies sind für den Betrieb erforderlich und immer aktiv. <strong>Statistik</strong> (Seitenaufrufmessung ohne Cookies und ohne Nutzerkennungen) wird <strong>nur nach Ihrer Einwilligung</strong> geladen. <strong>Ablehnen</strong> entfernt auch Ihre früheren 2-Klick-Bestätigungen für externe Links (Google Maps, Instagram, TikTok) — danach werden diese erneut erfragt. Details in der <a href="cookies.html">Cookie-Erklärung</a> und <a href="datenschutz.html">Datenschutzerklärung</a>. <button type="button" class="cookie-info-btn" aria-label="Was bedeutet Statistik?">ⓘ</button></p>',
    '      </div>',
    '      <div class="cookie-actions">',
    '        <button type="button" class="btn btn-secondary-outline cookie-btn cookie-btn-reject" data-cookie="necessary">Ablehnen</button>',
    '        <button type="button" class="btn btn-secondary-outline cookie-btn cookie-btn-equal" data-cookie="all">Alle akzeptieren</button>',
    '      </div>',
    '      <div class="cookie-actions-secondary">',
    '        <button type="button" class="cookie-link-btn" data-cookie="settings">Einstellungen anpassen</button>',
    '      </div>',
    '    </div>',
    '    </div>',
    '</div>',
    '',
    '<div id="cookie-settings-modal" class="cookie-settings-modal" role="dialog" aria-modal="true" aria-label="Cookie-Einstellungen" hidden>',
    '  <div class="cookie-settings-card">',
    '    <h3>Cookie-Einstellungen</h3>',
    '    <p class="muted">Wählen Sie, welche Kategorien Sie zulassen möchten. Sie können diese Auswahl jederzeit über den Link im Footer ändern. Volle Details finden Sie in unserer <a href="cookies.html">Cookie-Richtlinie</a>.</p>',
    '    <div class="cookie-category required">',
    '      <div class="cat-meta"><strong>Notwendig</strong><span>immer aktiv</span></div>',
    '      <p>Erforderlich für Grundfunktionen wie die Speicherung Ihrer Cookie-Auswahl und die Seitennavigation. Diese Speicherung erfolgt ausschließlich lokal in Ihrem Browser und ist nicht abschaltbar.</p>',
    '    </div>',
    '    <div class="cookie-category">',
    '      <label class="cookie-toggle">',
    '        <input type="checkbox" id="cookie-statistics" />',
    '        <span class="slider"></span>',
    '      </label>',
    '      <div class="cat-meta"><strong>Statistik</strong><span>nur mit Einwilligung</span></div>',
    '      <p>Hilft uns zu verstehen, wie Besucher mit der Website interagieren, durch Erfassung von Seitenaufrufen (Cloudflare Web Analytics) und Klicks auf die mobilen Kontakt-Buttons. Ohne Cookies, ohne Nutzerprofile, ohne Profilbildung. Wird erst nach Ihrer Einwilligung geladen — beim Deaktivieren wird die Seite einmal neu geladen, damit keine Messdaten mehr gesendet werden.</p>',
    '    </div>',
    '    <div class="cookie-settings-actions">',
    '      <button type="button" class="btn btn-secondary-outline" data-cookie-save>Speichern</button>',
    '      <button type="button" class="btn btn-primary" data-cookie-all>Alle akzeptieren</button>',
    '    </div>',
    '  </div>',
    '</div>'
  ].join('\n');

  // Banner+Modal injizieren, falls noch nicht im DOM (z. B. auf den Subpages).
  if (!document.getElementById('cookie-banner')) {
    document.body.insertAdjacentHTML('beforeend', HTML);
  }

  var banner = document.getElementById('cookie-banner');
  var modal = document.getElementById('cookie-settings-modal');
  var statBox = document.getElementById('cookie-statistics');
  if (!banner || !modal) return;

  /* ---------- Consent-Store ---------- */

  function getConsent() {
    try { return JSON.parse(localStorage.getItem(KEY) || 'null'); }
    catch (e) { return null; }
  }

  // 2-Klick-Bestaetigungen (Google Maps, Instagram, TikTok) widerrufen:
  // Der Eintrag wird geloescht -> die Abfrage erscheint beim naechsten Klick wieder.
  function clearExtConsent() {
    try { localStorage.removeItem(EXT_KEY); } catch (e) { /* ignore */ }
  }

  function setConsent(c) {
    var payload = {
      necessary: true,
      statistics: !!c.statistics,
      categories: c.statistics ? CATEGORIES.slice() : ['necessary'],
      version: CONSENT_VERSION,
      ts: Date.now()
    };
    try { localStorage.setItem(KEY, JSON.stringify(payload)); } catch (e) { /* ignore */ }
    // Statistik abgelehnt = keine Messdienste UND keine erteilten
    // 2-Klick-Bestaetigungen mehr (Art. 7 Abs. 3 DSGVO: Widerruf so
    // einfach wie Erteilung).
    if (!payload.statistics) clearExtConsent();
    document.body.classList.remove('has-cookie-banner');
    banner.hidden = true;
    applyConsent(payload);
    return payload;
  }

  /* ---------- Einwilligungs-gesteuerte Dienste ---------- */

  function beaconStubs() {
    return document.querySelectorAll('script[data-consent-category="statistics"][data-cf-beacon]');
  }

  function activateStatScripts() {
    Array.prototype.forEach.call(beaconStubs(), function (stub) {
      if (stub.getAttribute('data-activated') === '1') return;
      var s = document.createElement('script');
      s.type = 'module';
      s.src = stub.getAttribute('src');
      s.setAttribute('data-cf-beacon', stub.getAttribute('data-cf-beacon'));
      s.setAttribute('data-activated', '1');
      if (stub.parentNode) stub.parentNode.replaceChild(s, stub);
    });
  }

  function deactivateStatScripts() {
    // NUR bereits aktivierte Beacon-Skripte entfernen. Der inerte
    // Data-Block (type="text/plain") bleibt im DOM stehen, damit eine
    // spätere Zustimmung ihn noch aktivieren kann — er löst selbst
    // keinen Request aus.
    var els = document.querySelectorAll('script[data-cf-beacon][data-activated="1"]');
    Array.prototype.forEach.call(els, function (el) {
      if (el.parentNode) el.parentNode.removeChild(el);
    });
    try {
      if (window._cf_beacon && typeof window._cf_beacon.stop === 'function') {
        window._cf_beacon.stop();
      }
    } catch (e) { /* ignore */ }
  }

  function statScriptsActive() {
    return !!document.querySelector('script[data-cf-beacon][data-activated="1"]');
  }

  function applyConsent(consent) {
    var allowStats = !!(consent && consent.statistics);
    if (allowStats) {
      activateStatScripts();
    } else {
      deactivateStatScripts();
    }
    document.dispatchEvent(new CustomEvent('buzhala:consent-change', {
      detail: { necessary: true, statistics: allowStats, categories: consent ? consent.categories : ['necessary'] }
    }));
  }

  /* ---------- Banner-Steuerung ---------- */

  function showBanner() {
    document.body.classList.add('has-cookie-banner');
    banner.hidden = false;
  }
  function showModal() {
    modal.hidden = false;
    var c = getConsent();
    if (c && statBox) statBox.checked = !!c.statistics;
  }
  function hideModal() { modal.hidden = true; }

  var existing = getConsent();
  if (!existing) {
    showBanner();
  } else {
    document.body.classList.remove('has-cookie-banner');
    applyConsent(existing);
  }

  // Verdrahtung der Banner-Buttons (Ablehnen / Einstellungen / Alle akzeptieren).
  banner.addEventListener('click', function (e) {
    var t = e.target.closest('[data-cookie]');
    if (t) {
      var v = t.getAttribute('data-cookie');
      if (v === 'necessary') {
        setConsent({ statistics: false });
      } else if (v === 'all') {
        setConsent({ statistics: true });
      } else if (v === 'settings') {
        showModal();
      }
      return;
    }
    if (e.target.closest('.cookie-info-btn')) showModal();
  });

  // Verdrahtung der Modal-Aktionen (Speichern / Alle akzeptieren / Backdrop-Klick).
  modal.addEventListener('click', function (e) {
    if (e.target === modal) hideModal();
    var t = e.target.closest('[data-cookie-save]');
    if (t) {
      var wasActive = statScriptsActive();
      setConsent({ statistics: !!(statBox && statBox.checked) });
      hideModal();
      if (wasActive && !statScriptsActive()) location.reload();
      return;
    }
    t = e.target.closest('[data-cookie-all]');
    if (t) {
      setConsent({ statistics: true });
      hideModal();
    }
  });

  // Footer-Link "Cookie-Einstellungen" öffnet das Modal.
  var footerLink = document.getElementById('openCookieSettings');
  if (footerLink) {
    footerLink.addEventListener('click', function (e) {
      e.preventDefault();
      showModal();
    });
  }

  // Kompatibilitäts-Hook für bestehende inline-Trigger (z. B. CustomEvents).
  window.addEventListener('buzhala:open-cookie-settings', showModal);

  /* ---------- Öffentliche API (für cookie-settings-page.js) ---------- */

  window.BuzhalaConsent = {
    KEY: KEY,
    EXT_KEY: EXT_KEY,
    VERSION: CONSENT_VERSION,
    CATEGORIES: CATEGORIES,
    get: getConsent,
    isStatisticsAllowed: function () {
      var c = getConsent();
      return !!(c && c.statistics);
    },
    set: function (statistics) {
      var wasActive = statScriptsActive();
      var res = setConsent({ statistics: !!statistics });
      if (wasActive && !statScriptsActive()) location.reload();
      return res;
    },
    openSettings: showModal,
    // Widerruf der 2-Klick-Bestaetigungen (Art. 7 Abs. 3 DSGVO)
    resetExtConsent: clearExtConsent,
    hasExtConsent: function () {
      try { return !!localStorage.getItem(EXT_KEY); } catch (e) { return false; }
    }
  };
})();
