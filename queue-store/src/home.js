import { gsap, ScrollTrigger, intro, initFX, marquee, splitWords, stickyBar, reduced, $, $$, cardHTML, pageUrl } from "./shell.js";
import { PRODUCTS, TEXTURES, LOOKS, fmt } from "./data.js";

/* ---- build ---- */
const railHTML = PRODUCTS.map((p) => `<a class="rail-item" href="${pageUrl(p.slug)}" aria-label="${p.name}, ${fmt(p.price)}"><img src="${p.railSrc}" alt="" draggable="false"><span class="tag"><i></i><span>${p.name}</span><b>${fmt(p.price)}</b></span></a>`).join("");
$("#railTrack").innerHTML = railHTML + railHTML.replace(/<a /g, '<a tabindex="-1" aria-hidden="true" ');
const MSG = ["Drop 04 lands Friday at 10:00", "Cash on delivery in Morocco", "Free shipping over 1000 DH", "Made in small runs", "Returns within 30 days"];
const tk = MSG.map((m) => `<span>${m}<em>✳</em></span>`).join("");
$("#tickTrack").innerHTML = tk.repeat(3) + tk.repeat(3);
$("#dropTrack").innerHTML = PRODUCTS.map((p) => cardHTML(p)).join("");
$("#texGrid").innerHTML = TEXTURES.map((p) => `<a class="tex" href="${pageUrl(p.slug)}"><img src="${p.texSrc}" alt="Close-up: ${p.texTitle}" loading="lazy" data-parallax="6"><span>${p.texTitle}</span></a>`).join("");
$("#looksTrack").innerHTML = LOOKS.map((p) => `<a class="strip-card" href="${pageUrl(p.slug)}"><div class="im"><img src="${p.lookSrc}" alt="${p.lookTitle}" loading="lazy" draggable="false"></div><small>${p.name} · ${fmt(p.price)}</small><h3>${p.lookTitle}</h3></a>`).join("");

stickyBar();
marquee($("#railTrack"), { speed: 55, pauseOnHover: true });
marquee($("#tickTrack"), { speed: 70, react: 10 });

const items = $$("#railTrack .rail-item");
const h1w = splitWords($("[data-h=h1]"));
let sway = false;

if (!reduced) {
  gsap.set(h1w, { yPercent: 115 });
  gsap.set(["[data-h=pill]", "[data-h=p]", "[data-h=card]"], { opacity: 0, y: 30 });
  gsap.set(items, { y: -700, opacity: 0, rotation: 0 });
  gsap.set(".rail .chrome", { scaleX: 0, transformOrigin: "0 50%" });
  intro.then(() => {
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
    tl.to("[data-h=pill]", { opacity: 1, y: 0, duration: 0.8 })
      .to(h1w, { yPercent: 0, duration: 1.2, stagger: 0.07 }, "-=.5")
      .to("[data-h=p]", { opacity: 1, y: 0, duration: 0.9 }, "-=.8")
      .to("[data-h=card]", { opacity: 1, y: 0, duration: 1 }, "-=.9")
      .to(".rail .chrome", { scaleX: 1, duration: 1, ease: "power3.inOut" }, "-=1.1")
      .to(items, { y: 0, opacity: 1, duration: 1.3, stagger: 0.05, ease: "bounce.out" }, "-=.7")
      .add(() => { sway = true; });
    items.slice(0, 14).forEach((it, i) => gsap.fromTo(it, { rotation: i % 2 ? 14 : -14 }, { rotation: 0, duration: 2.2, delay: 1.4 + i * 0.05, ease: "elastic.out(1,.3)" }));
  });
  // copy drifts up on scroll; garments swing with scroll velocity
  gsap.to(".hero-copy", { yPercent: -18, opacity: 0.2, ease: "none", scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: true } });
  let rot = 0, target = 0;
  ScrollTrigger.create({ onUpdate: (s) => { target = gsap.utils.clamp(-10, 10, s.getVelocity() / -260); } });
  gsap.ticker.add(() => {
    if (!sway) return;
    target *= 0.92; rot += (target - rot) * 0.12;
    if (Math.abs(rot) > 0.02) gsap.set(items, { rotation: rot });
  });
}

/* ---- horizontal pins (desktop only) ---- */
const mm = gsap.matchMedia();
mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
  const hpin = (sec, track, wrap, prio, extra) => {
    $(sec).classList.add("pin-center");
    const dist = () => Math.max(0, track.scrollWidth - wrap.clientWidth);
    return gsap.to(track, {
      x: () => -dist(), ease: "none",
      scrollTrigger: { trigger: sec, start: "top top", end: () => "+=" + dist(), pin: true, scrub: 0.7, anticipatePin: 1, invalidateOnRefresh: true, refreshPriority: prio, onUpdate: (s) => extra?.(s.progress) },
    });
  };
  const t1 = hpin("#drop", $("#dropTrack"), $("#dropWrap"), 3, (p) => ($("#dropBar i").style.transform = `scaleX(${p})`));
  const t2 = hpin("#looks", $("#looksTrack"), $("#looksWrap"), 1);
  $$("#looksTrack .strip-card img").forEach((img) => {
    gsap.fromTo(img, { xPercent: 6 }, { xPercent: -6, ease: "none", scrollTrigger: { trigger: img.parentElement, containerAnimation: t2, start: "left right", end: "right left", scrub: true } });
  });
  $$("#dropTrack .pcard").forEach((c) => gsap.from(c, { y: 60, opacity: 0.25, ease: "none", scrollTrigger: { trigger: c, containerAnimation: t1, start: "left 99%", end: "left 72%", scrub: true } }));
  return () => { $("#drop").classList.remove("pin-center"); $("#looks").classList.remove("pin-center"); };
});

/* ---- pick of the drop ---- */
if (!reduced) {
  const pkSplit = splitWords($("[data-pk-split]"));
  const pkEls = $$("[data-pk]");
  gsap.set(pkSplit, { yPercent: 115 });
  gsap.set(pkEls, { opacity: 0, y: 30 });
  gsap.set("#pickImg", { yPercent: 70, opacity: 0, rotation: 7 });
  gsap.set("#pickChrome", { scaleX: 0 });
  gsap.set("#stockBar", { scaleX: 0, transformOrigin: "0 50%" });
  const price = { v: 0 };
  const build = (st) => {
    const tl = gsap.timeline(st);
    tl.to("#pickChrome", { scaleX: 1, duration: 0.5, ease: "power3.inOut" })
      .to("#pickImg", { yPercent: 0, opacity: 1, duration: 0.9, ease: "power3.out" }, "<.1")
      .to("#pickImg", { rotation: 0, duration: 1.2, ease: "elastic.out(1,.35)" }, "<.5")
      .to(pkEls[0], { opacity: 1, y: 0, duration: 0.5 }, "<-.6")
      .to(pkSplit, { yPercent: 0, duration: 0.8, stagger: 0.1, ease: "power4.out" }, "<.1")
      .to(pkEls.slice(1), { opacity: 1, y: 0, duration: 0.6, stagger: 0.12 }, "<.2")
      .to(price, { v: 840, duration: 1.2, ease: "power2.out", onUpdate: () => ($("#pickPrice").textContent = Math.round(price.v)) }, "<")
      .to("#stockBar", { scaleX: 1, duration: 1, ease: "power3.out" }, "<.3");
    return tl;
  };
  const mm2 = gsap.matchMedia();
  mm2.add("(min-width: 900px)", () => { build({ scrollTrigger: { trigger: "#pick", start: "top top", end: "+=130%", pin: true, scrub: 0.8, anticipatePin: 1, refreshPriority: 2 } }); });
  mm2.add("(max-width: 899px)", () => { build({ scrollTrigger: { trigger: "#pick", start: "top 70%", once: true } }); });
}

/* ---- textures ---- */
if (!reduced) {
  gsap.set(".tex", { clipPath: "inset(100% 0 0 0)" });
  ScrollTrigger.batch(".tex", { start: "top 92%", once: true, onEnter: (b) => gsap.to(b, { clipPath: "inset(0% 0 0 0)", duration: 1.2, stagger: 0.12, ease: "power4.out" }) });
}

/* ---- steps ---- */
const steps = $$(".step");
if (!reduced) {
  ScrollTrigger.create({
    trigger: "#steps", start: "top 75%", end: "bottom 45%", scrub: true,
    onUpdate: (s) => { $(".steps .fill").style.transform = `scaleX(${s.progress})`; steps.forEach((el, i) => el.classList.toggle("on", s.progress > i / steps.length + 0.05)); },
  });
  steps.forEach((el) => gsap.from($$(".huge,h3,p:last-child", el), { y: 50, opacity: 0, duration: 1, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%", once: true } }));
} else steps.forEach((s) => s.classList.add("on"));

/* ---- swing tags ---- */
if (!reduced) {
  const sw = $$(".swing");
  gsap.from(sw, { rotation: (i) => (i % 2 ? -22 : 22), y: -140, opacity: 0, duration: 1.8, stagger: 0.16, ease: "elastic.out(1,.4)", scrollTrigger: { trigger: ".cord", start: "top 88%", once: true } });
  sw.forEach((s, i) => s.addEventListener("pointerenter", () => gsap.fromTo(s, { rotation: i % 2 ? 7 : -7 }, { rotation: 0, duration: 1.6, ease: "elastic.out(1,.25)", overwrite: "auto" })));
}

initFX();
