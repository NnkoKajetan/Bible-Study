// The grown-ups' side: the scrolling timeline, the family trees and a few counts.
// Needs data.js first. Gives window.KB (every story, numbered, and the date label) to reader.js.
(function(){
  function $(id){return document.getElementById(id)}
  function esc(x){return String(x).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;")}
  // number every story in time order within its era
  var all=[], id=0;
  ERAS.forEach(function(e,ei){
    e.s=e.s.map(function(s,k){return {t:s[0],r:s[1],y:s[2],f:s[3],k:k}}).sort(function(a,b){return a.y-b.y||a.k-b.k});
    e.s.forEach(function(s){s.id=++id;s.era=ei;s.tree=(s.f.match(/T\d/)||[])[0]||null;all.push(s)});
  });
  function num(n){return n<1000?String(n):String(n).replace(/(\d)(?=(\d{3})+$)/g,"$1,")}
  // [number, words around it] for a year: AM = years from creation in era 1, else BC and AD
  function when(y,am){
    y=Math.round(y);
    if(am)return y<1?["Day 1","of creation"]:[y,"years from creation"];
    return y<=0?[-y||1,"BC"]:[y,"AD"];
  }
  function dateLabel(s){var w=when(s.y,ERAS[s.era].am);return ERAS[s.era].am?w.join(" "):"about "+w.join(" ")}
  window.KB={all:all,dateLabel:dateLabel};

  // A ground colour for each era, by day and by night. The children's path uses the same ones.
  var DAY=["#b5d873","#f0c674","#f2ab7c","#9fd39a","#f5cf5b","#e9a58f","#8fcfc4","#a9bdf0","#a8d86f","#f3b0b5","#86cbe6","#f7d774"];
  var NIGHT=["#1d4a3c","#5a2f45","#6b3030","#1c4f4a","#4a3a7a","#6a2c44","#16505a","#2f3f86","#255238","#6a2b52","#134f72","#5b3a6b"];
  var GROUND=KB.ground=DAY.map(function(d,i){return "light-dark("+d+","+NIGHT[i]+")"});
  var byId={};(window.STORIES||[]).forEach(function(s){byId[s.id]=s});
  var ready=all.filter(function(s){return byId[s.id]}).length;
  [].forEach.call(document.querySelectorAll("[data-n]"),function(x){x.textContent={all:all.length,ready:ready,trees:Object.keys(TREES).length}[x.getAttribute("data-n")]});

  // ---------- timeline: one block for each year, with its stories ----------
  var PAIR=KB.pair='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="5" r="3.4"/><path d="M2.5 21v-7a5.5 5.5 0 0 1 11 0v7z"/><circle cx="18" cy="11" r="2.6"/><path d="M14.8 21v-3a3.3 3.3 0 0 1 6.7 0v3z"/></svg>';
  function item(s){
    var b=byId[s.id], pic=b&&b.img?'<img src="'+esc(b.img.replace(/^img\//,"img/small/"))+'" data-full="'+esc(b.img)+'" alt="" width="440" height="330" loading="lazy">':'';
    var words='<span class="w"><b>'+esc(s.t)+'</b><span class="r">'+esc(s.r)+'</span></span>';
    var tags=(s.f.indexOf("p")>-1?'<span class="tag">'+PAIR+'With a grown-up</span>':'')+(s.f.indexOf("u")>-1?'<span class="tag">Date uncertain</span>':'')+
      (s.tree?'<a class="tag" href="#tree-'+s.tree+'">Family tree</a>':'');
    return '<li id="s-'+s.id+'"'+(b?' class="ok"':'')+'>'+(b?'<a class="go" href="#story-'+s.id+'">'+pic+words+'</a>':words)+(tags?'<span class="tags">'+tags+'</span>':'')+'</li>';
  }
  var side=0;
  $("time").innerHTML=ERAS.map(function(e,ei){
    var years=[], last=null;
    e.s.forEach(function(s){if(!last||last.y!==s.y)years.push(last={y:s.y,s:[]});last.s.push(s)});
    return '<section class="era" id="era-'+(ei+1)+'"><header><h2>'+esc(e.n)+'</h2><p>'+esc(e.b)+', '+e.s.length+' stories</p></header><ol class="years">'+
      years.map(function(y,k){
        var gap=k?y.y-years[k-1].y:0, w=when(y.y,e.am), unsure=!e.am;
        return '<li class="yr '+(side++%2?"l":"r")+'" style="--gap:'+Math.round(Math.min(Math.sqrt(gap)*9,170))+'px">'+
          (gap>=40?'<span class="later">'+num(gap)+' years later</span>':'')+
          '<h3 class="when">'+(unsure?'<small>about</small> ':'')+w[0]+' <small>'+w[1]+'</small></h3><ul class="ev">'+y.s.map(item).join("")+'</ul></li>';
      }).join("")+'</ol></section>';
  }).join("");
  $("eras").innerHTML=ERAS.map(function(e,i){return '<li><a href="#era-'+(i+1)+'" style="--g:'+GROUND[i]+'">'+esc(e.n)+'</a></li>'}).join("");

  // ---------- plot the stories while the page scrolls ----------
  var box=$("time"), bar=$("bar"), map=$("map"), head=$("head"), still=matchMedia("(prefers-reduced-motion:reduce)");
  var ev=[], eras=[], geo={}, at=-1, eraNow=-1, NS="http://www.w3.org/2000/svg";
  // the path winds gently: its x at a height y in the timeline
  function x(y){return geo.cx+geo.a*Math.sin(y/geo.wave)}
  function top(el){return el.getBoundingClientRect().top-geo.top}
  function layout(){
    if(!box.offsetParent)return;
    var r=box.getBoundingClientRect(), wide=innerWidth>=860;
    geo={top:r.top,page:r.top+scrollY,left:r.left,cx:wide?r.width/2:24,a:wide?36:8,wave:wide?260:120};
    var gut=wide?80:36;
    ev=[].map.call(box.querySelectorAll(".ev>li"),function(el,i){
      var b=el.getBoundingClientRect(), y=b.top-geo.top+Math.min(b.height/2,48), off=x(y)-geo.cx, left=wide&&el.parentNode.parentNode.classList.contains("l");
      return {el:el,y:y,s:all[i],w:gut+(left?off:-off)};
    });
    ev.forEach(function(e){e.el.style.setProperty("--w",e.w+"px")});
    eras=[].map.call(box.querySelectorAll(".era"),function(el){
      var y0=top(el), h=el.offsetHeight, d="", svg=el.querySelector("svg.line");
      for(var y=0;y<=h+20;y+=20)d+=(y?"L":"M")+x(y0+y).toFixed(1)+" "+y;
      if(!svg){svg=document.createElementNS(NS,"svg");svg.setAttribute("class","line");svg.setAttribute("aria-hidden","true");el.prepend(svg)}
      svg.innerHTML='<path class="all" d="'+d+'"/><path class="done" d="'+d+'"/>';
      return {y:y0,h:h,done:svg.lastChild};
    });
    at=-1;scroll();
  }
  function scroll(){
    if(!box.offsetParent||!ev.length)return;
    var vh=innerHeight, y=scrollY+vh*.62-geo.page, all_=still.matches, i=0, lo=0, hi=ev.length;
    while(lo<hi){var m=lo+hi>>1;if(ev[m].y<=y)lo=m+1;else hi=m}
    i=lo;
    eras.forEach(function(e){var d=all_?e.h+20:Math.max(0,Math.min(e.h+20,y-e.y));if(d!==e.d){e.d=d;e.done.style.clipPath="inset(-20px -60px "+(e.h+20-d)+"px -60px)"}});
    if(i!==at){
      ev.forEach(function(e,k){var on=all_||k<i;if(on!==e.on){e.on=on;e.el.classList.toggle("on",on)}});
      at=i;drawMap();
    }
    var inside=y>0&&y<box.offsetHeight;
    bar.classList.toggle("show",inside);
    head.toggleAttribute("hidden",!inside||all_);
    if(inside)head.style.transform="translate("+(geo.left+x(y))+"px,"+vh*.62+"px)";
    // the year runs on between two stories
    var a=ev[Math.max(0,i-1)], b=ev[Math.min(i,ev.length-1)], A=ERAS[a.s.era], Y=a.s.y;
    if(b!==a&&!!A.am===!!ERAS[b.s.era].am&&b.y>a.y)Y+=(b.s.y-a.s.y)*Math.max(0,Math.min(1,(y-a.y)/(b.y-a.y)));
    var w=when(Y,A.am);
    $("year").innerHTML=w[0]+" <small>"+w[1]+"</small>";
    var n=0;eras.forEach(function(e,k){if(y>=e.y)n=k});
    if(n!==eraNow){eraNow=n;$("era-name").textContent=ERAS[n].n}
    document.documentElement.style.setProperty("--g",GROUND[y<0?0:n]);
  }
  function drawMap(){
    var w=map.clientWidth, h=map.clientHeight, r=devicePixelRatio||1, c=map.getContext("2d"), step=w/all.length;
    if(!w)return;
    map.width=w*r;map.height=h*r;c.scale(r,r);
    var ink=getComputedStyle(document.body).color, night=getComputedStyle(document.documentElement).colorScheme==="dark";
    all.forEach(function(s,k){
      var on=still.matches||k<at;
      c.globalAlpha=1;c.fillStyle=(night?NIGHT:DAY)[s.era];c.fillRect(k*step,0,step+.5,h);
      c.fillStyle=ink;c.globalAlpha=on?1:.22;
      var t=on?h*.72:h*.34;c.fillRect(k*step+step*.2,h-t,Math.max(step*.55,.7),t);
    });
    c.globalAlpha=1;
  }
  function go(el,then){
    var r=el.getBoundingClientRect();
    scrollTo({top:scrollY+r.top-innerHeight*.45,behavior:"instant"});
    if(then){el.classList.add("found");setTimeout(function(){el.classList.remove("found")},2400)}
  }
  function scrub(e){var b=map.getBoundingClientRect(), k=Math.floor(Math.max(0,Math.min(.9999,(e.clientX-b.left)/b.width))*all.length);go(ev[k].el)}
  map.addEventListener("pointerdown",function(e){map.setPointerCapture(e.pointerId);scrub(e)});
  map.addEventListener("pointermove",function(e){if(e.buttons)scrub(e)});

  var tick=0;
  addEventListener("scroll",function(){if(!tick)tick=requestAnimationFrame(function(){tick=0;scroll()})},{passive:true});
  if(window.ResizeObserver){var ro=new ResizeObserver(function(){layout()});ro.observe(box)}
  addEventListener("resize",layout);
  KB.layout=layout;

  // ---------- search ----------
  var q=$("q"), hits=$("hits");
  function find(){
    var t=q.value.trim().toLowerCase();
    var r=t?all.filter(function(s){return (s.t+" "+s.r).toLowerCase().indexOf(t)>-1}):[];
    hits.hidden=!t;
    hits.innerHTML=r.slice(0,40).map(function(s){return '<li><button type="button" data-s="'+s.id+'"><b>'+esc(s.t)+'</b><span>'+esc(s.r)+', '+esc(dateLabel(s))+'</span></button></li>'}).join("")||
      '<li class="none">No story matches. Try a name such as Moses, or a book such as Acts.</li>';
    if(r.length>40)hits.innerHTML+='<li class="none">'+(r.length-40)+' more. Type a little more to narrow the list.</li>';
  }
  q.addEventListener("input",find);q.addEventListener("focus",find);
  hits.addEventListener("click",function(e){var b=e.target.closest("button");if(b){hits.hidden=true;go($("s-"+b.getAttribute("data-s")),true)}});
  document.addEventListener("click",function(e){if(!e.target.closest(".find"))hits.hidden=true});
  document.addEventListener("keydown",function(e){if(e.key==="Escape")hits.hidden=true});

  // ---------- family trees ----------
  function parse(txt){
    var root={kids:[]}, stack=[{d:-1,n:root}];
    txt.split("\n").forEach(function(line){
      if(!line.trim())return;
      var d=line.match(/^ */)[0].length/2, node={names:line.trim().split(" > "),kids:[]};
      while(stack[stack.length-1].d>=d)stack.pop();
      stack[stack.length-1].n.kids.push(node);stack.push({d:d,n:node});
    });
    return root.kids;
  }
  function tree(nodes){
    return "<ul>"+nodes.map(function(n){
      return '<li><span class="node">'+n.names.map(function(x){return "<span>"+esc(x)+"</span>"}).join('<i aria-label="father of"></i>')+"</span>"+(n.kids.length?tree(n.kids):"")+"</li>";
    }).join("")+"</ul>";
  }
  $("treebox").innerHTML=Object.keys(TREES).map(function(k){
    var T=TREES[k], uses=all.filter(function(s){return s.tree===k}), g=GROUND[uses.length?uses[0].era:0];
    return '<section class="tree" id="tree-'+k+'" style="--g:'+g+'"><header><h2>'+esc(T.t)+'</h2><p>'+esc(T.r)+'</p>'+
      '<p class="uses">'+uses.map(function(s){return byId[s.id]?'<a href="#story-'+s.id+'">'+esc(s.t)+'</a>':'<span>'+esc(s.t)+'</span>'}).join("")+'</p></header>'+
      '<div class="tree-wrap">'+tree(parse(T.x))+'</div></section>';
  }).join("");
})();
