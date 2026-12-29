import {createClient} from "npm:@supabase/supabase-js@2.49.8"
const db=createClient(Deno.env.get("SUPABASE_URL")!,Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!)
const enc=new TextEncoder()
function base64(bytes:Uint8Array){
 return btoa(String.fromCharCode(...bytes)).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,"")
}
const jwtPart=(obj:unknown)=>base64(enc.encode(JSON.stringify(obj)))
const alg={name:"ECDSA",namedCurve:"P-256"}
Deno.serve(async req=>{
 const token=req.headers.get("x-abby-token")
 if(req.method!=="POST"||!token)return new Response(null,{status:403})
 const config=db.from("abby_push_config")
 const {data:c,error}=await config.select("*").eq("id",1).single()
 if(error||token!==c.token)return new Response(null,{status:403})
 if(!c.keys){
   const pair=await crypto.subtle.generateKey(alg,true,["sign","verify"]) as CryptoKeyPair
   const keys=await crypto.subtle.exportKey("jwk",pair.privateKey)
   const public_key=base64(new Uint8Array(await crypto.subtle.exportKey("raw",pair.publicKey)))
   const res=await db.from("abby_push_config").update({keys,public_key}).eq("id",1).is("keys",null)
   return new Response(res.error?"error":"ready",{status:res.error?500:200})
 }
 const key=await crypto.subtle.importKey("jwk",c.keys,alg,false,["sign"])
 const due=await db.rpc("abby_due")
 if(due.error)return new Response(null,{status:500})
 let count=0
 for(const {endpoint,slot} of due.data){
   try{
     const url=new URL(endpoint)
     if(!["https://web.push.apple.com","https://fcm.googleapis.com","https://updates.push.services.mozilla.com"].includes(url.origin)||url.username||url.password)continue
     const unsigned=jwtPart({typ:"JWT",alg:"ES256"})+"."+jwtPart({aud:url.origin,exp:Math.floor(Date.now()/1000)+3600,sub:"https://zypm9k86gc-oss.github.io/AbbyTraining/"})
     const signature=await crypto.subtle.sign({name:"ECDSA",hash:"SHA-256"},key,enc.encode(unsigned))
     const auth="vapid t="+unsigned+"."+base64(new Uint8Array(signature))+", k="+c.public_key
     const res=await fetch(url,{method:"POST",redirect:"error",headers:{TTL:"900",Authorization:auth},body:new Uint8Array(0),signal:AbortSignal.timeout(5000)})
     await res.body?.cancel()
     if(res.ok){await db.from("abby_reminders").update({sent:slot}).eq("endpoint",endpoint);count++}
     else if([404,410].includes(res.status))await db.from("abby_reminders").delete().eq("endpoint",endpoint)
   }catch{continue}
 }
 return Response.json({count})
})
