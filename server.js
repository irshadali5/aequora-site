// Bun-native static file server for Aequora Sync Portal
const PORT = process.env.PORT || 8088;

const server = Bun.serve({
  port: PORT,
  async fetch(req) {
    const url = new URL(req.url);
    let pathname = decodeURIComponent(url.pathname);
    if (pathname === "/" || pathname === "") {
      pathname = "/index.html";
    }

    const localPath = "." + pathname;
    const file = Bun.file(localPath);

    if (await file.exists()) {
      return new Response(file, {
        headers: {
          "Cache-Control": "no-cache"
        }
      });
    }

    return new Response("Not Found: " + pathname, { status: 404 });
  }
});

console.log(`🚀 Aequora Sync Portal active on Bun: http://localhost:${server.port}`);
