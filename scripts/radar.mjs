// radar.mjs · JSpace · vigía de noticias grandes, gratis (Kazuo, 4 nov 2026). Lo corre .github/workflows/radar.yml
// cada 2 horas, sin Claude: lee RSS (Anime News Network, Anime Corner, MyAnimeList y Natalie) y las cuentas oficiales de X de radar.json → "x" (fxtwitter), y busca los nombres de noticias/radar.json. Si encuentra algo nuevo, avisa al grupo con «🔥 ¿Lo
// armo?» y un botón; solo si alguien toca «Ármalo» trabaja Claude (el bot lo manda a la rutina como un link más).
// Sin prioridad para Colombia ni prensa colombiana (Kazuo, 25 nov 2026: llegaban notas como «alias Manga»). Máximo 3 avisos por vuelta y 6 al día, para no llenar el chat.
//   node scripts/radar.mjs            → avisa al grupo (necesita TELEGRAM_TOKEN y TELEGRAM_CHAT_ID)
//   node scripts/radar.mjs --prueba   → solo muestra lo que avisaría
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { radarAno } from './ano-radar.mjs';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');
const ESTADO = join(RAIZ, 'noticias', 'entrada', 'radar.json');
const LISTA = JSON.parse(readFileSync(join(RAIZ, 'noticias', 'radar.json'), 'utf8'));
const PRUEBA = process.argv.includes('--prueba');
const { TELEGRAM_TOKEN: TOKEN, TELEGRAM_CHAT_ID = '' } = process.env;
const GRUPO = TELEGRAM_CHAT_ID.split(',').map((s) => s.trim()).find((c) => c.startsWith('-'));
const gn = (q, hl, gl) => `https://news.google.com/rss/search?q=${encodeURIComponent(q)}&hl=${hl}&gl=${gl}&ceid=${gl}:${hl}`;
const FUENTES = [
  ['Anime News Network', 'https://www.animenewsnetwork.com/all/rss.xml?ann-edition=w'],
  ['Anime Corner', 'https://animecorner.me/feed/'],
  ['MyAnimeList', 'https://myanimelist.net/rss/news.xml'],
  ['Natalie', gn('site:natalie.mu when:1d', 'ja', 'JP')],
];
const norm = (t) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
// palabras latinas con límite de palabra («Ado» no debe salir de «eliminados»); japonés, por coincidencia simple
const tiene = (t, lista) => lista.find((k) => {
  const n = norm(k), x = norm(t);
  if (!/^[a-z0-9' .-]+$/.test(n)) return x.includes(n);
  return new RegExp(`(^|[^a-z0-9])${n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^a-z0-9]|$)`).test(x);
});
const limpia = (t) => t.replace(/<!\[CDATA\[|\]\]>/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&#039;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').trim();

// la primera vez solo memoriza lo que ya hay (sin avisar): el radar es para lo que salga de aquí en adelante
const PRIMERA = !existsSync(ESTADO);
const estado = PRIMERA ? { vistos: {}, pendientes: {}, dia: '', avisos: 0 } : JSON.parse(readFileSync(ESTADO, 'utf8'));
const hoy = new Date(Date.now() - 5 * 3600e3).toISOString().slice(0, 10);
if (estado.dia !== hoy) { estado.dia = hoy; estado.avisos = 0; }
const ya = readFileSync(join(RAIZ, 'noticias', 'publicadas.md'), 'utf8').toLowerCase();

const hallazgos = [];
for (const [fuente, url] of FUENTES) {
  let xml = '';
  try { const r = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (compatible; JSpaceRadar/1.0)' } }); xml = r.ok ? await r.text() : ''; if (!r.ok) console.log(`${fuente}: ${r.status}`); }
  catch (e) { console.log(`${fuente}: ${e.message}`); }
  for (const it of xml.split(/<item[\s>]/).slice(1)) {
    const titulo = limpia((it.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || '');
    const link = limpia((it.match(/<link>([\s\S]*?)<\/link>/) || [])[1] || '');
    const fecha = new Date(limpia((it.match(/<pubDate>([\s\S]*?)<\/pubDate>/) || [])[1] || '') || Date.now());
    if (!titulo || Date.now() - fecha > 12 * 3600e3) continue; // solo lo de las últimas 12 h
    const clave = createHash('sha1').update(titulo.replace(/ - [^-]+$/, '')).digest('hex').slice(0, 10);
    if (estado.vistos[clave] || ya.includes(link.toLowerCase())) continue;
    const nombre = tiene(titulo, LISTA.nombres);
    // solo un nombre de la lista y algo que pase de verdad (sin regla especial para Colombia)
    if (!(nombre && tiene(titulo, LISTA.importante))) continue;
    hallazgos.push({ clave, titulo, link, fuente, nombre });
  }
}
// Cuentas oficiales de X (Kazuo, 11 dic 2026): estudios, editoriales y artistas anuncian ahí antes que los medios.
// Gratis y sin cuenta por api.fxtwitter.com/2/profile/<cuenta>/media (solo tuits con foto o video, que es como
// anuncian). fxtwitter no resuelve todas las cuentas: la que falla se salta sin romper la vuelta. Lista y palabras en
// noticias/radar.json → "x". La primera vez que se lee una cuenta solo memoriza; máx. 3 avisos de X al día (dentro de los 6).
const X = LISTA.x || {};
estado.x ??= {};
if (estado.diaX !== hoy) { estado.diaX = hoy; estado.avisosX = 0; }
for (const { cuenta, nombre } of X.cuentas || []) {
  let res = [];
  try {
    const r = await fetch(`https://api.fxtwitter.com/2/profile/${cuenta}/media`, { headers: { 'User-Agent': 'Mozilla/5.0 (compatible; JSpaceRadar/1.0)' } });
    res = r.ok ? (await r.json()).results || [] : []; if (!r.ok) console.log(`X @${cuenta}: ${r.status}`);
  } catch (e) { console.log(`X @${cuenta}: ${e.message}`); }
  if (!res.length) continue;
  const nueva = !estado.x[cuenta] && !PRUEBA; estado.x[cuenta] = new Date().toISOString();
  for (const t of res) {
    if (t.author?.screen_name?.toLowerCase() !== cuenta.toLowerCase()) continue; // sin retuits
    const clave = `x${t.id}`;
    if (estado.vistos[clave] || Date.now() - new Date(t.created_at) > 12 * 3600e3) continue;
    const texto = (t.text || '').replace(/https?:\/\/\S+/g, '').trim();
    if (nueva) { estado.vistos[clave] = new Date().toISOString(); continue; }
    if (!tiene(texto, X.claves || [])) continue;
    const linea = texto.split('\n').map((l) => l.trim()).find((l) => l.replace(/[#【】\s]/g, '').length > 8) || texto;
    hallazgos.push({ clave, titulo: linea.slice(0, 140), texto: texto.slice(0, 700), link: `https://x.com/${cuenta}/status/${t.id}`, fuente: `X @${cuenta}`, nombre, x: true });
  }
}
// lo de X va primero: es lo que llega antes que los medios
hallazgos.sort((a, b) => !!b.x - !!a.x);
// un solo aviso por nombre en cada vuelta
const vistos = new Set(), avisar = [];
// 9 nov 2026: la misma noticia con otro titular en otra fuente salía como aviso nuevo en la vuelta siguiente
const palabras = (t) => new Set(norm(t.replace(/ - [^-]+$/, '')).split(/[^p{L}p{N}]+/u).filter((p) => p.length > 2 || /d/.test(p)));
const parecidos = (a, b) => { const x = palabras(a), y = palabras(b), c = [...x].filter((p) => y.has(p)).length; return c >= 3 && c / Math.min(x.size, y.size) >= 0.6; };
const yaAvisado = (h) => [...Object.values(estado.pendientes), ...avisar].some((p) => parecidos(p.titulo, h.titulo));
for (const h of hallazgos) {
  estado.vistos[h.clave] = new Date().toISOString();
  if (yaAvisado(h)) { console.log(`repetida, no aviso: ${h.titulo}`); continue; }
  if (PRIMERA || avisar.length >= 3 || estado.avisos + avisar.length >= 6) continue;
  if (h.x && estado.avisosX + avisar.filter((a) => a.x).length >= 3) continue;
  const k = norm(h.nombre || h.titulo);
  if (vistos.has(k)) continue;
  vistos.add(k); avisar.push(h);
}
for (const h of avisar) {
  // los links de Google Noticias son larguísimos: en el chat va solo la fuente (la rutina sí recibe el link)
  const texto = `🔥 Salió algo de ${h.nombre}\n${h.titulo}\n(${h.fuente})${h.link.includes('news.google.com') ? '' : ` ${h.link}`}\n¿Lo armo?`;
  console.log(texto.replace(/\n/g, ' · '));
  if (PRUEBA || !TOKEN || !GRUPO) continue;
  estado.pendientes[h.clave] = { titulo: h.titulo, link: h.link, fuente: h.fuente, fecha: new Date().toISOString(), ...(h.x ? { texto: h.texto } : {}) };
  if (h.x) estado.avisosX++;
  await fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({
    chat_id: GRUPO, text: texto, disable_web_page_preview: true,
    reply_markup: { inline_keyboard: [[{ text: '✅ Ármalo', callback_data: `radar:${h.clave}` }, { text: '❌ No', callback_data: `radarno:${h.clave}` }]] },
  }) });
  estado.avisos++;
}
// limpieza: vistos de más de 7 días y pendientes de más de 2 días
for (const [k, v] of Object.entries(estado.vistos)) if (Date.now() - new Date(v) > 7 * 86400e3) delete estado.vistos[k];
for (const [k, v] of Object.entries(estado.pendientes)) if (Date.now() - new Date(v.fecha) > 2 * 86400e3) delete estado.pendientes[k];
// novedades de ano para el grupo del fanclub (scripts/ano-radar.mjs); su estado va en estado.ano
try { await radarAno(estado, { TOKEN, PRUEBA, GRUPO }); } catch (e) { console.log(`ano · error: ${e.message}`); }
if (!PRUEBA) writeFileSync(ESTADO, JSON.stringify(estado, null, 2));
console.log(`${hallazgos.length} hallazgo(s), ${avisar.length} aviso(s)`);
