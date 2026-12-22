/* Mi 2027 · versión 1.0 (datos solo en este dispositivo) */
'use strict';

// ---------- utilidades ----------
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const pad = (n) => String(n).padStart(2, '0');
const isoDay = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const monthKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}`;
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const DIAS = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
const fmt = (n) => {
  const v = Math.round(Number(n) || 0);
  return (v < 0 ? '−$' : '$') + Math.abs(v).toLocaleString('en-US');
};
const money = (n) => `<span class="money">${fmt(n)}</span>`;

const ic = (d, s = 22) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const I = {
  home: '<path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>',
  goals: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r=".6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  cal: '<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M9 3v4M15 3v4"/>',
  chart: '<path d="M5 20V10M12 20V4M19 20v-7"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  back: '<path d="M15 5l-7 7 7 7"/>',
  next: '<path d="M9 5l7 7-7 7"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
  crop: '<path d="M6 2v14a2 2 0 0 0 2 2h14"/><path d="M18 22V8a2 2 0 0 0-2-2H2"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  grid: '<rect x="4" y="4" width="6" height="6" rx="1.5"/><rect x="14" y="4" width="6" height="6" rx="1.5"/><rect x="4" y="14" width="6" height="6" rx="1.5"/><rect x="14" y="14" width="6" height="6" rx="1.5"/>',
  spark: '<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>',
  del: '<path d="M9 6h11v12H9l-6-6z"/><path d="M13 10l4 4M17 10l-4 4"/>',
};

// ---------- datos iniciales ----------
const GOALS = [
  ['Fondo de emergencia', 'Tu tranquilidad', 'Alcanzar y proteger $6,000.', 'dic 2027', ['Registrar el saldo actual del fondo', 'Designar una cuenta solo para el fondo', 'Definir el aporte quincenal', 'Programar el aporte automático', 'Escribir qué cuenta como emergencia real', 'Revisar el avance cada cierre de mes', 'Reponer el fondo si se usa', 'Celebrar cada hito de $1,500']],
  ['Salud dental', 'Tu sonrisa', 'Completar el tratamiento por etapas.', 'por definir', ['Pedir el plan de tratamiento por escrito', 'Separar el costo por etapas', 'Confirmar qué cubre el seguro', 'Pedir opciones de pago', 'Definir el monto del fondo dental', 'Agendar la primera etapa', 'Registrar cada cita y pago', 'Agendar limpiezas de control']],
  ['Mi SUV', 'Geely Starray', 'Elegir y comprar responsablemente.', 'por definir', ['Definir uso y requisitos', 'Fijar un precio máximo', 'Comparar 3 a 5 modelos', 'Calcular el costo total mensual', 'Ahorrar la inicial', 'Comparar financiamiento', 'Probar los finalistas', 'Comprar con el fondo de emergencia completo']],
  ['Ahorro mensual', 'Tu patrimonio', 'Construir patrimonio de forma constante.', 'todo el año', ['Definir un porcentaje realista', 'Automatizar el aporte', 'Separar patrimonio de los fondos', 'Revisar gastos hormiga', 'Destinar parte de ingresos extra', 'Aprender inversión de bajo riesgo', 'Revisar patrimonio cada trimestre', 'Subir el porcentaje al bajar la deuda']],
  ['Mi viaje', 'Tu aventura', 'Viajar en 2027, sin destino impuesto.', 'por definir', ['Lista corta de destinos', 'Estimar el costo de cada opción', 'Elegir temporada y duración', 'Definir el fondo de viaje', 'Revisar pasaporte y requisitos', 'Comprar vuelos con anticipación', 'Planificar el cuidado de Niebla', 'Presupuesto en moneda local']],
  ['Salud preventiva', 'Tu cuerpo', 'Aprovechar el seguro y hacer chequeos.', 'jun 2027', ['Leer la cobertura del seguro', 'Listar los chequeos anuales', 'Agendar el chequeo general', 'Agendar exámenes de laboratorio', 'Agendar revisiones especializadas', 'Guardar resultados', 'Registrar copagos y reembolsos', 'Programar los chequeos de 2028']],
  ['Niebla', 'Tu compañera', 'Cuidar su salud y calidad de vida.', 'todo el año', ['Chequeo veterinario anual', 'Vacunas y desparasitación al día', 'Presupuestar comida y baños', 'Fondo para imprevistos', 'Evaluar un seguro para mascotas', 'Registrar peso y salud', 'Tiempo de paseo y juego', 'Quién la cuida cuando viajes']],
  ['Crecer', 'Tu evolución', 'Aprender, avanzar y desarrollar nuevas capacidades.', 'todo el año', ['Elegir 1 o 2 habilidades', 'Elegir un curso o certificación', 'Horas fijas de estudio', 'Presupuesto de formación', 'Un libro al mes', 'Actualizar CV y perfil', 'Buscar mentor o comunidad', 'Revisión trimestral']],
];
const GRADS = ['#7E8E9C,#B9B0A4', '#9A8C88,#C2B4A8', '#6F8292,#A9B3B9', '#8F8578,#BDB2A2', '#6E8AA0,#B6B8BF', '#958A90,#BFB3AE', '#8A8F98,#C4B8AC', '#7F8496,#B4AEB4'];
const CATS = ['Comida', 'Transporte', 'Casa', 'Niebla', 'Salud', 'Ocio', 'Compras', 'Otros'];

function freshState() {
  return {
    v: 1,
    onboarded: false,
    settings: { name: '', income: 0, hide: false, celebrate: true, wrapped: true, cover: 6 },
    fixed: [],
    movements: [],
    funds: [{ id: 'emergencia', name: 'Fondo de emergencia', goal: 6000, balance: 0, protected: true }],
    goals: GOALS.map((g, i) => ({ id: 'g' + (i + 1), name: g[0], tag: g[1], result: g[2], date: g[3], actions: g[4].map((t) => ({ t, s: 0, at: null })) })),
    events: [],
    days: [],
    lastWrapped: null,
  };
}

const KEY = 'mi2027.v1';
let S;
try { S = JSON.parse(localStorage.getItem(KEY)) || freshState(); } catch { S = freshState(); }
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); }
  catch { toast('No se pudo guardar. Revisa el espacio del iPhone.'); }
}
// marcar el día de hoy como visitado (racha)
S.framing = S.framing || {};
(function () { const d = isoDay(); if (!S.days.includes(d)) { S.days.push(d); S.days = S.days.slice(-400); save(); } })();

// ---------- fotos (IndexedDB) ----------
const photoURL = {};
const DB = new Promise((res) => {
  if (!('indexedDB' in window)) return res(null);
  const r = indexedDB.open('mi2027-fotos', 1);
  r.onupgradeneeded = () => r.result.createObjectStore('fotos');
  r.onsuccess = () => res(r.result);
  r.onerror = () => res(null);
});
async function idb(mode, fn) {
  const db = await DB; if (!db) return null;
  return new Promise((res, rej) => {
    const tx = db.transaction('fotos', mode); const req = fn(tx.objectStore('fotos'));
    tx.oncomplete = () => res(req && req.result); tx.onerror = () => rej(tx.error);
  });
}
async function loadPhotos() {
  const db = await DB; if (!db) return;
  await new Promise((res) => {
    const tx = db.transaction('fotos', 'readonly'); const st = tx.objectStore('fotos');
    const c = st.openCursor();
    c.onsuccess = () => { const cur = c.result; if (cur) { photoURL[cur.key] = URL.createObjectURL(cur.value); cur.continue(); } };
    tx.oncomplete = res; tx.onerror = res;
  });
}
async function shrink(file, max = 1400) {
  const bmp = await createImageBitmap(file).catch(() => null);
  if (!bmp) return file;
  const k = Math.min(1, max / Math.max(bmp.width, bmp.height));
  const c = document.createElement('canvas');
  c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
  c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
  return new Promise((res) => c.toBlob((b) => res(b || file), 'image/jpeg', 0.85));
}
async function setPhoto(key, file) {
  const blob = await shrink(file);
  await idb('readwrite', (st) => st.put(blob, key));
  if (photoURL[key]) URL.revokeObjectURL(photoURL[key]);
  photoURL[key] = URL.createObjectURL(blob);
}
async function removePhoto(key) {
  await idb('readwrite', (st) => st.delete(key));
  if (photoURL[key]) URL.revokeObjectURL(photoURL[key]);
  delete photoURL[key];
}
function pickPhoto(key, done) {
  const inp = document.createElement('input');
  inp.type = 'file'; inp.accept = 'image/*';
  inp.addEventListener('change', async () => {
    const f = inp.files && inp.files[0]; if (!f) return;
    try { await setPhoto(key, f); delete S.framing[key]; save(); done && done(); framer(key); }
    catch { toast('No se pudo guardar la foto'); }
  });
  inp.click();
}
// Encuadre de cada foto: posición (x, y en %) y zoom
const fr = (k) => { const f = S.framing[k] || { x: 50, y: 50, z: 1 }; return `object-position:${f.x}% ${f.y}%;transform:scale(${f.z});transform-origin:${f.x}% ${f.y}%`; };
// Imagen encuadrada: "completa" muestra toda la foto sobre un fondo difuminado de ella misma
const pic = (k, cls = '') => {
  const f = S.framing[k] || { fit: 'contain' }, u = photoURL[k];
  if (f.fit === 'contain') return `<img class="${cls}" src="${u}" alt="" style="object-fit:cover;filter:blur(24px) brightness(.9);transform:scale(1.15)"><img class="${cls}" src="${u}" alt="" style="object-fit:contain;transform:scale(${f.z || 1})">`;
  return `<img class="${cls}" src="${u}" alt="" style="${fr(k)}">`;
};
const goalBg = (g, i) => photoURL[g.id]
  ? pic(g.id)
  : `<div style="position:absolute;inset:0;background:linear-gradient(170deg,${GRADS[i % 8]})"></div>`;

// ---------- cálculos ----------
const activeFixed = () => S.fixed.filter((f) => f.active).reduce((a, f) => a + Number(f.amount || 0), 0);
const monthMov = (mk = monthKey()) => S.movements.filter((m) => m.date.slice(0, 7) === mk);
const spent = (mk) => monthMov(mk).filter((m) => m.type === 'gasto').reduce((a, m) => a + m.amount, 0);
const saved = (mk) => monthMov(mk).filter((m) => m.type === 'aporte').reduce((a, m) => a + m.amount, 0);
// Disponible = ingreso − fijos activos − gastos del mes − aportes a fondos del mes. Los fondos nunca cuentan como disponible.
const available = () => Number(S.settings.income || 0) - activeFixed() - spent() - saved();
const goalDone = (g) => g.actions.filter((a) => a.s === 2).length;
const totalDone = () => S.goals.reduce((a, g) => a + goalDone(g), 0);
const totalHalf = () => S.goals.reduce((a, g) => a + g.actions.filter((x) => x.s === 1).length, 0);
function streak() {
  const set = new Set(S.days); let n = 0; const d = new Date();
  while (set.has(isoDay(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
function weekStart(d = new Date()) { const x = new Date(d); const k = (x.getDay() + 6) % 7; x.setDate(x.getDate() - k); x.setHours(0, 0, 0, 0); return x; }
function greet() { const h = new Date().getHours(); return h < 12 ? 'Buenos días' : h < 19 ? 'Buenas tardes' : 'Buenas noches'; }

// ---------- interfaz común ----------
const app = $('#app'), nav = $('#nav'), overlay = $('#overlay'), bg = $('#bg');
function toast(msg) {
  const t = document.createElement('div'); t.className = 'toast wb'; t.textContent = msg;
  document.body.appendChild(t); setTimeout(() => t.remove(), 2200);
}
function setBg(k) {
  const url = k && photoURL[k];
  bg.innerHTML = url ? `${pic(k)}<div class="shade"></div>` : '';
}
// Fotos propias por pantalla (portada, metas, agenda…)
const PICS = [['portada', 'Portada de Inicio'], ['p-metas', 'Resumen de metas'], ['p-mandala', 'Mandala'], ['p-dinero', 'Registrar'], ['p-calendario', 'Agenda'], ['p-reportes', 'Reportes'], ['p-ajustes', 'Ajustes'], ['p-semana', 'Mi semana'], ['p-celebra', 'Celebraciones']];
const camBtn = (k) => `<button class="circle gw" data-pic="${k}" aria-label="${photoURL[k] ? 'Cambiar' : 'Poner'} foto de esta pantalla">${ic(I.camera, 20)}</button>`;
const screenPic = (k) => { setBg(k); return photoURL[k] ? '<div aria-hidden="true" style="height:22vh"></div>' : ''; };
const topRow = (k) => `<div class="row" style="justify-content:flex-end">${camBtn(k)}</div>${screenPic(k)}`;
const TABS = [['inicio', 'Inicio', I.home], ['metas', 'Metas', I.goals], ['dinero', 'Registrar', I.plus], ['calendario', 'Agenda', I.cal], ['reportes', 'Reportes', I.chart]];
function drawNav(cur) {
  nav.innerHTML = TABS.map(([k, l, p]) => `<a href="#${k}" ${k === cur ? 'aria-current="page"' : ''}>${ic(p, 20)}<span>${l}</span></a>`).join('');
}
document.body.classList.toggle('blurred', !!S.settings.hide);

// ---------- pantallas ----------
const R = {};

R.inicio = () => {
  const cg = S.goals[S.settings.cover] || S.goals[6];
  const coverKey = photoURL.portada ? 'portada' : cg.id, cover = photoURL[coverKey];
  setBg(coverKey);
  const done = totalDone(), pct = Math.round((done / 64) * 100);
  const name = S.settings.name ? `, ${esc(S.settings.name)}` : '';
  const next = nextActions(3);
  const ws = weekStart(); const weekDone = S.goals.flatMap((g) => g.actions).filter((a) => a.s === 2 && a.at && new Date(a.at) >= ws).length;
  const today = isoDay(); const evs = S.events.filter((e) => e.date >= today).sort((a, b) => a.date.localeCompare(b.date)).slice(0, 2);
  return `
  <div class="row between">
    <span class="pill gw">${ic(I.spark, 14)} Racha de ${streak()} ${streak() === 1 ? 'día' : 'días'}</span>
    <div class="row" style="gap:8px"><button class="circle gw" data-cover-photo aria-label="Cambiar foto de portada">${ic(I.camera, 20)}</button>
    <a class="circle gw btn" href="#ajustes" aria-label="Ajustes">${ic(I.gear, 20)}</a></div>
  </div>
  <div style="margin-top:${cover ? '28vh' : '4vh'}">
    <p class="sub">${greet()}${name}</p>
    <h1>Mi 2027</h1>
  </div>
  <section class="gw card" style="border-radius:32px;padding:20px;gap:12px">
    <div class="row between"><span class="k">Disponible este mes</span>
      <button class="chip" data-act="hide" aria-label="Ocultar o mostrar montos" style="height:34px;padding:0 12px">${ic(I.eye, 16)}</button></div>
    <a href="#dinero/mes" style="color:#fff;text-decoration:none;font-size:44px;font-weight:700;letter-spacing:-.03em">${money(available())}</a>
    ${S.settings.income ? `<div class="small">Ingreso ${money(S.settings.income)} − pagos ${money(activeFixed())} − gastos ${money(spent())} − ahorro ${money(saved())}</div>` : ''}
    <a href="#dinero/mes" class="chip" style="align-self:flex-start;display:inline-flex;align-items:center;gap:6px;text-decoration:none;height:36px">${ic(I.edit, 14)} ${S.settings.income ? 'Editar ingreso y pagos' : 'Agrega tu ingreso para calcularlo'}</a>
    <div class="grid2">
      <div class="gw card"><span class="k">Metas</span><span class="v">${pct}%</span><span class="small">${done} de 64 pasos</span></div>
      <div class="gw card"><span class="k">Esta semana</span><span class="v">${weekDone}</span><span class="small">pasos hechos</span></div>
    </div>
  </section>
  <a class="prio wb btn" href="#dinero" style="height:auto;justify-content:space-between;padding:8px 8px 8px 22px">
    <span style="font-size:16px">Registrar un gasto</span>
    <span class="circle" style="background:#2B3138;color:#fff">${ic(I.plus, 20)}</span></a>
  <div class="row between"><h2>Tus álbumes</h2><a href="#metas" class="small" style="color:#fff">Ver todo ›</a></div>
  <div class="covers">${S.goals.map((g, i) => `<a class="cover" href="#metas/${i + 1}">${goalBg(g, i)}<span class="shade"></span><b>${esc(g.name)}</b><small>${goalDone(g)}/8 pasos</small></a>`).join('')}</div>
  ${next.length ? `<h2>Tus próximos pasos</h2>
  <div class="gw list">${next.map(({ g, gi, ai, a }) => `<div class="li"><button class="dot ${a.s ? 'e' + a.s : ''}" data-cycle="${gi}.${ai}" aria-label="Cambiar estado">${a.s === 2 ? ic(I.check, 14) : ''}</button><div class="grow"><div>${esc(a.t)}</div><div class="small">${esc(g.name)}</div></div></div>`).join('')}</div>` : ''}
  ${evs.length ? `<h2>Próximo en tu agenda</h2><div class="gw list">${evs.map((e) => `<div class="li"><div class="grow">${esc(e.title)}</div><span class="small">${fmtDay(e.date)}</span></div>`).join('')}</div>` : ''}
  <button class="go gw" data-act="wrapped" style="border-radius:999px"><span>Ver mi semana en historias</span><span class="circle wb">${ic(I.arrow, 20)}</span></button>`;
};

function nextActions(n) {
  const out = [];
  S.goals.forEach((g, gi) => g.actions.forEach((a, ai) => { if (a.s === 1) out.push({ g, gi, ai, a }); }));
  S.goals.forEach((g, gi) => { const ai = g.actions.findIndex((a) => a.s === 0); if (ai >= 0) out.push({ g, gi, ai, a: g.actions[ai] }); });
  return out.slice(0, n);
}
const fmtDay = (iso) => { const [y, m, d] = iso.split('-').map(Number); return `${d} ${MESES[m - 1].slice(0, 3)}`; };

// --- Metas: álbumes ---
let metasEdit = false;
R.metas = (arg) => {
  const start = Math.max(0, Math.min(8, Number(arg) || 0));
  const done = totalDone(), half = totalHalf();
  const p1 = (done / 64) * 360, p2 = ((done + half) / 64) * 360;
  const summary = `<section class="slide" data-i="0">
    ${topRow('p-metas')}
    <p class="sub">Tus 8 álbumes</p>
    <h1 class="md">Mi año<br>en metas</h1>
    <div style="display:flex;justify-content:center;margin:10px 0">
      <div style="width:230px;height:230px;border-radius:50%;background:conic-gradient(#fff 0 ${p1}deg, rgba(255,255,255,.55) ${p1}deg ${p2}deg, rgba(255,255,255,.16) ${p2}deg 360deg);display:flex;align-items:center;justify-content:center;border:1px solid rgba(255,255,255,.6)">
        <div class="gw" style="width:150px;height:150px;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;background:rgba(116,131,143,.55)">
          <b style="font-size:40px;letter-spacing:-.03em">${Math.round((done / 64) * 100)}%</b><span class="small">${done} de 64</span></div></div></div>
    <div class="row wrap" style="justify-content:center;gap:16px" class="small"><span class="small">● Hecho ${done}</span><span class="small" style="opacity:.8">● En curso ${half}</span><span class="small" style="opacity:.6">● Por empezar ${64 - done - half}</span></div>
    <div class="gw list">${S.goals.map((g, i) => `<button class="li" data-goto="${i + 1}" style="width:100%;background:none;border:none;border-bottom:1px solid rgba(255,255,255,.28);text-align:left;color:#fff;font:inherit">
      <span class="grow"><span style="display:block">${esc(g.name)}</span><span class="thin" style="display:block;margin-top:6px"><i style="width:${(goalDone(g) / 8) * 100}%"></i></span></span><span class="small">${goalDone(g)}/8</span></button>`).join('')}</div>
    <a class="go wb btn" href="#mandala" style="height:auto"><span>Ver mi mandala</span><span class="circle" style="background:#2B3138;color:#fff">${ic(I.grid, 20)}</span></a>
  </section>`;
  const slides = S.goals.map((g, i) => {
    const d = goalDone(g);
    return `<section class="slide" data-i="${i + 1}">
    <div class="hero" style="position:relative;height:62vh;min-height:420px;margin:0 -22px;overflow:hidden;border-radius:0 0 40px 40px">
      ${goalBg(g, i)}<span class="shade" style="position:absolute;inset:0;background:linear-gradient(rgba(40,48,56,.05) 40%,rgba(40,48,56,.55))"></span>
      <div style="position:absolute;left:22px;right:22px;bottom:22px;display:flex;flex-direction:column;gap:10px">
        <span class="pill gw">${pad(i + 1)} · ${esc(g.tag)}</span>
        <h1 class="md">${esc(g.name)}</h1>
        <p class="sub">${esc(g.result)}</p>
        <div class="row"><span class="small">${d}/8 pasos · ${esc(g.date)}</span></div>
        <div class="thin"><i style="width:${(d / 8) * 100}%"></i></div>
      </div>
    </div>
    <div class="row" style="gap:8px">
      <button class="btn wb" data-photo="${i}" style="flex:1">${ic(I.camera, 18)} ${photoURL[g.id] ? 'Cambiar foto' : 'Poner mi foto'}</button>
      ${photoURL[g.id] ? `<button class="circle gw" data-frame="${g.id}" aria-label="Ajustar foto">${ic(I.crop, 20)}</button>` : ''}
      <a class="circle gw btn" href="#mandala/${i + 1}" aria-label="Ver mandala">${ic(I.grid, 20)}</a>
      <button class="circle gw" data-act="edit" aria-label="Editar pasos">${ic(metasEdit ? I.check : I.edit, 20)}</button>
    </div>
    ${metasEdit ? editGoal(g, i) : `<div style="display:flex;flex-direction:column;gap:8px">${g.actions.map((a, ai) => `
      <div class="step gw" style="padding:6px 8px 6px 6px;gap:6px;align-items:flex-start">
        <button data-cycle="${i}.${ai}" style="flex:1;display:flex;gap:12px;align-items:flex-start;background:none;border:none;color:#fff;font:inherit;text-align:left;padding:6px 4px 6px 8px">
          <span class="dot ${a.s ? 'e' + a.s : ''}">${a.s === 2 ? ic(I.check, 14) : ''}</span>
          <span style="flex:1;min-width:0"><span style="display:block">${esc(a.t)}</span>${a.d ? `<span class="small" style="display:block;margin-top:4px;white-space:pre-line;opacity:.9">${esc(a.d)}</span>` : ''}<span class="small" style="display:block;margin-top:4px;opacity:.75">${['Por empezar', 'En curso', 'Hecho'][a.s]}</span></span>
        </button>
        <button class="circle" data-note="${i}.${ai}" aria-label="${a.d ? 'Editar descripción' : 'Agregar descripción'}" style="width:38px;height:38px;background:${a.d ? 'rgba(255,255,255,.25)' : 'none'};border:1px solid rgba(255,255,255,.5)">${ic(I.edit, 16)}</button>
      </div>`).join('')}</div>
      <p class="small" style="text-align:center">Toca un paso para cambiarlo: por empezar → en curso → hecho. El lápiz agrega una descripción.</p>`}
  </section>`;
  }).join('');
  setTimeout(() => {
    const sc = $('.albums'); if (!sc) return;
    sc.scrollLeft = start * sc.clientWidth;
    const upd = () => { const i = Math.round(sc.scrollLeft / sc.clientWidth); $$('.stories i').forEach((el, k) => el.classList.toggle('on', k === i)); history.replaceState(null, '', i ? `#metas/${i}` : '#metas'); };
    sc.addEventListener('scroll', () => { clearTimeout(sc._t); sc._t = setTimeout(upd, 80); });
    upd();
  });
  return `<div class="stories" style="position:sticky;top:calc(var(--safe-top) + 8px);z-index:5">${Array.from({ length: 9 }, () => '<i></i>').join('')}</div>
    <div class="albums">${summary}${slides}</div>`;
};
function editGoal(g, i) {
  return `<div class="gw card" style="gap:12px;border-radius:28px">
    <label class="field">Nombre<input data-edit="${i}.name" value="${esc(g.name)}" maxlength="40"></label>
    <label class="field">Frase<input data-edit="${i}.tag" value="${esc(g.tag)}" maxlength="40"></label>
    <label class="field">Resultado<input data-edit="${i}.result" value="${esc(g.result)}" maxlength="90"></label>
    <label class="field">Fecha<input data-edit="${i}.date" value="${esc(g.date)}" maxlength="20"></label>
    ${g.actions.map((a, ai) => `<label class="field">Paso ${ai + 1}<input data-edit="${i}.a${ai}" value="${esc(a.t)}" maxlength="70"></label>`).join('')}
    ${photoURL[g.id] ? `<button class="btn gw" data-rmphoto="${i}">${ic(I.trash, 18)} Quitar foto</button>` : ''}
  </div>`;
}

// --- Mandala ---
R.mandala = (arg) => {
  const sp = screenPic('p-mandala');
  const sel = Math.max(0, Math.min(8, Number(arg) || 0));
  const tile = (i) => { const g = S.goals[i]; return `<a class="tile ${sel === i + 1 ? 'sel' : ''}" href="#mandala/${i + 1}" aria-label="${esc(g.name)}">${goalBg(g, i)}<span class="shade"></span><small>${goalDone(g)}/8</small><b>${esc(g.name)}</b></a>`; };
  const center = `<div class="hub wb"><b style="font-size:18px">Mi 2027</b><span class="small" style="color:#5A626B">${totalDone()} de 64</span></div>`;
  const cells = [0, 1, 2, 3].map(tile).concat(center, [4, 5, 6, 7].map(tile));
  let detail = '<div class="gw empty">Toca una meta para abrir su propio mandala de 8 pasos.</div>';
  if (sel) {
    const gi = sel - 1, g = S.goals[gi];
    const c = (ai) => { const a = g.actions[ai]; return `<button class="cell ${a.s ? 'e' + a.s : ''}" data-cycle="${gi}.${ai}"><span class="n">${pad(ai + 1)}${a.d ? ' ·' : ''}</span>${esc(a.t)}</button>`; };
    const hub = `<div class="hub gw" style="border-radius:22px;aspect-ratio:1/1;padding:6px;text-align:center"><b style="font-size:13px;line-height:1.15">${esc(g.name)}</b><span class="small">${goalDone(g)}/8</span></div>`;
    detail = `<section class="gw card" style="border-radius:32px;gap:12px;padding:16px">
      <div class="row between"><h2>${esc(g.name)}</h2><a class="small" href="#metas/${sel}" style="color:#fff">Abrir álbum ›</a></div>
      <div class="grid3">${[0, 1, 2, 3].map(c).join('')}${hub}${[4, 5, 6, 7].map(c).join('')}</div>
      <p class="small" style="text-align:center">Toca para cambiar: vacío por empezar, gris en curso, blanco hecho</p></section>`;
  }
  return `<div class="row between"><a class="circle gw btn" href="#metas" aria-label="Volver">${ic(I.back, 20)}</a><span style="font-weight:600">Mi mandala</span>${camBtn('p-mandala')}</div>${sp}
  <h1 class="md">8 metas,<br>64 pasos</h1>
  <div class="grid3">${cells.join('')}</div>${detail}`;
};

// --- Dinero (registro rápido) ---
let entry = { amount: '', type: 'gasto', cat: 'Comida', fund: 'emergencia', note: '' };
R.dinero = (arg) => {
  if (arg === 'mes' && render.last !== 'dinero') setTimeout(() => { const el = $('#mes'); if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 20, behavior: 'smooth' }); }, 60);
  const list = monthMov().slice().sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
  const shown = entry.amount ? entry.amount : '0';
  return `${topRow('p-dinero')}<div class="row between"><h1 class="md">Registrar</h1>
    <div class="row gw" style="border-radius:999px;padding:4px;gap:4px">
      <button class="chip ${entry.type === 'gasto' ? 'on' : ''}" data-type="gasto" style="border:none">Gasto</button>
      <button class="chip ${entry.type === 'aporte' ? 'on' : ''}" data-type="aporte" style="border:none">A un fondo</button></div></div>
  <div class="amount" aria-live="polite">$${esc(shown)}</div>
  <div class="covers" style="padding-bottom:2px">${entry.type === 'gasto'
    ? CATS.map((c) => `<button class="chip ${entry.cat === c ? 'on' : ''}" data-cat="${c}" style="flex:none">${c}</button>`).join('')
    : S.funds.map((f) => `<button class="chip ${entry.fund === f.id ? 'on' : ''}" data-fund="${esc(f.id)}" style="flex:none">${esc(f.name)}</button>`).join('')}</div>
  <label class="field"><input id="note" placeholder="Nota (opcional)" value="${esc(entry.note)}" maxlength="60" style="font-size:16px;height:48px"></label>
  <div class="keys">${['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', 'del'].map((k) => `<button class="gw" data-key="${k}" aria-label="${k === 'del' ? 'Borrar' : k}">${k === 'del' ? ic(I.del, 22) : k}</button>`).join('')}</div>
  <button class="go wb" data-act="saveEntry" style="border:none"><span>Guardar ${entry.type === 'gasto' ? 'gasto' : 'aporte'}</span><span class="circle" style="background:#2B3138;color:#fff">${ic(I.check, 20)}</span></button>

  <div class="row between" style="margin-top:8px"><h2>Este mes</h2><span class="small">Gastado ${money(spent())} · a fondos ${money(saved())}</span></div>
  ${list.length ? `<div class="gw list">${list.slice(0, 40).map((m) => `<div class="li"><div class="grow"><div>${esc(m.type === 'gasto' ? m.cat : 'Aporte · ' + (S.funds.find((f) => f.id === m.fund)?.name || 'Fondo'))}</div><div class="small">${fmtDay(m.date)}${m.note ? ' · ' + esc(m.note) : ''}</div></div><b>${money(m.amount)}</b><button class="circle" style="width:34px;height:34px;background:none;border:none" data-delmov="${m.id}" aria-label="Borrar registro">${ic(I.trash, 16)}</button></div>`).join('')}</div>` : '<div class="gw empty">Aún no hay registros este mes.</div>'}

  <h2 id="mes">Tu mes</h2>
  <div class="gw card" style="gap:10px">
    <span class="small">Tu disponible se calcula solo. Para cambiarlo, edita tu ingreso o tus pagos:</span>
    <div class="row between"><span>Ingreso del mes</span><b>${money(S.settings.income)}</b></div>
    <div class="row between"><span>− Pagos fijos y deudas</span><b>${money(activeFixed())}</b></div>
    <div class="row between"><span>− Gastos registrados</span><b>${money(spent())}</b></div>
    <div class="row between"><span>− Ahorro (a fondos)</span><b>${money(saved())}</b></div>
    <div style="height:1px;background:rgba(255,255,255,.4)"></div>
    <div class="row between"><b>Disponible</b><b style="font-size:22px">${money(available())}</b></div>
  </div>
  <div class="gw card" style="gap:12px">
    <label class="field">Cuánto ganas al mes (neto)<input inputmode="decimal" data-income value="${S.settings.income || ''}" placeholder="0"></label>
    <span class="small">Escribe el número nuevo y toca fuera del campo para guardarlo.</span>
  </div>
  <div class="row between"><h2>Pagos fijos y deudas</h2><span class="small">${money(activeFixed())}/mes</span></div>
  <p class="small" style="margin-top:-12px">Alquiler, servicios, cuota de la tarjeta o de un préstamo… Toca un pago para cambiar su monto; el interruptor lo pausa sin borrarlo.</p>
  <div class="gw list">${S.fixed.map((f) => `<div class="li"><button class="switch" role="switch" aria-checked="${f.active}" data-togfix="${f.id}" aria-label="Activo"><i></i></button><button class="grow" data-editfix="${f.id}" style="background:none;border:none;color:#fff;text-align:left;font:inherit;padding:0"><div>${esc(f.name)}</div><div class="small">${f.day ? 'Día ' + f.day : 'Sin día'} · toca para editar</div></button><b>${money(f.amount)}</b><button class="circle" style="width:34px;height:34px;background:none;border:none" data-delfix="${f.id}" aria-label="Borrar fijo">${ic(I.trash, 16)}</button></div>`).join('') || '<div class="li small">Aún no tienes pagos. Agrégalos abajo.</div>'}</div>
  <div class="gw card" style="gap:10px">
    <div class="grid2"><label class="field">Nombre<input id="fxName" maxlength="40" placeholder="Ej. Tarjeta" style="font-size:16px"></label><label class="field">Monto<input id="fxAmt" inputmode="decimal" style="font-size:16px"></label></div>
    <label class="field">Día de pago (opcional)<input id="fxDay" inputmode="numeric" maxlength="2" style="font-size:16px"></label>
    <button class="btn wb" data-act="addFixed">${ic(I.plus, 18)} Agregar pago</button>
  </div>
  <h2>Fondos de ahorro</h2>
  <p class="small" style="margin-top:-12px">"A un fondo" (arriba) es tu ahorro: sale de tu disponible y se suma aquí. El fondo de emergencia nunca cuenta como disponible.</p>
  <div class="gw list">${S.funds.map((f) => `<div class="li" style="flex-wrap:wrap"><div class="grow"><div>${esc(f.name)}${f.protected ? ' · protegido' : ''}</div><div class="small">${money(f.balance)} de ${money(f.goal)}</div></div>
    <button class="chip" data-setfund="${esc(f.id)}" style="height:34px">Ajustar saldo</button>
    <div class="thin" style="width:100%"><i style="width:${Math.min(100, (f.balance / (f.goal || 1)) * 100)}%"></i></div></div>`).join('')}</div>
  <div class="gw card" style="gap:10px">
    <div class="grid2"><label class="field">Nuevo fondo<input id="fdName" maxlength="40" style="font-size:16px"></label><label class="field">Meta<input id="fdGoal" inputmode="decimal" style="font-size:16px"></label></div>
    <button class="btn gw" data-act="addFund">${ic(I.plus, 18)} Crear fondo</button>
  </div>`;
};

// --- Calendario ---
let calM = null, calSel = isoDay();
R.calendario = () => {
  if (!calM) { const t = new Date(); calM = new Date(t.getFullYear(), t.getMonth(), 1); }
  const y = calM.getFullYear(), m = calM.getMonth();
  const first = (new Date(y, m, 1).getDay() + 6) % 7, days = new Date(y, m + 1, 0).getDate();
  const mk = `${y}-${pad(m + 1)}`;
  const evDays = new Set(S.events.filter((e) => e.date.startsWith(mk)).map((e) => Number(e.date.slice(8))));
  const fixDays = new Set(S.fixed.filter((f) => f.active && f.day).map((f) => Number(f.day)));
  let cells = '';
  for (let k = 0; k < 42; k++) {
    const n = k - first + 1;
    if (n < 1 || n > days) { cells += '<span></span>'; continue; }
    const iso = `${mk}-${pad(n)}`, on = iso === calSel, today = iso === isoDay();
    cells += `<button data-day="${iso}" style="height:44px;border-radius:999px;border:${today ? '1.5px solid #fff' : 'none'};background:${on ? '#fff' : fixDays.has(n) ? 'rgba(233,203,190,.55)' : 'transparent'};color:${on ? '#2B3138' : '#fff'};font:inherit;font-size:15px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px">${n}<span style="display:flex;gap:2px;height:5px">${evDays.has(n) ? `<i style="width:5px;height:5px;border-radius:50%;background:${on ? '#2B3138' : '#fff'}"></i>` : ''}${fixDays.has(n) ? `<i style="width:5px;height:5px;border-radius:50%;background:#B9806C"></i>` : ''}</span></button>`;
  }
  const dayEv = S.events.filter((e) => e.date === calSel);
  const dayFix = S.fixed.filter((f) => f.active && Number(f.day) === Number(calSel.slice(8)) && calSel.startsWith(mk));
  return `${topRow('p-calendario')}<div class="row between"><h1 class="md" style="text-transform:capitalize">${MESES[m]}</h1>
    <div class="row"><button class="circle gw" data-mon="-1" aria-label="Mes anterior">${ic(I.back, 20)}</button><button class="circle gw" data-mon="1" aria-label="Mes siguiente">${ic(I.next, 20)}</button></div></div>
  <p class="sub" style="margin-top:-14px">${y}</p>
  <section class="gw card" style="border-radius:32px;padding:14px">
    <div style="display:grid;grid-template-columns:repeat(7,1fr);text-align:center;font-size:12px;margin-bottom:6px">${DIAS.map((d) => `<span>${d}</span>`).join('')}</div>
    <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:2px">${cells}</div>
    <div class="row small" style="justify-content:center;gap:16px;margin-top:8px"><span>● Evento</span><span style="display:inline-flex;align-items:center;gap:6px"><i style="width:14px;height:14px;border-radius:50%;background:rgba(233,203,190,.75);display:inline-block"></i>Día de pago</span></div>
  </section>
  <h2>${fmtDay(calSel)}</h2>
  <div class="gw list">${dayFix.map((f) => `<div class="li"><span style="flex:none;padding:4px 10px;border-radius:999px;background:#E9CBBE;color:#2B3138;font-size:11px;font-weight:600">PAGO</span><div class="grow">${esc(f.name)}</div><b>${money(f.amount)}</b></div>`).join('')}
    ${dayEv.map((e) => `<div class="li"><div class="grow">${esc(e.title)}</div><button class="circle" style="width:34px;height:34px;background:none;border:none" data-delev="${e.id}" aria-label="Borrar evento">${ic(I.trash, 16)}</button></div>`).join('')}
    ${dayEv.length + dayFix.length === 0 ? '<div class="li small">Nada este día.</div>' : ''}</div>
  <div class="gw card" style="gap:10px"><label class="field">Agregar a este día<input id="evTitle" maxlength="60" placeholder="Ej. Cita dental, vacuna de Niebla" style="font-size:16px"></label>
    <button class="btn wb" data-act="addEvent">${ic(I.plus, 18)} Agregar</button></div>`;
};

// --- Reportes ---
R.reportes = () => {
  const mk = monthKey();
  const byCat = {}; monthMov(mk).filter((m) => m.type === 'gasto').forEach((m) => { byCat[m.cat] = (byCat[m.cat] || 0) + m.amount; });
  const cats = Object.entries(byCat).sort((a, b) => b[1] - a[1]); const maxC = cats[0] ? cats[0][1] : 1;
  const months = []; const d = new Date(); d.setDate(1);
  for (let k = 5; k >= 0; k--) { const x = new Date(d.getFullYear(), d.getMonth() - k, 1); months.push([MESES[x.getMonth()].slice(0, 3), spent(monthKey(x))]); }
  const maxM = Math.max(1, ...months.map((x) => x[1]));
  return `${topRow('p-reportes')}<h1 class="md">Reportes</h1>
  <p class="sub" style="margin-top:-12px;text-transform:capitalize">${MESES[new Date().getMonth()]} ${new Date().getFullYear()}</p>
  <div class="grid2">
    <div class="gw card"><span class="k">Gastado</span><span class="v">${money(spent())}</span></div>
    <div class="gw card"><span class="k">A fondos</span><span class="v">${money(saved())}</span></div>
    <div class="gw card"><span class="k">Disponible</span><span class="v">${money(available())}</span></div>
    <div class="gw card"><span class="k">Pasos hechos</span><span class="v">${totalDone()}/64</span></div>
  </div>
  <h2>En qué se fue</h2>
  <div class="gw card" style="gap:12px">${cats.length ? cats.map(([c, v]) => `<div><div class="row between small"><span>${esc(c)}</span>${money(v)}</div><div class="thin" style="margin-top:6px"><i style="width:${(v / maxC) * 100}%"></i></div></div>`).join('') : '<span class="small">Sin gastos este mes todavía.</span>'}</div>
  <h2>Últimos 6 meses</h2>
  <div class="gw card"><div style="display:flex;align-items:flex-end;gap:10px;height:140px">${months.map(([l, v]) => `<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:6px;height:100%;justify-content:flex-end"><div style="width:100%;border-radius:12px;background:rgba(255,255,255,.7);height:${Math.max(3, (v / maxM) * 110)}px"></div><span class="small">${l}</span></div>`).join('')}</div></div>
  <h2>Fondos</h2>
  <div class="gw card" style="gap:12px">${S.funds.map((f) => `<div><div class="row between small"><span>${esc(f.name)}</span><span>${money(f.balance)} / ${money(f.goal)}</span></div><div class="thin" style="margin-top:6px"><i style="width:${Math.min(100, (f.balance / (f.goal || 1)) * 100)}%"></i></div></div>`).join('')}</div>
  <h2>Metas</h2>
  <div class="gw card" style="gap:12px">${S.goals.map((g) => `<div><div class="row between small"><span>${esc(g.name)}</span><span>${goalDone(g)}/8</span></div><div class="thin" style="margin-top:6px"><i style="width:${(goalDone(g) / 8) * 100}%"></i></div></div>`).join('')}</div>
  <div class="grid2"><button class="btn wb" data-act="csv">Exportar Excel (CSV)</button><button class="btn gw" data-act="wrapped">Mi semana</button></div>`;
};

// --- Ajustes ---
R.ajustes = () => {
  const sp = screenPic('p-ajustes');
  const sw = (k, label, sub) => `<div class="li"><div class="grow"><div>${label}</div>${sub ? `<div class="small">${sub}</div>` : ''}</div><button class="switch" role="switch" aria-checked="${!!S.settings[k]}" data-set="${k}" aria-label="${label}"><i></i></button></div>`;
  return `<div class="row between"><a class="circle gw btn" href="#inicio" aria-label="Volver">${ic(I.back, 20)}</a><span style="font-weight:600">Ajustes</span>${camBtn('p-ajustes')}</div>${sp}
  <h1 class="md">Tu app,<br>a tu manera</h1>
  <div class="gw card" style="gap:12px"><label class="field">Tu nombre<input data-name value="${esc(S.settings.name)}" maxlength="30" style="font-size:16px"></label>
    <label class="field">Si no hay foto de portada, usar la de
      <select data-cover style="height:52px;border-radius:999px;border:1px solid rgba(255,255,255,.7);background:rgba(255,255,255,.16);color:#fff;font:inherit;padding:0 18px">${S.goals.map((g, i) => `<option value="${i}" ${S.settings.cover === i ? 'selected' : ''} style="color:#2B3138">${esc(g.name)}</option>`).join('')}</select></label></div>
  <p class="sec-title">Tus fotos</p>
  <div class="gw list">${PICS.map(([k, l]) => `<div class="li">${photoURL[k] ? `<img src="${photoURL[k]}" alt="" style="width:44px;height:44px;border-radius:14px;object-fit:cover;flex:none">` : `<span style="width:44px;height:44px;border-radius:14px;border:1px dashed rgba(255,255,255,.7);flex:none"></span>`}<div class="grow">${l}</div>
    ${photoURL[k] ? `<button class="chip" data-frame="${k}" style="height:34px">Ajustar</button>` : ''}<button class="chip" data-pic="${k}" style="height:34px">${photoURL[k] ? 'Cambiar' : 'Poner'}</button>${photoURL[k] ? `<button class="circle" style="width:34px;height:34px;background:none;border:none" data-rmpic="${k}" aria-label="Quitar foto de ${l}">${ic(I.trash, 16)}</button>` : ''}</div>`).join('')}</div>
  <p class="small">Las fotos de los 8 álbumes se ponen dentro de cada álbum, en Metas.</p>
  <p class="sec-title">Seguridad</p>
  <div class="gw list"><div class="li"><div class="grow"><div>Bloqueo con Face ID</div><div class="small">${S.lock && S.lock.on ? (S.lock.cred ? 'Activo: Face ID y tu código' : 'Activo con tu código') : 'Pide Face ID o un código al abrir'}</div></div><button class="switch" role="switch" aria-checked="${!!(S.lock && S.lock.on)}" data-act="lockToggle" aria-label="Bloqueo con Face ID"><i></i></button></div>
  ${S.lock && S.lock.on ? `<div class="li"><div class="grow">Cambiar código</div><button class="chip" data-act="lockPin" style="height:34px">Cambiar</button></div>${S.lock.cred ? '' : '<div class="li"><div class="grow small">Face ID no quedó activado</div><button class="chip" data-act="lockFace" style="height:34px">Intentar</button></div>'}` : ''}</div>
  <p class="sec-title">Privacidad y motivación</p>
  <div class="gw list">${sw('hide', 'Ocultar montos', 'Difumina las cifras hasta que tocas el ojo')}${sw('celebrate', 'Celebraciones', 'Una pantalla al completar un paso')}${sw('wrapped', 'Mi semana automática', 'Tus historias cada lunes al abrir')}</div>
  <p class="sec-title">Abrir más rápido</p>
  <div class="gw card" style="gap:8px;font-size:14px;line-height:1.45">
    <b>Ícono en la pantalla de inicio</b><span>En Safari toca Compartir y luego "Agregar a pantalla de inicio".</span>
    <b style="margin-top:6px">Tocar dos veces la parte de atrás</b><span>Crea un atajo en la app Atajos que abra esta página. Luego ve a Ajustes › Accesibilidad › Tocar › Toque atrás y elige ese atajo. También puedes asignarlo al botón de Acción.</span>
  </div>
  <p class="sec-title">Tus datos</p>
  <div class="gw card" style="gap:10px">
    <span class="small">Todo se guarda solo en este iPhone. Haz un respaldo de vez en cuando y guárdalo en Archivos o iCloud.</span>
    <button class="btn wb" data-act="backup">Descargar respaldo</button>
    <button class="btn gw" data-act="restore">Restaurar un respaldo</button>
    <button class="btn gw" data-act="csv">Exportar movimientos (CSV)</button>
    <button class="btn gw" data-act="welcome">Ver la bienvenida otra vez</button>
    <button class="btn gw" data-act="reset" style="border-color:rgba(255,255,255,.9)">${ic(I.trash, 18)} Borrar todo</button>
  </div>
  <p class="small" style="text-align:center">Mi 2027 · versión 1.0 · versión 1.1 · el respaldo incluye tus fotos</p>`;
};

// ---------- bloqueo (Face ID con passkey + código) ----------
const b64 = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf)));
const unb64 = (str) => Uint8Array.from(atob(str), (c) => c.charCodeAt(0));
async function hashPin(pin, salt) {
  const data = new TextEncoder().encode(salt + ':' + pin);
  return b64(await crypto.subtle.digest('SHA-256', data));
}
async function askPin(first) {
  const a = prompt(first ? 'Crea un código de 4 a 6 números (por si Face ID falla)' : 'Nuevo código de 4 a 6 números');
  if (a === null) return null;
  if (!/^\d{4,6}$/.test(a)) { toast('El código debe tener de 4 a 6 números'); return null; }
  const b = prompt('Repite el código'); if (b !== a) { toast('Los códigos no coinciden'); return null; }
  return a;
}
async function setupFace() {
  if (!window.PublicKeyCredential || !navigator.credentials) return false;
  try {
    const cred = await navigator.credentials.create({ publicKey: {
      challenge: crypto.getRandomValues(new Uint8Array(32)),
      rp: { name: 'Mi 2027' },
      user: { id: crypto.getRandomValues(new Uint8Array(16)), name: 'mi2027', displayName: 'Mi 2027' },
      pubKeyCredParams: [{ type: 'public-key', alg: -7 }, { type: 'public-key', alg: -257 }],
      authenticatorSelection: { authenticatorAttachment: 'platform', userVerification: 'required', residentKey: 'preferred' },
      timeout: 60000,
    } });
    S.lock.cred = b64(cred.rawId); save(); return true;
  } catch { return false; }
}
async function faceUnlock() {
  if (!S.lock.cred) return false;
  try {
    await navigator.credentials.get({ publicKey: {
      challenge: crypto.getRandomValues(new Uint8Array(32)),
      allowCredentials: [{ type: 'public-key', id: unb64(S.lock.cred) }],
      userVerification: 'required', timeout: 60000,
    } });
    return true;
  } catch { return false; }
}
let pinEntry = '';
function showLock() {
  if (!(S.lock && S.lock.on)) return;
  let el = $('#lock');
  if (!el) { el = document.createElement('div'); el.id = 'lock'; document.body.appendChild(el); }
  pinEntry = '';
  const dots = () => Array.from({ length: S.lock.len || 6 }, (_, k) => `<i style="width:12px;height:12px;border-radius:50%;border:1.5px solid #fff;background:${k < pinEntry.length ? '#fff' : 'transparent'}"></i>`).join('');
  el.innerHTML = `${photoURL.portada ? pic('portada', 'bgimg') : ''}<span class="shade"></span><div class="content">
    <h1>Mi 2027</h1><p class="sub">Desbloquea para entrar</p>
    ${S.lock.cred ? `<button class="go wb" data-act="unlockFace" style="border:none"><span>Usar Face ID</span><span class="circle" style="background:#2B3138;color:#fff">${ic(I.eye, 20)}</span></button>` : ''}
    <p class="small" style="text-align:center">o escribe tu código</p>
    <div id="pinDots" class="row" style="justify-content:center;gap:12px">${dots()}</div>
    <div class="keys">${['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'del'].map((k) => k ? `<button class="gw" data-pin="${k}" aria-label="${k === 'del' ? 'Borrar' : k}">${k === 'del' ? ic(I.del, 22) : k}</button>` : '<span></span>').join('')}</div>
  </div>`;
  el.hidden = false; document.documentElement.style.overflow = 'hidden';
  showLock.dots = () => { $('#pinDots').innerHTML = dots(); };
}
function unlock() { const el = $('#lock'); if (el) { el.hidden = true; el.innerHTML = ''; } document.documentElement.style.overflow = ''; }
let hiddenAt = 0;
document.addEventListener('visibilitychange', () => {
  if (document.hidden) hiddenAt = Date.now();
  else if (S.lock && S.lock.on && hiddenAt && Date.now() - hiddenAt > 60000) showLock();
});

// ---------- descripción de un paso ----------
function noteEditor(gi, ai) {
  const g = S.goals[gi], a = g.actions[ai];
  showOverlay(`<div class="content" style="justify-content:flex-start;gap:14px">
    <div class="row between"><span class="pill gw">${esc(g.name)} · paso ${ai + 1}</span><button class="circle gw" data-close aria-label="Cerrar">${ic(I.close, 20)}</button></div>
    <label class="field">Paso<input id="ntT" value="${esc(a.t)}" maxlength="70" style="font-size:17px"></label>
    <label class="field">Descripción<textarea id="ntD" rows="8" maxlength="1000" placeholder="Detalles, ideas, datos, a quién llamar, cuánto cuesta…" style="border-radius:26px;border:1px solid rgba(255,255,255,.7);background:rgba(255,255,255,.16);color:#fff;font:inherit;font-size:16px;line-height:1.45;padding:16px 18px;resize:vertical">${esc(a.d || '')}</textarea></label>
    <button class="go wb" data-act="saveNote" data-g="${gi}" data-a="${ai}" style="border:none"><span>Guardar</span><span class="circle" style="background:#2B3138;color:#fff">${ic(I.check, 20)}</span></button>
  </div>`);
  setTimeout(() => $('#ntD')?.focus(), 50);
}

// ---------- encuadre de fotos ----------
function framer(key) {
  const f0 = Object.assign({ x: 50, y: 50, z: 1, fit: 'contain' }, S.framing[key]);
  const isGoal = S.goals.some((g) => g.id === key);
  showOverlay(`<div class="content" style="justify-content:flex-start;gap:16px">
    <div class="row between"><h2>Ajusta tu foto</h2><button class="circle gw" data-close aria-label="Cerrar">${ic(I.close, 20)}</button></div>
    <div class="row gw" style="border-radius:999px;padding:4px;gap:4px;align-self:flex-start">
      <button class="chip ${f0.fit === 'cover' ? 'on' : ''}" data-fit="cover" style="border:none">Llenar</button>
      <button class="chip ${f0.fit === 'contain' ? 'on' : ''}" data-fit="contain" style="border:none">Foto completa</button></div>
    <p class="small" id="frmHelp"></p>
    <div id="frm" style="position:relative;width:100%;${isGoal ? 'aspect-ratio:3/4;max-height:46vh;align-self:center' : 'height:46vh'};border-radius:32px;overflow:hidden;border:1px solid rgba(255,255,255,.7);touch-action:none;cursor:grab">
      <img id="frmBack" src="${photoURL[key]}" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:blur(24px) brightness(.9);transform:scale(1.15);pointer-events:none">
      <img id="frmImg" src="${photoURL[key]}" alt="" draggable="false" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none"></div>
    <label class="row" style="gap:12px"><span class="small">Zoom</span><input id="frmZ" type="range" min="1" max="3" step="0.05" value="${f0.z}" style="flex:1;accent-color:#fff"></label>
    <div class="grid2"><button class="btn gw" data-act="frmReset">Restablecer</button><button class="btn wb" data-act="frmSave" style="border:none">Listo</button></div>
  </div>`);
  const box = $('#frm'), img = $('#frmImg'), back = $('#frmBack'), z = $('#frmZ'); const f = { ...f0 };
  const paint = () => {
    const c = f.fit === 'contain';
    img.style.objectFit = c ? 'contain' : 'cover'; back.style.display = c ? '' : 'none';
    img.style.objectPosition = c ? '50% 50%' : `${f.x}% ${f.y}%`; img.style.transformOrigin = c ? '50% 50%' : `${f.x}% ${f.y}%`; img.style.transform = `scale(${f.z})`;
    $('#frmHelp').textContent = c ? 'Se ve la foto entera; los bordes se rellenan con la misma foto difuminada.' : 'La foto llena el espacio. Arrástrala para elegir qué parte se ve.';
    $$('[data-fit]').forEach((b) => b.classList.toggle('on', b.dataset.fit === f.fit));
  };
  paint();
  let last = null;
  box.addEventListener('pointerdown', (e) => { last = [e.clientX, e.clientY]; box.setPointerCapture(e.pointerId); });
  box.addEventListener('pointermove', (e) => {
    if (!last) return; const r = box.getBoundingClientRect();
    f.x = Math.max(0, Math.min(100, f.x - ((e.clientX - last[0]) / r.width) * 100 * 1.6 / f.z));
    f.y = Math.max(0, Math.min(100, f.y - ((e.clientY - last[1]) / r.height) * 100 * 1.6 / f.z));
    last = [e.clientX, e.clientY]; paint();
  });
  const end = () => { last = null; }; box.addEventListener('pointerup', end); box.addEventListener('pointercancel', end);
  z.addEventListener('input', () => { f.z = Number(z.value); paint(); });
  framer.cur = { key, f, paint, reset: () => { f.x = 50; f.y = 50; f.z = 1; z.value = 1; paint(); } };
}

// ---------- overlays ----------
function closeOverlay() { overlay.hidden = true; overlay.innerHTML = ''; }
function showOverlay(html) { overlay.innerHTML = html; overlay.hidden = false; }

let wStep = 0;
function welcome() {
  const steps = [
    () => `<p class="sub">Bienvenida</p><h1>Mi 2027</h1><p class="sub">Tu año en un solo lugar: tu dinero, tus 8 metas y tus pequeños pasos. Ligera, privada y hecha para que te den ganas de entrar.</p>`,
    () => `<p class="sub">01 · Cómo te llamo</p><h1 class="md">Hola, ¿cómo te digo?</h1><label class="field"><input id="wName" value="${esc(S.settings.name)}" maxlength="30" placeholder="Tu nombre"></label>`,
    () => `<p class="sub">02 · Tu mes base</p><h1 class="md">¿Cuánto entra al mes?</h1><p class="sub">Tu ingreso neto. Con esto calculo cuánto tienes disponible. Puedes cambiarlo cuando quieras.</p><label class="field"><input id="wInc" inputmode="decimal" value="${S.settings.income || ''}" placeholder="$0"></label>`,
    () => `<p class="sub">03 · Tus álbumes</p><h1 class="md">8 metas, 64 pasos</h1><p class="sub">Cada meta es un álbum. Ponle tu propia foto y marca cada paso: por empezar, en curso, hecho.</p>`,
    () => `<p class="sub">04 · Siempre a mano</p><h1 class="md">Agrégala a tu inicio</h1><p class="sub">En Safari toca Compartir › Agregar a pantalla de inicio. Tus datos se quedan solo en tu iPhone; descarga un respaldo desde Ajustes.</p>`,
  ];
  const last = wStep === steps.length - 1;
  showOverlay(`${photoURL.portada ? `${pic('portada', 'bgimg')}<span class="shade"></span>` : ''}<div class="content">
    <div class="stories" style="position:absolute;top:0;left:0;right:0">${steps.map((_, k) => `<i class="${k <= wStep ? 'on' : ''}"></i>`).join('')}</div>
    ${steps[wStep]()}
    <button class="go wb" data-w="next" style="border:none;margin-top:10px"><span>${last ? 'Empezar' : 'Siguiente'}</span><span class="circle" style="background:#2B3138;color:#fff">${ic(I.arrow, 20)}</span></button>
    ${wStep > 0 && !last ? '<button class="btn" data-w="skip" style="background:none;border:none;color:#fff;align-self:center">Saltar</button>' : ''}
  </div>`);
}

function celebrate(g, gi, a) {
  if (!S.settings.celebrate) return;
  const full = goalDone(g) === 8;
  const ck = photoURL[g.id] ? g.id : 'p-celebra', cbg = photoURL[ck];
  showOverlay(`${cbg ? `${pic(ck, 'bgimg')}` : `<div class="bgimg" style="position:absolute;inset:0;background:linear-gradient(170deg,${GRADS[gi]})"></div>`}<span class="shade"></span>
  <div class="content">
    <span class="pill gw">${ic(I.spark, 14)} ${full ? 'Álbum completo' : 'Paso hecho'}</span>
    <h1>${full ? '¡Lo lograste!' : '¡Bien hecho!'}</h1>
    <p class="sub">${full ? `Completaste los 8 pasos de ${esc(g.name)}.` : `“${esc(a.t)}” ya es parte de tu 2027.`}</p>
    <div class="grid2"><div class="gw card"><span class="k">${esc(g.name)}</span><span class="v">${goalDone(g)}/8</span></div><div class="gw card"><span class="k">Tu año</span><span class="v">${totalDone()}/64</span></div></div>
    <button class="go wb" data-close style="border:none"><span>Seguir</span><span class="circle" style="background:#2B3138;color:#fff">${ic(I.arrow, 20)}</span></button>
  </div>`);
}

let wrapI = 0;
function wrapped() {
  const ws = weekStart(), mvs = S.movements.filter((m) => new Date(m.date + 'T12:00') >= ws);
  const sp = mvs.filter((m) => m.type === 'gasto'), ap = mvs.filter((m) => m.type === 'aporte');
  const acts = S.goals.flatMap((g) => g.actions.map((a) => ({ g, a }))).filter((x) => x.a.s === 2 && x.a.at && new Date(x.a.at) >= ws);
  const byCat = {}; sp.forEach((m) => { byCat[m.cat] = (byCat[m.cat] || 0) + m.amount; });
  const top = Object.entries(byCat).sort((a, b) => b[1] - a[1])[0];
  const best = S.goals.map((g, i) => ({ g, i, n: acts.filter((x) => x.g === g).length })).sort((a, b) => b.n - a.n)[0];
  const ef = S.funds.find((f) => f.id === 'emergencia');
  const slides = [
    () => `<p class="sub">Tu semana · desde el ${fmtDay(isoDay(ws))}</p><h1>Mi semana<br>en 2027</h1><p class="sub">Toca para avanzar.</p>`,
    () => `<p class="sub">Pasos completados</p><h1 style="font-size:120px">${acts.length}</h1><p class="sub">${acts.length ? acts.slice(0, 3).map((x) => esc(x.a.t)).join(' · ') : 'La próxima semana va a ser tuya. Empieza por un paso pequeño.'}</p>`,
    () => `<p class="sub">Tu dinero esta semana</p><h1 class="md">${money(sp.reduce((a, m) => a + m.amount, 0))} gastados</h1><p class="sub">${top ? `Lo que más pesó: ${esc(top[0])} (${fmt(top[1])}).` : 'Sin gastos registrados.'} ${ap.length ? `Y separaste ${fmt(ap.reduce((a, m) => a + m.amount, 0))} para tus fondos.` : ''}</p>`,
    () => `<p class="sub">Tu fondo de emergencia</p><h1 class="md">${money(ef ? ef.balance : 0)}</h1><div class="thin" style="height:12px"><i style="height:12px;width:${ef ? Math.min(100, (ef.balance / ef.goal) * 100) : 0}%"></i></div><p class="sub">de ${fmt(ef ? ef.goal : 6000)}. Protegido, nunca cuenta como disponible.</p>`,
    () => `<p class="sub">Tu álbum de la semana</p><h1 class="md">${best && best.n ? esc(best.g.name) : 'Mi 2027'}</h1><p class="sub">Llevas ${totalDone()} de 64 pasos y una racha de ${streak()} ${streak() === 1 ? 'día' : 'días'}. ¡Sigue así!</p>`,
  ];
  const bgG = best && best.n ? best.g : S.goals[S.settings.cover] || S.goals[6];
  const wk = ['p-semana', bgG.id, 'portada'].find((k) => photoURL[k]), wbg = wk && photoURL[wk];
  showOverlay(`${wbg ? `${pic(wk, 'bgimg')}` : ''}<span class="shade"></span>
    <div class="content" data-wrap style="cursor:pointer">
      <div class="stories" style="position:absolute;top:0;left:0;right:0">${slides.map((_, k) => `<i class="${k <= wrapI ? 'on' : ''}"></i>`).join('')}</div>
      <button class="circle gw" data-close aria-label="Cerrar" style="position:absolute;top:16px;right:0">${ic(I.close, 20)}</button>
      ${slides[wrapI]()}
      <div class="row between small"><span>${wrapI + 1} / ${slides.length}</span><span>${wrapI === slides.length - 1 ? 'Toca para cerrar' : 'Toca ›››'}</span></div>
    </div>`);
  S.lastWrapped = isoDay(ws); save();
}

// ---------- acciones ----------
function cycle(gi, ai) {
  const g = S.goals[gi], a = g.actions[ai];
  a.s = (a.s + 1) % 3; a.at = a.s === 2 ? new Date().toISOString() : null;
  save(); render();
  if (a.s === 2) celebrate(g, gi, a);
}
function download(name, text, type) {
  const blob = new Blob([text], { type }); const url = URL.createObjectURL(blob);
  const aEl = document.createElement('a'); aEl.href = url; aEl.download = name; document.body.appendChild(aEl); aEl.click();
  setTimeout(() => { URL.revokeObjectURL(url); aEl.remove(); }, 1000);
}
function csv() {
  const q = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const rows = [['Fecha', 'Tipo', 'Categoría o fondo', 'Monto', 'Nota']].concat(
    S.movements.slice().sort((a, b) => a.date.localeCompare(b.date)).map((m) => [m.date, m.type, m.type === 'gasto' ? m.cat : (S.funds.find((f) => f.id === m.fund)?.name || ''), m.amount, m.note]));
  download(`mi2027-movimientos-${isoDay()}.csv`, '\ufeff' + rows.map((r) => r.map(q).join(',')).join('\n'), 'text/csv');
}
const num = (v) => { const n = parseFloat(String(v).replace(/,/g, '')); return isFinite(n) && n >= 0 ? Math.round(n * 100) / 100 : NaN; };

document.addEventListener('click', (ev) => {
  const t = ev.target.closest('button, a, [data-wrap]'); if (!t) return;
  const d = t.dataset;
  if (d.pin) {
    if (d.pin === 'del') pinEntry = pinEntry.slice(0, -1); else if (pinEntry.length < (S.lock.len || 6)) pinEntry += d.pin;
    showLock.dots();
    if (pinEntry.length === (S.lock.len || 6)) hashPin(pinEntry, S.lock.salt).then((h) => { if (h === S.lock.pin) unlock(); else { pinEntry = ''; showLock.dots(); toast('Código incorrecto'); } });
    return;
  }
  if (d.note) { const [gi, ai] = d.note.split('.').map(Number); return noteEditor(gi, ai); }
  if (d.cycle) { const [gi, ai] = d.cycle.split('.').map(Number); return cycle(gi, ai); }
  if (d.goto) { const sc = $('.albums'); sc.scrollTo({ left: Number(d.goto) * sc.clientWidth, behavior: 'smooth' }); return; }
  if (d.photo) { const i = Number(d.photo); return pickPhoto(S.goals[i].id, render); }
  if (d.coverPhoto !== undefined) { return pickPhoto('portada', render); }
  if (d.pic) { return pickPhoto(d.pic, render); }
  if (d.frame) { return framer(d.frame); }
  if (d.fit && framer.cur) { framer.cur.f.fit = d.fit; return framer.cur.paint(); }
  if (d.rmpic) { return removePhoto(d.rmpic).then(render); }
  if (d.rmphoto) { return removePhoto(S.goals[Number(d.rmphoto)].id).then(render); }
  if (d.type) { entry.type = d.type; return render(); }
  if (d.cat) { entry.cat = d.cat; return render(); }
  if (d.fund) { entry.fund = d.fund; return render(); }
  if (d.key) {
    entry.note = $('#note')?.value || entry.note;
    let s = entry.amount;
    if (d.key === 'del') s = s.slice(0, -1);
    else if (d.key === '.') { if (!s.includes('.')) s = (s || '0') + '.'; }
    else if (!(s.includes('.') && s.split('.')[1].length >= 2) && s.length < 9) s = s === '0' ? d.key : s + d.key;
    entry.amount = s; $('.amount').textContent = '$' + (s || '0'); return;
  }
  if (d.delmov) { const m = S.movements.find((x) => x.id === d.delmov); if (m && confirm('¿Borrar este registro?')) { if (m.type === 'aporte') { const f = S.funds.find((x) => x.id === m.fund); if (f) f.balance -= m.amount; } S.movements = S.movements.filter((x) => x !== m); save(); render(); } return; }
  if (d.editfix) {
    const f = S.fixed.find((x) => x.id === d.editfix); if (!f) return;
    const v = prompt(`Nuevo monto de ${f.name}`, f.amount); if (v === null) return;
    if (isNaN(num(v))) return toast('Escribe solo números');
    f.amount = num(v); const dd = prompt('Día de pago (opcional, 1 a 31)', f.day || '');
    if (dd !== null) { const n = parseInt(dd, 10); f.day = n >= 1 && n <= 31 ? n : null; }
    save(); return render();
  }
  if (d.togfix) { const f = S.fixed.find((x) => x.id === d.togfix); f.active = !f.active; save(); return render(); }
  if (d.delfix) { if (confirm('¿Borrar este gasto fijo?')) { S.fixed = S.fixed.filter((x) => x.id !== d.delfix); save(); render(); } return; }
  if (d.setfund) { const f = S.funds.find((x) => x.id === d.setfund); const v = prompt(`Saldo actual de ${f.name}`, f.balance); if (v !== null && !isNaN(num(v))) { f.balance = num(v); save(); render(); } return; }
  if (d.day) { calSel = d.day; return render(); }
  if (d.mon) { calM = new Date(calM.getFullYear(), calM.getMonth() + Number(d.mon), 1); return render(); }
  if (d.delev) { S.events = S.events.filter((e) => e.id !== d.delev); save(); return render(); }
  if (d.set) { S.settings[d.set] = !S.settings[d.set]; save(); document.body.classList.toggle('blurred', !!S.settings.hide); return render(); }
  if (d.close !== undefined) { closeOverlay(); return; }
  if (d.w) {
    if (wStep === 1) S.settings.name = ($('#wName')?.value || '').trim().slice(0, 30);
    if (wStep === 2) { const v = num($('#wInc')?.value || '0'); if (!isNaN(v)) S.settings.income = v; }
    if (d.w === 'skip' || wStep === 4) { S.onboarded = true; save(); closeOverlay(); wStep = 0; return render(); }
    wStep++; save(); return welcome();
  }
  if (d.wrap !== undefined) { if (ev.target.closest('[data-close]')) return; wrapI++; if (wrapI >= 5) { wrapI = 0; return closeOverlay(); } return wrapped(); }
  switch (d.act) {
    case 'hide': S.settings.hide = !S.settings.hide; save(); document.body.classList.toggle('blurred', S.settings.hide); return;
    case 'wrapped': wrapI = 0; return wrapped();
    case 'unlockFace': faceUnlock().then((ok) => ok ? unlock() : toast('No se pudo con Face ID; usa tu código')); return;
    case 'lockToggle':
      return (async () => {
        if (S.lock && S.lock.on) {
          if (!confirm('¿Quitar el bloqueo al abrir la app?')) return;
          S.lock = { on: false }; save(); return render();
        }
        const pin = await askPin(true); if (!pin) return;
        const salt = b64(crypto.getRandomValues(new Uint8Array(12)));
        S.lock = { on: true, salt, len: pin.length, pin: await hashPin(pin, salt) }; save();
        const ok = await setupFace();
        toast(ok ? 'Bloqueo con Face ID activado' : 'Bloqueo con código activado'); render();
      })();
    case 'lockPin':
      return (async () => { const pin = await askPin(false); if (!pin) return; S.lock.pin = await hashPin(pin, S.lock.salt); S.lock.len = pin.length; save(); toast('Código cambiado'); })();
    case 'lockFace': return setupFace().then((ok) => { toast(ok ? 'Face ID activado' : 'Este dispositivo no permitió Face ID'); render(); });
    case 'saveNote': {
      const a = S.goals[Number(d.g)].actions[Number(d.a)];
      const t = $('#ntT').value.trim(); if (t) a.t = t.slice(0, 70);
      a.d = $('#ntD').value.trim().slice(0, 1000); save(); closeOverlay(); toast('Guardado'); return render();
    }
    case 'frmReset': return framer.cur && framer.cur.reset();
    case 'frmSave': { const c = framer.cur; if (c) { S.framing[c.key] = { x: Math.round(c.f.x), y: Math.round(c.f.y), z: c.f.z, fit: c.f.fit }; save(); } closeOverlay(); toast('Foto lista'); return render(); }
    case 'edit': metasEdit = !metasEdit; return render();
    case 'saveEntry': {
      const amt = num(entry.amount); if (!amt) return toast('Escribe un monto');
      const note = ($('#note')?.value || '').trim().slice(0, 60);
      const m = { id: uid(), type: entry.type, amount: amt, date: isoDay(), note };
      if (entry.type === 'gasto') m.cat = entry.cat; else { m.fund = entry.fund; const f = S.funds.find((x) => x.id === entry.fund); if (f) f.balance += amt; }
      S.movements.push(m); save(); entry.amount = ''; entry.note = ''; render();
      return toast(entry.type === 'gasto' ? `Gasto guardado · disponible ${fmt(available())}` : 'Aporte guardado');
    }
    case 'addFixed': {
      const name = $('#fxName').value.trim(), amt = num($('#fxAmt').value), day = parseInt($('#fxDay').value, 10);
      if (!name || isNaN(amt)) return toast('Escribe nombre y monto');
      S.fixed.push({ id: uid(), name: name.slice(0, 40), amount: amt, day: day >= 1 && day <= 31 ? day : null, active: true }); save(); return render();
    }
    case 'addFund': {
      const name = $('#fdName').value.trim(), goal = num($('#fdGoal').value);
      if (!name || isNaN(goal)) return toast('Escribe nombre y meta');
      S.funds.push({ id: uid(), name: name.slice(0, 40), goal, balance: 0 }); save(); return render();
    }
    case 'addEvent': {
      const title = $('#evTitle').value.trim(); if (!title) return;
      S.events.push({ id: uid(), date: calSel, title: title.slice(0, 60) }); save(); return render();
    }
    case 'csv': return csv();
    case 'backup': {
      toast('Preparando respaldo…');
      return (async () => {
        const photos = {};
        for (const k of Object.keys(photoURL)) {
          const blob = await fetch(photoURL[k]).then((r) => r.blob());
          photos[k] = await new Promise((res) => { const fr2 = new FileReader(); fr2.onload = () => res(fr2.result); fr2.readAsDataURL(blob); });
        }
        download(`mi2027-respaldo-${isoDay()}.json`, JSON.stringify(Object.assign({}, S, { photos })), 'application/json');
      })();
    }
    case 'restore': {
      const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'application/json,.json';
      inp.addEventListener('change', async () => {
        try {
          const data = JSON.parse(await inp.files[0].text());
          if (!data || data.v !== 1 || !Array.isArray(data.goals) || data.goals.length !== 8) throw new Error();
          if (!confirm('Esto reemplaza los datos actuales por los del respaldo. ¿Continuar?')) return;
          const photos = data.photos || {}; delete data.photos;
          S = Object.assign(freshState(), data); S.framing = S.framing || {}; save();
          for (const [k, url] of Object.entries(photos)) { try { const blob = await fetch(url).then((r) => r.blob()); await idb('readwrite', (st) => st.put(blob, k)); if (photoURL[k]) URL.revokeObjectURL(photoURL[k]); photoURL[k] = URL.createObjectURL(blob); } catch {} }
          toast('Respaldo restaurado'); render();
        } catch { toast('Ese archivo no es un respaldo de Mi 2027'); }
      });
      return inp.click();
    }
    case 'welcome': wStep = 0; return welcome();
    case 'reset':
      if (confirm('¿Borrar todos tus datos de este iPhone? Descarga un respaldo antes si lo quieres conservar.') && confirm('Última confirmación: se borra todo.')) {
        localStorage.removeItem(KEY); idb('readwrite', (st) => st.clear()).finally(() => location.replace(location.pathname));
      }
      return;
  }
});
document.addEventListener('change', (ev) => {
  const t = ev.target, d = t.dataset;
  if (d.income !== undefined) { const v = num(t.value || '0'); if (!isNaN(v)) { S.settings.income = v; save(); toast('Ingreso actualizado'); render(); } }
  if (d.name !== undefined) { S.settings.name = t.value.trim().slice(0, 30); save(); }
  if (d.cover !== undefined) { S.settings.cover = Number(t.value); save(); }
  if (d.edit) {
    const [gi, f] = d.edit.split('.'); const g = S.goals[Number(gi)]; const v = t.value.trim();
    if (!v) return;
    if (f.startsWith('a')) g.actions[Number(f.slice(1))].t = v; else g[f] = v;
    save();
  }
});

// ---------- router ----------
function render() {
  const [route, arg] = (location.hash.slice(1) || 'inicio').split('/');
  const fn = R[route] || R.inicio;
  const y = route === (render.last || '') ? window.scrollY : 0;
  const albumsX = $('.albums')?.scrollLeft;
  app.innerHTML = fn(arg);
  drawNav(route === 'mandala' ? 'metas' : route === 'ajustes' ? 'inicio' : route);
  if (render.last === route) {
    window.scrollTo(0, y);
    const sc = $('.albums'); if (sc && albumsX != null) setTimeout(() => { sc.scrollLeft = albumsX; });
  } else window.scrollTo(0, 0);
  render.last = route;
}
window.addEventListener('hashchange', () => { render.last = null; render(); });

(async function start() {
  await loadPhotos();
  showLock();
  render();
  if (!S.onboarded) welcome();
  else if (S.settings.wrapped && new Date().getDay() === 1 && S.lastWrapped !== isoDay(weekStart())) { wrapI = 0; /* resumen de la semana que termina */ }
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
})();
