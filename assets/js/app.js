/* =========================================================================
   Bridging Legislation and Execution — application logic (part 1 of 3)
   Vanilla JS. No dependencies. Data in data.js (embedded above).
   ========================================================================= */
(function () {
  'use strict';

  /* ----------------------------- UI strings ---------------------------- */
  var S = {
    navOverview: T('Overview', 'Visão geral'),
    navMatrix: T('Gap Matrix', 'Matriz de lacunas'),
    navRoadmap: T('Roadmap', 'Roteiro'),
    brandSub: T('Mozambique · Data protection', 'Moçambique · Proteção de dados'),
    langGroup: T('Interface language', 'Idioma da interface'),
    skip: T('Skip to main content', 'Saltar para o conteúdo principal'),

    /* overview */
    ovKicker: T('Design Science Research artefact · MSc dissertation 2026', 'Artefacto de Design Science Research · Dissertação de mestrado 2026'),
    ovTitle: T('Bridging Legislation and Execution', 'Entre a Lei e a Execução'),
    ovSubtitle: T('Normative Gap Matrix and Maturity-Aligned Implementation Roadmap', 'Matriz de lacunas normativas e roteiro de implementação alinhado à maturidade'),
    ovFraming: T('Mozambique now has a cybersecurity and cybercrime legal architecture in Law 13/2026 and Law 14/2026, and a draft Personal Data Protection Law circulated on 20 November 2025. The instruments set obligations faster than most public and private entities can absorb them: no supervisory authority is yet designated, no breach clock is running, and no entity has a documented route from a legal duty to an operational control. This prototype makes the distance between the two visible and closeable. It codes the divergences between Mozambican provisions and global benchmarks by severity, then sequences a control catalogue against the maturity tier an entity can actually sustain — so that a ministry with two IT staff and a mobile money operator with a compliance department each get a plan they can execute, not the same plan written for nobody.', 'Moçambique dispõe agora de uma arquitetura legal de cibersegurança e cibercriminalidade na Lei 13/2026 e na Lei 14/2026, e de um projeto de Lei de Proteção de Dados Pessoais circulado a 20 de novembro de 2025. Estes instrumentos criam obrigações a um ritmo que a maioria das entidades públicas e privadas não consegue absorver: ainda não foi designada autoridade de controlo, não existe prazo de notificação em vigor e nenhuma entidade dispõe de um percurso documentado entre o dever legal e o controlo operacional. Este protótipo torna visível e redutível essa distância. Codifica as divergências entre as disposições moçambicanas e os referenciais internacionais por gravidade e sequencia um catálogo de controlos em função do nível de maturidade que a entidade consegue efetivamente sustentar — para que um ministério com dois técnicos de informática e um operador de dinheiro móvel com departamento de conformidade recebam cada um um plano executável, e não o mesmo plano escrito para ninguém.'),
    mGaps: T('Normative gaps identified', 'Lacunas normativas identificadas'),
    mHigh: T('High severity', 'Gravidade alta'),
    mControls: T('Controls in catalogue', 'Controlos no catálogo'),
    mTiers: T('Maturity tiers', 'Níveis de maturidade'),
    sevTitle: T('Severity distribution', 'Distribuição por gravidade'),
    sevNote: T('Computed from the embedded gap records.', 'Calculada a partir dos registos de lacunas incorporados.'),
    howTitle: T('How to use this tool', 'Como utilizar esta ferramenta'),
    how1t: T('Read the matrix', 'Ler a matriz'),
    how1b: T('Search and filter the twelve normative gaps by severity, divergence type and legal instrument. Open any row to see the full record and the controls that close it.', 'Pesquise e filtre as doze lacunas normativas por gravidade, tipo de divergência e instrumento legal. Abra qualquer linha para ver o registo completo e os controlos que a encerram.'),
    how2t: T('Place your entity', 'Posicionar a entidade'),
    how2b: T('Answer five questions on personnel, budget, process, tooling and governance, or pick your tier directly. The tier decides which controls apply to you.', 'Responda a cinco questões sobre pessoal, orçamento, processos, ferramentas e governação, ou escolha o nível diretamente. O nível determina os controlos aplicáveis.'),
    how3t: T('Run the roadmap', 'Executar o roteiro'),
    how3b: T('Get a dependency-ordered plan with a visible priority score for each control. Tick items as you implement them; progress is saved in this browser and can be printed or exported.', 'Obtenha um plano ordenado por dependências, com uma pontuação de prioridade visível para cada controlo. Assinale os itens à medida que os implementa; o progresso é guardado neste navegador e pode ser impresso ou exportado.'),
    provTitle: T('Provenance', 'Proveniência'),
    provBody: T('This tool is the design artefact of the MSc dissertation “Bridging Legislation and Execution: A Comparative Framework for Harmonising Mozambican New Legal Cybersecurity Ecosystem with Global Privacy Standards”, University of Liverpool, 2026. The gap analysis derives from the comparative legal analysis in Chapter 4; the control catalogue and maturity model derive from the framework developed in Chapter 5. The data reflects the legal position as at July 2026.', 'Esta ferramenta é o artefacto de design da dissertação de mestrado «Bridging Legislation and Execution: A Comparative Framework for Harmonising Mozambican New Legal Cybersecurity Ecosystem with Global Privacy Standards», Universidade de Liverpool, 2026. A análise de lacunas deriva da análise jurídica comparada do Capítulo 4; o catálogo de controlos e o modelo de maturidade derivam do quadro desenvolvido no Capítulo 5. Os dados refletem a posição jurídica em julho de 2026.'),

    /* matrix */
    mxTitle: T('Normative gap matrix', 'Matriz de lacunas normativas'),
    mxLead: T('Twelve divergences between the Mozambican instruments and global privacy benchmarks, each coded by divergence type and severity, with the control implication that follows from it. Select any row for the full record.', 'Doze divergências entre os instrumentos moçambicanos e os referenciais internacionais de privacidade, cada uma codificada por tipo de divergência e gravidade, com a implicação de controlo correspondente. Selecione qualquer linha para o registo completo.'),
    searchLabel: T('Search provision, benchmark or gap ID', 'Pesquisar disposição, referencial ou ID da lacuna'),
    searchPlaceholder: T('e.g. breach, 72-hour, transfer, G-04', 'ex.: violação, 72 horas, transferência, G-04'),
    fSeverity: T('Severity', 'Gravidade'),
    fType: T('Divergence type', 'Tipo de divergência'),
    fInst: T('Legal instrument', 'Instrumento legal'),
    sortLabel: T('Sort by', 'Ordenar por'),
    sortSev: T('Severity, then gap ID', 'Gravidade e depois ID'),
    sortId: T('Gap ID', 'ID da lacuna'),
    sortType: T('Divergence type', 'Tipo de divergência'),
    resetFilters: T('Reset filters', 'Limpar filtros'),
    showing: T('Showing', 'A apresentar'),
    ofGaps: T('of', 'de'),
    gapsWord: T('gaps', 'lacunas'),
    thGap: T('Gap ID', 'ID'),
    thMoz: T('Mozambican provision', 'Disposição moçambicana'),
    thBench: T('Benchmark provision', 'Disposição de referência'),
    thType: T('Divergence', 'Divergência'),
    thSev: T('Severity', 'Gravidade'),
    thImpl: T('Control implication', 'Implicação de controlo'),
    noResults: T('No gap matches the current filters.', 'Nenhuma lacuna corresponde aos filtros atuais.'),
    noResultsHint: T('Widen the search, clear a filter, or reset the panel.', 'Amplie a pesquisa, remova um filtro ou reponha o painel.'),
    openRecord: T('Open the full record for', 'Abrir o registo completo de'),
    filteredSplit: T('Severity split of the filtered set', 'Repartição por gravidade do conjunto filtrado'),

    /* drawer */
    dTitle: T('Gap record', 'Registo da lacuna'),
    dMoz: T('Mozambican provision', 'Disposição moçambicana'),
    dBench: T('Benchmark provision', 'Disposição de referência'),
    dType: T('Divergence type', 'Tipo de divergência'),
    dSev: T('Severity', 'Gravidade'),
    dInst: T('Legal instrument', 'Instrumento legal'),
    dImpl: T('Technical control implication', 'Implicação de controlo técnico'),
    dControls: T('Controls that remediate this gap', 'Controlos que remediam esta lacuna'),
    dCost: T('Cost band', 'Faixa de custo'),
    dNoControls: T('No catalogue control remediates this gap directly; it is a legislative rather than an organisational gap.', 'Nenhum controlo do catálogo remedia diretamente esta lacuna; trata-se de uma lacuna legislativa e não organizacional.'),
    addRoadmap: T('Add to my roadmap', 'Adicionar ao meu roteiro'),
    added: T('Added. The roadmap now flags controls that close this gap.', 'Adicionado. O roteiro assinala agora os controlos que encerram esta lacuna.'),
    close: T('Close', 'Fechar'),
    tierWord: T('Minimum tier', 'Nível mínimo'),
    effortWord: T('Effort', 'Esforço'),
    pd: T('person-days', 'dias-pessoa'),

    /* roadmap */
    rmTitle: T('Implementation roadmap', 'Roteiro de implementação'),
    rmLead: T('Three steps: establish your maturity tier, describe the entity, then generate a sequenced plan. Everything below is computed from the embedded catalogue — no step is decorative.', 'Três passos: determine o seu nível de maturidade, descreva a entidade e gere um plano sequenciado. Tudo o que se segue é calculado a partir do catálogo incorporado — nenhum passo é decorativo.'),
    step1: T('Step 1 — Establish your maturity tier', 'Passo 1 — Determinar o nível de maturidade'),
    step1Lead: T('Five questions, one per dimension of the maturity model. Answer them and the modal tier is computed; or override the result by selecting a tier card directly.', 'Cinco questões, uma por dimensão do modelo de maturidade. Responda e o nível modal é calculado; ou substitua o resultado selecionando diretamente um cartão de nível.'),
    submitAssessment: T('Compute my tier', 'Calcular o meu nível'),
    clearAssessment: T('Clear answers', 'Limpar respostas'),
    assessmentResult: T('Assessment result', 'Resultado da avaliação'),
    manualOverride: T('Or select your tier directly', 'Ou selecione o nível diretamente'),
    currentTier: T('Selected tier', 'Nível selecionado'),
    needsAnswers: T('Answer all five questions to compute a tier.', 'Responda às cinco questões para calcular um nível.'),
    aResultPrefix: T('Your answers point to', 'As suas respostas apontam para'),
    aResultCount: T('answers align with this tier', 'respostas alinham com este nível'),
    aTie: T('The answers split evenly; the higher tier is shown so that no control is excluded.', 'As respostas dividem-se igualmente; é apresentado o nível mais elevado para que nenhum controlo seja excluído.'),
    step2: T('Step 2 — Entity profile', 'Passo 2 — Perfil da entidade'),
    step2Lead: T('Used only to label the generated plan.', 'Utilizado apenas para identificar o plano gerado.'),
    entityType: T('Entity type', 'Tipo de entidade'),
    sector: T('Sector', 'Setor'),
    step3: T('Step 3 — Generated roadmap', 'Passo 3 — Roteiro gerado'),
    chooseTierFirst: T('Select a tier in Step 1 to generate the roadmap.', 'Selecione um nível no Passo 1 para gerar o roteiro.'),
    phase1: T('Phase 1 — Baseline foundations', 'Fase 1 — Fundações de base'),
    phase2: T('Phase 2 — Enabled by Phase 1', 'Fase 2 — Habilitados pela Fase 1'),
    phase3: T('Phase 3 — Conditional and advanced', 'Fase 3 — Condicionais e avançados'),
    phaseNote1: T('Non-negotiable baseline controls with no unmet dependency. Every tier starts here.', 'Controlos de base não negociáveis, sem dependência não satisfeita. Todos os níveis começam aqui.'),
    phaseNote2: T('Controls whose dependencies are satisfied by Phase 1.', 'Controlos cujas dependências são satisfeitas pela Fase 1.'),
    phaseNote3: T('Controls that depend on Phase 2 outputs, or that only become reachable once the foundations are audited.', 'Controlos que dependem de resultados da Fase 2, ou que só se tornam alcançáveis depois de auditadas as fundações.'),
    scoreLbl: T('Priority', 'Prioridade'),
    implemented: T('Implemented', 'Implementado'),
    markImplemented: T('Mark', 'Marcar'),
    asImplemented: T('as implemented', 'como implementado'),
    gapsClosed: T('Gaps closed', 'Lacunas encerradas'),
    dependsOn: T('Depends on', 'Depende de'),
    none: T('None', 'Nenhuma'),
    baselineBadge: T('Baseline', 'Base'),
    focusFlag: T('Prioritised', 'Priorizado'),
    progressTitle: T('Implementation progress', 'Progresso da implementação'),
    progressCap: T('of applicable controls implemented', 'dos controlos aplicáveis implementados'),
    highOpen: T('High-severity gaps still open', 'Lacunas de gravidade alta em aberto'),
    applicableCap: T('applicable controls at this tier', 'controlos aplicáveis neste nível'),
    resetProgress: T('Reset progress', 'Reiniciar progresso'),
    resetConfirm: T('Clear all implemented controls and start again?', 'Limpar todos os controlos implementados e começar de novo?'),
    exportCsv: T('Export as CSV', 'Exportar em CSV'),
    printPlan: T('Print / Export plan', 'Imprimir / Exportar plano'),
    chartGaps: T('Gaps remaining by severity', 'Lacunas restantes por gravidade'),
    chartGapsNote: T('A gap counts as closed once every applicable control that remediates it is marked implemented.', 'Uma lacuna considera-se encerrada quando todos os controlos aplicáveis que a remediam estão marcados como implementados.'),
    chartPhase: T('Implementation progress by phase', 'Progresso da implementação por fase'),
    chartPhaseNote: T('Share of each phase’s controls marked implemented.', 'Proporção de controlos implementados em cada fase.'),
    focusPanel: T('Gaps prioritised from the matrix', 'Lacunas priorizadas a partir da matriz'),
    remove: T('Remove', 'Remover'),
    methodTitle: T('Methodology note', 'Nota metodológica'),
    method1: T('Each applicable control receives a priority score computed from the severity of the gaps it remediates:', 'Cada controlo aplicável recebe uma pontuação de prioridade calculada a partir da gravidade das lacunas que remedeia:'),
    formula: T('score = Σ (High 3 · Medium 2 · Low 1) × 1.5 if the control addresses a Procedural or Institutional gap', 'pontuação = Σ (Alta 3 · Média 2 · Baixa 1) × 1.5 se o controlo responder a uma lacuna Procedimental ou Institucional'),
    method2: T('The 1.5 multiplier operationalises the Chapter 4 finding that procedural and institutional divergences dominate the Mozambican position: they are cheap to legislate and expensive to execute, so they are weighted above substantive gaps of the same nominal severity.', 'O multiplicador de 1.5 operacionaliza a conclusão do Capítulo 4 de que as divergências procedimentais e institucionais dominam a posição moçambicana: são baratas de legislar e caras de executar, pelo que são ponderadas acima das lacunas substantivas de igual gravidade nominal.'),
    method3: T('Sequencing is dependency-driven, not score-driven. Phase 1 holds baseline controls with no unmet dependency; Phase 2 holds controls whose dependencies are satisfied by Phase 1; Phase 3 holds the remainder. Within a phase a dependency always precedes its dependent, then controls follow by descending priority score. Four controls (C-01 to C-04) are non-negotiable baselines and appear at every tier regardless of the tier filter. Gap data derives from the comparative legal analysis in Chapter 4 of the dissertation.', 'O sequenciamento é determinado pelas dependências, não pela pontuação. A Fase 1 contém os controlos de base sem dependência não satisfeita; a Fase 2 os controlos cujas dependências são satisfeitas pela Fase 1; a Fase 3 os restantes. Dentro de cada fase, a dependência precede sempre o dependente e, em seguida, os controlos surgem por pontuação decrescente. Quatro controlos (C-01 a C-04) são de base não negociável e surgem em todos os níveis, independentemente do filtro. Os dados das lacunas derivam da análise jurídica comparada do Capítulo 4 da dissertação.')
  };

  /* ------------------------------ Constants ---------------------------- */
  var LS = 'ble-prototype-v1';
  var TIER_RANK = { Basic: 1, Intermediate: 2, Advanced: 3 };
  var SEV_W = { High: 3, Medium: 2, Low: 1 };
  var SEV_COLOR = { High: '#C8102E', Medium: '#B8860B', Low: '#2E7D32' };
  var SEV_ORDER = { High: 0, Medium: 1, Low: 2 };
  var SEV_LIST = ['High', 'Medium', 'Low'];
  var TYPE_LIST = ['procedural', 'definitional', 'categorical', 'institutional', 'substantive'];
  var INST_LIST = ['lpdp', 'l13', 'l14', 'l34'];
  var PHASES = [1, 2, 3];
  var openCards = {};

  /* ------------------------------- State ------------------------------- */
  var state = {
    lang: 'en',
    route: 'overview',
    tier: null,
    entity: 0,
    sector: 0,
    implemented: [],
    focus: [],
    self: {},
    m: { q: '', sev: [], type: [], inst: [], sort: 'sev' }
  };

  var GAP_BY_ID = {}, CTRL_BY_ID = {};
  GAPS.forEach(function (g) { GAP_BY_ID[g.id] = g; });
  CONTROLS.forEach(function (c) { CTRL_BY_ID[c.id] = c; });

  /* ------------------------------ Helpers ------------------------------ */
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  function L(o) { return o ? (o[state.lang] || o.en) : ''; }
  function t(k) { return L(S[k]); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function has(arr, v) { return arr.indexOf(v) !== -1; }
  function toggle(arr, v) {
    var i = arr.indexOf(v);
    if (i === -1) { arr.push(v); } else { arr.splice(i, 1); }
    return arr;
  }
  function sevLabel(s) { return L(SEVERITIES[s]); }
  function pill(sev) {
    return '<span class="pill ' + sev.toLowerCase() + '">' + esc(sevLabel(sev)) + '</span>';
  }
  function saved() {
    try {
      var raw = localStorage.getItem(LS);
      if (!raw) { return; }
      var d = JSON.parse(raw);
      if (d.lang === 'en' || d.lang === 'pt') { state.lang = d.lang; }
      if (d.tier && TIER_RANK[d.tier]) { state.tier = d.tier; }
      if (typeof d.entity === 'number') { state.entity = d.entity; }
      if (typeof d.sector === 'number') { state.sector = d.sector; }
      if (Array.isArray(d.implemented)) { state.implemented = d.implemented.filter(function (id) { return !!CTRL_BY_ID[id]; }); }
      if (Array.isArray(d.focus)) { state.focus = d.focus.filter(function (id) { return !!GAP_BY_ID[id]; }); }
      if (d.self && typeof d.self === 'object') { state.self = d.self; }
    } catch (e) { /* storage unavailable — the app still works */ }
  }
  function persist() {
    try {
      localStorage.setItem(LS, JSON.stringify({
        lang: state.lang, tier: state.tier, entity: state.entity, sector: state.sector,
        implemented: state.implemented, focus: state.focus, self: state.self
      }));
    } catch (e) { /* ignore quota / privacy mode */ }
  }

  /* --------------------------- Derived model --------------------------- */
  function applicableControls() {
    var tier = state.tier || 'Basic';
    return CONTROLS.filter(function (c) {
      return c.baseline || TIER_RANK[c.tier] <= TIER_RANK[tier];
    });
  }
  function scoreOf(c) {
    var sum = 0, boost = false;
    c.gaps.forEach(function (gid) {
      var g = GAP_BY_ID[gid];
      if (!g) { return; }
      sum += SEV_W[g.sev];
      if (g.type === 'procedural' || g.type === 'institutional') { boost = true; }
    });
    return Math.round(sum * (boost ? 1.5 : 1) * 10) / 10;
  }
  function gapAddressed(gid) {
    var app = applicableControls();
    var covering = app.filter(function (c) { return has(c.gaps, gid); });
    if (!covering.length) { return false; }
    return covering.every(function (c) { return has(state.implemented, c.id); });
  }
  function gapsRemainingBySeverity() {
    var out = { High: 0, Medium: 0, Low: 0 };
    GAPS.forEach(function (g) { if (!gapAddressed(g.id)) { out[g.sev] += 1; } });
    return out;
  }
  function severityCounts(list) {
    var c = { High: 0, Medium: 0, Low: 0 };
    list.forEach(function (g) { c[g.sev] += 1; });
    return c;
  }
  function buildRoadmap() {
    var app = applicableControls();
    var appIds = {};
    app.forEach(function (c) { appIds[c.id] = true; });

    function depSatisfied(c, pool) {
      if (!c.dep) { return true; }
      if (!appIds[c.dep]) { return true; }            /* dependency outside this tier */
      return pool[c.dep] === true;
    }

    var phaseMap = {}, phase1 = {};
    /* Phase 1 — baseline, no unmet dependency */
    app.forEach(function (c) {
      if (c.baseline && depSatisfied(c, {})) { phaseMap[c.id] = 1; phase1[c.id] = true; }
    });
    /* Phase 2 — dependencies satisfied by phase 1 */
    app.forEach(function (c) {
      if (phaseMap[c.id]) { return; }
      if (depSatisfied(c, phase1)) { phaseMap[c.id] = 2; }
    });
    /* Phase 3 — remainder */
    app.forEach(function (c) { if (!phaseMap[c.id]) { phaseMap[c.id] = 3; } });

    var groups = { 1: [], 2: [], 3: [] };
    app.forEach(function (c) {
      groups[phaseMap[c.id]].push({ c: c, score: scoreOf(c), phase: phaseMap[c.id] });
    });

    PHASES.forEach(function (p) {
      var list = groups[p];
      /* dependency-respecting order inside the phase, then descending score */
      var emitted = {}, ordered = [], done = {}, guard = 0;
      while (ordered.length < list.length && guard < 500) {
        guard += 1;
        var pool = list.filter(function (x) { return !done[x.c.id]; });
        if (!pool.length) { break; }
        var ready = pool.filter(function (x) {
          return !x.c.dep || emitted[x.c.dep] || !appIds[x.c.dep] || phaseMap[x.c.dep] < p;
        });
        var pick = (ready.length ? ready : pool).sort(function (a, b) { return b.score - a.score; })[0];
        done[pick.c.id] = true;
        emitted[pick.c.id] = true;
        ordered.push(pick);
      }
      groups[p] = ordered;
    });
    return { groups: groups, applicable: app };
  }

  /* ------------------------------- Router ------------------------------ */
  function route() {
    var h = (location.hash || '#overview').replace('#', '');
    if (h !== 'overview' && h !== 'matrix' && h !== 'roadmap') { h = 'overview'; }
    state.route = h;
    render();
    try { window.scrollTo(0, 0); } catch (e) { /* no-op */ }
  }

  function applyChrome() {
    document.documentElement.lang = state.lang === 'pt' ? 'pt-MZ' : 'en';
    $('#navOverview').textContent = t('navOverview');
    $('#navMatrix').textContent = t('navMatrix');
    $('#navRoadmap').textContent = t('navRoadmap');
    $('#brandSub').textContent = t('brandSub');
    $('#langGroup').setAttribute('aria-label', t('langGroup'));
    $('#skipLink').textContent = t('skip');
    $$('.lang button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === state.lang));
      b.setAttribute('aria-label', b.getAttribute('data-lang') === 'en' ? 'English' : 'Português');
    });
    $$('.nav a').forEach(function (a) {
      var key = a.getAttribute('data-route');
      if (key === state.route) { a.setAttribute('aria-current', 'page'); }
      else { a.removeAttribute('aria-current'); }
    });
    renderFooter();
  }

  function renderFooter() {
    $('#footerMain').innerHTML =
      '<p><strong>University of Liverpool — MSc Dissertation 2026</strong> · Ivan Onofre Tembe · Student 200052852 · ' +
      (state.lang === 'pt' ? 'Orientador' : 'Advisor') + ': Sheikh Tahir Bakhsh · ' +
      (state.lang === 'pt' ? 'Docente' : 'Instructor') + ': Andrea Corradini</p>';
    $('#footerNote').innerHTML = state.lang === 'pt'
      ? '<p><strong>Protótipo de investigação.</strong> O projeto de Lei de Proteção de Dados Pessoais continua sujeito a alteração parlamentar e os prazos, autoridades e deveres aqui representados podem mudar. Esta ferramenta é disponibilizada para fins de investigação e orientação e não constitui aconselhamento jurídico.</p>'
      : '<p><strong>Research prototype.</strong> The draft Personal Data Protection Law remains subject to parliamentary amendment, and the timeframes, authorities and duties represented here may change. This tool is provided for research and guidance purposes and does not constitute legal advice.</p>';
  }

  function render() {
    applyChrome();
    var app = $('#app');
    if (state.route === 'overview') { app.innerHTML = viewOverview(); }
    else if (state.route === 'matrix') { app.innerHTML = viewMatrix(); renderMatrixBody(); }
    else { app.innerHTML = viewRoadmap(); renderStep3(); }
  }

  /* ------------------------------ Overview ----------------------------- */
  function viewOverview() {
    var counts = severityCounts(GAPS);
    var total = GAPS.length;
    var bar = SEV_LIST.map(function (s) {
      if (!counts[s]) { return ''; }
      return '<span style="width:' + (counts[s] / total * 100) + '%;background:' + SEV_COLOR[s] + '" title="' + esc(sevLabel(s)) + ': ' + counts[s] + '"></span>';
    }).join('');

    return '' +
      '<section class="hero">' +
        '<p class="eyebrow">' + esc(t('ovKicker')) + '</p>' +
        '<div class="rule"></div>' +
        '<h1>' + esc(t('ovTitle')) + '</h1>' +
        '<p class="subtitle">' + esc(t('ovSubtitle')) + '</p>' +
        '<p>' + esc(t('ovFraming')) + '</p>' +
        '<div class="btn-row" style="margin-top:18px">' +
          '<a class="btn" href="#matrix">' + esc(t('navMatrix')) + ' →</a>' +
          '<a class="btn secondary" href="#roadmap">' + esc(t('navRoadmap')) + ' →</a>' +
        '</div>' +
      '</section>' +
      '<div class="stack-lg" style="margin-top:26px">' +
        '<section aria-label="' + esc(t('mGaps')) + '">' +
          '<div class="metrics">' +
            metric(total, t('mGaps')) +
            metric(counts.High, t('mHigh')) +
            metric(CONTROLS.length, t('mControls')) +
            metric(TIERS.length, t('mTiers')) +
          '</div>' +
        '</section>' +
        '<section class="panel" aria-labelledby="sevH">' +
          '<h2 id="sevH" style="font-size:1.05rem">' + esc(t('sevTitle')) + '</h2>' +
          '<p class="small muted" style="margin-bottom:12px">' + esc(t('sevNote')) + '</p>' +
          '<div class="sevbar" role="img" aria-label="' + esc(SEV_LIST.map(function (s) { return sevLabel(s) + ': ' + counts[s]; }).join(', ')) + '">' + bar + '</div>' +
          '<div class="sevbar-key">' + SEV_LIST.map(function (s) {
            return '<span><span style="display:inline-block;width:9px;height:9px;background:' + SEV_COLOR[s] + ';margin-right:6px"></span>' + esc(sevLabel(s)) + ' — ' + counts[s] + '</span>';
          }).join('') + '</div>' +
        '</section>' +
        '<section aria-labelledby="howH">' +
          '<h2 id="howH">' + esc(t('howTitle')) + '</h2>' +
          '<ol class="steps">' +
            step(t('how1t'), t('how1b')) + step(t('how2t'), t('how2b')) + step(t('how3t'), t('how3b')) +
          '</ol>' +
        '</section>' +
        '<section class="panel" aria-labelledby="provH">' +
          '<h2 id="provH" style="font-size:1.05rem">' + esc(t('provTitle')) + '</h2>' +
          '<p class="small" style="margin:0;color:var(--slate-600)">' + esc(t('provBody')) + '</p>' +
        '</section>' +
      '</div>';
  }
  function metric(n, label) {
    return '<div class="metric"><span class="num">' + n + '</span><span class="lbl">' + esc(label) + '</span></div>';
  }
  function step(title, body) {
    return '<li><h3>' + esc(title) + '</h3><p>' + esc(body) + '</p></li>';
  }



  /* ------------------------------- Matrix ------------------------------ */
  function viewMatrix() {
    return '' +
      '<div class="section-head">' +
        '<p class="eyebrow">' + esc(t('navMatrix')) + '</p>' +
        '<h1 style="font-size:1.9rem">' + esc(t('mxTitle')) + '</h1>' +
        '<p class="lead" style="margin-bottom:0">' + esc(t('mxLead')) + '</p>' +
      '</div>' +
      '<div class="toolbar no-print">' +
        '<div class="search-row">' +
          '<div class="field" style="flex:1 1 300px">' +
            '<label for="q">' + esc(t('searchLabel')) + '</label>' +
            '<input type="search" id="q" autocomplete="off" placeholder="' + esc(t('searchPlaceholder')) + '" value="' + esc(state.m.q) + '" aria-describedby="mCount">' +
          '</div>' +
          '<div class="field">' +
            '<label for="sort">' + esc(t('sortLabel')) + '</label>' +
            '<select id="sort">' +
              '<option value="sev"' + (state.m.sort === 'sev' ? ' selected' : '') + '>' + esc(t('sortSev')) + '</option>' +
              '<option value="id"' + (state.m.sort === 'id' ? ' selected' : '') + '>' + esc(t('sortId')) + '</option>' +
              '<option value="type"' + (state.m.sort === 'type' ? ' selected' : '') + '>' + esc(t('sortType')) + '</option>' +
            '</select>' +
          '</div>' +
        '</div>' +
        '<div class="filters">' +
          chipGroup('sev', t('fSeverity'), SEV_LIST.map(function (s) { return { v: s, label: sevLabel(s), dot: SEV_COLOR[s] }; })) +
          chipGroup('type', t('fType'), TYPE_LIST.map(function (x) { return { v: x, label: L(DIVERGENCE_TYPES[x]) }; })) +
          chipGroup('inst', t('fInst'), INST_LIST.map(function (x) { return { v: x, label: L(INSTRUMENTS[x]) }; })) +
        '</div>' +
        '<div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;align-items:center">' +
          '<p class="result-count" id="mCount" role="status" aria-live="polite"></p>' +
          '<button class="btn ghost" data-action="reset-filters">' + esc(t('resetFilters')) + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="panel" style="margin-bottom:18px">' +
        '<h2 style="font-size:.95rem;margin-bottom:6px">' + esc(t('filteredSplit')) + '</h2>' +
        '<div id="mChart"></div>' +
      '</div>' +
      '<div id="mResults"></div>' +
      '<div class="scrim" id="scrim" hidden data-action="close-drawer"></div>' +
      '<aside class="drawer" id="drawer" role="dialog" aria-modal="true" aria-labelledby="drawerTitle" hidden></aside>';
  }

  function chipGroup(kind, legend, items) {
    var active = state.m[kind];
    return '<fieldset><legend class="fieldset-legend">' + esc(legend) + '</legend><div class="chips">' +
      items.map(function (it) {
        return '<button type="button" class="chip" data-action="chip" data-kind="' + kind + '" data-value="' + esc(it.v) + '" aria-pressed="' +
          (has(active, it.v) ? 'true' : 'false') + '">' +
          (it.dot ? '<span class="dot" style="background:' + it.dot + '"></span>' : '') +
          esc(it.label) + '</button>';
      }).join('') + '</div></fieldset>';
  }

  function filteredGaps() {
    var q = state.m.q.trim().toLowerCase();
    var list = GAPS.filter(function (g) {
      if (state.m.sev.length && !has(state.m.sev, g.sev)) { return false; }
      if (state.m.type.length && !has(state.m.type, g.type)) { return false; }
      if (state.m.inst.length && !has(state.m.inst, g.inst)) { return false; }
      if (!q) { return true; }
      var hay = [g.id, g.moz.en, g.moz.pt, g.bench.en, g.bench.pt, g.impl.en, g.impl.pt,
        L(DIVERGENCE_TYPES[g.type]), L(INSTRUMENTS[g.inst])].join(' ').toLowerCase();
      return hay.indexOf(q) !== -1;
    });
    list.sort(function (a, b) {
      if (state.m.sort === 'id') { return a.id < b.id ? -1 : 1; }
      if (state.m.sort === 'type') {
        var d = TYPE_LIST.indexOf(a.type) - TYPE_LIST.indexOf(b.type);
        return d !== 0 ? d : (a.id < b.id ? -1 : 1);
      }
      var s = SEV_ORDER[a.sev] - SEV_ORDER[b.sev];
      return s !== 0 ? s : (a.id < b.id ? -1 : 1);
    });
    return list;
  }

  function renderMatrixBody() {
    var list = filteredGaps();
    var counts = severityCounts(list);
    var total = list.length;

    var chart = '<div class="sevbar" role="img" aria-label="' +
      esc(SEV_LIST.map(function (s) { return sevLabel(s) + ': ' + counts[s]; }).join(', ')) + '">' +
      (total ? SEV_LIST.map(function (s) {
        return counts[s] ? '<span style="width:' + (counts[s] / total * 100) + '%;background:' + SEV_COLOR[s] + '"></span>' : '';
      }).join('') : '') + '</div>' +
      '<div class="sevbar-key">' + SEV_LIST.map(function (s) {
        return '<span><span style="display:inline-block;width:9px;height:9px;background:' + SEV_COLOR[s] + ';margin-right:6px"></span>' + esc(sevLabel(s)) + ' — ' + counts[s] + '</span>';
      }).join('') + '</div>';

    var count = $('#mCount');
    if (count) {
      count.innerHTML = esc(t('showing')) + ' <strong>' + total + '</strong> ' + esc(t('ofGaps')) + ' <strong>' + GAPS.length + '</strong> ' + esc(t('gapsWord'));
    }
    var chartEl = $('#mChart');
    if (chartEl) { chartEl.innerHTML = chart; }

    var results = $('#mResults');
    if (!results) { return; }
    if (!list.length) {
      results.innerHTML = '<div class="empty"><p><strong>' + esc(t('noResults')) + '</strong></p><p class="small">' + esc(t('noResultsHint')) + '</p>' +
        '<button class="btn secondary" data-action="reset-filters">' + esc(t('resetFilters')) + '</button></div>';
      return;
    }

    var rows = list.map(function (g) {
      return '<tr class="row" data-action="open-gap" data-gap="' + g.id + '">' +
        '<td data-label="' + esc(t('thGap')) + '"><span class="gap-id">' + g.id + '</span>' +
          '<span class="inst-tag">' + esc(L(INSTRUMENTS[g.inst])) + '</span></td>' +
        '<td class="moz-col" data-label="' + esc(t('thMoz')) + '">' + esc(L(g.moz)) + '</td>' +
        '<td class="bench-col" data-label="' + esc(t('thBench')) + '">' + esc(L(g.bench)) + '</td>' +
        '<td data-label="' + esc(t('thType')) + '">' + esc(L(DIVERGENCE_TYPES[g.type])) + '</td>' +
        '<td data-label="' + esc(t('thSev')) + '">' + pill(g.sev) + '</td>' +
        '<td data-label="' + esc(t('thImpl')) + '">' + esc(L(g.impl)) +
          '<div style="margin-top:8px"><button class="linkbtn" data-action="open-gap" data-gap="' + g.id + '" aria-label="' + esc(t('openRecord') + ' ' + g.id) + '">' + esc(t('dTitle')) + ' →</button></div></td>' +
      '</tr>';
    }).join('');

    results.innerHTML = '<div class="table-wrap"><table class="matrix">' +
      '<thead><tr>' +
        '<th scope="col">' + esc(t('thGap')) + '</th>' +
        '<th scope="col">' + esc(t('thMoz')) + '</th>' +
        '<th scope="col">' + esc(t('thBench')) + '</th>' +
        '<th scope="col">' + esc(t('thType')) + '</th>' +
        '<th scope="col">' + esc(t('thSev')) + '</th>' +
        '<th scope="col">' + esc(t('thImpl')) + '</th>' +
      '</tr></thead><tbody>' + rows + '</tbody></table></div>';
  }

  function openDrawer(gapId) {
    var g = GAP_BY_ID[gapId];
    if (!g) { return; }
    var linked = CONTROLS.filter(function (c) { return has(c.gaps, gapId); });
    var listHtml = linked.length
      ? '<ul class="ctrl-list">' + linked.map(function (c) {
          var tierName = L(TIERS.filter(function (x) { return x.id === c.tier; })[0].name);
          return '<li><span class="cid">' + c.id + '</span> · ' + esc(L(c.name)) +
            '<div class="small muted" style="margin-top:4px">' + esc(L(CONTROL_TYPES[c.type])) + ' · ' + esc(t('tierWord')) + ': ' + esc(tierName) +
            ' · ' + esc(t('effortWord')) + ': ' + c.effort + ' ' + esc(t('pd')) + ' · ' + esc(L(c.cost)) + '</div></li>';
        }).join('') + '</ul>'
      : '<p class="small muted">' + esc(t('dNoControls')) + '</p>';

    var drawer = $('#drawer');
    drawer.innerHTML =
      '<div class="drawer-head">' +
        '<div><p class="eyebrow" style="margin-bottom:4px">' + esc(t('dTitle')) + '</p>' +
        '<h2 id="drawerTitle">' + g.id + ' — ' + esc(L(DIVERGENCE_TYPES[g.type])) + '</h2></div>' +
        '<button class="icon-btn" data-action="close-drawer" aria-label="' + esc(t('close')) + '">✕</button>' +
      '</div>' +
      '<div class="drawer-body">' +
        '<div style="margin-bottom:10px">' + pill(g.sev) + '</div>' +
        '<dl class="detail">' +
          '<dt>' + esc(t('dMoz')) + '</dt><dd>' + esc(L(g.moz)) + '</dd>' +
          '<dt>' + esc(t('dBench')) + '</dt><dd>' + esc(L(g.bench)) + '</dd>' +
          '<dt>' + esc(t('dType')) + '</dt><dd>' + esc(L(DIVERGENCE_TYPES[g.type])) + '</dd>' +
          '<dt>' + esc(t('dInst')) + '</dt><dd>' + esc(L(INSTRUMENTS[g.inst])) + '</dd>' +
          '<dt>' + esc(t('dImpl')) + '</dt><dd>' + esc(L(g.impl)) + '</dd>' +
        '</dl>' +
        '<h3 style="font-size:.9rem;margin-top:8px">' + esc(t('dControls')) + '</h3>' + listHtml +
      '</div>' +
      '<div class="drawer-foot">' +
        '<button class="btn" data-action="add-gap" data-gap="' + g.id + '">' + esc(t('addRoadmap')) + '</button>' +
        '<button class="btn secondary" data-action="close-drawer">' + esc(t('close')) + '</button>' +
      '</div>';
    drawer.hidden = false;
    var scrim = $('#scrim');
    if (scrim) { scrim.hidden = false; }
    var btn = drawer.querySelector('.icon-btn');
    if (btn) { btn.focus(); }
  }

  function closeDrawer() {
    var drawer = $('#drawer');
    if (drawer) { drawer.hidden = true; drawer.innerHTML = ''; }
    var scrim = $('#scrim');
    if (scrim) { scrim.hidden = true; }
  }

  /* ------------------------------- Roadmap ----------------------------- */
  function viewRoadmap() {
    return '' +
      '<div class="section-head no-print">' +
        '<p class="eyebrow">' + esc(t('navRoadmap')) + '</p>' +
        '<h1 style="font-size:1.9rem">' + esc(t('rmTitle')) + '</h1>' +
        '<p class="lead" style="margin-bottom:0">' + esc(t('rmLead')) + '</p>' +
      '</div>' +
      '<section class="panel no-print" id="step1" aria-labelledby="s1h">' +
        '<h2 id="s1h" style="font-size:1.15rem">' + esc(t('step1')) + '</h2>' +
        '<p class="small muted">' + esc(t('step1Lead')) + '</p>' +
        '<form id="assessForm" novalidate>' +
          ASSESSMENT.map(function (a, i) {
            return '<fieldset class="q"><legend class="sr-only">' + esc(L(a.q)) + '</legend>' +
              '<h3>' + (i + 1) + '. ' + esc(L(a.q)) + '</h3><div class="opts">' +
              a.opts.map(function (o, oi) {
                var id = a.key + '-' + oi;
                var checked = state.self[a.key] === oi;
                return '<label class="opt" for="' + id + '"><input type="radio" id="' + id + '" name="' + a.key + '" value="' + oi + '"' + (checked ? ' checked' : '') + '>' +
                  '<span>' + esc(L(o)) + '</span></label>';
              }).join('') + '</div></fieldset>';
          }).join('') +
          '<div class="btn-row" style="margin-top:14px">' +
            '<button type="submit" class="btn">' + esc(t('submitAssessment')) + '</button>' +
            '<button type="button" class="btn secondary" data-action="clear-assessment">' + esc(t('clearAssessment')) + '</button>' +
          '</div>' +
        '</form>' +
        '<div id="assessResult" style="margin-top:14px">' + assessmentResultHtml() + '</div>' +
        '<h3 style="margin-top:22px;font-size:.95rem">' + esc(t('manualOverride')) + '</h3>' +
        '<div class="tier-grid" id="tierGrid">' + tierCards() + '</div>' +
        '<p class="small muted" id="tierState" style="margin:12px 0 0"></p>' +
      '</section>' +
      '<section class="panel no-print" id="step2" aria-labelledby="s2h" style="margin-top:18px">' +
        '<h2 id="s2h" style="font-size:1.15rem">' + esc(t('step2')) + '</h2>' +
        '<p class="small muted">' + esc(t('step2Lead')) + '</p>' +
        '<div class="filters">' +
          '<div class="field" style="min-width:220px"><label for="entitySel">' + esc(t('entityType')) + '</label>' +
            '<select id="entitySel">' + ENTITY_TYPES.map(function (e, i) {
              return '<option value="' + i + '"' + (state.entity === i ? ' selected' : '') + '>' + esc(L(e)) + '</option>';
            }).join('') + '</select></div>' +
          '<div class="field" style="min-width:220px"><label for="sectorSel">' + esc(t('sector')) + '</label>' +
            '<select id="sectorSel">' + SECTORS.map(function (e, i) {
              return '<option value="' + i + '"' + (state.sector === i ? ' selected' : '') + '>' + esc(L(e)) + '</option>';
            }).join('') + '</select></div>' +
        '</div>' +
      '</section>' +
      '<section id="step3" aria-labelledby="s3h" style="margin-top:18px"></section>';
  }

  function tierCards() {
    return TIERS.map(function (x, idx) {
      var on = state.tier === x.id;
      return '<button type="button" class="tier-card" data-action="set-tier" data-tier="' + x.id + '" aria-pressed="' + (on ? 'true' : 'false') + '">' +
        '<span class="tier-tag">' + (state.lang === 'pt' ? 'Nível ' : 'Tier ') + (idx + 1) + '</span>' +
        '<h3>' + (on ? '✓ ' : '') + esc(L(x.name)) + '</h3><p>' + esc(L(x.desc)) + '</p></button>';
    }).join('');
  }

  function updateAssessmentUI() {
    var grid = $('#tierGrid');
    if (grid) { grid.innerHTML = tierCards(); }
    var st = $('#tierState');
    if (st) {
      var sel = TIERS.filter(function (x) { return x.id === state.tier; })[0];
      st.innerHTML = sel
        ? esc(t('currentTier')) + ': <strong>' + esc(L(sel.name)) + '</strong>'
        : '';
    }
    var res = $('#assessResult');
    if (res) { res.innerHTML = assessmentResultHtml(); }
  }

  function assessmentResultHtml() {
    var keys = ASSESSMENT.map(function (a) { return a.key; });
    var answered = keys.filter(function (k) { return state.self[k] !== undefined; });
    if (answered.length < keys.length) {
      return '<p class="small muted">' + esc(t('needsAnswers')) + '</p>';
    }
    var counts = { Basic: 0, Intermediate: 0, Advanced: 0 };
    keys.forEach(function (k) { counts[TIERS[state.self[k]].id] += 1; });
    var best = 'Basic', bestN = -1, tie = false;
    TIERS.forEach(function (x) {
      var n = counts[x.id];
      if (n > bestN) { bestN = n; best = x.id; tie = false; }
      else if (n === bestN) { best = x.id; tie = true; }
    });
    var name = L(TIERS.filter(function (x) { return x.id === best; })[0].name);
    return '<div class="result-note"><p><strong>' + esc(t('assessmentResult')) + ':</strong> ' + esc(t('aResultPrefix')) + ' <strong>' + esc(name) + '</strong> — ' +
      bestN + ' ' + esc(t('aResultCount')) + '.</p>' +
      '<p class="small" style="margin:8px 0 0">' +
      TIERS.map(function (x) { return esc(L(x.name)) + ': ' + counts[x.id]; }).join(' · ') +
      (tie ? ' — ' + esc(t('aTie')) : '') + '</p></div>';
  }

  function renderStep3() {
    var host = $('#step3');
    if (!host) { return; }
    if (!state.tier) {
      host.innerHTML = '<div class="panel no-print"><h2 id="s3h" style="font-size:1.15rem">' + esc(t('step3')) + '</h2>' +
        '<div class="empty"><p>' + esc(t('chooseTierFirst')) + '</p></div></div>';
      return;
    }
    var road = buildRoadmap();
    var app = road.applicable;
    var done = app.filter(function (c) { return has(state.implemented, c.id); }).length;
    var pct = app.length ? Math.round(done / app.length * 100) : 0;
    var rem = gapsRemainingBySeverity();
    var tierName = L(TIERS.filter(function (x) { return x.id === state.tier; })[0].name);

    var focusChips = state.focus.length
      ? '<div class="panel no-print" style="margin-bottom:16px"><h3 style="font-size:.85rem;text-transform:uppercase;letter-spacing:.08em;color:var(--slate-500);margin-bottom:8px">' +
        esc(t('focusPanel')) + '</h3><div class="gapchips">' +
        state.focus.map(function (gid) {
          return '<span style="display:inline-flex;align-items:center;gap:4px"><button class="gapchip" data-action="open-matrix-gap" data-gap="' + gid + '">' + gid + '</button>' +
            '<button class="linkbtn" data-action="unfocus" data-gap="' + gid + '" aria-label="' + esc(t('remove') + ' ' + gid) + '">✕</button></span>';
        }).join('') + '</div></div>'
      : '';

    var head =
      '<div class="sticky-progress no-print" role="region" aria-label="' + esc(t('progressTitle')) + '">' +
        '<div id="progBox">' + progBoxHtml(pct, done, app.length) + '</div>' +
        '<div id="progRight">' + progRightHtml(rem) + '</div>' +
      '</div>';

    var charts =
      '<div class="chart-grid no-print" style="margin-bottom:18px">' +
        '<div class="chart-card">' +
          '<h3>' + esc(t('chartGaps')) + '</h3>' +
          '<p class="chart-note">' + esc(t('chartGapsNote')) + '</p>' +
          '<div id="chartDonut">' + donutBlock(rem) + '</div>' +
        '</div>' +
        '<div class="chart-card">' +
          '<h3>' + esc(t('chartPhase')) + '</h3>' +
          '<p class="chart-note">' + esc(t('chartPhaseNote')) + '</p>' +
          '<div id="chartPhase">' + phaseBarsSVG(road.groups) + '</div>' +
        '</div>' +
      '</div>';

    var phases = PHASES.map(function (p) {
      var items = road.groups[p];
      if (!items.length) { return ''; }
      var title = p === 1 ? t('phase1') : p === 2 ? t('phase2') : t('phase3');
      var note = p === 1 ? t('phaseNote1') : p === 2 ? t('phaseNote2') : t('phaseNote3');
      return '<div class="phase"><div class="phase-head"><h3>' + esc(title) + '</h3><span class="count">' + items.length + ' ' +
        esc(state.lang === 'pt' ? 'controlos' : 'controls') + '</span></div>' +
        '<p class="small muted" style="margin:-6px 0 10px">' + esc(note) + '</p>' +
        items.map(function (it) { return controlCard(it); }).join('') + '</div>';
    }).join('');

    var meta = esc(L(ENTITY_TYPES[state.entity])) + ' · ' + esc(L(SECTORS[state.sector])) + ' · ' + esc(t('currentTier')) + ': ' + esc(tierName);

    host.innerHTML = head + focusChips +
      '<p class="small muted no-print" style="margin:0 0 12px">' + meta + '</p>' +
      '<h2 id="s3h" class="no-print" style="font-size:1.15rem">' + esc(t('step3')) + '</h2>' +
      charts + phases + methodPanel() +
      '<div id="printHost">' + printReport(road, tierName, pct, done, rem) + '</div>';
  }

  function progBoxHtml(pct, done, total) {
    return '<div class="progress-line"><span class="pct">' + pct + '%</span><span class="cap">' + esc(t('progressCap')) + '</span></div>' +
      '<div class="meter" role="progressbar" aria-valuenow="' + pct + '" aria-valuemin="0" aria-valuemax="100" aria-label="' + esc(t('progressTitle')) + '"><span style="width:' + pct + '%"></span></div>' +
      '<p class="small muted" style="margin:6px 0 0">' + done + ' / ' + total + ' ' + esc(t('applicableCap')) + '</p>';
  }

  function progRightHtml(rem) {
    return '<p class="open-high">' + esc(t('highOpen')) + ': <strong>' + rem.High + '</strong></p>' +
      '<div class="btn-row" style="margin-top:8px">' +
        '<button class="btn secondary" data-action="print">' + esc(t('printPlan')) + '</button>' +
        '<button class="btn secondary" data-action="csv">' + esc(t('exportCsv')) + '</button>' +
        '<button class="btn ghost" data-action="reset-progress">' + esc(t('resetProgress')) + '</button>' +
      '</div>';
  }

  function donutBlock(rem) {
    return donutSVG(rem) +
      '<ul class="legend">' + SEV_LIST.map(function (s) {
        return '<li><span class="sw" style="background:' + SEV_COLOR[s] + '"></span>' + esc(sevLabel(s)) + ': ' + rem[s] + '</li>';
      }).join('') + '</ul>';
  }

  /* Update only the derived numbers after a tick, so the checkbox the user
     just operated keeps focus and the DOM is not rebuilt underneath them. */
  function refreshProgress() {
    var box = $('#progBox');
    if (!box || !state.tier) { return; }
    var road = buildRoadmap();
    var app = road.applicable;
    var done = app.filter(function (c) { return has(state.implemented, c.id); }).length;
    var pct = app.length ? Math.round(done / app.length * 100) : 0;
    var rem = gapsRemainingBySeverity();

    box.innerHTML = progBoxHtml(pct, done, app.length);
    var right = $('#progRight');
    if (right) {
      var open = right.querySelector('.open-high strong');
      if (open) { open.textContent = rem.High; }
    }
    var donut = $('#chartDonut');
    if (donut) { donut.innerHTML = donutBlock(rem); }
    var phase = $('#chartPhase');
    if (phase) { phase.innerHTML = phaseBarsSVG(road.groups); }
    var host = $('#printHost');
    if (host) {
      var tn = L(TIERS.filter(function (x) { return x.id === state.tier; })[0].name);
      host.innerHTML = printReport(road, tn, pct, done, rem);
    }
  }

  function controlCard(it) {
    var c = it.c;
    var open = openCards[c.id] === true;
    var isDone = has(state.implemented, c.id);
    var focused = c.gaps.some(function (g) { return has(state.focus, g); });
    return '<article class="ctrl-card" data-open="' + (open ? 'true' : 'false') + '" data-done="' + (isDone ? 'true' : 'false') + '">' +
      '<div class="ctrl-top">' +
        '<div class="ctrl-check"><input type="checkbox" id="impl-' + c.id + '" data-action="impl" data-id="' + c.id + '"' + (isDone ? ' checked' : '') +
          ' aria-label="' + esc(t('markImplemented')) + ' ' + c.id + ' ' + esc(L(c.name)) + ' ' + esc(t('asImplemented')) + '"></div>' +
        '<div class="ctrl-main">' +
          '<span class="ctrl-name">' + c.id + ' · ' + esc(L(c.name)) + '</span>' +
          '<span class="ctrl-meta">' +
            '<span class="badge ' + c.type + '">' + esc(L(CONTROL_TYPES[c.type])) + '</span>' +
            (c.baseline ? '<span class="badge baseline">' + esc(t('baselineBadge')) + '</span>' : '') +
            (focused ? '<span class="focus-flag">' + esc(t('focusFlag')) + '</span>' : '') +
            '<span>' + c.effort + ' ' + esc(t('pd')) + '</span><span>·</span><span>' + esc(L(c.cost)) + '</span>' +
          '</span>' +
        '</div>' +
        '<div class="score-cell" style="display:flex;align-items:center;gap:12px;justify-content:flex-end">' +
          '<div class="score">' + it.score.toFixed(1) + '<small>' + esc(t('scoreLbl')) + '</small></div>' +
          '<button class="expand" data-action="toggle-card" data-id="' + c.id + '" aria-expanded="' + (open ? 'true' : 'false') + '" aria-controls="body-' + c.id + '" aria-label="' + esc(L(c.name)) + '">' + (open ? '−' : '+') + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="ctrl-body" id="body-' + c.id + '"' + (open ? '' : ' hidden') + '>' +
        '<p style="margin:0">' + esc(L(c.desc)) + '</p>' +
        '<div class="kv">' +
          '<div><span>' + esc(t('effortWord')) + '</span><b>' + c.effort + ' ' + esc(t('pd')) + '</b></div>' +
          '<div><span>' + esc(t('dCost')) + '</span><b>' + esc(L(c.cost)) + '</b></div>' +
          '<div><span>' + esc(t('dependsOn')) + '</span><b>' + (c.dep ? c.dep + ' — ' + esc(L(CTRL_BY_ID[c.dep].name)) : esc(t('none'))) + '</b></div>' +
          '<div><span>' + esc(t('dType')) + '</span><b>' + esc(L(CONTROL_TYPES[c.type])) + '</b></div>' +
        '</div>' +
        '<div><span class="lbl" style="display:block;margin-bottom:6px">' + esc(t('gapsClosed')) + '</span>' +
          '<div class="gapchips">' + c.gaps.map(function (g) {
            return '<button class="gapchip" data-action="open-matrix-gap" data-gap="' + g + '">' + g + '</button>';
          }).join('') + '</div></div>' +
      '</div></article>';
  }

  function methodPanel() {
    return '<section class="method no-print" style="margin-top:24px" aria-labelledby="methH">' +
      '<h3 id="methH">' + esc(t('methodTitle')) + '</h3>' +
      '<p>' + esc(t('method1')) + '</p>' +
      '<div class="formula">' + esc(t('formula')) + '</div>' +
      '<p>' + esc(t('method2')) + '</p>' +
      '<p style="margin-bottom:0">' + esc(t('method3')) + '</p>' +
      '</section>';
  }






  /* ------------------------------- Charts ------------------------------ */
  function donutSVG(rem) {
    var segs = SEV_LIST.map(function (s) { return { label: sevLabel(s), value: rem[s], color: SEV_COLOR[s] }; });
    var total = segs.reduce(function (a, s) { return a + s.value; }, 0);
    var r = 52, c = 2 * Math.PI * r, off = 0, arcs = '';
    if (!total) {
      arcs = '<circle cx="70" cy="70" r="' + r + '" fill="none" stroke="#D8E0E7" stroke-width="20"></circle>';
    } else {
      segs.forEach(function (s) {
        if (!s.value) { return; }
        var len = c * s.value / total;
        arcs += '<circle cx="70" cy="70" r="' + r + '" fill="none" stroke="' + s.color + '" stroke-width="20" ' +
          'stroke-dasharray="' + len.toFixed(2) + ' ' + (c - len).toFixed(2) + '" stroke-dashoffset="' + (-off).toFixed(2) + '" ' +
          'transform="rotate(-90 70 70)"></circle>';
        off += len;
      });
    }
    var label = state.lang === 'pt' ? 'em aberto' : 'open';
    return '<svg viewBox="0 0 140 140" width="100%" height="170" role="img" aria-label="' +
      esc(segs.map(function (s) { return s.label + ': ' + s.value; }).join(', ')) + '">' +
      arcs +
      '<text x="70" y="66" text-anchor="middle" font-size="24" font-weight="700" fill="#0F2A44">' + total + '</text>' +
      '<text x="70" y="82" text-anchor="middle" font-size="8.5" fill="#4B5F72">' + esc(label) + '</text></svg>';
  }

  function phaseBarsSVG(groups) {
    var rows = PHASES.map(function (p) {
      var items = groups[p] || [];
      var done = items.filter(function (it) { return has(state.implemented, it.c.id); }).length;
      return { p: p, done: done, total: items.length, pct: items.length ? done / items.length * 100 : 0 };
    });
    var top = 14, rowH = 48, barH = 18, barW = 205, x0 = 62;
    var h = top + rows.length * rowH + 4, out = '';
    rows.forEach(function (r, i) {
      var y = top + i * rowH;
      var wpx = barW * r.pct / 100;
      var name = (state.lang === 'pt' ? 'Fase ' : 'Phase ') + r.p;
      var pctLabel = Math.round(r.pct) + '%';
      out += '<text x="0" y="' + (y + 13) + '" font-size="10.5" fill="#4B5F72" font-weight="700">' + name + '</text>' +
        '<rect x="' + x0 + '" y="' + y + '" width="' + barW + '" height="' + barH + '" fill="#EEF2F6" stroke="#D8E0E7"></rect>' +
        '<rect x="' + x0 + '" y="' + y + '" width="' + wpx.toFixed(1) + '" height="' + barH + '" fill="#0F2A44"></rect>' +
        '<text x="' + (x0 + barW + 8) + '" y="' + (y + 12) + '" font-size="10" fill="#33475B" font-weight="700">' + pctLabel + '</text>' +
        '<text x="' + x0 + '" y="' + (y + barH + 14) + '" font-size="9" fill="#65798B">' + r.done + ' / ' + r.total + ' ' +
        esc(state.lang === 'pt' ? 'controlos' : 'controls') + '</text>';
    });
    return '<svg viewBox="0 0 330 ' + h + '" width="100%" height="' + h + '" role="img" aria-label="' +
      esc(rows.map(function (r) { return 'Phase ' + r.p + ': ' + r.done + '/' + r.total; }).join(', ')) + '">' + out + '</svg>';
  }

  /* ------------------------------- Print ------------------------------- */
  function printReport(road, tierName, pct, done, rem) {
    var rowsHtml = PHASES.map(function (p) {
      var items = road.groups[p];
      if (!items.length) { return ''; }
      var title = p === 1 ? t('phase1') : p === 2 ? t('phase2') : t('phase3');
      return '<div class="print-phase"><h3>' + esc(title) + '</h3><table class="print-table"><thead><tr>' +
        '<th style="width:8%">ID</th><th style="width:40%">' + esc(t('thImpl')) + '</th><th style="width:12%">' + esc(t('scoreLbl')) + '</th>' +
        '<th style="width:12%">' + esc(t('effortWord')) + '</th><th style="width:18%">' + esc(t('gapsClosed')) + '</th><th style="width:10%">' + esc(t('implemented')) + '</th>' +
        '</tr></thead><tbody>' +
        items.map(function (it) {
          return '<tr><td>' + it.c.id + '</td><td>' + esc(L(it.c.name)) + '</td><td>' + it.score.toFixed(1) + '</td><td>' + it.c.effort + ' ' + esc(t('pd')) + '</td>' +
            '<td>' + it.c.gaps.join(', ') + '</td><td>' + (has(state.implemented, it.c.id) ? '✓' : '—') + '</td></tr>';
        }).join('') +
        '</tbody></table></div>';
    }).join('');

    return '<div class="print-only" id="printReport">' +
      '<div class="print-head"><h1>' + esc(t('ovTitle')) + '</h1><p>' + esc(t('ovSubtitle')) + ' · University of Liverpool, MSc Dissertation 2026</p></div>' +
      '<div class="print-meta">' +
        '<div><b>' + esc(t('entityType')) + ':</b> ' + esc(L(ENTITY_TYPES[state.entity])) + '</div>' +
        '<div><b>' + esc(t('sector')) + ':</b> ' + esc(L(SECTORS[state.sector])) + '</div>' +
        '<div><b>' + esc(t('currentTier')) + ':</b> ' + esc(tierName) + '</div>' +
        '<div><b>' + esc(t('progressTitle')) + ':</b> ' + pct + '% (' + done + '/' + road.applicable.length + ')</div>' +
        '<div><b>' + esc(t('highOpen')) + ':</b> ' + rem.High + '</div>' +
        '<div><b>' + esc(t('mControls')) + ':</b> ' + road.applicable.length + '</div>' +
      '</div>' + rowsHtml +
      '<p class="print-note">' + esc(t('provBody')) + '</p>' +
      '</div>';
  }

  /* -------------------------------- CSV -------------------------------- */
  function exportCsv() {
    var road = buildRoadmap();
    var header = ['Control ID', 'Control', 'Type', 'Minimum tier', 'Phase', 'Priority score', 'Gaps remediated',
      'Effort (person-days)', 'Cost band', 'Dependency', 'Baseline', 'Implemented', 'Entity type', 'Sector', 'Selected tier'];
    var lines = [header];
    PHASES.forEach(function (p) {
      (road.groups[p] || []).forEach(function (it) {
        var c = it.c;
        lines.push([
          c.id, L(c.name), L(CONTROL_TYPES[c.type]), c.tier, 'Phase ' + p, it.score.toFixed(1),
          c.gaps.join(' / '), String(c.effort), L(c.cost), c.dep || '', c.baseline ? 'Yes' : 'No',
          has(state.implemented, c.id) ? 'Yes' : 'No',
          L(ENTITY_TYPES[state.entity]), L(SECTORS[state.sector]), state.tier
        ]);
      });
    });
    var csv = lines.map(function (row) {
      return row.map(function (cell) {
        var v = String(cell);
        return /[",\n;]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v;
      }).join(',');
    }).join('\r\n');
    var blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'bridging-legislation-execution-roadmap-' + String(state.tier || 'basic').toLowerCase() + '.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { try { URL.revokeObjectURL(url); } catch (e) { /* no-op */ } }, 1000);
  }

  /* ------------------------------- Toast ------------------------------- */
  var toastTimer = null;
  function toast(msg) {
    var el = $('#toast');
    if (!el) { return; }
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.hidden = true; }, 3800);
  }

  /* ------------------------------- Events ------------------------------ */
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-action]');
    if (!el) { return; }
    var a = el.getAttribute('data-action');

    if (a === 'chip') {
      var kind = el.getAttribute('data-kind'), val = el.getAttribute('data-value');
      toggle(state.m[kind], val);
      el.setAttribute('aria-pressed', has(state.m[kind], val) ? 'true' : 'false');
      renderMatrixBody();
      return;
    }
    if (a === 'reset-filters') {
      state.m = { q: '', sev: [], type: [], inst: [], sort: 'sev' };
      if (state.route === 'matrix') { render(); }
      return;
    }
    if (a === 'open-gap') {
      openDrawer(el.getAttribute('data-gap'));
      return;
    }
    if (a === 'close-drawer') {
      closeDrawer();
      return;
    }
    if (a === 'add-gap') {
      var gid = el.getAttribute('data-gap');
      if (!has(state.focus, gid)) { state.focus.push(gid); }
      persist();
      toast(t('added'));
      closeDrawer();
      if (state.route === 'roadmap') { renderStep3(); }
      return;
    }
    if (a === 'unfocus') {
      toggle(state.focus, el.getAttribute('data-gap'));
      persist();
      renderStep3();
      return;
    }
    if (a === 'open-matrix-gap') {
      state.m.q = el.getAttribute('data-gap');
      state.m.sev = []; state.m.type = []; state.m.inst = [];
      if (state.route === 'matrix') { render(); }
      else { location.hash = '#matrix'; }
      return;
    }
    if (a === 'set-tier') {
      state.tier = el.getAttribute('data-tier');
      persist();
      updateAssessmentUI();
      renderStep3();
      return;
    }
    if (a === 'clear-assessment') {
      state.self = {};
      persist();
      $$('#assessForm input[type="radio"]').forEach(function (r) { r.checked = false; });
      updateAssessmentUI();
      return;
    }
    if (a === 'toggle-card') {
      var cid = el.getAttribute('data-id');
      openCards[cid] = !openCards[cid];
      var body = document.getElementById('body-' + cid);
      if (body) { body.hidden = !openCards[cid]; }
      el.setAttribute('aria-expanded', openCards[cid] ? 'true' : 'false');
      el.textContent = openCards[cid] ? '−' : '+';
      var card = el.closest('.ctrl-card');
      if (card) { card.setAttribute('data-open', openCards[cid] ? 'true' : 'false'); }
      return;
    }
    if (a === 'reset-progress') {
      if (window.confirm(t('resetConfirm'))) {
        state.implemented = [];
        persist();
        renderStep3();
      }
      return;
    }
    if (a === 'print') { window.print(); return; }
    if (a === 'csv') { exportCsv(); return; }
  });

  document.addEventListener('change', function (e) {
    var el = e.target;
    if (el.matches('input[data-action="impl"]')) {
      var id = el.getAttribute('data-id');
      if (el.checked) { if (!has(state.implemented, id)) { state.implemented.push(id); } }
      else { toggle(state.implemented, id); }
      persist();
      var card = el.closest('.ctrl-card');
      if (card) { card.setAttribute('data-done', el.checked ? 'true' : 'false'); }
      refreshProgress();
      return;
    }
    if (el.id === 'sort') { state.m.sort = el.value; renderMatrixBody(); return; }
    if (el.id === 'entitySel') { state.entity = parseInt(el.value, 10); persist(); renderStep3(); return; }
    if (el.id === 'sectorSel') { state.sector = parseInt(el.value, 10); persist(); renderStep3(); return; }
    if (el.matches('#assessForm input[type="radio"]')) {
      state.self[el.name] = parseInt(el.value, 10);
      persist();
      updateAssessmentUI();
      return;
    }
  });

  document.addEventListener('input', function (e) {
    if (e.target.id === 'q') {
      state.m.q = e.target.value;
      renderMatrixBody();
    }
  });

  document.addEventListener('submit', function (e) {
    if (e.target.id === 'assessForm') {
      e.preventDefault();
      var keys = ASSESSMENT.map(function (a) { return a.key; });
      var answered = keys.filter(function (k) { return state.self[k] !== undefined; });
      if (answered.length < keys.length) { toast(t('needsAnswers')); return; }
      var counts = { Basic: 0, Intermediate: 0, Advanced: 0 };
      keys.forEach(function (k) { counts[TIERS[state.self[k]].id] += 1; });
      var best = 'Basic', bestN = -1;
      TIERS.forEach(function (x) { if (counts[x.id] >= bestN) { bestN = counts[x.id]; best = x.id; } });
      state.tier = best;
      persist();
      updateAssessmentUI();
      renderStep3();
      var res = $('#assessResult');
      if (res && res.scrollIntoView) { res.scrollIntoView({ block: 'center' }); }
      return;
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeDrawer(); }
  });

  window.addEventListener('hashchange', route);

  /* -------------------------------- Init ------------------------------- */
  saved();
  if (!location.hash) { location.hash = '#overview'; }
  route();

  /* language switch */
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('.lang button');
    if (!btn) { return; }
    var lang = btn.getAttribute('data-lang');
    if (lang === state.lang) { return; }
    state.lang = lang;
    persist();
    render();
  });
})();





