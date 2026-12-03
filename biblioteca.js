/* Biblioteca EOJ — acesso ao Supabase (login, clipes, favoritos e playlists).
   A chave publicável é pública por natureza; a segurança fica nas regras (RLS) do banco. */
(function () {
  'use strict';
  var URL = 'https://ragqlotjxwfdzggrhlez.supabase.co';
  var KEY = 'sb_publishable_-Rwplnf-81gMXQij5sOwGQ_wCH1QvmR';
  // lock simples: o padrão (Navigator Locks) às vezes trava a sessão quando há várias abas do site abertas
  var sb = window.supabase.createClient(URL, KEY, { auth: { lock: function (nome, espera, fn) { return fn(); } } });
  var B = window.EOJB = { sb: sb, user: null, perfil: null };

  // ---------- Idioma (pt / es / en, pelo endereço da página) ----------
  var LG = (/^\/(es|en)(\/|$)/.exec(location.pathname) || [])[1] || 'pt';
  B.lang = LG;
  B.u = function (path) { return (LG === 'pt' ? '' : '/' + LG) + path; };
  // Textos deste arquivo
  var TX = {
    es: {
      'Imagem': 'Imagen',
      'imagem': 'imagen',
      'imagens': 'imágenes',
      'Duração': 'Duración',
      'Tirar da lista': 'Quitar de la lista',
      'A imagem fica parada na tela pelo tempo escolhido. Use ↑ e ↓ na lista para mudar a posição (no topo ela vira a capa de abertura).': 'La imagen queda fija en pantalla durante el tiempo elegido. Usa ↑ y ↓ en la lista para cambiar su posición (arriba se convierte en la portada de apertura).',
      'Adicionar imagem': 'Añadir imagen',
      'Adicionar prancheta': 'Añadir pizarra',
      'Você ainda não tem pranchetas salvas.': 'Todavía no tienes pizarras guardadas.',
      'Criar uma prancheta': 'Crear una pizarra',
      'Fechar': 'Cerrar',
      'quadro': 'cuadro',
      'quadros': 'cuadros',
      'Quadro': 'Cuadro',
      'Cancelar': 'Cancelar',
      'Escolha o quadro que vira imagem no vídeo.': 'Elige el cuadro que se convierte en imagen en el video.',
      'Capa': 'Portada',
      'E-mail ou senha incorretos.': 'Correo o contraseña incorrectos.',
      'Este e-mail já tem conta. Use "Entrar".': 'Este correo ya tiene cuenta. Usa "Entrar".',
      'A senha precisa ter pelo menos 6 caracteres.': 'La contraseña debe tener al menos 6 caracteres.',
      'Digite um e-mail válido.': 'Escribe un correo válido.',
      'Muitas tentativas seguidas. Espere alguns minutos e tente de novo.': 'Demasiados intentos seguidos. Espera unos minutos e inténtalo de nuevo.',
      'Confirme seu e-mail pelo link que enviamos antes de entrar.': 'Confirma tu correo con el enlace que te enviamos antes de entrar.',
      'Sem conexão. Verifique a internet e tente de novo.': 'Sin conexión. Revisa internet e inténtalo de nuevo.',
      'Não foi possível concluir agora. Tente de novo em instantes.': 'No se pudo completar ahora. Inténtalo de nuevo en unos instantes.',
      'Entre na sua conta': 'Entra en tu cuenta', 'Recuperar a senha': 'Recuperar la contraseña', 'Crie sua conta grátis': 'Crea tu cuenta gratis',
      'Aguarde…': 'Espera…', 'Entrar': 'Entrar', 'Enviar link': 'Enviar enlace', 'Criar conta': 'Crear cuenta',
      'Digite seu nome.': 'Escribe tu nombre.',
      'Se houver uma conta com esse e-mail, enviamos um link para criar uma nova senha.': 'Si existe una cuenta con ese correo, te enviamos un enlace para crear una nueva contraseña.',
      'Conta criada! Confirme seu e-mail pelo link que enviamos e depois entre.': '¡Cuenta creada! Confirma tu correo con el enlace que te enviamos y luego entra.',
      'Continue na Biblioteca EOJ': 'Sigue en la Biblioteca EOJ', 'Assistir de novo': 'Ver de nuevo', 'Ver o acervo': 'Ver el acervo'
    },
    en: {
      'Imagem': 'Image',
      'imagem': 'image',
      'imagens': 'images',
      'Duração': 'Duration',
      'Tirar da lista': 'Remove from list',
      'A imagem fica parada na tela pelo tempo escolhido. Use ↑ e ↓ na lista para mudar a posição (no topo ela vira a capa de abertura).': 'The image stays on screen for the chosen time. Use ↑ and ↓ in the list to move it (at the top it becomes the opening cover).',
      'Adicionar imagem': 'Add image',
      'Adicionar prancheta': 'Add tactics board',
      'Você ainda não tem pranchetas salvas.': 'You have no saved boards yet.',
      'Criar uma prancheta': 'Create a board',
      'Fechar': 'Close',
      'quadro': 'frame',
      'quadros': 'frames',
      'Quadro': 'Frame',
      'Cancelar': 'Cancel',
      'Escolha o quadro que vira imagem no vídeo.': 'Choose the frame that becomes an image in the video.',
      'Capa': 'Cover',
      'E-mail ou senha incorretos.': 'Wrong email or password.',
      'Este e-mail já tem conta. Use "Entrar".': 'This email already has an account. Use "Sign in".',
      'A senha precisa ter pelo menos 6 caracteres.': 'Your password needs at least 6 characters.',
      'Digite um e-mail válido.': 'Enter a valid email.',
      'Muitas tentativas seguidas. Espere alguns minutos e tente de novo.': 'Too many attempts in a row. Wait a few minutes and try again.',
      'Confirme seu e-mail pelo link que enviamos antes de entrar.': 'Confirm your email with the link we sent before signing in.',
      'Sem conexão. Verifique a internet e tente de novo.': 'No connection. Check your internet and try again.',
      'Não foi possível concluir agora. Tente de novo em instantes.': "Couldn't finish that now. Try again in a moment.",
      'Entre na sua conta': 'Sign in to your account', 'Recuperar a senha': 'Reset your password', 'Crie sua conta grátis': 'Create your free account',
      'Aguarde…': 'Please wait…', 'Entrar': 'Sign in', 'Enviar link': 'Send link', 'Criar conta': 'Create account',
      'Digite seu nome.': 'Enter your name.',
      'Se houver uma conta com esse e-mail, enviamos um link para criar uma nova senha.': "If there's an account with that email, we've sent a link to create a new password.",
      'Conta criada! Confirme seu e-mail pelo link que enviamos e depois entre.': 'Account created. Confirm your email with the link we sent, then sign in.',
      'Continue na Biblioteca EOJ': 'Keep going in the EOJ Library', 'Assistir de novo': 'Watch again', 'Ver o acervo': 'Browse the library'
    }
  };
  function L(t) { return (TX[LG] && TX[LG][t]) || t; }
  B.L = L;
  // Valores dos filtros e da ficha (no banco ficam em português; aqui só muda o texto exibido)
  var VAL = {
    es: { 'Todos': 'Todos', 'Todas': 'Todas', 'Org. ofensiva': 'Org. ofensiva', 'Org. defensiva': 'Org. defensiva', 'Transição ofensiva': 'Transición ofensiva', 'Transição defensiva': 'Transición defensiva',
      'Bolas paradas': 'Balón parado', 'Sistemas táticos': 'Sistemas tácticos', 'Tática individual': 'Táctica individual', 'Comportamento por posição': 'Comportamiento por posición',
      'Clipe separado': 'Clip individual', 'Compilado': 'Compilado', 'Cortes de jogos': 'Cortes de partidos', 'Jogos completos': 'Partidos completos', 'Treinos': 'Entrenamientos', 'Positivo': 'Positivo', 'Negativo': 'Negativo', 'Câmera tática': 'Cámara táctica', 'Câmera da TV': 'Cámara de TV',
      'Masculino': 'Masculino', 'Feminino': 'Femenino', 'Profissional': 'Profesional', 'Base': 'Formativo', 'Amador': 'Amateur',
      'Goleiro': 'Portero', 'Zagueiro': 'Central', 'Lateral': 'Lateral', 'Ala': 'Carrilero', 'Volante': 'Pivote', 'Meia': 'Mediapunta', 'Meio-campista': 'Centrocampista', 'Ponta': 'Extremo', 'Extremo': 'Extremo', 'Atacante': 'Delantero', 'Centroavante': 'Delantero centro', 'Segundo atacante': 'Segundo delantero',
      'Treinador(a)': 'Entrenador(a)', 'Analista de desempenho': 'Analista de rendimiento', 'Auxiliar técnico(a)': 'Asistente técnico(a)', 'Preparador(a) físico(a)': 'Preparador(a) físico(a)', 'Coordenador(a) de base': 'Coordinador(a) de cantera', 'Jogador(a)': 'Jugador(a)', 'Estudante': 'Estudiante', 'Outro': 'Otro',
      'Construção': 'Construcción', 'Criação': 'Creación', 'Finalização': 'Finalización', 'Saída de bola': 'Salida de balón', 'Pressão alta': 'Presión alta', 'Bloco médio': 'Bloque medio', 'Bloco baixo': 'Bloque bajo', 'Contra-ataque': 'Contraataque', 'Contrapressão': 'Contrapresión', 'Escanteio': 'Córner', 'Escanteios': 'Córners', 'Falta': 'Falta', 'Faltas': 'Faltas', 'Arremesso lateral': 'Saque de banda', 'Arremessos laterais': 'Saques de banda', 'Pênalti': 'Penalti',
      'Terceiro homem': 'Tercer hombre', 'Vantagem posicional': 'Ventaja posicional', 'Superioridade numérica': 'Superioridad numérica', 'Amplitude': 'Amplitud', 'Profundidade': 'Profundidad', 'Apoio': 'Apoyo', 'Cobertura': 'Cobertura', 'Flutuação': 'Flotación', 'Homem livre': 'Hombre libre', 'Atração': 'Atracción', 'Ruptura': 'Ruptura', 'Desmarque': 'Desmarque', 'Compactação': 'Compactación', 'Basculação': 'Basculación' },
    en: { 'Todos': 'All', 'Todas': 'All', 'Org. ofensiva': 'In possession', 'Org. defensiva': 'Out of possession', 'Transição ofensiva': 'Attacking transition', 'Transição defensiva': 'Defensive transition',
      'Bolas paradas': 'Set pieces', 'Sistemas táticos': 'Tactical systems', 'Tática individual': 'Individual tactics', 'Comportamento por posição': 'Positional behaviour',
      'Clipe separado': 'Single clip', 'Compilado': 'Compilation', 'Cortes de jogos': 'Match cuts', 'Jogos completos': 'Full matches', 'Treinos': 'Training sessions', 'Positivo': 'Positive', 'Negativo': 'Negative', 'Câmera tática': 'Tactical camera', 'Câmera da TV': 'TV camera',
      'Masculino': "Men's", 'Feminino': "Women's", 'Profissional': 'Professional', 'Base': 'Youth', 'Amador': 'Amateur',
      'Goleiro': 'Goalkeeper', 'Zagueiro': 'Centre-back', 'Lateral': 'Full-back', 'Ala': 'Wing-back', 'Volante': 'Defensive midfielder', 'Meia': 'Attacking midfielder', 'Meio-campista': 'Midfielder', 'Ponta': 'Winger', 'Extremo': 'Winger', 'Atacante': 'Forward', 'Centroavante': 'Striker', 'Segundo atacante': 'Second striker',
      'Treinador(a)': 'Coach', 'Analista de desempenho': 'Performance analyst', 'Auxiliar técnico(a)': 'Assistant coach', 'Preparador(a) físico(a)': 'Fitness coach', 'Coordenador(a) de base': 'Academy coordinator', 'Jogador(a)': 'Player', 'Estudante': 'Student', 'Outro': 'Other',
      'Construção': 'Build-up', 'Criação': 'Chance creation', 'Finalização': 'Finishing', 'Saída de bola': 'Playing out from the back', 'Pressão alta': 'High press', 'Bloco médio': 'Mid block', 'Bloco baixo': 'Low block', 'Contra-ataque': 'Counter-attack', 'Contrapressão': 'Counter-press', 'Escanteio': 'Corner', 'Escanteios': 'Corners', 'Falta': 'Free kick', 'Faltas': 'Free kicks', 'Arremesso lateral': 'Throw-in', 'Arremessos laterais': 'Throw-ins', 'Pênalti': 'Penalty',
      'Terceiro homem': 'Third man', 'Vantagem posicional': 'Positional advantage', 'Superioridade numérica': 'Numerical superiority', 'Amplitude': 'Width', 'Profundidade': 'Depth', 'Apoio': 'Support', 'Cobertura': 'Cover', 'Flutuação': 'Floating', 'Homem livre': 'Free man', 'Atração': 'Drawing in', 'Ruptura': 'Run in behind', 'Desmarque': 'Movement off the ball', 'Compactação': 'Compactness', 'Basculação': 'Shifting' }
  };
  B.t = function (v) { if (!v || LG === 'pt') return v; var d = VAL[LG]; return d[v] || d[String(v).charAt(0).toUpperCase() + String(v).slice(1)] || v; };

  function carregarPerfil() {
    if (!B.user) { B.perfil = null; return Promise.resolve(null); }
    return sb.from('perfis').select('*').eq('id', B.user.id).maybeSingle()
      .then(function (r) { B.perfil = r.data || null; return B.user; });
  }
  // Se a sessão demorar demais (rede ruim, aba antiga), a página segue sem travar em "Carregando…"
  B.ready = Promise.race([
    sb.auth.getSession().then(function (r) {
      B.user = r.data && r.data.session ? r.data.session.user : null;
      return carregarPerfil();
    }),
    new Promise(function (ok) { setTimeout(function () { ok(null); }, 9000); })
  ]).catch(function () { return null; });

  B.isAdmin = function () { return !!(B.perfil && B.perfil.papel === 'admin'); };
  B.nome = function () { return (B.perfil && B.perfil.nome) || (B.user && B.user.email) || ''; };

  // ---------- Medição (GA4) — só envia se a pessoa aceitou os cookies ----------
  B.ev = function (nome, dados) {
    try { if (window.__eojGA && window.gtag) window.gtag('event', nome, Object.assign({ area: 'biblioteca' }, dados || {})); } catch (e) {}
  };
  // ---------- Registro de uso (só de quem está logado; base do relatório mensal dos clubes) ----------
  // Uma vez por dia por área, e uma vez por sessão para o mesmo clipe/arquivo.
  B.uso = function (tipo, ref) {
    return B.ready.then(function () {
      if (!B.user) return;
      var chave = 'eoj-uso:' + B.user.id + ':' + tipo + ':' + (ref == null ? '' : ref), dia = new Date().toLocaleDateString('sv-SE'), store = /^acesso_/.test(tipo) ? localStorage : sessionStorage;
      try { if (store.getItem(chave) === dia) return; store.setItem(chave, dia); } catch (e) {}
      return sb.from('uso_eventos').insert({ tipo: tipo, ref: ref == null ? null : +ref }).then(function () {}, function () {});
    }).catch(function () {});
  };
  (function () { var p = location.pathname; if (/^\/hub(\/|$)/.test(p)) B.uso('acesso_hub'); else if (/^\/biblioteca(\/|$)/.test(p)) B.uso('acesso_biblioteca'); })();
  var _ultBusca = '', _tBusca = null;
  B.filtros = function (f, total) {
    var sig = JSON.stringify(f);
    if (sig === _ultBusca) return;
    clearTimeout(_tBusca);
    _tBusca = setTimeout(function () {
      _ultBusca = sig;
      var ativos = Object.keys(f).filter(function (k) { return k !== 'q' && f[k] && !/^(Todos|Todas)$/.test(f[k]); });
      if (f.q && f.q.trim().length >= 2) B.ev('search', { search_term: f.q.trim().slice(0, 100), resultados: total });
      if (ativos.length) B.ev('bib_filtro', { filtros: ativos.map(function (k) { return k + ':' + f[k]; }).join(' | ').slice(0, 100), resultados: total });
    }, 1500);
  };

  function ok(r) { if (r.error) throw r.error; return r.data; }
  B.msg = function (e) {
    var m = (e && (e.message || e.error_description)) || String(e || '');
    if (/Invalid login credentials/i.test(m)) return /^\/(hub|acesso)/.test(location.pathname) ? 'E-mail ou senha incorretos. Primeiro acesso depois da compra? Clique em “Criar conta grátis” e use o mesmo e-mail da compra.' : L('E-mail ou senha incorretos.');
    if (/already registered|already been registered|User already/i.test(m)) return L('Este e-mail já tem conta. Use "Entrar".');
    if (/Password should be at least|weak/i.test(m)) return L('A senha precisa ter pelo menos 6 caracteres.');
    if (/valid email|invalid format|Unable to validate email/i.test(m)) return L('Digite um e-mail válido.');
    if (/rate limit|too many/i.test(m)) return L('Muitas tentativas seguidas. Espere alguns minutos e tente de novo.');
    if (/Email not confirmed/i.test(m)) return L('Confirme seu e-mail pelo link que enviamos antes de entrar.');
    if (/Failed to fetch|NetworkError/i.test(m)) return L('Sem conexão. Verifique a internet e tente de novo.');
    return L('Não foi possível concluir agora. Tente de novo em instantes.');
  };

  // ---------- Conta ----------
  B.cadastrar = function (nome, email, senha, funcao) {
    return sb.auth.signUp({ email: email, password: senha, options: { data: { nome: nome, funcao: funcao }, emailRedirectTo: location.origin + B.u('/biblioteca/acervo') } })
      .then(ok).then(function (d) { B.ev('sign_up', { method: 'email', funcao: funcao || '' }); B.user = d.user && d.session ? d.user : null; return carregarPerfil().then(function () { return d; }); });
  };
  B.entrar = function (email, senha) {
    return sb.auth.signInWithPassword({ email: email, password: senha })
      .then(ok).then(function (d) { B.ev('login', { method: 'email' }); B.user = d.user; return carregarPerfil(); });
  };
  B.sair = function () { return sb.auth.signOut().then(function () { B.user = null; B.perfil = null; }); };
  B.esqueci = function (email) {
    return sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + B.u('/biblioteca/entrar') + '?modo=nova-senha' }).then(ok);
  };
  B.novaSenha = function (senha) { return sb.auth.updateUser({ password: senha }).then(ok); };

  // ---------- Clipes ----------
  B.clipes = function (todos) {
    var q = sb.from('clipes').select('*').order('criado_em', { ascending: false });
    if (!todos) q = q.eq('publicado', true);
    return q.then(ok);
  };
  // ---------- Sistemas táticos ----------
  B.sistemasEquipes = function () { return sb.from('sistemas_equipes').select('*').order('equipe').then(ok); };
  B.salvarSistema = function (r) {
    var d = { equipe: r.equipe, temporada: r.temporada || null, treinador: r.treinador || null, sem_bola: r.sem_bola || null, com_bola: r.com_bola || null, bloco: r.bloco || null, nota: r.nota || null, publicado: r.publicado !== false };
    return (r.id ? sb.from('sistemas_equipes').update(d).eq('id', r.id) : sb.from('sistemas_equipes').insert(d)).then(ok);
  };
  B.excluirSistema = function (id) { return sb.from('sistemas_equipes').delete().eq('id', id).then(ok); };
  B.normSistema = function (t) { var m = String(t || '').replace(/\s+/g, '').match(/^[1-6](?:[-–][1-6]){1,4}$/); return m ? m[0].replace(/–/g, '-') : ''; };
  B.sistemasDoTitulo = function (t) {
    var out = [], re = /(^|[^\d-])([1-6](?:-[1-6]){2,4})(?![\d-])/g, m;
    while ((m = re.exec(String(t || '')))) { var n = m[2].split('-').reduce(function (a, b) { return a + +b; }, 0); if (n === 10 && out.indexOf(m[2]) < 0) out.push(m[2]); }
    return out;
  };
  // pontos do desenho (campo em pé, ataque para cima), em % da largura/altura
  B.pontosSistema = function (sis) {
    var lin = String(sis || '').split('-').map(Number).filter(Boolean), pts = [{ x: 50, y: 91 }], n = lin.length;
    lin.forEach(function (q, i) { var y = n === 1 ? 50 : 74 - i * (56 / (n - 1)); for (var k = 0; k < q; k++) pts.push({ x: q === 1 ? 50 : 14 + k * (72 / (q - 1)), y: y }); });
    return pts;
  };
  B.clipe = function (id) { return sb.from('clipes').select('*').eq('id', id).maybeSingle().then(ok); };
  B.salvarClipe = function (c) {
    var id = c.id; var d = {}; for (var k in c) if (k !== 'id' && k !== 'criado_em') d[k] = c[k];
    return (id ? sb.from('clipes').update(d).eq('id', id) : sb.from('clipes').insert(d)).select().single().then(ok);
  };
  // ---------- Equipes e escudos ----------
  // Seleções: bandeira automática (flagcdn) quando não há escudo cadastrado. Aceita "Itália", "Seleção da Itália", "Itália Sub-20", "Itália (feminino)"...
  var PAISES = { 'brasil': 'br', 'argentina': 'ar', 'uruguai': 'uy', 'paraguai': 'py', 'chile': 'cl', 'colombia': 'co', 'peru': 'pe', 'equador': 'ec', 'bolivia': 'bo', 'venezuela': 've',
    'mexico': 'mx', 'estados unidos': 'us', 'eua': 'us', 'canada': 'ca', 'costa rica': 'cr', 'panama': 'pa', 'honduras': 'hn', 'jamaica': 'jm',
    'italia': 'it', 'espanha': 'es', 'franca': 'fr', 'alemanha': 'de', 'inglaterra': 'gb-eng', 'escocia': 'gb-sct', 'pais de gales': 'gb-wls', 'gales': 'gb-wls', 'irlanda do norte': 'gb-nir', 'irlanda': 'ie',
    'portugal': 'pt', 'holanda': 'nl', 'paises baixos': 'nl', 'belgica': 'be', 'croacia': 'hr', 'suica': 'ch', 'dinamarca': 'dk', 'suecia': 'se', 'noruega': 'no', 'finlandia': 'fi', 'islandia': 'is',
    'polonia': 'pl', 'austria': 'at', 'servia': 'rs', 'turquia': 'tr', 'grecia': 'gr', 'ucrania': 'ua', 'russia': 'ru', 'hungria': 'hu', 'republica tcheca': 'cz', 'tchequia': 'cz', 'eslovaquia': 'sk',
    'eslovenia': 'si', 'romenia': 'ro', 'albania': 'al', 'georgia': 'ge', 'bosnia': 'ba', 'macedonia do norte': 'mk', 'montenegro': 'me', 'bulgaria': 'bg',
    'marrocos': 'ma', 'senegal': 'sn', 'nigeria': 'ng', 'gana': 'gh', 'camaroes': 'cm', 'costa do marfim': 'ci', 'egito': 'eg', 'argelia': 'dz', 'tunisia': 'tn', 'africa do sul': 'za', 'mali': 'ml',
    'japao': 'jp', 'coreia do sul': 'kr', 'australia': 'au', 'arabia saudita': 'sa', 'ira': 'ir', 'catar': 'qa', 'china': 'cn', 'indonesia': 'id', 'nova zelandia': 'nz', 'uzbequistao': 'uz', 'iraque': 'iq', 'emirados arabes': 'ae' };
  B.bandeira = function (nome) {
    var n = semAcento(nome || '').replace(/\(.*?\)/g, ' ').replace(/^selecao (da |do |de |dos |das )?/, '').replace(/\b(sub|u)[- ]?\d+\b|\bfeminin[oa]\b|\bmasculin[oa]\b|\bolimpic[oa]\b/g, ' ').replace(/\s+/g, ' ').trim();
    var cod = PAISES[n];
    return cod ? 'https://flagcdn.com/w160/' + cod + '.png' : '';
  };
  B._fotos = {};
  B.jogadoresFotos = function () {
    return sb.from('jogadores').select('nome, foto').then(ok).then(function (rows) {
      var f = {}; rows.forEach(function (r) { if (r.foto) f[r.nome] = r.foto; }); B._fotos = f; return f;
    }).catch(function () { return B._fotos; });
  };
  B.fotoDe = function (nome) { return (nome && B._fotos[String(nome).trim()]) || ''; };
  B.estiloFoto = function (tam) { tam = tam || 20; return 'width: ' + tam + 'px; height: ' + tam + 'px; object-fit: cover; object-position: center top; border-radius: 50%; background: #E2E2E2; box-shadow: 0 0 0 1px rgba(0,0,0,.12); flex: 0 0 auto'; };
  B.salvarJogador = function (nome, foto) { return sb.from('jogadores').upsert({ nome: nome, foto: foto }, { onConflict: 'nome' }).then(ok).then(function () { if (foto) B._fotos[nome] = foto; else delete B._fotos[nome]; }); };
  B.enviarFotoJogador = function (nome, arquivo) {
    var ext = (String(arquivo.name || '').match(/\.(png|webp|jpe?g)$/i) || ['', 'jpg'])[1].toLowerCase();
    var slug = semAcento(nome).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'jogador';
    var caminho = 'jogadores/' + slug + '-' + Date.now() + '.' + ext;
    return sb.storage.from('escudos').upload(caminho, arquivo, { upsert: true, contentType: arquivo.type || undefined }).then(ok).then(function () {
      var url = sb.storage.from('escudos').getPublicUrl(caminho).data.publicUrl;
      return B.salvarJogador(nome, url).then(function () { return url; });
    });
  };
  B.equipes = function () {
    return Promise.all([sb.from('equipes').select('nome, escudo').then(ok), B.jogadoresFotos()]).then(function (rr) { var rows = rr[0];
      var m = {}; rows.forEach(function (r) { m[r.nome] = r.escudo || ''; });
      return typeof Proxy === 'function' ? new Proxy(m, { get: function (t, k) { return typeof k === 'string' ? (t[k] || B.bandeira(k)) : t[k]; } }) : m;
    });
  };
  // Um clipe pode ter mais de uma equipe: "Flamengo vs. Santos", "Elche/Hull City", "Brasil x Argentina"
  // "Barcelona 2" = "Barcelona": número no fim do nome da equipe é ignorado
  B.normEquipe = function (t) { return String(t || '').trim().replace(/\s+\d+$/, '').trim(); };
  B.times = function (eq) { return String(eq || '').split(/\s+vs\.?\s+|\s+x\s+|\s*\/\s*/i).map(B.normEquipe).filter(Boolean); };
  B.limparEquipe = function (eq) { return String(eq || '').replace(/([^\s\/])\s+\d+(?=\s+vs\.?\s|\s+x\s|\s*\/|\s*$)/gi, '$1').trim(); };
  B.ehPais = function (nome) { return !!B.bandeira(B.normEquipe(nome)); };
  B.estiloEscudo = function (eq, tam) { tam = tam || 16; var ts = B.times(eq), p = ts.length && B.ehPais(ts[0]);
    return p ? 'width: ' + Math.round(tam * 1.05) + 'px; height: ' + Math.round(tam * 0.7) + 'px; object-fit: cover; border-radius: 2px; box-shadow: 0 0 0 1px rgba(0,0,0,.15); flex: 0 0 auto'
             : 'width: ' + tam + 'px; height: ' + tam + 'px; object-fit: contain; flex: 0 0 auto'; };
  B.escudoDe = function (esc, eq) { var ts = B.times(eq); for (var i = 0; i < ts.length; i++) { var u = esc && esc[ts[i]]; if (u) return u; } return ''; };
  B.salvarEquipe = function (nome, escudo) { return sb.from('equipes').upsert({ nome: nome, escudo: escudo }, { onConflict: 'nome' }).then(ok); };
  B.enviarEscudo = function (nome, arquivo) {
    var ext = (String(arquivo.name || '').match(/\.(png|svg|webp|jpe?g)$/i) || ['', 'png'])[1].toLowerCase();
    var slug = semAcento(nome).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'equipe';
    var caminho = slug + '-' + Date.now() + '.' + ext;
    return sb.storage.from('escudos').upload(caminho, arquivo, { upsert: true, contentType: arquivo.type || undefined }).then(ok).then(function () {
      var url = sb.storage.from('escudos').getPublicUrl(caminho).data.publicUrl;
      return B.salvarEquipe(nome, url).then(function () { return url; });
    });
  };
  B.contas = function () { return sb.rpc('admin_contas').then(ok); };
  // ---------- Pedidos de vídeo e avisos ----------
  B.pedir = function (texto) { return sb.from('pedidos').insert({ texto: texto }).then(ok).then(function () { B.ev('bib_pedido'); }); };
  B.meusPedidos = function () { return B.user ? sb.from('pedidos').select('id,texto,status,clipe_id,criado_em').eq('usuario_id', B.user.id).eq('area', 'biblioteca').order('criado_em', { ascending: false }).then(ok) : Promise.resolve([]); };
  B.apagarPedido = function (id) { return sb.from('pedidos').delete().eq('id', id).then(ok); };
  B.pedidosAdmin = function () { return sb.rpc('admin_pedidos').then(ok); };
  B.arquivarPedido = function (id, st) { return sb.from('pedidos').update({ status: st || 'arquivado' }).eq('id', id).then(ok); };
  B.atenderPedidos = function (clipe, ids) { return ids && ids.length ? sb.rpc('atender_pedidos', { clipe: clipe, ids: ids }).then(ok) : Promise.resolve(0); };
  // Tutorial em vídeo numa janela por cima da página (fica fora da árvore re-renderizada)
  B.tutorial = function (src, poster, titulo) {
    var f = document.createElement('div');
    f.setAttribute('role', 'dialog'); f.setAttribute('aria-modal', 'true'); f.setAttribute('aria-label', titulo || 'Tutorial');
    f.style.cssText = 'position:fixed;inset:0;background:rgba(17,17,17,.88);z-index:70;display:flex;align-items:center;justify-content:center;padding:24px';
    f.innerHTML = '<div style="position:relative;width:100%;max-width:1100px"><button type="button" aria-label="Fechar" style="position:absolute;right:0;top:-52px;width:44px;height:44px;border:0;border-radius:8px;background:#FFFFFF;color:#111111;font-size:24px;cursor:pointer">×</button>' +
      '<video controls autoplay playsinline poster="' + poster + '" style="width:100%;display:block;border-radius:12px;background:#000"><source src="' + src + '" type="video/mp4"></video></div>';
    function fechar() { f.remove(); document.removeEventListener('keydown', tecla); }
    function tecla(e) { if (e.key === 'Escape') fechar(); }
    f.addEventListener('click', function (e) { if (e.target === f) fechar(); });
    f.querySelector('button').addEventListener('click', fechar);
    document.addEventListener('keydown', tecla); document.body.appendChild(f); f.querySelector('button').focus();
    B.ev('bib_tutorial');
  };
  // Barra fixa no pé das páginas da Biblioteca com o vídeo de apresentação (pode ser fechada; volta depois de 30 dias)
  (function () {
    var m = /^(?:\/(es|en))?\/biblioteca(\/[^\/?#]*)?/.exec(location.pathname); if (!m) return;
    if (/^\/(admin|editor|prancheta)/.test(m[2] || '')) return;
    try { var f0 = +localStorage.getItem('eojBibVideoFechado') || 0; if (Date.now() - f0 < 30 * 864e5) return; } catch (e) {}
    var LG = m[1] || 'pt', T = { pt: ['Vídeo · 1 min', 'Como funciona a Biblioteca EOJ', 'Filtrar, assistir, baixar, montar playlists, editar clipes, desenhar na prancheta e falar com a equipe.', 'Assistir', 'Fechar'],
      es: ['Video · 1 min', 'Cómo funciona la Biblioteca EOJ', 'Filtrar, ver, descargar, armar playlists, editar clips, dibujar en la pizarra y hablar con el equipo.', 'Ver', 'Cerrar'],
      en: ['Video · 1 min', 'How the EOJ Library works', 'Filter, watch, download, build playlists, edit clips, draw on the tactics board and chat with the team.', 'Watch', 'Close'] }[LG];
    var css = '#eoj-bv{position:fixed;left:16px;bottom:16px;z-index:45;max-width:520px;background:#111111;color:#FFFFFF;border-radius:14px;box-shadow:0 18px 40px rgba(0,0,0,.35);display:flex;align-items:center;gap:14px;padding:10px 14px 10px 10px;font-family:Montserrat,sans-serif;transform:translateY(160%);transition:transform .5s cubic-bezier(.2,.7,.2,1)}' +
      '#eoj-bv.on{transform:none}#eoj-bv .bv-img{position:relative;flex:0 0 auto;width:112px;aspect-ratio:16/9;border:0;padding:0;border-radius:9px;background:#000 url(/media/biblioteca.jpg) 50% 50%/cover;cursor:pointer}' +
      '#eoj-bv .bv-img span{position:absolute;left:50%;top:50%;width:30px;height:30px;margin:-15px 0 0 -15px;border-radius:50%;background:#A1C4E6;display:flex;align-items:center;justify-content:center}' +
      '#eoj-bv .bv-tx{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;gap:2px}#eoj-bv .bv-tag{font-size:11px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#A1C4E6}' +
      '#eoj-bv .bv-t{font-size:15px;font-weight:800;line-height:1.25}#eoj-bv .bv-d{font-size:13px;color:#CFCFCF;line-height:1.4}' +
      '#eoj-bv .bv-cta{flex:0 0 auto;font:inherit;background:#A1C4E6;color:#111111;border:0;font-size:14px;font-weight:700;padding:11px 16px;border-radius:8px;cursor:pointer}' +
      '#eoj-bv .bv-x{position:absolute;top:-10px;right:-10px;width:28px;height:28px;border-radius:50%;border:0;background:#FFFFFF;color:#111111;font-size:16px;cursor:pointer;box-shadow:0 4px 10px rgba(0,0,0,.25)}' +
      '@media (max-width:640px){#eoj-bv{left:10px;right:80px;bottom:12px;gap:10px}#eoj-bv .bv-img{width:72px}#eoj-bv .bv-d{display:none}#eoj-bv .bv-cta{padding:10px 12px;font-size:13px}}' +
      '@media (prefers-reduced-motion:reduce){#eoj-bv{transition:none}}';
    function montar() {
      var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
      var el = document.createElement('aside'); el.id = 'eoj-bv'; el.setAttribute('aria-label', T[1]);
      el.innerHTML = '<button type="button" class="bv-img" aria-label="' + T[3] + ': ' + T[1] + '"><span aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="#111111"><path d="M8 5v14l11-7z"></path></svg></span></button>' +
        '<span class="bv-tx"><span class="bv-tag">' + T[0] + '</span><span class="bv-t">' + T[1] + '</span><span class="bv-d">' + T[2] + '</span></span>' +
        '<button type="button" class="bv-cta">' + T[3] + '</button><button type="button" class="bv-x" aria-label="' + T[4] + '">×</button>';
      document.body.appendChild(el);
      function ver() { B.tutorial('/media/biblioteca.mp4?v=8', '/media/biblioteca.jpg', T[1]); B.ev('bib_video_barra'); }
      el.querySelector('.bv-img').onclick = ver; el.querySelector('.bv-cta').onclick = ver;
      el.querySelector('.bv-x').onclick = function () { el.classList.remove('on'); try { localStorage.setItem('eojBibVideoFechado', String(Date.now())); } catch (e) {} setTimeout(function () { el.remove(); }, 500); };
      function escolheu() { try { return !!localStorage.getItem('eoj-cookies'); } catch (e) { return true; } }
      function abrir() { if (!escolheu()) { setTimeout(abrir, 2000); return; } el.classList.add('on'); }
      setTimeout(abrir, 3000);
    }
    if (document.body) montar(); else document.addEventListener('DOMContentLoaded', montar);
  })();
  B.avisos = function () { return B.user ? sb.from('avisos').select('*').eq('usuario_id', B.user.id).order('criado_em', { ascending: false }).limit(30).then(ok) : Promise.resolve([]); };
  B.naoLidos = function () { return B.user ? sb.from('avisos').select('id', { count: 'exact', head: true }).eq('usuario_id', B.user.id).eq('lido', false).then(function (r) { return r.count || 0; }) : Promise.resolve(0); };
  B.lerAvisos = function () { return B.user ? sb.from('avisos').update({ lido: true }).eq('usuario_id', B.user.id).eq('lido', false).then(ok) : Promise.resolve(); };
  B.publicarClipes = function (ids) { return sb.from('clipes').update({ publicado: true }).in('id', ids).then(ok); };
  B.clubesAdmin = function () { return sb.from('clubes').select('id, nome').order('nome').then(ok); };
  B.inserirVarios = function (lista) { return sb.from('clipes').insert(lista).select('id').then(ok); };
  B.marcarNaoDuplicados = function (ids) { return sb.from('clipes').update({ dup_ok: true }).in('id', ids).then(ok); };
  B.excluirDuplicado = function (apagar, manter) { return sb.rpc('excluir_clipe_duplicado', { apagar: apagar, manter: manter }).then(ok); };
  B.excluirClipe = function (id) { return sb.from('clipes').delete().eq('id', id).then(ok); };

  // ---------- Favoritos ----------
  B.favIds = function () {
    if (!B.user) return Promise.resolve([]);
    return sb.from('favoritos').select('clipe').then(ok).then(function (rows) { return rows.map(function (r) { return r.clipe; }); });
  };
  B.favoritar = function (clipe, on) {
    return (on ? sb.from('favoritos').insert({ clipe: clipe }) : sb.from('favoritos').delete().eq('clipe', clipe).eq('usuario', B.user.id)).then(ok).then(function (d) { B.ev(on ? 'bib_salvar' : 'bib_remover_salvo', { clipe_id: clipe }); return d; });
  };

  // ---------- Playlists ----------
  B.playlists = function () {
    if (!B.user) return Promise.resolve([]);
    return sb.from('playlists').select('id, nome, criado_em, codigo, aula_id, playlist_clipes(clipe, ordem)').order('criado_em', { ascending: true }).then(ok);
  };
  B.novaPlaylist = function (nome) { return sb.from('playlists').insert({ nome: nome }).select().single().then(ok).then(function (d) { B.ev('bib_playlist_criar'); return d; }); };
  B.renomearPlaylist = function (id, nome) { return sb.from('playlists').update({ nome: nome }).eq('id', id).then(ok); };
  B.excluirPlaylist = function (id) { return sb.from('playlists').delete().eq('id', id).then(ok); };
  B.adicionar = function (playlist, clipe) {
    return sb.from('playlist_clipes').upsert({ playlist: playlist, clipe: clipe, ordem: Date.now() % 2147483647 }, { onConflict: 'playlist,clipe', ignoreDuplicates: true }).then(ok).then(function (d) { B.ev('bib_playlist_adicionar', { clipe_id: clipe }); return d; });
  };
  // Compartilhar por link: código aleatório (sem ele, a playlist é privada)
  function novoCodigo() {
    var b = new Uint8Array(9); (window.crypto || window.msCrypto).getRandomValues(b);
    return btoa(String.fromCharCode.apply(null, b)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  B.compartilhar = function (id, on) {
    var cod = on ? novoCodigo() : null;
    return sb.from('playlists').update({ codigo: cod }).eq('id', id).then(ok).then(function () { B.ev(on ? 'bib_playlist_compartilhar' : 'bib_playlist_privar'); return cod; });
  };
  B.linkPlaylist = function (cod) { return location.origin + B.u('/biblioteca/playlist') + '?c=' + encodeURIComponent(cod); };
  // Aulas do EOJHub para ligar uma playlist ("Vídeos desta aula"): só o admin usa
  B.aulasHub = function () {
    return sb.from('aulas').select('id, titulo, ordem, modulos(titulo, ordem, curso_id, cursos(titulo))').limit(5000).then(ok).then(function (rows) {
      return rows.map(function (a) { var m = a.modulos || {}, c = m.cursos || {}; return { id: a.id, nome: (c.titulo || 'Curso') + ' · ' + (m.titulo && m.titulo !== c.titulo ? m.titulo + ' · ' : '') + a.titulo, k: [c.titulo || '', m.ordem || 0, a.ordem || 0] }; })
        .sort(function (x, y) { return x.k[0].localeCompare(y.k[0], 'pt') || x.k[1] - y.k[1] || x.k[2] - y.k[2]; });
    });
  };
  B.ligarPlaylistAula = function (pl, aula) { return sb.rpc('ligar_playlist_aula', { p: pl, a: aula || null }).then(ok); };
  B.playlistPublica = function (cod) { return sb.rpc('playlist_compartilhada', { cod: cod }).then(ok); };
  B.copiarTexto = function (t) { return navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject(new Error('clip')); };
  B.remover = function (playlist, clipe) { return sb.from('playlist_clipes').delete().eq('playlist', playlist).eq('clipe', clipe).then(ok); };

  // ---------- Vimeo ----------
  B.lerVimeo = function (txt) {
    txt = String(txt || '').trim();
    var m = txt.match(/(?:vimeo\.com\/(?:video\/)?|player\.vimeo\.com\/video\/)(\d+)(?:\/([0-9a-f]{6,}))?/i);
    if (!m) m = txt.match(/^(\d{5,})(?:\/([0-9a-f]{6,}))?$/i);
    if (!m) return null;
    var h = m[2] || ((txt.match(/[?&]h=([0-9a-f]+)/i) || [])[1]) || '';
    return { id: m[1], hash: h };
  };
  B.oembed = function (id, hash) {
    var u = 'https://vimeo.com/' + id + (hash ? '/' + hash : '');
    return fetch('https://vimeo.com/api/oembed.json?width=1280&url=' + encodeURIComponent(u)).then(function (r) {
      if (!r.ok) throw new Error('vimeo ' + r.status); return r.json();
    });
  };
  B.player = function (c) {
    return 'https://player.vimeo.com/video/' + c.vimeo_id + '?' + (c.vimeo_hash ? 'h=' + c.vimeo_hash + '&' : '') + 'title=0&byline=0&portrait=0&dnt=1';
  };
  // ---------- Função segura no Supabase (pasta do Vimeo e download) ----------
  B.funcao = function (corpo) {
    return sb.functions.invoke('vimeo', { body: corpo }).then(function (r) {
      if (r.error) {
        var ctx = r.error.context;
        return (ctx && ctx.json ? ctx.json() : Promise.resolve({})).then(function (d) { var e = new Error((d && d.erro) || 'falha'); e.codigo = d && d.erro; throw e; });
      }
      return r.data;
    });
  };
  B.videosDaPasta = function (pasta) { return B.funcao({ acao: 'pasta', pasta: pasta }).then(function (d) { return d.videos || []; }); };
  B.auditarVimeo = function (pastaBib) { return B.funcao({ acao: 'auditar', pastaBiblioteca: pastaBib }); };
  B.protegerVimeo = function (ids) { return B.funcao({ acao: 'proteger', ids: ids }); };
  // Baixa vários clipes em sequência (cada arquivo num iframe escondido, para não sair da página)
  B.baixarVarios = function (ids, progresso) {
    var feitos = 0, falhas = 0, i = 0;
    return new Promise(function (fim) {
      function proximo() {
        if (i >= ids.length) { B.ev('bib_download_playlist', { quantidade: feitos, falhas: falhas }); return fim({ feitos: feitos, falhas: falhas }); }
        var id = ids[i++];
        B.funcao({ acao: 'baixar', id: id }).then(function (d) {
          var f = document.createElement('iframe'); f.style.display = 'none'; f.src = d.link; document.body.appendChild(f);
          setTimeout(function () { f.remove(); }, 120000);
          feitos++;
        }).catch(function () { falhas++; }).then(function () { if (progresso) progresso(feitos + falhas, ids.length); setTimeout(proximo, 1500); });
      }
      proximo();
    });
  };
  B.linkDownload = function (id, qualidade) { return B.funcao({ acao: 'baixar', id: id, qualidade: qualidade || 720 }).then(function (d) { B.ev('bib_download', { clipe_id: id, qualidade: d.altura }); return d; }); };

  // Lê o nome do arquivo: início com sistema (4-3-3) = Sistemas táticos; com posição = Tática individual.
  var POS = ['goleiro', 'zagueiro', 'lateral', 'ala', 'volante', 'meia', 'meio-campista', 'ponta', 'extremo', 'atacante', 'centroavante', 'segundo atacante'];
  var PLURAL = { goleiros: 'goleiro', zagueiros: 'zagueiro', laterais: 'lateral', alas: 'ala', volantes: 'volante', meias: 'meia', 'meio-campistas': 'meio-campista', pontas: 'ponta', extremos: 'extremo', atacantes: 'atacante', centroavantes: 'centroavante' };
  function semAcento(s) { return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); }
  B.semAcento = function (t) { return semAcento(String(t || '')); };
  B.lerNome = function (nome, jogadores) {
    var base = String(nome || '').replace(/\.(mp4|mov|m4v|avi|mkv)$/i, '');
    var partes = base.split('_').map(function (x) { return x.replace(/\s+/g, ' ').trim(); }).filter(Boolean);
    var titulo = partes.join(' - ');
    var n = semAcento(titulo), c = { titulo: titulo, tipo: 'Clipe separado' };
    var w0 = semAcento(partes[0] || '').split(/[\s-]/)[0];
    if (PLURAL[w0]) n = PLURAL[w0] + n.slice(w0.length);
    if (/^\d(\s*[-.]\s*\d){2,3}\b/.test(n)) c.subtema = 'Sistemas táticos';
    else {
      var p = POS.slice().sort(function (a, b) { return b.length - a.length; }).find(function (x) { return n === x || n.indexOf(x + ' ') === 0 || n.indexOf(x + '-') === 0 || n.indexOf(x + ':') === 0; });
      if (p) { c.subtema = 'Tática individual'; c.posicao = p.charAt(0).toUpperCase() + p.slice(1); }
    }
    function tem(re) { return re.test(n); }
    if (tem(/\b(org(\.|anizacao)?\s*ofensiva)\b/)) c.momento = 'Org. ofensiva';
    else if (tem(/\b(org(\.|anizacao)?\s*defensiva)\b/)) c.momento = 'Org. defensiva';
    else if (tem(/\btransicao\s*ofensiva\b/)) c.momento = 'Transição ofensiva';
    else if (tem(/\btransicao\s*defensiva\b/)) c.momento = 'Transição defensiva';
    else if (tem(/\b(bolas? paradas?|escanteio|tiro livre)\b/)) c.momento = 'Bolas paradas';
    // Fase (e momento, se ainda vazio) pelas palavras do nome
    var lado = tem(/\b(defensiv[oa]s?|de defesa)\b/) ? ' defensivo' : tem(/\b(ofensiv[oa]s?|de ataque)\b/) ? ' ofensivo' : '';
    var BP = [[/\b(arremessos? (lateral|laterais)|(lateral|laterais) cobrad[oa]s?)\b/, 'Arremesso lateral'], [/\bescanteios?\b/, 'Escanteio'], [/\bfaltas? (frontal|frontais)\b/, 'Falta frontal'], [/\bfaltas? (lateral|laterais)\b/, 'Falta lateral'], [/\b(tiros? livres?|faltas? (ofensivas?|defensivas?|cobradas?|diretas?|indiretas?))\b/, 'Falta']];
    var bp = BP.find(function (x) { return x[0].test(n); });
    if (bp) { c.fase = bp[1] + (/^Falta/.test(bp[1]) ? lado.replace(/o$/, 'a') : lado); c.momento = 'Bolas paradas'; if (!c.subtema) c.subtema = 'Bolas paradas'; }
    else {
      var OF = [[/\bsaida de bola\b/, 'Saída de bola'], [/\bconstru(cao|coes)\b/, 'Construção'], [/\bfinaliza(cao|coes)\b/, 'Finalização']];
      var DF = [[/\bbloco alto\b/, 'Bloco alto'], [/\bbloco medio\b/, 'Bloco médio'], [/\bbloco baixo\b/, 'Bloco baixo']];
      var of = OF.find(function (x) { return x[0].test(n); }), df = DF.find(function (x) { return x[0].test(n); });
      if (of) { c.fase = of[1]; if (!c.momento) c.momento = 'Org. ofensiva'; }
      else if (df && tem(/\bcontra (o |um )?bloco\b/)) { if (!c.momento) c.momento = 'Org. ofensiva'; }
      else if (df) { c.fase = df[1]; if (!c.momento) c.momento = 'Org. defensiva'; }
    }
    if (tem(/\bcamera\s*tatica\b/)) c.camera = 'Câmera tática';
    else if (tem(/\b(camera\s*(da\s*)?tv|tv)\b/)) c.camera = 'Câmera da TV';
    if (tem(/\bpositivo\b/)) c.resultado = 'Positivo'; else if (tem(/\bnegativo\b/)) c.resultado = 'Negativo';
    if (tem(/\bcompilado\b/)) c.tipo = 'Compilado';
    if (tem(/\bfeminino\b/)) c.genero = 'Feminino'; else c.genero = 'Masculino';
    if (partes.length >= 3) {
      var ult = partes[partes.length - 1];
      if (!/^\d/.test(ult) && !/^(tv|camera.*|positivo|negativo|compilado|clipe separado|feminino|masculino|org\.?\s.*|organizacao.*|transicao.*|bolas? paradas?)$/.test(semAcento(ult))) {
        // "jogador Yamal" ou um jogador já cadastrado vai para o campo Jogador; o resto é Equipe
        var mj = ult.match(/^(jogador|jog\.?|player)\s*:?\s+(.+)$/i), conhecido = (jogadores || []).find(function (j) { return semAcento(j) === semAcento(ult); });
        if (mj) c.jogador = mj[2].trim(); else if (conhecido) c.jogador = conhecido; else c.equipe = B.limparEquipe(ult);
        titulo = partes.slice(0, -1).join(' - ');
      }
    }
    c.titulo = B.limparTitulo(titulo);
    return c;
  };

  // Tira do título as palavras que já viraram filtro (momento, câmera, resultado, compilado, gênero)
  var FRASES = [['org', 'ofensiva'], ['org', 'defensiva'], ['organizacao', 'ofensiva'], ['organizacao', 'defensiva'],
    ['transicao', 'ofensiva'], ['transicao', 'defensiva'], ['camera', 'tatica'], ['camera', 'da', 'tv'], ['camera', 'tv'], ['tv'],
    ['positivo'], ['negativo'], ['compilado'], ['clipe', 'separado'], ['feminino'], ['masculino']];
  B.limparTitulo = function (t) {
    var w = String(t || '').split(/\s+/).filter(Boolean), n = w.map(function (x) { return semAcento(x).replace(/[.,;:()]/g, ''); }), out = [];
    for (var i = 0; i < w.length;) {
      var f = FRASES.find(function (p) { return p.every(function (x, j) { return n[i + j] === x; }); });
      if (f) { i += f.length; continue; }
      out.push(w[i]); i++;
    }
    var s = (' ' + out.join(' ') + ' ').replace(/(\s+[-–|])+\s+/g, ' - ').replace(/^\s*-\s+|\s+-\s*$/g, '').trim();
    if (!s) return String(t || '').trim();
    return s.charAt(0).toUpperCase() + s.slice(1);
  };

  // ---------- Player do clipe ----------
  // Fica fora da área que a página redesenha (assim o vídeo não recomeça ao salvar/favoritar)
  // e, ao terminar, cobre a "tela de fim" do Vimeo com sugestões só da Biblioteca.
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (ch) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]; }); }
  B.montarPlayer = function (c, rel) {
    var velho = document.getElementById('eoj-player'); if (velho) velho.remove();
    var host = document.createElement('div');
    host.id = 'eoj-player';
    host.style.cssText = 'position:absolute;z-index:5;background:#000;border-radius:12px;overflow:hidden;display:none';
    host.innerHTML = '<iframe src="' + esc(B.player(c)) + '" title="' + esc(c.titulo) + '" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0"></iframe>' +
      '<div class="eoj-fim" style="position:absolute;inset:0;background:#111111;color:#FFFFFF;display:none;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:20px;text-align:center;overflow:auto"></div>';
    document.body.appendChild(host);
    host.addEventListener('click', function (ev) { var a = ev.target.closest && ev.target.closest('.eoj-fim a[href]'); if (a) B.ev('bib_fim_clique', { destino: a.getAttribute('href') }); });
    var fim = host.querySelector('.eoj-fim'), iframe = host.querySelector('iframe'), player = null, tocou = false;
    var lista = (rel || []).slice(0, 3);
    fim.innerHTML = '<p style="margin:0;color:#A1C4E6;font-weight:600;font-size:13px;letter-spacing:0.12em;text-transform:uppercase">' + L('Continue na Biblioteca EOJ') + '</p>' +
      (lista.length ? '<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:14px;max-width:820px;width:100%">' + lista.map(function (r) {
        return '<a href="' + B.u('/biblioteca/clipe') + '?id=' + r.id + '" style="flex:1 1 200px;max-width:260px;color:#FFFFFF;text-decoration:none;display:flex;flex-direction:column;gap:8px;text-align:left">' +
          '<span style="display:block;aspect-ratio:16/10;background:#1C1C1C;border-radius:8px;overflow:hidden">' + (r.thumb ? '<img src="' + esc(r.thumb) + '" alt="" style="width:100%;height:100%;object-fit:cover">' : '') + '</span>' +
          '<span style="font-size:14px;font-weight:600;line-height:1.35">' + esc(r.titulo) + '</span></a>';
      }).join('') + '</div>' : '') +
      '<div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center">' +
      '<button type="button" class="eoj-denovo" style="font:inherit;font-size:15px;font-weight:700;background:#A1C4E6;color:#111111;border:0;border-radius:8px;padding:12px 18px;cursor:pointer">' + L('Assistir de novo') + '</button>' +
      '<a href="' + B.u('/biblioteca/acervo') + '" style="font:inherit;font-size:15px;font-weight:600;color:#FFFFFF;border:1.5px solid #4A4A4A;border-radius:8px;padding:11px 18px;text-decoration:none">' + L('Ver o acervo') + '</a></div>';
    function ligar() {
      if (!window.Vimeo || !window.Vimeo.Player) return;
      player = new window.Vimeo.Player(iframe);
      var info = { clipe_id: c.id, titulo: String(c.titulo || '').slice(0, 100) };
      player.on('ended', function () { fim.style.display = 'flex'; B.ev('bib_clipe_completo', info); });
      player.on('play', function () { fim.style.display = 'none'; if (!tocou) { tocou = true; B.ev('bib_play', info); } });
    }
    // "Assistir de novo": recarrega o player do início (mais confiável que voltar o tempo depois do fim)
    fim.querySelector('.eoj-denovo').addEventListener('click', function () {
      fim.style.display = 'none'; B.ev('bib_assistir_de_novo', { clipe_id: c.id });
      var novo = iframe.cloneNode(false);
      novo.src = B.player(c) + '&autoplay=1';
      iframe.replaceWith(novo); iframe = novo; player = null;
      novo.addEventListener('load', ligar, { once: true });
    });
    if (window.Vimeo && window.Vimeo.Player) ligar();
    else {
      var s = document.createElement('script'); s.src = 'https://player.vimeo.com/api/player.js'; s.onload = ligar; document.head.appendChild(s);
    }
    function posicionar() {
      var slot = document.querySelector('[data-player-slot]');
      if (!slot || !slot.offsetParent) { host.style.display = 'none'; return; }
      var r = slot.getBoundingClientRect();
      host.style.display = 'block'; host.style.fontFamily = getComputedStyle(slot).fontFamily;
      host.style.top = (r.top + window.scrollY) + 'px'; host.style.left = (r.left + window.scrollX) + 'px';
      host.style.width = r.width + 'px'; host.style.height = r.height + 'px';
    }
    window.addEventListener('resize', posicionar);
    if (window.ResizeObserver) new ResizeObserver(posicionar).observe(document.body);
    posicionar();
    function ir(seg) {
      fim.style.display = 'none';
      var slot = document.querySelector('[data-player-slot]');
      if (slot && slot.getBoundingClientRect().top < 0) slot.scrollIntoView({ behavior: 'smooth', block: 'center' });
      if (player) player.setCurrentTime(seg).then(function () { return player.play(); }).catch(function () {});
    }
    return { posicionar: posicionar, ir: ir };
  };

  B.dur = function (s) { s = Math.round(+s || 0); return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); };
  B.param = function (k) { return new URLSearchParams(location.search).get(k); };

  // ---------- Janela de login/cadastro (usada no acervo e na página do clipe) ----------
  // estado no componente: gate ('cadastro' | 'entrar' | 'esqueci' | null), gerr, gmsg, gbusy
  B.gate = function (self, depois) {
    var st = self.state;
    var f = self._gf || (self._gf = { nome: '', email: '', senha: '', funcao: 'Treinador(a)' });
    function ir(m) { return function () { self.setState({ gate: m, gerr: '', gmsg: '' }); }; }
    return {
      gateOpen: !!st.gate, gateCad: st.gate === 'cadastro', gateEnt: st.gate === 'entrar', gateEsq: st.gate === 'esqueci',
      gateTitle: st.gate === 'entrar' ? L('Entre na sua conta') : st.gate === 'esqueci' ? L('Recuperar a senha') : (st.gateTitle || L('Crie sua conta grátis')),
      gateErr: st.gerr || '', gateMsg: st.gmsg || '',
      gateBtn: st.gbusy ? L('Aguarde…') : st.gate === 'entrar' ? L('Entrar') : st.gate === 'esqueci' ? L('Enviar link') : L('Criar conta'),
      gf: f,
      gset: function (ev) { f[ev.target.name] = ev.target.value; },
      gateClose: function () { self.setState({ gate: null, gerr: '', gmsg: '' }); },
      gateToEnt: ir('entrar'), gateToCad: ir('cadastro'), gateToEsq: ir('esqueci'),
      gateSubmit: function () {
        if (st.gbusy) return;
        var em = f.email.trim(), modo = st.gate;
        if (modo === 'cadastro' && f.nome.trim().length < 2) return self.setState({ gerr: L('Digite seu nome.') });
        if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)) return self.setState({ gerr: L('Digite um e-mail válido.') });
        if (modo !== 'esqueci' && f.senha.length < 6) return self.setState({ gerr: L('A senha precisa ter pelo menos 6 caracteres.') });
        self.setState({ gbusy: true, gerr: '', gmsg: '' });
        var p = modo === 'entrar' ? B.entrar(em, f.senha) : modo === 'esqueci' ? B.esqueci(em) : B.cadastrar(f.nome.trim(), em, f.senha, f.funcao);
        p.then(function (d) {
          if (modo === 'esqueci') return self.setState({ gbusy: false, gmsg: L('Se houver uma conta com esse e-mail, enviamos um link para criar uma nova senha.') });
          if (!B.user) return self.setState({ gbusy: false, gmsg: L('Conta criada! Confirme seu e-mail pelo link que enviamos e depois entre.') });
          f.senha = '';
          self.setState({ gbusy: false, gate: null });
          if (depois) depois(modo);
        }).catch(function (e) { self.setState({ gbusy: false, gerr: B.msg(e) }); });
      }
    };
  };
})();
// ---------- Carrossel de depoimentos ----------
(function () {
  function car() { return document.querySelector('[data-dep-car]'); }
  function passo(t) { return t.children[0] ? t.children[0].offsetWidth + 16 : t.clientWidth; }
  function idx(c) { var t = c.querySelector('[data-dep-trilho]'); return Math.round(t.scrollLeft / Math.max(1, passo(t))); }
  function ir(c, i) { var t = c.querySelector('[data-dep-trilho]'), n = t.children.length; i = (i + n) % n; t.scrollTo({ left: i * passo(t), behavior: 'smooth' }); }
  function dots(c) { var i = idx(c); c.querySelectorAll('[data-dep-ir]').forEach(function (d, k) { d.style.background = k === i ? '#111111' : '#CCCCCC'; d.setAttribute('aria-current', k === i ? 'true' : 'false'); }); }
  document.addEventListener('click', function (e) {
    var m = e.target.closest && e.target.closest('[data-dep-mais]');
    if (m) { var sl = m.closest('[data-dep-slide]'), ab = !sl.classList.contains('aberto'); sl.classList.toggle('aberto', ab); m.textContent = ab ? 'Ler menos' : 'Ler mais'; m.setAttribute('aria-expanded', ab ? 'true' : 'false'); var cc = sl.closest('[data-dep-car]'); if (cc) cc._pausa = ab ? Date.now() + 600000 : Date.now() + 8000; return; }
    var b = e.target.closest && e.target.closest('[data-dep-nav],[data-dep-ir]'); if (!b) return; var c = b.closest('[data-dep-car]'); if (!c) return;
    c._pausa = Date.now() + 15000;
    if (b.hasAttribute('data-dep-nav')) ir(c, idx(c) + Number(b.getAttribute('data-dep-nav'))); else ir(c, Number(b.getAttribute('data-dep-ir')));
  });
  document.addEventListener('scroll', function (e) { var t = e.target; if (t && t.hasAttribute && t.hasAttribute('data-dep-trilho')) dots(t.closest('[data-dep-car]')); }, true);
  document.addEventListener('mouseover', function (e) { var c = e.target.closest && e.target.closest('[data-dep-car]'); if (c) c._pausa = Date.now() + 4000; });
  function medir() { document.querySelectorAll('[data-dep-slide]:not(.aberto)').forEach(function (sl) { var t = sl.querySelector('[data-dep-txt]'); if (t) sl.classList.toggle('curto', t.scrollHeight <= t.clientHeight + 2); }); }
  var nM = 0, ivM = setInterval(function () { medir(); if (++nM > 20) clearInterval(ivM); }, 500); window.addEventListener('resize', medir);
  var calmo = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!calmo) setInterval(function () { var c = car(); if (!c || document.hidden || (c._pausa && c._pausa > Date.now())) return; ir(c, idx(c) + 1); }, 9000);
})();
