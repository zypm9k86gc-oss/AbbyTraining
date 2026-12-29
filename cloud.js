/* AbbyTraining – Cloud sync via Supabase; localStorage stays available offline. */
(()=>{
'use strict';
const area=document.getElementById('cloudPanel');
if(!area)return;
const CONFIG_KEY='abby-supabase-public-config-v1';
const QUEUE_PREFIX='abby-supabase-pending:';
const escapeText=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const checked=()=>Object.fromEntries(Object.entries(state.done).filter(([d,v])=>valid(d)&&v===true));
const snap=()=>({start:state.start,schedule:JSON.stringify(state.schedule),days:checked()});
let before=snap(),client=null,user=null,notice='',mail='',busy=false,runTimer=null,authUser=null,passkeyEntries=[],passkeyListLoaded=false,groupOwner=null,groupInfo=null;
const loadJSON=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key)||'null')||fallback}catch{return fallback}};
const storeJSON=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value))}catch{}};
function config(){const built=window.ABBY_SUPABASE_CONFIG||{},local=loadJSON(CONFIG_KEY,{});return {url:(built.url||local.url||'').trim(),key:(built.publishableKey||local.key||'').trim()}}
function configValid(c){try{const u=new URL(c.url);if(u.protocol!=='https:'||!u.hostname.endsWith('.supabase.co'))return false}catch{return false}
if(c.key.startsWith('sb_publishable_'))return c.key.length>25;
if(c.key.startsWith('eyJ')){try{const role=JSON.parse(atob(c.key.split('.')[1].replace(/-/g,'+').replace(/_/g,'/'))).role;return role==='anon'}catch{return false}}
return false}
function ownerId(){return groupOwner||user?.id}
function queueKey(){return QUEUE_PREFIX+user.id+':'+ownerId()}
function queue(){
 const key=queueKey();
 let q=loadJSON(key,null);
 // Convert pre-group pending writes exactly once; never copy another user's queue into this group.
 if(!q&&user&&ownerId()===user.id){
   q=loadJSON(QUEUE_PREFIX+user.id,null);
   if(q){storeJSON(key,q);try{localStorage.removeItem(QUEUE_PREFIX+user.id)}catch{}}
 }
 q=q||{start:null,days:{}};
 if(!q.days||typeof q.days!=='object')q.days={};
 return q;
}
function codeForm(){
 return '<form id="profileCode" class="abby-cloud-form"><label>Einladungscode<input name="token" required autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Code vom ersten Gerät"></label><button class="primary-button">Code prüfen</button></form><p>Schon ein Konto? Melde dich zuerst an und löse den Code unter „Gemeinsame Bearbeitung“ ein.</p>'+menu(12,'Mit vorhandenem Konto anmelden');
}
async function redeem(f){
 const token=f.elements.token.value.replace(/\s/g,'').toLowerCase();
 if(!/^[a-f0-9]{64}$/.test(token))throw Error('Bitte den vollständigen Einladungscode einfügen.');
 const check=f.id==='profileCode';
 const body=check?{token,check}:{token,name:f.elements.displayName.value.trim(),password:f.elements.password.value};
 const button=f.querySelector('button');button.disabled=true;
 try{
  const {data,error}=await client.functions.invoke('abby-profile',{body});
  if(error||!data)throw Error('Der Profildienst ist nicht erreichbar. Bitte erneut versuchen.');
  if(data.error)throw Error(data.error);
  if(check){
   if(!f.isConnected||user)return;
   f.id='createProfile';
   f.innerHTML='<input type="hidden" name="token" value="'+token+'"><label>Dein Name<input name="displayName" required maxlength="50" autocomplete="nickname"></label><label>Eigenes Passwort (mindestens 12 Zeichen)<input name="password" type="password" minlength="12" required autocomplete="new-password"></label><p>Du erhältst eine persönliche Profil-ID. Bewahre sie mit dem Passwort auf. Ohne E-Mail ist kein Zurücksetzlink möglich.</p><button class="primary-button">Profil erstellen und beitreten</button>';
   f.elements.displayName.focus();return;
  }
  storeJSON('abby:last-profile',data.profile);
  const r=await client.auth.setSession({access_token:data.access_token,refresh_token:data.refresh_token});
  if(r.error)throw Error('Profil erstellt. Melde dich mit deiner Profil-ID und deinem Passwort an.');
  await sessionChanged(r.data.session);
  go(20);
 }finally{button.disabled=false}
}
function show(){
  const c=config(),configured=configValid(c);
  let body='';
  if(!configured)body='<h2>☁️ Cloud verbinden</h2><form id="cloudConfig" class="abby-cloud-form"><label>Supabase-Projekt-URL<input name="url" type="url" required placeholder="https://xxxx.supabase.co"></label><label>Publishable Key<input name="key" type="text" required autocomplete="off" placeholder="sb_publishable_..."></label><button class="primary-button">Verbinden</button></form><p class="cloud-caption">Nur einen öffentlichen Publishable-/Anon-Key verwenden. Niemals einen Secret- oder Service-Role-Key.</p>';
  else if(!client)body='<h2>☁️ Cloud verbinden</h2><p>Die Verbindung ist noch nicht bereit. Offline kannst du weitertrainieren.</p><button class="secondary-button" id="cloudRetry" type="button">Erneut verbinden</button>';
  else if(!user){
    switch(state.page){
    case 16:body=codeForm();break;
    case 11:
      body='<form class="abby-cloud-form" id="cloudEmail"><label>E-Mail-Adresse<input name="email" type="email" required autocomplete="email" placeholder="name@beispiel.de"></label><button type="submit" class="secondary-button">Anmeldelink senden</button></form>'+(mail?'<form class="abby-cloud-form" id="cloudCode"><label>Optional: Code aus der E-Mail<input name="code" inputmode="numeric" pattern="[0-9]{6,8}" maxlength="8" required autocomplete="one-time-code" placeholder="123456"></label><button type="submit" class="primary-button">Mit Code anmelden</button></form>':'');break;
    case 12:
      body='<form class="abby-cloud-form" id="abbyPasswordLogin"><label>E-Mail oder Profil-ID<input type="text" name="email" required autocapitalize="off" autocomplete="username" value="'+escapeText(loadJSON('abby:last-profile',''))+'"></label><label>Passwort<input type="password" name="password" required autocomplete="current-password"></label><button class="primary-button" type="submit">Anmelden</button></form>'+menu(13)+menu(14,'Passwort vergessen?');break;
    case 13:body='<form class="abby-cloud-form" id="abbyPasswordSignup"><label>E-Mail<input type="email" name="email" required></label><label>Passwort (mindestens 12 Zeichen)<input type="password" name="password" required minlength="12" autocomplete="new-password"></label><button class="secondary-button" type="submit">Konto erstellen</button></form>';break;
    case 14:body='<form class="abby-cloud-form" id="abbyPasswordReset"><label>E-Mail<input type="email" name="email" required></label><button class="secondary-button" type="submit">Zurücksetzlink senden</button></form>';break;
    default:body=menu(12,'Mit E-Mail und Passwort anmelden','Auch mit Profil-ID möglich')+menu(16,'Mit Einladungscode starten')+'<button type="button" class="primary-button abby-passkey-main"  id="cloudPasskeyLogin">Mit Face ID / Passkey anmelden</button>'+menu(11,'Erste Anmeldung oder Zugang wiederherstellen');
    }
  }
  else if(state.page===8||state.page===16)body='';
  else {
    body='<div class="abby-cloud-head"><h2>☁️ Cloud verbunden</h2><span class="abby-cloud-state">'+escapeText(status())+'</span></div><p>Angemeldet: <strong>'+escapeText(profileId(user)||user.email||'Benutzer')+'</strong></p>';
    if(state.page===7)body+=menu(8,'Gemeinsame Bearbeitung','Einladungen und Mitglieder');
    if(groupInfo?.role==='member')body+='<button class="secondary-button" id="mergePersonal">Frühere eigene Trainingstage ergänzen</button>';
    if(Object.values(loadJSON(KEY,{}).done||{}).some(Boolean))body+='<button class="secondary-button" id="cloudUpload">Lokal gespeicherte Trainings in Kalender übernehmen</button>';
    if(state.page===17){
      body='<section class="abby-passkey-box"><h3>🔑 Face ID und Passkeys</h3><div class="abby-cloud-actions"><button class="primary-button" type="button" id="cloudRegisterPasskey">Face ID / Passkey einrichten</button><button class="secondary-button" type="button" id="cloudManagePasskeys">Passkeys verwalten</button></div>'+(passkeyListLoaded?'<div class="abby-passkey-list">'+(passkeyEntries.length?passkeyEntries.map(p=>'<div class="abby-passkey-item"><span>'+escapeText(p.friendly_name||'Passkey')+'<small> · '+escapeText(p.created_at?new Date(p.created_at).toLocaleDateString('de-DE'):'')+'</small></span><button type="button" class="secondary-button" data-passkey-remove="'+escapeText(p.id)+'">Entfernen</button></div>').join(''):'<p>Noch kein Passkey hinterlegt.</p>')+'</div>':'')+'</section>';
    }else if(state.page===15)body='<form class="abby-cloud-form" id="abbyPasswordChange"><label>Neues Passwort (mindestens 12 Zeichen)<input type="password" name="password" required minlength="12" autocomplete="new-password"></label><button type="submit" class="secondary-button">Passwort speichern</button></form>';
    else body+=menu(17)+menu(15,'Passwort festlegen oder ändern')+'<div class="abby-cloud-actions"><button class="secondary-button" type="button" id="cloudSync">Jetzt synchronisieren</button><button class="secondary-button" type="button" id="cloudLogout">Abmelden</button></div>';
  }
  area.innerHTML=body+(notice&&(!user||![8,16].includes(state.page))?'<p class="abby-cloud-note" role="status">'+escapeText(notice)+'</p>':'');
  window.abbyShared?.render?.();
}
let snapshot=null, scope='', error='', conflict='', generation=0;
const readQueue=()=>loadJSON(scope+':changes',{});
function write(key,value){
 try{localStorage.setItem(key,JSON.stringify(value))}
 catch{throw Error('Speicher voll. Bitte Speicherplatz freigeben.')}
}
function status(){
 const kind=syncState(),label=syncLabels[kind][1];
 if(!user)return label+' · Anmelden';
 if(conflict)return label+' · Konflikt prüfen';
 const n=scope?Object.keys(readQueue()).length:0;
 return (kind==='synced'?'✓ ':'')+label+(!navigator.onLine?' · Offline':error?' · Verbindung prüfen':'')+(n?' · '+n+' offen':'');
}
function syncState(){
 if(!user||conflict)return 'failed';
 if(!navigator.onLine)return pending()?'pending':'failed';
 if(error&&!busy)return 'failed';
 return pending()||!snapshot||!lastCheck||error?'pending':'synced';
}
function updateLine(){
 updateSyncIcon();
 const chip=document.querySelector('.abby-cloud-state');if(chip)chip.textContent=status();
 const line=document.querySelector('#syncLine');if(line){const next=status();if(line.textContent!==next)line.textContent=next}
}
function view(){
 const q=readQueue();
 state.start=q.start?.value||snapshot?.plan.start_date||state.start;
 state.schedule=cleanSchedule(q.start?.schedule??snapshot?.plan.schedule);
 state.done={};
 for(const [d,row] of Object.entries(snapshot?.days||{}))if(row.completed)state.done[d]=true;
 for(const [d,row] of Object.entries(q))if(valid(d))state.done[d]=row.value;
 before=snap();
}
function history(date){
 if(!scope)return '';
 const people=snapshot?.members||[];
 const name=id=>people.find(m=>m.member_id===id)?.display_name||(id===user?.id?'Ich':'Mitglied');
 const day=readQueue()[date]||snapshot?.days[date];
 const entries=(snapshot?.events||[]).filter(e=>e.training_date===date);
 if(state.done[date]&&day)entries.unshift({actor_id:day.actor_id||user.id,performed_at:day.time||day.performed_at});
 return entries.filter(e=>e.performed_at&&e.performed_at!=='-infinity').map(e=>'<p class="privacy-note">'+esc(e.exercise_id?exerciseTitle(e.exercise_id):'Einheit')+' · '+esc(name(e.actor_id))+' · '+esc(new Date(e.performed_at).toLocaleString('de-DE',{dateStyle:'short',timeStyle:'short'}))+'</p>').join('');
}
function enqueue(key,value,extra={}){
 const q=readQueue();
 q[key]={id:crypto.randomUUID(),base:(key==='start'?snapshot?.plan:snapshot?.days[key])?.revision||null,value,time:new Date().toISOString(),...extra};
 write(scope+':changes',q);
 updateLine();schedule();
}
function localChanged(imported=false){
 if(!user)return false;
 if(!scope){state.start=before.start;state.schedule=JSON.parse(before.schedule);state.done={...before.days};showNote('Bitte zuerst die Kontozuordnung laden.');return true}
 const now=snap();
 try{
 if(before.start!==now.start||before.schedule!==now.schedule)enqueue('start',now.start,{schedule:JSON.parse(now.schedule)});
 for(const d of new Set([...Object.keys(before.days),...Object.keys(now.days)])){
   if(!!before.days[d]!==!!now.days[d])enqueue(d,!!now.days[d],imported?{time:'-infinity'}:{ids:sessionFor(d)?.ids||[]});
 }
 before=now;
 }catch(e){view();showNote(e.message)}
 return true;
}
// One timer per signed-in session. Local edits take priority over polling.
let lastCheck=0,quiet=0,failures=0;
function pending(){return !!scope&&Object.keys(readQueue()).length>0}
function stopTimer(){clearTimeout(runTimer);runTimer=null}
function pollDelay(){
 if(failures)return Math.min(300000,15000*2**Math.min(failures-1,5));
 if(pending())return 350;
 return groupInfo?(quiet>=2?300000:120000):600000;
}
function schedule(){
 stopTimer();
 if(!user||!client||busy||document.hidden||!navigator.onLine)return;
 runTimer=setTimeout(()=>sync(),pollDelay());
}
function resume(minAge=10000){
 if(!user||busy||document.hidden||!navigator.onLine)return;
 if(pending()||Date.now()-lastCheck>=minAge)return sync();
 if(!runTimer)schedule();
}
// Treat database notifications only as a signal. All reads and writes still
// use the existing revision-aware sync and local queue.
let channel=null,liveOwner='',liveTimer=null,dirty=false;
function stopLive(){
 clearTimeout(liveTimer);dirty=false;liveOwner='';
 if(channel){const old=channel;channel=null;client?.removeChannel(old)}
}
function wake(){
 dirty=true;
 clearTimeout(liveTimer);
 liveTimer=setTimeout(()=>{
  if(!busy&&!document.hidden&&navigator.onLine&&user){dirty=false;sync()}
 },300);
}
function watchGroup(){
 const owner=groupInfo?.group_owner_id;
 if(!owner||!client?.channel||document.hidden||!navigator.onLine){stopLive();return}
 if(channel&&liveOwner===owner)return;
 stopLive();liveOwner=owner;
 const ch=channel=client.channel('abby-plan-'+owner);
 for(const [table,column] of [['abby_training_days','user_id'],['abby_settings','user_id'],['abby_exercise_events','group_owner_id'],['abby_group_members','group_owner_id']]){
  ch.on('postgres_changes',{event:'*',schema:'public',table,filter:column+'=eq.'+owner},()=>{if(channel===ch)wake()});
 }
 ch.subscribe(status=>{if(channel===ch&&status==='SUBSCRIBED')wake()});
}
function setGroup(info){
 groupInfo=info;groupOwner=info?.group_owner_id||user.id;watchGroup();
 const next='abby16:'+user.id+':'+groupOwner;
 if(scope===next)return;
 lastCheck=0;scope=next;snapshot=loadJSON(scope,null);
 state.start=snapshot?.plan.start_date||monday(TODAY);
 const legacy=queue();
 if(!localStorage.getItem(scope+':changes')){
   write(scope+':changes',{});
   if(valid(legacy.start))enqueue('start',legacy.start);
   for(const [d,v] of Object.entries(legacy.days))if(valid(d))enqueue(d,!!v,{time:'-infinity'});
 }
 view();if(![10,18,19].includes(state.page))focusPlan();if(state.page===20)refreshProfile();else render();
}
async function sync(){
 if(!user||!client||busy)return;
 const token=generation;
 stopTimer();busy=true;
 let changed=false;
 if(!snapshot||pending()||error||!lastCheck)updateLine();
 try{
   if(!navigator.onLine)throw Error('Offline');
   const probe=await client.rpc('abby_probe');
   if(token!==generation)return;
   if(probe.error)throw probe.error;
   const {member,stamp}=probe.data;
   const memberKey='abby16:member:'+user.id;
   const serialized=JSON.stringify(member||{});
   if(localStorage.getItem(memberKey)!==serialized)write(memberKey,member||{});
   setGroup(member);
   const sent=readQueue(),sending=Object.keys(sent).length>0;
   const marker=JSON.stringify(stamp);
   if(!sending&&snapshot&&marker&&snapshot.syncMarker===marker){
     quiet++;error='';return;
   }
   quiet=0;
   const r=await client.rpc('abby_sync',{p_owner:ownerId(),p_default:state.start,p_changes:sent});
   if(token!==generation)return;
   if(r.error)throw r.error;
   const data=r.data, q=readQueue(), initial=!snapshot;
   // The pre-write marker can only describe a read, never the result of an edit.
   if(!sending)data.syncMarker=marker;
   changed=true;
   write(scope,data);
   for(const [k,item] of Object.entries(sent)){
     if(q[k]?.id===item.id)delete q[k];
     else if(q[k]&&k==='start'&&data.plan.revision===item.id)q[k].base=item.id;
     else if(q[k]&&data.days[k]?.revision===item.id)q[k].base=item.id;
   }
   if(sending)write(scope+':changes',q);
   snapshot=data;view();error='';refreshProfile();
   if(data.conflicts.length)conflict='Gleichzeitig geändert. Cloud-Stand übernommen für '+data.conflicts.join(', ')+'. Bitte prüfen und ggf. erneut setzen.';
   if(initial&&![10,18,19].includes(state.page))focusPlan();
   if(changed&&(!state.page||state.page===10||state.page===2))render();
   const start=document.getElementById('startDate');
   if(start&&document.activeElement!==start)start.value=state.start;

 }catch(e){if(token===generation)error=e.message||'Keine Verbindung'}
 finally{
   if(token===generation){
     busy=false;failures=error?failures+1:0;
     if(!error)lastCheck=Date.now();
     schedule();if(dirty&&!error)wake();
     notice=error||conflict||'Stand aktualisiert · '+new Date().toLocaleTimeString('de-DE');
     if(changed&&state.page===4)window.abbyShared?.render();
     if(!area.hidden&&(![8,16].includes(state.page)||changed)&&(!area.contains(document.activeElement)||!document.activeElement.matches('input,textarea')))show();
     updateLine();
   }
 }
}
async function reloadGroup(){
 generation++;busy=false;await sync();
 if(error)throw Error(error);
}
async function backups(saveNow=false,id=null){
 const account=user?.id,owner=ownerId(),key=scope;
 if(!account||!client||!key)throw Error('Bitte anmelden und zuerst synchronisieren.');
 if(!navigator.onLine)throw Error('Offline. Bitte erneut versuchen, sobald du online bist.');
 const current=()=>account===user?.id&&key===scope&&owner===ownerId();
 if(saveNow){
   if(busy)throw Error('Abgleich läuft. Bitte gleich erneut versuchen.');
   await sync();
   if(!current()||error||!snapshot||Object.keys(readQueue()).length)
     throw Error(error||'Abgleich noch nicht abgeschlossen. Bitte erneut versuchen.');
   if(snapshot.conflicts?.length)throw Error('Konflikt beim Abgleich. Bitte den Kalender prüfen.');
 }
 const r=await client.rpc('abby_backups',{p_owner:owner,p_save:saveNow,p_id:id});
 if(!current())throw Error('Der Trainingsplan hat gewechselt.');
 if(r.error)throw r.error;
 if(!r.data)throw Error('Sicherung nicht mehr verfügbar. Bitte neu laden.');
 return r.data;
}
window.abbyCloud={backups,syncState,
 show,checkView:()=>resume(30000),onLocalSave:localChanged,getClient:()=>client,getUser:()=>user,getOwner:()=>ownerId(),
 getGroupInfo:()=>groupInfo,refreshGroup:reloadGroup,status,history,
 personalDays(){
  const q=scope?readQueue():{};
  return d=>{
  if(!scope||!user)return null;
  const edit=q[d];
  if(edit)return edit.value&&edit.time!=='-infinity'?{actor_id:user.id,performed_at:edit.time}:null;
  return snapshot?.days[d];
  };
 },
 ids:d=>scope?(readQueue()[d]?.ids||snapshot?.days[d]?.exercises):null,
 data:()=>snapshot,log:n=>{if(!scope)throw Error('Konto noch nicht geladen');enqueue('event:'+crypto.randomUUID(),n,{date:iso(new Date())})}
};
async function sessionChanged(s){
 const next=s?.user||null;
 if(authUser===(next?.id||null)){if(!next){show();updateLine()}return}
 stopLive();stopTimer();lastCheck=quiet=failures=0;generation++;busy=false;user=next;authUser=user?.id||null;
 scope='';snapshot=groupInfo=groupOwner=null;notice=error=conflict='';passkeyEntries=[];passkeyListLoaded=false;
 if(infoDialog.open)infoDialog.close();
 if(state.page===19)go(0,false);
 const local=loadJSON(KEY,{});
 state.start=valid(local.start)?monday(local.start):monday(TODAY);
 state.schedule=user?{}:cleanSchedule(local.schedule);
 state.done=user?{}:local.done||{};
 before=snap();if(![10,18,19].includes(state.page))focusPlan();
 if(user){
   const cached=loadJSON('abby16:member:'+user.id,null);
   if(cached)setGroup(cached.member_id?cached:null);
 }
 if((user&&[11,12,13,14].includes(state.page))||(!user&&[15,16,17].includes(state.page)))go(7,false);
 else render();
 show();window.abbyShared?.onSessionChanged();
 if(user)await sync();
}
function ensurePasskeySupport(){
 if(!window.isSecureContext||!window.PublicKeyCredential||!navigator.credentials)throw Error('Passkeys benötigen HTTPS und einen kompatiblen Browser, z. B. Safari auf dem iPhone.');
 if(!client||typeof client.auth.signInWithPasskey!=='function'||typeof client.auth.registerPasskey!=='function')throw Error('Die Supabase-Bibliothek unterstützt Passkeys noch nicht. Bitte die Seite aktualisieren.');
}
async function refreshPasskeys(){
 if(!user)return;
 const r=await client.auth.passkey.list();
 if(r.error)throw r.error;
 passkeyEntries=Array.isArray(r.data)?r.data:((r.data&&r.data.passkeys)||[]);
 passkeyListLoaded=true;show();
}
async function passkeyLogin(){
 ensurePasskeySupport();
 const r=await client.auth.signInWithPasskey();
 if(r.error)throw r.error;
 notice='Mit Passkey angemeldet. Der Trainingsstand wird synchronisiert.';show();
}
async function passkeyRegister(){
 if(!user)throw Error('Melde dich zuerst mit E-Mail-Link oder Passwort an.');
 ensurePasskeySupport();
 const r=await client.auth.registerPasskey();
 if(r.error)throw r.error;
 notice='Face ID / Passkey eingerichtet. Registriere nach Möglichkeit auch einen zweiten Passkey.';
 await refreshPasskeys();
}
async function passkeyRemove(id){
 if(!user||!passkeyEntries.some(p=>p.id===id))throw Error('Passkey nicht gefunden. Bitte Liste aktualisieren.');
 if(!await askInline('Diesen Passkey entfernen? Prüfe zuerst, ob du deine bestätigte E-Mail zur Wiederherstellung erreichen kannst.'))return;
 const r=await client.auth.passkey.delete({passkeyId:id});
 if(r.error)throw r.error;
 notice='Passkey entfernt. Ein E-Mail-Einmalcode ermöglicht weiterhin die Anmeldung.';
 await refreshPasskeys();
}

async function connect(){
 const c=config();
 if(!configValid(c)){client=null;show();return}
 if(!window.supabase||!window.supabase.createClient){client=null;notice='Supabase-Bibliothek ist gerade nicht verfügbar.';show();return}
 try{
   client=window.supabase.createClient(c.url,c.key,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,storageKey:'abbytraining-supabase-session',experimental:{passkey:true}}});
   const res=await client.auth.getSession();if(res.error)throw res.error;
   client.auth.onAuthStateChange((_event,s)=>setTimeout(()=>sessionChanged(s),0));
   await sessionChanged(res.data.session);
 }catch(err){client=null;notice='Verbindung fehlgeschlagen: '+(err.message||'Fehler');show()}
}
area.addEventListener('submit',async e=>{
 e.preventDefault();
 const f=e.target;
 try{
   if(['profileCode','createProfile'].includes(f.id)&&!user){
      try{await redeem(f)}catch(err){let out=f.querySelector('p[role=status]');if(!out){out=document.createElement('p');out.setAttribute('role','status');f.append(out)}out.textContent=err.message}
   }else if(f.id==='cloudConfig'){
      const c={url:f.elements.url.value.trim(),key:f.elements.key.value.trim()};
      if(!configValid(c))throw Error('Ungültige URL oder Schlüssel. Nur Publishable-/Anon-Key eingeben.');
      storeJSON(CONFIG_KEY,{url:c.url,publishableKey:c.key});notice='Einstellungen gespeichert.';await connect();
   }else if(f.id==='abbyPasswordLogin'){
      const login=f.elements.email.value.trim();
      const email=/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(login)?login+'@profile.abby.invalid':login;
      const r=await client.auth.signInWithPassword({email,password:f.elements.password.value});
      if(r.error)throw r.error;await sessionChanged(r.data.session);if(state.page===7)go(8);
   }else if(f.id==='abbyPasswordSignup'){
      const r=await client.auth.signUp({email:f.elements.email.value.trim(),password:f.elements.password.value,options:{emailRedirectTo:location.origin+location.pathname}});
      if(r.error)throw r.error;notice=r.data.session?'Konto erstellt und angemeldet.':'Konto angelegt. Bitte bestätige deine E-Mail, bevor du dich anmeldest.';show();
   }else if(f.id==='abbyPasswordReset'){
      const r=await client.auth.resetPasswordForEmail(f.elements.email.value.trim(),{redirectTo:location.origin+location.pathname});
      if(r.error)throw r.error;notice='Falls die Adresse registriert ist, erhältst du eine E-Mail zum Zurücksetzen des Passworts.';show();
   }else if(f.id==='abbyPasswordChange'){
      if(!user)throw Error('Bitte zuerst anmelden.');
      const r=await client.auth.updateUser({password:f.elements.password.value});
      if(r.error)throw r.error;notice='Passwort aktualisiert.';show();
   }else if(f.id==='cloudEmail'){
      mail=f.elements.email.value.trim();
      const r=await client.auth.signInWithOtp({email:mail,options:{emailRedirectTo:location.origin+location.pathname}});
      if(r.error)throw r.error;notice='Anmeldelink angefordert. Öffne die E-Mail und tippe auf „Sign in“. Erhältst du stattdessen einen Code, kannst du ihn unten eingeben.';show();
   }else if(f.id==='cloudCode'){
      const r=await client.auth.verifyOtp({email:mail,token:f.elements.code.value.trim(),type:'email'});
      if(r.error)throw r.error;mail='';notice='Erfolgreich angemeldet.';show();
   }
 }catch(err){notice='Fehler: '+(err.message||'Unbekannt');show()}
});
area.addEventListener('click',async e=>{
 const b=e.target.closest('button');if(!b)return;
 try{
  if(b.id==='cloudPasskeyLogin')await passkeyLogin();
  if(b.id==='cloudRegisterPasskey')await passkeyRegister();
  if(b.id==='cloudManagePasskeys')await refreshPasskeys();
  if(b.dataset.passkeyRemove)await passkeyRemove(b.dataset.passkeyRemove);
  if(b.id==='cloudRetry')await connect();
  if(b.id==='cloudSync'){conflict='';await sync()}
  if(b.id==='cloudLogout'){
    if(scope&&Object.keys(readQueue()).length&&!await askInline('Offene Änderungen werden erst nach erneuter Anmeldung gesendet. Abmelden?'))return;
    await window.disableAbbyPush?.();
    const r=await client.auth.signOut({scope:'local'});if(r.error)throw r.error;await sessionChanged(null)
  }
  if(b.id==='mergePersonal'&&snapshot&&await askInline('Fehlende Häkchen aus deinem eigenen Plan in der Gruppe teilen? Der gemeinsame Starttermin bleibt erhalten.',true)){
    const token=generation;
    const r=await client.from('abby_training_days').select('training_date').eq('user_id',user.id).eq('completed',true);
    if(token!==generation)return;
    if(r.error)throw r.error;
    for(const row of r.data)state.done[row.training_date]=true;
    localChanged(true);await sync();
  }
  if(b.id==='cloudUpload'){
    if(!snapshot)throw Error('Bitte zuerst synchronisieren.');
    if(!await askInline('Fehlende lokal gespeicherte Trainings in diesen Kalender übernehmen? Bereits eingetragene Trainings bleiben erhalten.',true))return;
    for(const [d,v] of Object.entries(loadJSON(KEY,{}).done||{}))if(valid(d)&&v&&!state.done[d])state.done[d]=true;
    localChanged(true);await sync();
  }
 }catch(err){notice='Fehler: '+(err.message||'Unbekannt');show()}
});
window.addEventListener('online',()=>{if(client){watchGroup();resume(0)}else connect()});
window.addEventListener('offline',()=>{stopLive();stopTimer();updateLine()});
window.addEventListener('pageshow',e=>{if(e.persisted)resume()});
document.addEventListener('visibilitychange',()=>{
 if(!document.hidden){watchGroup();resume();return}
 stopLive();
 stopTimer();
 // Try to flush a just-tapped completion before suspension. The queue stays
 // durable until the server confirms the operation.
 if(user&&navigator.onLine&&pending())sync();
});
connect();
})();
