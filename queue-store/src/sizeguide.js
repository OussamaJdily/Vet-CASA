import { initFX, waLink, $ } from "./shell.js";
import { SIZE_TABLE } from "./data.js";

$("#rows").innerHTML = SIZE_TABLE.map(([s, c, l, sh]) => `<tr><th scope="row">${s}</th><td>${c} cm</td><td>${l} cm</td><td>${sh} cm</td></tr>`).join("");
$("#waSize").href = waLink("Hello QUEUE, I need help choosing my size.");
initFX();
