// Mark yours page
var msort="phase";
var mf="all";
var mq="";
var mh=false;
function markPage(){
 var list=WORKS.filter(function(w){return w[3]<=todayStr()}).sort(function(a,b){return a[3]<b[3]?-1:a[3]>b[3]?1:0});
 var seen=loadW();
 function persist(){saveW(seen);checkBadges(seen)}
 function stats(){
  var w=list.filter(function(x){return seen.indexOf(x[4])>-1}),n=list.length-w.length;
  var wm=w.filter(function(x){return x[1]==="m"}).length,ws=w.length-wm;
  var hw=sumM(w)/60,hl=sumM(list)/60-hw,pct=list.length?Math.round(100*w.length/list.length):0;
  document.getElementById("ms").innerHTML='<div class="stats"><div class="stat"><b>'+w.length+' / '+list.length+'</b><span>Watched</span></div><div class="stat"><b>'+n+'</b><span>Still to watch</span></div><div class="stat"><b>'+hw.toFixed(1)+' h</b><span>Hours watched</span></div><div class="stat"><b>'+hl.toFixed(1)+' h</b><span>Hours left</span></div></div><p class="sub" style="margin:0">'+wm+' movies and '+ws+' shows watched · '+pct+'% complete</p><div class="bar"><i style="width:'+pct+'%"></i></div>';
  document.getElementById("bd").innerHTML=badgesHtml(seen);
 }
 function base(){return list.filter(function(x){return mf==="all"||x[1]===mf})}
 function vis(){var q=mq.trim().toLowerCase();return base().filter(function(x){return (!mh||seen.indexOf(x[4])<0)&&(!q||(x[0]+" "+grp(x[0])).toLowerCase().indexOf(q)>-1)})}
 function photo(sl){try{return localStorage.getItem("mcu-photo-"+sl)}catch(e){return null}}
 function slug(t){return t.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}
 function banner(sl,col,g,title,sub,it,num){
  var dn=it.filter(function(x){return seen.indexOf(x[4])>-1}).length;
  var art=SYM[g]?'<svg class="art" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width=".6" stroke-linejoin="round" stroke-linecap="round"><path d="'+SYM[g]+'"/></svg>':'<div class="art big">'+esc(g)+'</div>';
  return '<div class="ban" style="background:radial-gradient(circle at 85% 15%,'+col+' 0,transparent 65%),linear-gradient(135deg,'+col+',#0b0b12 90%)">'+art+(num?'<div class="num">'+num+'</div>':'')+'<img class="ph'+(num?'':' por')+'" src="'+(photo(sl)||'images/'+sl+'.jpg')+'" alt="" onload="this.parentNode.classList.add(\'hasph\')" onerror="this.remove()"><label class="addph">📷 Photo<input type="file" accept="image/*" data-sl="'+sl+'" hidden></label>'+(photo(sl)?'<button class="rmph" data-rm="'+sl+'">Remove</button>':'')+'<div class="bt"><b>'+esc(title)+'</b><small>'+esc(sub)+'</small></div><span class="chip">'+dn+' / '+it.length+' watched</span></div>'}
 function grpHtml(b,it){return '<div class="grp">'+b+'<div class="gl">'+it.map(rowHtml).join("")+'</div></div>'}
 function rowHtml(x){var i=list.indexOf(x),on=seen.indexOf(x[4])>-1;
   return '<label class="row'+(on?" done":"")+'"><input type="checkbox" data-i="'+i+'"'+(on?" checked":"")+'><span>'+esc(x[0])+'</span><small>'+(x[1]==="m"?"Movie":"Show")+' · '+(x[1]==="s"?"~":"")+(x[2]/60).toFixed(1)+' h<br>'+x[3].slice(0,4)+'</small></label>'}
 function rows(){
  var v=vis(),b=base(),h="";
  if(msort==="phase"){[1,2,3,4,5,6].forEach(function(n){var it=v.filter(function(x){return phase(x[3])===n});if(!it.length)return;var P=PH[n];h+=grpHtml(banner("phase-"+n,P[3],P[4],P[0],P[1]+" · "+P[2],b.filter(function(x){return phase(x[3])===n}),n),it)})}
  else if(msort==="char"){ORDER.concat(["Other"]).forEach(function(g){var it=v.filter(function(x){return grp(x[0])===g});if(!it.length)return;var fl=b.filter(function(x){return grp(x[0])===g}),c=CI[g]||["#555",g.charAt(0)];h+=grpHtml(banner(slug(g),c[0],c[1],g,fl.length+" title"+(fl.length>1?"s":""),fl,""),it)})}
  else if(v.length)h='<div class="gl">'+v.map(rowHtml).join("")+'</div>';
  if(!h)h='<p class="empty">No matches.</p>';
  document.getElementById("ml").innerHTML=h;
  Array.prototype.forEach.call(document.querySelectorAll("#ml input[type=file]"),function(f){f.onchange=function(){var fl=f.files[0];if(!fl)return;var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){var k=Math.min(1,640/im.width),c=document.createElement("canvas");c.width=im.width*k;c.height=im.height*k;c.getContext("2d").drawImage(im,0,0,c.width,c.height);if(!lsSet("mcu-photo-"+f.dataset.sl,c.toDataURL("image/jpeg",.78)))toast("Photo didn’t fit in browser storage. Remove another photo first.");rows()};im.src=r.result};r.readAsDataURL(fl)}});
  Array.prototype.forEach.call(document.querySelectorAll("#ml [data-rm]"),function(b){b.onclick=function(){try{localStorage.removeItem("mcu-photo-"+b.dataset.rm)}catch(x){}rows()}});
  Array.prototype.forEach.call(document.querySelectorAll("#ml input[type=checkbox]"),function(c){c.onchange=function(){
   var t=list[+c.dataset.i][4],k=seen.indexOf(t);
   if(c.checked&&k<0)seen.push(t);if(!c.checked&&k>-1)seen.splice(k,1);
   persist();stats();rows()}});
 }
 var h='<h1>MARK <span>YOURS</span></h1><p class="sub">Tick what you have watched. Your counts update instantly and are saved in this browser.</p><div id="ms"></div><div id="bd"></div>';
 h+='<div class="ctl">'+["all","m","s"].map(function(k){return '<button class="tab'+(mf===k?" on":"")+'" data-f="'+k+'">'+(k==="all"?"All":k==="m"?"Movies":"Shows")+'</button>'}).join("")+'<button class="tab" id="ma" style="margin-left:auto">Mark all shown</button><button class="tab" id="mc">Clear all</button></div>';
 h+='<div class="ctl"><input id="mq" class="sbox" type="search" placeholder="Search titles or characters  ( / )" aria-label="Search titles" value="'+esc(mq)+'"><button class="tab'+(mh?" on":"")+'" id="mh" type="button">Hide watched</button><button class="tab" id="mshare" type="button">Share card</button></div>';
 h+='<div class="ctl"><b class="sub" style="margin:0">Sort by</b>'+[["phase","Phase"],["char","Character"],["rel","Release"]].map(function(k){return '<button class="tab'+(msort===k[0]?" on":"")+'" data-s="'+k[0]+'">'+k[1]+'</button>'}).join("")+'</div><div class="list" id="ml"></div>';
 h+='<details class="bk"><summary>Backup and sync across devices</summary><p class="sub" style="margin:8px 0">Your progress is stored in this browser only. Copy a link or code here and open or paste it on another device to carry it over. Banner photos are not included.</p><div class="ctl" style="margin:0 0 10px"><button class="tab" id="bl" type="button">Copy link</button><button class="tab" id="bc" type="button">Copy code</button></div><textarea id="bi" rows="3" placeholder="Paste a progress code or link here" aria-label="Progress code or link"></textarea><div class="ctl"><button class="tab" id="bimp" type="button">Import (replaces current)</button></div></details>';
 app.innerHTML=h;stats();rows();
 Array.prototype.forEach.call(app.querySelectorAll("[data-f]"),function(b){b.onclick=function(){mf=b.dataset.f;markPage()}});
 Array.prototype.forEach.call(app.querySelectorAll("[data-s]"),function(b){b.onclick=function(){msort=b.dataset.s;markPage()}});
 document.getElementById("mq").oninput=function(){mq=this.value;rows()};
 document.getElementById("mh").onclick=function(){mh=!mh;markPage()};
 document.getElementById("mshare").onclick=showCard;
 document.getElementById("ma").onclick=function(){vis().forEach(function(x){if(seen.indexOf(x[4])<0)seen.push(x[4])});persist();stats();rows()};
 document.getElementById("mc").onclick=function(){if(seen.length&&!confirm("Clear everything you have marked as watched?"))return;seen=[];persist();stats();rows()};
 function link(){return location.href.split("#")[0]+"#import="+progressCode()}
 document.getElementById("bl").onclick=function(){copyText(link(),"Link copied. Open it on your other device.")};
 document.getElementById("bc").onclick=function(){copyText(progressCode(),"Code copied")};
 document.getElementById("bimp").onclick=function(){
  var t=document.getElementById("bi").value.trim(),i=t.indexOf("import=");if(i>-1)t=t.slice(i+7);
  if(!readCode(t)){toast("That doesn’t look like a valid progress code");return}
  if(!confirm("Replace your current progress with the imported one?"))return;
  applyCode(t);checkBadges(loadW(),true);markPage();toast("Progress imported")};
}
// Opening a shared link (mark.html#import=CODE) offers to import it, on load or when pasted into the address bar
function tryImport(){
 if(!/^#import=/.test(location.hash))return false;
 var cd=location.hash.slice(8);
 try{history.replaceState(null,"",location.pathname+location.search)}catch(e){}
 if(readCode(cd)&&confirm("Replace your saved progress with the progress from this link?")){applyCode(cd);checkBadges(loadW(),true);return true}
 return false}
window.addEventListener("hashchange",function(){if(tryImport()){markPage();toast("Progress imported")}});
tryImport();
checkBadges(loadW(),true);
markPage();
