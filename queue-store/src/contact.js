import { initFX, waLink, toast, $ } from "./shell.js";
import { CONFIG } from "./data.js";

$("#waLine").href = waLink("Hello QUEUE");
$("#igLine").href = CONFIG.instagram;
$("#cf").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = e.target, v = Object.fromEntries(new FormData(f));
  let ok = true;
  ["name", "phone", "msg"].forEach((k) => {
    const bad = !v[k]?.trim() || (k === "phone" && v[k].replace(/\D/g, "").length < 8);
    f.elements[k].closest(".field").classList.toggle("err", bad);
    if (bad) ok = false;
  });
  if (!ok) return toast("Check the highlighted fields");
  window.open(waLink(`Hello QUEUE, ${v.topic.toLowerCase()}:\n${v.msg}\n\nName: ${v.name}\nPhone: ${v.phone}`), "_blank", "noopener");
});
initFX();
