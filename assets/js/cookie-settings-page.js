/* ============================================================
   Gartenpflege Buzhala · Cookie-Einstellungen (Seite cookies.html)
   ------------------------------------------------------------
   Läuft NACH cookie-banner.js (beide defer → Reihenfolge erhalten).
   Nutzt die öffentliche API window.BuzhalaConsent, damit der Consent-
   Store nur an einer Stelle gepflegt wird und der Messdienst
   (Cloudflare Beacon) bei jeder Änderung korrekt
   aktiviert bzw. deaktiviert wird.
   ============================================================ */
(function () {
  'use strict';

  function ready(fn) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', fn);
    } else {
      fn();
    }
  }

  ready(function () {
    var statBox = document.getElementById('cookie-statistics-inline');
    var statusEl = document.getElementById('cookieInlineStatus');
    var api = window.BuzhalaConsent;

    function setStatus(text, ok) {
      if (!statusEl) return;
      statusEl.textContent = text;
      statusEl.classList.toggle('ok', ok !== false);
    }

    function syncCheckbox() {
      if (!statBox || !api) return;
      var c = api.get();
      statBox.checked = !!(c && c.statistics);
    }

    if (!api) {
      // Reihenfolge-Sicherung: cookie-banner.js stellt die API bereit. Falls
      // dieses Skript (z. B. bei Cache/Herkunft) zuerst laeuft, kurz warten,
      // statt die Einstellungen zu deaktivieren.
      var tries = 0;
      var timer = setInterval(function () {
        tries++;
        if (window.BuzhalaConsent) {
          clearInterval(timer);
          api = window.BuzhalaConsent;
          init();
        } else if (tries > 40) {
          clearInterval(timer);
          setStatus('Cookie-Verwaltung konnte nicht initialisiert werden. Bitte Seite neu laden.', false);
        }
      }, 50);
      return;
    }

    init();

    function init() {
      syncCheckbox();

      var rejectBtn = document.getElementById('cookieInlineReject');
      var saveBtn = document.getElementById('cookieInlineSave');
      var allBtn = document.getElementById('cookieInlineAll');

      if (rejectBtn) {
        rejectBtn.addEventListener('click', function () {
          api.set(false);
          syncCheckbox();
          setStatus('Sie haben die Statistik abgelehnt — „Notwendig" bleibt aktiv. Die Messung ist beendet.');
        });
      }

      if (saveBtn) {
        saveBtn.addEventListener('click', function () {
          api.set(!!(statBox && statBox.checked));
          syncCheckbox();
          setStatus('Ihre Auswahl wurde gespeichern.');
        });
      }

      if (allBtn) {
        allBtn.addEventListener('click', function () {
          api.set(true);
          syncCheckbox();
          setStatus('Alle Kategorien akzeptiert. Danke!');
        });
      }

      // Widerruf der 2-Klick-Bestaetigungen fuer externe Dienste
      var extBtn = document.getElementById('extConsentReset');
      if (extBtn && api.resetExtConsent) {
        extBtn.addEventListener('click', function () {
          api.resetExtConsent();
          setStatus('Die 2-Klick-Bestätigungen wurden gelöscht. Beim nächsten Klick auf einen externen Link (Google Maps, Instagram, TikTok) werden Sie erneut gefragt.');
        });
      }
    }
  });
})();
