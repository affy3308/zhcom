// Декодирование (деобфускация) JS/CSS-чанков Nuxt в decoded/_nuxt/
// Требуется: npm i js-beautify  (или npx)
// Использование: node tools/beautify.js <входная_директория_чанков>
'use strict';
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const srcDir = process.argv[2] || 'nuxt_chunks';
const outDir = path.join(__dirname, '..', 'decoded', '_nuxt');
fs.mkdirSync(outDir, { recursive: true });

let bin;
try { bin = require.resolve('js-beautify/js/bin/js-beautify.js'); }
catch { bin = null; }

const files = fs.readdirSync(srcDir).filter((f) => f.endsWith('.js') || f.endsWith('.css'));
console.log('чанков:', files.length);
for (const f of files) {
  const src = path.join(srcDir, f);
  const dst = path.join(outDir, f);
  if (fs.existsSync(dst)) continue;
  try {
    if (bin) {
      const out = execFileSync(process.execPath, [
        bin, '--type', f.endsWith('.css') ? 'css' : 'js',
        '--indent-size', '2', '--wrap-line-length', '160',
        src,
      ], { maxBuffer: 64 * 1024 * 1024 });
      fs.writeFileSync(dst, out);
    } else {
      execFileSync('npx', ['--yes', 'js-beautify', '-f', src, '-o', dst,
        '--type', f.endsWith('.css') ? 'css' : 'js'], { stdio: 'inherit', shell: true });
    }
  } catch (e) { console.error('fail', f, e.message); }
}
console.log('готово:', outDir);
