import { join } from "path";

const PREFERRED_PORT = 3000;

async function buildBundle(): Promise<void> {
  const result = await Bun.build({
    entrypoints: ["./src/index.tsx"],
    outdir: "./dist",
    naming: "plant-calendar.js",
    target: "browser",
    format: "esm",
  });

  if (!result.success) {
    console.error("Build failed:");
    for (const log of result.logs) {
      console.error(log);
    }
    return;
  }

  console.log(`[${new Date().toLocaleTimeString()}] Built successfully`);
}

// Initial build
await buildBundle();

function serve(port: number) {
  return Bun.serve({
    port,
    async fetch(req) {
    const url = new URL(req.url);
    let pathname = url.pathname;

    if (pathname === "/") {
      pathname = "/index.html";
    }

    // Serve the JS bundle (rebuild on each request during dev)
    if (pathname === "/plant-calendar.js") {
      await buildBundle();
      return new Response(Bun.file(join(import.meta.dir, "../dist/plant-calendar.js")), {
        headers: { "Content-Type": "application/javascript" },
      });
    }

    // Serve CSS from src/styles
    if (pathname.startsWith("/styles/")) {
      const filePath = join(import.meta.dir, "../src", pathname);
      const file = Bun.file(filePath);
      if (await file.exists()) {
        return new Response(file, {
          headers: { "Content-Type": "text/css" },
        });
      }
    }

    // Serve static files from dev/
    const filePath = join(import.meta.dir, "../dev", pathname);
    const file = Bun.file(filePath);
    if (await file.exists()) {
      return new Response(file);
    }

    return new Response("Not found", { status: 404 });
  },
  });
}

let server;
try {
  server = serve(PREFERRED_PORT);
} catch {
  // Port taken — let the OS pick one
  server = serve(0);
}

console.log(`Dev server running at http://localhost:${server.port}`);
