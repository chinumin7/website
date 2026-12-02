// Browse page
function home(q){
 q=(q||"").toLowerCase();
 var list=DATA.filter(function(c){return (c.name+" "+c.variants.map(function(v){return v.n}).join(" ")).toLowerCase().indexOf(q)>-1});
 var h='<h1>MCU <span>CODEX</span></h1><p class="sub">Every character, every variant. Pick one to see origin, fate, relationships and comic debut.</p>';
 h+='<input id="q" placeholder="Search characters or variants" value="'+esc(q)+'">';
 h+='<div class="grid">'+list.map(function(c){return '<a class="card" href="#'+c.id+'"><b>'+esc(c.name)+'</b><small>'+esc(c.blurb)+' · '+c.variants.length+' variant'+(c.variants.length>1?"s":"")+'</small></a>'}).join("")+'</div>';
 if(!list.length)h+='<p class="empty">No matches.</p>';
 h+='<p class="note">Starter set of characters. Details are summarized from public sources; double-check before publishing.</p>';
 app.innerHTML=h;
 var i=document.getElementById("q");
 i.addEventListener("input",function(){var p=i.selectionStart;home(i.value);var n=document.getElementById("q");n.focus();n.setSelectionRange(p,p)});
}
function detail(c){
 var v=c.variants[vi]||c.variants[0];
 var h='<a class="back" href="browse.html">← All characters</a><h1>'+esc(c.name)+'</h1><p class="sub">'+esc(c.blurb)+'</p>';
 h+='<div class="tabs">'+c.variants.map(function(x,i){return '<button class="tab'+(i===vi?" on":"")+'" data-i="'+i+'">'+esc(x.n)+'</button>'}).join("")+'</div>';
 h+='<span class="tag">Variant</span><h2 style="margin:2px 0 0">'+esc(v.n)+'</h2>';
 h+='<div class="sec"><h3>Origin</h3><p>'+esc(v.origin)+'</p></div>';
 h+='<div class="sec"><h3>Fate</h3><p>'+esc(v.fate)+'</p></div>';
 h+='<div class="sec"><h3>Personal relationships</h3><ul>'+v.rel.map(function(r){return "<li>"+esc(r)+"</li>"}).join("")+'</ul></div>';
 h+='<div class="sec"><h3>First comic appearance</h3><p>'+esc(v.comic)+'</p></div>';
 app.innerHTML=h;
 Array.prototype.forEach.call(app.querySelectorAll(".tab"),function(b){b.onclick=function(){vi=+b.dataset.i;detail(c)}});
}
function route(){
 var id=location.hash.slice(1);vi=0;
 var c=DATA.filter(function(x){return x.id===id})[0];
 if(c)detail(c);else home("");
 window.scrollTo(0,0);
}
window.addEventListener("hashchange",route);route();
