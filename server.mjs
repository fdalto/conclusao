import {createServer} from 'node:http'
import {mkdir,writeFile} from 'node:fs/promises'
import {randomUUID} from 'node:crypto'
import {resolve} from 'node:path'

const dir = resolve('logs')
await mkdir(dir,{recursive:true})
createServer({maxHeaderSize:4096},async (req,res)=>{
  const reply = (status,body='')=>{
    res.writeHead(status,{'Content-Type':'text/plain; charset=utf-8',Connection:'close'})
    res.end(body)
  }
  if(req.method!=='POST'||req.url!=='/test/read') return reply(404)
  if(req.headers['transfer-encoding'] || (req.headers['content-length']??'0')!=='0') return reply(400)
  const time = new Date().toISOString()
  const id = randomUUID()
  const event = {time,id,event:'manual_read_check',reference:'DIGIMAX-READ-001'}
  try {
    await writeFile(resolve(dir,time.replaceAll(':','-')+'_'+id+'.json'),JSON.stringify(event),{flag:'wx',mode:0o600})
    reply(200,'está normal, prossiga normalmente.')
  } catch { reply(500) }
}).listen(8080,process.env.IN_CONTAINER==='1'?'0.0.0.0':'127.0.0.1')
