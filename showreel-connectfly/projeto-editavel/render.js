// Renderiza o video quadro a quadro: node render.js [inicio_s] [fim_s] [passo_quadros] [pasta]
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const D = __dirname;
const [a = 0, b = 35, step = 1, outDir = 'out/frames'] = process.argv.slice(2);
const COUNTS = {}; for (const d of fs.readdirSync(path.join(D, 'rec'))) COUNTS[d] = fs.readdirSync(path.join(D, 'rec', d)).length;
const COLLAGE = ['flydelivery/0000', 'flydelivery_vitrine/0040', 'tgbaterias/0000', 'flybaterias/0062', `robo/${String(COUNTS.robo - 1).padStart(4, '0')}`, 'farmacia/0000',
  `robson/${String(COUNTS.robson - 1).padStart(4, '0')}`, 'barber/0000', 'psekpisos/0045', 'site/0000', 'crm/0000'].map(s => `rec/${s}.jpg`);
(async () => {
  fs.mkdirSync(path.join(D, outDir), { recursive: true });
  const br = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  const page = await br.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  page.on('console', m => console.log('console:', m.text())); page.on('pageerror', e => console.log('ERRO:', e.message));
  await page.addInitScript(([c, k]) => { window.COUNTS = c; window.COLLAGE = k; }, [COUNTS, COLLAGE]);
  await page.goto('file://' + path.join(D, 'render.html')); await page.evaluate(() => window.ready);
  const f0 = Math.round(a * 30), f1 = Math.round(b * 30); const t0 = Date.now();
  for (let f = f0; f < f1; f += +step) {
    await page.evaluate(t => window.render(t), f / 30);
    await page.screenshot({ path: path.join(D, outDir, String(f).padStart(5, '0') + '.jpg'), type: 'jpeg', quality: 95 });
    if (f % 60 === 0) console.log('quadro', f, ((Date.now() - t0) / 1000).toFixed(0) + 's');
  }
  await br.close();
})();
