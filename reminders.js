(()=>{
const key=()=> 'abby-reminders:'+window.abbyCloud?.getUser()?.id;
const saved=()=>JSON.parse(localStorage.getItem(key())||'{}');
window.reminderForm=()=>{
 const pref=saved();
 return `<section class="card info-card remind"><h2>Trainingserinnerungen</h2>
 <p>Montag, Mittwoch und Freitag, solange das Training offen ist. Uhrzeiten gelten für Berlin. Auf dem iPhone die App vom Home-Bildschirm öffnen.</p>
 <form id="reminderForm">${['18:00','18:55'].map((time,i)=>`<label><input type="checkbox" name="active${i}" ${pref.times?.[i]?'checked':''}>Zeit ${i+1}<input type="time" required name="time${i}" value="${esc(pref.times?.[i]||time)}"></label>`).join('')}
 <button class="primary-button">Auf diesem Gerät speichern</button>
 <p role="status">${pref.endpoint?'Auf diesem Gerät eingerichtet. Zum Abschalten beide Häkchen entfernen und speichern.':'Für Push bitte anmelden und gewünschte Zeiten auswählen.'}</p></form></section>`;
};
window.disableAbbyPush=async()=>{
 const p=saved();
 if(!p.endpoint)return;
 const r=await abbyCloud.getClient().from('abby_reminders').delete().eq('endpoint',p.endpoint);
 if(r.error)throw r.error;
 localStorage.removeItem(key());
};
document.addEventListener('submit',async e=>{
 const f=e.target;if(f.id!=='reminderForm')return;e.preventDefault();
 const status=f.querySelector('p'),btn=f.querySelector('button');
 btn.disabled=true;
 try{
   const user=abbyCloud.getUser(),client=abbyCloud.getClient();
   if(!user||!abbyCloud.data())throw Error('Bitte anmelden und zuerst synchronisieren.');
   const times=[0,1].map(i=>f.elements['active'+i].checked?f.elements['time'+i].value:null);
   const active=[...new Set(times.filter(Boolean))];
   if(!active.length){await window.disableAbbyPush();status.textContent='Erinnerungen aus.';return}
   if(!('PushManager' in window)||!('Notification' in window)||!navigator.serviceWorker)throw Error('Push ist hier nicht verfügbar. Auf dem iPhone bitte zuerst zum Home-Bildschirm hinzufügen.');
   if(await Notification.requestPermission()!=='granted')throw Error('Bitte Mitteilungen für AbbyTraining erlauben.');
   const r=await client.from('abby_push_config').select('public_key').single();
   if(r.error||!r.data.public_key)throw Error('Push-Dienst noch nicht bereit.');
   const reg=await navigator.serviceWorker.ready;
   const sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:r.data.public_key});
   const endpoint=sub.endpoint;
   if(!['https://web.push.apple.com','https://fcm.googleapis.com','https://updates.push.services.mozilla.com'].includes(new URL(endpoint).origin))throw Error('Push-Anbieter nicht unterstützt.');
   const result=await client.from('abby_reminders').upsert({endpoint,user_id:user.id,times:active},{onConflict:'endpoint'});
   if(result.error)throw result.error;
   localStorage.setItem(key(),JSON.stringify({endpoint,times}));
   status.textContent='Aktiv · '+active.join(' und ')+' Uhr';
 }catch(err){status.textContent=err.message}finally{btn.disabled=false}
});
})();
