// Grava a navegação real de cada site, quadro a quadro (30 fps), em alta resolução.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const VW = 390, VH = 693, DSF = 864 / 390; // => 864x1536 px
const OUT = path.join(__dirname, 'rec');
const ease = t => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

class Rec {
  constructor(page, name) { this.p = page; this.name = name; this.i = 0; this.tap = null;
    this.dir = path.join(OUT, name); fs.rmSync(this.dir, { recursive: true, force: true }); fs.mkdirSync(this.dir, { recursive: true }); }
  async shot(wait = 25) {
    if (this.tap) { // indicador de toque
      const k = this.tap.k++; const a = Math.min(1, k / 10);
      await this.p.evaluate(([x, y, a]) => { const d = document.getElementById('__tap'); d.style.display = 'block';
        d.style.left = x + 'px'; d.style.top = y + 'px'; d.style.transform = `translate(-50%,-50%) scale(${0.6 + a * 0.9})`; d.style.opacity = String(1 - a * 0.9); }, [this.tap.x, this.tap.y, a]);
      if (k > 10) { this.tap = null; await this.p.evaluate(() => document.getElementById('__tap').style.display = 'none'); }
    }
    await this.p.waitForTimeout(wait);
    await this.p.screenshot({ path: path.join(this.dir, String(this.i++).padStart(4, '0') + '.jpg'), type: 'jpeg', quality: 92 });
  }
  async hold(n, wait = 40) { for (let k = 0; k < n; k++) await this.shot(wait); }
  async scrollTo(y, n) {
    const y0 = await this.p.evaluate(() => scrollY);
    for (let k = 1; k <= n; k++) { const yy = y0 + (y - y0) * ease(k / n); await this.p.evaluate(v => window.scrollTo(0, v), yy); await this.shot(60); }
  }
  async scrollToEl(sel, n, offset = 70) {
    const y = await this.p.evaluate(([s, o]) => { const e = document.querySelector(s); return e.getBoundingClientRect().top + scrollY - o; }, [sel, offset]);
    await this.scrollTo(y, n);
  }
  async tapOn(locator, after = 12) {
    await locator.scrollIntoViewIfNeeded().catch(() => {});
    const b = await locator.boundingBox();
    this.tap = { x: b.x + b.width / 2, y: b.y + b.height / 2, k: 0 };
    await this.shot(30); await this.shot(30);
    await locator.click({ timeout: 3000 }).catch(e => console.log('  click falhou', e.message.slice(0, 80)));
    await this.hold(after, 60);
  }
  async typeIn(locator, text, perChar = 2) {
    await locator.click(); for (const ch of text) { await locator.type(ch); await this.hold(perChar, 20); }
  }
}

async function open(browser, url) {
  const ctx = await browser.newContext({ viewport: { width: VW, height: VH }, deviceScaleFactor: DSF, isMobile: true, hasTouch: true, locale: 'pt-BR', bypassCSP: true });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 }).catch(() => {});
  await page.addStyleTag({ content: `html{scroll-behavior:auto!important}
    #__tap{position:fixed;z-index:2147483647;width:54px;height:54px;border-radius:50%;pointer-events:none;display:none;
    border:3px solid rgba(255,255,255,.95);background:rgba(91,123,255,.35);box-shadow:0 0 18px 4px rgba(56,214,255,.8)}` });
  await page.evaluate(() => { const d = document.createElement('div'); d.id = '__tap'; document.body.appendChild(d); });
  // pré-carrega imagens preguiçosas percorrendo a página
  const h = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < h; y += 500) { await page.evaluate(v => scrollTo(0, v), y); await page.waitForTimeout(120); }
  await page.evaluate(() => scrollTo(0, 0)); await page.waitForTimeout(1500);
  return { ctx, page };
}

const SCENES = {
  async flydelivery(b) {
    let { ctx, page } = await open(b, 'https://flydelivery.app/'); let r = new Rec(page, 'flydelivery');
    await r.hold(22); await r.scrollToEl('#produto-titulo', 18); await r.scrollTo(2900, 12); await r.hold(10);
    await r.scrollToEl('#recursos-titulo', 12); await r.scrollTo(3800, 10); await r.hold(6);
    await r.scrollTo(6880, 14); await r.hold(10); await ctx.close();
    ({ ctx, page } = await open(b, 'https://flydelivery.app/vitrine')); r = new Rec(page, 'flydelivery_vitrine');
    await r.hold(6); await r.scrollTo(400, 10);
    await r.tapOn(page.getByRole('button', { name: /Hamburgueria/ }), 8); await r.scrollTo(560, 16); await r.hold(10); await ctx.close();
  },
  async tgbaterias(b) {
    const { ctx, page } = await open(b, 'https://tgbaterias.store/');
    await page.getByRole('button', { name: 'Recusar' }).click().catch(() => {}); await page.waitForTimeout(600);
    const r = new Rec(page, 'tgbaterias');
    await r.hold(24); await r.scrollToEl('#produtos-titulo', 18, 20); await r.hold(12); await r.scrollTo(4380, 16); await r.hold(24); await ctx.close();
  },
  async flybaterias(b) {
    const { ctx, page } = await open(b, 'https://flybaterias.conectfly.com.br/'); const r = new Rec(page, 'flybaterias');
    await r.hold(20); await r.scrollTo(2250, 18);
    await r.tapOn(page.getByRole('button', { name: 'Fiat', exact: true }), 6);
    await r.tapOn(page.getByRole('button', { name: /Continuar/ }), 8);
    const opt = page.locator('#seletor button').filter({ hasText: /Argo|Mobi|Uno|Strada|Toro|Pulse|Cronos/ }).first();
    if (await opt.count()) await r.tapOn(opt, 14); else await r.hold(14);
    await r.hold(10); await ctx.close();
  },
  async robo(b) {
    const { ctx, page } = await open(b, 'https://robo-da-loteria.vitinhonavoz18.workers.dev/'); const r = new Rec(page, 'robo');
    await r.hold(20); await r.scrollTo(1950, 14); await r.hold(8); await r.scrollTo(3950, 14);
    await r.tapOn(page.locator('label').filter({ hasText: 'Frequência' }).first(), 4);
    await r.tapOn(page.locator('#gerador button').filter({ hasText: /palpite/i }).last(), 4);
    await r.scrollToEl('#preview-title', 14, 60); await r.hold(16); await ctx.close();
  },
  async farmacia(b) {
    const { ctx, page } = await open(b, 'https://conectfly-farmacia.lnuwza.easypanel.host/'); const r = new Rec(page, 'farmacia');
    await page.addStyleTag({ content: '.__hidepop{display:none!important}' });
    await page.evaluate(() => { const hide = () => document.querySelectorAll('a.float *').forEach(e => { if (/Vit.ria/.test(e.textContent) && e.parentElement.matches('a.float')) e.classList.add('__hidepop'); }); hide(); setInterval(hide, 100); });
    await r.hold(20); await r.scrollToEl('#quick-titulo', 14, 120); await r.typeIn(page.locator('#busca-rapida'), 'Dipirona', 2);
    await page.locator('#busca-rapida').blur(); await r.hold(4);
    await r.scrollTo(2150, 14); await r.tapOn(page.getByRole('button', { name: /Higiene e beleza/ }).first(), 18); await ctx.close();
  },
  async robson(b) {
    const { ctx, page } = await open(b, 'https://robsonlopessss.vitinhonavoz18.workers.dev/'); const r = new Rec(page, 'robson');
    await r.hold(24); await r.scrollToEl('#transformacoes-title', 16, 120); await r.hold(10); await r.scrollToEl('#portfolio-title', 18, 80); await r.scrollTo(10430, 10); await r.hold(14); await ctx.close();
  },
  async barber(b) {
    const { ctx, page } = await open(b, 'https://barberconect.conectfly.com.br/'); const r = new Rec(page, 'barber');
    await r.hold(24); await r.scrollToEl('#palestrante-title', 18, -200); await r.hold(10); await r.scrollToEl('#inscricao-title', 16, 90); await r.hold(18); await ctx.close();
  },
  async psekpisos(b) {
    const { ctx, page } = await open(b, 'https://psekpisos.pages.dev/'); const r = new Rec(page, 'psekpisos');
    await r.hold(22); await r.scrollToEl('#galeria', 16, 40); await r.scrollTo(4900, 12); await r.hold(8); await r.scrollToEl('#contato', 16, 20); await r.hold(16); await ctx.close();
  },
  async site(b) {
    const { ctx, page } = await open(b, 'https://site.conectfly.com.br/'); const r = new Rec(page, 'site');
    await r.hold(22); await r.scrollToEl('#portfolio-title', 16, 100);
    await r.tapOn(page.getByRole('button', { name: /Produtos e Plataformas/ }).first(), 6);
    await r.scrollTo(await page.evaluate(() => scrollY) + 520, 14); await r.hold(16); await ctx.close();
  },
  async crm(b) {
    const { ctx, page } = await open(b, 'https://conectfly-crm-farmacia.lnuwza.easypanel.host/'); const r = new Rec(page, 'crm');
    await r.hold(3); await ctx.close();
  },
};

(async () => {
  const only = process.argv.slice(2); const b = await chromium.launch();
  for (const [k, fn] of Object.entries(SCENES)) {
    if (only.length && !only.includes(k)) continue;
    const t = Date.now();
    try { await fn(b); console.log('OK', k, ((Date.now() - t) / 1000).toFixed(0) + 's'); } catch (e) { console.log('FALHOU', k, e.message.slice(0, 200)); }
  }
  await b.close();
})();
