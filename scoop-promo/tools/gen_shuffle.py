# Generates compositions/shuffle.html (literal markup; edit the output directly afterwards).
import pathlib
NB = "\u00a0"
SLOT = 330
rows = [
  dict(id="tops", top=500, h=230, start=2, land=7, dur=1.0,
       items=["suede-bomber","cable-crewneck","knit-polo","boucle-jacket","nappa-zip-jacket","corduroy-jacket","double-breasted-jacket","cashmere-cardigan","tailored-blazer","suede-overshirt"],
       chip=("Cashmere cardigan","3 960")),
  dict(id="bottoms", top=742, h=262, start=1, land=8, dur=1.2,
       items=["pleated-maxi-skirt","ecru-wide-trousers","fluid-wide-trousers","silk-wide-trousers","pleated-maxi-skirt","ecru-wide-trousers","fluid-wide-trousers","silk-wide-trousers","tweed-mini-skirt","ecru-wide-trousers","fluid-wide-trousers"],
       chip=("Tweed mini skirt","2 640")),
  dict(id="shoes", top=1012, h=104, start=1, land=9, dur=1.4,
       items=["patent-loafer","polished-derby","satin-mule","ballet-flat","kitten-slingback","burgundy-loafer","strappy-sandal","bow-ballet-flat","patent-loafer","penny-loafer","satin-mule","ballet-flat"],
       chip=("Penny loafer","2 640")),
]
CLICK = 1.15
mk, js = [], []
for r in rows:
    items = "".join(f'<div class="sh-slot"><img src="assets/img/{s}.png" alt="" /></div>' for s in r["items"])
    mk.append(f'''    <div id="sh-row-{r['id']}" class="sh-row" style="top:{r['top']}px;height:{r['h']}px" data-layout-ignore>
      <div id="sh-strip-{r['id']}" class="sh-strip">{items}</div>
    </div>''')
    x0 = 235 - SLOT * r["start"]; x1 = 235 - SLOT * r["land"]
    land = CLICK + r["dur"]
    js.append(f'''    tl.fromTo("#sh-strip-{r['id']}", {{ x: {x0} }}, {{ x: {x1}, duration: {r['dur']}, ease: "power4.out" }}, {CLICK});
    tl.fromTo("#sh-strip-{r['id']}", {{ filter: "blur(0px)" }}, {{ filter: "blur(20px)", duration: 0.08, ease: "none" }}, {CLICK});
    tl.to("#sh-strip-{r['id']}", {{ filter: "blur(0px)", duration: {r['dur'] - 0.15:.2f}, ease: "power3.out" }}, {CLICK + 0.1:.2f});
    tl.fromTo("#sh-chip-{r['id']}", {{ scale: 0.6, opacity: 0 }}, {{ scale: 1, opacity: 1, duration: 0.38, ease: "back.out(1.8)" }}, {land - 0.04:.2f});''')
    name, price = r["chip"]
    ctop = r["top"] + r["h"] / 2 - 62
    mk.append(f'''    <div id="sh-chip-{r['id']}" class="sh-chip" style="top:{ctop:.0f}px"><div class="sh-cname">{name}</div><div class="sh-cprice">{price.replace(' ', NB)}{NB}DH</div></div>''')

html = f'''<template>
  <style>
%%FONTS%%
    #root {{ position: absolute; inset: 0; overflow: hidden; }}
    #sh-ground {{ position: absolute; inset: 0; background: #F6C9CF; }}
    #sh-big {{ position: absolute; left: -60px; top: 1300px; font-family: "Clash Display", sans-serif; font-weight: 700; font-size: 360px; line-height: 1; letter-spacing: -0.05em; color: rgba(23,20,15,0.09); white-space: nowrap; }}
    #sh-head {{ position: absolute; left: 0; right: 0; top: 300px; text-align: center; }}
    #sh-fr {{ font-family: "Clash Display", sans-serif; font-weight: 700; font-size: 92px; line-height: 1; letter-spacing: -0.035em; color: #17140F; }}
    #sh-fr span {{ display: inline-block; }}
    #sh-ar {{ font-family: "Alexandria", sans-serif; font-weight: 700; font-size: 50px; line-height: 1.3; color: #17140F; margin-top: 16px; }}
    .sh-row {{ position: absolute; left: 0; width: 1080px; overflow: hidden; }}
    .sh-strip {{ position: absolute; left: 0; top: 0; height: 100%; display: flex; }}
    .sh-slot {{ width: {SLOT}px; height: 100%; flex: 0 0 {SLOT}px; display: flex; align-items: center; justify-content: center; }}
    .sh-slot img {{ max-width: 250px; max-height: 100%; object-fit: contain; filter: drop-shadow(0 18px 22px rgba(23,20,15,0.16)); }}
    .sh-veil {{ position: absolute; top: 496px; height: 624px; background: rgba(246,201,207,0.62); backdrop-filter: blur(7px); -webkit-backdrop-filter: blur(7px); }}
    #sh-veil-l {{ left: 0; width: 250px; }}
    #sh-veil-r {{ left: 550px; width: 530px; }}
    .sh-chip {{ position: absolute; left: 548px; width: 230px; height: 124px; border-radius: 26px; background: rgba(255,255,255,0.95); box-shadow: 0 14px 34px rgba(23,20,15,0.14); padding: 14px 18px; display: flex; flex-direction: column; justify-content: center; opacity: 0; }}
    .sh-cname {{ font-family: "Satoshi", sans-serif; font-weight: 700; font-size: 28px; line-height: 1.08; color: #17140F; }}
    .sh-cprice {{ font-family: "Satoshi", sans-serif; font-weight: 500; font-size: 28px; color: rgba(23,20,15,0.7); margin-top: 4px; white-space: nowrap; }}
    #sh-btn {{ position: absolute; left: 120px; top: 1146px; width: 250px; height: 92px; border-radius: 46px; background: #17140F; color: #F7F3EC; display: flex; align-items: center; gap: 16px; padding: 0 14px; font-family: "Satoshi", sans-serif; font-weight: 700; font-size: 32px; box-shadow: 0 16px 34px rgba(23,20,15,0.22); }}
    #sh-dice {{ width: 64px; height: 64px; border-radius: 32px; background: #D5E5BE; display: flex; align-items: center; justify-content: center; }}
    #sh-sum {{ position: absolute; right: 300px; top: 1140px; text-align: right; color: #17140F; }}
    #sh-sum-l {{ font-family: "Satoshi", sans-serif; font-weight: 500; font-size: 28px; }}
    #sh-total {{ font-family: "Clash Display", sans-serif; font-weight: 600; font-size: 58px; letter-spacing: -0.02em; line-height: 1.05; white-space: nowrap; }}
    #sh-cursor {{ position: absolute; left: 0; top: 0; width: 66px; height: 66px; }}
  </style>
  <div id="root" data-composition-id="shuffle" data-width="1080" data-height="1920" data-layout-allow-overlap>
    <div id="sh-ground"></div>
    <div id="sh-big" data-layout-ignore>Shuffle</div>
{chr(10).join(m for m in mk if 'sh-row' in m)}
    <div id="sh-veil-l" class="sh-veil" data-layout-ignore></div>
    <div id="sh-veil-r" class="sh-veil" data-layout-ignore></div>
{chr(10).join(m for m in mk if 'sh-chip' in m)}
    <div id="sh-head">
      <div id="sh-fr"><span>Un</span> <span>look.</span> <span>Un</span> <span>clic.</span></div>
      <div id="sh-ar" dir="rtl" lang="ar">لوك كامل بكليك وحدة.</div>
    </div>
    <div id="sh-btn"><div id="sh-dice"><svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#17140F" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="8.5" cy="8.5" r="1.2" fill="#17140F"/><circle cx="15.5" cy="15.5" r="1.2" fill="#17140F"/><circle cx="12" cy="12" r="1.2" fill="#17140F"/></svg></div><span>Shuffle</span></div>
    <div id="sh-sum"><div id="sh-sum-l">Le look</div><div id="sh-total">6{NB}380{NB}DH</div></div>
    <svg id="sh-cursor" viewBox="0 0 32 32" data-layout-ignore><path d="M6 3 L6 25 L11.5 19.8 L15.4 28.4 L19.2 26.7 L15.4 18.3 L23 18.3 Z" fill="#17140F" stroke="#FFFFFF" stroke-width="2" stroke-linejoin="round"/></svg>
  </div>
  <script>
    const tl = gsap.timeline({{ paused: true }});
    const fmt = (v) => Math.round(v).toString().replace(/\\B(?=(\\d{{3}})+(?!\\d))/g, "{NB}") + "{NB}DH";
    tl.fromTo("#sh-fr span", {{ opacity: 0, filter: "blur(6px)" }}, {{ opacity: 1, filter: "blur(0px)", duration: 0.14, stagger: 0.07, ease: "power4.out" }}, 0.05);
    tl.fromTo("#sh-ar", {{ opacity: 0, filter: "blur(8px)" }}, {{ opacity: 1, filter: "blur(0px)", duration: 0.2, ease: "power4.out" }}, 0.35);
    tl.fromTo(".sh-row", {{ opacity: 0, y: 80 }}, {{ opacity: 1, y: 0, duration: 0.5, stagger: 0.07, ease: "expo.out" }}, 0.0);
    tl.fromTo(["#sh-btn", "#sh-sum"], {{ opacity: 0, y: 40 }}, {{ opacity: 1, y: 0, duration: 0.45, stagger: 0.06, ease: "expo.out" }}, 0.15);
    tl.fromTo("#sh-big", {{ x: 120 }}, {{ x: -260, duration: 5.4, ease: "none" }}, 0);
    // The cursor comes in and presses Shuffle; the click spins the rails.
    tl.fromTo("#sh-cursor", {{ x: 1020, y: 1700 }}, {{ x: 236, y: 1178, duration: 0.62, ease: "power3.inOut" }}, 0.5);
    tl.to("#sh-cursor", {{ scale: 0.82, duration: 0.07, ease: "power2.in", transformOrigin: "20% 10%" }}, {CLICK - 0.07});
    tl.to("#sh-cursor", {{ scale: 1, duration: 0.18, ease: "power2.out" }}, {CLICK});
    tl.to("#sh-btn", {{ scale: 0.93, duration: 0.07, ease: "power2.in" }}, {CLICK - 0.07});
    tl.to("#sh-btn", {{ scale: 1, duration: 0.3, ease: "back.out(2.2)" }}, {CLICK});
    tl.fromTo("#sh-dice", {{ rotation: 0 }}, {{ rotation: 360, duration: 0.7, ease: "power3.out" }}, {CLICK});
{chr(10).join(js)}
    const counter = {{ v: 6380 }};
    tl.fromTo(counter, {{ v: 6380 }}, {{ v: 9240, duration: 1.4, ease: "power3.out", onUpdate: () => {{ document.querySelector("#sh-total").textContent = fmt(counter.v); }} }}, {CLICK + 0.05});
    tl.to("#sh-cursor", {{ x: 980, y: 1500, duration: 0.6, ease: "power2.in" }}, 3.2);
    // Exit: everything whips up while the ground floods to cream.
    tl.to(["#sh-head", "#sh-row-tops", "#sh-chip-tops", "#sh-row-bottoms", "#sh-chip-bottoms", "#sh-row-shoes", "#sh-chip-shoes", "#sh-btn", "#sh-sum", "#sh-veil-l", "#sh-veil-r"], {{ y: -1500, filter: "blur(14px)", duration: 0.32, stagger: 0.015, ease: "power3.in" }}, 4.95);
    tl.to("#sh-ground", {{ backgroundColor: "#F7F3EC", duration: 0.4, ease: "power2.inOut" }}, 5.0);
    tl.to("#sh-big", {{ opacity: 0, duration: 0.25 }}, 5.0);
    window.__timelines["shuffle"] = tl;
  </script>
</template>
'''
pathlib.Path("compositions/shuffle.html").write_text(html)
