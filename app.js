
"use strict";
const EXERCISES=[
{id:1,title:"Kopf nach oben laufen",level:"Leicht",equipment:"Ohne Hilfsmittel",goal:"Aktive, kontrollierte Schritte aus der Hinterhand.",dose:"5–10 ruhige Schritte, 2–3 Durchgänge",steps:["Neben dem Hund in ruhigem Schritttempo gehen.","Leckerli ein wenig vor und oberhalb der Nase führen.","Kopf sanft aufrichten lassen, ohne den Hals zu überstrecken.","Kurze Strecke gehen, dann loben und pausieren."],tip:"Der Kopf bleibt möglichst natürlich; kein extremes Hochziehen."},
{id:2,title:"Kopf nach oben stehen",level:"Leicht",equipment:"Ohne Hilfsmittel",goal:"Stabiler und möglichst symmetrischer Stand.",dose:"3 × 3–5 Sekunden",steps:["Hund gerade auf einer rutschfesten Matte stehen lassen.","Alle vier Pfoten bleiben vollständig auf dem Boden; Hinterbeine parallel.","Leckerli wenige Zentimeter oberhalb der Nase anbieten.","Drei bis fünf Sekunden ruhig stehen lassen und belohnen."],tip:"Wichtig: Bei dieser Übung bleiben ausdrücklich alle vier Pfoten auf dem Boden."},
{id:3,title:"Gewichtsverlagerung im Stand",level:"Leicht",equipment:"Ohne Hilfsmittel",goal:"Kleine, kontrollierte Lastwechsel.",dose:"3–5 kleine Verlagerungen je Seite",steps:["Hund gerade und entspannt hinstellen.","Leckerli nur wenige Zentimeter nach links oder rechts führen.","Gewicht sanft verlagern lassen, Pfoten bleiben möglichst am Platz.","Zur Mitte zurückkehren und Seite wechseln."],tip:"Kein starkes Verdrehen oder Überstrecken."},
{id:4,title:"Kopf nach oben – auf drei Beinen",level:"Mittel",equipment:"Ohne Hilfsmittel",goal:"Kurzzeitige Stabilität und Balance auf drei Beinen.",dose:"2 × 1–3 Sekunden je Seite",steps:["Ein Vorderbein ganz kurz sanft entlasten, niemals daran ziehen.","Mit Leckerli eine ruhige Kopfhaltung unterstützen.","Pfote absetzen, Pause machen und Seite wechseln."],tip:"Erst trainieren, wenn Übung 2 stabil und schmerzfrei gelingt."},
{id:5,title:"Sitz – Steh (kontrolliert)",level:"Mittel",equipment:"Ohne Hilfsmittel",goal:"Kraft der Hinterhand beim langsamen Aufstehen.",dose:"2–4 kontrollierte Wiederholungen",steps:["Hund auf rutschfestem Boden gerade sitzen lassen.","Mit Leckerli langsam zum Aufstehen motivieren.","Gerades, kontrolliertes Aufstehen ohne Wegkippen fördern.","Im Stand belohnen und kurz pausieren."],tip:"Bei Knie-, Hüft- und Rückenproblemen erst fachlich abklären."},
{id:6,title:"Rückwärts gehen",level:"Mittel",equipment:"Ohne Hilfsmittel",goal:"Hinterpfoten bewusst platzieren und koordinieren.",dose:"2–4 langsame Schritte, 2 Durchgänge",steps:["Vor dem Hund stehen und freie Fläche hinter ihm lassen.","Langsam mit dem Leckerli auf ihn zugehen, ohne zu drängen.","Zwei bis vier gerade Schritte rückwärts fördern.","Kurz stehen bleiben und entspannt vorwärts auflösen."],tip:"Wenn es unkoordiniert wird, reicht ein einzelner guter Schritt."},
{id:7,title:"Vorderpfoten erhöht",level:"Leicht–Mittel",equipment:"Feste Erhöhung",goal:"Ruhiger Stand mit leichter Belastungsverschiebung nach hinten.",dose:"2–3 × 3–5 Sekunden",steps:["Niedrige, breite, feste und rutschfeste Erhöhung bereitstellen.","Beide Vorderpfoten darauf stellen lassen.","Hinterpfoten bleiben parallel auf festem Boden.","Kurz ruhig stehen lassen und langsam absteigen."],tip:"Starte auf festem Untergrund, nicht sofort auf einem Wackelkissen."},
{id:8,title:"Cavaletti laufen",level:"Leicht–Mittel",equipment:"Niedrige Stange",goal:"Kontrolliertes Anheben und Überführen der Hinterbeine.",dose:"2–4 ruhige Überquerungen",steps:["Mit sehr niedriger Stange beginnen, eventuell deutlich unter 10 cm.","Den Hund gerade und langsam darüber laufen lassen, nicht springen.","Jedes Hinterbein soll einzeln über die Stange steigen, nicht darauf treten.","Optional hinter den Vorderbeinen kurz stoppen und weitergehen.","Optional: Wenn Abby sicher und ohne Springen über die Stange geht, setze sie beim nächsten Training ein kleines Stück höher."],tip:"Hinterpfoten nicht auf der Stange abstellen. Höhe nur bei sauberem Ablauf steigern."},
{id:9,title:"Vorderbeine auf Stabilitätskissen",level:"Mittel",equipment:"Stabilitätskissen",goal:"Balance bei leicht erhöhter Beanspruchung der Hinterhand.",dose:"2 × 2–4 Sekunden",steps:["Flaches, wenig nachgiebiges Kissen rutschfest fixieren.","Beide Vorderpfoten vorsichtig auf das Kissen führen.","Hinterpfoten bleiben gerade und parallel auf festem Boden.","Kurz halten, ruhig absteigen und belohnen."],tip:"Erst feste Erhöhung sicher beherrschen; bei Schwanken vereinfachen."},
{id:10,title:"Hinterbeine auf Stabilitätskissen",level:"Fortgeschritten",equipment:"Stabilitätskissen",goal:"Abby spürt besser, wo ihre Hinterpfoten stehen, und übt, das Gleichgewicht zu halten.",dose:"1–2 sehr kurze Haltephasen",steps:["Erst nach Freigabe durch Tierphysiotherapie ausprobieren.","Rutschfest gesichertes, flaches Kissen verwenden.","Beide Hinterpfoten vorsichtig auf dem Kissen platzieren.","Bei Unsicherheit sofort auf festen Boden zurückgehen."],tip:"Nicht Teil des normalen 6-Wochen-Kalenderplans für einen 12-jährigen Hund."},
{id:11,title:"Drehen um das Kissen",level:"Fortgeschritten",equipment:"Festes Kissen und Leckerlis",goal:"Abby setzt die Hinterpfoten seitwärts um das Kissen. Die Vorderpfoten bleiben oben.",dose:"1–2 kleine Schritte je Richtung",steps:["Lass Abby beide Vorderpfoten auf ein flaches, festes und rutschfestes Kissen stellen.","Halte ein Leckerli vor ihre Nase. Führe es langsam zur Seite, bis die Hinterpfoten einen kleinen Schritt im Uhrzeigersinn um das Kissen machen.","Belohne den Schritt. Beide Vorderpfoten bleiben auf dem Kissen und dürfen sich dort mitdrehen.","Mach eine Pause. Führe das Leckerli zur anderen Seite, sodass die Hinterpfoten gegen den Uhrzeigersinn um das Kissen gehen."],tip:"Lass die Pfoten frei. Steigt Abby ab oder rutscht sie, unterbrich die Übung. Ein kleiner Bogen reicht. Ein Wackelkissen erst nach fachlicher Freigabe verwenden."}
];
const WEEKS=[
[[1,2,3],[1,2,5],[2,3,6]],
[[1,2,3],[1,5,6],[2,3,7]],
[[1,2,5],[2,7,8],[1,3,6]],
[[1,2,5],[2,7,8],[3,6,9]],
[[1,2,5],[3,7,8],[2,6,9]],
[[1,3,5],[2,7,8],[1,6,9]]
];
const KEY="abby-training-local-v1";
function iso(d){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
function asDate(v){return new Date(v+"T12:00:00")}
function plus(v,n){const d=asDate(v);d.setDate(d.getDate()+n);return iso(d)}
function monday(v){const d=asDate(v);d.setDate(d.getDate()+(8-d.getDay())%7);return iso(d)}
function monthBy(v,n){const a=v.split("-").map(Number),d=new Date(a[0],a[1]-1+n,1,12);return iso(d).slice(0,7)}
function valid(v){return typeof v==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(v)&&!isNaN(asDate(v))&&iso(asDate(v))===v}
const dayFormat=new Intl.DateTimeFormat("de-DE",{weekday:"long",day:"numeric",month:"long"});
function fmt(v){return dayFormat.format(asDate(v))}
function esc(v){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
let TODAY=iso(new Date());
let saved={};try{saved=JSON.parse(localStorage.getItem(KEY)||"{}")||{}}catch(e){}
let state={page:0,start:valid(saved.start)?monday(saved.start):monday(TODAY),selected:valid(saved.selected)?saved.selected:monday(TODAY),done:saved.done&&typeof saved.done==="object"&&!Array.isArray(saved.done)?saved.done:{}};
state.month=state.selected.slice(0,7);
function save(imported=false){
 tipIndex=null;
 if(window.abbyCloud?.onLocalSave(imported))return;
 try{localStorage.setItem(KEY,JSON.stringify({start:state.start,selected:state.selected,schedule:state.schedule,done:state.done}))}catch{showNote("Gerätespeicher voll. Bitte Sicherung erstellen.")}
}
// Keep the original first six weeks, then rotate independently of month and DST.
function baseSession(date){
 const delta=(Date.parse(date)-Date.parse(state.start))/86400000;
 const slot=delta%7;
 if(delta<0||![0,2,4].includes(slot))return null;
 const w=Math.floor(delta/7), i=slot/2;
 const k=w*3+i;
 const ids=WEEKS[w]?.[i]||[1+k%3,[5,6,7,8][(k+w)%4],[8,7,9,5,6,4,7][k%7]];
 return {week:w+1,session:i+1,ids:[...new Set([...ids,2,3])].slice(0,3)};
}
const reasons=["Keine Zeit","Abby schlapp","Vergessen","Sonstiges"];
function cleanSchedule(raw){
 const result={},targets=new Set();
 for(const [date,edit] of Object.entries(raw||{})){
  if(!valid(date)||!baseSession(date)||!edit)continue;
  const {to,reason}=edit;
  if(to&&(!valid(to)||baseSession(to)||targets.has(to)||to<state.start))continue;
  if(reason&&!reasons.includes(reason))continue;
  if(to||reason)result[date]={...(to?{to}:{}),...(reason?{reason}:{})};
  if(to)targets.add(to);
 }
 return result;
}
state.schedule=cleanSchedule(saved.schedule);
function origin(date){
 return Object.keys(state.schedule).find(d=>state.schedule[d].to===date)||date;
}
function sessionFor(date){
 const src=origin(date), edit=state.schedule[src];
 if(edit?.reason||(edit?.to&&edit.to!==date))return null;
 return baseSession(src);
}
function changeLabel(date){
 const src=origin(date),edit=state.schedule[src];
 if(!edit)return "";
 if(edit.to&&src===date)return "Verschoben auf "+fmt(edit.to);
 if(edit.reason)return "Abgesagt · "+edit.reason;
 return "Verschoben vom "+fmt(src);
}
let exerciseId=1, returnDate=null;
let editing=null;
function available(date){
 return valid(date)&&date>=TODAY&&date>=state.start&&!state.done[date]&&!baseSession(date)&&origin(date)===date;
}
function openPlanner(action){
 const date=state.selected,src=origin(date);
 if(!sessionFor(date)||state.done[date])return;
 editing={action,date,src,month:(date<TODAY?TODAY:date).slice(0,7),context:planContext()};
 go(19);
}
function planContext(){
 return JSON.stringify([window.abbyCloud?.getUser()?.id,window.abbyCloud?.getOwner?.(),state.start,state.schedule]);
}
function drawPlanner(){
 const {action,month,date,target}=editing;
 const move=action==="move";
 let body='<p>'+esc(fmt(date))+'</p>';
 if(move){
  const first=month+"-01",offset=(asDate(first).getDay()+6)%7;
  body+='<div class="calendar-head"><strong>'+asDate(first).toLocaleDateString('de-DE',{month:'long',year:'numeric'})+'</strong><div class="month-controls"><button class="mini-icon-button" data-flip="-1" aria-label="Monat zurück" '+(month<=TODAY.slice(0,7)?'disabled':'')+'>‹</button><button class="mini-icon-button" data-flip="1" aria-label="Monat vor">›</button></div></div><div class="weekdays">'+['Mo','Di','Mi','Do','Fr','Sa','So'].map(s=>'<span>'+s+'</span>').join('')+'</div><div class="calendar-grid">';
  for(let i=0;i<offset;i++)body+='<span></span>';
  for(let d=first;d.startsWith(month);d=plus(d,1)){
   body+='<button class="cal-day '+(target===d?'selected':'')+'" data-pick="'+d+'" aria-label="'+fmt(d)+'" aria-pressed="'+(target===d)+'" '+(available(d)?'':'disabled')+'>'+asDate(d).getDate()+'</button>';
  }
  body+='</div><p>'+(target?'Neuer Termin · '+fmt(target):'Wähle einen freien Tag ab heute.')+'</p>';
  if(target&&[-1,1].some(n=>{const d=plus(target,n);return d!==date&&(sessionFor(d)||state.done[d])}))body+='<p class="warning">Direkt davor oder danach liegt ein Training. Plane möglichst einen Ruhetag dazwischen ein.</p>';
 }else{
  body+='<fieldset><legend>Warum fällt das Training aus?</legend>'+reasons.map((r,i)=>'<label><input type="radio" name="reason" value="'+i+'" '+(editing.reason===r?"checked":"")+'>'+r+'</label>').join('')+'</fieldset>';
 }
 return body+'<button class="primary-button" data-apply '+(target||editing.reason?'':'disabled')+'>'+(move?'Termin verschieben':'Training absagen')+'</button>';
}
function refreshPlanner(){
 document.getElementById("planner").innerHTML=drawPlanner();
}
document.addEventListener("change",e=>{
 if(e.target.name==="reason"){editing.reason=reasons[e.target.value];main.querySelector('[data-apply]').disabled=!editing.reason}
});
function applyPlan(){
 const {context,date,src,reason,target,action}=editing;
 if(context!==planContext()||state.selected!==date||state.done[date]||!sessionFor(date)){
  go(parentPage());showNote('Der Plan hat sich geändert. Bitte wähle den Termin erneut.');return;
 }
 if(action==="move"){
  if(!available(target))return;
  state.schedule[src]={to:target};
  selectDate(target);
 }else{
  if(!reasons.includes(reason))return;
  state.schedule[src]={...state.schedule[src],reason};
 }
 save();returnDate=state.selected;go(parentPage());
}
function planActions(date){
 const src=origin(date),edit=state.schedule[src],label=changeLabel(date);
 let html=label?'<p class="plan-note">'+esc(label)+'</p>':'';
 if(edit?.to&&date===src)return html+'<button class="secondary-button" data-unit="'+edit.to+'">Zum neuen Termin</button>';
 if(state.done[date])return html;
 if(edit?.reason)return html+'<button class="secondary-button" data-restore="reason">Absage zurücknehmen</button>';
 if(sessionFor(date)){
  html+='<div class="plan-actions"><button data-plan="move">Verschieben</button><button data-plan="cancel">Absagen</button></div>';
  if(edit?.to&&!state.done[src])html+='<button class="secondary-button" data-restore="move">Zurück auf den ursprünglichen Termin</button>';
 }
 return html;
}
function restorePlan(what){
 const src=origin(state.selected),edit=state.schedule[src];
 if(!edit||state.done[state.selected]||state.done[src])return;
 if(what==='reason'&&edit.to)state.schedule[src]={to:edit.to};
 else{delete state.schedule[src];selectDate(src)}
 save();render();
 if(state.page===10&&window.history)history.replaceState({...history.state,date:state.selected},'');
}
const motivation=[
 ["Ein guter Anfang","Schon eine kurze Einheit zählt. Welche Übung macht Abby heute besonders gern?"],
 ["Euer eigenes Ritual","Leg die Matte und ein paar Leckerlis bereit. Ein vertrauter Start macht das Loslegen leichter."],
 ["Kleine Erfolge entdecken","Was klappt heute mit weniger Hilfe? Auch ein kleiner Unterschied ist ein schöner Erfolg."],
 ["Zeit für eine Lieblingsübung","Lass Abby mit einer vertrauten Aufgabe anfangen und feiere mit ihr, was gut klappt."],
 ["Pausen gehören dazu","Heute ist wenig Energie da? Eine Pause ist auch eine gute Entscheidung."],
 ["Gemeinsam zurückblicken","Schau in die Historie. Welche Übung war am Anfang noch ungewohnt und ist inzwischen vertraut?"]
];
let tipIndex=null;
function encouragement(){
 const count=Object.values(state.done).filter(Boolean).length;
 const i=tipIndex??(Math.floor(count/3)%motivation.length);
 return '<section class="card encouragement" aria-label="Motivation"><small>'+(count===1?'1 Einheit geschafft':count?count+' Einheiten geschafft':'Euer Start')+' · Impuls '+(i+1)+' von '+motivation.length+'</small><h2>'+motivation[i][0]+'</h2><p>'+motivation[i][1]+'</p><button data-tip="'+((i+1)%motivation.length)+'">Nächster Impuls ›</button></section>';
}

function upcoming(){
 let d=TODAY<state.start?state.start:TODAY;
 while(!sessionFor(d)||state.done[d])d=plus(d,1);
 return d;
}
function focusPlan(){
 state.selected=sessionFor(TODAY)?TODAY:upcoming();
 state.month=state.selected.slice(0,7);
}
function refreshDay(){
 if(TODAY===iso(new Date()))return;
 TODAY=iso(new Date());if(![10,18,19].includes(state.page))focusPlan();if(!state.page)render();
}
let midnightTimer;
function watchDate(){
 clearTimeout(midnightTimer);
 if(document.hidden)return;
 refreshDay();
 const next=new Date();
 next.setHours(24,0,1,0);
 midnightTimer=setTimeout(watchDate,Math.max(1000,next.getTime()-Date.now()));
}
document.addEventListener("visibilitychange",watchDate);
window.addEventListener("pageshow",watchDate);
watchDate();

function exerciseList(){
 return pageHeading(2)+'<img class="banner" src="./assets/abby-uebungen.webp" alt="Abby läuft fröhlich über eine Blumenwiese">'+encouragement()+menu(1)+'<div class="card task-list">'+EXERCISES.map(e=>`<button class="task-row" data-exercise="${e.id}"><span class="task-num">${e.id}</span><span>${esc(e.title)}<small>${esc(e.level)} · ${esc(e.equipment)}</small></span><b aria-hidden="true">›</b></button>`).join("")+'</div>';
}
const main=document.getElementById("main");
function illustration(ex){return '<img class="exercise-drawing" src="./assets/uebung-'+String(ex.id).padStart(2,'0')+'.webp'+([2,11].includes(ex.id)?'?v=24':'')+'" alt="Abbys Trainingsbild zur Übung '+ex.id+': '+esc(ex.title)+'" loading="lazy">';}
function renderCalendar(){
 const next=upcoming();
 const part=state.month.split("-").map(Number),first=new Date(part[0],part[1]-1,1,12);
 const blanks=(first.getDay()+6)%7,dim=new Date(part[0],part[1],0).getDate();
 let grid="";
 for(let i=0;i<Math.ceil((blanks+dim)/7)*7;i++){
   const d=new Date(part[0],part[1]-1,1-blanks+i,12),date=iso(d),session=sessionFor(date);
   const cl="cal-day"+(d.getMonth()!==part[1]-1?" outside":"")+(session?" planned":"")+(state.done[date]?" done":"")+(date===state.selected?" selected":"")+(date===TODAY?" today":"");
   grid+='<button type="button" data-date="'+date+'" class="'+cl+'" aria-label="'+esc(fmt(date))+', '+(state.done[date]?"Training erledigt":changeLabel(date)||(session?"Training geplant":"Ruhetag"))+'" aria-pressed="'+(date===state.selected)+'"><span>'+d.getDate()+'</span><span class="indicator" aria-hidden="true">'+(state.done[date]?"✓":session?"•":changeLabel(date)?(state.schedule[date]?.to?"↗":"×"):" ")+'</span></button>';
 }
 return pageHeading(0)+
 '<button class="next-unit" data-unit="'+next+'"><img class="banner" src="./assets/abby-kalender.webp" alt="Abby auf einer sonnigen Wiese"><span><small>Nächste Einheit</small><strong>'+(next===TODAY?"Heute":next===plus(TODAY,1)?"Morgen":esc(fmt(next)))+'</strong></span><b aria-hidden="true">›</b></button>'+
 '<div class="card calendar-card"><div class="calendar-head"><strong>'+esc(new Intl.DateTimeFormat("de-DE",{month:"long",year:"numeric"}).format(first))+'</strong><div class="month-controls"><button data-today>Heute</button><button class="mini-icon-button" type="button" data-month="-1" aria-label="Monat zurück">‹</button><button class="mini-icon-button" type="button" data-month="1" aria-label="Monat vor">›</button></div></div><div class="weekdays"><span>Mo</span><span>Di</span><span>Mi</span><span>Do</span><span>Fr</span><span>Sa</span><span>So</span></div><div class="calendar-grid">'+grid+'</div><div class="calendar-legend"><span class="legend-chip"><i class="legend-dot"></i>Geplant</span><span class="legend-chip"><i class="legend-check">✓</i>Erledigt</span></div></div>'+
 dayCard(true)+'<button class="syncLine" data-go="7" id="syncLine">'+esc(window.abbyCloud?.status()||"Konto & Synchronisierung")+'</button>'+release();
}
function release(){return '<footer class="release">AbbyTraining · Version 24 · <time datetime="2026-12-29">29.12.2026</time></footer>';
}
function dayCard(showDate){
 let picked=sessionFor(state.selected);
 const recorded=state.done[state.selected]&&window.abbyCloud?.ids(state.selected)?.filter(n=>Number.isInteger(n)&&(n===12||EXERCISES[n-1]));
 if(recorded?.length)picked={...picked,ids:recorded};
 if(state.done[state.selected]&&!picked)picked={ids:[]};
 let card=!showDate?'':'<div class="day-head"><strong>'+esc(fmt(state.selected))+'</strong></div>';
 if(picked){
  card+='<h3>'+(state.done[state.selected]?"Training erledigt ✓":"Für diesen Tag geplant")+'</h3><div class="task-list">'+picked.ids.map(n=>n===12?'<div class="task-row">'+exerciseTitle(n)+'</div>':'<button class="task-row" type="button" data-exercise="'+n+'"><span class="task-num">'+n+'</span><span>'+esc(EXERCISES[n-1].title)+'</span><b aria-hidden="true">›</b></button>').join("")+'</div><button class="done-button '+(state.done[state.selected]?"is-done":"")+'" type="button" data-toggle="'+state.selected+'">'+(state.done[state.selected]?"✓ Erledigt · wieder öffnen":"✓ Training erledigt")+'</button>';
 }else if(!changeLabel(state.selected)){card+='<h3>Ruhetag</h3>';}
 card+=planActions(state.selected);
 card+=window.abbyCloud?.history(state.selected)||"";
 return '<div class="card day-card">'+card+'</div>';
}
function renderIntro(){
 return '<p class="eyebrow">Einleitung · Deine Vorbereitung</p><h1 class="page-title">Gut vorbereitet.<br>Sanft trainieren.</h1><p class="subline">Qualität und Freude sind bei einem zwölfjährigen Hund wichtiger als viele Wiederholungen.</p>'+
 '<div class="intro-banner"><div class="intro-copy"><strong>Fit bleiben.<br>Mit Freude.</strong><p>Sanftes Training mit unserem vierbeinigen Liebling.</p></div><img src="./assets/abby-portrait.webp" alt="Abby"></div>'+
 '<section class="card info-card"><h2>Das brauchst du</h2><ul class="checklist"><li>Kleine Leckerli</li><li>Rutschfeste Yogamatte</li><li>Niedrige stabile Erhöhung</li><li>Cavaletti-Stange (sehr niedrig beginnen)</li><li>Später optional ein flaches Balancekissen</li></ul></section>'+
 '<section class="card info-card"><h2>Ablauf je Training</h2><ul class="checklist"><li>5–10 Minuten entspannt aufwärmen</li><li>2–3 der angegebenen Übungen machen</li><li>Wenige saubere Wiederholungen und Pausen</li><li>Langsam auslaufen lassen</li><li>Mindestens einen Ruhetag zwischen Krafttagen</li></ul></section>'+
 '<div class="warning"><strong>Seniorhund-Sicherheit</strong>Bei Schmerzen, Lahmheit, Unsicherheit oder bekannten orthopädischen Erkrankungen bitte vor Beginn tierärztlich oder physiotherapeutisch abklären. Bei Wegknicken, Stolpern oder Erschöpfung sofort abbrechen.</div>'+
 '<button class="primary-button" type="button" data-go="2">Übungen entdecken →</button>';
}
function exerciseTitle(id){
 return id===12?"Vorderpfoten erhöht + im Kreis drehen (Archiv)":EXERCISES[id-1]?.title||"Übung "+id;
}
function renderExercise(n){
 const e=EXERCISES[n-1];
 return '<p class="eyebrow">Übung '+n+' von '+EXERCISES.length+'</p><h1 class="page-title">'+esc(e.title)+'</h1><div class="badge-row"><span class="chip '+(e.level==="Fortgeschritten"?"orange":"")+'">'+esc(e.level)+'</span><span class="chip blue">'+esc(e.equipment)+'</span></div>'+
 '<figure class="card ex-hero">'+illustration(e)+'<figcaption class="warning"><strong>Worauf du achten solltest</strong>'+esc(e.tip)+'</figcaption></figure>'+
 '<div class="goal-card"><span class="goal-label">Ziel der Übung</span>'+esc(e.goal)+'</div>'+
 '<div class="card info-card"><h2>Schritt für Schritt</h2><ol class="steps">'+e.steps.map((s,i)=>'<li class="step"><span class="step-num">'+(i+1)+'</span><p>'+esc(s)+'</p></li>').join("")+'</ol></div>'+
 '<div class="card how-many"><span class="emoji">⏱</span><div><strong>Wiederholung</strong><p>'+esc(e.dose)+'</p></div></div>'+
 '<div id="abbyExerciseTracking" class="card abby-exercise-tracking"></div>'+
 '<p class="exercise-footer">Die Angaben sind allgemeine Orientierungswerte und ersetzen keine individuelle physiotherapeutische Anleitung.</p>';
}
function downloadTraining(data,name){
 const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:"application/json"}));
 const a=document.createElement("a");
 a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function renderAccountTools(){
 const cloud=window.abbyCloud?.getUser()?
  `<p id="backupMessage" role="status">Cloud-Sicherungen werden geladen …</p>
  <button class="primary-button" id="saveCloud">Jetzt in der Cloud sichern</button>
  <div id="backupVersions"></div>`:menu(7,"Für Cloud-Sicherung anmelden");
 return `<section class="account-data-tools" aria-label="Verwaltung des Trainingsplans">
 <div class="card info-card account-backup-card"><h2>Cloud-Sicherung</h2>${cloud}</div>
 <div class="card info-card account-backup-card"><h2>Lokale Datei</h2><div class="backups">
 <button class="secondary-button" type="button" id="exportButton">Fortschritt sichern</button>
 <button class="secondary-button" type="button" id="importButton">Sicherung laden</button></div></div></section>`;
}
async function cloudBackup(action){
 const msg=main.querySelector("#backupMessage");
 if(!msg)return;
 const list=document.getElementById("backupVersions");
 const save=document.getElementById("saveCloud");
 const choice=document.getElementById("backupChoice");
 const download=document.getElementById("downloadCloud");
 const id=action==="downloadCloud"?choice?.value:null;
 const write=action==="saveCloud";
 save.disabled=true;
 if(download)download.disabled=true;
 if(choice)choice.disabled=true;
 msg.textContent=id?"Sicherung wird geladen …":write?"Trainingsdaten werden abgeglichen und gesichert …":"Cloud-Sicherungen werden geladen …";
 try{
   const data=await window.abbyCloud.backups(write,id);
   if(!msg.isConnected)return;
   if(id){
     downloadTraining(data,"abby-training-"+choice.selectedOptions[0].dataset.date+".json");
     msg.textContent="Download gestartet.";
     return;
   }
   const date=t=>new Date(t).toLocaleString("de-DE",{dateStyle:"medium",timeStyle:"medium"});
   msg.textContent=data.length?(write?"Aktueller Stand gesichert · ":"Letzte Sicherung · ")+date(data[0].saved_at):"Noch keine Cloud-Sicherung vorhanden.";
   list.innerHTML=data.length?`<label for="backupChoice">Gesicherter Stand</label>
    <select id="backupChoice">${data.map(item=>`<option value="${esc(item.id)}" data-date="${esc(item.saved_at.slice(0,19).replaceAll(':','-'))}">${esc(date(item.saved_at))}</option>`).join("")}</select>
    <button class="secondary-button" id="downloadCloud">Sicherung herunterladen</button>`:"";
 }catch(e){msg.textContent="Cloud-Sicherung · "+e.message}
 finally{save.disabled=false;if(download)download.disabled=false;if(choice)choice.disabled=false}
}
const pages=[
 ["Kalender"],["Vorbereitung & Sicherheit",2],["Übungen"],null,
 ["Historie"],["Einstellungen"],["Erinnerung",5],["Anmeldung & Cloud",5],
 ["Gemeinsamer Trainingsplan",5],["Datensicherung",5],["Training",0],
 ["Zugang wiederherstellen",7],["E-Mail und Passwort",7],["Konto erstellen",12],
 ["Passwort vergessen",12],["Passwort ändern",7],["Einladung einlösen",8],
 ["Face ID und Passkeys",7],["Übung",2],["Termin",0],["Profilbild",5]
];
const helpText={
 2:["Tippe auf eine Übung, um die Anleitung und die Wiederholungen zu öffnen. Mit dem Pfeil kommst du zur Liste zurück.","Mit „Nächster Impuls“ blätterst du durch die Anregungen für euer Training."],
 0:["5–10 Minuten Aufwärmen, danach 2–3 Übungen. Zwischen Krafttagen mindestens ein Ruhetag.","Wähle einen Tag im Kalender aus, um die Übungen zu sehen. Der Punkt steht für ein geplantes Training, das Häkchen für eine erledigte Einheit.","„Nächste Einheit“ öffnet den ersten noch offenen Trainingstag ab heute. Reguläre Trainingstage sind Montag, Mittwoch und Freitag. Unter der Einheit kannst du verschieben (↗) oder mit Grund absagen (×).","Markiere die ganze Einheit nach dem Training als erledigt. Einzelne Übungen kannst du in der Anleitung separat protokollieren."],
 4:["Hier siehst du abgeschlossene Einheiten und einzeln protokollierte Übungen. Tippe auf einen Trainingstag, um seine Übungen zu öffnen.","Bei einem gemeinsamen Plan siehst du auch, wer wann trainiert hat. Bei importierten Häkchen kann die Uhrzeit fehlen."],
 5:["Unter „Anmeldung“ kannst du dich per Passkey, E-Mail-Link oder Passwort anmelden. Ohne Anmeldung bleiben die Daten auf diesem Gerät.","Mit einem Konto synchronisiert AbbyTraining deine Einträge über Supabase. Unter „Gemeinsamer Trainingsplan“ kannst du eine zweite Person einladen oder einen Code einlösen."],
 6:["Erinnerungen folgen den offenen Trainingsterminen, auch nach einer Verschiebung. Alle Uhrzeiten beziehen sich auf Berlin.","Melde dich an und öffne die App auf dem iPhone vom Home-Bildschirm. Wähle bis zu zwei Zeiten, speichere sie und erlaube Mitteilungen.","Zum Abschalten entferne beide Häkchen und speichere erneut."],
 7:["Melde dich mit einem vorhandenen Passkey oder mit E-Mail und Passwort an. Für die erste Anmeldung oder die Wiederherstellung kannst du einen E-Mail-Link anfordern.","Ohne Anmeldung bleiben die Daten auf diesem Gerät. Mit Anmeldung wird dein Trainingsstand synchronisiert."],
 8:["Der Plan beginnt am gewählten Montag. Bei einem anderen Wochentag startet er am darauffolgenden Montag. Erledigte Tage bleiben gespeichert.","Für einen gemeinsamen Kalender verwendet jede Person ihr eigenes Konto. Eine Person erstellt die Trainingsgruppe und gibt den Einladungscode an die zweite weiter. Diese wählt „Ich habe bereits einen Einladungscode“.","Beide sehen die protokollierten Übungen mit Datum, Uhrzeit und Namen."],
 9:["Alle 15 Minuten sichert die Cloud geänderte Trainingspläne. Die letzten 30 unterschiedlichen Stände bleiben pro Plan verfügbar. Bei einem gemeinsamen Kalender können beide Personen sie abrufen.","Offline erfasste Änderungen werden nach dem nächsten erfolgreichen Abgleich berücksichtigt. Trainings aus der Zeit vor der Anmeldung kannst du unter Einstellungen → Mit Cloud verbunden in den Kalender übernehmen.","Wähle einen Stand aus, lade ihn herunter und öffne die Datei über „Sicherung laden“.","„Fortschritt sichern“ lädt eine JSON-Datei mit Startdatum, Kalenderhäkchen und verfügbaren Protokolldaten herunter. Bewahre sie für einen Gerätewechsel sicher auf.","„Sicherung laden“ ersetzt nach deiner Bestätigung Startdatum, Terminänderungen und Kalenderhäkchen. Personenprotokolle bleiben unverändert."],
 10:["5–10 Minuten Aufwärmen, danach 2–3 Übungen. Zwischen Krafttagen mindestens ein Ruhetag.","Markiere die Einheit nach dem Training als erledigt. Einzelne Übungen kannst du in der jeweiligen Anleitung zusätzlich protokollieren.","An einem Ruhetag ist ein entspannter Spaziergang ausreichend."],
 11:["Öffne den Anmeldelink in deiner E-Mail oder gib den zugesandten Code ein. Danach kannst du Face ID einrichten."],
 12:["Jede Person meldet sich mit ihrer eigenen E-Mail-Adresse und ihrem eigenen Passwort an."],
 13:["Verwende deine eigene E-Mail-Adresse und bestätige sie, wenn du dazu aufgefordert wirst."],
 14:["Über den Link in der E-Mail kannst du ein neues Passwort festlegen."],
 15:["Das neue Passwort gilt für dein angemeldetes Konto. Verwende mindestens zwölf Zeichen."],
 16:["Gib deinen Anzeigenamen und den Code der anderen Person ein. Der Code gilt 48 Stunden und kann nur einmal verwendet werden."],
 17:["Mit einem Passkey kannst du dich beispielsweise per Face ID anmelden. Hinterlege nach Möglichkeit einen zweiten Passkey. Die Anmeldung per E-Mail bleibt verfügbar."]
};
function identity(){
 const cloud=window.abbyCloud,user=cloud?.getUser();
 const member=cloud?.data()?.members?.find(m=>m.member_id===user?.id)||cloud?.getGroupInfo?.();
 const meta=user?.user_metadata||{};
 const name=user?[member?.display_name,meta.full_name,meta.name,meta.display_name].find(v=>typeof v==="string"&&v.trim())?.trim():"Gast";
 const label=name||user?.email?.split("@")[0]||"Profil";
 const parts=label.split(/[\s._-]+/).filter(Boolean);
 const initials=(parts.length>1?parts[0][0]+parts.at(-1)[0]:Array.from(label).slice(0,2).join("")).toLocaleUpperCase("de");
 return {name:name||"Nicht hinterlegt",user,initials:user?initials:"G"};
}
// Nur die neu erzeugte Miniatur wird auf diesem Gerät gespeichert.
function photoKey(){
 const id=window.abbyCloud?.getUser()?.id;
 return "abby:avatar:v1:"+(id||"guest");
}
function savedPhoto(){
 try{
  const data=localStorage.getItem(photoKey());
  return data&&data.length<160000&&/^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(data)?data:"";
 }catch{return ""}
}
function avatar(data=savedPhoto()){
 return data?'<img alt="" src="'+esc(data)+'">':esc(identity().initials);
}
function photoPage(){
 const existing=savedPhoto();
 return '<h1>Profilbild</h1><section class="card photo-editor">'+
 '<div class="photo-preview">'+avatar(existing)+'</div><h2>'+esc(identity().name)+'</h2>'+
 '<p>Das Bild bleibt auf diesem Gerät. Nur der runde Ausschnitt wird angezeigt. Gespeichert wird eine kleine quadratische Kopie ohne die ursprünglichen Fotodaten.</p>'+
 '<p>JPEG oder PNG bis 12 MB und 25 Megapixel.</p>'+
 '<button class="secondary-button" id="photoPick">'+(existing?'Anderes Bild wählen':'Bild auswählen')+'</button>'+
 '<button class="primary-button" id="photoSave" hidden>Profilbild speichern</button>'+
 '<button id="photoRemove" '+(existing?'':'hidden')+'>Profilbild entfernen</button>'+
 '<p role="status" id="photoStatus"></p></section>';
}
function imageSize(bytes){
 const v=new DataView(bytes);
 if(v.byteLength>=33&&v.getUint32(0)===0x89504e47&&v.getUint32(4)===0x0d0a1a0a&&v.getUint32(8)===13&&v.getUint32(12)===0x49484452)
  return [v.getUint32(16),v.getUint32(20),"image/png"];
 if(v.byteLength>=4&&v.getUint16(0)===0xffd8){
  let i=2;
  while(i+4<=v.byteLength&&v.getUint8(i++)===255){
   while(i<v.byteLength&&v.getUint8(i)===255)i++;
   if(i+3>v.byteLength)break;
   const marker=v.getUint8(i++),length=v.getUint16(i);
   if(length<2||i+length>v.byteLength||marker===218)break;
   if([192,193,194].includes(marker)&&length>=8)return [v.getUint16(i+5),v.getUint16(i+3),"image/jpeg"];
   i+=length;
  }
 }
 throw Error("Bitte wähle ein JPEG- oder PNG-Foto.");
}
async function thumbnail(file){
 if(!file.size||file.size>12*1024*1024)throw Error("Bitte wähle ein Foto bis 12 MB.");
 const [w,h,type]=imageSize(await file.arrayBuffer());
 if(!w||!h||w*h>25000000||Math.max(w,h)>10000)throw Error("Bitte wähle ein kleineres Foto (maximal 25 Megapixel).");
 const img=new Image(),url=URL.createObjectURL(file.slice(0,file.size,type));
 try{
  img.src=url;
  await img.decode();
  const canvas=document.createElement("canvas");
  canvas.width=canvas.height=192;
  const ctx=canvas.getContext("2d"),side=Math.min(img.naturalWidth,img.naturalHeight);
  ctx.fillStyle="#fff";ctx.fillRect(0,0,192,192);
  ctx.drawImage(img,(img.naturalWidth-side)/2,(img.naturalHeight-side)/2,side,side,0,0,192,192);
  return canvas.toDataURL("image/jpeg",.86);
 }finally{URL.revokeObjectURL(url)}
}
function setupPhoto(){
 const page=main.querySelector(".photo-editor"),key=photoKey();
 const pick=page.querySelector("#photoPick"),savePhoto=page.querySelector("#photoSave"),remove=page.querySelector("#photoRemove");
 const status=page.querySelector("#photoStatus"),preview=page.querySelector(".photo-preview");
 let draft="";
 const current=()=>page.isConnected&&key===photoKey();
 pick.onclick=()=>{
  const input=document.createElement("input");
  input.type="file";input.accept="image/jpeg,image/png";
  input.onchange=async()=>{
   if(!current()||!input.files[0])return;
   savePhoto.hidden=true;pick.disabled=remove.disabled=true;
   preview.innerHTML=avatar();status.textContent="Vorschau wird erstellt …";
   try{
    draft=await thumbnail(input.files[0]);
    if(!current())return;
    preview.innerHTML=avatar(draft);savePhoto.hidden=false;status.textContent="Vorschau · Noch nicht gespeichert";
   }catch(e){status.textContent=e.name==="Error"?e.message:"Das Foto konnte nicht geöffnet werden."}
   finally{pick.disabled=remove.disabled=false}
  };
  input.click();
 };
 function commit(data){
  if(!current())return;
  try{
   if(data)localStorage.setItem(key,data);else localStorage.removeItem(key);
   preview.innerHTML=avatar();savePhoto.hidden=true;remove.hidden=!data;
   pick.textContent=data?"Anderes Bild wählen":"Bild auswählen";
   status.textContent=data?"Profilbild gespeichert.":"Profilbild entfernt.";
  }catch{status.textContent="Gerätespeicher nicht verfügbar. Dein Bild blieb unverändert."}
 }
 savePhoto.onclick=()=>{if(draft)commit(draft)};
 remove.onclick=async()=>{if(await askInline("Profilbild von diesem Gerät entfernen?"))commit("")};
}

function profileButton(){
 return '<button class="profile-button" aria-label="Mein Profil" aria-haspopup="dialog" data-profile><span>'+avatar()+'</span></button>';
}
function profileContent(){
 const {name,user}=identity(), cloud=window.abbyCloud;
 const lookup=cloud?.personalDays?.();
 const rows=Object.keys(state.done).filter(d=>valid(d)&&state.done[d]).map(date=>{
  const row=lookup?.(date);
  if(user&&(!row||row.actor_id!==user.id||row.imported))return null;
  const stamp=Date.parse(row?.performed_at);
  return {date,stamp:Number.isFinite(stamp)?stamp:asDate(date).getTime(),time:Number.isFinite(stamp)};
 }).filter(Boolean).sort((a,b)=>b.stamp-a.stamp);
 const when=r=>r.time?new Date(r.stamp).toLocaleString('de-DE',{dateStyle:'medium',timeStyle:'short'}):asDate(r.date).toLocaleDateString('de-DE',{dateStyle:'medium'});
 const field=(k,v)=>'<div><dt>'+k+'</dt><dd>'+esc(v)+'</dd></div>';
 return '<button class="profile-edit" data-go="20"><span class="photo-preview">'+avatar()+'</span>Profilbild bearbeiten</button><dl class="profile-data">'+field("Name",name)+field("E-Mail",user?.email||"Nicht angemeldet")+
 field("Letztes Training",rows.length?when(rows[0]):"Noch kein Training")+
 field("Durchgeführte Trainings",rows.length)+'</dl>'+
 (rows.length?'<details><summary>Trainingstage anzeigen</summary><ul>'+rows.map(r=>'<li>'+esc(when(r))+'</li>').join("")+'</ul></details>':'')+
 '<p class="profile-note">'+(user?"Gezählt werden deine abgeschlossenen Einheiten im aktuellen Plan. Einzelübungen und Importe ohne Zuordnung zählen nicht mit.":"Hier siehst du die abgeschlossenen Einheiten auf diesem Gerät. Über Einstellungen kannst du dich anmelden.")+'</p>';
}
function refreshProfile(){
 document.querySelectorAll('.profile-button span').forEach(el=>el.innerHTML=avatar());
 if(infoDialog.open&&infoDialog.dataset.profile){
  const area=document.getElementById('infoText'),expanded=area.querySelector('details')?.open;
  area.innerHTML=profileContent();
  if(expanded&&area.querySelector('details'))area.querySelector('details').open=true;
 }
}
function showNote(message){
 delete infoDialog.dataset.profile;
 document.getElementById('infoTitle').textContent="Hinweis";
 document.getElementById('infoText').textContent=message;
 infoDialog.showModal();
}
function openProfile(){
 infoDialog.dataset.profile="1";
 document.getElementById('infoTitle').textContent="Mein Profil";
 document.getElementById('infoText').innerHTML=profileContent();
 infoDialog.showModal();
 infoDialog.scrollTop=0;
}
let cancelQuestion;
function askInline(message){
 cancelQuestion?.();
 const box=document.createElement('section');
 box.className='card question';
 box.innerHTML='<p></p><div class="plan-actions"><button>Abbrechen</button><button>Bestätigen</button></div>';
 box.querySelector('p').textContent=message;
 main.prepend(box);
 box.scrollIntoView({block:'nearest'});
 box.querySelector('button').focus({preventScroll:true});
 return new Promise(resolve=>{
  function finish(result){box.remove();cancelQuestion=null;resolve(result)}
  cancelQuestion=()=>finish(false);
  box.querySelector('button').onclick=cancelQuestion;
  box.querySelector('button:last-child').onclick=()=>finish(true);
 });
}

function pageHeading(p,title=pages[p][0]){
 return `<div class="title-row"><h1 class="page-title">${esc(title)}</h1><button type="button" class="info" data-info="${p}" aria-label="Info zu ${esc(title)}" aria-haspopup="dialog"></button>${tabs.includes(p)?profileButton():""}</div>`;
}
const infoDialog=document.getElementById("infoDialog");
function openInfo(p){
 if(p===18){
  delete infoDialog.dataset.profile;
  document.getElementById("infoTitle").textContent="Übung protokollieren";
  document.getElementById("infoText").innerHTML="<p>Bestätige die Übung, sobald ihr sie gemacht habt. Die App speichert Datum, Uhrzeit und Person und gleicht den Eintrag mit Supabase ab. Im gemeinsamen Plan seht ihr beide, wer wann trainiert hat.</p><p>Eine einzelne Übung zählt nicht als abgeschlossene Trainingseinheit.</p>";
  infoDialog.showModal();infoDialog.scrollTop=0;return;
 }
 delete infoDialog.dataset.profile;
 document.getElementById("infoTitle").textContent=pages[p][0];
 document.getElementById("infoText").innerHTML=helpText[p].map(t=>'<p>'+esc(t)+'</p>').join("");
 infoDialog.showModal();
 infoDialog.scrollTop=0;
}
const tabs=[0,2,4,5];
function menu(id,title=pages[id][0],subtitle=""){
 return `<button type="button" class="menu-row" data-go="${id}"><span>${esc(title)}${subtitle?'<small>'+esc(subtitle)+'</small>':''}</span><b aria-hidden="true">›</b></button>`;
}
function content(p){
 const signed=!!window.abbyCloud?.getUser();
 const heading=helpText[p]?pageHeading(p):"";
 switch(p){
 case 0:return renderCalendar();
 case 1:return renderIntro();
 case 2:return exerciseList();
 case 4:return heading+'<section id="historyList" class="card info-card"></section>';
 case 5:return heading+'<div class="card menu"><button class="menu-row" data-profile aria-haspopup="dialog">Mein Profil<b aria-hidden="true">›</b></button>'+menu(20)+menu(7,signed?"Mit Cloud verbunden":"Anmeldung")+menu(6)+menu(8)+menu(9)+'</div>'+release();
 case 6:return heading+(window.reminderForm?.()||"");
 case 8:return heading+(!signed?menu(7,"Zum Teilen anmelden"):"")+
   '<div class="card start-card"><label for="startDate">Startdatum des Trainings</label><input id="startDate" type="date" value="'+state.start+'"></div>';
 case 9:return heading+renderAccountTools();
 case 20:return photoPage();
 case 18:return '<article class="exercise-page">'+renderExercise(exerciseId)+'</article>';
 case 19:return '<h1>Training '+(editing.action==="move"?"verschieben":"absagen")+'</h1><section id="planner" class="card">'+drawPlanner()+'</section>';
 case 10:return '<p class="eyebrow">Trainingseinheit</p>'+pageHeading(10,fmt(state.selected))+dayCard(false);
 default:return heading;
 }
}
function go(n,push=true){
 if(!pages[n])return;
 if(push&&window.history&&n!==state.page){
   if(parentPage()===n&&history.state?.from===n){history.back();return}
   history.replaceState({...history.state,scroll:window.scrollY},"");
   history.pushState({page:n,date:state.selected,from:state.page,exercise:exerciseId,
     edit:n===19?{action:editing.action,date:editing.date}:null,tab:tabs.includes(n)?n:history.state?.tab??0},"");
 }
 state.page=n;
 render();
 if([0,4,10].includes(n))window.abbyCloud?.checkView();
 window.scrollTo({top:0,behavior:"instant"});
 main.focus?.({preventScroll:true});
}
if(window.history){
 history.scrollRestoration="manual";
 history.replaceState({page:0,tab:0},"");
 window.addEventListener("popstate",e=>{

   if(infoDialog.open)infoDialog.close();
   const entry=e.state||{};
   if(entry.page===18)exerciseId=entry.exercise;
   if(entry.page===19){
    const date=entry.edit?.date;
    if(!valid(date)||state.done[date]||!sessionFor(date)){
     history.back();return;
    }
    editing={...entry.edit,src:origin(date),month:(date<TODAY?TODAY:date).slice(0,7),context:planContext()};
    selectDate(date);
   }
   if(returnDate){
    selectDate(returnDate);
    history.replaceState({...entry,date:returnDate},"");returnDate=null;
   }else if(entry.page===10&&valid(entry.date))selectDate(entry.date);
   go(entry.page||0,false);
   if(entry.scroll)window.scrollTo({top:entry.scroll,behavior:"instant"});
 });
}
function parentPage(){
 const from=window.history?.state?.from;
 if([18,19,20].includes(state.page)&&from!==undefined)return from;
 if((state.page===10&&from===4)||(state.page===7&&[0,8,9].includes(from)))return from;
 return pages[state.page][1];
}
function step(dir){
 const parent=parentPage();
 if(parent!==undefined){if(dir<0)go(parent);return}
 const target=tabs[tabs.indexOf(state.page)+dir];
 if(target!==undefined)go(target);
}
function selectDate(d){state.selected=d;state.month=d.slice(0,7)}
function subnav(title,attrs){
 return `<div class="subnav"><button type="button" class="back-link" ${attrs} aria-label="Zurück zu ${esc(title)}"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button><strong>${esc(title)}</strong></div>`;
}
function render(){
 cancelQuestion?.();
 const p=state.page,parent=parentPage(),panel=document.getElementById("cloudPanel");
 if(panel.parentNode===main)main.before(panel);
 const back=parent===undefined?"":subnav(pages[parent][0],'data-go="'+parent+'"');
 main.innerHTML=back+content(p);
 panel.hidden=![7,8,11,12,13,14,15,16,17].includes(p)||([8,16].includes(p)&&!window.abbyCloud?.getUser());
 if(!panel.hidden){main.appendChild(panel);window.abbyCloud?.show()}
 if(p===4)window.abbyShared?.render();
 if(p===9)cloudBackup();
 if(p===20)setupPhoto();
 if(p===18)window.abbyShared?.onRender();
 let tab=[18,19,20].includes(p)?(window.history?.state?.tab??parent):p===10&&parent===4?4:p;
 while(pages[tab][1]!==undefined)tab=pages[tab][1];
 ["navHome","navExercises","navHistory","navSettings"].forEach((id,i)=>document.getElementById(id).setAttribute("aria-current",tab===tabs[i]?"page":"false"));
}
document.getElementById("navHome").addEventListener("click",()=>go(0));

document.addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b)return;
 if(b.dataset.plan){openPlanner(b.dataset.plan);return}
 if(b.dataset.flip){editing.month=monthBy(editing.month,+b.dataset.flip);editing.target=null;refreshPlanner();return}
 if(b.dataset.pick){editing.target=b.dataset.pick;refreshPlanner();main.querySelector('[data-apply]').focus();return}
 if(b.dataset.apply!==undefined){applyPlan();return}
 if(b.dataset.restore){restorePlan(b.dataset.restore);return}
 if(b.dataset.tip!==undefined){tipIndex=+b.dataset.tip;b.closest('.encouragement').outerHTML=encouragement();main.querySelector('[data-tip]').focus({preventScroll:true});return}
 if(b.dataset.info!==undefined){openInfo(+b.dataset.info);return}
 if(b.dataset.profile!==undefined){openProfile();return}
 if(b.dataset.go){if(infoDialog.open)infoDialog.close();go(+b.dataset.go);return}
 if(b.dataset.exercise){exerciseId=+b.dataset.exercise;go(18);return}
 if(b.hasAttribute("data-today")||b.dataset.month||b.dataset.date){
   if(b.dataset.month)state.month=monthBy(state.month,+b.dataset.month);
   else selectDate(b.dataset.date||TODAY);
   render();
   const target=b.dataset.month?'[data-month="'+b.dataset.month+'"]':'.cal-day.selected';
   main.querySelector(target)?.focus({preventScroll:true});
   return;
 }
 if(b.dataset.unit||b.dataset.day){selectDate(b.dataset.unit||b.dataset.day);go(10);return}

 if(b.dataset.toggle){const v=b.dataset.toggle;if(!sessionFor(v)&&!state.done[v])return;if(v>TODAY){showNote("Diese Einheit liegt noch in der Zukunft.");return}state.done[v]=!state.done[v];save();render();return}
 if(["saveCloud","downloadCloud"].includes(b.id)){cloudBackup(b.id);return}
 if(b.id==="exportButton"){
   const data=window.abbyCloud?.data();
   downloadTraining({version:1,history:data?.events||[],records:data?.days||{},start:state.start,selected:state.selected,schedule:state.schedule,done:state.done},"abby-training-fortschritt.json");
   return;
 }
 if(b.id==="importButton"){importInput.click();return}
});
document.addEventListener("change",async e=>{
 if(e.target.id!=="startDate")return;
 if(valid(e.target.value)){
   const newStart=monday(e.target.value);
   if(newStart!==state.start){
     if((Object.keys(state.schedule).length||Object.values(state.done).some(Boolean))&&!await askInline("Das neue Startdatum ändert die Übungsauswahl und entfernt Terminänderungen vor dem neuen Start. Fortfahren?")){
       e.target.value=state.start;return;
     }
     state.start=newStart;state.schedule=cleanSchedule(state.schedule);state.selected=state.start;state.month=state.start.slice(0,7);save();
   }
 }
 render();
});
const importInput=document.createElement("input");
importInput.type="file";importInput.accept="application/json,.json";
importInput.addEventListener("change",async e=>{
 const f=e.target.files[0];if(!f)return;
 try{
  if(f.size>5000000)throw Error("too large");
  const p=JSON.parse(await f.text());
  if(p.version!==1||!valid(p.start)||!p.done||typeof p.done!=="object"||Array.isArray(p.done))throw Error("format");
  if(!await askInline("Startdatum, Terminänderungen und Kalenderhäkchen ersetzen? Personenprotokolle bleiben unverändert."))return;
  state.start=monday(p.start);state.schedule=cleanSchedule(p.schedule);state.selected=valid(p.selected)?p.selected:state.start;state.month=state.selected.slice(0,7);state.done=Object.fromEntries(Object.entries(p.done).filter(([d,v])=>valid(d)&&v===true));save(true);render();showNote("Sicherung eingelesen");
 }catch(err){showNote("Die Sicherung konnte nicht gelesen werden.")}finally{e.target.value=""}
});
let touch=null;
main.addEventListener("touchstart",e=>{if(e.touches.length!==1){touch=null;return}touch={x:e.touches[0].clientX,y:e.touches[0].clientY}},{passive:true});
main.addEventListener("touchend",e=>{if(!touch||e.changedTouches.length!==1)return;const dx=e.changedTouches[0].clientX-touch.x,dy=e.changedTouches[0].clientY-touch.y;touch=null;if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.5)step(dx<0?1:-1)},{passive:true});
document.addEventListener("keydown",e=>{if(infoDialog.open||["INPUT","TEXTAREA"].includes(document.activeElement?.tagName))return;if(e.target.closest("select,.cal-day"))return;if(e.key==="ArrowRight")step(1);if(e.key==="ArrowLeft")step(-1)});
focusPlan();


render();
if("serviceWorker" in navigator && location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
