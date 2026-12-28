import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
const files={'/':'index.html','/index.html':'index.html','/style.css':'style.css','/app.js':'app.js','/case.js':'case.js'}
createServer(async(req,res)=>{
 const name=files[req.url.split('?')[0]]
 if(typeof name!=='string') return res.writeHead(404).end()
 res.setHeader('Content-Type',({'css':'text/css','js':'text/javascript','html':'text/html'})[name.split('.').pop()]+'; charset=utf-8')
 res.end(await readFile(new URL(name,import.meta.url)))
}).listen(8793,'127.0.0.1')
