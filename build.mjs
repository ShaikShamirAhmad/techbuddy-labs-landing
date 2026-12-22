import { mkdir, copyFile } from "node:fs/promises";
import { build, context } from "esbuild";
import { watch } from "node:fs";

const assets = ["index.html", "styles.css", "mark.svg"];
await mkdir("dist", { recursive: true });
const copyAssets = () => Promise.all(assets.map(file => copyFile(file, "dist/" + file)));
await copyAssets();
const options = {
  entryPoints: ["App.jsx"], bundle: true, jsx: "automatic",
  minify: !process.argv.includes("--watch"), outfile: "dist/app.js",
};
if (process.argv.includes("--watch")) {
  const ctx = await context(options);
  await ctx.watch();
  for (const file of assets) watch(file, () => copyAssets().catch(console.error));
  const server = await ctx.serve({ servedir: "dist", host: "127.0.0.1", port: 8080 });
  console.log("Development server: http://127.0.0.1:" + server.port);
} else {
  await build(options);
  console.log("Production build created in dist/");
}
