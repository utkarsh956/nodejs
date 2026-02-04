const http = require("http");

const myserver = http.createServer((req, res) => {
  // console.log("server 1");
  // res.end("hello from server 1");
  if (req.url == "/") {
    res.end(
      "<h1>ABES ENGINEERING COLLEGE</h1><img src='https://i.ytimg.com/vi/s913a50qcOM/maxresdefault.jpg?sqp=-oaymwEmCIAKENAF8quKqQMa8AEB-AH-CYAC0AWKAgwIABABGGUgYChXMA8=&rs=AOn4CLDRO2rowO6RTWYBJYudSIW9cQJG1w' />",
    );
  } else if (req.url == "/about") {
    res.end("We are student");
  } else if (req.url == "/class") {
    res.end("CE-A");
  } else {
    res.end("404 Page is not found");
  }
});

myserver.listen(8000, () => console.log("server is run"));
{
}
