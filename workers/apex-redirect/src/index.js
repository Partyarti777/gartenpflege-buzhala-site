/**
 * buzhala-apex-redirect — Cloudflare Worker
 * ----------------------------------------
 * Leitet alle Anfragen an die Apex-Domain (gartenpflegeservicebuzhala.de)
 * per HTTP 301 auf die kanonische www-Domain um:
 *
 *   https://gartenpflegeservicebuzhala.de/impressum
 *     -> 301 https://www.gartenpflegeservicebuzhala.de/impressum
 *
 * Warum ein Worker und keine _redirects-Regel in Pages?
 * Die Host-Regel in _redirects wird von Cloudflare Pages fuer diese
 * Custom Domains nicht ausgewertet (apex lieferte weiterhin 200 und
 * damit Doppel-Content). Eine Worker-Route greift auf Proxy-Ebene,
 * also vor dem Origin, und ist damit deterministisch.
 *
 * Der Worker speichert KEINE Daten, setzt KEINE Cookies und wertet
 * KEINE Inhalte aus - er leitet ausschliesslich weiter.
 */

const CANONICAL = 'https://www.gartenpflegeservicebuzhala.de';

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const target = CANONICAL + url.pathname + url.search;
    return Response.redirect(target, 301);
  },
};
