/* Prueba de humo de la app con un navegador real.
   Uso: node tools/smoke.mjs [http://127.0.0.1:8123]              */
import { chromium } from 'playwright';

const BASE = process.argv[2] || 'http://127.0.0.1:8123';
const shots = process.env.SHOT_DIR || null;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1100, height: 900 } });

const problems = [];
page.on('pageerror', e => problems.push('pageerror: ' + e.message));
page.on('console', m => { if (m.type() === 'error') problems.push('console: ' + m.text()); });

const check = (cond, msg) => { if (!cond) problems.push('FALLO: ' + msg); else console.log('  ok · ' + msg); };

async function shot(name) {
  if (shots) await page.screenshot({ path: `${shots}/${name}.png`, fullPage: false });
}

console.log('1. Inicio');
await page.goto(BASE + '/index.html', { waitUntil: 'networkidle' });
await page.waitForSelector('.hero h1');
check(await page.locator('.hero h1').textContent() === 'Prepara tu PER', 'carga la portada');
const heroText = await page.locator('.hero p').first().textContent();
check(/\d{3} preguntas/.test(heroText), 'muestra el número de preguntas: ' + heroText.match(/\d+ preguntas/)?.[0]);
check(await page.locator('.unit').count() === 11, 'lista las 11 unidades');
await shot('01-inicio');

console.log('2. Teoría de una unidad');
await page.locator('.unit').nth(4).click();       // UT5 Balizamiento
await page.waitForSelector('.theory');
check((await page.locator('h1').textContent()).includes('Balizamiento'), 'abre la unidad de balizamiento');
check(await page.locator('.theory svg').count() >= 3, 'la teoría incluye los diagramas SVG');
await shot('02-teoria');

console.log('3. Test rápido de la unidad');
await page.locator('#t10').click();
await page.waitForSelector('.options');
check(await page.locator('.opt').count() === 4, 'la pregunta muestra 4 opciones');
check((await page.locator('.quiz-sub').textContent()).includes('de 10'), 'el test es de 10 preguntas');
await shot('03-quiz');

// Contesta las 10 comprobando la corrección inmediata
let acertadas = 0;
for (let i = 0; i < 10; i++) {
  await page.waitForSelector('.options .opt:not([disabled])');
  await page.locator('.opt').first().click();
  await page.waitForSelector('.explain');
  if (await page.locator('.explain.right').count()) acertadas++;
  check(await page.locator('.opt.right').count() === 1, `pregunta ${i + 1}: marca la respuesta correcta`);
  if (i === 0) await shot('04-corregida');
  await page.locator('#nextQ').click();
}

console.log('4. Resultado');
await page.waitForSelector('.result-score');
const score = await page.locator('.result-score').textContent();
check(score.startsWith(String(acertadas)), `la puntuación coincide con lo respondido (${score.trim()})`);
check(await page.locator('table.breakdown').count() >= 1, 'muestra el desglose por materias');
await shot('05-resultado');

console.log('5. Simulacro de examen');
await page.goto(BASE + '/index.html#/examen', { waitUntil: 'networkidle' });
await page.locator('#startExam').click();
await page.waitForSelector('.quiz-timer');
check((await page.locator('.quiz-sub').textContent()).includes('de 45'), 'el examen tiene 45 preguntas');
check(/^\d{2}:\d{2}$/.test((await page.locator('#timer').textContent()).trim()), 'el cronómetro está en marcha');
check(await page.locator('#qgrid button').count() === 45, 'la rejilla tiene 45 preguntas');
// El reparto por materias debe seguir el oficial
const tags = [];
for (let i = 0; i < 45; i++) {
  tags.push((await page.locator('.qtag').textContent()).trim());
  await page.locator('.opt').nth(i % 4).click();
  if (i === 0) await shot('06-examen');
  if (i < 44) await page.locator('#nextQ').click();
}
const counts = tags.reduce((a, t) => (a[t] = (a[t] || 0) + 1, a), {});
check(counts['Reglamento (RIPA)'] === 10, 'incluye 10 preguntas de RIPA');
check(counts['Balizamiento'] === 5, 'incluye 5 de balizamiento');
check(counts['Carta de navegación'] === 6, 'incluye 6 de carta');
check(counts['Nomenclatura náutica'] === 4, 'incluye 4 de nomenclatura');
check(Object.keys(counts).length === 11, 'cubre las 11 materias');

console.log('6. Corrección del examen');
await page.locator('#nextQ').click();
await page.waitForSelector('.verdict');
const verdict = (await page.locator('.verdict').textContent()).trim();
check(['Apto', 'No apto'].includes(verdict), `emite veredicto oficial (${verdict})`);
check((await page.locator('table.breakdown').first().textContent()).includes('Límite'), 'muestra los límites de errores por materia');
await shot('07-examen-resultado');

console.log('7. Progreso persistido');
await page.goto(BASE + '/index.html#/progreso', { waitUntil: 'networkidle' });
await page.waitForSelector('.stat');
const vistas = await page.locator('.stat').nth(1).textContent();
check(/\d+\/\d+/.test(vistas), 'registra las preguntas vistas: ' + vistas.replace(/\s+/g, ' ').trim());
await page.reload({ waitUntil: 'networkidle' });
await page.waitForSelector('.stat');
check((await page.locator('.stat').nth(1).textContent()) === vistas, 'el progreso sobrevive a una recarga');
await shot('08-progreso');

console.log('8. Tema oscuro / claro');
await page.locator('#themeToggle').click();
check(await page.evaluate(() => document.documentElement.getAttribute('data-theme')) === 'light', 'el selector de tema funciona');
await page.locator('#themeToggle').click();
check(await page.evaluate(() => document.documentElement.getAttribute('data-theme')) === 'dark', 'alterna a oscuro');
await shot('09-oscuro');

await browser.close();

if (problems.length) {
  console.error('\n' + problems.length + ' problema(s):');
  problems.forEach(p => console.error('  - ' + p));
  process.exit(1);
}
console.log('\nPrueba de humo superada.');
