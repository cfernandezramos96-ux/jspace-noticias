// kazuotv-cal.mjs · ElKazuoTV · el calendario de contenido de Kazuo en el bot de JSpace (Kazuo, 9 dic 2026).
// El calendario de verdad vive en un artifact de Claude (https://claude.ai/artifact/U6x6R4VQGqqdLXrHr8f3Vf), que solo
// Claude puede escribir. Para que el bot lo lea y lo cambie hay un puente con dos archivos CIFRADOS (el repo es público):
//   noticias/kazuotv/calendario.enc  copia del calendario (fecha, hora, formato, pilar, título y estado de cada pieza)
//   noticias/kazuotv/cambios.enc     estados que Kazuo cambió por el bot y que aún no pasan al artifact
// Cada noche la tarea local «kazuotv-leyendas» (Claude) lee cambios.enc, los aplica al artifact y vuelve a exportar
// calendario.enc. Cifrado AES-256-GCM con la clave KAZUOTV_CAL_KEY (secreto de GitHub; en el PC, en el archivo .cal-key
// de la skill elkazuotv). La clave nunca se imprime.
// Uso en el PC:  node scripts/kazuotv-cal.mjs cambios          → imprime en JSON los cambios pendientes
//                node scripts/kazuotv-cal.mjs exportar <json>   → cifra el calendario, vacía cambios y lo sube a GitHub
// En el bot lo usa telegram.mjs: import { esComando, atiende } from './kazuotv-cal.mjs'.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createCipheriv, createDecipheriv, randomBytes } from 'node:crypto';
import { execSync } from 'node:child_process';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIR = join(RAIZ, 'noticias', 'kazuotv');
const CAL = join(DIR, 'calendario.enc');
const CAMBIOS = join(DIR, 'cambios.enc');
const LINK = 'https://claude.ai/artifact/U6x6R4VQGqqdLXrHr8f3Vf';
const ARCHIVO_CLAVE = 'C:/Users/kazuo/.claude/skills/elkazuotv/.cal-key';
const ESTADOS = ['idea', 'escrito', 'grabado', 'editado', 'subido'];
const PILAR = { cruce: '🔴', bandas: '🔵', nostalgia: '🟡', vivo: '🟢' };
const FMT = { Reel: '▶️', Trial: '🎙️', Carrusel: '🖼️', Historia: '⭕' };
const DIAS = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];

function clave() {
  const b64 = process.env.KAZUOTV_CAL_KEY || (existsSync(ARCHIVO_CLAVE) ? readFileSync(ARCHIVO_CLAVE, 'utf8').trim() : '');
  const k = Buffer.from(b64, 'base64');
  return k.length === 32 ? k : null;
}
function cifra(obj) {
  const k = clave(); if (!k) throw new Error('falta la clave KAZUOTV_CAL_KEY');
  const iv = randomBytes(12), c = createCipheriv('aes-256-gcm', k, iv);
  const datos = Buffer.concat([c.update(JSON.stringify(obj), 'utf8'), c.final()]);
  return Buffer.concat([iv, c.getAuthTag(), datos]).toString('base64') + '\n';
}
function descifra(ruta, vacio) {
  if (!existsSync(ruta)) return vacio;
  const k = clave(); if (!k) throw new Error('falta la clave KAZUOTV_CAL_KEY');
  const b = Buffer.from(readFileSync(ruta, 'utf8').trim(), 'base64');
  const d = createDecipheriv('aes-256-gcm', k, b.subarray(0, 12)); d.setAuthTag(b.subarray(12, 28));
  return JSON.parse(Buffer.concat([d.update(b.subarray(28)), d.final()]).toString('utf8'));
}
const guarda = (ruta, obj) => { mkdirSync(DIR, { recursive: true }); writeFileSync(ruta, cifra(obj)); };

// fechas en hora de Bogotá (UTC−5, sin horario de verano)
const hoyBogota = () => new Date(Date.now() - 5 * 3600e3).toISOString().slice(0, 10);
const suma = (iso, n) => { const d = new Date(iso + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const lunesDe = (iso) => { const d = new Date(iso + 'T12:00:00Z'); return suma(iso, -((d.getUTCDay() + 6) % 7)); };
const dia = (iso) => { const d = new Date(iso + 'T12:00:00Z'); return `${DIAS[d.getUTCDay()]} ${d.getUTCDate()}`; };
const norm = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

// las piezas de esta semana y la siguiente, numeradas: los números de /semana son los que usan /grabado, /editado…
function lista(cal) {
  const ini = lunesDe(hoyBogota()), fin = suma(ini, 13);
  return cal.piezas.filter((p) => p.fecha && p.fecha >= ini && p.fecha <= fin)
    .sort((a, b) => (a.fecha + (a.hora || '99')).localeCompare(b.fecha + (b.hora || '99')));
}
const linea = (p, n) => `${n}. ${dia(p.fecha)}${p.hora ? ' ' + p.hora : ''} · ${FMT[p.formato] || ''} ${p.titulo} ${PILAR[p.pilar] || ''} — ${p.estado === 'subido' ? '✅ subido' : p.estado}`;

export const esComando = (texto) => /^\/(semana|hoy|calendario|cal|idea|escrito|grabado|editado|subido)(@\w+)?\b/i.test(texto.trim());

// responde un comando de calendario; devuelve los parámetros de sendMessage (sin chat_id)
export function atiende(texto) {
  const boton = { reply_markup: { inline_keyboard: [[{ text: '📅 Abrir el calendario', url: LINK }]] } };
  if (!clave()) return { text: '⚠️ Me falta la clave del calendario (secreto KAZUOTV_CAL_KEY en GitHub).', ...boton };
  const cal = descifra(CAL, null);
  if (!cal) return { text: 'Todavía no tengo una copia del calendario: se crea esta noche, cuando Claude lo exporte.', ...boton };
  const [cmd, ...resto] = texto.trim().split(/\s+/);
  const c = cmd.slice(1).replace(/@\w+$/, '').toLowerCase();
  const piezas = lista(cal);
  const pie = `\n\nCopia del ${cal.actualizado?.slice(0, 10) || '?'}. Para cambiar un estado: /grabado 3 (o /grabado toshiki).`;

  if (c === 'calendario' || c === 'cal') return { text: '📅 Tu calendario de ElKazuoTV:', ...boton };

  if (c === 'hoy') {
    const h = hoyBogota(), m = suma(h, 1);
    const de = (f) => piezas.map((p, i) => [p, i + 1]).filter(([p]) => p.fecha === f);
    const bloque = (titulo, xs) => `${titulo}\n${xs.length ? xs.map(([p, n]) => linea(p, n)).join('\n') : 'Nada programado.'}`;
    return { text: `${bloque('📍 HOY', de(h))}\n\n${bloque('⏭️ MAÑANA', de(m))}${pie}`, ...boton };
  }

  if (c === 'semana') {
    const ini = lunesDe(hoyBogota()), sig = suma(ini, 7);
    const parte = (desde, hasta) => piezas.map((p, i) => [p, i + 1]).filter(([p]) => p.fecha >= desde && p.fecha < hasta).map(([p, n]) => linea(p, n));
    const a = parte(ini, sig), b = parte(sig, suma(sig, 7));
    return { text: `🗓️ ESTA SEMANA (${dia(ini)} a ${dia(suma(ini, 6))})\n${a.join('\n') || 'Nada programado.'}\n\n➡️ LA PRÓXIMA\n${b.join('\n') || 'Nada programado.'}${pie}`, ...boton };
  }

  // /grabado 3 · /editado toshiki
  const arg = resto.join(' ').trim();
  if (!arg) return { text: `Dime cuál: /${c} 3 (el número de /semana) o /${c} toshiki.` };
  let p = /^\d+$/.test(arg) ? piezas[Number(arg) - 1] : null;
  if (!p) {
    const a = norm(arg), hits = piezas.filter((x) => norm(x.titulo).includes(a));
    if (hits.length > 1) return { text: `Hay varias con «${arg}»:\n${hits.map((x) => linea(x, piezas.indexOf(x) + 1)).join('\n')}\nUsa el número.` };
    p = hits[0];
  }
  if (!p) return { text: `No encontré «${arg}» en esta semana ni en la próxima. Mira /semana.` };
  const antes = p.estado;
  if (antes === c) return { text: `«${p.titulo}» ya está como ${c}.` };
  p.estado = c;
  guarda(CAL, cal);
  const cambios = descifra(CAMBIOS, []);
  cambios.push({ id: p.id, estado: c, titulo: p.titulo, cuando: new Date().toISOString() });
  guarda(CAMBIOS, cambios);
  return { text: `✅ ${p.titulo}: ${antes} → ${c}.\nSe ve en el calendario esta noche, cuando Claude lo sincronice.`, ...boton };
}

// --- uso en el PC (la tarea de la noche) ---
const [, archivo, orden, entrada] = process.argv;
if (archivo && archivo.replace(/\\/g, '/').endsWith('scripts/kazuotv-cal.mjs')) {
  if (orden === 'cambios') {
    console.log(JSON.stringify(descifra(CAMBIOS, []), null, 1));
  } else if (orden === 'exportar') {
    if (!entrada) { console.error('uso: exportar <piezas.json>'); process.exit(1); }
    const crudo = JSON.parse(readFileSync(entrada, 'utf8'));
    const docs = Array.isArray(crudo) ? crudo : crudo.piezas || crudo.documents || [];
    const piezas = docs.map((d) => ({ id: d.id, ...(d.data || d) }))
      .filter((p) => !p.banco && p.fecha)
      .map(({ id, fecha, hora, formato, pilar, titulo, estado }) => ({ id, fecha, hora: hora || '', formato, pilar, titulo, estado: ESTADOS.includes(estado) ? estado : 'idea' }));
    guarda(CAL, { actualizado: new Date().toISOString(), piezas });
    guarda(CAMBIOS, []);
    const git = (c) => execSync(`git ${c}`, { cwd: RAIZ, stdio: 'pipe' }).toString();
    git('add noticias/kazuotv');
    if (git('diff --cached --name-only -- noticias/kazuotv').trim()) {
      git('commit -q -m "ElKazuoTV: calendario" -- noticias/kazuotv');
      for (let i = 0; i < 4; i++) { try { git('pull -q --rebase --autostash'); git('push -q'); break; } catch (e) { if (i === 3) throw e; } }
    }
    console.log(`exportadas ${piezas.length} piezas`);
  } else {
    console.log('uso: node scripts/kazuotv-cal.mjs cambios | exportar <piezas.json>');
  }
}
