







/*
 * Relatório WhatsApp • Grupo Aurora — versão web
 * JavaScript puro (Vanilla JS), sem Google Apps Script.
 *
 * Os dados e as alterações desta demonstração existem apenas na sessão atual
 * da página. Para persistência entre sessões/dispositivos, conecte uma API
 * ou banco de dados.
 */

if (typeof ChartDataLabels !== 'undefined') {
      Chart.register(ChartDataLabels);
    }

    // =========================================================================
    // BASE DE DADOS FICTÍCIA (CENÁRIO MARÇO / Q1 2026 - PRONTO PARA LINKEDIN)
    // =========================================================================
    const MOCK_DB = {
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
          marcas: 'Aurora Essências, Lumera', campanhas: 'SEMANA DO CONSUMIDOR', time: 'Alcance',
          status: 'Concluído', responsavel: 'Rafael Mendes',
          atualizacao: 'Fechamento da Semana do Consumidor superou a meta de receita em +18%, mantendo ROAS médio de 19,5x com baixa taxa de bloqueio (<0,4%).'
        },
        {
          rowIdx: 2, dataReuniao: '20/03/2026', dataRegistro: '20/03/2026 11:15',
          marcas: 'Aurora Essências', campanhas: 'CARRINHO ABANDONADO', time: 'Rentabilização',
          status: 'Otimizado', responsavel: 'Mariana Costa',
          atualizacao: 'Reduzimos a janela do 1º disparo de 2h para 45min após abandono no app. Conversão incremental subiu +1,4 p.p. sem aumentar custo por envio.'
        },
        {
          rowIdx: 3, dataReuniao: '14/03/2026', dataRegistro: '14/03/2026 16:05',
          marcas: 'Vitta Beauty', campanhas: 'ANIVERSARIANTES DO MÊS', time: 'Fidelidade',
          status: 'Ponto de Atenção', responsavel: 'Mariana Costa',
          atualizacao: 'Régua pausada temporariamente para migração do catálogo de brindes e revisão de template junto à Meta. Retorno previsto para 05/04.'
        },
        {
          rowIdx: 4, dataReuniao: '06/03/2026', dataRegistro: '06/03/2026 10:30',
          marcas: 'Lumera, Ponto Rosa', campanhas: 'RECOMPRA & REPOSIÇÃO', time: 'Rentabilização',
          status: 'No Prazo', responsavel: 'Camila Rocha',
          atualizacao: 'Implementado modelo de propensão para skincare e perfumaria. Templates Utility de reposição apresentaram ROAS 21,3x.'
        }
      ],
      projetos: [
        {
          id: 'PRJ-01', projeto: 'Carrossel Interativo com Recomendação IA', marca: 'Aurora Essências', time: 'Projetos',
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
          id: 'PRJ-03', projeto: 'Régua Omnichannel Pickup em Loja (Click & Collect)', marca: 'Vitta Beauty', time: 'Fidelidade',
          status: 'Concluído', prazo: '10/03/2026', responsavel: 'Lucas Almeida',
          linkMateriais: 'https://www.linkedin.com',
          descricao: 'Notificação Utility com QR Code de retirada e cupom cross-sell válido apenas na loja física durante a retirada do pedido.'
        },
        {
          id: 'PRJ-04', projeto: 'Aquecimento de Base para Dia das Mães 2026', marca: 'Lumera', time: 'Alcance',
          status: 'Planejado', prazo: '25/04/2026', responsavel: 'Thiago Prado',
          linkMateriais: '',
          descricao: 'Fluxo interativo de descoberta de perfil olfativo para segmentação antecipada de kits presenteáveis.'
        }
      ]
    };

    let globalData = null;
    let abaAtual = 'macro';
    let filtrosPopulados = false;
    let entidadeAtualLista = [];
    let entidadeTemaAtual = null;

    let chartEnviosInst = null;
    let chartRoasInst = null;
    let chartDetalhamentoInst = null;
    let toastTimeout = null;

    const colunasVisiveis = {
      responsavel: true, status: true, bu: true, template: true,
      envios: true, entregas: false, pedidos: true, investimento: true,
      receita: true, roas: true, sobrev: true, txentrega: false, txconv: true
    };

    const colunasEntidadeVisiveis = {
      responsavel: true, status: true, bu: true, template: true,
      envios: true, pedidos: true, investimento: true,
      receita: true, roas: true, txentrega: false, txconv: true
    };

    const logosMarcasSVG = {
      marca_BOT: `<svg width="46" height="46" viewBox="0 0 48 48"><rect width="48" height="48" rx="12" fill="#07B79C"/><path d="M19 8h10v3.5h-2.5v3.2c4.2 1.6 6.5 5.4 6.5 10.1 0 5.2-3.2 9.4-7.5 10.7V39h-3v-3.5c-4.3-1.3-7.5-5.5-7.5-10.7 0-4.7 2.3-8.5 6.5-10.1v-3.2H19V8z" fill="#FFFFFF"/></svg>`,
      marca_EUD: `<svg width="46" height="46" viewBox="0 0 48 48"><rect width="48" height="48" rx="12" fill="#642E4B"/><path d="M24 10L27.5 20.5L38 24L27.5 27.5L24 38L20.5 27.5L10 24L20.5 20.5L24 10Z" fill="#F2C76B"/></svg>`,
      marca_BBOX: `<svg width="46" height="46" viewBox="0 0 48 48"><rect width="48" height="48" rx="12" fill="#000000"/><rect x="13" y="10" width="22" height="28" rx="8" fill="none" stroke="#FFFFFF" stroke-width="4"/></svg>`,
      marca_QDB: `<svg width="46" height="46" viewBox="0 0 48 48"><rect width="48" height="48" rx="12" fill="#F4004D"/><path d="M14 24L26 14C29.5 11 35 14 33 19.5C31.5 23 28 24 28 24C28 24 31.5 25 33 28.5C35 34 29.5 37 26 34L14 24Z" fill="#FFFFFF"/></svg>`
    };

    const temasVisuais = {
      marca_BOT: {
        sigla: 'BOT', titulo: 'Aurora Essências',
        sidebarBg: '#34544C', sidebarHover: '#446b61', sidebarActive: '#07B79C',
        primary: '#07B79C', dark: '#34544C', third: '#6DBD8A', thirdText: '#ffffff',
        accent: '#6FA287', soft: '#e5f7f3', pageBg: '#f3f8f6'
      },
      marca_EUD: {
        sigla: 'EUD', titulo: 'Lumera',
        sidebarBg: '#20101F', sidebarHover: '#3d1c3b', sidebarActive: '#642E4B',
        primary: '#642E4B', dark: '#20101F', third: '#f3e5ec', thirdText: '#642E4B',
        accent: '#CC8C33', soft: '#f5ebf0', pageBg: '#f8f5f7'
      },
      marca_BBOX: {
        sigla: 'BBOX', titulo: 'Vitta Beauty',
        sidebarBg: '#000000', sidebarHover: '#1f1f23', sidebarActive: '#27272a',
        primary: '#000000', dark: '#18181B', third: '#e4e4e7', thirdText: '#18181B',
        accent: '#29A3FF', soft: '#eef6ff', pageBg: '#f2f2f3'
      },
      marca_QDB: {
        sigla: 'QDB', titulo: 'Ponto Rosa',
        sidebarBg: '#59001d', sidebarHover: '#8a002c', sidebarActive: '#F4004D',
        primary: '#F4004D', dark: '#262524', third: '#ffd9e5', thirdText: '#9e0032',
        accent: '#ED24B7', soft: '#ffe6ee', pageBg: '#fdf4f7'
      },
      time_RENTABILIZACAO: {
        titulo: 'Rentabilização', gerente: 'Patrícia Vasconcelos',
        primary: '#264FEC', dark: '#011E38', third: '#dfe6fd', thirdText: '#264FEC',
        accent: '#FFBC82', soft: '#eaeffe', pageBg: '#F5F1EB'
      },
      time_FIDELIDADE: {
        titulo: 'Fidelidade', gerente: 'Henrique Bastos',
        primary: '#264FEC', dark: '#011E38', third: '#dfe6fd', thirdText: '#264FEC',
        accent: '#FFBC82', soft: '#eaeffe', pageBg: '#F5F1EB'
      },
      time_ALCANCE: {
        titulo: 'Alcance', gerente: 'Juliana Siqueira',
        primary: '#264FEC', dark: '#011E38', third: '#dfe6fd', thirdText: '#264FEC',
        accent: '#FFBC82', soft: '#eaeffe', pageBg: '#F5F1EB'
      },
      time_PROJETOS: {
        titulo: 'Projetos', gerente: 'Henrique Bastos',
        primary: '#264FEC', dark: '#011E38', third: '#dfe6fd', thirdText: '#264FEC',
        accent: '#FFBC82', soft: '#eaeffe', pageBg: '#F5F1EB'
      }
    };

    // =========================================================================
    // MOTOR DE SIMULAÇÃO DE DADOS (SUBSTITUI GOOGLE.SCRIPT.RUN)
    // =========================================================================
    function formatCompactBRL(v) {
      if (!v || v <= 0) return 'R$ 0';
      if (v >= 1e6) return 'R$ ' + (v / 1e6).toFixed(2).replace('.', ',') + ' mi';
      if (v >= 1e3) return 'R$ ' + (v / 1e3).toFixed(1).replace('.', ',') + ' mil';
      return 'R$ ' + Math.round(v).toLocaleString('pt-BR');
    }

    function formatCompactNum(v) {
      if (!v || v <= 0) return '0';
      if (v >= 1e6) return (v / 1e6).toFixed(2).replace('.', ',') + ' mi';
      if (v >= 1e3) return (v / 1e3).toFixed(0) + ' mil';
      return Math.round(v).toLocaleString('pt-BR');
    }

    function gerarSeriesTemporais(j) {
      const seed = j.jornada.length * 13 + j.enviosNum % 97;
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
          rawKey, label,
          receita: rec, investimento: inv, roas, envios: env, entregas: ent, pedidos: ped,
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
        const dd = String(d).padStart(2, '0');
        const picoConsumidor = (d >= 11 && d <= 18) ? 1.38 : (1 + ((d + seed) % 5) * 0.04);
        const multR = (d >= 11 && d <= 18) ? 1.12 : (0.94 + ((d % 4) * 0.03));
        diario.push(makePoint(`2026-03-${dd}`, `${dd}/03`, (0.40 / 27) * picoConsumidor, multR));
      }

      return { bus: [j.bu], anual, mensal, semanal, diario };
    }

    function buildSimulatedDashboard(filtros) {
      const fBUs = filtros.bus || [];
      const fCamps = filtros.campanhas || [];
      const fTpls = filtros.templates || [];

      // Fator de escala caso o usuário altere as datas do topo
      let fatorData = 1.0;
      if (filtros.dataInicio && filtros.dataFim) {
        const d1 = new Date(filtros.dataInicio);
        const d2 = new Date(filtros.dataFim);
        const diffDays = Math.max(1, Math.round((d2 - d1) / (1000 * 60 * 60 * 24)) + 1);
        fatorData = Math.min(1.5, Math.max(0.05, diffDays / 86));
      }

      const todasJornadas = MOCK_DB.jornadasBase.map(j => {
        const env = Math.round(j.enviosNum * fatorData);
        const ent = Math.round(j.entregasNum * fatorData);
        const ped = Math.round(j.pedidosNum * fatorData);
        const inv = +(j.investimentoNum * fatorData).toFixed(2);
        const rec = +(j.receitaNum * fatorData).toFixed(2);
        const roas = inv > 0 ? rec / inv : 0;
        const txEnt = env > 0 ? (ent / env) * 100 : 0;
        const txConv = ent > 0 ? (ped / ent) * 100 : 0;

        return {
          ...j,
          enviosNum: env, entregasNum: ent, pedidosNum: ped, investimentoNum: inv, receitaNum: rec, roasNum: roas,
          envios: formatCompactNum(env),
          entregas: formatCompactNum(ent),
          pedidos: ped.toLocaleString('pt-BR'),
          investimento: formatCompactBRL(inv),
          receita: formatCompactBRL(rec),
          roas: roas > 0 ? roas.toFixed(1).replace('.', ',') + 'x' : '-',
          taxaEntrega: txEnt > 0 ? txEnt.toFixed(1).replace('.', ',') + '%' : '-',
          taxaConversao: txConv > 0 ? txConv.toFixed(2).replace('.', ',') + '%' : '-'
        };
      });

      const filtradas = todasJornadas.filter(j => {
        if (fBUs.length > 0 && !fBUs.includes(j.bu)) return false;
        if (fCamps.length > 0 && !fCamps.includes(j.jornada)) return false;
        if (fTpls.length > 0 && !fTpls.some(t => j.template.toUpperCase().includes(t.toUpperCase()))) return false;
        return true;
      });

      const totRec = filtradas.reduce((s, x) => s + x.receitaNum, 0);
      const totInv = filtradas.reduce((s, x) => s + x.investimentoNum, 0);
      const totEnv = filtradas.reduce((s, x) => s + x.enviosNum, 0);
      const roasGeral = totInv > 0 ? (totRec / totInv) : 0;

      const orcamentoFY = MOCK_DB.orcamentoGeral;
      const saldoYTD = Math.max(0, orcamentoFY - totInv);
      const atgPct = orcamentoFY > 0 ? (totInv / orcamentoFY) * 100 : 0;

      const diasDecorridos = Math.max(1, Math.round(86 * fatorData));
      const invMedioDia = totInv / diasDecorridos;
      const diasSobrev = invMedioDia > 0 ? Math.round(saldoYTD / invMedioDia) : 279;
      const mesesSobrev = (diasSobrev / 30).toFixed(1).replace('.', ',') + ' meses';

      // Templates breakdown
      const porTpl = { Marketing: { env: 0, rec: 0, inv: 0 }, Utility: { env: 0, rec: 0, inv: 0 }, Misto: { env: 0, rec: 0, inv: 0 } };
      filtradas.forEach(j => {
        const k = porTpl[j.template] ? j.template : 'Marketing';
        porTpl[k].env += j.enviosNum;
        porTpl[k].rec += j.receitaNum;
        porTpl[k].inv += j.investimentoNum;
      });

      const custoMkt = porTpl.Marketing.env > 0 ? porTpl.Marketing.inv / porTpl.Marketing.env : 0.32;
      const custoUtil = porTpl.Utility.env > 0 ? porTpl.Utility.inv / porTpl.Utility.env : 0.09;

      // Agrupamento por Marca e Time
      const buildGrupo = (lista) => {
        const r = lista.reduce((s, x) => s + x.receitaNum, 0);
        const i = lista.reduce((s, x) => s + x.investimentoNum, 0);
        const e = lista.reduce((s, x) => s + x.enviosNum, 0);
        const ent = lista.reduce((s, x) => s + x.entregasNum, 0);
        const ped = lista.reduce((s, x) => s + x.pedidosNum, 0);
        const roas = i > 0 ? (r / i).toFixed(1).replace('.', ',') + 'x' : '-';
        const txEnt = e > 0 ? ((ent / e) * 100).toFixed(1).replace('.', ',') + '%' : '-';
        const txConv = ent > 0 ? ((ped / ent) * 100).toFixed(2).replace('.', ',') + '%' : '-';

        const destaques = [...lista]
          .filter(x => x.receitaNum > 0)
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

        return {
          bus: [...new Set(lista.map(x => x.bu))],
          kpis: {
            receita: formatCompactBRL(r),
            investimento: formatCompactBRL(i),
            roas,
            envios: formatCompactNum(e),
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
      };

      const marcas = {};
      ['BOT', 'EUD', 'BBOX', 'QDB'].forEach(sigla => {
        marcas[sigla] = buildGrupo(todasJornadas.filter(j => j.bu === sigla));
      });

      const times = {};
      ['RENTABILIZAÇÃO', 'FIDELIDADE', 'ALCANCE', 'PROJETOS'].forEach(t => {
        const key = t.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        times[key] = buildGrupo(todasJornadas.filter(j => j.time === t));
      });

      const seriesJornadas = {};
      todasJornadas.forEach(j => {
        seriesJornadas[j.jornada] = gerarSeriesTemporais(j);
      });

      return {
        opcoesFiltros: {
          bus: ['BOT', 'EUD', 'BBOX', 'QDB'],
          campanhas: todasJornadas.map(j => j.jornada),
          templates: ['Marketing', 'Utility', 'Misto']
        },
        kpis: {
          receitaCaptada: formatCompactBRL(totRec),
          investimento: formatCompactBRL(totInv),
          investimentoMedioDia: 'R$ ' + Math.round(invMedioDia).toLocaleString('pt-BR') + '/dia',
          sobrevivenciaMeses: mesesSobrev,
          sobrevivenciaDias: diasSobrev + ' dias de fôlego no ritmo Q1',
          roasGeral: roasGeral > 0 ? roasGeral.toFixed(2).replace('.', ',') + 'x' : '-',
          totalEnvios: formatCompactNum(totEnv),
          orcamento: formatCompactBRL(orcamentoFY),
          saldoYTD: formatCompactBRL(saldoYTD),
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
        seriesJornadas,
        orcamentos: {
          orcamentoGeral: MOCK_DB.orcamentoGeral,
          observacaoGeral: MOCK_DB.observacaoGeral,
          jornadas: MOCK_DB.orcamentosJornadas
        },
        governanca: MOCK_DB.governanca,
        notasReport: MOCK_DB.notasReport,
        projetos: MOCK_DB.projetos,
        marcas,
        times
      };
    }

    // =========================================================================
    // CONTROLE DE UI & RENDERIZAÇÃO
    // =========================================================================
    function mostrarToastGB(mensagem) {
      const toast = document.getElementById('gb-toast');
      const msgEl = document.getElementById('gb-toast-msg');
      if (!toast || !msgEl) return;
      msgEl.innerText = mensagem;
      toast.classList.add('show');
      if (toastTimeout) clearTimeout(toastTimeout);
      toastTimeout = setTimeout(() => {
        toast.classList.remove('show');
      }, 4200);
    }

    function fecharToastGB() {
      const toast = document.getElementById('gb-toast');
      if (toast) toast.classList.remove('show');
    }

    document.addEventListener('click', () => {
      document.querySelectorAll('.multi-dropdown, .col-picker-menu').forEach(el => el.classList.remove('open'));
    });

    window.addEventListener('DOMContentLoaded', () => {
      carregarDados();
    });

    function toggleSidebar() {
      const sb = document.getElementById('sidebar');
      const btn = document.getElementById('btn-collapse-sidebar');
      sb.classList.toggle('collapsed');
      btn.innerText = sb.classList.contains('collapsed') ? '»' : '«';
    }

    function mostrarLoader(visivel) {
      const loader = document.getElementById('loader');
      if (!loader) return;
      loader.style.display = visivel ? 'flex' : 'none';
    }

    function toggleMultiDropdown(id, ev) {
      ev.stopPropagation();
      const target = document.getElementById(id);
      const isOpen = target.classList.contains('open');
      document.querySelectorAll('.multi-dropdown, .col-picker-menu').forEach(el => el.classList.remove('open'));
      if (!isOpen) target.classList.add('open');
    }

    function filtrarOpcoesMulti(listId, termo) {
      const t = termo.toUpperCase();
      document.querySelectorAll('#' + listId + ' .multi-option').forEach(opt => {
        opt.style.display = opt.innerText.toUpperCase().includes(t) ? 'flex' : 'none';
      });
    }

    function obterSelecionadosMulti(tipo) {
      return Array.from(document.querySelectorAll(`#list-${tipo} input[type="checkbox"]:checked`)).map(cb => cb.value);
    }

    function atualizarLabelMulti(tipo) {
      const sel = obterSelecionadosMulti(tipo);
      const lbl = document.getElementById('label-' + tipo);
      if (!lbl) return;
      if (sel.length === 0) {
        lbl.innerText = tipo === 'bu' ? 'Todas as BUs' : (tipo === 'campanha' ? 'Todas as Campanhas' : 'Todos os Templates');
      } else if (sel.length === 1) {
        lbl.innerText = sel[0].length > 22 ? sel[0].slice(0, 20) + '...' : sel[0];
      } else {
        lbl.innerText = sel.length + ' selecionados';
      }
    }

    function atualizarLabelFormMulti(prefix) {
      const sel = obterSelecionadosMulti(prefix);
      const lbl = document.getElementById('label-' + prefix);
      if (!lbl) return;
      if (sel.length === 0) {
        lbl.innerText = 'Selecionar...';
      } else if (sel.length === 1) {
        lbl.innerText = sel[0].length > 24 ? sel[0].slice(0, 22) + '...' : sel[0];
      } else {
        lbl.innerText = sel.length + ' selecionados';
      }
    }

    function selecionarTodosMulti(tipo, marcar) {
      document.querySelectorAll(`#list-${tipo} .multi-option`).forEach(opt => {
        if (opt.style.display !== 'none') {
          opt.querySelector('input').checked = marcar;
        }
      });
      atualizarLabelMulti(tipo);
      carregarDados();
    }

    function popularCheckboxesMulti(tipo, opcoes, selecionadosAnteriores) {
      const container = document.getElementById('list-' + tipo);
      if (!container) return;
      container.innerHTML = '';
      (opcoes || []).forEach(op => {
        const lbl = document.createElement('label');
        lbl.className = 'multi-option';
        const checked = (selecionadosAnteriores || []).includes(op) ? 'checked' : '';
        lbl.innerHTML = `<input type="checkbox" value="${op}" ${checked} onchange="atualizarLabelMulti('${tipo}'); carregarDados();"> <span>${op}</span>`;
        container.appendChild(lbl);
      });
      atualizarLabelMulti(tipo);
    }

    function atualizarTblMulti(tipo) {
      const sel = Array.from(document.querySelectorAll(`#drop-tbl-${tipo} input[type="checkbox"]:checked`)).map(cb => cb.value);
      const lbl = document.getElementById(`lbl-tbl-${tipo}`);
      if (sel.length === 0) lbl.innerText = 'Todos';
      else if (sel.length === 1) lbl.innerText = sel[0];
      else lbl.innerText = sel.length + ' selecionados';
      aplicarFiltrosEOrdenacaoJornadas();
    }

    function atualizarEntTblMulti(tipo) {
      const sel = Array.from(document.querySelectorAll(`#drop-ent-${tipo} input[type="checkbox"]:checked`)).map(cb => cb.value);
      const lbl = document.getElementById(`lbl-ent-${tipo}`);
      if (sel.length === 0) lbl.innerText = 'Todos';
      else if (sel.length === 1) lbl.innerText = sel[0];
      else lbl.innerText = sel.length + ' selecionados';
      renderTabelaEntidadeFiltrada();
    }

    function validarMax2Metricas(checkbox) {
      const marcados = Array.from(document.querySelectorAll('#drop-det-metricas input[type="checkbox"]:checked'));
      if (marcados.length > 2) {
        checkbox.checked = false;
        mostrarToastGB("Selecione no máximo 2 indicadores para comparar no gráfico.");
        return;
      }
      if (marcados.length === 0) {
        checkbox.checked = true;
        return;
      }
      const nomes = marcados.map(cb => cb.parentElement.innerText.trim());
      document.getElementById('label-det-metricas').innerText = nomes.join(' + ');
      renderDetalhamentoJornada();
    }

    function badgeStatus(st) {
      const s = String(st || '').toLowerCase();
      if (s.includes('ativ') || s.includes('conclu') || s.includes('otimiz')) return `<span class="pill green">${st}</span>`;
      if (s.includes('paus') || s.includes('aten')) return `<span class="pill amber">${st}</span>`;
      if (s.includes('pontu') || s.includes('reuni')) return `<span class="pill purple">${st}</span>`;
      if (s.includes('constru') || s.includes('prazo')) return `<span class="pill blue">${st}</span>`;
      if (s.includes('bloq')) return `<span class="pill red">${st}</span>`;
      return `<span class="pill">${st || '-'}</span>`;
    }

    function badgeTemplate(tp) {
      const t = String(tp || '').toLowerCase();
      if (t.includes('util')) return `<span class="pill teal">${tp}</span>`;
      if (t.includes('mark')) return `<span class="pill purple">${tp}</span>`;
      return `<span class="pill">${tp || '-'}</span>`;
    }

    function formatTendencia2025(pct) {
      if (pct === null || pct === undefined || pct === 0) return '';
      const tip = 'Comparativo Q1: 2026 vs 2025';
      if (pct > 0) return `<span class="trend-up" title="${tip}">▲ ${String(pct).replace('.', ',')}%</span>`;
      if (pct < 0) return `<span class="trend-down" title="${tip}">▼ ${String(Math.abs(pct)).replace('.', ',')}%</span>`;
      return '';
    }

    function formatHeroTrend2025(pct, isDarkBg) {
      if (pct === null || pct === undefined || pct === 0) return '';
      const tip = 'Comparativo Q1: 2026 vs 2025';
      if (pct > 0) {
        return `<span class="hero-trend ${isDarkBg ? 'up-light' : 'up-dark'}" title="${tip}">▲ +${String(pct).replace('.', ',')}%</span>`;
      }
      return `<span class="hero-trend ${isDarkBg ? 'down-light' : 'down-dark'}" title="${tip}">▼ ${String(pct).replace('.', ',')}%</span>`;
    }

    function resetarSidebarPadrao() {
      document.documentElement.style.setProperty('--sidebar-bg', '#011E38');
      document.documentElement.style.setProperty('--sidebar-hover', '#0a2d4d');
      document.documentElement.style.setProperty('--sidebar-active', '#264FEC');
    }

    function aplicarTema(chave) {
      const t = temasVisuais[chave] || temasVisuais.time_RENTABILIZACAO;
      document.documentElement.style.setProperty('--brand-primary', t.primary);
      document.documentElement.style.setProperty('--brand-accent', t.accent);
      document.documentElement.style.setProperty('--brand-dark', t.dark);
      document.documentElement.style.setProperty('--brand-third', t.third);
      document.documentElement.style.setProperty('--brand-third-text', t.thirdText);
      document.documentElement.style.setProperty('--brand-soft', t.soft);
      document.getElementById('main-wrapper').style.backgroundColor = t.pageBg;

      const logoBox = document.getElementById('brand-logo-container');
      const cardInvest = document.getElementById('ent-card-investimento');

      if (chave.startsWith('marca_')) {
        document.documentElement.style.setProperty('--sidebar-bg', t.sidebarBg);
        document.documentElement.style.setProperty('--sidebar-hover', t.sidebarHover);
        document.documentElement.style.setProperty('--sidebar-active', t.sidebarActive);
        logoBox.style.display = 'block';
        logoBox.innerHTML = logosMarcasSVG[chave] || '';
        cardInvest.className = 'hero-card brand-secondary';
      } else {
        resetarSidebarPadrao();
        logoBox.style.display = 'none';
        cardInvest.className = 'hero-card time-invest';
      }
      return t;
    }

    function atualizarBarraFiltrosContextual(aba) {
      if (!globalData) return;
      const topFilters = document.getElementById('top-filters-area');

      const abasSemFiltroGlobal = ['detalhamento', 'orcamentos', 'governanca', 'report', 'projetos'];
      if (abasSemFiltroGlobal.includes(aba)) {
        topFilters.style.display = 'none';
        return;
      } else {
        topFilters.style.display = 'flex';
      }

      const selBUsAtuais = obterSelecionadosMulti('bu');
      const selCampsAtuais = obterSelecionadosMulti('campanha');

      if (aba.startsWith('marca_')) {
        const sigla = aba.replace('marca_', '');
        const infoMarca = globalData.marcas[sigla];
        const busDaMarca = infoMarca ? (infoMarca.bus || []) : [];
        const campsDaMarca = infoMarca ? infoMarca.tabela.map(c => c.nome).sort() : [];

        popularCheckboxesMulti('bu', busDaMarca, selBUsAtuais.filter(b => busDaMarca.includes(b)));
        popularCheckboxesMulti('campanha', campsDaMarca, selCampsAtuais.filter(c => campsDaMarca.includes(c)));
      } else {
        popularCheckboxesMulti('bu', globalData.opcoesFiltros.bus, selBUsAtuais);
        popularCheckboxesMulti('campanha', globalData.opcoesFiltros.campanhas, selCampsAtuais);
      }
    }

    function mudarAba(aba, btn) {
      abaAtual = aba;
      document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
      if (btn) btn.classList.add('active');

      document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
      atualizarBarraFiltrosContextual(aba);

      const logoBox = document.getElementById('brand-logo-container');

      if (aba === 'macro') {
        resetarSidebarPadrao();
        logoBox.style.display = 'none';
        document.getElementById('main-wrapper').style.backgroundColor = '#F5F1EB';
        document.getElementById('titulo-pagina').innerText = 'Relatório WhatsApp • Visão Macro';
        document.getElementById('subtitulo-pagina').innerText = 'Consolidado Enterprise • Fechamento Q1 (Março/2026) • Dados Simulados';
        document.getElementById('tab-macro').classList.add('active');
      } else if (aba === 'detalhamento') {
        resetarSidebarPadrao();
        logoBox.style.display = 'none';
        document.getElementById('main-wrapper').style.backgroundColor = '#F5F1EB';
        document.getElementById('titulo-pagina').innerText = 'Detalhamento';
        document.getElementById('subtitulo-pagina').innerText = 'Análise anual, mensal, semanal, diária e período personalizado';
        document.getElementById('tab-detalhamento').classList.add('active');
        if (globalData) renderDetalhamentoJornada();
      } else if (aba === 'orcamentos') {
        resetarSidebarPadrao();
        logoBox.style.display = 'none';
        document.getElementById('main-wrapper').style.backgroundColor = '#F5F1EB';
        document.getElementById('titulo-pagina').innerText = 'Orçamentos';
        document.getElementById('subtitulo-pagina').innerText = 'Gestão de Budget Principal (FY) e Alocação por Jornada';
        document.getElementById('tab-orcamentos').classList.add('active');
        if (globalData) renderOrcamentos();
      } else if (aba === 'governanca') {
        resetarSidebarPadrao();
        logoBox.style.display = 'none';
        document.getElementById('main-wrapper').style.backgroundColor = '#F5F1EB';
        document.getElementById('titulo-pagina').innerText = 'Governança';
        document.getElementById('subtitulo-pagina').innerText = 'Gestão de Focais, Tipos de Template, Status e Vigência';
        document.getElementById('tab-governanca').classList.add('active');
        if (globalData) renderGovernanca(globalData.governanca);
      } else if (aba === 'report') {
        resetarSidebarPadrao();
        logoBox.style.display = 'none';
        document.getElementById('main-wrapper').style.backgroundColor = '#F5F1EB';
        document.getElementById('titulo-pagina').innerText = 'Report';
        document.getElementById('subtitulo-pagina').innerText = 'Registro de decisões de reunião, avanços e ocorrências por frente';
        document.getElementById('tab-report').classList.add('active');
        if (globalData) renderMuralNotas(globalData.notasReport || []);
      } else if (aba === 'projetos') {
        resetarSidebarPadrao();
        logoBox.style.display = 'none';
        document.getElementById('main-wrapper').style.backgroundColor = '#F5F1EB';
        document.getElementById('titulo-pagina').innerText = 'Projetos';
        document.getElementById('subtitulo-pagina').innerText = 'Roadmap, iniciativas em andamento e novos testes';
        document.getElementById('tab-projetos').classList.add('active');
        if (globalData) renderProjetos(globalData.projetos);
      } else {
        const tema = aplicarTema(aba);
        document.getElementById('titulo-pagina').innerText = tema.titulo;
        document.getElementById('subtitulo-pagina').innerText = tema.gerente ? ('Gerente: ' + tema.gerente) : 'Consolidado da Marca • Q1 2026';
        document.getElementById('tab-entidade').classList.add('active');
        if (globalData) renderEntidade(aba, tema);
      }
    }

    function carregarDados() {
      mostrarLoader(true);

      const filtros = {
        bus: obterSelecionadosMulti('bu'),
        campanhas: obterSelecionadosMulti('campanha'),
        templates: obterSelecionadosMulti('template'),
        dataInicio: document.getElementById('filtro-data-ini').value,
        dataFim: document.getElementById('filtro-data-fim').value
      };

      setTimeout(() => {
        mostrarLoader(false);
        const data = buildSimulatedDashboard(filtros);
        globalData = data;
        try {
          renderDashboard(data);
          atualizarBarraFiltrosContextual(abaAtual);
          if (abaAtual === 'detalhamento') renderDetalhamentoJornada();
          if (abaAtual === 'orcamentos') renderOrcamentos();
          if (abaAtual === 'governanca') renderGovernanca(data.governanca);
          if (abaAtual === 'report') renderMuralNotas(data.notasReport || []);
          if (abaAtual === 'projetos') renderProjetos(data.projetos);
          if (abaAtual.startsWith('marca_') || abaAtual.startsWith('time_')) {
            renderEntidade(abaAtual, aplicarTema(abaAtual));
          }
        } catch (e) {
          console.error("Erro na renderização:", e);
        }
      }, 280);
    }

    function renderDashboard(data) {
      if (!filtrosPopulados && data.opcoesFiltros) {
        popularCheckboxesMulti('bu', data.opcoesFiltros.bus, []);
        popularCheckboxesMulti('campanha', data.opcoesFiltros.campanhas, []);
        popularCheckboxesMulti('template', data.opcoesFiltros.templates, []);

        const selDetBU = document.getElementById('det-bu');
        selDetBU.innerHTML = '<option value="TODAS">Todas as BUs</option>';
        (data.opcoesFiltros.bus || []).forEach(b => {
          const opt = document.createElement('option');
          opt.value = b; opt.textContent = b;
          selDetBU.appendChild(opt);
        });

        const selOrcJornada = document.getElementById('orc-jornada-nome');
        selOrcJornada.innerHTML = '';
        (data.opcoesFiltros.campanhas || []).forEach(c => {
          const opt = document.createElement('option');
          opt.value = c; opt.textContent = c;
          selOrcJornada.appendChild(opt);
        });

        const listRepCamp = document.getElementById('list-rep-camp');
        listRepCamp.innerHTML = `<label class="multi-option"><input type="checkbox" value="Não se aplica" onchange="atualizarLabelFormMulti('rep-camp')"> <span>Não se aplica</span></label>`;
        (data.opcoesFiltros.campanhas || []).forEach(c => {
          const lbl = document.createElement('label');
          lbl.className = 'multi-option';
          lbl.innerHTML = `<input type="checkbox" value="${c}" onchange="atualizarLabelFormMulti('rep-camp')"> <span>${c}</span>`;
          listRepCamp.appendChild(lbl);
        });

        popularSelectsJornadaDetalhamento('TODAS');
        filtrosPopulados = true;
      }

      const tend = data.kpis.tendencias || {};

      document.getElementById('kpi-receita').innerText = data.kpis.receitaCaptada;
      document.getElementById('trend-kpi-receita').innerHTML = formatHeroTrend2025(tend.deltaReceitaPct, true);

      document.getElementById('kpi-investimento').innerText = data.kpis.investimento;
      document.getElementById('trend-kpi-inv').innerHTML = formatHeroTrend2025(tend.deltaInvestimentoPct, true);
      document.getElementById('badge-inv-dia').innerText = 'Média diária: ' + data.kpis.investimentoMedioDia;

      document.getElementById('kpi-sobrev-meses').innerText = data.kpis.sobrevivenciaMeses;
      document.getElementById('badge-sobrev-dias').innerText = data.kpis.sobrevivenciaDias;

      document.getElementById('kpi-roas').innerText = data.kpis.roasGeral;
      document.getElementById('trend-kpi-roas').innerHTML = formatHeroTrend2025(tend.deltaRoasPct, false);

      document.getElementById('kpi-total-envios').innerText = data.kpis.totalEnvios;
      document.getElementById('trend-kpi-envios').innerHTML = formatHeroTrend2025(tend.deltaEnviosPct, false);

      document.getElementById('atg-bar-gasto').innerText = 'Gasto YTD: ' + data.kpis.investimento;
      document.getElementById('atg-bar-pct').innerText = 'ATG: ' + data.kpis.atgPct;
      document.getElementById('atg-orcamento-txt').innerText = 'Orçamento FY: ' + data.kpis.orcamento;
      document.getElementById('atg-saldo-txt').innerText = 'Saldo Disponível: ' + data.kpis.saldoYTD;

      const pctNum = parseFloat(String(data.kpis.atgPct).replace('%', '').replace(',', '.')) || 0;
      document.getElementById('atg-fill-bar').style.width = Math.min(100, pctNum) + '%';

      document.getElementById('kpi-custo-mkt').innerText = data.kpis.custoEnvioMkt;
      document.getElementById('kpi-custo-utility').innerText = data.kpis.custoEnvioUtility;

      if (chartEnviosInst) chartEnviosInst.destroy();
      if (chartRoasInst) chartRoasInst.destroy();

      chartEnviosInst = new Chart(document.getElementById('chartEnvios'), {
        type: 'bar',
        data: {
          labels: data.enviosPorTemplate.labels,
          datasets: [{ data: data.enviosPorTemplate.data, backgroundColor: '#011E38', borderRadius: 6 }]
        },
        options: {
          indexAxis: 'y', responsive: true, maintainAspectRatio: false, layout: { padding: { right: 55 } },
          plugins: {
            legend: { display: false },
            datalabels: {
              anchor: 'end', align: 'right', color: '#011E38', font: { weight: 'bold', size: 11 },
              formatter: val => val >= 1e6 ? (val/1e6).toFixed(2).replace('.', ',') + ' mi' : (val >= 1e3 ? (val/1e3).toFixed(0) + ' mil' : (val > 0 ? val : '-'))
            }
          },
          scales: { x: { display: false }, y: { grid: { display: false }, ticks: { font: { weight: 'bold', size: 10 } } } }
        }
      });

      chartRoasInst = new Chart(document.getElementById('chartRoas'), {
        type: 'bar',
        data: {
          labels: data.roasPorTemplate.labels,
          datasets: [{ data: data.roasPorTemplate.data, backgroundColor: '#264FEC', borderRadius: 6 }]
        },
        options: {
          indexAxis: 'y', responsive: true, maintainAspectRatio: false, layout: { padding: { right: 40 } },
          plugins: {
            legend: { display: false },
            datalabels: {
              anchor: 'end', align: 'right', color: '#264FEC', font: { weight: 'bold', size: 11 },
              formatter: val => val > 0 ? String(val).replace('.', ',') + 'x' : '-'
            }
          },
          scales: { x: { display: false }, y: { grid: { display: false }, ticks: { font: { weight: 'bold', size: 10 } } } }
        }
      });

      aplicarFiltrosEOrdenacaoJornadas();
    }

    function toggleColPicker(menuId, ev) {
      ev.stopPropagation();
      const target = document.getElementById(menuId);
      const isOpen = target.classList.contains('open');
      document.querySelectorAll('.multi-dropdown, .col-picker-menu').forEach(el => el.classList.remove('open'));
      if (!isOpen) target.classList.add('open');
    }

    function toggleColuna(chave, visivel) {
      colunasVisiveis[chave] = visivel;
      document.querySelectorAll('.col-' + chave).forEach(el => {
        el.style.display = visivel ? '' : 'none';
      });
    }

    function toggleColunaEnt(chave, visivel) {
      colunasEntidadeVisiveis[chave] = visivel;
      document.querySelectorAll('.ent-col-' + chave).forEach(el => {
        el.style.display = visivel ? '' : 'none';
      });
    }

    function aplicarFiltrosEOrdenacaoJornadas() {
      if (!globalData) return;
      let lista = [...(globalData.tabelaRentabilizacao || [])];

      const selTpls = Array.from(document.querySelectorAll('#drop-tbl-tpl input[type="checkbox"]:checked')).map(cb => cb.value);
      const selSts = Array.from(document.querySelectorAll('#drop-tbl-st input[type="checkbox"]:checked')).map(cb => cb.value);
      const termo = document.getElementById('busca-macro').value.trim().toUpperCase();
      const sortBy = document.getElementById('sort-jornadas').value;

      lista = lista.filter(r => {
        if (selTpls.length > 0 && !selTpls.some(t => String(r.template).toUpperCase().includes(t))) return false;
        if (selSts.length > 0 && !selSts.includes(String(r.status).toUpperCase())) return false;
        if (termo && !r.jornada.includes(termo) && !r.responsavel.toUpperCase().includes(termo)) return false;
        return true;
      });

      lista.sort((a, b) => {
        if (sortBy === 'receita_desc') return b.receitaNum - a.receitaNum;
        if (sortBy === 'inv_desc') return b.investimentoNum - a.investimentoNum;
        if (sortBy === 'roas_desc') return b.roasNum - a.roasNum;
        if (sortBy === 'envios_desc') return b.enviosNum - a.enviosNum;
        return 0;
      });

      const tbody = document.getElementById('table-body');
      tbody.innerHTML = '';
      lista.forEach(row => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td style="font-weight:800; color:#011E38;">${row.jornada}</td>
          <td class="left col-responsavel" style="display:${colunasVisiveis.responsavel ? '' : 'none'}"><span class="pill" style="background:#F5F1EB; color:#011E38;">${row.responsavel}</span></td>
          <td class="left col-status" style="display:${colunasVisiveis.status ? '' : 'none'}">${badgeStatus(row.status)}</td>
          <td class="col-bu" style="display:${colunasVisiveis.bu ? '' : 'none'}">${row.bu}</td>
          <td class="col-template" style="display:${colunasVisiveis.template ? '' : 'none'}">${badgeTemplate(row.template)}</td>
          <td class="col-envios" style="display:${colunasVisiveis.envios ? '' : 'none'}">${row.envios} ${formatTendencia2025(row.deltaEnviosPct)}</td>
          <td class="col-entregas" style="display:${colunasVisiveis.entregas ? '' : 'none'}">${row.entregas}</td>
          <td class="col-pedidos" style="display:${colunasVisiveis.pedidos ? '' : 'none'}">${row.pedidos.toLocaleString('pt-BR')}</td>
          <td class="col-investimento" style="display:${colunasVisiveis.investimento ? '' : 'none'}">${row.investimento}</td>
          <td class="col-receita" style="color:#264FEC; font-weight:800; display:${colunasVisiveis.receita ? '' : 'none'}">${row.receita} ${formatTendencia2025(row.deltaReceitaPct)}</td>
          <td class="col-roas" style="display:${colunasVisiveis.roas ? '' : 'none'}"><span class="pill green">${row.roas}</span> ${formatTendencia2025(row.deltaRoasPct)}</td>
          <td class="col-sobrev" style="display:${colunasVisiveis.sobrev ? '' : 'none'}"><span class="pill amber">${row.diasSobrevivencia}</span></td>
          <td class="col-txentrega" style="display:${colunasVisiveis.txentrega ? '' : 'none'}">${row.taxaEntrega}</td>
          <td class="col-txconv" style="display:${colunasVisiveis.txconv ? '' : 'none'}">${row.taxaConversao}</td>
        `;
        tbody.appendChild(tr);
      });
    }

    // =========================================================================
    // ABA DETALHAMENTO
    // =========================================================================
    function popularSelectsJornadaDetalhamento(buFiltro) {
      if (!globalData || !globalData.seriesJornadas) return;
      const selDet = document.getElementById('det-jornada');
      const selDetComp = document.getElementById('det-jornada-comp');
      const valAtual1 = selDet.value;
      const valAtual2 = selDetComp.value;

      const campanhasDisponiveis = (globalData.opcoesFiltros.campanhas || []).filter(c => {
        if (!buFiltro || buFiltro === 'TODAS') return true;
        const s = globalData.seriesJornadas[c];
        return s && Array.isArray(s.bus) && s.bus.includes(buFiltro);
      });

      selDet.innerHTML = '';
      selDetComp.innerHTML = '<option value="NENHUMA">— Sem Comparação —</option>';

      campanhasDisponiveis.forEach(c => {
        const opt1 = document.createElement('option');
        opt1.value = c; opt1.textContent = c;
        selDet.appendChild(opt1);

        const opt2 = document.createElement('option');
        opt2.value = c; opt2.textContent = c;
        selDetComp.appendChild(opt2);
      });

      if (campanhasDisponiveis.includes(valAtual1)) {
        selDet.value = valAtual1;
      } else if (campanhasDisponiveis.includes('CARRINHO ABANDONADO')) {
        selDet.value = 'CARRINHO ABANDONADO';
      }

      if (campanhasDisponiveis.includes(valAtual2)) {
        selDetComp.value = valAtual2;
      } else if (campanhasDisponiveis.includes('SEMANA DO CONSUMIDOR') && selDet.value !== 'SEMANA DO CONSUMIDOR') {
        selDetComp.value = 'SEMANA DO CONSUMIDOR';
      } else {
        selDetComp.value = 'NENHUMA';
      }
    }

    function aoMudarBUDetalhamento() {
      const buSel = document.getElementById('det-bu').value;
      popularSelectsJornadaDetalhamento(buSel);
      renderDetalhamentoJornada();
    }

    function renderDetalhamentoJornada() {
      if (!globalData || !globalData.seriesJornadas) return;
      const buSel = document.getElementById('det-bu').value || 'TODAS';
      const jornada1 = document.getElementById('det-jornada').value;
      const jornada2 = document.getElementById('det-jornada-comp').value;
      const gran = document.getElementById('det-granularidade').value;

      const dtIni = document.getElementById('det-data-ini').value;
      const dtFim = document.getElementById('det-data-fim').value;

      const metricasChecks = Array.from(document.querySelectorAll('#drop-det-metricas input[type="checkbox"]:checked'));
      const metricasSel = metricasChecks.length > 0 ? metricasChecks.map(cb => cb.value) : ['roas'];
      const nomesMetricas = metricasChecks.length > 0 ? metricasChecks.map(cb => cb.parentElement.innerText.trim()) : ['ROAS'];
      const metricaPrincipal = metricasSel[0];

      const s1 = globalData.seriesJornadas[jornada1];
      if (!s1) return;

      const filtrarPontosPorData = arr => {
        if (!dtIni && !dtFim) return arr;
        return arr.filter(p => {
          const k = p.rawKey;
          if (dtIni) {
            const cmpIni = gran === 'anual' ? dtIni.slice(0, 4) : (gran === 'mensal' ? dtIni.slice(0, 7) : dtIni);
            if (k < cmpIni) return false;
          }
          if (dtFim) {
            const cmpFim = gran === 'anual' ? dtFim.slice(0, 4) : (gran === 'mensal' ? dtFim.slice(0, 7) : dtFim);
            if (k > cmpFim) return false;
          }
          return true;
        });
      };

      const pontos1 = filtrarPontosPorData(s1[gran] || []);

      let pontos2 = [];
      if (jornada2 !== 'NENHUMA' && globalData.seriesJornadas[jornada2]) {
        const s2 = globalData.seriesJornadas[jornada2];
        pontos2 = filtrarPontosPorData(s2[gran] || []);
      }

      const mapaLabels = new Map();
      pontos1.forEach(p => mapaLabels.set(p.rawKey, p.label));
      pontos2.forEach(p => mapaLabels.set(p.rawKey, p.label));
      const chavesOrdenadas = Array.from(mapaLabels.keys()).sort();
      const labels = chavesOrdenadas.map(k => mapaLabels.get(k));

      const formatarValor = (val, met) => {
        if (val === null || val === undefined || val <= 0) return '-';
        if (met === 'receita' || met === 'investimento') {
          return 'R$ ' + (val >= 1e6 ? (val/1e6).toFixed(2).replace('.', ',') + ' mi' : (val >= 1e3 ? (val/1e3).toFixed(1).replace('.', ',') + ' mil' : val.toFixed(2).replace('.', ',')));
        }
        if (met === 'roas') return val.toFixed(2).replace('.', ',') + 'x';
        if (met === 'txEntrega' || met === 'txConversao') return val.toFixed(2).replace('.', ',') + '%';
        return Math.round(val).toLocaleString('pt-BR');
      };

      const pontosValidos = pontos1.filter(p => (p[metricaPrincipal] || 0) > 0);
      if (pontosValidos.length > 0) {
        let maxObj = pontosValidos[0];
        let minObj = pontosValidos[0];
        let soma = 0;
        pontosValidos.forEach(p => {
          const v = p[metricaPrincipal];
          if (v > maxObj[metricaPrincipal]) maxObj = p;
          if (v < minObj[metricaPrincipal]) minObj = p;
          soma += v;
        });
        const media = soma / pontosValidos.length;

        document.getElementById('det-kpi-pico').innerText = formatarValor(maxObj[metricaPrincipal], metricaPrincipal);
        document.getElementById('det-badge-pico').innerText = 'Período: ' + maxObj.label;
        document.getElementById('det-kpi-vale').innerText = formatarValor(minObj[metricaPrincipal], metricaPrincipal);
        document.getElementById('det-badge-vale').innerText = 'Período: ' + minObj.label;
        document.getElementById('det-kpi-media').innerText = formatarValor(media, metricaPrincipal);
        document.getElementById('det-badge-total').innerText = (metricaPrincipal === 'roas' || metricaPrincipal.startsWith('tx'))
          ? 'Períodos ativos: ' + pontosValidos.length
          : 'Acumulado: ' + formatarValor(soma, metricaPrincipal);
      } else {
        document.getElementById('det-kpi-pico').innerText = '-';
        document.getElementById('det-badge-pico').innerText = 'Período: -';
        document.getElementById('det-kpi-vale').innerText = '-';
        document.getElementById('det-badge-vale').innerText = 'Período: -';
        document.getElementById('det-kpi-media').innerText = '-';
        document.getElementById('det-badge-total').innerText = 'Total: -';
      }

      const nomeGran = gran === 'anual' ? 'Anual' : (gran === 'mensal' ? 'Mensal' : (gran === 'semanal' ? 'Semanal' : 'Diário'));
      const tagBU = buSel !== 'TODAS' ? ` [${buSel}]` : '';
      document.getElementById('det-chart-titulo').innerText = jornada2 !== 'NENHUMA'
        ? `${jornada1} vs ${jornada2}${tagBU} • ${nomesMetricas.join(' & ')} (${nomeGran})`
        : `${jornada1}${tagBU} • ${nomesMetricas.join(' & ')} (Visão ${nomeGran})`;

      const datasets = [];
      const scalesConfig = {
        x: { grid: { display: false }, ticks: { font: { weight: 'bold', size: 11 } } },
        y: {
          type: 'linear',
          position: 'left',
          grid: { color: '#eae5dd' },
          ticks: { callback: v => formatarValor(v, metricaPrincipal) }
        }
      };

      if (metricasSel.length === 2) {
        scalesConfig.y1 = {
          type: 'linear',
          position: 'right',
          grid: { drawOnChartArea: false },
          ticks: { callback: v => formatarValor(v, metricasSel[1]) }
        };
      }

      const coresLinhas = ['#264FEC', '#FFBC82', '#011E38', '#047857'];
      let colorIdx = 0;

      metricasSel.forEach((met, mIdx) => {
        const yAxis = mIdx === 0 ? 'y' : 'y1';
        const map1 = new Map(pontos1.map(p => [p.rawKey, p[met] || 0]));
        const cor1 = coresLinhas[colorIdx++ % coresLinhas.length];

        datasets.push({
          label: `${jornada1} (${nomesMetricas[mIdx]})`,
          data: chavesOrdenadas.map(k => map1.has(k) ? map1.get(k) : null),
          borderColor: cor1,
          backgroundColor: cor1,
          borderWidth: 3,
          pointRadius: 5,
          tension: 0.25,
          yAxisID: yAxis,
          spanGaps: true,
          datalabels: {
            align: mIdx === 0 ? 'top' : 'bottom',
            color: cor1 === '#FFBC82' ? '#011E38' : cor1,
            font: { weight: 'bold', size: 10 },
            formatter: v => formatarValor(v, met)
          }
        });

        if (jornada2 !== 'NENHUMA') {
          const map2 = new Map(pontos2.map(p => [p.rawKey, p[met] || 0]));
          const cor2 = coresLinhas[colorIdx++ % coresLinhas.length];
          datasets.push({
            label: `${jornada2} (${nomesMetricas[mIdx]})`,
            data: chavesOrdenadas.map(k => map2.has(k) ? map2.get(k) : null),
            borderColor: cor2,
            backgroundColor: cor2,
            borderWidth: 3,
            borderDash: [5, 4],
            pointRadius: 5,
            tension: 0.25,
            yAxisID: yAxis,
            spanGaps: true,
            datalabels: {
              align: 'bottom',
              color: cor2 === '#FFBC82' ? '#011E38' : cor2,
              font: { weight: 'bold', size: 10 },
              formatter: v => formatarValor(v, met)
            }
          });
        }
      });

      if (chartDetalhamentoInst) chartDetalhamentoInst.destroy();
      chartDetalhamentoInst = new Chart(document.getElementById('chartDetalhamento'), {
        type: 'line',
        data: { labels: labels, datasets: datasets },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          layout: { padding: { top: 26, bottom: 18, right: 20 } },
          plugins: {
            legend: { display: true, position: 'top', labels: { font: { weight: 'bold', size: 12 } } }
          },
          scales: scalesConfig
        }
      });
    }

    // =========================================================================
    // ORÇAMENTOS (CRUD EM MEMÓRIA)
    // =========================================================================
    function renderOrcamentos() {
      if (!globalData || !globalData.orcamentos) return;
      const orc = globalData.orcamentos;

      document.getElementById('orc-geral-valor').value = orc.orcamentoGeral || '';
      document.getElementById('orc-geral-obs').value = orc.observacaoGeral || '';

      const tbody = document.getElementById('table-orcamentos-body');
      tbody.innerHTML = '';

      const lista = orc.jornadas || [];
      if (!lista.length) {
        tbody.innerHTML = '<tr><td colspan="7" class="left" style="color:#5a6a7e;">Nenhum orçamento específico por jornada cadastrado ainda.</td></tr>';
        return;
      }

      const mapaGastos = {};
      (globalData.tabelaRentabilizacao || []).forEach(j => {
        mapaGastos[j.jornada] = j.investimentoNum || 0;
      });

      const fmtBRL = v => 'R$ ' + Math.round(v).toLocaleString('pt-BR');

      lista.forEach(item => {
        const gasto = mapaGastos[item.jornada] || 0;
        const saldo = Math.max(0, item.orcamento - gasto);
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td class="left" style="font-weight:800; color:#011E38;">${item.jornada}</td>
          <td style="font-weight:800; color:#264FEC;">${fmtBRL(item.orcamento)}</td>
          <td>${fmtBRL(gasto)}</td>
          <td style="color:#047857; font-weight:800;">${fmtBRL(saldo)}</td>
          <td class="left">${item.observacao || '-'}</td>
          <td class="left">${item.atualizadoEm || '-'}</td>
          <td style="white-space:nowrap;">
            <button class="btn-sm" onclick='editarOrcamentoJornada(${JSON.stringify(item)})'>Editar</button>
            <button class="btn-sm danger" onclick="removerOrcamentoJornada(${item.rowIdx})">Excluir</button>
          </td>
        `;
        tbody.appendChild(tr);
      });
    }

    function enviarOrcamentoGeral() {
      const val = parseFloat(document.getElementById('orc-geral-valor').value);
      if (isNaN(val) || val < 0) {
        mostrarToastGB("Informe um valor válido para o Orçamento Principal.");
        return;
      }
      MOCK_DB.orcamentoGeral = val;
      MOCK_DB.observacaoGeral = document.getElementById('orc-geral-obs').value.trim();
      mostrarToastGB("Orçamento principal atualizado!");
      carregarDados();
    }

    function editarOrcamentoJornada(item) {
      document.getElementById('orc-jornada-form-titulo').innerText = 'Editando Orçamento: ' + item.jornada;
      document.getElementById('orc-row-idx').value = item.rowIdx;
      document.getElementById('orc-jornada-nome').value = item.jornada;
      document.getElementById('orc-jornada-valor').value = item.orcamento;
      document.getElementById('orc-jornada-obs').value = item.observacao || '';
      document.getElementById('btn-salvar-orc-jornada').innerText = 'Salvar Alterações';
      document.getElementById('btn-cancelar-orc-jornada').style.display = 'inline-block';
      document.getElementById('orc-jornada-valor').scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    function limparFormOrcamentoJornada() {
      document.getElementById('orc-jornada-form-titulo').innerText = 'Definir Orçamento por Jornada';
      document.getElementById('orc-row-idx').value = '';
      document.getElementById('orc-jornada-valor').value = '';
      document.getElementById('orc-jornada-obs').value = '';
      document.getElementById('btn-salvar-orc-jornada').innerText = '+ Salvar Orçamento da Jornada';
      document.getElementById('btn-cancelar-orc-jornada').style.display = 'none';
    }

    function enviarOrcamentoJornada() {
      const jornada = document.getElementById('orc-jornada-nome').value;
      const val = parseFloat(document.getElementById('orc-jornada-valor').value);
      if (!jornada || isNaN(val) || val < 0) {
        mostrarToastGB("Selecione uma jornada e informe um orçamento válido.");
        return;
      }
      const rowIdx = document.getElementById('orc-row-idx').value;
      const obs = document.getElementById('orc-jornada-obs').value.trim();

      if (rowIdx) {
        const idx = MOCK_DB.orcamentosJornadas.findIndex(x => String(x.rowIdx) === String(rowIdx));
        if (idx >= 0) {
          MOCK_DB.orcamentosJornadas[idx] = { ...MOCK_DB.orcamentosJornadas[idx], jornada, orcamento: val, observacao: obs, atualizadoEm: '27/03/2026' };
        }
      } else {
        MOCK_DB.orcamentosJornadas.push({ rowIdx: Date.now(), jornada, orcamento: val, observacao: obs, atualizadoEm: '27/03/2026' });
      }
      limparFormOrcamentoJornada();
      mostrarToastGB("Orçamento da jornada salvo com sucesso!");
      carregarDados();
    }

    function removerOrcamentoJornada(rowIdx) {
      if (!confirm("Deseja remover o orçamento desta jornada?")) return;
      MOCK_DB.orcamentosJornadas = MOCK_DB.orcamentosJornadas.filter(x => x.rowIdx !== rowIdx);
      mostrarToastGB("Orçamento da jornada removido.");
      carregarDados();
    }

    // =========================================================================
    // GOVERNANÇA, REPORT, PROJETOS E ENTIDADES (CRUD EM MEMÓRIA)
    // =========================================================================
    function renderGovernanca(lista) {
      const tbody = document.getElementById('table-gov-body');
      tbody.innerHTML = '';
      (lista || []).forEach(g => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td class="left" style="font-weight:800; color:#011E38;">${g.jornada}</td>
          <td class="left"><span class="pill" style="background:#F5F1EB; color:#011E38;">${g.responsavel || '-'}</span></td>
          <td class="left">${g.bu || '-'}</td>
          <td class="left">${g.frente || '-'}</td>
          <td class="left">${badgeTemplate(g.tipoTemplate)}</td>
          <td class="left">${badgeStatus(g.status)}</td>
          <td class="left">${g.dataInicio || '-'}</td>
          <td class="left">${g.dataFim || '-'}</td>
          <td style="white-space:nowrap;">
            <button class="btn-sm" onclick='editarGovernanca(${JSON.stringify(g)})'>Editar</button>
            <button class="btn-sm danger" onclick="removerGovernanca(${g.rowIdx})">Excluir</button>
          </td>
        `;
        tbody.appendChild(tr);
      });
    }

    function editarGovernanca(item) {
      document.getElementById('gov-form-titulo').innerText = 'Editando Jornada: ' + item.jornada;
      document.getElementById('gov-row-idx').value = item.rowIdx;
      document.getElementById('gov-jornada').value = item.jornada;
      document.getElementById('gov-responsavel').value = item.responsavel;
      document.getElementById('gov-bu').value = item.bu || 'BOT';
      document.getElementById('gov-frente').value = item.frente || 'Rentabilização';
      document.getElementById('gov-template').value = item.tipoTemplate || 'Marketing';
      document.getElementById('gov-status').value = item.status || 'Ativa';
      document.getElementById('gov-inicio').value = item.dataInicio || '';
      document.getElementById('gov-fim').value = item.dataFim || '';
      document.getElementById('btn-salvar-gov').innerText = 'Salvar Alterações';
      document.getElementById('btn-cancelar-gov').style.display = 'inline-block';
      document.getElementById('gov-jornada').scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    function limparFormGovernanca() {
      document.getElementById('gov-form-titulo').innerText = 'Cadastrar ou Editar Jornada / Disparo';
      document.getElementById('gov-row-idx').value = '';
      document.getElementById('gov-jornada').value = '';
      document.getElementById('gov-responsavel').value = '';
      document.getElementById('gov-inicio').value = '';
      document.getElementById('gov-fim').value = '';
      document.getElementById('btn-salvar-gov').innerText = '+ Salvar Jornada';
      document.getElementById('btn-cancelar-gov').style.display = 'none';
    }

    function enviarGovernanca() {
      const payload = {
        rowIdx: document.getElementById('gov-row-idx').value,
        jornada: document.getElementById('gov-jornada').value.trim().toUpperCase(),
        responsavel: document.getElementById('gov-responsavel').value.trim(),
        bu: document.getElementById('gov-bu').value,
        frente: document.getElementById('gov-frente').value,
        tipoTemplate: document.getElementById('gov-template').value,
        status: document.getElementById('gov-status').value,
        dataInicio: document.getElementById('gov-inicio').value.trim(),
        dataFim: document.getElementById('gov-fim').value.trim()
      };
      if (!payload.jornada || !payload.responsavel) {
        mostrarToastGB("Preencha ao menos o nome da Jornada/Disparo e o Focal.");
        return;
      }

      if (payload.rowIdx) {
        const idx = MOCK_DB.governanca.findIndex(x => String(x.rowIdx) === String(payload.rowIdx));
        if (idx >= 0) MOCK_DB.governanca[idx] = { ...payload, rowIdx: Number(payload.rowIdx) };
      } else {
        MOCK_DB.governanca.unshift({ ...payload, rowIdx: Date.now() });
      }

      limparFormGovernanca();
      mostrarToastGB("Registro de governança salvo!");
      carregarDados();
    }

    function removerGovernanca(rowIdx) {
      if (!confirm("Deseja remover este registro?")) return;
      MOCK_DB.governanca = MOCK_DB.governanca.filter(x => x.rowIdx !== rowIdx);
      mostrarToastGB("Registro removido.");
      carregarDados();
    }

    function filtrarTabelaGov() {
      const termo = document.getElementById('busca-gov').value.toUpperCase();
      document.querySelectorAll('#table-gov-body tr').forEach(tr => {
        tr.style.display = tr.innerText.toUpperCase().includes(termo) ? '' : 'none';
      });
    }

    function renderMuralNotas(notas) {
      const mural = document.getElementById('mural-reportes');
      mural.innerHTML = '';
      if (!notas || !notas.length) {
        mural.innerHTML = '<div style="font-size:0.84rem; color:#5a6a7e;">Nenhum report registrado ainda. Utilize o formulário acima para registrar os pontos da reunião.</div>';
        return;
      }
      notas.forEach(n => {
        const div = document.createElement('div');
        div.className = 'update-card';
        div.innerHTML = `
          <div class="update-top">
            <span class="pill">${n.time || 'Geral'} • ${n.dataReuniao || n.dataRegistro}</span>
            ${badgeStatus(n.status)}
          </div>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            <span class="pill" style="background:#ffffff; color:#011E38;">Marca: ${n.marcas}</span>
            <span class="pill" style="background:#ffffff; color:#011E38;">Campanha: ${n.campanhas}</span>
          </div>
          <div class="update-desc">${n.atualizacao}</div>
          <div class="update-meta">
            <span>Focal: <strong>${n.responsavel || 'Equipe CRM'}</strong></span>
            <span>Registrado em: ${n.dataRegistro}</span>
          </div>
          <div class="update-actions">
            <button class="btn-sm" onclick='editarNotaSemanal(${JSON.stringify(n)})'>Editar</button>
            <button class="btn-sm danger" onclick="removerNotaSemanal(${n.rowIdx})">Apagar</button>
          </div>
        `;
        mural.appendChild(div);
      });
    }

    function editarNotaSemanal(item) {
      document.getElementById('rep-form-titulo').innerText = 'Editando Report (' + (item.dataReuniao || item.dataRegistro) + ')';
      document.getElementById('rep-row-idx').value = item.rowIdx;

      if (item.dataReuniao && item.dataReuniao.includes('/')) {
        const partes = item.dataReuniao.split('/');
        if (partes.length === 3) {
          document.getElementById('rep-data').value = `${partes[2]}-${partes[1]}-${partes[0]}`;
        }
      }

      const marcasArr = String(item.marcas || '').split(',').map(s => s.trim());
      document.querySelectorAll('#list-rep-marca input[type="checkbox"]').forEach(cb => {
        cb.checked = marcasArr.includes(cb.value);
      });
      atualizarLabelFormMulti('rep-marca');

      const campsArr = String(item.campanhas || '').split(',').map(s => s.trim());
      document.querySelectorAll('#list-rep-camp input[type="checkbox"]').forEach(cb => {
        cb.checked = campsArr.includes(cb.value);
      });
      atualizarLabelFormMulti('rep-camp');

      document.getElementById('rep-time').value = item.time || 'Rentabilização';
      document.getElementById('rep-responsavel').value = item.responsavel || '';
      document.getElementById('rep-status').value = item.status || 'Alinhamento Reunião';
      document.getElementById('rep-atualizacao').value = item.atualizacao || '';

      document.getElementById('btn-salvar-rep').innerText = 'Salvar Alterações';
      document.getElementById('btn-cancelar-rep').style.display = 'inline-block';
      document.getElementById('rep-atualizacao').scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    function limparFormReport() {
      document.getElementById('rep-form-titulo').innerText = 'Registrar Atualização de Reunião / Jornada';
      document.getElementById('rep-row-idx').value = '';
      document.getElementById('rep-data').value = '2026-03-27';
      document.getElementById('rep-responsavel').value = '';
      document.getElementById('rep-atualizacao').value = '';

      document.querySelectorAll('#list-rep-marca input[type="checkbox"]').forEach(cb => cb.checked = false);
      atualizarLabelFormMulti('rep-marca');
      document.querySelectorAll('#list-rep-camp input[type="checkbox"]').forEach(cb => cb.checked = false);
      atualizarLabelFormMulti('rep-camp');

      document.getElementById('btn-salvar-rep').innerText = '+ Publicar Report';
      document.getElementById('btn-cancelar-rep').style.display = 'none';
    }

    function enviarNotaSemanal() {
      const dataRaw = document.getElementById('rep-data').value;
      const dataFormatada = dataRaw ? dataRaw.split('-').reverse().join('/') : '27/03/2026';
      const marcasSel = obterSelecionadosMulti('rep-marca');
      const campsSel = obterSelecionadosMulti('rep-camp');

      const payload = {
        rowIdx: document.getElementById('rep-row-idx').value,
        dataReuniao: dataFormatada,
        dataRegistro: '27/03/2026 14:30',
        marcas: marcasSel.length > 0 ? marcasSel.join(', ') : 'Não se aplica',
        campanhas: campsSel.length > 0 ? campsSel.join(', ') : 'Não se aplica',
        time: document.getElementById('rep-time').value,
        status: document.getElementById('rep-status').value,
        responsavel: document.getElementById('rep-responsavel').value.trim() || 'CRM',
        atualizacao: document.getElementById('rep-atualizacao').value.trim()
      };
      if (!payload.atualizacao) {
        mostrarToastGB("Descreva o que foi falado na reunião ou o que está sendo feito.");
        return;
      }

      if (payload.rowIdx) {
        const idx = MOCK_DB.notasReport.findIndex(x => String(x.rowIdx) === String(payload.rowIdx));
        if (idx >= 0) MOCK_DB.notasReport[idx] = { ...payload, rowIdx: Number(payload.rowIdx) };
      } else {
        MOCK_DB.notasReport.unshift({ ...payload, rowIdx: Date.now() });
      }

      limparFormReport();
      globalData.notasReport = MOCK_DB.notasReport;
      renderMuralNotas(MOCK_DB.notasReport);
      mostrarToastGB("Report salvo com sucesso!");
    }

    function removerNotaSemanal(rowIdx) {
      if (!confirm("Deseja apagar este report permanentemente?")) return;
      MOCK_DB.notasReport = MOCK_DB.notasReport.filter(x => x.rowIdx !== rowIdx);
      globalData.notasReport = MOCK_DB.notasReport;
      renderMuralNotas(MOCK_DB.notasReport);
      mostrarToastGB("Report removido.");
    }

    function filtrarMuralReport() {
      const termo = document.getElementById('busca-report').value.toUpperCase();
      document.querySelectorAll('#mural-reportes .update-card').forEach(card => {
        card.style.display = card.innerText.toUpperCase().includes(termo) ? 'flex' : 'none';
      });
    }

    function renderProjetos(projetos) {
      const container = document.getElementById('lista-projetos');
      container.innerHTML = '';
      if (!projetos || !projetos.length) {
        container.innerHTML = '<div style="font-size:0.82rem; color:#5a6a7e;">Nenhum projeto cadastrado ainda. Utilize o formulário acima para adicionar.</div>';
        return;
      }
      projetos.forEach(p => {
        const corStatus = p.status === 'Bloqueado' ? 'red' : (p.status === 'Concluído' ? 'green' : 'amber');
        const linkHtml = p.linkMateriais
          ? `<a href="${p.linkMateriais}" target="_blank" rel="noopener noreferrer" class="link-material-btn">🔗 Acessar Materiais</a>`
          : '';
        const div = document.createElement('div');
        div.className = 'update-card';
        div.innerHTML = `
          <div class="update-top"><span class="pill">${p.id} • ${p.marca} • ${p.time}</span><span class="pill ${corStatus}">${p.status}</span></div>
          <div class="update-title">${p.projeto}</div>
          <div class="update-desc">${p.descricao || 'Sem descrição detalhada.'}</div>
          ${linkHtml}
          <div class="update-meta"><span>Focal: <strong>${p.responsavel || '-'}</strong></span><span>Prazo: <strong>${p.prazo || '-'}</strong></span></div>
        `;
        container.appendChild(div);
      });
    }

    function enviarProjeto() {
      const projeto = document.getElementById('prj-nome').value.trim();
      if (!projeto) {
        mostrarToastGB("Informe o nome do projeto antes de salvar.");
        return;
      }
      const novo = {
        id: 'PRJ-0' + (MOCK_DB.projetos.length + 1),
        projeto,
        marca: document.getElementById('prj-marca').value,
        time: document.getElementById('prj-time').value,
        status: document.getElementById('prj-status').value,
        prazo: document.getElementById('prj-prazo').value.trim() || '30/04/2026',
        responsavel: document.getElementById('prj-resp').value.trim() || 'CRM',
        linkMateriais: document.getElementById('prj-link').value.trim(),
        descricao: document.getElementById('prj-desc').value.trim()
      };
      MOCK_DB.projetos.unshift(novo);
      document.getElementById('prj-nome').value = '';
      document.getElementById('prj-link').value = '';
      document.getElementById('prj-desc').value = '';
      globalData.projetos = MOCK_DB.projetos;
      renderProjetos(MOCK_DB.projetos);
      mostrarToastGB("Projeto adicionado ao roadmap!");
    }

    function renderTabelaEntidadeFiltrada() {
      if (!entidadeTemaAtual) return;
      let lista = [...(entidadeAtualLista || [])];

      const selTpls = Array.from(document.querySelectorAll('#drop-ent-tpl input[type="checkbox"]:checked')).map(cb => cb.value);
      const selSts = Array.from(document.querySelectorAll('#drop-ent-st input[type="checkbox"]:checked')).map(cb => cb.value);
      const termo = document.getElementById('busca-entidade').value.trim().toUpperCase();
      const sortBy = document.getElementById('sort-entidade').value;

      lista = lista.filter(c => {
        if (selTpls.length > 0 && !selTpls.some(t => String(c.template).toUpperCase().includes(t))) return false;
        if (selSts.length > 0 && !selSts.includes(String(c.status).toUpperCase())) return false;
        if (termo && !c.nome.toUpperCase().includes(termo) && !c.responsavel.toUpperCase().includes(termo)) return false;
        return true;
      });

      lista.sort((a, b) => {
        if (sortBy === 'receita_desc') return b.receitaNum - a.receitaNum;
        if (sortBy === 'inv_desc') return b.investimentoNum - a.investimentoNum;
        if (sortBy === 'roas_desc') return b.roasNum - a.roasNum;
        if (sortBy === 'envios_desc') return b.enviosNum - a.enviosNum;
        return 0;
      });

      const tbody = document.getElementById('table-entidade-body');
      tbody.innerHTML = '';
      lista.forEach(c => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td style="font-weight:700; color:${entidadeTemaAtual.dark};">${c.nome}</td>
          <td class="left ent-col-responsavel" style="display:${colunasEntidadeVisiveis.responsavel ? '' : 'none'}"><span class="pill" style="background:#F5F1EB; color:#011E38;">${c.responsavel}</span></td>
          <td class="left ent-col-status" style="display:${colunasEntidadeVisiveis.status ? '' : 'none'}">${badgeStatus(c.status)}</td>
          <td class="ent-col-bu" style="display:${colunasEntidadeVisiveis.bu ? '' : 'none'}">${c.bu}</td>
          <td class="ent-col-template" style="display:${colunasEntidadeVisiveis.template ? '' : 'none'}">${badgeTemplate(c.template)}</td>
          <td class="ent-col-envios" style="display:${colunasEntidadeVisiveis.envios ? '' : 'none'}">${c.envios}</td>
          <td class="ent-col-pedidos" style="display:${colunasEntidadeVisiveis.pedidos ? '' : 'none'}">${c.pedidos.toLocaleString('pt-BR')}</td>
          <td class="ent-col-investimento" style="display:${colunasEntidadeVisiveis.investimento ? '' : 'none'}">${c.investimento}</td>
          <td class="ent-col-receita" style="color:${entidadeTemaAtual.primary}; font-weight:800; display:${colunasEntidadeVisiveis.receita ? '' : 'none'}">${c.receita}</td>
          <td class="ent-col-roas" style="display:${colunasEntidadeVisiveis.roas ? '' : 'none'}"><span class="pill brand">${c.roas}</span></td>
          <td class="ent-col-txentrega" style="display:${colunasEntidadeVisiveis.txentrega ? '' : 'none'}">${c.taxaEntrega}</td>
          <td class="ent-col-txconv" style="display:${colunasEntidadeVisiveis.txconv ? '' : 'none'}">${c.taxaConversao}</td>
        `;
        tbody.appendChild(tr);
      });
    }

    function renderEntidade(chave, tema) {
      let info = null;
      if (chave.startsWith('marca_')) {
        info = globalData.marcas[chave.replace('marca_', '')];
      } else if (chave.startsWith('time_')) {
        info = globalData.times[chave.replace('time_', '')];
      }
      if (!info) return;

      const selCamps = obterSelecionadosMulti('campanha');
      const selBUs = obterSelecionadosMulti('bu');
      entidadeAtualLista = info.tabela.filter(c => {
        if (selCamps.length > 0 && !selCamps.includes(c.nome)) return false;
        if (selBUs.length > 0 && !selBUs.includes(c.bu)) return false;
        return true;
      });
      entidadeTemaAtual = tema;

      document.getElementById('ent-kpi-receita').innerText = info.kpis.receita;
      document.getElementById('ent-kpi-investimento').innerText = info.kpis.investimento;
      document.getElementById('ent-kpi-roas').innerText = info.kpis.roas;
      document.getElementById('ent-kpi-envios').innerText = info.kpis.envios;
      document.getElementById('ent-badge-entrega').innerText = 'Entrega: ' + info.kpis.taxaEntrega;
      document.getElementById('ent-kpi-conversao').innerText = info.kpis.taxaConversao;

      const destContainer = document.getElementById('ent-top-destaques');
      destContainer.innerHTML = '';
      const destaques = (info.topDestaques || []).filter(d => selCamps.length === 0 || selCamps.includes(d.nome));

      if (!destaques.length) {
        destContainer.innerHTML = '<div style="font-size:0.82rem; color:#5a6a7e;">Sem movimentação recente para destacar neste recorte.</div>';
      } else {
        destaques.forEach((d, idx) => {
          const badgeCresc = d.temComparativo
            ? (d.crescRoasPct >= 0
                ? `<span class="pill green" title="ROAS (${d.periodoTexto})">▲ +${String(d.crescRoasPct).replace('.', ',')}% ROAS</span>`
                : `<span class="pill red" title="ROAS (${d.periodoTexto})">▼ ${String(d.crescRoasPct).replace('.', ',')}% ROAS</span>`)
            : `<span class="pill brand">${d.periodoTexto}</span>`;

          const card = document.createElement('div');
          card.className = 'destaque-card';
          card.innerHTML = `
            <div class="destaque-top">
              <span class="destaque-rank">#${idx + 1} Destaque</span>
              ${badgeCresc}
            </div>
            <div class="destaque-nome">${d.nome}</div>
            <div style="font-size:0.73rem; color:#5a6a7e;">Focal: <strong>${d.responsavel}</strong></div>
            <div class="destaque-metrics">
              <div class="dm-item"><span>ROAS</span><strong style="color:var(--brand-primary);">${d.roas}</strong></div>
              <div class="dm-item"><span>Tx. Conv.</span><strong>${d.taxaConversao}</strong></div>
              <div class="dm-item"><span>Receita</span><strong>${d.receita}</strong></div>
            </div>
          `;
          destContainer.appendChild(card);
        });
      }

      renderTabelaEntidadeFiltrada();
    }
