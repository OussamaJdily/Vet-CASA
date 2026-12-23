import { defineConfig } from "vite";
import { resolve } from "node:path";

const pages = ["index", "shop", "product", "lookbook", "size-guide", "shipping", "contact"];

export default defineConfig({
  build: {
    rollupOptions: {
      input: Object.fromEntries(pages.map((p) => [p, resolve(__dirname, `${p}.html`)])),
    },
  },
});
