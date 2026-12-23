import { gsap, ScrollTrigger, initFX, stickyBar, cardHTML, reduced, $, $$ } from "./shell.js";
import { PRODUCTS, CATS } from "./data.js";

stickyBar({ after: () => 600 });
const grid = $("#grid"), tabs = $("#tabs");
let cat = new URLSearchParams(location.search).get("cat");
if (!CATS.includes(cat)) cat = "All";

tabs.innerHTML = CATS.map((c) => `<button role="tab" data-c="${c}" class="${c === cat ? "on" : ""}">${c}</button>`).join("") + `<span class="count" id="count"></span>`;

function render(animate) {
  const list = cat === "All" ? PRODUCTS : PRODUCTS.filter((p) => p.cat === cat);
  $("#count").textContent = `${list.length} pieces`;
  const draw = () => {
    grid.innerHTML = list.map((p) => cardHTML(p, { eager: true })).join("");
    if (!reduced) gsap.from($$(".pcard", grid), { y: 50, opacity: 0, duration: 0.9, stagger: 0.06, ease: "power3.out", clearProps: "all" });
    ScrollTrigger.refresh();
  };
  if (animate && !reduced) gsap.to($$(".pcard", grid), { opacity: 0, y: -20, duration: 0.25, stagger: 0.02, onComplete: draw });
  else draw();
}
tabs.addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  cat = b.dataset.c; $$("button", tabs).forEach((x) => x.classList.toggle("on", x === b));
  history.replaceState(null, "", cat === "All" ? "/shop.html" : `?cat=${cat}`);
  render(true);
});
render(false);
initFX();
