import { createServer } from "http";

const server = createServer(async (req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");

  if (req.method === "POST" && req.url === "/") {
    let body = "";

    try {
      // リクエストデータ
      for await (const chunk of req) {
        body += chunk;
      }
      const json = body ? JSON.parse(body) : {};
      console.log("data:", json.data);

      // レスポンスデータ
      res.writeHead(200);
      res.end(JSON.stringify({ code: 1000, msg: json.data }));
    } catch (e) {
      res.writeHead(400);
      res.end(JSON.stringify({ code: 9999 }));
    }
  } else if (req.method === "GET" && req.url === "/") {
    res.writeHead(200);
    res.end(JSON.stringify({ code: 1000 }));
  } else {
    res.writeHead(400);
    res.end(JSON.stringify({ code: 9999 }));
  }
});

const PORT = process.env.MOCK_PORT || 3000;
server.listen(PORT, () => {
  console.log(`Mock API running: http://localhost:${PORT}`);
});
