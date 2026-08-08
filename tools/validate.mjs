/* Comprobaciones del banco de preguntas y de la teoría.
   Uso: node tools/validate.mjs                                   */
import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const qDir = join(root, 'assets/js/questions');

const sandbox = { window: {} };
vm.createContext(sandbox);

// Teoría
vm.runInContext(readFileSync(join(root, 'assets/js/theory.js'), 'utf8'), sandbox);
// Preguntas
const files = readdirSync(qDir).filter(f => f.endsWith('.js')).sort();
for (const f of files) {
  vm.runInContext(readFileSync(join(qDir, f), 'utf8'), sandbox);
}

const BANK = sandbox.window.PER_BANK;
const THEORY = sandbox.window.PER_THEORY;

const UNITS = [
  ['ut01', 'Nomenclatura náutica', 4],
  ['ut02', 'Elementos de amarre y fondeo', 2],
  ['ut03', 'Seguridad en la mar', 4],
  ['ut04', 'Legislación', 2],
  ['ut05', 'Balizamiento', 5],
  ['ut06', 'Reglamento (RIPA)', 10],
  ['ut07', 'Maniobra y navegación', 2],
  ['ut08', 'Emergencias en la mar', 3],
  ['ut09', 'Meteorología', 4],
  ['ut10', 'Teoría de navegación', 3],
  ['ut11', 'Carta de navegación', 6]
];

let errors = [];
let total = 0;
const seen = new Map();

console.log('Unidad                          Preg.  Examen  Teoría');
console.log('-'.repeat(56));

for (const [id, name, examQ] of UNITS) {
  const list = BANK[id];
  if (!Array.isArray(list)) { errors.push(`${id}: falta el banco de preguntas`); continue; }
  if (!THEORY[id]) errors.push(`${id}: falta la teoría`);
  if (list.length < examQ) errors.push(`${id}: solo ${list.length} preguntas, el examen necesita ${examQ}`);

  list.forEach((q, i) => {
    const ref = `${id}#${i + 1}`;
    if (typeof q.q !== 'string' || !q.q.trim()) errors.push(`${ref}: enunciado vacío`);
    if (!Array.isArray(q.a) || q.a.length !== 4) errors.push(`${ref}: debe tener exactamente 4 opciones`);
    else {
      q.a.forEach((o, j) => { if (typeof o !== 'string' || !o.trim()) errors.push(`${ref}: opción ${j} vacía`); });
      const uniq = new Set(q.a.map(o => o.trim().toLowerCase()));
      if (uniq.size !== 4) errors.push(`${ref}: opciones repetidas`);
      // Las opciones autorreferentes no admiten barajado
      if (q.a.some(o => /anteriores|ninguna de las|todas las respuestas/i.test(o)) && !q.ns)
        errors.push(`${ref}: opción autorreferente sin marca "ns"`);
    }
    if (!Number.isInteger(q.c) || q.c < 0 || q.c > 3) errors.push(`${ref}: índice correcto inválido (${q.c})`);
    if (typeof q.e !== 'string' || !q.e.trim()) errors.push(`${ref}: falta explicación`);

    const key = q.q.trim().toLowerCase().replace(/\s+/g, ' ');
    if (seen.has(key)) errors.push(`${ref}: enunciado duplicado de ${seen.get(key)}`);
    else seen.set(key, ref);
  });

  total += list.length;
  console.log(
    `${name.padEnd(30)} ${String(list.length).padStart(4)}  ${String(examQ).padStart(6)}  ${THEORY[id] ? '   sí' : '   NO'}`
  );
}

console.log('-'.repeat(56));
console.log(`${'TOTAL'.padEnd(30)} ${String(total).padStart(4)}  ${String(UNITS.reduce((a, u) => a + u[2], 0)).padStart(6)}`);

// Reparto de la respuesta correcta, para detectar sesgos groseros
const dist = [0, 0, 0, 0];
Object.values(BANK).forEach(l => l.forEach(q => { if (q.c >= 0 && q.c <= 3) dist[q.c]++; }));
console.log(`\nReparto del índice correcto: A=${dist[0]} B=${dist[1]} C=${dist[2]} D=${dist[3]}`);
console.log('(se barajan en tiempo de ejecución, así que solo es informativo)');

if (errors.length) {
  console.error(`\n${errors.length} problema(s):`);
  errors.forEach(e => console.error('  - ' + e));
  process.exit(1);
}
console.log('\nTodo correcto.');
