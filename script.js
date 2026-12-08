var burst,memFrom="s1";
var FROM = "Aksh"; // change if you like
document.getElementById("from").textContent = FROM;

var lines = [
  "Riya,",
  "Six months ago, I didn’t know someone could make life feel this gentle.",
  "The way you care for me, the little check-ins, your patience, noticing when I’m tired before I say a word, means more than I know how to say.",
  "You make hard days softer and good days brighter.",
  "In six months you’ve become my favourite person, my calm, and my home.",
  "So today, on our 6-month anniversary, there’s one thing I want to ask you…"
];

function $(id){return document.getElementById(id)}
var PROPOSED=new Date("2026-06-09T09:45:00+05:30"),tmr;
function startTimer(){
  function pad(n){return String(n).padStart(2,"0")}
  function tick(){
    var now=new Date(),s=PROPOSED;
    if(now<s)now=s;
    var m=(now.getFullYear()-s.getFullYear())*12+now.getMonth()-s.getMonth();
    var a=new Date(s);a.setMonth(s.getMonth()+m);
    if(a>now){m--;a=new Date(s);a.setMonth(s.getMonth()+m)}
    var ms=now-a,d=Math.floor(ms/864e5),h=Math.floor(ms%864e5/36e5),mi=Math.floor(ms%36e5/6e4),se=Math.floor(ms%6e4/1e3);
    var v=[[m,"Months"],[d,"Days"],[pad(h),"Hours"],[pad(mi),"Min"],[pad(se),"Sec"]];
    $("timer").innerHTML=v.map(function(x){return '<div class="tbox"><b>'+x[0]+'</b><span>'+x[1]+'</span></div>'}).join("");
  }
  tick();clearInterval(tmr);tmr=setInterval(tick,1000);
}
function show(id){["s1","s2","s3","s4","s5","s6"].forEach(function(s){$(s).classList.add("hidden")});$(id).classList.remove("hidden")}

function spawnHeart(){
  var h=document.createElement("div");
  h.className="heart";
  h.textContent=["💛","💖","💗","🤍","💕"][Math.floor(Math.random()*5)];
  h.style.left=Math.random()*100+"vw";
  h.style.fontSize=(16+Math.random()*26)+"px";
  h.style.animationDuration=(5+Math.random()*5)+"s";
  document.body.appendChild(h);
  setTimeout(function(){h.remove()},10500);
}
setInterval(spawnHeart,700);

function typeLine(el,text,done){
  var i=0;
  el.classList.add("cursor");
  (function step(){
    el.textContent=text.slice(0,i++);
    if(i<=text.length){setTimeout(step,32)}
    else{el.classList.remove("cursor");setTimeout(done,500)}
  })();
}

$("openBtn").onclick=function(){
  show("s2");
  var box=$("letter"),idx=0;
  (function next(){
    if(idx>=lines.length){$("nextBtn").classList.remove("hidden");return}
    var p=document.createElement("p");
    box.appendChild(p);
    typeLine(p,lines[idx++],next);
  })();
};

var talk=[["G","The moon is so pretty tonight 🌙"],["B","Not as pretty as you 🥰"],["G","Aww, stop it 🙈"],["G","If I was the moon, would you still look for the stars?"],["B","Only if you will promise me to shine forever."],["G","But what if I can’t shine forever? Does it matter?"],["B","Our lives are temporary. So are those stars, they will burn out…"],["B","…and yet people like you still look for them in the night sky. ✨"],["B","Thank you for always taking care of me 💛"],["G","I always will 🤍"],["B","Six months already… 🥹"],["G","And I’d do it all again 💕"],["B","Stay with me forever?"],["G","Always, my love 💞"]];
var talkTimer;
function startScene(){
  show("s5");
  var i=0,b=$("bubB"),g=$("bubG");
  function say(){
    b.classList.remove("on");g.classList.remove("on");
    var t=talk[i%talk.length];i++;
    var el=t[0]==="B"?b:g;
    el.textContent=t[1];
    setTimeout(function(){el.classList.add("on")},300);
    talkTimer=setTimeout(say,2400+t[1].length*60);
  }
  clearTimeout(talkTimer);
  say();
}
$("nextBtn").onclick=startScene;
$("sceneNext").onclick=function(){clearTimeout(talkTimer);show("s3")};

var no=$("no"),dodges=0,msgs=["No","Are you sure? 🥺","Try again 😘","Nope, wrong button!","Just say yes 💛"];
function dodge(e){
  if(e&&e.preventDefault)e.preventDefault();
  dodges++;
  no.textContent=msgs[Math.min(dodges,msgs.length-1)];
  no.style.position="fixed";
  no.style.zIndex=5;
  var w=no.offsetWidth,h=no.offsetHeight;
  no.style.left=Math.max(8,Math.random()*(window.innerWidth-w-16))+"px";
  no.style.top=Math.max(8,Math.random()*(window.innerHeight-h-16))+"px";
  var yes=$("yes");
  yes.style.transform="scale("+Math.min(1+dodges*0.12,1.8)+")";
}
no.addEventListener("pointerenter",dodge);
no.addEventListener("touchstart",dodge,{passive:false});
no.addEventListener("click",dodge);

$("yes").onclick=function(){
  show("s4");startTimer();
  for(var i=0;i<60;i++){setTimeout(spawnHeart,i*60)}
  burst=setInterval(spawnHeart,200);
};


/* ---------- Memories page (photos + song are part of the code) ---------- */

// Your photos and song live in the "media" folder beside index.html.
// Edit the captions here (or add/remove lines to change the album).
var MEMORIES = [
  { file: "photo1.jpg", caption: "The way you lean into me 💛" },
  { file: "photo2.jpg", caption: "That smile, every single time 🥰" },
  { file: "photo3.jpg", caption: "Dancing with you under the lights ✨" },
  { file: "photo4.jpg", caption: "In your arms, everywhere feels like home 🌙" },
  { file: "photo5.jpg", caption: "Our little mirror selfie 🤳💞" }
];
var SONG = { file: "media/song.mp3", title: "Lover (Remix) — Taylor Swift ft. Shawn Mendes" };

// Each photo works with either .jpg or .jpeg — the first one that loads wins.
function photoFiles(name){
  var m = name.match(/^(.*)\.(jpe?g)$/i);
  return m ? [name, m[1] + (m[2].toLowerCase() === "jpg" ? ".jpeg" : ".jpg")] : [name];
}
var photos = MEMORIES.map(function(p){
  var files = photoFiles(p.file);
  return { files: files, idx: 0, src: "media/" + files[0], caption: p.caption, ready: false };
});
var audio = new Audio(SONG.file);
audio.loop = true;
var cur = 0, slideTimer = null, gestureArmed = false;
$("trk").textContent = SONG.title;

function render(){
  var g = $("grid"); g.textContent = "";
  photos.forEach(function(p,i){
    var f = document.createElement("div"); f.className = "pol";
    f.style.transform = "rotate(" + (((i % 5) - 2) * 1.4) + "deg)";
    var im = document.createElement("img");
    im.alt = p.caption; im.loading = "lazy";
    im.onload = function(){ p.ready = true; f.classList.remove("missing") };
    im.onerror = function(){
      if(p.idx < p.files.length - 1){
        p.idx++;
        p.src = "media/" + p.files[p.idx];
        im.src = p.src;
        return;
      }
      p.ready = false; f.classList.add("missing");
    };
    im.onclick = function(){ if(p.ready) openLB(i) };
    im.src = p.src;
    var miss = document.createElement("div"); miss.className = "miss";
    miss.textContent = "📂 Add media/" + p.files[0];
    var cap = document.createElement("div"); cap.className = "cap"; cap.textContent = p.caption;
    f.appendChild(im); f.appendChild(miss); f.appendChild(cap); g.appendChild(f);
  });
}

/* --- Music: start as soon as the page opens.
   Browsers block sound before a tap, so if needed we start muted and
   unmute on her first tap anywhere. --- */
function startMusic(){
  audio.muted = false;
  audio.play().then(function(){
    $("songHint").textContent = "Playing for you 💛";
  }).catch(function(){
    audio.muted = true;
    audio.play().then(function(){
      $("songHint").textContent = "Tap anywhere to hear our song 🔊";
      armGesture();
    }).catch(function(){ armGesture() });
  });
}
function armGesture(){
  if(gestureArmed) return;
  gestureArmed = true;
  ["pointerdown","click","keydown","touchstart"].forEach(function(ev){
    document.addEventListener(ev, onFirstGesture, true);
  });
}
function onFirstGesture(){
  if(!gestureArmed) return;
  gestureArmed = false;
  ["pointerdown","click","keydown","touchstart"].forEach(function(ev){
    document.removeEventListener(ev, onFirstGesture, true);
  });
  startMusic();
}
$("play").onclick = function(){
  if(audio.paused) startMusic(); else audio.pause();
};
audio.onplay = function(){ $("play").textContent = "❚❚" };
audio.onpause = function(){ $("play").textContent = "▶" };
// A click is a valid gesture, so the song is guaranteed to start here too.
$("openBtn").addEventListener("click", startMusic);

/* --- Lightbox + slideshow --- */
function showLB(i){
  if(!photos.length) return;
  cur = (i + photos.length) % photos.length;
  for(var n = 0; n < photos.length && !photos[cur].ready; n++) cur = (cur + 1) % photos.length;
  if(!photos[cur].ready) return;
  var im = $("lbimg"); im.style.opacity = 0;
  setTimeout(function(){
    im.src = photos[cur].src;
    $("lbcap").textContent = photos[cur].caption || "";
    im.style.opacity = 1;
  }, 250);
}
function openLB(i){ if(!photos.some(function(p){return p.ready})) return; $("lb").classList.remove("hidden"); showLB(i) }
function closeLB(){ $("lb").classList.add("hidden"); clearInterval(slideTimer) }
$("lbx").onclick = closeLB;
$("lbp").onclick = function(){ clearInterval(slideTimer); showLB(cur - 1) };
$("lbn").onclick = function(){ clearInterval(slideTimer); showLB(cur + 1) };
document.addEventListener("keydown", function(e){
  if($("lb").classList.contains("hidden")) return;
  if(e.key === "Escape") closeLB();
  if(e.key === "ArrowLeft") showLB(cur - 1);
  if(e.key === "ArrowRight") showLB(cur + 1);
});
$("slideBtn").onclick = function(){
  openLB(0); clearInterval(slideTimer);
  slideTimer = setInterval(function(){ showLB(cur + 1) }, 4000);
  if(audio.paused) startMusic();
};

function enterMemories(from){
  memFrom = from; clearInterval(burst); startMusic(); show("s6");
}
$("memBtn0").onclick = function(){ enterMemories("s1") };
$("memBtn").onclick = function(){ enterMemories("s4") };
$("memBack").onclick = function(){ closeLB(); show(memFrom) };

render();
startMusic();
