const { capture, MOBILE, DESKTOP } = require('./vcap.cjs');
const S = {
  async m_shuffle() {
    await capture('m_shuffle', MOBILE, {}, async H => {
      const sh = await H.box('button', /^Shuffle$/);
      return { dur: 4.2, actions: [0.5, 1.5, 2.5, 3.5].map(t => ({ t, type: 'tap', x: sh.x, y: sh.y, label: 'Shuffle' })) };
    });
  },
  async d_scroll() {
    await capture('d_scroll', DESKTOP, {}, async H => {
      const y1 = await H.y('Pick a flavour'), y2 = await H.y('Fresh off the rail');
      return { dur: 6.0, actions: [
        { t: 0.1, type: 'move', x: 720, y: 520, d: 0.6 },
        { t: 0.4, type: 'wheel', dy: y1 - 40, d: 1.6 },
        { t: 2.0, type: 'move', x: 470, y: 560, d: 0.5 }, { t: 2.6, type: 'move', x: 980, y: 600, d: 0.5 },
        { t: 3.2, type: 'wheel', dy: y2 - y1 - 20, d: 1.6 },
        { t: 4.9, type: 'move', x: 560, y: 560, d: 0.5 },
      ] };
    });
  },
  async m_counter() {
    await capture('m_counter', MOBILE, {}, async H => {
      const yc = await H.p.evaluate(() => { const b = [...document.querySelectorAll('button')].find(b => b.innerText.trim() === 'Strawberry'); return b.getBoundingClientRect().top + window.scrollY; });
      await H.jump(yc - 300);
      const acts = []; let t = 0.7;
      for (const f of ['Strawberry', 'Lemon', 'Blueberry']) { const b = await H.box('button', new RegExp('^' + f + '$')); if (b.x < 380) { acts.push({ t, type: 'tap', x: b.x, y: b.y, label: f }); t += 1.0; } }
      return { dur: 4.2, actions: acts };
    });
  },
  async m_product() {
    await capture('m_product', MOBILE, { path: '/shop/corduroy-jacket' }, async H => {
      await H.jump(0);
      return { dur: 5.0, actions: [{ t: 0.2, type: 'scroll', y: 380, d: 1.0 }, { t: 1.5, type: 'tapsel', sel: 'M' }, { t: 2.3, type: 'tapsel', sel: 'Add' }], _needBoxes: true };
    });
  },
  async d_looks() {
    await capture('d_looks', DESKTOP, {}, async H => {
      const y = await H.y('Shop the look'); await H.jump(y - 40);
      return { dur: 4.5, actions: [{ t: 0, type: 'move', x: 1100, y: 500, d: 0.4 }, { t: 0.2, type: 'wheel', dy: 1500, d: 4.0 }] };
    });
  },
  async m_looks() {
    await capture('m_looks', MOBILE, {}, async H => {
      const y = await H.y('Shop the look'); await H.jump(y - 20);
      return { dur: 4.5, actions: [{ t: 0.2, type: 'scroll', y: y - 20 + 1500, d: 4.1 }] };
    });
  },
  async m_reviews() {
    await capture('m_reviews', MOBILE, {}, async H => {
      const y = await H.y('Overheard at'), yt = await H.y('Free delivery over'); await H.jump(y - 40);
      console.log('reviews y', y, yt); return { dur: 4.4, actions: [{ t: 0.4, type: 'scroll', y: yt - 230, d: 3.6 }] };
    });
  },
  async d_hero() {
    await capture('d_hero', DESKTOP, {}, async H => {
      const sh = await H.box('button', /^Shuffle$/), men = await H.box('button', /^Men$/), add = await H.box('button', /Add the look/);
      return { dur: 9.0, actions: [
        { t: 0.2, type: 'move', x: 820, y: 430, d: 0.9 },
        { t: 1.2, type: 'move', x: sh.x, y: sh.y, d: 0.7 }, { t: 2.0, type: 'click', label: 'Shuffle' },
        { t: 3.0, type: 'click', label: 'Shuffle' }, { t: 4.0, type: 'click', label: 'Shuffle' },
        { t: 4.4, type: 'move', x: men.x, y: men.y, d: 0.45 }, { t: 5.0, type: 'click', label: 'Men' },
        { t: 5.4, type: 'move', x: sh.x, y: sh.y, d: 0.45 }, { t: 6.0, type: 'click', label: 'Shuffle' },
        { t: 6.4, type: 'move', x: add.x, y: add.y, d: 0.9 }, { t: 7.5, type: 'click', label: 'Add the look' },
      ] };
    });
  },
};
module.exports = S;
if (require.main === module) (async () => { for (const n of process.argv.slice(2)) { try { await S[n](); } catch (e) { console.log(n, 'FAILED', e.message.split('\n')[0]); } } })();
