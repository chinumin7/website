// Shared helpers: icons, storage, theme, badges, sharing
var app=document.getElementById("app"),vi=0;
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function sumM(a){return a.reduce(function(t,w){return t+w[2]},0)}
function countUp(el,to,dec){var t0=null;function f(t){if(!t0)t0=t;var k=Math.min((t-t0)/900,1);el.textContent=(to*k).toFixed(dec).replace(/\B(?=(\d{3})+(?!\d))/g,",");if(k<1)requestAnimationFrame(f)}requestAnimationFrame(f)}
function todayStr(){var n=new Date();return n.getFullYear()+"-"+("0"+(n.getMonth()+1)).slice(-2)+"-"+("0"+n.getDate()).slice(-2)}
function released(){var t=todayStr();return WORKS.filter(function(w){return w[3]<=t})}
function workByTitle(t){for(var i=0;i<WORKS.length;i++)if(WORKS[i][0]===t)return WORKS[i];return null}

// ---- small storage + feedback helpers
function lsGet(k,d){try{var v=localStorage.getItem(k);return v===null?d:v}catch(e){return d}}
function lsSet(k,v){try{localStorage.setItem(k,v);return true}catch(e){return false}}
function toast(msg){var t=document.createElement("div");t.className="toast";t.setAttribute("role","status");t.textContent=msg;document.body.appendChild(t);setTimeout(function(){t.classList.add("out")},2800);setTimeout(function(){t.remove()},3300)}

// ---- watched list. Stored by stable id; old title-based saves are migrated automatically.
function toId(x){var i;for(i=0;i<WORKS.length;i++)if(WORKS[i][4]===x)return x;for(i=0;i<WORKS.length;i++)if(WORKS[i][0]===x)return WORKS[i][4];return null}
function loadW(){var a;try{a=JSON.parse(localStorage.getItem("mcu-watched")||"[]")}catch(e){a=[]}
 if(!Array.isArray(a))a=[];
 var out=[],ch=false;
 a.forEach(function(x){var id=toId(x);if(id!==x)ch=true;if(id&&out.indexOf(id)<0)out.push(id)});
 if(ch)saveW(out);
 return out}
function saveW(a){if(!lsSet("mcu-watched",JSON.stringify(a)))toast("Couldn’t save your progress – browser storage is full or blocked.")}

// ---- icons and phases
var SYM={bolt:"M13 2L4 14h6l-1 8 9-12h-6z",star:"M12 2.5l2.9 6.2 6.6.8-4.9 4.6 1.3 6.6L12 17.4 6.1 20.7l1.3-6.6L2.5 9.5l6.6-.8z",reactor:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",web:"M12 2v20M2 12h20M5 5l14 14M19 5L5 19",eye:"M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",claws:"M6 3l3 18M12 2v20M18 3l-3 18",shield:"M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z",hex:"M12 2l9 5v10l-9 5-9-5V7z",moon:"M15 3a9 9 0 1 0 6 12 7 7 0 0 1-6-12z",arrow:"M3 21L21 3M21 3h-8M21 3v8",diamond:"M12 2l10 10-10 10L2 12z",tri:"M12 3l9 16H3z",horns:"M5 3c-1 8 2 12 7 15 5-3 8-7 7-15",wing:"M2 14c6-2 8-6 10-10 2 4 4 8 10 10-5 1-8 0-10 6-2-6-5-5-10-6z",hourglass:"M6 3h12L12 12l6 9H6l6-9z",planet:"M12 6a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM2 14c3 3 17-3 20-4"};
var CI={"Thor":["#1f4e8c","bolt"],"Loki":["#1f6b3a","horns"],"Iron Man":["#a4161a","reactor"],"Ironheart":["#7b2d8e","reactor"],"Spider-Man":["#c1121f","web"],"Doctor Strange":["#b5651d","eye"],"Hulk":["#2d6a4f","hex"],"Captain America":["#1d3557","shield"],"Falcon":["#6b705c","wing"],"Black Widow":["#2b2b2b","hourglass"],"Wanda":["#9d0208","diamond"],"Black Panther":["#3a0ca3","claws"],"Hawkeye":["#5a189a","arrow"],"Ant-Man":["#8d0801","tri"],"Captain Marvel":["#0b4f9e","star"],"Guardians of the Galaxy":["#d97706","planet"],"Avengers":["#0b3d91","A"],"Shang-Chi":["#b8860b","reactor"],"Moon Knight":["#555","moon"],"Ms. Marvel":["#d6336c","bolt"],"Daredevil":["#9b1c1c","horns"],"Nick Fury":["#333","F"],"Deadpool":["#8b0000","D"],"Eternals":["#8d6e63","diamond"],"Thunderbolts":["#3f3f46","bolt"],"Fantastic Four":["#1d4ed8","4"],"X-Men":["#b45309","X"],"Wonder Man":["#b45f06","star"],"Echo":["#6d28d9","claws"],"Werewolf by Night":["#2f2f2f","moon"],"What If...? and Zombies":["#0f766e","?"]};
var PH={1:["Phase One","Assembling the Avengers","Infinity Saga","#b3261e","star"],2:["Phase Two","Aftermath and Expansion","Infinity Saga","#1d4e89","bolt"],3:["Phase Three","The Road to Infinity","Infinity Saga","#6a1b9a","tri"],4:["Phase Four","The Multiverse Opens","Multiverse Saga","#0f766e","diamond"],5:["Phase Five","Cracks in Reality","Multiverse Saga","#b45309","web"],6:["Phase Six","The Gathering Storm","Multiverse Saga","#334155","reactor"]};
function phase(d){return d<"2013-01-01"?1:d<"2016-01-01"?2:d<"2021-01-01"?3:d<"2023-01-01"?4:d<"2025-07-01"?5:6}
function glyph(g,tx){return SYM[g]?'<g transform="'+tx+'" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="'+SYM[g]+'"/></g>':'<text x="24" y="33" text-anchor="middle" font-size="24" font-family="Impact,Arial,sans-serif" fill="#fff">'+esc(g)+'</text>'}
function icon(n){var c=CI[n]||["#555",n.charAt(0)];return '<svg viewBox="0 0 48 48" role="img" aria-label="'+esc(n)+'"><rect width="48" height="48" rx="10" fill="'+c[0]+'"/>'+glyph(c[1],"translate(12 12)")+'</svg>'}
function phaseIcon(n){var P=PH[n];return '<svg viewBox="0 0 48 48" role="img" aria-label="'+P[0]+'"><rect width="48" height="48" rx="10" fill="'+P[3]+'"/>'+glyph(P[4],"translate(5 4) scale(.85)")+'<text x="41" y="43" text-anchor="end" font-size="16" font-family="Impact,Arial,sans-serif" fill="#fff">'+n+'</text></svg>'}

// ---- badges ---------------------------------------------------------------
function badgeList(seen){
 var out=released(),L=[],p=[];
 function inP(n){return out.filter(function(w){return phase(w[3])===n})}
 function all(a){return a.length>0&&a.every(function(w){return seen.indexOf(w[4])>-1})}
 [1,2,3,4,5,6].forEach(function(n){var o=all(inP(n));p[n]=o;L.push({id:"phase"+n,name:PH[n][0],tip:PH[n][1],on:o,n:n})});
 var mv=out.filter(function(w){return w[1]==="m"}),sh=out.filter(function(w){return w[1]==="s"});
 var cnt=out.filter(function(w){return seen.indexOf(w[4])>-1}).length;
 L.push({id:"infinity",name:"Infinity Saga",tip:"Phases 1–3 complete",on:!!(p[1]&&p[2]&&p[3]),c:"#6a1b9a",g:"hex"});
 L.push({id:"multiverse",name:"Multiverse Saga",tip:"Every Phase 4–6 title released so far",on:!!(p[4]&&p[5]&&p[6]),c:"#0f766e",g:"web"});
 L.push({id:"first",name:"First Step",tip:"Watch your first title",on:cnt>0,c:"#b45309",g:"star"});
 L.push({id:"half",name:"Halfway",tip:"Watch half of everything released",on:out.length>0&&cnt*2>=out.length,c:"#1d4e89",g:"hourglass"});
 L.push({id:"movies",name:"Movie Buff",tip:"Every released movie",on:all(mv),c:"#a4161a",g:"shield"});
 L.push({id:"shows",name:"Binge Watcher",tip:"Every released show",on:all(sh),c:"#3a0ca3",g:"eye"});
 L.push({id:"all",name:"Completionist",tip:"Everything released so far",on:all(out),c:"#b8860b",g:"bolt"});
 return L}
function badgesHtml(seen){
 var L=badgeList(seen),n=L.filter(function(b){return b.on}).length;
 return '<p class="bh">Badges · '+n+' / '+L.length+'</p><div class="bds">'+L.map(function(b){
  var s=b.n?phaseIcon(b.n):'<svg viewBox="0 0 48 48" role="img" aria-label="'+esc(b.name)+'"><rect width="48" height="48" rx="10" fill="'+b.c+'"/>'+glyph(b.g,"translate(12 12)")+'</svg>';
  return '<div class="bdg '+(b.on?"on":"off")+'" title="'+esc(b.name+" – "+b.tip+(b.on?" (earned)":""))+'">'+s+'<small>'+esc(b.name)+'</small></div>'}).join("")+'</div>'}
// Call after progress changes. Fires confetti + a toast for badges that were not earned before.
function checkBadges(seen,silent){
 var now=badgeList(seen).filter(function(b){return b.on}),ids=now.map(function(b){return b.id}),prev=null;
 try{prev=JSON.parse(localStorage.getItem("mcu-badges"))}catch(e){}
 if(!Array.isArray(prev)){silent=true;prev=[]}
 var fresh=now.filter(function(b){return prev.indexOf(b.id)<0});
 lsSet("mcu-badges",JSON.stringify(ids));
 if(fresh.length&&!silent){confetti();toast(fresh.length>3?"🏆 "+fresh.length+" badges unlocked!":"🏆 Badge unlocked: "+fresh.map(function(b){return b.name}).join(", "))}}

function confetti(){
 if(window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches)return;
 var c=document.createElement("canvas");c.className="confetti";c.width=innerWidth;c.height=innerHeight;document.body.appendChild(c);
 var x=c.getContext("2d"),cols=["#b3261e","#f2c200","#1d4e89","#0f766e","#ffffff","#9b59b6"],P=[],i,t0=null;
 for(i=0;i<150;i++)P.push({x:c.width/2,y:c.height*.4,vx:(Math.random()-.5)*18,vy:-Math.random()*15-4,r:Math.random()*5+3,col:cols[i%cols.length],a:Math.random()*6,va:(Math.random()-.5)*.4});
 function f(t){if(!t0)t0=t;var k=(t-t0)/2400;x.clearRect(0,0,c.width,c.height);
  P.forEach(function(p){p.vy+=.35;p.x+=p.vx;p.y+=p.vy;p.vx*=.99;p.a+=p.va;x.save();x.globalAlpha=Math.max(0,1-k);x.translate(p.x,p.y);x.rotate(p.a);x.fillStyle=p.col;x.fillRect(-p.r,-p.r/2,p.r*2,p.r);x.restore()});
  if(k<1)requestAnimationFrame(f);else c.remove()}
 requestAnimationFrame(f)}

// ---- modal + progress card ------------------------------------------------
function modal(h){
 var m=document.createElement("div");m.className="modal";m.setAttribute("role","dialog");m.setAttribute("aria-modal","true");
 m.innerHTML='<div class="mbox">'+h+'</div>';
 function close(){m.remove();document.removeEventListener("keydown",k)}
 function k(e){if(e.key==="Escape")close()}
 m.addEventListener("click",function(e){if(e.target===m)close()});
 document.addEventListener("keydown",k);document.body.appendChild(m);m.close=close;return m}
function rr(x,X,Y,w,h,r,f){x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+w,Y,X+w,Y+h,r);x.arcTo(X+w,Y+h,X,Y+h,r);x.arcTo(X,Y+h,X,Y,r);x.arcTo(X,Y,X+w,Y,r);x.closePath();x.fillStyle=f;x.fill()}
function drawCard(){
 var seen=loadW(),out=released(),w=out.filter(function(z){return seen.indexOf(z[4])>-1});
 var mv=out.filter(function(z){return z[1]==="m"}),sh=out.filter(function(z){return z[1]==="s"});
 var wm=w.filter(function(z){return z[1]==="m"}).length,ws=w.length-wm,hw=sumM(w)/60;
 var pct=out.length?Math.round(100*w.length/out.length):0;
 var W=1080,H=1350,cv=document.createElement("canvas");cv.width=W;cv.height=H;var x=cv.getContext("2d");
 var IM='Impact,"Arial Narrow",sans-serif',AR='Arial,Helvetica,sans-serif';
 var g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,"#2a0d10");g.addColorStop(1,"#0b0b12");x.fillStyle=g;x.fillRect(0,0,W,H);
 var r=x.createRadialGradient(W*.85,H*.08,0,W*.85,H*.08,W*.85);r.addColorStop(0,"rgba(255,90,79,.45)");r.addColorStop(1,"rgba(255,90,79,0)");x.fillStyle=r;x.fillRect(0,0,W,H);
 x.textBaseline="alphabetic";x.textAlign="left";x.font="120px "+IM;
 var wA=x.measureText("MCU ").width,wB=x.measureText("CODEX").width,x0=(W-wA-wB)/2;
 x.fillStyle="#fff";x.fillText("MCU ",x0,180);x.fillStyle="#ff5a4f";x.fillText("CODEX",x0+wA,180);
 x.textAlign="center";x.fillStyle="#b9b3a8";x.font="36px "+AR;x.fillText("MY WATCH PROGRESS",W/2,245);
 x.fillStyle="#fff";x.font="400px "+IM;x.fillText(pct+"%",W/2,640);
 x.fillStyle="#ff5a4f";x.font="bold 40px "+AR;x.fillText("COMPLETE",W/2,708);
 rr(x,90,760,900,34,17,"rgba(255,255,255,.14)");if(pct>0)rr(x,90,760,Math.max(34,900*pct/100),34,17,"#ff5a4f");
 [[wm+" / "+mv.length,"MOVIES"],[ws+" / "+sh.length,"SHOWS"],[hw.toFixed(0)+" h","WATCHED"]].forEach(function(c,i){
  var cx=W/6+i*W/3;x.fillStyle="#fff";x.font="92px "+IM;x.fillText(c[0],cx,930);x.fillStyle="#b9b3a8";x.font="28px "+AR;x.fillText(c[1],cx,978)});
 x.fillStyle="#b9b3a8";x.font="26px "+AR;x.fillText("PHASE BY PHASE",W/2,1048);
 [1,2,3,4,5,6].forEach(function(n){
  var it=out.filter(function(z){return phase(z[3])===n}),dn=it.filter(function(z){return seen.indexOf(z[4])>-1}).length,fr=it.length?dn/it.length:0;
  var X=60+(n-1)*164,Y=1075;rr(x,X,Y,140,150,16,"rgba(255,255,255,.08)");
  x.globalAlpha=.2+.8*fr;rr(x,X,Y,140,150,16,PH[n][3]);x.globalAlpha=1;
  x.fillStyle="#fff";x.font="70px "+IM;x.fillText(String(n),X+70,Y+84);x.font="26px "+AR;x.fillText(it.length?dn+"/"+it.length:"–",X+70,Y+126)});
 x.fillStyle="#8a847a";x.font="28px "+AR;x.fillText(new Date().toLocaleDateString(undefined,{day:"numeric",month:"long",year:"numeric"}),W/2,1292);
 return cv}
function showCard(){
 var cv=drawCard();
 cv.toBlob(function(b){
  if(!b){toast("Couldn’t create the image");return}
  var url=URL.createObjectURL(b),f=null;
  try{f=new File([b],"mcu-codex-progress.png",{type:"image/png"})}catch(e){}
  var can=!!(f&&navigator.canShare&&navigator.canShare({files:[f]}));
  var m=modal('<img alt="Your MCU Codex progress card" src="'+url+'"><div class="btns" style="margin:0"><a class="btn" href="'+url+'" download="mcu-codex-progress.png">Download</a>'+(can?'<button class="btn alt" id="mshare" type="button">Share</button>':'')+'<button class="btn alt" id="mclose" type="button">Close</button></div>');
  m.querySelector("#mclose").onclick=function(){m.close();URL.revokeObjectURL(url)};
  var s=m.querySelector("#mshare");if(s)s.onclick=function(){navigator.share({files:[f],title:"My MCU Codex progress"}).catch(function(){})};
 },"image/png")}

// ---- backup / sync code ----------------------------------------------------
function progressCode(){return btoa(JSON.stringify({v:1,w:loadW()})).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}
function readCode(c){try{c=String(c).trim().replace(/-/g,"+").replace(/_/g,"/");while(c.length%4)c+="=";var o=JSON.parse(atob(c));if(o&&o.v===1&&Array.isArray(o.w)){var ids=WORKS.map(function(z){return z[4]}),out=[];o.w.forEach(function(x){if(ids.indexOf(x)>-1&&out.indexOf(x)<0)out.push(x)});return out}}catch(e){}return null}
function applyCode(c){var w=readCode(c);if(!w)return false;saveW(w);return true}
function copyText(t,msg){
 function ok(){toast(msg||"Copied")}
 function fb(){var a=document.createElement("textarea");a.value=t;a.style.cssText="position:fixed;opacity:0";document.body.appendChild(a);a.select();try{document.execCommand("copy");ok()}catch(e){toast("Couldn’t copy – select and copy it manually")}a.remove()}
 if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(t).then(ok,fb);else fb()}

// ---- keyboard: "/" focuses the search box ----------------------------------
document.addEventListener("keydown",function(e){
 if(e.key!=="/"||e.ctrlKey||e.metaKey||e.altKey)return;
 var t=e.target,tag=t&&t.tagName;if(tag==="INPUT"||tag==="TEXTAREA"||(t&&t.isContentEditable))return;
 var q=document.getElementById("q")||document.getElementById("mq");
 if(q){e.preventDefault();q.focus();q.select()}});

// ---- light / dark toggle ---------------------------------------------------
(function(){
 var nav=document.querySelector(".nav");if(!nav)return;
 var b=document.createElement("button");b.className="themebtn";b.type="button";
 function eff(){return document.documentElement.getAttribute("data-theme")||(window.matchMedia&&matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light")}
 function paint(){var d=eff()==="dark";b.textContent=d?"☀︎":"☾";b.setAttribute("aria-label",d?"Switch to light theme":"Switch to dark theme");b.title=b.getAttribute("aria-label");
  var m=document.querySelector('meta[name="theme-color"]'),bg=getComputedStyle(document.documentElement).getPropertyValue("--bg").trim();if(m&&bg)m.setAttribute("content",bg)}
 b.onclick=function(){var n=eff()==="dark"?"light":"dark";document.documentElement.setAttribute("data-theme",n);lsSet("mcu-theme",n);paint()};
 nav.appendChild(b);paint()})();

// ---- offline support (installable app) -------------------------------------
if("serviceWorker" in navigator&&/^https?:$/.test(location.protocol))window.addEventListener("load",function(){navigator.serviceWorker.register("sw.js").catch(function(){})});
