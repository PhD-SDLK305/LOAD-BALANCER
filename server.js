import http from 'http'
import {createProxyMiddleware} from 'http-proxy-middleware'

// define backend server
const SERVERS = [
    {url: 'http://localhost:3001'},
    {url: 'http://localhost:3002'},
    {url: 'http://localhost:3003'},
]

const proxy = createProxyMiddleware({
    target: SERVERS,
    changeOrigin: true,
    xfwd: true,
    router: (req) => {
        const server = SERVERS.shift()
        SERVERS.push(server)
        return server.url
    }
})


const server = http.createServer((req, res) => {
    proxy(req, res)
})

const PORT = 4000
server.listen(PORT, () => {
    console.log(`load balancer running from port ${PORT}`)
})
