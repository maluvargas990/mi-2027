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
  bag: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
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
    settings: { name: '', income: 0, hide: false, celebrate: true, wrapped: true, surprise: true, gymGoal: 4, cover: 6 },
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
S.shop = S.shop || [];
S.gym = S.gym || {};
if (!S.settings.gymGoal) S.settings.gymGoal = 4;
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
function pickPhoto(key, done, noFrame) {
  const inp = document.createElement('input');
  inp.type = 'file'; inp.accept = 'image/*';
  inp.addEventListener('change', async () => {
    const f = inp.files && inp.files[0]; if (!f) return;
    try { await setPhoto(key, f); delete S.framing[key]; save(); done && done(); if (!noFrame) framer(key); }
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

function backupBanner() {
  const has = S.movements.length || S.shop.length || totalDone() || S.fixed.length || Object.keys(photoURL).length;
  if (!has) return '';
  const days = S.lastBackup ? Math.floor((Date.now() - new Date(S.lastBackup + 'T12:00')) / 864e5) : null;
  if (days !== null && days < 14) return '';
  return `<div class="gw card" style="gap:10px;border-radius:26px"><b>${days === null ? 'Aún no guardas un respaldo' : `Hace ${days} días que no guardas un respaldo`}</b>
    <span class="small">Todo vive solo en tu iPhone. Guarda una copia en Archivos o iCloud por si cambias de teléfono o borras la app.</span>
    <button class="btn wb" data-act="backup" style="height:46px">Guardar respaldo ahora</button></div>`;
}
const movLabel = (m) => m.type === 'gasto' ? m.cat
  : m.shop ? 'Apartado · ' + (S.shop.find((x) => x.id === m.shop)?.name || 'compra')
  : 'Aporte · ' + (S.funds.find((f) => f.id === m.fund)?.name || 'Fondo');
const addMonths = (n) => { const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() + n); return d; };
const monthName = (d) => `${MESES[d.getMonth()]} ${d.getFullYear()}`;
// Ritmo de ahorro de un fondo: promedio mensual de los aportes de los últimos 90 días
function fundRate(f) {
  const since = new Date(); since.setDate(since.getDate() - 90);
  const tot = S.movements.filter((m) => m.type === 'aporte' && m.fund === f.id && new Date(m.date + 'T12:00') >= since).reduce((a, m) => a + m.amount, 0);
  const first = S.movements.filter((m) => m.type === 'aporte' && m.fund === f.id).map((m) => m.date).sort()[0];
  if (!tot || !first) return 0;
  const months = Math.min(3, Math.max(1, (Date.now() - new Date(first + 'T12:00')) / (30.4 * 864e5)));
  return tot / months;
}
function fundETA(f) {
  const left = f.goal - f.balance;
  if (left <= 0) return '¡Completo! Lo lograste.';
  const r = fundRate(f);
  if (!r) return 'Haz tu primer aporte y te digo cuándo llegas.';
  const n = Math.ceil(left / r), n2 = Math.ceil(left / (r + 50));
  return `A este ritmo (${fmt(r)}/mes) lo completas en ${monthName(addMonths(n))}.${n - n2 > 0 ? ` Con $50 más al mes, ${n - n2 === 1 ? 'un mes' : (n - n2) + ' meses'} antes.` : ''}`;
}

// ---------- gimnasio ----------
const GYM = [
  ['sup', 'Tren superior', '<path d="M7 7c1.5-2 8.5-2 10 0l2 3-3 1v9H8v-9l-3-1z"/>'],
  ['inf', 'Tren inferior', '<path d="M8 3h8l-1 8 1 10h-3l-1-8-1 8H8l1-10z"/>'],
  ['pier', 'Piernas', '<path d="M10 3v8l-2 9h3l2-7 2 7h3l-2-9V3"/>'],
  ['braz', 'Brazos', '<path d="M4 15c2-6 5-9 8-9 2 0 3 2 2 4l-2 1 3 2c3 1 4 3 4 6H6c-1 0-2-2-2-4z"/>'],
  ['glut', 'Glúteos', '<circle cx="8.5" cy="13" r="4.5"/><circle cx="15.5" cy="13" r="4.5"/>'],
  ['esp', 'Espalda', '<path d="M12 3v18M7 6c2 1 3 3 5 3s3-2 5-3M7 13c2 1 3 2 5 2s3-1 5-2"/>'],
  ['abd', 'Abdomen', '<rect x="7" y="4" width="4" height="4.5" rx="1.5"/><rect x="13" y="4" width="4" height="4.5" rx="1.5"/><rect x="7" y="10" width="4" height="4.5" rx="1.5"/><rect x="13" y="10" width="4" height="4.5" rx="1.5"/><rect x="7" y="16" width="4" height="4.5" rx="1.5"/><rect x="13" y="16" width="4" height="4.5" rx="1.5"/>'],
  ['card', 'Cardio', '<path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z"/><path d="M6 12h3l1.5-2.5 2 5 1.5-2.5h4"/>'],
  ['yoga', 'Yoga / estirar', '<circle cx="12" cy="5" r="2"/><path d="M4 10h16M12 10v5l-4 5M12 15l4 5"/>'],
  ['clase', 'Clase', '<circle cx="8" cy="8" r="2.5"/><circle cx="16" cy="8" r="2.5"/><path d="M3.5 19c0-3 2-5 4.5-5s4.5 2 4.5 5M11.5 19c0-3 2-5 4.5-5s4.5 2 4.5 5"/>'],
];
const GYM_TINT = 'rgba(196,216,236,.42)'; // azul muy leve y translúcido
const gymDays = (mk) => Object.keys(S.gym).filter((d) => !mk || d.startsWith(mk)).sort();

// ---------- logros ----------
const BADGES = [
  ['primer-paso', 'Primer paso', 'Completa tu primer paso', () => totalDone() >= 1],
  ['diez-pasos', '10 pasos', 'Completa 10 pasos', () => totalDone() >= 10],
  ['album', 'Álbum completo', 'Completa los 8 pasos de una meta', () => S.goals.some((g) => goalDone(g) === 8)],
  ['mitad', 'Medio año', 'Llega a 32 de 64 pasos', () => totalDone() >= 32],
  ['racha7', 'Racha de 7', 'Entra 7 días seguidos', () => streak() >= 7],
  ['racha30', 'Racha de 30', 'Entra 30 días seguidos', () => streak() >= 30],
  ['ahorro1', 'Primer ahorro', 'Haz tu primer aporte a un fondo', () => S.movements.some((m) => m.type === 'aporte')],
  ['hito1500', '$1,500 protegidos', 'Tu fondo de emergencia llega a $1,500', () => (S.funds.find((f) => f.id === 'emergencia')?.balance || 0) >= 1500],
  ['fondo', 'Fondo completo', 'Completa tu fondo de emergencia', () => { const f = S.funds.find((x) => x.id === 'emergencia'); return f && f.balance >= f.goal; }],
  ['gym10', '10 días de gym', 'Marca 10 días de gimnasio', () => gymDays().length >= 10],
  ['gymracha', 'Racha de gym', 'Llega a tu meta de gym 4 semanas seguidas', () => gymStreak().streak >= 4],
  ['pausa', 'Compra consciente', 'Deja ir algo después de la pausa', () => !!S.droppedWant],
  ['respaldo', 'Bien guardado', 'Guarda tu primer respaldo', () => !!S.lastBackup],
];
function checkBadges() {
  S.badges = S.badges || {}; const fresh = [];
  BADGES.forEach(([id, name, , test]) => { if (!S.badges[id] && test()) { S.badges[id] = isoDay(); fresh.push(name); } });
  if (fresh.length) { save(); setTimeout(() => toast(`Nuevo logro: ${fresh.join(', ')}`), 400); }
}
function badgesRow() {
  S.badges = S.badges || {};
  const got = BADGES.filter(([id]) => S.badges[id]).length;
  return `<div class="row between"><h2>Tus logros</h2><span class="small">${got} de ${BADGES.length}</span></div>
  <div class="covers" style="gap:10px">${BADGES.map(([id, name, how]) => { const on = !!S.badges[id]; return `<div style="flex:none;width:104px;display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center;opacity:${on ? 1 : .55}">
    <span class="${on ? 'wb' : 'gw'}" style="width:68px;height:68px;border-radius:50%;display:flex;align-items:center;justify-content:center;${on ? '' : 'border-style:dashed'}">${ic(on ? I.spark : I.goals, 26)}</span>
    <b style="font-size:12px;line-height:1.2">${name}</b><span class="small" style="font-size:10.5px;line-height:1.25">${on ? 'Logrado el ' + fmtDay(S.badges[id]) : how}</span></div>`; }).join('')}</div>`;
}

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
const PICS = [['portada', 'Portada de Inicio'], ['p-metas', 'Resumen de metas'], ['p-mandala', 'Mandala'], ['p-dinero', 'Registrar'], ['p-calendario', 'Agenda'], ['p-reportes', 'Reportes'], ['p-ajustes', 'Ajustes'], ['p-compras', 'Compras'], ['p-semana', 'Mi mes'], ['p-celebra', 'Celebraciones']];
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
  const monthDone = S.goals.flatMap((g) => g.actions).filter((a) => a.s === 2 && a.at && a.at.slice(0, 7) === monthKey()).length;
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
      <div class="gw card"><span class="k">Este mes</span><span class="v">${monthDone}</span><span class="small">pasos hechos</span></div>
    </div>
  </section>
  ${backupBanner()}
  <a class="prio wb btn" href="#dinero" style="height:auto;justify-content:space-between;padding:8px 8px 8px 22px">
    <span style="font-size:16px">Registrar un gasto</span>
    <span class="circle" style="background:#2B3138;color:#fff">${ic(I.plus, 20)}</span></a>
  ${shopCard()}
  <div class="row between"><h2>Tus álbumes</h2><a href="#metas" class="small" style="color:#fff">Ver todo ›</a></div>
  <div class="covers">${S.goals.map((g, i) => `<a class="cover" href="#metas/${i + 1}">${goalBg(g, i)}<span class="shade"></span><b>${esc(g.name)}</b><small>${goalDone(g)}/8 pasos</small></a>`).join('')}</div>
  ${badgesRow()}
  ${next.length ? `<h2>Tus próximos pasos</h2>
  <div class="gw list">${next.map(({ g, gi, ai, a }) => `<div class="li"><button class="dot ${a.s ? 'e' + a.s : ''}" data-cycle="${gi}.${ai}" aria-label="Cambiar estado">${a.s === 2 ? ic(I.check, 14) : ''}</button><div class="grow"><div>${esc(a.t)}</div><div class="small">${esc(g.name)}</div></div></div>`).join('')}</div>` : ''}
  ${evs.length ? `<h2>Próximo en tu agenda</h2><div class="gw list">${evs.map((e) => `<div class="li"><div class="grow">${esc(e.title)}</div><span class="small">${fmtDay(e.date)}</span></div>`).join('')}</div>` : ''}
  <button class="go gw" data-act="wrapped" style="border-radius:999px"><span>Ver mi mes en historias</span><span class="circle wb">${ic(I.arrow, 20)}</span></button>`;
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
          <span style="flex:1;min-width:0"><span style="display:block">${esc(a.t)}</span>${a.d ? `<span class="small" style="display:block;margin-top:4px;white-space:pre-line;opacity:.9">${esc(a.d)}</span>` : ''}<span class="small" style="display:block;margin-top:4px;opacity:.75">${['Por empezar', 'En curso', 'Hecho'][a.s]}${a.due ? ' · ' + fmtDay(a.due) : ''}</span></span>
        </button>
        <button class="circle" data-note="${i}.${ai}" aria-label="${a.d ? 'Editar descripción' : 'Agregar descripción'}" style="width:38px;height:38px;background:${a.d ? 'rgba(255,255,255,.25)' : 'none'};border:1px solid rgba(255,255,255,.5)">${ic(I.edit, 16)}</button>
      </div>`).join('')}</div>
      <p class="small" style="text-align:center">Toca un paso para cambiarlo: por empezar → en curso → hecho. El lápiz agrega una descripción.</p>`}
  </section>`;
  }).join('');
  setTimeout(() => {
    const sc = $('.albums'); if (!sc) return;
    sc.scrollLeft = start * sc.clientWidth;
    const upd = () => { if (!sc.isConnected || !location.hash.startsWith('#metas')) return; const i = Math.round(sc.scrollLeft / sc.clientWidth); $$('.stories i').forEach((el, k) => el.classList.toggle('on', k === i)); history.replaceState(null, '', i ? `#metas/${i}` : '#metas'); };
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
  <button class="go gw" data-act="scanBank" style="padding:8px 8px 8px 20px"><span style="flex:1;text-align:left"><b style="display:block;font-size:15px">Desde un pantallazo del banco</b><span class="small">Lo leo en tu iPhone y tú revisas antes de guardar</span></span><span class="circle wb">${ic(I.camera, 20)}</span></button>
  <div class="amount" aria-live="polite">$${esc(shown)}</div>
  <div class="covers" style="padding-bottom:2px">${entry.type === 'gasto'
    ? CATS.map((c) => `<button class="chip ${entry.cat === c ? 'on' : ''}" data-cat="${c}" style="flex:none">${c}</button>`).join('')
    : S.funds.map((f) => `<button class="chip ${entry.fund === f.id ? 'on' : ''}" data-fund="${esc(f.id)}" style="flex:none">${esc(f.name)}</button>`).join('')}</div>
  <label class="field"><input id="note" placeholder="Nota (opcional)" value="${esc(entry.note)}" maxlength="60" style="font-size:16px;height:48px"></label>
  <div class="keys">${['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', 'del'].map((k) => `<button class="gw" data-key="${k}" aria-label="${k === 'del' ? 'Borrar' : k}">${k === 'del' ? ic(I.del, 22) : k}</button>`).join('')}</div>
  <button class="go wb" data-act="saveEntry" style="border:none"><span>Guardar ${entry.type === 'gasto' ? 'gasto' : 'aporte'}</span><span class="circle" style="background:#2B3138;color:#fff">${ic(I.check, 20)}</span></button>

  <div class="row between" style="margin-top:8px"><h2>Este mes</h2><span class="small">Gastado ${money(spent())} · a fondos ${money(saved())}</span></div>
  ${list.length ? `<div class="gw list">${list.slice(0, 40).map((m) => `<div class="li"><div class="grow"><div>${esc(movLabel(m))}</div><div class="small">${fmtDay(m.date)}${m.note ? ' · ' + esc(m.note) : ''}</div></div><b>${money(m.amount)}</b><button class="circle" style="width:34px;height:34px;background:none;border:none" data-delmov="${m.id}" aria-label="Borrar registro">${ic(I.trash, 16)}</button></div>`).join('')}</div>` : '<div class="gw empty">Aún no hay registros este mes.</div>'}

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
  ${shopCard()}
  <h2>Fondos de ahorro</h2>
  <p class="small" style="margin-top:-12px">"A un fondo" (arriba) es tu ahorro: sale de tu disponible y se suma aquí. El fondo de emergencia nunca cuenta como disponible.</p>
  <div class="gw list">${S.funds.map((f) => `<div class="li" style="flex-wrap:wrap"><div class="grow"><div>${esc(f.name)}${f.protected ? ' · protegido' : ''}</div><div class="small">${money(f.balance)} de ${money(f.goal)}</div></div>
    <button class="chip" data-setfund="${esc(f.id)}" style="height:34px">Ajustar saldo</button>
    <div class="thin" style="width:100%"><i style="width:${Math.min(100, (f.balance / (f.goal || 1)) * 100)}%"></i></div>
    <div class="small" style="width:100%">${fundETA(f)}</div></div>`).join('')}</div>
  <div class="gw card" style="gap:10px">
    <div class="grid2"><label class="field">Nuevo fondo<input id="fdName" maxlength="40" style="font-size:16px"></label><label class="field">Meta<input id="fdGoal" inputmode="decimal" style="font-size:16px"></label></div>
    <button class="btn gw" data-act="addFund">${ic(I.plus, 18)} Crear fondo</button>
  </div>`;
};

// --- Compras: lo que necesito comprar, con prioridad ---
const NEED = ['', 'Me gustaría', 'Me sirve mucho', 'Lo necesito'];
const KIND = ['', 'Deseo', 'Útil', 'Necesidad'];
const kindPill = (n) => `<span style="flex:none;padding:3px 10px;border-radius:999px;font-size:11px;font-weight:600;letter-spacing:.02em;${n === 3 ? 'background:#fff;color:#2B3138' : n === 2 ? 'background:rgba(255,255,255,.3);color:#fff' : 'background:transparent;color:#fff;border:1px dashed rgba(255,255,255,.8)'}">${KIND[n]}</span>`;
const WHEN = ['', 'Puede esperar', 'Este mes', 'Ya'];
function shopPlan() {
  const items = S.shop.filter((x) => !x.bought && !x.pauseUntil).map((x) => ({ x, score: (x.pin ? 100 : 0) + x.need * 2 + x.when }));
  items.sort((a, b) => b.score - a.score || a.x.cost - b.x.cost);
  let room = Math.max(0, available());
  items.forEach((it) => {
    const need = Math.max(0, it.x.cost - (it.x.saved || 0));
    it.fits = need <= room; if (it.fits) room -= need;
    const base = it.x.need * 2 + it.x.when;
    it.level = it.x.pin ? 'Fijada arriba' : base >= 8 ? 'Prioridad alta' : base >= 5 ? 'Prioridad media' : 'Prioridad baja';
    const why = [];
    if (it.x.need === 3) why.push('lo necesitas'); else if (it.x.need === 2) why.push('te sirve mucho');
    if (it.x.when === 3) why.push('es para ya'); else if (it.x.when === 2) why.push('es para este mes');
    why.push(it.fits ? 'cabe en tu disponible' : 'aún no cabe en tu disponible');
    it.why = why.join(', ').replace(/^./, (c) => c.toUpperCase()) + '.';
  });
  return { items, room };
}
function shopCard() {
  const { items } = shopPlan();
  const top = items[0];
  return `<a class="go gw" href="#compras" style="text-decoration:none;color:#fff;padding:8px 8px 8px 20px">
    <span style="flex:1;text-align:left"><b style="display:block;font-size:16px">Lista de compras</b><span class="small">${items.length ? `${items.length} pendientes · primero: ${esc(top.x.name)}` : 'Lo que necesitas comprar, en orden'}</span></span>
    <span class="circle wb">${ic(I.bag, 20)}</span></a>`;
}
R.compras = () => {
  const { items } = shopPlan();
  const total = items.reduce((a, it) => a + it.x.cost - (it.x.saved || 0), 0), fitsT = items.filter((it) => it.fits).reduce((a, it) => a + it.x.cost - (it.x.saved || 0), 0);
  const today = isoDay();
  const asking = S.shop.filter((x) => !x.bought && x.pauseUntil && x.pauseUntil <= today);
  const paused = S.shop.filter((x) => !x.bought && x.pauseUntil && x.pauseUntil > today);
  const daysLeft = (x) => Math.ceil((new Date(x.pauseUntil + 'T12:00') - new Date(today + 'T12:00')) / 864e5);
  const bought = S.shop.filter((x) => x.bought).sort((a, b) => (b.boughtAt || '').localeCompare(a.boughtAt || ''));
  return `${topRow('p-compras')}<div class="row between"><h1 class="md">Compras</h1><button class="circle wb" data-act="shopNew" aria-label="Agregar algo">${ic(I.plus, 22)}</button></div>
  <p class="sub" style="margin-top:-12px">Ordenadas por lo más importante para ti.</p>
  ${asking.map((x) => `<div class="wb card" style="gap:10px;border-radius:26px"><span class="small" style="color:#5A626B">Pasó tu pausa de 7 días</span><b style="font-size:18px">¿Todavía quieres ${esc(x.name)} (${fmt(x.cost)})?</b>
    <div class="grid2"><button class="btn" data-shopkeep="${x.id}" style="background:#2B3138;color:#fff;height:46px">Sí, lo quiero</button><button class="btn" data-shopdrop="${x.id}" style="background:#EEE;color:#2B3138;height:46px">Ya no</button></div></div>`).join('')}
  ${items.length ? `<div class="row small" style="gap:14px;flex-wrap:wrap">${[3, 2, 1].map((n) => { const g = items.filter((it) => it.x.need === n); return g.length ? `<span class="row" style="gap:6px">${kindPill(n)} ${g.length} · ${fmt(g.reduce((a, it) => a + it.x.cost - (it.x.saved || 0), 0))}</span>` : ''; }).join('')}</div>` : ''}
  <div class="grid2">
    <div class="gw card"><span class="k">Por comprar</span><span class="v">${money(total)}</span><span class="small">${items.length} ${items.length === 1 ? 'cosa' : 'cosas'}</span></div>
    <div class="gw card"><span class="k">Cabe este mes</span><span class="v">${money(fitsT)}</span><span class="small">de tu disponible ${money(available())}</span></div>
  </div>
  ${items.length ? `<div style="display:flex;flex-direction:column;gap:8px">${items.map((it, k) => `
    <button class="step gw" data-shop="${it.x.id}" style="align-items:flex-start;padding:14px 16px">
      ${photoURL['shop-' + it.x.id] ? `<span style="position:relative;flex:none;width:58px;height:58px;border-radius:18px;overflow:hidden;border:1px solid rgba(255,255,255,.6)"><img src="${photoURL['shop-' + it.x.id]}" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover"></span>` : ''}
      <span style="flex:none;width:30px;height:30px;border-radius:50%;background:${k < 3 ? '#fff' : 'rgba(255,255,255,.2)'};color:${k < 3 ? '#2B3138' : '#fff'};display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:600">${k + 1}</span>
      <span style="flex:1;min-width:0"><span class="row between" style="gap:8px"><span class="row" style="gap:8px;min-width:0">${kindPill(it.x.need)}<b style="font-weight:600">${esc(it.x.name)}</b></span><b>${money(it.x.cost)}</b></span>
        <span class="small" style="display:block;margin-top:4px">${it.level} · ${it.why}</span>
        ${it.x.saved ? `<span class="thin" style="display:block;margin-top:8px"><i style="width:${Math.min(100, (it.x.saved / (it.x.cost || 1)) * 100)}%"></i></span><span class="small" style="display:block;margin-top:4px">Apartado ${fmt(it.x.saved)} de ${fmt(it.x.cost)}</span>` : ''}
        ${it.x.goal != null && S.goals[it.x.goal] ? `<span class="small" style="display:block;margin-top:2px;opacity:.8">Meta: ${esc(S.goals[it.x.goal].name)}</span>` : ''}</span>
    </button>`).join('')}</div>` : `<div class="gw empty">Agrega lo que necesitas comprar con su precio estimado. Te lo ordeno según qué tan necesario y urgente es, y te digo qué cabe en tu disponible del mes.</div>`}
  <button class="btn wb" data-act="shopNew">${ic(I.plus, 18)} Agregar algo</button>
  ${paused.length ? `<h2>En pausa</h2><p class="small" style="margin-top:-12px">Lo que marcas como "Me gustaría" espera 7 días antes de entrar a tu lista. Así compras solo lo que de verdad quieres.</p>
  <div class="gw list">${paused.map((x) => `<button class="li" data-shop="${x.id}" style="width:100%;background:none;border:none;border-bottom:1px solid rgba(255,255,255,.28);color:#fff;font:inherit;text-align:left">${kindPill(1)}<span class="grow">${esc(x.name)}<span class="small" style="display:block">Te pregunto en ${daysLeft(x)} ${daysLeft(x) === 1 ? 'día' : 'días'}</span></span><b>${money(x.cost)}</b></button>`).join('')}</div>` : ''}
  <p class="small">Cómo ordeno: qué tan necesario es pesa el doble que la urgencia. Si algo debe ir primero sí o sí, ábrelo y toca "Fijar arriba".</p>
  ${bought.length ? `<h2>Ya comprado</h2><div class="gw list">${bought.slice(0, 20).map((x) => `<button class="li" data-shop="${x.id}" style="width:100%;background:none;border:none;border-bottom:1px solid rgba(255,255,255,.28);color:#fff;font:inherit;text-align:left"><span class="dot e2">${ic(I.check, 14)}</span><span class="grow">${esc(x.name)}</span><b>${money(x.cost)}</b></button>`).join('')}</div>` : ''}`;
};
let shopDraft = null;
function shopEditor(id) {
  const x = id ? S.shop.find((i) => i.id === id) : null;
  shopDraft = x ? { ...x } : { id: null, name: '', cost: '', need: 2, when: 2, goal: null, note: '', pin: false };
  const d = shopDraft;
  const chips = (field, labels) => `<div class="row wrap" style="gap:8px">${[3, 2, 1].map((v) => `<button class="chip ${d[field] === v ? 'on' : ''}" data-shopset="${field}.${v}">${labels[v]}</button>`).join('')}</div>`;
  showOverlay(`<div class="content" style="justify-content:flex-start;gap:14px">
    <div class="row between"><h2>${x ? 'Editar' : 'Agregar a compras'}</h2><button class="circle gw" data-close aria-label="Cerrar">${ic(I.close, 20)}</button></div>
    ${x ? `<button data-shopphoto="${x.id}" aria-label="Foto de lo que quieres" style="position:relative;width:100%;height:${photoURL['shop-' + x.id] ? '220px' : '64px'};border-radius:28px;overflow:hidden;border:1px dashed rgba(255,255,255,.8);background:rgba(255,255,255,.1);color:#fff;font:inherit;display:flex;align-items:center;justify-content:center;gap:8px">${photoURL['shop-' + x.id] ? `<img src="${photoURL['shop-' + x.id]}" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover"><span class="pill gw" style="position:absolute;right:12px;bottom:12px">${ic(I.camera, 14)} Cambiar foto</span>` : `${ic(I.camera, 18)} Agregar una foto`}</button>` : '<p class="small">Después de guardarlo puedes agregarle una foto.</p>'}
    <label class="field">Qué es<input id="shN" value="${esc(d.name)}" maxlength="50" placeholder="Ej. Colchón, cama de Niebla, laptop" style="font-size:17px"></label>
    <label class="field">Precio estimado<input id="shC" inputmode="decimal" value="${d.cost === '' ? '' : d.cost}" placeholder="$0" style="font-size:17px"></label>
    <div class="field">¿Es necesidad o deseo?${chips('need', ['', 'Deseo · me gustaría', 'Útil · me sirve mucho', 'Necesidad · lo necesito'])}</div>
    <div class="field">¿Para cuándo?${chips('when', WHEN)}</div>
    <label class="field">Meta relacionada (opcional)<select id="shG" style="height:52px;border-radius:999px;border:1px solid rgba(255,255,255,.7);background:rgba(255,255,255,.16);color:#fff;font:inherit;padding:0 18px"><option value="" style="color:#2B3138">Ninguna</option>${S.goals.map((g, i) => `<option value="${i}" ${d.goal === i ? 'selected' : ''} style="color:#2B3138">${esc(g.name)}</option>`).join('')}</select></label>
    <label class="field">Nota (opcional)<input id="shT" value="${esc(d.note)}" maxlength="120" placeholder="Tienda, enlace, modelo…" style="font-size:16px"></label>
    ${x && !x.bought && !x.pauseUntil ? `<div class="gw card" style="gap:10px"><div class="row between"><span>Apartado para esto</span><b>${money(x.saved || 0)} de ${money(x.cost)}</b></div>
      <div class="thin"><i style="width:${Math.min(100, ((x.saved || 0) / (x.cost || 1)) * 100)}%"></i></div>
      <div class="row" style="gap:8px"><label class="field" style="flex:1"><input id="shS" inputmode="decimal" placeholder="$ a apartar" style="font-size:16px;height:48px"></label><button class="btn wb" data-act="shopSave2" style="height:48px">Apartar</button></div>
      <span class="small">Lo apartado sale de tu disponible, como un ahorro para esta compra.</span></div>` : ''}
    ${x && x.pauseUntil ? `<button class="btn gw" data-shopkeep="${x.id}">Quitar la pausa y pasarlo a la lista</button>` : ''}
    ${x && !x.bought && !x.pauseUntil ? `<button class="btn gw" data-act="shopPin">${ic(I.up, 18)} ${d.pin ? 'Quitar de arriba' : 'Fijar arriba'}</button>` : ''}
    <button class="go wb" data-act="shopSave" style="border:none"><span>Guardar</span><span class="circle" style="background:#2B3138;color:#fff">${ic(I.check, 20)}</span></button>
    ${x && !x.bought ? `<button class="btn gw" data-act="shopBought">${ic(I.check, 18)} Ya lo compré</button>` : ''}
    ${x && x.bought ? `<button class="btn gw" data-act="shopUnbuy">Volver a pendientes</button>` : ''}
    ${x ? `<button class="btn" data-act="shopDel" style="background:none;border:none;color:#fff">${ic(I.trash, 18)} Borrar</button>` : ''}
  </div>`);
}
function shopRead() {
  const d = shopDraft;
  d.name = $('#shN').value.trim().slice(0, 50); d.cost = num($('#shC').value || '0');
  const gv = $('#shG').value; d.goal = gv === '' ? null : Number(gv); d.note = $('#shT').value.trim().slice(0, 120);
  return d;
}

// --- Calendario ---
let calM = null, calSel = isoDay();
R.calendario = () => {
  if (!calM) { const t = new Date(); calM = new Date(t.getFullYear(), t.getMonth(), 1); }
  const y = calM.getFullYear(), m = calM.getMonth();
  const first = (new Date(y, m, 1).getDay() + 6) % 7, days = new Date(y, m + 1, 0).getDate();
  const mk = `${y}-${pad(m + 1)}`;
  const F = calFilter, show = (k) => F === 'todo' || F === k;
  const evDays = new Set(S.events.filter((e) => e.date.startsWith(mk)).map((e) => Number(e.date.slice(8))));
  const fixDays = new Set(S.fixed.filter((f) => f.active && f.day).map((f) => Number(f.day)));
  const gymSet = new Set(gymDays(mk).map((d) => Number(d.slice(8))));
  const stepDays = new Set(stepsDue().filter((x) => x.a.due.startsWith(mk)).map((x) => Number(x.a.due.slice(8))));
  let cells = '';
  for (let k = 0; k < 42; k++) {
    const n = k - first + 1;
    if (n < 1 || n > days) { cells += '<span></span>'; continue; }
    const iso = `${mk}-${pad(n)}`, on = iso === calSel, today = iso === isoDay();
    const pay = show('pagos') && fixDays.has(n), gym = show('gym') && gymSet.has(n);
    const ph = show('fotos') && photoURL['day-' + iso];
    const bgc = on ? '#fff' : pay && gym ? `linear-gradient(135deg, rgba(233,203,190,.6) 50%, ${GYM_TINT} 50%)` : pay ? 'rgba(233,203,190,.55)' : gym ? GYM_TINT : 'transparent';
    cells += `<button data-day="${iso}" style="position:relative;overflow:hidden;height:46px;border-radius:999px;border:${today ? '1.5px solid #fff' : 'none'};background:${bgc};color:${on ? '#2B3138' : '#fff'};font:inherit;font-size:15px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px">
      ${ph && !on ? `<img src="${ph}" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.55">` : ''}<span style="position:relative">${n}</span>
      <span style="position:relative;display:flex;gap:2px;height:5px">${show('eventos') && evDays.has(n) ? `<i style="width:5px;height:5px;border-radius:50%;background:${on ? '#2B3138' : '#fff'}"></i>` : ''}${pay ? '<i style="width:5px;height:5px;border-radius:50%;background:#B9806C"></i>' : ''}${gym ? '<i style="width:5px;height:5px;border-radius:50%;background:#7E9CC0"></i>' : ''}${show('metas') && stepDays.has(n) ? `<i style="width:5px;height:5px;border-radius:1.5px;background:${on ? '#2B3138' : '#fff'};transform:rotate(45deg)"></i>` : ''}</span></button>`;
  }
  const dayEv = S.events.filter((e) => e.date === calSel);
  const dayFix = S.fixed.filter((f) => f.active && Number(f.day) === Number(calSel.slice(8)));
  const daySteps = stepsDue().filter((x) => x.a.due === calSel);
  const FILTERS = [['todo', 'Todo'], ['pagos', 'Pagos'], ['gym', 'Gym'], ['metas', 'Metas'], ['eventos', 'Eventos'], ['fotos', 'Fotos']];
  const st = gymStreak();
  const dayPh = photoURL['day-' + calSel];
  return `${topRow('p-calendario')}<div class="row between"><h1 class="md" style="text-transform:capitalize">${MESES[m]}</h1>
    <div class="row"><button class="circle gw" data-mon="-1" aria-label="Mes anterior">${ic(I.back, 20)}</button><button class="circle gw" data-mon="1" aria-label="Mes siguiente">${ic(I.next, 20)}</button></div></div>
  <p class="sub" style="margin-top:-14px">${y}</p>
  <div class="covers" style="gap:8px">${FILTERS.map(([k, l]) => `<button class="chip ${F === k ? 'on' : ''}" data-calf="${k}" style="flex:none">${l}</button>`).join('')}</div>
  <section class="gw card" style="border-radius:32px;padding:14px">
    <div style="display:grid;grid-template-columns:repeat(7,1fr);text-align:center;font-size:12px;margin-bottom:6px">${DIAS.map((d) => `<span>${d}</span>`).join('')}</div>
    <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:2px">${cells}</div>
    <div class="row small wrap" style="justify-content:center;gap:12px;margin-top:8px"><span>● Evento</span><span>◆ Paso de meta</span><span style="display:inline-flex;align-items:center;gap:6px"><i style="width:14px;height:14px;border-radius:50%;background:rgba(233,203,190,.75);display:inline-block"></i>Pago</span><span style="display:inline-flex;align-items:center;gap:6px"><i style="width:14px;height:14px;border-radius:50%;background:${GYM_TINT};border:1px solid rgba(255,255,255,.6);display:inline-block"></i>Gym</span></div>
  </section>
  ${show('gym') ? `<div class="card" style="gap:6px;border-radius:26px;background:${GYM_TINT};border:1px solid rgba(255,255,255,.6)">
    <div class="row between"><b>Gym esta semana: ${st.week} de ${S.settings.gymGoal}</b><span class="small">${st.streak ? `Racha de ${st.streak} ${st.streak === 1 ? 'semana' : 'semanas'}` : 'Sin racha aún'}</span></div>
    <div class="row" style="gap:6px">${Array.from({ length: S.settings.gymGoal }, (_, i) => `<i style="flex:1;height:8px;border-radius:999px;background:${i < st.week ? '#fff' : 'rgba(255,255,255,.3)'}"></i>`).join('')}</div>
    <span class="small">${st.week >= S.settings.gymGoal ? '¡Semana de racha! Esta cuenta.' : `Te ${S.settings.gymGoal - st.week === 1 ? 'falta 1 día' : `faltan ${S.settings.gymGoal - st.week} días`} para que esta semana cuente como racha.`}</span></div>` : ''}
  <h2>${fmtDay(calSel)}</h2>
  ${show('gym') ? `<section class="card" style="gap:12px;border-radius:28px;background:${S.gym[calSel] ? GYM_TINT : 'rgba(255,255,255,.12)'};border:1px solid rgba(255,255,255,.6)">
    <div class="row between"><b>${S.gym[calSel] ? 'Fuiste al gym' : '¿Fuiste al gym?'}</b>
      <button class="switch" role="switch" aria-checked="${!!S.gym[calSel]}" data-gymday="${calSel}" aria-label="Fui al gym este día"><i></i></button></div>
    ${S.gym[calSel] ? `<span class="small">${S.gym[calSel].length ? 'Lo que entrenaste:' : 'Toca lo que entrenaste:'}</span>
    <div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px">${GYM.map(([k, l, svg]) => { const sel = S.gym[calSel].includes(k); return `<button data-gymtype="${k}" aria-pressed="${sel}" style="display:flex;flex-direction:column;align-items:center;gap:4px;background:none;border:none;color:#fff;font:inherit;padding:0">
      <span style="width:52px;height:52px;border-radius:50%;display:flex;align-items:center;justify-content:center;${sel ? 'background:#fff;color:#2B3138' : 'border:1px solid rgba(255,255,255,.7);background:rgba(255,255,255,.12)'}">${ic(svg, 24)}</span><span style="font-size:10px;line-height:1.15;text-align:center">${l}</span></button>`; }).join('')}</div>` : ''}
  </section>` : ''}
  ${show('fotos') ? `<button data-dayphoto="${calSel}" style="position:relative;width:100%;height:${dayPh ? '240px' : '60px'};border-radius:28px;overflow:hidden;border:1px dashed rgba(255,255,255,.8);background:rgba(255,255,255,.1);color:#fff;font:inherit;display:flex;align-items:center;justify-content:center;gap:8px">${dayPh ? `<img src="${dayPh}" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover"><span class="pill gw" style="position:absolute;right:12px;bottom:12px">${ic(I.camera, 14)} Cambiar</span>` : `${ic(I.camera, 18)} Foto del día`}</button>
  ${dayPh ? `<button class="btn" data-rmpic="day-${calSel}" style="background:none;border:none;color:#fff;margin-top:-12px">${ic(I.trash, 16)} Quitar foto del día</button>` : ''}` : ''}
  <div class="gw list">
    ${show('pagos') ? dayFix.map((f) => `<div class="li"><span style="flex:none;padding:4px 10px;border-radius:999px;background:#E9CBBE;color:#2B3138;font-size:11px;font-weight:600">PAGO</span><div class="grow">${esc(f.name)}</div><b>${money(f.amount)}</b></div>`).join('') : ''}
    ${show('metas') ? daySteps.map(({ g, gi, ai, a }) => `<div class="li"><button class="dot ${a.s ? 'e' + a.s : ''}" data-cycle="${gi}.${ai}" aria-label="Cambiar estado">${a.s === 2 ? ic(I.check, 14) : ''}</button><div class="grow"><div>${esc(a.t)}</div><div class="small">${esc(g.name)} · ${['por empezar', 'en curso', 'hecho'][a.s]}</div></div></div>`).join('') : ''}
    ${show('eventos') ? dayEv.map((e) => `<div class="li"><div class="grow">${esc(e.title)}</div><button class="circle" style="width:34px;height:34px;background:none;border:none" data-delev="${e.id}" aria-label="Borrar evento">${ic(I.trash, 16)}</button></div>`).join('') : ''}
    ${(show('pagos') ? dayFix.length : 0) + (show('metas') ? daySteps.length : 0) + (show('eventos') ? dayEv.length : 0) === 0 ? '<div class="li small">Nada más este día.</div>' : ''}</div>
  <div class="gw card" style="gap:10px"><label class="field">Agregar a este día<input id="evTitle" maxlength="60" placeholder="Ej. Cita dental, vacuna de Niebla" style="font-size:16px"></label>
    <button class="btn wb" data-act="addEvent">${ic(I.plus, 18)} Agregar evento</button>
    <button class="btn gw" data-act="stepToDay">${ic(I.goals, 18)} Ponerle esta fecha a un paso de meta</button></div>
  ${upcoming()}`;
};
let calFilter = 'todo';
function stepsDue() { const out = []; S.goals.forEach((g, gi) => g.actions.forEach((a, ai) => { if (a.due) out.push({ g, gi, ai, a }); })); return out; }
function gymStreak() {
  const goal = S.settings.gymGoal || 4; const ws = weekStart();
  const count = (start) => { const end = new Date(start); end.setDate(end.getDate() + 7); return gymDays().filter((d) => { const x = new Date(d + 'T12:00'); return x >= start && x < end; }).length; };
  const week = count(ws); let streak = week >= goal ? 1 : 0; const w = new Date(ws);
  for (let k = 0; k < 104; k++) { w.setDate(w.getDate() - 7); if (count(new Date(w)) >= goal) streak++; else break; }
  return { week, streak };
}
function upcoming() {
  const items = []; const t = new Date(); t.setHours(12, 0, 0, 0);
  for (let k = 0; k < 7; k++) {
    const d = new Date(t); d.setDate(d.getDate() + k); const iso = isoDay(d);
    S.fixed.filter((f) => f.active && Number(f.day) === d.getDate()).forEach((f) => items.push([iso, 'PAGO', `${esc(f.name)} · ${money(f.amount)}`]));
    S.events.filter((e) => e.date === iso).forEach((e) => items.push([iso, 'EVENTO', esc(e.title)]));
    stepsDue().filter((x) => x.a.due === iso && x.a.s !== 2).forEach((x) => items.push([iso, 'META', `${esc(x.a.t)} · ${esc(x.g.name)}`]));
  }
  const lab = (iso) => iso === isoDay() ? 'Hoy' : (() => { const d = new Date(); d.setDate(d.getDate() + 1); return iso === isoDay(d); })() ? 'Mañana' : fmtDay(iso);
  return `<h2>Lo que viene</h2><p class="small" style="margin-top:-12px">Próximos 7 días</p>
  <div class="gw list">${items.length ? items.map(([iso, k, txt]) => `<button class="li" data-day="${iso}" style="width:100%;background:none;border:none;border-bottom:1px solid rgba(255,255,255,.28);color:#fff;font:inherit;text-align:left"><span style="flex:none;width:62px" class="small">${lab(iso)}</span><span style="flex:none;padding:3px 8px;border-radius:999px;font-size:10px;font-weight:600;${k === 'PAGO' ? 'background:#E9CBBE;color:#2B3138' : k === 'META' ? 'background:#fff;color:#2B3138' : 'border:1px solid rgba(255,255,255,.7)'}">${k}</span><span class="grow">${txt}</span></button>`).join('') : '<div class="li small">Nada en los próximos 7 días. ¡Semana tranquila!</div>'}</div>`;
}

function gymReport() {
  const mk = monthKey(), today = new Date();
  const g = gymDays(mk), elapsed = today.getDate(), missed = Math.max(0, elapsed - g.length);
  const cnt = {}; g.forEach((d) => S.gym[d].forEach((t) => { cnt[t] = (cnt[t] || 0) + 1; }));
  const top = Object.entries(cnt).sort((a, b) => b[1] - a[1]).slice(0, 4);
  const weeks = []; let ws = weekStart();
  for (let k = 7; k >= 0; k--) { const a = new Date(ws); a.setDate(a.getDate() - 7 * k); const b2 = new Date(a); b2.setDate(b2.getDate() + 7); weeks.push(gymDays().filter((d) => { const x = new Date(d + 'T12:00'); return x >= a && x < b2; }).length); }
  const mx = Math.max(3, ...weeks);
  const st = gymStreak();
  return `<h2>Gimnasio</h2>
  <div class="card" style="gap:4px;border-radius:26px;background:${GYM_TINT};border:1px solid rgba(255,255,255,.6)"><div class="row between"><b>Esta semana: ${st.week} de ${S.settings.gymGoal}</b><b>${st.streak ? `Racha de ${st.streak} ${st.streak === 1 ? 'semana' : 'semanas'}` : 'Sin racha aún'}</b></div><span class="small">Una semana cuenta como racha cuando llegas a ${S.settings.gymGoal} días.</span></div>
  <div class="grid2"><div class="card" style="background:${GYM_TINT};border:1px solid rgba(255,255,255,.6)"><span class="k">Fuiste</span><span class="v">${g.length} ${g.length === 1 ? 'día' : 'días'}</span><span class="small">este mes</span></div>
    <div class="gw card"><span class="k">No fuiste</span><span class="v">${missed} ${missed === 1 ? 'día' : 'días'}</span><span class="small">de ${elapsed} en lo que va del mes</span></div></div>
  <div class="gw card" style="gap:10px"><span class="small">Días por semana (últimas 8)</span>
    <div style="display:flex;align-items:flex-end;gap:8px;height:90px">${weeks.map((v, i) => `<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;height:100%;justify-content:flex-end"><span class="small" style="font-size:10px">${v || ''}</span><div style="width:100%;border-radius:10px;background:${i === 7 ? '#fff' : 'rgba(196,216,236,.75)'};height:${Math.max(3, (v / mx) * 64)}px"></div></div>`).join('')}</div>
    ${top.length ? `<div class="row wrap" style="gap:8px">${top.map(([k, v]) => { const t = GYM.find((x) => x[0] === k); return `<span class="pill gw" style="padding:6px 12px">${ic(t[2], 16)} ${t[1]} · ${v}</span>`; }).join('')}</div>` : '<span class="small">Marca tus días de gym en la Agenda y aquí verás qué entrenas más.</span>'}
  </div>`;
}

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
  ${gymReport()}
  <h2>Fondos</h2>
  <div class="gw card" style="gap:12px">${S.funds.map((f) => `<div><div class="row between small"><span>${esc(f.name)}</span><span>${money(f.balance)} / ${money(f.goal)}</span></div><div class="thin" style="margin-top:6px"><i style="width:${Math.min(100, (f.balance / (f.goal || 1)) * 100)}%"></i></div><div class="small" style="margin-top:6px">${fundETA(f)}</div></div>`).join('')}</div>
  <h2>Metas</h2>
  <div class="gw card" style="gap:12px">${S.goals.map((g) => `<div><div class="row between small"><span>${esc(g.name)}</span><span>${goalDone(g)}/8</span></div><div class="thin" style="margin-top:6px"><i style="width:${(goalDone(g) / 8) * 100}%"></i></div></div>`).join('')}</div>
  <div class="grid2"><button class="btn wb" data-act="csv">Exportar Excel (CSV)</button><button class="btn gw" data-act="wrapped">Mi mes</button></div>
  <button class="go wb" data-act="yearWrap" style="border:none"><span>Ver Mi año en historias</span><span class="circle" style="background:#2B3138;color:#fff">${ic(I.spark, 20)}</span></button>`;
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
  <p class="sec-title">Gimnasio</p>
  <div class="gw list"><div class="li"><div class="grow"><div>Días de gym por semana para racha</div><div class="small">Una semana cuenta como racha al llegar a esta meta</div></div>
    <div class="row" style="gap:6px"><button class="circle gw" data-gymgoal="-1" style="width:36px;height:36px" aria-label="Menos">−</button><b style="width:20px;text-align:center">${S.settings.gymGoal}</b><button class="circle gw" data-gymgoal="1" style="width:36px;height:36px" aria-label="Más">+</button></div></div></div>
  <p class="sec-title">Privacidad y motivación</p>
  <div class="gw list">${sw('hide', 'Ocultar montos', 'Difumina las cifras hasta que tocas el ojo')}${sw('celebrate', 'Celebraciones', 'Una pantalla al completar un paso')}${sw('surprise', 'Sorpresa del día', 'Una de tus fotos y un mensaje la primera vez que abres cada día')}${sw('wrapped', 'Mi mes automático', 'Tus historias del mes al abrir la app el mes siguiente')}</div>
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
function unlock() { const el = $('#lock'); if (el) { el.hidden = true; el.innerHTML = ''; } document.documentElement.style.overflow = ''; if (showLock.after) { const f = showLock.after; showLock.after = null; f(); } }
let hiddenAt = 0;
document.addEventListener('visibilitychange', () => {
  if (document.hidden) hiddenAt = Date.now();
  else if (S.lock && S.lock.on && hiddenAt && Date.now() - hiddenAt > 60000) showLock();
});

// ---------- gastos desde un pantallazo (lectura de texto en el iPhone) ----------
// La imagen nunca sale del teléfono: solo se descarga una vez el lector de texto (Tesseract) y el idioma español.
const OCR_LIB = 'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js';
const OCR_LANG = 'https://cdn.jsdelivr.net/npm/@tesseract.js-data/spa@1.0.0/4.0.0';
function loadOCR() {
  if (window.Tesseract) return Promise.resolve(window.Tesseract);
  return new Promise((res, rej) => { const sc = document.createElement('script'); sc.src = OCR_LIB; sc.onload = () => res(window.Tesseract); sc.onerror = rej; document.head.appendChild(sc); });
}
const MES3 = { ene: 1, jan: 1, feb: 2, mar: 3, abr: 4, apr: 4, may: 5, jun: 6, jul: 7, ago: 8, aug: 8, sep: 9, set: 9, oct: 10, nov: 11, dic: 12, dec: 12 };
function findDate(line) {
  const t = line.toLowerCase();
  if (/\bhoy\b|\btoday\b/.test(t)) return isoDay();
  if (/\bayer\b|\byesterday\b/.test(t)) { const d = new Date(); d.setDate(d.getDate() - 1); return isoDay(d); }
  let m = t.match(/\b(\d{1,2})\s*(?:de\s+)?(ene|feb|mar|abr|may|jun|jul|ago|sep|set|oct|nov|dic|jan|apr|aug|dec)[a-z]*\.?(?:\s*(?:de\s+)?(\d{4}))?/);
  if (m) { const y = m[3] ? Number(m[3]) : new Date().getFullYear(); return `${y}-${pad(MES3[m[2]])}-${pad(Number(m[1]))}`; }
  m = t.match(/\b(\d{1,2})[\/\-](\d{1,2})(?:[\/\-](\d{2,4}))?\b/);
  if (m && Number(m[2]) <= 12 && Number(m[1]) <= 31) { let y = m[3] ? Number(m[3]) : new Date().getFullYear(); if (y < 100) y += 2000; return `${y}-${pad(Number(m[2]))}-${pad(Number(m[1]))}`; }
  return null;
}
function parseAmount(raw) {
  let v = raw.replace(/\s/g, '');
  const lc = Math.max(v.lastIndexOf(','), v.lastIndexOf('.'));
  v = v.slice(0, lc).replace(/[.,]/g, '') + '.' + v.slice(lc + 1);
  return Number(v);
}
const CAT_WORDS = [
  ['Niebla', /pet|mascota|veterin|\bvet\b|dog|perr/],
  ['Salud', /farmac|arrocha|clinic|hospital|laborat|dental|medic|salud|optica|óptica/],
  ['Transporte', /uber(?!\s*eats)|taxi|cabify|indrive|shell|gasolin|texaco|puma|terpel|metro\b|peaje|panapass|parking|estaciona/],
  ['Comida', /super|rey\b|riba|smith|xtra|restaur|caf[eé]|starbucks|mcdonald|burger|pizza|sushi|pedidosya|uber\s*eats|appetito|panader|comida|food|kfc|subway/],
  ['Casa', /naturgy|ensa|luz|agua|idaan|internet|cable|tigo|claro|\+movil|liberty|alquiler|condomin|ferreter|novey|do it/],
  ['Ocio', /netflix|spotify|disney|hbo|max\b|prime video|apple\.com|itunes|cine|cinepolis|steam|playstation|bar\b|club/],
  ['Compras', /amazon|shein|temu|zara|h&m|mall|tienda|store|multiplaza|albrook|stevens|conway|ikea/],
];
const guessCat = (txt) => (CAT_WORDS.find(([, re]) => re.test(txt.toLowerCase())) || [''])[0];
const SKIP = /saldo|disponible|balance|l[ií]mite|total|pago m[ií]nimo|corte|cuenta de|tarjeta \*|•••/i;
const CREDIT = /recibid|dep[oó]sito|abono|reembolso|devoluci|n[oó]mina|salario|cr[eé]dito a/i;
function parseBankText(text) {
  const lines = text.split(/\n/).map((l) => l.replace(/[|_]+/g, ' ').replace(/\s+/g, ' ').trim()).filter(Boolean);
  const AMT = /([+\-−–]?)\s*(?:US|USD|B\/\.)?\s*\$?\s*(\d{1,3}(?:[.,]\d{3})*[.,]\d{2})(?!\d)/g;
  const out = []; let pendingName = ''; let lastDate = null;
  lines.forEach((line, i) => {
    const ms = [...line.matchAll(AMT)];
    const dOnly = findDate(line);
    if (!ms.length) {
      if (dOnly && line.replace(/[^a-záéíóúñ]/gi, '').length <= 12) { lastDate = dOnly; return; }
      if (!SKIP.test(line) && /[a-záéíóúñ]{3}/i.test(line)) pendingName = line;
      return;
    }
    if (SKIP.test(line)) { pendingName = ''; return; }
    const m = ms[ms.length - 1];
    let desc = line.slice(0, m.index).replace(/\b\d{1,2}\s*(?:de\s+)?[a-z]{3}[a-z]*\.?(?:\s*\d{4})?\b/i, '').replace(/\b\d{1,2}[\/\-]\d{1,2}(?:[\/\-]\d{2,4})?\b/, '').replace(/\s*[+\-−–]\s*\d?\s*$/, '').replace(/[-–•·:]+$/, '').replace(/^[-–•·:\s]+/, '').trim();
    if (!/[a-záéíóúñ]{3}/i.test(desc)) desc = pendingName;
    if (!desc) return;
    let date = dOnly;
    if (!date && lines[i + 1] && findDate(lines[i + 1]) && ![...lines[i + 1].matchAll(AMT)].length) date = findDate(lines[i + 1]);
    if (!date) date = lastDate || isoDay();
    const sign = m[1] || (/\+\s*\d?\s*\$/.test(line.slice(Math.max(0, m.index - 3), m.index + 3)) ? '+' : '');
    const amount = parseAmount(m[2]);
    if (!amount) return;
    const credit = sign === '+' || /^\+/.test(line.slice(m.index).trim()) || line.slice(Math.max(0, m.index - 2), m.index + 1).includes('+') || CREDIT.test(desc);
    const dup = S.movements.some((x) => x.type === 'gasto' && x.date === date && Math.abs(x.amount - amount) < 0.01);
    out.push({ desc: desc.slice(0, 60), amount, date, cat: guessCat(desc), on: !credit && !dup, credit, dup });
    pendingName = '';
  });
  return out;
}
let scanRows = [];
function scanReview() {
  const keep = overlay.hidden ? 0 : overlay.scrollTop; setTimeout(() => { overlay.scrollTop = keep; });
  const n = scanRows.filter((r) => r.on).length, tot = scanRows.filter((r) => r.on).reduce((a, r) => a + r.amount, 0);
  showOverlay(`<div class="content" style="justify-content:flex-start;gap:12px">
    <div class="row between"><h2>Revisa tus gastos</h2><button class="circle gw" data-close aria-label="Cerrar">${ic(I.close, 20)}</button></div>
    <p class="small">Encontré ${scanRows.length} ${scanRows.length === 1 ? 'movimiento' : 'movimientos'}. Corrige lo que haga falta y desmarca lo que no sea un gasto. La lectura puede equivocarse, sobre todo con montos y fechas.</p>
    ${scanRows.some((r) => r.on && !r.cat) ? `<div class="wb card" style="gap:4px;border-radius:22px"><b>${scanRows.filter((r) => r.on && !r.cat).length} por clasificar</b><span class="small" style="color:#5A626B">No reconocí a qué pertenecen. Elige la categoría y, si quieres, cambia la descripción para recordar qué fue.</span></div>` : ''}
    ${scanRows.map((r, i) => `<div class="gw card" style="gap:8px;padding:12px 14px;opacity:${r.on ? 1 : .6};${r.on && !r.cat ? 'border:2px dashed #fff' : ''}">
      <div class="row" style="gap:10px"><button class="dot ${r.on ? 'e2' : ''}" data-scanon="${i}" aria-label="Incluir">${r.on ? ic(I.check, 14) : ''}</button>
        <input data-scan="${i}.desc" value="${esc(r.desc)}" maxlength="60" style="flex:1;min-width:0;height:40px;border-radius:999px;border:1px solid rgba(255,255,255,.6);background:rgba(255,255,255,.14);color:#fff;font:inherit;font-size:15px;padding:0 14px"></div>
      <div class="row" style="gap:8px">
        <input data-scan="${i}.amount" inputmode="decimal" value="${r.amount}" style="width:96px;height:38px;border-radius:999px;border:1px solid rgba(255,255,255,.6);background:rgba(255,255,255,.14);color:#fff;font:inherit;font-size:15px;padding:0 12px">

        <input data-scan="${i}.date" type="date" value="${r.date}" style="flex:1;min-width:0;height:38px;border-radius:999px;border:1px solid rgba(255,255,255,.6);background:rgba(255,255,255,.14);color:#fff;font:inherit;font-size:13px;padding:0 8px"></div>
      <select data-scan="${i}.cat" aria-label="A qué pertenece" style="width:100%;height:38px;border-radius:999px;border:1px solid rgba(255,255,255,.6);background:rgba(255,255,255,.14);color:#fff;font:inherit;padding:0 10px"><option value="" ${r.cat ? '' : 'selected'} style="color:#2B3138">Por clasificar: ¿a qué pertenece?</option>${CATS.map((c) => `<option ${c === r.cat ? 'selected' : ''} style="color:#2B3138">${c}</option>`).join('')}</select>
      ${r.credit ? '<span class="small">Parece un ingreso o abono, por eso no está marcado.</span>' : r.dup ? '<span class="small">Ya tienes un gasto igual ese día; puede ser repetido.</span>' : ''}
    </div>`).join('')}
    <button class="go wb" data-act="scanSave" style="border:none"><span>Guardar ${n} ${n === 1 ? 'gasto' : 'gastos'} · ${fmt(tot)}</span><span class="circle" style="background:#2B3138;color:#fff">${ic(I.check, 20)}</span></button>
  </div>`);
}
function scanBank() {
  const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/*';
  inp.addEventListener('change', async () => {
    const f = inp.files && inp.files[0]; if (!f) return;
    showOverlay(`<div class="content" style="justify-content:center;align-items:center;text-align:center;gap:14px"><h2>Leyendo tu pantallazo…</h2><p class="small" id="ocrMsg">La primera vez tarda un poco más mientras se prepara el lector. Tu imagen no sale del iPhone.</p><div class="thin" style="width:70%"><i id="ocrBar" style="width:5%"></i></div></div>`);
    try {
      const T = await loadOCR();
      const w = await T.createWorker('spa', 1, { langPath: OCR_LANG, logger: (m) => { const b2 = $('#ocrBar'); if (b2 && m.progress != null) b2.style.width = Math.round(10 + m.progress * 90) + '%'; } });
      const { data } = await w.recognize(f);
      await w.terminate();
      scanRows = parseBankText(data.text);
      if (!scanRows.length) { closeOverlay(); return toast('No encontré montos en esa imagen. Prueba con un pantallazo más claro.'); }
      scanReview();
    } catch (e) { closeOverlay(); toast('No pude leer el pantallazo. Revisa tu conexión la primera vez.'); }
  });
  inp.click();
}

// ---------- sorpresa del día ----------
const FRASES = [
  'Lo que haces cada día pesa más que lo que haces de vez en cuando.',
  'Un paso pequeño hoy es un álbum completo en diciembre.',
  'Ahorrar también es una forma de cuidarte.',
  'No tienes que hacerlo perfecto, solo seguir.',
  'Tu yo de diciembre te va a agradecer lo de hoy.',
  'La calma también se construye: un aporte a la vez.',
  'Celebra lo que ya hiciste antes de mirar lo que falta.',
  'Tu energía es tu mejor inversión.',
  'Comprar con intención es un regalo para ti.',
  'Hoy cuenta. Aunque sea poquito.',
  'Lo importante primero, lo demás puede esperar.',
  'Eres la persona que está construyendo tu 2027.',
];
function surprise() {
  const today = isoDay(); const seed = Number(today.replace(/-/g, ''));
  const keys = [...S.goals.map((g) => g.id), 'portada', 'p-metas', 'p-semana'].filter((k) => photoURL[k]);
  const k = keys.length ? keys[seed % keys.length] : null;
  const nx = nextActions(1)[0];
  const ef = S.funds.find((f) => f.id === 'emergencia');
  const topShop = shopPlan().items[0];
  const bestG = S.goals.map((g) => ({ g, n: goalDone(g) })).sort((a, b) => b.n - a.n)[0];
  const st = gymStreak();
  const tips = [
    nx ? `Tu paso sugerido de hoy: <b>${esc(nx.a.t)}</b> (${esc(nx.g.name)}).` : '¡Completaste todo! Hoy toca disfrutar.',
    bestG && bestG.n ? `Ya llevas ${bestG.n} ${bestG.n === 1 ? 'paso' : 'pasos'} en tu meta <b>${esc(bestG.g.name)}</b>.` : '',
    topShop ? `Hoy podrías apartar $10 para <b>${esc(topShop.x.name)}</b>.` : '',
    `Gym esta semana: ${st.week} de ${S.settings.gymGoal}.${st.week < S.settings.gymGoal ? ' ¿Hoy toca?' : ' ¡Semana de racha!'}`,
    ef ? `Tu fondo de emergencia va en ${Math.round(Math.min(100, (ef.balance / ef.goal) * 100))}%. ${esc(fundETA(ef))}` : '',
    `Llevas ${totalDone()} de 64 pasos y una racha de ${streak()} ${streak() === 1 ? 'día' : 'días'}.`,
  ].filter(Boolean);
  showOverlay(`${k ? pic(k, 'bgimg') : ''}<span class="shade"></span><div class="content">
    <span class="pill gw">${ic(I.spark, 14)} Tu sorpresa de hoy</span>
    <h1 class="md">${FRASES[seed % FRASES.length]}</h1>
    <div class="gw card" style="gap:8px"><p>${tips[seed % tips.length]}</p></div>
    <button class="go wb" data-close style="border:none"><span>Empezar mi día</span><span class="circle" style="background:#2B3138;color:#fff">${ic(I.arrow, 20)}</span></button>
  </div>`);
  S.lastSurprise = today; save();
}

// ---------- descripción de un paso ----------
function noteEditor(gi, ai) {
  const g = S.goals[gi], a = g.actions[ai];
  showOverlay(`<div class="content" style="justify-content:flex-start;gap:14px">
    <div class="row between"><span class="pill gw">${esc(g.name)} · paso ${ai + 1}</span><button class="circle gw" data-close aria-label="Cerrar">${ic(I.close, 20)}</button></div>
    <label class="field">Paso<input id="ntT" value="${esc(a.t)}" maxlength="70" style="font-size:17px"></label>
    <label class="field">Fecha para hacerlo (opcional)<input id="ntDue" type="date" value="${a.due || ''}" style="font-size:16px"></label>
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
// Mi mes: historias del mes con tus fotos
let wrapM = null, wrapMode = 'month';
function storyShell(slides, keys) {
  wrapped.n = slides.length;
  const k = keys.length ? keys[wrapI % keys.length] : null;
  showOverlay(`${k ? pic(k, 'bgimg') : ''}<span class="shade"></span>
    <div class="content" data-wrap style="cursor:pointer">
      <div class="stories" style="position:absolute;top:0;left:0;right:0">${slides.map((_, j) => `<i class="${j <= wrapI ? 'on' : ''}"></i>`).join('')}</div>
      <button class="circle gw" data-close aria-label="Cerrar" style="position:absolute;top:16px;right:0">${ic(I.close, 20)}</button>
      ${slides[wrapI]()}
      <div class="row between small"><span>${wrapI + 1} / ${slides.length}</span><span>${wrapI === slides.length - 1 ? 'Toca para cerrar' : 'Toca ›››'}</span></div>
    </div>`);
}
const dayPhotos = (prefix) => Object.keys(photoURL).filter((k) => k.startsWith('day-' + prefix)).sort();
const collage = (ks) => ks.length ? `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px">${ks.slice(-9).map((k) => `<span style="position:relative;aspect-ratio:1/1;border-radius:16px;overflow:hidden;border:1px solid rgba(255,255,255,.6)"><img src="${photoURL[k]}" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover"></span>`).join('')}</div>` : '';
// Mi año: el resumen de fin de año
function yearWrapped() {
  const yr = String(wrapM || new Date().getFullYear());
  const mv = S.movements.filter((m) => m.date.startsWith(yr));
  const spentY = mv.filter((m) => m.type === 'gasto').reduce((a, m) => a + m.amount, 0), savedY = mv.filter((m) => m.type === 'aporte').reduce((a, m) => a + m.amount, 0);
  const byCat = {}; mv.filter((m) => m.type === 'gasto').forEach((m) => { byCat[m.cat] = (byCat[m.cat] || 0) + m.amount; });
  const cats = Object.entries(byCat).sort((a, b) => b[1] - a[1]).slice(0, 3);
  const acts = S.goals.flatMap((g) => g.actions.map((a) => ({ g, a }))).filter((x) => x.a.s === 2 && x.a.at && x.a.at.startsWith(yr));
  const full = S.goals.filter((g) => goalDone(g) === 8);
  const best = S.goals.map((g) => ({ g, n: goalDone(g) })).sort((a, b) => b.n - a.n)[0];
  const gd = gymDays(yr); const cnt = {}; gd.forEach((d) => S.gym[d].forEach((t) => { cnt[t] = (cnt[t] || 0) + 1; }));
  const fav = Object.entries(cnt).sort((a, b) => b[1] - a[1])[0]; const favT = fav && GYM.find((x) => x[0] === fav[0]);
  const bought = S.shop.filter((x) => x.bought && (x.boughtAt || '').startsWith(yr));
  const badges = Object.values(S.badges || {}).filter((d) => d.startsWith(yr)).length;
  const mph = dayPhotos(yr);
  const ef = S.funds.find((f) => f.id === 'emergencia');
  const slides = [
    () => `<p class="sub">${yr}</p><h1>Mi año</h1><p class="sub">Todo lo que construiste en ${yr}. Toca para avanzar.</p>`,
    () => `<p class="sub">Pasos completados</p><h1 style="font-size:120px">${acts.length}</h1><p class="sub">de 64 · ${full.length} ${full.length === 1 ? 'álbum completo' : 'álbumes completos'}${full.length ? ': ' + full.map((g) => esc(g.name)).join(', ') : ''}.</p>`,
    () => `<p class="sub">Tu meta estrella</p><h1 class="md">${best && best.n ? esc(best.g.name) : 'Mi 2027'}</h1><p class="sub">${best && best.n ? `${best.n} de 8 pasos.` : 'El año de empezar.'}</p>`,
    () => `<p class="sub">Lo que ahorraste</p><h1 class="md">${money(savedY)}</h1>${ef ? `<div class="thin" style="height:12px"><i style="height:12px;width:${Math.min(100, (ef.balance / ef.goal) * 100)}%"></i></div><p class="sub">Fondo de emergencia: ${fmt(ef.balance)} de ${fmt(ef.goal)}.</p>` : ''}`,
    () => `<p class="sub">Tu dinero en ${yr}</p><h1 class="md">${money(spentY)} gastados</h1>${cats.length ? `<div class="gw card" style="gap:8px">${cats.map(([c, v]) => `<div class="row between"><span>${esc(c)}</span><b>${money(v)}</b></div>`).join('')}</div>` : ''}`,
    () => `<p class="sub">Tu gym en ${yr}</p><h1 style="font-size:110px">${gd.length}</h1><p class="sub">${gd.length ? `días entrenando${favT ? `. Lo que más hiciste: ${favT[1]} (${fav[1]})` : ''}.` : 'Días de gym este año.'}</p>`,
    () => `<p class="sub">Compras con intención</p><h1 class="md">${bought.length} ${bought.length === 1 ? 'cosa tachada' : 'cosas tachadas'}</h1><p class="sub">${bought.slice(0, 5).map((x) => esc(x.name)).join(' · ')}</p>`,
    () => `<p class="sub">Tus recuerdos de ${yr}</p><h1 class="md">${mph.length ? `${mph.length} ${mph.length === 1 ? 'foto del día' : 'fotos del día'}` : 'Tu año en fotos'}</h1>${collage(mph)}`,
    () => `<p class="sub">Cierre de ${yr}</p><h1 class="md">${badges} ${badges === 1 ? 'logro' : 'logros'}</h1><p class="sub">Gracias por construir tu año, paso a paso. Lo que viene va a ser aún mejor.</p>`,
  ];
  const keys = ['p-semana', ...mph, ...S.goals.map((g) => g.id), 'portada'].filter((k, i, arr) => photoURL[k] && arr.indexOf(k) === i);
  storyShell(slides, keys);
}
function wrapped() {
  if (wrapMode === 'year') return yearWrapped();
  const mk = wrapM || monthKey(); const [yy, mm] = mk.split('-').map(Number); const mName = MESES[mm - 1];
  const mvs = monthMov(mk), sp = mvs.filter((m) => m.type === 'gasto'), ap = mvs.filter((m) => m.type === 'aporte');
  const spent = sp.reduce((a, m) => a + m.amount, 0), apT = ap.reduce((a, m) => a + m.amount, 0);
  const acts = S.goals.flatMap((g) => g.actions.map((a) => ({ g, a }))).filter((x) => x.a.s === 2 && x.a.at && x.a.at.slice(0, 7) === mk);
  const byCat = {}; sp.forEach((m) => { byCat[m.cat] = (byCat[m.cat] || 0) + m.amount; });
  const cats = Object.entries(byCat).sort((a, b) => b[1] - a[1]).slice(0, 3);
  const best = S.goals.map((g, i) => ({ g, i, n: acts.filter((x) => x.g === g).length })).sort((a, b) => b.n - a.n)[0];
  const ef = S.funds.find((f) => f.id === 'emergencia');
  const bought = S.shop.filter((x) => x.bought && (x.boughtAt || '').slice(0, 7) === mk);
  const nextM = MESES[mm % 12];
  // una foto distinta por historia: la de Mi mes, las de tus álbumes y la portada
  const keys = ['p-semana', ...dayPhotos(mk), best && best.n ? best.g.id : null, ...S.goals.map((g) => g.id), 'portada', 'p-celebra'].filter((k, i, arr) => k && photoURL[k] && arr.indexOf(k) === i);
  const slides = [
    () => `<p class="sub" style="text-transform:capitalize">${mName} ${yy}</p><h1>Mi mes</h1><p class="sub">Tu mes en historias. Toca para avanzar.</p>`,
    () => `<p class="sub">Pasos completados en ${mName}</p><h1 style="font-size:120px">${acts.length}</h1><p class="sub">${acts.length ? acts.slice(0, 4).map((x) => esc(x.a.t)).join(' · ') : 'Este mes fue de preparar. El próximo, un paso pequeño a la vez.'}</p>`,
    () => `<p class="sub">Tu álbum del mes</p><h1 class="md">${best && best.n ? esc(best.g.name) : 'Mi 2027'}</h1><p class="sub">${best && best.n ? `${best.n} ${best.n === 1 ? 'paso' : 'pasos'} este mes · ${goalDone(best.g)} de 8 en total.` : `Llevas ${totalDone()} de 64 pasos en el año.`}</p>`,
    () => `<p class="sub">Tu dinero en ${mName}</p><h1 class="md">${money(spent)} gastados</h1>${cats.length ? `<div class="gw card" style="gap:8px">${cats.map(([c, v]) => `<div class="row between"><span>${esc(c)}</span><b>${money(v)}</b></div>`).join('')}</div>` : '<p class="sub">Sin gastos registrados.</p>'}`,
    () => `<p class="sub">Tu ahorro en ${mName}</p><h1 class="md">${money(apT)} separados</h1>${ef ? `<div class="thin" style="height:12px"><i style="height:12px;width:${Math.min(100, (ef.balance / ef.goal) * 100)}%"></i></div><p class="sub">Fondo de emergencia: ${fmt(ef.balance)} de ${fmt(ef.goal)}. ${esc(fundETA(ef))}</p>` : ''}`,
    () => { const gd = gymDays(mk).length; return `<p class="sub">Tu gym en ${mName}</p><h1 style="font-size:110px">${gd}</h1><p class="sub">${gd ? `${gd === 1 ? 'día' : 'días'} entrenando. ¡Tu cuerpo te lo agradece!` : 'Este mes no hubo gym. El próximo, un día a la vez.'}</p>`; },
    () => `<p class="sub">Tu lista de compras</p><h1 class="md">${bought.length ? `${bought.length} ${bought.length === 1 ? 'cosa tachada' : 'cosas tachadas'}` : 'Nada tachado'}</h1><p class="sub">${bought.length ? bought.slice(0, 4).map((x) => esc(x.name)).join(' · ') : `Tienes ${S.shop.filter((x) => !x.bought).length} pendientes, en orden de prioridad.`}</p>`,
    ...(dayPhotos(mk).length ? [() => `<p class="sub">Tus recuerdos de ${mName}</p><h1 class="md">${dayPhotos(mk).length} ${dayPhotos(mk).length === 1 ? 'foto del día' : 'fotos del día'}</h1>${collage(dayPhotos(mk))}`] : []),
    () => `<p class="sub">Cierre de ${mName}</p><h1 class="md">${totalDone()} de 64 pasos</h1><p class="sub">Racha de ${streak()} ${streak() === 1 ? 'día' : 'días'}. Nos vemos en ${nextM}.</p>`,
  ];
  storyShell(slides, keys);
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
    S.movements.slice().sort((a, b) => a.date.localeCompare(b.date)).map((m) => [m.date, m.type, movLabel(m), m.amount, m.note]));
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
  if (d.scanon) { const r = scanRows[Number(d.scanon)]; r.on = !r.on; return scanReview(); }
  if (d.shop) return shopEditor(d.shop);
  if (d.shopphoto) { const id = d.shopphoto; if (shopDraft) shopRead(); return pickPhoto('shop-' + id, () => { render(); shopEditor(id); }, true); }
  if (d.shopkeep) { const x = S.shop.find((i) => i.id === d.shopkeep); if (x) { delete x.pauseUntil; save(); } closeOverlay(); toast('Pasó a tu lista'); return render(); }
  if (d.shopdrop) { S.shop = S.shop.filter((i) => i.id !== d.shopdrop); S.droppedWant = true; save(); toast('Fuera de la lista. ¡Dinero que se queda contigo!'); return render(); }
  if (d.shopset) { shopRead(); const [f, v] = d.shopset.split('.'); shopDraft[f] = Number(v); $$(`[data-shopset^="${f}."]`).forEach((b) => b.classList.toggle('on', b.dataset.shopset === d.shopset)); return; }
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
  if (d.delmov) { const m = S.movements.find((x) => x.id === d.delmov); if (m && confirm('¿Borrar este registro?')) { if (m.type === 'aporte') { if (m.shop) { const it = S.shop.find((x) => x.id === m.shop); if (it) it.saved = Math.max(0, (it.saved || 0) - m.amount); } else { const f = S.funds.find((x) => x.id === m.fund); if (f) f.balance -= m.amount; } } S.movements = S.movements.filter((x) => x !== m); save(); render(); } return; }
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
  if (d.day) { calSel = d.day; const [yy, mm] = d.day.split('-').map(Number); calM = new Date(yy, mm - 1, 1); closeOverlay(); return render(); }
  if (d.gymgoal) { S.settings.gymGoal = Math.max(1, Math.min(7, (S.settings.gymGoal || 4) + Number(d.gymgoal))); save(); return render(); }
  if (d.calf) { calFilter = d.calf; return render(); }
  if (d.dayphoto) { return pickPhoto('day-' + d.dayphoto, render, true); }
  if (d.setdue) { const [gi, ai] = d.setdue.split('.').map(Number); S.goals[gi].actions[ai].due = calSel; save(); closeOverlay(); toast('Paso agendado'); return render(); }
  if (d.gymday) { if (S.gym[d.gymday]) { if (S.gym[d.gymday].length && !confirm('¿Quitar este día de gym?')) return; delete S.gym[d.gymday]; } else S.gym[d.gymday] = []; save(); return render(); }
  if (d.gymtype) { const arr = S.gym[calSel]; if (!arr) return; const i = arr.indexOf(d.gymtype); if (i >= 0) arr.splice(i, 1); else arr.push(d.gymtype); save(); return render(); }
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
  if (d.wrap !== undefined) { if (ev.target.closest('[data-close]')) return; wrapI++; if (wrapI >= (wrapped.n || 7)) { wrapI = 0; return closeOverlay(); } return wrapped(); }
  switch (d.act) {
    case 'hide': S.settings.hide = !S.settings.hide; save(); document.body.classList.toggle('blurred', S.settings.hide); return;
    case 'wrapped': wrapI = 0; wrapM = null; wrapMode = 'month'; return wrapped();
    case 'yearWrap': wrapI = 0; wrapM = null; wrapMode = 'year'; return wrapped();
    case 'shopNew': return shopEditor(null);
    case 'stepToDay': {
      const groups = S.goals.map((g, gi) => ({ g, gi, list: g.actions.map((a, ai) => ({ a, ai })).filter((x) => x.a.s !== 2) })).filter((x) => x.list.length);
      return showOverlay(`<div class="content" style="justify-content:flex-start;gap:12px">
        <div class="row between"><h2>¿Qué paso haces el ${fmtDay(calSel)}?</h2><button class="circle gw" data-close aria-label="Cerrar">${ic(I.close, 20)}</button></div>
        ${groups.map(({ g, gi, list }) => `<p class="sec-title">${esc(g.name)}</p><div class="gw list">${list.map(({ a, ai }) => `<button class="li" data-setdue="${gi}.${ai}" style="width:100%;background:none;border:none;border-bottom:1px solid rgba(255,255,255,.28);color:#fff;font:inherit;text-align:left"><span class="grow">${esc(a.t)}${a.due ? `<span class="small" style="display:block">Ahora: ${fmtDay(a.due)}</span>` : ''}</span></button>`).join('')}</div>`).join('')}
      </div>`);
    }
    case 'scanBank': return scanBank();
    case 'scanSave': {
      const pend = scanRows.filter((r) => r.on && !r.cat).length;
      if (pend) return toast(`Te ${pend === 1 ? 'falta clasificar 1 gasto' : `faltan clasificar ${pend} gastos`}`);
      const ok = scanRows.filter((r) => r.on && r.amount > 0 && r.desc);
      ok.forEach((r) => S.movements.push({ id: uid(), type: 'gasto', amount: Math.round(r.amount * 100) / 100, cat: r.cat, date: r.date, note: r.desc }));
      save(); scanRows = []; closeOverlay(); toast(`${ok.length} ${ok.length === 1 ? 'gasto guardado' : 'gastos guardados'}`); return render();
    }
    case 'shopSave': {
      const x = shopRead(); if (!x.name) return toast('Escribe qué es'); if (isNaN(x.cost)) return toast('Escribe el precio en números');
      if (x.id) Object.assign(S.shop.find((i) => i.id === x.id), x);
      else {
        const it = { ...x, id: uid(), bought: false, at: isoDay(), saved: 0 };
        if (it.need === 1) { const d7 = new Date(); d7.setDate(d7.getDate() + 7); it.pauseUntil = isoDay(d7); toast('En pausa 7 días. Luego te pregunto si aún lo quieres.'); }
        S.shop.push(it);
      }
      save(); closeOverlay(); return render();
    }
    case 'shopSave2': {
      const x = S.shop.find((i) => i.id === shopDraft.id); if (!x) return;
      const amt = num($('#shS').value || ''); if (!amt) return toast('Escribe cuánto apartas');
      Object.assign(x, shopRead()); x.saved = (x.saved || 0) + amt;
      S.movements.push({ id: uid(), type: 'aporte', shop: x.id, amount: amt, date: isoDay(), note: x.name });
      save(); toast(`Apartaste ${fmt(amt)} para ${x.name}`); shopEditor(x.id); return render();
    }
    case 'shopPin': { const x = S.shop.find((i) => i.id === shopDraft.id); if (x) { x.pin = !x.pin; save(); } closeOverlay(); return render(); }
    case 'shopBought': {
      const x = S.shop.find((i) => i.id === shopDraft.id); if (!x) return;
      Object.assign(x, shopRead()); x.bought = true; x.boughtAt = isoDay(); x.pin = false;
      const rest = Math.max(0, x.cost - (x.saved || 0));
      if (rest > 0 && confirm(`¿Registrar ${fmt(rest)} como gasto de hoy (Compras)?${x.saved ? ` Ya tenías ${fmt(x.saved)} apartado.` : ''} Cambia el precio antes si pagaste otro monto.`)) S.movements.push({ id: uid(), type: 'gasto', amount: rest, cat: 'Compras', date: isoDay(), note: x.name });
      save(); closeOverlay(); toast('¡Tachado de la lista!'); return render();
    }
    case 'shopUnbuy': { const x = S.shop.find((i) => i.id === shopDraft.id); if (x) { x.bought = false; save(); } closeOverlay(); return render(); }
    case 'shopDel': { if (!confirm('¿Borrar de la lista?')) return; removePhoto('shop-' + shopDraft.id); S.shop = S.shop.filter((i) => i.id !== shopDraft.id); save(); closeOverlay(); return render(); }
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
      a.d = $('#ntD').value.trim().slice(0, 1000); a.due = $('#ntDue').value || null; save(); closeOverlay(); toast('Guardado'); return render();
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
        S.lastBackup = isoDay(); save();
        download(`mi2027-respaldo-${isoDay()}.json`, JSON.stringify(Object.assign({}, S, { photos })), 'application/json');
        setTimeout(render, 600);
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
          S = Object.assign(freshState(), data); S.framing = S.framing || {}; S.shop = S.shop || []; S.gym = S.gym || {}; save();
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
  if (d.scan) { const [i, f] = d.scan.split('.'); const r = scanRows[Number(i)]; if (!r) return; if (f === 'amount') { const v = num(t.value); if (!isNaN(v)) r.amount = v; } else r[f] = t.value.trim(); if (f === 'cat') scanReview(); return; }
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
  checkBadges();
  app.innerHTML = fn(arg);
  drawNav(route === 'mandala' ? 'metas' : route === 'ajustes' ? 'inicio' : route === 'compras' ? 'dinero' : route);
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
  if (S.settings.surprise === undefined) { S.settings.surprise = true; save(); }
  const daily = () => { if (S.settings.surprise && S.onboarded && S.lastSurprise !== isoDay() && overlay.hidden) surprise(); };
  if (!S.onboarded) welcome();
  else if (S.settings.wrapped && ((new Date().getMonth() === 11 && new Date().getDate() === 31) || new Date().getMonth() === 0) && S.lastYearly !== String(new Date().getMonth() === 0 ? new Date().getFullYear() - 1 : new Date().getFullYear()) && S.days.some((d) => d.startsWith(String(new Date().getMonth() === 0 ? new Date().getFullYear() - 1 : new Date().getFullYear())))) {
    const yr = new Date().getMonth() === 0 ? new Date().getFullYear() - 1 : new Date().getFullYear();
    S.lastYearly = String(yr); save(); wrapI = 0; wrapM = yr; wrapMode = 'year';
    if (!(S.lock && S.lock.on)) wrapped(); else showLock.after = () => wrapped();
  }
  else if (S.settings.wrapped && new Date().getDate() <= 7) {
    // primer día que abres en un mes nuevo: tus historias del mes que terminó
    const prev = monthKey(addMonths(-1));
    if (S.lastMonthly !== prev && S.days.some((d) => d.startsWith(prev))) { S.lastMonthly = prev; save(); wrapI = 0; wrapM = prev; wrapMode = 'month'; if (!(S.lock && S.lock.on)) wrapped(); else showLock.after = () => wrapped(); }
  }
  if (S.lock && S.lock.on) { const prevAfter = showLock.after; showLock.after = () => { if (prevAfter) prevAfter(); daily(); }; } else daily();
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
})();
