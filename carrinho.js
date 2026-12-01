/* Carrinho EOJ: o aluno junta cursos e paga um de cada vez no checkout da Hotmart ("Pagar 1 de 3"...).
   A Hotmart não tem carrinho com vários cursos num pagamento só; cada curso é uma oferta do produto Assinatura EOJHub.
   Catálogo abaixo = cursos da página /cursos (gen_cursos.py). Black Weeks: usa window.__eojBFPromo (bf.js) enquanto estiver ativa. */
(function () {
  'use strict';
  if (window.__eojCart) return; window.__eojCart = 1;
  var CAT = [{"s": "indicadores", "n": "Indicadores táticos por posição", "p": "R$ 499,99", "q": "4x de R$ 136,09", "o": "irrribdo", "i": "/assets/b6191f9b17aca187400ff31c996a0e99.jpg"}, {"s": "jogo-de-posicao", "n": "Jogo de Posição", "p": "R$ 429,00", "q": "12x de R$ 44,37", "o": "npblpgqb", "i": "/assets/23d3f9d81a0a228eec45005f7df22f61.jpg"}, {"s": "treinamento-tatico-1", "n": "Treinamento tático – módulo 1", "p": "R$ 499,99", "q": "3x de R$ 178,43", "o": "mrzr2huv", "i": "/assets/77ae5d24488ef8e6b502541000ed6a52.jpg"}, {"s": "treinamento-tatico-2", "n": "Treinamento tático – módulo 2", "p": "R$ 499,99", "q": "3x de R$ 166,67", "o": "z3eyd3rs", "i": "/assets/9c905cf1151e9516fa9c9bd5a883443a.jpg"}, {"s": "bolas-paradas", "n": "Bolas paradas", "p": "R$ 399,99", "q": "3x de R$ 142,74", "o": "jqzqajq3", "i": "/assets/7f9b863b79031f11936727e0e48beed2.jpg"}, {"s": "sistemas-taticos", "n": "Sistemas táticos", "p": "R$ 299,99", "q": "3x de R$ 107,06", "o": "mktm71ps", "i": "/assets/c11f3cd5dce246a6ecb6077cb207ac10.jpg"}, {"s": "tatica-individual", "n": "Tática individual", "p": "R$ 299,99", "q": "3x de R$ 107,06", "o": "hgb4v9ai", "i": "/assets/4f46a80e18df0f0f75b699e467d72cc3.jpg"}, {"s": "consultoria", "n": "Consultoria tática individual", "p": "R$ 299,99", "q": "3x de R$ 107,06", "o": "f10fzg6x", "i": "/assets/bb5c8fa8ce172f13a044164fa18410aa.jpg"}];
  var HM = 'https://pay.hotmart.com/T89761885Q?off=';
  var K = 'eoj-carrinho', KE = 'eoj-carrinho-email';
  function ler() { try { var v = JSON.parse(localStorage.getItem(K) || '[]'); return Array.isArray(v) ? v : []; } catch (e) { return []; } }
  function gravar(v) { try { localStorage.setItem(K, JSON.stringify(v)); } catch (e) {} desenharBotao(); if (painel) desenharPainel(); }
  function curso(s) { for (var i = 0; i < CAT.length; i++) if (CAT[i].s === s) return CAT[i]; return null; }
  function promo(c) { var P = window.__eojBFPromo; return P && P[c.o] ? P[c.o] : null; }
  function preco(c) { var p = promo(c); return p ? p[2] : c.p; }
  function valor(c) { return Number(preco(c).replace(/[^\d,]/g, '').replace(',', '.')) || 0; }
  function brl(n) { return 'R$ ' + n.toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function link(c, email) { var p = promo(c), u = HM + (p ? p[0] : c.o); if (email) u += '&email=' + encodeURIComponent(email); return u; }
  function tem(s) { return ler().some(function (x) { return x.s === s; }); }
  function add(s) { var v = ler(); if (!curso(s) || tem(s)) return; v.push({ s: s, pago: false }); gravar(v); try { if (window.gtag && window.__eojGA) gtag('event', 'add_to_cart', { item_id: s }); } catch (e) {} }
  function tirar(s) { gravar(ler().filter(function (x) { return x.s !== s; })); }
  var css = document.createElement('style');
  css.textContent = '.eojc-b{position:fixed;right:20px;bottom:96px;z-index:110;display:none;align-items:center;gap:10px;background:#111111;color:#FFFFFF;border:0;border-radius:99px;padding:12px 18px 12px 14px;font:700 15px Montserrat,system-ui,sans-serif;cursor:pointer;box-shadow:0 10px 30px rgba(0,0,0,.3)}' +
    '.eojc-b i{display:inline-flex;align-items:center;justify-content:center;min-width:22px;height:22px;border-radius:99px;background:#A1C4E6;color:#111111;font-style:normal;font-size:13px;padding:0 6px}' +
    '.eojc-o{position:fixed;inset:0;z-index:130;background:rgba(17,17,17,.55);display:flex;justify-content:flex-end}' +
    '.eojc-p{width:min(440px,100%);height:100%;background:#FFFFFF;color:#111111;font-family:Montserrat,system-ui,sans-serif;display:flex;flex-direction:column;box-shadow:-20px 0 50px rgba(0,0,0,.25)}' +
    '.eojc-h{display:flex;align-items:center;justify-content:space-between;padding:20px 22px;border-bottom:1px solid #E2E2E2}.eojc-h h2{margin:0;font-size:20px;font-weight:800;text-transform:uppercase}' +
    '.eojc-x{width:40px;height:40px;border:0;background:none;font-size:22px;cursor:pointer;border-radius:8px}.eojc-x:hover{background:#F2F2F2}' +
    '.eojc-l{flex:1;overflow:auto;padding:8px 22px;display:flex;flex-direction:column}.eojc-i{display:flex;gap:12px;align-items:center;padding:14px 0;border-bottom:1px solid #EFEFEF}' +
    '.eojc-i img{width:60px;height:60px;border-radius:8px;object-fit:cover;flex:0 0 auto;background:#111111}.eojc-i b{display:block;font-size:14px;font-weight:800;text-transform:uppercase;line-height:1.25}' +
    '.eojc-i small{display:block;font-size:13px;color:#555555;margin-top:3px}.eojc-ok{color:#1E7B34!important;font-weight:700}.eojc-r{margin-left:auto;border:0;background:none;color:#8C1D18;font:600 13px Montserrat,system-ui,sans-serif;cursor:pointer;padding:6px}' +
    '.eojc-f{padding:18px 22px 22px;border-top:1px solid #E2E2E2;display:flex;flex-direction:column;gap:12px}.eojc-t{display:flex;justify-content:space-between;font-size:16px;font-weight:800}' +
    '.eojc-f label{display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:700}.eojc-f input{font:15px Montserrat,system-ui,sans-serif;padding:11px 12px;border:1.5px solid #CCCCCC;border-radius:8px}' +
    '.eojc-n{font-size:13px;line-height:1.5;color:#555555;margin:0}.eojc-e{font-size:13px;color:#8C1D18;margin:0}.eojc-go{font:700 16px Montserrat,system-ui,sans-serif;background:#A1C4E6;color:#111111;border:0;border-radius:8px;padding:15px;cursor:pointer}' +
    '.eojc-go:disabled{opacity:.5;cursor:default}.eojc-v{background:#E6EFF8;color:#1F3B57;border-radius:10px;padding:12px 14px;font-size:13px;line-height:1.5}.eojc-v a{font-weight:700}' +
    '.eojc-add{font:700 15px Montserrat,system-ui,sans-serif;display:inline-flex;align-items:center;justify-content:center;gap:8px;background:#FFFFFF;color:#111111;border:1.5px solid #CCCCCC;border-radius:8px;padding:13px 18px;cursor:pointer}' +
    '.eojc-add[aria-pressed=true]{background:#E3F1E6;border-color:#9ACBA5;color:#1E5B2C}.eojc-mini{width:44px;height:44px;padding:0;flex:0 0 44px}' +
    '@media (max-width:640px){.eojc-b{right:12px;bottom:84px}}';
  document.head.appendChild(css);
  var ICO = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 4h2l2.4 11.2a1 1 0 001 .8h9.2a1 1 0 001-.8L20 8H6.2"></path><circle cx="9" cy="20" r="1.3"></circle><circle cx="17" cy="20" r="1.3"></circle></svg>';
  var botao = document.createElement('button'); botao.type = 'button'; botao.className = 'eojc-b'; botao.setAttribute('aria-label', 'Abrir o carrinho');
  botao.addEventListener('click', function () { abrir(); });
  function desenharBotao() {
    var n = ler().length; botao.style.display = n ? 'inline-flex' : 'none';
    botao.innerHTML = ICO + 'Carrinho <i>' + n + '</i>';
    if (!botao.parentNode && document.body) document.body.appendChild(botao);
    [].forEach.call(document.querySelectorAll('[data-eojc]'), function (b) { var on = tem(b.getAttribute('data-eojc')); b.setAttribute('aria-pressed', on ? 'true' : 'false');
      if (!b.classList.contains('eojc-mini')) b.innerHTML = ICO + (on ? 'No carrinho ✓' : 'Adicionar ao carrinho'); else b.setAttribute('aria-label', on ? 'No carrinho' : 'Adicionar ao carrinho'); });
  }
  var painel = null, erro = '';
  function abrir() { if (painel) return; painel = document.createElement('div'); painel.className = 'eojc-o'; painel.addEventListener('click', function (e) { if (e.target === painel) fechar(); }); document.body.appendChild(painel); desenharPainel(); document.addEventListener('keydown', esc); }
  function fechar() { if (painel) { painel.remove(); painel = null; document.removeEventListener('keydown', esc); } }
  function esc(e) { if (e.key === 'Escape') fechar(); }
  function el(t, cls, txt) { var e = document.createElement(t); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function desenharPainel() {
    var v = ler(), itens = v.map(function (x) { return { x: x, c: curso(x.s) }; }).filter(function (o) { return o.c; });
    var total = itens.reduce(function (a, o) { return a + valor(o.c); }, 0), pend = itens.filter(function (o) { return !o.x.pago; });
    var email = ''; try { email = localStorage.getItem(KE) || ''; } catch (e) {}
    painel.innerHTML = '';
    var p = el('div', 'eojc-p'); p.setAttribute('role', 'dialog'); p.setAttribute('aria-modal', 'true'); p.setAttribute('aria-label', 'Carrinho');
    var h = el('div', 'eojc-h'); h.appendChild(el('h2', '', 'Seu carrinho')); var x = el('button', 'eojc-x', '✕'); x.type = 'button'; x.setAttribute('aria-label', 'Fechar o carrinho'); x.onclick = fechar; h.appendChild(x); p.appendChild(h);
    var l = el('div', 'eojc-l');
    if (!itens.length) { var vz = el('p', 'eojc-n', 'Seu carrinho está vazio. '); var a0 = el('a', '', 'Ver os cursos'); a0.href = '/cursos'; vz.appendChild(a0); l.appendChild(vz); }
    itens.forEach(function (o, k) {
      var it = el('div', 'eojc-i'); var im = el('img'); im.src = o.c.i; im.alt = ''; it.appendChild(im);
      var t = el('div'); t.appendChild(el('b', '', o.c.n)); t.appendChild(el('small', o.x.pago ? 'eojc-ok' : '', o.x.pago ? '✓ Pagamento aberto' : preco(o.c) + (promo(o.c) ? ' · Black Weeks' : ''))); it.appendChild(t);
      var r = el('button', 'eojc-r', 'Remover'); r.type = 'button'; r.onclick = function () { tirar(o.c.s); }; it.appendChild(r); l.appendChild(it);
    });
    p.appendChild(l);
    if (itens.length) {
      var f = el('div', 'eojc-f');
      var tt = el('div', 'eojc-t'); tt.appendChild(el('span', '', itens.length + (itens.length === 1 ? ' curso' : ' cursos'))); tt.appendChild(el('span', '', brl(total))); f.appendChild(tt);
      if (itens.length >= 3) { var pv = el('div', 'eojc-v'); pv.innerHTML = 'Vai levar 3 ou mais? O <a href="/eojhub">EOJHub Premium</a> inclui todos os cursos e pode sair mais em conta.'; f.appendChild(pv); }
      var lb = el('label', '', 'E-mail para todas as compras'); var inp = el('input'); inp.type = 'email'; inp.autocomplete = 'email'; inp.value = email; inp.placeholder = 'seuemail@exemplo.com';
      inp.oninput = function () { try { localStorage.setItem(KE, inp.value.trim()); } catch (e) {} }; lb.appendChild(inp); f.appendChild(lb);
      f.appendChild(el('p', 'eojc-n', 'Use o mesmo e-mail em todos os pagamentos: é ele que libera os cursos no EOJHub. A Hotmart não junta cursos num pagamento só, então cada curso abre o seu checkout, um depois do outro, numa nova aba.'));
      if (erro) f.appendChild(el('p', 'eojc-e', erro));
      var go = el('button', 'eojc-go'); go.type = 'button';
      if (pend.length) {
        var i = itens.length - pend.length + 1; go.textContent = 'Pagar ' + i + ' de ' + itens.length + ': ' + pend[0].c.n;
        go.onclick = function () {
          var em = inp.value.trim(); if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)) { erro = 'Digite o e-mail que vai usar nas compras.'; return desenharPainel(); }
          erro = ''; var c = pend[0].c; window.open(link(c, em), '_blank', 'noopener');
          var nv = ler().map(function (y) { return y.s === c.s ? { s: y.s, pago: true } : y; }); try { if (window.gtag && window.__eojGA) gtag('event', 'begin_checkout', { item_id: c.s, passo: i }); } catch (e) {} gravar(nv);
        };
      } else {
        go.textContent = 'Esvaziar o carrinho'; go.onclick = function () { gravar([]); fechar(); };
        var fim = el('div', 'eojc-v'); fim.innerHTML = 'Todos os pagamentos foram abertos. Quando cada um for aprovado, você recebe um e-mail com o acesso. <a href="/acesso">Veja como acessar</a>.'; f.appendChild(fim);
      }
      f.appendChild(go);
      if (pend.length && pend.length < itens.length) { var rp = el('p', 'eojc-n', 'Não concluiu algum pagamento? Remova o curso e adicione de novo para reabrir o checkout dele.'); f.appendChild(rp); }
      p.appendChild(f);
    }
    painel.appendChild(p); var foco = p.querySelector('.eojc-go') || x; try { foco.focus({ preventScroll: true }); } catch (e) {}
  }
  // botões "Adicionar ao carrinho": página do curso (ao lado do botão de compra) e cartões da lista de cursos
  function slugDe(href) { var m = /\/cursos\/([a-z0-9-]+)\/?(?:[?#].*)?$/.exec(href || ''); return m && curso(m[1]) ? m[1] : null; }
  function injetar() {
    var aqui = slugDe(location.pathname);
    if (aqui) [].forEach.call(document.querySelectorAll('a[href*="pay.hotmart.com"]'), function (a) {
      if (a.__eojc || a.closest('.eojc-p')) return; var off = (/[?&]off=([a-z0-9]+)/.exec(a.href) || [])[1], c = curso(aqui); if (!c) return;
      var P = window.__eojBFPromo, ok = off === c.o || (P && P[c.o] && P[c.o][0] === off); if (!ok) return;
      a.__eojc = 1; var b = el('button', 'eojc-add'); b.type = 'button'; b.setAttribute('data-eojc', aqui); b.onclick = function () { tem(aqui) ? abrir() : (add(aqui), abrir()); };
      a.insertAdjacentElement('afterend', b);
      var pai = a.parentElement; if (pai && getComputedStyle(pai).display.indexOf('flex') < 0) { b.style.marginTop = '10px'; }
    });
    if (/^\/cursos\/?$/.test(location.pathname)) [].forEach.call(document.querySelectorAll('a[href*="/cursos/"]'), function (a) {
      var s = slugDe(a.getAttribute('href')); if (!s || a.__eojc || !/Ver curso/i.test(a.textContent)) return;
      a.__eojc = 1; var b = el('button', 'eojc-add eojc-mini'); b.type = 'button'; b.setAttribute('data-eojc', s); b.innerHTML = ICO;
      b.onclick = function (e) { e.preventDefault(); if (tem(s)) abrir(); else { add(s); abrir(); } };
      var pai = a.parentElement; if (pai && getComputedStyle(pai).display.indexOf('flex') >= 0) pai.appendChild(b); else a.insertAdjacentElement('afterend', b);
    });
    desenharBotao();
  }
  window.addEventListener('storage', function (e) { if (e.key === K) { desenharBotao(); if (painel) desenharPainel(); } });
  var n = 0, iv = setInterval(function () { injetar(); if (++n > 30) clearInterval(iv); }, 400);
  if (window.MutationObserver) new MutationObserver(function () { clearTimeout(injetar._t); injetar._t = setTimeout(injetar, 150); }).observe(document.documentElement, { childList: true, subtree: true });
  window.EOJCarrinho = { add: add, abrir: abrir, itens: ler };
})();
