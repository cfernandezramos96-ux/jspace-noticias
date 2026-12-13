// ano-render.mjs · AnoFanclub Latam (@anofanclub.latam) · noticia.json → piezas bilingües ES/PT con la plantilla
// «Collage de revista» del fanclub (plantilla/ano/plantilla.html). Kazuo, 11 dic 2026.
//   node scripts/ano-render.mjs noticias/ano/<carpeta>
// Sale en la carpeta: slide-NN.jpg (1080×1350), y si noticia.json trae "reel": reel-marco.png, reel.jpg (vista) y
// reel.mp4 (1080×1920, el video de la noticia en tarjeta sobre el mismo video desenfocado, audio a −14 LUFS);
// además hoja.png para revisar todo de un vistazo. Si un texto se sale de la zona segura, lo dice y termina con código 3
// (las piezas igual se generan, pero hay que acortar el texto antes de mandar el preview).
// El fanclub sube las piezas a mano: esto NO publica nada.
import { chromium } from 'playwright';
import { readFileSync, readdirSync, unlinkSync, existsSync, writeFileSync } from 'node:fs';
import { resolve, join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';

const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const carpeta = process.argv[2] && resolve(process.argv[2]);
if (!carpeta) { console.error('uso: node scripts/ano-render.mjs noticias/ano/<carpeta>'); process.exit(1); }
const n = JSON.parse(readFileSync(join(carpeta, 'noticia.json'), 'utf8'));
for (const f of readdirSync(carpeta)) if (/^slide-\d+\.(jpg|mp4)$|^hoja\.png$|^reel(-marco)?\.(png|jpg|mp4)$/.test(f)) unlinkSync(join(carpeta, f));
const ff = (args) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...args], { stdio: 'inherit' });

// reel: fotograma para la vista previa y para saber si el video es vertical
const r = n.reel;
if (r) {
  if (!r.video || !existsSync(join(carpeta, r.video))) { console.error(`reel: falta el video ${r.video || '(sin "video")'}`); process.exit(1); }
  const [w, hh] = execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', join(carpeta, r.video)]).toString().trim().split(',').map(Number);
  r.vertical = hh > w;
  r.desde ??= 0; r.segundos ??= 30;
  ff(['-ss', String(r.desde + Math.min(8, r.segundos / 3)), '-i', join(carpeta, r.video), '-frames:v', '1', '-q:v', '3', join(carpeta, 'fotograma.jpg')]);
  r.fotograma = 'fotograma.jpg';
}

const chrome = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe'].filter(Boolean).find((p) => existsSync(p));
const nav = await chromium.launch({ executablePath: chrome, args: ['--force-color-profile=srgb', '--font-render-hinting=none', '--hide-scrollbars', '--allow-file-access-from-files'] });
const pag = await nav.newPage({ viewport: { width: 1200, height: 2000 } });
await pag.goto(pathToFileURL(join(RAIZ, 'plantilla', 'ano', 'plantilla.html')).href, { waitUntil: 'networkidle' });
await pag.evaluate(([d, b]) => window.arma(d, b), [n, pathToFileURL(carpeta).href + '/']);
await pag.waitForFunction(() => window.LISTO === true, null, { timeout: 30000 });
const rotas = await pag.evaluate(() => [...document.querySelectorAll('.img, .video div')].map((e) => getComputedStyle(e).backgroundImage).filter((x) => x.includes('url')).map((x) => x.match(/url\("?(.*?)"?\)/)[1]));
for (const u of rotas) if (!existsSync(fileURLToPath(u))) { console.error(`no existe la imagen ${fileURLToPath(u)}`); process.exit(2); }
const avisos = await pag.evaluate(() => window.AVISOS);

const ids = await pag.$$eval('.pieza.post', (els) => els.map((e) => e.id));
for (const id of ids) await pag.locator('#' + id).screenshot({ path: join(carpeta, id + '.jpg'), type: 'jpeg', quality: 92 });
if (r) {
  await pag.locator('#reel').screenshot({ path: join(carpeta, 'reel.jpg'), type: 'jpeg', quality: 88 });
  await pag.evaluate(() => { document.body.style.background = 'transparent'; document.querySelector('#reel .video').style.display = 'none'; });
  await pag.locator('#reel').screenshot({ path: join(carpeta, 'reel-marco.png'), omitBackground: true });
}
// hoja de revisión
const img = (f) => 'data:image/jpeg;base64,' + readFileSync(join(carpeta, f)).toString('base64');
await pag.setViewportSize({ width: 1800, height: 900 });
await pag.setContent(`<body style="margin:0;padding:30px;background:#0E1116;display:flex;flex-wrap:wrap;gap:16px;width:1740px">
${ids.map((id) => `<img src="${img(id + '.jpg')}" style="height:560px">`).join('')}${r ? `<img src="${img('reel.jpg')}" style="height:560px">` : ''}</body>`);
await pag.screenshot({ path: join(carpeta, 'hoja.png'), fullPage: true });
await nav.close();
console.log(`✓ ${ids.length} slide(s)${r ? ' + marco del reel' : ''} → ${carpeta}`);

if (r) {
  const tarjeta = r.vertical
    ? '[0:v]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920[v1]'
    : '[0:v]split[a][b];[a]scale=-2:1920,crop=1080:1920,boxblur=30:2,eq=brightness=-0.15[bg];[b]scale=936:527[c];[bg][c]overlay=72:520[v1]';
  const fin = Math.max(0, r.segundos - 0.7);
  const conAudio = execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'a', '-show_entries', 'stream=index', '-of', 'csv=p=0', join(carpeta, r.video)]).toString().trim() !== '';
  ff(['-ss', String(r.desde), '-t', String(r.segundos), '-i', join(carpeta, r.video), '-i', join(carpeta, 'reel-marco.png'),
    '-filter_complex', `${tarjeta};[v1][1:v]overlay=0:0,format=yuv420p,fade=t=out:st=${fin}:d=0.7[v]${conAudio ? `;[0:a]loudnorm=I=-14:TP=-1.5:LRA=11,afade=t=out:st=${Math.max(0, r.segundos - 1)}:d=1[au]` : ''}`,
    '-map', '[v]', ...(conAudio ? ['-map', '[au]', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000'] : []),
    '-r', '30', '-c:v', 'libx264', '-crf', '20', '-preset', 'medium', '-movflags', '+faststart', join(carpeta, 'reel.mp4')]);
  console.log('✓ reel.mp4');
}
// slide con fragmento de canción (Kazuo, 13 dic 2026: encuestas de canciones): "audio", "desde", "segundos" → slide-NN.mp4
// (la misma imagen con el audio, −14 LUFS y fundidos); en Instagram va como video dentro del carrusel, en Facebook la imagen
for (const [i, s] of (n.slides || []).entries()) {
  if (!s.audio) continue;
  if (!existsSync(join(carpeta, s.audio))) { console.error(`slide ${i + 1}: falta el audio ${s.audio}`); process.exit(1); }
  const base = join(carpeta, `slide-${String(i + 1).padStart(2, '0')}`), seg = Math.min(s.segundos || 15, 59);
  ff(['-loop', '1', '-framerate', '30', '-i', base + '.jpg', '-ss', String(s.desde || 0), '-t', String(seg), '-i', join(carpeta, s.audio),
    '-filter_complex', `[1:a]loudnorm=I=-14:TP=-1.5:LRA=11,afade=t=in:d=0.5,afade=t=out:st=${seg - 1.2}:d=1.2[a]`, '-map', '0:v', '-map', '[a]',
    '-t', String(seg), '-c:v', 'libx264', '-tune', 'stillimage', '-pix_fmt', 'yuv420p', '-crf', '20', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000',
    '-movflags', '+faststart', base + '.mp4']);
  console.log(`✓ slide ${i + 1} con audio (${seg} s)`);
}
if (avisos.length) { console.error('⚠️ Se sale de la zona segura (acorta el texto y vuelve a renderizar):\n' + avisos.join('\n')); process.exit(3); }
