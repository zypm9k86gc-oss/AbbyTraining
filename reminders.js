(()=>{
'use strict';
const key=()=> 'abby-reminders:'+window.abbyCloud?.getUser()?.id;
function saved(){
 try{return JSON.parse(localStorage.getItem(key())||'{}')||{}}catch{return {}}
}
const activeTimes=times=>[...new Set((times||[]).filter(Boolean))];
const enabled=p=>p.enabled??!!p.endpoint;
const describe=p=>!enabled(p)?'Push auf diesem Gerät deaktiviert.':p.endpoint?'Aktiv · '+activeTimes(p.times).join(' und ')+' Uhr':'Push aktiv. Bitte wähle noch eine Trainingszeit.';
window.reminderForm=()=>{
 const pref=saved();
 return `<section class="card info-card remind"><form id="reminderForm">
 ${['18:00','18:55'].map((time,i)=>`<label><input type="checkbox" name="active${i}" ${pref.times?.[i]?'checked':''}>Zeit ${i+1}<input type="time" required name="time${i}" value="${esc(pref.times?.[i]||time)}"></label>`).join('')}
 <button class="primary-button">Zeiten speichern</button>
 <p role="status">${esc(describe(pref))}</p></form></section>`;
};
window.pushForm=()=>`<section class="card info-card" id="pushSettings">
 <button class="secondary-button" id="pushToggle" disabled>Push wird geprüft …</button>
 <button class="secondary-button" id="pushTest" disabled>Mitteilung auf diesem Gerät testen</button>
 <p role="status"></p></section>`;
function account(){
 if(!abbyCloud.getUser()||!abbyCloud.getClient())throw Error('Bitte melde dich zuerst an.');
 return abbyCloud.getUser().id;
}
function supported(){
 if(!('PushManager' in window)||!('Notification' in window)||!navigator.serviceWorker)
  throw Error('Öffne AbbyTraining auf dem iPhone über den Home-Bildschirm, um Push zu nutzen.');
}
async function registration(){
 const reg=await navigator.serviceWorker.getRegistration();
 if(!reg?.active)throw Error('Push ist noch nicht bereit. Bitte öffne die App erneut.');
 return reg;
}
async function apply(pref,sub){
 const id=account(),client=abbyCloud.getClient(),storage=key();
 const times=activeTimes(pref.times),endpoint=times.length?sub?.endpoint:null;
 const prior=saved();
 if(endpoint&&!['https://web.push.apple.com','https://fcm.googleapis.com','https://updates.push.services.mozilla.com'].includes(new URL(endpoint).origin))throw Error('Push-Anbieter nicht unterstützt.');
 if(prior.endpoint&&prior.endpoint!==endpoint){
  const r=await client.from('abby_reminders').delete().eq('endpoint',prior.endpoint);
  if(r.error)throw r.error;
 }
 if(endpoint){
  if(key()!==storage)throw Error('Konto gewechselt.');
  const result=await client.from('abby_reminders').upsert({endpoint,user_id:id,times},{onConflict:'endpoint'});
  if(result.error)throw result.error;
 }
 const next={times:pref.times||[],enabled:!!sub,endpoint:endpoint||null};
 localStorage.setItem(storage,JSON.stringify(next));
 return next;
}
window.disableAbbyPush=async()=>{
 const p=saved();
 if(!enabled(p))return;
 await apply(p,null);
};
async function currentSubscription(){
 supported();
 if(Notification.permission!=='granted')return null;
 return (await registration()).pushManager.getSubscription();
}
async function activate(){
 const id=account();
 supported();
 if(Notification.permission!=='granted'&&await Notification.requestPermission()!=='granted')
  throw Error('Erlaube Mitteilungen für AbbyTraining in den Geräteeinstellungen.');
 const reg=await registration();
 let sub=await reg.pushManager.getSubscription();
 if(!sub){
  const r=await abbyCloud.getClient().from('abby_push_config').select('public_key').single();
  if(r.error||!r.data?.public_key)throw Error('Push-Dienst noch nicht bereit.');
  sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:r.data.public_key});
 }
 if(account()!==id)throw Error('Konto gewechselt.');
 return apply(saved(),sub);
}
let working=false;
window.checkPush=async()=>{
 const panel=document.getElementById('pushSettings');if(!panel||working)return;
 const toggle=panel.querySelector('#pushToggle'),test=panel.querySelector('#pushTest'),status=panel.querySelector('p');
 const pref=saved();
 let on=false;
 try{
  account();supported();
  const sub=enabled(pref)&&await currentSubscription();
  on=!!sub&&(!pref.endpoint||sub.endpoint===pref.endpoint);
  status.textContent=enabled(pref)&&!on?'Push muss erneut aktiviert werden.':describe(pref);
 }catch(e){status.textContent=e.message}
 toggle.textContent=on?'Erinnerungen deaktivieren':'Erinnerungen aktivieren';
 toggle.disabled=false;test.disabled=!on;
 async function run(testOnly){
  if(working)return;
  working=true;toggle.disabled=test.disabled=true;status.textContent='Bitte warten …';
  try{
   if(testOnly){
    const reg=await registration();
    await reg.showNotification('AbbyTraining',{body:'Testmitteilung · Deine Erinnerungen werden hier angezeigt.',icon:'./assets/icon-192.png',tag:'abby-test'});
    status.textContent='Testmitteilung auf diesem Gerät ausgelöst.';
   }else if(on){
    await window.disableAbbyPush();
    const sub=await currentSubscription();
    if(sub)await sub.unsubscribe();
   }else await activate();
  }catch(e){status.textContent=e.message||'Änderung fehlgeschlagen.'}
  finally{
   working=false;
   const result=status.textContent;
   await window.checkPush();
   if(result!=='Bitte warten …'&&panel.isConnected)status.textContent=result;
  }
 }
 toggle.onclick=()=>run(false);test.onclick=()=>run(true);
};
document.addEventListener('submit',async e=>{
 const f=e.target;if(f.id!=='reminderForm')return;e.preventDefault();
 const status=f.querySelector('p'),btn=f.querySelector('button');
 if(working){status.textContent='Bitte versuche es gleich erneut.';return}
 working=btn.disabled=true;
 try{
  const id=account(),pref=saved();
  const times=[0,1].map(i=>f.elements['active'+i].checked?f.elements['time'+i].value:null);
  const sub=enabled(pref)?await currentSubscription():null;
  if(account()!==id)throw Error('Konto gewechselt.');
  const next=await apply({times},sub);
  status.textContent='Zeiten gespeichert. '+(!activeTimes(times).length?'Keine Erinnerung geplant.':sub?describe(next):'Aktiviere Push unter „Push-Einstellungen“.');
 }catch(err){status.textContent=err.message}finally{working=btn.disabled=false;window.checkPush()}
});
})();
