import http from 'node:http'
import {readFile} from 'node:fs/promises'
import path from 'node:path'

const mime = {html:'text/html; charset=utf-8', js:'text/javascript', css:'text/css', svg:'image/svg+xml', webp:'image/webp', jpg:'image/jpeg', pdf:'application/pdf', woff2:'font/woff2'}
const host = '127.0.0.1'
let port = Number(process.env.PORT || 5173)
const server = http.createServer(async (req,res) => {
  try {
    const name = new URL(req.url,'http://localhost').pathname.slice(1) || 'index.html'
    if(!/^(assets\/)?[a-z0-9.-]+$/i.test(name)) throw Error()
    const data = await readFile(path.join('dist',name))
    res.writeHead(200,{'Content-Type':mime[name.split('.').pop()] || 'text/plain'})
    res.end(data)
  } catch {
    const missing = await readFile('dist/404.html').catch(()=>null)
    res.writeHead(404,{'Content-Type':missing?'text/html; charset=utf-8':'text/plain; charset=utf-8'})
    res.end(missing || 'Page not found')
  }
})

server.on('error', error => {
  if (error.code === 'EADDRINUSE' && !process.env.PORT && port < 5183) {
    console.log(`Port ${port} is busy. Trying ${port + 1}…`)
    server.listen(++port, host)
    return
  }
  console.error(`Could not start the portfolio on ${host}:${port}. ${error.message}`)
  process.exitCode = 1
})
server.on('listening', () => {
  console.log(`Portfolio at http://${host}:${server.address().port}`)
})
server.listen(port, host)
