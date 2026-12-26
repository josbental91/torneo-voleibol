/* ---------- datos del torneo ---------- */
const TEAMS={
 a1:"Los Titis",a3:"Resacones",a4:"Amigos Cádiz Vintage",
 b1:"Insert Name",b2:"El Gato Cósmico",b3:"Enemigos Cádiz",b4:"Quesitos Token",
 c1:"La Ganga",c2:"Sembraos",c3:"Club Voley-Playa Sancti-Petri",c4:"Villanos Cádiz",
 d2:"Estrellas",d3:"La Secta",d4:"Dolor Lumbar"};
const GROUPS={A:["a1","a3","a4"],B:["b1","b2","b3","b4"],C:["c1","c2","c3","c4"],D:["d2","d3","d4"]};
const GM=[
 ["g02","09:30",2,"B","b1","b2"],["g03","09:30",3,"C","c1","c2"],
 ["g04","09:45",1,"B","b3","b4"],["g05","09:45",2,"C","c3","c4"],["g06","09:45",3,"D","d2","d3"],
 ["g07","10:00",1,"A","a3","a4"],["g08","10:00",2,"B","b1","b3"],["g09","10:00",3,"D","d2","d4"],
 ["g10","10:15",1,"A","a1","a3"],["g11","10:15",2,"C","c1","c3"],["g12","10:15",3,"D","d3","d4"],
 ["g13","10:30",1,"A","a1","a4"],["g14","10:30",2,"B","b2","b4"],["g15","10:30",3,"C","c2","c4"],
 ["g16","10:45",1,"B","b1","b4"],["g17","10:45",2,"C","c1","c4"],["g18","10:45",3,"D","d2","d3"],
 ["g19","11:00",1,"A","a1","a4"],["g20","11:00",2,"B","b2","b3"],["g21","11:00",3,"D","d3","d4"],
 ["g22","11:15",1,"A","a1","a3"],["g23","11:15",2,"C","c2","c3"],["g24","11:15",3,"D","d2","d4"],["g25","11:20",1,"A","a4","a3"]
].map(x=>({id:x[0],time:x[1],court:x[2],group:x[3],h:x[4],a:x[5],ko:false}));
const KO=[
 ["qo1","11:30",1,"oro","cuartos","Cuartos Oro 1",["pos","A",1],["pos","B",2]],
 ["qo2","11:30",2,"oro","cuartos","Cuartos Oro 2",["pos","B",1],["pos","A",2]],
 ["qp1","11:30",3,"plata","cuartos","Cuartos Plata 1",["pos","A",3],["pos","B",4]],
 ["qo3","11:45",1,"oro","cuartos","Cuartos Oro 3",["pos","C",1],["pos","D",2]],
 ["qo4","11:45",2,"oro","cuartos","Cuartos Oro 4",["pos","D",1],["pos","C",2]],
 ["qp2","11:45",3,"plata","cuartos","Cuartos Plata 2",["pos","B",3],["pos","A",4]],
 ["qp3","12:00",1,"plata","cuartos","Cuartos Plata 3",["pos","C",3],["pos","D",4]],
 ["qp4","12:00",2,"plata","cuartos","Cuartos Plata 4",["pos","D",3],["pos","C",4]],
 ["co1","12:00",3,"oro","cruce","Cruce 5.\u00ba-8.\u00ba (1)",["lose","qo1"],["lose","qo3"]],
 ["so1","12:15",1,"oro","semis","Semifinal Oro 1",["win","qo1"],["win","qo3"]],
 ["so2","12:15",2,"oro","semis","Semifinal Oro 2",["win","qo2"],["win","qo4"]],
 ["co2","12:15",3,"oro","cruce","Cruce 5.\u00ba-8.\u00ba (2)",["lose","qo2"],["lose","qo4"]],
 ["cp1","12:30",1,"plata","cruce","Cruce 13.\u00ba-16.\u00ba (1)",["lose","qp1"],["lose","qp3"]],
 ["cp2","12:30",2,"plata","cruce","Cruce 13.\u00ba-16.\u00ba (2)",["lose","qp2"],["lose","qp4"]],
 ["qo7","12:30",3,"oro","puestos","7.\u00ba y 8.\u00ba",["lose","co1"],["lose","co2"],[7,8]],
 ["sp1","12:45",1,"plata","semis","Semifinal Plata 1",["win","qp1"],["win","qp3"]],
 ["sp2","12:45",2,"plata","semis","Semifinal Plata 2",["win","qp2"],["win","qp4"]],
 ["qo5","12:45",3,"oro","puestos","5.\u00ba y 6.\u00ba",["win","co1"],["win","co2"],[5,6]],
 ["to","13:00",1,"oro","puestos","3.\u00ba y 4.\u00ba",["lose","so1"],["lose","so2"],[3,4]],
 ["qp5","13:00",2,"plata","puestos","13.\u00ba y 14.\u00ba",["win","cp1"],["win","cp2"],[13,14]],
 ["qp7","13:00",3,"plata","puestos","15.\u00ba y 16.\u00ba",["lose","cp1"],["lose","cp2"],[15,16]],
 ["fo","13:15",1,"oro","puestos","FINAL ORO",["win","so1"],["win","so2"],[1,2]],
 ["fp","13:15",2,"plata","puestos","FINAL PLATA",["win","sp1"],["win","sp2"],[9,10]],
 ["tp","13:15",3,"plata","puestos","11.\u00ba y 12.\u00ba",["lose","sp1"],["lose","sp2"],[11,12]]
].map(x=>({id:x[0],time:x[1],court:x[2],br:x[3],fase:x[4],label:x[5],hRef:x[6],aRef:x[7],pr:x[8]||null,ko:true}));
const ALL=[...GM,...KO];
const BYID=Object.fromEntries(ALL.map(m=>[m.id,m]));
const DIA="2026-12-26";
const SLOTS=[...new Set(ALL.map(m=>m.time))];
const DUR=15;
const PIN="1234";
const SUPABASE_URL="https://gmgcehtzwqkgsxnrwiwi.supabase.co";
const SUPABASE_KEY="sb_publishable_Z1FwBUwtMTv2JNuJ-Z-vPg__Wjr-OhR";

/* ---------- estado ---------- */
let res={};              // id -> {h,a}
let manual={};           // grupo -> [ids]
let sb=null, admin=false, tab="ahora", myTeam=null, enPista=[];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const $=id=>document.getElementById(id);

/* ---------- almacenamiento local de respaldo ---------- */
function loadLocal(){try{res=JSON.parse(localStorage.getItem("tv_res")||"{}");manual=JSON.parse(localStorage.getItem("tv_ord")||"{}");admin=localStorage.getItem("tv_admin")==="1";myTeam=localStorage.getItem("tv_team")||null;enPista=JSON.parse(localStorage.getItem("tv_pista")||"[]")}catch(e){}}
function saveLocal(){try{localStorage.setItem("tv_res",JSON.stringify(res));localStorage.setItem("tv_ord",JSON.stringify(manual));localStorage.setItem("tv_pista",JSON.stringify(enPista))}catch(e){}}

/* ---------- clasificación ---------- */
function blank(){return{pj:0,pg:0,pe:0,pp:0,pf:0,pc:0,pts:0}}
function table(g){
  const ids=GROUPS[g],st={};ids.forEach(t=>st[t]=blank());
  const played=GM.filter(m=>m.group===g&&res[m.id]);
  played.forEach(m=>{const r=res[m.id],H=st[m.h],A=st[m.a];
    H.pj++;A.pj++;H.pf+=r.h;H.pc+=r.a;A.pf+=r.a;A.pc+=r.h;
    if(r.h>r.a){H.pg++;A.pp++;H.pts+=3;A.pts+=1}
    else if(r.h<r.a){A.pg++;H.pp++;A.pts+=3;H.pts+=1}
    else{H.pe++;A.pe++;H.pts+=2;A.pts+=2}});
  const mini=(subset)=>{const s={};subset.forEach(t=>s[t]=blank());
    played.filter(m=>subset.includes(m.h)&&subset.includes(m.a)).forEach(m=>{const r=res[m.id],H=s[m.h],A=s[m.a];
      H.pf+=r.h;H.pc+=r.a;A.pf+=r.a;A.pc+=r.h;
      if(r.h>r.a){H.pts+=3;A.pts+=1}else if(r.h<r.a){A.pts+=3;H.pts+=1}else{H.pts+=2;A.pts+=2}});
    return s};
  const ord=(manual[g]||[]);
  let rows=ids.map(t=>({t,...st[t],dif:st[t].pf-st[t].pc}));
  rows.sort((x,y)=>y.pts-x.pts);
  const out=[];let i=0;
  while(i<rows.length){
    let j=i;while(j+1<rows.length&&rows[j+1].pts===rows[i].pts)j++;
    const blk=rows.slice(i,j+1);
    if(blk.length>1){
      const s=mini(blk.map(r=>r.t));
      blk.forEach(r=>{r.m=s[r.t];r.mdif=s[r.t].pf-s[r.t].pc});
      blk.sort((x,y)=>y.m.pts-x.m.pts||y.mdif-x.mdif||y.m.pf-x.m.pf||y.dif-x.dif||y.pf-x.pf
        ||((ord.indexOf(x.t)+1||99)-(ord.indexOf(y.t)+1||99)));
      for(let k=0;k<blk.length-1;k++){const x=blk[k],y=blk[k+1];
        if(x.m.pts===y.m.pts&&x.mdif===y.mdif&&x.m.pf===y.m.pf&&x.dif===y.dif&&x.pf===y.pf&&ord.indexOf(x.t)<0&&ord.indexOf(y.t)<0){x.tie=true;y.tie=true}}
    }
    out.push(...blk);i=j+1;
  }
  out.forEach((r,k)=>r.pos=k+1);
  return out;
}
const groupDone=g=>GM.filter(m=>m.group===g).every(m=>res[m.id]);
function seed(ref){
  if(ref[0]==="pos"){const g=ref[1],p=ref[2];if(p>GROUPS[g].length)return{name:"—",id:null,vac:true};
    if(!groupDone(g))return{name:p+".º "+g,id:null,prov:true};
    let t=table(g)[p-1].t;if(p>=3){const sw=plataSwap();if(sw&&sw[t])t=sw[t]}return{name:TEAMS[t],id:t}}
  const m=BYID[ref[1]],r=res[ref[1]],gana=ref[0]==="win",sv=sides(m);if(sv.h.vac||sv.a.vac){if(sv.h.vac&&sv.a.vac)return{name:"—",id:null,vac:true};return gana?(sv.h.vac?sv.a:sv.h):{name:"—",id:null,vac:true}}
  const etq=(gana?"Ganador ":"Perdedor ")+m.label;
  if(!r||r.h===r.a)return{name:etq,id:null,prov:true};
  const s=sides(m),w=(r.h>r.a)===gana?s.h:s.a;
  return w.id?{name:w.name,id:w.id}:{name:etq,id:null,prov:true};
}
function sides(m){return m.ko?{h:seed(m.hRef),a:seed(m.aRef)}:{h:{name:TEAMS[m.h],id:m.h},a:{name:TEAMS[m.a],id:m.a}}}
const PASES=[["C",3],["B",3]];const allDone=()=>Object.keys(GROUPS).every(groupDone);function plataRank(){const o=[];Object.keys(GROUPS).forEach(g=>{table(g).forEach(r=>{if(r.pos>=3)o.push({t:r.t,ppp:r.pts/(r.pj||1),coef:r.dif,pf:r.pf})})});o.sort((x,y)=>y.ppp-x.ppp||y.coef-x.coef||y.pf-x.pf);return o}function plataSwap(){if(!allDone())return null;const rk=plataRank();if(!rk.length)return null;const at={};Object.keys(GROUPS).forEach(g=>{table(g).forEach(r=>{if(r.pos>=3)at[g+"|"+r.pos]=r.t})});const cur=Object.assign({},at);PASES.forEach((p,i)=>{const k=p[0]+"|"+p[1];if(!(k in cur)||!rk[i])return;const want=rk[i].t,here=cur[k];if(here===want)return;const kw=Object.keys(cur).find(x=>cur[x]===want);if(!kw)return;cur[k]=want;cur[kw]=here});const sw={};Object.keys(at).forEach(k=>{if(at[k]!==cur[k])sw[at[k]]=cur[k]});return sw}function wo(m){if(!m.ko)return false;const s=sides(m);return !!(s.h.vac||s.a.vac)}
const pend=m=>!res[m.id]&&!wo(m);

/* ---------- escritura ---------- */
async function setRes(id,h,a){
  res[id]={h,a};const ip=enPista.indexOf(id);if(ip>=0){enPista.splice(ip,1);if(sb){try{sb.from("torneo_ajustes").upsert({clave:"enpista",valor:enPista})}catch(e){}}}saveLocal();render();
  if(sb){const{error}=await sb.from("torneo_resultados").upsert({id,h,a,updated_at:new Date().toISOString()});if(error)flash("No se ha podido guardar en el servidor")}
}
async function delRes(id){
  delete res[id];saveLocal();render();
  if(sb){try{await sb.from("torneo_resultados").delete().eq("id",id)}catch(e){}}
}
async function setPista(id){const i=enPista.indexOf(id);if(i<0)enPista.push(id);else enPista.splice(i,1);saveLocal();render();if(sb){try{await sb.from("torneo_ajustes").upsert({clave:"enpista",valor:enPista})}catch(e){}}}async function setOrder(g,arr){
  manual[g]=arr;saveLocal();render();
  if(sb){try{await sb.from("torneo_ajustes").upsert({clave:"orden",valor:manual})}catch(e){}}
}
function flash(t){const w=$("warn");w.innerHTML='<div class="banner">'+esc(t)+"</div>";setTimeout(()=>{if(w.firstChild)w.innerHTML=""},4000)}

/* ---------- render: partidos ---------- */
let editing=null;
function matchHTML(m){
  const s=sides(m),r=res[m.id],hw=r&&r.h>r.a,aw=r&&r.a>r.h;
  const label=(m.ko?esc(m.label):esc(m.group))+(wo(m)?" · pasa sin jugar":"")+(enPista.indexOf(m.id)>=0?' <span style="color:#1e9e4a;font-weight:800">· EN PISTA</span>':"");
  let html='<div class="m '+(r?"played":"")+'"'+(enPista.indexOf(m.id)>=0?' style="border-left:6px solid #1e9e4a;box-shadow:inset 0 0 0 1px #1e9e4a"':"")+'>'+
    '<div class="pista">P'+m.court+"</div>"+
    (m.ko?"":'<div class="gchip">'+label+"</div>")+
    '<div class="names">'+
      (m.ko?'<div class="pend" style="margin-bottom:2px">'+label+"</div>":"")+
      '<div class="n '+(hw?"win":"")+'"><span class="t">'+esc(s.h.name)+"</span><b>"+(r?r.h:"–")+"</b></div>"+
      '<div class="n '+(aw?"win":"")+'"><span class="t">'+esc(s.a.name)+"</span><b>"+(r?r.a:"–")+"</b></div>"+
    "</div>";
  if(admin&&!wo(m)&&!r)html+='<button class="editbtn" data-pista="'+m.id+'"'+(enPista.indexOf(m.id)>=0?' style="background:#1e9e4a;border-color:#1e9e4a;color:#fff"':"")+'>'+(enPista.indexOf(m.id)>=0?"Quitar":"En pista")+"</button>";if(admin&&!wo(m))html+='<button class="editbtn" data-edit="'+m.id+'">'+(r?"Editar":"Anotar")+"</button>";
  html+="</div>";
  if(admin&&editing===m.id){
    html+='<div class="editrow"><span class="lbl">'+esc(s.h.name)+" · "+esc(s.a.name)+"</span>"+
      '<input type="number" inputmode="numeric" min="0" id="in_h_'+m.id+'" value="'+(r?r.h:"")+'" aria-label="Puntos local">'+
      '<input type="number" inputmode="numeric" min="0" id="in_a_'+m.id+'" value="'+(r?r.a:"")+'" aria-label="Puntos visitante">'+
      '<button class="save" data-save="'+m.id+'">Guardar</button>'+
      '<button class="ghost" data-cancel="1">Cancelar</button>'+
      (r?'<button class="ghost danger" data-del="'+m.id+'">Borrar</button>':"")+
      "</div>";
  }
  return html;
}
function slotsHTML(list){
  list=list.filter(m=>!wo(m));const times=[...new Set(list.map(m=>m.time))];
  return times.map(t=>'<div class="slot"><div class="slottime">'+t+"</div>"+
    list.filter(m=>m.time===t).sort((x,y)=>x.court-y.court).map(matchHTML).join("")+"</div>").join("");
}

/* ---------- vistas ---------- */
function slotStart(t){const p=t.split(":");const d=new Date(DIA+"T00:00:00");d.setHours(+p[0],+p[1],0,0);return d}
function reloj(){
  const now=new Date(),st=SLOTS.map(slotStart);
  if(isNaN(st[0]))return{estado:"sin"};
  if(now<st[0])return{estado:"previa"};
  if(now>=new Date(st[st.length-1].getTime()+DUR*60000))return{estado:"fin"};
  let i=0;for(let k=0;k<st.length;k++)if(now>=st[k])i=k;
  return{estado:"juego",i,min:Math.floor((now-st[i])/60000)};
}
function slotCard(t,titulo,sub){
  return '<div class="card"><h2>'+titulo+" · "+t+"</h2>"+
    (sub?'<div class="slotsub">'+sub+"</div>":"")+
    ALL.filter(m=>m.time===t).sort((x,y)=>x.court-y.court).map(matchHTML).join("")+"</div>";
}
function vAhora(){
  if(!ALL.some(pend))return '<div class="card"><h2>Torneo finalizado</h2><div class="empty">Todos los partidos tienen resultado. ¡Gracias por participar!</div></div>'+vPodio();
  const EP=ALL.filter(m=>pend(m)&&enPista.indexOf(m.id)>=0);if(EP.length){let hp='<div class="card"><h2>En pista ahora</h2>'+EP.map(matchHTML).join("")+"</div>";const sg=ALL.filter(m=>pend(m)&&enPista.indexOf(m.id)<0).slice(0,3);if(sg.length)hp+='<div class="card"><h2>A continuación</h2>'+sg.map(matchHTML).join("")+"</div>";const ul=ALL.filter(m=>res[m.id]).slice(-3).reverse();if(ul.length)hp+='<div class="card"><h2>Últimos resultados</h2>'+ul.map(matchHTML).join("")+"</div>";return hp}const r=reloj();let h="";
  if(r.estado==="previa"||r.estado==="sin"){
    h+=slotCard(SLOTS[0],"Primera franja","El torneo empieza a las "+SLOTS[0]+".");
    if(SLOTS[1])h+=slotCard(SLOTS[1],"A continuación","");
  } else if(false){
    const p=ALL.filter(pend);
    h+='<div class="card"><h2>Pendientes de anotar</h2><div class="slotsub">Horario terminado.</div>'+p.map(matchHTML).join("")+"</div>";
  } else {
    const PS=SLOTS.filter(x=>ALL.some(m=>m.time===x&&pend(m)));const t=PS[0]||SLOTS[r.i],sig=PS[1];
    h+=slotCard(t,"Jugándose ahora",SLOTS.indexOf(t)<r.i?"Esta franja va con retraso sobre el horario previsto.":(SLOTS.indexOf(t)>r.i?"Se va por delante del horario.":(r.min<12?"Quedan "+(12-r.min)+" min de juego.":"Cambio de pista.")));
    if(sig)h+=slotCard(sig,"A continuación","");
    const atras=[];
    if(atras.length)h+='<div class="card"><h2>Pendientes de anotar</h2><div class="slotsub">Partidos de franjas anteriores sin resultado.</div>'+atras.map(matchHTML).join("")+"</div>";
  }
  const last=ALL.filter(m=>res[m.id]).slice(-3).reverse();
  if(last.length)h+='<div class="card"><h2>Últimos resultados</h2>'+last.map(matchHTML).join("")+"</div>";
  return h;
}
function vPodio(){
  let h="";[["fo","Liga Oro","oro"],["fp","Liga Plata","plata"]].forEach(([id,t])=>{
    const r=res[id];if(!r||r.h===r.a)return;const s=sides(BYID[id]);
    h+='<div class="card"><h2>Campeón '+t+'</h2><div class="empty" style="font-size:18px;font-weight:700;color:var(--ink)">'+esc(r.h>r.a?s.h.name:s.a.name)+"</div></div>"});
  return h;
}
function teamMatches(t){
  const out=GM.filter(m=>m.h===t||m.a===t).map(m=>({m,s:sides(m)}));
  KO.forEach(m=>{const s=sides(m);if(s.h.id===t||s.a.id===t)out.push({m,s})});
  return out;
}
function vEquipo(){
  if(!myTeam||!TEAMS[myTeam])
    return '<div class="card"><h2>Elige tu equipo</h2>'+
      Object.keys(GROUPS).map(g=>'<div class="pickg"><div class="pickh">Grupo '+g+"</div>"+
        GROUPS[g].map(t=>'<button class="pickb" data-team="'+t+'">'+esc(TEAMS[t])+"</button>").join("")+"</div>").join("")+
      '<div class="legend">Se guarda en este móvil. Puedes cambiarlo cuando quieras.</div></div>';
  const t=myTeam,g=Object.keys(GROUPS).find(x=>GROUPS[x].includes(t));
  const mine=teamMatches(t),next=mine.find(o=>pend(o.m)),row=table(g).find(r=>r.t===t);
  let h='<div class="card"><h2>'+esc(TEAMS[t])+"</h2>"+
    '<div class="meh"><span>Grupo '+g+" · "+row.pos+".º · "+row.pts+" pts · "+row.pj+" de "+GM.filter(x=>x.h===t||x.a===t).length+" jugados</span>"+
    '<button class="ghost" id="chgteam">Cambiar</button></div></div>';
  if(next){const o=next,riv=o.s.h.id===t?o.s.a.name:o.s.h.name;
    h+='<div class="card"><h2>Próximo partido</h2><div class="nextm">'+
      '<div class="nt">'+o.m.time+"</div><div>"+
      '<div class="np">Hora aproximada · Pista '+o.m.court+(o.m.ko?" · "+esc(o.m.label):" · Grupo "+o.m.group)+"</div>"+
      '<div class="nvs">contra '+esc(riv)+"</div></div></div></div>";}
  else h+='<div class="card"><h2>Próximo partido</h2><div class="empty">No quedan partidos por jugar.</div></div>';
  h+='<div class="card"><h2>Todos los partidos</h2>'+mine.map(o=>matchHTML(o.m)).join("")+"</div>";
  if(!groupDone(g))h+='<div class="banner">Cuando termine la fase de grupos aparecerán aquí las eliminatorias.</div>';
  return h;
}
function vCal(){
  return '<div class="banner">Los horarios son orientativos. Con los retrasos, cada franja empieza cuando quedan pistas libres: mira En directo para saber qué se juega ahora.</div><div class="card"><h2>Fase de grupos</h2>'+slotsHTML(GM)+"</div>"+
    '<div class="card"><h2>Eliminatorias</h2>'+slotsHTML(KO)+"</div>"+
    "";
}
function vClas(){
  return Object.keys(GROUPS).map(g=>{
    const rows=table(g),gdone=groupDone(g),anyTie=gdone&&rows.some(r=>r.tie);
    let h='<div class="card"><h2>Grupo '+g+"</h2><table class=cl><thead><tr>"+
      "<th></th><th class=team>Equipo</th><th>PJ</th><th>G</th><th>E</th><th>P</th><th>+/–</th><th>Pts</th></tr></thead><tbody>";
    rows.forEach((r,i)=>{h+='<tr class="q'+r.pos+'"><td class=pos>'+r.pos+"</td>"+
      '<td class=team>'+esc(TEAMS[r.t])+(r.tie&&gdone?' <span class="tiewarn" title="Empate sin resolver">⚠</span>':"")+
      (admin?'<span><button class="ord" data-up="'+g+"|"+r.t+'">↑</button><button class="ord" data-down="'+g+"|"+r.t+'">↓</button></span>':"")+"</td>"+
      "<td class=c>"+r.pj+"</td><td class=c>"+r.pg+"</td><td class=c>"+r.pe+"</td><td class=c>"+r.pp+"</td>"+
      "<td class=c>"+(r.dif>0?"+":"")+r.dif+"</td><td class=pts>"+r.pts+"</td></tr>"});
    h+="</tbody></table>";
    if(anyTie)h+='<div class="legend tiewarn">Hay un empate que no resuelven los criterios: se decide por sorteo. El organizador puede fijar el orden con ↑ ↓.</div>';
    if(manual[g]&&manual[g].length)h+='<div class="legend">Orden ajustado manualmente.'+(admin?' <button class="ord" data-clearord="'+g+'">Quitar</button>':"")+"</div>";
    h+='<div class="legend">1.º y 2.º → Liga Oro · '+(GROUPS[g].length>3?"3.\u00ba y 4.\u00ba":"3.\u00ba")+' → Liga Plata</div></div>'
    return h}).join("")+
    '<div class="banner">Victoria 3 puntos · Empate 2 · Derrota 1. Desempates: enfrentamiento directo, diferencia de puntos, puntos a favor y, si persiste, sorteo.</div>';
}
function tieHTML(m){
  const s=sides(m),r=res[m.id];
  return '<div class="tie '+m.br+'"'+(enPista.indexOf(m.id)>=0?' style="border-left:6px solid #1e9e4a;box-shadow:inset 0 0 0 1px #1e9e4a"':"")+'><div class="h">'+esc(m.label)+(wo(m)?" · pasa sin jugar":" · "+m.time+" · P"+m.court)+(enPista.indexOf(m.id)>=0?' <span style="color:#1e9e4a;font-weight:800">· EN PISTA</span>':"")+"</div>"+
    '<div class="r '+(r&&r.h>r.a?"win":"")+'"><span>'+esc(s.h.name)+"</span><b>"+(r?r.h:"")+"</b></div>"+
    '<div class="r '+(r&&r.a>r.h?"win":"")+'"><span>'+esc(s.a.name)+"</span><b>"+(r?r.a:"")+"</b></div>"+
    (admin&&!wo(m)?'<div style="padding:6px 9px">'+(!r?'<button class="editbtn" data-pista="'+m.id+'"'+(enPista.indexOf(m.id)>=0?' style="background:#1e9e4a;border-color:#1e9e4a;color:#fff"':"")+'>'+(enPista.indexOf(m.id)>=0?"Quitar":"En pista")+"</button> ":"")+'<button class="editbtn" data-edit="'+m.id+'">'+(r?"Editar":"Anotar")+"</button></div>":"")+
    (admin&&editing===m.id?'<div class="editrow" style="padding-bottom:9px">'+
      '<input type="number" inputmode="numeric" min="0" id="in_h_'+m.id+'" value="'+(r?r.h:"")+'" aria-label="Puntos equipo 1">'+
      '<input type="number" inputmode="numeric" min="0" id="in_a_'+m.id+'" value="'+(r?r.a:"")+'" aria-label="Puntos equipo 2">'+
      '<button class="save" data-save="'+m.id+'">Guardar</button>'+
      '<button class="ghost" data-cancel="1">Cancelar</button></div>':"")+
    "</div>";
}
function vCuadro(){
  const b=br=>{
    const fases=[["cuartos","Cuartos"],["semis","Semifinales"],
      ["cruce",br==="oro"?"Cruce 5.\u00ba-8.\u00ba":"Cruce 13.\u00ba-16.\u00ba"],["puestos","Puestos en juego"]];
    return '<div class="card"><h2>'+(br==="oro"?"Liga Oro · puestos 1 al 8":"Liga Plata · puestos 9 al 14")+"</h2><div class=br>"+
      fases.map(([f,t])=>{
        let ms=KO.filter(m=>m.br===br&&m.fase===f);
        if(!ms.length)return"";
        if(f==="puestos")ms=ms.slice().sort((x,y)=>x.pr[0]-y.pr[0]);
        let h='<div class="phase">'+t+"</div>";
        for(let i=0;i<ms.length;i+=2)
          h+='<div class="brrow'+(f==="puestos"&&i===0?" final":"")+'">'+ms.slice(i,i+2).map(tieHTML).join("")+"</div>";
        return h}).join("")+
      "</div></div>"};
  return b("oro")+b("plata")+'<div class="banner">Nadie queda eliminado: los que pierden siguen jugando y cada partido de la última ronda decide dos puestos. Los dos pases sin jugar de Plata son para los dos mejores de sus 6 equipos por puntos por partido. En eliminatorias no puede quedar empate: si llega el final del tiempo igualado, se juega punto de oro.</div>';
}
function vPuestos(){
  const ms=KO.filter(m=>m.pr).sort((x,y)=>x.pr[0]-y.pr[0]);
  const filas=ms.map(m=>{
    const r=res[m.id],s=sides(m);if(wo(m)){if(s.h.vac&&s.a.vac)return"";const re=s.h.vac?s.a:s.h;return '<tr><td class=pos>'+m.pr[0]+'</td><td class=team>'+esc(re.name)+"</td></tr>"}
    if(r&&r.h!==r.a){
      const g=r.h>r.a?s.h:s.a,pd=r.h>r.a?s.a:s.h;
      return '<tr><td class=pos>'+m.pr[0]+'</td><td class=team>'+esc(g.name)+"</td></tr>"+
             '<tr><td class=pos>'+m.pr[1]+'</td><td class=team>'+esc(pd.name)+"</td></tr>";
    }
    const dos=(s.h.prov||s.a.prov)?"Por decidir":esc(s.h.name)+" o "+esc(s.a.name);
    return '<tr><td class=pos>'+m.pr[0]+"-"+m.pr[1]+'</td><td class=team><span style="color:var(--muted)">'+dos+"</span>"+
           '<div class="pend">'+esc(m.label)+" · "+m.time+" · P"+m.court+"</div></td></tr>";
  });
  const faltan=ms.filter(m=>!wo(m)&&(!res[m.id]||res[m.id].h===res[m.id].a)).length;
  return '<div class="card"><h2>Clasificación final</h2><table class=cl><tbody>'+filas.join("")+"</tbody></table>"+
    '<div class="legend">'+(faltan?"Quedan "+faltan+" partidos por jugar. Mientras no se juegan, los dos equipos que se disputan esos puestos aparecen juntos.":"Clasificación definitiva del 1 al 14.")+"</div></div>"+
    (faltan?"":vPodio());
}
function vInfo(){
  return '<div class="card"><h2>Normativa</h2><div class="info">'+
    "<h3>Juego</h3><ul>"+
    "<li>12 minutos de juego + 3 minutos para el cambio de pista.</li>"+
    "<li>Al sonar la señal se termina la jugada en curso; gana quien tenga más puntos en ese momento.</li>"+
    "<li>Sin árbitros: un jugador del equipo que descanse llevará el marcador y comunicará el resultado a la organización al finalizar el partido.</li>"+
    "<li>Ante duda en una jugada, se señalará nulo. Se pide respeto, fair play y colaboración.</li>"+
    "<li>La organización resolverá cualquier incidencia.</li></ul>"+
    "<h3>Puntuación y desempates</h3><ul>"+
    "<li>Fase de grupos: victoria 3 puntos, empate 2 puntos para cada equipo, derrota 1 punto.</li>"+
    "<li>Desempates: enfrentamiento directo, diferencia de puntos a favor/en contra, mayor número de puntos anotados y, si persiste, sorteo.</li></ul>"+
    "<h3>Formato</h3><ul>"+
    "<li>Los equipos juegan entre 5 y 7 partidos, según el grupo y el cuadro.</li>"+
    "<li>Nadie queda eliminado. los 14 equipos pasan a cuadro: 1.\u00ba y 2.\u00ba de cada grupo a la Liga Oro y el resto a la Liga Plata.</li>"+"<li>Los grupos A y D tienen 3 equipos y juegan a doble vuelta.</li>"+
    "<li>Quien pierde sigue jugando por los puestos de abajo, hasta ordenar a los 14 equipos del 1 al 14.</li>"+"<li>En la Liga Plata hay menos equipos que huecos: dos equipos pasan de ronda sin jugar y algunos cruces no llegan a disputarse.</li>"+"<li>Los dos pases directos de Plata se los llevan los dos mejores de sus 6 equipos por puntos por partido (puntos de clasificación entre partidos jugados) y, si hay empate, por diferencia de puntos (anotados menos encajados).</li></ul>"+
    "<h3>Horarios</h3><ul>"+
    "<li>Presentación e inscripción: 09:00. Calentamiento general: 09:20–09:30. Inicio: 09:30.</li>"+
    "<li>Final del torneo: 13:30.</li>"+"<li>Las horas de cada partido son orientativas: se juega según se van liberando las pistas.</li></ul>"+
    "<h3>🎁 Causa solidaria</h3><ul>"+
    "<li>Inscripción solidaria: 5 € por persona. El 100 % de lo recaudado se destina a “Ningún Niño Sin Regalo” (Reyes Magos de Chiclana).</li>"+
    "<li>Espíritu del torneo: disfrutar, compartir y jugar lo máximo posible.</li></ul>"+
    '<div class="adminbox"><h3>Organización</h3>'+
    (admin?'<p style="font-size:13px">Modo organizador activo: puedes anotar y corregir resultados.</p><button class="ghost" id="logout">Salir del modo organizador</button>'
      :'<p style="font-size:13px">Introduce el PIN para poder anotar resultados.</p><input type="text" inputmode="numeric" id="pin" placeholder="PIN" aria-label="PIN de organizador"> <button class="save" id="pinok">Entrar</button>')+
    "</div></div></div>";
}
function render(){
  $("v-ahora").innerHTML=tab==="ahora"?vAhora():"";
  $("v-equipo").innerHTML=tab==="equipo"?vEquipo():"";
  $("v-cal").innerHTML=tab==="cal"?vCal():"";
  $("v-clas").innerHTML=tab==="clas"?vClas():"";
  $("v-cuadro").innerHTML=tab==="cuadro"?vCuadro():"";
  $("v-puestos").innerHTML=tab==="puestos"?vPuestos():"";
  $("v-info").innerHTML=tab==="info"?vInfo():"";
  ["ahora","equipo","cal","clas","cuadro","puestos","info"].forEach(t=>$("v-"+t).hidden=(t!==tab));
  $("modetxt").textContent=admin?"Modo organizador":"Modo seguimiento";
  $("adminbtn").textContent=admin?"Anotando resultados":"Soy organizador";
  $("adminbtn").className=admin?"on":"";
  const inp=editing&&$("in_h_"+editing);if(inp)inp.focus();
}

/* ---------- eventos ---------- */
document.addEventListener("click",e=>{
  const t=e.target.closest("[data-pista],[data-edit],[data-save],[data-cancel],[data-del],[data-up],[data-down],[data-clearord],[data-team],#chgteam,#adminbtn,#pinok,#logout,nav.tabs button");
  if(!t)return;
  if(t.dataset.t){tab=t.dataset.t;[...$("tabs").children].forEach(b=>b.classList.toggle("sel",b===t));editing=null;render();return}
  if(t.id==="adminbtn"){if(admin){admin=false;try{localStorage.removeItem("tv_admin")}catch(x){}render()}else{tab="info";[...$("tabs").children].forEach(b=>b.classList.toggle("sel",b.dataset.t==="info"));render();const p=$("pin");if(p)p.focus()}return}
  if(t.id==="pinok"){const v=($("pin")||{}).value||"";if(v.trim()===PIN){admin=true;try{localStorage.setItem("tv_admin","1")}catch(x){}render()}else flash("PIN incorrecto");return}
  if(t.id==="logout"){admin=false;try{localStorage.removeItem("tv_admin")}catch(x){}render();return}
  if(t.dataset.team){myTeam=t.dataset.team;try{localStorage.setItem("tv_team",myTeam)}catch(x){}render();return}
  if(t.id==="chgteam"){myTeam=null;try{localStorage.removeItem("tv_team")}catch(x){}render();return}
  if(t.dataset.pista){setPista(t.dataset.pista);return}if(t.dataset.edit){editing=(editing===t.dataset.edit?null:t.dataset.edit);render();return}
  if(t.dataset.cancel){editing=null;render();return}
  if(t.dataset.del){delRes(t.dataset.del);editing=null;return}
  if(t.dataset.save){const id=t.dataset.save,h=parseInt(($("in_h_"+id)||{}).value,10),a=parseInt(($("in_a_"+id)||{}).value,10);
    if(isNaN(h)||isNaN(a)||h<0||a<0){flash("Introduce los dos marcadores");return}
    if(BYID[id].ko&&h===a){flash("En eliminatorias no puede haber empate: resuelve con punto de oro");return}
    editing=null;setRes(id,h,a);return}
  if(t.dataset.up||t.dataset.down){const [g,team]=(t.dataset.up||t.dataset.down).split("|");
    const cur=table(g).map(r=>r.t),i=cur.indexOf(team),j=t.dataset.up?i-1:i+1;
    if(j<0||j>=cur.length)return;cur[i]=cur[j];cur[j]=team;setOrder(g,cur);return}
  if(t.dataset.clearord){const g=t.dataset.clearord;delete manual[g];setOrder(g,[]);delete manual[g];saveLocal();render();return}
});

/* ---------- arranque y sincronización ---------- */
async function pull(){
  const r1=await sb.from("torneo_resultados").select("id,h,a");
  if(r1.error)throw r1.error;
  const n={};(r1.data||[]).forEach(r=>{if(Number.isInteger(r.h)&&Number.isInteger(r.a))n[r.id]={h:r.h,a:r.a}});
  res=n;
  const r2=await sb.from("torneo_ajustes").select("clave,valor");const AJ={};(r2.data||[]).forEach(x=>AJ[x.clave]=x.valor);
  const v=AJ.orden||{},m={};
  Object.keys(GROUPS).forEach(g=>{if(Array.isArray(v[g])&&v[g].length)m[g]=v[g].slice()});
  manual=m;enPista=Array.isArray(AJ.enpista)?AJ.enpista.filter(id=>BYID[id]&&!res[id]):[];saveLocal();render();
}
loadLocal();render();
(async()=>{
  if(!window.supabase||SUPABASE_URL.indexOf("http")!==0){$("livetxt").textContent="Falta configurar Supabase";return}
  try{sb=window.supabase.createClient(SUPABASE_URL,SUPABASE_KEY);await pull();}
  catch(e){sb=null;$("livetxt").textContent="Sin conexión · solo este dispositivo";return}
  $("dot").classList.add("on");$("livetxt").textContent="Resultados en directo";
  try{sb.channel("torneo")
      .on("postgres_changes",{event:"*",schema:"public",table:"torneo_resultados"},()=>pull().catch(()=>{}))
      .on("postgres_changes",{event:"*",schema:"public",table:"torneo_ajustes"},()=>pull().catch(()=>{}))
      .subscribe()}catch(e){}
  setInterval(()=>{if(sb&&!editing)pull().catch(()=>{})},15000);
  setInterval(()=>{if(!editing&&tab==="ahora")render()},30000);
})();
