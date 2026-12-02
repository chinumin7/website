// Mark yours page
var msort="phase";
var mf="all";
function markPage(){
 var list=WORKS.filter(function(w){return w[3]<=todayStr()}).sort(function(a,b){return a[3]<b[3]?-1:a[3]>b[3]?1:0});
 var seen=loadW();
 function stats(){
  var w=list.filter(function(x){return seen.indexOf(x[0])>-1}),n=list.length-w.length;
  var wm=w.filter(function(x){return x[1]==="m"}).length,ws=w.length-wm;
  var hw=sumM(w)/60,hl=sumM(list)/60-hw,pct=Math.round(100*w.length/list.length);
  document.getElementById("ms").innerHTML='<div class="stats"><div class="stat"><b>'+w.length+' / '+list.length+'</b><span>Watched</span></div><div class="stat"><b>'+n+'</b><span>Still to watch</span></div><div class="stat"><b>'+hw.toFixed(1)+' h</b><span>Hours watched</span></div><div class="stat"><b>'+hl.toFixed(1)+' h</b><span>Hours left</span></div></div><p class="sub" style="margin:0">'+wm+' movies and '+ws+' shows watched · '+pct+'% complete</p><div class="bar"><i style="width:'+pct+'%"></i></div>';
 }
 function vis(){return list.filter(function(x){return mf==="all"||x[1]===mf})}
 function photo(sl){try{return localStorage.getItem("mcu-photo-"+sl)}catch(e){return null}}
 function slug(t){return t.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}
 function banner(sl,col,g,title,sub,it,num){
  var dn=it.filter(function(x){return seen.indexOf(x[0])>-1}).length;
  var art=SYM[g]?'<svg class="art" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width=".6" stroke-linejoin="round" stroke-linecap="round"><path d="'+SYM[g]+'"/></svg>':'<div class="art big">'+esc(g)+'</div>';
  return '<div class="ban" style="background:radial-gradient(circle at 85% 15%,'+col+' 0,transparent 65%),linear-gradient(135deg,'+col+',#0b0b12 90%)">'+art+(num?'<div class="num">'+num+'</div>':'')+'<img class="ph'+(num?'':' por')+'" src="'+(photo(sl)||'images/'+sl+'.jpg')+'" alt="" onload="this.parentNode.classList.add(\'hasph\')" onerror="this.remove()"><label class="addph">📷 Photo<input type="file" accept="image/*" data-sl="'+sl+'" hidden></label>'+(photo(sl)?'<button class="rmph" data-rm="'+sl+'">Remove</button>':'')+'<div class="bt"><b>'+esc(title)+'</b><small>'+esc(sub)+'</small></div><span class="chip">'+dn+' / '+it.length+' watched</span></div>'}
 function grpHtml(b,it){return '<div class="grp">'+b+'<div class="gl">'+it.map(rowHtml).join("")+'</div></div>'}
 function rowHtml(x){var i=list.indexOf(x),on=seen.indexOf(x[0])>-1;
   return '<label class="row'+(on?" done":"")+'"><input type="checkbox" data-i="'+i+'"'+(on?" checked":"")+'><span>'+esc(x[0])+'</span><small>'+(x[1]==="m"?"Movie":"Show")+' · '+(x[1]==="s"?"~":"")+(x[2]/60).toFixed(1)+' h<br>'+x[3].slice(0,4)+'</small></label>'}
 function rows(){
  var v=vis(),h="";
  if(msort==="phase"){[1,2,3,4,5,6].forEach(function(n){var it=v.filter(function(x){return phase(x[3])===n});if(!it.length)return;var P=PH[n];h+=grpHtml(banner("phase-"+n,P[3],P[4],P[0],P[1]+" · "+P[2],it,n),it)})}
  else if(msort==="char"){ORDER.concat(["Other"]).forEach(function(g){var it=v.filter(function(x){return grp(x[0])===g});if(!it.length)return;var c=CI[g]||["#555",g.charAt(0)];h+=grpHtml(banner(slug(g),c[0],c[1],g,it.length+" title"+(it.length>1?"s":""),it,""),it)})}
  else h='<div class="gl">'+v.map(rowHtml).join("")+'</div>';
  document.getElementById("ml").innerHTML=h;
  Array.prototype.forEach.call(document.querySelectorAll("#ml input[type=file]"),function(f){f.onchange=function(){var fl=f.files[0];if(!fl)return;var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){var k=Math.min(1,700/im.width),c=document.createElement("canvas");c.width=im.width*k;c.height=im.height*k;c.getContext("2d").drawImage(im,0,0,c.width,c.height);try{localStorage.setItem("mcu-photo-"+f.dataset.sl,c.toDataURL("image/jpeg",.82))}catch(e){}rows()};im.src=r.result};r.readAsDataURL(fl)}});
  Array.prototype.forEach.call(document.querySelectorAll("#ml [data-rm]"),function(b){b.onclick=function(){try{localStorage.removeItem("mcu-photo-"+b.dataset.rm)}catch(x){}rows()}});
  Array.prototype.forEach.call(document.querySelectorAll("#ml input[type=checkbox]"),function(c){c.onchange=function(){
   var t=list[+c.dataset.i][0],k=seen.indexOf(t);
   if(c.checked&&k<0)seen.push(t);if(!c.checked&&k>-1)seen.splice(k,1);
   saveW(seen);stats();rows()}});
 }
 var h='<h1>MARK <span>YOURS</span></h1><p class="sub">Tick what you have watched. Your counts update instantly and are saved in this browser.</p><div id="ms"></div>';
 h+='<div class="ctl">'+["all","m","s"].map(function(k){return '<button class="tab'+(mf===k?" on":"")+'" data-f="'+k+'">'+(k==="all"?"All":k==="m"?"Movies":"Shows")+'</button>'}).join("")+'<button class="tab" id="ma" style="margin-left:auto">Mark all shown</button><button class="tab" id="mc">Clear all</button></div><div class="ctl"><b class="sub" style="margin:0">Sort by</b>'+[["phase","Phase"],["char","Character"],["rel","Release"]].map(function(k){return '<button class="tab'+(msort===k[0]?" on":"")+'" data-s="'+k[0]+'">'+k[1]+'</button>'}).join("")+'</div><div class="list" id="ml"></div>';
 app.innerHTML=h;stats();rows();
 Array.prototype.forEach.call(app.querySelectorAll("[data-f]"),function(b){b.onclick=function(){mf=b.dataset.f;markPage()}});
 Array.prototype.forEach.call(app.querySelectorAll("[data-s]"),function(b){b.onclick=function(){msort=b.dataset.s;markPage()}});
 document.getElementById("ma").onclick=function(){vis().forEach(function(x){if(seen.indexOf(x[0])<0)seen.push(x[0])});saveW(seen);stats();rows()};
 document.getElementById("mc").onclick=function(){seen=[];saveW(seen);stats();rows()};
}
markPage();
