import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { buildSync } from "esbuild";

const dir = "dist/previews";
mkdirSync(dir, { recursive: true });
const pending = new Set(readdirSync("src").filter(file => file.endsWith(".stories.jsx")));
const names = new Set();

for (const file of readdirSync(".").filter(name => name.endsWith(".html"))) {
  const template = readFileSync(file, "utf8");
  const entry = template.match(/<script type="module">([\s\S]*?)<\/script>/)[1];
  const { outputFiles, metafile } = buildSync({
    stdin: { contents: entry, resolveDir: process.cwd() }, bundle: true, minify: true, write: false,
    outdir: dir, loader: { ".svg": "dataurl", ".png": "dataurl" }, metafile: true
  });
  const stories = Object.keys(metafile.inputs).filter(path => path.endsWith(".stories.jsx"));
  if (stories.length !== 1) throw Error(file);
  const story = stories[0].split("/").pop();
  if (!pending.delete(story)) throw Error(`Повторное превью для ${story}`);
  const component = story.slice(0, -".stories.jsx".length);
  const name = component === "SelectionControl" ? "SelectionControls" : component;
  if (names.has(name)) throw Error(`Совпадают имена превью ${name}`);
  names.add(name);
  const html = template.replace(/<script[\s\S]*?<\/script>/, () => outputFiles.map(f =>
    f.path.endsWith(".js") ? `<script>${f.text}</script>` : `<style>${f.text}</style>`
  ).join(""));
  writeFileSync(`${dir}/UI4AI-${name}.html`, html);
}
if (pending.size) throw Error(`Нет превью для ${[...pending].join(", ")}`);
