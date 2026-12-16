/* =========================================================================
   Bridging Legislation and Execution — embedded data module
   MSc dissertation artefact, University of Liverpool, Ivan Onofre Tembe
   All records are bilingual objects {en, pt}. No external calls.
   ========================================================================= */
'use strict';

function T(en, pt) { return { en: en, pt: pt }; }

/* --- Legal instruments ------------------------------------------------ */
var INSTRUMENTS = {
  l13:  T('Law 13/2026 (Cybersecurity)', 'Lei 13/2026 (Cibersegurança)'),
  l14:  T('Law 14/2026 (Cybercrimes)', 'Lei 14/2026 (Cibercrimes)'),
  lpdp: T('Draft LPDP (20 Nov 2025)', 'Projeto de LPDP (20 nov. 2025)'),
  l34:  T('Law 34/2014 (Right to Information)', 'Lei 34/2014 (Direito à Informação)')
};

/* --- Controlled vocabularies ----------------------------------------- */
var DIVERGENCE_TYPES = {
  procedural:    T('Procedural', 'Procedimental'),
  definitional:  T('Definitional', 'Definicional'),
  categorical:   T('Categorical', 'Categórico'),
  institutional: T('Institutional', 'Institucional'),
  substantive:   T('Substantive', 'Substantivo')
};

var SEVERITIES = { High: T('High', 'Alta'), Medium: T('Medium', 'Média'), Low: T('Low', 'Baixa') };

var CONTROL_TYPES = {
  governance: T('Governance', 'Governação'),
  process:    T('Process', 'Processo'),
  technical:  T('Technical', 'Técnico')
};

/* --- Maturity tiers --------------------------------------------------- */
var TIERS = [
  {
    id: 'Basic',
    name: T('Basic', 'Básico'),
    desc: T(
      'One to two staff with basic IT literacy and no dedicated data protection role; budget below USD 5,000 per year; informal, ad hoc procedures with no documented policies; spreadsheet-based tooling; informal management oversight with no board reporting.',
      'Um a dois colaboradores com literacia informática básica e sem função dedicada à proteção de dados; orçamento inferior a USD 5 000 por ano; procedimentos informais e ad hoc, sem políticas documentadas; ferramentas baseadas em folhas de cálculo; supervisão informal da gestão, sem reporte ao conselho.'
    )
  },
  {
    id: 'Intermediate',
    name: T('Intermediate', 'Intermédio'),
    desc: T(
      'Three to five staff including at least one with data protection training and a part-time DPO function; budget of USD 5,000 to 25,000 per year; semi-formal documented policies for key processes with periodic review; basic compliance tooling such as ticketing and document management; management-level data protection responsibility with periodic reporting.',
      'Três a cinco colaboradores, incluindo pelo menos um com formação em proteção de dados e uma função de EPD a tempo parcial; orçamento entre USD 5 000 e 25 000 por ano; políticas documentadas semiformais para processos-chave, com revisão periódica; ferramentas básicas de conformidade, como bilhética e gestão documental; responsabilidade de proteção de dados ao nível da gestão, com reporte periódico.'
    )
  },
  {
    id: 'Advanced',
    name: T('Advanced', 'Avançado'),
    desc: T(
      'A dedicated data protection team of three or more FTE with a professionally certified DPO; budget above USD 25,000 per year; fully formalised, audited processes with continuous improvement; a comprehensive GRC, DPIA and breach-management platform; board-level governance, external audit and regulatory engagement.',
      'Equipa dedicada de proteção de dados com três ou mais ETC e um EPD com certificação profissional; orçamento superior a USD 25 000 por ano; processos totalmente formalizados e auditados, com melhoria contínua; plataforma integrada de GRC, AIPD e gestão de violações; governação ao nível do conselho, auditoria externa e relacionamento com o regulador.'
    )
  }
];

/* --- The twelve normative gaps --------------------------------------- */
var GAPS = [
  { id: 'G-01', inst: 'lpdp', type: 'procedural', sev: 'High',
    moz: T('No breach notification timeframe specified', 'Não existe prazo definido para a notificação de violações de dados'),
    bench: T('GDPR Art. 33: 72-hour notification to supervisory authority', 'RGPD Art. 33.º: notificação à autoridade de controlo no prazo de 72 horas'),
    impl: T('Implement incident response procedure with 72-hour escalation', 'Implementar procedimento de resposta a incidentes com escalonamento em 72 horas') },

  { id: 'G-02', inst: 'lpdp', type: 'institutional', sev: 'High',
    moz: T('No independent supervisory authority designated', 'Não foi designada uma autoridade de controlo independente'),
    bench: T('GDPR Art. 51: independent supervisory authority', 'RGPD Art. 51.º: autoridade de controlo independente'),
    impl: T('Establish or designate a data protection authority', 'Criar ou designar uma autoridade de proteção de dados') },

  { id: 'G-03', inst: 'lpdp', type: 'procedural', sev: 'High',
    moz: T('DPIA not prescribed with consultation requirement', 'A AIPD não está prescrita com requisito de consulta'),
    bench: T('GDPR Art. 35 and EDPB Guidelines 01/2021', 'RGPD Art. 35.º e Orientações do CEPD 01/2021'),
    impl: T('Develop DPIA template and consultation protocol', 'Desenvolver modelo de AIPD e protocolo de consulta') },

  { id: 'G-04', inst: 'lpdp', type: 'procedural', sev: 'High',
    moz: T('Cross-border transfer mechanisms absent', 'Ausência de mecanismos de transferência transfronteiriça'),
    bench: T('GDPR Art. 44-49: transfer safeguards', 'RGPD Art. 44.º-49.º: garantias de transferência'),
    impl: T('Adopt standard contractual clauses or adequacy assessment', 'Adotar cláusulas contratuais-tipo ou avaliação de adequação') },

  { id: 'G-05', inst: 'l34', type: 'procedural', sev: 'Medium',
    moz: T('Data subject access right lacks prescribed response timeframe', 'O direito de acesso do titular não tem prazo de resposta prescrito'),
    bench: T('GDPR Art. 15: one-month response period', 'RGPD Art. 15.º: prazo de resposta de um mês'),
    impl: T('Implement subject access request procedure with SLA', 'Implementar procedimento de pedido de acesso com ANS') },

  { id: 'G-06', inst: 'lpdp', type: 'definitional', sev: 'Medium',
    moz: T('Consent standard not operationalised for employment contexts', 'O padrão de consentimento não está operacionalizado no contexto laboral'),
    bench: T('GDPR Recital 43 and Art. 7', 'RGPD Considerando 43 e Art. 7.º'),
    impl: T('Develop employment consent guidelines and opt-out mechanisms', 'Desenvolver orientações sobre consentimento laboral e mecanismos de oposição') },

  { id: 'G-07', inst: 'lpdp', type: 'procedural', sev: 'Medium',
    moz: T('Records of processing not specified in detail', 'Os registos de atividades de tratamento não estão detalhados'),
    bench: T('GDPR Art. 30: required content and format', 'RGPD Art. 30.º: conteúdo e formato exigidos'),
    impl: T('Implement records-of-processing register with prescribed fields', 'Implementar registo de atividades de tratamento com os campos prescritos') },

  { id: 'G-08', inst: 'lpdp', type: 'definitional', sev: 'Medium',
    moz: T('Data Protection Officer role defined but independence not specified', 'O papel do Encarregado de Proteção de Dados está definido, mas a independência não'),
    bench: T('GDPR Art. 37-39: DPO criteria', 'RGPD Art. 37.º-39.º: critérios do EPD'),
    impl: T('Define DPO independence criteria and reporting lines', 'Definir critérios de independência e linhas de reporte do EPD') },

  { id: 'G-09', inst: 'l13', type: 'categorical', sev: 'Medium',
    moz: T('No pseudonymisation requirement or definition', 'Não existe requisito nem definição de pseudonimização'),
    bench: T('Convention 108+ Art. 11 and GDPR Art. 25', 'Convenção 108+ Art. 11.º e RGPD Art. 25.º'),
    impl: T('Introduce pseudonymisation as a recommended security measure', 'Introduzir a pseudonimização como medida de segurança recomendada') },

  { id: 'G-10', inst: 'l14', type: 'substantive', sev: 'High',
    moz: T('Data subject right to compensation not specified', 'O direito de indemnização do titular não está previsto'),
    bench: T('GDPR Art. 82: right to compensation', 'RGPD Art. 82.º: direito de indemnização'),
    impl: T('Enshrine right to compensation in statute with procedural mechanism', 'Consagrar legalmente o direito de indemnização com mecanismo processual') },

  { id: 'G-11', inst: 'lpdp', type: 'substantive', sev: 'High',
    moz: T('No automated decision-making rights provision', 'Não existem disposições sobre direitos relativos a decisões automatizadas'),
    bench: T('GDPR Art. 22: right not to be subject to automated decisions', 'RGPD Art. 22.º: direito a não ficar sujeito a decisões automatizadas'),
    impl: T('Include automated decision-making rights in the draft law', 'Incluir os direitos sobre decisões automatizadas no projeto de lei') },

  { id: 'G-12', inst: 'l13', type: 'procedural', sev: 'Low',
    moz: T('Cybersecurity Fund governance not linked to data protection', 'A governação do Fundo de Cibersegurança não está ligada à proteção de dados'),
    bench: T('Law 13/2026: Fund established without data protection mandate', 'Lei 13/2026: Fundo criado sem mandato de proteção de dados'),
    impl: T('Link Fund governance to data protection oversight functions', 'Ligar a governação do Fundo às funções de supervisão da proteção de dados') }
];

/* --- The twenty controls --------------------------------------------- */
/* tier = minimum tier at which the control applies. Baseline controls
   apply to every tier regardless of the dependency graph.            */
var CONTROLS = [
  { id: 'C-01', tier: 'Basic', type: 'governance', baseline: true, gaps: ['G-07'],
    effort: 5, cost: T('USD 0–1,000', 'USD 0–1 000'), dep: null,
    name: T('Data processing inventory', 'Inventário de atividades de tratamento'),
    desc: T('A single inventory of personal data holdings, systems, owners and lawful bases, maintained by the designated data protection contact and reviewed twice a year.',
            'Inventário único dos acervos de dados pessoais, sistemas, responsáveis e fundamentos de licitude, mantido pelo ponto de contacto designado e revisto semestralmente.') },

  { id: 'C-02', tier: 'Basic', type: 'governance', baseline: true, gaps: ['G-08'],
    effort: 3, cost: T('USD 0–2,000', 'USD 0–2 000'), dep: null,
    name: T('Designated data protection contact (part-time)', 'Ponto de contacto designado para a proteção de dados (tempo parcial)'),
    desc: T('A named individual with a written mandate to receive requests, log incidents and act as the single point of contact for data protection matters, even where the function is only part-time.',
            'Pessoa designada com mandato escrito para receber pedidos, registar incidentes e servir de ponto de contacto único em matéria de proteção de dados, mesmo quando a função é exercida a tempo parcial.') },

  { id: 'C-03', tier: 'Basic', type: 'process', baseline: true, gaps: ['G-01'],
    effort: 8, cost: T('USD 0–2,000', 'USD 0–2 000'), dep: 'C-01',
    name: T('Documented breach response procedure with 72-hour escalation', 'Procedimento documentado de resposta a violações com escalonamento em 72 horas'),
    desc: T('A one-page procedure that defines what counts as a personal data breach, who is called, who decides, and the 72-hour escalation path to the supervisory authority once one is operational.',
            'Procedimento de uma página que define o que constitui uma violação de dados pessoais, quem é contactado, quem decide e o percurso de escalonamento em 72 horas para a autoridade de controlo, logo que esta esteja operacional.') },

  { id: 'C-04', tier: 'Basic', type: 'technical', baseline: true, gaps: ['G-09'],
    effort: 6, cost: T('USD 0–3,000', 'USD 0–3 000'), dep: null,
    name: T('Basic access control and authentication on personal data repositories', 'Controlo de acessos e autenticação básicos nos repositórios de dados pessoais'),
    desc: T('Role-based accounts, unique credentials, multi-factor authentication for remote access, and a quarterly review of who can reach each personal data repository.',
            'Contas por perfil de acesso, credenciais individuais, autenticação multifator no acesso remoto e revisão trimestral de quem pode aceder a cada repositório de dados pessoais.') },

  { id: 'C-05', tier: 'Intermediate', type: 'governance', baseline: false, gaps: ['G-07'],
    effort: 10, cost: T('USD 1,000–3,000', 'USD 1 000–3 000'), dep: 'C-01',
    name: T('Records-of-processing register with GDPR Art. 30 fields', 'Registo de atividades de tratamento com os campos do Art. 30.º do RGPD'),
    desc: T('The inventory is upgraded into a formal register carrying the Art. 30 content set: purposes, categories of data and subjects, recipients, transfers, retention and security measures.',
            'O inventário é elevado a registo formal com o conjunto de conteúdos do Art. 30.º: finalidades, categorias de dados e de titulares, destinatários, transferências, conservação e medidas de segurança.') },

  { id: 'C-06', tier: 'Intermediate', type: 'process', baseline: false, gaps: ['G-05'],
    effort: 6, cost: T('USD 500–2,000', 'USD 500–2 000'), dep: 'C-01',
    name: T('Subject access request procedure with one-month SLA', 'Procedimento de pedidos de acesso com ANS de um mês'),
    desc: T('A published channel, an identity-verification step, a one-month service level with a documented extension route, and a template response in Portuguese.',
            'Canal publicado, passo de verificação de identidade, nível de serviço de um mês com via de prorrogação documentada e resposta-tipo em português.') },

  { id: 'C-07', tier: 'Intermediate', type: 'process', baseline: false, gaps: ['G-03'],
    effort: 12, cost: T('USD 1,000–4,000', 'USD 1 000–4 000'), dep: 'C-05',
    name: T('DPIA template and screening criteria', 'Modelo de AIPD e critérios de triagem'),
    desc: T('Screening criteria that decide when an assessment is required, a DPIA template with a risk matrix, and a consultation protocol for residual high risk.',
            'Critérios de triagem que determinam quando é exigida uma avaliação, modelo de AIPD com matriz de risco e protocolo de consulta para risco residual elevado.') },

  { id: 'C-08', tier: 'Intermediate', type: 'governance', baseline: false, gaps: ['G-06'],
    effort: 8, cost: T('USD 500–2,000', 'USD 500–2 000'), dep: 'C-01',
    name: T('Employee consent and workplace monitoring guidance', 'Orientações sobre consentimento laboral e monitorização no local de trabalho'),
    desc: T('Guidance establishing that consent is rarely a valid basis in employment, with alternative bases, opt-out mechanisms and rules for monitoring, CCTV and biometric timekeeping.',
            'Orientações que estabelecem que o consentimento raramente é fundamento válido em contexto laboral, com fundamentos alternativos, mecanismos de oposição e regras para monitorização, videovigilância e controlo biométrico de assiduidade.') },

  { id: 'C-09', tier: 'Intermediate', type: 'governance', baseline: false, gaps: ['G-08'],
    effort: 7, cost: T('USD 500–2,000', 'USD 500–2 000'), dep: 'C-02',
    name: T('DPO independence charter and reporting lines', 'Carta de independência e linhas de reporte do EPD'),
    desc: T('A board-approved charter giving the DPO direct reporting to the top of the organisation, protection from dismissal for performing the role, and no conflicting operational duties.',
            'Carta aprovada pelo conselho que confere ao EPD reporte direto ao topo da organização, proteção contra despedimento no exercício da função e ausência de funções operacionais conflituantes.') },

  { id: 'C-10', tier: 'Intermediate', type: 'technical', baseline: false, gaps: ['G-09'],
    effort: 15, cost: T('USD 2,000–6,000', 'USD 2 000–6 000'), dep: 'C-04',
    name: T('Pseudonymisation standard for test and analytics environments', 'Norma de pseudonimização para ambientes de teste e analítica'),
    desc: T('A written standard requiring that production personal data is replaced by key-coded identifiers before it reaches test, training or analytics environments.',
            'Norma escrita que exige a substituição de dados pessoais de produção por identificadores codificados antes da sua utilização em ambientes de teste, formação ou analítica.') },

  { id: 'C-11', tier: 'Intermediate', type: 'process', baseline: false, gaps: ['G-10'],
    effort: 6, cost: T('USD 500–2,000', 'USD 500–2 000'), dep: 'C-06',
    name: T('Complaint and remedy intake procedure', 'Procedimento de receção de reclamações e vias de recurso'),
    desc: T('A documented route for complaints and remedy requests, with acknowledgement, investigation, response times and escalation to the supervisory authority.',
            'Via documentada para reclamações e pedidos de reparação, com acusação de receção, investigação, prazos de resposta e escalonamento para a autoridade de controlo.') },

  { id: 'C-12', tier: 'Intermediate', type: 'process', baseline: false, gaps: ['G-07'],
    effort: 6, cost: T('USD 500–1,500', 'USD 500–1 500'), dep: 'C-05',
    name: T('Retention and disposal schedule for personal data', 'Calendário de conservação e eliminação de dados pessoais'),
    desc: T('Retention periods set per processing activity against legal and operational need, with a disposal method, an owner and an annual verification.',
            'Prazos de conservação definidos por atividade de tratamento face à necessidade legal e operacional, com método de eliminação, responsável e verificação anual.') },

  { id: 'C-13', tier: 'Intermediate', type: 'governance', baseline: false, gaps: ['G-06'],
    effort: 10, cost: T('USD 1,000–3,000', 'USD 1 000–3 000'), dep: 'C-01',
    name: T('Staff data protection awareness and training programme', 'Programa de sensibilização e formação em proteção de dados'),
    desc: T('Induction and annual refresher training, in Portuguese and in local languages where needed, with completion recorded and tested rather than assumed.',
            'Formação de acolhimento e reciclagem anual, em português e nas línguas locais quando necessário, com conclusão registada e avaliada, em vez de presumida.') },

  { id: 'C-14', tier: 'Intermediate', type: 'process', baseline: false, gaps: ['G-01'],
    effort: 5, cost: T('USD 500–1,500', 'USD 500–1 500'), dep: 'C-03',
    name: T('Breach and incident register with regulatory reporting log', 'Registo de violações e incidentes com histórico de notificações à autoridade'),
    desc: T('Every incident logged with discovery time, decision, notification time and outcome, giving an auditable record of the 72-hour test being applied.',
            'Todos os incidentes registados com hora de deteção, decisão, hora de notificação e desfecho, produzindo um registo auditável da aplicação do teste das 72 horas.') },

  { id: 'C-15', tier: 'Advanced', type: 'governance', baseline: false, gaps: ['G-04'],
    effort: 15, cost: T('USD 5,000–15,000', 'USD 5 000–15 000'), dep: 'C-05',
    name: T('Cross-border transfer register and standard contractual clauses', 'Registo de transferências transfronteiriças e cláusulas contratuais-tipo'),
    desc: T('A register of every transfer outside Mozambique, with a transfer impact assessment and standard contractual clauses attached to each supplier or group arrangement.',
            'Registo de todas as transferências para fora de Moçambique, com avaliação de impacto da transferência e cláusulas contratuais-tipo anexas a cada fornecedor ou acordo intragrupo.') },

  { id: 'C-16', tier: 'Advanced', type: 'process', baseline: false, gaps: ['G-10'],
    effort: 12, cost: T('USD 2,000–8,000', 'USD 2 000–8 000'), dep: 'C-11',
    name: T('Compensation and remedy procedure', 'Procedimento de indemnização e reparação'),
    desc: T('A route from complaint to compensation decision, with evidentiary standards, a materiality threshold and a documented settlement mandate.',
            'Percurso da reclamação até à decisão de indemnização, com padrões probatórios, limiar de materialidade e mandato de acordo documentado.') },

  { id: 'C-17', tier: 'Advanced', type: 'process', baseline: false, gaps: ['G-11'],
    effort: 14, cost: T('USD 3,000–10,000', 'USD 3 000–10 000'), dep: 'C-05',
    name: T('Automated decision-making register and human-review procedure', 'Registo de decisões automatizadas e procedimento de revisão humana'),
    desc: T('Each automated decision that produces legal or similarly significant effects is registered, with logic disclosure, a human-review route and an objection mechanism.',
            'Cada decisão automatizada com efeitos jurídicos ou significativamente similares é registada, com divulgação da lógica, via de revisão humana e mecanismo de oposição.') },

  { id: 'C-18', tier: 'Advanced', type: 'governance', baseline: false, gaps: ['G-02'],
    effort: 10, cost: T('USD 2,000–6,000', 'USD 2 000–6 000'), dep: 'C-05',
    name: T('Supervisory authority engagement protocol', 'Protocolo de relacionamento com a autoridade de controlo'),
    desc: T('Named contacts, standing quarterly returns, a prior-consultation route and a documented procedure for inspections, so that engagement does not depend on personal relationships.',
            'Contactos designados, reportes trimestrais regulares, via de consulta prévia e procedimento documentado para inspeções, para que o relacionamento não dependa de relações pessoais.') },

  { id: 'C-19', tier: 'Advanced', type: 'governance', baseline: false, gaps: ['G-12'],
    effort: 6, cost: T('USD 1,000–3,000', 'USD 1 000–3 000'), dep: 'C-18',
    name: T('Cybersecurity Fund data protection reporting line', 'Linha de reporte de proteção de dados para o Fundo de Cibersegurança'),
    desc: T('A standing reporting line from the data protection function into the Fund governance cycle, so that funded security measures are assessed for data protection effect.',
            'Linha de reporte permanente da função de proteção de dados para o ciclo de governação do Fundo, para que as medidas de segurança financiadas sejam avaliadas quanto ao seu efeito na proteção de dados.') },

  { id: 'C-20', tier: 'Advanced', type: 'process', baseline: false, gaps: ['G-01', 'G-03', 'G-07'],
    effort: 18, cost: T('USD 6,000–20,000', 'USD 6 000–20 000'), dep: 'C-14',
    name: T('Annual independent audit and assurance review', 'Auditoria independente e revisão de garantia anual'),
    desc: T('An external review of the register, the breach record and a sample of assessments, reported to the board with tracked remedial actions.',
            'Revisão externa do registo, do historial de violações e de uma amostra de avaliações, reportada ao conselho com ações corretivas acompanhadas.') }
];

/* --- Self-assessment questionnaire ----------------------------------- */
var ASSESSMENT = [
  { key: 'personnel',
    q: T('How many staff work on data protection, and how are they trained?', 'Quantos colaboradores trabalham em proteção de dados e como estão formados?'),
    opts: [
      T('One to two staff with basic IT literacy, no dedicated role', 'Um a dois colaboradores com literacia informática básica, sem função dedicada'),
      T('Three to five staff, at least one trained in data protection', 'Três a cinco colaboradores, pelo menos um com formação em proteção de dados'),
      T('A dedicated team of three or more FTE with a certified DPO', 'Equipa dedicada de três ou mais ETC com EPD certificado')
    ] },
  { key: 'budget',
    q: T('What is the annual budget for data protection and information security?', 'Qual é o orçamento anual para proteção de dados e segurança da informação?'),
    opts: [
      T('Under USD 5,000 per year', 'Inferior a USD 5 000 por ano'),
      T('USD 5,000 to 25,000 per year', 'Entre USD 5 000 e 25 000 por ano'),
      T('Above USD 25,000 per year', 'Superior a USD 25 000 por ano')
    ] },
  { key: 'process',
    q: T('How formalised are your written procedures?', 'Qual é o grau de formalização dos vossos procedimentos escritos?'),
    opts: [
      T('Informal and ad hoc, with no documented policies', 'Informais e ad hoc, sem políticas documentadas'),
      T('Documented policies for key processes, reviewed periodically', 'Políticas documentadas para processos-chave, revistas periodicamente'),
      T('Fully formalised, audited processes with continuous improvement', 'Processos totalmente formalizados e auditados, com melhoria contínua')
    ] },
  { key: 'tooling',
    q: T('Which tools support your compliance work?', 'Que ferramentas apoiam o trabalho de conformidade?'),
    opts: [
      T('Spreadsheets and shared drives', 'Folhas de cálculo e pastas partilhadas'),
      T('Basic compliance tooling: ticketing and document management', 'Ferramentas básicas de conformidade: bilhética e gestão documental'),
      T('A GRC, DPIA and breach-management platform', 'Plataforma de GRC, AIPD e gestão de violações')
    ] },
  { key: 'governance',
    q: T('How is data protection governed at management level?', 'Como é governada a proteção de dados ao nível da gestão?'),
    opts: [
      T('Informal oversight, no reporting to the board', 'Supervisão informal, sem reporte ao conselho'),
      T('Management-level responsibility with periodic reporting', 'Responsabilidade ao nível da gestão, com reporte periódico'),
      T('Board-level governance, external audit and regulatory engagement', 'Governação ao nível do conselho, auditoria externa e relacionamento com o regulador')
    ] }
];

/* --- Entity profile -------------------------------------------------- */
var ENTITY_TYPES = [
  T('Public sector', 'Setor público'),
  T('Private sector', 'Setor privado'),
  T('SME', 'PME'),
  T('Mobile money operator', 'Operador de dinheiro móvel')
];

var SECTORS = [
  T('Public administration', 'Administração pública'),
  T('Finance and banking', 'Finanças e banca'),
  T('Telecommunications', 'Telecomunicações'),
  T('Health', 'Saúde'),
  T('Education', 'Educação'),
  T('Retail and e-commerce', 'Comércio e comércio eletrónico'),
  T('NGO and development', 'ONG e cooperação para o desenvolvimento'),
  T('Other', 'Outro')
];

