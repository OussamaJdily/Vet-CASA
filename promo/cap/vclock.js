// Virtual clock: free-running until window.__vcStart(), then time only moves on window.__advance(ms)
(() => {
  const realRAF = window.requestAnimationFrame.bind(window);
  const realNow = performance.now.bind(performance);
  const realDate = Date.now;
  let controlled = false, vt = 0, cbs = [], nid = 1e6;
  window.__realRAF = realRAF;
  performance.now = () => controlled ? vt : realNow();
  Date.now = () => controlled ? realDate.call(Date) * 0 + window.__d0 + vt : realDate.call(Date);
  window.requestAnimationFrame = cb => { if (!controlled) return realRAF(cb); const id = ++nid; cbs.push([id, cb]); return id; };
  const realCancel = window.cancelAnimationFrame.bind(window);
  window.cancelAnimationFrame = id => { cbs = cbs.filter(c => c[0] !== id); try { realCancel(id); } catch (e) {} };
  window.__vcStart = () => { vt = realNow(); window.__d0 = realDate.call(Date) - vt; controlled = true;
    for (const a of document.getAnimations()) { a.__vs = vt - (a.currentTime || 0); a.pause(); } };
  window.__advance = (ms, sub = 4) => {
    for (let s = 0; s < sub; s++) {
      vt += ms / sub; const run = cbs; cbs = [];
      for (const [, cb] of run) { try { cb(vt); } catch (e) { console.error(e); } }
    }
    for (const a of document.getAnimations()) {
      if (a.__vs === undefined) { a.__vs = vt - (a.currentTime || 0); a.pause(); }
      if (a.__done) continue;
      const local = vt - a.__vs;
      let end = Infinity; try { end = a.effect.getComputedTiming().endTime; } catch (e) {}
      if (isFinite(end) && local >= end) { a.__done = true; try { a.finish(); } catch (e) { try { a.currentTime = end; } catch (_) {} } }
      else { try { a.currentTime = local; } catch (e) {} }
    }
  };
})();
