// Home page
function welcome(){
 var now=new Date(),today=now.getFullYear()+"-"+("0"+(now.getMonth()+1)).slice(-2)+"-"+("0"+now.getDate()).slice(-2);
 var out=WORKS.filter(function(w){return w[3]<=today}),up=WORKS.filter(function(w){return w[3]>today}).sort(function(a,b){return a[3]<b[3]?-1:1});
 var mv=out.filter(function(w){return w[1]==="m"}),sh=out.filter(function(w){return w[1]==="s"});
 var hm=sumM(mv)/60,hs=sumM(sh)/60;
 var h='<div class="hero"><h1>MCU <span>CODEX</span></h1><p class="sub">Welcome. Every hero, every variant, and the whole universe by the numbers.</p></div>';
 var sn=loadW(),wm=mv.filter(function(w){return sn.indexOf(w[0])>-1}),ws=sh.filter(function(w){return sn.indexOf(w[0])>-1});
 var hw=(sumM(wm)+sumM(ws))/60,ht=hm+hs,pc=Math.round(100*(wm.length+ws.length)/out.length);
 h+='<div class="stats"><div class="stat"><b data-to="'+(mv.length-wm.length)+'" data-d="0">0</b><span>Movies to watch<br>of '+mv.length+' total</span></div><div class="stat"><b data-to="'+(sh.length-ws.length)+'" data-d="0">0</b><span>Shows to watch<br>of '+sh.length+' total</span></div><div class="stat"><b data-to="'+(ht-hw)+'" data-d="1">0</b><span>Hours to watch<br>of '+ht.toFixed(1)+' h total</span></div></div>';
 h+='<div class="bar"><i style="width:'+pc+'%"></i></div><p class="sub" style="text-align:center;margin-top:10px">'+(wm.length+ws.length?'Watched so far: '+wm.length+' movies · '+ws.length+' shows · '+hw.toFixed(1)+' h ('+pc+'%)':'Nothing marked yet. Tick titles in Mark yours to track your progress.')+'</p><p class="note" style="text-align:center;margin-top:4px">Out so far: '+mv.length+' movies and '+sh.length+' shows ('+ht.toFixed(1)+' h). Totals update automatically with release dates.</p>';
 if(up.length){var d=Math.ceil((new Date(up[0][3]+"T00:00:00")-now)/864e5);h+='<p style="text-align:center"><span class="tag">Next up</span><br><b>'+esc(up[0][0])+'</b> · '+(d<=0?"today":"in "+d+" day"+(d>1?"s":""))+'</p>'}
 h+='<div class="btns"><a class="btn" href="browse.html">Browse characters</a><a class="btn alt" href="mark.html">Mark yours</a></div>';
 h+='<details><summary>See every movie and show counted</summary><div class="tw"><table><tr><th>Title</th><th>Type</th><th>Runtime</th><th>Release</th></tr>'+WORKS.map(function(w){return '<tr><td>'+esc(w[0])+'</td><td>'+(w[1]==="m"?"Movie":"Show")+'</td><td>'+(w[1]==="s"?"~":"")+(w[2]/60).toFixed(1)+' h</td><td>'+w[3]+(w[3]>today?" (upcoming)":"")+'</td></tr>'}).join("")+'</table></div></details>';
 h+='<p class="note">Movie runtimes are standard theatrical lengths. Show runtimes are approximate totals. To update, add or fix a row in the WORKS list and everything recalculates.</p>';
 app.innerHTML=h;
 Array.prototype.forEach.call(app.querySelectorAll(".stat b"),function(b){countUp(b,+b.dataset.to,+b.dataset.d)});
}
welcome();
