/* ============================================================
   Gartenpflege Buzhala · Site-Partials (Header + Footer)
   Wird auf allen Seiten eingebunden. Ersetzt die Platzhalter
   <div id="site-header-mount"></div> und <div id="site-footer-mount"></div>
   durch die kanonischen Header- bzw. Footer-Markups. Eine Quelle —
   vier Seiten. Event-Handler aus mobile-menu.js, ext-2click.js und
   cookie-banner.js finden ihre Elemente, weil diese Skripte (defer)
   NACHDEM partials.js laufen.
   ============================================================ */
(function () {
  'use strict';

  var HEADER_HTML = [
    '<header class="site-header" role="banner">',
    '  <nav class="sticky-mobile-cta" aria-label="Schnellkontakt (im Header auf Mobile)">',
    '    <a class="smfest" href="tel:+499345927534" aria-label="Festnetz anrufen — 09345 927534">',
    '      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    '      <span>Festnetz</span>',
    '    </a>',
    '    <a class="smcall" href="tel:+4915734405927" aria-label="Mobil anrufen — 01573 4405927">',
    '      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    '      <span>Mobil</span>',
    '    </a>',
    '  </nav>',
    '  <div class="wrap">',
    '    <nav class="nav" aria-label="Hauptnavigation">',
    '      <a href="index.html" class="brand" aria-label="Gartenpflege Buzhala Startseite">',
    '        <span class="brand-mark" aria-hidden="true">',
    '          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22V12"/><path d="M12 12C12 8 8 6 6 6c0 4 2 8 6 8z"/><path d="M12 12c0-4 4-6 6-6 0 4-2 8-6 8z"/></svg>',
    '        </span>',
    '        <span class="brand-text">',
    '          Gartenpflege&nbsp;Buzhala',
    '          <span class="small">Külsheim · Main-Tauber-Kreis</span>',
    '        </span>',
    '      </a>',
    '      <ul class="nav-links" id="navLinks">',
    '        <li><a href="index.html#projekte">Projekte</a></li>',
    '        <li><a href="index.html#ueber-uns">Über uns</a></li>',
    '        <li><a href="index.html#faq">FAQ</a></li>',
    '        <li><a href="index.html#kontakt">Kontakt</a></li>',
    '      </ul>',
    '      <div class="nav-phone-list">',
    '        <a class="nav-phone-link" href="tel:+4915734405927" itemprop="telephone"><strong>01573&nbsp;4405927</strong> Mobil</a>',
    '        <span class="nav-phone-sep">·</span>',
    '        <a class="nav-phone-link" href="tel:+499345927534" itemprop="telephone"><strong>09345&nbsp;927534</strong> Festnetz</a>',
    '      </div>',
    '      <button class="menu-toggle" aria-label="Menü öffnen" aria-controls="navLinks" aria-expanded="false" id="menuToggle">',
    '        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
    '      </button>',
    '    </nav>',
    '  </div>',
    '</header>'
  ].join('\n');

  var FOOTER_HTML = [
    '<footer class="site-footer" role="contentinfo">',
    '  <div class="wrap">',
    '    <div class="footer-grid">',
    '      <div class="footer-brand">',
    '        <a href="index.html" class="brand">',
    '          <span class="brand-mark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22V12"/><path d="M12 12C12 8 8 6 6 6c0 4 2 8 6 8z"/><path d="M12 12c0-4 4-6 6-6 0 4-2 8-6 8z"/></svg></span>',
    '          <span class="brand-text">',
    '            Gartenpflege&nbsp;Buzhala',
    '            <span class="small">Külsheim · Main-Tauber-Kreis</span>',
    '          </span>',
    '        </a>',
    '        <p>Ihr Gärtner aus Külsheim-Hundheim. Eigener Betrieb seit 2017 — über 25 Jahre Berufserfahrung im Garten- und Landschaftsbau. Rasenpflege, Heckenschnitt, Rollrasen, Pflasterarbeiten und mehr.</p>',
    '      </div>',
    '      <div>',
    '        <h5>Kontakt</h5>',
    '        <ul>',
    '          <li><a href="tel:+499345927534" itemprop="telephone">09345 927534</a> · Festnetz</li>',
    '          <li><a href="tel:+4915734405927">01573 4405927</a> · Mobil</li>',
    '          <li><a href="#" id="openCookieSettings">Cookie-Einstellungen</a></li>',
    '          <li><a href="#" class="ext-2click" data-service="instagram" data-href="https://www.instagram.com/gartenpflegebuzhala/" target="_blank" rel="noopener">Instagram</a></li>',
    '          <li><a href="#" class="ext-2click" data-service="tiktok" data-href="https://www.tiktok.com/@gartenpflegebuzhala1" target="_blank" rel="noopener">TikTok</a></li>',
    '          <li>Miltenberger Str. 14</li>',
    '          <li>97900 Külsheim-Hundheim</li>',
    '        </ul>',
    '      </div>',
    '      <div>',
    '        <h5>Öffnungszeiten</h5>',
    '        <ul class="hours">',
    '          <li><span>Mo – Fr</span><span>8:00 – 18:00 Uhr</span></li>',
    '          <li><span>Sa</span><span>8:00 – 14:00 Uhr</span></li>',
    '          <li><span>So</span><span>geschlossen</span></li>',
    '        </ul>',
    '        <p style="margin-top:18px;"><a href="tel:+4915734405927" class="footer-cta">Jetzt anrufen →</a></p>',
    '      </div>',
    '    </div>',
    '    <div class="footer-bottom">',
    '      <span>© 2017–2026 Gartenpflege &amp; Service Buzhala · Külsheim-Hundheim</span>',
    '    </div>',
    '  </div>',
    '</footer>'
  ].join('\n');

  function mount(selector, html) {
    var el = document.querySelector(selector);
    if (!el) return;
    el.outerHTML = html; // ersetzt das <div ...></div> durch den eigentlichen Block
  }

  function run() {
    mount('#site-header-mount', HEADER_HTML);
    mount('#site-footer-mount', FOOTER_HTML);
  }

  /* ---------------------------------------------------------------
     Touch-Ziele (Apple HIG): 44x44 px mobil / 28x28 px Desktop.
     Inline-Links im Fliesstext sind nur 16-19 px hoch (Telefonnummern,
     E-Mail, Social-Links, Rechtslinks) und damit zu klein zum Tippen.
     Wir messen jeden sichtbaren Inline-Link und vergeben .tap-target-fix
     mit exakt berechnetem Padding, bis Hoehe UND Breite das Mindestmass
     erreichen. Flex-/Block-Anker (Buttons, Navigation) sind bereits
     gross genug und werden nicht angefasst.
     --------------------------------------------------------------- */
  var TAP_CLASS = 'tap-target-fix';

  function tapMin() {
    return window.innerWidth < 740 ? 44 : 28;
  }

  function enhanceTapTargets() {
    var min = tapMin();
    var links = document.querySelectorAll('a[href]');
    var i, a, st, r, targets = [];

    // 1) Kandidaten: nur echte Inline-Links (natuerliches display:inline).
    //    Der Fix-Klasse wird vorher entfernt, damit die Messung immer den
    //    Ausgangszustand beschreibt (idempotent, mehrfach aufrufbar).
    for (i = 0; i < links.length; i++) {
      a = links[i];
      if (a.classList.contains(TAP_CLASS)) {
        a.classList.remove(TAP_CLASS);
        a.style.padding = '';
      }
      st = getComputedStyle(a);
      if (st.display === 'none' || st.visibility === 'hidden') continue;
      if (st.display !== 'inline') continue; // Buttons/Nav sind gross genug
      r = a.getBoundingClientRect();
      if (r.height <= 0 || r.width <= 0) continue;
      if (r.height >= min && r.width >= min) continue; // bereits ok
      targets.push({ el: a, h: r.height, w: r.width });
    }

    // 2) Padding berechnen: so viel, dass Hoehe UND Breite das
    //    Mindestmass erreichen (+2 px Reserve gegen Rundung).
    for (i = 0; i < targets.length; i++) {
      a = targets[i].el;
      var padY = Math.max(0, (min + 2 - targets[i].h) / 2);
      var padX = Math.max(0, (min + 2 - targets[i].w) / 2);
      a.classList.add(TAP_CLASS);
      a.style.padding = padY.toFixed(2) + 'px ' + padX.toFixed(2) + 'px';
    }

    // 3) Verifizieren und nachbessern (inline-block kann die Zeilenbox
    //    gegenueber der Inline-Variante veraendern)
    for (var pass = 0; pass < 2; pass++) {
      for (i = 0; i < targets.length; i++) {
        a = targets[i].el;
        r = a.getBoundingClientRect();
        st = getComputedStyle(a);
        var curY = parseFloat(st.paddingTop) || 0;
        var curX = parseFloat(st.paddingLeft) || 0;
        var dY = (min + 1 - r.height) / 2;
        var dX = (min + 1 - r.width) / 2;
        if (dY > 0.5) curY += dY;
        if (dX > 0.5) curX += dX;
        a.style.padding = curY.toFixed(2) + 'px ' + curX.toFixed(2) + 'px';
      }
    }
  }

  var tapTimer = null;
  function scheduleTapTargets() {
    if (tapTimer) clearTimeout(tapTimer);
    tapTimer = setTimeout(function () {
      tapTimer = null;
      try { enhanceTapTargets(); } catch (e) { /* nie den Rest blockieren */ }
    }, 120);
  }

  window.addEventListener('resize', scheduleTapTargets, { passive: true });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      run();
      scheduleTapTargets();
    });
  } else {
    run();
    scheduleTapTargets();
  }

  // Nach dem window.load (Bilder/Schriften koennen die Zeilenhoehe noch
  // veraendern) und einmal spaeter (nachtraeglich injizierte Inhalte).
  window.addEventListener('load', scheduleTapTargets);
  setTimeout(scheduleTapTargets, 800);
})();
