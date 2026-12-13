// ano-agenda.mjs · AnoFanclub Latam · piezas fijas del fanclub (Kazuo, 13 dic 2026), sin Claude. Lo llama telegram.mjs
// en cada vuelta: 3 días antes de cada fecha de noticias/ano/agenda.json deja un pedido con "marca": "ano" y "dia"; la
// rutina lo arma (plantilla/ano/GUIA.md) y lo manda a aprobar al grupo del fanclub; al aprobarlo, sale ese día en el
// primer horario libre del fanclub (11:00, 14:00, 17:00 o 20:00 de Bogotá).
//   "fijos":  [{ "tipo": "fanart" | "encuesta", "cada": 15, "desde": "AAAA-MM-DD" }]  → cada N días desde esa fecha
//   "fechas": [{ "fecha": "AAAA-MM-DD", "tipo": "lanzamiento" | "cumpleaños" | "hito" | "ymm" | "is" | "cuenta",
//               "titulo", "detalle", "fuente", "estado": "aprobada" | "no va" }]
//     · las de aniversario se repiten cada año en su día («hace X años»); "cuenta" (cuenta regresiva) es de una sola vez
// Lo ya pedido queda en noticias/ano/agenda-hecho.json (clave → fecha del pedido) para no repetirlo.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const ANTES = 3; // días de anticipación
const dia = (ms) => new Date(ms - 5 * 3600e3).toISOString().slice(0, 10); // fecha de Bogotá
const suma = (d, n) => dia(Date.parse(`${d}T12:00:00Z`) + 5 * 3600e3 + n * 86400e3);

const PEDIDO = {
  fanart: (d) => `Agenda del fanclub (${d}): post de COMUNIDAD invitando a los fans a mandarnos sus fanarts de ano (ver «Fanarts» en GUIA.md).`,
  encuesta: (d) => `Agenda del fanclub (${d}): post de COMUNIDAD con una encuesta para los fans (ver «Encuestas» en GUIA.md; no repitas una pregunta de noticias/ano/agenda-hecho.json → "preguntas").`,
  cuenta: (d, e) => `Agenda del fanclub (${d}): CUENTA REGRESIVA para «${e.titulo}» (${e.detalle || ''}). Ver «Cuenta regresiva» en GUIA.md.${e.fuente ? ` Fuente: ${e.fuente}` : ''}`,
  aniversario: (d, e, anos) => `Agenda del fanclub (${d}): ANIVERSARIO · ${anos ? `hace ${anos} año${anos > 1 ? 's' : ''}` : 'hoy'} · ${e.titulo}${e.titulo_ja ? ` (${e.titulo_ja})` : ''}: ${e.detalle || ''}. Ver «Aniversarios» en GUIA.md. Confirma la fecha en la fuente antes de armar.${e.fuente ? ` Fuente: ${e.fuente}` : ''}`,
};

export function agendaAno(RAIZ, ahora = Date.now()) {
  const f = join(RAIZ, 'noticias', 'ano', 'agenda.json'), fh = join(RAIZ, 'noticias', 'ano', 'agenda-hecho.json');
  if (!existsSync(f)) return [];
  const ag = JSON.parse(readFileSync(f, 'utf8'));
  const hecho = existsSync(fh) ? JSON.parse(readFileSync(fh, 'utf8')) : {};
  hecho.pedidos ||= {};
  const hoy = dia(ahora), hasta = suma(hoy, ANTES), out = [];
  const pide = (clave, d, texto, links = [], ya = false) => {
    if (hecho.pedidos[clave] || d < hoy || (d > hasta && ya !== d)) return;
    hecho.pedidos[clave] = hoy;
    out.push({ clave, dia: d, texto, links });
  };
  for (const x of ag.fijos || []) {
    // próxima fecha del ciclo (desde, desde+cada, …) que caiga en los próximos días
    let d = x.desde;
    while (d < hoy) d = suma(d, x.cada);
    if (PEDIDO[x.tipo]) pide(`${x.tipo}-${d}`, d, PEDIDO[x.tipo](d));
  }
  for (const e of ag.fechas || []) {
    if (e.estado !== 'aprobada' || !/^\d{4}-\d{2}-\d{2}$/.test(e.fecha) || e.fecha.endsWith('-00')) continue;
    const links = e.fuente ? [e.fuente] : [];
    if (e.tipo === 'cuenta') { pide(`cuenta-${e.fecha}-${e.titulo}`, e.fecha, PEDIDO.cuenta(e.fecha, e), links); continue; }
    for (const ano of [+hoy.slice(0, 4), +hoy.slice(0, 4) + 1]) {
      const d = `${ano}${e.fecha.slice(4)}`, anos = ano - +e.fecha.slice(0, 4);
      if (anos > 0 || e.tipo === 'cumpleaños') pide(`aniv-${d}-${e.titulo}`, d, PEDIDO.aniversario(d, e, e.tipo === 'cumpleaños' ? 0 : anos), links, e.ya); // "ya": "AAAA-MM-DD" = esa fecha se pide de una vez
    }
  }
  if (out.length) writeFileSync(fh, JSON.stringify(hecho, null, 2));
  return out;
}
