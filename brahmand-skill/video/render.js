// node render.js <html> <outdir> <fps> <from> <to>   (frames [from,to) ) | node render.js <html> <outdir> stills t1,t2,...
const { chromium } = require('playwright');
const [html, out, fpsArg, a, b] = process.argv.slice(2);
(async () => {
  const br = await chromium.launch();
  const p = await br.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
  p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.goto('file://' + html, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.waitForFunction(() => window.READY === true);
  const [fw, fh] = await p.evaluate(() => [window.FRAME_W || 1920, window.FRAME_H || 1080]);
  if (fw !== 1920 || fh !== 1080) await p.setViewportSize({ width: fw, height: fh });
  const list = fpsArg === 'stills' ? a.split(',').map(Number).map((t, i) => [t, `still_${String(t).replace('.', '_')}.png`])
    : Array.from({ length: (+b) - (+a) }, (_, k) => { const f = +a + k; return [f / (+fpsArg), `f_${String(f).padStart(5, '0')}.jpg`]; });
  const t0 = Date.now();
  for (const [t, name] of list) {
    await p.evaluate(t => window.renderFrame(t), t);
    await p.screenshot({ path: out + '/' + name, type: name.endsWith('.jpg') ? 'jpeg' : 'png', quality: name.endsWith('.jpg') ? 94 : undefined });
  }
  console.log('done', list.length, 'frames in', ((Date.now() - t0) / 1000).toFixed(1), 's');
  await br.close();
})();
