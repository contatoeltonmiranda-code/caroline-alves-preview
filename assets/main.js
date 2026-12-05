/* Caroline Alves da Silva, LP (previa). Reveal ao scroll. Consentimento de cookies e GTM: ver consentimento.js e o <head>. */
(function () {
  'use strict';
  window.__revealPronto = true;
  var reduz = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- Reveal com stagger por irmao (Ana LP3) + varredura rAF de seguranca ----
     O IntersectionObserver perde elementos em saltos de scroll (flick, ancora, scroll programatico);
     a varredura revela tudo o que ja passou de 94% da viewport e desliga-se quando nada sobra. */
  var alvos = Array.prototype.slice.call(document.querySelectorAll('.sr'));
  function revela(el, atraso) {
    if (el.classList.contains('sr-visible')) return;
    if (atraso) setTimeout(function () { el.classList.add('sr-visible'); }, atraso);
    else el.classList.add('sr-visible');
  }
  if (reduz || !('IntersectionObserver' in window)) {
    alvos.forEach(function (el) { el.classList.add('sr-visible'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target;
      var irmaos = el.parentElement ? Array.prototype.filter.call(el.parentElement.children, function (c) { return c.classList.contains('sr'); }) : [];
      var i = Math.max(0, irmaos.indexOf(el));
      revela(el, Math.min(i, 4) * 90);
      io.unobserve(el);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  alvos.forEach(function (el) { io.observe(el); });

  var pendente = false;
  function varre() {
    pendente = false;
    var h = window.innerHeight, resta = 0;
    alvos.forEach(function (el) {
      if (el.classList.contains('sr-visible')) return;
      if (el.getBoundingClientRect().top < h * 0.94) { revela(el, 0); io.unobserve(el); }
      else resta++;
    });
    if (!resta) { window.removeEventListener('scroll', agenda); window.removeEventListener('resize', agenda); }
  }
  function agenda() { if (!pendente) { pendente = true; requestAnimationFrame(varre); } }
  window.addEventListener('scroll', agenda, { passive: true });
  window.addEventListener('resize', agenda);
  window.addEventListener('load', agenda);
})();
