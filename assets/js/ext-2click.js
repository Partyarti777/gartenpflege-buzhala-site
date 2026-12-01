/* 2-Klick-Loesung fuer externe Dienste (Instagram, TikTok, Google Maps)
   Echte 2-Klick mit <dialog>-Modal statt window.confirm().
   Consent wird in localStorage (buzhala_ext_consent_v1) gespeichert.
*/
(function () {
  'use strict';

  var KEY = 'buzhala_ext_consent_v1';

  var SERVICES = {
    instagram: {
      name: 'Instagram',
      icon: '📷',
      color: '#E1306C',
      text: 'Beim Besuch unseres Instagram-Profils werden Daten an Meta Platforms Ireland Ltd. übertragen (IP-Adresse, Browser-Informationen).',
      cta: 'Instagram öffnen'
    },
    tiktok: {
      name: 'TikTok',
      icon: '🎵',
      color: '#000000',
      text: 'Beim Besuch unserer TikTok-Seite werden Daten an TikTok Technology Ltd. übertragen (IP-Adresse, Browser-Informationen).',
      cta: 'TikTok öffnen'
    },
    googlemaps: {
      name: 'Google Maps',
      icon: '📍',
      color: '#4285F4',
      text: 'Beim Öffnen von Google Maps werden Ihre IP-Adresse und ggf. Standortdaten an Google Ireland Ltd. übertragen. Auf Smartphones wird die Google-Maps-App geöffnet.',
      cta: 'Google Maps öffnen'
    },
  };

  // Verbindliche Ziel-URL: data-href hat Vorrang vor href.
  // (Footer-Links nutzen href="#", damit ohne JavaScript nichts
  //  passiert - der echte Ziel steht in data-href.)
  function targetHref(a) {
    return a.getAttribute('data-href') || a.getAttribute('href') || '';
  }

  // Nach erteilter Bestaetigung: href auf die echte URL setzen,
  // damit Mittelklick und "Link kopieren" funktionieren.
  function syncHref(a) {
    var svc = a.getAttribute('data-service');
    var c = getConsent();
    if (!svc || !c[svc]) return;
    var href = targetHref(a);
    if (href && a.getAttribute('href') !== href) a.setAttribute('href', href);
  }

  function getConsent() {
    try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; }
  }
  function setConsent(service) {
    var c = getConsent();
    c[service] = true;
    try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {}
  }

  var modal = null;
  var confirmBtn = null;
  var cancelBtn = null;
  var closeBtn = null;
  var currentSvc = null;
  var currentHref = null;

  function buildModal() {
    if (modal) return modal;
    modal = document.createElement('dialog');
    modal.className = 'ext-2click-modal';
    modal.setAttribute('aria-labelledby', 'ext-2click-title');
    modal.setAttribute('aria-describedby', 'ext-2click-text');
    modal.innerHTML =
      '<button type="button" class="ext-2click-close" aria-label="Schließen">&times;</button>' +
      '<div class="ext-2click-header">' +
        '<span class="ext-2click-icon" aria-hidden="true"></span>' +
        '<h2 id="ext-2click-title"></h2>' +
      '</div>' +
      '<p id="ext-2click-text" class="ext-2click-text"></p>' +
      '<p class="ext-2click-link" aria-hidden="true"></p>' +
      '<div class="ext-2click-actions">' +
        '<button type="button" class="ext-2click-cancel">Abbrechen</button>' +
        '<button type="button" class="ext-2click-confirm"></button>' +
      '</div>';
    document.body.appendChild(modal);
    confirmBtn = modal.querySelector('.ext-2click-confirm');
    cancelBtn = modal.querySelector('.ext-2click-cancel');
    closeBtn = modal.querySelector('.ext-2click-close');

    closeBtn.addEventListener('click', closeModal);
    cancelBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', function (e) {
      // Klick auf Backdrop schließt
      if (e.target === modal) closeModal();
    });
    modal.addEventListener('cancel', function (e) {
      // ESC-Taste
      e.preventDefault();
      closeModal();
    });
    confirmBtn.addEventListener('click', function () {
      if (!currentSvc || !currentHref) return;
      setConsent(currentSvc);
      // Alle Anker dieses Dienstes auf die echte URL setzen.
      document.querySelectorAll('a.ext-2click[data-service="' + currentSvc + '"]').forEach(syncHref);
      window.open(currentHref, '_blank', 'noopener');
      closeModal();
    });
    return modal;
  }

  function openModal(service, href) {
    var info = SERVICES[service];
    if (!info) return;
    currentSvc = service;
    currentHref = href;
    buildModal();
    var icon = modal.querySelector('.ext-2click-icon');
    icon.textContent = info.icon;
    icon.style.background = info.color;
    modal.querySelector('#ext-2click-title').textContent = info.name + ' öffnen?';
    modal.querySelector('#ext-2click-text').textContent = info.text;
    try { modal.querySelector('.ext-2click-link').textContent = decodeURIComponent(href); }
    catch (e) { modal.querySelector('.ext-2click-link').textContent = href; }
    confirmBtn.textContent = info.cta;
    if (typeof modal.showModal === 'function') {
      modal.showModal();
    } else {
      // Fallback: altes setAttribute('open')
      modal.setAttribute('open', '');
    }
  }

  function closeModal() {
    if (modal && modal.open) {
      if (typeof modal.close === 'function') modal.close();
      else modal.removeAttribute('open');
    }
    currentSvc = null;
    currentHref = null;
  }

  function bind() {
    document.querySelectorAll('a.ext-2click').forEach(function (a) {
      // Verhindere doppelte Bindung
      if (a.__extBound) return;
      a.__extBound = true;
      syncHref(a);
      a.addEventListener('click', function (e) {
        var svc = a.getAttribute('data-service');
        var href = targetHref(a);
        if (!svc || !href || href === '#') return;
        var consent = getConsent();
        if (consent[svc]) {
          // Bereits zugestimmt: jetzt direkt oeffnen. Wichtig ist die URL aus
          // data-href - bei href="#" wuerde der regulaere Klick sonst nur
          // zur Seite ".../#" fuehren. preventDefault + genau EIN Fenster.
          e.preventDefault();
          var w = window.open(href, '_blank', 'noopener');
          if (!w) {
            // Popup-Blocker: im selben Tab oeffnen.
            try { window.location.href = href; } catch (err) { /* ignore */ }
          }
          return;
        }
        e.preventDefault();
        openModal(svc, href);
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bind);
  } else {
    bind();
  }
})();
