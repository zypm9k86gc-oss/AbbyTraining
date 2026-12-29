const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
const wait=ms=>new Promise(r=>setTimeout(r,ms))
let server={plan:{start_date:'2026-01-05',revision:'v1'},days:{},members:[],events:[],conflicts:[]}
function device(signed=true,shared=true){
 const timers=new Map(),listeners={},calls=[],nodes={}, noop=()=>{}, map=new Map()
 const element=()=>({addEventListener:noop,setAttribute:noop,append:noop,contains:()=>false,querySelector:()=>null,showModal:noop,close:noop,before:noop,appendChild:noop,insertAdjacentHTML:noop,dataset:{}})
 const x={timers,calls,listeners,Date,Promise,console,crypto:global.crypto,URL,location:{protocol:'http:'},document:{...element(),addEventListener:(k,fn)=>(listeners[k]??=[]).push(fn),getElementById:id=>nodes[id]??=element(),createElement:element},navigator:{onLine:true},localStorage:{getItem:k=>map.get(k),setItem:(k,v)=>map.set(k,v)},setTimeout(fn,ms){if(ms<10000)return setTimeout(fn,ms).unref();timers.set(fn,ms);return fn},clearTimeout(id){if(!timers.delete(id))clearTimeout(id)},setInterval:noop,addEventListener:noop,scrollTo:noop}
 x.window=x
 x.supabase={createClient:()=>({auth:{getSession:async()=>({data:{session:signed?{user:{id:'me'}}:null}}),onAuthStateChange:noop},from:()=>({select(){return this},eq(){return this},maybeSingle:async()=>({data:null})}),rpc:async(n,args)=>{
 calls.push(n)
 if(n==='abby_probe')return {data:{member:shared?{group_owner_id:'me',member_id:'me'}:null,stamp:JSON.stringify(server)}}
 if(n==='abby_backups'){
   assert.equal(args.p_owner,'me')
   if(args.p_id)return {data:{version:1,records:server.days,history:server.events}}
   return {data:[{id:'copy',saved_at:'2026-12-29T11:00:00Z'}]}
 }
 for(const [k,v] of Object.entries(args.p_changes)){
 if(k.startsWith('event:'))server.events.push({exercise_id:v.value,performed_at:v.time,training_date:v.date})
 else server.days[k]={completed:v.value,revision:v.id,actor_id:'me',performed_at:v.time,exercises:v.ids}
 }
 const data=structuredClone(server);await wait(100);return {data}
 }})}
 const c=vm.createContext(x)
 const run=s=>vm.runInContext(s,c)
 for(let file of ['supabase-config.js','app.js','cloud.js','reminders.js','shared.js'])run(fs.readFileSync(file,'utf8'))
 return run
}
;(async()=>{
 let a=device(),b=device(),solo=device(true,false)
 await wait(170)
 assert(a('abbyCloud.data()'))
 assert(solo('Array.from(timers.values()).includes(600000)'))
 const interval=()=>a('Array.from(timers).find(([fn])=>fn.name!=="watchDate")[1]')
 assert.equal(interval(),120000)
 a('calls.length=0')
 let ms=0
 while(ms+interval()<=3600000){
   ms+=interval()
   await a('Array.from(timers.keys()).find(fn=>fn.name!=="watchDate")()')
 }
 assert.equal(a('calls.length'),13)
 assert(a('calls.every(c=>c==="abby_probe")'))
 console.log('1 h shared idle:',a('calls.length'),'probes, 0 full reads')
 a("calls.length=0")
 await a("abbyCloud.refreshGroup()")
 assert.equal(a('calls.join()'),'abby_probe')
 assert.equal(a('listeners.visibilitychange.length'),2)
 a('document.hidden=true;listeners.visibilitychange.forEach(fn=>fn())')
 assert.equal(a('timers.size'),0)
 a('document.hidden=false;listeners.visibilitychange.forEach(fn=>fn())')
 assert.equal(a('calls.length'),1)

 const guest=device(false)
 await wait(10)
 for(const [page,form] of [[7,'cloudPasskeyLogin'],[11,'cloudEmail'],[12,'abbyPasswordLogin'],[13,'abbyPasswordSignup'],[14,'abbyPasswordReset']]){
   assert(guest('go('+page+');document.getElementById("cloudPanel").innerHTML').includes(form))
 }
 assert(a('go(0);main.innerHTML').includes('29.12.2026'))
 assert(a('selectDate(upcoming());go(10);main.innerHTML').includes('data-exercise'))
 assert(a(`go(2);main.innerHTML.indexOf('data-go="1"')<main.innerHTML.indexOf('data-exercise')`))
 assert(a('renderExercise(12)').includes('uebung-12.webp?v=18'))
 assert(a('renderExercise(12)').includes('Beide Vorderpfoten bleiben'))
 assert.equal(a('go(0);step(1);state.page'),2)
 assert.equal(a('step(1);state.page'),4)
 assert.equal(a('step(1);state.page'),5)
 assert.equal(a('step(-1);state.page'),4)
 assert(a('Object.keys(helpText).every(p=>{go(+p);openInfo(+p);return main.innerHTML.includes("data-info=")&&document.getElementById("infoText").innerHTML.length>20})'))
 assert(!a('go(2);main.innerHTML').includes('data-info='))
 assert(!a('renderExercise(12)').includes('data-info='))
 for(const [page,label] of [[4,'Historie'],[5,'Mit Cloud verbunden'],[6,'reminderForm'],[8,'startDate'],[9,'exportButton']]){
   assert(a('go('+page+');main.innerHTML').includes(label))
 }
 for(const [page,form] of [[7,'cloudSync'],[15,'abbyPasswordChange'],[17,'cloudManagePasskeys']]){
   assert(a('go('+page+');document.getElementById("cloudPanel").innerHTML').includes(form))
 }
 for(let i=1;i<=12;i++)assert(a('renderExercise('+i+')').includes('Dosierung'))
 assert(a('sessionFor("2036-01-07").ids.length')===3)
 a('go(2);go(4);go(5);go(0);abbyCloud.log(12);state.done["2026-12-07"]=true;save()')
 b('state.done["2026-12-09"]=true;save()')
 await wait(375)
 a('state.done["2026-12-11"]=true;save()')
 await wait(600)
 await b('abbyCloud.refreshGroup()')
 assert.equal(b('Object.keys(state.done).length'),3)
 assert.equal(server.events.length,1)
 const log=b('go(4);document.getElementById("historyList").innerHTML')
 assert(log.includes('Vorderpfoten erhöht')&&log.includes('2026-12-07'))
 b('navigator.onLine=false;state.done["2026-12-11"]=false;save()')
 await wait(500);assert(server.days['2026-12-11'].completed)
 await b('navigator.onLine=true;abbyCloud.refreshGroup()')
 await a('abbyCloud.refreshGroup()')
 assert(!a('state.done["2026-12-11"]'))
 assert(a('go(9);main.innerHTML').includes('Jetzt in der Cloud sichern'))
 assert(guest('go(9);main.innerHTML').includes('Für Cloud-Sicherung anmelden'))
 await assert.rejects(guest('abbyCloud.backups(true)'),/anmelden/)
 const copies=await a('abbyCloud.backups(true)')
 assert.equal(copies[0].id,'copy')
 const backup=await b('abbyCloud.backups(false,"copy")')
 assert.equal(backup.history.length,1)
 assert(backup.records['2026-12-07'].completed)
 await assert.rejects(b('navigator.onLine=false;abbyCloud.backups(true)'),/Offline/)
 assert(a(`localStorage.setItem(KEY,JSON.stringify({done:{"2026-01-05":true}}));go(7);document.getElementById("cloudPanel").innerHTML`).includes('Lokal gespeicherte Trainings in Kalender übernehmen'))
 console.log('PASS')
})()
