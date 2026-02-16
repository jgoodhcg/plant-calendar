const result = await Bun.build({
  entrypoints: ["./src/index.tsx"],
  outdir: "./dist",
  naming: "plant-calendar.js",
  minify: true,
  target: "browser",
  format: "esm",
});

if (!result.success) {
  console.error("Build failed:");
  for (const log of result.logs) {
    console.error(log);
  }
  process.exit(1);
}

console.log(`Build complete: dist/plant-calendar.js`);
