/* Genera versiones de un solo fichero a partir de index.html.
   Uso: node tools/build.mjs

   dist/per-app.html   → HTML completo y autónomo. Se abre haciendo doble clic,
                         funciona sin conexión y se puede subir a cualquier hosting.
   dist/artifact.html  → El mismo contenido sin doctype/html/head/body, para
                         publicarlo como Artifact (el envoltorio lo pone la plataforma).
*/
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = p => readFileSync(join(root, p), 'utf8');

let html = read('index.html');

// Inserta las hojas de estilo
html = html.replace(/<link rel="stylesheet" href="([^"]+)">/g,
  (_, href) => '<style>\n' + read(href).trim() + '\n</style>');

// Inserta los scripts
html = html.replace(/<script src="([^"]+)"><\/script>/g,
  (_, src) => '<script>\n' + read(src).trim() + '\n</script>');

if (/<script src=|<link rel="stylesheet"/.test(html)) {
  console.error('Han quedado referencias externas sin insertar.');
  process.exit(1);
}

mkdirSync(join(root, 'dist'), { recursive: true });
writeFileSync(join(root, 'dist/per-app.html'), html);

// Versión para Artifact: solo título, estilos y contenido
const title = html.match(/<title>([\s\S]*?)<\/title>/)[1];
const body = html.match(/<body>([\s\S]*?)<\/body>/)[1];
const styles = html.match(/<style>[\s\S]*?<\/style>/g).join('\n');
const artifact = `<title>${title}</title>\n${styles}\n${body.trim()}\n`;
writeFileSync(join(root, 'dist/artifact.html'), artifact);

const kb = f => (Buffer.byteLength(readFileSync(join(root, f))) / 1024).toFixed(0) + ' KB';
console.log('dist/per-app.html   ' + kb('dist/per-app.html'));
console.log('dist/artifact.html  ' + kb('dist/artifact.html'));
