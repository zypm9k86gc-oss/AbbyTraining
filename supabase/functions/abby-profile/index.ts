import {createClient} from 'npm:@supabase/supabase-js@2.105.0'
const headers = {
 'Access-Control-Allow-Origin':'https://zypm9k86gc-oss.github.io',
 'Access-Control-Allow-Headers':'authorization, apikey, x-client-info, content-type',
 'Access-Control-Allow-Methods':'POST, OPTIONS',
 'Cache-Control':'no-store'
}
Deno.serve(async req=>{
 if(req.method==='OPTIONS')return new Response(null,{headers})
 const reply=(body:unknown)=>Response.json(body,{headers})
 if(req.method!=='POST')return new Response(null,{status:405,headers})
 try{
  const {token,name,password,check}=await req.json()
  const invalid={error:'Code ungültig, abgelaufen oder bereits verwendet.'}
  if(typeof token!=='string'||!/^[a-f0-9]{64}$/.test(token))return reply(invalid)
  const url=Deno.env.get('SUPABASE_URL')!
  const options={auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}}
  const admin=createClient(url,Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,options)
  const result=await admin.rpc('abby_code_profile',{p_token:token})
  if(result.error)throw result.error
  if(!result.data)return reply(invalid)
  if(check===true)return reply({valid:true})
  if(typeof name!=='string'||!name.trim()||name.length>50||typeof password!=='string'||password.length<12||new TextEncoder().encode(password).length>72)
   return reply({error:'Bitte Namen und Passwort prüfen (mindestens 12 Zeichen, höchstens 72 Bytes).'})
  // A random, server-assigned account identifier. No mail is delivered.
  const email=result.data+'@profile.abby.invalid'
  const created=await admin.auth.admin.createUser({email,password,email_confirm:true,user_metadata:{display_name:name.trim()}})
  if(created.error&&!['email_exists','user_already_exists'].includes(created.error.code||''))
   return reply({error:'Profil konnte nicht erstellt werden. Bitte prüfe dein Passwort und versuche es erneut.'})
  const client=createClient(url,Deno.env.get('SUPABASE_ANON_KEY')!,options)
  const login=await client.auth.signInWithPassword({email,password})
  if(!login.data.session)return reply({error:'Anmeldung fehlgeschlagen. Bei erneutem Versuch dasselbe Passwort verwenden.'})
  const joined=await client.rpc('abby_accept_invite',{p_token:token,p_display_name:name.trim()})
  if(joined.error)return reply(invalid)
  const {access_token,refresh_token}=login.data.session
  return reply({access_token,refresh_token,profile:result.data})
 }catch{return reply({error:'Der Profildienst ist momentan nicht verfügbar.'})}
})
