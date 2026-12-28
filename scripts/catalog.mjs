import { build } from "vite";
import { readFileSync, writeFileSync } from "node:fs";

const outDir = "../dist/catalog";
await build({
  root: "catalog",
  base: "./",
  build: { outDir, emptyOutDir: true, assetsInlineLimit: Infinity, modulePreload: false }
});

const read = file => readFileSync("dist/catalog/" + file, "utf8");
const html = read("index.html")
  .replace(/<link rel="stylesheet"[^>]+href="\.\/([^"]+)"[^>]*>/, (_, file) => "<style>" + read(file) + "</style>")
  .replace(/<script type="module"[^>]+src="\.\/([^"]+)"><\/script>/, (_, file) =>
    '<script type="module">' + read(file).replaceAll("</script", "<\\/script") + "</script>");
const licenses = ["@fontsource-variable/roboto", "@fontsource/roboto-mono"]
  .map(font => readFileSync("node_modules/" + font + "/LICENSE", "utf8")).join("\n");
writeFileSync("dist/catalog/fonts-LICENSE.txt", licenses);
writeFileSync("dist/UI4AI.html", html + "\n<!--\n" + licenses + "\n-->");
