// The children's side: the story path, the page-by-page book and read-aloud. Also the view routing.
// Needs data.js, stories.js (and the later story files) and plan.js first.
(function(){
  var S=window.STORIES||[], KB=window.KB, byId={}, meta={};
  S.forEach(function(s){byId[s.id]=s});
  KB.all.forEach(function(s){meta[s.id]=s});
  function $(id){return document.getElementById(id)}
  function esc(x){return String(x).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;")}
  function two(en,sw){return '<span lang="en">'+esc(en)+'</span><span lang="sw">'+esc(sw)+'</span>'}
  function load(k,d){try{return localStorage.getItem(k)||d}catch(e){return d}}
  function save(k,v){try{localStorage.setItem(k,v)}catch(e){}}

  // One entry for each era in data.js: Swahili name and ground colour.
  var LANDS=[["Hapo mwanzo","#b5d873"],["Familia ya Mungu yaanza","#f0c674"],["Kutoka Misri","#f2ab7c"],["Makao mapya","#9fd39a"],
    ["Wafalme na nyimbo","#f5cf5b"],["Manabii wasema","#e9a58f"],["Mbali, kisha kurudi nyumbani","#8fcfc4"],["Yesu azaliwa","#a9bdf0"],
    ["Yesu afundisha na kusaidia","#a8d86f"],["Msalaba na kaburi tupu","#f3b0b5"],["Habari njema zaenea","#86cbe6"],["Barua na ulimwengu mpya","#f7d774"]];
  var STAR='<path class="star" d="m12 1.8 3.1 6.5 7.1.9-5.2 4.9 1.3 7.1L12 17.8l-6.3 3.4L7 14.1 1.8 9.2l7.1-.9z"/>';
  var PLAY='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3.5v17a1 1 0 0 0 1.5.9l14-8.5a1 1 0 0 0 0-1.8l-14-8.5A1 1 0 0 0 6 3.5z"/></svg>';
  var EAR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l6 5V4L7 9zm13-1.5v9a5 5 0 0 0 0-9zm0-4v2.2a7 7 0 0 1 0 12.6v2.2a9 9 0 0 0 0-17z"/></svg>';
  var STOP='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="3"/></svg>';
  var PAIR='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="5" r="3.4"/><path d="M2.5 21v-7a5.5 5.5 0 0 1 11 0v7z"/><circle cx="18" cy="11" r="2.6"/><path d="M14.8 21v-3a3.3 3.3 0 0 1 6.7 0v3z"/></svg>';

  // First visit: Swahili for a Swahili device, English for the rest.
  var lang=load("kb-lang","");
  if(["en","sw","both"].indexOf(lang)<0)lang=/^sw/i.test(navigator.language||"")?"sw":"en";
  var done={};
  load("kb-done","").split(",").forEach(function(i){if(byId[i])done[i]=1});
  var cur=0, at=0, pages=[];

  function guided(s){return meta[s.id].f.indexOf("p")>-1}
  // The small picture; falls back to the full one when it has not been made yet.
  function thumb(s){
    if(!s.img)return '<span class="ph"></span>';
    return '<img src="'+esc(s.img.replace(/^img\//,"img/small/"))+'" data-full="'+esc(s.img)+'" alt="" loading="lazy" width="440" height="330">';
  }
  document.addEventListener("error",function(e){
    var i=e.target, f=i.getAttribute&&i.getAttribute("data-full");
    if(f){i.removeAttribute("data-full");i.src=f}
  },true);
  function stop(s,now){
    return '<a class="stop'+(now?' now':'')+'" href="#story-'+s.id+'"><span class="im">'+thumb(s)+'<span class="num">'+s.id+'</span>'+
      (done[s.id]?'<svg class="won" viewBox="0 0 24 24" role="img" aria-label="★">'+STAR+'</svg>':'')+
      (guided(s)?'<span class="badge" title="With a grown-up / Pamoja na mtu mzima">'+PAIR+'</span>':'')+
      '</span><span class="name">'+two(s.en.title,s.sw.title)+'</span></a>';
  }

  // ---------- home ----------
  function renderHome(){
    if(!S.length)return;
    // the next story: the first one after the last story opened that has no star yet
    var last=+load("kb-last","0");
    var up=S.filter(function(s){return s.id>=last&&!done[s.id]})[0]||S.filter(function(s){return !done[s.id]})[0]||S[0];
    var hero=$("hero");
    hero.href="#story-"+up.id;
    hero.innerHTML=(up.img?'<img src="'+esc(up.img)+'" alt="">':'')+'<span class="cap"><span class="play">'+PLAY+'</span><b>'+two(up.en.title,up.sw.title)+'</b></span>';
    var ready=ERAS.map(function(e,i){return {e:e,i:i,s:S.filter(function(s){return meta[s.id].era===i})}}).filter(function(x){return x.s.length});
    $("lands").hidden=ready.length<2;
    $("lands").innerHTML=ready.map(function(x){return '<a href="#land-'+(x.i+1)+'">'+thumb(x.s[0])+'<span>'+two(x.e.n,LANDS[x.i][0])+'</span></a>'}).join("");
    $("path").innerHTML=ready.map(function(x,k){
      return '<section class="land" id="land-'+(x.i+1)+'" style="--g:'+LANDS[x.i][1]+'"><h2>'+two(x.e.n,LANDS[x.i][0])+'</h2><ol class="trail">'+
        x.s.map(function(s){return '<li>'+stop(s,s===up)+'</li>'}).join("")+'</ol>'+
        (k===ready.length-1?'<div class="soon">'+two("More stories are coming!","Hadithi nyingine zinakuja!")+'<br><a href="#stories">'+two("For grown-ups: every story in the Bible","Kwa wazazi: orodha ya hadithi zote")+'</a></div>':'')+'</section>';
    }).join("");
    trails();
  }
  // Lay the stories out like a board game: left to right, then right to left, on one path.
  function trails(){
    if($("v-home").hidden)return;
    [].forEach.call(document.querySelectorAll(".trail"),function(ol){
      var old=ol.querySelector(":scope > svg");if(old)old.remove();
      var w=ol.clientWidth, n=Math.max(2,Math.min(5,Math.floor(w/205))), li=ol.querySelectorAll("li");
      ol.style.setProperty("--n",n);
      [].forEach.call(li,function(x,i){var r=Math.floor(i/n),c=i%n;x.style.gridRow=r+1;x.style.gridColumn=(r%2?n-1-c:c)+1});
      var box=ol.getBoundingClientRect(), d="", px, py;
      [].forEach.call(li,function(x,i){
        var b=x.querySelector(".im").getBoundingClientRect(), X=b.left-box.left+b.width/2, Y=b.top-box.top+b.height/2;
        if(!i)d="M"+X+" "+Y;
        else if(i%n===0){var o=(Math.floor(i/n)%2?1:-1)*Math.min(w/n*.42,90);d+=" C"+(px+o)+" "+(py+30)+" "+(X+o)+" "+(Y-30)+" "+X+" "+Y}
        else d+=" L"+X+" "+Y;
        px=X;py=Y;
      });
      ol.insertAdjacentHTML("afterbegin",'<svg aria-hidden="true"><path class="edge" d="'+d+'"/><path class="sand" d="'+d+'"/></svg>');
    });
  }
  var rt;window.addEventListener("resize",function(){clearTimeout(rt);rt=setTimeout(trails,120)});
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(trails);

  // ---------- the book ----------
  function sentences(t){return t.match(/[\s\S]+?(?:[.!?]+["'”’)]*(?=\s|$)|$)/g).filter(Boolean)}
  function say(l,t){return '<p class="say" lang="'+l+'">'+sentences(t).map(function(x){return '<span>'+esc(x)+'</span>'}).join("")+'</p>'}
  function open(id){
    var s=byId[id], n=Math.max(s.en.text.length,s.sw.text.length);
    cur=id;at=0;save("kb-last",id);
    pages=[];
    for(var i=0;i<n;i++)pages.push({k:"text",en:s.en.text[i]||"",sw:s.sw.text[i]||""});
    pages.push({k:"ask",h:["Talk about it","Tuzungumze"],en:s.en.ask,sw:s.sw.ask});
    pages.push({k:"teach",h:["What God teaches us","Mungu anatufundisha nini"],en:s.en.teach,sw:s.sw.teach});
    pages.push({k:"end"});
    $("pic").innerHTML=s.img?'<img src="'+esc(s.img)+'" width="1200" height="'+s.h+'" alt="'+esc(s.alt)+'">':'';
    draw();
  }
  function after(){return S[S.indexOf(byId[cur])+1]}
  function draw(){
    var s=byId[cur], p=pages[at], h="", nx=after();
    $("page").className="page"+(p.k==="end"?" finish":"");
    if(p.k==="end"){
      done[cur]=1;save("kb-done",Object.keys(done).join(","));
      h='<svg class="big" viewBox="0 0 24 24" aria-hidden="true">'+STAR+'</svg><h2>'+two("The end. You got a star!","Mwisho. Umepata nyota!")+'</h2>'+
        (nx?stop(nx,true):'<p>'+two("More stories are coming!","Hadithi nyingine zinakuja!")+'</p>');
    }else{
      if(at===0)h='<h2>'+two(s.en.title,s.sw.title)+'</h2>'+(guided(s)?'<span class="badge">'+PAIR+two("With a grown-up","Pamoja na mtu mzima")+'</span>':'');
      if(p.h)h='<h2>'+two(p.h[0],p.h[1])+'</h2>';
      h+=say("en",p.en)+say("sw",p.sw);
      if(p.k==="teach")h+='<span class="ref">'+esc(meta[cur].r)+'</span>';
    }
    $("page").innerHTML=h;
    $("back").style.visibility=at?"visible":"hidden";
    $("next").style.visibility=p.k==="end"&&!nx?"hidden":"visible";
    $("dots").innerHTML=pages.map(function(_,i){return '<i'+(i===at?' class="on"':'')+'></i>'}).join("");
    voiceButton();
  }
  function turn(by,keep){
    if(!keep)hush();
    var to=at+by;
    if(to<0)return;
    if(to>=pages.length){var n=after();if(n)location.hash="story-"+n.id;return}
    at=to;draw();
    if($("page").getBoundingClientRect().top<0||window.scrollY>0)window.scrollTo(0,0);
  }
  $("next").addEventListener("click",function(){turn(1)});
  $("back").addEventListener("click",function(){turn(-1)});
  document.addEventListener("keydown",function(e){
    if($("v-read").hidden||e.altKey||e.ctrlKey||e.metaKey)return;
    if(e.key==="ArrowRight")turn(1);else if(e.key==="ArrowLeft")turn(-1);
  });
  var tx=null,ty;
  $("book").addEventListener("touchstart",function(e){tx=e.touches.length===1?e.touches[0].clientX:null;ty=e.touches[0].clientY},{passive:true});
  $("book").addEventListener("touchend",function(e){
    if(tx===null)return;
    var dx=e.changedTouches[0].clientX-tx, dy=e.changedTouches[0].clientY-ty;tx=null;
    if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5)turn(dx<0?1:-1);
  });

  // ---------- read aloud (the device's own voices) ----------
  var syn=window.speechSynthesis, reading=0, run=0, held;
  function voice(l){
    var v=syn&&window.SpeechSynthesisUtterance?syn.getVoices().filter(function(x){return x.lang.toLowerCase().indexOf(l)===0}):[];
    return v.filter(function(x){return x.default})[0]||v[0];
  }
  function spoken(){return (lang==="both"?["en","sw"]:[lang]).filter(voice)}
  function voiceButton(){
    var b=$("listen");
    b.hidden=pages[at]&&pages[at].k==="end"||!spoken().length;
    b.innerHTML=reading?STOP+two("Stop","Acha"):EAR+two("Read to me","Nisomee");
  }
  function hush(){run++;reading=0;if(syn)syn.cancel();[].forEach.call(document.querySelectorAll(".say .on"),function(x){x.className=""})}
  function read(){
    var me=++run, q=[];
    reading=1;voiceButton();
    spoken().forEach(function(l){
      if(at===0)q.push([l,byId[cur][l].title]);
      [].forEach.call(document.querySelectorAll('.say[lang="'+l+'"] span'),function(x){q.push([l,x.textContent,x])});
    });
    (function step(){
      if(me!==run)return;
      var x=q.shift();
      if(!x){
        // turn the page and go on, but stop at the question so the child can answer
        if(pages[at].k==="text"){turn(1,true);setTimeout(function(){if(me===run)read()},500)}
        else{reading=0;voiceButton()}
        return;
      }
      var u=held=new SpeechSynthesisUtterance(x[1].trim()), v=voice(x[0]);
      u.voice=v;u.lang=v.lang.replace("_","-");u.rate=.85;
      if(x[2]){x[2].className="on";x[2].scrollIntoView({block:"nearest"})}
      u.onend=function(){if(x[2])x[2].className="";step()};
      u.onerror=function(){if(me===run){hush();voiceButton()}};
      syn.speak(u);
    })();
  }
  $("listen").addEventListener("click",function(){if(reading){hush();voiceButton()}else{if(syn)syn.cancel();read()}});
  if(syn&&syn.addEventListener)syn.addEventListener("voiceschanged",voiceButton);
  window.addEventListener("pagehide",hush);

  // ---------- language and views ----------
  function setLang(l){
    hush();lang=l;save("kb-lang",l);
    document.body.setAttribute("data-lang",l);
    [].forEach.call(document.querySelectorAll("#langs button"),function(b){b.setAttribute("aria-pressed",b.getAttribute("data-l")===l?"true":"false")});
    var sw=l==="sw";
    document.documentElement.lang=sw?"sw":"en";
    $("to-home").setAttribute("aria-label",sw?"Hadithi zote":"All the stories");
    $("next").setAttribute("aria-label",sw?"Ukurasa unaofuata":"Next page");
    $("back").setAttribute("aria-label",sw?"Ukurasa uliopita":"Page before");
    voiceButton();trails();
  }
  $("langs").addEventListener("click",function(e){var b=e.target.closest("button");if(b)setLang(b.getAttribute("data-l"))});

  var GROWN=["stories","trees","about"], seen=0;
  function show(v){
    var g=GROWN.indexOf(v)>-1;
    document.body.classList.toggle("kid",!g);
    $("v-home").hidden=v!=="home";$("v-read").hidden=v!=="read";$("v-grown").hidden=!g;
    $("to-home").hidden=v==="home";$("to-grown").hidden=v!=="home";
    $("langs").hidden=g;
    GROWN.forEach(function(n){$("v-"+n).hidden=n!==v});
    [].forEach.call(document.querySelectorAll(".tabs a"),function(a){if(a.getAttribute("href")==="#"+v)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
  }
  function jump(el){el.scrollIntoView({behavior:"instant"})}
  function route(){
    var h=location.hash.slice(1), m=h.match(/^story-(\d+)$/), t;
    hush();
    if(m&&byId[+m[1]]){show("read");open(seen=+m[1]);window.scrollTo({top:0,behavior:"instant"});return}
    if(/^tree-T\d$/.test(h)){show("trees");if($(h))jump($(h));return}
    if(GROWN.indexOf(h)>-1){show(h);window.scrollTo({top:0,behavior:"instant"});return}
    show("home");renderHome();
    if(/^land-\d+$/.test(h)&&$(h))jump($(h));
    // coming back from a story: show its place on the path
    else if(seen&&(t=document.querySelector('.trail a[href="#story-'+seen+'"]'))){t.scrollIntoView({block:"center",behavior:"instant"});t.focus({preventScroll:true})}
    seen=0;
  }
  $("ready").textContent=S.length+" of "+KB.all.length+" stories are ready to read.";
  window.addEventListener("hashchange",route);
  setLang(lang);route();
})();
