const STORAGE_KEY = 'DEMO_WHATSAPP_CRM_Q1_2026';

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Relatório WhatsApp • Grupo Boticário')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/**
 * Execute esta função manualmente no editor do Apps Script caso queira
 * restaurar os dados fictícios originais depois de fazer testes.
 */
function resetarDadosDemo() {
  PropertiesService.getScriptProperties().deleteProperty(STORAGE_KEY);
}

function getEstadoDemo_() {
  const props = PropertiesService.getScriptProperties();
  const salvo = props.getProperty(STORAGE_KEY);
  if (salvo) {
    return JSON.parse(salvo);
  }
  const inicial = criarBaseFicticiaInicial_();
  props.setProperty(STORAGE_KEY, JSON.stringify(inicial));
  return inicial;
}

function salvarEstadoDemo_(estado) {
  PropertiesService.getScriptProperties().setProperty(STORAGE_KEY, JSON.stringify(estado));
}

function criarBaseFicticiaInicial_() {
  return {
    orcamentoGeral: 2400000,
    observacaoGeral: 'Budget anual aprovado para ciclo FY26 (Revisão Q1 - Março/2026)',
    orcamentosJornadas: [
      { rowIdx: 1, jornada: 'CARRINHO ABANDONADO', orcamento: 480000, observacao: 'Régua always-on multicanal com prioridade Tier 1', atualizadoEm: '12/03/2026' },
      { rowIdx: 2, jornada: 'SEMANA DO CONSUMIDOR', orcamento: 360000, observacao: 'Disparos promocionais de março com cupons progressivos', atualizadoEm: '04/03/2026' },
      { rowIdx: 3, jornada: 'RECOMPRA & REPOSIÇÃO', orcamento: 410000, observacao: 'Gatilho preditivo de fim de frasco (45/60 dias)', atualizadoEm: '18/02/2026' },
      { rowIdx: 4, jornada: 'CLUBE FIDELIDADE & PONTOS', orcamento: 320000, observacao: 'Aviso de expiração de pontos e upgrade de nível', atualizadoEm: '01/03/2026' },
      { rowIdx: 5, jornada: 'BOAS-VINDAS & 2ª COMPRA', orcamento: 290000, observacao: 'Onboarding de novos cadastros CRM', atualizadoEm: '15/01/2026' },
      { rowIdx: 6, jornada: 'REATIVAÇÃO BASE INATIVA', orcamento: 260000, observacao: 'Winback 180+ dias com oferta personalizada', atualizadoEm: '22/02/2026' }
    ],
    jornadasBase: [
      {
        jornada: 'CARRINHO ABANDONADO', responsavel: 'Mariana Costa', status: 'Ativa', bu: 'BOT', time: 'RENTABILIZAÇÃO', template: 'Marketing',
        enviosNum: 425000, entregasNum: 412250, pedidosNum: 18420, investimentoNum: 136000, receitaNum: 3420000,
        deltaEnviosPct: 14.2, deltaReceitaPct: 22.8, deltaRoasPct: 7.5, diasSobrevivencia: '284 dias'
      },
      {
        jornada: 'SEMANA DO CONSUMIDOR', responsavel: 'Rafael Mendes', status: 'Pontual', bu: 'BOT', time: 'ALCANCE', template: 'Marketing',
        enviosNum: 380000, entregasNum: 364800, pedidosNum: 12150, investimentoNum: 121600, receitaNum: 2380000,
        deltaEnviosPct: 18.5, deltaReceitaPct: 26.4, deltaRoasPct: 6.7, diasSobrevivencia: 'Pontual'
      },
      {
        jornada: 'RECOMPRA & REPOSIÇÃO', responsavel: 'Camila Rocha', status: 'Ativa', bu: 'EUD', time: 'RENTABILIZAÇÃO', template: 'Misto',
        enviosNum: 290000, entregasNum: 281300, pedidosNum: 9840, investimentoNum: 84100, receitaNum: 1790000,
        deltaEnviosPct: 9.8, deltaReceitaPct: 19.1, deltaRoasPct: 8.4, diasSobrevivencia: '310 dias'
      },
      {
        jornada: 'CLUBE FIDELIDADE & PONTOS', responsavel: 'Lucas Almeida', status: 'Ativa', bu: 'BOT', time: 'FIDELIDADE', template: 'Utility',
        enviosNum: 510000, entregasNum: 499800, pedidosNum: 8920, investimentoNum: 45900, receitaNum: 1240000,
        deltaEnviosPct: 21.0, deltaReceitaPct: 31.5, deltaRoasPct: 8.7, diasSobrevivencia: '340 dias'
      },
      {
        jornada: 'BOAS-VINDAS & 2ª COMPRA', responsavel: 'Beatriz Nunes', status: 'Ativa', bu: 'QDB', time: 'FIDELIDADE', template: 'Marketing',
        enviosNum: 215000, entregasNum: 206400, pedidosNum: 6180, investimentoNum: 68800, receitaNum: 985000,
        deltaEnviosPct: 11.4, deltaReceitaPct: 15.2, deltaRoasPct: 3.4, diasSobrevivencia: '265 dias'
      },
      {
        jornada: 'REATIVAÇÃO BASE INATIVA', responsavel: 'Thiago Prado', status: 'Ativa', bu: 'EUD', time: 'ALCANCE', template: 'Marketing',
        enviosNum: 185000, entregasNum: 173900, pedidosNum: 4120, investimentoNum: 59200, receitaNum: 760000,
        deltaEnviosPct: -4.2, deltaReceitaPct: 5.8, deltaRoasPct: 10.4, diasSobrevivencia: '295 dias'
      },
      {
        jornada: 'STATUS PEDIDO & PICKUP LOJA', responsavel: 'Fernanda Lima', status: 'Ativa', bu: 'BBOX', time: 'PROJETOS', template: 'Utility',
        enviosNum: 310000, entregasNum: 305350, pedidosNum: 3290, investimentoNum: 27900, receitaNum: 495000,
        deltaEnviosPct: 16.0, deltaReceitaPct: 24.0, deltaRoasPct: 6.9, diasSobrevivencia: '365 dias'
      },
      {
        jornada: 'DROP LANÇAMENTOS VIP', responsavel: 'Gustavo Pires', status: 'Ativa', bu: 'QDB', time: 'ALCANCE', template: 'Misto',
        enviosNum: 127000, entregasNum: 121920, pedidosNum: 2410, investimentoNum: 40700, receitaNum: 358500,
        deltaEnviosPct: 8.3, deltaReceitaPct: 12.7, deltaRoasPct: 4.1, diasSobrevivencia: '240 dias'
      },
      {
        jornada: 'ANIVERSARIANTES DO MÊS', responsavel: 'Mariana Costa', status: 'Pausada', bu: 'BBOX', time: 'FIDELIDADE', template: 'Marketing',
        enviosNum: 0, entregasNum: 0, pedidosNum: 0, investimentoNum: 0, receitaNum: 0,
        deltaEnviosPct: 0, deltaReceitaPct: 0, deltaRoasPct: 0, diasSobrevivencia: 'Pausada'
      }
    ],
    governanca: [
      { rowIdx: 1, jornada: 'CARRINHO ABANDONADO', responsavel: 'Mariana Costa', bu: 'BOT', frente: 'Rentabilização', tipoTemplate: 'Marketing', status: 'Ativa', dataInicio: '05/01/2026', dataFim: '' },
      { rowIdx: 2, jornada: 'SEMANA DO CONSUMIDOR', responsavel: 'Rafael Mendes', bu: 'BOT', frente: 'Alcance', tipoTemplate: 'Marketing', status: 'Pontual', dataInicio: '09/03/2026', dataFim: '22/03/2026' },
      { rowIdx: 3, jornada: 'RECOMPRA & REPOSIÇÃO', responsavel: 'Camila Rocha', bu: 'EUD', frente: 'Rentabilização', tipoTemplate: 'Misto', status: 'Ativa', dataInicio: '12/01/2026', dataFim: '' },
      { rowIdx: 4, jornada: 'CLUBE FIDELIDADE & PONTOS', responsavel: 'Lucas Almeida', bu: 'BOT', frente: 'Fidelidade', tipoTemplate: 'Utility', status: 'Ativa', dataInicio: '02/01/2026', dataFim: '' },
      { rowIdx: 5, jornada: 'BOAS-VINDAS & 2ª COMPRA', responsavel: 'Beatriz Nunes', bu: 'QDB', frente: 'Fidelidade', tipoTemplate: 'Marketing', status: 'Ativa', dataInicio: '15/01/2026', dataFim: '' },
      { rowIdx: 6, jornada: 'REATIVAÇÃO BASE INATIVA', responsavel: 'Thiago Prado', bu: 'EUD', frente: 'Alcance', tipoTemplate: 'Marketing', status: 'Ativa', dataInicio: '20/01/2026', dataFim: '' },
      { rowIdx: 7, jornada: 'STATUS PEDIDO & PICKUP LOJA', responsavel: 'Fernanda Lima', bu: 'BBOX', frente: 'Projetos', tipoTemplate: 'Utility', status: 'Ativa', dataInicio: '08/01/2026', dataFim: '' },
      { rowIdx: 8, jornada: 'DROP LANÇAMENTOS VIP', responsavel: 'Gustavo Pires', bu: 'QDB', frente: 'Alcance', tipoTemplate: 'Misto', status: 'Ativa', dataInicio: '03/02/2026', dataFim: '' },
      { rowIdx: 9, jornada: 'ANIVERSARIANTES DO MÊS', responsavel: 'Mariana Costa', bu: 'BBOX', frente: 'Fidelidade', tipoTemplate: 'Marketing', status: 'Pausada', dataInicio: '10/01/2026', dataFim: '28/02/2026' },
      { rowIdx: 10, jornada: 'DIA DAS MÃES • PRÉ-VENDA', responsavel: 'Rafael Mendes', bu: 'MULTI', frente: 'Rentabilização', tipoTemplate: 'Marketing', status: 'Em Construção', dataInicio: '20/04/2026', dataFim: '10/05/2026' }
    ],
    notasReport: [
      {
        rowIdx: 1, dataReuniao: '25/03/2026', dataRegistro: '25/03/2026 17:40',
        marcas: 'O Boticário, Eudora', campanhas: 'SEMANA DO CONSUMIDOR', time: 'Alcance',
        status: 'Concluído', responsavel: 'Rafael Mendes',
        atualizacao: 'Fechamento da Semana do Consumidor superou a meta de receita em +18%, mantendo ROAS médio de 19,5x com baixa taxa de bloqueio (<0,4%).'
      },
      {
        rowIdx: 2, dataReuniao: '20/03/2026', dataRegistro: '20/03/2026 11:15',
        marcas: 'O Boticário', campanhas: 'CARRINHO ABANDONADO', time: 'Rentabilização',
        status: 'Otimizado', responsavel: 'Mariana Costa',
        atualizacao: 'Reduzimos a janela do 1º disparo de 2h para 45min após abandono no app. Conversão incremental subiu +1,4 p.p. sem aumentar custo por envio.'
      },
      {
        rowIdx: 3, dataReuniao: '14/03/2026', dataRegistro: '14/03/2026 16:05',
        marcas: 'Beautybox', campanhas: 'ANIVERSARIANTES DO MÊS', time: 'Fidelidade',
        status: 'Ponto de Atenção', responsavel: 'Mariana Costa',
        atualizacao: 'Régua pausada temporariamente para migração do catálogo de brindes e revisão de template junto à Meta. Retorno previsto para 05/04.'
      }
    ],
    projetos: [
      {
        id: 'PRJ-01', projeto: 'Carrossel Interativo com Recomendação IA', marca: 'O Boticário', time: 'Projetos',
        status: 'Em Andamento', prazo: '18/04/2026', responsavel: 'Fernanda Lima',
        linkMateriais: 'https://www.linkedin.com',
        descricao: 'Integração do motor de recomendação personalizada dentro de templates de carrossel no WhatsApp para clientes recorrentes.'
      },
      {
        id: 'PRJ-02', projeto: 'Teste A/B Horário de Disparo & Frequency Cap', marca: 'Multi-Marca', time: 'Rentabilização',
        status: 'Em Teste', prazo: '04/04/2026', responsavel: 'Mariana Costa',
        linkMateriais: 'https://www.linkedin.com',
        descricao: 'Validação de regra anti-fadiga (máx. 2 mensagens/semana entre BUs) e envio dinâmico no horário de maior abertura individual.'
      },
      {
        id: 'PRJ-03', projeto: 'Régua Omnichannel Pickup em Loja (Click & Collect)', marca: 'Beautybox', time: 'Fidelidade',
        status: 'Concluído', prazo: '10/03/2026', responsavel: 'Lucas Almeida',
        linkMateriais: 'https://www.linkedin.com',
        descricao: 'Notificação Utility com QR Code de retirada e cupom cross-sell válido apenas na loja física durante a retirada do pedido.'
      }
    ]
  };
}

// =========================================================================
// ENDPOINTS CHAMADOS PELO FRONTEND (google.script.run)
// =========================================================================

function getDashboardData(filtros) {
  filtros = filtros || {};
  const db = getEstadoDemo_();
  const fBUs = filtros.bus || [];
  const fCamps = filtros.campanhas || [];
  const fTpls = filtros.templates || [];

  let fatorData = 1.0;
  if (filtros.dataInicio && filtros.dataFim) {
    const d1 = new Date(filtros.dataInicio);
    const d2 = new Date(filtros.dataFim);
    const diffDays = Math.max(1, Math.round((d2 - d1) / (1000 * 60 * 60 * 24)) + 1);
    fatorData = Math.min(1.5, Math.max(0.05, diffDays / 86));
  }

  const todasJornadas = db.jornadasBase.map(j => {
    const env = Math.round(j.enviosNum * fatorData);
    const ent = Math.round(j.entregasNum * fatorData);
    const ped = Math.round(j.pedidosNum * fatorData);
    const inv = +(j.investimentoNum * fatorData).toFixed(2);
    const rec = +(j.receitaNum * fatorData).toFixed(2);
    const roas = inv > 0 ? rec / inv : 0;
    const txEnt = env > 0 ? (ent / env) * 100 : 0;
    const txConv = ent > 0 ? (ped / ent) * 100 : 0;

    return {
      jornada: j.jornada,
      responsavel: j.responsavel,
      status: j.status,
      bu: j.bu,
      time: j.time,
      template: j.template,
      enviosNum: env,
      entregasNum: ent,
      pedidosNum: ped,
      investimentoNum: inv,
      receitaNum: rec,
      roasNum: roas,
      envios: formatCompactNum_(env),
      entregas: formatCompactNum_(ent),
      pedidos: ped.toLocaleString('pt-BR'),
      investimento: formatCompactBRL_(inv),
      receita: formatCompactBRL_(rec),
      roas: roas > 0 ? roas.toFixed(1).replace('.', ',') + 'x' : '-',
      diasSobrevivencia: j.diasSobrevivencia,
      taxaEntrega: txEnt > 0 ? txEnt.toFixed(1).replace('.', ',') + '%' : '-',
      taxaConversao: txConv > 0 ? txConv.toFixed(2).replace('.', ',') + '%' : '-',
      deltaEnviosPct: j.deltaEnviosPct,
      deltaReceitaPct: j.deltaReceitaPct,
      deltaRoasPct: j.deltaRoasPct
    };
  });

  const filtradas = todasJornadas.filter(j => {
    if (fBUs.length > 0 && fBUs.indexOf(j.bu) === -1) return false;
    if (fCamps.length > 0 && fCamps.indexOf(j.jornada) === -1) return false;
    if (fTpls.length > 0 && !fTpls.some(t => j.template.toUpperCase().indexOf(t.toUpperCase()) !== -1)) return false;
    return true;
  });

  const totRec = filtradas.reduce((s, x) => s + x.receitaNum, 0);
  const totInv = filtradas.reduce((s, x) => s + x.investimentoNum, 0);
  const totEnv = filtradas.reduce((s, x) => s + x.enviosNum, 0);
  const roasGeral = totInv > 0 ? (totRec / totInv) : 0;

  const orcamentoFY = db.orcamentoGeral;
  const saldoYTD = Math.max(0, orcamentoFY - totInv);
  const atgPct = orcamentoFY > 0 ? (totInv / orcamentoFY) * 100 : 0;

  const diasDecorridos = Math.max(1, Math.round(86 * fatorData));
  const invMedioDia = totInv / diasDecorridos;
  const diasSobrev = invMedioDia > 0 ? Math.round(saldoYTD / invMedioDia) : 279;
  const mesesSobrev = (diasSobrev / 30).toFixed(1).replace('.', ',') + ' meses';

  const porTpl = { Marketing: { env: 0, rec: 0, inv: 0 }, Utility: { env: 0, rec: 0, inv: 0 }, Misto: { env: 0, rec: 0, inv: 0 } };
  filtradas.forEach(j => {
    const k = porTpl[j.template] ? j.template : 'Marketing';
    porTpl[k].env += j.enviosNum;
    porTpl[k].rec += j.receitaNum;
    porTpl[k].inv += j.investimentoNum;
  });

  const custoMkt = porTpl.Marketing.env > 0 ? porTpl.Marketing.inv / porTpl.Marketing.env : 0.32;
  const custoUtil = porTpl.Utility.env > 0 ? porTpl.Utility.inv / porTpl.Utility.env : 0.09;

  const marcas = {};
  ['BOT', 'EUD', 'BBOX', 'QDB'].forEach(sigla => {
    marcas[sigla] = buildGrupo_(todasJornadas.filter(j => j.bu === sigla));
  });

  const times = {};
  [
    { key: 'RENTABILIZACAO', nome: 'RENTABILIZAÇÃO' },
    { key: 'FIDELIDADE', nome: 'FIDELIDADE' },
    { key: 'ALCANCE', nome: 'ALCANCE' },
    { key: 'PROJETOS', nome: 'PROJETOS' }
  ].forEach(t => {
    times[t.key] = buildGrupo_(todasJornadas.filter(j => j.time === t.nome));
  });

  const seriesJornadas = {};
  todasJornadas.forEach(j => {
    seriesJornadas[j.jornada] = gerarSeriesTemporais_(j);
  });

  return {
    opcoesFiltros: {
      bus: ['BOT', 'EUD', 'BBOX', 'QDB'],
      campanhas: todasJornadas.map(j => j.jornada),
      templates: ['Marketing', 'Utility', 'Misto']
    },
    kpis: {
      receitaCaptada: formatCompactBRL_(totRec),
      investimento: formatCompactBRL_(totInv),
      investimentoMedioDia: 'R$ ' + Math.round(invMedioDia).toLocaleString('pt-BR') + '/dia',
      sobrevivenciaMeses: mesesSobrev,
      sobrevivenciaDias: diasSobrev + ' dias de fôlego no ritmo Q1',
      roasGeral: roasGeral > 0 ? roasGeral.toFixed(2).replace('.', ',') + 'x' : '-',
      totalEnvios: formatCompactNum_(totEnv),
      orcamento: formatCompactBRL_(orcamentoFY),
      saldoYTD: formatCompactBRL_(saldoYTD),
      atgPct: atgPct.toFixed(2).replace('.', ',') + '%',
      custoEnvioMkt: 'R$ ' + custoMkt.toFixed(2).replace('.', ','),
      custoEnvioUtility: 'R$ ' + custoUtil.toFixed(2).replace('.', ','),
      tendencias: {
        deltaReceitaPct: 21.4,
        deltaInvestimentoPct: 12.8,
        deltaRoasPct: 7.6,
        deltaEnviosPct: 14.9
      }
    },
    enviosPorTemplate: {
      labels: ['Marketing', 'Utility', 'Misto'],
      data: [porTpl.Marketing.env, porTpl.Utility.env, porTpl.Misto.env]
    },
    roasPorTemplate: {
      labels: ['Marketing', 'Utility', 'Misto'],
      data: [
        porTpl.Marketing.inv > 0 ? +(porTpl.Marketing.rec / porTpl.Marketing.inv).toFixed(1) : 0,
        porTpl.Utility.inv > 0 ? +(porTpl.Utility.rec / porTpl.Utility.inv).toFixed(1) : 0,
        porTpl.Misto.inv > 0 ? +(porTpl.Misto.rec / porTpl.Misto.inv).toFixed(1) : 0
      ]
    },
    tabelaRentabilizacao: filtradas,
    seriesJornadas: seriesJornadas,
    orcamentos: {
      orcamentoGeral: db.orcamentoGeral,
      observacaoGeral: db.observacaoGeral,
      jornadas: db.orcamentosJornadas
    },
    governanca: db.governanca,
    notasReport: db.notasReport,
    projetos: db.projetos,
    marcas: marcas,
    times: times
  };
}

function salvarOrcamentoGeral(payload) {
  const db = getEstadoDemo_();
  db.orcamentoGeral = Number(payload.orcamentoGeral) || 0;
  db.observacaoGeral = payload.observacao || '';
  salvarEstadoDemo_(db);
  return true;
}

function salvarOrcamentoJornada(payload) {
  const db = getEstadoDemo_();
  if (payload.rowIdx) {
    const idx = db.orcamentosJornadas.findIndex(x => String(x.rowIdx) === String(payload.rowIdx));
    if (idx >= 0) {
      db.orcamentosJornadas[idx] = {
        rowIdx: Number(payload.rowIdx),
        jornada: payload.jornada,
        orcamento: Number(payload.orcamento),
        observacao: payload.observacao || '',
        atualizadoEm: '27/03/2026'
      };
    }
  } else {
    db.orcamentosJornadas.push({
      rowIdx: Date.now(),
      jornada: payload.jornada,
      orcamento: Number(payload.orcamento),
      observacao: payload.observacao || '',
      atualizadoEm: '27/03/2026'
    });
  }
  salvarEstadoDemo_(db);
  return true;
}

function excluirOrcamentoJornada(rowIdx) {
  const db = getEstadoDemo_();
  db.orcamentosJornadas = db.orcamentosJornadas.filter(x => String(x.rowIdx) !== String(rowIdx));
  salvarEstadoDemo_(db);
  return true;
}

function salvarGovernancaJornada(payload) {
  const db = getEstadoDemo_();
  if (payload.rowIdx) {
    const idx = db.governanca.findIndex(x => String(x.rowIdx) === String(payload.rowIdx));
    if (idx >= 0) {
      db.governanca[idx] = Object.assign({}, payload, { rowIdx: Number(payload.rowIdx) });
    }
  } else {
    db.governanca.unshift(Object.assign({}, payload, { rowIdx: Date.now() }));
  }
  salvarEstadoDemo_(db);
  return db.governanca;
}

function excluirGovernancaJornada(rowIdx) {
  const db = getEstadoDemo_();
  db.governanca = db.governanca.filter(x => String(x.rowIdx) !== String(rowIdx));
  salvarEstadoDemo_(db);
  return db.governanca;
}

function salvarNotaSemanal(payload) {
  const db = getEstadoDemo_();
  const registro = Object.assign({}, payload, { dataRegistro: '27/03/2026 14:30' });
  if (payload.rowIdx) {
    const idx = db.notasReport.findIndex(x => String(x.rowIdx) === String(payload.rowIdx));
    if (idx >= 0) {
      db.notasReport[idx] = Object.assign({}, registro, { rowIdx: Number(payload.rowIdx) });
    }
  } else {
    db.notasReport.unshift(Object.assign({}, registro, { rowIdx: Date.now() }));
  }
  salvarEstadoDemo_(db);
  return db.notasReport;
}

function excluirNotaSemanal(rowIdx) {
  const db = getEstadoDemo_();
  db.notasReport = db.notasReport.filter(x => String(x.rowIdx) !== String(rowIdx));
  salvarEstadoDemo_(db);
  return db.notasReport;
}

function salvarProjeto(payload) {
  const db = getEstadoDemo_();
  const novo = Object.assign({}, payload, { id: 'PRJ-0' + (db.projetos.length + 1) });
  db.projetos.unshift(novo);
  salvarEstadoDemo_(db);
  return db.projetos;
}

// =========================================================================
// FUNÇÕES AUXILIARES DE FORMATAÇÃO E SÉRIES TEMPORAIS
// =========================================================================

function formatCompactBRL_(v) {
  if (!v || v <= 0) return 'R$ 0';
  if (v >= 1e6) return 'R$ ' + (v / 1e6).toFixed(2).replace('.', ',') + ' mi';
  if (v >= 1e3) return 'R$ ' + (v / 1e3).toFixed(1).replace('.', ',') + ' mil';
  return 'R$ ' + Math.round(v).toLocaleString('pt-BR');
}

function formatCompactNum_(v) {
  if (!v || v <= 0) return '0';
  if (v >= 1e6) return (v / 1e6).toFixed(2).replace('.', ',') + ' mi';
  if (v >= 1e3) return (v / 1e3).toFixed(0) + ' mil';
  return Math.round(v).toLocaleString('pt-BR');
}

function buildGrupo_(lista) {
  const r = lista.reduce((s, x) => s + x.receitaNum, 0);
  const i = lista.reduce((s, x) => s + x.investimentoNum, 0);
  const e = lista.reduce((s, x) => s + x.enviosNum, 0);
  const ent = lista.reduce((s, x) => s + x.entregasNum, 0);
  const ped = lista.reduce((s, x) => s + x.pedidosNum, 0);
  const roas = i > 0 ? (r / i).toFixed(1).replace('.', ',') + 'x' : '-';
  const txEnt = e > 0 ? ((ent / e) * 100).toFixed(1).replace('.', ',') + '%' : '-';
  const txConv = ent > 0 ? ((ped / ent) * 100).toFixed(2).replace('.', ',') + '%' : '-';

  const destaques = lista
    .filter(x => x.receitaNum > 0)
    .slice()
    .sort((a, b) => b.roasNum - a.roasNum)
    .slice(0, 3)
    .map(d => ({
      nome: d.jornada,
      responsavel: d.responsavel,
      roas: d.roas,
      taxaConversao: d.taxaConversao,
      receita: d.receita,
      temComparativo: true,
      crescRoasPct: d.deltaRoasPct,
      periodoTexto: 'Q1 vs 2025'
    }));

  const busUnicas = [];
  lista.forEach(x => { if (busUnicas.indexOf(x.bu) === -1) busUnicas.push(x.bu); });

  return {
    bus: busUnicas,
    kpis: {
      receita: formatCompactBRL_(r),
      investimento: formatCompactBRL_(i),
      roas: roas,
      envios: formatCompactNum_(e),
      taxaEntrega: txEnt,
      taxaConversao: txConv
    },
    topDestaques: destaques,
    tabela: lista.map(x => ({
      nome: x.jornada,
      responsavel: x.responsavel,
      status: x.status,
      bu: x.bu,
      template: x.template,
      envios: x.envios,
      pedidos: x.pedidos,
      investimento: x.investimento,
      receita: x.receita,
      roas: x.roas,
      taxaEntrega: x.taxaEntrega,
      taxaConversao: x.taxaConversao,
      receitaNum: x.receitaNum,
      investimentoNum: x.investimentoNum,
      roasNum: x.roasNum,
      enviosNum: x.enviosNum
    }))
  };
}

function gerarSeriesTemporais_(j) {
  const seed = j.jornada.length * 13 + (j.enviosNum % 97);
  const baseRoas = j.investimentoNum > 0 ? (j.receitaNum / j.investimentoNum) : 0;
  const baseTxEnt = j.enviosNum > 0 ? (j.entregasNum / j.enviosNum) * 100 : 96.5;
  const baseTxConv = j.entregasNum > 0 ? (j.pedidosNum / j.entregasNum) * 100 : 3.2;

  const makePoint = (rawKey, label, peso, multRoas) => {
    const inv = j.investimentoNum * peso;
    const roas = baseRoas > 0 ? +(baseRoas * multRoas).toFixed(2) : 0;
    const rec = inv * roas;
    const env = Math.round(j.enviosNum * peso);
    const ent = Math.round(env * (baseTxEnt / 100));
    const ped = Math.round(ent * ((baseTxConv * multRoas) / 100));
    return {
      rawKey: rawKey,
      label: label,
      receita: rec,
      investimento: inv,
      roas: roas,
      envios: env,
      entregas: ent,
      pedidos: ped,
      txEntrega: +(baseTxEnt).toFixed(2),
      txConversao: +(baseTxConv * multRoas).toFixed(2)
    };
  };

  const anual = [
    makePoint('2025', '2025 (Q1)', 0.84, 0.91),
    makePoint('2026', '2026 (Q1)', 1.00, 1.00)
  ];

  const mensal = [
    makePoint('2026-01', 'Jan/26', 0.29, 0.94),
    makePoint('2026-02', 'Fev/26', 0.31, 0.97),
    makePoint('2026-03', 'Mar/26', 0.40, 1.07)
  ];

  const semanasLabels = [
    ['2026-01-05', 'S01 (05/Jan)'], ['2026-01-12', 'S02 (12/Jan)'], ['2026-01-19', 'S03 (19/Jan)'], ['2026-01-26', 'S04 (26/Jan)'],
    ['2026-02-02', 'S05 (02/Fev)'], ['2026-02-09', 'S06 (09/Fev)'], ['2026-02-16', 'S07 (16/Fev)'], ['2026-02-23', 'S08 (23/Fev)'],
    ['2026-03-02', 'S09 (02/Mar)'], ['2026-03-09', 'S10 (09/Mar)'], ['2026-03-16', 'S11 (16/Mar)'], ['2026-03-23', 'S12 (23/Mar)']
  ];
  const pesosSem = [0.068, 0.072, 0.075, 0.075, 0.076, 0.078, 0.074, 0.082, 0.088, 0.115, 0.107, 0.090];
  const multSem  = [0.91,  0.93,  0.95,  0.96,  0.95,  0.98,  0.94,  1.00,  1.03,  1.14,  1.10,  1.02];
  const semanal = semanasLabels.map((s, idx) => makePoint(s[0], s[1], pesosSem[idx], multSem[idx]));

  const diario = [];
  for (let d = 1; d <= 27; d++) {
    const dd = d < 10 ? '0' + d : String(d);
    const picoConsumidor = (d >= 11 && d <= 18) ? 1.38 : (1 + ((d + seed) % 5) * 0.04);
    const multR = (d >= 11 && d <= 18) ? 1.12 : (0.94 + ((d % 4) * 0.03));
    diario.push(makePoint('2026-03-' + dd, dd + '/03', (0.40 / 27) * picoConsumidor, multR));
  }

  return { bus: [j.bu], anual: anual, mensal: mensal, semanal: semanal, diario: diario };
}
