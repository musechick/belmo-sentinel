const http = require("http");
const port = process.env.PORT || 3000;
http.createServer((req, res) => {
res.setHeader("Content-Type", "application/json");
if (req.url === "/health") { res.end(JSON.stringify({ ok: true })); return; }
if (req.url === "/") { res.end(JSON.stringify({ ok: true, service: "belmo-sentinel" })); return; }
res.statusCode = 404;
res.end(JSON.stringify({ ok: false }));
}).listen(port);
