import http from "http";
import https from "https";
import process from "process";

try {
  process.loadEnvFile();
} catch (e) {
  // Ignore if .env doesn't exist
}

const PORT = process.env.PROXY_PORT || 8003;
const TARGET_URL = process.env.PROXY_TARGET_URL || "https://carapi.app/api/models/v2";

const server = http.createServer((req, res) => {
  // Set CORS headers
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");

  // Handle preflight request
  if (req.method === "OPTIONS") {
    res.writeHead(204);
    res.end();
    return;
  }

  if (req.method === "GET") {
    console.log(`[Proxy] Routing request to: ${TARGET_URL}`);
    https
      .get(TARGET_URL, (targetRes) => {
        res.writeHead(targetRes.statusCode || 200, {
          "Content-Type": "application/json",
        });
        targetRes.pipe(res);
      })
      .on("error", (err) => {
        console.error(`[Proxy Error] ${err.message}`);
        res.writeHead(500, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: err.message }));
      });
  } else {
    res.writeHead(405, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Method not allowed" }));
  }
});

server.listen(PORT, () => {
  console.log(`\n==================================================`);
  console.log(` CORS Proxy Server is running!`);
  console.log(` Local URL: http://localhost:${PORT}`);
  console.log(` Target API: ${TARGET_URL}`);
  console.log(`==================================================\n`);
});
