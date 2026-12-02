/* Referências externas (/biblioteca/sistemas): tabela de compilados de equipes.
   Qualquer aluno logado envia uma linha (fica pendente); o admin aprova, edita ou recusa.
   Vídeo opcional: arquivo no bucket 'referencias' (até 50 MB no plano atual do Supabase). */
(function () {
  var LIMITE_MB = 50;
  var FASES = ['Modelo de jogo (completo)', 'Organização ofensiva', 'Organização defensiva', 'Transição ofensiva', 'Transição defensiva', 'Bolas paradas'];
  var SISTEMAS = ['4-4-2', '4-3-3', '4-2-3-1', '4-1-4-1', '4-3-1-2', '4-4-1-1', '4-2-2-2', '3-5-2', '3-4-3', '3-4-2-1', '3-2-5', '3-1-6', '2-3-5', '5-4-1', '5-3-2', '5-2-3'];
  var COLS = [
    { k: 'equipe', t: 'Equipe', w: 200 }, { k: 'temporada', t: 'Temporada', w: 100 }, { k: 'treinador', t: 'Treinador', w: 160 },
    { k: 'sem_bola', t: 'Sem bola', w: 96 }, { k: 'com_bola', t: 'Com bola', w: 96 }, { k: 'fase', t: 'Fase do jogo', w: 170 },
    { k: 'observacao', t: 'Observação', w: 280 }, { k: 'video', t: 'Vídeo', w: 110 }, { k: 'enviado_nome', t: 'Enviado por', w: 130 }
  ];
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function sa(s) { return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); }
  function ok(r) { if (r.error) throw r.error; return r.data; }

  window.EOJRef = { iniciar: function (raiz) {
    var B = window.EOJB, sb = B.sb, rows = [], escudos = {}, admin = false, ordem = { k: 'equipe', d: 1 }, filtro = { q: '', sem: '', com: '', fase: '', video: false }, verFila = false;
    var css = '<style>' +
      '.rx{display:flex;flex-direction:column;gap:18px;font-size:15px;color:#111111}' +
      '.rx-aviso{display:flex;gap:14px;align-items:flex-start;background:#E6EFF8;border:1px solid #C9DCEF;border-radius:14px;padding:16px 18px;line-height:1.55}' +
      '.rx-aviso b{display:block;font-size:16px;margin-bottom:2px}.rx-aviso a{color:#1F3B57;font-weight:700}' +
      '.rx-bar{display:flex;flex-wrap:wrap;gap:10px;align-items:center}' +
      '.rx-in,.rx-sel{font:inherit;font-size:14px;padding:9px 12px;border:1.5px solid #CCCCCC;border-radius:8px;background:#FFFFFF;color:#111111}' +
      '.rx-in{flex:1 1 240px;min-width:0}.rx-sel{flex:0 0 auto}' +
      '.rx-b{font:inherit;font-size:14px;font-weight:700;padding:9px 14px;border-radius:8px;border:1.5px solid #CCCCCC;background:#FFFFFF;color:#111111;cursor:pointer;white-space:nowrap}' +
      '.rx-b.p{background:#A1C4E6;border-color:#A1C4E6}.rx-b.d{background:#111111;border-color:#111111;color:#FFFFFF}.rx-b.x{color:#B3261E;border-color:#E8B4B0}.rx-b.s{padding:6px 10px;font-size:13px}' +
      '.rx-b[aria-pressed="true"]{background:#111111;color:#FFFFFF;border-color:#111111}' +
      '.rx-ck{display:inline-flex;align-items:center;gap:6px;font-size:14px;cursor:pointer;user-select:none}' +
      '.rx-n{font-size:14px;color:#555555;margin-left:auto}' +
      '.rx-wrap{overflow:auto;max-height:70vh;border:1px solid #DADADA;border-radius:12px;background:#FFFFFF}' +
      '.rx-t{border-collapse:separate;border-spacing:0;width:100%;min-width:1300px;font-size:14px}' +
      '.rx-t th{position:sticky;top:0;z-index:1;background:#111111;color:#FFFFFF;text-align:left;font-weight:700;font-size:13px;padding:10px 12px;white-space:nowrap;border-right:1px solid #2A2A2A;cursor:pointer;user-select:none}' +
      '.rx-t th:last-child{border-right:0}.rx-t th .o{color:#A1C4E6;margin-left:4px}' +
      '.rx-t td{padding:9px 12px;border-bottom:1px solid #EAEAEA;border-right:1px solid #F1F1F1;vertical-align:top;line-height:1.45}' +
      '.rx-t tr:nth-child(even) td{background:#FAFAFA}.rx-t tr:hover td{background:#EEF4FA}' +
      '.rx-t td.eq{font-weight:700}.rx-t td.eq span{display:inline-flex;align-items:center;gap:8px}' +
      '.rx-t td.sis{font-weight:800;font-variant-numeric:tabular-nums}' +
      '.rx-v{font:inherit;font-size:13px;font-weight:700;background:#111111;color:#FFFFFF;border:0;border-radius:99px;padding:6px 12px;cursor:pointer;white-space:nowrap}' +
      '.rx-vazio{padding:36px 16px;text-align:center;color:#555555}' +
      '.rx-tag{display:inline-block;font-size:11px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;border-radius:99px;padding:3px 8px}' +
      '.rx-tag.pend{background:#FFF1C2;color:#6B4E00}.rx-tag.rec{background:#FBE3E1;color:#8C1D18}' +
      '.rx-box{background:#FFFFFF;border:1px solid #E2E2E2;border-radius:14px;padding:16px 18px;display:flex;flex-direction:column;gap:12px}' +
      '.rx-box h3{margin:0;font-size:17px}.rx-fila{display:flex;flex-direction:column;gap:10px}' +
      '.rx-fi{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;border:1px solid #EAEAEA;border-radius:10px;padding:12px 14px}' +
      '.rx-fi .tx{flex:1 1 320px;min-width:0;line-height:1.5}.rx-fi .tx small{display:block;color:#555555}' +
      '.rx-mod{position:fixed;inset:0;z-index:1000;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:20px}' +
      '.rx-mc{background:#FFFFFF;border-radius:16px;width:min(640px,100%);max-height:92vh;overflow:auto;padding:22px;display:flex;flex-direction:column;gap:14px}' +
      '.rx-mc.vid{width:min(1100px,100%);background:#111111;color:#FFFFFF;padding:16px}' +
      '.rx-mc h3{margin:0;font-size:20px}.rx-g{display:grid;grid-template-columns:1fr 1fr;gap:12px}' +
      '.rx-f{display:flex;flex-direction:column;gap:5px;font-size:13px;font-weight:700;color:#333333}.rx-f.l2{grid-column:1 / -1}' +
      '.rx-f input,.rx-f select,.rx-f textarea{font:inherit;font-size:15px;font-weight:400;padding:9px 11px;border:1.5px solid #CCCCCC;border-radius:8px;color:#111111;background:#FFFFFF}' +
      '.rx-f textarea{min-height:80px;resize:vertical}.rx-dica{font-size:13px;color:#555555;font-weight:400;line-height:1.45}' +
      '.rx-prog{height:8px;border-radius:4px;background:#EEEEEE;overflow:hidden}.rx-prog i{display:block;height:100%;width:0;background:#4A79A6}' +
      '.rx-msg{font-size:14px;color:#B3261E}.rx-ok{font-size:14px;color:#1E6B34}' +
      '@media (max-width:640px){.rx-g{grid-template-columns:1fr}}' +
      '</style>';
    raiz.innerHTML = css + '<div class="rx">' +
      '<div class="rx-aviso"><span aria-hidden="true" style="font-size:22px">🎬</span><div><b>Esta área reúne compilados de equipes.</b>' +
        'Cada linha é a referência de uma equipe: sistema sem e com bola, fase do jogo e, quando houver, um vídeo compilado. ' +
        'Procura clipes avulsos de uma situação específica? <a href="/biblioteca/acervo">Use o acervo da Biblioteca →</a><br>' +
        'Alunos também podem enviar referências: cada envio passa pela aprovação da equipe EOJ antes de aparecer na tabela.</div></div>' +
      '<div class="rx-bar"><input class="rx-in" data-q type="search" placeholder="Buscar equipe, treinador, sistema, observação…" aria-label="Buscar nas referências">' +
        '<select class="rx-sel" data-f="sem" aria-label="Sistema sem bola"></select><select class="rx-sel" data-f="com" aria-label="Sistema com bola"></select>' +
        '<select class="rx-sel" data-f="fase" aria-label="Fase do jogo"></select>' +
        '<label class="rx-ck"><input type="checkbox" data-video> Só com vídeo</label>' +
        '<button type="button" class="rx-b p" data-acao="novo">+ Enviar referência</button>' +
        '<button type="button" class="rx-b" data-acao="fila" hidden aria-pressed="false"></button></div>' +
      '<div data-minhas></div><div data-fila hidden></div>' +
      '<div style="display:flex;align-items:center;gap:10px"><span class="rx-n" data-n style="margin-left:0"></span><span class="rx-dica">Clique no título de uma coluna para ordenar.</span></div>' +
      '<div class="rx-wrap"><table class="rx-t"><thead><tr data-th></tr></thead><tbody data-tb><tr><td class="rx-vazio" colspan="10">Carregando…</td></tr></tbody></table></div>' +
      '</div>';
    var $ = function (s) { return raiz.querySelector(s); };

    function carregar() {
      return Promise.all([
        sb.from('referencias_externas').select('*').order('equipe').then(ok),
        B.equipes ? B.equipes().catch(function () { return {}; }) : Promise.resolve({})
      ]).then(function (r) { rows = r[0] || []; escudos = r[1] || {}; desenhar(); });
    }
    function opcoes(sel, nome, vals) {
      var atual = sel.value; sel.innerHTML = '<option value="">' + nome + ': todos</option>' + vals.map(function (v) { return '<option' + (v === atual ? ' selected' : '') + '>' + esc(v) + '</option>'; }).join('');
    }
    function unicos(k, lista) { var m = {}; lista.forEach(function (r) { if (r[k]) m[r[k]] = 1; }); return Object.keys(m).sort(function (a, b) { return a.localeCompare(b, 'pt', { numeric: true }); }); }
    function urlVideo(r) { return r.video_path ? sb.storage.from('referencias').getPublicUrl(r.video_path).data.publicUrl : ''; }
    function escudo(eq) { var u = B.escudoDe ? B.escudoDe(escudos, eq) : ''; return u ? '<img src="' + esc(u) + '" alt="" style="' + (B.estiloEscudo ? B.estiloEscudo(eq, 20) : 'width:20px;height:20px;object-fit:contain') + '">' : ''; }

    function desenhar() {
      var aprov = rows.filter(function (r) { return r.status === 'aprovado'; });
      opcoes($('[data-f="sem"]'), 'Sem bola', unicos('sem_bola', aprov)); opcoes($('[data-f="com"]'), 'Com bola', unicos('com_bola', aprov));
      opcoes($('[data-f="fase"]'), 'Fase', unicos('fase', aprov));
      var q = sa(filtro.q);
      var vis = aprov.filter(function (r) {
        if (filtro.sem && r.sem_bola !== filtro.sem) return false; if (filtro.com && r.com_bola !== filtro.com) return false; if (filtro.fase && r.fase !== filtro.fase) return false;
        if (filtro.video && !r.video_path) return false;
        if (q && sa([r.equipe, r.temporada, r.treinador, r.sem_bola, r.com_bola, r.fase, r.observacao, r.enviado_nome].join(' ')).indexOf(q) < 0) return false;
        return true;
      });
      vis.sort(function (a, b) { var k = ordem.k === 'video' ? 'video_path' : ordem.k, x = a[k] || '', y = b[k] || ''; if (!x && y) return 1; if (x && !y) return -1; return String(x).localeCompare(String(y), 'pt', { numeric: true }) * ordem.d; });
      var cols = COLS.concat(admin ? [{ k: '_ac', t: 'Ações', w: 150 }] : []);
      $('[data-th]').innerHTML = cols.map(function (c) { return '<th scope="col" data-ord="' + c.k + '" style="min-width:' + c.w + 'px"' + (c.k === '_ac' ? ' style="cursor:default"' : '') + ' aria-sort="' + (ordem.k === c.k ? (ordem.d > 0 ? 'ascending' : 'descending') : 'none') + '">' + c.t + (ordem.k === c.k ? '<span class="o">' + (ordem.d > 0 ? '▲' : '▼') + '</span>' : '') + '</th>'; }).join('');
      $('[data-tb]').innerHTML = vis.length ? vis.map(function (r) {
        return '<tr data-id="' + r.id + '">' +
          '<td class="eq"><span>' + escudo(r.equipe) + esc(r.equipe) + '</span></td><td>' + esc(r.temporada) + '</td><td>' + esc(r.treinador) + '</td>' +
          '<td class="sis">' + esc(r.sem_bola) + '</td><td class="sis">' + esc(r.com_bola) + '</td><td>' + esc(r.fase) + '</td><td>' + esc(r.observacao) + '</td>' +
          '<td>' + (r.video_path ? '<button type="button" class="rx-v" data-ver="' + r.id + '">▶ Assistir</button>' : '<span style="color:#999999">—</span>') + '</td>' +
          '<td>' + esc(r.enviado_nome || 'EOJ') + '</td>' +
          (admin ? '<td style="white-space:nowrap"><button type="button" class="rx-b s" data-ed="' + r.id + '">Editar</button> <button type="button" class="rx-b s x" data-del="' + r.id + '">Apagar</button></td>' : '') + '</tr>';
      }).join('') : '<tr><td class="rx-vazio" colspan="' + cols.length + '">' + (aprov.length ? 'Nenhuma referência com esses filtros.' : 'Ainda não há referências publicadas. Envie a primeira!') + '</td></tr>';
      $('[data-n]').textContent = vis.length + (vis.length === 1 ? ' referência' : ' referências') + (vis.length !== aprov.length ? ' de ' + aprov.length : '');
      // envios do próprio aluno (pendentes ou recusados)
      var meus = B.user ? rows.filter(function (r) { return r.enviado_por === B.user.id && r.status !== 'aprovado'; }) : [];
      $('[data-minhas]').innerHTML = meus.length && !admin ? '<div class="rx-box"><h3>Seus envios</h3><div class="rx-fila">' + meus.map(function (r) {
        return '<div class="rx-fi"><div class="tx"><b>' + esc(r.equipe) + (r.temporada ? ' · ' + esc(r.temporada) : '') + '</b><small>' + esc([r.sem_bola, r.com_bola].filter(Boolean).join(' → ')) + (r.fase ? ' · ' + esc(r.fase) : '') + (r.video_path ? ' · com vídeo' : '') + '</small></div>' +
          (r.status === 'pendente' ? '<span class="rx-tag pend">Aguardando aprovação</span><button type="button" class="rx-b s x" data-del="' + r.id + '">Cancelar envio</button>' : '<span class="rx-tag rec">Não aprovado</span>') + '</div>';
      }).join('') + '</div></div>' : '';
      // fila do admin
      var pend = rows.filter(function (r) { return r.status === 'pendente'; }), bf = $('[data-acao="fila"]');
      bf.hidden = !admin; bf.textContent = 'Aguardando aprovação (' + pend.length + ')'; bf.setAttribute('aria-pressed', verFila ? 'true' : 'false');
      var fila = $('[data-fila]'); fila.hidden = !(admin && verFila);
      if (admin && verFila) fila.innerHTML = '<div class="rx-box"><h3>Aguardando aprovação</h3>' + (pend.length ? '<div class="rx-fila">' + pend.map(function (r) {
        return '<div class="rx-fi"><div class="tx"><b>' + esc(r.equipe) + (r.temporada ? ' · ' + esc(r.temporada) : '') + (r.treinador ? ' · ' + esc(r.treinador) : '') + '</b>' +
          '<small>' + esc([r.sem_bola, r.com_bola].filter(Boolean).join(' → ')) + (r.fase ? ' · ' + esc(r.fase) : '') + ' · enviado por ' + esc(r.enviado_nome || '—') + ' em ' + new Date(r.criado_em).toLocaleDateString('pt-BR') + '</small>' +
          (r.observacao ? '<small style="color:#333333">' + esc(r.observacao) + '</small>' : '') + '</div>' +
          (r.video_path ? '<button type="button" class="rx-v" data-ver="' + r.id + '">▶ Ver vídeo</button>' : '') +
          '<button type="button" class="rx-b s p" data-aprovar="' + r.id + '">Aprovar</button><button type="button" class="rx-b s" data-ed="' + r.id + '">Editar</button>' +
          '<button type="button" class="rx-b s" data-recusar="' + r.id + '">Recusar</button><button type="button" class="rx-b s x" data-del="' + r.id + '">Apagar</button></div>';
      }).join('') + '</div>' : '<p class="rx-dica" style="margin:0">Nenhum envio esperando aprovação.</p>') + '</div>';
    }
    function achar(id) { return rows.filter(function (r) { return r.id === +id; })[0]; }

    function modal(html, cls) {
      var m = document.createElement('div'); m.className = 'rx-mod'; m.innerHTML = '<div class="rx-mc ' + (cls || '') + '" role="dialog" aria-modal="true">' + html + '</div>';
      document.body.appendChild(m);
      function fechar() { var v = m.querySelector('video'); if (v) v.pause(); m.remove(); document.removeEventListener('keydown', tecla); }
      function tecla(e) { if (e.key === 'Escape') fechar(); }
      m.addEventListener('click', function (e) { if (e.target === m || e.target.closest('[data-fechar]')) fechar(); });
      document.addEventListener('keydown', tecla); return { el: m, fechar: fechar };
    }
    function verVideo(r) {
      modal('<div style="display:flex;align-items:center;gap:12px"><b style="font-size:17px;flex:1">' + esc(r.equipe) + (r.temporada ? ' · ' + esc(r.temporada) : '') + (r.sem_bola ? ' · ' + esc(r.sem_bola) : '') + '</b><button type="button" class="rx-b s" data-fechar>✕ Fechar</button></div>' +
        '<video controls autoplay playsinline preload="metadata" src="' + esc(urlVideo(r)) + '" style="width:100%;max-height:75vh;background:#000000;border-radius:10px"></video>', 'vid');
      if (B.uso) B.uso('referencia_video', r.id);
    }
    function form(r) {
      if (!B.user) { if (confirm('Para enviar uma referência você precisa entrar na sua conta. Ir para o login?')) location.href = '/biblioteca/entrar?volta=' + encodeURIComponent(location.pathname); return; }
      r = r || {}; var novo = !r.id;
      var dl = function (id, vals) { return '<datalist id="' + id + '">' + vals.map(function (v) { return '<option value="' + esc(v) + '">'; }).join('') + '</datalist>'; };
      var nomesEq = Object.keys(escudos || {});
      var m = modal('<h3>' + (novo ? 'Enviar referência' : 'Editar referência') + '</h3>' +
        (novo && !admin ? '<p class="rx-dica" style="margin:0">Seu envio passa pela aprovação da equipe EOJ antes de aparecer na tabela. Só envie vídeos que você tem direito de compartilhar.</p>' : '') +
        '<div class="rx-g">' +
        '<label class="rx-f">Equipe *<input name="equipe" list="rx-eqs" required maxlength="80" value="' + esc(r.equipe) + '"></label>' + dl('rx-eqs', nomesEq) +
        '<label class="rx-f">Temporada<input name="temporada" maxlength="20" placeholder="Ex.: 2024/25" value="' + esc(r.temporada) + '"></label>' +
        '<label class="rx-f">Treinador<input name="treinador" maxlength="80" value="' + esc(r.treinador) + '"></label>' +
        '<label class="rx-f">Fase do jogo<select name="fase"><option value="">—</option>' + FASES.map(function (f) { return '<option' + (r.fase === f ? ' selected' : '') + '>' + f + '</option>'; }).join('') + '</select></label>' +
        '<label class="rx-f">Sistema sem bola<input name="sem_bola" list="rx-sis" maxlength="12" placeholder="Ex.: 4-4-2" value="' + esc(r.sem_bola) + '"></label>' +
        '<label class="rx-f">Sistema com bola<input name="com_bola" list="rx-sis" maxlength="12" placeholder="Ex.: 3-2-5" value="' + esc(r.com_bola) + '"></label>' + dl('rx-sis', SISTEMAS) +
        '<label class="rx-f l2">Observação<textarea name="observacao" maxlength="600" placeholder="O que observar nesta referência (comportamentos, princípios, jogadores-chave…)">' + esc(r.observacao) + '</textarea></label>' +
        '<label class="rx-f l2">Vídeo (opcional)<input name="video" type="file" accept="video/mp4,video/quicktime,video/webm,.mp4,.mov,.m4v,.webm">' +
          '<span class="rx-dica">MP4, MOV ou WEBM de até ' + LIMITE_MB + ' MB.' + (r.video_path ? ' Já tem vídeo: ' + esc(r.video_nome || 'arquivo') + '. Escolha outro para trocar.' : '') + '</span>' +
          (r.video_path && admin ? '<label class="rx-ck" style="font-weight:400"><input type="checkbox" name="tirar"> Tirar o vídeo atual</label>' : '') + '</label>' +
        (admin ? '<label class="rx-f">Situação<select name="status"><option value="aprovado"' + (r.status !== 'pendente' && r.status !== 'recusado' ? ' selected' : '') + '>Publicada</option><option value="pendente"' + (r.status === 'pendente' ? ' selected' : '') + '>Aguardando aprovação</option><option value="recusado"' + (r.status === 'recusado' ? ' selected' : '') + '>Recusada</option></select></label>' : '') +
        '</div><div class="rx-prog" hidden><i></i></div><div class="rx-msg" data-msg></div>' +
        '<div style="display:flex;gap:10px;justify-content:flex-end"><button type="button" class="rx-b" data-fechar>Cancelar</button><button type="button" class="rx-b d" data-salvar>' + (novo && !admin ? 'Enviar para aprovação' : 'Salvar') + '</button></div>');
      var el = m.el, msg = el.querySelector('[data-msg]');
      el.querySelector('[data-salvar]').onclick = function () {
        var g = function (n) { var x = el.querySelector('[name="' + n + '"]'); return x ? String(x.value || '').trim() : ''; };
        var dados = { equipe: g('equipe'), temporada: g('temporada') || null, treinador: g('treinador') || null, fase: g('fase') || null, sem_bola: g('sem_bola') || null, com_bola: g('com_bola') || null, observacao: g('observacao') || null };
        if (!dados.equipe) { msg.textContent = 'Informe a equipe.'; return; }
        var arq = el.querySelector('[name="video"]').files[0], tirar = el.querySelector('[name="tirar"]') && el.querySelector('[name="tirar"]').checked;
        if (arq && arq.size > LIMITE_MB * 1048576) { msg.textContent = 'O vídeo tem ' + Math.round(arq.size / 1048576) + ' MB. O limite é ' + LIMITE_MB + ' MB: comprima o arquivo e tente de novo.'; return; }
        if (admin) dados.status = g('status') || 'aprovado'; else if (novo) dados.status = 'pendente';
        if (novo) { dados.enviado_por = B.user.id; dados.enviado_nome = (String(B.nome() || '').split(/[\s@]/)[0] || null); }
        if (admin && dados.status !== (r.status || '')) dados.revisado_em = new Date().toISOString();
        var bt = this; bt.disabled = true; msg.textContent = '';
        var antigo = r.video_path, sobe = arq ? enviarArquivo(arq, el.querySelector('.rx-prog')) : Promise.resolve(null);
        sobe.then(function (cam) {
          if (cam) { dados.video_path = cam; dados.video_nome = arq.name.slice(0, 120); dados.video_kb = Math.round(arq.size / 1024); }
          else if (tirar) { dados.video_path = null; dados.video_nome = null; dados.video_kb = null; }
          var q = novo ? sb.from('referencias_externas').insert(dados) : sb.from('referencias_externas').update(dados).eq('id', r.id);
          return q.then(ok).then(function () { if (antigo && (cam || tirar)) sb.storage.from('referencias').remove([antigo]).then(function () {}, function () {}); });
        }).then(function () { m.fechar(); if (novo && !admin) aviso('Referência enviada! Ela aparece na tabela assim que for aprovada.'); return carregar(); })
          .catch(function (e) { bt.disabled = false; msg.textContent = 'Não deu certo: ' + ((e && (e.message || e.error)) || 'tente de novo.'); });
      };
    }
    function enviarArquivo(arq, barra) {
      var ext = (String(arq.name).match(/\.(mp4|mov|m4v|webm)$/i) || ['', 'mp4'])[1].toLowerCase();
      var cam = B.user.id + '/' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7) + '.' + ext;
      var tipo = arq.type || (ext === 'mov' ? 'video/quicktime' : ext === 'webm' ? 'video/webm' : 'video/mp4');
      barra.hidden = false; var i = barra.querySelector('i');
      return sb.auth.getSession().then(function (s) {
        var tok = s.data && s.data.session && s.data.session.access_token, base = sb.supabaseUrl || sb.storageUrl, chave = sb.supabaseKey;
        if (!tok || !base || !chave) return sb.storage.from('referencias').upload(cam, arq, { contentType: tipo }).then(ok).then(function () { i.style.width = '100%'; return cam; });
        return new Promise(function (res, rej) { // XHR para mostrar o progresso do envio
          var x = new XMLHttpRequest(); x.open('POST', String(base).replace(/\/$/, '').replace(/\/storage\/v1$/, '') + '/storage/v1/object/referencias/' + cam);
          x.setRequestHeader('Authorization', 'Bearer ' + tok); x.setRequestHeader('apikey', chave); x.setRequestHeader('Content-Type', tipo); x.setRequestHeader('x-upsert', 'false');
          x.upload.onprogress = function (e) { if (e.lengthComputable) i.style.width = Math.round(e.loaded / e.total * 100) + '%'; };
          x.onload = function () { if (x.status >= 200 && x.status < 300) res(cam); else { var t = ''; try { t = JSON.parse(x.responseText).message; } catch (e) {} rej({ message: t || ('erro ' + x.status + ' no envio do vídeo') }); } };
          x.onerror = function () { rej({ message: 'a conexão caiu durante o envio do vídeo' }); }; x.send(arq);
        });
      });
    }
    function aviso(t) { var d = document.createElement('div'); d.setAttribute('role', 'status'); d.style.cssText = 'position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:1001;background:#111111;color:#FFFFFF;padding:14px 20px;border-radius:10px;font-size:15px;max-width:90vw'; d.textContent = t; document.body.appendChild(d); setTimeout(function () { d.remove(); }, 4500); }
    function mudarStatus(r, st) { return sb.from('referencias_externas').update({ status: st, revisado_em: new Date().toISOString() }).eq('id', r.id).then(ok).then(carregar); }
    function apagar(r) {
      if (!confirm('Apagar a referência "' + r.equipe + '"' + (r.video_path ? ' e o vídeo anexado' : '') + '? Não dá para desfazer.')) return;
      sb.from('referencias_externas').delete().eq('id', r.id).then(ok).then(function () { if (r.video_path) return sb.storage.from('referencias').remove([r.video_path]).then(function () {}, function () {}); }).then(carregar).catch(function (e) { alert('Não deu certo: ' + (e.message || e)); });
    }

    raiz.addEventListener('click', function (e) {
      var t = e.target.closest('[data-ord],[data-ver],[data-ed],[data-del],[data-aprovar],[data-recusar],[data-acao]'); if (!t) return;
      if (t.dataset.ord) { if (t.dataset.ord === '_ac') return; ordem = { k: t.dataset.ord, d: ordem.k === t.dataset.ord ? -ordem.d : 1 }; return desenhar(); }
      if (t.dataset.ver) return verVideo(achar(t.dataset.ver));
      if (t.dataset.ed) return form(achar(t.dataset.ed));
      if (t.dataset.del) return apagar(achar(t.dataset.del));
      if (t.dataset.aprovar) return mudarStatus(achar(t.dataset.aprovar), 'aprovado');
      if (t.dataset.recusar) return mudarStatus(achar(t.dataset.recusar), 'recusado');
      if (t.dataset.acao === 'novo') return form(null);
      if (t.dataset.acao === 'fila') { verFila = !verFila; return desenhar(); }
    });
    $('[data-q]').addEventListener('input', function () { filtro.q = this.value; desenhar(); });
    raiz.querySelectorAll('[data-f]').forEach(function (s) { s.addEventListener('change', function () { filtro[s.dataset.f] = s.value; desenhar(); }); });
    $('[data-video]').addEventListener('change', function () { filtro.video = this.checked; desenhar(); });
    B.ready.then(function () { admin = B.isAdmin(); var p = new URLSearchParams(location.search); if (p.get('q')) { filtro.q = p.get('q'); $('[data-q]').value = filtro.q; } if (admin && p.get('fila')) verFila = true; return carregar(); })
      .catch(function () { $('[data-tb]').innerHTML = '<tr><td class="rx-vazio" colspan="10">Não foi possível carregar as referências. Recarregue a página.</td></tr>'; });
    if (B.uso) B.uso('acesso_referencias');
  } };
})();
