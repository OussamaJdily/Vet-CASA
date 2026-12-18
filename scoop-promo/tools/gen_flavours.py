# Generates compositions/flavours.html (literal markup; edit the output directly afterwards).
import pathlib
NB = "\u00a0"
F = [
  dict(key="pistachio", ground="#D5E5BE", tint="#E4EFD3", fr="Pistache", ar="فستق", total="7 150",
       items=[("corduroy-jacket","Corduroy jacket","2 860"),("fluid-wide-trousers","Fluid wide trousers","2 310"),("burgundy-loafer","Burgundy loafer","1 980")]),
  dict(key="strawberry", ground="#F6C9CF", tint="#FAE0E3", fr="Fraise", ar="فريز", total="8 140",
       items=[("boucle-jacket","Bouclé jacket","2 640"),("tweed-mini-skirt","Tweed mini skirt","2 640"),("bow-ballet-flat","Bow ballet flat","2 860")]),
  dict(key="lemon", ground="#F5E7A6", tint="#FAF0C3", fr="Citron", ar="ليمون", total="6 380",
       items=[("cable-crewneck","Cable crewneck","2 640"),("ecru-wide-trousers","Ecru wide trousers","1 760"),("patent-loafer","Patent loafer","1 980")]),
  dict(key="blueberry", ground="#C9D2F2", tint="#DDE2F8", fr="Myrtille", ar="توت", total="7 480",
       items=[("tailored-blazer","Tailored blazer","2 640"),("silk-wide-trousers","Silk wide trousers","1 980"),("polished-derby","Polished derby","2 860")]),
]
SLOT = 2.5
markup, js = [], []
for i, f in enumerate(F):
    chips = "\n".join(
        f'''        <div class="fl-chip fl-chip{i}" style="top:{430 + 140*k}px"><div class="fl-thumb" style="background:{f['tint']}"><img src="assets/img/{slug}.png" alt="" /></div><div class="fl-ctext"><div class="fl-name">{name}</div><div class="fl-price">{price.replace(' ', NB)}{NB}DH</div></div></div>'''
        for k, (slug, name, price) in enumerate(f["items"]))
    markup.append(f'''    <div id="fl-g{i}" class="fl-group" data-layout-allow-overflow>
      <div id="fl-big{i}" class="fl-big" data-layout-ignore>{f['fr']}</div>
      <div id="fl-fr{i}" class="fl-fr">{f['fr']}</div>
      <div id="fl-ar{i}" class="fl-ar" dir="rtl" lang="ar">{f['ar']}</div>
      <div id="fl-card{i}" class="fl-card"><img id="fl-photo{i}" src="assets/img/look-{f['key']}.png" alt="" /></div>
{chips}
      <div id="fl-total{i}" class="fl-total"><span class="fl-tl">Le look</span><span class="fl-tv">{f['total'].replace(' ', NB)}{NB}DH</span></div>
    </div>''')
    t0 = round(i * SLOT, 3)
    if i > 0:
        js.append(f'    tl.to("#fl-ground", {{ backgroundColor: "{f["ground"]}", duration: 0.4, ease: "power2.inOut" }}, {t0 - 0.2:.2f});')
    js.append(f'''    tl.fromTo("#fl-big{i}", {{ x: 220 }}, {{ x: -220, duration: {SLOT}, ease: "none" }}, {t0:.2f});
    tl.fromTo("#fl-big{i}", {{ opacity: 0 }}, {{ opacity: 1, duration: 0.25, ease: "power2.out" }}, {t0:.2f});
    tl.fromTo("#fl-card{i}", {{ y: 1600, filter: "blur(16px)" }}, {{ y: 0, filter: "blur(0px)", duration: 0.55, ease: "expo.out" }}, {t0:.2f});
    tl.fromTo("#fl-photo{i}", {{ scale: 1.18 }}, {{ scale: 1, duration: 1.1, ease: "power3.out" }}, {t0:.2f});
    tl.fromTo("#fl-fr{i}", {{ opacity: 0, filter: "blur(8px)" }}, {{ opacity: 1, filter: "blur(0px)", duration: 0.18, ease: "power4.out" }}, {t0 + 0.08:.2f});
    tl.fromTo("#fl-ar{i}", {{ opacity: 0, filter: "blur(8px)" }}, {{ opacity: 1, filter: "blur(0px)", duration: 0.18, ease: "power4.out" }}, {t0 + 0.16:.2f});
    tl.fromTo(".fl-chip{i}", {{ x: 90, opacity: 0, filter: "blur(8px)" }}, {{ x: 0, opacity: 1, filter: "blur(0px)", duration: 0.38, stagger: 0.09, ease: "power4.out" }}, {t0 + 0.36:.2f});
    tl.fromTo("#fl-total{i}", {{ scale: 0.6, opacity: 0 }}, {{ scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.7)" }}, {t0 + 0.8:.2f});
    tl.to(["#fl-fr{i}", "#fl-ar{i}", "#fl-card{i}", ".fl-chip{i}", "#fl-total{i}"], {{ y: -1400, filter: "blur(14px)", duration: 0.3, stagger: 0.02, ease: "power3.in" }}, {t0 + 2.17:.2f});
    tl.fromTo("#fl-big{i}", {{ opacity: 1 }}, {{ opacity: 0, duration: 0.2, ease: "power2.in", immediateRender: false }}, {t0 + 2.25:.2f});''')
js.append('    tl.to("#fl-ground", { backgroundColor: "#F6C9CF", duration: 0.4, ease: "power2.inOut" }, 9.6);')

html = f'''<template>
  <style>
%%FONTS%%
    #root {{ position: absolute; inset: 0; overflow: hidden; }}
    #fl-ground {{ position: absolute; inset: 0; background: #D5E5BE; }}
    .fl-group {{ position: absolute; inset: 0; }}
    .fl-big {{ position: absolute; left: -120px; top: 720px; font-family: "Clash Display", sans-serif; font-weight: 700; font-size: 380px; line-height: 1; letter-spacing: -0.05em; color: rgba(23,20,15,0.07); white-space: nowrap; opacity: 0; }}
    .fl-fr {{ position: absolute; left: 120px; top: 300px; font-family: "Clash Display", sans-serif; font-weight: 700; font-size: 104px; line-height: 1; letter-spacing: -0.035em; color: #17140F; opacity: 0; }}
    .fl-ar {{ position: absolute; right: 200px; top: 296px; font-family: "Alexandria", sans-serif; font-weight: 800; font-size: 80px; line-height: 1.3; color: #17140F; opacity: 0; }}
    .fl-card {{ position: absolute; left: 120px; top: 430px; width: 440px; height: 550px; border-radius: 40px; overflow: hidden; box-shadow: 0 30px 70px rgba(23,20,15,0.18); }}
    .fl-card img {{ width: 100%; height: 100%; object-fit: cover; display: block; }}
    .fl-chip {{ position: absolute; left: 500px; width: 380px; height: 128px; border-radius: 30px; background: rgba(255,255,255,0.94); box-shadow: 0 16px 40px rgba(23,20,15,0.12); display: flex; align-items: center; gap: 16px; padding: 0 18px 0 14px; opacity: 0; }}
    .fl-thumb {{ width: 98px; height: 98px; flex: 0 0 98px; border-radius: 22px; display: flex; align-items: center; justify-content: center; }}
    .fl-thumb img {{ max-width: 82px; max-height: 82px; object-fit: contain; }}
    .fl-ctext {{ display: flex; flex-direction: column; gap: 4px; }}
    .fl-name {{ font-family: "Satoshi", sans-serif; font-weight: 700; font-size: 28px; line-height: 1.05; letter-spacing: -0.01em; color: #17140F; }}
    .fl-price {{ font-family: "Satoshi", sans-serif; font-weight: 500; font-size: 28px; color: rgba(23,20,15,0.7); }}
    .fl-total {{ position: absolute; left: 120px; top: 1010px; width: 660px; height: 104px; border-radius: 52px; background: #17140F; color: #F7F3EC; display: flex; align-items: center; justify-content: space-between; padding: 0 40px; opacity: 0; }}
    .fl-tl {{ font-family: "Satoshi", sans-serif; font-weight: 500; font-size: 30px; }}
    .fl-tv {{ font-family: "Clash Display", sans-serif; font-weight: 600; font-size: 42px; letter-spacing: -0.01em; }}
  </style>
  <div id="root" data-composition-id="flavours" data-width="1080" data-height="1920" data-layout-allow-overlap>
    <div id="fl-ground"></div>
{chr(10).join(markup)}
  </div>
  <script>
    const tl = gsap.timeline({{ paused: true }});
{chr(10).join(js)}
    window.__timelines["flavours"] = tl;
  </script>
</template>
'''
# chip vertical positions: inline per index within group
for i in range(4):
    for k, top in enumerate([520, 668, 816]):
        pass
pathlib.Path("compositions/flavours.html").write_text(html)
