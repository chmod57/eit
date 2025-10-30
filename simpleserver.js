const http = require('http');

http.createServer((req, res)=> {
    res.writeHead(200, {'Content-type': "text/html"});
    res.end("<h1 style='color: red'>Hello Spidy57!</h1>");
}).listen(8023);