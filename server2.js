import http from 'http'
import url from 'url'
import querystring from 'querystring'

const port = 3002

const routes = {
    '/' : (req, res) => {
        res.writeHead(200, {'Content-type' : 'text/plain'})
        res.end(`Hello world! ${port}`)
    },
    '/user' : (req, res) => {
        const uid = req.params.uid
        console.log(uid)
        res.writeHead(200, {'Content-type' : 'text/plain'})
        res.end(+uid === 1 ? `User VIP 1: ${uid}::${port}` : `User VIP 2: ${uid}::${port}`)
    },
    '404' : (req, res) => {
        res.writeHead(404, {'Content-type' : 'text/plain'})
        res.end(`404 Not found`)
    }
}

const extracPramsMiddleware = (req, res, next) => {
    const {pathname, query} = url.parse(req.url)
    req.params = querystring.parse(query)
    console.log(`method::${req.method}::url::${req.url}`)
    next()
}

const server = http.createServer((req, res) => {
    const {pathname} = url.parse(req.url)
    const route = routes[pathname] || routes['404']
    extracPramsMiddleware(req, res, () => {
        route(req, res)
    })
})

server.listen(port, () => {
    console.log(`load balancer running from port ${port}`)
})