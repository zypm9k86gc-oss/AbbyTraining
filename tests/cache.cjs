const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
const scope='https://example.org/AbbyTraining/'
const key=q=>new URL(q.url||q,scope).href
const calls=[],handlers={},stores=new Map()
const caches={
 keys:async()=>[...stores.keys()],delete:async k=>stores.delete(k),
 match:async(q,{cacheName})=>stores.get(cacheName)?.get(key(q)),
 open:async name=>{
  if(!stores.has(name))stores.set(name,new Map())
  const map=stores.get(name)
  return {
   match:q=>map.get(key(q)),put:(q,v)=>map.set(key(q),v),
   add:async q=>{calls.push(key(q));map.set(key(q),new Response('new'))},
   async addAll(files){for(const f of files)await this.add(f)}
  }
 }
}
const self={registration:{scope},clients:{claim(){}},addEventListener:(n,fn)=>handlers[n]=fn,skipWaiting(){}}
vm.runInNewContext(fs.readFileSync('sw.js','utf8'),{URL,caches,self,Response,fetch:async req=>{calls.push(key(req));throw Error('offline')}})
const run=(n,q)=>new Promise(resolve=>handlers[n]({request:q,waitUntil:resolve,respondWith:resolve}))
;(async()=>{
 const old=await caches.open('abbytraining-v19')
 old.put('./assets/uebung-12.webp?v=18',new Response('card'))
 await run('install');await run('activate')
 assert(!calls.some(x=>x.includes('uebung-12')))
 const before=calls.length
 for(const file of ['./app.js?v=20','./style.css?v=20','./assets/uebung-12.webp?v=18']){
   const hit=await run('fetch',{method:'GET',url:key(file)})
   assert.equal(hit.status,200)
 }
 assert.equal(calls.length,before)
 assert.equal((await run('fetch',{method:'GET',mode:'navigate',url:scope})).status,200)
 console.log('Offline cache PASS')
})()
