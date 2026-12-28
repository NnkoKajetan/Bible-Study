(function(){
  // number every story in time order within its era
  var all=[], id=0;
  ERAS.forEach(function(e,ei){
    e.s=e.s.map(function(s,k){return {t:s[0],r:s[1],y:s[2],f:s[3],k:k}})
      .sort(function(a,b){return a.y-b.y||a.k-b.k});
    e.s.forEach(function(s){s.id=++id;s.era=ei;s.tree=(s.f.match(/T\d/)||[])[0]||null;all.push(s)});
  });
  function dateLabel(s){
    if(ERAS[s.era].am) return "Year "+s.y+" from creation";
    return s.y<0 ? "c. "+(-s.y)+" BC" : "c. AD "+s.y;
  }
  function esc(x){return String(x).replace(/&/g,"&amp;").replace(/</g,"&lt;")}
  document.getElementById("f-total").textContent=all.length;
  document.getElementById("f-trees").textContent=Object.keys(TREES).length;
  document.getElementById("f-batches").textContent=Math.ceil(all.length/10);

  // ---------- timeline ----------
  var svg=document.getElementById("tl"), NS="http://www.w3.org/2000/svg";
  function el(n,a,p){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);(p||svg).appendChild(e);return e}
  var A={x0:30,x1:250,v0:0,v1:2000}, B={x0:290,x1:980,v0:-2200,v1:100};
  function xa(v){return A.x0+(v-A.v0)/(A.v1-A.v0)*(A.x1-A.x0)}
  function xb(v){return B.x0+(v-B.v0)/(B.v1-B.v0)*(B.x1-B.x0)}
  var bandY=70, bandH=26, tickY=104, tickH=34, axisY=146;
  // panel titles
  el("text",{x:A.x0,y:16,"font-weight":"700"}).textContent="Years from creation";
  el("text",{x:B.x0,y:16,"font-weight":"700"}).textContent="BC and AD";
  // axes
  [[A,xa,[0,500,1000,1500,2000],function(v){return v}],[B,xb,[-2000,-1500,-1000,-500,0],function(v){return v<0?(-v)+" BC":v==0?"BC | AD":"AD "+v}]].forEach(function(p){
    el("line",{x1:p[0].x0,x2:p[0].x1,y1:axisY,y2:axisY,stroke:"var(--muted)","stroke-width":1});
    p[2].forEach(function(v){var x=p[1](v);el("line",{x1:x,x2:x,y1:axisY,y2:axisY+5,stroke:"var(--muted)"});el("text",{x:x,y:axisY+18,"text-anchor":"middle"}).textContent=p[3](v)});
  });
  // gap marker between panels
  el("text",{x:270,y:axisY+4,"text-anchor":"middle"}).textContent="≈";
  // era bands
  ERAS.forEach(function(e,ei){
    var ys=e.s.map(function(s){return s.y}), lo=Math.min.apply(null,ys), hi=Math.max.apply(null,ys);
    var f=e.am?xa:xb, x=f(lo), w=Math.max(f(hi)-x,5);
    var g=el("g",{class:"era",tabindex:"0",role:"link","aria-label":"Era "+(ei+1)+": "+e.n+", "+e.s.length+" stories"});
    el("rect",{x:x,y:bandY,width:w,height:bandH,rx:3,fill:e.nt?"var(--nt)":"var(--ot)","fill-opacity":ei%2?0.55:0.9},g);
    var lab=el("text",{x:x+w/2,y:bandY-6-(ei%3)*14,"text-anchor":"middle","font-weight":"700",fill:"var(--ink)"},g);
    lab.textContent=(ei+1);
    var t=el("title",{},g);t.textContent=(ei+1)+". "+e.n+" · "+e.s.length+" stories";
    function go(){q.value="";setEra(ei);var t=document.getElementById("era-"+ei);if(t)t.scrollIntoView()}
    g.addEventListener("click",go);g.addEventListener("keydown",function(ev){if(ev.key==="Enter"||ev.key===" "){ev.preventDefault();go()}});
  });
  // story ticks
  all.forEach(function(s){
    var e=ERAS[s.era], x=(e.am?xa:xb)(s.y);
    el("line",{x1:x,x2:x,y1:tickY,y2:tickY+tickH,stroke:e.nt?"var(--nt)":"var(--ot)","stroke-opacity":0.45,"stroke-width":1});
  });
  // anchors
  [["Flood",xa(1656)],["Abram called",xb(-2091)],["Exodus",xb(-1446)],["David",xb(-1010)],["Exile",xb(-586)],["Jesus",xb(-5)]].forEach(function(a,i){
    var y=axisY+34+(i%2)*14;
    el("line",{x1:a[1],x2:a[1],y1:axisY+22,y2:y-10,stroke:"var(--line)"});
    el("text",{x:a[1],y:y,"text-anchor":"middle",fill:"var(--ink)"}).textContent=a[0];
  });

  // ---------- index ----------
  var chips=document.getElementById("chips"), list=document.getElementById("list"), q=document.getElementById("q"), shown=document.getElementById("shown");
  var current=-1;
  function mkChip(label,i){var b=document.createElement("button");b.type="button";b.id="chip-"+i;b.textContent=label;b.setAttribute("aria-pressed",i===current?"true":"false");b.addEventListener("click",function(){setEra(current===i?-1:i)});chips.appendChild(b)}
  mkChip("All eras",-1);
  ERAS.forEach(function(e,i){mkChip((i+1)+". "+e.n,i)});
  function setEra(i){current=i;[].forEach.call(chips.children,function(b,k){b.setAttribute("aria-pressed",(k-1)===i?"true":"false")});render()}
  function render(){
    var term=q.value.trim().toLowerCase(), n=0, h="";
    ERAS.forEach(function(e,ei){
      if(current>-1&&current!==ei)return;
      var rows=e.s.filter(function(s){return !term||(s.t+" "+s.r).toLowerCase().indexOf(term)>-1});
      if(!rows.length)return;
      n+=rows.length;
      h+='<div class="era-block'+(e.nt?' nt':'')+'" id="era-'+ei+'"><div class="era-head"><h3>'+(ei+1)+". "+esc(e.n)+'</h3><small>'+esc(e.b)+" · "+e.s.length+' stories</small></div><ol class="rows">';
      rows.forEach(function(s){
        var tags="";
        if(s.f.indexOf("p")>-1)tags+='<span class="tag p">parent-guided</span>';
        if(s.f.indexOf("u")>-1)tags+='<span class="tag u">date uncertain</span>';
        if(s.tree)tags+='<a class="tag t" href="#tree-'+s.tree+'">tree</a>';
        if(window.STORY_IDS&&window.STORY_IDS[s.id])tags+='<a class="tag r" href="#story-'+s.id+'">read it</a>';
        h+='<li><span class="id">#'+s.id+'</span><span class="ti"><b>'+esc(s.t)+'</b>'+tags+'<span class="ref">'+esc(s.r)+'</span></span><span class="dt">'+dateLabel(s)+'</span></li>';
      });
      h+='</ol></div>';
    });
    list.innerHTML=h||'<p class="count">No story matches that search. Try a name like "Moses" or a book like "Acts".</p>';
    shown.textContent="Showing "+n+" of "+all.length+" stories";
  }
  q.addEventListener("input",render);
  render();
  // make all era anchors exist even when filtered: clear filter on timeline click handled by setEra

  // ---------- trees ----------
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
      var label=n.names.map(function(x,i){return i===n.names.length-1?"<b>"+esc(x)+"</b>":esc(x)}).join(' <span class="ch">→</span> ');
      return '<li><span class="node">'+label+"</span>"+(n.kids.length?tree(n.kids):"")+"</li>";
    }).join("")+"</ul>";
  }
  var box=document.getElementById("treebox"), th="";
  Object.keys(TREES).forEach(function(k){
    var T=TREES[k], uses=all.filter(function(s){return s.tree===k}).map(function(s){return "#"+s.id}).join(", ");
    th+='<div class="tree-card" id="tree-'+k+'"><h3>'+esc(T.t)+'</h3><span class="r">'+esc(T.r)+'</span><div class="tree-wrap"><ul class="tree">'+tree(parse(T.x)).slice(4,-5)+'</ul></div><span class="used">Used in stories '+uses+'</span></div>';
  });
  box.innerHTML=th;

  // ---------- volumes ----------
  var vols=[["1. Beginnings",[0,1],"Creation to Joseph, with Job"],["2. Moses to Ruth",[2,3],"Exodus, the wilderness, Joshua, the judges"],["3. The kings",[4,5],"Samuel, Saul, David, Solomon, Elijah, the prophets"],["4. Exile and return",[6],"Daniel, Esther, Nehemiah"],["5. Jesus",[7,8,9],"Birth, ministry, cross and resurrection"],["6. The church",[10,11],"Acts, the letters, Revelation"]];
  document.getElementById("vols").innerHTML=vols.map(function(v){
    var c=v[1].reduce(function(a,i){return a+ERAS[i].s.length},0);
    return "<tr><td><b>"+v[0]+"</b></td><td>"+v[1].map(function(i){return i+1}).join(", ")+'</td><td class="n">'+c+"</td><td>"+v[2]+"</td></tr>";
  }).join("");
  window.KB={all:all,dateLabel:dateLabel};
})();
