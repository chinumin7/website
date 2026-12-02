// Browse page
var BF="all";
var TEAMS={
 avengers:["iron-man","captain-america","thor","hulk","black-widow","hawkeye","falcon","winter-soldier","wanda","vision","spider-man","ant-man","captain-marvel","black-panther"],
 cosmic:["star-lord","captain-marvel","thanos","thor"],
 magic:["doctor-strange","wanda","loki"],
 wakanda:["black-panther","shuri"]
};
var FILTERS=[["all","All"],["avengers","Avengers"],["cosmic","Cosmic"],["magic","Magic"],["wakanda","Wakanda"],["shows","Disney+ shows"]];
function byDate(a,b){return a[3]<b[3]?-1:a[3]>b[3]?1:0}
function inFilter(c,f){
 if(f==="all")return true;
 if(f==="shows")return (APPEARS[c.id]||[]).some(function(t){var w=workByTitle(t);return w&&w[1]==="s"});
 return (TEAMS[f]||[]).indexOf(c.id)>-1}
function home(raw){
 raw=raw||"";var q=raw.toLowerCase();
 var list=DATA.filter(function(c){return inFilter(c,BF)&&(c.name+" "+c.variants.map(function(v){return v.n}).join(" ")).toLowerCase().indexOf(q)>-1});
 var h='<h1>MCU <span>CODEX</span></h1><p class="sub">Every character, every variant. Pick one to see origin, fate, relationships and comic debut.</p>';
 h+='<input id="q" type="search" placeholder="Search characters or variants  ( / )" aria-label="Search characters" value="'+esc(raw)+'">';
 h+='<div class="tabs" style="margin:12px 0 0">'+FILTERS.map(function(f){return '<button class="tab'+(BF===f[0]?" on":"")+'" data-f="'+f[0]+'" type="button">'+f[1]+'</button>'}).join("")+'</div>';
 h+='<div class="grid">'+list.map(function(c){return '<a class="card" href="#'+c.id+'"><b>'+esc(c.name)+'</b><small>'+esc(c.blurb)+' · '+c.variants.length+' variant'+(c.variants.length>1?"s":"")+'</small></a>'}).join("")+'</div>';
 if(!list.length)h+='<p class="empty">No matches.</p>';
 h+='<p class="note">Starter set of characters. Details are summarized from public sources; double-check before publishing.</p>';
 app.innerHTML=h;
 var i=document.getElementById("q");
 i.addEventListener("input",function(){var p=i.selectionStart;home(i.value);var n=document.getElementById("q");n.focus();try{n.setSelectionRange(p,p)}catch(e){}});
 Array.prototype.forEach.call(app.querySelectorAll("[data-f]"),function(b){b.onclick=function(){BF=b.dataset.f;home(document.getElementById("q").value)}});
}

// ---- relationship web
function cut(s,n){return s.length>n?s.slice(0,n-1).replace(/\s+$/,"")+"…":s}
function findChar(nm){
 var l=nm.toLowerCase(),i,j;
 for(i=0;i<DATA.length;i++){var d=DATA[i];if(d.name.toLowerCase()===l)return d;
  for(j=0;j<d.variants.length;j++){var vn=d.variants[j].n.toLowerCase();if(vn===l||vn.indexOf(l+" (")===0)return d}}
 return null}
function web(c,v){
 var R=v.rel.map(function(r){var i=r.indexOf(":");return i<0?{n:r.trim(),t:""}:{n:r.slice(0,i).trim(),t:r.slice(i+1).trim()}}),n=R.length;
 if(!n)return"";
 var W=420,H=340,cx=210,cy=170,rx=132,ry=112,pw=150,ph=44,linked=false;
 var P=R.map(function(_,i){var a=(-90+i*360/n)*Math.PI/180;return [cx+rx*Math.cos(a),cy+ry*Math.sin(a)]});
 var s='<svg class="web" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Relationship web for '+esc(c.name)+'">';
 P.forEach(function(p){s+='<line x1="'+cx+'" y1="'+cy+'" x2="'+p[0].toFixed(1)+'" y2="'+p[1].toFixed(1)+'"/>'});
 R.forEach(function(r,i){
  var p=P[i],t=findChar(r.n),lk=t&&t.id!==c.id,x=(p[0]-pw/2).toFixed(1),y=(p[1]-ph/2).toFixed(1);
  var g='<rect x="'+x+'" y="'+y+'" width="'+pw+'" height="'+ph+'" rx="10"/><text class="a" x="'+p[0].toFixed(1)+'" y="'+(p[1]-3).toFixed(1)+'">'+esc(cut(r.n,20))+'</text><text class="b" x="'+p[0].toFixed(1)+'" y="'+(p[1]+12).toFixed(1)+'">'+esc(cut(r.t,26))+'</text><title>'+esc(r.n+(r.t?": "+r.t:""))+'</title>';
  if(lk){linked=true;s+='<a class="nd" href="#'+t.id+'">'+g+'</a>'}else s+='<g class="nd">'+g+'</g>'});
 s+='<g class="wc"><rect x="'+(cx-62)+'" y="'+(cy-20)+'" width="124" height="40" rx="20"/><text x="'+cx+'" y="'+(cy+5)+'">'+esc(cut(c.name,16))+'</text></g></svg>';
 return '<div class="sec"><h3>Relationship web</h3>'+s+(linked?'<p class="note" style="margin:6px 0 0;text-align:center">Tap a name to jump to that character.</p>':'')+'</div>'}

// ---- "Appears in" list with watched ticks
function appearsHtml(c){
 var seen=loadW(),t=todayStr();
 var A=(APPEARS[c.id]||[]).map(workByTitle).filter(Boolean).sort(byDate);
 if(!A.length)return"";
 var out=A.filter(function(w){return w[3]<=t}),dn=out.filter(function(w){return seen.indexOf(w[4])>-1}).length;
 var h='<div class="sec" id="ap"><h3>Appears in</h3><p class="sub" style="margin:0">'+dn+' of '+out.length+' released titles watched</p><div class="bar" style="margin:6px 0 10px"><i style="width:'+(out.length?Math.round(100*dn/out.length):0)+'%"></i></div><div class="gl" style="border-top:1px solid var(--line);border-radius:12px">';
 A.forEach(function(w){var on=seen.indexOf(w[4])>-1;
  h+=w[3]<=t?'<label class="row'+(on?" done":"")+'"><input type="checkbox" data-id="'+esc(w[4])+'"'+(on?" checked":"")+'><span>'+esc(w[0])+'</span><small>'+(w[1]==="m"?"Movie":"Show")+' · '+(w[1]==="s"?"~":"")+(w[2]/60).toFixed(1)+' h<br>'+w[3].slice(0,4)+'</small></label>'
   :'<div class="row"><span>'+esc(w[0])+'</span><small>Upcoming<br>'+w[3]+'</small></div>'});
 return h+'</div></div>'}
function bindAppears(c){
 var box=document.getElementById("ap");if(!box)return;
 Array.prototype.forEach.call(box.querySelectorAll("input[type=checkbox]"),function(cb){cb.onchange=function(){
  var s=loadW(),k=s.indexOf(cb.dataset.id);
  if(cb.checked&&k<0)s.push(cb.dataset.id);if(!cb.checked&&k>-1)s.splice(k,1);
  saveW(s);checkBadges(s);box.outerHTML=appearsHtml(c);bindAppears(c)}})}

function detail(c){
 var v=c.variants[vi]||c.variants[0];
 var h='<a class="back" href="browse.html">← All characters</a><h1>'+esc(c.name)+'</h1><p class="sub">'+esc(c.blurb)+'</p>';
 h+='<div class="tabs">'+c.variants.map(function(x,i){return '<button class="tab'+(i===vi?" on":"")+'" data-i="'+i+'">'+esc(x.n)+'</button>'}).join("")+'</div>';
 h+='<span class="tag">Variant</span><h2 style="margin:2px 0 0">'+esc(v.n)+'</h2>';
 h+='<div class="sec"><h3>Origin</h3><p>'+esc(v.origin)+'</p></div>';
 h+='<div class="sec"><h3>Fate</h3><p>'+esc(v.fate)+'</p></div>';
 h+='<div class="sec"><h3>Personal relationships</h3><ul>'+v.rel.map(function(r){return "<li>"+esc(r)+"</li>"}).join("")+'</ul></div>';
 h+=web(c,v);
 h+='<div class="sec"><h3>First comic appearance</h3><p>'+esc(v.comic)+'</p></div>';
 h+=appearsHtml(c);
 app.innerHTML=h;
 Array.prototype.forEach.call(app.querySelectorAll(".tab"),function(b){b.onclick=function(){vi=+b.dataset.i;detail(c)}});
 bindAppears(c);
}
function route(){
 var id=location.hash.slice(1);vi=0;
 var c=DATA.filter(function(x){return x.id===id})[0];
 if(c)detail(c);else home("");
 window.scrollTo(0,0);
}
window.addEventListener("hashchange",route);
checkBadges(loadW(),true);
route();
