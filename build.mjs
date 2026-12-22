import { mkdir, copyFile, readFile, writeFile } from "node:fs/promises";
import { build, context } from "esbuild";
import { watch } from "node:fs";
import { basename } from "node:path";

const assets = ["index.html", "styles.css", "mark.svg"];
await mkdir("dist", { recursive: true });
async function copyAssets(bundleName) {
  await Promise.all(assets.slice(1).map(file => copyFile(file, "dist/" + file)));
  const html = await readFile("index.html", "utf8");
  await writeFile("dist/index.html", html.replace('src="app.js"', 'src="' + bundleName + '"'));
}
const options = {entryPoints: ["App.jsx"], bundle: true, jsx: "automatic"};
if (process.argv.includes("--watch")) {
  const bundleName = "landing-dev.js";
  await copyAssets(bundleName);
  const ctx = await context({...options, outfile: "dist/" + bundleName});
  await ctx.watch();
  for (const file of assets) watch(file, () => copyAssets(bundleName).catch(console.error));
  const server = await ctx.serve({servedir: "dist", host: "127.0.0.1", port: 8080});
  console.log("Development server: http://127.0.0.1:" + server.port);
} else {
  const result = await build({...options, minify: true, outdir: "dist", entryNames: "landing-[hash]", metafile: true});
  const entry = Object.entries(result.metafile.outputs).find(([, output]) => output.entryPoint);
  await copyAssets(basename(entry[0]));
  console.log("Production build created in dist/");
}
