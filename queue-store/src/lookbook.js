import { initFX, stickyBar, $, pageUrl } from "./shell.js";
import { LOOKS, fmt } from "./data.js";

stickyBar({ after: () => 600 });
$("#looks").innerHTML = LOOKS.map((p) => `<a class="look" href="${pageUrl(p.slug)}" data-fade><div class="im"><img src="${p.lookSrc}" alt="${p.lookTitle}" loading="lazy" data-parallax="6"></div><h3>${p.lookTitle}</h3><span class="go">Shop ${p.name} · ${fmt(p.price)} →</span></a>`).join("");
initFX();
