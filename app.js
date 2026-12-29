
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
 TODAY=iso(new Date());
 galleries=dailyGalleries(TODAY);
 document.querySelectorAll("button[data-banner]").forEach(b=>{
  b.innerHTML=bannerImage(galleries[Number(b.dataset.banner)].current);
 });
 if(![10,18,19].includes(state.page))focusPlan();if(!state.page)render();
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

const bannerImages=[
 ["kalender","Abby auf einer sonnigen Wiese"],
 ["uebungen","Abby läuft über eine Blumenwiese"],
 ["motiv-1","Abby ruht am Bergsee"],
 ["motiv-2","Abby läuft durch den Birkenwald"],
 ["motiv-3","Abby schnuppert an einer rosa Blüte"],
 ["motiv-4","Abby trägt ein Stöckchen am Strand"],
 ["motiv-5","Abby beobachtet einen Schmetterling"],
 ["motiv-6","Abby läuft durch einen herbstlichen Apfelgarten"],
 ["motiv-7","Abby im verschneiten Winterwald"],
 ["motiv-8","Abby auf einer Picknickdecke im Abendlicht"],
 ["motiv-9","Abby sitzt vor einem Bergsee mit Wasserfall"],
 ["motiv-10","Abby ruht auf der Rückbank im Auto"],
 ["motiv-11","Abby schläft im Sand vor den Dünen"],
 ["motiv-12","Abby am Meer bei Sonnenuntergang"],
 ["motiv-13","Abby genießt mit geschlossenen Augen die Sonne am Strand"],
 ["motiv-14","Abby sitzt mit grünem Geschirr im Auto"],
 ["motiv-15","Abby kuschelt sich in eine weiße Bettdecke"],
 ["motiv-16","Abby liegt zwischen violetten Wiesenblumen"],
 ["motiv-17","Abby steht im flachen Fluss"],
 ["motiv-18","Abby feiert mit Partyhut und bunten Luftballons"],
 ["motiv-19","Abby liegt mit gelbem Halstuch im trockenen Gras"]
];
const bannerDayKey="abby.bannerDay.v1";
let bannerDayFallback;
function dailyGalleries(day){
 const ids=bannerImages.map((_,i)=>i);
 const count=ids.length,offset=Math.floor(count/2);
 let saved=bannerDayFallback;
 try{saved=JSON.parse(localStorage.getItem(bannerDayKey))||bannerDayFallback}catch{}
 const valid=Array.isArray(saved?.order)&&saved.order.length===count&&ids.every(i=>saved.order.includes(i))&&Number.isInteger(saved.pos)&&saved.pos>=0&&saved.pos<count;
 let order=valid?saved.order:ids.slice();
 let pos=valid?saved.pos:count;
 if(!valid||saved.day!==day){
  const previous=valid?[order[pos],order[(pos+offset)%count]]:[];
  if(++pos>=count){
   pos=0;
   for(let i=count-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [order[i],order[j]]=[order[j],order[i]];
   }
   for(const i of [0,offset]){
    if(previous.includes(order[i])){
     const j=order.findIndex((v,k)=>k!==0&&k!==offset&&!previous.includes(v));
     [order[i],order[j]]=[order[j],order[i]];
    }
   }
  }
  bannerDayFallback={day,pos,order};
  try{localStorage.setItem(bannerDayKey,JSON.stringify(bannerDayFallback))}catch{}
 }
 return [order[pos],order[(pos+offset)%count]].map(current=>({current,remaining:ids.filter(i=>i!==current)}));
}
let galleries=dailyGalleries(TODAY);
watchDate();
function nextBanner(gallery){
 const {remaining,current}=gallery;
 if(!remaining.length){
  remaining.push(...bannerImages.map((_,i)=>i).filter(i=>i!==current));
  const next=remaining.splice(Math.floor(Math.random()*remaining.length),1)[0];
  remaining.push(current);
  return gallery.current=next;
 }
 return gallery.current=remaining.splice(Math.floor(Math.random()*remaining.length),1)[0];
}
function bannerImage(index){
 const [file,alt]=bannerImages[index];
 return `<img class="banner" width="876" height="438" src="./assets/abby-${file}.webp" alt="${alt}">`;
}
function bannerButton(id){
 return `<button type="button" class="banner-button" data-banner="${id}" title="Nächstes Bild" aria-label="Nächstes Bild von Abby">${bannerImage(galleries[id].current)}</button>`;
}
function exerciseList(){
 return pageHeading(2)+bannerButton(1)+encouragement()+menu(1)+'<div class="card task-list">'+EXERCISES.map(e=>`<button class="task-row" data-exercise="${e.id}"><span class="task-num">${e.id}</span><span>${esc(e.title)}<small>${esc(e.level)} · ${esc(e.equipment)}</small></span><b aria-hidden="true">›</b></button>`).join("")+'</div>';
}
const main=document.getElementById("main");
// Reserve the full image area before Safari decodes the exercise card.
const artworkSizes=[
 [864,1080],[760,855],[483,543],[483,543],[482,543],[864,1080],
 [482,543],[483,543],[483,543],[482,543],[760,855]
];
function illustration(ex){
 const [width,height]=artworkSizes[ex.id-1];
 const file=String(ex.id).padStart(2,"0");
 const version=[2,11].includes(ex.id)?"?v=24":"";
 return `<img class="exercise-drawing" width="${width}" height="${height}" loading="eager" src="./assets/uebung-${file}.webp${version}" alt="Abbys Trainingsbild zur Übung ${ex.id}: ${esc(ex.title)}">`;
}
// Visible card bounds in source pixels: left, top, right, bottom, frame.
const artworkBounds=[
 [22,14,21,19,'#cff6d8'],[51,20,12,21,'#c1e2fa'],
 [17,14,12,14,'#f9dfab'],[17,1,1,20,'#dfd2f6'],
 [28,4,0,19,'#f8cfd8'],[12,12,11,11,'#ffecab'],
 [10,15,9,7,'#f5dfb6'],[3,15,14,7,'#bee9f8'],
 [17,8,3,30,'#ffdbc5'],[9,8,11,30,'#c6e7fa'],
 [5,10,20,33,'#eadcfc']
];
function artwork(ex){
 const [w,h]=artworkSizes[ex.id-1];
 const [left,top,right,bottom,frame]=artworkBounds[ex.id-1];
 const width=w-left-right,height=h-top-bottom;
 const style=`aspect-ratio:${width}/${height};--ratio:${100*height/width}%;--frame:${frame};--w:${100*w/width}%;--x:${-100*left/width}%;--y:${-100*top/height}%`;
 return `<div class="artwork" style="${style}">${illustration(ex)}</div>`;
}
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
 '<div class="next-unit">'+bannerButton(0)+'<button class="next-date" data-unit="'+next+'"><span><small>Nächste Einheit</small><strong>'+(next===TODAY?"Heute":next===plus(TODAY,1)?"Morgen":esc(fmt(next)))+'</strong></span><b aria-hidden="true">›</b></button></div>'+
 '<div class="card calendar-card"><div class="calendar-head"><strong>'+esc(new Intl.DateTimeFormat("de-DE",{month:"long",year:"numeric"}).format(first))+'</strong><div class="month-controls"><button data-today>Heute</button><button class="mini-icon-button" type="button" data-month="-1" aria-label="Monat zurück">‹</button><button class="mini-icon-button" type="button" data-month="1" aria-label="Monat vor">›</button></div></div><div class="weekdays"><span>Mo</span><span>Di</span><span>Mi</span><span>Do</span><span>Fr</span><span>Sa</span><span>So</span></div><div class="calendar-grid">'+grid+'</div><div class="calendar-legend"><span class="legend-chip"><i class="legend-dot"></i>Geplant</span><span class="legend-chip"><i class="legend-check">✓</i>Erledigt</span></div></div>'+
 dayCard(true)+'<button class="syncLine" data-go="7" id="syncLine">'+esc(window.abbyCloud?.status()||"Konto & Synchronisierung")+'</button>'+release();
}
function release(){return '<footer class="release">AbbyTraining · Version 32 · <time datetime="2026-12-29">29.12.2026</time></footer>';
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
 return '<h1 class="page-title">Deine Vorbereitung</h1><p class="prep-subtitle">Gut vorbereitet. Sanft trainieren.</p>'+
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
 '<figure class="card ex-hero">'+artwork(e)+'<figcaption class="warning"><strong>Worauf du achten solltest</strong>'+esc(e.tip)+'</figcaption></figure>'+
 '<div class="goal-card"><span class="goal-label">Ziel der Übung</span>'+esc(e.goal)+'</div>'+
 '<div class="card info-card"><h2>Schritt für Schritt</h2><ol class="steps">'+e.steps.map((s,i)=>'<li class="step"><span class="step-num">'+(i+1)+'</span><p>'+esc(s)+'</p></li>').join("")+'</ol></div>'+
 '<div class="card how-many"><span class="emoji">⏱</span><div><strong>Wiederholung</strong><p>'+esc(e.dose)+'</p></div></div>'+
 '<div id="abbyExerciseTracking" class="card abby-exercise-tracking"></div>';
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
 ["Kalender"],["Deine Vorbereitung",2],["Übungen"],null,
 ["Historie"],["Einstellungen"],["Trainingserinnerungen",5],["Anmeldung & Cloud",21],
 ["Gemeinsame Bearbeitung",21],["Datensicherung",5],["Training",0],
 ["Zugang wiederherstellen",7],["E-Mail oder Profil-ID",7],["Konto erstellen",12],
 ["Passwort vergessen",12],["Passwort ändern",7],["Einladung einlösen",8],
 ["Face ID und Passkeys",7],["Übung",2],["Termin",0],["Mein Profil",5],["Anmeldung & Trainingsdaten",5],["Push-Einstellungen",5]
];
const helpText={
 2:["Tippe auf eine Übung, um die Anleitung und die Wiederholungen zu öffnen. Mit dem Pfeil kommst du zur Liste zurück.","Mit „Nächster Impuls“ blätterst du durch die Anregungen für euer Training."],
 0:["5–10 Minuten Aufwärmen, danach 2–3 Übungen. Zwischen Krafttagen mindestens ein Ruhetag.","Wähle einen Tag im Kalender aus, um die Übungen zu sehen. Der Punkt steht für ein geplantes Training, das Häkchen für eine erledigte Einheit.","„Nächste Einheit“ öffnet den ersten noch offenen Trainingstag ab heute. Reguläre Trainingstage sind Montag, Mittwoch und Freitag. Unter der Einheit kannst du verschieben (↗) oder mit Grund absagen (×).","Markiere die ganze Einheit nach dem Training als erledigt. Einzelne Übungen kannst du in der Anleitung separat protokollieren."],
 4:["Hier siehst du abgeschlossene Einheiten und einzeln protokollierte Übungen. Tippe auf einen Trainingstag, um seine Übungen zu öffnen.","Bei einem gemeinsamen Plan siehst du auch, wer wann trainiert hat. Bei importierten Häkchen kann die Uhrzeit fehlen."],
 5:["Unter „Anmeldung & Trainingsdaten“ kannst du dich per Passkey, E-Mail-Link oder Passwort anmelden. Ohne Anmeldung bleiben die Daten auf diesem Gerät.","Mit einem Konto synchronisiert AbbyTraining deine Einträge über Supabase. Unter „Gemeinsame Bearbeitung“ kannst du eine zweite Person einladen oder einen Code einlösen."],
 21:["Unter „Anmeldung & Cloud“ verwaltest du dein Konto. Unter „Gemeinsame Bearbeitung“ legst du das Startdatum fest oder teilst den Trainingsplan."],
 22:["Öffne AbbyTraining auf dem iPhone vom Home-Bildschirm und erlaube Mitteilungen. Die Aktivierung gilt für dieses Gerät. Die Testmitteilung prüft die Anzeige auf diesem Gerät.","Unter „Trainingserinnerungen“ wählst du die Zeiten. Beim Deaktivieren bleiben sie gespeichert."],
 6:["Erinnerungen folgen den offenen Trainingsterminen, auch nach einer Verschiebung. Alle Uhrzeiten beziehen sich auf Berlin.","Wähle bis zu zwei Zeiten und aktiviere Mitteilungen unter „Push-Einstellungen“.","Zum Abschalten entferne beide Häkchen und speichere erneut."],
 7:["Für zwei vorhandene Konten öffnest du „Gemeinsame Bearbeitung“ und lädst das zweite Konto ein. Wer kein Konto hat, kann mit einem Einladungscode ein Profil erstellen.","Melde dich mit einem vorhandenen Passkey oder mit E-Mail und Passwort an. Für die erste Anmeldung oder die Wiederherstellung kannst du einen E-Mail-Link anfordern.","Ohne Anmeldung bleiben die Daten auf diesem Gerät. Mit Anmeldung wird dein Trainingsstand synchronisiert."],
 8:["Dein Name erscheint im Profil, in der Mitgliederliste und im Trainingsprotokoll. Die zweite Person gibt beim Beitritt ihren eigenen Namen ein.","Der Plan beginnt am gewählten Montag. Bei einem anderen Wochentag startet er am darauffolgenden Montag. Erledigte Tage bleiben gespeichert.","Für einen gemeinsamen Kalender verwendet jede Person ihr eigenes Konto. Lade die bestätigte E-Mail des zweiten Kontos ein. Die zweite Person nimmt unter „Gemeinsame Bearbeitung“ an. Alternativ kannst du einen Einmalcode weitergeben.","Beide sehen die protokollierten Übungen mit Datum, Uhrzeit und Namen."],
 9:["Alle 15 Minuten sichert die Cloud geänderte Trainingspläne. Die letzten 30 unterschiedlichen Stände bleiben pro Plan verfügbar. Bei einem gemeinsamen Kalender können beide Personen sie abrufen.","Offline erfasste Änderungen werden nach dem nächsten erfolgreichen Abgleich berücksichtigt. Trainings aus der Zeit vor der Anmeldung kannst du unter Einstellungen → Anmeldung & Trainingsdaten → Anmeldung & Cloud in den Kalender übernehmen.","Wähle einen Stand aus, lade ihn herunter und öffne die Datei über „Sicherung laden“.","„Fortschritt sichern“ lädt eine JSON-Datei mit Startdatum, Kalenderhäkchen und verfügbaren Protokolldaten herunter. Bewahre sie für einen Gerätewechsel sicher auf.","„Sicherung laden“ ersetzt nach deiner Bestätigung Startdatum, Terminänderungen und Kalenderhäkchen. Personenprotokolle bleiben unverändert."],
 10:["5–10 Minuten Aufwärmen, danach 2–3 Übungen. Zwischen Krafttagen mindestens ein Ruhetag.","Markiere die Einheit nach dem Training als erledigt. Einzelne Übungen kannst du in der jeweiligen Anleitung zusätzlich protokollieren.","An einem Ruhetag ist ein entspannter Spaziergang ausreichend."],
 11:["Öffne den Anmeldelink in deiner E-Mail oder gib den zugesandten Code ein. Danach kannst du Face ID einrichten."],
 12:["Jede Person meldet sich mit ihrer eigenen E-Mail-Adresse und ihrem eigenen Passwort an."],
 13:["Verwende deine eigene E-Mail-Adresse und bestätige sie, wenn du dazu aufgefordert wirst."],
 14:["Über den Link in der E-Mail kannst du ein neues Passwort festlegen."],
 15:["Das neue Passwort gilt für dein angemeldetes Konto. Verwende mindestens zwölf Zeichen."],
 16:["Mit einem bestehenden Konto trittst du dem Plan unter deinem Namen bei. Ohne Konto legst du nach der Codeprüfung ein Profil mit Passwort an. Der Code gilt 48 Stunden und kann nur einmal verwendet werden."],
 17:["Mit einem Passkey kannst du dich beispielsweise per Face ID anmelden. Hinterlege nach Möglichkeit einen zweiten Passkey. Die Anmeldung per E-Mail bleibt verfügbar."]
};
function profileId(user){
 return user?.email?.endsWith('@profile.abby.invalid')?user.email.split('@')[0]:'';
}
function identity(){
 const cloud=window.abbyCloud,user=cloud?.getUser();
 const member=cloud?.data()?.members?.find(m=>m.member_id===user?.id)||cloud?.getGroupInfo?.();
 const meta=user?.user_metadata||{};
 const name=user?[member?.display_name,meta.full_name,meta.name,meta.display_name].find(v=>typeof v==="string"&&v.trim())?.trim():"Gast";
 const label=name||user?.email?.split("@")[0]||"Profil";
 const initials=Array.from(label.toLocaleUpperCase("de"))[0]||"P";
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
 return `<h1>Mein Profil</h1><section class="card photo-editor">
 <div class="photo-head"><div class="photo-preview">${avatar(existing)}</div>
 <button class="info" data-info="photo" aria-label="Info zum Profilbild" aria-haspopup="dialog"></button></div>
 <label class="secondary-button picker"><span id="photoPick">${existing?'Anderes Bild wählen':'Bild auswählen'}</span>
 <input id="photoFile" type="file" accept="image/*"></label>
 <p role="status" id="photoStatus"></p>
 <button class="primary-button" id="photoSave" hidden>Profilbild speichern</button>
 <button id="photoRemove" ${existing?'':'hidden'}>Profilbild entfernen</button>
 </section><section class="card profile-details">${profileContent()}</section>`;
}
async function thumbnail(file){
 if(!file.size)throw Error("Das Foto ist leer. Bitte lade es in der Fotos-App und versuche es erneut.");
 if(file.size>32*1024*1024)throw Error("Bitte wähle ein Foto bis 32 MB.");
 const header=await file.slice(0,32).arrayBuffer(),v=new DataView(header);
 let type="";
 if(v.byteLength>=12){
  const first=v.getUint32(0);
  if(v.getUint16(0)===0xffd8)type="image/jpeg";
  else if(first===0x89504e47&&v.getUint32(4)===0x0d0a1a0a)type="image/png";
  else if(first===0x52494646&&v.getUint32(8)===0x57454250)type="image/webp";
  else if(v.getUint32(4)===0x66747970){
   const brand=String.fromCharCode(...new Uint8Array(header,8,4));
   if(/^(heic|heix|hevc|hevx|heis|heim)$/.test(brand))type="image/heic";
   if(/^(mif1|msf1)$/.test(brand))type="image/heif";
   if(/^(avif|avis)$/.test(brand))type="image/avif";
  }
 }
 if(!type)throw Error("Unbekanntes Fotoformat. Bitte wähle ein JPEG oder PNG.");
 const img=new Image(),url=URL.createObjectURL(file.type===type?file:file.slice(0,file.size,type));
 try{
  await new Promise((resolve,reject)=>{
   const timer=setTimeout(()=>reject(Error("Das Laden dauert zu lange. Bitte öffne das Bild zuerst in Fotos.")),20000);
   img.onload=()=>{clearTimeout(timer);resolve()};
   img.onerror=()=>{clearTimeout(timer);reject(Error("Dieses Foto lässt sich nicht öffnen. Bitte versuche es als JPEG oder PNG."))};
   img.src=url;
  });
  const w=img.naturalWidth,h=img.naturalHeight,side=Math.min(w,h);
  if(!side||w*h>52000000||Math.max(w,h)>14000)throw Error("Bitte wähle ein kleineres Foto (maximal 52 Megapixel).");
  const canvas=document.createElement("canvas");
  canvas.width=canvas.height=192;
  const ctx=canvas.getContext("2d");
  ctx.fillStyle="#fff";ctx.fillRect(0,0,192,192);
  ctx.drawImage(img,(w-side)/2,(h-side)/2,side,side,0,0,192,192);
  const data=canvas.toDataURL("image/jpeg",.86);
  if(!data.startsWith("data:image/jpeg;base64,"))throw Error("Das Foto konnte nicht verkleinert werden.");
  return data;
 }finally{URL.revokeObjectURL(url)}
}
function setupPhoto(){
 const page=main.querySelector(".photo-editor"),key=photoKey();
 const pick=page.querySelector("#photoPick"),savePhoto=page.querySelector("#photoSave"),remove=page.querySelector("#photoRemove");
 const status=page.querySelector("#photoStatus"),preview=page.querySelector(".photo-preview"),input=page.querySelector("#photoFile");
 let draft="";
 const current=()=>page.isConnected&&key===photoKey();
 input.onclick=()=>{input.value="";status.textContent="Foto auswählen … Falls kein Bild erscheint, öffne es zuerst in Fotos."};
 input.oncancel=()=>{status.textContent=draft?"Vorschau · Noch nicht gespeichert":"Kein neues Bild ausgewählt."};
 input.onchange=async()=>{
  const file=input.files[0];
  if(!file){input.oncancel();return}
  draft="";savePhoto.hidden=true;input.disabled=remove.disabled=true;
  preview.innerHTML=avatar();status.textContent="Vorschau wird erstellt …";
  let timer;
  try{
   draft=await Promise.race([thumbnail(file),new Promise((_,reject)=>{
    timer=setTimeout(()=>reject(Error("Foto nicht verfügbar. Bitte lade es zuerst in Fotos.")),25000);
   })]);
   if(!current())return;
   preview.innerHTML=avatar(draft);savePhoto.hidden=false;status.textContent="Vorschau · Noch nicht gespeichert";
  }catch(e){status.textContent=e.name==="Error"?e.message:"Das Foto konnte nicht gelesen werden. Bitte öffne es zuerst in Fotos."}
  finally{clearTimeout(timer);input.value="";input.disabled=remove.disabled=false}
 };
 function commit(data){
  if(!current())return;
  try{
   if(data)localStorage.setItem(key,data);else localStorage.removeItem(key);
   if(savedPhoto()!==(data||""))throw Error();
   draft="";preview.innerHTML=avatar();savePhoto.hidden=true;remove.hidden=!data;
   pick.textContent=data?"Anderes Bild wählen":"Bild auswählen";
   status.textContent=data?"Profilbild gespeichert.":"Profilbild entfernt.";
  }catch{status.textContent="Gerätespeicher nicht verfügbar. Dein Bild blieb unverändert."}
 }
 savePhoto.onclick=()=>{if(draft)commit(draft)};
 remove.onclick=async()=>{if(await askInline("Profilbild von diesem Gerät entfernen?"))commit("")};
}

function profileButton(){
 return '<button class="profile-button" aria-label="Mein Profil" data-go="20"><span>'+avatar()+'</span></button>';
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
 return '<dl class="profile-data">'+field("Name",name)+(profileId(user)?field("Profil-ID · Für die nächste Anmeldung aufbewahren",profileId(user)):field("E-Mail",user?.email||"Nicht angemeldet"))+
 field("Letztes Training",rows.length?when(rows[0]):"Noch kein Training")+
 field("Durchgeführte Trainings",rows.length)+'</dl>'+
 (rows.length?'<details><summary>Trainingstage anzeigen</summary><ul>'+rows.map(r=>'<li>'+esc(when(r))+'</li>').join("")+'</ul></details>':'')+
 '<button class="info" aria-label="Info zu den Profildaten" aria-haspopup="dialog" data-info="stats"></button>';
}
function refreshProfile(){
 document.querySelectorAll('.profile-button span').forEach(el=>el.innerHTML=avatar());
 const area=main.querySelector(".profile-details");
 if(area){
  const preview=main.querySelector(".photo-preview");
  if(!preview.querySelector("img"))preview.innerHTML=avatar();
  const expanded=area.querySelector('details')?.open;
  area.innerHTML=profileContent();
  if(expanded&&area.querySelector('details'))area.querySelector('details').open=true;
 }
}
function showNote(message){
 document.getElementById('infoTitle').textContent="Hinweis";
 document.getElementById('infoText').textContent=message;
 infoDialog.showModal();
}
let cancelQuestion;
function askInline(message,importing=false){
 cancelQuestion?.();
 const box=document.createElement('section');
 box.className=importing?'card question importing':'card question';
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
 if(p==="photo"||p==="stats"){
  const photo=p==="photo";
  document.getElementById("infoTitle").textContent=photo?"Profilbild":"Profildaten";
  document.getElementById("infoText").innerHTML=photo?
   "<p>Wähle ein Bild aus deiner Mediathek oder nimm ein Foto auf. Tippe danach auf „Profilbild speichern“.</p><p>Auf diesem Gerät bleibt eine kleine, quadratische Kopie ohne die ursprünglichen Fotodaten. Angezeigt wird der runde Ausschnitt.</p><p>Bis 32 MB und 52 Megapixel. JPEG und PNG sowie je nach Gerät HEIC, HEIF, WebP und AVIF.</p>":
   (identity().user?"<p>Gezählt werden deine abgeschlossenen Einheiten im aktuellen Plan. Einzelübungen und Importe ohne Zuordnung zählen nicht mit.</p>":"<p>Hier siehst du die auf diesem Gerät abgeschlossenen Einheiten. Über die Einstellungen kannst du dich anmelden.</p>");
  infoDialog.showModal();infoDialog.scrollTop=0;return;
 }
 if(p===18){
  document.getElementById("infoTitle").textContent="Übung protokollieren";
  document.getElementById("infoText").innerHTML="<p>Bestätige die Übung, sobald ihr sie gemacht habt. Die App speichert Datum, Uhrzeit und Person und gleicht den Eintrag mit Supabase ab. Im gemeinsamen Plan seht ihr beide, wer wann trainiert hat.</p><p>Eine einzelne Übung zählt nicht als abgeschlossene Trainingseinheit.</p>";
  infoDialog.showModal();infoDialog.scrollTop=0;return;
 }
 document.getElementById("infoTitle").textContent=pages[p][0];
 document.getElementById("infoText").innerHTML=helpText[p].map(t=>'<p>'+esc(t)+'</p>').join("");
 infoDialog.showModal();
 infoDialog.scrollTop=0;
}
const tabs=[0,2,4,5];
const syncLabels={
 synced:["✓","Synchronisiert"],
 pending:["⌛","Synchronisierung ausstehend"],
 failed:["×","Nicht verbunden oder nicht synchronisiert"]
};
function syncKind(){return window.abbyCloud?.syncState?.()||"failed"}
function badge(kind){
 const [symbol,label]=syncLabels[kind];
 return `<span class="sync-badge" data-state="${kind}" role="img" aria-label="${label}">${symbol}</span>`;
}
function legend(){
 return '<section class="card legend"><h2>Statussymbole</h2>'+Object.entries(syncLabels).map(([k,v])=>'<p>'+badge(k)+v[1]+'</p>').join("")+'</section>';
}
function updateSyncIcon(){
 const icons=document.querySelectorAll(".sync-current");
 if(!icons.length)return;
 const kind=syncKind();
 for(const el of icons){
  if(el.dataset.state!==kind){el.dataset.state=kind;el.innerHTML=badge(kind)}
 }
}
const menuIcons={
 1:['#42c58b','#16825d','<rect x="5" y="4" width="14" height="17" rx="3"/><path d="M9 4V2h6v2M8 12l3 3 5-6"/>'],
 6:['#ff6570','#dc2142','<path d="M5 17h14l-2-3V9a5 5 0 0 0-10 0v5zM10 20h4M12 3V2"/>'],
 7:['#62ccff','#0877ed','<path d="M7 18a5 5 0 0 1-1-10 6 6 0 0 1 11.6 1A4.5 4.5 0 0 1 18 18Z" fill="white"/>'],
 8:['#58d3a6','#078767','<circle cx="9" cy="8" r="3.3"/><path d="M2 19c0-7.5 14-7.5 14 0M16 5a3 3 0 0 1 0 6M17 14q5 1 5 5"/>'],
 9:['#58cbff','#1175de','<path d="M3 10a9 9 0 1 1 2 8M3 5v5h5M12 17V8m-3 3 3-3 3 3"/>'],
 11:['#ffa948','#ec661d','<path d="M4 10a8 8 0 1 1 2 7M4 5v5h5M12 8v4l3 2"/>'],
 12:['#6fb9ff','#2b64df','<rect x="2.5" y="5" width="19" height="14" rx="3"/><path d="m4 7 8 6 8-6"/>'],
 13:['#62d68f','#1a994d','<circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-8 14-8 14 0M18 7v7m-3.5-3.5h7"/>'],
 14:['#ffbe4d','#ed7414','<path d="M7 8a5 5 0 1 1 7 4.5c-1.6.7-2 1-2 3M12 20v.1"/>'],
 15:['#9ca8b6','#546276','<rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/>'],
 16:['#b68bff','#7647da','<path d="M3 5h18v5a2 2 0 0 0 0 4v5H3v-5a2 2 0 0 0 0-4ZM14 8v1m0 3v1m0 3v.1"/>'],
 17:['#56caff','#196bda','<path d="M3 8V5q0-2 2-2h3m8 0h3q2 0 2 2v3m0 8v3q0 2-2 2h-3M8 21H5q-2 0-2-2v-3M8 9v1m8-1v1m-4-1v4h-1m-3 2q4 4 8 0"/>'],
 20:['#9baffc','#5366dc','<circle cx="12" cy="8" r="4" fill="white"/><path d="M4 20a8 6.5 0 0 1 16 0Z" fill="white"/>'],
 21:['#4dcbb6','#087d75','<path d="m12 2 8 3v6q0 7-8 11-8-4-8-11V5Z"/><path d="m8 11 3 3 5-5"/>'],
 22:['#59c4ff','#086ada','<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 19h2"/><circle cx="18" cy="5" r="4" fill="#ec424d"/>']
};
function menuIcon(id){
 const [top,bottom,shape]=menuIcons[id];
 return `<svg class="menu-icon" style="background:linear-gradient(${top},${bottom})" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${shape}</svg>`;
}
function menu(id,title=pages[id][0],subtitle=""){
 return `<button type="button" class="menu-row" data-go="${id}">${menuIcon(id)}<span>${esc(title)}${subtitle?'<small>'+esc(subtitle)+'</small>':''}</span>${[9,21].includes(id)?'<span class="row-status">Status <span class="sync-current">'+badge(syncKind())+'</span></span>':''}<b aria-hidden="true">›</b></button>`;
}
function content(p){
 const signed=!!window.abbyCloud?.getUser();
 const heading=helpText[p]?pageHeading(p):"";
 switch(p){
 case 0:return renderCalendar();
 case 1:return renderIntro();
 case 2:return exerciseList();
 case 4:return heading+'<section id="historyList" class="card info-card"></section>';
 case 5:return heading+'<div class="card menu">'+menu(20)+menu(6)+menu(22)+menu(21)+menu(9)+'</div>'+release();
 case 21:return heading+'<div class="card menu">'+menu(7)+menu(8)+'</div>'+legend();
 case 22:return heading+(window.pushForm?.()||"");
 case 6:return heading+(window.reminderForm?.()||"");
 case 8:return heading+(!signed?menu(7,"Zum Teilen anmelden")+menu(16,"Mit Einladungscode starten"):"")+
   '<div class="card start-card"><label for="startDate">Startdatum des Trainings</label><input id="startDate" type="date" value="'+state.start+'"></div>';
 case 9:return heading+renderAccountTools()+legend();
 case 20:return photoPage();
 case 18:return '<article class="exercise-page">'+renderExercise(exerciseId)+'</article>';
 case 19:return '<h1>Training '+(editing.action==="move"?"verschieben":"absagen")+'</h1><section id="planner" class="card">'+drawPlanner()+'</section>';
 case 10:return '<p class="eyebrow">Trainingseinheit</p>'+pageHeading(10,fmt(state.selected))+dayCard(false);
 default:return heading;
 }
}
function go(n,push=true){
 if(!pages[n])return;
 const previous=state.page,backward=parentPage()===n;
 if(push&&window.history&&n!==state.page){
   if(parentPage()===n&&history.state?.from===n){history.back();return}
   history.replaceState({...history.state,scroll:window.scrollY},"");
   history.pushState({page:n,date:state.selected,from:state.page,parentScroll:window.scrollY,exercise:exerciseId,
     edit:n===19?{action:editing.action,date:editing.date}:null,tab:tabs.includes(n)?n:history.state?.tab??0},"");
 }
 state.page=n;
 render();
 animateEntry(previous,n,backward);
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
 if(state.page===16&&from===7)return 7;
 if(state.page===8&&from===7)return 7;
 if([18,19,20].includes(state.page)&&from!==undefined)return from;
 if((state.page===10&&from===4)||(state.page===7&&[0,8,9,18].includes(from)))return from;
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
 panel.hidden=![7,8,11,12,13,14,15,16,17].includes(p)||(p===8&&!window.abbyCloud?.getUser());
 if(!panel.hidden){main.appendChild(panel);window.abbyCloud?.show()}
 if(p===4)window.abbyShared?.render();
 if(p===5)updateSyncIcon();
 if(p===9)cloudBackup();
 if(p===20)setupPhoto();
 if(p===22)window.checkPush?.();
 if(p===18)window.abbyShared?.onRender();
 let tab=[18,19,20].includes(p)?(window.history?.state?.tab??parent):p===10&&parent===4?4:p;
 while(pages[tab][1]!==undefined)tab=pages[tab][1];
 ["navHome","navExercises","navHistory","navSettings"].forEach((id,i)=>document.getElementById(id).setAttribute("aria-current",tab===tabs[i]?"page":"false"));
}
document.getElementById("navHome").addEventListener("click",()=>go(0));

document.addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b)return;
 if(b.dataset.banner!==undefined){
  const gallery=galleries[Number(b.dataset.banner)];
  b.innerHTML=bannerImage(nextBanner(gallery));
  return;
 }
 if(b.dataset.plan){openPlanner(b.dataset.plan);return}
 if(b.dataset.flip){editing.month=monthBy(editing.month,+b.dataset.flip);editing.target=null;refreshPlanner();return}
 if(b.dataset.pick){editing.target=b.dataset.pick;refreshPlanner();main.querySelector('[data-apply]').focus();return}
 if(b.dataset.apply!==undefined){applyPlan();return}
 if(b.dataset.restore){restorePlan(b.dataset.restore);return}
 if(b.dataset.tip!==undefined){tipIndex=+b.dataset.tip;b.closest('.encouragement').outerHTML=encouragement();main.querySelector('[data-tip]').focus({preventScroll:true});return}
 if(b.dataset.info!==undefined){openInfo(Number.isNaN(+b.dataset.info)?b.dataset.info:+b.dataset.info);return}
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
  if(!await askInline("Startdatum, Terminänderungen und Kalenderhäkchen ersetzen? Personenprotokolle bleiben unverändert.",true))return;
  state.start=monday(p.start);state.schedule=cleanSchedule(p.schedule);state.selected=valid(p.selected)?p.selected:state.start;state.month=state.selected.slice(0,7);state.done=Object.fromEntries(Object.entries(p.done).filter(([d,v])=>valid(d)&&v===true));save(true);render();showNote("Sicherung eingelesen");
 }catch(err){showNote("Die Sicherung konnte nicht gelesen werden.")}finally{e.target.value=""}
});
let touch=null,entryAnimation=null,swipeTarget=null;
const reducedMotion=()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
const slideEase="cubic-bezier(.22,.75,.22,1)";
function animateEntry(from,to,back){
 entryAnimation?.cancel();
 const swiped=swipeTarget===to;
 swipeTarget=null;
 if(swiped||from===to||!main.animate||reducedMotion())return;
 const lateral=tabs.includes(from)&&tabs.includes(to);
 const offset=lateral?(tabs.indexOf(from)<tabs.indexOf(to)?35:-35):back?-22:65;
 entryAnimation=main.animate([{transform:'translateX('+offset+'%)',opacity:.65},{transform:'translateX(0)',opacity:1}],{duration:270,easing:slideEase});
}
function swipePreview(t){
 const layer=document.createElement("div");
 layer.className="swipe-preview app-frame";
 layer.inert=true;layer.setAttribute("aria-hidden","true");
 const inner=document.createElement("div");
 inner.className="main-content";
 const parent=pages[t.target][1];
 inner.innerHTML=(parent===undefined?"":subnav(pages[parent][0],""))+content(t.target);
 if(t.target===4)window.abbyShared?.previewHistory?.(inner.querySelector("#historyList"));
 inner.querySelectorAll("[id]").forEach(el=>el.removeAttribute("id"));
 layer.append(inner);document.body.append(layer);
 if(t.back&&history.state?.from===t.target)layer.scrollTop=history.state?.parentScroll||0;
 return layer;
}
function dragTo(t,distance){
 const x=t.sign*distance;
 main.style.transform='translate3d('+x+'px,0,0)';
 t.layer.style.transform='translate3d('+((x-t.sign*t.width)*(t.back ? 0.28 : 1))+'px,0,0)';
}
function finishSwipe(commit=false){
 const t=touch;touch=null;
 if(!t?.sign)return;
 const complete=()=>{
  if(commit&&t.page===state.page){
   swipeTarget=t.target;go(t.target);
  }
 };
 if(!t.layer){complete();return}
 const duration=commit?190:155;
 const transition='transform '+duration+'ms '+slideEase;
 main.style.transition=t.layer.style.transition=transition;
 dragTo(t,commit?t.width:0);
 setTimeout(()=>{
  t.layer.remove();main.classList.remove("dragging");
  main.style.transition="";main.style.transform="";
  complete();
 },duration);
}
main.addEventListener("touchstart",e=>{
 if(touch)finishSwipe();
 if(e.touches.length!==1||main.classList.contains("dragging")||infoDialog.open||cancelQuestion||
    e.target.closest("input,textarea,select,label,form,[contenteditable],code")||window.getSelection()?.toString())return;
 const {clientX:x,clientY:y}=e.touches[0];
 touch={x,y,page:state.page,start:e.timeStamp,width:Math.min(innerWidth,640)};
},{passive:true});
main.addEventListener("touchmove",e=>{
 const t=touch;if(!t)return;
 if(e.touches.length!==1||state.page!==t.page||!e.cancelable){finishSwipe();return}
 const dx=e.touches[0].clientX-t.x,dy=e.touches[0].clientY-t.y;
 if(!t.sign){
  if(Math.max(Math.abs(dx),Math.abs(dy))<9)return;
  if(Math.abs(dx)<Math.abs(dy)*1.5){touch=null;return}
  const parent=parentPage(),sign=Math.sign(dx);
  t.back=parent!==undefined;
  const target=t.back?parent:tabs[tabs.indexOf(t.page)-sign];
  if(target===undefined||(t.back&&sign<0)){touch=null;return}
  t.sign=sign;t.target=target;
  if(!reducedMotion()){
   entryAnimation?.cancel();t.layer=swipePreview(t);
   main.classList.add("dragging");
  }
 }
 e.preventDefault();
 t.distance=Math.min(t.width,Math.max(0,dx*t.sign));
 if(t.layer)dragTo(t,t.distance);
},{passive:false});
main.addEventListener("touchend",e=>{
 if(!touch)return;
 const {distance:d,width,start}=touch;
 finishSwipe(d>width*.29||(d>48&&d/(e.timeStamp-start)>.45));
},{passive:true});
main.addEventListener("touchcancel",()=>finishSwipe(),{passive:true});
document.addEventListener("keydown",e=>{if(infoDialog.open||["INPUT","TEXTAREA"].includes(document.activeElement?.tagName))return;if(e.target.closest("select,.cal-day"))return;if(e.key==="ArrowRight")step(1);if(e.key==="ArrowLeft")step(-1)});
focusPlan();


render();
if("serviceWorker" in navigator && location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
