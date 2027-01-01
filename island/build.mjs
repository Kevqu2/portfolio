// Bundles island/main.js into island/index.html and writes public/island/index.html.
// Run with: npm run island
import { build } from "esbuild";
import { readFileSync, writeFileSync } from "node:fs";

const here = new URL("./", import.meta.url);
const out = new URL("../public/island/index.html", import.meta.url);

const result = await build({
  entryPoints: [new URL("main.js", here).pathname],
  bundle: true,
  minify: true,
  format: "iife",
  write: false,
});

const js = result.outputFiles[0].text.replaceAll("</script", "<\\/script");
const page = readFileSync(new URL("index.html", here), "utf8");
writeFileSync(out, page.replace("/* BUNDLE */", () => js));
console.log(`Wrote public/island/index.html (${Math.round((page.length + js.length) / 1024)} KB)`);
