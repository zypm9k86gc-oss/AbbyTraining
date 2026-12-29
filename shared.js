/* AbbyTraining: shared two-account group and individual exercise audit trail. */
(()=>{
'use strict';
const area=document.getElementById('cloudPanel');
if(!area)return;
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;','\'':'&#39;'}[c]));
const cloud=()=>window.abbyCloud;
const client=()=>cloud()?.getClient?.();
const user=()=>cloud()?.getUser?.();
const membership=()=>cloud()?.getGroupInfo?.();
const owner=()=>cloud()?.getOwner?.();
let members=[],events=[],invite='',message='',pending=false,logging=false,lastUserId='',loaded=false;
const exerciseName=exerciseTitle;
const dateFormatter=new Intl.DateTimeFormat('de-AT',{dateStyle:'medium'});
const timeFormatter=new Intl.DateTimeFormat('de-AT',{dateStyle:'medium',timeStyle:'short'});
const displayDate=date=>{try{return dateFormatter.format(new Date(date+'T12:00:00'))}catch{return date}};
const displayTime=ts=>{try{return timeFormatter.format(new Date(ts))}catch{return ts}};
const who=id=>members.find(m=>m.member_id===id)?.display_name||(id===user()?.id?'Ich':'Mitglied');
const note=()=>message?'<p role="status" class="abby-shared-note">'+esc(message)+'</p>':'';
function menuDay(d,info){
 return '<button class="menu-row" data-day="'+d+'"><span>'+esc(displayDate(d))+'<small>'+esc(info)+'</small></span><b aria-hidden="true">›</b></button>';
}
function previewHistory(list){
   const days=Object.keys(state.done).filter(d=>valid(d)&&state.done[d]).sort().reverse();
   const entries=events.slice().sort((a,b)=>Date.parse(b.performed_at)-Date.parse(a.performed_at));
   const changes=Object.entries(state.schedule).sort(([a],[b])=>b.localeCompare(a));
   list.innerHTML='<h2>Trainingsverlauf</h2>'+
     (changes.length?'<h3>Terminänderungen</h3>'+changes.map(([src,edit])=>{
       const note=[edit.to?'Verschoben auf '+displayDate(edit.to):'',edit.reason?'Abgesagt · '+edit.reason:''].filter(Boolean).join(' · ');
       return menuDay(src,note);
     }).join(''):'')+
     (days.length?'<h3>Erledigte Einheiten</h3><div class="abby-shared-log">'+days.map(d=>{
       const row=cloud()?.data()?.days?.[d];
       const info=row?.imported?'Importiert':row?.actor_id&&row.performed_at&&row.performed_at!=='-infinity'?who(row.actor_id)+' · '+displayTime(row.performed_at):'';
       return menuDay(d,info);
     }).join('')+'</div>':'<p>Noch keine Einheit abgeschlossen.</p>')+
     (entries.length?'<h3>Einzelne Übungen</h3><div class="abby-shared-log">'+entries.map(e=>'<div class="abby-shared-log-item"><strong>'+esc(exerciseName(e.exercise_id))+'</strong><small>'+esc(displayTime(e.performed_at))+' · '+esc(who(e.actor_id))+'</small></div>').join('')+'</div>':'<p>Noch keine einzelnen Übungen protokolliert.</p>');
}
function render(){
 const auth=user(), c=client();
 members=cloud()?.data()?.members||[];events=cloud()?.data()?.events||[];
 const old=area.querySelector('#abbySharedPanel');if(old)old.remove();
 if(state.page===4){
   const list=document.getElementById('historyList');
   previewHistory(list);
   return;
 }
 if(!auth||!c||![8,16].includes(state.page))return;
 const section=document.createElement('section');section.id='abbySharedPanel';section.className='abby-shared-panel';
 const m=membership();
 const nameInput=`<label>Dein Name im Trainingsplan<input name="displayName" required maxlength="50" autocomplete="nickname" value="${esc(m?.display_name||auth.user_metadata?.display_name||'')}" placeholder="z. B. Alex"></label>`;
 const full=m&&(m.role==='member'||members.length>=2);
 let html='<h3>Gemeinsamer Trainingsplan</h3>'+note();
 if(m)html+='<p>Mitglieder · '+members.map(person=>esc(person.display_name)+(person.role==='owner'?' (Verwaltung)':'')).join(' · ')+'</p>';
 if(full){
  html+='<p>Ihr bearbeitet denselben Kalender. Eure Einträge werden mit Namen und Uhrzeit gespeichert.</p>';
  invite='';
 }else if(state.page===16){
  html+=`<form id="abbyJoinInvite" class="abby-cloud-form">
   <label>Einladungscode<input name="token" autocomplete="off" autocapitalize="off" spellcheck="false" required placeholder="Code einfügen"></label>
   ${nameInput}<button type="submit" class="primary-button">Mit diesem Konto beitreten</button></form>`;
 }else{
  html+='<div id="abbyInbox" aria-live="polite"></div>'+menu(16,'Einladungscode einlösen')+
   '<h3>Deinen Plan teilen</h3><p>Die zweite Person erhält Zugriff auf deinen Plan und die Historie. Eine neue Einladung ersetzt die vorige und gilt 48 Stunden.</p>'+
   '<form id="abbyMakeInvite" class="abby-cloud-form">'+(m?'':nameInput)+
   '<label>E-Mail des zweiten Kontos<input name="recipient" type="email" autocomplete="off" autocapitalize="off" placeholder="name@beispiel.de"></label>'+
   '<button type="submit" class="primary-button">Konto in der App einladen</button>'+
   '<p>Oder für ein neues Profil ohne E-Mail</p><button type="submit" formnovalidate value="code" class="secondary-button">Einladungscode erzeugen</button></form>';
  if(invite)html+='<div class="abby-shared-invite"><strong>Einmalcode</strong><p><code id="abbyInviteText">'+esc(invite)+'</code></p><button type="button" class="secondary-button" id="abbyCopyInvite">Code kopieren</button></div>';
 }
 if(m&&state.page===8)html+='<form id="abbyDisplayName" class="abby-cloud-form">'+nameInput+'<button type="submit" class="secondary-button">Namen speichern</button></form>';
 section.innerHTML=html;
 area.append(section);
 const box=section.querySelector('#abbyInbox');
 if(box){
  const load=async()=>{
   const r=await c.rpc('abby_inbox');
   if(!box.isConnected||user()?.id!==auth.id)return;
   box.innerHTML=(r.error?'<p>Einladungen konnten nicht geladen werden.</p>':(r.data||[]).map(row=>
    `<form class="abby-cloud-form abby-shared-invite" data-sender="${esc(row.sender)}"><strong>${esc(row.name)} lädt dich ein.</strong>${nameInput}<button class="primary-button">Einladung annehmen</button></form>`).join(''))+'<button type="button" class="secondary-button">Einladungen aktualisieren</button>';
   box.lastElementChild.onclick=load;
  };
  load();
 }
}
function onRender(){
 const slot=document.getElementById('abbyExerciseTracking');
 if(!slot)return;
 const n=exerciseId;
 if(!EXERCISES[n-1])return;
 slot.innerHTML='<div class="title-row"><h2>Übung protokollieren</h2><button class="info" type="button" data-info="18" aria-label="Info zum Protokollieren" aria-haspopup="dialog"></button></div><div class="log-action">'+
  (user()?'<button type="button" class="done-button" id="abbyLogExercise" data-id="'+n+'">✓ Übung jetzt protokollieren</button>':'<button class="secondary-button" data-go="7">Zum Protokollieren anmelden</button>')+'</div>';
}
async function refresh(){render()}
async function onSessionChanged(){
 const u=user();
 if(!u){members=[];events=[];message='';invite='';lastUserId='';render();onRender();return}
 if(u.id!==lastUserId){members=[];events=[];invite='';message='';lastUserId=u.id;}
 try{await refresh()}catch(e){message='Trainingsgruppe: '+(e.message||'Verbindung fehlgeschlagen');render()}
}
async function createInvite(form,code){
 const name=membership()?.display_name||form.elements.displayName?.value.trim();
 if(!name)throw Error('Bitte gib zuerst deinen Namen ein.');
 const email=form.elements.recipient.value.trim();
 if(!code&&!email)throw Error('Bitte gib die bestätigte E-Mail des zweiten Kontos ein.');
 const r=code?await client().rpc('abby_issue_invite',{p_display_name:name}):await client().rpc('abby_invite_account',{p_email:email,p_name:name});
 if(r.error)throw r.error;
 invite=code?r.data:'';
 message=code?'Code nur an die zweite Person weitergeben. Sie wählt „Mit Einladungscode starten“.':'Wenn die Adresse zu einem bestätigten Konto gehört, erscheint die Einladung unter „Gemeinsame Bearbeitung“. Es wird keine E-Mail versendet.';
 await cloud().refreshGroup();await refresh();
}
async function joinInvite(form){
 const name=form.elements.displayName.value.trim(),sender=form.dataset.sender;
 const token=form.elements.token?.value.replace(/\s/g,'').toLowerCase();
 if(!name)throw Error('Bitte gib deinen Namen ein.');
 if(!sender&&!/^[a-f0-9]{64}$/.test(token))throw Error('Bitte den vollständigen Einladungscode einfügen.');
 if(cloud().syncState()!=='synced')throw Error('Bitte zuerst die eigenen Trainings synchronisieren.');
 const id=user().id;
 if(!await askInline('Zum eingeladenen Trainingsplan wechseln? Dein bisheriger Plan bleibt separat gespeichert. Offene eigene Einladungen verfallen.'))return;
 if(user()?.id!==id||cloud().syncState()!=='synced')throw Error('Bitte erneut anmelden und synchronisieren.');
 const r=sender?await client().rpc('abby_join_account',{p_sender:sender,p_name:name}):await client().rpc('abby_accept_invite',{p_token:token,p_display_name:name});
 if(r.error)throw r.error;
 invite='';message='Verbunden. Ihr seht jetzt denselben Kalender.';
 await cloud().refreshGroup();if(state.page===16)go(8);await refresh();
}
async function rename(form){
 const m=membership();if(!m)throw Error('Bitte zuerst Gruppe erstellen oder beitreten.');
 const name=form.elements.displayName.value.trim();
 const r=await client().from('abby_group_members').update({display_name:name}).eq('member_id',user().id);
 if(r.error)throw r.error;
 message='Anzeigename aktualisiert.';await cloud().refreshGroup();await refresh();
}
async function record(id){
 if(!user()||!EXERCISES[id-1])return;
 cloud().log(Number(id));
 document.querySelector('#abbyExerciseTracking .log-action').innerHTML='<strong>✓ Lokal erfasst · '+esc(new Date().toLocaleTimeString('de-DE'))+'</strong>';
}
area.addEventListener('submit',async e=>{
 const form=e.target;
 if(!form.dataset.sender&&!['abbyMakeInvite','abbyJoinInvite','abbyDisplayName'].includes(form.id))return;
 e.preventDefault();
 if(pending)return;pending=true;
 try{
   if(form.id==='abbyMakeInvite')await createInvite(form,e.submitter?.value==='code');
   if(form.id==='abbyJoinInvite'||form.dataset.sender)await joinInvite(form);
   if(form.id==='abbyDisplayName')await rename(form);
 }catch(err){message='Fehler: '+(err.message||'Vorgang fehlgeschlagen');render()}
 finally{pending=false}
});
area.addEventListener('click',async e=>{
 const b=e.target.closest('button');if(!b)return;

 if(b.id==='abbyCopyInvite'){
   try{await navigator.clipboard.writeText(invite);message='Einladungscode kopiert.'}catch{message='Bitte den Code gedrückt halten und manuell kopieren.'}
   render();
 }
});
main.addEventListener('click',async e=>{
 const b=e.target.closest('#abbyLogExercise');if(!b)return;
 try{await record(b.dataset.id)}catch(err){message='Übung nicht gespeichert: '+(err.message||'Fehler');showNote(message);render()}
});
window.abbyShared={previewHistory,render,onRender,onSessionChanged,refresh};
onSessionChanged();
})();
