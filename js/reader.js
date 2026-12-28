// Story reader and view routing. Needs data.js, stories.js and plan.js first.
(function(){
  var S=window.STORIES||[], KB=window.KB, byId={}, meta={};
  S.forEach(function(s){byId[s.id]=s});
  KB.all.forEach(function(s){meta[s.id]=s});
  var VIEWS=["read","stories","trees","about"];
  var lang="both";
  try{lang=localStorage.getItem("kb-lang")||"both"}catch(e){}
  if(["en","sw","both"].indexOf(lang)<0)lang="both";
  var cur=S.length?S[0].id:0;
  function esc(x){return String(x).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;")}
  function paras(a,l){return a.map(function(p){return '<p>'+esc(p)+'</p>'}).join("")}

  function renderStory(){
    var s=byId[cur], m=meta[cur], box=document.getElementById("story");
    if(!s){box.innerHTML="";return}
    var i=S.indexOf(s), prev=S[i-1], next=S[i+1];
    box.innerHTML=
      '<article class="story" data-lang="'+lang+'">'+
      (s.img?'<figure><img src="'+esc(s.img)+'" width="1200" height="'+s.h+'" alt="'+esc(s.alt)+'"></figure>':'<div class="nopic"><span lang="en">The picture for this story is not ready yet.</span><span lang="sw">Picha ya hadithi hii bado haijawa tayari.</span></div>')+
      '<div class="body">'+
      '<span class="eyebrow">Story '+s.id+' of '+KB.all.length+' · '+esc(m.r)+' · '+esc(KB.dateLabel(m))+'</span>'+
      '<h2><span lang="en">'+esc(s.en.title)+'</span><span lang="sw" class="sw">'+esc(s.sw.title)+'</span></h2>'+
      '<div class="cols">'+
        '<div class="tell" lang="en"><span class="tag-l">English</span>'+paras(s.en.text)+'</div>'+
        '<div class="tell sw" lang="sw"><span class="tag-l">Kiswahili</span>'+paras(s.sw.text)+'</div>'+
      '</div>'+
      '<div class="talk"><p lang="en"><b>Talk about it:</b> '+esc(s.en.ask)+'</p><p lang="sw"><b>Tuzungumze:</b> '+esc(s.sw.ask)+'</p></div>'+
      '<div class="teach"><p lang="en"><b>What God teaches us:</b> '+esc(s.en.teach)+'</p><p lang="sw"><b>Mungu anatufundisha nini:</b> '+esc(s.sw.teach)+'</p></div>'+
      '</div></article>';
    var pg=document.getElementById("pager");
    pg.innerHTML=
      '<a '+(prev?'href="#story-'+prev.id+'"':'aria-disabled="true"')+'>← Story '+(prev?prev.id:"")+'</a>'+
      '<a '+(next?'href="#story-'+next.id+'"':'aria-disabled="true"')+'>'+(next?'Story '+next.id+' →':'More soon')+'</a>';
    [].forEach.call(document.querySelectorAll("#strip a"),function(a){a.setAttribute("aria-current",a.getAttribute("href")==="#story-"+cur?"true":"false")});
  }
  function setLang(l){
    lang=l;try{localStorage.setItem("kb-lang",l)}catch(e){}
    [].forEach.call(document.querySelectorAll("#langs button"),function(b){b.setAttribute("aria-pressed",b.getAttribute("data-l")===l?"true":"false")});
    var a=document.querySelector(".story");if(a)a.setAttribute("data-lang",l);
  }
  function show(v){
    VIEWS.forEach(function(n){document.getElementById("v-"+n).hidden=n!==v});
    [].forEach.call(document.querySelectorAll(".tabs a"),function(a){if(a.getAttribute("href")==="#"+v)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
  }
  function route(){
    var h=location.hash.slice(1), m=h.match(/^story-(\d+)$/);
    if(m&&byId[+m[1]]){cur=+m[1];show("read");renderStory();document.getElementById("story").scrollIntoView();return}
    if(/^tree-T\d$/.test(h)){show("trees");var t=document.getElementById(h);if(t)t.scrollIntoView();return}
    show(VIEWS.indexOf(h)>-1?h:"read");
    if(h)window.scrollTo(0,0);
  }
  // strip of ready stories
  document.getElementById("strip").innerHTML=S.map(function(s){
    return '<li><a href="#story-'+s.id+'">'+(s.img?'<img src="'+esc(s.img)+'" width="1200" height="'+s.h+'" alt="" loading="lazy">':'<span class="ph" aria-hidden="true">'+s.id+'</span>')+'<span><span class="n">'+s.id+'.</span> '+esc(s.en.title)+'</span></a></li>';
  }).join("");
  document.getElementById("ready").textContent=S.length+" of "+KB.all.length+" stories ready to read";
  document.getElementById("langs").addEventListener("click",function(e){var b=e.target.closest("button");if(b)setLang(b.getAttribute("data-l"))});
  document.addEventListener("keydown",function(e){
    if(document.getElementById("v-read").hidden||/input|textarea/i.test(e.target.tagName))return;
    var i=S.indexOf(byId[cur]), n=e.key==="ArrowRight"?S[i+1]:e.key==="ArrowLeft"?S[i-1]:null;
    if(n)location.hash="story-"+n.id;
  });
  window.addEventListener("hashchange",route);
  renderStory();setLang(lang);route();
})();
