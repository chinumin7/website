// Home page
var timer=null,skip=0;
function welcome(){
 if(timer){clearInterval(timer);timer=null}
 var now=new Date(),today=todayStr();
 var out=WORKS.filter(function(w){return w[3]<=today}),up=WORKS.filter(function(w){return w[3]>today}).sort(function(a,b){return a[3]<b[3]?-1:1});
 var mv=out.filter(function(w){return w[1]==="m"}),sh=out.filter(function(w){return w[1]==="s"});
 var hm=sumM(mv)/60,hs=sumM(sh)/60;
 var sn=loadW();
 function isSeen(w){return sn.indexOf(w[4])>-1}
 var wm=mv.filter(isSeen),ws=sh.filter(isSeen);
 var hw=(sumM(wm)+sumM(ws))/60,ht=hm+hs,pc=out.length?Math.round(100*(wm.length+ws.length)/out.length):0;
 var h='<div class="hero"><h1>MCU <span>CODEX</span></h1><p class="sub">Welcome. Every hero, every variant, and the whole universe by the numbers.</p></div>';
 h+='<div class="stats"><div class="stat"><b data-to="'+(mv.length-wm.length)+'" data-d="0">0</b><span>Movies to watch<br>of '+mv.length+' total</span></div><div class="stat"><b data-to="'+(sh.length-ws.length)+'" data-d="0">0</b><span>Shows to watch<br>of '+sh.length+' total</span></div><div class="stat"><b data-to="'+(ht-hw)+'" data-d="1">0</b><span>Hours to watch<br>of '+ht.toFixed(1)+' h total</span></div></div>';
 h+='<div class="bar"><i style="width:'+pc+'%"></i></div><p class="sub" style="text-align:center;margin-top:10px">'+(wm.length+ws.length?'Watched so far: '+wm.length+' movies · '+ws.length+' shows · '+hw.toFixed(1)+' h ('+pc+'%)':'Nothing marked yet. Tick titles in Mark yours to track your progress.')+'</p><p class="note" style="text-align:center;margin-top:4px">Out so far: '+mv.length+' movies and '+sh.length+' shows ('+ht.toFixed(1)+' h). Totals update automatically with release dates.</p>';

 // watch next
 var mode=lsGet("mcu-order","rel")==="chrono"?"chrono":"rel";
 var unseen=sortWorks(out,mode).filter(function(w){return !isSeen(w)});
 var nx=unseen.length?unseen[skip%unseen.length]:null;
 h+='<div class="wn"><span class="tag">Watch next</span>';
 if(nx){
  var rest=unseen.filter(function(w){return w!==nx}).slice(0,2);
  h+='<h2>'+esc(nx[0])+'</h2><p class="sub">'+(nx[1]==="m"?"Movie":"Show")+' · '+(nx[1]==="s"?"~":"")+(nx[2]/60).toFixed(1)+' h · '+nx[3].slice(0,4)+'</p>';
  h+='<div class="ctl" style="margin:0 0 10px"><button class="btn" id="wnd" type="button">✓ Mark as watched</button>'+(unseen.length>1?'<button class="btn alt" id="wns" type="button">Not now</button>':'')+'</div>';
  if(rest.length)h+='<p class="note" style="margin:0 0 10px">Then: '+rest.map(function(r){return esc(r[0])}).join(" · ")+'</p>';
 }else h+='<h2>You’re all caught up</h2><p class="sub">Everything released so far is ticked off.</p>';
 h+='<div class="ctl" style="margin:0"><b class="sub" style="margin:0">Order</b><button class="tab'+(mode==="rel"?" on":"")+'" data-o="rel" type="button">Release</button><button class="tab'+(mode==="chrono"?" on":"")+'" data-o="chrono" type="button">Chronological</button></div>';
 if(mode==="chrono")h+='<p class="note" style="margin:8px 0 0">Chronological follows the in-universe timeline as most fans list it. A few entries are debated, and titles outside the main timeline go last.</p>';
 h+='</div>';

 // finish line estimator
 var rate=parseFloat(lsGet("mcu-pace","7"));if(!(rate>0))rate=7;
 h+='<div class="pace"><span class="tag">Finish line</span><p>At <input id="rt" type="number" inputmode="decimal" min="0.5" step="0.5" value="'+rate+'" aria-label="Hours per week"> hours a week, <span id="fd"></span></p>'+(up.length?'<p class="note" style="margin:6px 0 0">Upcoming titles add about '+(sumM(up)/60).toFixed(0)+' h more once they release.</p>':'')+'</div>';

 h+=badgesHtml(sn);

 // countdown
 if(up.length){var tg=new Date(up[0][3]+"T00:00:00");h+='<div class="cd"><span class="tag">Next up</span><b>'+esc(up[0][0])+'</b><div class="cdv" id="cd" data-t="'+tg.getTime()+'"></div></div>'}

 h+='<div class="btns"><a class="btn" href="browse.html">Browse characters</a><a class="btn alt" href="mark.html">Mark yours</a><button class="btn alt" id="shr" type="button">Share progress card</button></div>';
 h+='<details><summary>See every movie and show counted</summary><div class="tw"><table><tr><th>Title</th><th>Type</th><th>Runtime</th><th>Release</th></tr>'+WORKS.map(function(w){return '<tr><td>'+esc(w[0])+'</td><td>'+(w[1]==="m"?"Movie":"Show")+'</td><td>'+(w[1]==="s"?"~":"")+(w[2]/60).toFixed(1)+' h</td><td>'+w[3]+(w[3]>today?" (upcoming)":"")+'</td></tr>'}).join("")+'</table></div></details>';
 h+='<p class="note">Movie runtimes are standard theatrical lengths. Show runtimes are approximate totals. To update, add or fix a row in the WORKS list and everything recalculates.</p>';
 app.innerHTML=h;
 Array.prototype.forEach.call(app.querySelectorAll(".stat b"),function(b){countUp(b,+b.dataset.to,+b.dataset.d)});

 // watch next buttons
 var d=document.getElementById("wnd");if(d)d.onclick=function(){sn.push(nx[4]);saveW(sn);checkBadges(sn);skip=0;welcome()};
 var s=document.getElementById("wns");if(s)s.onclick=function(){skip++;welcome()};
 Array.prototype.forEach.call(app.querySelectorAll("[data-o]"),function(b){b.onclick=function(){lsSet("mcu-order",b.dataset.o);skip=0;welcome()}});
 document.getElementById("shr").onclick=showCard;

 // estimator
 var rt=document.getElementById("rt"),fd=document.getElementById("fd");
 function paceText(r){
  var left=ht-hw;
  if(left<=0.05)return "you’re already all caught up!";
  if(!(r>0))return "enter how many hours you watch each week.";
  var wk=left/r,n=Math.ceil(wk),dt=new Date(now.getTime()+wk*7*864e5);
  return "you’ll finish everything released so far on <b>"+dt.toLocaleDateString(undefined,{day:"numeric",month:"short",year:"numeric"})+"</b> ("+n+" week"+(n>1?"s":"")+" from now)."}
 fd.innerHTML=paceText(rate);
 rt.oninput=function(){lsSet("mcu-pace",rt.value);fd.innerHTML=paceText(parseFloat(rt.value))};

 // live countdown
 var cd=document.getElementById("cd");
 function tick(){
  var df=+cd.dataset.t-Date.now();
  if(df<=0){clearInterval(timer);timer=null;welcome();return}
  var s=Math.floor(df/1000),P=[[Math.floor(s/86400),"days"],[Math.floor(s%86400/3600),"hrs"],[Math.floor(s%3600/60),"min"],[s%60,"sec"]];
  cd.innerHTML=P.map(function(p){return '<div><i>'+(p[0]<10?"0":"")+p[0]+'</i><small>'+p[1]+'</small></div>'}).join("")}
 if(cd){tick();if(timer===null&&document.getElementById("cd"))timer=setInterval(tick,1000)}
}
checkBadges(loadW(),true);
welcome();
