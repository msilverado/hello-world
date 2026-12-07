const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type()==='error' && errs.push(m.text()));
  await p.goto('file://' + __dirname + '/anim.html');
  const total = await p.evaluate(() => window.TOTAL); console.log('total', total);
  const times = process.argv.slice(2).map(Number);
  for (const t of times) { await p.evaluate(t => render(t), t); await p.screenshot({ path: `prev_${t}.png` }); }
  console.log(errs.length ? errs : 'no errors'); await b.close();
})();
