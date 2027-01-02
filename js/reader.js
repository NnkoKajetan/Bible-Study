// The children's side: the story path, the full-screen book and read-aloud. Also the view routing.
// Needs data.js, stories.js (and the later story files), audio.js and plan.js first.
(function(){
  var S=window.STORIES||[], KB=window.KB, PAIR=KB.pair, byId={}, meta={};
  S.forEach(function(s){byId[s.id]=s});
  KB.all.forEach(function(s){meta[s.id]=s});
  function $(id){return document.getElementById(id)}
  function esc(x){return String(x).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;")}
  function load(k,d){try{return localStorage.getItem(k)||d}catch(e){return d}}
  function save(k,v){try{localStorage.setItem(k,v)}catch(e){}}

  // Every word of the children's side, in each language.
  var W={
    en:{title:"Kids' Bible Storybook",grown:"Grown-ups",more:"More stories are coming!",all:"For grown-ups: every story on a timeline",pair:"With a grown-up",ask:"Talk about it",teach:"What God teaches us",end:"The end. You got a star!",read:"Read to me",stop:"Stop",next:"Go on",back:"Go back",home:"All the stories",full:"Full screen",
      lands:ERAS.map(function(e){return e.n})},
    sw:{title:"Hadithi za Biblia za Watoto",grown:"Wazazi",more:"Hadithi nyingine zinakuja!",all:"Kwa wazazi: hadithi zote kwa mfuatano wa wakati",pair:"Pamoja na mtu mzima",ask:"Tuzungumze",teach:"Mungu anatufundisha nini",end:"Mwisho. Umepata nyota!",read:"Nisomee",stop:"Acha",next:"Endelea",back:"Rudi nyuma",home:"Hadithi zote",full:"Skrini nzima",
      lands:["Hapo mwanzo","Familia ya Mungu yaanza","Kutoka Misri","Makao mapya","Wafalme na nyimbo","Manabii wasema","Mbali, kisha kurudi nyumbani","Yesu azaliwa","Yesu afundisha na kusaidia","Msalaba na kaburi tupu","Habari njema zaenea","Barua na ulimwengu mpya"]},
    ar:{title:"قصص الكتاب المقدس للأطفال",grown:"للكبار",more:"قصص أخرى قادمة!",all:"للكبار: كل القصص على خط الزمن",pair:"مع شخص كبير",ask:"لنتحدث معًا",teach:"ماذا يعلّمنا الله",end:"النهاية. حصلت على نجمة!",read:"اقرأ لي",stop:"توقف",next:"التالي",back:"السابق",home:"كل القصص",full:"ملء الشاشة",notyet:"هذه القصة ليست بالعربية بعد.",
      lands:["في البدء","بداية عائلة الله","الخروج من مصر","وطن جديد","ملوك وترانيم","الأنبياء يتكلمون","السبي والعودة إلى الوطن","ميلاد يسوع","يسوع يعلّم ويساعد","الصليب والقبر الفارغ","انتشار البشارة","الرسائل والعالم الجديد"]}
  };
  var STAR='<path class="star" d="m12 1.8 3.1 6.5 7.1.9-5.2 4.9 1.3 7.1L12 17.8l-6.3 3.4L7 14.1 1.8 9.2l7.1-.9z"/>';
  var PLAY='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3.5v17a1 1 0 0 0 1.5.9l14-8.5a1 1 0 0 0 0-1.8l-14-8.5A1 1 0 0 0 6 3.5z"/></svg>';
  var EAR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l6 5V4L7 9zm13-1.5v9a5 5 0 0 0 0-9zm0-4v2.2a7 7 0 0 1 0 12.6v2.2a9 9 0 0 0 0-17z"/></svg>';
  var STOP='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="3"/></svg>';


  // Arabic shows once at least one story has Arabic text.
  var LANGS=["en","sw"].concat(S.some(function(s){return s.ar})?["ar"]:[]);
  var lang=load("kb-lang","");
  if(LANGS.indexOf(lang)<0){lang=(navigator.language||"en").slice(0,2).toLowerCase();if(LANGS.indexOf(lang)<0)lang="en"}
  var done={};
  load("kb-done","").split(",").forEach(function(i){if(byId[i])done[i]=1});
  var cur=0, at=0, pages=[];

  function rtl(){return lang==="ar"}
  // the language a story shows in: English until its text in the chosen language is written
  function L(s){return s[lang]?lang:"en"}
  function attr(l){return ' lang="'+l+'" dir="'+(l==="ar"?"rtl":"ltr")+'"'}
  function n(x){return rtl()?x.toLocaleString("ar-EG"):String(x)}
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
    var l=L(s);
    return '<a class="stop'+(now?' now':'')+'" href="#story-'+s.id+'"><span class="im">'+thumb(s)+'<span class="num">'+n(s.id)+'</span>'+
      (done[s.id]?'<svg class="won" viewBox="0 0 24 24" role="img" aria-label="★">'+STAR+'</svg>':'')+
      (guided(s)?'<span class="badge" title="'+esc(W[lang].pair)+'">'+PAIR+'</span>':'')+
      '</span><span class="name"'+attr(l)+'>'+esc(s[l].title)+'</span></a>';
  }

  // ---------- home ----------
  function renderHome(){
    if(!S.length)return;
    // the next story: the first one after the last story opened that has no star yet
    var last=+load("kb-last","0"), T=W[lang];
    var up=S.filter(function(s){return s.id>=last&&!done[s.id]})[0]||S.filter(function(s){return !done[s.id]})[0]||S[0];
    $("title").textContent=T.title;
    $("hero").href="#story-"+up.id;
    $("hero").innerHTML=(up.img?'<img src="'+esc(up.img)+'" alt="">':'')+'<span class="cap"><span class="play">'+PLAY+'</span><b'+attr(L(up))+'>'+esc(up[L(up)].title)+'</b></span>';
    var ready=ERAS.map(function(e,i){return {i:i,s:S.filter(function(s){return meta[s.id].era===i})}}).filter(function(x){return x.s.length});
    $("lands").hidden=ready.length<2;
    $("lands").innerHTML=ready.map(function(x){return '<a href="#land-'+(x.i+1)+'">'+thumb(x.s[0])+'<span>'+esc(T.lands[x.i])+'</span></a>'}).join("");
    $("path").innerHTML=ready.map(function(x,k){
      return '<section class="land" id="land-'+(x.i+1)+'" style="--g:'+KB.ground[x.i]+'"><h2>'+esc(T.lands[x.i])+'</h2><ol class="trail">'+
        x.s.map(function(s){return '<li>'+stop(s,s===up)+'</li>'}).join("")+'</ol>'+
        (k===ready.length-1?'<div class="soon">'+esc(T.more)+'<br><a href="#stories">'+esc(T.all)+'</a></div>':'')+'</section>';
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
        else if(i%n===0){var o=(Math.floor(i/n)%2?1:-1)*(rtl()?-1:1)*Math.min(w/n*.42,90);d+=" C"+(px+o)+" "+(py+30)+" "+(X+o)+" "+(Y-30)+" "+X+" "+Y}
        else d+=" L"+X+" "+Y;
        px=X;py=Y;
      });
      ol.insertAdjacentHTML("afterbegin",'<svg aria-hidden="true"><path class="edge" d="'+d+'"/><path class="sand" d="'+d+'"/></svg>');
    });
  }
  var rt;window.addEventListener("resize",function(){clearTimeout(rt);rt=setTimeout(trails,120)});
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(trails);

  // ---------- the book ----------
  // tools/record.js splits the text the same way, so that a recording matches the page
  function sentences(t){return t.match(/[\s\S]+?(?:[.!?؟]+["'”’»)]*(?=\s|$)|$)/g).filter(Boolean)}
  function say(l,t){return '<p class="say"'+attr(l)+'>'+sentences(t).map(function(x,i){return '<span style="--i:'+i+'">'+esc(x)+'</span>'}).join("")+'</p>'}
  // The whole story is one column of words. The part being read (a "move") is dark, the rest is faint,
  // and the picture beside it drifts to another place for every move.
  function open(id){
    var s=byId[id], l=L(s), t=s[l], T=W[l], nx;
    cur=id;save("kb-last",id);nx=after();
    pages=t.text.map(function(x){return {k:"text",t:x}}).concat([{k:"ask",t:t.ask},{k:"teach",t:t.teach},{k:"end"}]);
    // where each move starts in the list of recorded sentences; 0 is the title
    var c=1;pages.forEach(function(p){p.from=c;if(p.t)c+=sentences(p.t).length});
    at=Math.min(at,pages.length-1);
    // The pictures of the story: "img", or a list "pics" of {img,h,alt,from}, where "from" is the first paragraph it shows (0, 1, 2...).
    // "at" can say what to keep in the middle in each move of that picture: [across 0-1, down 0-1, zoom].
    pics=s.pics||(s.img?[{img:s.img,h:s.h,alt:s.alt,from:0}]:[]);
    var start=0, view=null;
    shots=pages.map(function(p,i){
      pics.forEach(function(x){if(x.from===i){start=i;view=x.at}});
      var m=t.text.length-1, x;
      if(view&&p.k==="text"&&view[i-start])return {mid:view[i-start]};
      if(i===start||p.k==="teach"||p.k==="end")return [.5,.5,1];
      if(p.k==="ask")return [.5,.4,1.3];
      if(pics.length>1)return [l==="ar"?.7:.3,.4,1.18];
      x=.08+.84*(i-1)/Math.max(1,m-1);
      return [l==="ar"?1-x:x,i%2?.55:.3,i%2?1.22:1.38];
    });
    $("v-read").style.setProperty("--g",KB.ground[meta[id].era]);
    $("book").innerHTML='<div class="cover"><i class="stack"></i><i class="stack z"></i><div class="spread"'+attr(l)+'>'+
      '<div class="pic">'+pics.map(function(x){return '<img src="'+esc(x.img)+'" alt="'+esc(x.alt||"")+'">'}).join("")+(pics.length?'':'<svg class="none" viewBox="0 0 24 24" aria-hidden="true">'+STAR+'</svg>')+'</div>'+
      '<div class="page"><div class="flow" id="page" tabindex="0">'+pages.map(function(p,i){
        var h="";
        if(p.k==="end")h='<svg class="big" viewBox="0 0 24 24" aria-hidden="true">'+STAR+'</svg><h2>'+esc(T.end)+'</h2>'+(nx?stop(nx,true):'<p>'+esc(T.more)+'</p>');
        else{
          if(!i)h='<h2>'+esc(t.title)+'</h2>'+(guided(s)?'<span class="badge">'+PAIR+esc(T.pair)+'</span>':'')+(l!==lang?'<p class="ref"'+attr("ar")+'>'+esc(W.ar.notyet)+'</p>':'');
          if(p.k!=="text")h='<h2>'+esc(T[p.k])+'</h2>';
          h+=say(l,p.t);
          if(p.k==="teach"&&l==="en")h+='<p class="ref">'+esc(meta[id].r)+'</p>';
        }
        return '<section class="move '+p.k+'" data-i="'+i+'">'+h+'</section>';
      }).join("")+'</div></div></div></div>';
    flow=$("page");moves=[].slice.call(flow.children);imgs=[].slice.call($("book").querySelectorAll(".pic img"));
    flow.addEventListener("scroll",onflow,{passive:true});
    // after a scroll by hand, settle on the nearest move, unless it is long and is being read
    flow.addEventListener("scrollend",function(){if(!gliding&&moves[at].offsetHeight<flow.clientHeight*.94&&Math.abs(flow.scrollTop-stops[at])>2)glide(stops[at])});
    ["wheel","touchstart","pointerdown"].forEach(function(e){flow.addEventListener(e,function(){gliding=0},{passive:true})});
    flow.addEventListener("click",function(e){
      var m=e.target.closest(".move");
      if(m&&!e.target.closest("a")&&+m.getAttribute("data-i")!==at&&!String(getSelection()))go(+m.getAttribute("data-i"));
    });
    measure();mark();
  }
  var flow, moves=[], stops=[], shots=[], pics=[], imgs=[], boxes=[], gliding=0;
  function after(){return S[S.indexOf(byId[cur])+1]}
  // where the column stands for each move: the move in the middle, or its first line on top if it is long
  function measure(){
    if($("v-read").hidden||!flow)return;
    var H=flow.clientHeight;
    stops=moves.map(function(m){return Math.max(0,m.offsetTop-Math.max(H*.06,(H-m.offsetHeight)/2))});
    boxes=imgs.map(function(g,i){
      var r=1200/(pics[i].h||892), b={w:g.parentNode.clientWidth,h:g.parentNode.clientHeight};
      b.W=Math.max(b.w,b.h*r);b.H=b.W/r;g.style.width=b.W+"px";g.style.height=b.H+"px";return b;
    });
    flow.scrollTop=stops[at];camera(at);
  }
  // f is a place between moves, such as 1.4
  function camera(f){
    var i=Math.min(Math.floor(f),shots.length-1), a=shots[i], b=shots[Math.min(i+1,shots.length-1)], k=f-i, still=calm();
    k=k*k*(3-2*k);
    function shot(q,x){
      if(!q.mid)return q;
      var m=q.mid, z=m[2], c=function(mid,all,part){return all*z-part<1?.5:Math.max(0,Math.min(1,(mid*all*z-part/2)/(all*z-part)))};
      return [c(m[0],x.W,x.w),c(m[1],x.H,x.h),z];
    }
    imgs.forEach(function(g,n){
      var x=boxes[n], from=pics[n].from, to=n+1<pics.length?pics[n+1].from:1e9;
      // a new picture fades in over the one before it while the words glide to its first paragraph
      g.style.opacity=n?Math.max(0,Math.min(1,(f-from+.8)/.6)):1;
      g.style.visibility=f<from-.8||f>to?"hidden":"";
      // each picture moves only between its own shots
      var A=i<from?shots[from]:a, B=i+1<from?shots[from]:i+1>=to?A:b;
      A=shot(A,x);B=shot(B,x);
      var v=still?[.5,.5,1]:A.map(function(y,j){return y+(B[j]-y)*k});
      g.style.transform="translate("+-(x.W*v[2]-x.w)*v[0]+"px,"+-(x.H*v[2]-x.h)*v[1]+"px) scale("+v[2]+")";
    });
  }
  function calm(){return matchMedia("(prefers-reduced-motion:reduce)").matches}
  function onflow(){
    var y=flow.scrollTop, i=0, f;
    while(i<stops.length-2&&y>=stops[i+1])i++;
    f=Math.max(0,Math.min(stops.length-1,i+(y-stops[i])/Math.max(1,stops[i+1]-stops[i])));
    camera(f);
    if(!gliding&&Math.round(f)!==at){at=Math.round(f);hush();mark()}
  }
  function mark(){
    moves.forEach(function(m,i){m.classList.toggle("on",i===at)});
    var z=at===pages.length-1;
    if(z&&!done[cur]){done[cur]=1;save("kb-done",Object.keys(done).join(","))}
    $("book").style.setProperty("--p",at/(pages.length-1));
    $("back").disabled=!at;
    $("next").hidden=z&&!after();$("next").classList.toggle("on",z);
    voiceButton();
  }
  // Glide the column to a height.
  function glide(to){
    var from=flow.scrollTop, me=gliding=Math.random()+1, box=flow, t0;
    if(calm()){flow.scrollTop=to;setTimeout(function(){if(me===gliding)gliding=0},60);return}
    requestAnimationFrame(function step(t){
      if(me!==gliding||box!==flow)return;
      t0=t0||t;var k=Math.min(1,(t-t0)/850);
      flow.scrollTop=from+(to-from)*(k<.5?4*k*k*k:1-Math.pow(2-2*k,3)/2);
      if(k<1)requestAnimationFrame(step);else setTimeout(function(){if(me===gliding)gliding=0},60);
    });
  }
  function go(to,keep){
    if(!keep)hush();
    if(to<0)return;
    if(to>=pages.length){var nx=after();if(nx)location.hash="story-"+nx.id;return}
    at=to;mark();glide(stops[at]);
  }
  // One step on or back. A move that is taller than the page is first read down (or up) to its end.
  function walk(by){
    var H=flow.clientHeight, m=moves[at], y=flow.scrollTop, end=m.offsetTop+m.offsetHeight-H*.88;
    if(!gliding&&m.offsetHeight>H*.94){
      if(by>0&&y<end-4){hush();voiceButton();return glide(Math.min(end,y+H*.6))}
      if(by<0&&y>stops[at]+4){hush();voiceButton();return glide(Math.max(stops[at],y-H*.6))}
    }
    go(at+by);
  }
  $("next").addEventListener("click",function(){walk(1)});
  $("back").addEventListener("click",function(){walk(-1)});
  document.addEventListener("keydown",function(e){
    if($("v-read").hidden||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
    var k=e.key, by=k==="ArrowDown"||k==="PageDown"?1:k==="ArrowUp"||k==="PageUp"?-1:k==="ArrowRight"?(rtl()?-1:1):k==="ArrowLeft"?(rtl()?1:-1):0;
    if(by){e.preventDefault();walk(by)}
  });
  var bt;window.addEventListener("resize",function(){clearTimeout(bt);bt=setTimeout(measure,80)});
  if(document.fonts&&document.fonts.addEventListener)document.fonts.addEventListener("loadingdone",function(){if(!gliding)measure()});
  $("full").hidden=!document.fullscreenEnabled;
  $("full").addEventListener("click",function(){
    if(document.fullscreenElement)document.exitFullscreen();
    else document.documentElement.requestFullscreen().catch(function(){$("full").hidden=true});
  });

  // ---------- read aloud: our own recordings, or else a natural device voice ----------
  var syn=window.speechSynthesis, reading=0, run=0, held, au=null;
  function voice(l){
    var v=syn&&window.SpeechSynthesisUtterance?syn.getVoices().filter(function(x){return x.lang.toLowerCase().indexOf(l)===0&&/natural|neural|premium|enhanced/i.test(x.name)}):[];
    return v.filter(function(x){return /OM|TZ/.test(x.lang)})[0]||v[0];
  }
  function recording(){var s=byId[cur];return s&&window.AUDIO&&(AUDIO[L(s)]||{})[cur]}
  function voiceButton(){
    var b=$("listen"), s=byId[cur];
    if(!s)return;
    b.hidden=pages[at].k==="end"||!(recording()||voice(L(s)));
    b.innerHTML=reading?STOP+esc(W[lang].stop):EAR+esc(W[lang].read);
  }
  function hush(){run++;reading=0;if(au)au.pause();if(syn)syn.cancel();lit(null)}
  function lit(x){[].forEach.call(document.querySelectorAll(".say .on"),function(y){y.className=""});
    if(!x)return;
    x.className="on";
    // in a long move, follow the sentence down
    var a=x.getBoundingClientRect(), b=flow.getBoundingClientRect();
    if(a.bottom>b.bottom-b.height*.1||a.top<b.top)glide(flow.scrollTop+a.top-b.top-b.height*.2);
  }
  // after a move: glide to the next one and go on, but stop at the question so the child can answer
  function pageDone(me){
    lit(null);
    if(pages[at].k==="text"){go(at+1,true);setTimeout(function(){if(me===run)read()},900)}
    else{reading=0;voiceButton()}
  }
  function read(){
    var me=++run, l=L(byId[cur]), spans=[].slice.call(moves[at].querySelectorAll(".say span")), rec=recording(), title=byId[cur][l].title;
    reading=1;voiceButton();
    if(rec){
      var src="audio/"+l+"/"+("00"+cur).slice(-3)+".mp3", first=pages[at].from, a=at?first:0, z=first+spans.length-1;
      if(!au)au=new Audio();
      if(au.getAttribute("src")!==src){au.setAttribute("src",src)}
      var begin=function(){au.currentTime=rec[a][0];return au.play()};
      (au.readyState?begin():new Promise(function(ok,no){au.onloadedmetadata=ok;au.onerror=no;au.load()}).then(begin)).then(function(){
        var last=-1;
        (function tick(){
          if(me!==run)return;
          var t=au.currentTime, i=a;
          while(i<z&&t>=rec[i+1][0])i++;
          if(i!==last){last=i;lit(i>=first?spans[i-first]:null)}
          if(t>=rec[z][1]||au.ended){au.pause();pageDone(me)}
          else setTimeout(tick,40);
        })();
      }).catch(function(){if(me===run){hush();voiceButton()}});
      return;
    }
    var q=(at?[]:[[title]]).concat(spans.map(function(x){return [x.textContent,x]})), v=voice(l);
    (function step(){
      if(me!==run)return;
      var x=q.shift();
      if(!x)return pageDone(me);
      var u=held=new SpeechSynthesisUtterance(x[0].trim());
      u.voice=v;u.lang=v.lang.replace("_","-");u.rate=.9;
      lit(x[1]);
      u.onend=step;
      u.onerror=function(){if(me===run){hush();voiceButton()}};
      syn.speak(u);
    })();
  }
  $("listen").addEventListener("click",function(){if(reading){hush();voiceButton()}else{if(syn)syn.cancel();read()}});
  if(syn&&syn.addEventListener)syn.addEventListener("voiceschanged",function(){if(!$("v-read").hidden)voiceButton()});
  window.addEventListener("pagehide",hush);

  // ---------- language and views ----------
  [].forEach.call(document.querySelectorAll("#langs button"),function(b){b.hidden=LANGS.indexOf(b.getAttribute("data-l"))<0});
  function setLang(l){
    hush();lang=l;save("kb-lang",l);
    var T=W[l];
    [].forEach.call(document.querySelectorAll("#langs button"),function(b){b.setAttribute("aria-pressed",b.getAttribute("data-l")===l?"true":"false")});
    document.documentElement.lang=l;document.documentElement.dir=l==="ar"?"rtl":"ltr";
    $("to-grown").textContent=T.grown;
    [["to-home","home"],["next","next"],["back","back"],["full","full"]].forEach(function(x){$(x[0]).setAttribute("aria-label",T[x[1]])});
  }
  $("langs").addEventListener("click",function(e){
    var b=e.target.closest("button");if(!b)return;
    setLang(b.getAttribute("data-l"));
    if(!$("v-read").hidden)open(cur);else renderHome();
  });

  var GROWN=["stories","trees","about"], seen=0, spot=0;
  function show(v){
    var g=GROWN.indexOf(v)>-1;
    document.body.className=g?"adult":v==="read"?"kid reading":"kid";
    $("v-home").hidden=v!=="home";$("v-read").hidden=v!=="read";$("v-grown").hidden=!g;
    $("top").hidden=g;$("to-grown").hidden=v!=="home";
    GROWN.forEach(function(x){$("v-"+x).hidden=x!==v});
    [].forEach.call(document.querySelectorAll(".nav a"),function(a){if(a.getAttribute("href")==="#"+v)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
    if(v==="stories")KB.layout();
  }
  function jump(el){el.scrollIntoView({behavior:"instant"})}
  function up(y){window.scrollTo({top:y||0,behavior:"instant"})}
  window.addEventListener("scroll",function(){if(!$("v-stories").hidden)spot=scrollY},{passive:true});
  function route(){
    var h=location.hash.slice(1), m=h.match(/^story-(\d+)$/), t, was=document.body.className;
    hush();
    if(m&&byId[+m[1]]){at=0;show("read");open(seen=+m[1]);up();return}
    if(/^tree-T\d$/.test(h)){show("trees");if($(h))jump($(h));return}
    if(/^era-\d+$/.test(h)){show("stories");if($(h))jump($(h));return}
    if(GROWN.indexOf(h)>-1){var y=spot;show(h);up(h==="stories"&&/reading/.test(was)?y:0);return}
    show("home");renderHome();
    if(/^land-\d+$/.test(h)&&$(h))jump($(h));
    // coming back from a story: show its place on the path
    else if(seen&&(t=document.querySelector('.trail a[href="#story-'+seen+'"]'))){t.scrollIntoView({block:"center",behavior:"instant"});t.focus({preventScroll:true})}
    seen=0;
  }
  window.addEventListener("hashchange",route);
  setLang(lang);route();
})();
