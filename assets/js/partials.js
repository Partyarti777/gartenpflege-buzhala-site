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
    '    <a class="smwa ext-2click" href="#" data-href="https://wa.me/4915734405927?text=Hallo%2C%20ich%20interessiere%20mich%20f%C3%BCr%20eine%20Gartenpflege.%20K%C3%B6nnen%20Sie%20mich%20kurz%20beraten%3F" data-service="whatsapp" rel="noopener" aria-label="WhatsApp-Nachricht senden — 01573 4405927">',
    '      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>',
    '      <span>WhatsApp</span>',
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
    '          <li><a href="tel:+4915734405927">01573 4405927</a> · Mobil &amp; WhatsApp</li>',
    '          <li><a href="mailto:gartenpflegebuzhala@gmail.com">E-Mail schreiben</a></li>',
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
    '        <p style="margin-top:18px;"><a href="index.html#kontakt" class="footer-cta">Anfrage senden →</a></p>',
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
