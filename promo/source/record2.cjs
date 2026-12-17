const { chromium } = require('playwright');
const fs = require('fs');
const BASE = 'https://scoop-casablanca.vercel.app';
const FPS = 30, DT = 1000 / FPS;
const ease = t => t < .5 ? 4*t*t*t : 1 - Math.pow(-2*t+2, 3)/2;
const lerp = (a,b,t)=>a+(b-a)*t;
function track(keys, t){ if(t<=keys[0][0]) return keys[0][1]; for(let i=1;i<keys.length;i++){ const [t1,v1]=keys[i]; const [t0,v0]=keys[i-1]; if(t<=t1) return lerp(v0,v1,ease((t-t0)/(t1-t0))); } return keys[keys.length-1][1]; }
const D = {viewport:{width:1536,height:864},deviceScaleFactor:1.25};
const M = {viewport:{width:390,height:844},deviceScaleFactor:2.5,isMobile:true,hasTouch:true};
async function center(p, loc){ const b = await loc.first().boundingBox(); return {x:b.x+b.width/2, y:b.y+b.height/2}; }
const btn = (p,n)=>p.getByRole('button',{name:n,exact:true});

const shots = {
  dhero: { url:'/', ctx:D, dur:8.4,
    async setup(p){ this.sh={x:97,y:810}; this.men={x:299,y:810}; this.add={x:1420,y:810}; },
    cursor(t){ const s=this.sh,m=this.men,a=this.add;
      return {x:track([[0,980],[0.9,s.x],[3.9,s.x],[4.5,m.x],[5.2,m.x],[5.8,s.x],[6.4,s.x],[7.2,a.x]],t), y:track([[0,520],[0.9,s.y],[3.9,s.y],[4.5,m.y],[5.2,m.y],[5.8,s.y],[6.4,s.y],[7.2,a.y]],t)}; },
    clicks:[1.1,2.2,3.3,4.6,6.0,7.4] },
  dflav: { url:'/', ctx:D, dur:5.0, async setup(p){ this.y0 = await p.evaluate(()=>document.querySelector('.s-flav').offsetTop); this.scroll=[[0,this.y0-300],[1.0,this.y0]]; },
    cursor(t){ return {x:track([[0,250],[1.0,330],[1.8,600],[2.6,860],[3.4,1100],[4.2,1320],[5,1340]],t), y:track([[0,700],[1.0,620],[5,640]],t)}; } },
  dhome: { url:'/', ctx:D, dur:12.0, async setup(p){ const o=await p.evaluate(()=>Object.fromEntries([...document.querySelectorAll('section,footer')].map(s=>[(s.className.split(' ').pop()||s.tagName),s.offsetTop])));
      this.scroll=[[0,0],[0.8,0],[1.8,o['s-flav']],[2.6,o['s-flav']],[3.5,o['s-rail']],[4.3,o['s-rail']],[6.0,o['counter']+1000],[6.8,o['s-looks']],[7.4,o['s-looks']],[9.2,o['s-looks']+1900],[10.2,o['till']],[11.0,o['till']],[12,o['FOOTER']||o['till']+900]]; } },
  dshop: { url:'/shop', ctx:D, dur:6.5, scroll:[[0,0],[0.8,0],[6.5,2800]],
    cursor(t){ return {x:track([[0,900],[1.5,520],[3,820],[4.5,1120],[6.5,700]],t), y:track([[0,600],[1.5,640],[3,560],[4.5,620],[6.5,580]],t)}; } },
  dproduct: { url:'/shop/suede-bomber', ctx:D, dur:6.0,
    async setup(p){ this.m=await center(p,btn(p,'M')); this.ab=await center(p,p.getByRole('button',{name:/add to bag/i})); },
    cursor(t){ const m=this.m,a=this.ab; return {x:track([[0,420],[0.8,520],[1.6,m.x],[2.4,m.x],[3.2,a.x]],t), y:track([[0,500],[0.8,560],[1.6,m.y],[2.4,m.y],[3.2,a.y]],t)}; },
    clicks:[1.8,3.4] },
  dlooks: { url:'/looks', ctx:D, dur:7.0, scroll:[[0,0],[0.7,0],[1.9,600],[2.7,600],[3.9,1430],[4.6,1430],[5.8,2260],[7,2400]] },
  dnewin: { url:'/new-in', ctx:D, dur:5.5, scroll:[[0,0],[0.5,0],[1.6,300],[5.5,330]],
    cursor(t){ return {x:track([[0,300],[1.6,260],[2.6,560],[3.4,860],[4.2,1150],[5.5,1300]],t), y:track([[0,600],[1.6,420],[5.5,430]],t)}; } },
  dsearch: { url:'/search', ctx:D, dur:5.5, async setup(p){ this.i=await center(p,p.locator('input[placeholder="Search the freezer"]')); },
    cursor(t){ return {x:track([[0,900],[0.7,this.i.x-60]],t), y:track([[0,520],[0.7,this.i.y]],t)}; }, clicks:[0.8], type:{at:1.1,text:'suede',every:0.2},
    scroll:[[0,0],[3.4,0],[5.5,420]] },
  mshop: { url:'/shop', ctx:M, dur:6.0, scroll:[[0,0],[0.6,0],[6,3200]] },
  mlooks:{ url:'/looks', ctx:M, dur:6.0, scroll:[[0,0],[0.6,0],[2,700],[2.8,700],[4.4,1700],[6,2600]] },
  mproduct:{ url:'/shop/cashmere-cardigan', ctx:M, dur:6.0, scroll:[[0,0],[1.2,0],[3.4,600],[6,1500]] },
  mhome:{ url:'/', ctx:M, dur:6.0, scroll:[[0,0],[0.8,0],[2.2,1000],[3.0,1000],[4.4,2200],[6.0,3600]] },
};

(async () => {
  const only = process.argv.slice(2);
  const b = await chromium.launch();
  for (const [name, s] of Object.entries(shots)) {
    if (only.length && !only.includes(name)) continue;
    const ctx = await b.newContext(s.ctx); const p = await ctx.newPage();
    await p.clock.install({time: new Date('2026-12-17T10:00:00')});
    await p.goto(BASE+s.url, {waitUntil:'networkidle'}); await p.evaluate(()=>document.fonts.ready);
    await p.clock.runFor(3000); await p.waitForTimeout(400); await p.clock.runFor(500);
    const cdp = await ctx.newCDPSession(p); await cdp.send('Animation.enable'); await cdp.send('Animation.setPlaybackRate',{playbackRate:0.25});
    if (s.setup) { await s.setup.call(s,p); }
    await p.evaluate(()=>window.scrollTo(0,0)); await p.clock.runFor(600);
    if (s.scroll) { await p.evaluate(y=>window.scrollTo({top:y,behavior:'instant'}), s.scroll[0][1]); await p.clock.runFor(900); }
    const dir = `frames/${name}`; fs.rmSync(dir,{recursive:true,force:true}); fs.mkdirSync(dir,{recursive:true});
    const n = Math.round(s.dur*FPS); const log=[]; const clicks=new Set((s.clicks||[]).map(c=>Math.round(c*FPS))); let typed=0;
    for (let f=0; f<n; f++) {
      const t=f/FPS;
      if (s.scroll) { const y = track(s.scroll,t); await p.evaluate(y=>window.scrollTo({top:y,behavior:'instant'}), y); }
      let cur=null;
      if (s.cursor) { cur = s.cursor.call(s,t); await p.mouse.move(cur.x, cur.y); }
      if (clicks.has(f) && cur) { await p.mouse.down(); await p.mouse.up(); }
      if (s.type && t>=s.type.at && typed < s.type.text.length && t >= s.type.at + typed*s.type.every) { await p.keyboard.type(s.type.text[typed]); typed++; }
      await p.clock.runFor(DT);
      let ptr=false; if (cur) ptr = await p.evaluate(({x,y})=>{ const e=document.elementFromPoint(x,y); return !!e && getComputedStyle(e).cursor==='pointer'; }, cur);
      await p.screenshot({path:`${dir}/${String(f).padStart(4,'0')}.jpg`, type:'jpeg', quality:90});
      log.push(cur ? {x:cur.x, y:cur.y, ptr, down:[...clicks].some(c=>f>=c && f<c+5)} : null);
    }
    fs.writeFileSync(`${dir}/cursor.json`, JSON.stringify({vp:[s.ctx.viewport.width,s.ctx.viewport.height], frames:log}));
    console.log(name, n); await ctx.close();
  }
  await b.close();
})();
