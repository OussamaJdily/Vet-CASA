const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport:{width:1440,height:900} });
  await p.goto('https://ombrine-one.vercel.app/', { waitUntil:'networkidle' }); await p.waitForTimeout(1500);
  console.log(await p.evaluate(() => ({
    htmlClass: document.documentElement.className, bodyClass: document.body.className,
    lenis: !!window.lenis || !!document.querySelector('.lenis, [data-lenis-prevent]'),
    scripts: [...document.scripts].map(s=>s.src).filter(Boolean),
    scrollBehavior: getComputedStyle(document.documentElement).scrollBehavior,
    sticky: [...document.querySelectorAll('*')].filter(e=>getComputedStyle(e).position==='sticky').map(e=>e.tagName+'.'+e.className.toString().slice(0,60)).slice(0,10),
    anims: document.getAnimations().length,
  })));
  // measure scroll response: scrollTo then read scrollY over time
  const r = await p.evaluate(async () => { window.scrollTo(0,2500); const out=[]; for (let i=0;i<10;i++){ await new Promise(r=>requestAnimationFrame(r)); out.push(Math.round(scrollY)); } return out; });
  console.log('scrollY after scrollTo', r);
  // measure transform lag in anatomy section
  const lag = await p.evaluate(async () => {
    const els=[...document.querySelectorAll('img')].filter(i=>{const r=i.getBoundingClientRect(); return r.top>-200 && r.top<900;});
    const snap=()=>els.slice(0,4).map(e=>getComputedStyle(e.closest('[style]')||e).transform.slice(0,40));
    window.scrollTo(0,3000); const out=[];
    for (let i=0;i<20;i++){ await new Promise(r=>requestAnimationFrame(r)); out.push(snap().join(' | ')); }
    return out.filter((v,i,a)=>i===0||v!==a[i-1]).length;
  });
  console.log('distinct transform states over 20 frames after jump:', lag);
  await b.close();
})();
