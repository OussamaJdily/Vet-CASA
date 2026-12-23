import { gsap, initFX, cart, openCart, toast, waLink, cardHTML, splitWords, reduced, lenis, $, $$ } from "./shell.js";
import { CONFIG, PRODUCTS, bySlug, fmt } from "./data.js";

const slug = new URLSearchParams(location.search).get("p");
const p = bySlug(slug);
const root = $("#product");
if (!p) { location.replace("/shop.html"); throw new Error("unknown product"); }

document.title = `${p.name} · QUEUE`;
document.querySelector('meta[name="description"]').content = `${p.name}, ${fmt(p.price)}. ${p.blurb} Cash on delivery across Morocco.`;
const ld = document.createElement("script");
ld.type = "application/ld+json";
ld.textContent = JSON.stringify({ "@context": "https://schema.org", "@type": "Product", name: p.name, description: p.blurb, image: [location.origin + (p.cardSrc || p.railSrc)], brand: { "@type": "Brand", name: "QUEUE" }, offers: { "@type": "Offer", priceCurrency: "MAD", price: p.price, availability: "https://schema.org/InStock" } });
document.head.appendChild(ld);

const photo = (src, alt) => `<div class="ph-main tall"><img src="${src}" alt="${alt}"></div>`;
const rail = `<div class="ph-main onrail"><div class="pegboard"></div><span class="chrome"></span><img src="${p.railSrc}" alt="${p.name} on a chrome rail"></div>`;
const gallery = [p.cardSrc ? photo(p.cardSrc, p.name) : rail, p.lookSrc && photo(p.lookSrc, p.lookTitle), p.texSrc && photo(p.texSrc, `Close-up: ${p.texTitle}`), p.cardSrc && rail].filter(Boolean);
const related = PRODUCTS.filter((x) => x.slug !== p.slug).sort((a, b) => (b.cat === p.cat) - (a.cat === p.cat)).slice(0, 4);
const one = p.sizes.length === 1;

root.innerHTML = `
<section class="product"><div class="wrap p-in">
  <div class="gallery" id="gal">${gallery.join("")}</div>
  <div class="info">
    <nav class="crumbs mono" aria-label="Breadcrumb"><a href="/shop.html">Shop</a><span>/</span><a href="/shop.html?cat=${p.cat}">${p.cat}</a></nav>
    <div class="dots" id="dots">${gallery.map((_, i) => `<i class="${i ? "" : "on"}"></i>`).join("")}</div>
    <h1 class="display" style="font-size:clamp(44px,5.4vw,76px)" data-name>${p.name}</h1>
    <p class="price" style="font-size:clamp(40px,4vw,56px)">${fmt(p.price)}</p>
    <div class="chips">${p.low ? '<span class="chip hot">Low stock</span>' : ""}<span class="chip">Made once</span><span class="chip">${p.fabric}</span></div>
    <p class="lead">${p.blurb}</p>
    <div>${one ? "" : `<p class="eyebrow" style="margin-bottom:12px">Size · <a href="/size-guide.html" style="text-decoration:underline">size guide</a></p><div class="sizes" id="sizes">${p.sizes.map((s) => `<button class="sz" data-sz="${s}">${s}</button>`).join("")}</div>`}</div>
    <div class="stack" style="gap:10px">
      <button class="btn btn-primary btn-full" id="add"><span>Add to order · ${fmt(p.price)}</span><i class="disc">+</i></button>
      <button class="btn btn-outline btn-full" id="wa"><span>Order this on WhatsApp</span><i class="disc">→</i></button>
    </div>
    <div class="chips"><span class="chip">Cash on delivery</span><span class="chip">Free shipping over ${fmt(CONFIG.freeShippingOver)}</span><span class="chip">30-day returns</span></div>
    <div class="acc">
      <details open><summary>Details</summary><p class="small">${p.blurb} Fabric: ${p.fabric}. Made in a small run in ${CONFIG.city}.</p></details>
      <details><summary>Fit &amp; size</summary><p class="small">Flat measurements are on the <a href="/size-guide.html" style="text-decoration:underline">size guide</a>. Between sizes, size up for a looser fit.</p></details>
      <details><summary>Delivery &amp; returns</summary><p class="small">Pay the courier in cash on delivery. We confirm your order on WhatsApp before we ship. Free returns within 30 days. <a href="/shipping.html" style="text-decoration:underline">Full details</a>.</p></details>
    </div>
  </div>
</div></section>
<section class="band deep"><div class="wrap stack"><div class="head"><h2 class="h2" data-split>Complete the rail.</h2><a class="btn btn-outline" href="/shop.html"><span>Shop all</span><i class="disc">→</i></a></div>
<div class="grid">${related.map((x) => cardHTML(x)).join("")}</div></div></section>
<div class="pbar" id="pbar"><div class="t"><b>${p.name}</b><span class="mono muted">${fmt(p.price)}</span></div><button class="btn btn-signal" id="add2"><span>Add</span><i class="disc">+</i></button></div>`;

let size = one ? p.sizes[0] : null;
const need = () => {
  const s = $("#sizes");
  s.classList.remove("shake"); void s.offsetWidth; s.classList.add("shake");
  toast("Pick a size");
  if (innerWidth < 900) (lenis ? lenis.scrollTo(s, { offset: -160 }) : s.scrollIntoView({ block: "center" }));
};
$("#sizes")?.addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  size = b.dataset.sz; $$(".sz", root).forEach((x) => x.classList.toggle("on", x === b));
});
const add = () => { if (!size) return need(); cart.add(p.slug, size); toast(`${p.name} added`); openCart(true); };
$("#add").addEventListener("click", add);
$("#add2").addEventListener("click", add);
$("#wa").addEventListener("click", () => {
  if (!size) return need();
  window.open(waLink(`Hello QUEUE, I would like to order:\n- 1x ${p.name}${one ? "" : ` (${size})`} - ${fmt(p.price)}\nPayment: cash on delivery`), "_blank", "noopener");
});

new IntersectionObserver(([e]) => $("#pbar").classList.toggle("on", !e.isIntersecting), { threshold: 0 }).observe($("#add"));

const gal = $("#gal"), dots = $$("#dots i");
gal.addEventListener("scroll", () => {
  const i = Math.round(gal.scrollLeft / (gal.firstElementChild.offsetWidth + 8));
  dots.forEach((d, k) => d.classList.toggle("on", k === i));
}, { passive: true });

if (!reduced) {
  const w = splitWords($("[data-name]"));
  gsap.from(w, { yPercent: 115, duration: 1.1, stagger: 0.08, ease: "power4.out", delay: 0.1 });
  gsap.from(".info > *:not(h1)", { y: 30, opacity: 0, duration: 0.9, stagger: 0.06, ease: "power3.out", delay: 0.25, clearProps: "all" });
  $$(".ph-main", gal).forEach((el, i) => {
    const st = i ? { trigger: el, start: "top 90%", once: true } : undefined;
    gsap.fromTo(el, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 1.2, ease: "power4.out", delay: i ? 0 : 0.1, scrollTrigger: st });
    if (!el.classList.contains("onrail")) gsap.fromTo(el.querySelector("img"), { scale: 1.2 }, { scale: 1, duration: 1.6, ease: "power3.out", scrollTrigger: st });
  });
}
initFX();
