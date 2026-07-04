const h = require('http');
const fs = require('fs');

const server = h.createServer((req,res) =>{
    fs.readFile("index.html",(err,data) => {
      if (err) {
        res.statusCode = 500;
        res.setHeader ("Content-Type", "tect/plain");
        res.end("error loading the html file");
      }  
      res.statusCode = 200;
      res.setHeader("Content-Type", "tect/html");
      res.end(data);
    });
});

server.listen(5000, () => {
    console.log("server running");
});