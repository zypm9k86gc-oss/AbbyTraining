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
const exerciseName=id=>(typeof EXERCISES!=='undefined'&&EXERCISES[id-1]?.title)||('Übung '+id);
const dateFormatter=new Intl.DateTimeFormat('de-AT',{dateStyle:'medium'});
const timeFormatter=new Intl.DateTimeFormat('de-AT',{dateStyle:'medium',timeStyle:'short'});
const displayDate=date=>{try{return dateFormatter.format(new Date(date+'T12:00:00'))}catch{return date}};
const displayTime=ts=>{try{return timeFormatter.format(new Date(ts))}catch{return ts}};
const who=id=>members.find(m=>m.member_id===id)?.display_name||(id===user()?.id?'Ich':'Mitglied');
const note=()=>message?'<p role="status" class="abby-shared-note">'+esc(message)+'</p>':'';
function menuDay(d,info){
 return '<button class="menu-row" data-day="'+d+'"><span>'+esc(displayDate(d))+'<small>'+esc(info)+'</small></span><b aria-hidden="true">›</b></button>';
}
function render(){
 const auth=user(), c=client();
 members=cloud()?.data()?.members||[];events=cloud()?.data()?.events||[];
 const old=area.querySelector('#abbySharedPanel');if(old)old.remove();
 if(state.page===4){
   const list=document.getElementById('historyList');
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
   return;
 }
 if(!auth||!c||![8,16].includes(state.page))return;
 const section=document.createElement('section');section.id='abbySharedPanel';section.className='abby-shared-panel';
 const m=membership();
 let html='<h3>🐾 Gemeinsamer Abby-Trainingsplan</h3>';
 if(!m){
   html+='<form id="abbyMakeInvite" class="abby-cloud-form"><label>Dein Name (wird im Protokoll angezeigt)<input name="displayName" required maxlength="50" placeholder="z. B. Alex" autocomplete="nickname"></label><button type="submit" class="primary-button">Trainingsgruppe erstellen und Einladungscode anzeigen</button></form>';
   html+=menu(16,'Ich habe bereits einen Einladungscode');
   if(state.page===16)html='<form id="abbyJoinInvite" class="abby-cloud-form"><label>Dein Name<input name="displayName" maxlength="50" required placeholder="z. B. Sam"></label><label>Einladungscode<input name="token" maxlength="64" minlength="64" autocapitalize="off" spellcheck="false" required placeholder="Code vom ersten Handy"></label><button type="submit" class="primary-button">Gemeinsamer Gruppe beitreten</button></form>';

 }else{
   html+='<div class="abby-shared-people"><strong>Mitglieder:</strong> '+(members.length?members.map(m=>esc(m.display_name)+(m.role==='owner'?' (Verwaltung)':'')).join(' · '):'Wird geladen …')+'</div>';
   if(m.role==='owner'){
     if(members.length<2)html+='<form id="abbyMakeInvite" class="abby-cloud-form"><label>Dein Anzeigename<input name="displayName" maxlength="50" required value="'+esc(m.display_name)+'"></label><button class="secondary-button" type="submit">Neuen Einladungscode erzeugen (48 Stunden gültig)</button></form>';
     if(invite)html+='<div class="abby-shared-invite"><strong>Einladungscode</strong><code id="abbyInviteText">'+esc(invite)+'</code><button type="button" class="secondary-button" id="abbyCopyInvite">Code kopieren</button><small>Nur an die zweite Person weitergeben. Einmal verwendbar, nach 48 Stunden abgelaufen.</small></div>';
   }
   html+='<form id="abbyDisplayName" class="abby-cloud-form"><label>Deinen Namen im Trainingsprotokoll ändern<input name="displayName" required maxlength="50" value="'+esc(m.display_name)+'"></label><button type="submit" class="secondary-button">Namen speichern</button></form>';
 }
 section.innerHTML=html+note();
 area.append(section);
}
function onRender(){
 const slot=document.getElementById('abbyExerciseTracking');
 if(!slot)return;
 const m=membership(),auth=user();
 if(!auth){
   slot.innerHTML='<strong>Trainingsprotokoll</strong><p>Zum Aufzeichnen von Datum, Uhrzeit und Person zuerst anmelden.</p>';
   return;
 }
 const n=Number(detail.dataset.id);
 if(!(n>=1&&n<=12))return;
 slot.innerHTML='<h2>Übung protokollieren</h2><p>Nach der Durchführung hier bestätigen. Der Zeitpunkt wird von Supabase gespeichert; im gemeinsamen Kalender sehen beide, wer die Übung ausgeführt hat.</p><button type="button" class="done-button" id="abbyLogExercise" data-id="'+n+'" '+(logging?'disabled':'')+'>✓ Übung jetzt protokollieren</button>'+(logging?'<p>Speichere …</p>':'');
}
async function refresh(){render()}
async function onSessionChanged(){
 const u=user();
 if(!u){members=[];events=[];message='';invite='';lastUserId='';render();onRender();return}
 if(u.id!==lastUserId){members=[];events=[];invite='';message='';lastUserId=u.id;}
 try{await refresh()}catch(e){message='Trainingsgruppe: '+(e.message||'Verbindung fehlgeschlagen');render()}
}
async function createInvite(form){
 const name=form.elements.displayName.value.trim();
 const r=await client().rpc('abby_issue_invite',{p_display_name:name});
 if(r.error)throw r.error;
 invite=r.data;message='Der Code ist bereit. Öffne AbbyTraining auf dem zweiten Handy und melde dich mit dem zweiten Konto an.';
 await cloud().refreshGroup();await refresh();
}
async function joinInvite(form){
 const name=form.elements.displayName.value.trim(),token=form.elements.token.value.trim().toLowerCase();
 const r=await client().rpc('abby_accept_invite',{p_token:token,p_display_name:name});
 if(r.error)throw r.error;
 invite='';message='Erfolgreich verbunden! Beide Konten sehen nun denselben Kalender.';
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
 document.getElementById('abbyExerciseTracking').innerHTML='<strong>✓ Lokal erfasst · '+esc(new Date().toLocaleTimeString('de-DE'))+'</strong>';
}
area.addEventListener('submit',async e=>{
 const form=e.target;
 if(!['abbyMakeInvite','abbyJoinInvite','abbyDisplayName'].includes(form.id))return;
 e.preventDefault();
 if(pending)return;pending=true;
 try{
   if(form.id==='abbyMakeInvite')await createInvite(form);
   if(form.id==='abbyJoinInvite')await joinInvite(form);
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
detail.addEventListener('click',async e=>{
 const b=e.target.closest('#abbyLogExercise');if(!b)return;
 try{await record(b.dataset.id)}catch(err){message='Übung nicht gespeichert: '+(err.message||'Fehler');alert(message);render()}
});
window.abbyShared={render,onRender,onSessionChanged,refresh};
onSessionChanged();
})();
