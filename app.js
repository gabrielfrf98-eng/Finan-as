/* =====================================================================
   Finanças: web app de finanças pessoais
   - Sem dependências: HTML, CSS e JavaScript simples.
   - Os dados ficam guardados só neste dispositivo (localStorage).
   - Valores guardados em cêntimos (inteiros) para evitar erros de arredondamento.
   ===================================================================== */
'use strict';

/* ---------- Ícones (traço, estilo SF Symbols) ---------- */
const ICONS = {
  casa: 'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z',
  carrinho: 'M3 4h2l2.4 11h11.2L21 7H6.2M9 20h.01M18 20h.01',
  talheres: 'M7 3v8M4 3v5a3 3 0 0 0 6 0V3M7 11v10M17 3c-2 0-3 2-3 6v4h3v8',
  carro: 'M5 16v-5l2-5h10l2 5v5M3 16h18v3H3zM7 19v2M17 19v2',
  saude: 'M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z',
  estrela: 'M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5l-5.3 2.9 1.2-6-4.5-4.1 6-.7z',
  repetir: 'M17 2l4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3',
  saco: 'M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2',
  livro: 'M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 21V5',
  pontos: 'M5 12h.01M12 12h.01M19 12h.01',
  mala: 'M3 7h18v13H3zM8 7V4h8v3',
  chapeu: 'M2 9l10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5',
  mais: 'M12 5v14M5 12h14',
  percent: 'M5 19 19 5M7 7h.01M17 17h.01',
  setaE: 'M15 18l-6-6 6-6',
  setaD: 'M9 18l6-6-6-6',
  lupa: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4',
  alvo: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
  upload: 'M12 16V4M7 9l5-5 5 5M4 20h16',
  download: 'M12 4v12M7 11l5 5 5-5M4 20h16',
  tabela: 'M3 5h18v14H3zM3 10h18M9 10v9',
  lixo: 'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13',
  magia: 'M5 19 15 9M14 4v2M19 9h2M17.5 5.5 19 4M12 7h2',
  cofre: 'M19 10c0-3.3-3.1-6-7-6S5 6.7 5 10c0 1.9 1 3.6 2.6 4.7L7 19h3l.5-2h3l.5 2h3l-.6-4.3c.8-.6 1.5-1.3 2-2.2H21v-3h-2zM9 9h.01',
  grafico: 'M3 20h18M5 16l4-5 4 3 6-8M15 6h4v4',
  raio: 'M13 2 4 14h7l-1 8 9-12h-7z',
  camisola: 'M8 3 3 6l2 5 2-1v11h10V10l2 1 2-5-5-3a4 4 0 0 1-8 0z',
  escudo: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',
  presente: 'M4 10h16v11H4zM2 6h20v4H2zM12 6v15M12 6C10 2 6 3 7 6M12 6c2-4 6-3 5 0',
  balanca: 'M12 3v18M5 21h14M6 7h12M6 7l-3 7a3 3 0 0 0 6 0zM18 7l-3 7a3 3 0 0 0 6 0z'
};
const svg = (name, extra = '') => `<svg viewBox="0 0 24 24" aria-hidden="true" ${extra}><path d="${ICONS[name] || ICONS.pontos}"/></svg>`;

/* ---------- Categorias ---------- */
const CATS = {
  // Categorias iguais às das folhas mensais do Excel
  expense: [
    { id: 'casa', name: 'Habitação', icon: 'casa', color: '#2F6FEB' },
    { id: 'alimentacao', name: 'Alimentação', icon: 'carrinho', color: '#1E9E5A' },
    { id: 'transportes', name: 'Transporte', icon: 'carro', color: '#F59E0B' },
    { id: 'servicos', name: 'Serviços', icon: 'raio', color: '#0EA5E9' },
    { id: 'saude', name: 'Saúde', icon: 'saude', color: '#EC4899' },
    { id: 'educacao', name: 'Educação', icon: 'livro', color: '#6366F1' },
    { id: 'lazer', name: 'Lazer', icon: 'estrela', color: '#8B5CF6' },
    { id: 'vestuario', name: 'Vestuário', icon: 'camisola', color: '#D946EF' },
    { id: 'seguros', name: 'Seguros', icon: 'escudo', color: '#64748B' },
    { id: 'outros', name: 'Outros', icon: 'pontos', color: '#8E8E99' }
  ],
  income: [
    { id: 'salario', name: 'Salário', icon: 'mala', color: '#1E9E5A' },
    { id: 'subsidio', name: 'Subsídio de alimentação', icon: 'talheres', color: '#14B8A6' },
    { id: 'extra', name: 'Rendimentos extra', icon: 'mais', color: '#F59E0B' },
    { id: 'rendinvest', name: 'Investimentos', icon: 'grafico', color: '#8B5CF6' },
    { id: 'outras', name: 'Outras receitas', icon: 'presente', color: '#8E8E99' },
    // O que sobrou do mês anterior: fica registado mas NÃO conta como receita (a app já transporta o saldo)
    { id: 'transitado', name: 'Saldo transitado', icon: 'repetir', color: '#8E8E99' }
  ],
  // Poupança: dinheiro que sai do disponível mas continua a ser teu (conta para o património)
  saving: [
    { id: 'poupanca', name: 'Poupança', icon: 'cofre', color: '#2F6FEB' },
    { id: 'investimentos', name: 'Investimentos', icon: 'grafico', color: '#8B5CF6' }
  ]
};
// Categorias antigas (só para mostrar movimentos registados antes)
const LEGACY = [
  { id: 'restaurantes', name: 'Restaurantes', icon: 'talheres', color: '#E5484D' },
  { id: 'subscricoes', name: 'Subscrições', icon: 'repetir', color: '#14B8A6' },
  { id: 'compras', name: 'Compras', icon: 'saco', color: '#F97316' },
  { id: 'bolsas', name: 'Bolsas', icon: 'chapeu', color: '#2F6FEB' },
  { id: 'juros', name: 'Juros', icon: 'percent', color: '#14B8A6' }
];
const SAVE_COLOR = '#2F6FEB';
const TYPE_LABEL = { expense: 'Despesa', income: 'Receita', saving: 'Poupança' };
const catById = (id) => [...CATS.expense, ...CATS.income, ...CATS.saving, ...LEGACY].find((c) => c.id === id) || CATS.expense[CATS.expense.length - 1];
const GOAL_COLORS = ['#2F6FEB', '#1E9E5A', '#F59E0B', '#E5484D', '#8B5CF6', '#14B8A6', '#EC4899'];

/* ---------- Dados ---------- */
const KEY = 'financas-v1';
const emptyData = () => ({ tx: [], goals: [], limits: { total: 0, cats: {} }, netStart: 0, fixed: [], fixedLog: {}, holdings: [], hStart: '', adj: [] });
let data = load();

function load() {
  try { return Object.assign(emptyData(), JSON.parse(localStorage.getItem(KEY)) || {}); }
  catch { return emptyData(); }
}
function save() { localStorage.setItem(KEY, JSON.stringify(data)); }
// Pede ao browser para não apagar os dados quando há pouco espaço.
if (navigator.storage && navigator.storage.persist) navigator.storage.persist();

const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

/* ---------- Formatação pt-PT ---------- */
// Formato manual para garantir sempre "1.234,56 €" (o Intl em pt-PT não agrupa milhares abaixo de 10.000).
function eur(cents, { sign = false, decimals = true } = {}) {
  const neg = cents < 0, abs = Math.abs(Math.round(cents));
  const int = Math.floor(abs / 100).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const dec = (abs % 100).toString().padStart(2, '0');
  const s = (decimals ? `${int},${dec}` : int) + ' €';
  if (neg) return '−' + s;
  return sign && cents > 0 ? '+' + s : s;
}
const MONTHS = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const WD = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const pad = (n) => String(n).padStart(2, '0');
const isoDate = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const today = () => isoDate(new Date());
const ymOf = (iso) => iso.slice(0, 7);
const parseISO = (iso) => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d); };
function addMonths(ym, n) { const [y, m] = ym.split('-').map(Number); const d = new Date(y, m - 1 + n, 1); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}`; }
const monthLabel = (ym) => { const [y, m] = ym.split('-').map(Number); return `${cap(MONTHS[m - 1])} ${y}`; };
const monthShort = (ym) => cap(MONTHS[Number(ym.slice(5)) - 1].slice(0, 3));
function dayLabel(iso) {
  const t = today(), d = parseISO(iso);
  const y = new Date(); y.setDate(y.getDate() - 1);
  const base = `${d.getDate()} ${MONTHS[d.getMonth()].slice(0, 3)}`;
  if (iso === t) return `Hoje, ${base}`;
  if (iso === isoDate(y)) return `Ontem, ${base}`;
  return `${WD[d.getDay()]}, ${base}`;
}
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- Cálculos ---------- */
const txOfMonth = (ym) => data.tx.filter((t) => ymOf(t.date) === ym);
const isCarry = (t) => t.type === 'income' && t.cat === 'transitado';
function totals(ym) {
  let inc = 0, exp = 0, sav = 0;
  for (const t of txOfMonth(ym)) {
    if (isCarry(t)) continue;
    if (t.type === 'income') inc += t.amount;
    else if (t.type === 'saving') sav += t.amount;
    else exp += t.amount;
  }
  // bal = o que sobra disponível depois de despesas e poupança
  return { inc, exp, sav, bal: inc - exp - sav, rate: inc > 0 ? Math.round((sav / inc) * 100) : null };
}
// Saldo transitado de um mês: se registaste um à mão nesse mês, vale esse; senão é o do mês anterior + o que sobrou nele
function carryIn(ym) {
  const own = txOfMonth(ym).filter(isCarry);
  if (own.length) return own.reduce((a, t) => a + t.amount, 0);
  const prev = addMonths(ym, -1);
  if (!data.tx.some((t) => t.date < `${ym}-01`)) return 0;
  return carryIn(prev) + totals(prev).bal;
}
// Efeito de um movimento no dinheiro disponível
const flow = (t) => (isCarry(t) ? 0 : t.type === 'income' ? t.amount : -t.amount);
// Património no fim de um dia (inclusive): valor inicial + receitas − despesas (a poupança continua a ser tua)
/* Poupanças e investimentos (data.holdings): saldos registados num dia (data.hStart).
   A partir daí cada conta = saldo inicial + poupanças ligadas a ela + atualizações de valor (data.adj).
   Para datas anteriores, a app reconstrói para trás a partir desse dia. */
const hasH = () => (data.holdings || []).length > 0 && !!data.hStart;
// +1 se o movimento cai entre o dia dos saldos e iso, −1 se cai entre iso e esse dia (reconstrução para trás)
const rel = (date, iso) => (date > data.hStart && date <= iso ? 1 : date <= data.hStart && date > iso ? -1 : 0);
function holdingAt(h, iso) {
  let v = h.base;
  for (const t of data.tx) if (t.type === 'saving' && t.acc === h.id) v += rel(t.date, iso) * t.amount;
  for (const a of data.adj || []) if (a.h === h.id) v += rel(a.date, iso) * a.amount;
  return v;
}
const gainOf = (h) => (data.adj || []).filter((a) => a.h === h.id && !a.opening).reduce((x, a) => x + a.amount, 0);
function netWorthAt(iso) {
  if (hasH()) {
    const hm = ymOf(data.hStart);
    let cash = carryIn(hm) + txOfMonth(hm).filter((t) => t.date <= data.hStart).reduce((a, t) => a + flow(t), 0), unlinked = 0;
    for (const t of data.tx) {
      if (isCarry(t)) continue;
      const r = rel(t.date, iso);
      if (!r) continue;
      cash += r * flow(t);
      if (t.type === 'saving' && !data.holdings.some((h) => h.id === t.acc)) unlinked += r * t.amount;
    }
    return cash + unlinked + data.holdings.reduce((a, h) => a + holdingAt(h, iso), 0)
      + (data.adj || []).filter((a) => !data.holdings.some((h) => h.id === a.h)).reduce((x, a) => x + rel(a.date, iso) * a.amount, 0);
  }
  let v = data.netStart || 0;
  for (const t of data.tx) if (t.date <= iso && !isCarry(t)) v += t.type === 'income' ? t.amount : t.type === 'expense' ? -t.amount : 0;
  return v;
}
// Total posto de parte (poupança + investimentos + contribuições diretas nos objetivos) até um dia
function savedAt(iso) {
  if (hasH()) {
    let v = data.holdings.reduce((a, h) => a + holdingAt(h, iso), 0);
    for (const t of data.tx) if (t.type === 'saving' && !data.holdings.some((h) => h.id === t.acc)) v += rel(t.date, iso) * t.amount;
    return v;
  }
  let v = 0;
  for (const t of data.tx) if (t.type === 'saving' && t.date <= iso) v += t.amount;
  for (const g of data.goals) for (const c of g.contribs) if (c.date <= iso) v += c.amount;
  return v;
}
function byCategory(ym) {
  const m = {};
  for (const t of txOfMonth(ym)) if (t.type === 'expense') m[t.cat] = (m[t.cat] || 0) + t.amount;
  return Object.entries(m).map(([id, v]) => ({ cat: catById(id), v })).sort((a, b) => b.v - a.v);
}
const goalCurrent = (g) => g.contribs.reduce((a, c) => a + c.amount, 0)
  + data.tx.filter((t) => t.type === 'saving' && t.goal === g.id).reduce((a, t) => a + t.amount, 0);
function monthsUntil(iso) {
  if (!iso) return null;
  const now = new Date(), d = parseISO(iso);
  return Math.max(1, (d.getFullYear() - now.getFullYear()) * 12 + (d.getMonth() - now.getMonth()) + (d.getDate() >= now.getDate() ? 1 : 0));
}
const progColor = (p) => (p > 1 ? 'var(--expense)' : p >= 0.75 ? 'var(--warn)' : 'var(--income)');

function insight(ym) {
  const prev = addMonths(ym, -1);
  if (!txOfMonth(prev).length || !txOfMonth(ym).length) return null;
  const a = Object.fromEntries(byCategory(prev).map((x) => [x.cat.id, x.v]));
  const b = byCategory(ym);
  let best = null;
  for (const x of b) {
    const p = a[x.cat.id];
    if (!p || p < 1000) continue; // ignora categorias com menos de 10 € no mês anterior
    const diff = (x.v - p) / p;
    if (!best || Math.abs(diff) > Math.abs(best.diff)) best = { cat: x.cat, diff };
  }
  const tp = totals(prev).exp, tc = totals(ym).exp;
  const parts = [];
  if (tp > 0) {
    const d = Math.round(((tc - tp) / tp) * 100);
    parts.push(d === 0 ? `Gastaste o mesmo que em ${MONTHS[parseISO(prev + '-01').getMonth()]}.` : `Gastaste ${d > 0 ? 'mais' : 'menos'} ${Math.abs(d)}% do que em ${MONTHS[parseISO(prev + '-01').getMonth()]}.`);
  }
  if (best && Math.abs(best.diff) >= 0.1) parts.push(`${best.cat.name} ${best.diff > 0 ? 'subiu' : 'desceu'} ${Math.abs(Math.round(best.diff * 100))}%.`);
  return parts.join(' ') || null;
}

/* ---------- Estado da interface ---------- */
const ui = { tab: 'home', view: 'month', year: Number(today().slice(0, 4)), ySel: null, month: ymOf(today()), sel: null, filter: 'all', q: '' };
const view = document.getElementById('view');
const sheetEl = document.getElementById('sheet');

/* ---------- Componentes ---------- */
const catIcon = (c, size = '') => `<span class="ico" style="background:${c.color}22;color:${c.color}${size}">${svg(c.icon)}</span>`;
const monthNav = () => `
  <div class="month-nav">
    <button class="icon-btn" data-act="month" data-d="-1" aria-label="Mês anterior">${svg('setaE')}</button>
    <button class="icon-btn" data-act="month" data-d="1" aria-label="Mês seguinte">${svg('setaD')}</button>
  </div>`;
const header = (title, sub, right = '') => `
  <header class="header"><div><div class="sub">${esc(sub)}</div><h1>${esc(title)}</h1></div>${right}</header>`;
function progress(label, used, limit) {
  const p = limit ? used / limit : 0;
  return `<div class="prog"><div class="row"><span>${esc(label)}</span><span class="num muted">${eur(used, { decimals: false })} de ${eur(limit, { decimals: false })}</span></div>
    <div class="track" role="progressbar" aria-label="${esc(label)}" aria-valuenow="${Math.round(p * 100)}" aria-valuemin="0" aria-valuemax="100"><div class="fill" style="width:${Math.min(p, 1) * 100}%;background:${progColor(p)}"></div></div></div>`;
}
function txItem(t) {
  const c = catById(t.cat);
  if (t.type === 'saving') {
    const g = data.goals.find((x) => x.id === t.goal);
    const ic = g ? { icon: 'alvo', color: g.color } : c;
    return `<button class="item" data-act="editTx" data-id="${t.id}">
      ${catIcon(ic)}
      <span class="t"><b>${esc(t.desc || (g ? g.name : c.name))}</b><span>${(data.holdings || []).find((h) => h.id === t.acc) ? esc(data.holdings.find((h) => h.id === t.acc).name) + (g ? ' · ' + esc(g.name) : '') : g ? 'Poupança · objetivo' : esc(c.name)}${t.fixed ? ' · <i class="tag">Fixo</i>' : ''}</span></span>
      <span class="amt num" style="color:var(--accent)">${eur(t.amount)}</span>
    </button>`;
  }
  if (isCarry(t)) return `<button class="item" data-act="editTx" data-id="${t.id}">
    ${catIcon(c)}
    <span class="t"><b>${esc(t.desc || c.name)}</b><span>Não conta como receita</span></span>
    <span class="amt num muted">${eur(t.amount)}</span>
  </button>`;
  const isInc = t.type === 'income';
  const tag = t.fixed ? ' · <i class="tag">Fixo</i>' : '';
  return `<button class="item" data-act="editTx" data-id="${t.id}">
    ${catIcon(c)}
    <span class="t"><b>${esc(t.desc || c.name)}</b><span>${esc(c.name)}${tag}</span></span>
    <span class="amt num ${isInc ? 'pos' : ''}">${eur(isInc ? t.amount : -t.amount, { sign: true })}</span>
  </button>`;
}

/* ---------- Ecrã: Início ---------- */
// Seletor Mês / Ano no topo do Início
const viewSeg = () => `<div class="seg" role="group" aria-label="Vista">
  <button class="${ui.view === 'month' ? 'on' : ''}" data-act="view" data-v="month">Mês</button>
  <button class="${ui.view === 'year' ? 'on' : ''}" data-act="view" data-v="year">Ano</button></div>`;

/* ---------- Previsão do próximo mês ----------
   Receitas: só os fixos (previsão prudente). Despesas: fixos + média móvel dos gastos variáveis
   dos últimos 3 meses com registos. Poupança: fixos de poupança ou, se não houver, a média. */
function forecast(ym) {
  const next = addMonths(ym, 1);
  const active = (data.fixed || []).filter((f) => !f.from || f.from <= next);
  const fixedKeys = new Set(active.map((f) => `${f.type}|${f.cat}`));
  // usa os meses completos; o mês atual só entra se ainda não houver nenhum completo (projetado para o mês inteiro)
  const cur = ymOf(today()), all = [...new Set(data.tx.map((t) => ymOf(t.date)))].filter((m) => m <= ym).sort();
  const full = all.filter((m) => m < cur);
  const months = (full.length ? full : all).slice(-3);
  const n = months.length || 1;
  const [yy, mm] = cur.split('-').map(Number), dim = new Date(yy, mm, 0).getDate(), dNow = Number(today().slice(8));
  const scale = (m) => (m === cur ? dim / Math.max(dNow, 1) : 1);
  const sumF = (type) => active.filter((f) => f.type === type).reduce((a, f) => a + f.amount, 0);
  const inc = sumF('income'), fixExp = sumF('expense');
  const varCats = {};
  let savHist = 0;
  for (const t of data.tx) {
    if (!months.includes(ymOf(t.date))) continue;
    if (t.type === 'saving') savHist += t.amount;
    if (t.type !== 'expense' || t.fixed || fixedKeys.has(`expense|${t.cat}`)) continue;
    varCats[t.cat] = (varCats[t.cat] || 0) + t.amount * scale(ymOf(t.date));
  }
  const cats = Object.entries(varCats).map(([id, v]) => ({ cat: catById(id), v: Math.round(v / n) })).sort((a, b) => b.v - a.v);
  const varExp = cats.reduce((a, c) => a + c.v, 0);
  const sav = sumF('saving') || Math.round(savHist / n);
  // fixos deste mês que ainda vão entrar
  const log = (data.fixedLog || {})[ym] || [];
  const pending = active.filter((f) => (!f.from || f.from <= ym) && !log.includes(f.id)).reduce((a, f) => a + (f.type === 'income' ? f.amount : -f.amount), 0);
  // o que ainda falta gastar este mês (pela média), para estimar o transitado
  const spentVar = txOfMonth(ym).filter((t) => t.type === 'expense' && !t.fixed && !fixedKeys.has(`expense|${t.cat}`)).reduce((a, t) => a + t.amount, 0);
  const rest = ym === cur ? Math.max(0, varExp - spentVar) : 0;
  const carry = carryIn(ym) + totals(ym).bal + pending - rest;
  return { next, inc, fixExp, varExp, sav, cats, n, months, bal: inc - fixExp - varExp - sav, carry, rest, proj: months.includes(cur) };
}
function forecastCard(ym) {
  const F = forecast(ym), mName = MONTHS[Number(F.next.slice(5)) - 1];
  const row = (l, v, cls = '') => `<div class="fc-row"><span>${l}</span><span class="num ${cls}">${eur(v, { sign: true })}</span></div>`;
  return `<section class="card fc"><div class="card-head"><h2>Previsão para ${mName}</h2><span class="tag">estimativa</span></div>
    <div class="fc-top"><div><span class="label">Saldo previsto do mês</span><span class="num big2 ${F.bal >= 0 ? 'pos' : 'neg'}">${eur(F.bal)}</span></div>
      <div style="text-align:right"><span class="label">Com o transitado</span><span class="num big2">${eur(F.carry + F.bal)}</span></div></div>
    ${row('Receitas fixas', F.inc, 'pos')}
    ${F.fixExp ? row('Despesas fixas', -F.fixExp, 'neg') : ''}
    ${row(F.proj ? 'Gastos do dia a dia (ritmo deste mês)' : `Gastos do dia a dia (média de ${F.n} ${F.n === 1 ? 'mês' : 'meses'})`, -F.varExp, 'neg')}
    ${F.sav ? row('Poupança', -F.sav) : ''}
    ${F.cats.length ? `<div class="fc-cats">${F.cats.slice(0, 5).map((c) => `<span><i style="background:${c.cat.color}"></i>${esc(c.cat.name)} <b class="num">${eur(c.v, { decimals: false })}</b></span>`).join('')}</div>` : ''}
    <span class="muted" style="font-size:12.5px">Transitado previsto de ${MONTHS[Number(ym.slice(5)) - 1]}: ${eur(F.carry)}${F.rest ? ` (já conta com mais ${eur(F.rest, { decimals: false })} de gastos até ao fim do mês)` : ''}. Receitas extra não entram. ${F.proj ? 'Por agora a previsão usa o ritmo de gastos deste mês; a partir de janeiro passa a usar a média dos meses completos (até 3).' : F.n < 3 ? 'Com mais meses registados, a média fica mais fiável.' : ''}</span>
  </section>`;
}

function renderHome() {
  if (ui.view === 'year') return renderYear();
  const ym = ui.month, T = totals(ym), cats = byCategory(ym);
  let html = header('Início', monthLabel(ym), monthNav()) + viewSeg();

  html += `<section class="card hero" aria-label="Resumo do mês">
    <div><div class="label">Disponível este mês</div><div class="big num">${eur(T.bal)}</div>
      ${(() => { const c = carryIn(ym); return c ? `<div class="label" style="margin-top:4px">Com o transitado de ${MONTHS[Number(addMonths(ym, -1).slice(5)) - 1].toLowerCase()} (${eur(c)}): <b class="num" style="color:#fff">${eur(c + T.bal)}</b></div>` : ''; })()}</div>
    <div class="hero-grid">
      <div><span class="label">Receitas</span><span class="v num inc">${eur(T.inc, { decimals: false })}</span></div>
      <div><span class="label">Despesas</span><span class="v num exp">${eur(T.exp, { decimals: false })}</span></div>
      <div><span class="label">Poupado${T.rate === null ? '' : ' · ' + T.rate + '%'}</span><span class="v num sav">${eur(T.sav, { decimals: false })}</span></div>
    </div></section>`;

  if (!data.tx.length) {
    html += `<section class="card empty"><b>Ainda não tens movimentos.</b>
      <span>Toca no botão + para registar a primeira despesa ou receita.</span>
      <button class="btn secondary small" data-act="demo">Experimentar com dados de exemplo</button></section>`;
    view.innerHTML = html; return;
  }

  // Subsídio de alimentação usado para o combustível
  const sub = txOfMonth(ym).filter((t) => t.type === 'income' && t.cat === 'subsidio').reduce((a, t) => a + t.amount, 0);
  if (sub) {
    const fuel = txOfMonth(ym).filter((t) => t.type === 'expense' && t.cat === 'transportes').reduce((a, t) => a + t.amount, 0);
    const pct = Math.min(100, Math.round((fuel / sub) * 100)), left = sub - fuel;
    html += `<section class="card"><div class="card-head"><h2>Subsídio e combustível</h2><span class="muted num" style="font-size:13px">${eur(sub, { decimals: false })} recebidos</span></div>
      <div class="subbar"><span style="width:${pct}%;background:${left < 0 ? 'var(--expense)' : '#14B8A6'}"></span></div>
      <span class="muted" style="font-size:14px">Gasto em Transporte: <b class="num">${eur(fuel)}</b> · ${left >= 0 ? `sobram <b class="num pos">${eur(left)}</b>` : `passaste <b class="num neg">${eur(-left)}</b> do subsídio`}</span></section>`;
  }

  if (ym === ymOf(today())) html += forecastCard(ym);

  // Donut das despesas por categoria
  if (cats.length) {
    const total = cats.reduce((a, x) => a + x.v, 0);
    const r = 56, C = 2 * Math.PI * r;
    let acc = 0;
    const sel = cats.find((x) => x.cat.id === ui.sel);
    const arcs = cats.map((x) => {
      const len = (x.v / total) * C, gap = cats.length > 1 ? 2 : 0;
      const on = !sel || sel === x;
      const a = `<circle cx="74" cy="74" r="${r}" stroke="${x.cat.color}" stroke-width="${sel === x ? 26 : 20}" opacity="${on ? 1 : 0.3}"
        stroke-dasharray="${Math.max(len - gap, 0.5)} ${C}" stroke-dashoffset="${-acc}"/>`;
      acc += len; return a;
    }).join('');
    const center = sel
      ? `<span>${esc(sel.cat.name)}</span><b class="num">${eur(sel.v)}</b><span>${Math.round((sel.v / total) * 100)}% do total</span>`
      : `<span>Total</span><b class="num">${eur(total)}</b><span>${cats.length} ${cats.length === 1 ? 'categoria' : 'categorias'}</span>`;
    html += `<section class="card"><div class="card-head"><h2>Despesas por categoria</h2><span class="muted" style="font-size:12px">Toca numa categoria</span></div>
      <div class="donut-wrap">
        <div class="donut"><svg viewBox="0 0 148 148" role="img" aria-label="Gráfico das despesas por categoria"><g transform="rotate(-90 74 74)">${arcs}</g></svg><div class="center">${center}</div></div>
        <div class="legend">${cats.map((x) => `<button class="${ui.sel === x.cat.id ? 'on' : ''}" data-act="selCat" data-id="${x.cat.id}">
          <span class="dot" style="background:${x.cat.color}"></span><span class="n">${esc(x.cat.name)}</span><span class="v num">${eur(x.v, { decimals: false })}</span></button>`).join('')}</div>
      </div></section>`;
  }

  // Barras: receitas vs despesas nos últimos 6 meses
  const months = Array.from({ length: 6 }, (_, i) => addMonths(ym, i - 5));
  const vals = months.map((m) => totals(m));
  const max = Math.max(1, ...vals.flatMap((v) => [v.inc, v.exp, v.sav]));
  const ins = insight(ym);
  html += `<section class="card"><div class="card-head"><h2>Últimos 6 meses</h2>
      <div class="key"><span><i style="background:var(--income)"></i>Receitas</span><span><i style="background:var(--expense)"></i>Despesas</span><span><i style="background:var(--accent)"></i>Poupança</span></div></div>
    <div class="bars" role="img" aria-label="Receitas, despesas e poupança dos últimos 6 meses">${vals.map((v, i) => `<div class="col">
      <div class="b" style="height:${(v.inc / max) * 100}%;background:var(--income);animation-delay:${i * 40}ms"></div>
      <div class="b" style="height:${(v.exp / max) * 100}%;background:var(--expense);animation-delay:${i * 40 + 20}ms"></div>
      <div class="b" style="height:${(v.sav / max) * 100}%;background:var(--accent);animation-delay:${i * 40 + 40}ms"></div></div>`).join('')}</div>
    <div class="bars-x">${months.map((m) => `<span class="${m === ym ? 'cur' : ''}">${monthShort(m)}</span>`).join('')}</div>
    ${ins ? `<p class="insight">${esc(ins)}</p>` : ''}</section>`;

  html += netWorthCard(ym);

  // Metas mensais
  const L = data.limits, catLimits = Object.entries(L.cats).filter(([, v]) => v > 0);
  html += `<section class="card"><div class="card-head"><h2>Metas do mês</h2><button class="link" data-act="limits">${L.total || catLimits.length ? 'Editar' : 'Definir'}</button></div>`;
  if (!L.total && !catLimits.length) html += `<span class="muted" style="font-size:14px">Define um limite de gastos para o mês ou para cada categoria.</span>`;
  if (L.total) html += progress('Total de despesas', T.exp, L.total);
  for (const [id, lim] of catLimits) html += progress(catById(id).name, cats.find((x) => x.cat.id === id)?.v || 0, lim);
  html += `</section>`;

  // Objetivos em destaque
  if (data.goals.length) {
    html += `<section class="card"><div class="card-head"><h2>Objetivos</h2><button class="link" data-act="tab" data-tab="goals">Ver todos</button></div>
      ${data.goals.slice(0, 3).map((g) => progress(g.name, goalCurrent(g), g.target).replace(/background:var\(--(income|warn|expense)\)/, `background:${g.color}`)).join('')}</section>`;
  }
  view.innerHTML = html;
}

/* ---------- Ecrã: Painel anual ---------- */
function renderYear() {
  const Y = ui.year, nowYm = ymOf(today()), isCur = Y === Number(nowYm.slice(0, 4));
  const months = Array.from({ length: 12 }, (_, i) => `${Y}-${pad(i + 1)}`);
  const V = months.map((m) => ({ m, ...totals(m), has: txOfMonth(m).length > 0 }));
  const live = V.filter((v) => v.has);
  const sum = (k, arr = V) => arr.reduce((a, v) => a + v[k], 0);
  const inc = sum('inc'), exp = sum('exp'), sav = sum('sav'), bal = inc - exp - sav;
  const n = live.length || 1;
  const rate = inc > 0 ? Math.round((sav / inc) * 100) : null;
  const P = months.map((m) => totals(`${Y - 1}${m.slice(4)}`)); // ano anterior, para comparar
  const prevExp = P.reduce((a, v) => a + v.exp, 0), prevInc = P.reduce((a, v) => a + v.inc, 0);
  const pct = (a, b) => (b > 0 ? Math.round(((a - b) / b) * 100) : null);
  const yearNav = `<div class="month-nav">
    <button class="icon-btn" data-act="year" data-d="-1" aria-label="Ano anterior">${svg('setaE')}</button>
    <button class="icon-btn" data-act="year" data-d="1" aria-label="Ano seguinte">${svg('setaD')}</button></div>`;
  let html = header('Início', `Ano de ${Y}`, yearNav) + viewSeg();

  if (!live.length) {
    view.innerHTML = html + `<section class="card empty"><b>Sem movimentos em ${Y}.</b><span>Muda de ano com as setas ou regista movimentos.</span></section>`;
    return;
  }

  // 1. Resumo do ano
  const dExp = pct(exp, prevExp);
  html += `<section class="card hero" aria-label="Resumo do ano">
    <div><div class="label">Saldo acumulado em ${Y}</div><div class="big num">${eur(bal)}</div>
      <div class="label" style="margin-top:4px">${live.length} ${live.length === 1 ? 'mês' : 'meses'} com registos${dExp !== null ? ` · gastos ${dExp >= 0 ? '+' : ''}${dExp}% vs ${Y - 1}` : ''}</div></div>
    <div class="hero-grid">
      <div><span class="label">Receitas</span><span class="v num inc">${eur(inc, { decimals: false })}</span></div>
      <div><span class="label">Gastos</span><span class="v num exp">${eur(exp, { decimals: false })}</span></div>
      <div><span class="label">Poupado${rate === null ? '' : ' · ' + rate + '%'}</span><span class="v num sav">${eur(sav, { decimals: false })}</span></div>
    </div></section>`;

  // 2. Mês a mês (barras) com detalhe do mês tocado
  const max = Math.max(1, ...V.flatMap((v) => [v.inc, v.exp + v.sav]));
  const sel = ui.ySel && months.includes(ui.ySel) ? ui.ySel : (isCur ? nowYm : live[live.length - 1].m);
  const S = V.find((v) => v.m === sel);
  const avgExp = sum('exp', live) / n;
  const dAvg = pct(S.exp, avgExp);
  html += `<section class="card"><div class="card-head"><h2>Mês a mês</h2>
      <div class="key"><span><i style="background:var(--income)"></i>Receitas</span><span><i style="background:var(--expense)"></i>Gastos</span><span><i style="background:var(--accent)"></i>Poupança</span></div></div>
    <div class="ybars" role="group" aria-label="Receitas, gastos e poupança por mês. Toca num mês para ver o detalhe">${V.map((v, i) => `
      <button class="ycol ${v.m === sel ? 'on' : ''}" data-act="ySel" data-m="${v.m}" aria-label="${cap(MONTHS[i])}: receitas ${eur(v.inc)}, gastos ${eur(v.exp)}, poupança ${eur(v.sav)}">
        <span class="ystack">
          <i style="height:${(v.inc / max) * 100}%;background:var(--income)"></i>
          <i class="split" style="height:${((v.exp + v.sav) / max) * 100}%"><b style="flex:${v.sav};background:var(--accent)"></b><b style="flex:${v.exp};background:var(--expense)"></b></i>
        </span>
        <span class="ym">${MONTHS[i].slice(0, 1).toUpperCase()}</span>
      </button>`).join('')}</div>
    <div class="ydetail">
      <div class="card-head"><b>${cap(MONTHS[Number(sel.slice(5)) - 1])}</b>${S.has ? `<button class="link" data-act="openMonth" data-m="${sel}">Abrir mês</button>` : ''}</div>
      ${S.has ? `<div class="ygrid">
        <div><span>Receitas</span><b class="num pos">${eur(S.inc)}</b></div>
        <div><span>Gastos</span><b class="num neg">${eur(S.exp)}</b></div>
        <div><span>Poupança</span><b class="num" style="color:var(--accent)">${eur(S.sav)}</b></div>
        <div><span>Saldo</span><b class="num">${eur(S.bal, { sign: true })}</b></div>
      </div>
      ${dAvg !== null && live.length > 1 ? `<span class="muted" style="font-size:13px">Gastos ${Math.abs(dAvg) < 3 ? 'em linha com a' : dAvg > 0 ? `${dAvg}% acima da` : `${-dAvg}% abaixo da`} média do ano (${eur(avgExp, { decimals: false })}).</span>` : ''}`
      : `<span class="muted" style="font-size:13px">Sem movimentos neste mês.</span>`}
    </div></section>`;

  // 3. Acumulado ao longo do ano, com projeção até dezembro
  let cI = 0, cO = 0, cS = 0;
  const lastIdx = isCur ? Number(nowYm.slice(5)) - 1 : 11;
  const C = V.slice(0, lastIdx + 1).map((v) => { cI += v.inc; cO += v.exp + v.sav; cS += v.sav; return { i: cI, o: cO, s: cS, b: cI - cO }; });
  // ritmo: média dos últimos 3 meses com registos
  const recent = live.filter((v) => months.indexOf(v.m) <= lastIdx).slice(-3);
  const r = (k) => recent.reduce((a, v) => a + v[k], 0) / (recent.length || 1);
  const rem = 11 - lastIdx;
  const proj = rem > 0 ? { i: cI + r('inc') * rem, o: cO + (r('exp') + r('sav')) * rem, s: cS + r('sav') * rem } : null;
  const top = Math.max(1, cI, cO, proj ? Math.max(proj.i, proj.o) : 0);
  const W = 320, H = 150, pd = 8;
  const x = (i) => pd + (i * (W - 2 * pd)) / 11;
  const y = (v) => H - pd - (v / top) * (H - 2 * pd);
  const path = (k) => C.map((p, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(p[k]).toFixed(1)}`).join('');
  const band = `${path('i')}${C.slice().reverse().map((p, j) => `L${x(C.length - 1 - j).toFixed(1)},${y(p.o).toFixed(1)}`).join('')}Z`;
  const pj = (k) => proj ? `M${x(lastIdx).toFixed(1)},${y(C[lastIdx][k]).toFixed(1)}L${x(11).toFixed(1)},${y(proj[k]).toFixed(1)}` : '';
  html += `<section class="card"><div class="card-head"><h2>Acumulado</h2>
      <div class="key"><span><i style="background:var(--income)"></i>Entrou</span><span><i style="background:var(--expense)"></i>Saiu</span><span><i style="background:var(--accent)"></i>Poupado</span></div></div>
    <svg class="nw" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="Receitas, saídas e poupança acumuladas ao longo de ${Y}" style="width:100%;height:160px">
      ${[0.25, 0.5, 0.75].map((f) => `<line x1="${pd}" x2="${W - pd}" y1="${y(top * f)}" y2="${y(top * f)}" stroke="var(--line)" stroke-width="1" vector-effect="non-scaling-stroke"/>`).join('')}
      <path d="${band}" fill="var(--income)" opacity=".10" stroke="none"/>
      <path class="draw" d="${path('i')}" stroke="var(--income)" stroke-width="2.5" vector-effect="non-scaling-stroke"/>
      <path class="draw" d="${path('o')}" stroke="var(--expense)" stroke-width="2.5" vector-effect="non-scaling-stroke"/>
      <path class="draw" d="${path('s')}" stroke="var(--accent)" stroke-width="2" vector-effect="non-scaling-stroke"/>
      ${proj ? `<g stroke-dasharray="3 4" opacity=".6"><path d="${pj('i')}" stroke="var(--income)" stroke-width="2" vector-effect="non-scaling-stroke"/><path d="${pj('o')}" stroke="var(--expense)" stroke-width="2" vector-effect="non-scaling-stroke"/><path d="${pj('s')}" stroke="var(--accent)" stroke-width="2" vector-effect="non-scaling-stroke"/></g>` : ''}
    </svg>
    <div class="bars-x" style="grid-template-columns:repeat(4,minmax(0,1fr));margin-top:-10px"><span>Jan</span><span>Abr</span><span>Ago</span><span>Dez</span></div>
    <div class="hero-grid nw-grid">
      <div><span class="label">Entrou</span><span class="v num pos">${eur(cI, { decimals: false })}</span></div>
      <div><span class="label">Saiu</span><span class="v num neg">${eur(cO, { decimals: false })}</span></div>
      <div><span class="label">Sobrou</span><span class="v num">${eur(cI - cO, { decimals: false })}</span></div>
    </div>
    ${proj ? `<p class="insight">Ao ritmo dos últimos ${recent.length} meses, chegas a dezembro com cerca de <b>${eur(proj.s, { decimals: false })}</b> poupados e <b>${eur(proj.i - proj.o, { decimals: false })}</b> de saldo (linhas a tracejado).</p>` : ''}
  </section>`;

  // 4. Destaques automáticos
  const ins = [];
  if (rate !== null) ins.push(['cofre', rate >= 20 ? `Poupaste <b>${rate}%</b> do que recebeste. Acima da meta habitual de 20%.` : `Poupaste <b>${rate}%</b> do que recebeste. Para chegar aos 20% faltam cerca de ${eur(inc * 0.2 - sav, { decimals: false })}.`]);
  ins.push(['tabela', `Em média, por mês: <b>${eur(sum('inc', live) / n, { decimals: false })}</b> de receitas, <b>${eur(avgExp, { decimals: false })}</b> de gastos e <b>${eur(sum('sav', live) / n, { decimals: false })}</b> poupados.`]);
  const best = live.reduce((a, v) => (v.bal > a.bal ? v : a)), worst = live.reduce((a, v) => (v.exp > a.exp ? v : a));
  if (live.length > 1) ins.push(['estrela', `Melhor mês: <b>${MONTHS[Number(best.m.slice(5)) - 1]}</b> (sobraram ${eur(best.bal, { decimals: false })}). Mês mais caro: <b>${MONTHS[Number(worst.m.slice(5)) - 1]}</b> (${eur(worst.exp, { decimals: false })} em gastos).`]);
  const yc = {};
  for (const t of data.tx) if (t.type === 'expense' && t.date.slice(0, 4) === String(Y)) yc[t.cat] = (yc[t.cat] || 0) + t.amount;
  const ranked = Object.entries(yc).sort((a, b) => b[1] - a[1]);
  if (ranked.length) { const [cid, v] = ranked[0]; ins.push(['alvo', `<b>${esc(catById(cid).name)}</b> é onde gastas mais: ${Math.round((v / exp) * 100)}% dos gastos do ano, cerca de ${eur(v / n, { decimals: false })} por mês.`]); }
  if (live.length >= 6) {
    const l3 = live.slice(-3), before = live.slice(0, -3);
    const a3 = l3.reduce((a, v) => a + v.exp, 0) / 3, ab = before.reduce((a, v) => a + v.exp, 0) / before.length;
    const d = pct(a3, ab);
    if (d !== null && Math.abs(d) >= 5) ins.push([d > 0 ? 'grafico' : 'setaD', `Nos últimos 3 meses gastaste ${d > 0 ? 'mais' : 'menos'} <b>${Math.abs(d)}%</b> por mês do que no resto do ano.`]);
  }
  if (prevInc > 0) { const d = pct(inc, prevInc); ins.push(['balanca', `Receitas ${d >= 0 ? '+' : ''}${d}% face a ${Y - 1}.`]); }
  html += `<section class="card"><h2>Destaques</h2><div class="ins">${ins.map(([ic, t]) => `<div>${svg(ic)}<p>${t}</p></div>`).join('')}</div></section>`;

  // 5. Categorias do ano, com mini-gráfico por mês
  if (ranked.length) {
    const byM = (cid) => months.map((m) => data.tx.filter((t) => t.type === 'expense' && t.cat === cid && ymOf(t.date) === m).reduce((a, t) => a + t.amount, 0));
    html += `<section class="card"><div class="card-head"><h2>Gastos por categoria</h2><span class="muted" style="font-size:12px">ano · média/mês</span></div>
      <div class="ycats">${ranked.map(([cid, v]) => {
        const c = catById(cid), ms = byM(cid), mx = Math.max(1, ...ms);
        const pts = ms.map((a, i) => `${(i * 60) / 11},${(20 - (a / mx) * 18).toFixed(1)}`).join(' ');
        return `<div class="ycat">${catIcon(c)}
          <div class="ycat-main"><div class="row"><b>${esc(c.name)}</b><span class="num">${eur(v, { decimals: false })}</span></div>
            <div class="track"><div class="fill" style="width:${(v / ranked[0][1]) * 100}%;background:${c.color}"></div></div>
            <div class="row muted"><span>${Math.round((v / exp) * 100)}% dos gastos</span><span class="num">${eur(v / n, { decimals: false })}/mês</span></div></div>
          <svg class="spark" viewBox="0 0 60 20" aria-hidden="true"><polyline points="${pts}" stroke="${c.color}" stroke-width="1.6"/></svg></div>`;
      }).join('')}</div></section>`;
  }

  // 6. Tabela mensal (como a folha "Dados" do Excel)
  let acc = 0;
  html += `<section class="card"><h2>Resumo mensal</h2><div class="ytbl-wrap"><table class="ytbl num">
    <thead><tr><th>Mês</th><th>Receitas</th><th>Gastos</th><th>Poup.</th><th>Saldo</th><th>Acum.</th></tr></thead><tbody>
    ${V.map((v, i) => { if (!v.has) return `<tr class="off"><td>${monthShort(v.m)}</td><td colspan="5">—</td></tr>`; acc += v.bal;
      return `<tr data-act="openMonth" data-m="${v.m}"><td>${monthShort(v.m)}</td><td>${eur(v.inc, { decimals: false }).replace(' €', '')}</td><td>${eur(v.exp, { decimals: false }).replace(' €', '')}</td><td>${eur(v.sav, { decimals: false }).replace(' €', '')}</td><td class="${v.bal < 0 ? 'neg' : ''}">${eur(v.bal, { decimals: false }).replace(' €', '')}</td><td><b>${eur(acc, { decimals: false }).replace(' €', '')}</b></td></tr>`; }).join('')}
    </tbody><tfoot><tr><td>Total</td><td>${eur(inc, { decimals: false }).replace(' €', '')}</td><td>${eur(exp, { decimals: false }).replace(' €', '')}</td><td>${eur(sav, { decimals: false }).replace(' €', '')}</td><td>${eur(bal, { decimals: false }).replace(' €', '')}</td><td></td></tr></tfoot>
  </table></div><span class="muted" style="font-size:12px">Valores em euros. Toca num mês para o abrir.</span></section>`;

  view.innerHTML = html;
}

/* ---------- Cartão: Património ---------- */
function netWorthCard(ym) {
  // 12 pontos: fim de cada mês (o mês atual conta até hoje)
  const months = Array.from({ length: 12 }, (_, i) => addMonths(ym, i - 11));
  const endOf = (m) => { const [y, mo] = m.split('-').map(Number); const e = isoDate(new Date(y, mo, 0)); return e > today() ? today() : e; };
  const pts = months.map((m) => ({ m, nw: netWorthAt(endOf(m)), sv: savedAt(endOf(m)) }));
  const last = pts[pts.length - 1], prev = pts[pts.length - 2];
  const diff = last.nw - prev.nw;
  const W = 320, H = 120, P = 6;
  const lo = Math.min(0, ...pts.map((p) => Math.min(p.nw, p.sv))), hi = Math.max(1, ...pts.map((p) => Math.max(p.nw, p.sv)));
  const x = (i) => P + (i * (W - 2 * P)) / (pts.length - 1);
  const y = (v) => H - P - ((v - lo) / (hi - lo || 1)) * (H - 2 * P);
  const line = (k) => pts.map((p, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(p[k]).toFixed(1)}`).join('');
  const area = `${line('nw')}L${x(pts.length - 1)},${H - P}L${x(0)},${H - P}Z`;
  const HL = hasH() ? data.holdings.map((h) => ({ h, v: holdingAt(h, today()) })).sort((a, b) => b.v - a.v) : [];
  const gain = HL.filter((x) => x.h.kind === 'invest').reduce((a, x) => a + gainOf(x.h), 0);
  const hList = HL.length ? `<div class="hlist">${HL.map(({ h, v }) => `<button class="hrow" data-act="hEdit" data-id="${h.id}">
      <span class="dot" style="background:${h.color}"></span><span class="n">${esc(h.name)}</span><span class="k">${h.kind === 'invest' ? 'Investimento' : 'Conta'}</span><span class="v num">${eur(v, { decimals: false })}</span></button>`).join('')}</div>
    ${gain ? `<span class="muted" style="font-size:13px">Ganho/perda dos investimentos desde que registaste os saldos: <b class="num ${gain >= 0 ? 'pos' : 'neg'}">${eur(gain, { sign: true })}</b></span>` : ''}` : '';
  return `<section class="card"><div class="card-head"><h2>Património</h2><button class="link" data-act="hList">${hasH() ? 'Gerir contas' : 'Adicionar contas'}</button></div>
    <div style="display:flex;justify-content:space-between;align-items:flex-end;gap:8px">
      <span class="num" style="font-size:30px;font-weight:700;letter-spacing:-.02em">${eur(last.nw)}</span>
      <span class="num ${diff >= 0 ? 'pos' : 'neg'}" style="font-size:14px;font-weight:600">${eur(diff, { sign: true, decimals: false })} este mês</span>
    </div>
    <svg class="nw" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="Evolução do património nos últimos 12 meses" style="width:100%;height:120px">
      <path d="${area}" fill="var(--income)" opacity=".12" stroke="none"/>
      <path class="draw" d="${line('nw')}" stroke="var(--income)" stroke-width="2.5" vector-effect="non-scaling-stroke"/>
      <path class="draw" d="${line('sv')}" stroke="var(--accent)" stroke-width="2" stroke-dasharray="4 4" vector-effect="non-scaling-stroke"/>
    </svg>
    <div class="bars-x" style="grid-template-columns:repeat(4,minmax(0,1fr));margin-top:-10px">${[0, 4, 8, 11].map((i) => `<span>${monthShort(months[i])}</span>`).join('')}</div>
    <div class="hero-grid nw-grid">
      <div><span class="label">Poupado e investido</span><span class="v num" style="color:var(--accent)">${eur(last.sv, { decimals: false })}</span></div>
      <div><span class="label">Disponível</span><span class="v num">${eur(last.nw - last.sv, { decimals: false })}</span></div>
      <div><span class="label">Poupado este mês</span><span class="v num">${eur(totals(ym).sav, { decimals: false })}</span></div>
    </div>
    ${hList}
  </section>`;
}

/* ---------- Ecrã: Movimentos ---------- */
function movListHTML() {
  const q = ui.q.trim().toLowerCase();
  const rows = txOfMonth(ui.month)
    .filter((t) => ui.filter === 'all' || t.type === ui.filter)
    .filter((t) => !q || `${t.desc} ${catById(t.cat).name}`.toLowerCase().includes(q))
    .sort((a, b) => (b.date + b.created).localeCompare(a.date + a.created));
  const days = [];
  for (const t of rows) {
    let d = days.find((x) => x.date === t.date);
    if (!d) days.push((d = { date: t.date, sum: 0, items: [] }));
    d.sum += flow(t); d.items.push(t);
  }
  if (!days.length) return `<div class="empty">${data.tx.length ? 'Nenhum movimento encontrado neste mês.' : 'Ainda não tens movimentos. Toca no + para começar.'}</div>`;
  return days.map((d) => `<div class="day-head"><span>${dayLabel(d.date)}</span><span class="num">${eur(d.sum, { sign: true })}</span></div>
      <div class="list">${d.items.map(txItem).join('')}</div>`).join('');
}
function renderMovs() {
  view.innerHTML = header('Movimentos', monthLabel(ui.month), monthNav()) + `
    <label class="search">${svg('lupa')}<input id="q" type="search" placeholder="Pesquisar" value="${esc(ui.q)}" aria-label="Pesquisar movimentos" autocomplete="off"></label>
    <div class="chips" role="group" aria-label="Filtrar por tipo">
      ${[['all', 'Todos'], ['expense', 'Despesas'], ['income', 'Receitas'], ['saving', 'Poupança']].map(([k, l]) => `<button class="chip ${ui.filter === k ? 'on' : ''}" data-act="filter" data-f="${k}">${l}</button>`).join('')}
    </div>
    <div id="movList" style="display:flex;flex-direction:column;gap:16px">${movListHTML()}</div>`;
  document.getElementById('q').addEventListener('input', (e) => { ui.q = e.target.value; document.getElementById('movList').innerHTML = movListHTML(); });
}

/* ---------- Ecrã: Objetivos ---------- */
function renderGoals() {
  const saved = data.goals.reduce((a, g) => a + goalCurrent(g), 0);
  let html = header('Objetivos', 'Poupado no total', `<span class="num pos" style="font-size:22px;font-weight:700">${eur(saved, { decimals: false })}</span>`);
  if (!data.goals.length) html += `<section class="card empty"><b>Sem objetivos ainda.</b><span>Cria um objetivo de poupança, como um fundo de emergência ou uma viagem.</span></section>`;
  for (const g of data.goals) {
    const cur = goalCurrent(g), p = Math.min(cur / g.target, 1), left = Math.max(g.target - cur, 0);
    const r = 38, C = 2 * Math.PI * r, mu = monthsUntil(g.deadline);
    const dl = g.deadline ? (() => { const d = parseISO(g.deadline); return `Até ${MONTHS[d.getMonth()]} de ${d.getFullYear()}`; })() : 'Sem prazo';
    html += `<section class="card">
      <div class="goal">
        <div class="ring"><svg viewBox="0 0 92 92" role="img" aria-label="${esc(g.name)}: ${Math.round(p * 100)}% concluído">
          <circle cx="46" cy="46" r="${r}" stroke="var(--line)" stroke-width="10"/>
          <circle class="arc" data-off="${C * (1 - p)}" cx="46" cy="46" r="${r}" stroke="${g.color}" stroke-width="10" stroke-dasharray="${C}" stroke-dashoffset="${C}" transform="rotate(-90 46 46)"/>
        </svg><b class="num">${Math.round(p * 100)}%</b></div>
        <div class="info"><h3>${esc(g.name)}</h3><span class="num" style="font-size:14px">${eur(cur, { decimals: false })} de ${eur(g.target, { decimals: false })}</span><span class="muted" style="font-size:13px">${dl}</span></div>
        <button class="icon-btn" data-act="editGoal" data-id="${g.id}" aria-label="Editar ${esc(g.name)}" style="background:var(--card-2)">${svg('pontos')}</button>
      </div>
      ${left === 0 ? `<div class="done-badge">Objetivo concluído. Parabéns!</div>` : `
      <div class="goal-foot"><div style="display:flex;flex-direction:column"><span class="muted" style="font-size:12px">Falta ${eur(left, { decimals: false })}</span>
        <span class="num" style="font-size:14px;font-weight:600">${mu ? `${eur(Math.ceil(left / mu / 100) * 100, { decimals: false })} por mês até ao prazo` : 'Define um prazo para ver quanto poupar por mês'}</span></div>
        <button class="btn small" style="background:${g.color}" data-act="contrib" data-id="${g.id}">Adicionar</button></div>`}
    </section>`;
  }
  html += `<button class="btn secondary" data-act="newGoal">Novo objetivo</button>`;
  view.innerHTML = html;
  // anima os anéis depois de aparecerem
  requestAnimationFrame(() => requestAnimationFrame(() => view.querySelectorAll('.arc').forEach((a) => a.setAttribute('stroke-dashoffset', a.dataset.off))));
}

/* ---------- Ecrã: Mais ---------- */
function renderMore() {
  view.innerHTML = header('Mais', 'Definições e dados') + `
    <div class="menu">
      <button data-act="limits">${svg('alvo')}Metas mensais</button>
      <button data-act="fixedList">${svg('repetir')}Fixos mensais${data.fixed.length ? ` <span class="muted" style="margin-left:auto">${data.fixed.length}</span>` : ''}</button>
      <button data-act="hList">${svg('balanca')}Poupanças e investimentos${hasH() ? ` <span class="muted num" style="margin-left:auto">${eur(savedAt(today()), { decimals: false })}</span>` : ''}</button>
    </div>
    <div class="menu">
      <button data-act="xlImport">${svg('tabela')}Importar dados de dezembro 2026</button>
      <button data-act="exportJSON">${svg('download')}Guardar cópia de segurança</button>
      <label>${svg('upload')}Restaurar cópia de segurança<input id="importFile" type="file" accept=".json,application/json" hidden></label>
      <button data-act="exportCSV">${svg('tabela')}Exportar movimentos (CSV para Excel)</button>
    </div>
    <p class="note">Os dados ficam só neste iPhone. Guarda uma cópia de segurança de vez em quando, por exemplo no iCloud Drive.</p>
    <div class="menu">
      <button data-act="demo">${svg('magia')}Carregar dados de exemplo</button>
      <button class="danger" data-act="wipe">${svg('lixo', 'style="color:var(--expense)"')}Apagar todos os dados</button>
    </div>
    <p class="note">Finanças · versão 1.10</p>`;
  document.getElementById('importFile').addEventListener('change', importJSON);
}

/* ---------- Router ---------- */
function render() {
  ({ home: renderHome, movs: renderMovs, goals: renderGoals, more: renderMore })[ui.tab]();
  document.querySelectorAll('.tab').forEach((b) => b.classList.toggle('on', b.dataset.tab === ui.tab));
}
function go(tab) { ui.tab = tab; ui.sel = null; render(); window.scrollTo(0, 0); }

/* ---------- Folhas (formulários) ---------- */
function openSheet(html, onMount) {
  const existing = !sheetEl.hidden && sheetEl.querySelector('.sheet');
  if (existing) existing.innerHTML = html; // já aberta: só troca o conteúdo (sem repetir a animação)
  else sheetEl.innerHTML = `<div class="sheet" role="dialog" aria-modal="true">${html}</div>`;
  sheetEl.hidden = false;
  document.body.style.overflow = 'hidden';
  onMount && onMount(sheetEl.querySelector('.sheet'));
}
function closeSheet() { sheetEl.hidden = true; sheetEl.innerHTML = ''; document.body.style.overflow = ''; }
sheetEl.addEventListener('click', (e) => { if (e.target === sheetEl) closeSheet(); });

let draft = null; // movimento a ser criado/editado

function openTxSheet(tx) {
  draft = tx ? { ...tx, digits: String(tx.amount) } : { type: 'expense', digits: '', cat: 'alimentacao', desc: '', date: today() };
  drawTxSheet();
}
function drawTxSheet() {
  const d = draft, list = CATS[d.type];
  if (!list.some((c) => c.id === d.cat)) d.cat = list[0].id;
  if (d.type !== 'saving') { d.goal = ''; d.acc = ''; }
  const accBtns = d.type === 'saving' && hasH() ? data.holdings.map((h) => `
      <button class="cat" data-act="txAcc" data-id="${h.id}" aria-pressed="${d.acc === h.id}" style="${d.acc === h.id ? `border-color:${h.color}` : ''}">
        ${catIcon({ icon: h.kind === 'invest' ? 'grafico' : 'cofre', color: h.color })}<span>${esc(h.name)}</span></button>`).join('') : '';
  const goalBtns = d.type === 'saving' ? data.goals.map((g) => `
      <button class="cat" data-act="txGoal" data-id="${g.id}" aria-pressed="${d.goal === g.id}" style="${d.goal === g.id ? `border-color:${g.color}` : ''}">
        ${catIcon({ icon: 'alvo', color: g.color })}<span>${esc(g.name)}</span></button>`).join('') : '';
  const cents = parseInt(d.digits || '0', 10);
  openSheet(`
    <div class="sheet-top"><button class="link" data-act="close">Cancelar</button><h2>${d.id ? 'Editar movimento' : 'Novo movimento'}</h2><button class="link" data-act="saveTx">Guardar</button></div>
    <div class="seg seg3" role="group" aria-label="Tipo">
      <button class="exp ${d.type === 'expense' ? 'on' : ''}" data-act="txType" data-t="expense">Despesa</button>
      <button class="inc ${d.type === 'income' ? 'on' : ''}" data-act="txType" data-t="income">Receita</button>
      <button class="sav ${d.type === 'saving' ? 'on' : ''}" data-act="txType" data-t="saving">Poupança</button>
    </div>
    <div class="amount num ${d.type === 'income' ? 'pos' : ''}" style="${d.type === 'saving' ? 'color:var(--accent)' : ''}" aria-live="polite">${eur(cents)}</div>
    ${d.type === 'income' && d.cat === 'transitado' ? `<span class="muted" style="font-size:13px;text-align:center;margin-top:-10px">O saldo do mês anterior fica registado, mas não conta como receita. A app já soma os meses sozinha.</span>` : ''}
    ${d.type === 'saving' ? `<span class="muted" style="font-size:13px;text-align:center;margin-top:-10px">Não conta como despesa: continua a fazer parte do teu património.${hasH() ? ' Escolhe para onde vai o dinheiro.' : data.goals.length ? ' Podes ligá-la a um objetivo.' : ''}</span>` : ''}
    ${accBtns ? `<div class="cats" role="group" aria-label="Conta de destino">${accBtns}</div>${data.goals.length ? '<span class="muted" style="font-size:12px;margin-bottom:-8px">Objetivo (opcional)</span>' : ''}` : ''}
    <div class="cats" role="group" aria-label="Categoria">${(accBtns ? [] : list).map((c) => `
      <button class="cat" data-act="txCat" data-id="${c.id}" aria-pressed="${d.cat === c.id && !d.goal}" style="${d.cat === c.id && !d.goal ? `border-color:${c.color}` : ''}">
        ${catIcon(c)}<span>${esc(c.name)}</span></button>`).join('')}${goalBtns}</div>
    <div class="row2">
      <label class="field">Descrição<input id="fDesc" value="${esc(d.desc)}" placeholder="Opcional" maxlength="60"></label>
      <label class="field">Data<input id="fDate" type="date" value="${d.date}"></label>
    </div>
    <div class="keypad">${['1', '2', '3', '4', '5', '6', '7', '8', '9', '00', '0', 'del'].map((k) =>
      `<button class="num" data-act="key" data-k="${k}" aria-label="${k === 'del' ? 'Apagar' : k}">${k === 'del' ? '⌫' : k}</button>`).join('')}</div>
    <button class="btn" data-act="saveTx">Guardar</button>
    ${d.id ? `<button class="btn secondary" data-act="dupTx">Duplicar</button><button class="btn danger" data-act="delTx">Apagar movimento</button>` : ''}
  `);
}
const syncDraftFields = () => {
  const de = document.getElementById('fDesc'), da = document.getElementById('fDate');
  if (de) draft.desc = de.value; if (da && da.value) draft.date = da.value;
};

function openGoalSheet(g) {
  const isNew = !g;
  g = g || { name: '', target: 0, deadline: '', color: GOAL_COLORS[data.goals.length % GOAL_COLORS.length], contribs: [] };
  const start = isNew ? 0 : goalCurrent(g);
  openSheet(`
    <div class="sheet-top"><button class="link" data-act="close">Cancelar</button><h2>${isNew ? 'Novo objetivo' : 'Editar objetivo'}</h2><button class="link" data-act="saveGoal">Guardar</button></div>
    <label class="field">Nome<input id="gName" value="${esc(g.name)}" placeholder="Ex.: Fundo de emergência" maxlength="40"></label>
    <div class="row2">
      <label class="field">Valor-alvo (€)<input id="gTarget" inputmode="decimal" value="${g.target ? (g.target / 100).toString().replace('.', ',') : ''}" placeholder="0"></label>
      <label class="field">Prazo<input id="gDeadline" type="date" value="${g.deadline || ''}"></label>
    </div>
    ${isNew ? `<label class="field">Já tenho poupado (€)<input id="gStart" inputmode="decimal" placeholder="0"></label>` : `<span class="muted" style="font-size:13px">Poupado até agora: ${eur(start)}</span>`}
    <div class="field">Cor<div class="colors">${GOAL_COLORS.map((c) => `<button data-act="gColor" data-c="${c}" class="${c === g.color ? 'on' : ''}" style="background:${c}" aria-label="Cor ${c}"></button>`).join('')}</div></div>
    <button class="btn" data-act="saveGoal">Guardar</button>
    ${isNew ? '' : `<button class="btn danger" data-act="delGoal">Apagar objetivo</button>`}
  `, (s) => { s.dataset.goal = g.id || ''; s.dataset.color = g.color; });
}

function openContribSheet(g) {
  openSheet(`
    <div class="sheet-top"><button class="link" data-act="close">Cancelar</button><h2>${esc(g.name)}</h2><button class="link" data-act="saveContrib">Guardar</button></div>
    <div class="seg" role="group" aria-label="Tipo">
      <button class="inc on" data-act="cKind" data-k="add">Adicionar</button>
      <button class="exp" data-act="cKind" data-k="take">Retirar</button>
    </div>
    <label class="field">Valor (€)<input id="cAmount" inputmode="decimal" placeholder="0,00" autofocus></label>
    <div style="display:flex;gap:8px">${[20, 50, 100].map((v) => `<button class="chip" style="background:var(--card-2)" data-act="cQuick" data-v="${v}">+${v} €</button>`).join('')}</div>
    <button class="btn" data-act="saveContrib">Guardar</button>
  `, (s) => { s.dataset.goal = g.id; s.dataset.kind = 'add'; });
}

function openLimitsSheet() {
  const L = data.limits;
  const val = (c) => (c ? (c / 100).toString().replace('.', ',') : '');
  openSheet(`
    <div class="sheet-top"><button class="link" data-act="close">Cancelar</button><h2>Metas mensais</h2><button class="link" data-act="saveLimits">Guardar</button></div>
    <span class="muted" style="font-size:13px">Limite de gastos por mês. Deixa em branco para não usar. A barra fica laranja a partir de 75% e vermelha quando passas o limite.</span>
    <label class="field">Total de despesas (€)<input id="lTotal" inputmode="decimal" value="${val(L.total)}" placeholder="Sem limite"></label>
    ${CATS.expense.map((c) => `<label class="field">${esc(c.name)} (€)<input data-lim="${c.id}" inputmode="decimal" value="${val(L.cats[c.id])}" placeholder="Sem limite"></label>`).join('')}
    <button class="btn" data-act="saveLimits">Guardar</button>
  `);
}
const parseEuro = (s) => { const n = parseFloat(String(s || '').replace(/\s|€/g, '').replace(/\./g, '').replace(',', '.')); return isFinite(n) && n > 0 ? Math.round(n * 100) : 0; };

/* ---------- Fixos mensais ---------- */
// Cada fixo: { id, type, cat, amount, desc, day, goal? }. data.fixedLog['2026-12'] = ids já lançados nesse mês.
const fixKey = (o) => `${o.type}|${o.cat}|${(o.desc || '').trim().toLowerCase()}`;
const dayOf = (ym, day) => { const [y, m] = ym.split('-').map(Number); return `${ym}-${pad(Math.min(day, new Date(y, m, 0).getDate()))}`; };
function launchFixed(force = false) {
  const ym = ymOf(today()), d = Number(today().slice(8));
  const log = (data.fixedLog[ym] = data.fixedLog[ym] || []);
  let n = 0;
  for (const f of data.fixed) {
    if (log.includes(f.id) || (!force && (f.day > d || (f.from && ym < f.from)))) continue;
    const t = { id: uid(), type: f.type, cat: f.cat, amount: f.amount, desc: f.desc, date: dayOf(ym, f.day), created: new Date().toISOString(), fixed: f.id };
    if (f.goal) t.goal = f.goal;
    if (f.acc) t.acc = f.acc;
    data.tx.push(t); log.push(f.id); n++;
  }
  if (n) save();
  return n;
}
// Se este mês já tem um movimento igual, conta o fixo como lançado (evita duplicados)
function markIfPresent(f) {
  const ym = ymOf(today());
  const same = (t) => t.type === f.type && t.cat === f.cat && (!t.desc || !f.desc || fixKey(t) === fixKey(f) || t.amount === f.amount);
  if (txOfMonth(ym).some(same)) (data.fixedLog[ym] = data.fixedLog[ym] || []).includes(f.id) || data.fixedLog[ym].push(f.id);
  else f.from = addMonths(ym, 1); // um fixo novo começa no mês seguinte (ou com "Lançar já")
}
// Sugestões: a mesma categoria (e tipo) em pelo menos 3 dos últimos 4 meses com registos
function suggestFixed() {
  const months = [...new Set(data.tx.map((t) => ymOf(t.date)))].sort().slice(-4);
  const ck = (o) => `${o.type}|${o.cat}`;
  const have = new Set(data.fixed.map(ck)), groups = {};
  for (const t of data.tx) {
    if (!months.includes(ymOf(t.date)) || isCarry(t) || t.fixed) continue;
    const k = ck(t);
    if (have.has(k)) continue;
    const g = (groups[k] = groups[k] || { t, desc: '', months: new Set(), vals: [], byM: {} });
    g.months.add(ymOf(t.date));
    g.byM[ymOf(t.date)] = (g.byM[ymOf(t.date)] || 0) + t.amount;
    if (t.date >= g.t.date) g.t = t;
    if (t.desc && t.date >= (g.descDate || '')) { g.desc = t.desc; g.descDate = t.date; }
  }
  return Object.values(groups).filter((g) => g.months.size >= Math.min(3, months.length)).map((g) => {
    const vals = Object.values(g.byM), last = g.byM[[...g.months].sort().pop()];
    const ord = [...g.months].sort(), prev = g.byM[ord[ord.length - 2]];
    return { type: g.t.type, cat: g.t.cat, desc: g.desc, amount: last, day: Number(g.t.date.slice(8)), goal: g.t.goal, varies: Math.abs(last - prev) / Math.max(last, prev) > 0.1, n: g.months.size };
  }).sort((a, b) => a.varies - b.varies || b.amount - a.amount);
}
function fixedRow(f) {
  const c = catById(f.cat);
  const sign = f.type === 'income' ? '+' : f.type === 'saving' ? '' : '−';
  return `<button class="item" data-act="fixedEdit" data-id="${f.id}">${catIcon(c)}
    <span class="t"><b>${esc(f.desc || c.name)}</b><span>${f.acc && (data.holdings || []).find((h) => h.id === f.acc) ? esc(data.holdings.find((h) => h.id === f.acc).name) : esc(c.name)} · dia ${f.day}</span></span>
    <span class="amt num" style="color:${f.type === 'income' ? 'var(--income)' : f.type === 'saving' ? 'var(--accent)' : 'var(--text)'}">${sign}${eur(f.amount)}</span></button>`;
}
function openFixedList() {
  const ym = ymOf(today()), log = data.fixedLog[ym] || [];
  const pending = data.fixed.filter((f) => !log.includes(f.id));
  const tot = (k) => data.fixed.filter((f) => f.type === k).reduce((a, f) => a + f.amount, 0);
  openSheet(`
    <div class="sheet-top"><button class="link" data-act="close">Fechar</button><h2>Fixos mensais</h2><button class="link" data-act="fixedNew">Novo</button></div>
    <span class="muted" style="font-size:14px">São lançados sozinhos no dia indicado de cada mês, quando abres a app. Depois podes ajustar o valor no próprio movimento.</span>
    ${data.fixed.length ? `<div class="list">${data.fixed.map(fixedRow).join('')}</div>
      <div class="ygrid" style="background:var(--card-2);border-radius:14px;padding:12px">
        <div><span>Gastos fixos/mês</span><b class="num neg">${eur(tot('expense'))}</b></div>
        <div><span>Poupança fixa/mês</span><b class="num" style="color:var(--accent)">${eur(tot('saving'))}</b></div></div>` : `<div class="empty" style="padding:12px">Ainda não tens fixos.</div>`}
    <button class="btn secondary" data-act="fixedSuggest">${svg('magia', 'style="width:18px;height:18px;vertical-align:-3px;margin-right:6px"')}Sugerir a partir do histórico</button>
    ${pending.length ? `<button class="btn" data-act="fixedLaunch">Lançar já ${pending.length === 1 ? 'o fixo' : `os ${pending.length} fixos`} de ${MONTHS[Number(ym.slice(5)) - 1]}</button>` : data.fixed.length ? `<span class="muted" style="font-size:13px;text-align:center">Os fixos de ${MONTHS[Number(ym.slice(5)) - 1]} já estão lançados.</span>` : ''}
  `);
}
function openFixedForm(f) {
  const isNew = !f;
  f = f || { type: 'expense', cat: 'servicos', amount: 0, desc: '', day: 1 };
  const opts = (type) => CATS[type].map((c) => `<option value="${c.id}" ${c.id === f.cat ? 'selected' : ''}>${esc(c.name)}</option>`).join('');
  openSheet(`
    <div class="sheet-top"><button class="link" data-act="fixedList">Voltar</button><h2>${isNew ? 'Novo fixo' : 'Editar fixo'}</h2><button class="link" data-act="fixedSave">Guardar</button></div>
    <div class="seg seg3" role="group" aria-label="Tipo">
      ${[['expense', 'Despesa', 'exp'], ['income', 'Receita', 'inc'], ['saving', 'Poupança', 'sav']].map(([k, l, cl]) => `<button class="${cl} ${f.type === k ? 'on' : ''}" data-act="fixedType" data-t="${k}">${l}</button>`).join('')}
    </div>
    <label class="field">Descrição<input id="fxDesc" value="${esc(f.desc)}" placeholder="Ex.: Ginásio" maxlength="60"></label>
    <div class="row2">
      <label class="field">Valor (€)<input id="fxAmount" inputmode="decimal" value="${f.amount ? (f.amount / 100).toFixed(2).replace('.', ',') : ''}" placeholder="0,00"></label>
      <label class="field">Dia do mês<input id="fxDay" inputmode="numeric" value="${f.day}" maxlength="2"></label>
    </div>
    <label class="field">Categoria<select id="fxCat">${opts(f.type)}</select></label>
    ${hasH() ? `<label class="field" id="fxAccWrap" ${f.type === 'saving' ? '' : 'hidden'}>Conta de destino (poupança)<select id="fxAcc"><option value="">—</option>${data.holdings.map((h) => `<option value="${h.id}" ${h.id === f.acc ? 'selected' : ''}>${esc(h.name)}</option>`).join('')}</select></label>` : ''}
    <button class="btn" data-act="fixedSave">Guardar</button>
    ${isNew ? '' : `<button class="btn danger" data-act="fixedDel">Apagar fixo</button>`}
  `, (s) => { s.dataset.id = f.id || ''; s.dataset.type = f.type; });
}
function openFixedSuggest() {
  const sug = suggestFixed();
  ui.sug = sug;
  openSheet(`
    <div class="sheet-top"><button class="link" data-act="fixedList">Voltar</button><h2>Sugestões</h2><span style="min-width:70px"></span></div>
    ${sug.length ? `<span class="muted" style="font-size:14px">Movimentos que se repetem quase todos os meses. Os que variam muito de valor vêm desmarcados.</span>
      <div class="list">${sug.map((g, i) => { const c = catById(g.cat); return `<label class="item sug">
        <input type="checkbox" data-sug="${i}" ${g.varies ? '' : 'checked'}>
        ${catIcon(c)}<span class="t"><b>${esc(g.desc || c.name)}</b><span>${esc(c.name)} · ${g.n} meses${g.varies ? ' · valor varia' : ''}</span></span>
        <span class="amt num">${eur(g.amount)}</span></label>`; }).join('')}</div>
      <button class="btn" data-act="fixedAddSug">Adicionar selecionados</button>`
    : `<div class="empty">Não encontrei movimentos que se repitam todos os meses. Precisas de pelo menos 3 meses de registos.</div>`}
  `);
}

/* ---------- Poupanças e investimentos ---------- */
const H_COLORS = ['#2F6FEB', '#1E9E5A', '#F59E0B', '#8B5CF6', '#14B8A6', '#EC4899', '#E5484D', '#64748B'];
function openHoldings() {
  const H = (data.holdings || []).map((h) => ({ h, v: holdingAt(h, today()) }));
  const sum = (k) => H.filter((x) => !k || x.h.kind === k).reduce((a, x) => a + x.v, 0);
  openSheet(`
    <div class="sheet-top"><button class="link" data-act="close">Fechar</button><h2>Poupanças e investimentos</h2><button class="link" data-act="hNew">Nova</button></div>
    <span class="muted" style="font-size:14px">Os saldos que tens de lado. As poupanças que registas com o botão + somam-se à conta escolhida. Nos investimentos, atualiza o valor de vez em quando para veres o ganho ou a perda.</span>
    ${H.length ? `<div class="list">${H.map(({ h, v }) => `<button class="item" data-act="hEdit" data-id="${h.id}">
        ${catIcon({ icon: h.kind === 'invest' ? 'grafico' : 'cofre', color: h.color })}
        <span class="t"><b>${esc(h.name)}</b><span>${h.kind === 'invest' ? 'Investimento' : 'Conta'}${gainOf(h) ? ` · <span class="${gainOf(h) >= 0 ? 'pos' : 'neg'}">${eur(gainOf(h), { sign: true, decimals: false })}</span>` : ''}</span></span>
        <span class="amt num">${eur(v)}</span></button>`).join('')}</div>
      <div class="ygrid" style="background:var(--card-2);border-radius:14px;padding:12px">
        <div><span>Total investimentos</span><b class="num">${eur(sum('invest'))}</b></div>
        <div><span>Contas</span><b class="num">${eur(sum('cash'))}</b></div>
        <div><span>Total</span><b class="num" style="color:var(--accent)">${eur(sum())}</b></div>
        <div><span>Saldos registados em</span><b>${data.hStart ? data.hStart.split('-').reverse().join('/') : '—'}</b></div>
      </div>` : `<div class="empty">Ainda não tens contas. Toca em "Nova" para adicionar.</div>`}
  `);
}
function openHoldingForm(h) {
  const isNew = !h;
  h = h || { name: '', kind: 'invest', base: 0, color: H_COLORS[(data.holdings || []).length % H_COLORS.length] };
  const cur = isNew ? 0 : holdingAt(h, today());
  openSheet(`
    <div class="sheet-top"><button class="link" data-act="hList">Voltar</button><h2>${isNew ? 'Nova conta' : esc(h.name)}</h2><button class="link" data-act="hSave">Guardar</button></div>
    <label class="field">Nome<input id="hName" value="${esc(h.name)}" placeholder="Ex.: XTB" maxlength="40"></label>
    <div class="seg" role="group" aria-label="Tipo">
      <button class="${h.kind === 'cash' ? 'on' : ''}" data-act="hKind" data-k="cash">Conta / poupança</button>
      <button class="${h.kind === 'invest' ? 'on' : ''}" data-act="hKind" data-k="invest">Investimento</button>
    </div>
    <label class="field">Valor atual (€)<input id="hValue" inputmode="decimal" value="${cur ? (cur / 100).toFixed(2).replace('.', ',') : ''}" placeholder="0,00"></label>
    ${isNew ? '' : `<span class="muted" style="font-size:13px">Se o valor mudou sem teres registado nada (juros, valorização, queda), escreve o valor novo: a diferença fica registada como ganho ou perda de hoje.${gainOf(h) ? ` Até agora: <b class="${gainOf(h) >= 0 ? 'pos' : 'neg'}">${eur(gainOf(h), { sign: true })}</b>.` : ''}</span>`}
    <div class="field">Cor<div class="colors">${H_COLORS.map((c) => `<button data-act="hColor" data-c="${c}" class="${c === h.color ? 'on' : ''}" style="background:${c}" aria-label="Cor ${c}"></button>`).join('')}</div></div>
    <button class="btn" data-act="hSave">Guardar</button>
    ${isNew ? '' : `<button class="btn danger" data-act="hDel">Apagar conta</button>`}
  `, (s) => { s.dataset.id = h.id || ''; s.dataset.kind = h.kind; s.dataset.color = h.color; });
}

/* ---------- Avisos ---------- */
let toastTimer;
function toast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.hidden = false;
  clearTimeout(toastTimer); toastTimer = setTimeout(() => (t.hidden = true), 2200);
}
function checkLimitAlert(tx) {
  if (tx.type !== 'expense') return;
  const ym = ymOf(tx.date), cats = byCategory(ym), L = data.limits;
  const lim = L.cats[tx.cat], used = cats.find((x) => x.cat.id === tx.cat)?.v || 0;
  if (lim && used > lim) return toast(`Passaste a meta de ${catById(tx.cat).name} (${eur(lim, { decimals: false })}).`);
  if (lim && used >= lim * 0.8) return toast(`Já usaste ${Math.round((used / lim) * 100)}% da meta de ${catById(tx.cat).name}.`);
  const tot = totals(ym).exp;
  if (L.total && tot > L.total) return toast('Passaste a meta total do mês.');
  if (L.total && tot >= L.total * 0.8) return toast(`Já usaste ${Math.round((tot / L.total) * 100)}% da meta do mês.`);
}

/* ---------- Ações (cliques) ---------- */
const actions = {
  tab: (el) => go(el.dataset.tab),
  month: (el) => { ui.month = addMonths(ui.month, Number(el.dataset.d)); ui.sel = null; render(); },
  view: (el) => { ui.view = el.dataset.v; if (ui.view === 'year') ui.year = Number(ui.month.slice(0, 4)); render(); },
  year: (el) => { ui.year += Number(el.dataset.d); ui.ySel = null; render(); },
  ySel: (el) => { ui.ySel = el.dataset.m; render(); },
  openMonth: (el) => { ui.month = el.dataset.m; ui.view = 'month'; ui.sel = null; render(); window.scrollTo(0, 0); },
  selCat: (el) => { ui.sel = ui.sel === el.dataset.id ? null : el.dataset.id; render(); },
  filter: (el) => { ui.filter = el.dataset.f; render(); },
  close: closeSheet,

  // Movimentos
  editTx: (el) => openTxSheet(data.tx.find((t) => t.id === el.dataset.id)),
  txType: (el) => { syncDraftFields(); draft.type = el.dataset.t; drawTxSheet(); },
  txCat: (el) => { syncDraftFields(); draft.cat = el.dataset.id; draft.goal = ''; drawTxSheet(); },
  txGoal: (el) => { syncDraftFields(); if (!draft.acc) draft.cat = 'poupanca'; draft.goal = draft.goal === el.dataset.id && hasH() ? '' : el.dataset.id; drawTxSheet(); },
  txAcc: (el) => { syncDraftFields(); const h = data.holdings.find((x) => x.id === el.dataset.id); draft.acc = h.id; draft.cat = h.kind === 'invest' ? 'investimentos' : 'poupanca'; drawTxSheet(); },
  key: (el) => {
    syncDraftFields();
    const k = el.dataset.k;
    if (k === 'del') draft.digits = draft.digits.slice(0, -1);
    else if (draft.digits.length < 8) draft.digits = (draft.digits + k).replace(/^0+/, '');
    sheetEl.querySelector('.amount').textContent = eur(parseInt(draft.digits || '0', 10));
  },
  saveTx: () => {
    syncDraftFields();
    const amount = parseInt(draft.digits || '0', 10);
    if (!amount) return toast('Escreve um valor primeiro.');
    const tx = { id: draft.id || uid(), type: draft.type, amount, cat: draft.cat, desc: draft.desc.trim(), date: draft.date, created: draft.created || new Date().toISOString() };
    if (tx.type === 'saving' && draft.goal) tx.goal = draft.goal;
    if (tx.type === 'saving' && draft.acc) tx.acc = draft.acc;
    if (tx.type === 'saving' && hasH() && !draft.acc) return toast('Escolhe a conta para onde vai a poupança.');
    const g = tx.goal && data.goals.find((x) => x.id === tx.goal);
    const before = g ? goalCurrent(g) : 0;
    const i = data.tx.findIndex((t) => t.id === tx.id);
    i >= 0 ? (data.tx[i] = tx) : data.tx.push(tx);
    save(); closeSheet();
    ui.month = ymOf(tx.date); render();
    if (g && before < g.target && goalCurrent(g) >= g.target) { celebrate(); toast(`Concluíste "${g.name}"! Parabéns!`); return; }
    toast(`${TYPE_LABEL[tx.type]} de ${eur(amount)} guardada`);
    setTimeout(() => checkLimitAlert(tx), 2300);
  },
  dupTx: () => { syncDraftFields(); draft = { ...draft, id: undefined, created: undefined, date: today() }; drawTxSheet(); toast('Cópia criada. Ajusta e guarda.'); },
  delTx: () => { if (!confirm('Apagar este movimento?')) return; data.tx = data.tx.filter((t) => t.id !== draft.id); save(); closeSheet(); render(); toast('Movimento apagado'); },

  // Objetivos
  newGoal: () => openGoalSheet(),
  editGoal: (el) => openGoalSheet(data.goals.find((g) => g.id === el.dataset.id)),
  gColor: (el) => { const s = sheetEl.querySelector('.sheet'); s.dataset.color = el.dataset.c; s.querySelectorAll('.colors button').forEach((b) => b.classList.toggle('on', b === el)); },
  saveGoal: () => {
    const s = sheetEl.querySelector('.sheet');
    const name = document.getElementById('gName').value.trim(), target = parseEuro(document.getElementById('gTarget').value);
    if (!name || !target) return toast('Indica o nome e o valor-alvo.');
    const deadline = document.getElementById('gDeadline').value || '';
    let g = data.goals.find((x) => x.id === s.dataset.goal);
    if (g) Object.assign(g, { name, target, deadline, color: s.dataset.color });
    else {
      g = { id: uid(), name, target, deadline, color: s.dataset.color, contribs: [] };
      const st = parseEuro(document.getElementById('gStart').value);
      if (st) g.contribs.push({ amount: st, date: today() });
      data.goals.push(g);
    }
    save(); closeSheet(); go('goals');
  },
  delGoal: () => { const id = sheetEl.querySelector('.sheet').dataset.goal; if (!confirm('Apagar este objetivo?')) return; data.goals = data.goals.filter((g) => g.id !== id); save(); closeSheet(); render(); },
  contrib: (el) => openContribSheet(data.goals.find((g) => g.id === el.dataset.id)),
  cKind: (el) => { const s = sheetEl.querySelector('.sheet'); s.dataset.kind = el.dataset.k; s.querySelectorAll('.seg button').forEach((b) => b.classList.toggle('on', b === el)); },
  cQuick: (el) => { const i = document.getElementById('cAmount'); i.value = String((parseEuro(i.value) / 100) + Number(el.dataset.v)).replace('.', ','); },
  saveContrib: () => {
    const s = sheetEl.querySelector('.sheet'), g = data.goals.find((x) => x.id === s.dataset.goal);
    let amount = parseEuro(document.getElementById('cAmount').value);
    if (!amount) return toast('Escreve um valor.');
    if (s.dataset.kind === 'take') amount = -Math.min(amount, goalCurrent(g));
    const before = goalCurrent(g);
    if (amount > 0) data.tx.push({ id: uid(), type: 'saving', amount, cat: 'poupanca', goal: g.id, desc: '', date: today(), created: new Date().toISOString() });
    else g.contribs.push({ amount, date: today() });
    save(); closeSheet(); render();
    if (before < g.target && goalCurrent(g) >= g.target) { celebrate(); toast(`Concluíste "${g.name}"! Parabéns!`); }
    else toast(amount > 0 ? `${eur(amount)} adicionados` : `${eur(-amount)} retirados`);
  },

  // Metas e dados
  limits: openLimitsSheet,
  hList: openHoldings,
  hNew: () => openHoldingForm(),
  hEdit: (el) => openHoldingForm(data.holdings.find((h) => h.id === el.dataset.id)),
  hKind: (el) => { const s = sheetEl.querySelector('.sheet'); s.dataset.kind = el.dataset.k; s.querySelectorAll('.seg button').forEach((b) => b.classList.toggle('on', b === el)); },
  hColor: (el) => { const s = sheetEl.querySelector('.sheet'); s.dataset.color = el.dataset.c; s.querySelectorAll('.colors button').forEach((b) => b.classList.toggle('on', b === el)); },
  hSave: () => {
    const s = sheetEl.querySelector('.sheet');
    const name = document.getElementById('hName').value.trim();
    const raw = document.getElementById('hValue').value.trim();
    const value = raw === '' || /^0+([.,]0+)?$/.test(raw) ? 0 : parseEuro(raw);
    if (!name) return toast('Indica o nome.');
    data.holdings = data.holdings || []; data.adj = data.adj || [];
    let h = data.holdings.find((x) => x.id === s.dataset.id);
    if (!h) {
      // os saldos contam como estavam no fim de ontem: o que registares a partir de hoje soma-se
      const first = !data.hStart;
      if (first) { const y = new Date(); y.setDate(y.getDate() - 1); data.hStart = isoDate(y); }
      // conta nova depois do dia dos saldos: entra como valor nesse dia (base) — mas só conta a partir de hoje
      h = { id: uid(), name, kind: s.dataset.kind, color: s.dataset.color, base: 0 };
      data.holdings.push(h);
      if (first || today() <= data.hStart) h.base = value;
      else if (value) data.adj.push({ id: uid(), h: h.id, date: today(), amount: value, opening: true });
    } else {
      Object.assign(h, { name, kind: s.dataset.kind, color: s.dataset.color });
      const diff = value - holdingAt(h, today());
      if (diff) {
        if (today() <= data.hStart) h.base += diff; // ainda no dia dos saldos: é só uma correção
        else data.adj.push({ id: uid(), h: h.id, date: today(), amount: diff });
      }
    }
    save(); openHoldings(); render(); toast('Guardado');
  },
  hDel: () => {
    const id = sheetEl.querySelector('.sheet').dataset.id;
    if (!confirm('Apagar esta conta? As poupanças registadas ficam, mas deixam de estar ligadas a ela.')) return;
    data.holdings = data.holdings.filter((h) => h.id !== id); data.adj = (data.adj || []).filter((a) => a.h !== id);
    save(); openHoldings(); render();
  },
  fixedList: openFixedList,
  fixedNew: () => openFixedForm(),
  fixedEdit: (el) => openFixedForm(data.fixed.find((f) => f.id === el.dataset.id)),
  fixedSuggest: openFixedSuggest,
  fixedType: (el) => {
    const s = sheetEl.querySelector('.sheet'); s.dataset.type = el.dataset.t;
    s.querySelectorAll('.seg button').forEach((b) => b.classList.toggle('on', b === el));
    document.getElementById('fxCat').innerHTML = CATS[el.dataset.t].map((c) => `<option value="${c.id}">${esc(c.name)}</option>`).join('');
    const w = document.getElementById('fxAccWrap'); if (w) w.hidden = el.dataset.t !== 'saving';
  },
  fixedSave: () => {
    const s = sheetEl.querySelector('.sheet');
    const amount = parseEuro(document.getElementById('fxAmount').value);
    const day = Math.min(31, Math.max(1, parseInt(document.getElementById('fxDay').value, 10) || 1));
    if (!amount) return toast('Indica o valor.');
    const f = { id: s.dataset.id || uid(), type: s.dataset.type, cat: document.getElementById('fxCat').value, amount, desc: document.getElementById('fxDesc').value.trim(), day };
    const fa = document.getElementById('fxAcc');
    if (f.type === 'saving' && fa && fa.value) { f.acc = fa.value; f.cat = data.holdings.find((h) => h.id === f.acc).kind === 'invest' ? 'investimentos' : 'poupanca'; }
    const i = data.fixed.findIndex((x) => x.id === f.id);
    i >= 0 ? (data.fixed[i] = f) : (data.fixed.push(f), markIfPresent(f));
    save(); openFixedList(); toast('Fixo guardado');
  },
  fixedDel: () => {
    const id = sheetEl.querySelector('.sheet').dataset.id;
    if (!confirm('Apagar este fixo? Os movimentos já lançados ficam.')) return;
    data.fixed = data.fixed.filter((f) => f.id !== id); save(); openFixedList();
  },
  fixedAddSug: () => {
    const picks = [...sheetEl.querySelectorAll('[data-sug]:checked')].map((i) => ui.sug[Number(i.dataset.sug)]);
    if (!picks.length) return toast('Escolhe pelo menos um.');
    for (const g of picks) { const f = { id: uid(), type: g.type, cat: g.cat, amount: g.amount, desc: g.desc, day: g.day || 1 }; if (g.goal) f.goal = g.goal; data.fixed.push(f); markIfPresent(f); }
    save(); openFixedList(); toast(`${picks.length} fixos adicionados`);
  },
  fixedLaunch: () => { const n = launchFixed(true); closeSheet(); render(); toast(`${n} fixos lançados`); },
  // Dados do Excel guardados encriptados no site: só quem tem o código os consegue abrir
  xlImport: () => openSheet(`
    <div class="sheet-top"><button class="link" data-act="close">Cancelar</button><h2>Importar do Excel</h2><span style="min-width:70px"></span></div>
    <span class="muted" style="font-size:14px">Escreve o código que recebeste. Os movimentos de dezembro de 2026 e os saldos das tuas contas substituem os dados que estão agora na app.</span>
    <label class="field">Código<input id="xlCode" autocapitalize="characters" autocomplete="off" placeholder="XXXX-XXXX-XXXX" style="text-transform:uppercase;letter-spacing:.08em"></label>
    <button class="btn" data-act="xlDo">Importar</button>`),
  xlDo: async (el) => {
    const code = document.getElementById('xlCode').value.toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (code.length < 12) return toast('O código tem 12 letras e números.');
    el.disabled = true; el.textContent = 'A importar…';
    try {
      const f = await (await fetch('dados-2026.enc.json', { cache: 'no-cache' })).json();
      const b64 = (x) => Uint8Array.from(atob(x), (c) => c.charCodeAt(0));
      const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(code), 'PBKDF2', false, ['deriveKey']);
      const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: b64(f.salt), iterations: f.iter }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
      const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64(f.iv) }, key, b64(f.data));
      const d = JSON.parse(new TextDecoder().decode(plain));
      data = Object.assign(emptyData(), d); migrate(); migrate16(); migrate17(); migrate18(); migrate19(); save(); closeSheet(); ui.month = ymOf(today()); go('home');
      toast(`${d.tx.length} movimentos importados`);
    } catch (err) {
      el.disabled = false; el.textContent = 'Importar';
      toast('Código errado ou ficheiro indisponível.');
    }
  },
  netStart: () => openSheet(`
    <div class="sheet-top"><button class="link" data-act="close">Cancelar</button><h2>Património inicial</h2><button class="link" data-act="saveNetStart">Guardar</button></div>
    <span class="muted" style="font-size:14px">Quanto tinhas antes de começares a usar a app: contas, poupanças e investimentos, menos dívidas. A partir daí, a app soma as receitas e tira as despesas.</span>
    <label class="field">Valor (€)<input id="nStart" inputmode="decimal" value="${data.netStart ? (data.netStart / 100).toString().replace('.', ',') : ''}" placeholder="0"></label>
    <button class="btn" data-act="saveNetStart">Guardar</button>`),
  saveNetStart: () => { data.netStart = parseEuro(document.getElementById('nStart').value); save(); closeSheet(); render(); toast('Património inicial guardado'); },
  saveLimits: () => {
    data.limits.total = parseEuro(document.getElementById('lTotal').value);
    data.limits.cats = {};
    sheetEl.querySelectorAll('[data-lim]').forEach((i) => { const v = parseEuro(i.value); if (v) data.limits.cats[i.dataset.lim] = v; });
    save(); closeSheet(); render(); toast('Metas guardadas');
  },
  exportJSON: () => download(`financas-copia-${today()}.json`, JSON.stringify(data, null, 2), 'application/json'),
  exportCSV: () => {
    const rows = [['Data', 'Tipo', 'Categoria', 'Descrição', 'Valor']];
    [...data.tx].sort((a, b) => a.date.localeCompare(b.date)).forEach((t) =>
      rows.push([t.date, TYPE_LABEL[t.type], (data.goals.find((g) => g.id === t.goal) || catById(t.cat)).name, t.desc, (flow(t) / 100).toFixed(2).replace('.', ',')]));
    // ";" como separador e BOM para o Excel em português abrir bem os acentos
    download(`financas-movimentos-${today()}.csv`, '﻿' + rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(';')).join('\r\n'), 'text/csv');
  },
  demo: () => {
    if (data.tx.length && !confirm('Isto junta dados de exemplo aos teus. Continuar?')) return;
    loadDemo(); save(); ui.month = ymOf(today()); go('home'); toast('Dados de exemplo carregados');
  },
  wipe: () => { if (!confirm('Apagar TODOS os dados? Isto não se pode desfazer.')) return; data = emptyData(); save(); go('home'); toast('Dados apagados'); }
};

document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-act]');
  if (el && actions[el.dataset.act]) { e.preventDefault(); actions[el.dataset.act](el); }
});
document.querySelectorAll('.tab').forEach((b) => b.addEventListener('click', () => go(b.dataset.tab)));
document.getElementById('addBtn').addEventListener('click', () => openTxSheet());

/* ---------- Ficheiros ---------- */
async function download(name, text, type) {
  const file = new File([text], name, { type });
  // No iPhone, a folha de partilha deixa guardar em Ficheiros / iCloud Drive
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try { await navigator.share({ files: [file], title: name }); return; } catch (err) { if (err.name === 'AbortError') return; }
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(file); a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
function importJSON(e) {
  const f = e.target.files[0]; if (!f) return;
  f.text().then((txt) => {
    const d = JSON.parse(txt);
    if (!Array.isArray(d.tx) || !Array.isArray(d.goals)) throw new Error();
    if (!confirm(`Restaurar ${d.tx.length} movimentos e ${d.goals.length} objetivos? Os dados atuais serão substituídos.`)) return;
    data = Object.assign(emptyData(), d); migrate(); migrate16(); migrate17(); migrate18(); migrate19(); save(); go('home'); toast('Cópia restaurada');
  }).catch(() => toast('Este ficheiro não é uma cópia válida.'));
}

/* ---------- Celebração ---------- */
function celebrate() {
  const colors = ['#2F6FEB', '#1E9E5A', '#F59E0B', '#E5484D', '#8B5CF6'];
  for (let i = 0; i < 40; i++) {
    const p = document.createElement('i');
    Object.assign(p.style, { position: 'fixed', left: '50%', top: '40%', width: '8px', height: '12px', background: colors[i % 5], borderRadius: '2px', zIndex: 40, pointerEvents: 'none' });
    document.body.appendChild(p);
    const a = Math.random() * Math.PI * 2, d = 120 + Math.random() * 200;
    p.animate([{ transform: 'translate(-50%,-50%) rotate(0)', opacity: 1 },
      { transform: `translate(${Math.cos(a) * d}px, ${Math.sin(a) * d + 200}px) rotate(${Math.random() * 720}deg)`, opacity: 0 }],
      { duration: 1200 + Math.random() * 600, easing: 'cubic-bezier(.2,.7,.4,1)' }).onfinish = () => p.remove();
  }
}

/* ---------- Dados de exemplo (últimos 6 meses) ---------- */
function loadDemo() {
  let seed = 7; const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  const now = new Date(), cur = ymOf(today()), y = now.getFullYear();
  const start = `${addMonths(cur, -6)}-28`;
  if (!data.goals.length) data.goals.push(
    { id: uid(), name: 'Fundo de emergência', target: 300000, deadline: `${y + 1}-12-31`, color: '#2F6FEB', contribs: [{ amount: 100000, date: start }] },
    { id: uid(), name: 'Viagem a Itália', target: 120000, deadline: `${y + 1}-07-01`, color: '#F59E0B', contribs: [{ amount: 30000, date: start }] },
    { id: uid(), name: 'Portátil novo', target: 90000, deadline: `${y + 1}-03-31`, color: '#1E9E5A', contribs: [{ amount: 55000, date: start }] }
  );
  const [g1, g2, g3] = data.goals;
  const add = (ym, day, type, cat, desc, cents, goal) => {
    const [yy, m] = ym.split('-').map(Number);
    const last = new Date(yy, m, 0).getDate(), d = Math.min(day, last);
    const iso = `${ym}-${pad(d)}`;
    if (iso > today()) return;
    const t = { id: uid() + Math.floor(rnd() * 1e6), type, amount: Math.round(cents), cat, desc, date: iso, created: new Date(yy, m - 1, d, 12).toISOString() };
    if (goal) t.goal = goal.id;
    data.tx.push(t);
  };
  for (let i = -5; i <= 0; i++) {
    const ym = addMonths(cur, i);
    add(ym, 1, 'income', 'salario', 'Salário', 110000);
    if (rnd() > 0.4) add(ym, 4, 'income', 'extra', 'Explicações', 10000 + Math.round(rnd() * 8) * 1000);
    add(ym, 1, 'expense', 'casa', 'Renda', 35000);
    add(ym, 8, 'expense', 'casa', 'Eletricidade e água', 4200 + rnd() * 1500);
    ['Continente', 'Pingo Doce', 'Lidl', 'Mercearia'].forEach((n, k) => add(ym, 3 + k * 7, 'expense', 'alimentacao', n, 3200 + rnd() * 2600));
    for (let k = 0; k < 2 + Math.floor(rnd() * 3); k++) add(ym, 5 + k * 6, 'expense', 'restaurantes', ['Jantar com amigos', 'Almoço', 'Sushi', 'Pizzaria'][k % 4], 1200 + rnd() * 2400);
    add(ym, 6, 'expense', 'transportes', 'Gasóleo', 4000 + rnd() * 1500);
    add(ym, 2, 'expense', 'transportes', 'Passe', 4000);
    add(ym, 5, 'expense', 'subscricoes', 'Spotify', 699);
    add(ym, 12, 'expense', 'subscricoes', 'Netflix', 799);
    add(ym, 15 + Math.floor(rnd() * 10), 'expense', 'lazer', ['Cinema', 'Concerto', 'Padel', 'Livro'][Math.floor(rnd() * 4)], 800 + rnd() * 3000);
    if (rnd() > 0.5) add(ym, 20, 'expense', 'compras', 'Roupa', 2500 + rnd() * 5000);
    if (rnd() > 0.6) add(ym, 17, 'expense', 'saude', 'Farmácia', 800 + rnd() * 2000);
    // poupança: no início do mês, logo a seguir ao salário
    add(ym, 2, 'saving', 'poupanca', '', 15000, g1);
    add(ym, 2, 'saving', 'poupanca', '', 7000, g2);
    add(ym, 2, 'saving', 'poupanca', '', 5000, g3);
    add(ym, 3, 'saving', 'investimentos', 'ETF mundial', 10000);
  }
  if (!data.limits.total) data.limits = { total: 100000, cats: { restaurantes: 12000, lazer: 6000 } };
  if (!data.netStart) data.netStart = 500000;
}

/* ---------- Migrações ---------- */
// v1.5: separa os "resultados transitados" das Outras Receitas importadas do Excel (pelas fórmulas de cada folha)
function migrate() {
  data.fixed = data.fixed || []; data.fixedLog = data.fixedLog || {};
  if (data.migr15) return;
  const T = 'transitado', O = 'outras';
  const MAP = {
    xl202601003: [[16845, T, 'Resultados transitados'], [29605, O, 'Venda do iPhone']],
    xl202602015: [[38011, T, 'Resultados transitados']], xl202603026: [[5411, T, 'Resultados transitados']],
    xl202605047: [[15832, T, 'Resultados transitados']], xl202606058: [[19595, T, 'Resultados transitados']],
    xl202607068: [[19729, T, 'Resultados transitados']], xl202608079: [[5489, T, 'Resultados transitados']],
    xl202609088: [[16787, T, 'Resultados transitados'], [348, O, 'Outras receitas']],
    xl202610099: [[44867, T, 'Resultados transitados'], [29674, O, 'Outras receitas']],
    xl202611111: [[65243, T, 'Resultados transitados'], [1856, O, 'Outras receitas'], [12500, O, 'Outras receitas']],
    xl202612122: [[74938, T, 'Resultados transitados']]
  };
  let changed = false;
  for (const [id, parts] of Object.entries(MAP)) {
    const i = data.tx.findIndex((t) => t.id === id && t.cat === O && t.amount === parts.reduce((a, p) => a + p[0], 0));
    if (i < 0) continue;
    const t = data.tx[i];
    data.tx.splice(i, 1, ...parts.map((p, k) => ({ ...t, id: k ? `${id}-${k}` : id, amount: p[0], cat: p[1], desc: p[2] })));
    changed = true;
  }
  // o transitado de janeiro é dinheiro que já tinhas antes de 2026: passa a ser o património inicial
  if (changed && !data.netStart) data.netStart = 16845;
  data.migr15 = true; save();
}

// v1.6: a app passa a ser para 2027 em diante. Dos dados importados do Excel fica só dezembro de 2026 (teste)
// e entram os saldos de poupança e investimentos (fim do dia 8 de dezembro de 2026).
function migrate16() {
  if (data.migr16) return;
  const imported = data.tx.some((t) => /^xl2026/.test(t.id));
  if (imported) {
    data.tx = data.tx.filter((t) => !/^xl2026(0[1-9]|1[01])/.test(t.id));
    for (const k of Object.keys(data.fixedLog || {})) if (k < '2026-12') delete data.fixedLog[k];
    if (!hasH()) {
      data.hStart = '2026-12-08'; data.netStart = 0; data.adj = [];
      data.holdings = [
        ['Vila do Conde', 'cash', 69000, '#1E9E5A'], ['Guimarães', 'cash', 0, '#14B8A6'],
        ['Associação Mutualista', 'invest', 44000, '#F59E0B'], ['XTB', 'invest', 246000, '#2F6FEB'],
        ['Revolut', 'invest', 4000, '#64748B'], ['Trade Republic', 'invest', 430000, '#8B5CF6']
      ].map(([name, kind, base, color], i) => ({ id: 'h' + (i + 1), name, kind, base, color }));
    }
  }
  data.migr16 = true; save();
}

// v1.7: dezembro de 2026 com o salário e o subsídio, e fixos para 2027
function migrate17() {
  if (data.migr17 || !data.tx.some((t) => /^xl2026/.test(t.id))) return;
  const c = data.tx.find((t) => t.id === 'xl202612122');
  if (c) Object.assign(c, { cat: 'transitado', amount: 79599, desc: 'Resultados transitados' });
  const add = (id, cat, amount, desc, date, fixed) => data.tx.some((t) => t.id === id) || data.tx.push({ id, type: 'income', cat, amount, desc, date, created: `${date}T12:00:00.000Z`, ...(fixed ? { fixed } : {}) });
  const fx = [
    { id: 'fxSal', type: 'income', cat: 'salario', amount: 110974, desc: 'Salário', day: 23 },
    { id: 'fxSub', type: 'income', cat: 'subsidio', amount: 25998, desc: 'Subsídio de alimentação', day: 23 },
    { id: 'fxSubR', type: 'income', cat: 'subsidio', amount: 17070, desc: 'Resto do subsídio do mês anterior', day: 1, from: '2027-01' }
  ];
  data.fixed = data.fixed || []; data.fixedLog = data.fixedLog || {};
  for (const f of fx) if (!data.fixed.some((x) => x.id === f.id)) data.fixed.push(f);
  add('dez26sal', 'salario', 110974, 'Salário', '2026-12-23', 'fxSal');
  add('dez26sub', 'subsidio', 25998, 'Subsídio de alimentação', '2026-12-23', 'fxSub');
  add('dez26subr', 'subsidio', 17070, 'Resto do subsídio de novembro', '2026-12-01');
  const log = (data.fixedLog['2026-12'] = data.fixedLog['2026-12'] || []);
  for (const id of ['fxSal', 'fxSub', 'fxSubR']) log.includes(id) || log.push(id);
  data.migr17 = true; save();
}

// v1.9: descrições dos gastos de dezembro de 2026 (e o barbeiro passa a 16 €)
function migrate18() {
  if (data.migr18 || !data.tx.some((t) => /^xl2026/.test(t.id))) return;
  const upd = {
    xl202612123: { desc: 'Ginásio + Padel' }, xl202612124: { desc: 'Rosa Maria' },
    xl202612125: { desc: 'Spotify + Armazenamento Apple' }, xl202612126: { desc: 'Barbeiro', amount: 1600 },
    xl202612127: { desc: 'XTB + Associação Mutualista + Trade Republic' },
    xl202612128: { desc: 'Imposto Selo + Solução Contigo Jovem + Quotas' }
  };
  for (const t of data.tx) if (upd[t.id]) Object.assign(t, upd[t.id]);
  data.migr18 = true; save();
}

// v1.10: gastos mensais que se repetem passam a fixos a partir de janeiro de 2027
function migrate19() {
  if (data.migr19 || !(data.fixed || []).some((f) => f.id === 'fxSal')) return;
  const fx = [
    { id: 'fxGin', type: 'expense', cat: 'servicos', amount: 3120, desc: 'Ginásio + Padel', day: 1 },
    { id: 'fxRosa', type: 'expense', cat: 'saude', amount: 3000, desc: 'Rosa Maria', day: 1 },
    { id: 'fxSpot', type: 'expense', cat: 'lazer', amount: 798, desc: 'Spotify + Armazenamento Apple', day: 1 },
    { id: 'fxOut', type: 'expense', cat: 'outros', amount: 337, desc: 'Imposto Selo + Solução Contigo Jovem + Quotas', day: 1 },
    { id: 'fxPoup', type: 'saving', cat: 'poupanca', amount: 82000, desc: 'XTB + Associação Mutualista + Trade Republic', day: 23 }
  ];
  const log = (data.fixedLog['2026-12'] = data.fixedLog['2026-12'] || []);
  for (const f of fx) if (!data.fixed.some((x) => x.id === f.id)) { data.fixed.push({ ...f, from: '2027-01' }); log.includes(f.id) || log.push(f.id); }
  data.migr19 = true; save();
}

/* ---------- Arranque ---------- */
migrate();
migrate16();
migrate17();
migrate18();
migrate19();
const launched = launchFixed();
render();
if (launched) setTimeout(() => toast(`${launched} ${launched === 1 ? 'fixo lançado' : 'fixos lançados'} para ${MONTHS[new Date().getMonth()]}`), 600);
// ao voltar à app noutro dia, lança os fixos que entretanto chegaram
document.addEventListener('visibilitychange', () => { if (!document.hidden && launchFixed()) render(); });
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then((r) => r && r.update()).catch(() => {}));
  // quando uma versão nova da app fica ativa, recarrega uma vez para a mostrar
  let reloaded = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (!reloaded && sheetEl.hidden) { reloaded = true; location.reload(); } });
}
