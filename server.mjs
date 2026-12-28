import http from "node:http";
import { readFile } from "node:fs/promises";

const files = new Map([
  ["/", ["index.html", "text/html; charset=utf-8"]],
  ["/index.html", ["index.html", "text/html; charset=utf-8"]],
  ["/style.css", ["style.css", "text/css; charset=utf-8"]],
  ["/app.js", ["app.js", "text/javascript; charset=utf-8"]],
  ["/sw.js", ["sw.js", "text/javascript; charset=utf-8"]],
  ["/manifest.json", ["manifest.json", "application/manifest+json"]],
  ["/icon.png", ["icon.png", "image/png"]],
  ["/icon-512.png", ["icon-512.png", "image/png"]],
]);

const port = Number(process.env.RITMO_PORT ?? 8080);
const host = process.argv.includes("--lan") ? "0.0.0.0" : "127.0.0.1";
http.createServer(async (request, response) => {
  const pathname = request.url.split("?")[0];
  const file = files.get(pathname);
  if (!file || !["GET", "HEAD"].includes(request.method)) {
    response.writeHead(file ? 405 : 404).end();
    return;
  }
  try {
    const content = await readFile(new URL(file[0], import.meta.url));
    response.writeHead(200, {
      "Content-Type": file[1],
      "Content-Length": content.length,
      "Cache-Control": "no-cache",
    }).end(request.method === "HEAD" ? undefined : content);
  } catch {
    response.writeHead(500).end();
  }
}).listen(port, host, () => console.log("Ritmo aberto em http://localhost:" + port));
