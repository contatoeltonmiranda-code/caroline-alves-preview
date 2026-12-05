/* Aviso de cookies + Google Consent Mode v2 (r5, item 17).
   O estado por defeito (tudo negado) e definido inline no <head>, ANTES do Google Tag Manager.
   Aqui: mostra o aviso enquanto nao houver escolha, grava a escolha em localStorage
   ("ca-consentimento-v1" = "aceite" | "recusado"; nao e cookie) e envia o update ao GTM.
   O botao "Preferencias de cookies" do rodape volta a abrir o aviso. */
(function () {
  'use strict';
  var CHAVE = 'ca-consentimento-v1';
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }

  function ler() { try { return localStorage.getItem(CHAVE); } catch (e) { return null; } }
  function gravar(v) { try { localStorage.setItem(CHAVE, v); } catch (e) {} }

  function aplicar(v) {
    var s = v === 'aceite' ? 'granted' : 'denied';
    gtag('consent', 'update', { ad_storage: s, ad_user_data: s, ad_personalization: s, analytics_storage: s });
    window.dataLayer.push({ event: 'consentimento_atualizado', consentimento: v });
  }

  var politica = /politica-de-privacidade\.html$/.test(location.pathname) ? '#cookies' : 'politica-de-privacidade.html#cookies';
  var caixa = document.createElement('section');
  caixa.className = 'cookies';
  caixa.setAttribute('role', 'dialog');
  caixa.setAttribute('aria-live', 'polite');
  caixa.setAttribute('aria-labelledby', 'cookies-t');
  caixa.hidden = true;
  caixa.innerHTML =
    '<p class="cookies__t" id="cookies-t">Cookies</p>' +
    '<p>Utilizamos cookies de estatística (Google Analytics) e de publicidade (Google Ads) apenas com o seu consentimento. ' +
    'Pode mudar a escolha a qualquer momento em «Preferências de cookies», no rodapé. ' +
    '<a href="' + politica + '">Política de privacidade</a></p>' +
    '<div class="cookies__btns">' +
    '<button type="button" class="cookies__recusar" data-consentimento="recusado">Recusar</button>' +
    '<button type="button" class="cookies__aceitar" data-consentimento="aceite">Aceitar</button>' +
    '</div>';
  document.body.appendChild(caixa);

  function abrir() { caixa.hidden = false; caixa.classList.remove('is-saindo'); }
  function fechar() {
    caixa.classList.add('is-saindo');
    setTimeout(function () { caixa.hidden = true; }, 320);
  }

  caixa.addEventListener('click', function (e) {
    var b = e.target.closest('[data-consentimento]');
    if (!b) return;
    var v = b.getAttribute('data-consentimento');
    gravar(v);
    aplicar(v);
    fechar();
  });
  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-abrir-cookies]')) { e.preventDefault(); abrir(); caixa.querySelector('button').focus(); }
  });

  if (!ler()) abrir();
})();
