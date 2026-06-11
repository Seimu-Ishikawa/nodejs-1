const http = require("http");

const server = http.createServer((req, res) => {
  if(req.url === "/") {
    res.writeHead(200, {"Content-Type": "text/plain; charset=utf-8"});
    res.end("トップページへようこそ");
    return;
  }

  if(req.url === "/about") {
    res.writeHead(200, {"Content-Type": "text/plain; charset=utf-8"});
    res.end("aboutページへようこそ");
    return;
  }

  if(req.url === "/contact") {
    res.writeHead(200, {"Content-Type": "text/plain; charset=utf-8"});
    res.end("contactページへようこそ");
    return;
  }

  res.writeHead(404, {"Content-Type": "text/plain; charset=utf-8"});
  res.end("そのページはありません");
});

server.listen(3000, () => {
    console.log("Listening to port 3000...");
});