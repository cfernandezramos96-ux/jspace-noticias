// ano-radar.mjs · AnoFanclub Latam · vigía gratis de novedades de ano (Kazuo, 11 dic 2026). Lo llama scripts/radar.mjs
// en cada vuelta (cada 2 h), sin Claude. X no se puede leer gratis desde un bot, así que mira las fuentes que repiten lo
// que ella anuncia: las noticias de Toy's Factory (su disquera), su canal oficial de YouTube y Google Noticias en
// japonés. Lo que solo sale en X lo pega el fanclub en su grupo (el bot lee el tuit).
// Avisa al grupo del fanclub (noticias/ano/config.json → "grupo") con «✅ Ármalo» / «❌ No»; máximo 5 por vuelta y 14
// al día. Su estado va dentro de noticias/entrada/radar.json, en "ano" (el workflow del radar ya guarda ese archivo).
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');
// sus dos canales (Kazuo, 13 dic 2026: el fanclub es un «ping» de todo su contenido): música y vlogs
const CANALES = [['UC2tN8yIRVdZ8-Ig2REhPPWg', 'YouTube oficial'], ['UCydF38xcClwFlY4Po3Hx1fw', 'あのちゅーる (vlogs)']];
const gn = (q) => `https://news.google.com/rss/search?q=${encodeURIComponent(q)}&hl=ja&gl=JP&ceid=JP:ja`;
const limpia = (t) => t.replace(/<!\[CDATA\[|\]\]>/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&#039;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/<[^>]+>/g, '').trim();
const hash = (t) => createHash('sha1').update(t).digest('hex').slice(0, 10);
// «ano» como palabra (no «piano», «Anothers») o «あのちゃん»; «あの» sola es una palabra común en japonés
const esDeAno = (t) => /(^|[^a-z])ano([^a-z]|$)/i.test(t) || t.includes('あのちゃん');

async function lee(url) {
  try { const r = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (compatible; AnoFanclubRadar/1.0)' } }); if (r.ok) return await r.text(); console.log(`ano · ${url.slice(0, 60)}: ${r.status}`); }
  catch (e) { console.log(`ano · ${url.slice(0, 60)}: ${e.message}`); }
  return '';
}

async function hallazgos() {
  const out = [];
  // 1. noticias oficiales de Toy's Factory (la página trae las más nuevas arriba)
  const tf = await lee('https://www.toysfactory.co.jp/artist/ano/news');
  for (const m of tf.matchAll(/href="(?:https:\/\/www\.toysfactory\.co\.jp)?\/artist\/ano\/news\/detail\/(\d+)">([^<]{6,})<\/a>/g))
    if (!out.some((x) => x.clave === `tf${m[1]}`)) out.push({ clave: `tf${m[1]}`, titulo: limpia(m[2]), link: `https://www.toysfactory.co.jp/artist/ano/news/detail/${m[1]}`, fuente: "Toy's Factory (oficial)" });
  // 2. videos nuevos de su canal oficial
  for (const [canal, nombre] of CANALES) for (const e of (await lee(`https://www.youtube.com/feeds/videos.xml?channel_id=${canal}`)).split('<entry>').slice(1)) {
    const id = (e.match(/<yt:videoId>(.*?)<\/yt:videoId>/) || [])[1], titulo = limpia((e.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || '');
    const fecha = new Date((e.match(/<published>(.*?)<\/published>/) || [])[1] || 0);
    if (id && Date.now() - fecha < 3 * 86400e3) out.push({ clave: `yt${id}`, titulo: `🎬 ${titulo}`, link: `https://www.youtube.com/watch?v=${id}`, fuente: nombre, yt: true,
      // la descripción del video va en el pedido: con ella (y el título) se arma el resumen, sin copiar nada a mano
      desc: limpia((e.match(/<media:description>([\s\S]*?)<\/media:description>/) || [])[1] || '').slice(0, 1500) });
  }
  // 3. prensa japonesa (Natalie, Oricon, Billboard Japan, Real Sound…) por Google Noticias
  // no solo noticias: TV, radio, dramas, revistas, entrevistas, publicidad, eventos, todo lo de ano (Kazuo, 13 dic 2026)
  for (const q of ['あのちゃん when:1d', '"ano" (あの OR あのちゃん) when:1d', 'あのちゃん (出演 OR テレビ OR 番組 OR ラジオ) when:1d',
    'あのちゃん (ドラマ OR 映画 OR 声優 OR 主演) when:1d', 'あのちゃん (雑誌 OR 表紙 OR インタビュー OR グラビア) when:1d',
    'あのちゃん (CM OR コラボ OR イベント OR ライブ) when:1d']) {
    const xml = await lee(gn(q));
    for (const it of xml.split(/<item[\s>]/).slice(1)) {
      const titulo = limpia((it.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || '');
      const link = limpia((it.match(/<link>([\s\S]*?)<\/link>/) || [])[1] || '');
      const fecha = new Date(limpia((it.match(/<pubDate>([\s\S]*?)<\/pubDate>/) || [])[1] || '') || Date.now());
      if (!titulo || Date.now() - fecha > 24 * 3600e3 || !esDeAno(titulo)) continue;
      out.push({ clave: `gn${hash(titulo.replace(/ - [^-]+$/, ''))}`, titulo, link, fuente: (titulo.match(/ - ([^-]+)$/) || [])[1] || 'Google Noticias' });
    }
  }
  return out;
}

// estado = el objeto de noticias/entrada/radar.json (radar.mjs lo guarda al final)
export async function radarAno(estado, { TOKEN, PRUEBA, GRUPO }) {
  const cfg = existsSync(join(RAIZ, 'noticias', 'ano', 'config.json')) ? JSON.parse(readFileSync(join(RAIZ, 'noticias', 'ano', 'config.json'), 'utf8')) : {};
  const primera = !estado.ano;
  const a = estado.ano ||= { vistos: {}, pendientes: {}, dia: '', avisos: 0 };
  const hoy = new Date(Date.now() - 5 * 3600e3).toISOString().slice(0, 10);
  if (a.dia !== hoy) { a.dia = hoy; a.avisos = 0; }
  const nuevos = (await hallazgos()).filter((h) => !a.vistos[h.clave]);
  const norm = (t) => t.toLowerCase().replace(/ - [^-]+$/, '').replace(/[^\p{L}\p{N}]+/gu, '');
  const avisar = [];
  for (const h of nuevos) {
    a.vistos[h.clave] = new Date().toISOString();
    // la primera vez solo memoriza lo que ya hay; luego, sin repetir la misma nota con otro titular
    if (primera || (!h.yt && (avisar.length >= 5 || a.avisos + avisar.length >= 14))) continue;
    if ([...avisar, ...Object.values(a.pendientes)].some((p) => norm(p.titulo).slice(0, 24) === norm(h.titulo).slice(0, 24))) continue;
    avisar.push(h);
  }
  for (const h of avisar) {
    const texto = `${h.yt ? '📺 Video nuevo' : '🔥 Novedad'} de ano · ${h.fuente}\n${h.titulo}${h.link.includes('news.google.com') ? '' : `\n${h.link}`}\n¿La armo para el fanclub?`;
    console.log('ano · ' + texto.replace(/\n/g, ' · '));
    if (PRUEBA || !TOKEN || !(cfg.grupo || GRUPO)) continue;
    a.pendientes[h.clave] = { titulo: h.titulo, link: h.link, fuente: h.fuente, ...(h.desc ? { desc: h.desc } : {}), fecha: new Date().toISOString() };
    await fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({
      chat_id: cfg.grupo || GRUPO, text: texto, disable_web_page_preview: true,
      reply_markup: { inline_keyboard: [[{ text: '✅ Ármalo', callback_data: `anoradar:${h.clave}` }, { text: '❌ No', callback_data: `radarno:${h.clave}` }]] },
    }) });
    a.avisos++;
  }
  for (const [k, v] of Object.entries(a.vistos)) if (Date.now() - new Date(v) > 14 * 86400e3) delete a.vistos[k];
  for (const [k, v] of Object.entries(a.pendientes)) if (Date.now() - new Date(v.fecha) > 3 * 86400e3) delete a.pendientes[k];
  if (!cfg.grupo) console.log('ano · sin grupo propio: avisa en el grupo de JSpace (Kazuo, 11 dic 2026)');
  console.log(`ano · ${nuevos.length} nuevo(s), ${avisar.length} aviso(s)${primera ? ' (primera vuelta: solo memoriza)' : ''}`);
}
