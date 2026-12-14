import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "@fontsource/instrument-serif";
import "@fontsource/instrument-serif/400-italic.css";
import "./style.css";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CONFIG, PRODUCTS, bySlug, fmt } from "./data.js";

gsap.registerPlugin(ScrollTrigger);
export { gsap, ScrollTrigger };

export const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
export const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const pageUrl = (slug) => `/product.html?p=${slug}`;

/* ---------------- smooth scroll ---------------- */
export let lenis = null;
if (!reduced) {
  lenis = new Lenis({ lerp: 0.09, smoothWheel: true, syncTouch: false, wheelMultiplier: 0.95 });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
export const scrollTo = (target, opts = {}) =>
  lenis ? lenis.scrollTo(target, { duration: 1.4, easing: (t) => 1 - Math.pow(1 - t, 4), ...opts })
        : (typeof target === "number" ? window.scrollTo({ top: target, behavior: "smooth" }) : target.scrollIntoView({ behavior: "smooth" }));

/* ---------------- drop countdown (every Friday 10:00 Casablanca) ---------------- */
export function nextDrop(now = new Date()) {
  for (let k = 0; k < 8; k++) {
    const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + k, CONFIG.dropHourUTC, 0, 0));
    if (d > now && d.getUTCDay() === CONFIG.dropDay) return d;
  }
  return new Date(now.getTime() + 864e5);
}
const dropTarget = nextDrop();
export const dropLabel = () => {
  const l = new Date(dropTarget.getTime() + 36e5); // Casablanca wall time
  const wd = l.toLocaleDateString("en-GB", { weekday: "short", timeZone: "UTC" });
  const dm = l.toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
  return `${wd} ${dm} · 10:00 ${CONFIG.city}`;
};
const pad2 = (n) => String(n).padStart(2, "0");
function parts() {
  let s = Math.max(0, Math.floor((dropTarget - Date.now()) / 1000));
  const d = Math.floor(s / 86400); s -= d * 86400;
  const h = Math.floor(s / 3600); s -= h * 3600;
  const m = Math.floor(s / 60); s -= m * 60;
  return [d, h, m, s];
}
function initCountdowns() {
  const timers = $$("[data-cd='timer']");
  timers.forEach((el) => {
    el.className = (el.className + " timer").trim();
    el.innerHTML = ["Days", "Hours", "Min", "Sec"].map((u) => `<div><span>00</span><small>${u}</small></div>`).join("");
  });
  $$("[data-drop-label]").forEach((el) => (el.textContent = dropLabel()));
  const tick = () => {
    const p = parts();
    timers.forEach((el) => $$("span", el).forEach((s, i) => { const v = pad2(p[i]); if (s.textContent !== v) s.textContent = v; }));
    $$("[data-cd='big']").forEach((el) => (el.textContent = `${pad2(p[0])} : ${pad2(p[1])} : ${pad2(p[2])} : ${pad2(p[3])}`));
    $$("[data-cd='short']").forEach((el) => (el.textContent = `${p[0]}d ${pad2(p[1])}h ${pad2(p[2])}m ${pad2(p[3])}s`));
  };
  tick();
  setInterval(tick, 1000);
}

/* ---------------- toast ---------------- */
let toastEl, toastT;
export function toast(msg) {
  if (!toastEl) { toastEl = document.createElement("div"); toastEl.className = "toast"; toastEl.setAttribute("role", "status"); document.body.appendChild(toastEl); }
  toastEl.textContent = msg; toastEl.classList.add("on");
  clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove("on"), 2200);
}

/* ---------------- cart ---------------- */
const KEY = "queue-cart-v1";
let items = [];
try { items = JSON.parse(localStorage.getItem(KEY) || "[]").filter((i) => bySlug(i.slug)); } catch { items = []; }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(items)); } catch {} document.dispatchEvent(new CustomEvent("cart:change")); };
export const cart = {
  items: () => items,
  count: () => items.reduce((a, i) => a + i.qty, 0),
  total: () => items.reduce((a, i) => a + i.qty * bySlug(i.slug).price, 0),
  add(slug, size, qty = 1) {
    const f = items.find((i) => i.slug === slug && i.size === size);
    f ? (f.qty += qty) : items.push({ slug, size, qty });
    save();
  },
  set(slug, size, qty) {
    const f = items.find((i) => i.slug === slug && i.size === size);
    if (!f) return;
    f.qty = qty;
    if (f.qty <= 0) items = items.filter((i) => i !== f);
    save();
  },
  clear() { items = []; save(); },
};

/* ---------------- shared markup ---------------- */
const MARK = "/img/tIfs9y6mJF9E4WNcZG3R9Qcc.svg";
const LINKS = [["Shop", "/shop.html"], ["Lookbook", "/lookbook.html"], ["Size guide", "/size-guide.html"], ["Shipping", "/shipping.html"], ["Contact", "/contact.html"]];
const here = location.pathname.replace(/\/$/, "/index.html");

function renderNav() {
  const nav = document.createElement("header");
  nav.className = "nav";
  nav.innerHTML = `<div class="nav-bar">
    <a class="brand" href="/" aria-label="QUEUE, home"><img src="${MARK}" width="26" height="26" alt=""><b>QUEUE</b><small>Drop 04</small></a>
    <nav class="nav-links" aria-label="Main">${LINKS.map(([t, h]) => `<a href="${h}" class="${here.endsWith(h) ? "on" : ""}">${t}</a>`).join("")}</nav>
    <div class="nav-right"><button class="cart-btn" data-open-cart aria-label="Open cart"><span>Cart</span><span class="n">0</span></button>
    <button class="burger" aria-label="Open menu" aria-expanded="false"><i></i><i></i></button></div></div>`;
  document.body.prepend(nav);
  const menu = document.createElement("div");
  menu.className = "menu"; menu.id = "menu";
  menu.innerHTML = `<nav aria-label="Mobile">${[["Home", "/"], ...LINKS].map(([t, h]) => `<a href="${h}"><span>${t}</span></a>`).join("")}</nav>
    <p>Cash on delivery in Morocco.<br>Free shipping over ${fmt(CONFIG.freeShippingOver)}.<br>Returns within 30 days.</p>`;
  document.body.insertBefore(menu, nav.nextSibling);
  const burger = $(".burger", nav);
  let open = false;
  const setMenu = (v) => {
    open = v; burger.classList.toggle("open", v); burger.setAttribute("aria-expanded", v); burger.setAttribute("aria-label", v ? "Close menu" : "Open menu");
    document.body.classList.toggle("locked", v); v ? lenis?.stop() : lenis?.start();
    menu.style.visibility = "visible";
    gsap.to(menu, { clipPath: v ? "inset(0 0 0% 0)" : "inset(0 0 100% 0)", duration: v ? 0.7 : 0.5, ease: "power4.inOut", onComplete: () => { if (!v) menu.style.visibility = "hidden"; } });
    if (v) gsap.fromTo($$("a span", menu), { yPercent: 110 }, { yPercent: 0, duration: 0.8, stagger: 0.06, ease: "power4.out", delay: 0.25 });
  };
  burger.addEventListener("click", () => setMenu(!open));
  $$("a", menu).forEach((a) => a.addEventListener("click", () => setMenu(false)));
  addEventListener("keydown", (e) => e.key === "Escape" && open && setMenu(false));
  // hide on scroll down, show on up
  let last = 0;
  const onScroll = (y) => { nav.classList.toggle("hide", y > last && y > 240 && !open); last = y; };
  lenis ? lenis.on("scroll", ({ scroll }) => onScroll(scroll)) : addEventListener("scroll", () => onScroll(scrollY), { passive: true });
}

function renderFooter() {
  const f = document.createElement("footer");
  f.className = "footer";
  const g = ["YFf8uV6xapvvwtiYqLycmSONQ3I", "OtI3wXa0alnLypahbT94cTg", "3gcdsO9QA8K8H9LpMfxwScAYc", "nlkLQzofrIOnfhty7wPlJxJNygE", "GkA7nNYoOkm2FuZdvhgPMPxQDOg", "VWFXWWOaBJMwtcP5Zlce6ZZbuSc", "HlbLLHiHNS9r509F7A6rAplUT70"];
  f.innerHTML = `<div class="footer-rail"><div class="pegboard" aria-hidden="true"></div><span class="chrome"></span>
    <div class="footer-g">${g.map((x) => `<img src="/img/${x}.webp" alt="" loading="lazy">`).join("")}</div></div>
    <div class="footer-body wrap"><div class="footer-top"><p class="wordmark" aria-label="QUEUE">${[..."QUEUE"].map((c) => `<span>${c}</span>`).join("")}</p>
    <div class="footer-cols"><div><p class="eyebrow">Shop</p><a href="/shop.html">All pieces</a><a href="/lookbook.html">Lookbook</a><a href="/size-guide.html">Size guide</a></div>
    <div><p class="eyebrow">Help</p><a href="/shipping.html">Shipping &amp; returns</a><a href="/contact.html">Contact</a><a href="${waLink("Hello QUEUE")}" target="_blank" rel="noopener">WhatsApp</a></div>
    <div><p class="eyebrow">Follow</p><a href="${CONFIG.instagram}" target="_blank" rel="noopener">Instagram</a><a href="${CONFIG.tiktok}" target="_blank" rel="noopener">TikTok</a></div></div></div>
    <div class="legal-row"><p>© ${new Date().getFullYear()} QUEUE · ${CONFIG.city} · Made in small runs</p><p>Cash on delivery</p></div></div>`;
  document.body.appendChild(f);
  if (!reduced) {
    const imgs = $$(".footer-g img", f);
    gsap.set(imgs, { transformOrigin: "50% 0", rotate: 0 });
    gsap.fromTo(imgs, { y: -240, rotate: (i) => (i % 2 ? 10 : -10), opacity: 0 }, { y: 0, rotate: 0, opacity: 1, duration: 1.4, stagger: 0.08, ease: "elastic.out(1,.55)", scrollTrigger: { trigger: f, start: "top 85%" } });
    gsap.from($$(".wordmark span", f), { yPercent: 105, duration: 1, stagger: 0.06, ease: "power4.out", scrollTrigger: { trigger: ".footer-body", start: "top 85%" } });
  }
}

/* ---------------- whatsapp ---------------- */
export const waLink = (text) => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
export function orderText(extra = {}) {
  const lines = items.map((i) => { const p = bySlug(i.slug); return `- ${i.qty}x ${p.name}${i.size !== "One size" ? ` (${i.size})` : ""} - ${fmt(p.price * i.qty)}`; });
  return ["Hello QUEUE, I would like to order:", ...lines, `Total: ${fmt(cart.total())}`, "Payment: cash on delivery",
    extra.name && `Name: ${extra.name}`, extra.phone && `Phone: ${extra.phone}`, extra.city && `City: ${extra.city}`, extra.address && `Address: ${extra.address}`].filter(Boolean).join("\n");
}

/* ---------------- cart drawer + quick add ---------------- */
const scrim = document.createElement("div"); scrim.className = "scrim";
const drawer = document.createElement("aside"); drawer.className = "drawer"; drawer.setAttribute("aria-label", "Cart"); drawer.setAttribute("aria-hidden", "true");
const qm = document.createElement("div"); qm.className = "qm"; qm.setAttribute("role", "dialog"); qm.setAttribute("aria-label", "Choose size");
let drawerOpen = false;

export function openCart(v = true) {
  drawerOpen = v;
  drawer.classList.toggle("on", v); scrim.classList.toggle("on", v); drawer.setAttribute("aria-hidden", !v);
  v ? lenis?.stop() : (!qm.classList.contains("on") && lenis?.start());
  document.body.classList.toggle("locked", v);
  if (v) renderDrawer();
}
function closeAll() { openCart(false); qm.classList.remove("on"); scrim.classList.remove("on"); lenis?.start(); document.body.classList.remove("locked"); }

function renderDrawer() {
  const total = cart.total(), left = Math.max(0, CONFIG.freeShippingOver - total), pct = Math.min(100, (total / CONFIG.freeShippingOver) * 100);
  const lines = items.map((i) => {
    const p = bySlug(i.slug);
    return `<div class="line"><img src="${p.cardSrc || p.railSrc}" alt="" style="${p.cardSrc ? "" : "object-fit:contain"}"><div class="info">
      <div class="row"><h3>${p.name}</h3><span class="mono">${fmt(p.price * i.qty)}</span></div>
      <span class="mono muted">${i.size}</span>
      <div class="row"><div class="qty"><button data-q="-1" data-s="${i.slug}" data-z="${i.size}" aria-label="Less">−</button><span>${i.qty}</span><button data-q="1" data-s="${i.slug}" data-z="${i.size}" aria-label="More">+</button></div>
      <button class="rm" data-rm data-s="${i.slug}" data-z="${i.size}">Remove</button></div></div></div>`;
  }).join("");
  drawer.innerHTML = `<header><h3 class="h2" style="font-size:36px">Your order</h3><button class="close" aria-label="Close cart" data-close>✕</button></header>
  <div class="dr-body">
    ${items.length ? `<div class="ship"><p class="mono">${left ? `Add ${fmt(left)} for free shipping` : "Free shipping unlocked"}</p><div class="bar"><i style="width:${pct}%"></i></div></div>${lines}
    <form id="cform" class="stack" style="gap:12px" novalidate><p class="eyebrow muted" style="margin-top:6px">Delivery details</p>
      <label class="field"><span>Full name</span><input name="name" autocomplete="name" required></label>
      <div class="row2"><label class="field"><span>Phone</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="06 00 00 00 00" required></label>
      <label class="field"><span>City</span><input name="city" autocomplete="address-level2" placeholder="Casablanca" required></label></div>
      <label class="field"><span>Address (optional)</span><input name="address" autocomplete="street-address"></label></form>`
    : `<div class="empty"><p class="h2">Nothing on the rail yet.</p><a class="btn btn-primary" href="/shop.html"><span>Shop the drop</span><i class="disc">→</i></a></div>`}
  </div>
  ${items.length ? `<div class="dr-foot"><div class="tot"><span class="mono">Total, pay on delivery</span><span>${fmt(total)}</span></div>
    <button class="btn btn-signal btn-full" data-send><span>Send order on WhatsApp</span><i class="disc">→</i></button>
    <p class="mono muted" style="text-align:center">We confirm on WhatsApp before we ship · Cash to the courier</p></div>` : ""}`;
}
drawer.addEventListener("click", (e) => {
  const t = e.target.closest("button"); if (!t) return;
  if (t.hasAttribute("data-close")) closeAll();
  if (t.dataset.q) { const i = items.find((x) => x.slug === t.dataset.s && x.size === t.dataset.z); cart.set(t.dataset.s, t.dataset.z, i.qty + +t.dataset.q); renderDrawer(); }
  if (t.hasAttribute("data-rm")) { cart.set(t.dataset.s, t.dataset.z, 0); renderDrawer(); }
  if (t.hasAttribute("data-send")) {
    const f = $("#cform", drawer); const v = Object.fromEntries(new FormData(f));
    let ok = true;
    ["name", "phone", "city"].forEach((k) => {
      const bad = !v[k]?.trim() || (k === "phone" && v[k].replace(/\D/g, "").length < 8);
      f.elements[k].closest(".field").classList.toggle("err", bad); if (bad) ok = false;
    });
    if (!ok) { toast("Fill name, phone and city"); f.querySelector(".err input")?.focus(); return; }
    window.open(waLink(orderText(v)), "_blank", "noopener");
  }
});
scrim.addEventListener("click", closeAll);
addEventListener("keydown", (e) => e.key === "Escape" && closeAll());

export function openQuickAdd(slug) {
  const p = bySlug(slug); if (!p) return;
  const one = p.sizes.length === 1;
  if (one) { cart.add(slug, p.sizes[0]); toast(`${p.name} added`); openCart(true); return; }
  let size = null;
  qm.innerHTML = `<div class="top"><img src="${p.cardSrc || p.railSrc}" alt="" style="${p.cardSrc ? "" : "object-fit:contain"}"><div><h3>${p.name}</h3><p class="mono" style="margin-top:6px">${fmt(p.price)}</p></div><button class="close" style="margin-left:auto;width:40px;height:40px;border-radius:99px;box-shadow:inset 0 0 0 1px var(--line2)" data-close aria-label="Close">✕</button></div>
    <div><p class="eyebrow" style="margin-bottom:10px">Pick your size · <a href="/size-guide.html" style="text-decoration:underline">size guide</a></p><div class="sizes">${p.sizes.map((s) => `<button class="sz" data-sz="${s}">${s}</button>`).join("")}</div></div>
    <button class="btn btn-primary btn-full" data-add><span>Add to order</span><i class="disc">→</i></button>`;
  qm.classList.add("on"); scrim.classList.add("on"); lenis?.stop();
  qm.onclick = (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.close !== undefined) closeAll();
    if (b.dataset.sz) { size = b.dataset.sz; $$(".sz", qm).forEach((x) => x.classList.toggle("on", x === b)); }
    if (b.dataset.add !== undefined) {
      if (!size) { const s = $(".sizes", qm); s.classList.remove("shake"); void s.offsetWidth; s.classList.add("shake"); toast("Pick a size"); return; }
      cart.add(slug, size); qm.classList.remove("on"); toast(`${p.name} added`); openCart(true);
    }
  };
}

/* ---------------- card markup ---------------- */
export function cardHTML(p, { eager = false } = {}) {
  const src = p.cardSrc || p.railSrc;
  return `<article class="pcard"><div class="phw" style="position:relative"><a class="ph" href="${pageUrl(p.slug)}" aria-label="${p.name}, ${fmt(p.price)}">
    <img src="${src}" alt="${p.name}" class="${p.cardSrc ? "" : "rail-img"}" ${eager ? "" : 'loading="lazy"'} draggable="false"></a>
    ${p.low ? '<span class="status">Low stock</span>' : ""}<button class="qa" data-qa="${p.slug}" aria-label="Quick add ${p.name}">Quick add</button></div>
    <a class="meta" href="${pageUrl(p.slug)}"><h3>${p.name}</h3><p class="pr">${fmt(p.price)}</p></a></article>`;
}
document.addEventListener("click", (e) => {
  const q = e.target.closest("[data-qa]"); if (q) { e.preventDefault(); openQuickAdd(q.dataset.qa); }
  if (e.target.closest("[data-open-cart]")) openCart(true);
  const a = e.target.closest("a[href^='#']"); if (a && a.getAttribute("href").length > 1) { const t = $(a.getAttribute("href")); if (t) { e.preventDefault(); scrollTo(t, { offset: -70 }); } }
});

/* ---------------- helpers for pages ---------------- */
export function splitWords(el) {
  const walk = (node) => {
    [...node.childNodes].forEach((c) => {
      if (c.nodeType === 3) {
        const frag = document.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach((tok) => {
          if (!tok) return;
          if (/^\s+$/.test(tok)) { frag.appendChild(document.createTextNode(" ")); return; }
          const w = document.createElement("span"); w.className = "w"; const i = document.createElement("span"); i.textContent = tok; w.appendChild(i); frag.appendChild(w);
        });
        node.replaceChild(frag, c);
      } else if (c.nodeType === 1 && c.tagName !== "BR") walk(c);
    });
  };
  if (!el.dataset.splitDone) { el.setAttribute("aria-label", el.textContent.trim()); walk(el); el.dataset.splitDone = 1; }
  return $$(".w>span", el);
}

export function marquee(track, { speed = 60, react = 7, pauseOnHover = false } = {}) {
  if (reduced) return;
  let x = 0, paused = false;
  if (pauseOnHover) { track.parentElement.addEventListener("pointerenter", () => (paused = true)); track.parentElement.addEventListener("pointerleave", () => (paused = false)); }
  gsap.ticker.add((_, dt) => {
    const v = lenis ? Math.abs(lenis.velocity) : 0;
    const k = paused ? 0.12 : 1;
    x -= (speed + v * react) * k * (dt / 1000);
    const half = track.scrollWidth / 2;
    if (-x >= half) x += half;
    track.style.transform = `translate3d(${x}px,0,0)`;
  });
}

export function initFX(root = document) {
  if (reduced) { $$("[data-fade]", root).forEach((e) => (e.style.opacity = 1, e.style.transform = "none")); return; }
  $$("[data-split]", root).forEach((el) => {
    const w = splitWords(el);
    gsap.set(w, { yPercent: 115 });
    ScrollTrigger.create({ trigger: el, start: "top 88%", once: true, onEnter: () => gsap.to(w, { yPercent: 0, duration: 1.1, stagger: 0.045, ease: "power4.out" }) });
  });
  $$("[data-fade]", root).forEach((el) => {
    ScrollTrigger.create({ trigger: el, start: "top 90%", once: true, onEnter: () => gsap.to(el, { opacity: 1, y: 0, duration: 1, ease: "power3.out", delay: +el.dataset.fade || 0 }) });
  });
  $$("[data-parallax]", root).forEach((img) => {
    const amt = +img.dataset.parallax || 8;
    gsap.fromTo(img, { yPercent: -amt }, { yPercent: amt, ease: "none", scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
  });
}

function magnet() {
  if (!fine || reduced) return;
  $$(".btn-primary,.btn-signal,.btn-outline").forEach((b) => {
    const xTo = gsap.quickTo(b, "x", { duration: 0.5, ease: "power3" }), yTo = gsap.quickTo(b, "y", { duration: 0.5, ease: "power3" });
    b.addEventListener("pointermove", (e) => { const r = b.getBoundingClientRect(); xTo((e.clientX - r.left - r.width / 2) * 0.18); yTo((e.clientY - r.top - r.height / 2) * 0.28); });
    b.addEventListener("pointerleave", () => { xTo(0); yTo(0); });
  });
}

export function stickyBar({ after = () => innerHeight * 0.9 } = {}) {
  const b = document.createElement("div");
  b.className = "sbar";
  b.innerHTML = `<div class="t"><b>Doors open in</b><span data-cd="short"></span></div><a class="btn btn-signal" href="/shop.html"><span>Shop the drop</span><i class="disc">→</i></a>`;
  document.body.appendChild(b);
  const upd = (y) => b.classList.toggle("on", y > after() && y + innerHeight < document.documentElement.scrollHeight - 200);
  lenis ? lenis.on("scroll", ({ scroll }) => upd(scroll)) : addEventListener("scroll", () => upd(scrollY), { passive: true });
}

/* ---------------- boot ---------------- */
const bar = document.createElement("div"); bar.id = "progress"; document.body.appendChild(bar);
renderNav(); renderFooter();
document.body.append(scrim, drawer, qm);
const badge = () => { const n = $(".cart-btn .n"); if (!n) return; const c = cart.count(); n.textContent = c; n.classList.remove("bump"); void n.offsetWidth; n.classList.add("bump"); };
document.addEventListener("cart:change", () => { badge(); if (drawerOpen) renderDrawer(); });
$(".cart-btn .n").textContent = cart.count();
initCountdowns();
magnet();
ScrollTrigger.create({ start: 0, end: "max", onUpdate: (s) => (bar.style.transform = `scaleX(${s.progress})`) });
addEventListener("load", () => ScrollTrigger.refresh());

/* ---------------- intro loader (home, once per session) ---------------- */
export const intro = new Promise((resolve) => {
  const first = location.pathname === "/" || location.pathname.endsWith("index.html");
  let seen = false; try { seen = sessionStorage.getItem("q-intro") === "1"; } catch {}
  if (!first || seen || reduced) return resolve();
  try { sessionStorage.setItem("q-intro", "1"); } catch {}
  const l = document.createElement("div"); l.id = "loader";
  l.innerHTML = `<div><b>${[..."QUEUE"].map((c) => `<span>${c}</span>`).join("")}</b><small>Drop 04 · ${CONFIG.city}</small></div>`;
  document.body.appendChild(l); lenis?.stop();
  const tl = gsap.timeline({ onComplete: () => { l.remove(); lenis?.start(); resolve(); } });
  tl.from($$("b span", l), { yPercent: 110, duration: 0.7, stagger: 0.06, ease: "power4.out" })
    .from($("small", l), { opacity: 0, y: 10, duration: 0.4 }, "-=.3")
    .to(l, { clipPath: "inset(0 0 100% 0)", duration: 0.8, ease: "power4.inOut" }, "+=.25");
  tl.eventCallback("onUpdate", () => { if (tl.progress() > 0.8) resolve(); });
});
