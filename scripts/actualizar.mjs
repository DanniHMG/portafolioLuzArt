// Revisa la carpeta "dibujos/" y actualiza "dibujos.json".
// Cada imagen nueva recibe el siguiente número de día y la fecha en que se subió.
// Lo ejecuta GitHub automáticamente; no hace falta tocarlo.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const CARPETA = 'dibujos';
const LISTA = 'dibujos.json';
const ZONA = process.env.ZONA_HORARIA || 'America/Lima';
const esImagen = /\.(jpe?g|png|webp|gif|avif)$/i;

let lista = [];
try { lista = JSON.parse(fs.readFileSync(LISTA, 'utf8')); } catch { lista = []; }
if (!Array.isArray(lista)) lista = [];

const archivos = fs.existsSync(CARPETA)
  ? fs.readdirSync(CARPETA).filter((f) => esImagen.test(f))
  : [];

// Quita de la lista los dibujos cuyo archivo ya no existe (sin renumerar los demás).
const antes = lista.length;
lista = lista.filter((d) => archivos.includes(path.basename(d.archivo || '')));
const borrados = antes - lista.length;

const conocidos = new Set(lista.map((d) => path.basename(d.archivo)));
const nuevos = archivos.filter((f) => !conocidos.has(f));

// Momento en que cada archivo se añadió al repositorio (o ahora, si no se sabe).
function subidoEn(f) {
  try {
    const out = execFileSync('git', ['log', '--diff-filter=A', '--follow', '--format=%ct', '--', `${CARPETA}/${f}`], { encoding: 'utf8' }).trim().split('\n').filter(Boolean);
    const t = Number(out.at(-1));
    if (t) return t * 1000;
  } catch {}
  return Date.now();
}

const orden = new Intl.Collator('es', { numeric: true });
const conFecha = nuevos
  .map((f) => ({ f, t: subidoEn(f) }))
  .sort((a, b) => a.t - b.t || orden.compare(a.f, b.f));

// Título a partir del nombre del archivo ("gato-en-la-ventana.jpg" -> "Gato en la ventana").
// Nombres automáticos de cámara o WhatsApp no se usan como título.
function titulo(f) {
  const base = f.replace(/\.[^.]+$/, '');
  if (/^(img|dsc|pxl|photo|foto|image|imagen|whatsapp|screenshot|captura|signal|dibujo)[\s_-]?\d*/i.test(base)) return '';
  if (/^[\d\s_\-.]+$/.test(base)) return '';
  const limpio = base.replace(/^(d[ií]a)?[\s_-]*\d+[\s_-]+/i, '').replace(/[-_]+/g, ' ').trim();
  return limpio ? limpio[0].toUpperCase() + limpio.slice(1) : '';
}

const fechaLocal = (ms) => new Date(ms).toLocaleDateString('en-CA', { timeZone: ZONA });

let dia = lista.reduce((m, d) => Math.max(m, Number(d.dia) || 0), 0);
for (const { f, t } of conFecha) {
  dia += 1;
  lista.push({ dia, archivo: `${CARPETA}/${f}`, fecha: fechaLocal(t), titulo: titulo(f), nota: '' });
}

lista.sort((a, b) => a.dia - b.dia);
fs.writeFileSync(LISTA, JSON.stringify(lista, null, 2) + '\n');
console.log(`Dibujos: ${lista.length} · nuevos: ${conFecha.length} · quitados: ${borrados}`);
