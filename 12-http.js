const http = require('http')

const server = http.createServer((req, res) => {
    res.writeHead(200, {"content-type": "text/html"})
    if(req.url === "/"){
        res.end('welcome')
    }
    else if(req.url === "/about"){
        res.end("this is our history")
    }
    else{
        res.end(`
                <h2>Oops.</h2>
                <p>404 page.</p>
                <a href="/">home</a>
            `)
    }
})

server.listen(5000)