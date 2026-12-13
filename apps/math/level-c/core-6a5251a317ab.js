
// RIDER toggle (William yes/no pending): true = the playing video fills the screen.
// The thumbnail/margin fix above in CSS is UNCONDITIONAL; only the player behavior rides here.
(function(){   // teacher-facing video SIZE option: Fill (default) / Fit, remembered per device
  var pref=null; try{ pref=localStorage.getItem('gpVidSize'); }catch(e){}
  var fill = pref ? pref==='fill' : true;
  document.body.classList.toggle('vidFill', fill);
  window.gpVidSize={
    set:function(f){ fill=!!f; document.body.classList.toggle('vidFill', fill); try{ localStorage.setItem('gpVidSize', fill?'fill':'fit'); }catch(e){} this.paint(); },
    start:function(f){ fill=!!f; document.body.classList.toggle('vidFill', fill); this.paint(); },   /* FIT1 11/19 (William: the concept videos on phones are Fit): a start state that neither reads nor stores the device's choice */
    toggle:function(){ this.set(!fill); },
    paint:function(){ document.querySelectorAll('.vidSizeBtn').forEach(function(b){ b.classList.toggle('is-fill', fill); b.setAttribute('aria-label', fill?'Video size: Fill. Tap for Fit':'Video size: Fit. Tap for Fill'); b.querySelector('.lbl').textContent=fill?'Fill':'Fit'; }); }
  };
  document.addEventListener('DOMContentLoaded', function(){ window.gpVidSize.paint();
    document.querySelectorAll('.vidSizeBtn').forEach(function(b){ b.addEventListener('click', function(){ window.gpVidSize.toggle(); }); }); });
})();
/* ================= shared helpers ================= */
function shuffle(a){ for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }
/* shapes: C = blue circle, T = orange triangle (the book colours) */
/* Concept Video 2 names the shapes A, B and C. Week 2's tiles carry the same letters so the
   naming the child hears is echoed where they practise it (A-7 does this on its pattern items).
   Week 1 shipped without them and is left exactly as approved. */
let SHOW_LETTERS=false;
const LETTER_OF={S:'A',C:'B',T:'C',R:'D'};
const LETTER_INK={S:'#b7202c',C:'#2f79bf',T:'#d98520',R:'#2e9e4f'};
function letterChip(k, big){
  if(big==='none') return '';          // the card prints the letter beneath instead
  if(!SHOW_LETTERS) return '';
  const L=LETTER_OF[k]; if(!L) return '';
  /* On a tray tile the chip only labels a shape the child can already see. On an ANSWER CARD
     the letter is what is being read and matched, and those cards are small, so it gets a
     chip half again as big. Both stay inside the 0-100 viewBox. */
  const c = big ? {cx:70, cy:30, r:28, sw:5, ty:43, fs:40}
                : {cx:80, cy:20, r:18, sw:4, ty:29, fs:26};
  return '<circle cx="'+c.cx+'" cy="'+c.cy+'" r="'+c.r+'" fill="#fffdf8" stroke="'+LETTER_INK[k]+'" stroke-width="'+c.sw+'"/>'
       + '<text x="'+c.cx+'" y="'+c.ty+'" text-anchor="middle" font-family="Baloo,Fredoka,sans-serif" '
       + 'font-size="'+c.fs+'" font-weight="700" fill="'+LETTER_INK[k]+'">'+L+'</text>';
}
function shapeSVG(k, cls, big){
  cls=cls||'shp';
  if(k==='C') return '<svg class="'+cls+'" viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="#2f79bf" stroke="#1f5a93" stroke-width="5"/><path d="M30 34 Q45 22 64 30" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="5" stroke-linecap="round"/>'+letterChip(k,big)+'</svg>';
  if(k==='T') return '<svg class="'+cls+'" viewBox="0 0 100 100"><path d="M50 12 L92 88 L8 88 Z" fill="#f6a23c" stroke="#c97a1f" stroke-width="5" stroke-linejoin="round"/>'+letterChip(k,big)+'</svg>';
  if(k==='S') return '<svg class="'+cls+'" viewBox="0 0 100 100"><rect x="11" y="11" width="78" height="78" rx="7" fill="#b7202c" stroke="#8b1620" stroke-width="5"/><path d="M27 31 Q44 22 61 27" fill="none" stroke="rgba(255,255,255,.42)" stroke-width="5" stroke-linecap="round"/>'+letterChip(k,big)+'</svg>';
  /* R = the green star, Week 3's fourth shape (workbook p.15) */
  if(k==='R') return '<svg class="'+cls+'" viewBox="0 0 100 100"><path d="M50 7 L62 37 L94 38 L69 58 L78 89 L50 71 L22 89 L31 58 L6 38 L38 37 Z" fill="#3aa14e" stroke="#25783a" stroke-width="5" stroke-linejoin="round"/><path d="M38 27 Q47 20 55 24" fill="none" stroke="rgba(255,255,255,.40)" stroke-width="4" stroke-linecap="round"/>'+letterChip(k,big)+'</svg>';
  return '';
}
const ARROW='<svg class="arrow" viewBox="0 0 60 40"><path d="M4 20 H44" stroke="#e0424f" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M38 8 L54 20 L38 32" stroke="#e0424f" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const REPEAT='<div class="rep"><svg viewBox="0 0 160 40"><path d="M150 8 Q80 44 12 16" stroke="#e0424f" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M26 8 L10 16 L22 28" stroke="#e0424f" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Repeat</span></div>';
/* Week 1 builds rules from TWO shapes (workbook p.3); Week 2 from THREE (workbook p.9).
   Both weeks number their rules 1-4, so every screen that says "Rule 3" stays honest. */
const RULES_W1={1:'CT',2:'CCTT',3:'CCT',4:'CTTT'};          // AB, AABB, AAB, ABBB
const RULES_W2={1:'SCT',2:'SSCT',3:'SCCT',4:'SSCTT'};       // ABC, AABC, ABBC, AABCC
const RULES_W3={1:'SCTR',2:'TRSC',3:'SSCTR',4:'SCTRR'};     // ABCD, CDAB, AABCD, ABCDD (p.15)
/* Week 4 is the REVIEW cave: "use all the pattern rules" on the four shapes, mixed structures
   taken straight off p.21 - triangle/square/circle (ABC), triangle x3/square (AAAB),
   circle x2/square/triangle (AABC), star x2/square/triangle/circle (AABCD). */
const RULES_W4={1:'TSC',2:'TTTS',3:'CCST',4:'RRSTC'};       // ABC, AAAB, AABC, AABCD (p.21)
let RULES=RULES_W1;
let SHAPES=['C','T'];
const SHAPE_NAME={S:'square',C:'circle',T:'triangle',R:'star'};
/* called by Hub.openWeek before any game renders */
/* voice keys are per-week: Week 2 speaks different sentences, so it needs its own recordings */
function vk(n){ const w=(window.Hub&&Hub.week)||1; return (w===2?'w2_':w===3?'w3_':w===4?'w4_':'')+n; }
function applyWeekShapes(w){
  const n=Number(w);
  RULES  = n===4?RULES_W4 : n===3?RULES_W3 : n===2?RULES_W2 : RULES_W1;
  SHAPES = (n===3||n===4)?['S','C','T','R'] : n===2?['S','C','T'] : ['C','T'];
  /* W4's mixed rules do not line up with the fixed S=A,C=B,T=C,R=D map (a "triangle,square,
     circle" rule would letter as "C,A,B"), and its pages print shapes, not letters - so W4
     names its rules by shape, exactly like the book, and shows no A/B/C chips. */
  SHOW_LETTERS = (n===2||n===3);             // W1 shipped without letters; W4 uses shape names
}
function unitHTMLWith(unit,render){
  let html='', prev='';
  for(const ch of unit){ if(prev && ch!==prev) html+=ARROW; html+=render(ch); prev=ch; }
  return '<div class="runit">'+html+'</div>';
}
/* Creating Patterns' rule card: the big chip on the shape */
function ruleUnitHTML(unit){ return unitHTMLWith(unit, ch=>shapeSVG(ch,'shp',true)); }
/* Thinking Math's ANSWER CARDS: the letter comes out from inside the shape and sits under it,
   where its size is its own. No arrows - the letters already separate one shape from the next. */
function ruleUnitLettered(unit){
  if(!SHOW_LETTERS) return ruleUnitHTML(unit);
  return '<div class="runit lettered">'+[...unit].map(ch=>
    '<span class="ru">'+shapeSVG(ch,'shp','none')
    +'<span class="rl" style="color:'+LETTER_INK[ch]+'">'+(LETTER_OF[ch]||'')+'</span></span>'
  ).join('')+'</div>';
}
/* the celebration banner is spoken English, word for word with the voice-over,
   so the children learn how to SAY the concept, not just see the symbols */
function capFirst(s){ return s.charAt(0).toUpperCase()+s.slice(1); }
function listSentence(words){ return capFirst(words.join(', '))+'.'; }
/* p.16 and p.17 never say "Rule 1" - they name the pattern by its letters, e.g.
   "The ABCD pattern repeats." Weeks 1 and 2 keep the rule numbers they shipped with. */
function ruleLetters(n){ return [...RULES[n]].map(c=>LETTER_OF[c]||'').join(''); }
function ruleLabelHTML(n, style){
  /* W4's mixed rules do not letter cleanly (triangle,square,circle would read "CAB"), so it names
     the card by number and lets the shapes below say the rest - exactly like the workbook. */
  if(!SHOW_LETTERS) return 'Rule '+n;
  const L = ruleLetters(n);
  if(style === 'repeats') return 'The <b>'+L+'</b> pattern repeats.';
  /* p.17 writes "an" before a letter string that starts with A, "a" otherwise */
  if(style === 'thisis')  return 'This is '+(L[0]==='A'?'an':'a')+' <b>'+L+'</b> pattern.';
  return 'Rule '+n;
}
function ruleCardHTML(n, style){ return '<div class="rlbl">'+ruleLabelHTML(n,style)+'</div>'+ruleUnitHTML(RULES[n])+REPEAT; }
function ruleSentenceHTML(unit){ return [...unit].map(c=>shapeSVG(c)).join('')+' <b>Repeat!</b>'; }
const ANIMALS={
  cat:{src:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/cat.png',name:'cat',pl:'cats'}, dog:{src:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/dog.png',name:'dog',pl:'dogs'},
  squirrel:{src:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/squirrel.png',name:'squirrel',pl:'squirrels'}, bat:{src:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/bat.png',name:'bat',pl:'bats'},
  eagle:{src:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/eagle.png',name:'eagle',pl:'eagles'}, rabbit:{src:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/rabbit.png',name:'rabbit',pl:'rabbits'},
  /* Week 2 lives in the garden, so its rounds count plants and garden bugs */
  cactus:{src:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w2/cactus.png',name:'cactus',pl:'cactuses'},
  /* Week 3 counts the things in the yard (workbook pp.18-19), cut from the pages themselves */
  car:{src:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w3/car.png',name:'car',pl:'cars'}, scooter:{src:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w3/scooter.png',name:'scooter',pl:'scooters'},
  owl:{src:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w3/owl.png',name:'owl',pl:'owls'}, moon:{src:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w3/moon.png',name:'moon',pl:'moons'},
  tree:{src:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w3/tree.png',name:'tree',pl:'trees'},
  yarddog:{src:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w3/dog.png',name:'dog',pl:'dogs'},   /* W1 already owns `dog` */
  sunflower:{src:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w2/sunflower.png',name:'sunflower',pl:'sunflowers'},
  rose:{src:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w2/rose.png',name:'rose',pl:'roses'},
  cosmos:{src:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w2/cosmos.png',name:'flower',pl:'flowers'},
  ant:{src:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w2/ant.png',name:'ant',pl:'ants'},
  bee:{src:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w2/bee.png',name:'bee',pl:'bees'},
  /* Week 4 is in the cave (workbook pp.20-25), cast cut from the repeated-addition pages themselves */
  spider:{src:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w4/spider.png?v=2',name:'spider',pl:'spiders'},
  rat:{src:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w4/rat.png?v=2',name:'rat',pl:'rats'},
  cavebat:{src:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w4/bat.png?v=2',name:'bat',pl:'bats'},   /* W1 already owns `bat` */
  ghost:{src:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w4/ghost.png?v=2',name:'ghost',pl:'ghosts'},
  pumpkin:{src:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w4/pumpkin.png?v=2',name:'pumpkin',pl:'pumpkins'},
  caterpillar:{src:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w4/caterpillar.png?v=2',name:'caterpillar',pl:'caterpillars'},
  blob:{src:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w4/monster.png?v=2',name:'monster',pl:'monsters'}
};
const NUM_WORDS=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve',
                 'thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty',
                 'twenty-one','twenty-two','twenty-three','twenty-four'];   /* W3 reaches 6+6+6+6 */

/* ================= shared game kit (audio, stars, heroes, talk-first intro, celebration, end) ================= */
function makeCKit(pfx){
  // shake feedback (makeBKit parity; the old C ky called this and silently threw)
  var _K_shake=function(el){ el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); setTimeout(function(){ el.classList.remove('shake'); },450); };
  const $=id=>document.getElementById(pfx+'_'+id);
  const STAR='M12 2l3 6.3 6.9.9-5 4.8 1.2 6.9L12 18.6 5.9 21l1.2-6.9-5-4.8 6.9-.9z';
  const K={ $, STAR, runSeq:0, SFX:{}, sayNode:null, cheerNode:null, fwSound:null, timers:[] };
  K.reg=function(name,src,fallbackText,vol){ src=/\?/.test(src)?src:src+'?v=pace3'; let ok=true; const a=new Audio(src); a.preload='none'; a.volume=(vol==null?1:vol);
    a.addEventListener('error',()=>{ok=false;});
    K.SFX[name]={a,ok:()=>ok,fallbackText}; };
  K.stopSound=function(n){ if(n){ try{n.pause(); n.currentTime=0;}catch(e){} } return null; };
  K.play=function(name){ const s=K.SFX[name]; if(!s) return null;
    if(s.ok()){ try{ const n=s.a.cloneNode(true); n.volume=s.a.volume; n.play().catch(()=>{}); return n; }catch(e){} }
    if(s.fallbackText) K.speak(s.fallbackText); return null; };
  K.speak=function(text){ if(!('speechSynthesis' in window)||!text) return; try{ const u=new SpeechSynthesisUtterance(text); u.lang='en-US'; u.rate=.88; u.pitch=1.1;
    const vs=speechSynthesis.getVoices(); const v=vs.find(x=>/en[-_]?US/i.test(x.lang)&&/female|zira|samantha|aria|jenny|google/i.test(x.name))||vs.find(x=>/^en/i.test(x.lang)); if(v) u.voice=v;
    speechSynthesis.cancel(); speechSynthesis.speak(u); }catch(e){} };
  K.later=function(fn,ms){ const id=setTimeout(fn,ms); K.timers.push(id); return id; };
  K.clearTimers=function(){ K.timers.forEach(clearTimeout); K.timers=[]; };
  // FIX 6: shared Next arrow — celebrate() shows it and defers the round advance until it is tapped.
  K.hideNext=function(){ var b=document.getElementById('k_nextBtn'); if(b){ b.classList.remove('on'); b.hidden=true; b._go=null; } };
  K.showNext=function(go){ var b=document.getElementById('k_nextBtn'); if(!b){ go&&go(); return; }
    if(!b._wired){ b._wired=true; b.addEventListener('click',function(){ var g=b._go; b._go=null; b.classList.remove('on'); b.hidden=true; if(g) g(); }); }
    b._go=go; b.hidden=false; requestAnimationFrame(function(){ b.classList.add('on'); }); };
  /* say a line; cb when it ends (runSeq-guarded); est = fallback ms */
  K.say=function(name,cb,est){ const seq=K.runSeq; K.sayNode=K.stopSound(K.sayNode); try{speechSynthesis.cancel();}catch(e){} K.sayNode=K.play(name);
    let done=false; const fin=()=>{ if(done||seq!==K.runSeq) return; done=true; cb&&cb(); };
    if(K.sayNode){ K.sayNode.addEventListener('ended',()=>K.later(fin,250),{once:true});
      const n=K.sayNode; let g=null;
      // backstop only (the 'ended' listener above is the real finish): sized to what is LEFT to play and re-armed as the
      // clip loads and plays, so a line whose duration was not yet known is never cut mid-sentence
      const arm=()=>{ if(done) return; if(g!=null) clearTimeout(g); const d=n.duration, t=n.currentTime||0;
        g=K.later(fin,(typeof d==='number'&&isFinite(d)&&d>0.5)?(Math.max(0,d-t)*1000+1500):Math.max(est||0,12000)); };
      n.addEventListener('loadedmetadata',arm); n.addEventListener('durationchange',arm); n.addEventListener('timeupdate',arm); arm(); }
    else K.later(fin,est||4500);
    return K.sayNode; };

  // THE QUESTION IS ALWAYS HEARD (William 09-16). K.ask reads it; until it has ended, taps on the board are swallowed
  // (navigation excepted) so no answer can cut it off. Every game unlocks in K.ask's callback.
  K.asking=false;
  (function(){ const root=document.getElementById(pfx+'_app'); if(!root) return;
    const NAV='[id$=_homeBtn],[id$=_backBtn],[id$=_againBtn],[id$=_endHomeBtn],.homeBtn,.backBtn,.vidSizeBtn,.intro,#k_nextBtn';
    const swallow=e=>{ if(!K.asking) return; const t=e.target; if(t&&t.closest&&(t.closest(NAV)||t.closest('[data-m8early]'))) return;
      e.stopPropagation(); e.preventDefault(); };
    ['pointerdown','click'].forEach(tp=>root.addEventListener(tp, swallow, true)); })();
  K.ask=function(name,cb,est){ const seq=K.runSeq; K.asking=true;
    let done=false; const fin=()=>{ if(done) return; done=true; if(seq!==K.runSeq) return; K.asking=false; cb&&cb(); };
    K.say(name, fin, est);
    K.later(fin, (est||6000)+9000);   // last-resort release if neither 'ended' nor K.say's own guard ever fires
    return K.sayNode; };
  K.buildStars=function(n){ $('stars').innerHTML=Array.from({length:n},()=>'<svg class="st" viewBox="0 0 24 24"><path d="'+STAR+'"/></svg>').join(''); };
  K.litStars=function(n){ [...$('stars').children].forEach((s,i)=>s.classList.toggle('on',i<n)); };
  /* heroes: girl LEFT, boy RIGHT — they hop on every win */
  const LImg=$('heroLImg'), RImg=$('heroRImg'), LVid=$('heroLVid'), RVid=$('heroRVid');
  /* Each week celebrates with ITS OWN cast - the HTML only carries Week 1's files as defaults,
     so applyHeroWeek() repoints every hero slot when the week changes. */
  K.applyHeroWeek=function(){
    const wk=((window.Hub&&Hub.week)||1);
    const set=wk===4
      ? {gi:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w4/hero_girl_idle.png?v=3', bi:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w4/hero_boy_idle.png?v=3',
         gv:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w4/hero_girl_cheer.webm?v=3', bv:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w4/hero_boy_cheer.webm?v=3'}
      : wk===3
      ? {gi:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w3/hero_girl_idle.png?v=3', bi:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w3/hero_boy_idle.png?v=3',
         gv:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w3/hero_girl_cheer.webm?v=3', bv:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w3/hero_boy_cheer.webm?v=3'}
      : wk===2
      ? {gi:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w2/hero_girl_idle.png?v=1', bi:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w2/hero_boy_idle.png?v=1',
         gv:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w2/hero_girl_cheer.webm?v=1', bv:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w2/hero_boy_cheer.webm?v=1'}
      : {gi:'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7',   bi:'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7',
         gv:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7/hero_girl_cheer.webm?v=4', bv:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7/hero_boy_cheer.webm?v=3'};
    const put=(el,src)=>{ if(el && el.getAttribute('src')!==src){ el.setAttribute('src',src);
      if(el.tagName==='VIDEO'){ try{ el.load(); }catch(e){} } } };
    put(LImg,set.gi); put(RImg,set.bi); put(LVid,set.gv); put(RVid,set.bv);
  };
  const hImgs=[LImg,RImg].filter(Boolean), hVids=[LVid,RVid].filter(Boolean);
  K.resetHeroes=function(){
    hVids.forEach(v=>{ try{ v.pause(); v.onended=null; v.currentTime=0; }catch(e){} v.style.opacity='0'; });
    hImgs.forEach(i=>{ i.style.opacity='1'; i.classList.remove('hop','hop2'); }); };
  /* preload only — never call load(), it resets readyState and kills the first celebration */
  K.preloadHeroes=function(){ K.applyHeroWeek(); hVids.forEach(v=>{ try{ v.preload='auto'; }catch(e){} }); };
  /* on a win the 3D characters actually celebrate; the CSS hop is only a fallback */
  K.playHeroes=function(){
    hImgs.forEach((img,i)=>{
      const v=hVids[i];
      const hop=()=>{ if(!img) return; const cls=i?'hop2':'hop'; img.classList.remove(cls); void img.offsetWidth; img.classList.add(cls); };
      if(!v){ hop(); return; }
      try{ v.currentTime=0; }catch(e){}
      v.onended=()=>{ try{ v.pause(); }catch(e){} v.style.opacity='0'; if(img) img.style.opacity='1'; };
      /* show the clip immediately; only fall back if play() actually rejects */
      if(img) img.style.opacity='0';
      v.style.opacity='1';
      const pr=v.play();
      if(pr && pr.catch) pr.catch(()=>{ v.style.opacity='0'; if(img) img.style.opacity='1'; hop(); });
    }); };
  /* the 3D pair is fixed: girl on the left, boy on the right, on every screen */
  K.setHeroes=function(){};
  /* sentence banner */
  const el_sentence=$('sentence');
  K.showSentence=function(praise,html,icons){
    el_sentence.innerHTML='<span class="cmp">'+praise+'</span>'
      +'<div class="celIcons">'+(icons||'')+'</div><span class="snt">'+html+'</span>';
    /* the fade rule is `.cgame.celebrating .choiceZone`, so the class MUST land on .cgame -
       offsetParent resolves to the panel and the rule silently never matched. */
    const game=el_sentence.closest('.cgame');
    const host=el_sentence.offsetParent||el_sentence.parentElement;
    {
      const hb=host.getBoundingClientRect();
      /* The banner now carries the answer as pictures, so it no longer has to keep the board
         visible behind it - it takes the whole middle of the page instead: everything below
         the workbook header, down to the heroes. The heroes are the one thing it never covers,
         because they ARE the celebration. (The answer choices still fade out under it - see
         the `.celebrating .choiceZone` rule - so nothing shows through.) */
      const heroTop=Math.min(...[...game.querySelectorAll('.hero')]
        .filter(h=>h.offsetParent!==null).map(h=>h.getBoundingClientRect().top), Infinity);
      const headEl=game.querySelector('.head');
      const headBot=(headEl && headEl.offsetParent!==null) ? headEl.getBoundingClientRect().bottom : hb.top;
      const wTop=headBot+6, wBot=(isFinite(heroTop)?heroTop:hb.bottom)-8;
      const mid=((wTop+wBot)/2-hb.top)/hb.height*100;
      el_sentence.style.setProperty('--celTop', mid.toFixed(1)+'%');
      el_sentence.__band = Math.max(80, wBot-wTop);
    }
    game.classList.add('celebrating');
    el_sentence.classList.remove('on'); void el_sentence.offsetWidth; K.fitSentence(); el_sentence.classList.add('on'); };
  K.fitSentence=function(){
    const snt=el_sentence.querySelector('.snt'), cmp=el_sentence.querySelector('.cmp');
    if(!snt) return;
    const host=el_sentence.offsetParent||el_sentence.parentElement;
    const cs=getComputedStyle(el_sentence);
    if(el_sentence.clientWidth<=0) return;
    /* it is meant to fill the middle of the page now, so it uses nearly all of that window */
    const maxH = (el_sentence.__band || host.clientHeight*0.30)*0.94;
    let lo=12, hi=Math.min(120, host.clientHeight*0.075), best=lo;
    for(let i=0;i<24;i++){
      const mid=(lo+hi)/2;
      el_sentence.style.setProperty('--celFont', mid+'px');
      el_sentence.style.setProperty('--celIco', (mid*1.45)+'px');   // pictures grow with the words
      /* HEIGHT is the only real constraint once the text wraps: scrollWidth on a wrapping
         block returns the element's own width, not the text's, so a width test can never
         pass and pins the size to the floor. */
      if(el_sentence.scrollHeight<=maxH){ best=mid; lo=mid; } else hi=mid;
    }
    el_sentence.style.setProperty('--celFont', best+'px');
    el_sentence.style.setProperty('--celIco', (best*1.45)+'px');
    snt.style.fontSize=''; };
  K.hideSentence=function(){ el_sentence.classList.remove('on');
    const g=el_sentence.closest('.cgame'); if(g) g.classList.remove('celebrating'); };
  /* talk-first intro overlay: the character speaks (keyed webm carries its own voice), tap to skip */
  const intro=$('intro'), introText=$('introText'), introChar=$('introChar'), introImg=$('introImg'), introVid=$('introVid');
  let introDone=null;
  K.intro=function(o,onDone){ const seq=K.runSeq; introText.innerHTML=o.text||''; intro.classList.add('on'); introChar.classList.add('talking');
    introVid.style.opacity='0'; introImg.style.opacity='1';
    if(o.still) introImg.src=o.still;
    let finished=false, decided=false;
    const finish=(why)=>{ if(finished||seq!==K.runSeq) return; finished=true; introDone=null;
      const reask = why==='tap' && o.question && o.voice;   // the presenter WAS the question: read it again
      intro.classList.remove('on'); introChar.classList.remove('talking');
      try{ introVid.pause(); introVid.onended=null; introVid.ontimeupdate=null; introVid.removeAttribute('src'); introVid.load(); }catch(e){}
      K.sayNode=K.stopSound(K.sayNode); try{speechSynthesis.cancel();}catch(e){}
      if(reask) K.ask(o.voice, onDone, o.est); else onDone&&onDone(); };
    introDone=finish;
    const startVoice=()=>{ if(finished) return; K.later(()=>{ if(seq===K.runSeq && !finished) K.say(o.voice,()=>K.later(finish,350),o.est||6000); },300); };
    if(o.video){
      try{ introVid.muted=false; introVid.src=o.video; introVid.load(); }catch(e){}
      introVid.oncanplay=()=>{ if(seq!==K.runSeq||decided) return; decided=true;
        introVid.style.opacity='1'; introImg.style.opacity='0'; introChar.classList.remove('talking');
        introVid.onended=()=>{ if(seq===K.runSeq) K.later(finish,300); };
        const p=introVid.play();
        if(p&&p.catch) p.catch(()=>{ try{ introVid.muted=true; introVid.play().catch(()=>{}); }catch(e){} startVoice(); });
        // backstop sized to what is LEFT to play, re-armed as it plays: a clip decoding slower than real time is not cut
        let vg=null; const varm=()=>{ if(finished||seq!==K.runSeq) return; if(vg!=null) clearTimeout(vg);
          const d=introVid.duration, t=introVid.currentTime||0;
          vg=K.later(finish,(isFinite(d)&&d>0)?(Math.max(0,d-t)*1000+3000):20000); };
        introVid.ontimeupdate=varm; varm(); };
      introVid.onerror=()=>{ if(seq!==K.runSeq||decided) return; decided=true; startVoice(); };
      K.later(()=>{ if(seq!==K.runSeq||decided) return; decided=true; introVid.oncanplay=null; startVoice(); },1800);
    } else { decided=true; startVoice(); } };
  intro.addEventListener('click',()=>{ if(introDone) introDone('tap'); });
  K.hideIntro=function(){ introDone=null; intro.classList.remove('on'); introChar.classList.remove('talking');
    try{ introVid.pause(); introVid.removeAttribute('src'); introVid.load(); }catch(e){} };
  /* fireworks + end */
  const fw=$('fw');
  K.playEndFireworks=function(){ fw.loop=true; fw.muted=true; fw.style.opacity='0.95'; try{fw.currentTime=0;}catch(e){} fw.play().catch(()=>{});
    K.fwSound=K.stopSound(K.fwSound); const s=K.SFX.fireworks; if(s&&s.ok()){ try{ const n=s.a.cloneNode(true); n.loop=true; n.volume=0; n.play().catch(()=>{});
      const target=s.a.volume,t0=performance.now(); (function ramp(){const k=Math.min(1,(performance.now()-t0)/400); n.volume=target*k; if(k<1) requestAnimationFrame(ramp);})(); K.fwSound=n; }catch(e){} } };
  K.stopEndFireworks=function(){ fw.style.opacity='0'; try{fw.pause(); fw.currentTime=0;}catch(e){} K.fwSound=K.stopSound(K.fwSound); };
  K.endGame=function(rounds,score){ $('endStars').innerHTML=Array.from({length:rounds},(_,i)=>
      '<svg viewBox="0 0 24 24"><path d="'+STAR+'" fill="'+(i<score?'#ffc23e':'#efe6d5')+'" stroke="'+(i<score?'#eaa41c':'#d8ccb4')+'" stroke-width="1.1"/></svg>').join('');
    $('end').style.display='flex';
    K.fanfareNode=K.stopSound(K.fanfareNode); K.fanfareNode=K.play('celebrate');
    const s=K.SFX.cheer; if(s&&s.ok()){ try{ const n=s.a.cloneNode(true); n.volume=0; n.play().catch(()=>{}); const t0=performance.now(),target=s.a.volume;
      (function ramp(){const k=Math.min(1,(performance.now()-t0)/1400); n.volume=target*k; if(k<1) requestAnimationFrame(ramp);})(); K.cheerNode=n; }catch(e){} }
    K.playEndFireworks(); };
  K.stopAll=function(){ K.runSeq++; K.asking=false; K.clearTimers(); K.sayNode=K.stopSound(K.sayNode); K.cheerNode=K.stopSound(K.cheerNode); K.fanfareNode=K.stopSound(K.fanfareNode);
    K.stopEndFireworks(); try{speechSynthesis.cancel();}catch(e){} K.hideSentence(); K.resetHeroes(); K.hideIntro(); K.hideNext(); $('end').style.display='none'; };
  K.celebrate=function(voiceKey,praise,html,onDone,icons){ const seq=K.runSeq;
    K.showSentence(praise,html,icons); K.sayNode=K.stopSound(K.sayNode); K.sayNode=K.play(voiceKey);
    K.later(()=>{ if(seq===K.runSeq) K.playHeroes(); },120);
    let advanced=false; const finish=()=>{ if(advanced||seq!==K.runSeq) return; advanced=true; K.clearTimers();
      K.hideSentence(); K.sayNode=K.stopSound(K.sayNode); try{speechSynthesis.cancel();}catch(e){} K.resetHeroesAfterCheer(); K.showNext(onDone); };
    const hold=1400;
    if(K.sayNode){ K.sayNode.addEventListener('ended',()=>{ if(seq===K.runSeq) K.later(finish,hold); },{once:true});
      const d=K.sayNode.duration; K.later(finish,(typeof d==='number'&&isFinite(d)&&d>1)?(d*1000+hold+500):9000); }
    else K.later(finish,5200); };
  K.wrongOn=function(el){ K.play('wrong'); if(!el) return; el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); setTimeout(()=>el.classList.remove('shake'),450); };
  K.reg('correct','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/sfx/correct.mp3'); K.reg('wrong','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/sfx/wrong.mp3'); K.reg('pop','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/sfx/pop.mp3',null,0.8);
  K.reg('tap','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/sfx/mouse_click.mp3',null,0.85); K.reg('cheer','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/sfx/cheer.mp3',null,1.0); K.reg('fireworks','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/sfx/fireworks_sound.mp3',null,0.95);
  K.reg('celebrate','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/sfx/celebrate.mp3',null,0.9);
  K.wireNav=function(game){
    $('againBtn').addEventListener('click',e=>pressThen(e.currentTarget,()=>game.start(game._lastAct)));
    $('endHomeBtn').addEventListener('click',e=>pressThen(e.currentTarget,()=>{ game.stop(); App.home(); }));
    $('homeBtn').addEventListener('click',e=>pressThen(e.currentTarget,()=>{ game.stop(); App.home(); }));
    const bb=$('backBtn'); if(bb) bb.addEventListener('click',e=>pressThen(e.currentTarget,()=>{ game.stop(); App.back(); }));
  };
  K.shakeEl=function(el){ K.play('wrong'); _K_shake(el); };
  return K;
}

/* the hub owns navigation in the full site; this shim keeps the engine wiring unchanged */
const App={ engines:{}, home(){ if(window.Hub) Hub.showMenu(); }, back(){ if(window.Hub) Hub.backToActPick(); } };

/* ================= Concept Math: CREATING PATTERNS (p.4 rules 1-3, p.5 rule 4 + your own) ================= */
(function(){
const K=makeCKit('cp'), $=K.$;
const ACTS_W1={
  a1:{ ribbon:'Rules 1, 2, 3 and 4',
       intro:{voice:'cp_a1_intro', video:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7/talk_cp_a1.webm?v=3', still:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7/talk_cp_a1_idle.png?v=1',
              text:'Use rules <b>1</b>, <b>2</b>, <b>3</b> and <b>4</b><br>to create patterns!', est:9000},
       rounds:[ {rule:1, strip:'CT______'}, {rule:2, strip:'__TT__TT'}, {rule:3, strip:'CCT___CCT'}, {rule:4, strip:'C___C___'} ]},
  a2:{ ribbon:'Make your own rule',
       intro:{voice:'cp_a2_intro', video:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7/talk_cp_a2.webm?v=3', still:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7/talk_cp_a2_idle.png?v=1',
              text:'Make your <b>own</b> rule.<br>Then use it with the animals!', est:8500},
       /* set a rule, confirm it, then solve with this week's book animals */
       rounds:[ {free:5, len:6}, {apply:5, an:['cat','dog']},
                {free:6, len:8}, {apply:6, an:['squirrel','rabbit']} ]}
};
/* Week 2: the same two activities, but every rule is built from THREE shapes and the
   apply rounds use the garden cast from this week's pages. */
const ACTS_W2={
  /* page 10 - "Use rules 1, 2 and 3 to create patterns." The four strips are the page's four
     strips: rule 1 short, rule 2 with only the circle+triangle given, then rule 3 twice. */
  a1:{ ribbon:'Rules 1, 2 and 3',
       intro:{voice:'w2_cp_a1_intro', video:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w2/talk_cp_a1.webm?v=2', still:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w2/talk_cp_a1_idle.png?v=2',
              text:'Use rules <b>1</b>, <b>2</b> and <b>3</b><br>to create patterns!', est:9000},
       rounds:[ {rule:1, strip:'SCT___'},
                {rule:2, strip:'__CT__CT'},
                {rule:3, strip:'SCCT____'},
                {rule:3, strip:'SCCT________'} ]},
  /* page 11 - "Use pattern rule 4 to create patterns. Then make your own."  The second strip is
     given completely blank on the page, so the child works from the rule card alone. */
  a2:{ ribbon:'Rule 4, then your own',
       intro:{voice:'w2_cp_a2_intro', video:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w2/talk_cp_a2.webm?v=2', still:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w2/talk_cp_a2_idle.png?v=2',
              text:'Use pattern rule <b>4</b>.<br>Then make your <b>own</b>!', est:8500},
       rounds:[ {rule:4, strip:'SS___SS___'},
                {rule:4, strip:'__________'},
                {free:5, len:8},
                {free:6, len:10} ]}
};
/* Week 3: FOUR shapes (square, circle, triangle, star). The strips are the workbook's own -
   p.16 gives part of each pattern and asks the child to finish it, p.17 gives nothing at all. */
const ACTS_W3={
  /* page 16 - "Follow the rule to complete the patterns." */
  a1:{ ribbon:'Creating Patterns Using Four Shapes',
       page:{ note:'Create pattern rules.', say:'Complete all<br>the patterns!',
              step:'<span class="stepNo">(1)</span> Follow the rule to complete the patterns.',
              label:'repeats' },
       intro:{voice:'w3_cp_a1_intro', video:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w3/talk_cp_a1.webm?v=3', still:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w3/talk_cp_a1_idle.png?v=3',
              text:'Now we have <b>four</b> shapes!<br>Follow the rule to finish each pattern.', est:9500},
       rounds:[ {rule:1, strip:'SCTR____'},
                {rule:2, strip:'T_S_T_S_'},
                {rule:3, strip:'SSCTR_____'},
                {rule:4, strip:'S___RS___R'} ]},
  /* page 17 - "Trace the lines to complete the pattern": every cell is empty, so the child
     builds one whole unit of each rule from the rule card alone. */
  a2:{ ribbon:'',
       page:{ note:'', say:'Trace the lines<br>to complete the pattern.', step:'', label:'thisis' },
       intro:{voice:'w3_cp_a2_intro', video:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w3/talk_cp_a2.webm?v=5', still:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w3/talk_cp_a2_idle.png?v=5',
              text:'Now we <b>trace</b>!<br>Follow the dotted lines to finish every pattern.', est:8000},
       /* one full unit per row, exactly the page's four rows - and traced, not tapped */
       rounds:[ {rule:1, trace:true},
                {rule:2, trace:true},
                {rule:3, trace:true},
                {rule:4, trace:true} ]}
};
/* Week 4 is the cave review: the SAME four rules, met three ways, straight off pp.21-23.
   a1  = "Complete the patterns" (p.21): first unit given, finish it forward.
   a2  = "Trace the lines to complete the pattern" (p.23): one unit, traced.
   aStart = "Start the patterns" (p.22, launched from Thinking Math): the END is given and the
            child rebuilds the BEGINNING - a leading-blank strip, no new engine needed because the
            fill runs left-to-right and target[i] is unit[i % len] whichever end is blank. */
const ACTS_W4={
  a1:{ ribbon:'Creating Patterns With All the Rules',
       page:{ note:'Use all the pattern rules.', say:'Complete all<br>the patterns!',
              step:'<span class="stepNo">(1)</span> Complete the patterns.',
              label:'repeats' },
       intro:{voice:'w4_cp_a1_intro', video:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w4/talk_cp_a1.webm?v=5', still:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w4/talk_cp_a1_idle.png?v=5',
              text:'Use all the rules<br>to complete each pattern!', est:5000},
       question:'w4_cp_a1_question',  /* after the presenter intro, a separate VO reads the on-screen question */
       /* PATTERN LAW (teacher, 2026-09-21): a strip's box count is a MULTIPLE OF THE UNIT - complete repeats only.
          Rule 1 is a 3-shape unit (TSC), so its strip is 6 boxes; it was 'TSC____' = 7, the photographed defect. */
       rounds:[ {rule:1, strip:'TSC___'},
                {rule:2, strip:'TTTS____'},
                {rule:3, strip:'CCST____'},
                {rule:4, strip:'RRSTC_____'} ]},
  a2:{ ribbon:'',
       page:{ note:'', say:'Trace the lines<br>to complete the pattern.', step:'', label:'thisis' },
       intro:{voice:'w4_cp_a2_intro', video:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w4/talk_cp_a2.webm?v=6', still:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w4/talk_cp_a2_idle.png?v=6',
              text:'Some shapes are drawn<br>with <b>dotted lines</b>!', est:5000},
       question:'w4_cp_a2_question',
       rounds:[ {rule:1, trace:true},
                {rule:2, trace:true},
                {rule:3, trace:true},
                {rule:4, trace:true} ]},
  /* p.22 - the tail is given, the head is blank; the child works out how the pattern STARTS */
  aStart:{ ribbon:'Creating Patterns — Start the Pattern',
       page:{ note:'See how the pattern starts.', say:'Start all<br>the patterns!',
              step:'<span class="stepNo">(2)</span> Start the patterns.',
              label:'repeats' },
       intro:{voice:'w4_cp_start_intro', video:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w4/talk_cp_start.webm?v=5', still:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w4/talk_cp_start_idle.png?v=5',
              text:'Aha! I see how<br>the patterns <b>start</b>.', est:8500},
       question:'w4_cp_start_question',
       rounds:[ {rule:1, strip:'___TSC'},
                {rule:2, strip:'____TTTS'},
                {rule:3, strip:'____CCST'},
                {rule:4, strip:'_____RRSTC'} ]}
};
let ACTS=ACTS_W1;
K.reg('cp_a1_intro','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/cp_a1_intro.mp3?v=2','Use rules 1, 2, 3 and 4 to create patterns. Follow the rule to complete the pattern.');
K.reg('cp_a2_intro','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/cp_a2_intro.mp3?v=2','Make your own pattern rule. Then use your rule with the animals!');
K.reg('cp_apply_intro','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/cp_apply_intro.mp3','Now use your rule with the animals. Tap the next animal!');
K.reg('cp_apply_done','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/cp_apply_done.mp3','Great job! You used your own rule with the animals. It repeats!');
K.reg('cp_rule_1','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/cp_rule_1.mp3','Rule 1: circle, triangle. Repeat!');
K.reg('cp_rule_2','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/cp_rule_2.mp3','Rule 2: circle, circle, triangle, triangle. Repeat!');
K.reg('cp_rule_3','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/cp_rule_3.mp3','Rule 3: circle, circle, triangle. Repeat!');
K.reg('cp_rule_4','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/cp_rule_4.mp3','Rule 4: circle, triangle, triangle, triangle. Repeat!');
K.reg('cp_done_1','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/cp_done_1.mp3','Great job! Circle, triangle. It repeats. It follows rule 1!');
K.reg('cp_done_2','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/cp_done_2.mp3','Excellent! Circle, circle, triangle, triangle. It repeats. It follows rule 2!');
K.reg('cp_done_3','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/cp_done_3.mp3','Amazing! Circle, circle, triangle. It repeats. It follows rule 3!');
K.reg('cp_done_4','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/cp_done_4.mp3','Wonderful! Circle, triangle, triangle, triangle. It repeats. It follows rule 4!');
K.reg('cp_free_intro','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/cp_free_intro.mp3','Now make your own rule! Use both shapes, and make it repeat.');
K.reg('cp_free_done','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/cp_free_done.mp3','Great job! You made your own pattern rule. It repeats!');
K.reg('cp_free_norep','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/cp_free_norep.mp3','Hmm, it does not repeat. Try again!');
K.reg('cp_free_both','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/cp_free_both.mp3','Use both shapes!');
K.reg('cp_free_same','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/cp_free_same.mp3','That is the same rule. Make a new rule!');
/* Week 2 - three-shape rules (square, circle, triangle) */
K.reg('w2_cp_a1_intro','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w2/cp_a1_intro.mp3','Use rules 1, 2, 3 and 4 to create patterns. Follow the rule to complete the pattern.');
K.reg('w2_cp_a2_intro','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w2/cp_a2_intro.mp3','Make your own pattern rule with three shapes. Then use your rule in the garden!');
K.reg('w2_cp_apply_intro','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w2/cp_apply_intro.mp3','Now use your rule in the garden. Tap the next plant!');
K.reg('w2_cp_apply_done','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w2/cp_apply_done.mp3','Great job! You used your own rule in the garden. It repeats!');
K.reg('w2_cp_rule_1','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w2/cp_rule_1.mp3','Rule 1: square, circle, triangle. Repeat!');
K.reg('w2_cp_rule_2','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w2/cp_rule_2.mp3','Rule 2: square, square, circle, triangle. Repeat!');
K.reg('w2_cp_rule_3','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w2/cp_rule_3.mp3','Rule 3: square, circle, circle, triangle. Repeat!');
K.reg('w2_cp_rule_4','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w2/cp_rule_4.mp3','Rule 4: square, square, circle, triangle, triangle. Repeat!');
K.reg('w2_cp_done_1','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w2/cp_done_1.mp3','Great job! Square, circle, triangle. It repeats. It follows rule 1!');
K.reg('w2_cp_done_2','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w2/cp_done_2.mp3','Excellent! Square, square, circle, triangle. It repeats. It follows rule 2!');
K.reg('w2_cp_done_3','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w2/cp_done_3.mp3','Amazing! Square, circle, circle, triangle. It repeats. It follows rule 3!');
K.reg('w2_cp_done_4','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w2/cp_done_4.mp3','Wonderful! Square, square, circle, triangle, triangle. It repeats. It follows rule 4!');
K.reg('w2_cp_free_intro','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w2/cp_free_intro.mp3','Now make your own rule! Use all three shapes, and make it repeat.');
K.reg('w2_cp_free_done','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w2/cp_free_done.mp3','Great job! You made your own pattern rule. It repeats!');
K.reg('w2_cp_free_norep','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w2/cp_free_norep.mp3','Hmm, it does not repeat. Try again!');
K.reg('w2_cp_free_both','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w2/cp_free_both.mp3','Use all three shapes!');
K.reg('w2_cp_free_same','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w2/cp_free_same.mp3','That is the same rule. Make a new rule!');
/* Week 3 - four shapes: square, circle, triangle, star */
K.reg('w3_cp_a1_intro','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w3/cp_a1_intro.mp3','Now we have four shapes! Follow the rule to finish each pattern.');
K.reg('w3_cp_a2_intro','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w3/cp_a2_intro.mp3?v=2','Now we trace! Follow the dotted lines to finish every pattern.');
/* p.17 reads its own label above every row, so the tracing page speaks that, not p.16's rules */
K.reg('w3_cp_trace_1','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w3/cp_trace_1.mp3','This is an A, B, C, D pattern. Trace the lines to complete the pattern.');
K.reg('w3_cp_trace_2','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w3/cp_trace_2.mp3','This is a C, D, A, B pattern. Trace the lines to complete the pattern.');
K.reg('w3_cp_trace_3','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w3/cp_trace_3.mp3','This is an A, A, B, C, D pattern. Trace the lines to complete the pattern.');
K.reg('w3_cp_trace_4','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w3/cp_trace_4.mp3','This is an A, B, C, D, D pattern. Trace the lines to complete the pattern.');
K.reg('w3_cp_apply_intro','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w3/cp_apply_intro.mp3','Now use your rule in the yard. Tap the next one!');
K.reg('w3_cp_apply_done','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w3/cp_apply_done.mp3','Great job! You used your own rule in the yard. It repeats!');
K.reg('w3_cp_rule_1','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w3/cp_rule_1.mp3','Rule 1: square, circle, triangle, star. Repeat!');
K.reg('w3_cp_rule_2','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w3/cp_rule_2.mp3','Rule 2: triangle, star, square, circle. Repeat!');
K.reg('w3_cp_rule_3','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w3/cp_rule_3.mp3','Rule 3: square, square, circle, triangle, star. Repeat!');
K.reg('w3_cp_rule_4','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w3/cp_rule_4.mp3','Rule 4: square, circle, triangle, star, star. Repeat!');
K.reg('w3_cp_done_1','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w3/cp_done_1.mp3','Great job! Square, circle, triangle, star. It repeats. It follows rule 1!');
K.reg('w3_cp_done_2','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w3/cp_done_2.mp3','Excellent! Triangle, star, square, circle. It repeats. It follows rule 2!');
K.reg('w3_cp_done_3','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w3/cp_done_3.mp3','Amazing! Square, square, circle, triangle, star. It repeats. It follows rule 3!');
K.reg('w3_cp_done_4','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w3/cp_done_4.mp3','Wonderful! Square, circle, triangle, star, star. It repeats. It follows rule 4!');
K.reg('w3_cp_free_intro','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w3/cp_free_intro.mp3','Now make your own rule! Use all four shapes, and make it repeat.');
K.reg('w3_cp_free_done','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w3/cp_free_done.mp3','Great job! You made your own pattern rule. It repeats!');
K.reg('w3_cp_free_norep','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w3/cp_free_norep.mp3','Hmm, it does not repeat. Try again!');
K.reg('w3_cp_free_both','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w3/cp_free_both.mp3','Use all four shapes!');
K.reg('w3_cp_free_same','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w3/cp_free_same.mp3','That is the same rule. Make a new rule!');
/* Week 4 - the cave review names its four mixed rules by shape, not by letter (pp.21-23) */
K.reg('w4_cp_a1_intro','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w4/cp_a1_intro.mp3?v=5','Use all the rules to complete each pattern.');
K.reg('w4_cp_a1_question','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w4/cp_a1_question.mp3?v=1','Complete all the patterns!');  /* separate VO reads the on-screen question after the presenter */
K.reg('w4_cp_a2_question','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w4/cp_a2_question.mp3?v=1','Trace the lines to complete the pattern.');
K.reg('w4_cp_start_question','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w4/cp_start_question.mp3?v=1','Start all the patterns!');
K.reg('w4_cp_a2_intro','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w4/cp_a2_intro.mp3?v=6','Some shapes are drawn with dotted lines!');
K.reg('w4_cp_start_intro','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w4/cp_start_intro.mp3?v=5','See how the pattern ends. Now start the pattern the same way!');
K.reg('w4_cp_rule_1','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w4/cp_rule_1.mp3','Rule 1: triangle, square, circle. Repeat!');
K.reg('w4_cp_rule_2','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w4/cp_rule_2.mp3','Rule 2: triangle, triangle, triangle, square. Repeat!');
K.reg('w4_cp_rule_3','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w4/cp_rule_3.mp3','Rule 3: circle, circle, square, triangle. Repeat!');
K.reg('w4_cp_rule_4','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w4/cp_rule_4.mp3','Rule 4: star, star, square, triangle, circle. Repeat!');
K.reg('w4_cp_done_1','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w4/cp_done_1.mp3','Great job! Triangle, square, circle. It repeats. It follows rule 1!');
K.reg('w4_cp_done_2','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w4/cp_done_2.mp3','Excellent! Triangle, triangle, triangle, square. It repeats. It follows rule 2!');
K.reg('w4_cp_done_3','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w4/cp_done_3.mp3','Amazing! Circle, circle, square, triangle. It repeats. It follows rule 3!');
K.reg('w4_cp_done_4','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w4/cp_done_4.mp3','Wonderful! Star, star, square, triangle, circle. It repeats. It follows rule 4!');
K.reg('w4_cp_trace_1','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w4/cp_trace_1.mp3','Triangle, square, circle. Trace the lines to complete the pattern.');
K.reg('w4_cp_trace_2','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w4/cp_trace_2.mp3','Triangle, triangle, triangle, square. Trace the lines to complete the pattern.');
K.reg('w4_cp_trace_3','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w4/cp_trace_3.mp3','Circle, circle, square, triangle. Trace the lines to complete the pattern.');
K.reg('w4_cp_trace_4','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w4/cp_trace_4.mp3','Star, star, square, triangle, circle. Trace the lines to complete the pattern.');
const PRAISE=['Great job!','Excellent!','Amazing!','Wonderful!'];
let act='a1', roundIdx=0, score=0, locked=true, fillIdx=-1, seqArr=[], target=[], freeMode=false, applyMode=false, applyAn=null, freeUnits={};
/* in the apply rounds the same rule is shown with this week's book animals */
function cellHTML(k){ if(!k) return '';
  if(applyMode){ const a=ANIMALS[applyAn[Math.max(0,SHAPES.indexOf(k))]]; return '<img class="shp" src="'+a.src+'" alt="'+a.name+'">'; }
  return shapeSVG(k); }
const ruleEl=$('rule'), strip=$('strip'), tray=$('tray'), undoBtn=$('undo'), checkBtn=$('check'), trayLbl=$('trayLbl');
/* ---------------- tracing (workbook p.17) ----------------
   All four are <path>s on purpose: getTotalLength/getPointAtLength are only reliably
   implemented for <path> across browsers, and the ink depends on both. */
const TRACE_D={
  S:'M18 11 H82 A7 7 0 0 1 89 18 V82 A7 7 0 0 1 82 89 H18 A7 7 0 0 1 11 82 V18 A7 7 0 0 1 18 11 Z',
  C:'M92 50 A42 42 0 1 1 8 50 A42 42 0 1 1 92 50 Z',
  T:'M50 12 L92 88 L8 88 Z',
  R:'M50 7 L62 37 L94 38 L69 58 L78 89 L50 71 L22 89 L31 58 L6 38 L38 37 Z'
};
const TRACE_INK={S:'#b7202c',C:'#2f79bf',T:'#e08a1e',R:'#3aa14e'};
const TRACE_N=90;      // waypoints per outline
const TRACE_HIT=8;     // how near the LINE the finger must be, in the 0-100 shape units
const TRACE_STEP=4;    // how far along the outline one move may carry the pencil
const TRACE_DONE=0.92; // a fingertip cannot hit a star's points exactly, and need not
const TRACE_GAP=4;     // ...but what is left must be specks, never one unclosed stretch
let traceMode=false, traceSt=[], tracingNow=false, tracePrev=null;
function traceCellHTML(k){
  return '<svg class="traceSvg" viewBox="0 0 100 100">'
       + '<path class="tGuide" d="'+TRACE_D[k]+'"/>'
       + '<path class="tInk" d="'+TRACE_D[k]+'" stroke="'+TRACE_INK[k]+'"/></svg>';
}
function initTrace(){
  traceSt=[];
  [...strip.querySelectorAll('.slot.trace')].forEach(slot=>{
    const i=Number(slot.dataset.i), ink=slot.querySelector('.tInk');
    const L=ink.getTotalLength(), pts=[];
    for(let j=0;j<TRACE_N;j++){ const p=ink.getPointAtLength(j*L/TRACE_N); pts.push([p.x,p.y]); }
    traceSt[i]={slot,ink,L,pts,hit:new Array(TRACE_N).fill(false),head:null,done:false};
    ink.style.strokeDasharray='0 '+L;
  });
}
/* Turn the visited map into a dash pattern, so the ink appears exactly where the finger went.
   A dash list must start with a DRAWN run, hence the leading zero when the start is untraced. */
function paintTrace(st){
  const seg=st.L/TRACE_N, runs=[]; let v=st.hit[0], c=0;
  for(let j=0;j<TRACE_N;j++){ if(st.hit[j]===v) c++; else { runs.push(c); v=st.hit[j]; c=1; } }
  runs.push(c);
  if(!st.hit[0]) runs.unshift(0);
  if(runs.length%2) runs.push(0);
  st.ink.style.strokeDasharray=runs.map(n=>(n*seg).toFixed(2)).join(' ');
}
/* the outline is a closed loop, so "how far apart" is the shorter way round */
function loopGap(a,b){ const d=Math.abs(a-b); return Math.min(d, TRACE_N-d); }
/* which waypoint is the finger on, if any */
function nearestWp(st,x,y){
  let best=-1, bd=TRACE_HIT*TRACE_HIT;
  for(let j=0;j<TRACE_N;j++){
    const dx=st.pts[j][0]-x, dy=st.pts[j][1]-y, d=dx*dx+dy*dy;
    if(d<=bd){ bd=d; best=j; }
  }
  return best;
}
/* ink every waypoint between the pencil and where it just moved to */
function inkBetween(st,from,to){
  const fwd=(to-from+TRACE_N)%TRACE_N, back=(from-to+TRACE_N)%TRACE_N;
  const n=Math.min(fwd,back), dir=(fwd<=back)?1:-1;
  for(let k=0;k<=n;k++) st.hit[(from+dir*k+TRACE_N)%TRACE_N]=true;
}
function traceAt(cx,cy,pressing){
  const el=document.elementFromPoint(cx,cy);
  const slot=el&&el.closest?el.closest('.slot.trace'):null;
  if(!slot){ tracePrev=null; return; }
  const i=Number(slot.dataset.i), st=traceSt[i];
  if(!st||st.done){ tracePrev=null; return; }
  const r=slot.getBoundingClientRect();
  const p=[(cx-r.left)/r.width*100, (cy-r.top)/r.height*100];
  /* a press only puts the pencil down; it never draws */
  if(pressing || !tracePrev || tracePrev.i!==i){
    const j=nearestWp(st,p[0],p[1]);
    st.head = (j<0) ? null : j;
    tracePrev={i,p};
    return;
  }
  const from=tracePrev.p;
  /* sample finely so a fast swipe still lands on consecutive waypoints instead of jumping */
  const steps=Math.max(1,Math.ceil(Math.hypot(p[0]-from[0],p[1]-from[1])/1.5));
  for(let t=1;t<=steps;t++){
    const x=from[0]+(p[0]-from[0])*t/steps, y=from[1]+(p[1]-from[1])*t/steps;
    const j=nearestWp(st,x,y);
    if(j<0) continue;                                  // off the line: nothing happens
    if(st.head===null){ st.head=j; st.hit[j]=true; continue; }
    if(loopGap(st.head,j)>TRACE_STEP){
      /* They have wandered off the line and rejoined somewhere else. Put the pencil down
         there and ink NOTHING in between - the skipped stretch stays dotted, and since a
         shape now only completes with no gap left open, they still have to come back for it.
         Refusing to move the head instead (which is what this did) deadlocked the cell: the
         ink stopped responding until the child happened to lift their finger. */
      st.head=j; continue;
    }
    inkBetween(st,st.head,j);
    st.head=j;
  }
  tracePrev={i,p};
  paintTrace(st);
  if(traceComplete(st)) completeTrace(i);
}
/* Done means inked nearly all the way round AND with no single stretch left open - a child
   starts and ends in the same place, so a plain percentage let the shape fill itself in just
   before they closed the loop. */
function traceComplete(st){
  let n=0; for(let j=0;j<TRACE_N;j++) if(st.hit[j]) n++;
  if(n/TRACE_N<TRACE_DONE) return false;
  /* longest run of untraced waypoints, measured round the loop rather than across the array */
  let worst=0, run=0;
  for(let j=0;j<TRACE_N*2;j++){
    if(st.hit[j%TRACE_N]) run=0; else { run++; if(run>worst) worst=run; }
  }
  return Math.min(worst, TRACE_N-n) <= TRACE_GAP;
}
function completeTrace(i){
  const st=traceSt[i]; st.done=true; st.hit.fill(true); paintTrace(st);
  K.play('pop');
  const k=target[i].k; seqArr[i]=k;
  st.slot.classList.remove('next','trace'); st.slot.classList.add('filled','pop');
  st.slot.innerHTML=cellHTML(k);
  fillIdx=nextFillIdx(0); markNext();
  if(traceSt.every(t=>t.done)) finishRound();
}
strip.addEventListener('pointerdown',e=>{ if(locked||!traceMode) return;
  tracingNow=true; tracePrev=null; traceAt(e.clientX,e.clientY,true); e.preventDefault(); });
strip.addEventListener('pointermove',e=>{ if(tracingNow&&!locked&&traceMode) traceAt(e.clientX,e.clientY,false); });
['pointerup','pointercancel'].forEach(ev=>
  document.addEventListener(ev,()=>{ tracingNow=false; tracePrev=null; }));
function nextFillIdx(from){ for(let i=from;i<seqArr.length;i++){ if(seqArr[i]==null) return i; } return -1; }
function renderStrip(){
  strip.classList.toggle('n9', seqArr.length>8);
  /* W3's AABCD and ABCDD run to ten cells; at a fixed slot size the end shapes pushed straight
     through the strip's border. Shrink the slot as the row gets longer. */
  const _n=seqArr.length;
  /* a traced row is one unit long and needs a fingertip-sized target, so it gets more room */
  strip.style.setProperty('--slot', traceMode ? (_n<=4?12:10.4)+'cqh'
    : (_n<=6?6.8 : _n<=8?6.0 : _n<=10?5.0 : 4.3)+'cqh');
  strip.innerHTML=seqArr.map((k,i)=>{
    const given=target[i] && target[i].given;
    if(traceMode && !k) return '<div class="slot trace" data-i="'+i+'">'+traceCellHTML(target[i].k)+'</div>';
    if(given) return '<div class="slot given filled">'+cellHTML(k)+'</div>';
    if(k) return '<div class="slot filled'+(freeMode?' free':'')+'" data-i="'+i+'">'+cellHTML(k)+'</div>';
    return '<div class="slot'+(freeMode?' free':'')+'" data-i="'+i+'"></div>';
  }).join('');
  markNext();
}
function markNext(){ [...strip.children].forEach((s,i)=>s.classList.toggle('next', i===fillIdx)); }
function renderRound(){
  const r=ACTS[act].rounds[roundIdx];
  freeMode=!!r.free; applyMode=!!r.apply; applyAn=applyMode?r.an:null; traceMode=!!r.trace;
  if(applyMode){
    const unit=freeUnits[r.apply]||'CT';
    const L=unit.length*3<=9?unit.length*3:unit.length*2;   // about three repeats of their rule
    target=Array.from({length:L},(_,i)=>({k:unit[i%unit.length], given:i<unit.length}));
    seqArr=target.map(t=>t.given?t.k:null);
    ruleEl.className='ruleCard';
    ruleEl.innerHTML='<div class="rlbl">Your rule '+r.apply+'</div>'+unitHTMLWith(unit,cellHTML)+REPEAT;
    $('qPre').innerHTML='Use <b>your rule '+r.apply+'</b>.';
    $('qAsk').innerHTML='Tap the next <b>'+(((window.Hub&&Hub.week)===2)?'plant':'animal')+'</b>.';
    trayLbl.textContent=((window.Hub&&Hub.week)===2)?'Tap the next plant.':'Tap the next animal.';
    undoBtn.classList.add('hideBtn'); checkBtn.classList.add('hideBtn');
  }else if(!freeMode){
    const unit=RULES[r.rule];
    /* a trace round IS one unit of the rule - the page draws the outlines and nothing more */
    const cells=traceMode ? unit.length : r.strip.length;
    target=Array.from({length:cells},(_,i)=>({k:unit[i%unit.length],
      given: traceMode ? false : r.strip[i]!=='_' }));
    seqArr=target.map(t=>t.given?t.k:null);
    ruleEl.className='ruleCard'; ruleEl.innerHTML=ruleCardHTML(r.rule, (ACTS[act].page||{}).label);
    const _pg=ACTS[act].page;
    $('qPre').innerHTML = _pg ? _pg.step : 'Follow <b>rule '+r.rule+'</b>.';
    $('qPre').style.display = (_pg && !_pg.step) ? 'none' : '';
    $('qAsk').innerHTML = traceMode ? 'Trace every <b>shape</b>.' : 'Tap the next <b>shape</b>.';
    trayLbl.textContent = traceMode ? 'Trace the dotted lines.' : 'Tap the next shape.';
    undoBtn.classList.add('hideBtn'); checkBtn.classList.add('hideBtn');
  }else{
    target=Array.from({length:r.len},()=>({k:null,given:false}));
    seqArr=target.map(()=>null);
    ruleEl.className='ruleCard free'; ruleEl.innerHTML='<div class="rlbl">Rule '+r.free+'</div><div class="runit" id="cp_freeUnit"></div><div class="hint">Make your own rule!</div>';
    $('qPre').innerHTML='Create <b>rule '+r.free+'</b>.';
    $('qAsk').innerHTML='Use <b>'+(SHAPES.length>2?'all three':'both')+'</b> shapes and make it <b>repeat</b>.';
    trayLbl.textContent='Fill the boxes, then tap Check.';
    undoBtn.classList.remove('hideBtn'); checkBtn.classList.remove('hideBtn'); checkBtn.classList.remove('pulsing');
  }
  fillIdx=nextFillIdx(0);
  renderStrip();
  /* shuffled: in SHAPES order the tray reads A,B,C,D, which IS the answer for rule 1 - the
     round could be cleared left to right without reading the pattern at all */
  /* nothing to choose when tracing: the outline already says which shape it is */
  tray.style.display = traceMode ? 'none' : '';
  tray.innerHTML = traceMode ? '' : shuffle(SHAPES.slice()).map(k=>{ const lbl=applyMode?ANIMALS[applyAn[Math.max(0,SHAPES.indexOf(k))]].name:SHAPE_NAME[k];
    return '<button type="button" class="trayBtn pulsing" data-k="'+k+'" aria-label="'+lbl+'">'+cellHTML(k)+'</button>'; }).join('');
  [...tray.children].forEach(b=>b.addEventListener('click',()=>tapShape(b)));
  if(traceMode) initTrace();
}
function sayRoundRule(){
  const r=ACTS[act].rounds[roundIdx], seq=K.runSeq;
  K.asking=true;   // the round's instruction is a question: hold answers from now until it has been heard
  if(applyMode) K.later(()=>{ if(seq===K.runSeq) K.ask(vk('cp_apply_intro'),null,5000); },250);
  else if(traceMode) K.later(()=>{ if(seq===K.runSeq) K.ask(vk('cp_trace_'+r.rule),null,6000); },250);
  else if(!freeMode) K.later(()=>{ if(seq===K.runSeq) K.ask(vk('cp_rule_'+r.rule),null,5200); },250);
  else K.later(()=>{ if(seq===K.runSeq) K.ask(vk('cp_free_intro'),null,6000); },250);
}
function tapShape(btn){
  if(locked) return; K.play('tap');
  const k=btn.dataset.k;
  if(fillIdx<0) return;
  if(!freeMode && k!==target[fillIdx].k){ K.wrongOn(btn); return; }
  K.play('pop'); seqArr[fillIdx]=k;
  const slot=strip.children[fillIdx]; slot.classList.remove('next'); slot.classList.add('filled','pop'); slot.innerHTML=cellHTML(k);
  if(freeMode){ slot.classList.add('free'); updateFreeUnit(); }
  fillIdx=nextFillIdx(fillIdx+1);
  if(fillIdx<0){ if(freeMode){ checkBtn.classList.add('pulsing'); trayLbl.textContent='All full! Tap Check.'; } else finishRound(); }
  else markNext();
}
/* the celebration shows the unit the child just built, in whatever this round is drawn with */
function celIcons(list){
  return list.map(k => applyMode
    ? '<img class="celIco" src="'+ANIMALS[applyAn[Math.max(0,SHAPES.indexOf(k))]].src+'" alt="">'
    : shapeSVG(k,'celIco')).join('');
}
function updateFreeUnit(){ const u=document.getElementById('cp_freeUnit'); if(!u) return; u.innerHTML=seqArr.filter(Boolean).slice(0,SHAPES.length>2?5:4).map(k=>shapeSVG(k)).join(''); }
function finishRound(){
  locked=true; K.play('correct'); score++; K.litStars(score);
  [...tray.children].forEach(b=>{ b.classList.remove('pulsing'); b.classList.add('dim'); });
  const r=ACTS[act].rounds[roundIdx], seq=K.runSeq;
  K.later(()=>{ if(seq!==K.runSeq) return;
    if(applyMode){ K.celebrate(vk('cp_apply_done'), PRAISE[roundIdx%4],
        'You used your own rule '+(((window.Hub&&Hub.week)===2)?'in the garden':'with the animals')+'. It repeats!',
        advance, celIcons([...(freeUnits[r.apply]||'')])); }
    else if(!freeMode){ K.celebrate(vk('cp_done_'+r.rule), PRAISE[roundIdx%4],
        listSentence([...RULES[r.rule]].map(c=>SHAPE_NAME[c]))+' It repeats. It follows <b>Rule '+r.rule+'</b>!',
        advance, celIcons([...RULES[r.rule]])); }
    else { K.celebrate(vk('cp_free_done'), PRAISE[roundIdx%4],
        'You made your own pattern rule. It repeats!',
        advance, celIcons([...(freeUnits[r.free]||'')])); }
  },550);
}
function advance(){ roundIdx++; if(roundIdx<ACTS[act].rounds.length){ locked=false; renderRound(); sayRoundRule(); } else K.endGame(ACTS[act].rounds.length,score); }
/* free mode: find the repeating unit (period 2..5, at least two full repeats).
   PATTERN LAW (teacher, 2026-09-21): only COMPLETE repeats count - the period must divide the box count.
   Without `n % p` a child's ABCABCAB in 8 boxes passed as rule "ABC" and was praised while ending mid-unit.
   Every free round stays solvable: len 6 -> units 2|3, len 8 -> 2|4, len 10 -> 2|5 (3-shape weeks use 4 or 5). */
function findUnit(arr){
  const n=arr.length;
  for(let p=2;p<=5;p++){ if(n<2*p || n%p!==0) continue;
    let ok=true; for(let i=0;i<n;i++){ if(arr[i]!==arr[i%p]){ ok=false; break; } }
    if(ok) return arr.slice(0,p).join('');
  }
  return null;
}
function checkFree(){
  if(locked) return; K.play('tap');
  if(fillIdx>=0){ trayLbl.textContent='Fill all the boxes first!'; K.wrongOn(checkBtn); return; }
  const r=ACTS[act].rounds[roundIdx];
  if(!SHAPES.every(k=>seqArr.includes(k))){ K.say(vk('cp_free_both'),null,2500);
    trayLbl.textContent=(SHAPES.length>2?'Use all three shapes!':'Use both shapes!'); K.wrongOn(strip); return; }
  const unit=findUnit(seqArr);
  if(!unit){ K.say(vk('cp_free_norep'),null,3500); trayLbl.textContent='It does not repeat. Try again!'; K.wrongOn(strip); return; }
  const used=Object.values(RULES).concat(Object.values(freeUnits));
  if(used.includes(unit)){ K.say(vk('cp_free_same'),null,3500); trayLbl.textContent='That is the same rule. Make a new one!'; K.wrongOn(strip); return; }
  freeUnits[r.free]=unit; checkBtn.classList.remove('pulsing');
  const u=document.getElementById('cp_freeUnit'); if(u) u.innerHTML=[...unit].map(k=>shapeSVG(k)).join('');
  finishRound();
}
function undo(){
  if(locked||!freeMode) return; K.play('tap');
  let last=-1; for(let i=seqArr.length-1;i>=0;i--){ if(seqArr[i]!=null){ last=i; break; } }
  if(last<0) return;
  seqArr[last]=null; fillIdx=last; checkBtn.classList.remove('pulsing'); renderStrip(); updateFreeUnit();
}
strip.addEventListener('click',e=>{
  if(locked||!freeMode) return; const s=e.target.closest('.slot.free.filled'); if(!s) return; const i=Number(s.dataset.i);
  K.play('tap'); seqArr[i]=null; fillIdx=nextFillIdx(0); checkBtn.classList.remove('pulsing'); renderStrip(); updateFreeUnit();
});
undoBtn.addEventListener('click',undo); checkBtn.addEventListener('click',checkFree);
function start(a){ K.stopAll();
  const _w=(window.Hub&&Hub.week)||1; ACTS=_w===4?ACTS_W4:_w===3?ACTS_W3:_w===2?ACTS_W2:ACTS_W1;
  /* the workbook header belongs to the PAGE, so it is applied per activity below in start() */
  act=ACTS[a]?a:'a1'; roundIdx=0; score=0; freeUnits={}; locked=true;
  $('ribbon').textContent=ACTS[act].ribbon; K.setHeroes('data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7','data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7');
  $('ribbon').style.display = ACTS[act].ribbon ? '' : 'none';
  const _pg0=ACTS[act].page, _hd=$('teachRow');
  $('ribbonNote').textContent = _pg0 ? _pg0.note : '';
  if(_pg0){ $('teach').src=(_w===4?'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w4/teacher.png?v=4':'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w3/teacher.png?v=3'); $('teachSay').innerHTML=_pg0.say;
            _hd.classList.add('on'); }
  else _hd.classList.remove('on');
  $('app').classList.toggle('pageHead', !!_pg0);
  K.buildStars(ACTS[act].rounds.length); K.litStars(0); K.preloadHeroes(); renderRound();
  K.intro(ACTS[act].intro,()=>{ locked=false;
    const _q=ACTS[act].question;   /* presenter presented the problem; now a separate VO reads the on-screen question */
    if(_q) K.ask(_q,()=>sayRoundRule(),3500); else sayRoundRule(); }); }
window.CreateGame={ _lastAct:'a1', start(a){ if(a) this._lastAct=a; start(a||this._lastAct); }, stop(){ K.stopAll(); locked=true; } };
K.wireNav(window.CreateGame);
App.engines.cp=window.CreateGame;
})();

/* ================= Number Skills: REPEATED ADDITION (p.6 1+1..3+3, p.7 4+4..6+6) ================= */
(function(){
const K=makeCKit('ra'), $=K.$;
/* Week 1 adds a number to itself (n + n).  Week 2 adds it three times AND names the
   multiplication that says the same thing (n + n + n = n x 3), which is exactly what the
   boy on workbook p.13 asks for: "Let us add and multiply together!" */
const ACTS_W1={
  a1:{ heroL:'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7', heroR:'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7',
       intro:{voice:'ra_a1_intro', video:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7/talk_ra_a1.webm?v=2', still:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7/talk_ra_a1_idle.png?v=1',
              text:'Learn <b>repeated addition</b>.<br>Add the <b>same</b> number!', est:7000},
       rounds:[ {an:'cat',n:1},{an:'dog',n:2},{an:'squirrel',n:3} ] },
  a2:{ heroL:'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7', heroR:'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7',
       intro:{voice:'ra_a2_intro', video:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7/talk_ra_a2.webm?v=2', still:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7/talk_ra_a2_idle.png?v=1',
              text:'It is easy to add the <b>same</b> number!', est:6000},
       rounds:[ {an:'bat',n:4},{an:'eagle',n:5},{an:'rabbit',n:6} ] }
};
const ACTS_W2={
  a1:{ heroL:'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7', heroR:'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7',
       intro:{voice:'w2_ra_a1_intro', video:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w2/talk_ra_a1.webm?v=2', still:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w2/talk_ra_a1_idle.png?v=2',
              text:'Add the <b>same</b> number <b>three</b> times.<br>Then <b>multiply</b>!', est:7500},
       rounds:[ {an:'cactus',n:1},{an:'sunflower',n:2},{an:'rose',n:3} ] },
  a2:{ heroL:'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7', heroR:'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7',
       intro:{voice:'w2_ra_a2_intro', video:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w2/talk_ra_a2.webm?v=2', still:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w2/talk_ra_a2_idle.png?v=2',
              text:'Let us <b>add</b> and <b>multiply</b> together!', est:6500},
       rounds:[ {an:'cosmos',n:4},{an:'ant',n:5},{an:'bee',n:6} ] }
};
/* Week 3 adds the same number FOUR times and, unlike W1 and W2, also writes the multiplication
   sentence - both are printed on pp.18-19. */
const ACTS_W3={
  a1:{ heroL:'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7', heroR:'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7',
       /* p.18's top block, verbatim */
       page:{ ribbon:'Adding the Same Number Repeatedly', note:'Learn repeated addition.',
              char:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w3/ra_teacher.png', bubble:'',
              say:'<span class="r">One</span> plus <span class="r">one</span> plus <span class="r">one</span> plus <span class="r">one</span><br>equals <span class="r">one</span> times <span class="b">four</span>.' },
       intro:{voice:'w3_ra_a1_intro', video:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w3/talk_ra_a1.webm?v=4', still:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w3/talk_ra_a1_idle.png?v=4',
              text:'<b>Four</b> equal groups!<br>Add, then <b>multiply</b>!', est:8000},
       rounds:[ {an:'car',n:1},{an:'scooter',n:2},{an:'yarddog',n:3} ] },
  a2:{ heroL:'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7', heroR:'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7',
       /* p.19 carries no red tag at all - just the boy and his red balloon */
       page:{ ribbon:'', note:'', char:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w3/ra_boy.png', bubble:'red',
              say:'We can add<br>or multiply!' },
       intro:{voice:'w3_ra_a2_intro', video:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w3/talk_ra_a2.webm?v=3', still:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w3/talk_ra_a2_idle.png?v=3',
              text:'Bigger groups now!<br>Add the same number <b>four</b> times.', est:7500},
       rounds:[ {an:'owl',n:4},{an:'moon',n:5},{an:'tree',n:6} ] }
};
/* Week 4 (cave, pp.24-25) is the only week whose multiplier CHANGES round to round: p.24 does
   1+1 (x2), 2+2 (x2) then 3+3+3 (x3); p.25 does 4+4+4 (x3), 5+5+5+5 (x4), 6+6+6+6 (x4).  Each
   round therefore carries its own `add`, and the engine reads it into `curAdd` per round. */
const ACTS_W4={
  a1:{ heroL:'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7', heroR:'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7',
       page:{ ribbon:'Adding the Same Number Repeatedly', note:'Practice repeated addition.',
              char:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w4/ra_teacher.png?v=4', bubble:'',
              say:'Adding again and<br>again is <span class="r">multiplying</span>.' },
       intro:{voice:'w4_ra_a1_intro', video:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w4/talk_ra_a1.webm?v=5', still:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w4/talk_ra_a1_idle.png?v=5',
              text:'Add the <b>same</b> number.<br>Then <b>multiply</b>!', est:8000},
       question:'w4_ra_a1_question',
       rounds:[ {an:'spider',n:1,add:2},{an:'cavebat',n:2,add:2},{an:'pumpkin',n:3,add:3} ] },
  a2:{ heroL:'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7', heroR:'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7',
       page:{ ribbon:'', note:'', char:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w4/ra_boy.png?v=4', bubble:'',
              say:'Keep going!<br>You are so smart.' },
       intro:{voice:'w4_ra_a2_intro', video:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w4/talk_ra_a2.webm?v=5', still:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w4/talk_ra_a2_idle.png?v=5',
              text:'Bigger groups!<br>Add, then <b>multiply</b>.', est:7500},
       question:'w4_ra_a2_question',
       rounds:[ {an:'caterpillar',n:4,add:3},{an:'ghost',n:5,add:4},{an:'blob',n:6,add:4} ] }
};
let ACTS=ACTS_W1;
K.reg('ra_a1_intro','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/ra_a1_intro.mp3','Learn repeated addition. Add the same number!');
K.reg('ra_a2_intro','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/ra_a2_intro.mp3','It is easy to add the same number. How many? Tap the numbers.');
K.reg('ra_same','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/ra_same.mp3','Add the same number!');
K.reg('ra_count','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/ra_count.mp3','Count them!');
for(const n of [1,2,3,4,5,6]){ K.reg('ra_done_'+n,'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/ra_done_'+n+'.mp3', NUM_WORDS[n]+' plus '+NUM_WORDS[n]+' equals '+NUM_WORDS[2*n]+'!'); }
/* Week 2 - three addends, and the multiplication sentence spoken alongside it */
K.reg('w2_ra_a1_intro','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w2/ra_a1_intro.mp3','Add the same number three times. Then multiply!');
K.reg('w2_ra_a2_intro','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w2/ra_a2_intro.mp3','Let us add and multiply together. Tap the numbers.');
K.reg('w2_ra_same','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w2/ra_same.mp3','Add the same number!');
K.reg('w2_ra_count','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w2/ra_count.mp3','Count them!');
K.reg('w2_ra_mul','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w2/ra_mul.mp3','Three groups of the same number. Now multiply!');
for(const n of [1,2,3,4,5,6]){ K.reg('w2_ra_done_'+n,'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w2/ra_done_'+n+'.mp3',
    NUM_WORDS[n]+' plus '+NUM_WORDS[n]+' plus '+NUM_WORDS[n]+' equals '+NUM_WORDS[3*n]+'. '+
    NUM_WORDS[n]+' times three equals '+NUM_WORDS[3*n]+'!'); }
K.reg('w3_ra_a1_intro','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w3/ra_a1_intro.mp3','Four equal groups! Add the same number four times. Then multiply.');
K.reg('w3_ra_a2_intro','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w3/ra_a2_intro.mp3','Bigger groups now! Add the same number four times. Tap the numbers.');
K.reg('w3_ra_same','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w3/ra_same.mp3','Add the same number!');
K.reg('w3_ra_count','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w3/ra_count.mp3','Count them!');
K.reg('w3_ra_mul','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w3/ra_mul.mp3','Four groups of the same number. Now multiply!');
for(const n of [1,2,3,4,5,6]){ K.reg('w3_ra_done_'+n,'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w3/ra_done_'+n+'.mp3',
    NUM_WORDS[n]+' plus '+NUM_WORDS[n]+' plus '+NUM_WORDS[n]+' plus '+NUM_WORDS[n]+' equals '+NUM_WORDS[4*n]+'. '+
    NUM_WORDS[n]+' times four equals '+NUM_WORDS[4*n]+'!'); }
/* Week 4 - the multiplier changes per round (x2, x2, x3 then x3, x4, x4), so each done line is
   built with its own addend count rather than in a single uniform loop. */
K.reg('w4_ra_a1_intro','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w4/ra_a1_intro.mp3?v=5','Add the same number. Then multiply! Tap the numbers.');
K.reg('w4_ra_a2_intro','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w4/ra_a2_intro.mp3?v=5','Bigger groups now! Add the same number, then multiply.');
K.reg('w4_ra_a1_question','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w4/ra_question.mp3?v=1','Practice repeated addition!');   /* separate VO reads the question */
K.reg('w4_ra_a2_question','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w4/ra_question.mp3?v=1','Practice repeated addition!');
K.reg('w4_ra_same','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w4/ra_same.mp3','Add the same number!');
K.reg('w4_ra_count','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w4/ra_count.mp3','Count them!');
K.reg('w4_ra_mul','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w4/ra_mul.mp3','Equal groups of the same number. Now multiply!');
for(const [n,ad] of [[1,2],[2,2],[3,3],[4,3],[5,4],[6,4]]){
  K.reg('w4_ra_done_'+n,'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w4/ra_done_'+n+'.mp3',
    capFirst(Array(ad).fill(NUM_WORDS[n]).join(' plus '))+' equals '+NUM_WORDS[ad*n]+'. '+
    capFirst(NUM_WORDS[n])+' times '+NUM_WORDS[ad]+' equals '+NUM_WORDS[ad*n]+'!'); }
const PRAISE=['Great job!','Excellent!','Amazing!'];
let act='a1', roundIdx=0, score=0, locked=true, step=0, ADD=2, curAdd=2, MUL=false;
let groups=[], boxes=[], mulBox=null;
const row=$('row'), eqEl=$('eq'), mulEl=$('mul'), pad=$('pad');
function gridFor(n){ return n<=1?[1,1]:n<=2?[2,1]:n<=4?[2,2]:n<=6?[3,2]:n<=9?[3,3]:[4,3]; }
function fillGroup(el,an,n){ const g=gridFor(Math.max(n,1)); el.style.gridTemplateColumns='repeat('+g[0]+',1fr)'; el.style.gridTemplateRows='repeat('+g[1]+',1fr)';
  el.innerHTML=Array.from({length:n},(_,i)=>'<div class="an"><img src="'+ANIMALS[an].src+'" alt=""><span class="num">'+(i+1)+'</span></div>').join(''); }
function countGroup(el){ K.play('tap'); const kids=[...el.children]; kids.forEach(k=>k.classList.remove('cnt')); const seq=K.runSeq;
  kids.forEach((k,i)=>K.later(()=>{ if(seq!==K.runSeq) return; k.classList.add('cnt'); K.play('pop'); },i*420)); }
function setBoxes(){ boxes.forEach((b,i)=>b.classList.toggle('next', i===step)); if(mulBox) mulBox.classList.toggle('next', step===curAdd+1); }
function renderRound(){
  step=0; const r=ACTS[act].rounds[roundIdx];
  curAdd = r.add || ADD;               // W4 changes the multiplier round to round; others use the week's ADD
  /* groups: curAdd addends, then the sum */
  let h='';
  for(let i=0;i<curAdd;i++) h+='<div class="grp"></div><div class="opSign">'+(i<curAdd-1?'+':'=')+'</div>';
  h+='<div class="grp sum"></div>';
  row.innerHTML=h;
  groups=[...row.querySelectorAll('.grp')];
  groups.forEach((g,i)=>{ fillGroup(g,r.an, i<curAdd ? r.n : curAdd*r.n); g.addEventListener('click',()=>countGroup(g)); });
  /* the addition sentence */
  let e='';
  for(let i=0;i<curAdd;i++) e+='<span class="nbox">?</span><span>'+(i<curAdd-1?'+':'=')+'</span>';
  e+='<span class="nbox">?</span>';
  eqEl.innerHTML=e;
  boxes=[...eqEl.querySelectorAll('.nbox')];
  /* the multiplication that says the same thing (Weeks 2-4) */
  if(MUL){
    mulEl.style.display='';
    mulEl.innerHTML='<span class="nbox filled">'+r.n+'</span><span>&times;</span><span class="nbox filled">'+curAdd+'</span><span>=</span><span class="nbox mulAns">?</span>';
    mulBox=mulEl.querySelector('.mulAns');
  } else { mulEl.style.display='none'; mulEl.innerHTML=''; mulBox=null; }
  setBoxes();
  [...pad.children].forEach(b=>b.classList.remove('dim'));
  $('qPre').innerHTML='How many <b>'+ANIMALS[r.an].pl+'</b>?';
  $('qAsk').innerHTML='Tap the <b>numbers</b>.';
}
function doneHTML(r){ const w=NUM_WORDS, T=curAdd*r.n;
  const sum=Array.from({length:curAdd},()=>w[r.n]).join(' plus ');
  const base=capFirst(sum)+' equals <b>'+w[T]+'</b>.';
  return MUL ? base.replace('<b>','')+' '+capFirst(w[r.n])+' times '+w[curAdd]+' equals <b>'+w[T]+'</b>.' : base; }
function finishRound(r){
  locked=true; K.play('correct'); score++; K.litStars(score);
  [...pad.children].forEach(b=>b.classList.add('dim'));
  groups.forEach(g=>{ g.classList.remove('bounce'); void g.offsetWidth; g.classList.add('bounce'); });
  const seq=K.runSeq;
  K.later(()=>{ if(seq!==K.runSeq) return;
    /* the total, counted out in the round's own pictures */
    const _T=curAdd*r.n, _ic=Array.from({length:_T},()=>
      '<img class="celIco" src="'+ANIMALS[r.an].src+'" alt="">').join('');
    K.celebrate(vk('ra_done_'+r.n), PRAISE[roundIdx%3], doneHTML(r), ()=>{ roundIdx++;
      if(roundIdx<ACTS[act].rounds.length){ locked=false; renderRound(); } else K.endGame(ACTS[act].rounds.length,score); }, _ic);
  },550);
}
function tapNum(btn){
  if(locked) return; K.play('tap');
  const n=Number(btn.dataset.n), r=ACTS[act].rounds[roundIdx];
  if(step<=curAdd){
    const want = (step<curAdd) ? r.n : curAdd*r.n;
    if(n!==want){ K.wrongOn(btn);
      if(step===0){ K.say(vk('ra_count'),null,2000); countGroup(groups[0]); }
      else if(step<curAdd) K.say(vk('ra_same'),null,2500);
      return; }
    K.play('pop'); const box=boxes[step]; box.textContent=n; box.classList.remove('next'); box.classList.add('filled');
    step++;
    if(step<curAdd){ setBoxes(); $('qAsk').innerHTML='Now the <b>same</b> number again!'; return; }
    if(step===curAdd){ setBoxes(); $('qAsk').innerHTML='How many <b>altogether</b>?'; return; }
    if(MUL){ setBoxes(); $('qPre').innerHTML='<b>'+curAdd+'</b> groups of <b>'+r.n+'</b>.';
             /* was hard-coded to w2_ra_mul, so Week 3 said "THREE groups" over a four-group page */
             $('qAsk').innerHTML='Now <b>multiply</b>!'; K.ask(vk('ra_mul'),null,4200); return; }
    finishRound(r); return;
  }
  if(n!==curAdd*r.n){ K.wrongOn(btn); return; }
  K.play('pop'); mulBox.textContent=n; mulBox.classList.remove('next'); mulBox.classList.add('filled');
  finishRound(r);
}
/* Week 3 needs totals up to 24, and a 1..24 keypad is four rows tall - it grew down over the
   heroes, and every key past the six this page can use is noise a child has to read past. So
   W3 offers exactly the numbers its own three rounds require: the addends and their totals.
   Weeks 1 and 2 are approved and keep the pad they shipped with. */
function padNumbers(){
  const wk=(window.Hub&&Hub.week);
  if(wk!==3 && wk!==4) return Array.from({length:Math.max(12,ADD*6)},(_,i)=>i+1);
  const need=new Set();
  for(const r of ACTS[act].rounds){ need.add(r.n); need.add((r.add||ADD)*r.n); }
  return [...need].sort((a,b)=>a-b);
}
function buildPad(){
  const ns=padNumbers();
  pad.style.gridTemplateColumns='repeat('+Math.min(6,ns.length)+',1fr)';
  pad.innerHTML=ns.map(n=>'<button type="button" data-n="'+n+'">'+n+'</button>').join('');
  [...pad.children].forEach(b=>b.addEventListener('click',()=>tapNum(b))); }
function start(a){ K.stopAll();
  const w2=((window.Hub&&Hub.week)===2);
  const w3=((window.Hub&&Hub.week)===3);
  const w4=((window.Hub&&Hub.week)===4);
  ACTS=w4?ACTS_W4:w3?ACTS_W3:w2?ACTS_W2:ACTS_W1; ADD=(w4||w3)?4:w2?3:2;
  MUL=w2||w3||w4;                           // W1 = repeated-addition intro only; W2-W4 also show n x m (= the same total)
  act=ACTS[a]?a:'a1'; roundIdx=0; score=0; locked=true;
  buildPad();
  /* the workbook header belongs to the PAGE, so it is per activity, exactly as in cp */
  const _pg=ACTS[act].page, _hd=$('teachRow'), _rb=$('ribbon');
  _rb.textContent = _pg ? _pg.ribbon : 'Add the Same Number';
  _rb.style.display = (_pg && !_pg.ribbon) ? 'none' : '';
  $('ribbonNote').textContent = _pg ? _pg.note : '';
  if(_pg){ $('teach').src=_pg.char; $('teachSay').innerHTML=_pg.say;
           $('teachSay').classList.toggle('red', _pg.bubble==='red'); _hd.classList.add('on'); }
  else _hd.classList.remove('on');
  $('app').classList.toggle('pageHead', !!_pg);
  K.setHeroes(ACTS[act].heroL,ACTS[act].heroR);
  K.buildStars(ACTS[act].rounds.length); K.litStars(0); K.preloadHeroes(); renderRound();
  K.intro(Object.assign({question:!ACTS[act].question}, ACTS[act].intro),()=>{ locked=false;
    const _q=ACTS[act].question; if(_q) K.ask(_q,null,3500);   /* presenter presented; separate VO reads the question */
  }); }
window.AddGame={ _lastAct:'a1', start(a){ if(a) this._lastAct=a; start(a||this._lastAct); }, stop(){ K.stopAll(); locked=true; } };
K.wireNav(window.AddGame);
App.engines.ra=window.AddGame;
})();

/* ================= Thinking Math 1: WHICH RULE? (application — rules on real park animals) ================= */
(function(){
const K=makeCKit('t1'), $=K.$;
/* Application, not the workbook page: real creatures stand in for the shapes, and the child
   has to recognise WHICH rule they follow.  Week 1 uses two-shape rules on park animals,
   Week 2 three-shape rules on the garden cast.  `an` is indexed by the week's shape order. */
const BANK_W1=[
  {rule:1, an:['cat','dog'],        len:8, voice:'t1_done_1'},
  {rule:2, an:['squirrel','rabbit'],len:8, voice:'t1_done_2'},
  {rule:3, an:['bat','eagle'],      len:9, voice:'t1_done_3'},
  {rule:4, an:['dog','cat'],        len:8, voice:'t1_done_4'}
];
const BANK_W2=[
  {rule:1, an:['cactus','sunflower','rose'], len:9,  voice:'w2_t1_done_1'},
  {rule:2, an:['ant','bee','cosmos'],        len:8,  voice:'w2_t1_done_2'},
  {rule:3, an:['sunflower','cosmos','bee'],  len:8,  voice:'w2_t1_done_3'},
  {rule:4, an:['rose','ant','cactus'],       len:10, voice:'w2_t1_done_4'}
];
/* Week 3 - four-shape rules on the yard cast. `an` is indexed by SHAPES order (S,C,T,R). */
const BANK_W3=[
  {rule:1, an:['car','scooter','tree','moon'], len:8,  voice:'w3_t1_done_1'},
  {rule:2, an:['yarddog','owl','car','tree'],  len:8,  voice:'w3_t1_done_2'},
  {rule:3, an:['scooter','moon','yarddog','owl'], len:10, voice:'w3_t1_done_3'},
  {rule:4, an:['tree','car','owl','scooter'],  len:10, voice:'w3_t1_done_4'}
];
K.reg('t1_intro','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/t1_intro.mp3','Look at the animals. Which rule do they follow? Tap the rule.');
K.reg('t1_done_1','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/t1_done_1.mp3?v=2','Great job! Cat, dog, cat, dog. It follows rule 1!');
K.reg('t1_done_2','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/t1_done_2.mp3?v=2','Excellent! Squirrel, squirrel, rabbit, rabbit. It follows rule 2!');
K.reg('t1_done_3','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/t1_done_3.mp3?v=2','Amazing! Bat, bat, eagle. It follows rule 3!');
K.reg('t1_done_4','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/t1_done_4.mp3?v=2','Wonderful! Dog, cat, cat, cat. It follows rule 4!');
K.reg('t1_hint','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/t1_hint.mp3','Look again. Which part repeats?');
K.reg('w2_t1_intro','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w2/t1_intro.mp3','Look at the garden. Which rule does it follow? Tap the rule.');
K.reg('w2_t1_done_1','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w2/t1_done_1.mp3','Great job! Cactus, sunflower, rose. It follows rule 1!');
K.reg('w2_t1_done_2','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w2/t1_done_2.mp3','Excellent! Ant, ant, bee, flower. It follows rule 2!');
K.reg('w2_t1_done_3','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w2/t1_done_3.mp3','Amazing! Sunflower, flower, flower, bee. It follows rule 3!');
K.reg('w2_t1_done_4','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w2/t1_done_4.mp3','Wonderful! Rose, rose, ant, cactus, cactus. It follows rule 4!');
K.reg('w2_t1_hint','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w2/t1_hint.mp3','Look again. Which part repeats?');
K.reg('w3_t1_intro','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w3/t1_intro.mp3','Look at the yard. Which rule does it follow? Tap the rule.');
K.reg('w3_t1_done_1','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w3/t1_done_1.mp3','Great job! Car, scooter, tree, moon. It follows rule 1!');
K.reg('w3_t1_done_2','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w3/t1_done_2.mp3','Excellent! Car, tree, dog, owl. It follows rule 2!');
K.reg('w3_t1_done_3','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w3/t1_done_3.mp3','Amazing! Scooter, scooter, moon, dog, owl. It follows rule 3!');
K.reg('w3_t1_done_4','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w3/t1_done_4.mp3','Wonderful! Tree, car, owl, scooter, scooter. It follows rule 4!');
K.reg('w3_t1_hint','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w3/t1_hint.mp3','Look again. Which part repeats?');
const PRAISE=['Great job!','Excellent!','Amazing!','Wonderful!'];
let ROUNDS=[], roundIdx=0, score=0, locked=true;
const strip=$('strip'), opts=$('opts');
/* the shape letter tells us which creature stands in that slot, whatever the week's shape count */
function anFor(r,ch){ return r.an[Math.max(0,SHAPES.indexOf(ch))] || r.an[0]; }
function renderRound(){
  const r=ROUNDS[roundIdx]; const unit=RULES[r.rule];
  strip.classList.toggle('n9', r.len>8);
  strip.style.setProperty('--acell', (r.len<=6?6.8 : r.len<=8?6.0 : r.len<=10?5.0 : 4.3)+'cqh');
  strip.innerHTML=Array.from({length:r.len},(_,i)=>{
    const ch=unit[i%unit.length], k=anFor(r,ch);
    const lbl=SHOW_LETTERS && LETTER_OF[ch]
      ? '<span class="anL" style="color:'+LETTER_INK[ch]+'">'+LETTER_OF[ch]+'</span>' : '';
    return '<div class="cell"><img src="'+ANIMALS[k].src+'" alt="'+ANIMALS[k].name+'">'+lbl+'</div>'; }).join('');
  /* the cards are a grid, so every card is as wide as the widest rule this week uses */
  opts.classList.toggle('u5', Math.max(...Object.values(RULES).map(u=>u.length))>4);
  /* shuffled so the answer is never found by position alone */
  opts.innerHTML=shuffle([1,2,3,4]).map(n=>'<button type="button" class="ruleOpt pulsing" data-rule="'+n+'"><span class="rlbl">Rule '+n+'</span>'+ruleUnitLettered(RULES[n])+'<span class="rep">Repeat</span></button>').join('');
  [...opts.children].forEach(b=>b.addEventListener('click',()=>tapRule(b)));
  sweep();
}
function sweep(){ const seq=K.runSeq;
  [...strip.children].forEach((c,i)=>K.later(()=>{ if(seq===K.runSeq){ c.classList.remove('hl'); void c.offsetWidth; c.classList.add('hl'); } },500+i*250)); }
function tapRule(btn){
  if(locked) return; K.play('tap');
  const r=ROUNDS[roundIdx]; const n=Number(btn.dataset.rule);
  if(n!==r.rule){ K.wrongOn(btn); K.say(vk('t1_hint'),null,3000); sweep(); return; }
  locked=true; K.play('correct'); score++; K.litStars(score);
  [...opts.children].forEach(b=>{ b.classList.remove('pulsing'); if(b!==btn) b.classList.add('dim'); else b.classList.add('win'); });
  const unit=RULES[r.rule]; let words=[...unit].map(c=>ANIMALS[anFor(r,c)].name);
  if(words.length===2) words=words.concat(words);   // the voice says a two-part rule twice
  const html=listSentence(words)+' It follows <b>Rule '+r.rule+'</b>!';
  const seq=K.runSeq;
  K.later(()=>{ if(seq!==K.runSeq) return;
    /* the rule the child picked, drawn with this round's animals */
    const ic=[...unit].map(c=>'<img class="celIco" src="'+ANIMALS[anFor(r,c)].src+'" alt="">').join('');
    K.celebrate(r.voice, PRAISE[roundIdx%4], html, ()=>{ roundIdx++;
      if(roundIdx<ROUNDS.length){ locked=false; renderRound(); } else K.endGame(ROUNDS.length,score); }, ic);
  },550);
}
function start(){ K.stopAll();
  const w2=((window.Hub&&Hub.week)===2);
  const w3=((window.Hub&&Hub.week)===3);
  ROUNDS=shuffle((w3?BANK_W3:w2?BANK_W2:BANK_W1).slice()); roundIdx=0; score=0; locked=true;
  K.setHeroes('data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7','data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7');
  K.buildStars(ROUNDS.length); K.litStars(0); K.preloadHeroes(); renderRound();
  K.intro({question:true, voice:vk('t1_intro'),
    video:(w3?'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w3/talk_tm1.webm?v=3':w2?'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w2/talk_tm1.webm?v=2':'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7/talk_tm1.webm?v=2'),
    still:(w3?'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w3/talk_tm1_idle.png?v=3':w2?'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w2/talk_tm1_idle.png?v=2':'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7/talk_tm1_idle.png?v=1'),
    text:(w3?'Look at the <b>yard</b>.<br>Which <b>rule</b> does it follow?'
          :w2?'Look at the <b>garden</b>.<br>Which <b>rule</b> does it follow?'
             :'Look at the animals.<br>Which <b>rule</b> do they follow?'), est:7500},()=>{ locked=false; }); }
window.WhichRuleGame={ _lastAct:null, start(){ start(); }, stop(){ K.stopAll(); locked=true; } };
K.wireNav(window.WhichRuleGame);
App.engines.tm1=window.WhichRuleGame;
})();

/* ================= Thinking Math 2: MAKE THE SAME NUMBER (application — build equal groups, then add) ================= */
(function(){
const K=makeCKit('t2'), $=K.$;
/* Application: the child BUILDS the equal groups instead of reading them off the page.
   Week 1 builds one matching group (n + n); Week 2 builds two (n + n + n), which is the
   repeated addition its pages teach. */
const BANK_W1=[ {an:'dog',n:3},{an:'bat',n:5},{an:'rabbit',n:4},{an:'cat',n:2},{an:'squirrel',n:6},{an:'eagle',n:3} ];
const BANK_W2=[ {an:'cactus',n:2},{an:'sunflower',n:3},{an:'rose',n:4},{an:'cosmos',n:5},{an:'ant',n:3},{an:'bee',n:2} ];
const BANK_W3=[ {an:'car',n:2},{an:'scooter',n:3},{an:'yarddog',n:4},{an:'owl',n:5},{an:'moon',n:3},{an:'tree',n:6} ];
/* Week 4 - four cave groups all the same, up to 6+6+6+6 (=6x4=24), matching pp.24-25 */
const BANK_W4=[ {an:'spider',n:2},{an:'cavebat',n:3},{an:'pumpkin',n:4},{an:'ghost',n:5},{an:'caterpillar',n:3},{an:'blob',n:6} ];
K.reg('t2_intro','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/t2_intro.mp3','Make the same number. Tap to add animals. Then tap Same number!');
K.reg('t2_ok','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/t2_ok.mp3','Same number! Now add them. How many altogether?');
K.reg('t2_more','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/t2_more.mp3','Not yet. Count again and make the same number.');
K.reg('t2_toomany','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/t2_toomany.mp3','Too many! Tap an animal to take one away.');
for(const n of [2,3,4,5,6]){ K.reg('t2_done_'+n,'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/t2_done_'+n+'.mp3', NUM_WORDS[n]+' plus '+NUM_WORDS[n]+' equals '+NUM_WORDS[2*n]+'!'); }
K.reg('w2_t2_intro','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w2/t2_intro.mp3','Make the same number two more times. Then add them all!');
K.reg('w2_t2_next','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w2/t2_next.mp3','Same number! Now make one more group.');
K.reg('w2_t2_ok','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w2/t2_ok.mp3','Three groups, all the same! Now add them. How many altogether?');
K.reg('w2_t2_more','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w2/t2_more.mp3','Not yet. Count again and make the same number.');
K.reg('w2_t2_toomany','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w2/t2_toomany.mp3','Too many! Tap a plant to take one away.');
for(const n of [2,3,4,5]){ K.reg('w2_t2_done_'+n,'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w2/t2_done_'+n+'.mp3',
    NUM_WORDS[n]+' plus '+NUM_WORDS[n]+' plus '+NUM_WORDS[n]+' equals '+NUM_WORDS[3*n]+'!'); }
K.reg('w3_t2_intro','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w3/t2_intro.mp3','Make four groups with the same number. Then add them all up!');
K.reg('w3_t2_next','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w3/t2_next.mp3','Same number! Now make one more group.');
K.reg('w3_t2_ok','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w3/t2_ok.mp3','Four groups, all the same! Now add them. How many altogether?');
K.reg('w3_t2_more','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w3/t2_more.mp3','Not yet. Count again and make the same number.');
K.reg('w3_t2_toomany','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w3/t2_toomany.mp3','Too many! Tap one to take it away.');
for(const n of [2,3,4,5,6]){ K.reg('w3_t2_done_'+n,'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w3/t2_done_'+n+'.mp3',
    NUM_WORDS[n]+' plus '+NUM_WORDS[n]+' plus '+NUM_WORDS[n]+' plus '+NUM_WORDS[n]+' equals '+NUM_WORDS[4*n]+'!'); }
/* Week 4 - build four equal cave groups, then add them (n x 4) */
K.reg('w4_t2_intro','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w4/t2_intro.mp3?v=6','Four equal groups is the same as multiplying!');
K.reg('w4_t2_question','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w4/t2_question.mp3?v=1','Make four equal groups!');   /* separate VO reads the task */
K.reg('w4_t2_next','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w4/t2_next.mp3','Same number! Now make one more group.');
K.reg('w4_t2_ok','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w4/t2_ok.mp3','Four groups, all the same! Now add them. How many altogether?');
K.reg('w4_t2_more','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w4/t2_more.mp3','Not yet. Count again and make the same number.');
K.reg('w4_t2_toomany','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w4/t2_toomany.mp3','Too many! Tap one to take it away.');
for(const n of [2,3,4,5,6]){ K.reg('w4_t2_done_'+n,'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w4/t2_done_'+n+'.mp3',
    NUM_WORDS[n]+' plus '+NUM_WORDS[n]+' plus '+NUM_WORDS[n]+' plus '+NUM_WORDS[n]+' equals '+NUM_WORDS[4*n]+'!'); }
/* the "Now multiply!" prompt reuses Repeated Addition's own per-week ra_mul recordings */
K.reg('t2_mul','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w4/ra_mul.mp3','Equal groups of the same number. Now multiply!');   /* W1: generic take fits two groups */
K.reg('w2_t2_mul','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w2/ra_mul.mp3','Three groups of the same number. Now multiply!');
K.reg('w3_t2_mul','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w3/ra_mul.mp3','Four groups of the same number. Now multiply!');
K.reg('w4_t2_mul','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/w4/ra_mul.mp3','Equal groups of the same number. Now multiply!');
const PRAISE=['Great job!','Excellent!','Amazing!'];
let ROUNDS=[], roundIdx=0, score=0, locked=true, phase=0, MINE=1, cur=1, counts=[], MUL=false;
let groups=[], boxes=[];
const row=$('row'), eqEl=$('eq'), mulEl=$('mul'), addBtn=$('add'), sameBtn=$('same'), pad=$('pad');
function gridFor(n){ return n<=1?[1,1]:n<=2?[2,1]:n<=4?[2,2]:n<=6?[3,2]:n<=9?[3,3]:[4,3]; }
function fillGroup(el,an,n){ const g=gridFor(Math.max(n,1)); el.style.gridTemplateColumns='repeat('+g[0]+',1fr)'; el.style.gridTemplateRows='repeat('+g[1]+',1fr)';
  el.innerHTML=Array.from({length:n},(_,i)=>'<div class="an" data-i="'+i+'"><img src="'+ANIMALS[an].src+'" alt=""><span class="num">'+(i+1)+'</span></div>').join(''); }
function total(){ return counts.reduce((a,b)=>a+b,0); }
function renderRound(){
  phase=0; cur=1; const r=ROUNDS[roundIdx];
  counts=Array.from({length:MINE+1},(_,i)=>i===0?r.n:0);
  let h='';
  for(let i=0;i<=MINE;i++) h+='<div class="grp'+(i?' mine':'')+'"></div>'+(i<MINE?'<div class="opSign">+</div>':'');
  row.innerHTML=h;
  groups=[...row.querySelectorAll('.grp')];
  groups.forEach((g,i)=>fillGroup(g,r.an,counts[i]));
  groups[0].addEventListener('click',()=>countGiven());
  for(let i=1;i<=MINE;i++) groups[i].addEventListener('click',e=>takeOne(i,e));
  let e2='';
  for(let i=0;i<=MINE;i++) e2+='<span class="nbox">?</span><span>'+(i<MINE?'+':'=')+'</span>';
  e2+='<span class="nbox">?</span>';
  eqEl.innerHTML=e2;
  boxes=[...eqEl.querySelectorAll('.nbox')];
  boxes[0].textContent=r.n; boxes[0].className='nbox filled';
  addBtn.querySelector('img').src=ANIMALS[r.an].src; addBtn.classList.remove('dim'); addBtn.classList.add('pulsing');
  sameBtn.classList.remove('hideBtn','pulsing'); pad.style.display='none'; [...pad.children].forEach(b=>b.classList.remove('dim'));
  mulEl.style.display='none'; mulEl.innerHTML='';
  markGroup();
  $('qPre').innerHTML='Make the <b>same</b> number of <b>'+ANIMALS[r.an].pl+'</b>.';
  $('qAsk').innerHTML='Tap <b>+</b> to add, then <b>Same number!</b>';
}
function markGroup(){ groups.forEach((g,i)=>g.classList.toggle('active', i===cur && phase===0));
  boxes.forEach((b,i)=>b.classList.toggle('next', phase===0 ? i===cur : i===boxes.length-1)); }
function countGiven(){ K.play('tap'); const kids=[...groups[0].children]; kids.forEach(k=>k.classList.remove('cnt')); const seq=K.runSeq;
  kids.forEach((k,i)=>K.later(()=>{ if(seq===K.runSeq){ k.classList.add('cnt'); K.play('pop'); } },i*420)); }
function takeOne(i,e){ if(locked||phase!==0||i!==cur) return; const a=e.target.closest('.an'); if(!a) return;
  K.play('tap'); counts[i]=Math.max(0,counts[i]-1); fillGroup(groups[i],ROUNDS[roundIdx].an,counts[i]); }
function addOne(){ if(locked||phase!==0||counts[cur]>=12) return; K.play('pop');
  counts[cur]++; const r=ROUNDS[roundIdx]; fillGroup(groups[cur],r.an,counts[cur]);
  const last=groups[cur].lastElementChild; if(last) last.classList.add('cnt');
  if(counts[cur]>=2) sameBtn.classList.add('pulsing'); }
function checkSame(){
  if(locked||phase!==0) return; K.play('tap'); const r=ROUNDS[roundIdx];
  if(counts[cur]<r.n){ K.wrongOn(sameBtn); K.say(vk('t2_more'),null,4000); return; }
  if(counts[cur]>r.n){ K.wrongOn(groups[cur]); K.say(vk('t2_toomany'),null,3500); return; }
  K.play('correct'); groups[cur].classList.add('ok');
  boxes[cur].textContent=r.n; boxes[cur].className='nbox filled';
  if(cur<MINE){ cur++; sameBtn.classList.remove('pulsing'); markGroup();
    $('qAsk').innerHTML='One <b>more</b> group of <b>'+r.n+'</b>!'; K.say(vk('t2_next'),null,4000); return; }
  phase=1; addBtn.classList.remove('pulsing'); addBtn.classList.add('dim');
  sameBtn.classList.remove('pulsing'); sameBtn.classList.add('hideBtn');
  pad.style.display=''; markGroup();
  $('qPre').innerHTML='<b>Same</b> number! Now <b>add</b> them.';
  $('qAsk').innerHTML='How many <b>altogether</b>?';
  K.say(vk('t2_ok'),null,5000);
}
function finishRound(r){
  const w=NUM_WORDS, T=(MINE+1)*r.n, g=MINE+1;
  locked=true; K.play('correct'); score++; K.litStars(score);
  [...pad.children].forEach(b=>b.classList.add('dim'));
  groups.forEach(gp=>{ gp.classList.remove('bounce'); void gp.offsetWidth; gp.classList.add('bounce'); });
  /* one addend per group. On the multi-group weeks (3-4 groups) also say it as multiplication,
     REUSING Repeated Addition's own per-week celebration recording (same numbers, same words) so
     the audio matches the on-screen multiplication. 2-group W1 stays the addition sentence. */
  let html=capFirst(Array(g).fill(w[r.n]).join(' plus '))+' equals <b>'+w[T]+'</b>.', vkey;
  if(g>=3){ html=html.replace('<b>','')+' '+capFirst(w[r.n])+' times '+w[g]+' equals <b>'+w[T]+'</b>.';
            vkey=(g===3?'w2_ra_done_':'w3_ra_done_')+r.n; }   // g=3 -> "x three"; g=4 (W3 & W4) -> "x four"
  else    { vkey=vk('t2_done_'+r.n); }
  const seq=K.runSeq;
  K.later(()=>{ if(seq!==K.runSeq) return;
    /* the total, counted out */
    const ic=Array.from({length:T},()=>'<img class="celIco" src="'+ANIMALS[r.an].src+'" alt="">').join('');
    K.celebrate(vkey, PRAISE[roundIdx%3], html, ()=>{ roundIdx++;
      if(roundIdx<ROUNDS.length){ locked=false; renderRound(); } else K.endGame(ROUNDS.length,score); }, ic);
  },550);
}
function tapNum(btn){
  if(locked) return; const r=ROUNDS[roundIdx], n=Number(btn.dataset.n), T=(MINE+1)*r.n;
  if(phase===1){                                  // answering the addition total
    K.play('tap');
    if(n!==T){ K.wrongOn(btn); return; }
    K.play('pop'); const ansBox=boxes[boxes.length-1]; ansBox.textContent=n; ansBox.className='nbox filled';
    if(MUL){                                       // the SAME total, now shown as n x (groups)
      phase=2;
      mulEl.style.display='';
      mulEl.innerHTML='<span class="nbox filled">'+r.n+'</span><span>&times;</span><span class="nbox filled">'+(MINE+1)+'</span><span>=</span><span class="nbox mulAns next">?</span>';
      $('qPre').innerHTML='<b>'+(MINE+1)+'</b> groups of <b>'+r.n+'</b>.';
      $('qAsk').innerHTML='Now <b>multiply</b>!';
      K.ask(vk('t2_mul'),null,4200); return;
    }
    finishRound(r); return;
  }
  if(phase===2){                                  // answering the multiplication (same total)
    K.play('tap');
    if(n!==T){ K.wrongOn(btn); return; }
    K.play('pop'); const mb=mulEl.querySelector('.mulAns'); mb.textContent=n; mb.className='nbox mulAns filled';
    finishRound(r); return;
  }
}
/* The child only ever taps the TOTAL here, so a 1..24 keypad is four rows of which at most
   three can be right - the same "too many that are not needed" the Repeated Addition pad had,
   and it ran past the heroes. Weeks 3 AND 4 offer only each round's group size and its total:
   the group size is the misconception worth testing ("how many altogether?" answered with one
   group). Weeks 1 and 2 are approved and keep the pad they shipped with. */
function padNumbers(){
  const _wk=(window.Hub&&Hub.week);
  if(_wk!==3 && _wk!==4) return Array.from({length:Math.max(12,(MINE+1)*6)},(_,i)=>i+1);
  const need=new Set();
  for(const r of ROUNDS){ need.add(r.n); need.add((MINE+1)*r.n); }
  return [...need].sort((a,b)=>a-b);
}
function buildPad(){
  const ns=padNumbers();
  pad.style.gridTemplateColumns='repeat('+Math.min(6,ns.length)+',1fr)';
  pad.classList.toggle('tall', ns.length>12);
  pad.innerHTML=ns.map(n=>'<button type="button" data-n="'+n+'">'+n+'</button>').join('');
  [...pad.children].forEach(b=>b.addEventListener('click',()=>tapNum(b))); }
addBtn.addEventListener('click',addOne); sameBtn.addEventListener('click',checkSame);
function start(){ K.stopAll();
  const w2=((window.Hub&&Hub.week)===2), w3=((window.Hub&&Hub.week)===3), w4=((window.Hub&&Hub.week)===4);
  MINE=(w4||w3)?3:w2?2:1;
  MUL=true;                                  // every week: two-or-more equal groups also gets the "Now multiply!" step (n x groups = the same total)
  ROUNDS=shuffle((w4?BANK_W4:w3?BANK_W3:w2?BANK_W2:BANK_W1).slice()).slice(0,3); roundIdx=0; score=0; locked=true;
  buildPad();
  K.setHeroes('data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7','data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7');
  K.buildStars(ROUNDS.length); K.litStars(0); K.preloadHeroes(); renderRound();
  K.intro({question:!w4, voice:vk('t2_intro'),
    video:(w4?'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w4/talk_tm2.webm?v=6':w3?'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w3/talk_tm2.webm?v=3':w2?'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w2/talk_tm2.webm?v=2':'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7/talk_tm2.webm?v=2'),
    still:(w4?'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w4/talk_tm2_idle.png?v=6':w3?'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w3/talk_tm2_idle.png?v=3':w2?'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w2/talk_tm2_idle.png?v=2':'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7/talk_tm2_idle.png?v=1'),
    text:(w4?'Four equal groups is the<br>same as <b>multiplying</b>!'
          :w3?'Make <b>four</b> groups with the<br><b>same</b> number. Then add!'
          :w2?'Make the <b>same</b> number<br><b>three</b> times. Then add!'
             :'Make the <b>same</b> number.<br>Then add them!'), est:(w4?5500:9500)},()=>{ locked=false;
    if(w4) K.ask('w4_t2_question',null,3500);   /* presenter presented the idea; separate VO reads the task */
  }); }
window.SameNumGame={ _lastAct:null, start(){ start(); }, stop(){ K.stopAll(); locked=true; } };
K.wireNav(window.SameNumGame);
App.engines.tm2=window.SameNumGame;
})();

/* ---- W4 교구: COPY THE RULE (shape-card replication from a MIXED pool - approved v2) ---- */
(function(){
const K=makeCKit('ky'), $=K.$;
// TEXTBOOK-CANONICAL rounds (C-7 W4 p24 'Complete the patterns', the book's own rows in
// the book's own colours) that CLOSE their period (William 9/15). PICTURES ONLY.
const SVG={
  sq:'<rect x="15" y="15" width="70" height="70" rx="6" fill="#d63b3b"/>',
  circle:'<circle cx="50" cy="50" r="38" fill="#2f7fd0"/>',
  tri:'<polygon points="50,12 90,86 10,86" fill="#f0a040"/>',
  star:'<polygon points="50,8 61,38 93,38 67,58 76,90 50,71 24,90 33,58 7,38 39,38" fill="#3cba7a"/>'};
const NAME={sq:'square', circle:'circle', tri:'triangle', star:'star'};
function shp(id){ return '<svg viewBox="0 0 100 100" style="width:9.4cqh;height:10.4cqh;">'+SVG[id]+'</svg>'; }
const ROUNDS=[
  {model:['tri','sq','circle','tri','sq','circle'], extra:['star','star'], rule:'ABC'},
  {model:['tri','tri','tri','sq','tri','tri','tri','sq'], extra:['circle','star'], rule:'AAAB'},
  {model:['circle','circle','sq','tri','circle','circle','sq','tri'], extra:['star','star'], rule:'AABC'}];
const PR=['Great job!','Excellent!','Amazing!'];
K.reg('ky_intro','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/ky_intro.mp3',
  'Look at the rule. Now you build the same one below! Drag the right shape cards into the boxes. Some cards do not belong!');
ROUNDS.forEach(function(r,i){ K.reg('ky_done_'+i,'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/ky_done_'+i+'.mp3',
  'You copied the whole rule. It is an '+r.rule.split('').join(' ')+' pattern!'); });
let roundIdx=0, score=0, locked=true, placed=[];
const model=$('model'), row=$('row'), pool=$('pool');
function cardHTML(id){ return '<div class="kyCard" data-id="'+id+'">'+shp(id)+'</div>'; }
function sentenceHTML(r){ return r.model.map(function(id){
  return '<svg class="shp" viewBox="0 0 100 100">'+SVG[id]+'</svg>'; }).join('')
  +' — an <b>'+r.rule+'</b> rule!'; }
function renderRound(){
  const r=ROUNDS[roundIdx]; locked=true; placed=r.model.map(function(){ return false; });
  document.getElementById('ky_app').classList.toggle('kyBig', r.model.length+2>7);   // pool >7 cards wraps to two rows (hero corridor)
  model.innerHTML=r.model.map(cardHTML).join('');
  row.innerHTML=r.model.map(function(_,i){ return '<div class="kySlot" data-i="'+i+'"></div>'; }).join('');
  const items=r.model.concat(r.extra.slice(0,2));
  for(let i=items.length-1;i>0;i--){ const j=(Math.random()*(i+1))|0; const t=items[i]; items[i]=items[j]; items[j]=t; }
  pool.innerHTML=items.map(cardHTML).join('');
  Array.prototype.forEach.call(pool.children,function(el){
    el.addEventListener('click',function(){ if(el._noClick&&Date.now()<el._noClick) return; tap(el); });
    if(window.kitDrag) kitDrag(el,function(target,moved){
      if(!moved) return; el._noClick=Date.now()+500;
      const slot=target&&target.closest?target.closest('#ky_row .kySlot'):null;
      if(!slot) return;
      place(el, Number(slot.dataset.i));
    });
  });
  K.litStars(score); K.resetHeroes(); locked=false;
}
function nextEmpty(){ for(let i=0;i<placed.length;i++){ if(!placed[i]) return i; } return -1; }
function place(el,i){
  if(locked||el.classList.contains('used')) return;
  const r=ROUNDS[roundIdx];
  if(i<0||placed[i]||r.model[i]!==el.dataset.id){ K.shakeEl(el); return; }
  K.play('correct');
  row.children[i].innerHTML=cardHTML(el.dataset.id); placed[i]=true; el.classList.add('used');
  if(placed.every(Boolean)){
    locked=true; score++; K.litStars(score);
    K.celebrate('ky_done_'+roundIdx, PR[roundIdx%PR.length], sentenceHTML(r), function(){
      roundIdx++; if(roundIdx<ROUNDS.length) renderRound(); else K.endGame(ROUNDS.length,score); });
  }
}
function tap(el){ place(el, nextEmpty()); }
function start(){
  K.stopAll(); K.runSeq++; K.stopEndFireworks(); $('end').classList.remove('on');
  roundIdx=0; score=0; K.buildStars(ROUNDS.length);
  renderRound();
  K.intro({question:true, voice:'ky_intro', text:'Look at the rule. Build the same one below — some cards do not belong!'},
          function(){});
}
window.KyGame={ _lastAct:null, start(){ start(); }, stop(){ K.stopAll(); locked=true; if(window.Hub) Hub.silence(); } };
K.wireNav(window.KyGame);
})();

/* ---- Play Kit drag helper (A template) ---- */
window.kitDrag=function(el,onDrop){
  el.addEventListener('pointerdown',function(e){
    if((e.pointerType==='mouse'&&e.button!==0)||el.classList.contains('used')) return;
    var id=e.pointerId, moved=false;
    var g=el.cloneNode(true); g.className+=' kyGhost'; var r=el.getBoundingClientRect();
    g.style.width=r.width+'px'; g.style.height=r.height+'px'; g.style.left=e.clientX+'px'; g.style.top=e.clientY+'px';
    document.body.appendChild(g); el.classList.add('dragging');
    try{ el.setPointerCapture(id); }catch(x){}
    function mv(ev){ if(ev.pointerId!==id) return; moved=true; g.style.left=ev.clientX+'px'; g.style.top=ev.clientY+'px'; ev.preventDefault(); }
    function up(ev){ if(ev.pointerId!==id) return;
      el.removeEventListener('pointermove',mv); el.removeEventListener('pointerup',up); el.removeEventListener('pointercancel',up);
      try{ el.releasePointerCapture(id); }catch(x){}
      g.remove(); el.classList.remove('dragging');
      var target=(ev.type==='pointerup')?document.elementFromPoint(ev.clientX,ev.clientY):null;
      onDrop(target, moved); }
    el.addEventListener('pointermove',mv); el.addEventListener('pointerup',up); el.addEventListener('pointercancel',up);
    e.preventDefault();
  });
};

/* ---- PLAY KIT 3: PATTERN BLOCKS (C-7 shape world) - rule strips, the GROWING STAIRCASE,
   and fill-and-count read as REPEATED ADDITION (the book's own W4 strands, p24 + p27-28).
   Canonical block colours: orange square, green triangle, blue rhombus. Geometry TRUE. ---- */
(function(){
const K=makeCKit('pb'), $=K.$;
const U=46, H=U*Math.sqrt(3)/2;
const SQ=[[0,0],[U,0],[U,-U],[0,-U]];
const TRI=[[0,0],[U,0],[U/2,-H]];
const RHOM=[[0,0],[U,0],[1.5*U,-H],[0.5*U,-H]];
const FILL={sq:'#f58220', tri:'#3caa50', rhom:'#2b6fd6'};
const PIECE={sq:SQ, tri:TRI, rhom:RHOM};
function poly(pts,dx,dy){ return pts.map(function(p){ return [p[0]+dx,p[1]+dy]; }); }
function strip(kinds){ const out=[]; kinds.forEach(function(k,i){
  out.push({kind:k, pts:poly(PIECE[k], i*(1.7*U), 0)}); }); return out; }
function staircaseFixed(){ const out=[];
  for(let step=1;step<=3;step++){ for(let l=0;l<step;l++){
    out.push({kind:'sq', pts:poly(SQ,(step-1)*1.15*U,-l*U)}); } }
  return out; }
function staircaseSlots(){ const out=[];
  for(let l=0;l<4;l++){ out.push({kind:'sq', pts:poly(SQ,3*1.15*U,-l*U)}); }
  return out; }
function towers(){ const out=[];
  for(let t=0;t<3;t++){ for(let l=0;l<2;l++){
    out.push({kind:'sq', pts:poly(SQ,t*1.6*U,-l*U)}); } }
  return out; }
const ROUNDS=[
  {id:'ab',  pre:'Build the AB rule!', slots:strip(['sq','tri','sq','tri','sq','tri']), fixed:[],
   key:'Square, triangle — an <b>AB</b> rule with blocks!', say:'an A B rule with blocks'},
  {id:'abc', pre:'Build the ABC rule!', slots:strip(['sq','tri','rhom','sq','tri','rhom']), fixed:[],
   key:'Square, triangle, rhombus — an <b>ABC</b> rule!', say:'an A B C rule with blocks'},
  {id:'stair', pre:'The staircase GROWS! Build step 4!', slots:staircaseSlots(), fixed:staircaseFixed(),
   key:'<b>1 + 2 + 3 + 4 = 10</b> squares!', say:'One plus two plus three plus four equals ten squares'},
  {id:'count', pre:'Fill the three towers, then count!', slots:towers(), fixed:[],
   key:'<b>2 + 2 + 2 = 6</b> squares!', say:'Two plus two plus two equals six squares'}];
const PR=['Great job!','Excellent!','Amazing!','Wonderful!'];
K.reg('pb_intro','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/pb_intro.mp3','Look at the outline. Drag the blocks to build it!');
ROUNDS.forEach(function(r,i){ K.reg('pb_done_'+i,'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/pb_done_'+i+'.mp3', r.say+'!'); });
let roundIdx=0, score=0, locked=true, filled=[];
const stage=$('stage'), pool=$('pool'), tracker=$('tracker'), check=$('check');
function ptsStr(pts){ return pts.map(function(p){ return p[0].toFixed(1)+','+p[1].toFixed(1); }).join(' '); }
function bboxOf(list){ let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
  list.forEach(function(sl){ sl.pts.forEach(function(p){ x0=Math.min(x0,p[0]); x1=Math.max(x1,p[0]); y0=Math.min(y0,p[1]); y1=Math.max(y1,p[1]); }); });
  return {x0:x0,y0:y0,x1:x1,y1:y1}; }
function allOf(r){ return r.fixed.concat(r.slots); }
function shapeSVG(r, solid, cls){
  const list=allOf(r), b=bboxOf(list), pad=8, w=b.x1-b.x0+2*pad, h=b.y1-b.y0+2*pad;
  return '<svg viewBox="'+(b.x0-pad)+' '+(b.y0-pad)+' '+w+' '+h+'" class="'+(cls||'')+'">'+
    list.map(function(sl){ return '<polygon points="'+ptsStr(sl.pts)+'" fill="'+FILL[sl.kind]+'" stroke="#222" stroke-width="3"/>'; }).join('')+'</svg>';
}
function pieceHTML(kind){ const pts=PIECE[kind], b=bboxOf([{kind:kind,pts:pts}]), pad=6;
  return '<div class="kyCard pbPiece" data-kind="'+kind+'">'+
    '<svg viewBox="'+(b.x0-pad)+' '+(b.y0-pad)+' '+(b.x1-b.x0+2*pad)+' '+(b.y1-b.y0+2*pad)+'"><polygon points="'+ptsStr(pts)+'" fill="'+FILL[kind]+'" stroke="#222" stroke-width="3"/></svg></div>'; }
function renderTracker(){
  tracker.innerHTML=ROUNDS.map(function(r,i){ return '<div class="pbTk'+(i===roundIdx?' cur':(i<roundIdx?' done':''))+'">'+shapeSVG(r,true)+'</div>'; }).join(''); }
function renderRound(){
  const r=ROUNDS[roundIdx]; locked=true; filled=r.slots.map(function(){ return false; });
  $('pre').innerHTML=r.pre;
  document.getElementById('pb_key').innerHTML=r.key;
  renderTracker(); check.innerHTML=shapeSVG(r,true);
  const list=allOf(r), b=bboxOf(list), pad=10;
  stage.setAttribute('viewBox',(b.x0-pad)+' '+(b.y0-pad)+' '+(b.x1-b.x0+2*pad)+' '+(b.y1-b.y0+2*pad));
  stage.innerHTML=r.fixed.map(function(sl){ return '<polygon class="pbFixed" points="'+ptsStr(sl.pts)+'" fill="'+FILL[sl.kind]+'" stroke="#222" stroke-width="3"/>'; }).join('')
    +r.slots.map(function(sl,i){ return '<polygon class="pbSlot" data-kind="'+sl.kind+'" data-i="'+i+'" points="'+ptsStr(sl.pts)+'"/>'; }).join('');
  const need=r.slots.map(function(sl){ return sl.kind; });
  const others=['sq','tri','rhom'].filter(function(k){ return need.indexOf(k)<0; });
  const items=need.concat(others.length?[others[0],others.length>1?others[1]:others[0]]:['tri','rhom']);
  for(let i=items.length-1;i>0;i--){ const j=(Math.random()*(i+1))|0; const t=items[i]; items[i]=items[j]; items[j]=t; }
  document.getElementById('pb_app').classList.toggle('pbBig', items.length>8);   // 9-piece pools wrap to two rows (hero corridor)
  pool.innerHTML=items.map(pieceHTML).join('');
  Array.prototype.forEach.call(pool.children,function(el){
    el.addEventListener('click',function(){ if(el._noClick&&Date.now()<el._noClick) return; tap(el); });
    if(window.kitDrag) kitDrag(el,function(target,moved){
      if(!moved) return; el._noClick=Date.now()+500;
      const slot=target&&target.closest?target.closest('#pb_stage .pbSlot'):null;
      if(!slot) return;
      place(el, Number(slot.dataset.i));
    });
  });
  K.litStars(score); K.resetHeroes(); locked=false;
}
function place(el,i){
  if(locked||el.classList.contains('used')) return;
  const r=ROUNDS[roundIdx], kind=el.dataset.kind;
  if(i<0||filled[i]||r.slots[i].kind!==kind){ K.shakeEl(el); return; }
  const polyEl=stage.querySelectorAll('.pbSlot')[i];
  polyEl.classList.add('filled'); polyEl.style.fill=FILL[kind];
  filled[i]=true; el.classList.add('used'); K.play('pop');
  if(filled.every(Boolean)){
    locked=true; K.play('correct'); score++; K.litStars(score);
    K.celebrate('pb_done_'+roundIdx, PR[roundIdx%PR.length],
      shapeSVG(r,true,'pbSayShape')+' '+r.key, function(){
        roundIdx++; if(roundIdx<ROUNDS.length) renderRound(); else K.endGame(ROUNDS.length,score); });
  }
}
function tap(el){
  const r=ROUNDS[roundIdx];
  for(let i=0;i<r.slots.length;i++){ if(!filled[i]&&r.slots[i].kind===el.dataset.kind){ place(el,i); return; } }
  K.shakeEl(el);
}
function start(){
  K.stopAll(); K.runSeq++; K.stopEndFireworks(); $('end').classList.remove('on');
  roundIdx=0; score=0; K.buildStars(ROUNDS.length);
  renderRound();
  K.intro({question:true, voice:'pb_intro', text:'Look at the outline. Drag the blocks to build it!'}, function(){});
}
window.PbGame={ _lastAct:null, start(){ start(); }, stop(){ K.stopAll(); locked=true; if(window.Hub) Hub.silence(); } };
K.wireNav(window.PbGame);
})();

/* ---- W4 card activity: MY OWN RULE (invent a repeating rule; the row itself answers) ---- */
(function(){
const K=makeCKit('km'), $=K.$;
const SVG={
  sq:'<rect x="15" y="15" width="70" height="70" rx="6" fill="#d63b3b"/>',
  circle:'<circle cx="50" cy="50" r="38" fill="#2f7fd0"/>',
  tri:'<polygon points="50,12 90,86 10,86" fill="#f0a040"/>',
  star:'<polygon points="50,8 61,38 93,38 67,58 76,90 50,71 24,90 33,58 7,38 39,38" fill="#3cba7a"/>'};
function shp(id){ return '<svg viewBox="0 0 100 100" style="width:9.4cqh;height:10.4cqh;">'+SVG[id]+'</svg>'; }
const ROUNDS=2, SLOTS=6;   // 6 places so the rule shows FULL repeats (William 9/15)
const PR=['Great job!','Excellent!'];
K.reg('km_intro','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/km_intro.mp3',
  'Invent your own rule! Pick any shape cards and fill all six places. Your rule must repeat all the way!');
K.reg('km_good','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/km_good.mp3','It repeats! You made your own rule!');
K.reg('km_no','https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/km_no.mp3','Hmm, does it repeat? Try again!');
let roundIdx=0, fill=0, score=0, locked=true, seq=[];
const row=$('row'), pool=$('pool');
function cardHTML(id){ return '<div class="kyCard" data-id="'+id+'">'+shp(id)+'</div>'; }
function ruleName(sq){
  for(let p=2;p<=4;p++){
    if(sq.length%p!==0 || sq.length/p<2) continue;   // FULL repeats only: the row = >=2 whole periods
    let ok=true, distinct={};
    for(let i=0;i<sq.length;i++){ if(sq[i]!==sq[i%p]){ ok=false; break; } }
    for(let i=0;i<Math.min(p,sq.length);i++) distinct[sq[i]]=1;
    if(ok && Object.keys(distinct).length>=2){
      const letters='ABCD'; const map={}; let n=0;
      return sq.slice(0,p).map(function(x){ if(!(x in map)){ map[x]=letters[n++]; } return map[x]; }).join('');
    }
  }
  return null;
}
function renderRound(){
  locked=true; fill=0; seq=[];
  row.innerHTML=Array.from({length:SLOTS}).map(function(){ return '<div class="kySlot"></div>'; }).join('');
  const items=['sq','sq','sq','circle','circle','circle','tri','tri','star','star'];
  for(let i=items.length-1;i>0;i--){ const j=(Math.random()*(i+1))|0; const t=items[i]; items[i]=items[j]; items[j]=t; }
  pool.innerHTML=items.map(cardHTML).join('');
  Array.prototype.forEach.call(pool.children,function(el){
    el.addEventListener('click',function(){ tap(el); }); });
  K.litStars(score); K.resetHeroes(); locked=false;
}
function tap(el){
  if(locked||el.classList.contains('used')) return;
  row.children[fill].innerHTML=cardHTML(el.dataset.id);
  el.classList.add('used'); seq.push(el.dataset.id); fill++;
  if(fill>=SLOTS){
    locked=true;
    const name=ruleName(seq);
    if(name){
      K.play('correct'); score++; K.litStars(score);
      const html=seq.map(function(id){ return '<svg class="shp" viewBox="0 0 100 100">'+SVG[id]+'</svg>'; }).join('')
        +' — it repeats! Your own <b>'+name+'</b> rule!';
      K.celebrate('km_good', PR[roundIdx%PR.length], html, function(){
        roundIdx++; if(roundIdx<ROUNDS) renderRound(); else K.endGame(ROUNDS,score); });
    } else {
      K.play('wrong'); K.say&&0;
      Array.prototype.forEach.call(row.children,function(sl){ const c=sl.firstChild; if(c) c.classList.add('shake'); });
      setTimeout(function(){ renderRoundKeepScore(); },900);
    }
  }
}
function renderRoundKeepScore(){ const r=roundIdx; renderRound(); roundIdx=r; }
function start(){
  K.stopAll(); K.runSeq++; K.stopEndFireworks(); $('end').classList.remove('on');
  roundIdx=0; score=0; K.buildStars(ROUNDS);
  renderRound();
  K.intro({question:true, voice:'km_intro', text:'Invent your own rule! Fill all six places so it repeats all the way.'}, function(){});
}
window.KmGame={ _lastAct:null, start(){ start(); }, stop(){ K.stopAll(); locked=true; if(window.Hub) Hub.silence(); } };
K.wireNav(window.KmGame);
})();


window.M8C_DATA={"v": 110207, "weeks": {"1": {"title": "Week 1 - We Play in the Classroom", "sub": "Tangrams, Sticks and Blocks - Tens and Ones, Compare, Make 100", "concept": "Tangrams, Sticks and Blocks - Tens and Ones, Compare, Make 100", "heroes": ["../c10w1/ben_idle.png", "../c10w1/anne_idle.png"], "pages": [], "tabA": [], "tabB": [], "tabT": [], "poem": [], "eq": {"ask1": "", "ask2": "", "ask": "", "set1": [], "set2": [], "tm": []}}, "2": {"title": "Week 2 - We Make a Garden at School", "sub": "Ruler, Area and Weight - Make Ten, Add and Subtract with Regrouping", "concept": "Ruler, Area and Weight - Make Ten, Add and Subtract with Regrouping", "heroes": ["../c10w1/ben_idle.png", "../c10w1/anne_idle.png"], "pages": [], "tabA": [], "tabB": [], "tabT": [], "poem": [], "eq": {"ask1": "", "ask2": "", "ask": "", "set1": [], "set2": [], "tm": []}}, "3": {"title": "Week 3 - We Have a Party in Class", "sub": "Patterns, Tables and Graphs, Telling Time - Add the Same Number, Equal Groups, Multiplication", "concept": "Patterns, Tables and Graphs, Telling Time - Add the Same Number, Equal Groups, Multiplication", "heroes": ["../c10w1/ben_idle.png", "../c10w1/anne_idle.png"], "pages": [], "tabA": [], "tabB": [], "tabT": [], "poem": [], "eq": {"ask1": "", "ask2": "", "ask": "", "set1": [], "set2": [], "tm": []}}, "4": {"title": "Week 4 - Stories on the Farm", "sub": "Add and Take Away, Make Ten, Doubles, Solve in Your Head - Share Equally, Groups and Signs, Find the Rule", "concept": "Add and Take Away, Make Ten, Doubles, Solve in Your Head - Share Equally, Groups and Signs, Find the Rule", "heroes": ["../c10w1/ben_idle.png", "../c10w1/anne_idle.png"], "pages": [], "tabA": [], "tabB": [], "tabT": [], "poem": [], "eq": {"ask1": "", "ask2": "", "ask": "", "set1": [], "set2": [], "tm": []}}}, "media": {"weeks": {"1": {"heroes": {}, "presenter": {"clips": {}}}, "2": {"heroes": {}, "presenter": {"clips": {}}}, "3": {"heroes": {}, "presenter": {"clips": {}}}, "4": {"heroes": {}, "presenter": {"clips": {}}}}, "heroes": {"1": {"leftIdle": "https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c10w1/ben_idle.png", "rightIdle": "https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c10w1/anne_idle.png", "leftVid": "", "rightVid": ""}, "2": {"leftIdle": "https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c10w1/ben_idle.png", "rightIdle": "https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c10w1/anne_idle.png", "leftVid": "", "rightVid": ""}, "3": {"leftIdle": "https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c10w1/ben_idle.png", "rightIdle": "https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c10w1/anne_idle.png", "leftVid": "", "rightVid": ""}, "4": {"leftIdle": "https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c10w1/ben_idle.png", "rightIdle": "https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c10w1/anne_idle.png", "leftVid": "", "rightVid": ""}}}, "built": [1, 2, 3, 4], "hubArt": {"1": {}, "2": {}, "3": {}, "4": {}}, "lit": {"1": [], "2": [], "3": [], "4": []}, "menuArt": {"1": {"videos": ["https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c10w1/hub/m10w1_literacy.png?v=de090a59", "https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c10w1/hub/m10w1_literacy.png?v=de090a59"], "activities": ["https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c10w1/hub/m10w1_literacy.png?v=de090a59", "https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c10w1/hub/m10w1_literacy.png?v=de090a59"], "literature": ["https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/m10/talk/c10_letstalk_w1.png?v=fa1d8fb3", "https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/m10/talk/c10_letstalk_w1.png?v=fa1d8fb3"]}, "2": {"videos": ["https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c10w2/hub/m10w2_literacy.png?v=0cceeaa4", "https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c10w2/hub/m10w2_literacy.png?v=0cceeaa4"], "activities": ["https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c10w2/hub/m10w2_literacy.png?v=0cceeaa4", "https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c10w2/hub/m10w2_literacy.png?v=0cceeaa4"], "literature": ["https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/m10/talk/c10_letstalk_w2.png?v=2f255d07", "https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/m10/talk/c10_letstalk_w2.png?v=2f255d07"]}, "3": {"videos": ["https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c10w3/hub/m10w3_literacy.png?v=e7eb35f7", "https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c10w3/hub/m10w3_literacy.png?v=e7eb35f7"], "activities": ["https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c10w3/hub/m10w3_literacy.png?v=e7eb35f7", "https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c10w3/hub/m10w3_literacy.png?v=e7eb35f7"], "literature": ["https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/m10/talk/c10_letstalk_w3.png?v=f68aa8a9", "https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/m10/talk/c10_letstalk_w3.png?v=f68aa8a9"]}, "4": {"videos": ["https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c10w4/hub/m10w4_literacy.png?v=3f4a888f", "https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c10w4/hub/m10w4_literacy.png?v=3f4a888f"], "activities": ["https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c10w4/hub/m10w4_literacy.png?v=3f4a888f", "https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c10w4/hub/m10w4_literacy.png?v=3f4a888f"], "literature": ["https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/m10/talk/c10_letstalk_w4.png?v=d86c2d44", "https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/m10/talk/c10_letstalk_w4.png?v=d86c2d44"]}}, "hubPano": {"landscape": "https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/m10/hub/panorama_c10.jpg?v=ab3b2ce6", "portrait": ["https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/m10/hub/panorama_c10_portrait.jpg?v=4cbbbd5c", "https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/m8/hub/panorama_m8_portrait.placeholder.png?v=1"]}, "hubScenes": {"1": {"L": ["https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c10w1/hub/room_c10w1.jpg?v=347f74d7"], "P": ["https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c10w1/hub/room_c10w1_sq.jpg?v=91f66522"]}, "2": {"L": ["https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c10w2/hub/room_c10w2.jpg?v=0b4f404b"], "P": ["https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c10w2/hub/room_c10w2_sq.jpg?v=5b01a56c"]}, "3": {"L": ["https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c10w3/hub/room_c10w3.jpg?v=c7aab687"], "P": ["https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c10w3/hub/room_c10w3_sq.jpg?v=68b444a4"]}, "4": {"L": ["https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c10w4/hub/room_c10w4.jpg?v=8a8aedbf"], "P": ["https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c10w4/hub/room_c10w4_sq.jpg?v=b460b250"]}}, "hubMenuScenes": {"videos": {"L": ["https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/m8/hub/scene_videos.png?v=59834"], "P": ["https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/m8/hub/scene_videos_sq.png?v=61762"]}, "activities": {"L": ["https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/m8/hub/scene_activities.png?v=59834"], "P": ["https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/m8/hub/scene_activities_sq.png?v=61762"]}, "literature": {"L": ["https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/m8/hub/scene_literature.png?v=59834"], "P": ["https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/m8/hub/scene_literature_sq.png?v=61762"]}}};
/* ================= SITE-TIMING-2 2026-10-21 - THE TIMING LAYER (William 10/21 02:4x accepted the timing sheet; ledger RULE G15). ONE page-level layer over the media element and
   the timers, so every level and every Month-7 module obeys the same sequence without a per-game edit:
   (1) the VOICE after a correct answer waits for the LANDING sound effect (pop, 750 ms file; set window.M8_TIMING_WAIT_ALL=true to wait for the 2.4 s correct chime too) to END (+100 ms), never over it, never ducked (a hard cap 2500 ms after the effect's start if its 'ended' never comes);
   (2) the CARD HOLD after that voice's end is 800 ms (the Month-7 modules arm 1200 / 1400 ms in the voice's 'ended' handler - those timers, and only those, run 800);
   (3) the CELEBRATION is at once: when a correct answer's sound starts and no finite animation / veil has started within 40 ms, a soft ease-out star burst (520 ms) plays at the tap. */
(function(){ if(window.__m8Timing||typeof HTMLMediaElement==='undefined') return; window.__m8Timing=1;
  /* SITE-FIX-5 item 1: the page's four synth-fallback AudioContexts were created on the FIRST pointerdown (~0.2-0.28 s each, ~1 s in all, main thread) so the first wrong tap's sfx + shake came ~1 s late. They are made lazy: a facade that builds ONE shared real context only when a fallback tone is really played (never on a tap); resume() before that is a no-op. */
  try{ var AC0=window.AudioContext||window.webkitAudioContext; if(AC0&&!AC0.__m8lazy){ var real=null, LazyAC=function(){ var px=new Proxy({},{ get:function(t,k){ if(!real){ if(k==='resume') return function(){ return Promise.resolve(); }; if(k==='then') return undefined; real=new AC0(); } var v=real[k]; return typeof v==='function'?v.bind(real):v; }, set:function(t,k,v){ if(!real) real=new AC0(); real[k]=v; return true; } }); return px; }; LazyAC.__m8lazy=1; window.AudioContext=LazyAC; if(window.webkitAudioContext) window.webkitAudioContext=LazyAC; } }catch(e){}
  var P=HTMLMediaElement.prototype, play0=P.play, pause0=P.pause, st0=window.setTimeout, S={n:null,t:0}, lastCorrect=0, lastC=-9999, lastP=-9999, lastLand=-9999, firstLand=0, pend=[], waiters=[], capMs=2500;
  function src(a){ try{ return String((a.getAttribute&&a.getAttribute('src'))||a.currentSrc||a.src||''); }catch(e){ return ''; } }
  function burst(){ try{ var app=document.body; if(!app||document.getElementById('m8Burst')) return;
      if(!document.getElementById('m8BurstCss')){ var s=document.createElement('style'); s.id='m8BurstCss';
        s.textContent='#m8Burst{position:fixed;inset:0;pointer-events:none;z-index:30;overflow:hidden;}#m8Burst i{position:absolute;left:50%;top:46%;width:22px;height:22px;margin:-11px 0 0 -11px;opacity:0;'
          +'background:#ffd23f;clip-path:polygon(50% 0,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%);animation:m8BurstK .52s cubic-bezier(.15,.7,.25,1) 1 forwards;}'
          +'@keyframes m8BurstK{0%{opacity:.95;transform:translate(0,0) scale(.4)}100%{opacity:0;transform:translate(var(--bx),var(--by)) scale(1)}}';
        (document.head||document.documentElement).appendChild(s); }
      var d=document.createElement('div'); d.id='m8Burst'; for(var k=0;k<10;k++){ var i=document.createElement('i'), a=k*Math.PI/5, r=150+((k%3)*40);
        i.style.setProperty('--bx',Math.round(Math.cos(a)*r)+'px'); i.style.setProperty('--by',Math.round(Math.sin(a)*r*0.7)+'px'); d.appendChild(i); }
      document.body.appendChild(d); st0.call(window,function(){ if(d.parentNode) d.remove(); },700); }catch(e){} }
  function celebrationStarted(){ try{ if(document.querySelector('.m8GVeil.on')) return true; return (document.getAnimations?document.getAnimations():[]).some(function(a){
      var t=a.effect&&a.effect.getTiming&&a.effect.getTiming(); return a.constructor&&a.constructor.name==='CSSAnimation'&&t&&isFinite(t.iterations)&&a.playState==='running'&&!(a.effect.target&&a.effect.target.closest&&a.effect.target.closest('#m8Burst')); }); }catch(e){ return false; } }
  P.play=function(){ var a=this, u=src(a), self=this, args=arguments;
    if(a.volume===0&&/\/sfx\/(mouse_click|drop_)/.test(u)) return Promise.resolve();
    if(/\/sfx\/mouse_click/.test(u)&&!a._m8d){ a._m8d=1; var ar=arguments; st0.call(window,function(){ try{ var q=play0.apply(a,ar); if(q&&q.catch) q.catch(function(){}); }catch(e){} },0); return Promise.resolve(); }   /* SITE-FIX-4 item 1: the pointerdown click sound starts the audio device (~0.7-1 s main-thread stall in the first tap): after the tap's handler, not before it */   /* SITE-FIX-4 item 1: the first-tap audio warm-up (silent plays of 4 clips) stalled the main thread ~0.7 s: wrong sfx + shake 0.8-1.2 s after the tap */
    if(/\/sfx\//.test(u)&&!/\/sfx\/(wrong|mouse_click|drop_)/.test(u)){
      var isC=/\/sfx\/correct/.test(u), isP=/\/sfx\/(pop|celebrate)/.test(u), nw=performance.now();
      /* SITE-FIX-6 item 4: ONE landing sound per correct answer - the chime and the pop were both played (the voice then waited for one of them only and the probe saw it over the other): a chime within 2 s of a pop (or a pop within 2 s of a chime) is not played */
      if(isP&&nw-lastC<900){ /* SITE-SFX 10/29 (William: 'there are no celebration sound effects when the user gets the correct answer'): the chime is NEVER dropped - the pop of the last drop used to cancel it (0 chimes on every sort and compare board); only a pop within 0.9 s AFTER a chime is skipped */   /* SITE-FIX-7: 900 ms (was 2000; 500 let the sort boards play the pop AND the gather-settle chime) - the pair of ONE answer is within 0.9 s; with 2 s the chime of the final answer was dropped whenever the answer before had played a pop (B Number Skills 1: no landing sound at all) */ if(isC){ st0.call(window,function(){ if(!celebrationStarted()) burst(); },40); } return Promise.resolve(); }
      if(isC){ lastC=nw; lastCorrect=nw; st0.call(window,function(){ if(!celebrationStarted()) burst(); },40); }
      if(isP) lastP=nw;
      if(isC||isP||window.M8_TIMING_WAIT_ALL){ lastLand=nw; firstLand=nw;   /* SITE-FIX-7: the cap runs from the LATEST landing sound - a board with a pop per drop (Thinking Math 1, taps ~1.9 s apart) kept the first pop's time, so the last answer's voice was past the 2.5 s window and played over its pop (over 179-236 ms) */ pend.push(a);
        var rel=function(){ var i=pend.indexOf(a); if(i>=0) pend.splice(i,1); if(!pend.length&&waiters.length){ var w=waiters.splice(0); w.forEach(function(f){ st0.call(window,f,100); }); } };   /* SITE-FIX-6 item 4: the voice starts at the landing sound's real 'ended' + 100 ms */
        ['ended','pause','error'].forEach(function(ev){ a.addEventListener(ev,rel,{once:true}); }); a._m8rel=rel;
        capMs=Math.max(isC?2900:2500,(isFinite(a.duration)&&a.duration>0)?a.duration*1000+300:0); a.addEventListener('loadedmetadata',function(){ if(isFinite(a.duration)) capMs=Math.max(capMs,a.duration*1000+300); },{once:true});   /* DEPLOY-5 11/04 (William 14:0x 'the celebration sound does not play full'): the chime is never faded or stopped early (was: faded at 650 ms, stopped at 750 ms) - it plays to its END and the voice waits for its real 'ended' + 100 ms; the safety cap = the sound's own length + 300 ms */ } }
    else if(/\/voice\//.test(u)&&window.__m8Busy&&(function(){ var bn=window.__m8Busy(); return bn&&bn!==a&&!bn.ended&&!bn.error&&(!bn.paused||bn._m8w); })()){   /* SITE-FIX-8: a voice that is still speaking (or queued) is never cut - this one (the card's own line) waits for the end of the last of them + 150 ms (8 s cap) */
      return new Promise(function(res){ var d=0, go=function(){ if(d) return; d=1; a._m8w=0; try{ var p=play0.apply(a,args); if(p&&p.then) p.then(res,res); else res(); }catch(e){ res(); } };
        a._m8w=1; a._m8x=0; var cap=st0.call(window,go,8000);
        var chk=function(){ var bn=window.__m8Busy&&window.__m8Busy(); if(d||a._m8x) return; if(bn&&bn!==a&&!bn.ended&&!bn.error&&(!bn.paused||bn._m8w)){ bn.addEventListener('ended',function(){ st0.call(window,chk,150); },{once:true}); bn.addEventListener('error',function(){ st0.call(window,chk,150); },{once:true}); } else go(); };
        chk(); }); }
    else if(/\/voice\//.test(u)&&performance.now()-lastLand<Math.max(3000,capMs+500)){
      a._m8cel=1; if(!a._m8e){ a._m8e=1; a.addEventListener('ended',function(){ window.__m8VE=true; st0.call(window,function(){ window.__m8VE=false; },0); }); }
      if(pend.length&&!a._m8g&&performance.now()-firstLand<capMs){ a._m8w=1; a._m8x=0;
        return new Promise(function(res){ var go=function(){ if(a._m8g||a._m8x) return; a._m8g=1; a._m8w=0; try{ var p=play0.apply(a,args); if(p&&p.then) p.then(res,res); else res(); }catch(e){ res(); } };
          a._m8go=function(){ a._m8g=1; a._m8x=1; };   /* a cancel (pause) before the start */
          waiters.push(go); st0.call(window,go,Math.max(0,capMs-(performance.now()-firstLand))); }); } }
    return play0.apply(this,arguments); };
  P.pause=function(){ if(this._m8w){ this._m8x=1; this._m8w=0; } return pause0.apply(this,arguments); };
  window.setTimeout=function(fn,ms){ if(window.__m8VE&&(ms===1200||ms===1400)){ var b=[].slice.call(arguments); b[1]=800; return st0.apply(this,b); } return st0.apply(this,arguments); };
})();

/* ================= SITE-HUB 2026-10-04 - THE SHARED KIT LAYER (all three levels; the builds put it right BEFORE the level's games,
   so it wraps the Month-7 kit factory - makeTMKit (A) / makeBKit (B) / makeCKit (C) - before any game makes its kit). Owner: SITE-HUB.
   G4 (William 10/3 23:34: "presenting characters and reading out the questions ... should be done only once. So that when teachers go
      back and forth, it does not keep appearing and reading out loud unnecessarily"):
      - K.ask(name, cb, ...)  reads a question ONCE per page session (key = level | week | screen | voice name); a second time the
        question is not read, the board opens at once (cb runs on the next tick, guarded by K.runSeq).
      - K.intro(o, onDone)    (B / C presenters) plays ONCE per session per clip; a second time onDone runs at once.
      - K.firstIntro(key)     for a game's own presenter code (Level A's present()): true the first time, false after.
      - a speaker button (#<pfx>_listenBtn, top-right corner, mirrored from the Home button) reads the last question again ON PURPOSE.
      The "seen" list lives in sessionStorage (a reload in the same tab keeps it; a new tab starts fresh); M8KIT.resetIntros() clears it.
   G8 (William: "the celebration message should be positioned top center, not in the middle, so that it would not cover any of the
      objects" / "For the smaller than questions, the celebration message entirely should be all red"):
      - K.celebStyle({top:true, red:true})  sets how the NEXT celebrations show, until called again (K.celebStyle(null) = the default
        middle box). top = the box's top edge 8 px under the stage's top, centred; red = every word of the box red (#e8323c).
        The level lanes call it right before K.celebrate(...) where their item says so. ================= */
window.M8KIT=(function(){
  var SS='m8_seen_v1', seen={}, KITS={};
  try{ seen=JSON.parse(sessionStorage.getItem(SS)||'{}')||{}; }catch(e){ seen={}; }
  function save(){ try{ sessionStorage.setItem(SS,JSON.stringify(seen)); }catch(e){} }
  function lv(){ return window.M8A_DATA?'A':window.M8B_DATA?'B':window.M8C_DATA?'C':'?'; }
  function wk(){ return Number((window.Hub&&Hub.week)||1)||1; }
  function first(kind,pfx,name){ var k=lv()+'|w'+wk()+'|'+pfx+'|'+kind+'|'+name; if(seen[k]) return false; seen[k]=1; save(); return true; }
  /* the styles this layer needs (no level css file is touched) */
  (function(){ if(document.getElementById('m8KitStyle')) return; var s=document.createElement('style'); s.id='m8KitStyle';
    s.textContent='.m8Listen{position:absolute;z-index:30;display:none;align-items:center;justify-content:center;padding:0;border:none;'
      +'border-radius:14px;background:#fff;box-shadow:0 3px 0 rgba(224,66,79,.35);cursor:pointer;min-width:44px;min-height:44px;}'
      +'.m8Listen.on{display:flex;} .m8Listen svg{width:58%;height:58%;fill:none;stroke:#e0424f;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;pointer-events:none;}'
      +'.m8Listen:active,.m8Listen.playing{transform:translateY(2px);box-shadow:0 1px 0 rgba(224,66,79,.35);}'
      +'.m8CelRed,.m8CelRed .cmp,.m8CelRed .snt,.m8CelRed .snt *{color:#e8323c!important;-webkit-text-fill-color:#e8323c!important;}'
      +'.m8CelRed{border-color:#e8323c!important;}'
      /* SITE-FIX-BC 10/4: the top-centre box grows from its top edge; the question block under it is dimmed out while it shows */
      +'@keyframes m8kCelIn{0%{opacity:0;transform:translate(-50%,0) scale(1);}60%{opacity:1;transform:translate(-50%,0) scale(1.05);}100%{opacity:1;transform:translate(-50%,0) scale(1);}}'   /* KIT CHANGE 8 (SITEBC 10/6): the pop never shrinks the words (was scale(0): 3-11 px during the 0.38 s) */
      +'.m8CelDim{opacity:0!important;transition:opacity .18s;}';
    (document.head||document.documentElement).appendChild(s); })();
  var SPK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6"/><path d="M18.2 6.5a7.5 7.5 0 0 1 0 11"/></svg>';
  function listenBtn(K,pfx){
    var id=pfx+'_listenBtn', b=document.getElementById(id); if(b) return b;
    var home=document.getElementById(pfx+'_homeBtn'); if(!home||!home.parentNode) return null;
    b=document.createElement('button'); b.type='button'; b.id=id; b.className='m8Listen'; b.innerHTML=SPK;
    b.setAttribute('aria-label','Hear the question again'); b.title='Hear the question again';
    home.parentNode.appendChild(b);
    b.addEventListener('click',function(e){ e.stopPropagation(); var a=K.lastAsk; if(!a||K.asking) return;
      K.sayNode=K.stopSound(K.sayNode); try{ speechSynthesis.cancel(); }catch(err){}
      var n=K.play(a); K.sayNode=n; b.classList.add('playing');
      var off=function(){ b.classList.remove('playing'); }; if(n){ n.addEventListener('ended',off,{once:true}); n.addEventListener('pause',off,{once:true}); } else setTimeout(off,1500); });
    return b;
  }
  function placeListen(pfx){   /* mirror the Home button: same top and size, the same gap from the right edge */
    var b=document.getElementById(pfx+'_listenBtn'), home=document.getElementById(pfx+'_homeBtn'); if(!b||!home) return;
    var par=b.offsetParent||b.parentNode; if(!par||!par.getBoundingClientRect) return;
    var pr=par.getBoundingClientRect(), hr=home.getBoundingClientRect(); if(!hr.width) return;
    var w=Math.max(44,Math.round(hr.width)), h=Math.max(44,Math.round(hr.height));
    b.style.width=w+'px'; b.style.height=h+'px'; b.style.top=Math.round(hr.top-pr.top)+'px'; b.style.right=Math.max(4,Math.round(hr.left-pr.left))+'px';
  }
  /* SITE-FIX-BC 10/4 (QA2-V5 F02/F03/F09): TOP-CENTRE IS THE DEFAULT for every celebration of every activity on all three levels.
     The box goes into the FREE BAND between the top button row (Home / Back / speaker) and the first board object, as wide as the panel
     (between the heroes where they reach that high), and its words are sized so the whole box fits that band - never over a board
     object, never under a button, never cut. The question block (title / ribbon / question lines / stars) that the box stands on is
     dimmed out while the box shows (no half-covered line shows under it). If that band is too short for a 12 px line, the box uses the
     band from the panel top, between Back and the speaker (the title dims too). K.celebStyle({top:false}) = the old middle box. */
  var CELPROPS=['top','left','width','max-width','min-width','animation','transform-origin','padding','border-width','box-sizing','height','max-height'];
  function rr(e){ var r=e.getBoundingClientRect(); return {l:r.left,t:r.top,r:r.right,b:r.bottom,w:r.width,h:r.height}; }
  function visEl(e){ if(!e||e.hidden) return false; var s=getComputedStyle(e); if(s.display==='none'||s.visibility==='hidden'||Number(s.opacity)<0.05) return false; var r=e.getBoundingClientRect(); return r.width>1&&r.height>1; }
  var OPQ={};   /* the heroes' drawn (opaque) box inside their picture, cached by src + size */
  function opaqueBox(img){ var r=rr(img); try{ if(img.tagName!=='IMG'||!img.naturalWidth) return r; var key=img.currentSrc+'|'+Math.round(r.w)+'x'+Math.round(r.h);
      if(!OPQ[key]){ var N=96, c=document.createElement('canvas'); c.width=N; c.height=N; var g=c.getContext('2d'); g.drawImage(img,0,0,N,N); var d=g.getImageData(0,0,N,N).data, x0=N,y0=N,x1=-1,y1=-1;
        for(var y=0;y<N;y++) for(var x=0;x<N;x++) if(d[(y*N+x)*4+3]>24){ if(x<x0)x0=x; if(x>x1)x1=x; if(y<y0)y0=y; if(y>y1)y1=y; }
        OPQ[key]=x1<0?null:[x0/N,y0/N,(x1+1)/N,(y1+1)/N]; }
      var q=OPQ[key]; if(!q) return null; return {l:r.l+q[0]*r.w,t:r.t+q[1]*r.h,r:r.l+q[2]*r.w,b:r.t+q[3]*r.h,w:(q[2]-q[0])*r.w,h:(q[3]-q[1])*r.h}; }catch(e){ return r; } }
  function heroBoxes(pad){ return [].slice.call(pad.querySelectorAll('.hero,[id$=_heroLImg],[id$=_heroRImg]')).filter(function(h){ return h.tagName==='IMG'&&visEl(h); }).map(function(h){ return rr(h); }).filter(Boolean); }   /* SITE-FIX-BC 10/20: the heroes' PICTURE box (the calibrated B04 measure), not only the drawn body */
  function boardTop(pad,el){ var bd=pad.querySelector('.board,.m8Board'); if(!bd) return null; var t=Infinity;
    [].forEach.call(bd.querySelectorAll('*'),function(e){ if(e===el||el.contains(e)) return; var r=e.getBoundingClientRect(); if(r.width<2||r.height<2) return; var s=getComputedStyle(e); if(s.visibility==='hidden'||s.display==='none'||Number(s.opacity)<0.05) return; if(r.top<t) t=r.top; });
    return t===Infinity?null:t; }
  function qBlock(pad,pfx){ var out=[]; ['title','ribbon','ribbonNote','qPre','qAsk','stars'].forEach(function(k){ var e=document.getElementById(pfx+'_'+k)||(k==='title'?pad.querySelector('.title'):null); if(e&&out.indexOf(e)<0) out.push(e); });
    [].forEach.call(pad.querySelectorAll('.head,.bq,.q,.question,.ribbon'),function(e){ if(out.indexOf(e)<0) out.push(e); }); return out; }
  function celClear(el){ CELPROPS.forEach(function(p){ el.style.removeProperty(p); }); ['.cmp','.snt'].forEach(function(s){ var c=el.querySelector(s); if(c){ c.style.removeProperty('font-size'); c.style.removeProperty('margin-top'); c.style.removeProperty('line-height'); } }); }
  function undim(){ [].forEach.call(document.querySelectorAll('.m8CelDim'),function(e){ e.classList.remove('m8CelDim'); }); }
  function celTop(K,pfx,el){
    var pad=el.offsetParent; if(!pad||!pad.getBoundingClientRect) return false;
    var P=rr(pad), cl=pad.clientLeft||0, ct=pad.clientTop||0, inL=P.l+cl, inT=P.t+ct, inR=inL+pad.clientWidth, inB=inT+pad.clientHeight;
    var btns=[pfx+'_homeBtn',pfx+'_backBtn',pfx+'_listenBtn'].map(function(i){ return document.getElementById(i); }).filter(visEl).map(rr);
    var btnB=btns.length?Math.max.apply(null,btns.map(function(b){ return b.b; })):inT;
    var bt=boardTop(pad,el); if(bt==null) bt=inB-8;
    var heroes=heroBoxes(pad), M=6;
    function band(top,bot,x0,x1){ heroes.forEach(function(h){ if(h.b>top&&h.t<bot){ var mid=(inL+inR)/2; if(h.r<=mid) x0=Math.max(x0,h.r+M); else if(h.l>=mid) x1=Math.min(x1,h.l-M); } });
      var mid=(inL+inR)/2, half=Math.min(mid-x0, x1-mid), w=Math.min(2*half, 1000), cx=mid; return {t:top,b:bot,cx:cx,w:w}; }   /* KIT CHANGE 7: symmetric about the panel centre (G8 top centre) */
    var lefts=btns.filter(function(b){ return b.r<(inL+inR)/2; }), rights=btns.filter(function(b){ return b.l>=(inL+inR)/2; });
    var bandA=band(btnB+M, bt-M, inL+M, inR-M);
    var bandB=band(inT+4, bt-M, (lefts.length?Math.max.apply(null,lefts.map(function(b){ return b.r; })):inL)+M, (rights.length?Math.min.apply(null,rights.map(function(b){ return b.l; })):inR)-M);
    var cmp=el.querySelector('.cmp'), snt=el.querySelector('.snt');
    function setF(f,B){ el.style.setProperty('width','max-content','important'); el.style.setProperty('max-width',Math.max(60,Math.floor(B.w))+'px','important'); el.style.setProperty('min-width','0','important');
      el.style.setProperty('box-sizing','border-box','important'); el.style.setProperty('height','auto','important'); el.style.setProperty('max-height','none','important');
      el.style.setProperty('padding',Math.round(f*.3)+'px '+Math.round(f*.55)+'px '+Math.round(f*.38)+'px','important'); el.style.setProperty('border-width',Math.max(3,Math.round(f*.16))+'px','important');
      if(cmp){ cmp.style.setProperty('font-size',Math.max(FL,Math.round(f*.82))+'px','important'); cmp.style.setProperty('line-height','1.1','important'); }
      if(snt){ snt.style.setProperty('font-size',f+'px','important'); snt.style.setProperty('margin-top',Math.round(f*.12)+'px','important'); snt.style.setProperty('line-height','1.14','important'); } }
    function fits(B){ return el.offsetHeight<=B.b-B.t+0.5&&el.scrollWidth<=el.clientWidth+1&&(!snt||snt.scrollWidth<=snt.clientWidth+1); }
    var FL=(window.innerWidth>=1600)?24:12;   /* KIT CHANGE 8: the TV text floor (LAW_DIGEST 25e) */
    function best(B){ if(B.w<80||B.b-B.t<24) return 0; var lo=FL,hi=Math.min(Math.max(46,FL*1.3),Math.max(FL,(B.b-B.t)*.42)),f=0; for(var i=0;i<14;i++){ var m=(lo+hi)/2; setF(m,B); if(fits(B)){ f=m; lo=m; } else hi=m; } return f; }
    var fA=best(bandA), fB=fA>=15?0:best(bandB), B=bandA, f=fA, over=false;
    if(fB>fA){ B=bandB; f=fB; }
    if(!f){ B=bandA; f=FL; over=true; }
    f=Math.floor(f*10)/10; setF(f,B);
    var h=el.offsetHeight, top=(over?B.t:B.t+Math.max(0,((B.b-B.t)-h)/2));   /* centred in its band */
    el.style.setProperty('left',Math.round(B.cx-inL)+'px','important'); el.style.setProperty('top',Math.round(top-inT)+'px','important');
    el.style.setProperty('transform-origin','50% 0','important'); el.style.setProperty('animation','m8kCelIn .38s cubic-bezier(.2,1.5,.4,1) forwards','important');
    var box={l:B.cx-el.offsetWidth/2,t:top,r:B.cx+el.offsetWidth/2,b:top+h};
    undim(); qBlock(pad,pfx).forEach(function(e){ if(!visEl(e)) return; var r=rr(e); if(r.r>box.l&&r.l<box.r&&r.b>box.t&&r.t<box.b) e.classList.add('m8CelDim'); });
    el.setAttribute('data-m8cel',(B===bandB?'B':'A')+(over?'-over':'')+' f'+f);
    el.setAttribute('data-m8band',JSON.stringify({t:Math.round(B.t),b:Math.round(B.b),w:Math.round(B.w),h:h,top:Math.round(top),bt:Math.round(bt)}));
    return true; }
  function celApply(K,pfx){
    var el=document.getElementById(pfx+'_sentence'); if(!el) return; var o=K._cel||{}, top=o.top!==false;
    el.classList.toggle('m8CelRed',!!o.red); el.classList.toggle('m8CelTop',top); celClear(el); undim(); el.removeAttribute('data-m8cel');
    if(el.classList.contains('on')) el.setAttribute('data-m8shown',String(Math.round(performance.now())));   /* for the ladders: when this box showed */
    if(top&&el.classList.contains('on')) celTop(K,pfx,el);
  }
  function patch(K,pfx){
    if(!K||K._m8kit) return K; K._m8kit=true; KITS[pfx]=K;   /* M8KIT.kit(pfx) - for the QA ladders and the level lanes' checks */
    /* G4: the question once per session */
    var ask0=K.ask;
    /* SITE-FIX-BC 10/4 (QA2-V5 F07): an optional 4th argument = the PROBLEM's key; the question is read once per problem (a new round
       with the same sentence is a new problem and is asked), the speaker replays it on purpose */
    if(typeof ask0==='function') K.ask=function(name,cb,est,pkey){
      K.lastAsk=name||null;
      var b=(pfx!=='r8')?listenBtn(K,pfx):null; if(b){ b.classList.toggle('on',!!name); placeListen(pfx); }
      if(name&&!first('q',pfx,pkey||name)){ var seq=K.runSeq; K.asking=false; K.sayNode=K.stopSound(K.sayNode); try{ speechSynthesis.cancel(); }catch(e){}
        setTimeout(function(){ if(seq===K.runSeq&&cb) cb(); },0); return null; }
      /* SITE-FIX2-BC 10/5 KIT CHANGE 6b (V6-12, slow network): ask()'s last-resort release was a flat (est+9000) ms from play() - on a
         slow network it opened the board while the question still played (the next tap then stopped it). It now runs from the voice's
         end (what is LEFT + 3 s, re-armed as the clip loads and plays; a 25 s cap only while the duration is unknown). */
      var later0=K.later, calls=[], res;
      K.later=function(fn,ms){ var id=later0(fn,ms); calls.push({fn:fn,ms:ms,id:id}); return id; };
      try{ res=ask0.apply(this,arguments); } finally { K.later=later0; }
      var n=K.sayNode, last=calls[calls.length-1], seq=K.runSeq;
      if(n&&last&&last.ms===((est||6000)+9000)){ clearTimeout(last.id); var rel=last.fn, g=null, done=false;
        var arm=function(){ if(done||seq!==K.runSeq) return; if(g!=null) clearTimeout(g); var d=n.duration, t=n.currentTime||0;
          g=later0(function(){ if(seq===K.runSeq&&!done){ done=true; rel(); } }, (typeof d==='number'&&isFinite(d)&&d>0.5&&!(n.readyState<3&&!n.ended))?(Math.max(0,d-t)*1000+3000):25000); };
        ['loadedmetadata','durationchange','timeupdate','waiting','progress','stalled','playing','canplay'].forEach(function(ev){ n.addEventListener(ev,arm); }); arm(); }
      return res; };
    /* SITE-FIX2-BC 10/6 KIT CHANGE 6d (the week-1 proof under 300 ms / 1.6 Mbps: a question took 15 s to START, K.say's own 12 s backstop
       released the board, the child answered and the celebration stopped the question 0.2 s in): K.say's callback (which also opens the
       board for K.ask) waits while its clip is still LOADING or PLAYING - until it ends, errors or is stopped, at most 30 s from the say. */
    var say0=K.say;
    if(typeof say0==='function') K.say=function(name,cb,est){ var t0=performance.now(), nodeRef=null;
      var cb2=function(){ var n=nodeRef;
        if(n&&!n.ended&&!n.error&&!n.paused&&performance.now()-t0<30000){ var seq=K.runSeq, gone=false;
          var go=function(){ if(gone) return; gone=true; if(seq===K.runSeq&&cb) cb(); };
          n.addEventListener('ended',function(){ setTimeout(go,250); },{once:true}); n.addEventListener('error',go,{once:true}); n.addEventListener('pause',function(){ setTimeout(go,50); },{once:true});
          setTimeout(go,Math.max(0,30000-(performance.now()-t0))); return; }
        if(cb) cb(); };
      var r=say0.call(this,name,cb2,est); nodeRef=K.sayNode; return r; };
    /* G4: the presenter once per session (B / C kits) */
    var intro0=K.intro;
    if(typeof intro0==='function') K.intro=function(o,onDone){
      var id=o&&(o.video||o.voice||o.still||o.text)||'';
      if(id&&!first('intro',pfx,id)){ var seq=K.runSeq; setTimeout(function(){ if(seq===K.runSeq&&onDone) onDone(); },0); return; }
      /* SITE-M8-FIX 10/19 (William 10/18 15:0x: "level B ... week 3 and week 4's thinking math problem's presenting character ... he is not
         moving (as in not animated)"). Measured on Level B W3/W4 Thinking Math through the real taps (week -> Math Literacy -> Thinking
         Math) at 3 Mbps / 300 ms: the Month-7 intro shows the clip at its FIRST 'canplay' (still hidden, the still's talking bob stopped)
         and calls play(); the clip then has too little data and stands FROZEN on its first frame (currentTime 0.00, not paused, opacity 1)
         for 3-10 s - a presenter who does not move; when even 'canplay' takes over 5 s the clip is ABANDONED (K.later 5000 ->
         startVoice; no voice) and never plays. At full speed it plays at once (W3 1.5 s, W4 1.6 s into the clip after 1 s).
         Cure, for every B / C presenter (one kit, LAW 75): (1) the clip is shown only once it can play THROUGH (canplaythrough, or 12 s
         from the tap at the latest); until it truly moves (currentTime > 0.05) the still stays up WITH its talking bob; (2) the 5 s
         abandonment waits while the clip is still loading (no error, a source, readyState < 4), re-checking every 0.5 s up to 30 s from
         the tap, and keeps the intro's stall net pushed back (its own timeupdate handler re-arms it); (3) the heroes' cheer clips start
         loading only after the presenter clip can play (or the intro ends), not beside it. */
      var v=o&&o.video?document.getElementById(pfx+'_introVid'):null;
      if(v){ var seqI=K.runSeq, t0=performance.now(), later0=K.later, img=document.getElementById(pfx+'_introImg'), ch=document.getElementById(pfx+'_introChar');
        K._m8IntroLoad=true; try{ v.preload='auto'; }catch(e){}
        var freed=false, free=function(){ if(freed) return; freed=true; K._m8IntroLoad=false; if(K._m8HeroQ){ K._m8HeroQ=false; if(K._m8PreHero) K._m8PreHero(); } };
        ['canplaythrough','playing','error'].forEach(function(ev){ v.addEventListener(ev,free,{once:true}); });
        setTimeout(free,30000);
        var loading=function(){ return !v.error&&v.networkState!==3&&v.readyState<4&&performance.now()-t0<30000; };
        K.later=function(fn,ms){ if(ms!==5000&&ms!==1800) return later0(fn,ms);   /* SITE-FIX-BC 10/20: Level C's Month-7 intro abandons at 1800 ms (B's at 5000): both wait while the clip loads */
          var chk=function(){ if(seqI!==K.runSeq) return; if(loading()){ try{ if(typeof v.ontimeupdate==='function'&&isFinite(v.duration)) v.ontimeupdate(); }catch(e){} later0(chk,500); } else fn(); };
          return later0(chk,ms); };
        var od=onDone; onDone=function(){ free(); if(od) return od.apply(this,arguments); };
        var r; try{ r=intro0.call(this,o,onDone); } finally { K.later=later0; }
        var cp0=v.oncanplay;
        if(typeof cp0==='function'){ var went=false;
          var go=function(){ if(went||seqI!==K.runSeq) return; went=true; cp0.call(v);
            if((v.currentTime||0)<=0.05){ if(img) img.style.opacity='1'; v.style.opacity='0'; if(ch) ch.classList.add('talking');
              var mv=function(){ if(seqI!==K.runSeq){ v.removeEventListener('timeupdate',mv); return; } if((v.currentTime||0)>0.05){ v.removeEventListener('timeupdate',mv); v.style.opacity='1'; if(img) img.style.opacity='0'; if(ch) ch.classList.remove('talking'); } };
              v.addEventListener('timeupdate',mv); } };
          v.oncanplay=function(){ if(v.readyState>=4||performance.now()-t0>=12000) go(); else { v.addEventListener('canplaythrough',go,{once:true}); later0(go,Math.max(0,12000-(performance.now()-t0))); } }; }
        return r; }
      return intro0.apply(this,arguments); };
    /* SITE-M8-FIX 10/19: the heroes' cheer clips wait for a loading presenter clip (see K.intro above) */
    var preH0=K.preloadHeroes;
    if(typeof preH0==='function'){ K._m8PreHero=function(){ return preH0.apply(K,arguments); };
      K.preloadHeroes=function(){ setTimeout(function(){ if(K._m8IntroLoad){ K._m8HeroQ=true; return; } K._m8PreHero(); },0); }; }
    K.firstIntro=function(key){ return first('intro',pfx,key); };
    /* R1: the read-aloud screen tells the My-voice layer (below) when it plays a line's own recording ("Listen") */
    if(pfx==='r8'&&typeof K.play==='function'){ var play0=K.play; K.play=function(name){ var n=play0.apply(this,arguments);
      try{ document.dispatchEvent(new CustomEvent('m8:r8play',{detail:{name:name,node:n}})); }catch(e){} return n; }; }
    var stop0=K.stopAll;
    if(typeof stop0==='function') K.stopAll=function(){ var b=document.getElementById(pfx+'_listenBtn'); if(b) b.classList.remove('on','playing'); return stop0.apply(this,arguments); };
    /* G8: the celebration's place and colour */
    /* SITE-FIX-BC 10/4: K.celebStyle(null) / no call = the DEFAULT = top centre in the free band (see celTop); {red:true} = all red
       (top centre too); {top:false} = the old middle box. The style persists until set again. */
    K._cel=null; K.celebStyle=function(o){ K._cel=o||null; };
    /* SITE-FIX2-BC 10/5 KIT CHANGE 6 (QA2-V6 V6-12; William 10/5 03:09 "no voiceover files that are cut off"): the Month-7 celebrate()
       arms its last-resort finish at a flat 9000 ms from play() whenever the clip's duration is not known yet (always, at play()) - on a
       slow network a celebration voice whose download + length passes 9 s was stopped mid-word (A w3_sortA0_c cut at 1.87 of 5.17 s).
       Every level's celebrate() now runs that backstop from the voice's END: sized to what is LEFT of the clip, re-armed as it loads
       and plays, and only when the duration never becomes known a 20 s cap; a clip that fails to load releases at once. The 'ended'
       path (finish 1400 ms after the voice ends) is unchanged. Level C's fixCelebrate (10/4) becomes a no-op (the kit does it). */
    var cel0=K.celebrate;
    if(typeof cel0==='function'&&!K._sbcCel){ K._sbcCel=true; K.celebrate=function(){ var later0=K.later, calls=[];
        K.later=function(fn,ms){ var id=later0(fn,ms); calls.push({fn:fn,ms:ms,id:id}); return id; };
        var r; try{ r=cel0.apply(this,arguments); } finally { K.later=later0; }
        var n=K.sayNode, seq=K.runSeq, last=calls[calls.length-1];
        /* with a voice, the LAST timer celebrate() armed is its backstop (9000 ms, or the duration read at play()) - replace it */
        if(n&&last&&last.ms!==550){ clearTimeout(last.id); var back=last.fn, g=null, done=false;
          var arm=function(){ if(done||seq!==K.runSeq) return; if(g!=null) clearTimeout(g); var d=n.duration, t=n.currentTime||0;
            g=later0(function(){ if(seq===K.runSeq&&!done){ done=true; back(); } }, (typeof d==='number'&&isFinite(d)&&d>0.5&&!(n.readyState<3&&!n.ended))?(Math.max(0,d-t)*1000+1900):20000); };
          ['loadedmetadata','durationchange','timeupdate','waiting','progress','stalled','playing','canplay'].forEach(function(ev){ n.addEventListener(ev,arm); });
          n.addEventListener('error',function(){ if(seq===K.runSeq&&!done){ done=true; if(g!=null) clearTimeout(g); later0(back,1400); } },{once:true}); arm(); }
        return r; }; }
    var show0=K.showSentence;
    if(typeof show0==='function') K.showSentence=function(){ var r=show0.apply(this,arguments); celApply(K,pfx); return r; };
    /* SITE-M8-FIX 10/19 (0.11): while a group gathers (M8KIT.gather) the celebration message and the heroes' cheer wait for it */
    K._m8Hold=false; K._m8Q=[];
    var show1=K.showSentence; K.showSentence=function(){ if(K._m8Hold){ var a=arguments, t=this; K._m8Q.push(function(){ show1.apply(t,a); }); return; } return show1.apply(this,arguments); };
    var hero1=K.playHeroes; if(typeof hero1==='function') K.playHeroes=function(){ if(K._m8Hold){ var a=arguments, t=this; K._m8Q.push(function(){ hero1.apply(t,a); }); return; } return hero1.apply(this,arguments); };
    var stop1=K.stopAll; if(typeof stop1==='function') K.stopAll=function(){ K._m8Hold=false; K._m8Q=[]; return stop1.apply(this,arguments); };
    var fit0=K.fitSentence;
    if(typeof fit0==='function') K.fitSentence=function(){ var r=fit0.apply(this,arguments); var el=document.getElementById(pfx+'_sentence'); if(el&&el.classList.contains('on')&&el.classList.contains('m8CelTop')) celApply(K,pfx); return r; };
    (function(){ var el=document.getElementById(pfx+'_sentence'); if(!el||!window.MutationObserver) return; var was=el.classList.contains('on');   /* the box hides: its band styles and the dimming go */
      new MutationObserver(function(){ var on=el.classList.contains('on'); if(was&&!on){ celClear(el); el.removeAttribute('data-m8cel'); undim(); } was=on; }).observe(el,{attributes:true,attributeFilter:['class']}); })();
    window.addEventListener('resize',function(){ placeListen(pfx); var el=document.getElementById(pfx+'_sentence'); if(el&&el.classList.contains('on')) celApply(K,pfx); });
    /* SITE-FIX-BC 10/4 (QA2-V5 F01 / F07, G4 "only once per problem"): a screen that reads its question with its own sequence (B / C
       Thinking Math 1) asks the kit first: K.firstAsk(key) is true once per session per key (the PROBLEM's key), then false; and
       K.setListen(voice) shows the speaker button that replays that question on purpose. */
    K.firstAsk=function(key){ return first('q',pfx,key); };
    K.setListen=function(name){ K.lastAsk=name||null; var b=(pfx!=='r8')?listenBtn(K,pfx):null; if(b){ b.classList.toggle('on',!!name); placeListen(pfx); } };
    return K;
  }
  function wrap(f){ if(typeof f!=='function'||f._m8kit) return f; var g=function(pfx){ return patch(f.apply(this,arguments),pfx); }; g._m8kit=true; return g; }
  /* SITE-FIX-BC 10/4 (QA2-V5 F04/F05): a drag board fits itself, measured on the real screen - every drag card WHOLE inside the panel
     and the screen, no card and no drop zone on a hero. o = {pad, ts, tray, items (selector of the cards still to sort), keep (the
     story / zones / graph elements), compact (n -> applies compact step n, returns false when there is none)}. Steps: the compact
     steps (smaller story picture / rows) until it fits; a zone that reaches a hero is narrowed to the gap between the heroes; if the
     cards still do not all fit, the tray shows as many as fit (whole, off the heroes; the tray narrowed to the heroes' gap when that
     shows more) and the rest wait in a pile - the last card shown carries "+N"; each card sorted lets the next one in (refit). */
  /* SITE-SIZING-2 10/21: the '+N' pile badge sits where it never covers another picture - above its own card, else beside it (right, then left), else inside its top corner */
  function badgeFit(ts){ var b=ts&&ts.querySelector('.m8DeckN'); if(!b||!b.parentNode) return; var last=b.parentNode, bh=b.offsetHeight||20;
    var imgs=[].slice.call(ts.querySelectorAll('img')).filter(function(e){ return !last.contains(e)&&visEl(e); }), hs=heroBoxes(ts.closest('.pad')||ts.parentNode), ch=last.offsetHeight||40;
    function hit(){ var q=rr(b); return imgs.some(function(e){ var r=rr(e); return Math.min(q.r,r.r)-Math.max(q.l,r.l)>1&&Math.min(q.b,r.b)-Math.max(q.t,r.t)>1; })||hs.some(function(h){ return Math.min(q.r,h.r)-Math.max(q.l,h.l)>1&&Math.min(q.b,h.b)-Math.max(q.t,h.t)>1; }); }
    var c=[{left:'50%',right:'auto',top:(-(bh+2))+'px',transform:'translateX(-50%)'},{left:'calc(100% + 3px)',right:'auto',top:Math.round(ch/2-bh/2)+'px',transform:'none'},{right:'calc(100% + 3px)',left:'auto',top:Math.round(ch/2-bh/2)+'px',transform:'none'},{right:'2px',left:'auto',top:'2px',transform:'none'}];
    for(var i=0;i<c.length;i++){ for(var k in c[i]) b.style[k]=c[i][k]; if(!hit()) return; } }
  function fitTS(o){
    if(!o||!o.pad||!o.ts||!o.ts.isConnected) return null;
    var pad=o.pad, tray=o.tray, P=rr(pad), inner={l:P.l+(pad.clientLeft||0)+2, t:P.t+(pad.clientTop||0)+2}; inner.r=inner.l+pad.clientWidth-4; inner.b=inner.t+pad.clientHeight-4;
    var vw=window.innerWidth, vh=window.innerHeight; inner.r=Math.min(inner.r,vw-1); inner.b=Math.min(inner.b,vh-1); inner.l=Math.max(inner.l,1); inner.t=Math.max(inner.t,1);
    var items=function(){ return [].slice.call(o.ts.querySelectorAll(o.items)); };
    [].forEach.call(o.ts.querySelectorAll('.m8Deck'),function(e){ e.classList.remove('m8Deck'); }); [].forEach.call(o.ts.querySelectorAll('.m8DeckN'),function(e){ e.remove(); });
    if(tray) tray.style.removeProperty('max-width'); (o.keep||[]).forEach(function(k){ if(k){ k.style.removeProperty('max-width'); k.style.removeProperty('margin-left'); k.style.removeProperty('margin-right'); } });
    var heroes=heroBoxes(pad);
    function out(r){ return r.l<inner.l-0.5||r.t<inner.t-0.5||r.r>inner.r+0.5||r.b>inner.b+0.5; }
    function onHero(r){ return heroes.some(function(h){ return Math.min(r.r,h.r)-Math.max(r.l,h.l)>2&&Math.min(r.b,h.b)-Math.max(r.t,h.t)>2; }); }
    function bad(e){ var r=rr(e); return r.w>0&&(out(r)||onHero(r)); }
    function keepOk(){ return (o.keep||[]).every(function(k){ return !k||!visEl(k)||!bad(k); }); }
    function itemsOk(){ return items().filter(function(e){ return !e.classList.contains('m8Deck'); }).every(function(e){ return !bad(e); }); }
    var lvl=0; if(o.compact) o.compact(0);
    while(!(keepOk()&&itemsOk())&&o.compact&&o.compact(lvl+1)!==false) lvl++;
    /* a zone / graph on a hero: narrow it to the gap between the heroes at its height */
    (o.keep||[]).forEach(function(k){ if(!k||!visEl(k)) return; var r=rr(k); if(!onHero(r)) return; var x0=inner.l, x1=inner.r;
      heroes.forEach(function(h){ if(h.b>r.t&&h.t<r.b){ if((h.l+h.r)/2<(inner.l+inner.r)/2) x0=Math.max(x0,h.r+4); else x1=Math.min(x1,h.l-4); } });
      var cx=(inner.l+inner.r)/2, half=Math.min(cx-x0,x1-cx); k.style.setProperty('max-width',Math.max(80,Math.floor(2*half))+'px'); k.style.setProperty('margin-left','auto'); k.style.setProperty('margin-right','auto'); });
    var all=items(), shown=all.length;
    function deckTo(n){ all.forEach(function(e,i){ e.classList.toggle('m8Deck',i>=n); }); }
    function capacity(){ var n=all.length; deckTo(n); while(n>1&&!(itemsOk()&&keepOk())){ n--; deckTo(n); } return n; }
    if(!(itemsOk()&&keepOk())&&tray){
      /* SITE-FIX-BC 10/20 (FC22, R04): the cards that stay in sight are one of EACH kind first, then the rest - a deck never hides a whole kind */
      (function(){ var seen={}, first=[], rest=[]; all.forEach(function(e){ var k=e.dataset&&e.dataset.k; if(k!=null&&!seen[k]){ seen[k]=1; first.push(e); } else rest.push(e); });
        if(first.length>1&&first.length<all.length){ var ord=first.concat(rest), par=ord[0].parentNode; if(ord.every(function(e){ return e.parentNode===par; })){ var same=ord.every(function(e,i){ return e===all[i]; }), lifted=ord.some(function(e){ return e.classList&&e.classList.contains('sbcLift'); }); /* SITE-FIX-BC-R4 10/20: never re-append a card (a node move kills the finger's drag): only when the order really changes and no card is lifted */ if(!same&&!lifted){ ord.forEach(function(e){ par.appendChild(e); }); all=ord; } else if(same) all=ord; } } })();
      var kset={}; all.forEach(function(e){ if(e.dataset&&e.dataset.k!=null) kset[e.dataset.k]=1; }); var nKinds=Object.keys(kset).length;
      var nFull=capacity(), nGap=0, gapW=0;
      /* SITE-FIX-BC 10/20: when the heroes' whole picture boxes leave room for fewer cards than there are kinds (844 x 390), fall back to their drawn bodies so every kind stays in sight (FC22 before B04) */
      if(nKinds>1&&nFull<nKinds){ var hf=heroes; heroes=[].slice.call(pad.querySelectorAll('.hero,[id$=_heroLImg],[id$=_heroRImg]')).filter(function(h){ return h.tagName==='IMG'&&visEl(h); }).map(opaqueBox).filter(Boolean); var n2=capacity(); if(n2>nFull) nFull=n2; else { heroes=hf; deckTo(nFull); } }
      var tr=rr(tray), x0=inner.l, x1=inner.r; heroes.forEach(function(h){ if(h.b>tr.t){ if((h.l+h.r)/2<(inner.l+inner.r)/2) x0=Math.max(x0,h.r+3); else x1=Math.min(x1,h.l-3); } });
      var cx=(tr.l+tr.r)/2; gapW=Math.floor(2*Math.min(cx-x0,x1-cx));
      if(gapW>60&&gapW<tr.w-8){ tray.style.setProperty('max-width',gapW+'px'); tray.style.setProperty('margin-left','auto'); tray.style.setProperty('margin-right','auto'); nGap=capacity();
        if(nGap<=nFull){ tray.style.removeProperty('max-width'); tray.style.removeProperty('margin-left'); tray.style.removeProperty('margin-right'); deckTo(nFull); shown=nFull; } else shown=nGap; }
      else { deckTo(nFull); shown=nFull; }
      if(shown<all.length){ var last=all[shown-1]; if(last){ var b=document.createElement('span'); b.className='m8DeckN'; b.textContent='+'+(all.length-shown); b.setAttribute('aria-label',(all.length-shown)+' more to sort'); last.appendChild(b);
        /* SITE-FIX-BC-R5 10/20 (B06 '+N' over a picture): the badge sits OFF the picture - beside the last card, else above it - when a free spot inside the board exists that touches no other card, hero or kept element; else it stays on the corner as before */
        try{ var cs=getComputedStyle(last); if(cs.position==='static') last.style.position='relative';
          var cands=[{left:'calc(100% + 3px)',right:'auto',top:'50%',marginTop:(-Math.round(b.offsetHeight/2))+'px'},{left:'auto',right:'0px',top:(-(b.offsetHeight+2))+'px',marginTop:'0px'}], placed=false;
          for(var ci=0;ci<cands.length&&!placed;ci++){ var c=cands[ci]; b.style.setProperty('left',c.left,'important'); b.style.setProperty('right',c.right,'important'); b.style.setProperty('top',c.top,'important'); b.style.setProperty('margin-top',c.marginTop,'important');
            var br=rr(b), good=br.w>0&&!out(br)&&!onHero(br)&&!all.some(function(e){ if(e===b||e.classList.contains('m8Deck')) return false; var q=rr(e); return Math.min(br.r,q.r)-Math.max(br.l,q.l)>1&&Math.min(br.b,q.b)-Math.max(br.t,q.t)>1; })&&!(o.keep||[]).some(function(k){ if(!k||!visEl(k)||k.contains(last)||last.contains(k)) return false; var q=rr(k); return Math.min(br.r,q.r)-Math.max(br.l,q.l)>1&&Math.min(br.b,q.b)-Math.max(br.t,q.t)>1; }); if(good) placed=true; }
          if(!placed){ ['left','right','top','margin-top'].forEach(function(q){ b.style.removeProperty(q); }); } }catch(e){} } }
    }
    return {compact:lvl, shown:shown, total:all.length, ok:keepOk()&&itemsOk()};
  }
  /* KIT CHANGE 9 (SITEBC 10/6, LAW_DIGEST 25e 'counted pictures >= 32 px' - a floor is fixed, not listed): growFloor grows a board's
     COUNTED pictures toward the floor by a layout factor f (o.apply(f) sets the sizes; f = 1 = the board as designed). The largest f up
     to floor / smallest-picture is taken for which the board is no worse than at f = 1: nothing further outside the board box, no
     more overlap with the heroes' drawn bodies, no page scroll. Thin strokes (a line drawn 5 x 51 px) are not 'pictures' here.
     Result in window.M8_FLOOR[key] = {f, min0, min, need, fitted}. */
  function drawnBox(e){ var r=e.getBoundingClientRect(); if(e.tagName==='IMG'&&e.naturalWidth){ var s=Math.min(r.width/e.naturalWidth,r.height/e.naturalHeight); return {w:e.naturalWidth*s,h:e.naturalHeight*s}; } return {w:r.width,h:r.height}; }
  function overflow(pad,bd){ var B=rr(bd), vw=window.innerWidth, vh=window.innerHeight, heroes=heroBoxes(pad), out=0;
    out+=Math.max(0,document.documentElement.scrollWidth-vw)+Math.max(0,document.documentElement.scrollHeight-vh);
    [].forEach.call(bd.querySelectorAll('*'),function(e){ if(!visEl(e)) return; var r=rr(e);
      out+=Math.max(0,B.l-r.l)+Math.max(0,r.r-B.r)+Math.max(0,B.t-r.t)+Math.max(0,r.b-B.b);
      heroes.forEach(function(h){ var ox=Math.min(r.r,h.r)-Math.max(r.l,h.l), oy=Math.min(r.b,h.b)-Math.max(r.t,h.t); if(ox>4&&oy>4) out+=Math.min(ox,oy); }); });
    return out; }
  function growFloor(o){ var app=document.getElementById(o.pfx+'_app'); if(!app) return null; var pad=app.querySelector('.pad')||app, bd=app.querySelector('.board'); if(!bd||!visEl(bd)) return null;
    var floor=o.floor||32, max=o.max||3;
    function minShort(){ var m=Infinity; o.items().forEach(function(e){ if(!visEl(e)||(e.parentNode&&e.parentNode.nodeType===1&&!visEl(e.parentNode))) return; var d=drawnBox(e); if(d.w<2||d.h<2) return; if(Math.max(d.w,d.h)>4*Math.min(d.w,d.h)) return; m=Math.min(m,Math.min(d.w,d.h)); }); return m; }
    o.apply(1); var m0=minShort(), res={f:1,min0:m0,min:m0,need:1,fitted:true};
    if(m0<floor&&m0!==Infinity){ var base=overflow(pad,bd)+0.5, need=Math.min(max,floor/m0*1.03), ok=function(f){ o.apply(f); return overflow(pad,bd)<=base&&minShort()>0; };
      res.need=+need.toFixed(3);
      if(ok(need)) res.f=need; else { var lo=1, hi=need; for(var i=0;i<12;i++){ var mid=(lo+hi)/2; if(ok(mid)) lo=mid; else hi=mid; } res.f=lo; o.apply(lo); }
      res.f=+res.f.toFixed(3); res.min=minShort(); res.fitted=res.min>=floor-0.5; }
    window.M8_FLOOR=window.M8_FLOOR||{}; window.M8_FLOOR[o.key||o.pfx]={f:res.f,min0:Math.round(res.min0*10)/10,min:Math.round(res.min*10)/10,need:res.need,fitted:res.fitted};
    return res; }
  (function(){ if(document.getElementById('m8FitStyle')) return; var s=document.createElement('style'); s.id='m8FitStyle';
    s.textContent='.m8Deck{display:none!important;}.m8DeckN{position:absolute;right:-4px;top:-6px;min-width:20px;height:20px;padding:0 4px;border-radius:10px;background:#e2762a;color:#fff;'
      +'font:600 12px/20px "Baloo",sans-serif;text-align:center;box-shadow:0 1px 0 rgba(0,0,0,.2);pointer-events:none;z-index:2;}';
    (document.head||document.documentElement).appendChild(s); })();
  /* SITE-M8-FIX 10/19 (William 10/18 14:5x, memo 0.11): THE GROUP GATHER - replaces every drawn group outline (G9 rings / hulls) */
  function gather(K,o,celebrate){
    var f=o&&o.field, T=((o&&o.targets)||[]).filter(function(e){ return e&&e.isConnected&&e.getBoundingClientRect().width>0; });
    if(!f||!T.length){ if(celebrate) celebrate(); return null; }
    if(!document.getElementById('m8GatherCss')){ var s=document.createElement('style'); s.id='m8GatherCss';
      s.textContent='.m8GVeil{position:absolute;inset:0;z-index:15;border-radius:inherit;background:rgba(255,255,255,.62);opacity:0;transition:opacity .45s ease;pointer-events:none;}'
        +'.m8GVeil.on{opacity:1;}'
        +'.m8GT{z-index:20!important;transition:translate .62s cubic-bezier(.2,.75,.25,1),scale .62s cubic-bezier(.2,.75,.25,1),filter .62s!important;transform-origin:50% 50%!important;will-change:translate,scale;filter:drop-shadow(0 6px 10px rgba(0,0,0,.18));}'
        +'.m8GT .m8RingSvg,.m8GT .ring,.m8GT svg.m8Ring{opacity:0!important;transition:opacity .25s;}'
        +'.m8GT.dim{opacity:1!important;}.m8GT.m8GNo{translate:none!important;scale:none!important;transition:none!important;}';
      (document.head||document.documentElement).appendChild(s); }
    var seq=K.runSeq; K._m8Hold=true; K._m8Q=[]; window.__m8SettleT=performance.now();   /* SITE-FIX-4 G15: the settle mark the probe's clock reads */
    if(getComputedStyle(f).position==='static') f.style.position='relative';
    var veil=document.createElement('div'); veil.className='m8GVeil'; f.appendChild(veil);
    var gid=(gather.n=(gather.n||0)+1), pos=document.createElement('style'); pos.id='m8GatherPos'+gid; (document.head||document.documentElement).appendChild(pos);
    T.forEach(function(e,i){ if(getComputedStyle(e).position==='static'){ e.style.position='relative'; e._m8GPos=1; } e.setAttribute('data-m8g',gid+'_'+i); e.classList.add('m8GT'); });
    function lay(){ if(!f.isConnected) return; var fr=f.getBoundingClientRect(); if(!fr.width||!fr.height) return;
      /* the move is the individual translate / scale properties: a level's own fitter may rewrite style.transform (Level A's floor) - these compose with it */
      var za=(f.offsetWidth?fr.width/f.offsetWidth:1)||1;
      /* the places live in a style sheet keyed by a data attribute: a level's fitter may rewrite an item's style.cssText (Level A) */
      pos.textContent=''; T.forEach(function(e){ e.classList.add('m8GNo'); }); void f.offsetWidth;
      var R=T.map(function(e){ return {e:e, r:e.getBoundingClientRect(), z:za}; }); T.forEach(function(e){ e.classList.remove('m8GNo'); }); void f.offsetWidth;
      R.sort(function(a,b){ return (a.r.left+a.r.width/2)-(b.r.left+b.r.width/2); });
      var gap=Math.max(8,Math.min(24,fr.width*0.025)), sw=0, mh=0; R.forEach(function(q){ sw+=q.r.width; mh=Math.max(mh,q.r.height); });
      /* the row may reach past a narrow board into the free stage, never onto a hero */
      var cy=fr.top+fr.height*0.6, cx0=fr.left+fr.width/2, pad=f.closest('.pad')||f.parentNode||f, P=pad.getBoundingClientRect(), x0=P.left+6, x1=P.right-6;
      heroBoxes(pad).forEach(function(h){ if(h.b>cy-mh&&h.t<cy+mh){ if((h.l+h.r)/2<cx0) x0=Math.max(x0,h.r+6); else x1=Math.min(x1,h.l-6); } });
      var Wr=Math.max(fr.width*0.92,2*Math.min(cx0-x0,x1-cx0)*0.96);
      var s=Math.min(1.8,(Wr-gap*(R.length-1))/sw,(fr.height*0.62)/mh); s=Math.max(0.55,s);
      var tot=sw*s+gap*(R.length-1), x=cx0-tot/2;
      var css='';
      R.forEach(function(q){ var cx=x+q.r.width*s/2; x+=q.r.width*s+gap;
        var dx=(cx-(q.r.left+q.r.width/2))/q.z, dy=(cy-(q.r.top+q.r.height/2))/q.z;
        css+='[data-m8g="'+q.e.getAttribute('data-m8g')+'"]{translate:'+dx.toFixed(1)+'px '+dy.toFixed(1)+'px!important;scale:'+s.toFixed(3)+'!important;}'; });
      pos.textContent=css; }
    requestAnimationFrame(function(){ if(seq!==K.runSeq) return; veil.classList.add('on'); lay(); });
    var onRs=function(){ if(seq===K.runSeq) lay(); }; window.addEventListener('resize',onRs);
    var undo=function(){ window.removeEventListener('resize',onRs); if(veil.parentNode) veil.remove(); T.forEach(function(e){ e.classList.remove('m8GT'); e.removeAttribute('data-m8g'); if(pos.parentNode) pos.remove(); if(e._m8GPos){ e.style.removeProperty('position'); delete e._m8GPos; } }); };
    if(window.MutationObserver){ var mo=new MutationObserver(function(){ if(T.some(function(e){ return !f.contains(e); })||seq!==K.runSeq){ mo.disconnect(); undo(); } }); mo.observe(f,{childList:true}); }
    setTimeout(function(){ if(seq===K.runSeq&&celebrate) celebrate(); },100);
    setTimeout(function(){ var q=K._m8Q||[]; K._m8Hold=false; K._m8Q=[]; if(seq!==K.runSeq) return; q.forEach(function(fn){ try{ fn(); }catch(e){} }); },620);   /* SITE-TIMING-2 10/21: the card + cheer at the gather's end (0.62 s), was 700 - the card now lands inside 600..800 ms */
    return {undo:undo}; }
  /* SITE-FIX-BC 10/20 (B04, the calibrated measure = the heroes' picture boxes): a row of keys / buttons never reaches a hero's box - it narrows (and wraps) to the gap between the heroes at its height */
  function padClear(){ try{ var gm=document.querySelector('.game.on'); if(!gm) return; var heroes=[].slice.call(gm.querySelectorAll('img[id*=hero]')).filter(visEl).map(rr); if(!heroes.length) return;
    var boxes=[]; [].forEach.call(gm.querySelectorAll('.m8Num,.r8Btns'),function(e){ var c=e.classList.contains('r8Btns')?e:e.parentElement; if(c&&boxes.indexOf(c)<0) boxes.push(c); });
    boxes.forEach(function(c){ if(!visEl(c)) return; c.style.removeProperty('max-width'); var r=rr(c), cx=r.l+r.w/2, x0=-1e9, x1=1e9, hit=false;
      heroes.forEach(function(h){ if(Math.min(r.b,h.b)-Math.max(r.t,h.t)>1){ if((h.l+h.r)/2<cx){ x0=Math.max(x0,h.r+4); if(h.r>r.l) hit=true; } else { x1=Math.min(x1,h.l-4); if(h.l<r.r) hit=true; } } });
      if(!hit) return; var W=Math.floor(2*Math.min(cx-x0,x1-cx)); if(W>40&&W<r.w-0.5){ c.style.setProperty('max-width',W+'px'); c.style.setProperty('margin-left','auto'); c.style.setProperty('margin-right','auto'); } }); }catch(e){} }
  setInterval(padClear,600); window.addEventListener('resize',function(){ setTimeout(padClear,60); });
  /* SITE-A-SHUFFLE 10/21 (William 10/21 01:4x: the chosen things gather at the centre, so the candidates need no grouping by colour or type - "mix these things up so that kids would have a fun time figuring it out"):
     THE MIX - one seed per page load (a reload = a new order), a fresh draw for every board that opens. mix.list(arr) = a shuffled copy; mix.slots(items,o) = the same things dealt over the
     board's own places (centre to centre, a thing only takes a place that holds it: its box <= 1.15 x the place's box; the biggest things first) - spacing, sizes and containers unchanged.
     items: [{x,y,w,h}] in percent (or sz + ar); o.wOf/o.hOf optional. Returns [{x,y}] per item (original index). No sort by colour, type or answer, no grouping, no boundary. */
  var mixSeed=(Math.random()*4294967296)>>>0, mixN=0;
  function mixRng(){ var a=(mixSeed+Math.imul(++mixN,0x9E3779B9))>>>0; return function(){ a=(a+0x6D2B79F5)>>>0; var t=a; t=Math.imul(t^(t>>>15),t|1); t^=t+Math.imul(t^(t>>>7),t|61); return ((t^(t>>>14))>>>0)/4294967296; }; }
  function mixList(arr){ var a=arr.slice(), r=mixRng(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(r()*(i+1)), t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
  function mixSlots(items,o){ o=o||{}; var n=items.length, r=mixRng();
    var W=items.map(function(it){ return o.wOf?o.wOf(it):(it.w!=null?it.w:(it.sz||10)); }), H=items.map(function(it){ return o.hOf?o.hOf(it):(it.h!=null?it.h:null); });
    var order=items.map(function(_,i){ return i; }).sort(function(a,b){ return (W[b]*(H[b]||W[b]))-(W[a]*(H[a]||W[a]))+(r()-0.5)*1e-6; });
    var free=items.map(function(_,i){ return i; }), out=new Array(n), TOL=o.tol||1.15;   /* SITE-FIX-3 10/21: o.tol widens the size match for boards whose kinds all differ in size (A Concept Math ball boards) */
    order.forEach(function(i){ var ok=free.filter(function(j){ return W[i]<=W[j]*TOL&&(H[i]==null||H[j]==null||H[i]<=H[j]*TOL); });
      if(!ok.length){ var bj=free[0]; free.forEach(function(j){ if(W[j]*(H[j]||1)>W[bj]*(H[bj]||1)) bj=j; }); ok=[bj]; }
      var j=ok[Math.floor(r()*ok.length)]; free.splice(free.indexOf(j),1);
      var x=items[j].x+(W[j]-W[i])/2, y=items[j].y+((H[i]!=null&&H[j]!=null)?(H[j]-H[i])/2:0);
      x=Math.max(0,Math.min(100-W[i],x)); if(H[i]!=null) y=Math.max(0,Math.min(100-H[i],y));
      out[i]={x:+x.toFixed(2),y:+y.toFixed(2)}; });
    return out; }
  return { wrap:wrap, patch:patch, kit:function(p){ return KITS[p]||null; }, resetIntros:function(){ seen={}; save(); }, seen:function(){ return Object.keys(seen); },
    fitTS:fitTS, badgeFit:badgeFit, heroBoxes:function(pad){ return heroBoxes(pad); }, growFloor:growFloor, gather:gather, mix:{list:mixList,slots:mixSlots} };
})();
if(typeof makeTMKit==='function') makeTMKit=M8KIT.wrap(makeTMKit);
if(typeof makeBKit==='function') makeBKit=M8KIT.wrap(makeBKit);
if(typeof makeCKit==='function') makeCKit=M8KIT.wrap(makeCKit);
/* ================= SITE-HUB 2026-10-04 R1 - "MY VOICE" on the literature READ ALOUD (all three levels; William 10/3 23:5x "yes i want
   it": "children can listen to their own recordings ... in comparison to the original tape to see what they got right and/or wrong" and
   "add some feature for showing which words are being read when they hear their own recordings").
   The read8 game is not changed: this layer sits beside it on the same screen (#r8_mic / #r8_hear / #r8_text).
   - Read (the microphone) pressed: the page also RECORDS the voice (getUserMedia + MediaRecorder; on Android 250 ms later, when the recogniser already has the microphone) until the listening ends (+350 ms tail). While it records, the moment each word
     of the line turns green (the game's own interim-result painting) is noted; played back, a word lights LAG s earlier than it turned
     green (the recogniser reports a word ~0.7 s after it is said).
   - after the try a "My voice" button (purple) plays the child's take and lights the words one by one at those times; words never
     heard stay grey with a dotted red underline - what was missed. "Listen" (the original line) lights its words the same way, spread
     evenly over the clip (the original has no word timings).
   - the recording lives only in memory: a Blob URL revoked on the next line, on the next try and when the screen closes. Nothing is
     uploaded or stored. No MediaRecorder / no getUserMedia = no button. If the microphone cannot be shared (some phones), the recorder
     simply does not start and the Read flow is exactly today's. ================= */
(function(){
  var LAG=0.7;
  function init(){
    var mic=document.getElementById('r8_mic'), hear=document.getElementById('r8_hear'), text=document.getElementById('r8_text');
    if(!mic||!hear||!text||document.getElementById('r8_myvoice')) return;
    var MR=window.MediaRecorder, md=navigator.mediaDevices; if(!MR||!md||!md.getUserMedia) return;
    var st=document.createElement('style'); st.id='m8MyVoiceStyle';
    st.textContent='.r8Btn.myv{background:#8a5cd6;box-shadow:0 0.9cqh 0 #6b43ad;} .r8Btn.myv.playing{background:#6b43ad;}'
      +'.r8Text.m8Play span{color:#bdb5a8!important;transition:color .12s;} .r8Text.m8Play span.m8Lit{color:#2e9a62!important;}'
      +'.r8Text.m8Play span.m8Now{color:#1d6b42!important;background:#ffe27a;border-radius:.25em;box-shadow:0 0 0 .12em #ffe27a;}'
      +'.r8Text.m8Play span.m8Miss{color:#9e968a!important;text-decoration:underline dotted #e0424f;text-decoration-thickness:.12em;text-underline-offset:.18em;}';
    (document.head||document.documentElement).appendChild(st);
    var mv=document.createElement('button'); mv.type='button'; mv.className='r8Btn myv'; mv.id='r8_myvoice'; mv.hidden=true;
    mv.setAttribute('aria-label','My voice: hear your own reading');
    mv.innerHTML='<svg viewBox="0 0 24 24"><circle cx="12" cy="7.5" r="3.5"/><path d="M5 20c.8-4 3.6-6 7-6s6.2 2 7 6"/></svg><span>My voice</span>';
    hear.parentNode.insertBefore(mv,hear.nextSibling);
    var rec=null, stream=null, chunks=[], t0=0, abs=[], url='', recording=false, player=null, raf=0, wantStop=0, warmT=0, wall=0, dur=0;
    /* Android (Chrome) may not let the recogniser and a recorder share the microphone: there the recorder asks 250 ms AFTER the recogniser
       and lets the microphone go after every take. Elsewhere it asks at once and keeps the microphone open 30 s after a take, so a
       second try records from its first word (the browser shows its 'microphone in use' sign meanwhile); closing the screen lets it go. */
    var ANDROID=/Android/i.test(navigator.userAgent||'');
    function spans(){ return [].slice.call(text.children); }
    function stopPlay(){ cancelAnimationFrame(raf); raf=0; if(player&&player.mine){ try{ player.pause(); }catch(e){} } player=null; mv.classList.remove('playing');
      text.classList.remove('m8Play'); spans().forEach(function(s){ s.classList.remove('m8Lit','m8Now','m8Miss'); }); }
    function hardRelease(){ clearTimeout(warmT); if(stream){ try{ stream.getTracks().forEach(function(t){ t.stop(); }); }catch(e){} stream=null; } }
    function release(){ if(ANDROID) return hardRelease(); clearTimeout(warmT); warmT=setTimeout(hardRelease,30000); }
    function live(){ return !!(stream&&stream.getAudioTracks().some(function(t){ return t.readyState==='live'; })); }
    function reset(){ stopPlay(); if(rec&&rec.state==='recording'){ try{ rec.onstop=null; rec.stop(); }catch(e){} } rec=null; recording=false;
      if(url){ try{ URL.revokeObjectURL(url); }catch(e){} url=''; } mv.hidden=true; abs=[]; }
    /* the words light along a clip: times[i] in s (null = never heard) */
    function light(node,times){
      var ss=spans(); text.classList.add('m8Play'); ss.forEach(function(s,i){ s.classList.toggle('m8Miss',times[i]==null); });
      var tick=function(){ if(player!==node) return; var t=node.currentTime||0, cur=-1;
        ss.forEach(function(s,i){ var on=times[i]!=null&&(t>=times[i]||node.ended); s.classList.toggle('m8Lit',on); if(on) cur=i; });   /* at the end every heard word is lit */
        ss.forEach(function(s,i){ s.classList.toggle('m8Now',i===cur&&!node.ended); });
        if(!node.ended&&!node.paused) raf=requestAnimationFrame(tick); else if(node.ended) setTimeout(function(){ if(player===node) stopPlay(); },1500); };
      node.addEventListener('playing',function(){ cancelAnimationFrame(raf); raf=requestAnimationFrame(tick); });
      node.addEventListener('ended',function(){ tick(); });
      raf=requestAnimationFrame(tick); }
    /* the line's own recording ("Listen"): words spread evenly over the clip */
    document.addEventListener('m8:r8play',function(e){ var d=e.detail||{}; if(!d.node||!/_read_/.test(String(d.name))) return;
      stopPlay(); var node=d.node; player=node; var n=spans().length;
      var go=function(){ var D=node.duration; if(!(isFinite(D)&&D>0)) D=Math.max(1.5,n*0.45); var lead=Math.min(.3,D*.08), span=Math.max(.3,D-lead-.25), times=[];
        for(var i=0;i<n;i++) times.push(lead+span*i/Math.max(1,n)); light(node,times); };
      if(isFinite(node.duration)&&node.duration>0) go(); else node.addEventListener('loadedmetadata',go,{once:true}); });
    /* the child's own take */
    mv.addEventListener('click',function(e){ e.stopPropagation(); if(!url||mic.classList.contains('on')) return;
      stopPlay(); var a=new Audio(url); a.mine=true; player=a; mv.classList.add('playing');
      var lost=(dur>0&&wall>dur)?wall-dur:0;   /* what the recorder lost at its start */
      var times=spans().map(function(s,i){ return abs[i]==null?null:Math.max(0,(abs[i]-t0)/1000-LAG-lost); });
      for(var i=1;i<times.length;i++) if(times[i]!=null){ for(var j=i-1;j>=0;j--) if(times[j]!=null){ if(times[i]<times[j]+.12) times[i]=times[j]+.12; break; } }
      light(a,times); a.addEventListener('ended',function(){ mv.classList.remove('playing'); });
      a.play().catch(function(){ stopPlay(); }); });
    /* Read pressed: record beside the recogniser */
    mic.addEventListener('click',function(){ setTimeout(function(){
      if(!mic.classList.contains('on')||recording) return; reset(); recording=true; abs=[]; t0=performance.now(); clearTimeout(warmT);
      (live()?Promise.resolve(stream):md.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}})).then(function(s){
        stream=s;
        if(!recording||!mic.classList.contains('on')){ release(); recording=false; return; }
        chunks=[];
        try{ rec=new MR(s); }catch(err){ release(); recording=false; return; }
        rec.ondataavailable=function(ev){ if(ev.data&&ev.data.size) chunks.push(ev.data); };
        rec.onstop=function(){ release(); recording=false; wall=(performance.now()-t0)/1000; dur=0; var b=new Blob(chunks,{type:(rec&&rec.mimeType)||'audio/webm'}); rec=null;
          /* the take's real length (a recorder loses a little at its start; Chrome's webm carries no duration): decoded once, in memory */
          try{ var AC=window.AudioContext||window.webkitAudioContext; if(AC&&b.arrayBuffer){ var ac=new AC(); b.arrayBuffer().then(function(buf){ return ac.decodeAudioData(buf); }).then(function(ab){ dur=ab.duration; }).catch(function(){}).then(function(){ try{ ac.close(); }catch(e){} }); } }catch(e){}
          if(b.size>100&&chunks.length){ if(url){ try{ URL.revokeObjectURL(url); }catch(e){} } url=URL.createObjectURL(b); mv.hidden=false; } };
        rec.onerror=function(){ release(); recording=false; rec=null; };
        t0=performance.now(); rec.start(250);
        if(!mic.classList.contains('on')) stopSoon();
      }).catch(function(){ recording=false; });
    },ANDROID?250:0); });
    function stopSoon(){ clearTimeout(wantStop); wantStop=setTimeout(function(){ if(rec&&rec.state==='recording'){ try{ rec.stop(); }catch(e){} } },350); }
    /* the game paints the heard words green (class 'ok') while it listens: note the first moment of each. ONE observer watches the
       words AND the Read button, so the records come in their true order: a word that turns green before the button stops listening was
       heard; the words the game paints green AFTER it (a line passed with a little word missed) were not heard and stay marked. */
    var accepting=false;
    var wordObs=new MutationObserver(function(ms){
      var now=performance.now(), ss=null;
      for(var k=0;k<ms.length;k++){ var m=ms[k];
        if(m.type==='childList'&&m.target===text){ reset(); accepting=false; return; }   /* a new line */
        if(m.target===mic){ var nv=mic.className; for(var q=k+1;q<ms.length;q++) if(ms[q].target===mic){ nv=ms[q].oldValue||''; break; }   /* the class right after this change */
          var ON=/(^|\s)on(\s|$)/, was=ON.test(m.oldValue||''), isOn=ON.test(nv);
          if(!was&&isOn) accepting=true; else if(was&&!isOn){ accepting=false; if(recording) stopSoon(); } continue; }
        if(accepting&&recording&&m.type==='attributes'&&m.target.parentNode===text&&!/(^|\s)ok(\s|$)/.test(m.oldValue||'')&&m.target.classList.contains('ok')){
          ss=ss||spans(); var i=ss.indexOf(m.target); if(i>=0&&abs[i]==null) abs[i]=now; } }
      if(!mic.classList.contains('on')){ accepting=false; if(recording) stopSoon(); }
    }); wordObs.observe(text,{childList:true,subtree:true,attributes:true,attributeFilter:['class'],attributeOldValue:true});
    wordObs.observe(mic,{attributes:true,attributeFilter:['class'],attributeOldValue:true});
    hear.addEventListener('click',function(){ if(player&&player.mine) stopPlay(); },true);
    /* the screen closes: nothing kept */
    var scr=document.getElementById('screen-read8');
    if(scr) new MutationObserver(function(){ if(!scr.classList.contains('on')){ reset(); hardRelease(); } }).observe(scr,{attributes:true,attributeFilter:['class']});
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
})();
/* ================= end SITE-HUB shared kit layer ================= */

/* ================= MONTH 8 - LEVEL C-8 "Category" (FT-1, 2026-09-29/30) =================
   Source: GP ELS - Literacy Math - Level C-8 - Category copy.pdf (the book William named). William 9/29: "follow the exact ideas
   in the books" -> TWO ideas only, the book's own:
     TABLES AND GRAPHS  "Count ... and complete the table."  "Use the table to make a graph."  "Which has the most? Which has the least?"
     EQUAL GROUPS       "Count the groups. Then add them together."  "__ plus __ is the same as __ times __."
   Data = window.M8C_DATA (built from the book's pages: every field, count and row as printed).
   Law: celebration = PRAISE (a property of the fact) + the restatement + the book's sentence; the round advances only on the Next
   arrow; every deferred callback is guarded by K.runSeq; the question is always heard (K.ask) before a tap counts. */
window.M8C=(function(){
const D=window.M8C_DATA, W=D.weeks, MEDIA=D.media||{};
const PRAISE=['Great job!','Excellent!','Amazing!','Wonderful!'];
const NUMW=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty',
  'twenty-one','twenty-two','twenty-three','twenty-four','twenty-five','twenty-six','twenty-seven','twenty-eight','twenty-nine','thirty','thirty-one','thirty-two','thirty-three','thirty-four','thirty-five','thirty-six','thirty-seven','thirty-eight','thirty-nine','forty'];
const SHAPE={ square:'<svg class="m8Shp" viewBox="0 0 40 40" aria-hidden="true"><rect x="5" y="5" width="30" height="30" rx="1.5" fill="#c4212e" stroke="#9c1622" stroke-width="1.6"/></svg>',
  circle:'<svg class="m8Shp" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="16" fill="#1f76bd" stroke="#155a94" stroke-width="1.6"/></svg>',
  triangle:'<svg class="m8Shp" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 4 L37 35 H3 Z" fill="#f59a23" stroke="#c9770f" stroke-width="1.6" stroke-linejoin="round"/></svg>',
  star:'<svg class="m8Shp" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 3 l4.9 11.2 12.1 1.1 -9.2 8 2.8 11.9 L20 28.9 9.4 35.2 l2.8 -11.9 -9.2 -8 12.1 -1.1 Z" fill="#3aa64c" stroke="#2a8339" stroke-width="1.6" stroke-linejoin="round"/></svg>' };
const LBLCOL={ square:'#d0202e', circle:'#1f76bd', triangle:'#f08a0c', star:'#2a9540' };
function wn(){ const n=(window.Hub&&Hub.week)||1; return W[n]?n:1; }
function wk(){ return W[wn()]; }
function dir(){ return 'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c9w'+wn()+'/'; }
function ico(k){ return SHAPE[k] || ('<img class="m8Ico" src="'+dir()+k+'.png?v='+D.v+'" alt="">'); }
function plain(h){ return String(h).replace(/<[^>]+>/g,''); }
function page(id){ return wk().pages.find(p=>p.id===id); }
function listOf(a){ return a.length<2 ? a.join('') : a.slice(0,-1).join(', ')+' and '+a[a.length-1]; }
function shakeEl(el){ el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); setTimeout(()=>el.classList.remove('shake'),450); }
/* SITE-FIX2-BC 10/5: run fn once the voice node has ENDED (or failed); no node / already ended = after ms. The backstop is sized to what is
   LEFT of the clip and re-armed as it loads and plays (never a flat timer from play(), which cuts a clip on a slow network); guarded by runSeq */
const POSBAG={};
function nextPos(set,ok){ const b=POSBAG[set]||(POSBAG[set]={bag:[],last:[]}); const L=b.last, three=q=>L.length>=2&&L[L.length-1]===q&&L[L.length-2]===q;
  if(!b.bag.length){ b.bag=[0,1,2]; for(let i=2;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); const x=b.bag[i]; b.bag[i]=b.bag[j]; b.bag[j]=x; } }
  let i=b.bag.findIndex(q=>ok.includes(q)&&!three(q)); if(i<0) i=b.bag.findIndex(q=>ok.includes(q));
  let pos; if(i>=0) pos=b.bag.splice(i,1)[0]; else { pos=ok.find(q=>!three(q)); if(pos==null) pos=ok[0]; }
  L.push(pos); if(L.length>4) L.shift(); return pos; }
function afterVoice(K,node,fn,ms){ const seq=K.runSeq; let done=false; const go=()=>{ if(done||seq!==K.runSeq) return; done=true; fn(); };
  if(!node||node.ended){ K.later(go,ms||0); return; }
  node.addEventListener('ended',go,{once:true}); node.addEventListener('error',go,{once:true});
  let g=null; const arm=()=>{ if(done) return; if(g!=null) clearTimeout(g); const d=node.duration, t=node.currentTime||0;
    g=K.later(go,(typeof d==='number'&&isFinite(d)&&d>0.3&&!(node.readyState<3&&!node.ended))?(Math.max(0,d-t)*1000+1500):20000); };
  ['loadedmetadata','durationchange','timeupdate','waiting','progress','stalled','playing','canplay'].forEach(ev=>node.addEventListener(ev,arm)); arm(); }
/* heroes: the week's two book characters; their cheer clips come from the media pass (D.media.heroes[week]) */
function heroes(K){ const L=K.$('heroLImg'), R=K.$('heroRImg'), LV=K.$('heroLVid'), RV=K.$('heroRVid');
  const m=()=>((MEDIA.heroes||{})[wn()]||{});
  K.applyHeroWeek=function(){ const w=wk(), h=m();
    L.src=h.leftIdle?(h.leftIdle+'?v='+D.v):(dir()+w.heroes[0]+'?v='+D.v); R.src=h.rightIdle?(h.rightIdle+'?v='+D.v):(dir()+w.heroes[1]+'?v='+D.v);
    [[LV,h.leftVid],[RV,h.rightVid]].forEach(a=>{ const v=a[0], want=a[1]?(a[1]+'?v='+D.v):''; if(want){ if(v.getAttribute('src')!==want){ v.src=want; } } else if(v.getAttribute('src')){ v.removeAttribute('src'); try{v.load();}catch(e){} } }); };
  K.preloadHeroes=function(){ K.applyHeroWeek(); [LV,RV].forEach(v=>{ if(v.getAttribute('src')){ try{ v.preload='auto'; }catch(e){} } }); };
  K.resetHeroes=function(){ [LV,RV].forEach(v=>{ try{ v.pause(); v.onended=null; v.currentTime=0; }catch(e){} v.style.opacity='0'; }); [L,R].forEach(i=>{ i.style.opacity='1'; i.classList.remove('hop','hop2'); }); };
  /* W2WC-R2 11/04 (lane SITE-W2-WALK-C-R2, class 68, the shared rule of A W2WA-05 / B WB-07): a cheer clip mid-play (6.04 s files) is let run to its own end and hidden then; the praise close no longer cuts it (the hard resets - home, back, a new line - keep K.resetHeroes) */
  K.resetHeroesAfterCheer=function(){ [[L,LV,'hop'],[R,RV,'hop2']].forEach(a=>{ const img=a[0], v=a[1]; let mid=false; try{ mid=!!v.getAttribute('src')&&!v.paused&&!v.ended&&v.currentTime>0; }catch(e){}
      if(mid){ v.onended=()=>{ try{v.pause(); v.currentTime=0;}catch(e){} v.style.opacity='0'; img.style.opacity='1'; }; }
      else { try{v.pause(); v.onended=null; v.currentTime=0;}catch(e){} v.style.opacity='0'; img.style.opacity='1'; img.classList.remove(a[2]); } }); };
  K.playHeroes=function(){ [[L,LV,'hop'],[R,RV,'hop2']].forEach(a=>{ const img=a[0], v=a[1];
      const hop=()=>{ v.style.opacity='0'; img.style.opacity='1'; img.classList.remove(a[2]); void img.offsetWidth; img.classList.add(a[2]); };
      if(!v.getAttribute('src')){ hop(); return; }
      try{ v.currentTime=1.3; }catch(e){} v.onended=()=>{ try{v.pause();}catch(e){} v.style.opacity='0'; img.style.opacity='1'; };   // 9/30 William: 'about 2 seconds faster' - skip the standing lead (motion starts ~1.8 s)
      img.style.opacity='0'; v.style.opacity='1'; const pr=v.play(); if(pr&&pr.catch) pr.catch(hop); }); }; }
/* SITE-BC 10/3: the Thinking Math presenter clips describe the activities that were replaced today (tabT = the old graph games, eq_tm =
   the old equal-groups story; C2/C3/G7) - "never play a wrong line": they are not played; new clips = voice pending. */
const PRES_OFF={1:['tabT','eq_tm'],2:['tabT','eq_tm'],3:['tabT','eq_tm'],4:['tabT','eq_tm','eq_set1']};   // + W4 eq_set1 'Sometimes there are two equal groups, sometimes three.' (B3 sweep of Level C: two numbers in one sentence)
function hasVoice(k){ return !!(k&&MEDIA.voice&&MEDIA.voice[k]!=null); }
/* the replacement clips (SITE_VOICES, 10/4) play once installed: a switched-off key plays only when its recorded line is the new one */
const PRES_NEW={"1": {"tabT": "The animals are all mixed up. Let's sort them into a table, then draw a picture graph!"}, "2": {"tabT": "The insects are all mixed up. Let's sort the body parts into a picture graph, then make a bar graph!"}, "3": {"tabT": "The moons are all mixed up. Let's sort the moon cards into a bar graph, then make a line graph!"}, "4": {"tabT": "Our daily routines are all mixed up. Let's sort them by time, then make a pie chart!", "eq_set1": "Each group has the same number. Let's count the groups, then add them together."}};   /* SITE-M8-FIX 10/19 (0.14): eq_tm removed - 'Tap the buttons one by one' is no longer the task */
function present(K,key,then){ const p=((MEDIA.presenters||{})[wn()]||{})[key]; if(!p||((PRES_OFF[wn()]||[]).includes(key)&&p.line!==((PRES_NEW[wn()]||{})[key]))){ then(); return; }
  const v=K.$('introVid'), img=K.$('introImg');
  /* the kit hides the still the moment the clip CAN play; a slow decoder then shows nothing. The still stays until the clip moves. */
  const onTime=()=>{ if((v.currentTime||0)>0.05){ v.style.opacity='1'; img.style.opacity='0'; v.removeEventListener('timeupdate',onTime); } };
  v.addEventListener('canplay',()=>{ if((v.currentTime||0)<=0.05){ img.style.opacity='1'; v.style.opacity='0'; } },{once:true});
  v.addEventListener('timeupdate',onTime);
  K.intro({video:p.video, still:p.still, voice:null, text:'', est:p.est||9000}, ()=>{ v.removeEventListener('timeupdate',onTime); then(); }); }
function wire(K,game){ const $=K.$;
  $('againBtn').addEventListener('click',e=>pressThen(e.currentTarget,()=>game().start(game()._act)));
  $('endHomeBtn').addEventListener('click',e=>pressThen(e.currentTarget,()=>{ game().stop(); if(window.Hub) Hub.showMenu(); }));
  $('homeBtn').addEventListener('click',e=>pressThen(e.currentTarget,()=>{ game().stop(); if(window.Hub) Hub.showMenu(); }));
  $('backBtn').addEventListener('click',e=>pressThen(e.currentTarget,()=>{ game().stop(); if(window.Hub) Hub.backToActPick(); })); }
function pad(el,nums,onTap){ el.innerHTML=nums.map(n=>'<button type="button" class="m8Num" data-n="'+n+'">'+n+'</button>').join('');
  [...el.children].forEach(b=>b.addEventListener('click',()=>onTap(Number(b.dataset.n),b))); }

/* ================= TM-C (FT-1, 2026-10-01): shared drag kit for the Level C week 2-4 Thinking Math drag games
   (TM_UPGRADE_SPEC_20261001.md, William "approved" - "for graph questions, instead of clicking make it drag and drop").
   One kit: pointer events + ghost + drop-zone highlight on hover + snap on drop + bounce/shake on wrong, PLUS a
   TAP FALLBACK (tap the item, then tap a zone - same onTry callback) so the QA ladder and switch users can play.
   CSS lives in src/c8_tm.css (HUB-UI owns c8_board.css / c8_hub.js - never touched here). ================= */
const DRAG=(function(){
  function bounce(el){ if(!el) return; el.classList.remove('bounce'); void el.offsetWidth; el.classList.add('bounce'); setTimeout(()=>el.classList.remove('bounce'),430); }
  function wrongZone(el){ if(!el) return; el.classList.remove('wrongShake'); void el.offsetWidth; el.classList.add('wrongShake'); setTimeout(()=>el.classList.remove('wrongShake'),430); }
  function ghostFrom(el){ const r=el.getBoundingClientRect(), g=el.cloneNode(true); g.className='m8Ghost';
    g.style.width=r.width+'px'; g.style.height=r.height+'px'; g.style.left=r.left+'px'; g.style.top=r.top+'px'; document.body.appendChild(g); return g; }
  function zoneAt(x,y,zones){ for(const z of zones){ if(!z||z.hidden) continue; const r=z.getBoundingClientRect();
    if(x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom) return z; } return null; }
  /* item: the draggable chip. getZones(): the LIVE list of drop targets (called fresh on every move - a round can
     add/remove zones). onTry(item,zone): returns true if the drop was accepted (the caller places the item and may
     lock further tries); false/undefined bounces the item back and shakes the zone it was dropped on. */
  function wireItem(item,getZones,onTry){
    let dragging=false, ghost=null, id=null;
    function clearPick(){ const p=document.querySelector('.m8DragPick'); if(p) p.classList.remove('m8DragPick'); }
    function down(e){ if(item.classList.contains('placed')||item.disabled) return; if(e.pointerType==='mouse'&&e.button!==0) return;
      e.preventDefault(); dragging=true; id=e.pointerId; try{ item.setPointerCapture(id); }catch(err){}
      clearPick(); ghost=ghostFrom(item); item.classList.add('dragSrc'); move(e); }
    function move(e){ if(!dragging||e.pointerId!==id) return;
      ghost.style.left=(e.clientX-ghost.offsetWidth/2)+'px'; ghost.style.top=(e.clientY-ghost.offsetHeight/2)+'px';
      const zones=getZones(); const z=zoneAt(e.clientX,e.clientY,zones); zones.forEach(zz=>{ if(zz) zz.classList.toggle('hover',zz===z); }); }
    function up(e){ if(!dragging||e.pointerId!==id) return; dragging=false; item.classList.remove('dragSrc');
      const zones=getZones(); const z=zoneAt(e.clientX,e.clientY,zones); zones.forEach(zz=>{ if(zz) zz.classList.remove('hover'); });
      if(ghost){ ghost.remove(); ghost=null; }
      if(z){ const ok=onTry(item,z); if(!ok){ bounce(item); wrongZone(z); } } else bounce(item); }
    item.addEventListener('pointerdown',down); item.addEventListener('pointermove',move); item.addEventListener('pointerup',up);
    item.addEventListener('pointercancel',()=>{ dragging=false; if(ghost){ghost.remove();ghost=null;} item.classList.remove('dragSrc'); });
    /* TAP FALLBACK: tap the item (it picks up, outlined), then tap a zone - runs the same onTry */
    item.addEventListener('click',()=>{ if(dragging||item.classList.contains('placed')) return;
      if(item.classList.contains('m8DragPick')){ item.classList.remove('m8DragPick'); return; }
      clearPick(); item.classList.add('m8DragPick'); }); }
  function wireZone(zone,getPicked,onTry){
    zone.addEventListener('click',()=>{ const it=getPicked(); if(!it) return; it.classList.remove('m8DragPick');
      const ok=onTry(it,zone); if(!ok){ bounce(it); wrongZone(zone); } }); }
  return { wireItem, wireZone, bounce, wrongZone }; })();
/* crown / leaf / star markers - CSS/SVG, cut from no new art (job: reuse existing PNGs; markers are inline SVG) */
const MARK={ crown:'<svg class="m8Shp" viewBox="0 0 40 40" aria-hidden="true"><path d="M4 30 L8 14 L15 22 L20 10 L25 22 L32 14 L36 30 Z" fill="#f3c23a" stroke="#c99a12" stroke-width="1.6" stroke-linejoin="round"/><circle cx="8" cy="12" r="2.4" fill="#f3c23a" stroke="#c99a12" stroke-width="1.2"/><circle cx="20" cy="8" r="2.6" fill="#f3c23a" stroke="#c99a12" stroke-width="1.2"/><circle cx="32" cy="12" r="2.4" fill="#f3c23a" stroke="#c99a12" stroke-width="1.2"/><rect x="4" y="30" width="32" height="5" rx="1.2" fill="#f3c23a" stroke="#c99a12" stroke-width="1.6"/></svg>',
  leaf:'<svg class="m8Shp" viewBox="0 0 40 40" aria-hidden="true"><path d="M8 32 C6 18 14 6 32 5 C31 23 22 32 8 32 Z" fill="#b89248" stroke="#8a6a2a" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 31 C16 22 22 14 31 6" fill="none" stroke="#8a6a2a" stroke-width="1.3" stroke-linecap="round"/></svg>',
  star:'<svg class="m8Shp" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 3 l4.9 11.2 12.1 1.1 -9.2 8 2.8 11.9 L20 28.9 9.4 35.2 l2.8 -11.9 -9.2 -8 12.1 -1.1 Z" fill="#ffd34d" stroke="#d9a916" stroke-width="1.6" stroke-linejoin="round"/></svg>' };
/* a NEW field/columns subset built from an existing theme page (f9/f15), truncating each kind's occurrences to
   `want[kind]` so round 1 and round 2 can be smaller than the full book page (TM_UPGRADE_SPEC: "round 1: 3 kinds,
   10 insects; round 2: 4 kinds, 13 insects" etc.) without inventing any new picture. */
function subsetFromPage(pid,want){ const p=page(pid); const flat=p.field.reduce((a,r)=>a.concat(r),[]);
  const taken={}, items=[]; flat.forEach(k=>{ if(want[k]&&(taken[k]||0)<want[k]){ items.push(k); taken[k]=(taken[k]||0)+1; } });
  const cats=p.cats.filter(c=>want[c.k]).map(c=>({k:c.k,label:c.label,count:want[c.k]}));
  return { items, cats }; }
/* ---- TM1 "Build the graph yourself" week 2 (Insects, reusing the bee body-part icons of page f9: no new art exists
   for separate insect species, so the celebration names the part that is most/fewest, not the insect) and week 3
   ("Moon diary", page f15, phases match the spec exactly). 2 rounds each: round 1 step 2 crowns/stars one target,
   round 2 step 2 leaf/stars a different target. Texts are LAW, word for word. ---- */
const DRAGBUILD={
 2:{ pid:'f9', pre:'The insects are all mixed up.',
     q1:{key:'c_w2_tm1_q1', text:'Drag each insect into its column.'},
     rounds:[
      {want:{abdomen:1,wing:4,eye:5}, mark:'crown', mode:'most',
       q2:{key:'c_w2_tm1_q2', text:'Drag the crown onto the most.'},
       c:{key:'c_w2_tm1_c1', praise:'Great job!', line1:'The graph is built.', line2:'Eyes have the most!'}},
      {want:{abdomen:1,antenna:2,wing:4,leg:6}, mark:'leaf', mode:'least',
       q2:{key:'c_w2_tm1_q3', text:'Drag the leaf onto the fewest.'},
       c:{key:'c_w2_tm1_c2', praise:'Wonderful!', line1:'The graph is built.', line2:'Abdomens have the fewest!'}}]},
 3:{ pid:'f15', pre:'Every night the moon looked different.',
     q1:{key:'c_w3_tm1_q1', text:"Drag each night's moon into its row."},
     rounds:[
      {want:{full:4,waning:3,new:1,waxing:2}, mark:'star', mode:'least',
       q2:{key:'c_w3_tm1_q2', text:'Drag the star onto the phase we saw least.'},
       c:{key:'c_w3_tm1_c1', praise:'Great job!', line1:'The diary is sorted.', line2:'We saw the new moon least!'}},
      {want:{full:5,waning:4,new:2,waxing:3}, mark:'star', mode:'most',
       q2:{key:'c_w3_tm1_q3', text:'Drag the star onto the phase we saw most.'},
       c:{key:'c_w3_tm1_c2', praise:'Wonderful!', line1:'The diary is sorted.', line2:'We saw the full moon most!'}}]} };
/* ---- TM1 "Shape shop graph" week 4: one round, two STEPS (the spec's own voice-key list names only q1/q2, c1/c2 -
   not q3/c3 - so this is 1 round of 2 steps, not 2 repeats like weeks 2-3). Shapes are the built-in SVGs (SHAPE dict),
   so counts are free to pick: squares > circles here so "how many more squares than circles" has a positive answer,
   matching the spec's own celebration number (3). ---- */
const SHOP4={ counts:{square:7,circle:4,triangle:5,star:3},
  q1:{key:'c_w4_tm1_q1', text:'Drag each shape onto its shelf.'},
  q2:{key:'c_w4_tm1_q2', text:'How many more squares than circles? Line them up, then tap the number.'},
  c1:{key:'c_w4_tm1_c1', praise:'Great job!', line1:'Every shape is on its shelf.', line2:'The graph is ready!'},
  c2:{key:'c_w4_tm1_c2', praise:'Wonderful!', line2:'Lining up shows the difference!'} };
const vdir='https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/voice/c9/';
const TITLE={A:'Concept Math',B:'Concept Math',T:'Thinking Math',set1:'Number Skills',set2:'Number Skills',tm:'Thinking Math'};   // SITE-BC 10/3 (G1, William: 'activities one should be called concept math, activities two should be called number skills')

/* the sentences of a page (one place: the screen, the fallback speech and the voice list read the same words) */
function tabWords(p){
  const parts=p.cats.map(c=>'<b>'+c.count+'</b> '+(c.count===1?c.name:c.plural));
  const tq=plain(p.say)+' How many? Tap the number.';
  const tl1=p.line1_table || ('There are '+listOf(parts)+'.');
  const gq=(p.say_graph?plain(p.say_graph):'Use the table to make a graph.')+' Draw the '+(p.kind==='shapes'?'shapes':'pictures')+' to complete the graph.';
  const most=p.cats.filter(c=>p.most.includes(c.k)), least=p.cats.filter(c=>p.least.includes(c.k));
  const gl1=p.ask ? ('The <b>'+listOf(most.map(c=>c.plural))+'</b> have the most. The <b>'+listOf(least.map(c=>c.plural))+'</b> have the fewest.')
                  : ('The graph shows '+listOf(parts)+'.');
  return { tq:tq, tl1:tl1, tl2:'We put the numbers in a <b>table</b>!', gq:gq, gl1:gl1, gl2:'We show the numbers with a <b>graph</b>!' }; }

/* ================= SITE-BC 10/3: THINKING MATH 1 (C2 + G6 + G7) =================
   William 10/3 23:34. G7: the first type of Thinking Math problem = the EXACT text of one page of the poem book, one page = one problem
   (two problems), the poem book's own picture as the scene (the story of the literature film's Parts 1-2), lots of pictures.
   C2: the table / graph of Concept Math is shown as the graph kinds of his list - table (표), picture graph (그림그래프), bar graph
   (막대그래프), line graph (선그래프), pie chart (원그래프) - preferring the kinds printed in the poem book (W1 p8 = a table with pictures
   and numbers, W2 p12 = a picture graph, W3 p16 = a bar graph of cards, W4 p20 = a pie chart). MAPPING (records\STATUS_SITEBC_20261003.md):
     W1  page 1 TABLE (drag each animal into its row)        page 2 PICTURE GRAPH (draw each row from the table)
     W2  page 1 PICTURE GRAPH (drag each body part)          page 2 BAR GRAPH (make each bar as tall as its number)
     W3  page 1 BAR GRAPH (drag each moon card, bottom up)   page 2 LINE GRAPH (put each dot at its number; the line joins them)
     W4  page 1 TABLE (drag each thing to its routine)       page 2 PIE CHART (drag each routine onto its part of the day)
   The numbers are the poem book's (they are the ones its page text names: W1 horses 4 deer 3 bears 2 eagle 1 = the W1 Concept Math
   table; W2 body 1 antennae 2 wings 4 eyes 5 legs 6; W3 full 6 waning 5 waxing 4 new 5; W4 sleep 8 play 7 study 6 eat 3 hours).
   Every sort is a true pointer drag (G6, no tap-then-tap); then the crown goes on the most and the leaf on the fewest (page 1 asks
   both questions, page 2 states both answers). The poem lines are read with the delivered poem voices (w<N>_read_<p>_<i>); the new
   question / celebration lines are voice pending. */
/* SITE-BC 10/3 G8: the celebration of a board with objects stands at the TOP centre of the panel, so the sorted groups / the graph stay
   in sight ("the celebration message should be positioned top center, not in the middle, so that it would not cover any of the
   objects"): a smaller line, the card's top edge just under the panel's top */
/* SITE-FIX-BC 10/4: the top-centre place is now the SHARED KIT's default for every celebration (src\m8_kit_shared.js celTop: the free
   band under the button row, sized to fit, the question block dimmed); the level no longer moves or shrinks the box itself. */
function preTop(K){ if(K.celebStyle) K.celebStyle(null); }
function topCel(K){}
function topCelOff(K){ if(K.celebStyle) K.celebStyle(null); }
const CT_CROP={ backpack:[15,40,260,335], bed:[270,10,760,270], lamp:[755,40,925,310], cup:[300,265,490,425], book:[475,290,830,450], fork:[25,330,285,490], console:[25,465,345,650], computer:[345,420,665,690], teddy:[775,345,970,605] };
const CTDATA={
 1:{ cats:[{k:'horse',label:'Horse',plural:'horses',n:4},{k:'deer',label:'Deer',plural:'deer',n:3},{k:'bear',label:'Bear',plural:'bears',n:2},{k:'eagle',label:'Eagle',plural:'eagles',n:1}],
     kinds:['table','picture'], most:'most', least:'fewest', what:'animal', cells:5 },
 2:{ cats:[{k:'abdomen',label:'Body',plural:'body',n:1},{k:'antenna',label:'Antennae',plural:'antennae',n:2},{k:'wing',label:'Wings',plural:'wings',n:4},{k:'eye',label:'Eyes',plural:'eyes',n:5},{k:'leg',label:'Legs',plural:'legs',n:6}],
     kinds:['picture','bar'], most:'most', least:'fewest', what:'body part', cells:7 },
 3:{ cats:[{k:'full',label:'Full Moon',plural:'full moons',n:6},{k:'waning',label:'Waning Moon',plural:'waning moons',n:5},{k:'waxing',label:'Waxing Moon',plural:'waxing moons',n:4},{k:'new',label:'New Moon',plural:'new moons',n:5}],
     kinds:['bar','line'], most:'most', least:['least','fewest'], what:'moon card', cells:6, byType:true },   // SITE-M8-FIX 10/19: the cards in four stacks, one per type
 4:{ cats:[{k:'sleep',label:'Sleeping',plural:'sleeping',n:8,icon:'bed',things:['bed','lamp']},{k:'play',label:'Playing',plural:'playing',n:7,icon:'teddy',things:['teddy','console']},{k:'study',label:'Studying',plural:'studying',n:6,icon:'book',things:['book','backpack','computer']},{k:'eat',label:'Eating',plural:'eating',n:3,icon:'fork',things:['fork','cup']}],
     kinds:['table','pie'], most:'longest', least:'shortest', what:'thing', cells:3, hours:true } };
/* SITE-BC 10/4 (director: "build it so the data source per week is ONE switch"): 'own' = each week's own poem numbers (built
   default); 'w1' = the C8 W1 Concept Math table (horses 4, deer 3, bears 2, eagle 1) shown as every week's graph kinds. With 'w1'
   the voice keys of weeks 2-4 get the suffix _a (their words change), so no line recorded for the other data can ever play. */
const CT_SOURCE='own';
const CT_KIND={table:'Table', picture:'Picture Graph', bar:'Bar Graph', line:'Line Graph', pie:'Pie Chart'};
/* SITE-FIX-BC 10/4 (William 10/4 "follow the book as always"): every Thinking Math 1 picture is the poem book's own layer
   (the original poem artwork folder -> https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c9w<N>/bk_*.png, verify\sitefixbc_1004\make_art.py): W1 the book's tally
   animals; W2 the picture-graph page's own layers - each row's insect beside it and its parts one by one as page 12 draws them (the
   caterpillar; two antennae; four wings; two big red eyes and three small black eyes; six legs); W3 the book's four moon cards; W4 the
   schedule page's objects (bed, lamp, teddy bear, game console, book, backpack, computer, fork, cup). The drawn / cartoon stand-ins and
   the crops of the page picture are gone from this activity. CT_ART[week][kind] = {por: the row's picture, items: one picture per thing}. */
const CT_ART={
 1:{horse:{por:'bk_horse',items:['bk_horse']}, deer:{por:'bk_deer',items:['bk_deer']}, bear:{por:'bk_bear',items:['bk_bear']}, eagle:{por:'bk_eagle',items:['bk_eagle']}},
 2:{abdomen:{por:'bk_por_body',items:['bk_body']}, antenna:{por:'bk_por_antenna',items:['bk_antenna']}, wing:{por:'bk_por_wing',items:['bk_wing_1','bk_wing_2','bk_wing_3','bk_wing_4']},
    eye:{por:'bk_por_eye',items:['bk_eye_big_1','bk_eye_big_2','bk_eye_small_1','bk_eye_small_2','bk_eye_small_1']}, leg:{por:'bk_por_leg',items:['bk_leg_1','bk_leg_2','bk_leg_3','bk_leg_4','bk_leg_5','bk_leg_6']}},
 3:{full:{por:'bk_full',items:['bk_full']}, waning:{por:'bk_waning',items:['bk_waning']}, waxing:{por:'bk_waxing',items:['bk_waxing']}, 'new':{por:'bk_new',items:['bk_new']}},
 4:{bed:'bk_bed', lamp:'bk_lamp', teddy:'bk_teddy', console:'bk_console', book:'bk_book', backpack:'bk_backpack', computer:'bk_computer', fork:'bk_fork', cup:'bk_cup'} };
function ctImg(f,w){ return '<img class="m8Ico" src="https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c9w'+w+'/'+f+'.png?v='+D.v+'" alt="" draggable="false">'; }
const CT_CSS='#t8_app .board:has(.ctTS),#e8_app .board:has(.ttWrap){justify-content:flex-start;padding-bottom:4px;}.ctTS{display:flex;flex-direction:column;gap:5px;width:100%;max-width:800px;margin:0 auto;}'
 +'.ctStory{display:flex;gap:7px;align-items:center;background:#fffdf6;border:2px solid #e2d2a8;border-radius:12px;padding:4px;}'
 +'.ctPic{width:96px;aspect-ratio:1000/707;object-fit:cover;border-radius:8px;flex:0 0 auto;box-shadow:0 2px 5px rgba(0,0,0,.15);}'
 +'.ctPoem{flex:1 1 auto;font-family:"Baloo",sans-serif;color:#3e3424;font-size:12px;line-height:1.15;}.ctPoem .pl{display:block;}'
 +'.ctMain{display:flex;flex-direction:column;gap:5px;min-width:0;}'
 +'.ctTray{display:flex;flex-wrap:wrap;justify-content:center;gap:2px;padding:2px;border-radius:10px;background:rgba(255,255,255,.6);}'
 +'.ctTS.ctSm .ctIt{height:52px!important;min-width:52px!important;width:auto;}.ctTS.ctSm .ctMark{width:52px!important;height:52px!important;}@media (orientation:landscape) and (max-height:600px){.ctTS.ctSm .ctPic{display:none!important;}.ctTS.ctSm .ctPoem{line-height:1.05;}}'  /* SITE-FIX-BC-R5 10/20: kind-fit step - smaller (still >=48 box, >=44 picture) cards so every kind stays in sight */
 +'.ctTray:not(.byType) .ctIt img{min-width:44px;min-height:44px;object-fit:contain;}.ctTS.ctSm .ctTray:not(.byType){gap:1px!important;}.ctTS.ctSm .ctTray:not(.byType) .ctIt{width:48px!important;min-width:48px!important;margin:0 -2px!important;height:52px!important;padding:0!important;}.ctTS.ctSm .ctTray:not(.byType) .ctIt img{width:44px!important;height:44px!important;max-width:none!important;max-height:none!important;}'  /* SITE-FIX-C-R6 10/21: every tapped card picture >= 44 px both ways (B08); kind-fit cards 52 px wide so four kinds fit between the two figures */
 +'.ctIt{position:relative;width:44px;height:44px;display:flex;align-items:center;justify-content:center;touch-action:none;cursor:grab;user-select:none;-webkit-user-select:none;border-radius:9px;background:#fff;box-shadow:0 2px 0 #ddd0b0;}'
 +'.ctIt img,.ctIt svg,.ctIt .crop{max-width:90%;max-height:90%;pointer-events:none;-webkit-user-drag:none;}.ctIt.placed{display:none;}.ctIt.sbcLift{opacity:.35;}'
 +'.crop{display:block;width:100%;height:100%;background-repeat:no-repeat;border-radius:5px;}'
 +'.ctMark{width:52px;height:52px;}'
 +'.sbcGhost{position:fixed;z-index:9999;pointer-events:none;opacity:.95;transform:scale(1.12);box-shadow:0 8px 18px rgba(0,0,0,.28);background:#fff;border-radius:12px;display:flex;align-items:center;justify-content:center;}.sbcGhost img,.sbcGhost svg,.sbcGhost .crop{max-width:90%;max-height:90%;}'
 +'.sbcBack,.ctWrong{animation:ctBack .38s ease;}@keyframes ctBack{0%{transform:translateX(0)}25%{transform:translateX(-8px)}50%{transform:translateX(7px)}75%{transform:translateX(-4px)}100%{transform:none}}'
 +'.ctGraph{position:relative;background:#fffef9;border:2px solid #cdbf9c;border-radius:10px;padding:3px;}'
 +'.ctRows{display:grid;grid-template-columns:auto auto repeat(var(--c),minmax(0,1fr)) auto;gap:2px;align-items:center;}'
 +'.ctRows.nonum{grid-template-columns:auto auto repeat(var(--c),minmax(0,1fr));}'
 +'.ctLbl{font-family:"Baloo",sans-serif;font-size:12px;color:#4a3a1e;white-space:nowrap;padding:0 2px;line-height:1.1;}'
 +'.ctPor{width:26px;height:26px;display:flex;align-items:center;justify-content:center;}.ctPor img,.ctPor svg,.ctPor .crop{max-width:100%;max-height:100%;}'
 +'.ctCell{height:26px;min-width:0;border:1.5px solid #e1d6bb;border-radius:5px;background:#fff;display:flex;align-items:center;justify-content:center;touch-action:none;}'
 +'.ctCell img,.ctCell svg,.ctCell .crop{max-width:92%;max-height:92%;pointer-events:none;}.ctCell.on{background:#fff4cf;}'
 +'.ctNum{font-family:"Baloo",sans-serif;font-size:17px;min-width:1.6em;text-align:center;color:#b0401a;border-radius:50%;background:#ffe3d6;padding:0 3px;}'
 +'.ctRow.hover>*,.ctCol.hover{background:#fff0c4 !important;}.ctZone.ok,.ctRow.ok .ctLbl{color:#1f7a45;}'
 +'.ctCols{display:grid;grid-template-columns:auto repeat(var(--n),minmax(0,1fr));gap:1px 4px;align-items:end;}'
 +'.ctCol{display:flex;flex-direction:column-reverse;gap:1px;align-items:stretch;border-radius:6px;padding:1px;}.ctCol .ctCell{height:18px;}'
 +'.ctCol.bar .ctCell.on{background:var(--bc,#f3b23a);border-color:#a8781c;}.ctAxis{display:flex;flex-direction:column-reverse;gap:1px;padding:1px 0;font-family:"Baloo",sans-serif;font-size:10px;color:#7a6a4a;}.ctAxis span{height:18px;display:flex;align-items:center;}'
 +'.ctColFoot{display:flex;flex-direction:column;align-items:center;font-family:"Baloo",sans-serif;font-size:10px;color:#4a3a1e;line-height:1;text-align:center;}.ctColFoot .ctPor{width:22px;height:22px;}'
 +'.ctLineSvg{position:absolute;inset:0;pointer-events:none;overflow:visible;}.ctCol.line .ctCell{background:transparent;border-style:dotted;}.ctCol.line .ctCell.dot::after{content:"";height:70%;aspect-ratio:1;border-radius:50%;background:#2a7fd0;border:2px solid #fff;box-shadow:0 0 0 2px #1d4f8a;}'
 +'.ctPieWrap{display:flex;gap:8px;align-items:center;justify-content:center;}.ctPie{width:170px;height:auto;touch-action:none;}.ctPie .sec{stroke:#5a4a2e;stroke-width:1.5;}.ctPie .sec.hover{filter:brightness(1.12);stroke-width:3;}'
 +'.ctPie text{font-family:"Baloo",sans-serif;font-size:7px;fill:#3e3424;pointer-events:none;}'
 +'.ctTS.cmp1 .ctPic{width:80px;}.ctTS.cmp1 .ctPoem{font-size:11px;line-height:1.1;}.ctTS.cmp1 .ctCell,.ctTS.cmp1 .ctPor{height:22px;}.ctTS.cmp1 .ctCol .ctCell,.ctTS.cmp1 .ctAxis span{height:15px;}'
 +'.ctTS.cmp2 .ctPic{width:64px;}.ctTS.cmp2 .ctPoem{font-size:10.5px;line-height:1.08;}.ctTS.cmp2 .ctStory{padding:2px;}.ctTS.cmp2 .ctCell,.ctTS.cmp2 .ctPor{height:19px;}.ctTS.cmp2 .ctCol .ctCell,.ctTS.cmp2 .ctAxis span{height:12px;}.ctTS.cmp2 .ctTray{gap:1px;padding:1px;}'
 +'.ctTS.cmp3 .ctPic{width:56px;}.ctTS.cmp3 .ctCol .ctCell,.ctTS.cmp3 .ctAxis span{height:10px;}.ctTS.cmp3 .ctCell,.ctTS.cmp3 .ctPor{height:17px;}.ctTS.cmp3 .ctColFoot .ctPor{width:16px;height:16px;}'
 +'.ctTag{position:relative;display:flex;align-items:center;gap:3px;font-family:"Baloo",sans-serif;font-size:13px;color:#3e3424;background:#fff;border:2px solid #cdbf9c;border-radius:10px;padding:1px 5px;min-height:44px;touch-action:none;cursor:grab;user-select:none;}.ctTag .ctPor{width:28px;height:28px;}.ctTag.placed{display:none;}'
 +'@media (min-width:901px) and (min-height:601px){.ctPic{width:190px;}.ctPoem{font-size:18px;}.ctIt{width:56px;height:56px;}.ctTray{gap:5px;}.ctCell,.ctPor{height:40px;}.ctPor{width:40px;}.ctLbl{font-size:17px;}.ctNum{font-size:24px;}.ctCol .ctCell,.ctAxis span{height:30px;}.ctAxis,.ctColFoot{font-size:14px;}.ctColFoot .ctPor{width:34px;height:34px;}.ctPie{width:250px;}.ctPie text{font-size:6px;}.ctTag{font-size:17px;}'
 +' .ctTS.cmp1 .ctPic{width:160px;}.ctTS.cmp1 .ctPoem{font-size:16px;}.ctTS.cmp1 .ctCell,.ctTS.cmp1 .ctPor{height:34px;}.ctTS.cmp1 .ctPor{width:34px;}.ctTS.cmp1 .ctCol .ctCell,.ctTS.cmp1 .ctAxis span{height:26px;}'
 +' .ctTS.cmp2 .ctPic{width:130px;}.ctTS.cmp2 .ctPoem{font-size:14px;}.ctTS.cmp2 .ctCell,.ctTS.cmp2 .ctPor{height:30px;}.ctTS.cmp2 .ctPor{width:30px;}.ctTS.cmp2 .ctCol .ctCell,.ctTS.cmp2 .ctAxis span{height:22px;}.ctTS.cmp3 .ctPic{width:110px;}.ctTS.cmp3 .ctCol .ctCell,.ctTS.cmp3 .ctAxis span{height:18px;}}'   /* SITE-FIX-BC 10/4: milder compact steps on a desktop */
 +'@media (orientation:landscape) and (max-height:600px){.ctTS{display:grid;grid-template-columns:30% 1fr;gap:4px 8px;max-width:600px;}'
 +' .ctStory{flex-direction:column;align-items:stretch;padding:3px;}.ctPic{width:100%;}.ctPoem{font-size:11px;line-height:1.12;}'
 +' .ctCell,.ctPor{height:22px;}.ctPor{width:22px;}.ctCol .ctCell,.ctAxis span{height:15px;}.ctLbl{font-size:11px;}.ctNum{font-size:14px;}.ctPie{width:150px;}.ctColFoot .ctPor{width:18px;height:18px;}}';
/* SITE-FIX2-BC 10/5 (QA2-V6 V6-07/08/09; William 10/5 16:05 "make sure that the size of the images in the activities are appropriate for the
   children"): the SIZE layer of the TM1 graph board, after CT_CSS. Upright phone (base): cards 80 px (picture 92 % = 73 px), graph boxes 46 px,
   poem 16 px; sideways phone: cards 64 px, boxes 44 px; desktop: cards 96 px (88 px picture). The compact steps only shrink the story
   picture and the page-1 boxes (never a reading line under 16 px, never a box the child taps under 44 px); cards that do not fit wait
   in the '+N' pile. */
const CT_SIZE='.ctTS{gap:8px;}.ctStory{gap:9px;padding:6px;}.ctPic{width:max(96px,22cqw);}.ctPoem{font-size:max(16px,2.2cqh);line-height:1.18;}.ctMain{gap:8px;}'
 +'.ctTray{gap:6px;padding:4px;}.ctIt{height:max(84px,18cqw);width:auto;min-width:max(84px,18cqw);padding:0 4px;box-sizing:border-box;border-radius:12px;}.ctIt img,.ctIt svg{height:92%;width:auto;max-width:none;max-height:92%;}.ctIt .crop{max-width:92%;max-height:92%;}'
 +'.ctTS.cmp1 .ctPoem,.ctTS.cmp2 .ctPoem,.ctTS.cmp3 .ctPoem{font-size:max(16px,2.1cqh);line-height:1.12;}.ctMark{width:max(80px,17cqw);height:max(80px,17cqw);}'
 +'.ctLbl{font-size:max(15px,1.9cqh);}.ctPor{width:max(40px,5.5cqh);height:max(46px,5.5cqh);}.ctCell{height:max(46px,5.5cqh);}.ctNum{font-size:max(20px,2.4cqh);}'
 +'.ctCol .ctCell,.ctAxis span{height:max(44px,5.2cqh);}.ctAxis{font-size:max(14px,1.7cqh);}.ctColFoot{font-size:max(14px,1.7cqh);}.ctColFoot .ctPor{width:max(32px,3.8cqh);height:max(32px,3.8cqh);}'
 +'.ctPie{width:max(250px,55cqw);}.ctTag{font-size:max(16px,2cqh);min-height:max(56px,6.5cqh);padding:2px 8px;}.ctTag .ctPor{width:max(44px,5.2cqh);height:max(44px,5.2cqh);}.m8DeckN{font-size:16px;min-width:26px;height:26px;line-height:26px;border-radius:13px;}'
 +'.ctTS.cmp1 .ctPic{width:max(84px,19cqw);}.ctTS.cmp1 .ctCell,.ctTS.cmp1 .ctPor{height:max(44px,5cqh);}'
 +'.ctTS.cmp2 .ctPic{width:max(64px,14cqw);}.ctTS.cmp2 .ctPoem,.ctTS.cmp3 .ctPoem{line-height:1.06;}.ctTS.cmp3 .ctStory{padding:2px;gap:6px;}.ctTS.cmp2 .ctStory{padding:3px;}.ctTS.cmp2 .ctCell,.ctTS.cmp2 .ctPor{height:max(44px,4.6cqh);}.ctTS.cmp2 .ctTray{gap:4px;padding:2px;}'
 +'.ctTS.cmp3 .ctPic{width:max(50px,11cqw);}.ctTS.cmp3 .ctCell,.ctTS.cmp3 .ctPor{height:max(44px,4.3cqh);}.ctTS.cmp3 .ctColFoot .ctPor{width:max(30px,3.6cqh);height:max(30px,3.6cqh);}'
 +'.ctTS.cmp1 .ctCol .ctCell,.ctTS.cmp1 .ctAxis span{height:max(40px,4.6cqh);}.ctTS.cmp2 .ctCol .ctCell,.ctTS.cmp2 .ctAxis span{height:max(34px,4cqh);}.ctTS.cmp3 .ctCol .ctCell,.ctTS.cmp3 .ctAxis span{height:max(28px,3.3cqh);}'
 +'.ctTS.st-set .ctCell,.ctTS.st-set .ctPor{height:max(50px,5.5cqh)!important;}.ctTS.st-set .ctCol .ctCell,.ctTS.st-set .ctAxis span{height:max(44px,5.2cqh)!important;}'
 +'@media (min-width:901px) and (min-height:601px){.ctTS{max-width:none;width:min(100%,140cqh);}.ctPic{width:max(200px,28cqh);}.ctPoem{font-size:max(20px,3.2cqh);}.ctIt{height:max(96px,13.3cqh);min-width:max(96px,13.3cqh);width:auto;}.ctTS.cmp1 .ctPoem,.ctTS.cmp2 .ctPoem,.ctTS.cmp3 .ctPoem{font-size:max(18px,3cqh);}.ctMark{width:max(96px,13.3cqh);height:max(96px,13.3cqh);}.ctTray{gap:1.1cqh;}'
 +' .ctCell,.ctPor{height:max(50px,7cqh);}.ctPor{width:max(50px,7cqh);}.ctLbl{font-size:max(19px,2.7cqh);}.ctNum{font-size:max(26px,3.6cqh);}.ctCol .ctCell,.ctAxis span{height:max(42px,5.8cqh);}.ctAxis,.ctColFoot{font-size:max(16px,2.4cqh);}.ctColFoot .ctPor{width:max(46px,6.4cqh);height:max(46px,6.4cqh);}.ctPie{width:max(300px,42cqh);}.ctTag{font-size:max(19px,2.7cqh);min-height:max(56px,8cqh);}.ctTag .ctPor{width:max(50px,7cqh);height:max(50px,7cqh);}.m8DeckN{font-size:max(16px,2.4cqh);min-width:max(20px,3cqh);height:max(20px,3cqh);line-height:max(20px,3cqh);}'
 +' .ctTS.cmp1 .ctPic{width:max(170px,23.6cqh);}.ctTS.cmp1 .ctCell,.ctTS.cmp1 .ctPor{height:max(46px,6.4cqh);}.ctTS.cmp1 .ctCol .ctCell,.ctTS.cmp1 .ctAxis span{height:max(38px,5.3cqh);}'
 +' .ctTS.cmp2 .ctPic{width:max(140px,19.4cqh);}.ctTS.cmp2 .ctCell,.ctTS.cmp2 .ctPor{height:max(44px,6.1cqh);}.ctTS.cmp2 .ctCol .ctCell,.ctTS.cmp2 .ctAxis span{height:max(34px,4.7cqh);}.ctTS.cmp3 .ctPic{width:max(120px,16.7cqh);}.ctTS.cmp3 .ctCell,.ctTS.cmp3 .ctPor{height:max(44px,5.8cqh);}.ctTS.cmp3 .ctCol .ctCell,.ctTS.cmp3 .ctAxis span{height:max(30px,4.2cqh);}'
 +' .ctTS.st-set .ctCell,.ctTS.st-set .ctPor{height:max(50px,7cqh)!important;}.ctTS.st-set .ctCol .ctCell,.ctTS.st-set .ctAxis span{height:max(44px,5.8cqh)!important;}}'
 +'@media (orientation:landscape) and (max-height:600px){.ctTS{grid-template-columns:34% 1fr;gap:6px 10px;max-width:none;width:min(100%,170cqh);}'
 +' .ctStory{padding:4px;}.ctPic{width:100%;max-width:max(190px,48cqh);align-self:center;}.ctPoem{font-size:max(16px,3.2cqh);line-height:1.12;}'
 +' .ctIt{height:max(64px,14.2cqh);min-width:max(64px,14.2cqh);width:auto;}.ctTS.cmp1 .ctPoem,.ctTS.cmp2 .ctPoem,.ctTS.cmp3 .ctPoem{font-size:max(16px,3.1cqh);}.ctMark{width:max(64px,14.2cqh);height:max(64px,14.2cqh);}.ctTray{gap:4px;padding:2px;}'
 +' .ctCell,.ctPor{height:max(44px,9.8cqh);}.ctPor{width:max(36px,8cqh);}.ctLbl{font-size:max(14px,3cqh);}.ctNum{font-size:max(17px,3.8cqh);}.ctCol .ctCell,.ctAxis span{height:max(28px,6.2cqh);}.ctAxis,.ctColFoot{font-size:max(14px,3cqh);}.ctColFoot .ctPor{width:max(30px,6.6cqh);height:max(30px,6.6cqh);}.ctPie{width:max(200px,44cqh);}.ctTag{font-size:max(15px,3.2cqh);min-height:max(48px,10.6cqh);}.ctTag .ctPor{width:max(36px,8cqh);height:max(36px,8cqh);}'
 +' .ctTS.cmp1 .ctPic{max-width:max(150px,33cqh);}.ctTS.cmp1 .ctCell,.ctTS.cmp1 .ctPor{height:max(44px,8.4cqh);}.ctTS.cmp1 .ctCol .ctCell,.ctTS.cmp1 .ctAxis span{height:max(26px,5.8cqh);}'
 +' .ctTS.cmp2 .ctPic{max-width:max(120px,26cqh);}.ctTS.cmp2 .ctPoem{line-height:1.06;}.ctTS.cmp2 .ctCell,.ctTS.cmp2 .ctPor{height:max(44px,8cqh);}.ctTS.cmp2 .ctCol .ctCell,.ctTS.cmp2 .ctAxis span{height:max(24px,5.3cqh);}'
 +' .ctTS.cmp3 .ctPic{max-width:max(96px,21cqh);}.ctTS.cmp3 .ctCell,.ctTS.cmp3 .ctPor{height:max(44px,7.5cqh);}.ctTS.cmp3 .ctCol .ctCell,.ctTS.cmp3 .ctAxis span{height:max(22px,4.9cqh);}'
 +' .ctTS.st-set .ctCell,.ctTS.st-set .ctPor{height:max(50px,9.8cqh)!important;}}'
 +'@media (orientation:portrait) and (min-width:600px) and (max-width:900px){.ctTS{gap:1.6cqw;}.ctPoem,.ctTS.cmp1 .ctPoem,.ctTS.cmp2 .ctPoem,.ctTS.cmp3 .ctPoem{font-size:3.1cqw;}.ctLbl{font-size:2.6cqw;}.ctNum{font-size:3.2cqw;}.ctPor{width:8cqw;}.ctCell,.ctPor{height:9cqw;}.ctTS.cmp1 .ctCell,.ctTS.cmp1 .ctPor{height:8.4cqw;}.ctTS.cmp2 .ctCell,.ctTS.cmp2 .ctPor{height:7.8cqw;}.ctTS.cmp3 .ctCell,.ctTS.cmp3 .ctPor{height:7.2cqw;}.ctCol .ctCell,.ctAxis span,.ctTS.cmp1 .ctCol .ctCell,.ctTS.cmp1 .ctAxis span,.ctTS.cmp2 .ctCol .ctCell,.ctTS.cmp2 .ctAxis span,.ctTS.cmp3 .ctCol .ctCell,.ctTS.cmp3 .ctAxis span{height:7cqw;}.ctAxis,.ctColFoot{font-size:2.4cqw;}.ctColFoot .ctPor{width:7cqw;height:7cqw;}.ctTS.st-set .ctCell,.ctTS.st-set .ctPor{height:9cqw!important;}.ctTS.st-set .ctCol .ctCell,.ctTS.st-set .ctAxis span{height:7cqw!important;}.ctTag{font-size:3cqw;}.ctTag .ctPor{width:8cqw;height:8cqw;}}'
 +'.ctTS.cmpx4 .ctIt,.ctTS.cmpx4 .ctMark{height:max(66px,14cqw);min-width:max(66px,14cqw);}.ctTS.cmpx4 .ctCell,.ctTS.cmpx4 .ctPor{height:max(34px,4cqh);}.ctTS.cmpx4 .ctCol .ctCell,.ctTS.cmpx4 .ctAxis span{height:max(24px,2.9cqh);}.ctTS.cmpx5 .ctIt,.ctTS.cmpx5 .ctMark{height:max(56px,12cqw);min-width:max(56px,12cqw);}.ctTS.cmpx5 .ctCell,.ctTS.cmpx5 .ctPor{height:max(30px,3.5cqh);}.ctTS.cmpx5 .ctCol .ctCell,.ctTS.cmpx5 .ctAxis span{height:max(20px,2.4cqh);}.ctTS.cmpx5 .ctPic{width:max(44px,10cqw);}@media (orientation:landscape) and (max-height:600px){.ctTS.cmpx4 .ctIt,.ctTS.cmpx4 .ctMark{height:max(84px,15.6cqh);min-width:max(54px,12cqh);}.ctTS.cmpx4 .ctCell,.ctTS.cmpx4 .ctPor{height:max(30px,6.6cqh);}.ctTS.cmpx4 .ctCol .ctCell,.ctTS.cmpx4 .ctAxis span{height:max(20px,4.4cqh);}.ctTS.cmpx5 .ctIt,.ctTS.cmpx5 .ctMark{height:max(46px,10cqh);min-width:max(46px,10cqh);}.ctTS.cmpx5 .ctCell,.ctTS.cmpx5 .ctPor{height:max(26px,5.8cqh);}.ctTS.cmpx5 .ctCol .ctCell,.ctTS.cmpx5 .ctAxis span{height:max(17px,3.8cqh);}}@media (min-width:901px) and (min-height:601px){.ctTS.cmpx4 .ctIt,.ctTS.cmpx4 .ctMark{height:max(80px,11cqh);min-width:max(80px,11cqh);}.ctTS.cmpx5 .ctIt,.ctTS.cmpx5 .ctMark{height:max(68px,9.4cqh);min-width:max(68px,9.4cqh);}}.ctTS.st-set .ctCell,.ctTS.st-set .ctPor{height:max(50px,5.5cqh)!important;}'
 +'@media (orientation:portrait) and (max-width:599px){.ctTS .ctRows{grid-template-columns:repeat(var(--c),minmax(0,1fr)) auto;row-gap:2px;}.ctTS .ctRows.nonum{grid-template-columns:repeat(var(--c),minmax(0,1fr));}.ctTS .ctRows .ctPor{grid-column:1;width:auto!important;height:30px!important;justify-content:flex-start;margin-top:3px;}.ctTS .ctRows .ctLbl{grid-column:2 / -1;text-align:left;align-self:end;}}'
 +'@media (orientation:landscape) and (max-height:600px){.ctTS.st-set .ctCol .ctCell,.ctTS.st-set .ctAxis span{height:max(26px,5.6cqh)!important;}}';
/* crown / leaf, drawn (the MARK set above) */
/* ================= SITE-C-FIX 10/10 - WILLIAM G10 (01:1x, verbatim, all levels): "idk what the speaker button at the top right corner is
   supposed to do> get rid odf it. instead for all actiovities across all levels, make the same skip button that aere there on some of the
   activities so that kids can skip the question reading". Level C, weeks 1-4, every activity screen (Concept Math, Number Skills, Thinking
   Math 1 + 2, Read Aloud): the top-right speaker is gone (c8_tm.css hides #<pfx>_listenBtn) and the Thinking Math 1 Skip button (its class,
   look and >= 48 px box) stands in the speaker's place - mirrored from the Home button - while a question is read; one tap stops the reading
   and the activity goes on exactly as when the reading ends (the voice's own 'ended' path runs: same release, same callbacks). ================= */
function c8SkipBtn(K,id,on,fn,tok){ let b=document.getElementById(id); const home=K&&K.$('homeBtn');
  if(!on&&b&&tok!=null&&b.dataset.tok!==String(tok)) return;   /* a reading only ever hides ITS OWN button (a stale callback of a skipped reading never hides the next one's) */
  if(!b&&on&&home&&home.parentNode){ b=document.createElement('button'); b.type='button'; b.id=id; b.className='m8Listen m8Skip on';
    b.innerHTML='<span>Skip</span><svg viewBox="0 0 24 24"><path d="M5 5l8 7-8 7z"/><path d="M14 5v14"/></svg>'; b.setAttribute('aria-label','Skip the reading'); b.setAttribute('data-m8early','1'); home.parentNode.appendChild(b); }
  if(!b) return; b.onclick=on?(e=>{ e.stopPropagation(); fn(); }):null; b.classList.toggle('on',!!on); b.hidden=!on; if(on) b.dataset.tok=String(tok==null?'':tok);
  if(on&&home){ const hb=home.getBoundingClientRect(), par=(b.offsetParent||b.parentNode).getBoundingClientRect();
    const h=Math.max(48,Math.round(hb.height)); b.style.height=h+'px'; b.style.minWidth=Math.max(64,h)+'px'; b.style.top=Math.round(hb.top-par.top)+'px';
    b.style.right=Math.max(4,Math.round(hb.left-par.left))+'px'; } }
/* every K.ask (the kit's question reading) shows the Skip button while its voice plays */
function c8SkipKit(K){ if(!K||K._c8skip||typeof K.ask!=='function') return K; K._c8skip=true; const ask1=K.ask, id=K.$('homeBtn')?(K.$('homeBtn').id.replace(/_homeBtn$/,'')+'_skipBtn'):'c8_skipBtn';
  K.ask=function(name){ const r=ask1.apply(this,arguments); const n=K.sayNode, seq=K.runSeq, tok='a'+(K._c8tok=(K._c8tok||0)+1);
    if(name&&K.asking&&n&&typeof n.dispatchEvent==='function'){ const live=()=>seq===K.runSeq&&K.asking&&K.sayNode===n;
      c8SkipBtn(K,id,true,()=>{ if(!live()) { c8SkipBtn(K,id,false,null,tok); return; } c8SkipBtn(K,id,false,null,tok); try{ n.pause(); }catch(_){} try{ n.dispatchEvent(new Event('ended')); }catch(_){} },tok);
      const watch=()=>{ const b=document.getElementById(id); if(!b||b.hidden||b.dataset.tok!==tok) return; if(!live()){ c8SkipBtn(K,id,false,null,tok); return; } requestAnimationFrame(watch); }; requestAnimationFrame(watch); }
    return r; };
  return K; }
const CTS=(function(){ let K=null, p=0, score=0, locked=true, stage='', D_=null, kind='', counts={}, placedN=0, totalN=0, markWant='', landed={}; const heard={};   /* SITE-M8-FIX: landed[k] = the dragged pictures, in drop order */
  const $=id=>K.$(id);
  function css(){ if(document.getElementById('sbc_ct_css')) return; const s=document.createElement('style'); s.id='sbc_ct_css'; s.textContent=CT_CSS+CT_SIZE; document.head.appendChild(s); }
  function crop(name){ const b=CT_CROP[name], w=b[2]-b[0], h=b[3]-b[1];
    return '<span class="crop" style="aspect-ratio:'+w+'/'+h+';width:'+(w>=h?'100%':'auto')+';height:'+(w>=h?'auto':'100%')+';background-image:url('+dir()+'poem_1.jpg?v='+D.v+');background-size:'+(1000/w*100).toFixed(2)+'% '+(707/h*100).toFixed(2)+'%;background-position:'+(b[0]/(1000-w)*100).toFixed(2)+'% '+(b[1]/(707-h)*100).toFixed(2)+'%"></span>'; }
  function artW(){ return D_.src1?1:wn(); }
  function icoD(k,j){ const a=(CT_ART[artW()]||{})[k]; if(!a) return ico(k); return ctImg(a.items[(j||0)%a.items.length],artW()); }   // SITE-FIX-BC 10/4: the book's own layer (j = which one of the row)
  function porD(k){ const a=(CT_ART[artW()]||{})[k]; return a?ctImg(a.por,artW()):ico(k); }
  function thing(t){ const f=(CT_ART[4]||{})[t]; return f?ctImg(f,4):crop(t); }
  function pic(c,j){ return D_.hours?thing(c.icon):(j==null?porD(c.k):icoD(c.k,j)); }
  function cat(k){ return D_.cats.find(c=>c.k===k); }
  function qkey(t){ return 'c_w'+wn()+'_ts'+(p+1)+'_'+t+(D_&&D_.src1?'_a':''); }
  function word(x){ return Array.isArray(x)?x[p]||x[0]:x; }
  function poem(){ return (wk().poem||[])[p]||{lines:[]}; }
  function shell(inner,tray){ const pg=poem();
    return '<div class="ctTS st-'+stage+(wn()>=3?' w34':'')+(wn()>=2?' w24':'')+'"><div class="ctStory"><img class="ctPic" id="t8_ctPic" src="'+dir()+'poem_1.jpg?v='+D.v+'" alt=""><div class="ctPoem">'+pg.lines.map(t=>'<span class="pl">'+t+'</span>').join('')+'</div></div>'
      +'<div class="ctMain"><div class="ctGraph" id="t8_ctGraph">'+inner+'</div>'+(tray?'<div class="ctTray" id="t8_ctTray">'+tray+'</div>':'')+'</div></div>'; }
  /* SITE-FIX2-BC 10/6: a chain id - an older chain (the page's lines) can never clear 'asking' while a newer question plays */
  /* SITEBC6 10/7 (William's B review 10:44 'the question reading is too long; make it skippable', ported to Level C WEEKS 3-4 only -
     weeks 1-2 are frozen): while the page lines + question are read, a SKIP button beside the speaker (its look, >= 44 px, marked
     data-m8early so the question guard lets it through) stops the reading at once and opens the board. */
  function skipBtn(on,fn,tok){ c8SkipBtn(K,'ct_skipBtn',on,fn,tok); }   /* SITE-C-FIX 10/10 (William G10): the one shared Skip button (c8SkipBtn) */
  function speakSeq(keys){ const seq=K.runSeq, my=(K._spk=(K._spk||0)+1); let i=0; K.asking=true;
    keys.forEach(k=>{ if(!K.SFX[k]&&hasVoice(k)) K.reg(k, vdir+k+'.mp3', ''); });
    const sk=true, tok='s'+my, stop=()=>{ if(sk) skipBtn(false,null,tok); };   /* SITE-C-FIX 10/10 G10: every week (was wn()>=3) */
    const nxt=()=>{ if(seq!==K.runSeq||my!==K._spk){ stop(); return; } while(i<keys.length&&!hasVoice(keys[i])) i++; if(i>=keys.length){ K.asking=false; stop(); return; } const k=keys[i++]; K.say(k,()=>{ if(seq===K.runSeq) K.later(nxt,180); }); };
    if(sk&&keys.some(hasVoice)){ const watch=()=>{ const b=document.getElementById('ct_skipBtn'); if(!b||b.hidden||b.dataset.tok!==tok) return; if(seq!==K.runSeq||my!==K._spk||!K.asking){ stop(); return; } requestAnimationFrame(watch); }; requestAnimationFrame(watch); }   // the button never outlives its reading (Home / Back / next step)
    if(sk&&keys.some(hasVoice)) skipBtn(true,()=>{ if(seq!==K.runSeq||my!==K._spk) return; i=keys.length; K.sayNode=K.stopSound(K.sayNode); try{ speechSynthesis.cancel(); }catch(_){} K.asking=false; stop(); },tok);
    K.later(nxt,400); }
  /* the graph area for a kind; 'sort' = filled by dragging the pictures in (page 1), 'set' = drawn by tapping / dragging along (page 2) */
  function graphHTML(kd){ const C=D_.cats, cells=D_.cells;
    if(kd==='table') return '<div class="ctRows" style="--c:'+cells+'">'+C.map(c=>'<div class="ctRow zone" data-k="'+c.k+'" style="display:contents"><span class="ctPor">'+pic(c)+'</span><span class="ctLbl">'+c.label+'</span>'
        +Array.from({length:cells},(_,j)=>'<span class="ctCell" data-k="'+c.k+'" data-j="'+j+'"></span>').join('')+'<span class="ctNum" id="t8_ctn_'+c.k+'">'+(D_.hours?'':'0')+'</span></div>').join('')+'</div>';
    if(kd==='picture') return '<div class="ctRows nonum" style="--c:'+cells+'">'+C.map(c=>'<div class="ctRow zone" data-k="'+c.k+'" style="display:contents"><span class="ctPor">'+pic(c)+'</span><span class="ctLbl">'+c.label+'</span>'
        +Array.from({length:cells},(_,j)=>'<span class="ctCell" data-k="'+c.k+'" data-j="'+j+'"></span>').join('')+'</div>').join('')+'</div>';
    if(kd==='bar'||kd==='line') return '<div class="ctCols" style="--n:'+C.length+';--m:'+cells+'"><div class="ctAxis">'+Array.from({length:cells},(_,j)=>'<span>'+(j+1)+'</span>').join('')+'</div>'
        +C.map((c,i)=>'<div class="ctCol '+kd+' zone" data-k="'+c.k+'" style="--bc:'+['#f3b23a','#7fb8e6','#9ccf7a','#e98aa0','#c4a0e0'][i%5]+'">'+Array.from({length:cells},(_,j)=>'<span class="ctCell" data-k="'+c.k+'" data-j="'+j+'"></span>').join('')+'</div>').join('')
        +'<span></span>'+C.map(c=>'<div class="ctColFoot"><span class="ctPor">'+pic(c)+'</span>'+c.label+'</div>').join('')+'</div>'+(kd==='line'?'<svg class="ctLineSvg" id="t8_ctLine"></svg>':'');
    if(kd==='pie'){ let a0=-90, s='<svg class="ctPie" viewBox="-52 -52 104 104">'; const tot=C.reduce((x,c)=>x+c.n,0), fills=['#bcd3f0','#f6c2b8','#cfe6b8','#f8e1a0'];
      C.forEach((c,i)=>{ const a1=a0+360*c.n/tot, r=48, rad=x=>x*Math.PI/180, la=(a1-a0)>180?1:0; const x0=r*Math.cos(rad(a0)), y0=r*Math.sin(rad(a0)), x1=r*Math.cos(rad(a1)), y1=r*Math.sin(rad(a1)), am=rad((a0+a1)/2);
        s+='<path class="sec zone" data-k="'+c.k+'" d="M0 0 L'+x0.toFixed(2)+' '+y0.toFixed(2)+' A'+r+' '+r+' 0 '+la+' 1 '+x1.toFixed(2)+' '+y1.toFixed(2)+' Z" fill="'+fills[i%4]+'"/>'
          +(()=>{ const rl=(c.n/tot<0.16)?35:29; return '<text id="t8_pt_'+c.k+'" class="ptN" x="'+(rl*Math.cos(am)).toFixed(1)+'" y="'+(rl*Math.sin(am)).toFixed(1)+'" text-anchor="middle" dominant-baseline="middle">'+c.label+'</text>'; })(); a0=a1; });   /* SITE-M8-FIX 10/19: every section named from the start */
      return '<div class="ctPieWrap">'+s+'</svg></div>'; }
    return ''; }
  function zones(){ const g=document.getElementById('t8_ctGraph'); return g?[...g.querySelectorAll('.zone')]:[]; }
  /* zones of display:contents rows have no box: use the row's cells */
  function zoneHit(x,y){ const el=document.elementFromPoint(x,y), zz=el&&el.closest?el.closest('#t8_ctGraph .zone'):null; if(zz) return zz;
    for(const z of zones()){ const els=z.style.display==='contents'?[...z.children]:[z]; for(const e of els){ const r=e.getBoundingClientRect(); if(r.width&&x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom) return z; } } return null; }
  function fill(k,n){ const kd=kind, c=cat(k); [...document.querySelectorAll('#t8_ctGraph .ctCell[data-k="'+k+'"]')].forEach(e=>{ const j=Number(e.dataset.j), on=j<n;
      e.classList.toggle('on',on&&kd!=='line'); e.classList.toggle('dot',kd==='line'&&j===n-1);
      e.innerHTML=(on&&(kd==='table'||kd==='picture'))?((landed[k]&&landed[k][j])||pic(c,j)):''; });   /* SITE-M8-FIX 10/19: the cell shows the very picture that was dragged */
    const nm=document.getElementById('t8_ctn_'+k); if(nm) nm.textContent=D_.hours?(n>=c.things.length?c.n+' hours':''):n; if(kd==='line') drawLine(); }
  function drawLine(){ const svg=document.getElementById('t8_ctLine'), g=document.getElementById('t8_ctGraph'); if(!svg||!g) return; const gr=g.getBoundingClientRect(); svg.setAttribute('viewBox','0 0 '+gr.width+' '+gr.height);
    const pts=D_.cats.map(c=>{ const d=document.querySelector('#t8_ctGraph .ctCell.dot[data-k="'+c.k+'"]'); if(!d) return null; const r=d.getBoundingClientRect(); return [(r.left+r.right)/2-gr.left,(r.top+r.bottom)/2-gr.top]; });
    let s=''; for(let i=0;i+1<pts.length;i++) if(pts[i]&&pts[i+1]) s+='<line x1="'+pts[i][0]+'" y1="'+pts[i][1]+'" x2="'+pts[i+1][0]+'" y2="'+pts[i+1][1]+'" stroke="#2a7fd0" stroke-width="3" stroke-linecap="round"/>'; svg.innerHTML=s; }
  function render(){ topCelOff(K); const n=wn(); D_=(CT_SOURCE==='w1'&&n!==1)?Object.assign({},CTDATA[1],{kinds:CTDATA[n].kinds, src1:true}):CTDATA[n]; kind=D_.kinds[p]; counts={}; landed={}; D_.cats.forEach(c=>counts[c.k]=0); placedN=0; locked=false;
    $('ribbon').textContent=CT_KIND[kind]; $('ribbonNote').textContent=''; $('qPre').innerHTML=''; $('ctl').innerHTML='';
    let tray='';
    if(p===0){ stage='sort'; const items=[]; if(D_.hours) D_.cats.forEach(c=>c.things.forEach(t=>items.push([t,c.k]))); else D_.cats.forEach(c=>{ for(let i=0;i<c.n;i++) items.push([c.k,c.k,i]); });
      if(window.M8KIT&&M8KIT.mix){ const mixed=M8KIT.mix.list(items); mixed.forEach((x,i)=>items[i]=x); } else for(let i=items.length-1;i>0;i--){ const j=(i*7+3)%(i+1); const t=items[i]; items[i]=items[j]; items[j]=t; }   /* SITE-A-SHUFFLE 10/21 (William 10/21): a fresh mixed order every time the board opens (seed per page load) */
      { const arr=(its0)=>{ const sn={}, f1=[], f2=[]; its0.forEach(it=>{ if(!sn[it[1]]){ sn[it[1]]=1; f1.push(it); } else f2.push(it); }); return f1.concat(f2); };
        const sc=(a)=>{ let d=0; for(let i=1;i<a.length;i++) if(a[i][1]!==a[i-1][1]) d++; return a.length>1?d/(a.length-1):1; };
        let best=arr(items), bs=sc(best);   /* SITE-FIX-4 item 6 (R7 G11 C p390 0.64): re-mix up to 10x until the tray's reading order changes kind at >= 0.7 of its neighbours */
        for(let tr=0;tr<10&&bs<0.7&&window.M8KIT&&M8KIT.mix;tr++){ const m2=M8KIT.mix.list(items.slice()); const c=arr(m2), s=sc(c); if(s>bs){ best=c; bs=s; } }
        items.length=0; best.forEach(x=>items.push(x)); }   /* SITE-FIX-C-R6 10/21: one card of every kind first, so the first cards in sight always show every kind (R04 W4 p390) */
      totalN=items.length; tray=items.map((it,i)=>'<span class="ctIt" data-k="'+it[1]+'" data-t="'+it[0]+'" id="t8_ct'+i+'">'+(D_.hours?thing(it[0]):icoD(it[0],it[2]))+'</span>').join('');
      if(D_.byType){ const one=(it,i)=>'<span class="ctIt" data-k="'+it[1]+'" data-t="'+it[0]+'" id="t8_ct'+i+'">'+icoD(it[0],it[2])+'</span>';   /* SITE-M8-FIX 10/19: one stack per type, the graph's column order */
        tray=D_.cats.map(c=>'<span class="ctStk" data-k="'+c.k+'">'+items.map((it,i)=>it[1]===c.k?one(it,i):'').join('')+'<b class="ctStkN"></b><span class="ctStkL">'+c.label+'</span></span>').join(''); }
      $('qAsk').innerHTML=D_.hours?'Drag each thing into its <b>routine</b> in the table.':('Drag each '+D_.what+' into the <b>'+CT_KIND[kind].toLowerCase()+'</b>.'); }
    else { stage=kind==='pie'?'pie':'set';
      if(kind==='pie'){ tray=D_.cats.map(c=>'<span class="ctTag" data-k="'+c.k+'" id="t8_tag_'+c.k+'"><span class="ctPor">'+pic(c)+'</span>'+c.label+' '+c.n+(D_.hours?' h':'')+'</span>').join(''); totalN=D_.cats.length;
        pieTags=tray; tray='<!--m8-->';   /* SITE-M8-FIX 10/19: the labels stand around the pie (pieSides), the tray stays for the crown / leaf */
        $('qAsk').innerHTML=(D_.hours?'The day has 24 hours. ':'')+'Drag each label onto its part of the <b>pie chart</b>.'; }
      else { tray='<span class="ctLbl">'+D_.cats.map(c=>(kind==='bar'||kind==='line')?(String(c.label).replace(/ /g,'&nbsp;')+'&nbsp;<b>'+c.n+'</b>'):(c.label+' <b>'+c.n+'</b>')).join(' &middot; ')+'</span>'; totalN=D_.cats.length;   /* SITE-C-FIX 10/10: a bar / line graph's numbers line breaks only between the pairs (QA2-C34 F-W3-2) */
        $('qAsk').innerHTML=kind==='line'?'Use the numbers. Tap to put each <b>dot</b> at its number.':kind==='bar'?'Use the numbers. Tap to make each <b>bar</b> as tall as its number.':'Use the numbers. Tap the boxes to draw each row.'; } }
    PDRAG.cancel(); $('zone').innerHTML=shell(graphHTML(kind),tray);
    if(stage==='sort'&&D_.byType){ const tr=document.getElementById('t8_ctTray'); if(tr) tr.classList.add('byType'); stkCss(); stacks(); }
    if(stage==='sort') [...document.querySelectorAll('#t8_ctTray .ctIt')].forEach(it=>PDRAG.wire(it,zones,dropSort,zoneHit));
    if(stage==='pie'){ pieSides(); [...document.querySelectorAll('#t8_ctGraph .ctTag')].forEach(it=>PDRAG.wire(it,zones,dropPie,zoneHit)); }
    if(stage==='set') wireSet();
    K.resetHeroes();
    fit(); K.later(fit,120); K.later(fit,600); $('zone').querySelectorAll('img').forEach(im=>{ if(!im.complete) im.addEventListener('load',()=>K.later(fit,30),{once:true}); });
    K.later(fit,1500); try{ if(document.fonts&&document.fonts.ready) document.fonts.ready.then(()=>K.later(fit,30)); }catch(_){}   // SITE-FIX2-BC 10/5: re-fit once the web font has loaded (the poem lines re-wrap taller)
    /* G4 (QA2-V5 F01): the page's words and the question are read ONCE per problem per session - going back and forth reads nothing;
       the speaker button (top right) replays the question on purpose */
    const q=qkey('q'); if(hasVoice(q)&&!K.SFX[q]) K.reg(q, vdir+q+'.mp3', '');
    const cv=qkey('c'); if(hasVoice(cv)&&!K.SFX[cv]) K.reg(cv, vdir+cv+'.mp3', '');   // SITE-FIX-BC 10/4: the celebration voice was never registered (it played nothing)
    const keys=(!K.firstAsk||K.firstAsk('tm1|w'+n+'|p'+p))?poem().lines.map((t,i)=>'w'+n+'_read_'+(p+1)+'_'+(i+1)).concat([q]):[]; heard['w'+n+'p'+p]=1;
    if(K.setListen) K.setListen(hasVoice(q)?q:null); speakSeq(keys); }
  /* SITE-FIX-BC 10/4 (QA2-V5 F04/F05): the board fits itself on the real screen - every card whole, none on a hero (M8KIT.fitTS) */
  let fitRes=null;
  function fit(sm){ const z=$('zone'), ts=z&&z.querySelector('.ctTS'); if(!ts||!window.M8KIT||!M8KIT.fitTS) return; ts.classList.toggle('ctSm',!!sm);
    /* SITE-M8-FIX 10/19: a byType tray - its four stacks at a modest size make the board compact as before (fitTS), but are never decked
       (no tray handed over); fitStacks then grows them into the room that is left */
    const bt=document.querySelector('#t8_ctTray.byType'); if(bt){ bt.style.setProperty('--stkW',(window.innerWidth>=1600?210:window.innerHeight<500?52:72)+'px'); ['width','max-width','margin-left'].forEach(q=>bt.style.removeProperty(q)); bt.classList.add('noLbl'); }
    fitRes=M8KIT.fitTS({pad:z.closest('.pad')||z.parentNode, ts:ts, tray:(bt||stage==='pie')?null:document.getElementById('t8_ctTray'), items:bt?'.ctTray.byType .ctStk':'.ctIt:not(.placed),.ctTag:not(.placed)', keep:[ts.querySelector('.ctStory'), document.getElementById('t8_ctGraph')],
      compact:n=>{ if(n>5) return false;
        /* SITE-FIX2-BC 10/6: the two extra steps (smaller boxes and cards) are used only when the graph itself, or ONE card under it, does not fit -
           otherwise the cards wait in the '+N' pile and the graph rows keep their size */
        if(n>=4){ const pd=z.closest('.pad')||z.parentNode, pb=pd.getBoundingClientRect().bottom-4, g=document.getElementById('t8_ctGraph'), tr=document.getElementById('t8_ctTray'), it=tr&&tr.querySelector('.ctIt:not(.placed),.ctTag:not(.placed)');
          const gOut=g&&g.getBoundingClientRect().bottom>pb, cOut=tr&&it&&(tr.getBoundingClientRect().top+it.getBoundingClientRect().height+4>pb); if(!gOut&&!cOut) return false; }
        ts.classList.remove('cmp1','cmp2','cmp3','cmpx4','cmpx5');   /* SITE-FIX2-BC 10/5: 'no further step' must not undo the last step */ if(n) ts.classList.add('cmp'+Math.min(n,3)); if(n>=4) ts.classList.add('cmpx4'); if(n>=5) ts.classList.add('cmpx5'); return true; }});
    if(!sm&&!bt&&stage==='sort'){ const its=[...document.querySelectorAll('#t8_ctTray .ctIt:not(.placed)')], ks=new Set(its.map(e=>e.dataset.k)), vs=new Set(its.filter(e=>{ const r=e.getBoundingClientRect(); return r.width>=30&&r.height>=30&&r.left>=-2&&r.top>=-2&&r.right<=window.innerWidth+2&&r.bottom<=window.innerHeight+2&&getComputedStyle(e).display!=='none'; }).map(e=>e.dataset.k));
      if(ks.size>1&&vs.size<ks.size){ fit(true); const vs2=new Set([...document.querySelectorAll('#t8_ctTray .ctIt:not(.placed)')].filter(e=>e.getBoundingClientRect().width>=30&&getComputedStyle(e).display!=='none').map(e=>e.dataset.k)); if(vs2.size<=vs.size) fit(false); return; } }   /* SITE-FIX-BC-R5: kind-fit step */
    lblClear(); if(kind==='line') drawLine(); fitStacks(); pieText();
    if(!sm&&bt&&window.innerHeight<600&&window.innerWidth>window.innerHeight){ const tb=bt.getBoundingClientRect().bottom; if(tb>window.innerHeight-2){ fit(true); const tb2=bt.getBoundingClientRect().bottom; if(tb2>=tb) fit(false); } } }   /* SITE-FIX-BC-R5: stacks cut at the bottom of a short landscape screen: the story picture steps aside (ctSm) */
  /* SITE-M8-FIX 10/19 (William 10/18 on C W4: every label seen, around the pie; every section named) */
  let pieTags='';
  function pieSides(){ const w=document.querySelector('#t8_ctGraph .ctPieWrap'), svg=w&&w.querySelector('.ctPie'); if(!w||!svg||!pieTags) return;
    if(!document.getElementById('m8fix_pie_css')){ const s=document.createElement('style'); s.id='m8fix_pie_css';
      s.textContent='#t8_ctGraph .ctPieWrap.sides{display:flex;flex-direction:row;align-items:center;justify-content:center;gap:10px;}'
        +'#t8_ctGraph .ctPieSide{display:flex;flex-direction:column;gap:8px;align-items:stretch;flex:0 0 auto;}'
        +'#t8_ctGraph .ctPieSide .ctTag{white-space:nowrap;}#t8_ctGraph .ctPieSide .ctTag.placed{display:flex!important;visibility:hidden!important;}'   /* a placed label keeps its place: the pie never moves under the next drag */
        +'#t8_ctTray:empty{display:none;}'
        +'@media (orientation:portrait){#t8_ctGraph .ctPieWrap.sides{display:grid;grid-template-columns:auto auto;justify-content:center;align-items:start;gap:6px;}'
        +'#t8_ctGraph .ctPieWrap.sides .ctPieSide{gap:6px;}#t8_ctGraph .ctPieWrap.sides .ctPie{grid-column:1 / span 2;justify-self:center;order:3;}}'
        +'#t8_ctGraph .ctPieWrap.sides .ctPie{flex:0 0 auto;}#t8_ctGraph .ctPieWrap.sides.stackpie{display:grid;grid-template-columns:auto auto;justify-content:center;align-items:start;gap:6px;}#t8_ctGraph .ctPieWrap.sides.stackpie .ctPieSide{gap:6px;}#t8_ctGraph .ctPieWrap.sides.stackpie .ctPie{grid-column:1 / span 2;justify-self:center;order:3;width:176px;}';
      document.head.appendChild(s); }
    const t=document.createElement('div'); t.innerHTML=pieTags; const tags=[...t.children], L=document.createElement('div'), R=document.createElement('div');
    L.className='ctPieSide L'; R.className='ctPieSide R'; tags.forEach((e,i)=>(i<Math.ceil(tags.length/2)?L:R).appendChild(e));
    w.insertBefore(L,svg); w.appendChild(R); w.classList.add('sides'); }
  function pieText(){ const svg=document.querySelector('#t8_ctGraph .ctPie'); if(!svg) return; const wrap=svg.parentNode; if(wrap&&wrap.classList&&wrap.classList.contains('sides')){ wrap.classList.remove('stackpie'); if(svg.getBoundingClientRect().width<150) wrap.classList.add('stackpie'); }   /* SITE-FIX-BC 10/20: a squeezed pie (tv960: 55 px, names 7 px) goes under its labels at 176 px */
    const W=svg.getBoundingClientRect().width; if(!W) return;
    const floor=window.innerWidth>=1600?24:12, u=Math.min(13,Math.max(7,Math.ceil(floor*104/W*10)/10));   /* the drawn letters at least the floor */
    svg.querySelectorAll('text').forEach(t=>t.style.setProperty('font-size',u+'px')); }
  /* SITE-M8-FIX 10/19 (William 10/18 on C W3: the moons per type, clearly seen): the type stacks of a byType sort tray */
  function stkCss(){ if(document.getElementById('m8fix_stk_css')) return; const s=document.createElement('style'); s.id='m8fix_stk_css';
    s.textContent='.ctTray.byType{display:flex;flex-wrap:wrap;justify-content:center;align-items:flex-start;gap:var(--stkG,6px);margin-left:auto;margin-right:auto;}'
     +'.ctTray.byType .ctStk{position:relative;display:flex;flex-direction:column;align-items:center;width:var(--stkW,96px);flex:0 0 auto;}'
     +'.ctTray.byType .ctStk .ctIt{width:100%!important;min-width:0!important;height:auto!important;min-height:48px!important;padding:0!important;}'
     +'.ctTray.byType .ctStk .ctIt img{width:100%!important;height:auto!important;max-width:none!important;max-height:none!important;}'
     +'.ctTray.byType .ctUnder{display:none!important;}'
     +'.ctTray.byType .ctStkN{position:relative;order:-1;align-self:flex-end;margin:0 0 2px 0;z-index:3;min-width:24px;height:24px;padding:0 5px;box-sizing:border-box;border-radius:12px;background:#e2762a;color:#fff;font:800 15px/24px Baloo,system-ui,sans-serif;text-align:center;box-shadow:0 1px 3px rgba(0,0,0,.25);pointer-events:none;}'
     +'.ctTray.byType .ctStkN:empty{display:none;}@media (min-width:1600px){.ctTray.byType .ctStkN{min-width:36px;height:36px;border-radius:18px;font-size:24px;line-height:36px;}}'
     +'.ctTray.byType .ctStkL{display:block;width:100%;margin-top:3px;text-align:center;font-weight:800;color:#5b4a2e;font-size:var(--stkF,14px);line-height:1.15;}'
     +'.ctTray.byType .ctStk.empty::before{content:"";display:block;width:100%;aspect-ratio:var(--stkA,1.15);box-sizing:border-box;border:2px dashed #d6c49a;border-radius:10px;}'
     +'.ctTray.byType .ctStk.empty .ctStkL{opacity:.45;}.ctTray.byType.noLbl .ctStkL{display:none;}';
    document.head.appendChild(s); }
  function stacks(){ document.querySelectorAll('#t8_ctTray.byType .ctStk').forEach(st=>{ const left=[...st.querySelectorAll('.ctIt')].filter(e=>!e.classList.contains('placed'));
      st.querySelectorAll('.ctIt').forEach(e=>e.classList.toggle('ctUnder',e!==left[0]&&!e.classList.contains('placed')));
      st.classList.toggle('empty',!left.length); const b=st.querySelector('.ctStkN'); if(b) b.textContent=left.length>1?String(left.length):''; }); }
  function fitStacks(){ const tr=document.getElementById('t8_ctTray'); if(!tr||!tr.classList.contains('byType')) return; const z=$('zone'), pad=z&&(z.closest('.pad')||z.parentNode); if(!pad) return;
    const P=pad.getBoundingClientRect(), il=P.left+(pad.clientLeft||0)+2, ir=Math.min(il+pad.clientWidth-4,window.innerWidth-1), ib=Math.min(P.top+(pad.clientTop||0)+pad.clientHeight-2,window.innerHeight-1);
    const T=tr.getBoundingClientRect().top, H=Math.max(40,ib-T-4), heroes=[...pad.querySelectorAll('img[id*=hero],video[id*=hero]')].filter(h=>{ const r=h.getBoundingClientRect(); return r.width>4&&getComputedStyle(h).opacity>0.05&&getComputedStyle(h).visibility!=='hidden'; }).map(h=>{ const r=h.getBoundingClientRect(); return {l:r.left,t:r.top,r:r.right,b:r.bottom}; });   /* the hero pictures' whole boxes (B04), not only their drawn pixels */ let x0=il, x1=ir; const pr=(tr.parentNode||pad).getBoundingClientRect(), cx=(pr.left+pr.right)/2;   /* the tray is centred in its own column */
    heroes.forEach(h=>{ if(h.b>T&&h.t<T+H){ if((h.l+h.r)/2<cx) x0=Math.max(x0,h.r+4); else x1=Math.min(x1,h.l-4); } });
    const Wd=Math.max(120,x1-x0), im=tr.querySelector('.ctIt:not(.placed):not(.ctUnder) img'), a=(im&&im.naturalWidth)?im.naturalWidth/im.naturalHeight:1.15;
    const tv=window.innerWidth>=1600, f=tv?24:(H<200?12:14), g=tv?12:6, nS=tr.querySelectorAll('.ctStk').length||4;
    const BH=tv?40:28;   /* SITE-FIX-BC-R4: the count badge sits in its own row above the card (outside the picture box) */
    const size=(Lh)=>{ let best=0, bc=nS; [nS,Math.ceil(nS/2)].forEach(cols=>{ const rows=Math.ceil(nS/cols), w=Math.min((Wd-(cols-1)*g)/cols, ((H-rows*(Lh+BH)-(rows-1)*g)/rows)*a, tv?260:170); if(w>best+0.5){ best=w; bc=cols; } }); return [best,bc]; };
    /* the type's name under its stack while the card stays big; where room is short the name goes (each card prints its own name and the graph's columns name the types) and the card grows */
    const withL=size(2*Math.ceil(f*1.15)+3), noL=size(0), useL=withL[0]>=(tv?150:96)&&withL[0]>=0.8*noL[0]; let best=useL?withL[0]:noL[0], bc=useL?withL[1]:noL[1]; tr.classList.toggle('noLbl',!useL);
    best=Math.max(52,Math.floor(best)); tr.style.setProperty('--stkW',best+'px'); tr.style.setProperty('--stkG',g+'px'); tr.style.setProperty('--stkF',f+'px'); tr.style.setProperty('--stkA',a.toFixed(3));
    const tw=bc*best+(bc-1)*g+8; tr.style.setProperty('max-width',tw+'px'); tr.style.setProperty('width',tw+'px'); let L0=pr.left+(pr.width-tw)/2; L0=Math.min(Math.max(L0,x0),Math.max(x0,x1-tw)); tr.style.setProperty('margin-left',Math.round(L0-pr.left)+'px'); }   /* centred on its column, may reach past it into free room */
  /* SITE-C-FIX 10/10 (QA2-C34 F-W3-2 + the week-2 regression rows): the numbers line of a bar / line graph's 'set' step stays clear of
     the heroes - where a hero's drawn body stands beside the line, the line keeps a 6 px margin to it and wraps between its number pairs */
  function lblClear(){ const tr=document.getElementById('t8_ctTray'), lb=tr&&tr.querySelector('.ctLbl'); if(!lb||stage!=='set'||(kind!=='bar'&&kind!=='line')) return;
    lb.style.removeProperty('margin-left'); lb.style.removeProperty('margin-right'); const z=$('zone'), pad=z&&(z.closest('.pad')||z.parentNode);
    const hs=(pad&&window.M8KIT&&M8KIT.heroBoxes)?M8KIT.heroBoxes(pad):[]; let ml=0, mr=0;
    for(let i=0;i<4;i++){ const r=lb.getBoundingClientRect(); let l=0, rt=0;
      hs.forEach(h=>{ if(h.b<=r.top+1||h.t>=r.bottom-1) return; if((h.l+h.r)/2<(r.left+r.right)/2) l=Math.max(l,h.r+6-r.left); else rt=Math.max(rt,r.right-(h.l-6)); });
      if(l<=0.5&&rt<=0.5) break; ml+=Math.max(0,Math.ceil(l)); mr+=Math.max(0,Math.ceil(rt)); lb.style.marginLeft=ml+'px'; lb.style.marginRight=mr+'px'; } }
  function dropSort(it,z){ if(locked||stage!=='sort'){ PDRAG.back(it); return; } K.play('tap');
    if(it.dataset.k!==z.dataset.k){ K.play('wrong'); PDRAG.back(it); return; }
    { const pc=it.querySelector('img,svg'); (landed[z.dataset.k]=landed[z.dataset.k]||[])[counts[z.dataset.k]]=pc?pc.outerHTML:null; }   /* SITE-M8-FIX 10/19 */
    it.classList.add('placed'); counts[z.dataset.k]++; fill(z.dataset.k,counts[z.dataset.k]); K.play('pop'); placedN++; stacks(); fit();
    if(placedN>=totalN) toMark(); }
  function dropPie(it,z){ if(locked||stage!=='pie'){ PDRAG.back(it); return; } K.play('tap');
    if(it.dataset.k!==z.dataset.k){ K.play('wrong'); PDRAG.back(it); z.classList.remove('ctWrong'); void z.getBoundingClientRect(); return; }
    it.classList.add('placed'); const c=cat(it.dataset.k); const t=document.getElementById('t8_pt_'+c.k); if(t){ t.removeAttribute('dominant-baseline'); t.innerHTML='<tspan x="'+t.getAttribute('x')+'" dy="-0.15em">'+c.label+'</tspan><tspan x="'+t.getAttribute('x')+'" dy="1.1em">'+c.n+(D_.hours?' hours':'')+'</tspan>'; } z.classList.add('ok'); K.play('pop'); placedN++; fit();
    if(placedN>=totalN) toMark(); }
  /* page 2 (picture / bar / line): tap a box (or drag along the row / up the column) to set that row's number; the right number locks
     the row green; a number past the table's shakes the row and clears it */
  function wireSet(){ const g=document.getElementById('t8_ctGraph'); let dn=false;
    const at=e=>{ const el=document.elementFromPoint(e.clientX,e.clientY); return el&&el.closest?el.closest('#t8_ctGraph .ctCell'):null; };
    const setTo=(cell)=>{ if(!cell||locked||stage!=='set') return; const k=cell.dataset.k; if(counts[k]===cat(k).n&&g.querySelector('.zone[data-k="'+k+'"]').classList.contains('ok')) return; const v=Number(cell.dataset.j)+1; if(v===counts[k]) return; counts[k]=v; fill(k,v); K.play('tap'); };
    const judge=()=>{ D_.cats.forEach(c=>{ const z=g.querySelector('.zone[data-k="'+c.k+'"]'); if(z.classList.contains('ok')) return;
        if(counts[c.k]===c.n){ z.classList.add('ok'); K.play('pop'); } else if(counts[c.k]>c.n){ K.play('wrong'); const els=z.style.display==='contents'?[...z.children]:[z]; els.forEach(e=>{ e.classList.remove('ctWrong'); void e.offsetWidth; e.classList.add('ctWrong'); }); counts[c.k]=0; fill(c.k,0); } });
      if(D_.cats.every(c=>g.querySelector('.zone[data-k="'+c.k+'"]').classList.contains('ok'))) toMark(); };
    /* SITE-FIX2-BC 10/5 (QA2-V6 V6-01): the graph takes taps ONLY in its own 'set' step - a tap on the graph during the crown / leaf
       step (or after the win) is ignored, so it can never re-run toMark() (question re-asked, a second crown, the tray redrawn) */
    g.addEventListener('pointerdown',e=>{ if(locked||stage!=='set') return; const c=at(e); if(!c) return; e.preventDefault(); dn=true; setTo(c); });
    g.addEventListener('pointermove',e=>{ if(!dn) return; if(stage!=='set'){ dn=false; return; } const c=at(e); if(c) setTo(c); });
    const up=()=>{ if(!dn) return; dn=false; if(stage==='set'&&!locked) judge(); }; g.addEventListener('pointerup',up); g.addEventListener('pointercancel',up); g.addEventListener('pointerleave',up); }
  function toMark(){ if(stage!=='sort'&&stage!=='pie'&&stage!=='set') return;   /* SITE-FIX2-BC 10/5 (V6-01): once per problem, only from a filling step */
    stage='mark'; markWant='most'; const seq=K.runSeq; locked=true; K.play('correct');   /* SITE-C-FIX2 10/10 (QA2-C34c F-W3-1): the board keeps its filling-step layout (st-set / st-sort / st-pie) until askMark redraws the tray - the numbers line never moves during the 600 ms hand-over */
    K.later(()=>{ if(seq!==K.runSeq) return; locked=false; askMark(); },600); }
  function askMark(){ const most=markWant==='most', w=most?D_.most:word(D_.least), m=most?'crown':'leaf';
    $('qAsk').innerHTML=(D_.hours?('Which activity takes the <b>'+w+'</b>?'):('Which group has the <b>'+w+'</b>?'))+' Drag the '+m+' onto it.';
    PDRAG.cancel();   /* SITE-FIX2-BC 10/5 (V6-01): a drag in flight is finished cleanly before the tray is redrawn */
    { const ts=document.querySelector('#t8_zone .ctTS'); if(ts) ts.classList.remove('st-set','st-sort','st-pie'); }   /* SITE-C-FIX2 10/10: the layout changes in the same frame as the tray (the old numbers line is gone when it does) */
    const tr=document.getElementById('t8_ctTray'); if(tr){ tr.innerHTML='<span class="ctIt ctMark" id="t8_ctMark" data-m8early="1" data-k="__'+m+'">'+MARK[m==='crown'?'crown':'leaf']+'</span>'; PDRAG.wire(document.getElementById('t8_ctMark'),zones,dropMark,zoneHit); }
    const mk=qkey(most?'most':'least'); if(hasVoice(mk)&&!K.SFX[mk]) K.reg(mk, vdir+mk+'.mp3', ''); if(K.setListen) K.setListen(hasVoice(mk)?mk:null);
    fit(); speakSeq((!K.firstAsk||K.firstAsk('tm1|w'+wn()+'|p'+p+'|'+markWant))?[mk]:[]); }   // SITE-FIX-BC 10/4: each step's question once per session (G4)
  function target(most){ return D_.cats.reduce((a,c)=>(most?c.n>a.n:c.n<a.n)?c:a).k; }
  function dropMark(it,z){ if(locked||stage!=='mark'){ PDRAG.back(it); return; } K.play('tap'); const most=markWant==='most';
    if(z.dataset.k!==target(most)){ K.play('wrong'); PDRAG.back(it); return; }
    it.classList.add('placed'); K.play('pop'); const els=z.style.display==='contents'?[...z.children]:[z]; const host=z.matches('path')?null:els[els.length-1];
    if(!host) z.classList.add('ok'), z.setAttribute('stroke-width','4');
    if(host) host.insertAdjacentHTML('beforeend','<span class="ctBadge" style="display:inline-flex;width:clamp(18px,3vh,28px);vertical-align:middle">'+MARK[most?'crown':'leaf']+'</span>');
    if(kind==='line') drawLine();
    /* SITEBC 10/6 (director 18:40: the FIRST real touch drag places the item at every size, 3G included): the crown / leaf may be
       dragged while its question still plays (data-m8early lets its pointerdown past the 9/16 tap guard); the drop lands at once and
       the next step (the 'least' question / the celebration) waits until the question has been heard to its end - nothing cuts it. */
    locked=true; if(most) markWant='least';
    afterHeard(most?()=>{ locked=false; askMark(); }:win); }
  function afterHeard(fn){ const seq=K.runSeq, go=()=>{ if(seq!==K.runSeq) return; if(K.asking){ K.later(go,150); return; } fn(); }; go(); }
  function win(){ locked=true; stage='won'; score++; K.litStars(score); K.play('correct'); const seq=K.runSeq, C=D_.cats, mo=cat(target(true)), le=cat(target(false));
    const l1=p===0?('The <b>'+CT_KIND[kind].toLowerCase()+'</b> is done!'):('The <b>'+CT_KIND[kind].toLowerCase()+'</b> shows the same numbers!');
    const l2=D_.hours?('<b>'+mo.label+'</b> is the longest. <b>'+le.label+'</b> is the shortest.'):('The <b>'+mo.plural+'</b> '+(mo.plural==='body'?'is':'are')+' the most. The <b>'+le.plural+'</b> '+(le.plural==='body'?'is':'are')+' the '+word(D_.least)+'.');
    if(p===1){ const pic_=document.getElementById('t8_ctPic'); if(pic_) pic_.src=dir()+'poem_2.jpg?v='+D.v; }   // the book's own graph page, shown when the child's graph is done
    K.later(()=>{ if(seq!==K.runSeq) return; preTop(K); K.celebrate(qkey('c'), PRAISE[(p+wn())%4], '<span class="ln">'+l1+'</span><span class="ln">'+l2+'</span>', ()=>{ topCelOff(K); p++; if(p<2) render(); else endOrNext(K,'tab8','T',2,score); }); topCel(K); },700); }
  window.addEventListener('resize',()=>{ if(kind==='line') drawLine(); if(K&&$('zone')&&$('zone').querySelector('.ctTS')) K.later(fit,60); });
  return { start(k){ K=k; css(); p=0; score=0; locked=true; stage='';
      document.querySelector('#t8_app .title').textContent='Thinking Math'; $('app').classList.add('orange'); K.preloadHeroes(); K.buildStars(2); K.litStars(0);
      $('zone').innerHTML=''; $('ctl').innerHTML=''; $('qPre').innerHTML=''; $('qAsk').innerHTML=''; const seq=K.runSeq; present(K,'tabT',()=>{ if(seq===K.runSeq) render(); }); },
    pie(){ const svg=document.querySelector('#t8_ctGraph .ctPie'); if(!svg) return null; const M=svg.getScreenCTM(), o={}; D_.cats.forEach(c=>{ const t=document.getElementById('t8_pt_'+c.k); const pt=svg.createSVGPoint(); pt.x=Number(t.getAttribute('x')); pt.y=Number(t.getAttribute('y')); const q=pt.matrixTransform(M); o[c.k]=[q.x,q.y]; }); return o; },
    state(){ return D_?{fit:fitRes, qkey:qkey('q'), problem:p, kind:kind, stage:stage, locked:locked, mark:markWant, counts:Object.assign({},counts), need:Object.fromEntries(D_.cats.map(c=>[c.k, D_.hours&&p===0?c.things.length:c.n])), cats:D_.cats.map(c=>({k:c.k,n:c.n,label:c.label})), most:target(true), least:target(false), placed:placedN, total:totalN}:null; } }; })();
/* true pointer drag (touch, pen and mouse) - no tap-then-tap path (William 10/3: "make it truly drag and drop") */
const PDRAG=(function(){
  function zoneAt(x,y,zs){ for(const z of zs){ const r=z.getBoundingClientRect(); if(r.width&&x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom) return z; } return null; }
  function back(el){ el.classList.remove('sbcBack'); void el.offsetWidth; el.classList.add('sbcBack'); setTimeout(()=>el.classList.remove('sbcBack'),400); }
  function hov(zs,z){ zs.forEach(q=>{ const els=q.style&&q.style.display==='contents'?[...q.children]:[q]; els.forEach(e=>e.classList.toggle('hover',q===z)); q.classList.toggle('hover',q===z); }); }
  /* SITE-FIX2-BC 10/5 (QA2-V6 V6-01): ONE live drag at a time, known to the kit. cancel() ends it cleanly (the ghost goes, the card
     returns to its place) - every board redraw calls it first, and so does leaving the screen; and if the card under the finger is
     ever taken out of the page mid-drag, the next pointer event (or the lost capture) clears the ghost - nothing stays on screen. */
  let live=null;
  function cancel(){ const L=live; live=null; if(!L) return; try{ L.kill(); }catch(_){} }
  ['pointerup','pointercancel','pointermove','lostpointercapture'].forEach(t=>window.addEventListener(t,()=>{ if(live&&!live.item.isConnected) cancel(); },true));
  function wire(item,getZones,onDrop,hit){ let g=null,id=null,ox=0,oy=0; const find=(x,y)=>hit?hit(x,y):zoneAt(x,y,getZones());
    const kill=()=>{ if(g){ g.remove(); g=null; } id=null; item.classList.remove('sbcLift'); try{ hov(getZones(),null); }catch(_){} };
    item.addEventListener('pointerdown',e=>{ if(item.classList.contains('placed')||g) return; if(e.pointerType==='mouse'&&e.button!==0) return; e.preventDefault();
      cancel(); id=e.pointerId; try{ item.setPointerCapture(id); }catch(_){} const r=item.getBoundingClientRect(); ox=e.clientX-r.left; oy=e.clientY-r.top;
      g=document.createElement('div'); g.className='sbcGhost'; g.innerHTML=item.innerHTML; g.querySelectorAll('.m8DeckN').forEach(x=>x.remove()); g.style.width=r.width+'px'; g.style.height=r.height+'px'; g.style.left=r.left+'px'; g.style.top=r.top+'px';
      document.body.appendChild(g); item.classList.add('sbcLift'); live={item:item,id:id,kill:kill}; });
    item.addEventListener('pointermove',e=>{ if(!g||e.pointerId!==id) return; g.style.left=(e.clientX-ox)+'px'; g.style.top=(e.clientY-oy)+'px'; hov(getZones(),find(e.clientX,e.clientY)); });
    const end=(e,cancelled)=>{ if(!g||e.pointerId!==id) return; const z=cancelled?null:find(e.clientX,e.clientY); hov(getZones(),null);
      g.remove(); g=null; if(live&&live.item===item) live=null; item.classList.remove('sbcLift'); if(z) onDrop(item,z); else back(item); };
    item.addEventListener('pointerup',e=>end(e,false)); item.addEventListener('pointercancel',e=>end(e,true));
    item.addEventListener('lostpointercapture',e=>{ if(g&&e.pointerId===id&&!item.isConnected) cancel(); });
    item.addEventListener('dragstart',e=>e.preventDefault()); }
  return { wire, back, cancel, live:()=>!!live }; })();

/* ================= SITE-BC 10/3: THINKING MATH 2 = THE TIMES TABLE (C3) =================
   William 10/3: "C8 심화문제의 두번째 type ... 구구단 하듯이. W1은 말 (혹은 다른 동물) 버튼이 2~9까지 있어서 아래에, 하나씩 클릭하면 위에
   보기에 2x2=4 2x3=6 뭐 이런식으로 나오도록"; W1 = the 2 and 3 times tables, W2 = 4 and 5, W3 = 6 and 7, W4 = 8 and 9.
   One table per round (two rounds): eight animal buttons 2..9 along the bottom; each tap writes that fact above, in order, like
   reciting the table; when all eight are said the table is celebrated. Fact voices (tt_<t>_<k>: "Two times three is six.") are
   voice pending. */
function nw(n){ if(n<=40) return NUMW[n]; const T=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety']; return T[Math.floor(n/10)]+(n%10?'-'+NUMW[n%10]:''); }
function ttNoun(a){ return (a==='star'||a==='circle')?'shape':(a==='full'||a==='new')?'moon':(a==='bee'||a==='wing')?'bee':'animal'; }
const TTAB={1:[[2,'horse'],[3,'deer']],2:[[4,'bee'],[5,'wing']],3:[[6,'full'],[7,'new']],4:[[8,'star'],[9,'circle']]};
const TT_CSS='.ttWrap{display:flex;flex-direction:column;gap:5px;width:100%;max-width:800px;margin:0 auto;align-items:stretch;}'
 +'.ttNow{font-family:"Baloo",sans-serif;font-size:34px;color:#b0401a;text-align:center;min-height:1.2em;line-height:1.15;}'
 +'.ttList{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:2px 10px;font-family:"Baloo",sans-serif;font-size:17px;color:#4a3a1e;background:#fffdf6;border:2px solid #e2d2a8;border-radius:12px;padding:4px 10px;}'
 +'.ttList span{opacity:.35;white-space:nowrap;text-align:center;}.ttList span.on{opacity:1;}.ttList span.now{color:#b0401a;}'
 +'.ttBtns{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px;padding:0 4px;}'
 +'.ttBtn{display:flex;flex-direction:row;align-items:center;justify-content:center;gap:3px;min-height:52px;min-width:44px;border-radius:12px;border:3px solid #e2b04a;background:#fff8e2;font-family:"Baloo",sans-serif;font-size:22px;color:#7a3a12;cursor:pointer;padding:2px;}'
 +'.ttBtn .m8Ico,.ttBtn svg{width:30px;height:30px;object-fit:contain;}.ttBtn.done{background:#e6f6ea;border-color:#2e9a62;}'
 +'@media (min-width:901px) and (min-height:601px){.ttNow{font-size:56px;}.ttList{grid-template-columns:repeat(4,minmax(0,1fr));font-size:24px;}.ttBtns{grid-template-columns:repeat(8,minmax(0,1fr));}.ttBtn{flex-direction:column;min-height:96px;font-size:28px;}.ttBtn .m8Ico,.ttBtn svg{width:48px;height:48px;}}'
 +'@media (orientation:landscape) and (max-height:600px){.ttWrap{max-width:600px;}.ttNow{font-size:28px;}.ttList{grid-template-columns:repeat(4,minmax(0,1fr));font-size:13px;padding:2px 6px;}.ttBtns{grid-template-columns:repeat(8,minmax(0,1fr));max-width:600px;margin:0 auto;}.ttBtn{flex-direction:column;min-height:58px;font-size:17px;gap:0;}.ttBtn .m8Ico,.ttBtn svg{width:24px;height:24px;}}';
/* SITE-FIX2-BC 10/5 (V6-08, William 10/5 16:05): the times-table buttons are pictures the child taps - 64 px pictures on an upright phone,
   60 px sideways, 88 px on a desktop; the fact list and the big fact stay readable */
const TT_SIZE='.ttWrap{gap:8px;max-width:none;width:100%;}.ttNow{font-size:max(34px,4.4cqh);}.ttList{font-size:max(18px,2.3cqh);gap:3px 10px;}.ttBtns{gap:6px;}.ttBtn{flex-direction:column;min-height:max(104px,12.4cqh);font-size:max(22px,2.7cqh);gap:2px;}'
 +'.ttBtn .m8Ico,.ttBtn svg{width:100%;height:max(84px,16cqw);object-fit:contain;}'
 +'@media (min-width:901px) and (min-height:601px){.ttWrap{width:min(100%,150cqh);}.ttNow{font-size:max(56px,7.8cqh);}.ttBtn{min-height:max(136px,19cqh);font-size:max(28px,3.9cqh);}.ttBtn .m8Ico,.ttBtn svg{width:100%;height:max(92px,13.3cqh);object-fit:contain;}.ttList{font-size:max(24px,3.4cqh);}}'
 +'@media (orientation:landscape) and (max-height:600px){.ttWrap{width:min(100%,170cqh);gap:5px;}.ttNow{font-size:max(28px,6.2cqh);}.ttList{font-size:max(16px,3.4cqh);padding:2px 8px;}.ttBtns{max-width:none;gap:4px;}.ttBtn{min-height:max(86px,19cqh);font-size:max(18px,4cqh);}.ttBtn .m8Ico,.ttBtn svg{width:100%;height:max(62px,13.5cqh);object-fit:contain;}}'
 +'@media (orientation:portrait) and (min-width:600px) and (max-width:900px){.ttBtn{min-height:max(96px,9.5cqh);}.ttBtn .m8Ico,.ttBtn svg{height:10cqw;}.ttNow{font-size:5cqw;}}';
const TT=(function(){ let K=null, r=0, score=0, said={}, locked=true;
  const $=id=>K.$(id);
  function css(){ if(document.getElementById('sbc_tt_css')) return; const s=document.createElement('style'); s.id='sbc_tt_css'; s.textContent=TT_CSS+TT_SIZE; document.head.appendChild(s); }
  /* SITE-M8-FIX 10/19 (William 10/18 15:2x, memo 0.14): the times table is a PROBLEM - 't x k = [ ]', typed and checked, fact by fact */
  const TK=[2,3,4,5,6,7,8,9]; let ci=0, typed='', keyOn=null;
  function css2(){ if(document.getElementById('m8fix_tt_css')) return; const s=document.createElement('style'); s.id='m8fix_tt_css';
    s.textContent='#e8_app .ttNow .ttBlank{display:inline-block;min-width:2.2em;padding:0 .2em;margin-left:.15em;border-bottom:.12em solid #e2762a;background:#fff8ec;border-radius:.15em;text-align:center;color:#2a6fb5;}'
      +'#e8_app .ttNow.ok .ttBlank{color:#2e9a62;border-color:#2e9a62;background:#eaf7ef;}#e8_app .ttNow .ttBlank.shake{animation:shake .4s;}'
      +'#e8_app .ttPad{display:grid;grid-template-columns:repeat(6,minmax(48px,1fr));gap:6px;width:min(100%,560px);margin:0 auto;}'
      +'#e8_app .ttPad .m8Num{min-height:48px;min-width:48px;font-size:max(22px,3cqh);}'
      +'#e8_app .ttPad .ttOk{background:#2e9a62;color:#fff;border-color:#23794d;}#e8_app .ttPad .ttDel{background:#fff3e6;}'
      +'@media (orientation:portrait){#e8_app .ttPad{grid-template-columns:repeat(4,minmax(48px,1fr));width:min(100%,360px);}}'
      +'@media (min-width:1600px){#e8_app .ttPad{width:min(100%,900px);}#e8_app .ttPad .m8Num{min-height:64px;font-size:max(30px,3cqh);}}'
      +'#e8_app .ttList span.on{color:#2e9a62;font-weight:800;}#e8_app .ttList span.now{outline:2px solid #e2762a;outline-offset:1px;border-radius:6px;}';
    document.head.appendChild(s); }
  function showQ(){ const T=TTAB[wn()][r], t=T[0], k=TK[ci], now=document.getElementById('e8_ttNow');
    document.querySelectorAll('#e8_ttList span.now').forEach(s=>s.classList.remove('now')); const s=document.getElementById('e8_tt'+k); if(s) s.classList.add('now');
    if(now){ now.classList.remove('ok'); now.innerHTML=t+' &times; '+k+' = <span class="ttBlank" id="e8_ttBlank">'+(typed||'&nbsp;')+'</span>'; } }
  function blank(){ const b=document.getElementById('e8_ttBlank'); if(b) b.innerHTML=typed||'&nbsp;'; }
  function render(){ topCelOff(K); css2(); ttQ=[]; ttCur=null; ttDone=null; if(ttCap){ clearTimeout(ttCap); ttCap=null; } const T=TTAB[wn()][r], t=T[0]; said={}; ci=0; typed=''; locked=false;
    $('ribbon').textContent='Times Table'; $('ribbonNote').textContent=''; $('qPre').innerHTML='The <b>'+t+'</b> times table';
    $('qAsk').innerHTML='Fill in each blank. Type the number, then tap the <b>check</b>.';
    $('zone').innerHTML='<div class="ttWrap"><div class="ttNow" id="e8_ttNow">&nbsp;</div><div class="ttList" id="e8_ttList">'+TK.map(k=>'<span id="e8_tt'+k+'">'+t+' &times; '+k+' = ?</span>').join('')+'</div></div>';
    $('ctl').innerHTML='<div class="m8Pad ttPad" id="e8_ttPad">'+[1,2,3,4,5,6,7,8,9,0].map(n=>'<button type="button" class="m8Num" data-n="'+n+'" aria-label="'+n+'">'+n+'</button>').join('')
      +'<button type="button" class="m8Num ttDel" data-n="del" aria-label="Erase">&#9003;</button><button type="button" class="m8Num ttOk" data-n="ok" aria-label="Check">&#10003;</button></div>';
    [...document.querySelectorAll('#e8_ttPad .m8Num')].forEach(b=>b.addEventListener('click',()=>key(b.dataset.n,b)));
    if(!keyOn){ keyOn=e=>{ const app=document.getElementById('e8_app'); if(!app||!app.getBoundingClientRect().width||!document.getElementById('e8_ttPad')) return;
        if(/^[0-9]$/.test(e.key)) key(e.key); else if(e.key==='Backspace') key('del'); else if(e.key==='Enter') key('ok'); else return; e.preventDefault(); };
      document.addEventListener('keydown',keyOn); }
    showQ(); K.resetHeroes();
    const cq='c_w'+wn()+'_tt'+(r+1)+'_c', q2='c_w'+wn()+'_tt'+(r+1)+'_q2'; [q2,cq].forEach(k=>{ if(hasVoice(k)&&!K.SFX[k]) K.reg(k, vdir+k+'.mp3', ''); });   /* _q ('Tap each animal ...') is not played any more; _q2 = voice pending */
    if(hasVoice(q2)){ const seq=K.runSeq; K.asking=true; K.later(()=>{ if(seq===K.runSeq) K.ask(q2); },400); } }
  /* SITE-FIX2-BC 10/6 (William 10/5 03:09 'no voiceover files that are cut off'): every tap writes its fact at once; the fact VOICES
     queue - one plays to its end, then the next (8 s cap each, a failed clip never blocks); the celebration waits for the queue */
  let ttQ=[], ttCur=null, ttCap=null, ttDone=null;
  function ttNext(){ if(ttCap){ clearTimeout(ttCap); ttCap=null; } ttCur=null; const seq=K.runSeq;
    if(!ttQ.length){ const d=ttDone; ttDone=null; if(d) d(); return; }
    const vk=ttQ.shift(); const n=K.play(vk); K.sayNode=n; ttCur=n; if(!n){ ttNext(); return; }
    let gone=false; const fin=()=>{ if(gone||seq!==K.runSeq||ttCur!==n) return; gone=true; ttNext(); };
    n.addEventListener('ended',fin,{once:true}); n.addEventListener('error',fin,{once:true}); ttCap=setTimeout(fin,8000); }
  function ttSay(vk){ ttQ.push(vk); if(!ttCur) ttNext(); }
  function key(n,btn){ if(locked) return; const T=TTAB[wn()][r], t=T[0], k=TK[ci];
    if(n==='del'){ K.play('tap'); typed=typed.slice(0,-1); blank(); return; }
    if(n!=='ok'){ if(typed.length>=2){ K.play('wrong'); return; } K.play('tap'); typed+=String(n); blank(); return; }
    const bl=document.getElementById('e8_ttBlank');
    if(!typed){ K.play('wrong'); if(bl){ bl.classList.remove('shake'); void bl.offsetWidth; bl.classList.add('shake'); } return; }
    if(Number(typed)!==t*k){ K.play('wrong'); if(bl){ bl.classList.remove('shake'); void bl.offsetWidth; bl.classList.add('shake'); } typed=''; K.later(blank,250); return; }
    /* right */
    const s=document.getElementById('e8_tt'+k); if(s){ s.classList.add('on'); s.innerHTML=t+' &times; '+k+' = '+(t*k); }
    const now=document.getElementById('e8_ttNow'); if(now) now.classList.add('ok'); said[k]=1; K.play('pop');
    const vk='tt_'+t+'_'+k; if(hasVoice(vk)){ if(!K.SFX[vk]) K.reg(vk, vdir+vk+'.mp3', ''); ttSay(vk); }   /* SITE-FIX-8 10/22 (director ruling: the audience law - the LAST fact KEEPS its voice): the card follows the tap at 650 ms WITH that voice still speaking; the card's own voice waits for it (window.__m8Busy, kit) - nothing cut */
    ci++; typed='';
    if(ci<TK.length){ locked=true; const seq=K.runSeq; K.later(()=>{ if(seq!==K.runSeq) return; locked=false; showQ(); },650); return; }
    document.querySelectorAll('#e8_ttList span.now').forEach(x=>x.classList.remove('now'));
    locked=true; score++; K.litStars(score); K.play('correct'); const seq=K.runSeq;
    const cel=()=>{ if(seq!==K.runSeq) return; preTop(K); const ss0=K.stopSound; K.stopSound=function(n){ return (n&&n===ttCur)?n:ss0.apply(this,arguments); }; try{ K.celebrate('c_w'+wn()+'_tt'+(r+1)+'_c', PRAISE[(t+r)%4], '<span class="ln">You said the <b>'+t+'</b> times table!</span><span class="ln">'+t+' &times; 2 = '+(t*2)+' ... '+t+' &times; 9 = '+(t*9)+'</span>', ()=>{ topCelOff(K); r++; if(r<2) render(); else endOrNext(K,'eq8','tm',2,score); }); } finally { K.stopSound=ss0; } topCel(K); };
    /* the celebration waits for the last fact's voice to END (SITE-FIX2-BC 10/5, unchanged) */
    window.__m8Busy=()=>ttCur; K.later(cel,650); }
  return { start(k){ K=k; css(); r=0; score=0; locked=true; document.querySelector('#e8_app .title').textContent='Thinking Math'; $('app').classList.add('orange'); K.preloadHeroes(); K.buildStars(2); K.litStars(0);
      $('zone').innerHTML=''; $('ctl').innerHTML=''; $('qPre').innerHTML=''; $('qAsk').innerHTML=''; const seq=K.runSeq; present(K,'eq_tm',()=>{ if(seq===K.runSeq) render(); }); },
    state(){ const T=(TTAB[wn()]||[])[r]; return T?{round:r, table:T[0], said:Object.keys(said).map(Number).sort((a,b)=>a-b), locked:locked, k:TK[ci], typed:typed}:null; } }; })();

/* SITE-BC 10/3: the voice lines this lane put on screen that are not recorded yet (key, words, delivered?) - the voice list */
window.SBC_VOICES=function(){ const out=[], add=(k,t)=>out.push({key:k, text:t, delivered:hasVoice(k)});
  for(const n in CTDATA){ const d=CTDATA[n]; d.kinds.forEach((kd,p)=>{ const b='c_w'+n+'_ts'+(p+1)+'_', w=d.what;
    const q=p===0?(d.hours?'Drag each thing into its routine in the table.':'Drag each '+w+' into the '+CT_KIND[kd].toLowerCase()+'.'):(kd==='pie'?'The day has 24 hours. Drag each label onto its part of the pie chart.':kd==='line'?'Use the numbers. Tap to put each dot at its number.':kd==='bar'?'Use the numbers. Tap to make each bar as tall as its number.':'Use the numbers. Tap the boxes to draw each row.');
    const ls=Array.isArray(d.least)?(d.least[p]||d.least[0]):d.least, mo=d.cats.reduce((a,c)=>c.n>a.n?c:a), le=d.cats.reduce((a,c)=>c.n<a.n?c:a);
    add(b+'q', q); add(b+'most', (d.hours?'Which activity takes the '+d.most+'?':'Which group has the '+d.most+'?')+' Drag the crown onto it.'); add(b+'least', (d.hours?'Which activity takes the '+ls+'?':'Which group has the '+ls+'?')+' Drag the leaf onto it.');
    const l1=p===0?'The '+CT_KIND[kd].toLowerCase()+' is done!':'The '+CT_KIND[kd].toLowerCase()+' shows the same numbers!';
    const l2=d.hours?(mo.label+' is the longest. '+le.label+' is the shortest.'):('The '+mo.plural+' '+(mo.plural==='body'?'is':'are')+' the most. The '+le.plural+' '+(le.plural==='body'?'is':'are')+' the '+ls+'.');
    add(b+'c', PRAISE[(p+Number(n))%4]+' '+l1+' '+l2); }); }
  for(const n in TTAB) TTAB[n].forEach((T,r)=>{ const t=T[0]; add('c_w'+n+'_tt'+(r+1)+'_q2', 'Fill in each blank. Type the number, then tap the check.');   /* SITE-M8-FIX 10/19: was _q 'Tap each animal ...' */
    for(let k=2;k<=9;k++) add('tt_'+t+'_'+k, NUMW[t].charAt(0).toUpperCase()+NUMW[t].slice(1)+' times '+NUMW[k]+' is '+nw(t*k)+'.');
    add('c_w'+n+'_tt'+(r+1)+'_c', PRAISE[(t+r)%4]+' You said the '+NUMW[t]+' times table!'); });
  return out; };
/* SITE-BC 10/4 C1 (William: "For activity one, level C week one, the celebration message is cut off at the end"). CAUSE: the kit's
   celebrate() arms a last-resort timer from the clip's duration read the instant play() starts - always unknown then - so it falls back to
   a flat 9000 ms; when that timer fires it hides the message and stops the voice. Week 1's table line w1_f3_t_c is 8.94 s, plus the
   time to fetch it = cut before its last words (and 8 more Level C celebration lines are 9.0-9.3 s). FIX (this screen's kits only; the
   kit file is shared and not edited): the flat 9000 ms timer of a celebration is swapped for one sized to what is LEFT of the clip,
   re-armed as the clip loads and plays (the same way K.say already does it); the 'ended' path is unchanged. */
function fixCelebrate(K){ const cel0=K.celebrate; if(!cel0||K._sbcCel) return; K._sbcCel=true;
  K.celebrate=function(){ const later0=K.later; let back=null;
    K.later=function(fn,ms){ if(ms===9000&&!back){ back=fn; return later0(()=>{},0); } return later0(fn,ms); };
    let r; try{ r=cel0.apply(this,arguments); } finally { K.later=later0; }
    if(back){ const n=K.sayNode, seq=K.runSeq;
      if(n){ let g=null; const arm=()=>{ if(seq!==K.runSeq) return; if(g!=null) clearTimeout(g); const d=n.duration, t=n.currentTime||0;
          g=later0(()=>{ if(seq===K.runSeq) back(); }, (typeof d==='number'&&isFinite(d)&&d>0.5)?(Math.max(0,d-t)*1000+1900):15000); };
        ['loadedmetadata','durationchange','timeupdate'].forEach(ev=>n.addEventListener(ev,arm)); arm(); }
      else later0(back,9000); }
    return r; }; }
/* ---------------- tab8: TABLES AND GRAPHS ---------------- */
/* 10/1 09:5x William (Jelly's note: the in-and-out flow keeps breaking): Activity 1 of a pair flows STRAIGHT into Activity 2 - no end
   screen between them; end screens only at the pair boundaries (MA1, MA2, Thinking Math). The read-aloud is not paired. */
const PAIR_NEXT={'tab8:A':['tab8','B'],'eq8:set1':['eq8','set2'],'tab8:T':['eq8','tm']};
function endOrNext(K,launch,act,len,score){ const nx=PAIR_NEXT[launch+':'+act]; if(nx&&window.Hub&&Hub.launch){ K.later(()=>Hub.launch(nx[0],nx[1]),250); } else K.endGame(len,score); }
(function(){
const K=c8SkipKit(makeCKit('t8')), $=K.$; heroes(K); fixCelebrate(K);
{ const sa0=K.stopAll; K.stopAll=function(){ PDRAG.cancel(); return sa0.apply(this,arguments); }; }   // SITE-FIX2-BC 10/5 (V6-01): leaving the screen ends a live drag - no ghost carried to the next board
let R=[], roundIdx=0, score=0, locked=false, act='A', col=0, row=0, drawn=0, stage='';
for(const n in W){ W[n].pages.forEach(p=>{ const w=tabWords(p), b='w'+n+'_'+p.id, i=p.cats[0].count;
  K.reg(b+'_t_q', vdir+b+'_t_q.mp3', w.tq); K.reg(b+'_t_c', vdir+b+'_t_c.mp3', PRAISE[i%4]+' '+plain(w.tl1)+' '+plain(w.tl2));
  K.reg(b+'_g_q', vdir+b+'_g_q.mp3', w.gq); K.reg(b+'_g_c', vdir+b+'_g_c.mp3', PRAISE[(i+1)%4]+' '+plain(w.gl1)+' '+plain(w.gl2)); }); }
K.reg('tab_most', vdir+'tab_most.mp3', 'Look at the graph. Which has the most?'); K.reg('tab_least', vdir+'tab_least.mp3', 'Which has the fewest?');   /* SITE-C-TIE-1 11/10 (William 11/05 wording law: FEWEST for counted things) */
K.reg('tab_most2', vdir+'tab_most2.mp3', 'Look at the graph. Which two have the most? Tap both.'); K.reg('tab_least2', vdir+'tab_least2.mp3', 'Which two have the fewest? Tap both.');   /* SITE-C-TIE-1 11/10: a TIED page asks the two-answer form (the boss 11/10 12:39: two kinds have 3) */
/* 9/30 William: Thinking Math 1 = READ THE FARM GRAPH - three word questions on the finished animal graph (page f3) */
/* 9/30 16:4x spec W24 s4: the same engine PER WEEK - the week's THEME page, three questions (num / two / one, + add); cv = the spec's voice text */
const QW={
 1:{page:'f3', pre:'The farm <b>graph</b> is ready.', qk:i=>'graph_q'+i, ck:i=>'graph_c'+i, qs:[
  {q:'How many <b>more</b> horses than eagles? Tap the number.', kind:'num', ans:3, opts:[2,3,4], l1:'4 horses, 1 eagle. 4 − 1 = 3.', l2:'<b>3</b> more horses!', praise:'Great job!'},
  {q:'Which <b>two</b> animals together make <b>6</b>? Tap both.', kind:'two', ans:['horse','bear'], l1:'4 horses and 2 bears.', l2:'4 + 2 = <b>6</b>!', praise:'Wonderful!'},
  {q:'If <b>two more</b> deer come, which row is the <b>longest</b>? Tap the animal.', kind:'one', ans:['deer'], add:['deer',2], l1:'3 deer and 2 more make 5.', l2:'The <b>deer</b> row is the longest!', praise:'Way to go!'}]} };
/* TM-C 2026-10-01: weeks 2-4 "read the finished graph" (the old Thinking Math 1) is REPLACED by the drag games below
   (DRAGBUILD for weeks 2-3, SHOP4 for week 4) - TM_UPGRADE_SPEC_20261001.md, William "for graph questions, instead
   of clicking make it drag and drop". Only week 1 keeps this QW table and the renderQ/tapQ/tapCat engine. */
for(const n in QW){ const T=QW[n]; if(!T.qk){ T.qk=i=>'c_w'+n+'_tm1_q'+i; T.ck=i=>'c_w'+n+'_tm1_c'+i; }
  T.qs.forEach((s,i)=>{ K.reg(T.qk(i+1), vdir+T.qk(i+1)+'.mp3', plain(s.q)); K.reg(T.ck(i+1), vdir+T.ck(i+1)+'.mp3', s.cv||(s.praise+' '+plain(s.l1)+' '+plain(s.l2))); }); }
function qw(){ return QW[wn()]||QW[1]; }
let QS=QW[1].qs;
let sel=[];
/* TM-C drag-build (weeks 2-4): the voices (LAW text, word for word) */
for(const n of [2,3]){ const cfg=DRAGBUILD[n]; K.reg(cfg.q1.key, vdir+cfg.q1.key+'.mp3', cfg.q1.text);
  cfg.rounds.forEach(rd=>{ K.reg(rd.q2.key, vdir+rd.q2.key+'.mp3', rd.q2.text);
    K.reg(rd.c.key, vdir+rd.c.key+'.mp3', rd.c.praise+' '+rd.c.line1+' '+rd.c.line2); }); }
K.reg(SHOP4.q1.key, vdir+SHOP4.q1.key+'.mp3', SHOP4.q1.text);
K.reg(SHOP4.q2.key, vdir+SHOP4.q2.key+'.mp3', SHOP4.q2.text);
K.reg(SHOP4.c1.key, vdir+SHOP4.c1.key+'.mp3', SHOP4.c1.praise+' '+SHOP4.c1.line1+' '+SHOP4.c1.line2);
K.reg(SHOP4.c2.key, vdir+SHOP4.c2.key+'.mp3', SHOP4.c2.praise+' Three more squares than circles. '+SHOP4.c2.line2);
let dgRoundIdx=0, dgItems=[], dgCats=[], dgPlacedCt={}, dgStep='', shopStep='', shopOverN=0;
function fieldHTML(items){ return items.map((k,i)=>'<span class="m8DragItem" data-k="'+k+'" id="t8_it'+i+'">'+ico(k)+'</span>').join(''); }
function colsHTML(cats,cls){ return cats.map(c=>'<div class="m8DragCol '+(cls||'')+'" data-k="'+c.k+'" id="t8_col_'+c.k+'"><div class="m8DragColLbl">'+c.label+'</div><div class="m8DragColBody" id="t8_colbody_'+c.k+'"></div><div class="m8DragColCount" id="t8_colcount_'+c.k+'">0/'+c.count+'</div></div>').join(''); }
function getBuildZones(){ return dgCats.map(c=>document.getElementById('t8_col_'+c.k)); }
function renderBuildRound(){ const n=wn(), cfg=DRAGBUILD[n], rd=cfg.rounds[dgRoundIdx], sub=subsetFromPage(cfg.pid,rd.want);
  dgItems=sub.items.slice(); dgCats=sub.cats; dgPlacedCt={}; dgCats.forEach(c=>dgPlacedCt[c.k]=0); dgStep='place'; locked=false; stage='dragBuild';
  $('ribbon').textContent='Build the Graph'; $('ribbonNote').textContent=''; $('qPre').innerHTML=cfg.pre; $('qAsk').innerHTML=cfg.q1.text;
  $('zone').innerHTML='<div class="m8DragWrap"><div class="m8DragField" id="t8_field">'+fieldHTML(dgItems)+'</div>'
    +'<div class="m8DragCols" id="t8_cols" style="--n:'+dgCats.length+'">'+colsHTML(dgCats)+'</div></div>';
  $('ctl').innerHTML=''; wireBuildItems(tryPlace); ask(cfg.q1.key); }
/* SITE-1 2026-10-01 (TM_C_STATE_STOP s4): the columns are wired ONCE per round, here. The zone's onTry ROUTES by step:
   in step 2 of the build game (dgStep 'mark') a tap-fallback drop goes to tryMark, otherwise to the place handler passed
   in. renderMark no longer wires the columns a second time (two listeners on one column made the step-1 listener eat the
   marker and bounce it, so the crown/leaf/star could never be placed by tap). getPicked finds the marker too: it sits in
   #t8_field with .m8DragPick. The shop (tryShopPlace) never routes to tryMark. */
function wireBuildItems(onTry){ [...document.querySelectorAll('#t8_field .m8DragItem')].forEach(it=>DRAG.wireItem(it,getBuildZones,onTry));
  const route=(item,zone)=>(onTry===tryPlace&&dgStep==='mark') ? tryMark(item,zone) : onTry(item,zone);
  getBuildZones().forEach(z=>{ if(z) DRAG.wireZone(z, ()=>document.querySelector('#t8_field .m8DragPick, #t8_ctl .m8DragPick'), route); }); }
function tryPlace(item,zone){ if(locked||dgStep!=='place') return false; const k=item.dataset.k;
  if(zone.dataset.k!==k){ K.play('wrong'); return false; }
  K.play('tap'); item.classList.add('placed'); const body=document.getElementById('t8_colbody_'+k);
  const clone=document.createElement('span'); clone.className='m8DragItem'; clone.innerHTML=ico(k); body.appendChild(clone);
  dgPlacedCt[k]++; const cat=dgCats.find(c=>c.k===k); document.getElementById('t8_colcount_'+k).textContent=dgPlacedCt[k]+'/'+cat.count; K.play('pop');
  if(dgCats.every(c=>dgPlacedCt[c.k]>=c.count)){ dgStep='mark'; K.later(()=>{ if(!locked) renderMark(); },300); }
  return true; }
function targetKind(rd){ const vals=dgCats.map(c=>({k:c.k,n:dgPlacedCt[c.k]}));
  return (rd.mode==='most' ? vals.reduce((a,b)=>b.n>a.n?b:a) : vals.reduce((a,b)=>b.n<a.n?b:a)).k; }
function renderMark(){ const n=wn(), cfg=DRAGBUILD[n], rd=cfg.rounds[dgRoundIdx]; dgStep='mark'; locked=false;
  $('qAsk').innerHTML=rd.q2.text; const field=document.getElementById('t8_field');
  field.innerHTML='<span class="m8DragItem m8Mark" data-k="__mark" id="t8_markItem">'+MARK[rd.mark]+'</span>';
  dgCats.forEach(c=>{ const el=document.getElementById('t8_col_'+c.k); if(el) el.classList.add('markTarget'); });
  const onTry=(item,zone)=>tryMark(item,zone);
  DRAG.wireItem(document.getElementById('t8_markItem'), getBuildZones, onTry);   // the columns' tap listener is the one from wireBuildItems (routes to tryMark in this step)
  ask(rd.q2.key); }
function tryMark(item,zone){ if(locked||dgStep!=='mark') return false; const n=wn(), cfg=DRAGBUILD[n], rd=cfg.rounds[dgRoundIdx];
  if(zone.dataset.k!==targetKind(rd)){ K.play('wrong'); return false; }
  K.play('tap'); locked=true; item.classList.add('placed'); K.play('pop'); winBuild(rd); return true; }
function winBuild(rd){ K.play('correct'); score++; K.litStars(score); const seq=K.runSeq;
  K.later(()=>{ if(seq!==K.runSeq) return;
    K.celebrate(rd.c.key, rd.c.praise, '<span class="ln">'+rd.c.line1+'</span><span class="ln">'+rd.c.line2+'</span>', ()=>{
      dgRoundIdx++; if(dgRoundIdx<DRAGBUILD[wn()].rounds.length) renderBuildRound(); else endOrNext(K,'tab8',act,DRAGBUILD[wn()].rounds.length,score); }); },700); }
/* ---- week 4 "Shape shop graph": 1 round, 2 steps (build the shelves, then line up squares against circles) ---- */
function shopItemsArr(){ const order=['square','circle','triangle','star'], buckets=order.map(k=>Array.from({length:SHOP4.counts[k]},()=>k)), mixed=[]; let i=0;
  while(mixed.length<order.reduce((s,k)=>s+SHOP4.counts[k],0)){ const b=buckets[i%buckets.length]; if(b.length) mixed.push(b.shift()); i++; } return mixed; }
function shopCats(){ return ['square','circle','triangle','star'].map(k=>({k, label:k.charAt(0).toUpperCase()+k.slice(1)+'s', count:SHOP4.counts[k]})); }
function renderShop(){ dgItems=shopItemsArr(); dgCats=shopCats(); dgPlacedCt={}; dgCats.forEach(c=>dgPlacedCt[c.k]=0); shopStep='place'; locked=false; stage='dragBuild';
  $('ribbon').textContent='Shape Shop'; $('ribbonNote').textContent=''; $('qPre').innerHTML='Welcome to the shape shop!'; $('qAsk').innerHTML=SHOP4.q1.text;
  $('zone').innerHTML='<div class="m8DragWrap"><div class="m8DragField" id="t8_field">'+fieldHTML(dgItems)+'</div>'
    +'<div class="m8DragCols" id="t8_cols" style="--n:4">'+colsHTML(dgCats,'shelf')+'</div></div>';
  $('ctl').innerHTML=''; wireBuildItems(tryShopPlace); ask(SHOP4.q1.key); }
function tryShopPlace(item,zone){ if(locked||shopStep!=='place') return false; const k=item.dataset.k;
  if(zone.dataset.k!==k){ K.play('wrong'); return false; }
  K.play('tap'); item.classList.add('placed'); const body=document.getElementById('t8_colbody_'+k);
  const clone=document.createElement('span'); clone.className='m8DragItem'; clone.dataset.k=k; clone.innerHTML=ico(k); body.appendChild(clone);
  dgPlacedCt[k]++; const cat=dgCats.find(c=>c.k===k); document.getElementById('t8_colcount_'+k).textContent=dgPlacedCt[k]+'/'+cat.count; K.play('pop');
  if(dgCats.every(c=>dgPlacedCt[c.k]>=c.count)){ shopStep='c1'; K.later(winShop1,300); } return true; }
function winShop1(){ if(locked) return; locked=true; K.play('correct'); score++; K.litStars(score); const seq=K.runSeq;
  K.later(()=>{ if(seq!==K.runSeq) return; K.celebrate(SHOP4.c1.key, SHOP4.c1.praise, '<span class="ln">'+SHOP4.c1.line1+'</span><span class="ln">'+SHOP4.c1.line2+'</span>', renderLineup); },700); }
function renderLineup(){ shopStep='lineup'; locked=false; shopOverN=0; const diff=SHOP4.counts.square-SHOP4.counts.circle;
  $('qAsk').innerHTML=SHOP4.q2.text;
  const fld=document.getElementById('t8_field'); if(fld) fld.classList.add('done');   // SITE-1: the emptied counter collapses (c8_tm.css .m8DragField.done)
  const body=document.getElementById('t8_colbody_square'), extras=[...body.children].slice(-diff); extras.forEach(e=>{ e.classList.add('extra'); e.dataset.k='square'; });
  $('ctl').innerHTML='<div class="m8Lineup"><div class="m8LineZone" id="t8_lineZone"></div><div class="m8OverCount" id="t8_overCt">0</div></div>';
  const zone=document.getElementById('t8_lineZone'), onTry=(item,z)=>tryLineup(item,z);
  extras.forEach(e=>DRAG.wireItem(e, ()=>[zone], onTry));
  DRAG.wireZone(zone, ()=>document.querySelector('#t8_zone .extra.m8DragPick'), onTry);
  ask(SHOP4.q2.key); }
function tryLineup(item,zone){ if(locked||shopStep!=='lineup') return false; K.play('tap'); item.classList.add('placed');
  const clone=document.createElement('span'); clone.className='m8DragItem'; clone.innerHTML=ico('square'); zone.appendChild(clone);
  shopOverN++; document.getElementById('t8_overCt').textContent=shopOverN; K.play('pop');
  const diff=SHOP4.counts.square-SHOP4.counts.circle;
  if(shopOverN>=diff){ shopStep='num'; K.later(()=>{ const p=document.createElement('div'); p.className='m8Pad few'; p.id='t8_numpad';
      document.getElementById('t8_ctl').appendChild(p); pad(p,[Math.max(1,diff-1),diff,diff+1].sort((a,b)=>a-b),tapShopNum); },300); }
  return true; }
function tapShopNum(v,b){ if(locked||shopStep!=='num') return; const diff=SHOP4.counts.square-SHOP4.counts.circle;
  K.play('tap'); if(v!==diff){ K.play('wrong'); shakeEl(b); return; }
  b.classList.add('on'); K.play('pop'); locked=true; score++; K.litStars(score); const seq=K.runSeq;
  const words=['zero','one','two','three','four','five','six','seven','eight','nine','ten'];
  const line1=(words[diff]||String(diff)).replace(/^./,c=>c.toUpperCase())+' more squares than circles.';
  K.later(()=>{ if(seq!==K.runSeq) return; K.celebrate(SHOP4.c2.key, SHOP4.c2.praise, '<span class="ln">'+line1+'</span><span class="ln">'+SHOP4.c2.line2+'</span>', ()=>endOrNext(K,'tab8',act,2,score)); },700); }
function graphHTML(p,cells){ return '<div class="m8Gr" style="--c:'+cells+'">'+p.cats.map((c,i)=>'<div class="lb" id="t8_lb'+i+'" style="color:'+(LBLCOL[c.k]||'')+'">'+c.label+'</div>'
  +Array.from({length:cells},(_,j)=>'<div class="cl'+(j<c.count?' on ok':'')+'" id="t8_c'+i+'_'+j+'">'+(j<c.count?ico(c.k):'')+'</div>').join('')).join('')+'</div>'; }
function renderQ(){ const r=R[roundIdx], p=r.p, s=QS[r.q]; stage='Q'; locked=false; sel=[];
  $('ribbon').textContent='Reading a Graph'; $('ribbonNote').textContent=''; $('qPre').innerHTML=qw().pre; $('qAsk').innerHTML=s.q;
  $('zone').innerHTML=tableHTML(p,true)+graphHTML(p,r.cells);
  if(s.kind==='num'){ $('ctl').innerHTML='<div class="m8Pad few" id="t8_pad"></div>';
    /* SITE-FIX2-BC 10/5 (V6-06 'every other three-choice set'): the right number's place comes from the same shuffled bag */
    const ot=s.opts.filter(v=>v!==s.ans).sort((a,b)=>a-b), ps=s.opts.length===3?nextPos('qnum',[0,1,2]):-1, os=ps<0?s.opts:ot.slice(0,ps).concat([s.ans],ot.slice(ps));
    pad(document.getElementById('t8_pad'),os,tapQ); }
  else { $('ctl').innerHTML='<div class="m8Pick" id="t8_pick" style="--n:'+p.cats.length+'"></div>'; const box=document.getElementById('t8_pick');
    box.innerHTML=p.cats.map(c=>'<button type="button" class="m8Cat" data-k="'+c.k+'"><span class="ci">'+ico(c.k)+'</span><span class="cn">'+c.label+'</span></button>').join('');
    [...box.children].forEach(b=>b.addEventListener('click',()=>tapCat(b))); }
  ask(qw().qk(r.q+1)); c8CtlSoon(); }
function tapQ(n,b){ if(locked||stage!=='Q') return; K.play('tap'); const s=QS[R[roundIdx].q];
  if(n!==s.ans){ K.play('wrong'); shakeEl(b); return; }
  b.classList.add('on'); [...document.getElementById('t8_pad').children].forEach(x=>{ if(x!==b) x.classList.add('dim'); }); K.play('pop'); win('q'); }
function tapCat(b){ if(locked||stage!=='Q') return; K.play('tap'); const r=R[roundIdx], p=r.p, s=QS[r.q], k=b.dataset.k;
  if(s.kind==='one'){ if(!s.ans.includes(k)){ K.play('wrong'); shakeEl(b); return; } b.classList.add('ok'); K.play('pop');
    if(s.add){ const i=p.cats.findIndex(c=>c.k===s.add[0]); const c=p.cats[i]; for(let j=c.count;j<Math.min(r.cells,c.count+s.add[1]);j++){ const e=document.getElementById('t8_c'+i+'_'+j); if(e){ e.innerHTML=ico(c.k); e.classList.add('on','new'); } } }
    win('q'); return; }
  if(b.classList.contains('sel')){ b.classList.remove('sel'); sel=sel.filter(x=>x!==k); return; }
  if(!s.ans.includes(k)){ K.play('wrong'); shakeEl(b); return; }                      // a wrong animal shakes at once
  b.classList.add('sel'); sel.push(k); K.play('pop');
  if(sel.length<s.ans.length) return;
  [...document.getElementById('t8_pick').children].forEach(x=>{ if(sel.includes(x.dataset.k)) x.classList.add('ok'); else x.classList.add('dim'); }); win('q'); }
function tableHTML(p,known){ return '<div class="m8Tab" style="--n:'+p.cats.length+'"><div class="hd">'+(p.head||'Shape')+'</div>'+p.cats.map(c=>'<div class="ic">'+ico(c.k)+'</div>').join('')
  +'<div class="hd nb">Number</div>'+p.cats.map((c,i)=>'<div class="nm" id="t8_nm'+i+'">'+(known?c.count:'')+'</div>').join('')+'</div>'; }
function renderT(){ const p=R[roundIdx].p; stage='T'; col=0; locked=false;
  $('ribbon').textContent=p.ribbon; $('ribbonNote').textContent=p.note||''; $('qPre').innerHTML=p.say; $('qAsk').innerHTML='How many? Tap the <b>number</b>.';
  $('zone').innerHTML='<div class="m8Fld">'+p.field.map(r=>'<div class="rw">'+r.map(k=>'<span class="it" data-k="'+k+'">'+ico(k)+'</span>').join('')+'</div>').join('')+'</div>'+tableHTML(p,false);
  $('ctl').innerHTML='<div class="m8Pad" id="t8_pad"></div>';
  pad(document.getElementById('t8_pad'),[1,2,3,4,5,6,7,8,9,10],tapNum); markCol(); ask(R[roundIdx].b+'_t_q'); floorFldSoon(); c8CtlSoon(); }
/* SITEBC 10/6 (LAW_DIGEST 25e: counted pictures >= 32 px; KIT CHANGE 9): the field's things - the ones the child counts - grow toward 32 px
   as far as the board holds them (M8KIT.growFloor); the table's own small pictures are labels, not counted */
function floorFld(){ const its=[...document.querySelectorAll('#t8_zone .m8Fld .it')]; if(!its.length||!window.M8KIT||!M8KIT.growFloor) return;
  const rws=[...document.querySelectorAll('#t8_zone .m8Fld .rw')]; its.forEach(e=>['flex','width','height'].forEach(q=>e.style.removeProperty(q))); rws.forEach(r=>r.style.removeProperty('flex-wrap'));
  const base=its.map(e=>e.getBoundingClientRect().width);
  M8KIT.growFloor({pfx:'t8', key:'t8|w'+wn()+'|'+act+'|r'+roundIdx, items:()=>its.map(e=>e.firstElementChild).filter(Boolean),
    apply:f=>{ rws.forEach(r=>r.style.setProperty('flex-wrap','wrap')); its.forEach((e,i)=>{ const w=(base[i]*f).toFixed(1)+'px'; e.style.setProperty('flex','0 0 '+w); e.style.setProperty('width',w); e.style.setProperty('height',w); }); } });
  fldInside(its,rws,base); c8CtlClear(); }
/* SITE-C-FIX2 10/11 (its own proof tour, 844x390 W4 Concept Math B, 25 shapes): growFloor judges overflow against the BOARD box, so a
   grown field could wrap into one more row and push the number keys below the panel / the screen (keys at y 348-396 on a 390 px screen).
   Here, after the floor fit, every thing in the zone and the keys must lie inside the panel and the screen; if not, the field's factor is
   lowered (binary search) until they do - the counted pictures keep the largest size the screen holds. */
function fldInside(its,rws,base){ const pad=document.querySelector('#t8_app .pad'); if(!pad) return;
  const ok=()=>{ const P=pad.getBoundingClientRect(), bot=Math.min(P.bottom,innerHeight)-1, top=Math.max(P.top,0);
    return [...document.querySelectorAll('#t8_zone *,#t8_ctl *')].every(e=>{ const r=e.getBoundingClientRect(); if(r.width<1||r.height<1) return true; return r.bottom<=bot&&r.top>=top; }); };
  if(ok()) return;
  const cur=its.length&&base[0]?(its[0].getBoundingClientRect().width/base[0]):1, set=f=>its.forEach((e,i)=>{ const w=(base[i]*f).toFixed(1)+'px'; e.style.setProperty('flex','0 0 '+w); e.style.setProperty('width',w); e.style.setProperty('height',w); });
  let lo=1, hi=Math.max(1,cur); set(lo); if(!ok()){ its.forEach(e=>['flex','width','height'].forEach(q=>e.style.removeProperty(q))); rws.forEach(r=>r.style.removeProperty('flex-wrap')); return; }
  for(let i=0;i<10;i++){ const mid=(lo+hi)/2; set(mid); if(ok()) lo=mid; else hi=mid; } set(lo);
  const k='t8|w'+wn()+'|'+act+'|r'+roundIdx; if(window.M8_FLOOR&&M8_FLOOR[k]){ M8_FLOOR[k].f=+lo.toFixed(3); M8_FLOOR[k].inside=true; } }
function floorFldSoon(){ const seq=K.runSeq, go=()=>{ if(seq===K.runSeq&&stage==='T') floorFld(); }; K.later(go,60); K.later(go,450); K.later(go,1500); }
window.addEventListener('resize',()=>{ if(K&&stage==='T'&&document.querySelector('#t8_zone .m8Fld')) K.later(floorFld,80); });
function markCol(){ const p=R[roundIdx].p; p.cats.forEach((c,i)=>{ const e=document.getElementById('t8_nm'+i); if(e) e.classList.toggle('now',i===col); });
  [...document.querySelectorAll('#t8_zone .m8Fld .it')].forEach(e=>e.classList.toggle('lit', !!p.cats[col] && e.dataset.k===p.cats[col].k)); }
function tapNum(n,b){ if(locked||stage!=='T') return; K.play('tap'); const p=R[roundIdx].p, c=p.cats[col];
  if(n!==c.count){ K.play('wrong'); shakeEl(b); return; }
  const e=document.getElementById('t8_nm'+col); e.textContent=n; e.classList.add('ok'); K.play('pop'); col++;
  if(col<p.cats.length){ markCol(); return; }
  markCol(); win('t'); }
function renderG(){ const p=R[roundIdx].p; stage='G'; row=0; drawn=0; locked=false;
  $('ribbon').textContent=p.ribbon; $('ribbonNote').textContent=p.note||''; $('qPre').innerHTML=p.say_graph||'Use the table to make a <b>graph</b>.'; $('qAsk').innerHTML='Draw the '+(p.kind==='shapes'?'shapes':'pictures')+' to complete the <b>graph</b>.';
  $('zone').innerHTML=tableHTML(p,true)+'<div class="m8Gr" style="--c:'+p.cells+'">'+p.cats.map((c,i)=>'<div class="lb" id="t8_lb'+i+'" style="color:'+(LBLCOL[c.k]||'')+'">'+c.label+'</div>'
     +Array.from({length:p.cells},(_,j)=>'<div class="cl" id="t8_c'+i+'_'+j+'"></div>').join('')).join('')+'</div>';
  $('ctl').innerHTML='<div class="m8Say" id="t8_say"></div><div class="m8Btns"><button type="button" class="m8Btn" id="t8_draw"><span class="pl">+</span><span>Draw one</span></button><button type="button" class="m8Btn done" id="t8_done"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg><span>Done</span></button></div><div class="m8Pick" id="t8_pick" hidden></div>';
  document.getElementById('t8_draw').addEventListener('click',draw); document.getElementById('t8_done').addEventListener('click',done);
  markRow(); ask(R[roundIdx].b+'_g_q'); c8CtlSoon(); }
function markRow(){ const p=R[roundIdx].p; p.cats.forEach((c,i)=>{ const e=document.getElementById('t8_lb'+i); if(e) e.classList.toggle('now', stage==='G'&&i===row); const t=document.getElementById('t8_nm'+i); if(t) t.classList.toggle('now', stage==='G'&&i===row); });
  const s=document.getElementById('t8_say'); if(s&&stage==='G'&&p.cats[row]) s.innerHTML='<b>'+p.cats[row].label+'</b>: '+drawn+' drawn';
  const d=document.getElementById('t8_draw'); if(d) d.disabled=locked||drawn>=p.cells; const o=document.getElementById('t8_done'); if(o) o.disabled=locked; }
function draw(){ if(locked||stage!=='G') return; const p=R[roundIdx].p; if(drawn>=p.cells) return; K.play('tap');
  const c=document.getElementById('t8_c'+row+'_'+drawn); c.innerHTML=ico(p.cats[row].k); c.classList.add('on'); drawn++; K.play('pop'); markRow(); }
function done(){ if(locked||stage!=='G') return; K.play('tap'); const p=R[roundIdx].p, c=p.cats[row];
  if(drawn!==c.count){ K.play('wrong'); shakeEl(document.getElementById('t8_done')); const seq=K.runSeq; locked=true; markRow();
    K.later(()=>{ if(seq!==K.runSeq) return; for(let j=0;j<p.cells;j++){ const e=document.getElementById('t8_c'+row+'_'+j); e.innerHTML=''; e.classList.remove('on'); } drawn=0; locked=false; markRow(); },600); return; }
  for(let j=0;j<drawn;j++) document.getElementById('t8_c'+row+'_'+j).classList.add('ok');
  K.play('correct'); row++; drawn=0;
  if(row<p.cats.length){ markRow(); return; }
  if(p.ask) pick('most'); else win('g'); }
function pick(which){ const p=R[roundIdx].p; stage=which; markRow();
  document.querySelector('#t8_ctl .m8Btns').hidden=true; const need=p[which].length, two=need>1; let got=new Set();   /* SITE-C-TIE-1 11/10: tied kinds = every one of them must be tapped */
  document.getElementById('t8_say').innerHTML=two?((which==='most'?'Look at the <b>graph</b>. ':'')+'Which <b>two</b> have the <b>'+(which==='most'?'most':'fewest')+'</b>? Tap <b>both</b>.'):(which==='most'?'Look at the <b>graph</b>. Which has the <b>most</b>?':'Which has the <b>fewest</b>?');
  const box=document.getElementById('t8_pick'); box.hidden=false; box.style.setProperty('--n',p.cats.length);
  box.innerHTML=p.cats.map(c=>'<button type="button" class="m8Cat" data-k="'+c.k+'"><span class="ci">'+ico(c.k)+'</span><span class="cn">'+c.label+'</span></button>').join('');
  c8CtlSoon();
  [...box.children].forEach(b=>b.addEventListener('click',()=>{ if(locked) return; K.play('tap');
    if(!p[which].includes(b.dataset.k)){ K.play('wrong'); shakeEl(b); return; }
    if(got.has(b.dataset.k)) return; got.add(b.dataset.k); b.classList.add('ok'); K.play('pop'); if(got.size<need) return;   /* SITE-C-TIE-1: one right tap of two does not win */
    if(which==='most'){ const seq=K.runSeq; locked=true; K.later(()=>{ if(seq!==K.runSeq) return; locked=false; pick('least'); },500); } else win('g'); }));
  /* SITE-FIX2-BC 10/5 (QA2-V6 V6-05; William 9/16 "the question is always heard", 10/5 03:09 no voice cut off): the graph question is
     ASKED like every other question - the answer buttons wake when it has been heard (taps are swallowed while it plays), once per
     problem (G4), and the speaker button replays it */
  K.sayNode=K.stopSound(K.sayNode); K.asking=true; K.ask(two?(which==='most'?'tab_most2':'tab_least2'):(which==='most'?'tab_most':'tab_least'), null, which==='most'?(two?5000:4000):(two?3500:2500), 'tab8|'+act+'|r'+roundIdx+'|'+(R[roundIdx].b||'')+'|'+which); }
function ask(key){ K.resetHeroes(); const seq=K.runSeq; K.asking=true; K.later(()=>{ if(seq===K.runSeq) K.ask(key); },400); }
function win(t){ locked=true; stage='won'; K.play('correct'); score++; K.litStars(score);
  const r=R[roundIdx], w=tabWords(r.p), i=r.p.cats[0].count, seq=K.runSeq;
  const L=t==='q'?[QS[r.q].l1,QS[r.q].l2,QS[r.q].praise]:t==='t'?[w.tl1,w.tl2,PRAISE[i%4]]:[w.gl1,w.gl2,PRAISE[(i+1)%4]];
  const key=t==='q'?qw().ck(r.q+1):(r.b+'_'+t+'_c');
  K.later(()=>{ if(seq!==K.runSeq) return;
    K.celebrate(key, L[2], '<span class="ln">'+L[0]+'</span><span class="ln">'+L[1]+'</span>', ()=>{ roundIdx++; if(roundIdx<R.length) render(); else endOrNext(K,'tab8',act,R.length,score); }); },700); }
/* SITE-C-FIX3 10/12 (QA2-C34d F-W3-2 / F-W4-2, 768 x 1024): on an upright tablet the heroes stand at the board's foot beside the number
   keys, the answer cards and the Draw buttons (keys 1/5/6/10 were inside the heroes' boxes up to 50 x 55 px, the 'square' / 'star' cards
   inside the talking heroes' video boxes 71-117 x 13). Every control row of #t8_ctl that reaches a hero's height is kept inside the gap
   between the two heroes' boxes (the whole box - the talking video covers it), 8 px clear, centred; weeks 3-4, screens at least 600 x 600
   (tablets both ways, laptops, TVs; weeks 1-2 and the phones keep their layout). Run at every draw of the controls, 120 / 600 ms later and on resize. */
function c8CtlClear(){ const app=document.getElementById('t8_app'), ctl=document.getElementById('t8_ctl'); if(!app||!ctl) return; const pad=app.querySelector('.pad')||app;
  const els=[...ctl.children]; els.forEach(e=>['max-width','margin-left','margin-right'].forEach(q=>e.style.removeProperty(q)));
  if(!app.classList.contains('c8w34')) return;
  const big=innerWidth>=600&&innerHeight>=600, phoneUp=!big&&innerHeight>innerWidth;   /* self-sweep s1: also landscape tablets (1024 x 768 'star' card 6 x 126 into the talking hero's box) and upright phones (390 x 844 keys 6 / 10 into the heroes' drawn bodies, QA L-W4-3) */
  if(!big&&!phoneUp) return;
  /* tablets and larger: the heroes' whole boxes (a talking hero's video fills its box); upright phones: the heroes' DRAWN bodies (their boxes
     are wide transparent margins on a 390 px screen), and a key row is never narrowed under 260 px (five keys of >= 48 px) */
  const hs=big?[...pad.querySelectorAll('.hero')].map(h=>h.getBoundingClientRect()).filter(r=>r.width>2&&r.height>2)
              :((window.M8KIT&&M8KIT.heroBoxes)?M8KIT.heroBoxes(pad).map(b=>({left:b.l,right:b.r,top:b.t,bottom:b.b})):[]);
  if(!hs.length) return;
  const P=pad.getBoundingClientRect(), mid=(P.left+P.right)/2;
  els.forEach(e=>{ if(e.hidden||!e.offsetWidth) return; const r=e.getBoundingClientRect(); let x0=null, x1=null;
    hs.forEach(h=>{ if(h.bottom>r.top&&h.top<r.bottom){ if((h.left+h.right)/2<mid) x0=Math.max(x0==null?-1e9:x0,h.right+8); else x1=Math.min(x1==null?1e9:x1,h.left-8); } });
    if(x0==null&&x1==null) return; const half=Math.min(x0==null?mid-r.left:mid-x0, x1==null?r.right-mid:x1-mid); if(2*half>=r.width-0.5) return; if(!big&&2*half<260) return;
    e.style.setProperty('max-width',Math.max(160,Math.floor(2*half))+'px','important'); e.style.setProperty('margin-left','auto','important'); e.style.setProperty('margin-right','auto','important');
    /* self-sweep s2 (2c8caa16e9c5, 1024 x 768): the narrowed number-key row drew its keys 46 px wide - under the 48 px touch floor. A row is
       narrowed only as far as every key / card in it stays >= 48 px wide: widened again in 8 px steps, and left whole if it cannot. */
    const tk=[...e.querySelectorAll('button,.m8Num,.m8Cat')].filter(k=>k.offsetWidth); const narrow=()=>tk.some(k=>k.getBoundingClientRect().width<48);
    if(tk.length&&narrow()){ let w=Math.max(160,Math.floor(2*half)); while(narrow()&&w<r.width){ w+=8; e.style.setProperty('max-width',w+'px','important'); }
      if(narrow()||w>=r.width) ['max-width','margin-left','margin-right'].forEach(q=>e.style.removeProperty(q)); } }); }
function c8CtlSoon(){ c8CtlClear(); const seq=K.runSeq; K.later(()=>{ if(seq===K.runSeq) c8CtlClear(); },120); K.later(()=>{ if(seq===K.runSeq) c8CtlClear(); },600); }
window.addEventListener('resize',()=>{ if(K&&document.getElementById('t8_ctl')&&document.querySelector('#t8_app .m8Tab')) K.later(c8CtlClear,90); });
function render(){ const r=R[roundIdx]; if(r.t==='q') renderQ(); else if(r.t==='t') renderT(); else renderG(); }
function start(a){ K.stopAll(); act=(a&&wk()['tab'+a])?a:'A'; window.Tab8Game._act=act; R=[]; const n=wn();
  topCelOff(K); if(act==='T'){ CTS.start(K); return; }   // SITE-BC 10/3: Thinking Math 1 = the poem pages as graph kinds (C2/G6/G7), above
  const dragWeek=(act==='T'&&n!==1);   // TM-C: weeks 2-4 Thinking Math 1 = a drag game, not the read-the-graph engine
  if(act==='T'&&n===1){ const T=qw(), p=page(T.page); QS=T.qs;      // 9/30 William: Thinking Math 1 = questions on the finished THEME graph (week 1 only)
    const cells=Math.max(p.cells, ...QS.filter(s=>s.add).map(s=>p.cats.find(c=>c.k===s.add[0]).count+s.add[1]));   // room for the 'k more come' row
    QS.forEach((s,i)=>R.push({p:p,t:'q',b:'w'+n+'_'+T.page,q:i,cells:cells})); }
  else if(act!=='T') wk()['tab'+act].forEach(id=>{ const p=page(id); R.push({p:p,t:'t',b:'w'+n+'_'+id}); R.push({p:p,t:'g',b:'w'+n+'_'+id}); });
  roundIdx=0; score=0; locked=true; stage=''; dgRoundIdx=0;
  document.querySelector('#t8_app .title').textContent=TITLE[act]; $('app').classList.toggle('orange', act==='T'); $('app').classList.toggle('c8w34', n>=3);   /* SITE-C-FIX2 10/10: weeks 3-4 (c8_tm.css block 12) */ K.preloadHeroes();
  K.buildStars(dragWeek ? (n===4?2:DRAGBUILD[n].rounds.length) : R.length); K.litStars(0);   // week 4: 2 star-rounds (build the shelves, then the line-up) - same celebrate+Next pattern as weeks 2-3
  $('zone').innerHTML=''; $('ctl').innerHTML=''; $('qPre').innerHTML=''; $('qAsk').innerHTML='';
  const seq=K.runSeq; present(K,'tab'+act,()=>{ if(seq!==K.runSeq) return;
    if(dragWeek){ if(n===4) renderShop(); else renderBuildRound(); } else render(); }); }
window.Tab8Game={ _busy(){ return !!K.asking; }, _jump(i){ K.stopAll(); roundIdx=i; render(); },   /* SITEBC 10/6: QA probe hook (draws round i) */ _act:'A', start(a){ start(a); }, stop(){ K.stopAll(); locked=true; if(window.Hub) Hub.silence(); },
  _ct(){ return CTS.state(); }, _pie(){ return CTS.pie(); },
  _state(){ if(act==='T'&&wn()!==1){ return { drag:true, dragStep:(wn()===4?shopStep:dgStep), roundIdx:dgRoundIdx, locked:locked,
      cats:dgCats.map(c=>c.k), need:Object.fromEntries(dgCats.map(c=>[c.k,c.count])), placed:Object.assign({},dgPlacedCt) }; }
    const r=R[roundIdx]; return r?{t:r.t, stage:stage, locked:locked, sel:sel.slice(), col:col, row:row, drawn:drawn, page:r.p.id, counts:r.p.cats.map(c=>c.count), keys:r.p.cats.map(c=>c.k), most:r.p.most, least:r.p.least, ask:r.p.ask, cells:r.cells||r.p.cells, q:r.q, qadd:r.t==='q'?(QS[r.q].add||null):null, qtext:r.t==='q'?plain(QS[r.q].q):null, qkind:r.t==='q'?QS[r.q].kind:null, qans:r.t==='q'?QS[r.q].ans:null, qopts:r.t==='q'?QS[r.q].opts:null}:null; } };
wire(K,()=>window.Tab8Game);
})();

/* ---------------- eq8: EQUAL GROUPS ("__ plus __ is the same as __ times __.") ---------------- */
function eqWords(n,g){ const plus=Array.from({length:g},()=>NUMW[n]).join(' plus '); const s=plus.charAt(0).toUpperCase()+plus.slice(1)+' is the same as '+NUMW[n]+' times '+NUMW[g]+'.';
  return { say:s, plus:Array.from({length:g},()=>n).join(' + '), total:n*g }; }
(function(){
const K=c8SkipKit(makeCKit('e8')), $=K.$; heroes(K); fixCelebrate(K);
let R=[], roundIdx=0, score=0, locked=false, act='set1', step=0;
const seen={};
/* the story per week (spec W24 s4). pl(k) = the picture's plural as the week table names it */
/* TM-C 2026-10-01: Thinking Math 2 for weeks 2-4 is a DRAG game now ("Hive delivery" / "Stargazing rows" /
   "Equal bags" - TM_UPGRADE_SPEC_20261001.md): drag the same number into every group, then tap the times sentence.
   Only week 1 keeps the old "covered fields" tap story (TM[1].story, used only when wn()===1 below). */
const TM={
 1:{qk:'fields_q', qv:'The second field has the same number. Add both fields, then tap the times sentence that means the same.', story:(n,k)=>'<b>'+n+'</b> '+(n===1?k:k+'s')+' are in the left field. The right field has the <b>same</b> number.'},
 2:{qk:'c_w2_tm2_q', qv:'Put the same number of bees in every hive. Then tap the times sentence.', noun:'hive', cls:'hive', pre:'The bees need homes!'},
 3:{qk:'c_w3_tm2_q', qv:'Make every row the same. Then tap the times sentence.', noun:'row', cls:'nightrow', pre:"Let's line up the stars in equal rows."},
 4:{qk:'c_w4_tm2_q', qv:'Put the same number in every bag. Then find the times sentence.', noun:'bag', cls:'bag', pre:'The customers want equal bags.'} };
function pl(k){ for(const n in W){ for(const p of W[n].pages){ const c=p.cats.find(c=>c.k===k); if(c) return c.plural; } } return k+'s'; }
function tmw(){ return TM[wn()]||TM[1]; }
for(const n in W){ const S=W[n].eq; ['set1','set2','tm'].forEach((s,i)=>{ const q=(i===0&&S.ask1)||(i===1&&S.ask2)||S.ask;
    if(s==='tm'){ const T=TM[n]||TM[1]; K.reg(T.qk, vdir+T.qk+'.mp3', T.qv); }   // 9/30 William: Thinking Math 2 = a covered-groups story (week 1 TWO FIELDS; spec W24 s4 for weeks 2-4)
    else K.reg('w'+n+'_eq_q_'+s, vdir+'w'+n+'_eq_q_'+s+'.mp3', plain(q)+' How many are in each group?');
    S[s].forEach(r=>{ const k=r[0]+'_'+r[1]; if(seen[k]) return; seen[k]=1; const w=eqWords(r[0],r[1]);
      K.reg('eq_c_'+k, vdir+'eq_c_'+k+'.mp3', PRAISE[(r[0]+r[1])%4]+' '+w.say); }); }); }   // one file per FACT
function ask(){ const S=wk().eq; return (act==='set1'&&S.ask1)||(act==='set2'&&S.ask2)||S.ask; }
function frame(a,b,c,d){ const f=(v,cls)=>'<span class="bl '+cls+(v===''?'':' on')+'">'+(v===''?'&nbsp;':v)+'</span>';
  const g=(R[roundIdx]&&R[roundIdx][1])||2;      // the book's frame has one blank per group: '__ plus __ plus __ is the same as __ times __.'
  return Array.from({length:g},(x,i)=>f(i===0?a:b,'r')).join(' plus ')+' is the same as '+f(c,'r')+' times <span style="white-space:nowrap">'+f(d,'b')+'.</span>'; }
/* SITE-FIX2-BC 10/5 (QA2-V6 V6-06; William's B6 words were about Level B's subtraction stories - this is the director's QA finding on
   Level C): the right answer was ALWAYS the middle of the three (29/29). Now its place (left / centre / right) comes from a shuffled bag
   per choice set - over a run each place is right a third of the time, never three times in a row the same place; the three numbers
   still read in order, small to big. */
function choices(t,n){ const d=n>1?n:2, ok=[0]; if(t-1>0) ok.push(1); if(t-2>0) ok.push(2);
  const pos=nextPos('inall',ok);
  if(pos===0) return [t,t+1,t+d];
  if(pos===1) return [t-d>0?t-d:t-1,t,t+d];
  return (t-d>0&&d!==1)?[t-d,t-1,t]:[t-2,t-1,t]; }
function timesChoices(n,g){ const up=[[n,g+1],[n+1,g]].filter(p=>p[1]<=10), dn=[[n,g-1],[n-1,g]].filter(p=>p[0]>=1&&p[1]>=1), ok=[];
  if(up.length>=2) ok.push(0); if(up.length&&dn.length) ok.push(1); if(dn.length>=2) ok.push(2);
  const pos=nextPos('times',ok.length?ok:[0]), alts=[[n,g]].concat(pos===0?up.slice(0,2):pos===1?[up[0],dn[0]]:dn.slice(0,2));
  return alts.sort((a,b)=>(a[0]*a[1])-(b[0]*b[1])); }
/* ---- TM-C drag-equal-groups (weeks 2-4): drag n items into each of g zones (hive / row / bag per week), a zone
   that is already full shakes; when every zone holds n, tap the times sentence (reuses the existing 3-choice picker). ---- */
let eqPlacedCt={}, eqStep='';
function renderEqDrag(){ const n=wn(), T=TM[n], r=R[roundIdx], vn=r[0], vg=r[1], vk=r[2];
  eqStep='place'; locked=false; eqPlacedCt={}; for(let i=0;i<vg;i++) eqPlacedCt[i]=0;
  const items=Array.from({length:vn*vg},()=>vk);
  $('ribbon').textContent='Equal Groups'; $('ribbonNote').textContent=''; $('qPre').innerHTML=T.pre;
  $('qAsk').innerHTML='Drag the same number into every <b>'+T.noun+'</b>.';
  $('zone').innerHTML='<div class="m8DragWrap"><div class="m8DragField" id="e8_field">'
    +items.map((k,i)=>'<span class="m8DragItem" data-k="'+k+'" id="e8_it'+i+'">'+ico(k)+'</span>').join('')+'</div>'
    +'<div class="m8DragGrp" id="e8_grp" style="--n:'+vg+'">'+Array.from({length:vg},(_,i)=>
      '<div class="m8DragCol '+T.cls+'" data-i="'+i+'" id="e8_grp'+i+'"><div class="m8DragColLbl">'+(T.noun.charAt(0).toUpperCase()+T.noun.slice(1))+' '+(i+1)+'</div><div class="m8DragColBody" id="e8_grpbody'+i+'"></div><div class="m8DragColCount" id="e8_grpcount'+i+'">0/'+vn+'</div></div>').join('')+'</div></div>';
  $('ctl').innerHTML='';
  const getZones=()=>Array.from({length:vg},(_,i)=>document.getElementById('e8_grp'+i)), onTry=(item,zone)=>tryEqPlace(item,zone,vn);
  [...document.querySelectorAll('#e8_field .m8DragItem')].forEach(it=>DRAG.wireItem(it,getZones,onTry));
  getZones().forEach(z=>{ if(z) DRAG.wireZone(z, ()=>document.querySelector('#e8_field .m8DragPick'), onTry); });
  K.resetHeroes();
  if(roundIdx===0){ const seq=K.runSeq; K.asking=true; K.later(()=>{ if(seq===K.runSeq) K.ask(T.qk); },400); } }
function tryEqPlace(item,zone,vn){ if(locked||eqStep!=='place') return false; const i=Number(zone.dataset.i);
  if(eqPlacedCt[i]>=vn){ K.play('wrong'); return false; }      // a zone already at n shakes - a different count is wrong, not just 'any zone'
  K.play('tap'); item.classList.add('placed'); const body=document.getElementById('e8_grpbody'+i);
  const clone=document.createElement('span'); clone.className='m8DragItem'; clone.innerHTML=item.innerHTML; body.appendChild(clone);
  eqPlacedCt[i]++; document.getElementById('e8_grpcount'+i).textContent=eqPlacedCt[i]+'/'+vn; K.play('pop');
  const r=R[roundIdx], vg=r[1];
  if(Object.keys(eqPlacedCt).length===vg && Object.values(eqPlacedCt).every(c=>c>=vn)){ eqStep='times'; K.later(renderEqTimes,300); }
  return true; }
function renderEqTimes(){ if(locked) return; const r=R[roundIdx], n=r[0], g=r[1];
  $('qAsk').innerHTML='Which <b>times</b> sentence means the same? Tap it.';
  const alts=[[n,g],[n,g+1],[n+1,g]].filter((p,i)=>i===0||p[1]<=10); if(alts.length<3) alts.push([n,Math.max(1,g-1)]);
  const order=alts.slice().sort((a,b)=>(a[0]*a[1])-(b[0]*b[1]));
  $('ctl').innerHTML='<div class="m8Pad few" id="e8_pad"></div>';
  const p=document.getElementById('e8_pad'); p.innerHTML=order.map(a=>'<button type="button" class="m8Num times" data-k="'+a[0]+'_'+a[1]+'">'+a[0]+' × '+a[1]+'</button>').join('');
  p.querySelectorAll('.times').forEach(x=>x.addEventListener('click',()=>pickEqTimes(x))); }
function pickEqTimes(b){ if(locked||eqStep!=='times') return; const r=R[roundIdx], n=r[0], g=r[1], w=eqWords(n,g); K.play('tap');
  if(b.dataset.k!==n+'_'+g){ K.play('wrong'); shakeEl(b); return; }
  locked=true; K.play('pop'); b.classList.add('on'); [...document.getElementById('e8_pad').children].forEach(x=>{ if(x!==b) x.classList.add('dim'); });
  K.play('correct'); score++; K.litStars(score); const seq=K.runSeq;
  K.later(()=>{ if(seq!==K.runSeq) return;
    K.celebrate('eq_c_'+n+'_'+g, PRAISE[(n+g)%4], '<span class="ln"><b>'+w.plus+'</b> is the same as <b>'+n+' × '+g+'</b>.</span><span class="ln">'+w.say.replace(/\.$/,'!')+'</span>',
      ()=>{ roundIdx++; if(roundIdx<R.length) renderRound(); else endOrNext(K,'eq8',act,R.length,score); }); },700); }
function renderRound(){ if(act==='tm'&&wn()!==1){ renderEqDrag(); return; }
  locked=false; step=1; const r=R[roundIdx], n=r[0], g=r[1];
  $('ribbon').textContent='Adding Equal Groups'; $('ribbonNote').textContent='';
  $('qPre').innerHTML=ask();
  $('zone').innerHTML='<div class="m8Grp" style="--g:'+g+'">'+Array.from({length:g},()=>'<div class="gp" data-n="'+n+'">'+Array.from({length:n},()=>'<span>'+ico(r[2])+'</span>').join('')+'</div>').join('')+'</div>'
    +'<div class="m8Frame" id="e8_frame">'+frame('','','','')+'</div><div class="m8Eq" id="e8_eq"></div>';
  $('ctl').innerHTML='<div class="m8Pad" id="e8_pad"></div>';
  if(act==='tm'){ step=8; const w=eqWords(n,g); $('ribbon').textContent='Equal Groups Story';
    $('qPre').innerHTML=tmw().story(n,r[2]); $('qAsk').innerHTML='How many <b>in all</b>? Tap the number.';
    const gps=[...document.querySelectorAll('#e8_zone .m8Grp .gp')]; gps.slice(1).forEach(x=>{ x.classList.add('hid'); x.insertAdjacentHTML('beforeend','<span class="hidLbl">the same</span>'); });
    document.getElementById('e8_frame').innerHTML=frame(n,n,'',''); document.getElementById('e8_eq').innerHTML='<span>'+w.plus+' = <b class="q">?</b></span>';
    const p=document.getElementById('e8_pad'); p.classList.add('few'); pad(p,choices(w.total,n),tapTotal); }
  else setStep();
  floorEqSoon();
  K.resetHeroes();
  if(roundIdx===0){ const seq=K.runSeq; K.asking=true; K.later(()=>{ if(seq===K.runSeq) K.ask(act==='tm'?tmw().qk:'w'+wn()+'_eq_q_'+act); },400); } }
/* SITEBC 10/6 (LAW_DIGEST 25e: counted pictures >= 32 px; KIT CHANGE 9): the circles grow (and may wrap to two rows) until the things
   in them reach 32 px, as far as the board holds them (M8KIT.growFloor); re-run when the covered circles open and on a resize */
function floorEq(){ const grp=document.querySelector('#e8_zone .m8Grp'); if(!grp||!window.M8KIT||!M8KIT.growFloor) return; const gps=[...grp.querySelectorAll('.gp')];
  gps.forEach(g=>['flex','width','height','padding'].forEach(q=>g.style.removeProperty(q))); grp.style.removeProperty('flex-wrap');
  const base=gps.map(g=>({D:g.getBoundingClientRect().width, p:parseFloat(getComputedStyle(g).paddingTop)||0}));
  M8KIT.growFloor({pfx:'e8', key:'e8|w'+wn()+'|'+act+'|r'+roundIdx+'|s'+step, items:()=>[...grp.querySelectorAll('.gp>span:not(.hidLbl)>*')],
    apply:f=>{ grp.style.setProperty('flex-wrap','wrap'); gps.forEach((g,i)=>{ const D=(base[i].D*f).toFixed(1)+'px'; g.style.setProperty('flex','0 0 '+D); g.style.setProperty('width',D); g.style.setProperty('height',D); g.style.setProperty('padding',(base[i].p*f).toFixed(1)+'px'); }); } }); }
function floorEqSoon(){ const seq=K.runSeq, go=()=>{ if(seq===K.runSeq) floorEq(); }; K.later(go,60); K.later(go,500); K.later(go,1500); }
window.addEventListener('resize',()=>{ if(K&&document.querySelector('#e8_zone .m8Grp')) K.later(floorEq,80); });
function tapTotal(v,b){ if(locked||step!==8) return; K.play('tap'); const r=R[roundIdx], n=r[0], g=r[1], w=eqWords(n,g);
  if(v!==w.total){ K.play('wrong'); shakeEl(b); return; }
  K.play('pop'); step=9; document.querySelectorAll('#e8_zone .m8Grp .gp.hid').forEach(x=>{ x.classList.remove('hid'); x.classList.add('shown'); const l=x.querySelector('.hidLbl'); if(l) l.remove(); }); floorEqSoon();
  document.getElementById('e8_frame').innerHTML=frame(n,n,n,''); document.getElementById('e8_eq').innerHTML='<span>'+w.plus+' = <b>'+w.total+'</b></span>';
  $('qAsk').innerHTML='Which <b>times</b> sentence means the same? Tap it.';
  const order=timesChoices(n,g); const p=document.getElementById('e8_pad'); p.classList.add('few');   // SITE-FIX2-BC 10/5 (V6-06): the right sentence was always first (smallest)
  p.innerHTML=order.map(a=>'<button type="button" class="m8Num times" data-k="'+a[0]+'_'+a[1]+'">'+a[0]+' × '+a[1]+'</button>').join('');
  p.querySelectorAll('.times').forEach(x=>x.addEventListener('click',()=>pick(x))); }
function pick(b){ if(locked||step!==9) return; K.play('tap'); const r=R[roundIdx], n=r[0], g=r[1], w=eqWords(n,g);
  if(b.dataset.k!==n+'_'+g){ K.play('wrong'); shakeEl(b); return; }
  locked=true; K.play('pop'); b.classList.add('on'); [...document.getElementById('e8_pad').children].forEach(x=>{ if(x!==b) x.classList.add('dim'); });
  document.getElementById('e8_frame').innerHTML=frame(n,n,n,g); document.getElementById('e8_eq').innerHTML='<span>'+w.plus+' = <b>'+w.total+'</b></span><span>'+n+' × '+g+' = <b>'+w.total+'</b></span>';
  K.play('correct'); score++; K.litStars(score);
  const seq=K.runSeq;
  K.later(()=>{ if(seq!==K.runSeq) return;
    K.celebrate('eq_c_'+n+'_'+g, PRAISE[(n+g)%4], '<span class="ln"><b>'+w.plus+'</b> is the same as <b>'+n+' × '+g+'</b>.</span><span class="ln">'+w.say.replace(/\.$/,'!')+'</span>',
      ()=>{ roundIdx++; if(roundIdx<R.length) renderRound(); else endOrNext(K,'eq8',act,R.length,score); }); },700); }
function setStep(){ const r=R[roundIdx], n=r[0], g=r[1], w=eqWords(n,g), p=document.getElementById('e8_pad');
  if(step===1){ $('qAsk').innerHTML='How many are in <b>each group</b>?'; pad(p,[1,2,3,4,5,6,7,8,9,10],tap); }
  else if(step===2){ $('qAsk').innerHTML='How many <b>groups</b>?'; pad(p,[1,2,3,4,5,6,7,8,9,10],tap); }
  else { $('qAsk').innerHTML='How many <b>in all</b>?'; p.classList.add('few'); pad(p,choices(w.total,n),tap); } }
function tap(v,b){ if(locked) return; K.play('tap'); const r=R[roundIdx], n=r[0], g=r[1], w=eqWords(n,g);
  const want=step===1?n:step===2?g:w.total;
  if(v!==want){ K.play('wrong'); shakeEl(b); return; }
  K.play('pop');
  if(step===1){ document.getElementById('e8_frame').innerHTML=frame(n,n,n,''); document.getElementById('e8_eq').innerHTML='<span>'+w.plus+' = <b class="q">?</b></span>'; step=2; setStep(); return; }
  if(step===2){ document.getElementById('e8_frame').innerHTML=frame(n,n,n,g); document.getElementById('e8_eq').innerHTML='<span>'+w.plus+' = <b class="q">?</b></span><span>'+n+' × '+g+' = <b class="q">?</b></span>'; step=3; setStep(); return; }
  locked=true; document.getElementById('e8_eq').innerHTML='<span>'+w.plus+' = <b>'+w.total+'</b></span><span>'+n+' × '+g+' = <b>'+w.total+'</b></span>';
  document.getElementById('e8_pad').innerHTML=''; K.play('correct'); score++; K.litStars(score);
  const seq=K.runSeq;
  K.later(()=>{ if(seq!==K.runSeq) return;
    K.celebrate('eq_c_'+n+'_'+g, PRAISE[(n+g)%4], '<span class="ln"><b>'+w.plus+'</b> is the same as <b>'+n+' × '+g+'</b>.</span><span class="ln">'+w.say.replace(/\.$/,'!')+'</span>',
      ()=>{ roundIdx++; if(roundIdx<R.length) renderRound(); else endOrNext(K,'eq8',act,R.length,score); }); },650); }
function start(a){ K.stopAll(); act=(a&&wk().eq[a])?a:'set1'; window.Eq8Game._act=act; R=wk().eq[act]; roundIdx=0; score=0; locked=true; step=0;
  topCelOff(K); if(act==='tm'){ TT.start(K); return; }   // SITE-BC 10/3 C3: Thinking Math 2 = the times table, above
  document.querySelector('#e8_app .title').textContent=TITLE[act]; $('app').classList.toggle('orange', act==='tm'); $('app').classList.toggle('c8w34', wn()>=3);   /* SITE-C-FIX2 10/10: weeks 3-4 boards carry c8w34 (the counted-picture floor rules, c8_tm.css block 12) */ K.preloadHeroes(); K.buildStars(R.length); K.litStars(0);
  $('zone').innerHTML=''; $('ctl').innerHTML=''; $('qPre').innerHTML=''; $('qAsk').innerHTML='';
  const seq=K.runSeq; present(K,'eq_'+act,()=>{ if(seq===K.runSeq) renderRound(); }); }
window.Eq8Game={ _busy(){ return !!K.asking; }, _jump(i){ K.stopAll(); roundIdx=i; renderRound(); }, _reveal(){ document.querySelectorAll('#e8_zone .m8Grp .gp.hid').forEach(x=>{ x.classList.remove('hid'); x.classList.add('shown'); const l=x.querySelector('.hidLbl'); if(l) l.remove(); }); floorEqSoon(); },   /* SITEBC 10/6: QA probe hooks */ _act:'set1', start(a){ start(a); }, _tt(){ return TT.state(); }, stop(){ K.stopAll(); locked=true; if(window.Hub) Hub.silence(); },
  _state(){ const r=R[roundIdx]; if(!r) return null; if(act==='tm'&&wn()!==1){ return { drag:true, eqStep:eqStep, roundIdx:roundIdx, locked:locked, n:r[0], g:r[1], placed:Object.assign({},eqPlacedCt) }; }
    return {step:step, n:r[0], g:r[1], total:r[0]*r[1]}; } };
wire(K,()=>window.Eq8Game);
})();

/* ---------------- read8: READ ALOUD (the film's Part 6, William 9/27) - the same engine as Levels A and B ---------------- */
(function(){
const K=c8SkipKit(makeCKit('r8')), $=K.$; heroes(K);
const SR=window.SpeechRecognition||window.webkitSpeechRecognition||null;
const PASS=0.7;
const FUNC=new Set('a an the is are am was were be we i you he she it they my your our his her its this that these those and or but of in on at to by for with from as do does did can will let s t so too very here there all now then'.split(' '));   // 9/30 QA-2 F19: 'all' is a little word   // 9/30 QA-2 F1: little words may be missed; every OTHER word of the line must be heard
let MAP=[], L=[], idx=0, score=0, locked=false, tries=0, rec=null, hearing=false;
for(const n in W){ (W[n].poem||[]).forEach((pg,p)=>pg.lines.forEach((t,i)=>{ K.reg('w'+n+'_read_'+(p+1)+'_'+(i+1), vdir+'w'+n+'_read_'+(p+1)+'_'+(i+1)+'.mp3', t); })); }
K.reg('read_q', vdir+'read_q.mp3', 'Now you read it! Press the button and read the line.');
const NUMW={zero:'0',one:'1',two:'2',three:'3',four:'4',five:'5',six:'6',seven:'7',eight:'8',nine:'9',ten:'10',eleven:'11',twelve:'12',thirteen:'13',fourteen:'14',fifteen:'15',sixteen:'16',seventeen:'17',eighteen:'18',nineteen:'19',twenty:'20',thirty:'30',forty:'40',fifty:'50',sixty:'60',seventy:'70',eighty:'80',ninety:'90'};
function norm(s){ return String(s).toLowerCase().replace(/[’]/g,"'").replace(/[^a-z0-9' ]+/g,' ').replace(/\s+/g,' ').trim().split(' ').filter(Boolean).map(w=>NUMW.hasOwnProperty(w)?NUMW[w]:w); }
/* 9/30 QA-2 F18: 'bed' passed for 'red', 'book' for 'look'. A word now counts only when it is the word itself or the same word with one letter more or less at its END (shape / shapes, sport / sports). */
function near(a,b){ if(a===b) return true; if(Math.abs(a.length-b.length)!==1||Math.min(a.length,b.length)<3) return false; const s=a.length<b.length?a:b, l=a.length<b.length?b:a; return l.startsWith(s); }
function near_old(a,b){ if(a===b) return true; if(Math.abs(a.length-b.length)>1||Math.min(a.length,b.length)<3) return false;
  let i=0,j=0,d=0; while(i<a.length&&j<b.length){ if(a[i]===b[j]){i++;j++;} else { d++; if(d>1) return false; if(a.length>b.length) i++; else if(b.length>a.length) j++; else {i++;j++;} } } return d+(a.length-i)+(b.length-j)<=1; }
function match(want,heard){ const hit=want.map(()=>false); let j=0; want.forEach((w,i)=>{ for(let k=j;k<heard.length;k++){ if(near(w,heard[k])){ hit[i]=true; j=k+1; break; } } }); return hit; }
function paint(hit){ const sp=[...$('text').children], all=hit.length>0&&hit.every(Boolean); const on=sp.map((s,i)=>{ const t=MAP[i]||[]; return t.length?t.every(j=>!!hit[j]):null; });
  sp.forEach((s,i)=>{ let v=all||on[i]; if(v===null){ let j=i-1; while(j>=0&&on[j]===null) j--; if(j>=0) v=on[j]; else { j=i+1; while(j<on.length&&on[j]===null) j++; v=j<on.length?on[j]:false; } } s.classList.toggle('ok', !!v); }); }
function say(msg){ $('hint').textContent=msg||''; }
function stopRec(){ hearing=false; $('mic').classList.remove('on'); if(rec){ try{ rec.onresult=rec.onend=rec.onerror=null; rec.abort(); }catch(e){} rec=null; } }
function render(){
  locked=false; tries=0; stopRec(); const r=L[idx];
  $('ribbon').textContent='Read Aloud'; $('ribbonNote').textContent='';
  $('qPre').innerHTML='Now <b>you</b> read it!'; $('qAsk').innerHTML=SR?((window.Hub&&Number(Hub.week)===3)?((innerWidth<700||matchMedia('(pointer:coarse)').matches)?'Tap the Read button and read the line.':'Click the Read button and read the line.')/* H-SMALL 11/18 L7C-07 */:'Press the button and read the line.')/* FULLQA2 11/15 (F68): week 3 shows the house verb Click */:'Listen, then read the line to your teacher.';
  $('art').src=dir()+r.art+'?v='+D.v;
  $('text').innerHTML=r.text.split(' ').map(w=>'<span>'+w+'</span>').join(' ');
  MAP=[]; { let c=0; [...$('text').children].forEach(sp=>{ const n=norm(sp.textContent).length; MAP.push(Array.from({length:n},()=>c++)); }); }
  $('mic').hidden=!SR; say(SR?'':'This browser cannot listen. Read it to your teacher, then press the arrow.');
  K.resetHeroes();
  if(!SR) K.showNext(next);
  if(idx===0){ const seq=K.runSeq; K.asking=true; K.later(()=>{ if(seq===K.runSeq) K.ask('read_q'); },400); }
}
function next(){ idx++; if(idx<L.length) render(); else K.endGame(L.length,score); }
function passed(hit){
  locked=true; stopRec(); paint(hit.map(()=>true)); K.play('correct'); score++; K.litStars(score); say('');
  const r=L[idx], seq=K.runSeq;
  K.later(()=>{ if(seq!==K.runSeq) return; K.celebrate('read_ok_'+(idx%4), PRAISE[idx%4], '<span class="ln">You read it!</span><span class="ln"><b>'+r.text+'</b></span>', next); },500);
}
function failed(hit){ tries++; paint(hit); K.play('wrong'); say(tries>=2?'Good try! Listen, then try again.':'Try again. Read every word.'); if(tries>=2) K.showNext(next); }
function listen(){
  if(locked||hearing||!SR) return; K.hideNext(); K.sayNode=K.stopSound(K.sayNode); try{speechSynthesis.cancel();}catch(e){}
  const r=L[idx], want=norm(r.text), seq=K.runSeq; let best=want.map(()=>false), done=false;
  rec=new SR(); rec.lang='en-US'; rec.interimResults=true; rec.maxAlternatives=3; rec.continuous=false;
  const finish=()=>{ if(done||seq!==K.runSeq) return; done=true; stopRec(); const share=best.filter(Boolean).length/want.length, keyOk=want.every((w,i)=>best[i]||FUNC.has(w)); if(share>=PASS&&keyOk) passed(best); else failed(best); };
  rec.onresult=e=>{ if(seq!==K.runSeq) return; for(let i=0;i<e.results.length;i++){ for(let a=0;a<e.results[i].length;a++){ const hit=match(want, norm(e.results[i][a].transcript)); if(hit.filter(Boolean).length>best.filter(Boolean).length) best=hit; } }
    paint(best); if(best.every(Boolean)) finish(); };
  rec.onerror=e=>{ if(seq!==K.runSeq) return; if(e.error==='not-allowed'||e.error==='service-not-allowed'){ done=true; stopRec(); say('Please allow the microphone, then press the button again.'); K.showNext(next); } else if(e.error==='no-speech'){ done=true; stopRec(); say('I did not hear you. Press the button and read the line.'); } else if(e.error==='network'){ done=true; stopRec(); say('Listening needs the internet. Read it to your teacher, then press the arrow.'); K.showNext(next); } };
  rec.onend=()=>finish();
  hearing=true; $('mic').classList.add('on'); say('I am listening...');
  try{ rec.start(); }catch(e){ stopRec(); say('Press the button again.'); }
  K.later(()=>{ if(hearing&&seq===K.runSeq){ try{ rec.stop(); }catch(e){} } },9000);
}
$('mic').addEventListener('click',listen);
$('hear').addEventListener('click',()=>{ if(locked||hearing) return; const r=L[idx]; K.sayNode=K.stopSound(K.sayNode); try{speechSynthesis.cancel();}catch(e){} K.sayNode=K.play(r.key); });
for(let i=0;i<4;i++) K.reg('read_ok_'+i, vdir+'read_ok_'+i+'.mp3', PRAISE[i]+' You read it!');
function start(){ K.stopAll(); stopRec(); const n=wn(); L=[]; (wk().poem||[]).forEach((pg,p)=>pg.lines.forEach((t,i)=>L.push({text:t, art:pg.art, key:'w'+n+'_read_'+(p+1)+'_'+(i+1)})));
  idx=0; score=0; document.querySelector('#r8_app .title').textContent='Math Literature'; K.preloadHeroes(); K.buildStars(L.length); K.litStars(0); render(); }
window.Read8Game={ _busy(){ return !!K.asking; }, start(){ start(); }, stop(){ stopRec(); K.stopAll(); locked=true; if(window.Hub) Hub.silence(); }, _match:match, _norm:norm, PASS:PASS, _passes(text,heard){ const want=norm(text), hit=match(want,norm(heard)); return hit.filter(Boolean).length/want.length>=PASS && want.every((w,i)=>hit[i]||FUNC.has(w)); } };
wire(K,()=>window.Read8Game);
})();

return { W:W, PRAISE:PRAISE, weeksBuilt:(window.M8C_DATA.built||Object.keys(W).map(Number)), tabWords:tabWords, eqWords:eqWords };
})();

/* ================= SITE-1 10/3 (William: "for level C activities 1, the table and the animal pictures are too small in the landscape
   orientation; make sure that they are big; make sure other pictures are also big too"; director: at phone landscape every board
   activity on every level fills the stage height). PHONE LANDSCAPE ONLY ((orientation:landscape) and (max-height:500px)): the
   board's content (its direct children: field, table, graph, cards, number line, pads) is scaled with CSS zoom so it fills the
   free stage between the question block / stars above it, the heroes at its sides and the panel bottom - items scale with it, so
   tap targets only grow. Refit on every change of the board (a round, a step, a placed item) and on resize; it never grows a
   board past the free stage (it shrinks back if a step adds content). Portrait and desktop are untouched. ================= */
(function(){
  var MQ=window.matchMedia?window.matchMedia('(orientation:landscape) and (max-height:500px)'):null, KMAX=2.2, boards=[];
  function kids(b){ return [].slice.call(b.children).filter(function(k){ var s=getComputedStyle(k); return s.display!=='none'&&s.position!=='absolute'&&s.position!=='fixed'; }); }
  function fit(b){
    var ks=kids(b); ks.forEach(function(k){ k.style.zoom=''; }); b.removeAttribute('data-m8fit');
    if(!MQ||!MQ.matches||!b.offsetParent) return;
    if(b.querySelector('.sbcTS,.ctTS')) return;   /* SITE-FIX-BC 10/4: the Thinking Math 1 boards fit themselves (M8KIT.fitTS: every card whole, none on a hero) */
    var cs=getComputedStyle(b), br=b.getBoundingClientRect();
    var x0=br.left+parseFloat(cs.paddingLeft)-1, x1=br.right-parseFloat(cs.paddingRight)+1, y0=br.top+parseFloat(cs.paddingTop)-1, y1=br.bottom-parseFloat(cs.paddingBottom)+1;
    for(var pv=b.previousElementSibling;pv;pv=pv.previousElementSibling){ var pr=pv.getBoundingClientRect(), ps=getComputedStyle(pv); if(pr.height>1&&ps.visibility!=='hidden'&&ps.display!=='none'&&ps.position!=='absolute') y0=Math.max(y0,pr.bottom+4); }   /* never up into the stars / question block above */
    var vis=ks.filter(function(k){ return k.getBoundingClientRect().height>1; }); if(!vis.length||x1-x0<40||y1-y0<40) return;
    var zk=vis.filter(function(k){ return !k.matches('.m8Ctl'); }); if(!zk.length) zk=vis;   /* the board (field / table / graph / cards / line) scales; a control row under it (.m8Ctl) keeps its size */
    function span(){ var t=Infinity, bo=-Infinity, wide=false;
      vis.forEach(function(c){ [c].concat([].slice.call(c.querySelectorAll('*'))).forEach(function(e){ var r=e.getBoundingClientRect(); if(r.width<1||r.height<1) return;
        if(r.top<t) t=r.top; if(r.bottom>bo) bo=r.bottom; if(r.left<x0||r.right>x1) wide=true; }); });
      return {h:bo-t, wide:wide||t<y0}; }
    var s0=span(); if(s0.wide||s0.h>y1-y0) return;   /* it already does not fit: leave it as it was */
    var k=KMAX;
    for(var i=0;i<12;i++){ zk.forEach(function(c){ c.style.zoom=String(k); }); var s=span();
      if(s.h<=y1-y0&&!s.wide) break;
      k=Math.floor(k*(s.wide?0.94:Math.max(0.6,Math.min(0.98,(y1-y0)/s.h)))*100)/100; if(k<=1.02){ k=1; break; } }
    if(k<=1.02){ zk.forEach(function(c){ c.style.zoom=''; }); return; }
    b.setAttribute('data-m8fit',String(k));
  }
  function watch(b){ if(b._m8fit) return; b._m8fit=true; boards.push(b); var t=0, busy=false;
    var run=function(){ clearTimeout(t); t=setTimeout(function(){ busy=true; fit(b); setTimeout(function(){ busy=false; },0); },40); };
    new MutationObserver(function(){ if(!busy) run(); }).observe(b,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden'],characterData:false});
    b._m8run=run; run(); }
  function all(){ [].forEach.call(document.querySelectorAll('.game .board,.game .m8Board'),watch); boards.forEach(function(b){ b._m8run(); }); }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',all); else all();
  window.addEventListener('resize',function(){ boards.forEach(function(b){ b._m8run(); }); });
  if(MQ&&MQ.addEventListener) MQ.addEventListener('change',function(){ boards.forEach(function(b){ b._m8run(); }); });
})();

window.Hub = {
  current: null,
  // Every week has its OWN videos, thumbnails and titles — nothing is shared across weeks.
  videosByWeek:{
    1:{
      'concept-patterns':{title:'We Are at the Park',              src:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/videos/c7w1_concept.mp4?v=2', thumb:'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'},
      'poem':            {title:'C-7 · Week 1 · Math Literature — The Pattern Game',                src:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/videos/c7w1_literature.mp4?v=17', thumb:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/videos/thumbs/c7w1_literature.png?v=15'}
    },
    2:{
      'concept-patterns':{title:'Welcome to My Garden',            src:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/videos/c7w2_concept.mp4?v=1', thumb:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/videos/thumbs/c7w2_concept.png?v=2'},
      'poem':            {title:'C-7 · Week 2 · Math Literature',                 src:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/videos/c7w2_literature.mp4?v=5', thumb:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/videos/thumbs/c7w2_literature.png?v=5'}
    },
    3:{
      'concept-patterns':{title:'We Are in the Yard',               src:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/videos/c7w3_concept.mp4?v=1', thumb:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/videos/thumbs/c7w3_concept.png?v=2'},
      'poem':            {title:'C-7 · Week 3 · Math Literature',                 src:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/videos/c7w3_literature.mp4?v=2', thumb:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/videos/thumbs/c7w3_literature.png?v=2'}
    },
    4:{
      'concept-patterns':{title:'We Are in the Cave',             src:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/videos/c7w4_concept.mp4?v=1', thumb:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/videos/thumbs/c7w4_concept.png?v=2'},
      'poem':            {title:'C-7 · Week 4 · Math Literature',                 src:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/videos/c7w4_literature.mp4?v=2', thumb:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/videos/thumbs/c7w4_literature.png?v=2'}
    }
  },
  get videos(){ return this.videosByWeek[this.week] || this.videosByWeek[1]; },
  weekArt:{
    1:{ title:'Week 1 — At the Park!', sub:'The animals make a pattern.',
        videos:'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7', act1:'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7', act2:'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7', act3:'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7' },
    2:{ title:'Week 2 — In the Garden!', sub:'The plants are making a pattern.',
        videos:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w2/hub_w2_videos.png?v=3', act1:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w2/hub_w2_activities_1.png?v=3', act2:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w2/hub_w2_activities_2.png?v=3', act3:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w2/hub_w2_thinking_math.png?v=3' },
    3:{ title:'Week 3 — In the Yard!', sub:'The scooter, car, tree and moon make a pattern.',
        videos:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w3/hub_w3_videos.png?v=2', act1:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w3/hub_w3_activities_1.png?v=2', act2:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w3/hub_w3_activities_2.png?v=2', act3:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w3/hub_w3_thinking_math.png?v=2' },
    4:{ title:'Week 4 — In the Cave!', sub:'The spiders and rats make a pattern.',
        videos:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w4/hub_w4_videos.png?v=1', act1:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w4/hub_w4_activities_1.png?v=1', act2:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w4/hub_w4_activities_2.png?v=1', act3:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c7w4/hub_w4_thinking_math.png?v=1' }
  },
  applyWeekArt(week){
    const art=this.weekArt[week]||this.weekArt[1];
    const vids=this.videosByWeek[week]||this.videosByWeek[1];
    const title=document.getElementById('hubWeekTitle');
    const sub=document.getElementById('hubWeekSub');
    if(title) title.textContent=art.title;
    if(sub) sub.textContent=art.sub;
    const setImg=(sel,src)=>{ const img=document.querySelector(sel); if(img && src && img.getAttribute('src')!==src) img.src=src; };
    setImg('#hub .hubCard[data-idx="0"] .videoPlay img', art.videos);
    setImg('#hub .hubCard[data-idx="1"] .hubCardArt img', art.act1);
    setImg('#hub .hubCard[data-idx="2"] .hubCardArt img', art.act2);
    setImg('#hub .hubCard[data-idx="3"] .hubCardArt img', art.act3);
    setImg('#hub .hubCard[data-idx="4"] .fairytaleThumb img', vids.poem && vids.poem.thumb);
    // concept picker: this week's two videos (thumb + label)
    document.querySelectorAll('#c_stage .conceptPick').forEach(btn=>{
      const meta=vids[btn.dataset.act]; if(!meta) return;
      const img=btn.querySelector('.conceptThumbWrap img'); if(img && meta.thumb && img.getAttribute('src')!==meta.thumb) img.src=meta.thumb;
      const lab=btn.querySelector('span:not(.conceptThumbWrap)'); if(lab) lab.textContent=meta.title;
      btn.setAttribute('aria-label', meta.title);
    });
  },
  actMenus:{
    act1:{
      title:'Concept Math',
      options:[
        {launch:'cp', act:'a1', label:'Activity 1'},   // Creating Patterns: follow rules 1, 2, 3 and 4
        {launch:'cp', act:'a2', label:'Activity 2'}    // Creating Patterns: set your own rule, then use it with the animals
      ]
    },
    act2:{
      title:'Number Skills',
      options:[
        {launch:'ra', act:'a1', label:'Activity 1', blue:true},   // Repeated addition: 1+1, 2+2, 3+3
        {launch:'ra', act:'a2', label:'Activity 2', blue:true}    // Repeated addition: 4+4, 5+5, 6+6
      ]
    },
    act3:{
      title:'Thinking Math',
      options:[
        {launch:'tm1', label:'Activity 1', orange:true},   // application: which rule do the animals follow?
        {launch:'tm2', label:'Activity 2', orange:true}    // application: make the same number, then add
      ]
    }
  },
  actMenusW2:{
    act1:{
      title:'Concept Math',
      options:[
        {launch:'cp', act:'a1', label:'Activity 1'},   // three-shape rules 1, 2, 3 and 4
        {launch:'cp', act:'a2', label:'Activity 2'}    // set your own three-shape rule, then use it in the garden
      ]
    },
    act2:{
      title:'Number Skills',
      options:[
        {launch:'ra', act:'a1', label:'Activity 1', blue:true},   // 1+1+1, 2+2+2, 3+3+3 and the x3 that says it
        {launch:'ra', act:'a2', label:'Activity 2', blue:true}    // 4+4+4, 5+5+5, 6+6+6
      ]
    },
    act3:{
      title:'Thinking Math',
      options:[
        {launch:'tm1', label:'Activity 1', orange:true},   // application: which three-shape rule does the garden follow?
        {launch:'tm2', label:'Activity 2', orange:true}    // application: build three equal groups, then add them
      ]
    }
  },
  actMenusW3:{
    act1:{
      title:'Concept Math',
      options:[
        {launch:'cp', act:'a1', label:'Activity 1'},   // four-shape rules, part of each pattern given
        {launch:'cp', act:'a2', label:'Activity 2'}    // four-shape rules, every cell empty
      ]
    },
    act2:{
      title:'Number Skills',
      options:[
        {launch:'ra', act:'a1', label:'Activity 1', blue:true},   // 1,2,3 added four times, with n x 4
        {launch:'ra', act:'a2', label:'Activity 2', blue:true}    // 4,5,6 added four times, with n x 4
      ]
    },
    act3:{
      title:'Thinking Math',
      options:[
        {launch:'tm1', label:'Activity 1', orange:true},   // application: which four-shape rule does the yard follow?
        {launch:'tm2', label:'Activity 2', orange:true}    // application: build four equal groups, then add them
      ]
    }
  },
  kitMenu:{
    title:'Play Kit',
    options:[
      {launch:'ky', label:'Pattern Cards',  orange:true},
      {launch:'km', label:'My Own Rule',    orange:true},
      {launch:'pb', label:'Pattern Blocks', orange:true}
    ]
  },
  actMenusW4:{
    act1:{
      title:'Concept Math',
      options:[
        {launch:'cp', act:'a1', label:'Activity 1'},   // p.21 Complete the patterns - all four rules, first unit given
        {launch:'cp', act:'a2', label:'Activity 2'}     // p.23 Trace the lines to complete the pattern
      ]
    },
    act2:{
      title:'Number Skills',
      options:[
        {launch:'ra', act:'a1', label:'Activity 1', blue:true},   // p.24  1+1, 2+2, 3+3+3  (x2, x2, x3)
        {launch:'ra', act:'a2', label:'Activity 2', blue:true}    // p.25  4+4+4, 5x4, 6x4
      ]
    },
    act3:{
      title:'Thinking Math',
      options:[
        {launch:'cp', act:'aStart', label:'Activity 1', orange:true},   // p.22 Start the patterns - new reverse direction
        {launch:'tm2', label:'Activity 2', orange:true}                 // ky/km moved to the Play Kit card (W4)
      ]
    }
  },
  menusFor(week){ const w=Number(week); return w===4 ? this.actMenusW4 : w===3 ? this.actMenusW3 : w===2 ? this.actMenusW2 : this.actMenus; },
  _conceptTimer:null,
  silence(){
    // Kill every playing voice/sfx/video when leaving a game or opening the hub
    try{ speechSynthesis.cancel(); }catch(e){}
    document.querySelectorAll('audio, video').forEach(el=>{
      try{ el.pause(); el.currentTime=0; }catch(e){}
    });
  },
  stopVideo(){
    const shell=document.querySelector('.vidShell');
    const v=document.getElementById('v_player');
    const miss=document.getElementById('v_missing');
    const startBtn=document.getElementById('v_startBtn');
    if(shell) shell.classList.remove('is-ready','is-playing');
    if(startBtn){ startBtn.hidden=true; startBtn.classList.remove('is-pressing'); }
    if(!v) return;
    try{ v.pause(); M9MathStream.clearSource(v); }catch(e){}
    v.style.display='none';
    if(miss){ miss.style.display='block'; miss.textContent='Video coming soon — add the file to the assets folder.'; }
  },
  startVideoPlayback(){
    const shell=document.querySelector('.vidShell');
    const player=document.getElementById('v_player');
    const startBtn=document.getElementById('v_startBtn');
    if(!shell||!player||!shell.classList.contains('is-ready')) return;
    shell.classList.remove('is-ready');
    shell.classList.add('is-playing');
    if(startBtn) startBtn.hidden=true;
    player.play().catch(()=>{});
  },
  // CHAPTER PLAY BAR (William 9/15: "the play bar on the math lit vid so that people can
  // jump between the parts"). Boundaries are MEASURED edit points of each week's
  // literature mp4 (scene cuts + silences + transcript + frame checks), never guessed.
  litChapters:{
    1:[{t:0,l:'Story',ic:'\uD83C\uDFAC'},{t:45.0,l:'2D Story',ic:'\uD83D\uDD8D'},{t:69.2,l:'Song',ic:'\uD83C\uDFB5'},{t:158.4,l:'Pictures',ic:'\uD83D\uDCAC'},{t:166.8,l:'Reading',ic:'\uD83D\uDCD6'},{t:198.1,l:'You read!',ic:'\u2B50'}],
    2:[{t:0,l:'Story',ic:'\uD83C\uDFAC'},{t:72.9,l:'2D Story',ic:'\uD83D\uDD8D'},{t:138.2,l:'Song',ic:'\uD83C\uDFB5'},{t:235.6,l:'Pictures',ic:'\uD83D\uDCAC'},{t:247.5,l:'Reading',ic:'\uD83D\uDCD6'},{t:309.7,l:'You read!',ic:'\u2B50'}],
    3:[{t:0,l:'Story',ic:'\uD83C\uDFAC'},{t:60.5,l:'2D Story',ic:'\uD83D\uDD8D'},{t:148.0,l:'Song',ic:'\uD83C\uDFB5'},{t:227.0,l:'Pictures',ic:'\uD83D\uDCAC'},{t:235.6,l:'Reading',ic:'\uD83D\uDCD6'},{t:301.4,l:'You read!',ic:'\u2B50'}],
    4:[{t:0,l:'Story',ic:'\uD83C\uDFAC'},{t:27.8,l:'2D Story',ic:'\uD83D\uDD8D'},{t:49.6,l:'Song',ic:'\uD83C\uDFB5'},{t:123.6,l:'Pictures',ic:'\uD83D\uDCAC'},{t:136.1,l:'Reading',ic:'\uD83D\uDCD6'},{t:178.5,l:'You read!',ic:'\u2B50'}],
  },
  buildLitChapters(act){
    const bar=document.getElementById('v_chapters');
    const player=document.getElementById('v_player');
    if(!bar||!player) return;
    const chs = act==='poem' ? this.litChapters[this.week] : null;
    if(this._chT){ clearInterval(this._chT); this._chT=null; }
    bar.hidden=!chs||!chs.length;
    bar.innerHTML='';
    if(bar.hidden) return;
    // PART-BOUNDED PLAYBACK (William 9/15): a tapped chapter plays ONLY itself and pauses
    // at its measured end (snap-back keeps the stop exact); tapping it again replays it.
    // "Play All" is the whole-film watch-through. mode = 'all' | chapter index.
    let mode='all';
    const endOf=function(j){ return j+1<chs.length?chs[j+1].t:(player.duration||1e9); };
    const startPlay=function(){
      const sb=document.getElementById('v_startBtn');
      if(sb&&!sb.hidden) sb.click(); else player.play().catch(function(){});
    };
    bar.innerHTML='<button type="button" class="vChapAll" aria-label="Play the whole video">'
      +'<span class="vChapIc">\u25B6</span><span class="vChapLb">Play All</span></button>'
      +chs.map(function(c,i){
      return '<button type="button" class="vChap" data-i="'+i+'" data-t="'+c.t+'" aria-label="'+c.l+'">'
        +'<span class="vChapFill"></span><span class="vChapIc">'+c.ic+'</span>'
        +'<span class="vChapLb">'+c.l+'</span></button>'; }).join('');
    const chapBtns=Array.prototype.slice.call(bar.querySelectorAll('.vChap'));
    const clearEnded=function(){ chapBtns.forEach(function(b){ b.classList.remove('ended'); }); };
    bar.querySelector('.vChapAll').addEventListener('click',function(){
      mode='all'; clearEnded();
      try{ player.currentTime=0.05; }catch(e){}
      startPlay();
    });
    chapBtns.forEach(function(b){
      b.addEventListener('click',function(){
        const i=+b.dataset.i;
        mode=i; clearEnded();
        try{ player.currentTime=chs[i].t+0.05; }catch(e){}
        startPlay();
      });
    });
    const boundCheck=function(){
      if(mode==='all'||player.paused) return;
      const e=endOf(mode);
      if((player.currentTime||0)>=e-0.08){
        player.pause();
        try{ player.currentTime=Math.max(chs[mode].t, e-0.06); }catch(_){ }
        const b=chapBtns[mode]; if(b) b.classList.add('ended');
        const shell=document.querySelector('.vidShell');
        if(shell){ shell.classList.remove('is-playing'); shell.classList.add('is-ready'); }
        const sb=document.getElementById('v_startBtn'); if(sb) sb.hidden=true;
      }
    };
    player.addEventListener('timeupdate', boundCheck);
    // resuming via the little play toggle FROM a part-end pause means "keep watching":
    // switch to Play All so the film continues instead of instantly re-pausing.
    player.addEventListener('play', function(){
      if(mode!=='all'){ const e=endOf(mode);
        if(Math.abs((player.currentTime||0)-(e-0.06))<0.25){ mode='all'; clearEnded(); } }
    });
    const upd=function(){
      boundCheck();
      const t=player.currentTime||0;
      let i=chs.length-1; while(i>0&&t<chs[i].t) i--;
      chapBtns.forEach(function(b,j){
        b.classList.toggle('on', j===i);
        const f=b.querySelector('.vChapFill');
        const t0=chs[j].t, t1=j+1<chs.length?chs[j+1].t:(player.duration||t0+1);
        f.style.width=(j<i?100:(j>i?0:Math.max(0,Math.min(100,100*(t-t0)/(t1-t0)))))+'%';
      });
    };
    this._chT=setInterval(upd,100); upd();
  },
  playVideo(act){
    const meta=this.videos[act]||{title:'Video', src:''};
    this.buildLitChapters(act);
    const shell=document.querySelector('.vidShell');
    const title=document.getElementById('v_title');
    const player=document.getElementById('v_player');
    const miss=document.getElementById('v_missing');
    const startBtn=document.getElementById('v_startBtn');
    if(title) title.textContent=meta.title;
    if(!player) return;
    if(shell) shell.classList.remove('is-ready','is-playing');
    if(startBtn) startBtn.hidden=true;
    player.onerror=()=>{
      player.style.display='none';
      if(shell) shell.classList.remove('is-ready','is-playing');
      if(startBtn) startBtn.hidden=true;
      if(miss){ miss.style.display='block'; miss.textContent='Video coming soon — add "'+meta.src+'" to the assets folder.'; }
    };
    player.onloadedmetadata=()=>{
      const stage=document.querySelector('.vidStage');
      const ratio=16/9;
      const sw=(stage&&stage.clientWidth)||player.parentElement.clientWidth;
      const sh=(stage&&stage.clientHeight)||player.parentElement.clientHeight;
      let pw=sw, ph=sw/ratio;
      if(ph>sh){ ph=sh; pw=sh*ratio; }
      player.style.aspectRatio='16 / 9';
      player.style.width=Math.round(pw)+'px';
      player.style.height=Math.round(ph)+'px';
    };
    player.onloadeddata=()=>{
      player.style.display='block';
      if(miss) miss.style.display='none';
      if(shell){ shell.classList.add('is-ready'); shell.classList.remove('is-playing'); }
      if(startBtn) startBtn.hidden=false;
      try{ player.pause(); player.currentTime=0; }catch(e){}
    };
    player.style.display='none';
    if(miss){ miss.style.display='block'; miss.textContent='Loading…'; }
    player.poster=(meta.thumb||'');M9MathStream.setSource(player,meta.src+(meta.src.indexOf('?')>=0?'&':'?')+'v=13');var __pi=document.getElementById('v_posterImg');if(__pi){var __th=meta.thumb||(/w2_concept/.test(meta.src||'')?'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/videos/thumbs/m9w2_concept.png?v=w2r3':/w2_literature/.test(meta.src||'')?'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/videos/thumbs/m9w2_literature.png?v=w2r3':'');__pi.src=__th;__pi.style.display=__th?'block':'none';player.addEventListener('playing',function(){__pi.style.display='none';},{once:true});}player.volume=(/w1_(concept|literature)\.mp4/.test(meta.src||'')?0.56:1); /* QAFIXCR3 H2R3-04 the week-1 films at the page's voice level (-14 -> about -19 LUFS) */
    M9MathStream.load(player);
  },
  stopConceptVideo(){
    if(this._conceptTimer){ clearTimeout(this._conceptTimer); this._conceptTimer=null; }
    const shell=document.querySelector('.conceptShell');
    const stage=document.getElementById('c_stage');
    const player=document.getElementById('c_player');
    const miss=document.getElementById('c_missing');
    const startBtn=document.getElementById('c_startBtn');
    if(shell) shell.classList.remove('is-watching');
    if(stage){
      stage.classList.remove('is-playing','is-video','is-missing','is-ready');
      stage.querySelectorAll('.conceptPick').forEach(p=>{
        p.classList.remove('is-active');
        p.style.cssText='';
      });
    }
    if(startBtn){ startBtn.hidden=true; startBtn.classList.remove('is-pressing'); }
    if(player){
      try{ player.pause(); M9MathStream.clearSource(player); }catch(e){}
      player.style.width='';
      player.style.height='';
      player.style.aspectRatio='';
    }
    if(miss) miss.textContent='Video coming soon.';
  },
  resetConceptPick(){
    this.stopConceptVideo();
  },
  showConceptPick(){
    this.stopConceptVideo();
    const title=document.querySelector('.conceptTitle');
    if(title) title.textContent='Math Literacy Videos';
  },
  actMenuKey:'act1',
  showActPick(menuKey){
    const menus=this.menusFor(this.week)||this.actMenus||{};
    this.actMenuKey=menuKey||this.actMenuKey||'act1';
    // 'kit' = the Play Kit hub card's own menu
    const menu=menus[this.actMenuKey]||(this.actMenuKey==='kit'?this.kitMenu:null)||menus.act1;
    const title=document.getElementById('ap_title');
    const btn1=document.getElementById('ap_btn1');
    const btn2=document.getElementById('ap_btn2');
    const btn3=document.getElementById('ap_btn3');
    if(title) title.textContent=menu.title;
    [btn1,btn2,btn3].forEach((btn,i)=>{
      if(!btn) return;
      const opt=menu.options[i];
      btn.hidden=!opt;
      if(!opt) return;
      btn.dataset.launch=opt.launch;
      btn.dataset.act=opt.act||'';
      btn.classList.toggle('blue', !!opt.blue);
      btn.classList.toggle('orange', !!opt.orange);
      const label=btn.querySelector('.actPickLabel');
      if(label) label.textContent=opt.label;
      btn.setAttribute('aria-label', menu.title+' —'+opt.label);
    });
  },
  startConceptPlayback(){
    const stage=document.getElementById('c_stage');
    const player=document.getElementById('c_player');
    const startBtn=document.getElementById('c_startBtn');
    if(!stage||!player||!stage.classList.contains('is-ready')) return;
    stage.classList.remove('is-ready');
    stage.classList.add('is-video');
    if(startBtn) startBtn.hidden=true;
    player.play().catch(()=>{});
  },
  playConcept(act){
    const meta=this.videos[act]||{title:'Video', src:''};
    const stage=document.getElementById('c_stage');
    const player=document.getElementById('c_player');
    const miss=document.getElementById('c_missing');
    const startBtn=document.getElementById('c_startBtn');
    const picks=stage?[...stage.querySelectorAll('.conceptPick')]:[];
    const pick=picks.find(p=>p.dataset.act===act);
    if(!stage||!player||!pick) return;

    if(this._conceptTimer){ clearTimeout(this._conceptTimer); this._conceptTimer=null; }
    try{ player.pause(); M9MathStream.clearSource(player); }catch(e){}
    stage.classList.remove('is-video','is-missing','is-ready');
    if(startBtn) startBtn.hidden=true;

    // Lock every thumb where it currently sits, then grow the chosen one into center
    const startRects=new Map(picks.map(p=>[p, p.getBoundingClientRect()]));
    const stageRect=stage.getBoundingClientRect();
    picks.forEach(p=>{
      const r=startRects.get(p);
      p.classList.toggle('is-active', p===pick);
      p.style.position='fixed';
      p.style.left=r.left+'px';
      p.style.top=r.top+'px';
      p.style.width=r.width+'px';
      p.style.margin='0';
      p.style.transform='none';
      p.style.zIndex=p===pick?'5':'1';
      p.style.transition='none';
      p.style.opacity='1';
      p.style.filter='none';
      p.style.pointerEvents='none';
    });
    stage.classList.add('is-playing');
    const shell=document.querySelector('.conceptShell');
    if(shell) shell.classList.add('is-watching');

    const ratio=16/9;
    let targetW=stageRect.width*0.98;
    let targetH=targetW/ratio;
    if(targetH>stageRect.height*0.98){
      targetH=stageRect.height*0.98;
      targetW=targetH*ratio;
    }
    const targetLeft=stageRect.left+(stageRect.width-targetW)/2;
    const targetTop=stageRect.top+(stageRect.height-targetH)/2;

    void pick.offsetWidth;
    picks.forEach(p=>{
      if(p===pick) return;
      p.style.transition='opacity .35s ease, transform .35s ease, filter .35s ease';
      p.style.opacity='0';
      p.style.transform='scale(.9)';
      p.style.filter='saturate(.7)';
    });
    pick.style.transition='left .48s cubic-bezier(.2,.9,.2,1), top .48s cubic-bezier(.2,.9,.2,1), width .48s cubic-bezier(.2,.9,.2,1)';
    pick.style.left=targetLeft+'px';
    pick.style.top=targetTop+'px';
    pick.style.width=targetW+'px';

    const title=document.querySelector('.conceptTitle');
    if(title) title.textContent=meta.title;

    this._conceptTimer=setTimeout(()=>{
      this._conceptTimer=null;
      player.onerror=()=>{
        stage.classList.add('is-missing');
        stage.classList.remove('is-ready');
        if(startBtn) startBtn.hidden=true;
        if(miss) miss.textContent='Video coming soon — add "'+meta.src+'" to the assets folder.';
      };
      player.onloadedmetadata=()=>{
        const ratio=16/9;
        const sw=stage.clientWidth, sh=stage.clientHeight;
        let pw=sw, ph=sw/ratio;
        if(ph>sh){ ph=sh; pw=sh*ratio; }
        player.style.aspectRatio='16 / 9';
        player.style.width=Math.round(pw)+'px';
        player.style.height=Math.round(ph)+'px';
      };
      player.onloadeddata=()=>{
        stage.classList.remove('is-missing');
        stage.classList.add('is-ready');
        if(startBtn) startBtn.hidden=false;
        try{ player.pause(); player.currentTime=0; }catch(e){}
      };
      player.poster=(meta.thumb||'');M9MathStream.setSource(player,meta.src);var __pi=document.getElementById('v_posterImg');if(__pi){var __th=meta.thumb||(/w2_concept/.test(meta.src||'')?'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/videos/thumbs/m9w2_concept.png?v=w2r3':/w2_literature/.test(meta.src||'')?'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/videos/thumbs/m9w2_literature.png?v=w2r3':'');__pi.src=__th;__pi.style.display=__th?'block':'none';player.addEventListener('playing',function(){__pi.style.display='none';},{once:true});}player.volume=(/w1_(concept|literature)\.mp4/.test(meta.src||'')?0.56:1); /* QAFIXCR3 H2R3-04 */
      M9MathStream.load(player);
    }, 500);
  },
  week:1,
  showWeeks(){
    this.silence();
    this.stopVideo();
    this.stopConceptVideo();
    ['cp','ra','tm1','tm2','ky','km','pb','video','concept','actPick'].forEach(k=>{
      const el=document.getElementById('screen-'+k);
      if(el) el.classList.remove('on');
    });
    if(window.CreateGame) CreateGame.stop();
    if(window.AddGame) AddGame.stop();
    if(window.WhichRuleGame) WhichRuleGame.stop();
    if(window.SameNumGame) SameNumGame.stop();
    if(window.KyGame) KyGame.stop();
    if(window.KmGame) KmGame.stop();
    if(window.PbGame) PbGame.stop();
    this.silence();
    document.getElementById('hub').classList.add('hide');
    document.getElementById('weeks').classList.remove('hide');
    this.current=null;
  },
  setHubReady(week){
    const live=[1,2,3,4].includes(Number(week));   // weeks that are actually built
    const hub=document.getElementById('hub');
    if(hub) hub.classList.toggle('is-locked', !live);
    document.querySelectorAll('#hub [data-launch]').forEach(el=>{
      el.disabled=!live;
      el.setAttribute('aria-disabled', live?'false':'true');
    });
  },
  openWeek(week){
    week=Number(week)||1;
    this.week=week;
    applyWeekShapes(week);          // rules/tray must be right BEFORE any game renders
    this.applyWeekArt(week);
    if(window.hubCarousel) hubCarousel.setWeek(week);      // Play Kit card is W4-only
    this.setHubReady(week);
    document.getElementById('weeks').classList.add('hide');
    document.getElementById('hub').classList.remove('hide');
    this.current=null;
  },
  showMenu(){
    this.silence();
    this.stopVideo();
    this.stopConceptVideo();
    ['cp','ra','tm1','tm2','ky','km','pb','video','concept','actPick'].forEach(k=>{
      const el=document.getElementById('screen-'+k);
      if(el) el.classList.remove('on');
    });
    if(window.CreateGame) CreateGame.stop();
    if(window.AddGame) AddGame.stop();
    if(window.WhichRuleGame) WhichRuleGame.stop();
    if(window.SameNumGame) SameNumGame.stop();
    if(window.KyGame) KyGame.stop();
    if(window.KmGame) KmGame.stop();
    if(window.PbGame) PbGame.stop();
    this.silence();
    document.getElementById('weeks').classList.add('hide');
    document.getElementById('hub').classList.remove('hide');
    this.current=null;
  },
  launch(kind, act){
    if(![1,2,3,4].includes(this.week)) return;   // weeks that are actually built
    this.silence();
    this.stopVideo();
    this.stopConceptVideo();
    if(window.CreateGame) CreateGame.stop();
    if(window.AddGame) AddGame.stop();
    if(window.WhichRuleGame) WhichRuleGame.stop();
    if(window.SameNumGame) SameNumGame.stop();
    if(window.KyGame) KyGame.stop();
    if(window.KmGame) KmGame.stop();
    if(window.PbGame) PbGame.stop();
    this.silence();
    document.getElementById('weeks').classList.add('hide');
    document.getElementById('hub').classList.add('hide');
    ['cp','ra','tm1','tm2','ky','km','pb','video','concept','actPick'].forEach(k=>{
      const el=document.getElementById('screen-'+k);
      if(el) el.classList.toggle('on', k===kind);
    });
    this.current=kind;
    // Defer start so the click that opened the menu cannot keep/trigger VO
    // (setTimeout, not rAF: rAF never fires while the tab is in the background)
    setTimeout(()=>{
      if(kind==='cp') CreateGame.start(act);
      else if(kind==='ra') AddGame.start(act);
      else if(kind==='tm1') WhichRuleGame.start();
      else if(kind==='tm2') SameNumGame.start();
      else if(kind==='ky') KyGame.start();
      else if(kind==='km') KmGame.start();
      else if(kind==='pb') PbGame.start();
      else if(kind==='video') this.playVideo(act);
      else if(kind==='concept') this.showConceptPick();
      else if(kind==='actPick') this.showActPick(act||this.actMenuKey||'act1');
    },0);
  },
  backToActPick(){
    const key=this.actMenuKey||'act1';
    this.launch('actPick', key);
  }
};
/* ================= MONTH 8 - LEVEL C: the Hub's tables and the two new screens (FT-1 2026-09-29) =================
   The Month-7 Hub is left as it is; Month-8 sets its own week tables and wraps launch / showMenu / showWeeks so the new screens
   start and stop with the rest. A week that is not built stays closed on the week picker. */
(function(){
const G={ tab8:()=>window.Tab8Game, eq8:()=>window.Eq8Game, read8:()=>window.Read8Game };
const KINDS=Object.keys(G);
const BUILT=(window.M8C&&M8C.weeksBuilt)||[1];
const W=window.M8C_DATA.weeks, V=window.M8C_DATA.v;
function stopM8(){ KINDS.forEach(k=>{ const g=G[k](); if(g) g.stop(); const el=document.getElementById('screen-'+k); if(el) el.classList.remove('on'); }); }
['showWeeks','showMenu'].forEach(fn=>{ const o=Hub[fn]; Hub[fn]=function(){ stopM8(); return o.apply(this,arguments); }; });
const launch0=Hub.launch;
Hub.launch=function(kind,act){
  if(!BUILT.includes(Number(this.week))) return;
  stopM8();
  const r=launch0.call(this,kind,act);
  if(KINDS.includes(kind)){
    const el=document.getElementById('screen-'+kind); if(el) el.classList.add('on');
    setTimeout(()=>{ if(Hub.current===kind){ const g=G[kind](); if(g) g.start(act||null); } },0);   // never rAF: it does not fire in a background tab
  }
  return r;
};
const open0=Hub.openWeek;
Hub.openWeek=function(week){ if(!BUILT.includes(Number(week))) return; return open0.call(this,week); };
/* ---- the weeks' tables ---- */
Hub.videosByWeek={}; Hub.weekArt={};
/* HUB-5 10/1 (LIT-PREP wiring plan): the chapter bar of EVERY built week from the films' MEASURED part times, which the build inlines
   from src\lit_parts_m8.json (M8C_DATA.lit); a Pictures part shows only where a film has one (none today); the films end after Part 5,
   so 'Read Aloud' (the read8 button below) is never a timed part */
const LIT_IC={story:'\uD83C\uDFAC','2d':'\uD83D\uDD8D',song:'\uD83C\uDFB5',pictures:'\uD83D\uDCAC',reading:'\uD83D\uDCD6'};
const LIT=window.M8C_DATA.lit||{}; Hub.litChapters={};
BUILT.forEach(n=>{ const ps=LIT[String(n)]; if(ps&&ps.length) Hub.litChapters[n]=ps.map(p=>({t:p.start,l:p.label,ic:LIT_IC[p.key]||''})); });
/* SW1R1 11/01: the Month 9 week-1 chapter bar (the Month 8 pattern) - part starts MEASURED from the installed film's own edit list (A build_report_d13, B parts_d12, C edl_d12; film 140.167 s) */
Hub.litChapters[1]=[{t:0.0,l:'Story',ic:'\uD83C\uDFAC'},{t:55.333,l:'2D Story',ic:'\uD83D\uDD8D'},{t:88.042,l:'Song',ic:'\uD83C\uDFB5'},{t:117.333,l:'Reading',ic:'\uD83D\uDCD6'}];   /* FIX2-F7 11/21: week 1's starts were cut d12's (50.292 / 83.0 / 112.292); the installed film is d14 (edl_d14.json) */
/* FIX2-F7 11/21 (LAW 181): the chapter bar of weeks 2, 3, 4 in week 1's form - part starts MEASURED on the installed films (C9_W2_LIT_d1d a725586b 163.375 s; C9_W3_LIT_d3h e6a24d5d 156.75 s; C9_W4_LIT_d9 fd0c2f5f as the web encode f64709fd 158.792 s) */
Hub.litChapters[2]=[{t:0.0,l:'Story',ic:'\uD83C\uDFAC'},{t:53.0,l:'2D Story',ic:'\uD83D\uDD8D'},{t:92.667,l:'Song',ic:'\uD83C\uDFB5'},{t:126.292,l:'Reading',ic:'\uD83D\uDCD6'}];
Hub.litChapters[3]=[{t:0.0,l:'Story',ic:'\uD83C\uDFAC'},{t:50.25,l:'2D Story',ic:'\uD83D\uDD8D'},{t:84.125,l:'Song',ic:'\uD83C\uDFB5'},{t:124.5,l:'Reading',ic:'\uD83D\uDCD6'}];
Hub.litChapters[4]=[{t:0.0,l:'Story',ic:'\uD83C\uDFAC'},{t:53.584,l:'2D Story',ic:'\uD83D\uDD8D'},{t:89.834,l:'Song',ic:'\uD83C\uDFB5'},{t:122.667,l:'Reading',ic:'\uD83D\uDCD6'}];
BUILT.forEach(n=>{ const w=W[n];
  Hub.videosByWeek[n]={ 'concept-patterns':{title:w.concept, src:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/videos/m8_w'+n+'_concept.mp4?v='+V, thumb:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/m8/w'+n+'_concept_thumb.png?v='+V},
                        'poem':            {title:'C-8 · Week '+n+' · Math Literature', src:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/videos/m8_w'+n+'_literature.mp4?v='+V, thumb:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/m8/w'+n+'_literature_thumb.png?v='+V} };
  const HA=(window.M8C_DATA.hubArt||{})[n]||{};                     // 9/30 William: hub cards like Month 7 (GP characters with a prop); the build lists the files that exist
  Hub.weekArt[n]={ title:w.title, sub:w.sub, videos:(HA.videos||'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7')+'?v='+V, act1:(HA.acts||'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7')+'?v='+V, act2:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/m8/w'+n+'_act2.png?v='+V, act3:'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/m8/w'+n+'_act3.png?v='+V };
});
/* 9/30 William: ALL activities under ONE hub card ("Math Literacy"); the picker shows the six */
const MENU={
  /* SITE-1 10/3 (William: 'activities need to be combined per color ... just three'): one tile per colour, each opening its pair
     (Activity 1 flows into Activity 2, one end screen) */
  acts:{ title:'Math Literacy', options:[
    {launch:'tab8', act:'A', label:'Concept Math'}, {launch:'eq8', act:'set1', label:'Number Skills', blue:true}, {launch:'tab8', act:'T', label:'Thinking Math', orange:true} ] },
  act1:{ title:'Concept Math', options:[ {launch:'tab8', act:'A', label:'Activity 1'}, {launch:'tab8', act:'B', label:'Activity 2'} ] },
  act2:{ title:'Number Skills', options:[ {launch:'eq8', act:'set1', label:'Activity 1', blue:true}, {launch:'eq8', act:'set2', label:'Activity 2', blue:true} ] },
  act3:{ title:'Thinking Math',     options:[ {launch:'tab8', act:'T', label:'Activity 1', orange:true}, {launch:'eq8', act:'tm', label:'Activity 2', orange:true} ] },
  lit:{  title:'Math Literature',   options:[ {launch:'video', act:'poem', label:'Watch', blue:true}, {launch:'read8', label:'Read Aloud', blue:true} ] }
};
Hub.actMenus=MENU; Hub.actMenusW2=MENU; Hub.actMenusW3=MENU; Hub.actMenusW4=MENU;
Hub.kitMenu=null;
/* the picker draws as many buttons as the menu has (Month 7 drew three): extra buttons are copies of the first */
const sap0=Hub.showActPick;
Hub.showActPick=function(menuKey){
  const menus=this.menusFor(this.week)||this.actMenus||{}; const menu=menus[menuKey||this.actMenuKey||'acts']||menus.acts;
  const stage=document.getElementById('ap_stage'); if(stage&&menu){
    let btns=[...stage.querySelectorAll('.actPickBtn')];
    while(btns.length<menu.options.length){ const c=btns[0].cloneNode(true); c.id='ap_btn'+(btns.length+1); c.dataset.slot=String(btns.length+1); c.hidden=false; stage.appendChild(c); btns.push(c);
      c.addEventListener('click',e=>{ const t=e.currentTarget; if(window.pressThen) pressThen(t,()=>Hub.launch(t.dataset.launch,t.dataset.act||undefined)); else Hub.launch(t.dataset.launch,t.dataset.act||undefined); }); }
    stage.classList.toggle('six', menu.options.length>3);
    btns.forEach((btn,i)=>{ const opt=menu.options[i]; btn.hidden=!opt; if(!opt) return;
      btn.dataset.launch=opt.launch; btn.dataset.act=opt.act||''; btn.classList.toggle('blue',!!opt.blue); btn.classList.toggle('orange',!!opt.orange);
      const label=btn.querySelector('.actPickLabel'); if(label) label.textContent=opt.label;
      let sub=btn.querySelector('.actPickSub'); if(opt.sub){ if(!sub){ sub=document.createElement('span'); sub.className='actPickSub'; btn.insertBefore(sub, label); } sub.textContent=opt.sub; } else if(sub) sub.remove();
      btn.setAttribute('aria-label', (opt.sub?opt.sub+' - ':menu.title+' - ')+opt.label); });
    const title=document.getElementById('ap_title'); if(title) title.textContent=menu.title; this.actMenuKey=menuKey||'acts'; return; }
  return sap0.call(this,menuKey); };
/* 9/30 William: on the literature watch page a READ ALOUD button stands next to "Reading" */
const blc0=Hub.buildLitChapters;
Hub.buildLitChapters=function(act){ const r=blc0.call(this,act); const bar=document.getElementById('v_chapters');
  if(act==='poem'&&bar&&!bar.querySelector('.vRead')){ if(bar.hidden){ bar.hidden=false; bar.innerHTML=''; }   /* HUB-5: no hidden bar - Read Aloud on every week */
    const b=document.createElement('button'); b.type='button'; b.className='vChap vRead'; b.setAttribute('aria-label','Read Aloud');
    b.innerHTML='<span class="vChapIc">\uD83C\uDF99</span><span class="vChapLb">Read Aloud</span>';
    b.addEventListener('click',()=>{ const p=document.getElementById('v_player'); try{ p.pause(); }catch(e){} Hub._readFromWatch=true; Hub.launch('read8'); }); bar.appendChild(b); }
  return r; };
const back0=Hub.backToActPick;
Hub.backToActPick=function(){ if(Hub._readFromWatch&&Hub.current==='read8'){ Hub._readFromWatch=false; return Hub.launch('video','poem'); } Hub._readFromWatch=false; return back0.call(this); };
document.querySelectorAll('#weeks .weekBtn').forEach(btn=>{
  const n=Number(btn.dataset.week);
  if(!BUILT.includes(n)){ btn.disabled=true; btn.setAttribute('aria-disabled','true'); btn.classList.add('is-soon');
    const lb=btn.querySelector('.weekLabel'); if(lb) lb.textContent='Week '+n+' — coming soon'; }
});
const lv=document.querySelector('.weeksLevel'); if(lv) lv.textContent='Level C · Month 10';
})();
/* ---- William's blueprint 2026-10-01 (pass 5, HUB-5; William 18:29-18:32: "for week hubs, make the words bigger" / "it needs to be
   characters" / "how bout videos, activities, and Math literature"): Week Hub = the figurines with big words beneath; Week Menu Hub =
   THREE FIGURINE BUTTONS (no cards, no carousel) and the week's host at the side. The click targets stay the existing elements:
   #weeks .weekBtn[data-week=N] and the three cards' own [data-launch] buttons (data-idx 0 / 1 / 4, launch targets unchanged).
   The figurines: https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/m8/hub/<videos|activities|literature>_<L>_w<N>.png when the build finds them, else the *.placeholder.png
   (the build lists them in M8<L>_DATA.menuArt as [file, placeholder]; a file that fails to load falls back to the placeholder).
   PASS 5b (Director 19:2x / William 19:2x "it either changes the ratio, which it shouldn't, or it gets cut off, which it shouldn't be"):
   every background is drawn WHOLE at its own ratio (contain) with its edge colours around it; landscape = panorama_m8.png, portrait =
   panorama_m8_portrait.png (M8<L>_DATA.hubPano lists it, or its placeholder); re-picked and re-measured on every rotation; each Week
   Hub figurine pinned to its own sub-environment; the menu words as big as "Week N". ---- */
(function(){
  var MASCOT_FILE={1:'c10w1',2:'c10w2',3:'c10w3',4:'c10w4'};   /* C-WFIX P9: each week its own figurine */
  var MASCOT_NAME={1:'Ollie',2:'Rosie',3:'Bao',4:'Lulu'};
  var D=window.M8A_DATA||window.M8B_DATA||window.M8C_DATA||{};
  var PORTRAIT=window.matchMedia?window.matchMedia('(orientation:portrait) and (max-width:900px)'):null;
  function isPortrait(){ return !!(PORTRAIT&&PORTRAIT.matches); }
  var bobbed=false;   /* idle bob: the FIRST built week only (no progress data exists on this page) */
  document.querySelectorAll('#weeks .weekBtn').forEach(function(btn){
    var n=Number(btn.dataset.week); var name=MASCOT_NAME[n]; var file=MASCOT_FILE[n];
    if(!name||!file) return;
    var img=btn.querySelector('.weekArt img'); var built=!btn.disabled;
    if(img){ img.src='https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/m8/hub/mascot_'+file+'.png?v='+(file==='ria'?'m1019':'1'); img.classList.toggle('m8Bob',built&&!bobbed); if(built) bobbed=true; }
    /* William 17:1x: no pedestal - the words beneath the figurine, big: "Week N" (the existing label) and the host's name */
    var label=btn.querySelector('.weekLabel'); var tag=btn.querySelector('.m8Tag');
    if(label&&!tag){ tag=document.createElement('span'); tag.className='m8Tag'; label.parentNode.insertBefore(tag,label); tag.appendChild(label);
      var host=document.createElement('span'); host.className='weekHost'; host.textContent=name; tag.appendChild(host); }
    var alt=name+', week '+n+' host, Month 10, '+(built?'open':'soon');
    btn.setAttribute('aria-label',alt); if(img) img.alt=alt;
  });
  /* the free height under the Week Hub's header is its stage; the CSS sizes hang on --m8-stage (landscape AND portrait) */
  var weeks=document.getElementById('weeks');
  function m8Stage(){ if(!weeks||!weeks.clientHeight) return; var cs=getComputedStyle(weeks); var gap=parseFloat(cs.rowGap)||parseFloat(cs.gap)||0;
    var used=(parseFloat(cs.paddingTop)||0)+(parseFloat(cs.paddingBottom)||0); var hd=weeks.querySelector('.weeksHeader'), hb=weeks.querySelector('.siteHomeBtn');
    if(hd) used+=hd.offsetHeight+gap; if(hb) used+=hb.offsetHeight+gap;
    var h=Math.max(120, Math.min(window.innerHeight,weeks.clientHeight)-used); weeks.style.setProperty('--m8-stage',Math.round(h)+'px'); }
  /* ---- 5b: the panoramas, whole and at their own ratio ---- */
  var HP=D.hubPano||{};
  var PANO={L:[HP.landscape||'https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/m8/hub/panorama_m8.png?v=1'], P:(HP.portrait&&HP.portrait.length)?HP.portrait:['https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/m8/hub/panorama_m8_portrait.placeholder.png?v=1']};
  var IMG={}, SLICE={};
  function m8Pano(key,cb){   /* load once per orientation; the delivered file first, then its placeholder */
    var e=IMG[key]; if(e){ if(e.ok) cb(e); else e.wait.push(cb); return; }
    var urls=PANO[key], i=0; e=IMG[key]={ok:false,wait:[cb],img:new Image(),url:''};
    e.img.onload=function(){ e.ok=true; e.url=urls[i]; var w=e.wait; e.wait=[]; w.forEach(function(f){ f(e); }); };
    e.img.onerror=function(){ i++; if(i<urls.length) e.img.src=urls[i]; };
    e.img.src=urls[0];
  }
  function m8Edges(img,sx,sy,sw,sh){   /* the average colour of each edge of the picture (or of its slice) */
    try{ var c=document.createElement('canvas'); c.width=32; c.height=32; var g=c.getContext('2d'); g.drawImage(img,sx,sy,sw,sh,0,0,32,32);
      var d=g.getImageData(0,0,32,32).data;
      var avg=function(pts){ var r=0,gg=0,b=0; pts.forEach(function(p){ var k=(p[1]*32+p[0])*4; r+=d[k]; gg+=d[k+1]; b+=d[k+2]; }); var n=pts.length; return 'rgb('+Math.round(r/n)+','+Math.round(gg/n)+','+Math.round(b/n)+')'; };
      var L=[],R=[],T=[],B=[]; for(var j=0;j<32;j++){ L.push([0,j],[1,j]); R.push([31,j],[30,j]); T.push([j,0],[j,1]); B.push([j,31],[j,30]); }
      return {L:avg(L),R:avg(R),T:avg(T),B:avg(B)}; }catch(err){ return null; }
  }
  function m8Fill(bw,bh,ratio,ed){   /* the colours around the whole picture: its own left/right (or top/bottom) edge colour */
    if(!ed) return 'none';
    return (bw/bh>ratio)?'linear-gradient(90deg,'+ed.L+' 0%,'+ed.L+' 50%,'+ed.R+' 50%,'+ed.R+' 100%)':'linear-gradient(180deg,'+ed.T+' 0%,'+ed.T+' 50%,'+ed.B+' 50%,'+ed.B+' 100%)';
  }
  /* Director 21:0x (William "get rid of the pinkish background and just make it the same style"): the fill round the whole, uncropped
     picture is the picture ITSELF - a blurred copy (~40 px at screen size), a little darker and less saturated, scaled to cover; the
     sharp picture lies on top at its own ratio, whole (contain). The 5b edge-colour fill and the pink page gradient are gone. */
  function m8Blur(img,sx,sy,sw,sh){
    try{ var W=160, H=Math.max(1,Math.round(W*sh/sw)), c=document.createElement('canvas'); c.width=W; c.height=H; var g=c.getContext('2d');
      g.filter='blur(5px) saturate(.8) brightness(.9)'; g.drawImage(img,sx,sy,sw,sh,-10,-10,W+20,H+20); return c.toDataURL('image/jpeg',0.85); }catch(err){ return ''; }
  }
  function m8Paint(el,url,blur){   /* the sharp picture whole (contain), over its own blurred copy (cover) when given */
    el.style.backgroundImage='url("'+url+'")'+(blur?', url("'+blur+'")':'');
    el.style.backgroundSize=blur?'contain, cover':'contain'; el.style.backgroundPosition=blur?'center, center':'center'; el.style.backgroundRepeat=blur?'no-repeat, no-repeat':'no-repeat';
  }
  function m8PageFill(el,blur){   /* the Week Hub's page: the panorama's own blurred copy instead of the pink gradient */
    if(!el||!blur) return; el.style.backgroundImage='url("'+blur+'")'; el.style.backgroundSize='cover'; el.style.backgroundPosition='center'; el.style.backgroundRepeat='no-repeat';
    el.setAttribute('data-m8-fill','blurred self');
  }
  /* Week Hub: the orientation's panorama whole inside the row; the row's side padding puts the four figurines over the picture's width,
     so each stands on its own sub-environment (a row of four in landscape, 2 x 2 in portrait) */
  function m8WeeksBg(){
    var row=weeks&&weeks.querySelector('.weeksRow'); if(!row||!row.clientHeight) return;
    var key=isPortrait()?'P':'L';
    m8Pano(key,function(e){
      if((isPortrait()?'P':'L')!==key||!row.clientHeight) return;
      var R=e.img.naturalWidth/e.img.naturalHeight; if(e.blur==null) e.blur=m8Blur(e.img,0,0,e.img.naturalWidth,e.img.naturalHeight);
      row.style.paddingLeft=''; row.style.paddingRight='';
      var cs=getComputedStyle(row), bw=row.clientWidth, bh=row.clientHeight, base=parseFloat(cs.paddingLeft)||0;
      var pad=Math.max(base,(bw-Math.min(bw,bh*R))/2);
      row.style.paddingLeft=pad+'px'; row.style.paddingRight=pad+'px';
      m8Paint(row,e.url,''); row.setAttribute('data-m8-pano',key); m8PageFill(weeks,e.blur);
      /* the pinned columns are narrower: "Week N" and the name keep their size unless they would run into the next figurine */
      row.querySelectorAll('.weekBtn').forEach(function(b){ [['.weekLabel','--m8-lbl'],['.weekHost','--m8-name']].forEach(function(q){
        var t=b.querySelector(q[0]); if(!t) return; b.style.removeProperty(q[1]); var room=b.clientWidth-6, w=t.getBoundingClientRect().width;
        if(w>room&&w>0){ b.style.setProperty(q[1],Math.floor(parseFloat(getComputedStyle(t).fontSize)*room/w)+'px'); } }); });
    });
  }
  /* Week Menu Hub: the week's slice - its vertical band of the landscape panorama, or its quadrant of the portrait one - cut whole and
     drawn whole inside the hub */
  function m8MenuBg(){
    var hub=document.getElementById('hub'); if(!hub||hub.classList.contains('hide')||!hub.clientHeight) return;
    var key=isPortrait()?'P':'L', n=Number(Hub.week)||1;
    m8Pano(key,function(e){
      if((isPortrait()?'P':'L')!==key||(Number(Hub.week)||1)!==n||!hub.clientHeight) return;
      var sk=key+n, s=SLICE[sk];
      if(!s){ var W=e.img.naturalWidth, H=e.img.naturalHeight, sx, sy, sw, sh;
        if(key==='P'){ sw=Math.floor(W/2); sh=Math.floor(H/2); sx=((n-1)%2)*sw; sy=Math.floor((n-1)/2)*sh; } else { sw=Math.floor(W/4); sh=H; sx=(n-1)*sw; sy=0; }
        s={url:'',R:sw/sh,blur:m8Blur(e.img,sx,sy,sw,sh)};
        try{ var c=document.createElement('canvas'); c.width=sw; c.height=sh; c.getContext('2d').drawImage(e.img,sx,sy,sw,sh,0,0,sw,sh); s.url=c.toDataURL('image/jpeg',0.9); }catch(err){}
        SLICE[sk]=s; }
      if(!s.url) return;
      m8Paint(hub,s.url,s.blur); hub.setAttribute('data-m8-slice',sk); hub.setAttribute('data-m8-fill','blurred self');
    });
  }
  /* ---- PASS 7 (HUB-6; Director 21:1x on William's "I say yes" to PLAN_M8_HUB_LANDSCAPE_PATH A2 + B, and William 21:1x "on different
     orientations it works the same way, right? With the carousel fade in and fade out"): the WEEK HUB is a one-at-a-time carousel in
     BOTH orientations - the focused host large (landscape ~80%, portrait ~48% of the stage) with "Week N" + its name beneath, the
     neighbours peeking at the sides (smaller, dimmed, no words), arrows + four dots under it, swipe, keyboard; a tap on the centre
     opens the week, a tap on a side brings it to the centre. Behind it the focused week's OWN scene, whole at its native ratio over
     its blurred self (6c): landscape scene_w<N>.png (its placeholder = the week's band of panorama_m8.png), portrait scene_w<N>_sq.png
     (the week's quadrant of panorama_m8_portrait.png); every focus move (swipe, arrow, dot, hover, keyboard focus) CROSS-FADES the
     scene in ~400 ms (two stacked layers, the new one fades in on top; nothing re-lays out). The menu hub stands on the same scene.
     Rotation keeps the centred week and swaps the picture, no reload. (m8WeeksBg / m8MenuBg / m8Paint above are no longer called.) ---- */
  var SCN=D.hubScenes||{}, IMGS={}, WK={pos:0,F:200,S:.58,gap:14,spread:0,top:8,wb:40}, WCARDS=[], WSUP=0;
  var ICON7={prev:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>',next:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>'};
  function m8SceneUrls(n){ var s=SCN[String(n)]||{}; return ((isPortrait()?s.P:s.L)||[]).slice(); }
  function m8Img(urls,cb){   /* a picture loaded once (the delivered file first, then its fallback), with its blurred copy */
    if(!urls.length) return; var k=urls.join('|'), e=IMGS[k]; if(e){ if(e.ok) cb(e); else e.wait.push(cb); return; }
    var i=0; e=IMGS[k]={ok:false,wait:[cb],img:new Image(),url:'',blur:''};
    e.img.onload=function(){ e.ok=true; e.url=urls[i]; var w=e.wait; e.wait=[]; w.forEach(function(f){ f(e); }); };
    e.img.onerror=function(){ i++; if(i<urls.length) e.img.src=urls[i]; };
    e.img.src=urls[0];
  }
  /* Director 21:3x (William: "I don't want there to be any blurry stuff ... make their respective background fill up the entire frame
     ... fade back ... fade in ... it should not look like a cutout on a blurry canvas"): the scene FILLS the whole screen (cover, centred;
     no letterbox, no blur, no gradient - this replaces the 6c fit). On every move the old scene fades OUT and the new one fades IN
     (~400 ms): the new layer rises on top while the old one sinks under it, then the old is put away. */
  function m8Show(host,box,e,key,instant){
    var ls=host.querySelectorAll(':scope > .m8Bg');
    while(ls.length<2){ var d=document.createElement('div'); d.className='m8Bg'; d.setAttribute('aria-hidden','true'); host.insertBefore(d,host.firstChild); ls=host.querySelectorAll(':scope > .m8Bg'); }
    var front=host.querySelector(':scope > .m8Bg.front'), same=!!front&&front.getAttribute('data-m8-scene')===key;
    var L=same?front:(front===ls[0]?ls[1]:ls[0]);
    if(e.stripes){   /* pass 8, landscape: three equal stripes (width = frame/3, at most the frame height), side by side and centred */
      var NS=e.stripes.length===2?2:3, W=host.clientWidth, H=host.clientHeight, sw=Math.min(W/NS,H), x0=(W-NS*sw)/2;   /* SITE-HUB 10/4: the two-figurine menu = TWO panels */
      L.style.backgroundImage='none';
      L.innerHTML=e.stripes.map(function(u,i){ return '<div class="m8Stripe'+(NS===3&&i!==1?' side':'')+'" style="left:'+Math.round(x0+i*sw)+'px;width:'+Math.round(sw)+'px;background-image:url(&quot;'+u+'&quot;)"></div>'; }).join('');
      L.setAttribute('data-m8-fill','stripes'); }
    else { L.innerHTML=''; L.style.backgroundImage='url("'+e.url+'")'; L.style.backgroundSize='cover'; L.style.backgroundPosition='center'; L.style.backgroundRepeat='no-repeat'; L.setAttribute('data-m8-fill','cover'); }
    L.setAttribute('data-m8-scene',key); host.setAttribute('data-m8-scene',e.hostKey||key);
    if(same) return;
    L.classList.toggle('m8-noanim',!!instant); L.classList.remove('on','back'); void L.offsetWidth;
    if(front){ front.classList.toggle('m8-noanim',!!instant); front.classList.remove('front','on'); front.classList.add('back'); }   /* the old fades out */
    L.classList.add('front','on');                                                                                                    /* the new fades in */
  }
  function m8WeeksRow(){ return weeks?weeks.querySelector('.weeksRow'):null; }
  function m8WeeksHidden(){ return !weeks||weeks.classList.contains('hide')||!weeks.clientHeight; }
  function m8WeeksBuild(){
    var row=m8WeeksRow(); if(!row||row.classList.contains('m8wc')) return;
    row.classList.add('m8wc');
    [].slice.call(row.querySelectorAll('.weekBtn')).forEach(function(btn,k){
      var card=document.createElement('div'); card.className='m8WCard'; card.setAttribute('data-m8wpos',String(k)); row.insertBefore(card,btn); card.appendChild(btn);
      var n=Number(btn.dataset.week); WCARDS.push({card:card,btn:btn,n:n}); btn.setAttribute('data-m8label',btn.getAttribute('aria-label')||('Week '+n));
      var img=btn.querySelector('.weekArt img'); if(img) img.addEventListener('load',m8WeeksSoon);
      btn.addEventListener('pointerenter',function(ev){ if(ev.pointerType==='mouse'&&Date.now()>WSUP+150) m8WeeksScene(n); });   /* not the enter a drag ends on */   /* hover previews that week's scene */
      btn.addEventListener('pointerleave',function(ev){ if(ev.pointerType==='mouse') m8WeeksScene(WCARDS[WK.pos].n); });
      btn.addEventListener('focus',function(){ if(btn.matches(':focus-visible')) m8WeeksScene(n); });   /* keyboard focus only (a mouse press focuses too) */ btn.addEventListener('blur',function(){ m8WeeksScene(WCARDS[WK.pos].n); });
    });
    var pager=document.createElement('div'); pager.id='m8WPager'; pager.className='m8Pager m8WPager'; pager.setAttribute('role','group'); pager.setAttribute('aria-label','Weeks: one at a time');
    var arrow=function(id,dir){ var b=document.createElement('button'); b.type='button'; b.id=id; b.className='m8Arrow'; b.innerHTML=ICON7[dir];
      b.addEventListener('click',function(){ m8WeeksGo(WK.pos+(dir==='next'?1:-1)); }); return b; };
    var dots=document.createElement('div'); dots.id='m8WDots'; dots.className='m8Dots';
    WCARDS.forEach(function(w,k){ var d=document.createElement('button'); d.type='button'; d.className='m8Dot'; d.setAttribute('data-pos',String(k)); d.setAttribute('aria-label','Show Week '+w.n);
      d.innerHTML='<span aria-hidden="true"></span>'; d.addEventListener('click',function(){ m8WeeksGo(k); }); dots.appendChild(d); });
    pager.appendChild(arrow('m8WPrev','prev')); pager.appendChild(dots); pager.appendChild(arrow('m8WNext','next'));
    row.parentNode.insertBefore(pager,row.nextSibling);
    row.setAttribute('aria-roledescription','carousel');
    /* SITE-FIX2-A 10/5 (QA2-V6 V6-03; v2, applied to this level by SITE-FIX2-BC): the browser hit-tests a touch tap's click where the
       finger LIFTS; while the cards slide, the next side card can stand there by then, so a tap on the week sliding in was read as a side
       tap (one more step; the next tap opened the NEXT week). The tap belongs to the card the finger TOUCHED (pointerdown): if that card
       is the centre now, it opens; if it is a side card, it comes to the centre; a lift over another card never moves the carousel.
       And WHILE THE CARDS SLIDE (a finger down within 600 ms of a move - the slide is 420 ms, the new side card fades in 380 ms) the
       finger aims at the week sliding in, whose picture is leaving that spot: a touch that lands on a SIDE card then opens the week
       sliding in (the one the child just chose) - never the side week, never one more step. */
    var wdown=null, wopen=function(c){ var ob=c&&c.querySelector('.weekBtn'); if(ob&&!ob.disabled) ob.click(); };
    /* SITEBC3 10/6 (D1 trace driver/d1all_t.py): a finger that comes down 100-200 ms after a dot tap, aimed at the week sliding in, can land
       BETWEEN the moving cards (no card under it) - the tap was lost (12-28 of 168 trials at +0 ms). While the cards slide (600 ms after a move)
       a finger touch inside the week carousel that is on no card and no button belongs to the week sliding in: it opens. */
    var wGap=function(e){ if(e.pointerType==='mouse'||m8WeeksHidden()||Date.now()-(WK.moved||0)>=600) return false; var w=document.getElementById('weeks'), tg=e.target;
      if(!w||!tg||!tg.closest||!w.contains(tg)||tg.closest('.m8WCard,#m8WPager,button,a,[role=button]')) return false; var r=row.getBoundingClientRect(); return e.clientY>=r.top-8&&e.clientY<=r.bottom+8; };
    document.addEventListener('pointerdown',function(e){ if(!e.isPrimary) return; var c=e.target&&e.target.closest?e.target.closest('.m8WCard'):null;
      if(c&&row.contains(c)) wdown={card:c,t:Date.now(),m:e.pointerType==='mouse'}; else if(wGap(e)) wdown={card:WCARDS[WK.pos].card,t:Date.now(),m:false,gap:true}; else wdown=null; },true);
    document.addEventListener('click',function(e){ var d=wdown; if(!(d&&d.gap&&e.isTrusted)) return; wdown=null; if(Date.now()-d.t>=1500) return; e.preventDefault(); e.stopPropagation(); wopen(d.card); },true);
    row.addEventListener('click',function(e){   /* a tap on a side host brings it to the centre (its own open never hears it) */
      if(Date.now()<WSUP){ wdown=null; e.preventDefault(); e.stopPropagation(); return; }
      var card=e.target&&e.target.closest?e.target.closest('.m8WCard'):null, d=wdown; wdown=null;
      if(!(e.isTrusted&&d&&Date.now()-d.t<1500)) d=null;
      var t=d?d.card:card; if(!t) return;                                      /* the card the finger touched */
      var p=Number(t.getAttribute('data-m8wpos')), sliding=!(d&&d.m)&&((d?d.t:Date.now())-(WK.moved||0))<600;   /* a mouse sees the card under it: only fingers */
      if(p===WK.pos){ if(t!==card){ e.preventDefault(); e.stopPropagation(); wopen(t); } return; }   /* the centre: it opens */
      e.preventDefault(); e.stopPropagation();
      if(sliding) wopen(WCARDS[WK.pos].card); else m8WeeksGo(p);             /* a side card: mid-slide = the week sliding in */
    },true);
    var drag=null;
    row.addEventListener('pointerdown',function(e){ if(!e.isPrimary||(e.pointerType==='mouse'&&e.button!==0)) return; drag={id:e.pointerId,x:e.clientX,y:e.clientY,cap:false}; });
    row.addEventListener('pointermove',function(e){ if(!drag||drag.id!==e.pointerId) return; var dx=e.clientX-drag.x, dy=e.clientY-drag.y;
      if(Math.abs(dx)>Math.abs(dy)&&Math.abs(dx)>8){ if(!drag.cap){ drag.cap=true; try{ row.setPointerCapture(e.pointerId); }catch(err){} } e.preventDefault(); } });
    var end=function(e,cancel){ if(!drag||drag.id!==e.pointerId) return; var dx=e.clientX-drag.x, dy=e.clientY-drag.y; drag=null;
      if(cancel||Math.abs(dx)<50||Math.abs(dx)<Math.abs(dy)*1.2) return; WSUP=Date.now()+450; m8WeeksGo(WK.pos+(dx<0?1:-1)); };
    row.addEventListener('pointerup',function(e){ end(e,false); }); row.addEventListener('pointercancel',function(e){ end(e,true); });
    document.addEventListener('keydown',function(e){ if(m8WeeksHidden()) return; var t=e.target&&e.target.tagName; if(t==='INPUT'||t==='TEXTAREA') return;
      if(e.key==='ArrowRight'){ m8WeeksGo(WK.pos+1); e.preventDefault(); } else if(e.key==='ArrowLeft'){ m8WeeksGo(WK.pos-1); e.preventDefault(); } });
  }
  var wsoonT=0; function m8WeeksSoon(){ clearTimeout(wsoonT); wsoonT=setTimeout(function(){ m8WeeksSize(); },30); }
  function m8WRel(k,pos){ return (k-pos+4)%4; }   /* 0 = centre, 1 = right, 3 = left, 2 = behind the centre (hidden) */
  function m8WeeksPlace(old){
    var row=m8WeeksRow(); if(!row||!WCARDS.length) return;
    var tw=row.clientWidth, F=WK.F, maxW=Math.max(44,tw-2*(48+WK.gap)), sw8=m8Land()?m8StripeW(weeks):0;   /* pass 8: each host in its own stripe */
    if(sw8) maxW=Math.max(44,sw8*.92); else if(isPortrait()) maxW=Math.max(44,tw-16);   /* pass 9: portrait shows no side hosts */
    var geo=WCARDS.map(function(w){ var img=w.btn.querySelector('.weekArt img'), bb=img?m8BBox(img):BBOX0;
      var ar=(img&&img.naturalWidth&&img.naturalHeight)?img.naturalWidth/img.naturalHeight:1, sh=Math.max(.3,bb.b-bb.t), P=F/sh, wf=(2*Math.max(.5-bb.l,bb.r-.5)+.04)*ar;
      if(wf*P>maxW) P=maxW/wf;
      var bw=Math.max(44,Math.round(wf*P)), bh=Math.round(P*sh+.05*P);
      w.btn.style.setProperty('--m8-pw',Math.round(P*ar)+'px'); w.btn.style.setProperty('--m8-ph',Math.round(P)+'px'); w.btn.style.setProperty('--m8-it',Math.round(-(bb.t-.02)*P)+'px');
      w.btn.style.setProperty('--m8-bw',bw+'px'); w.btn.style.setProperty('--m8-bh',bh+'px');
      return {bw:bw,bh:bh,pw:Math.round(P*ar)}; });
    var c=geo[WK.pos], top=Math.max(8,Math.round((row.clientHeight-(c.bh+WK.wb))/2)); WK.top=top;
    var instant=(old==null);
    WCARDS.forEach(function(w,k){ var rel=m8WRel(k,WK.pos), was=instant?rel:m8WRel(k,old), x=0, s=1;
      if(rel===1||rel===3){ var sw=geo[k].bw*WK.S; x=sw8||Math.max(c.bw/2+WK.gap+sw/2,tw*WK.spread); x=Math.min(x,Math.max(0,tw/2-Math.max(sw,(geo[k].pw||0)*WK.S)/2-4)); /* DEPLOY-5c FIX 7: the side card stays inside the row */ if(rel===3) x=-x; s=WK.S; }
      else if(rel===2) s=WK.S*.8;
      if(instant||rel===2||was===2||rel+was===4){ w.card.classList.add('m8c-jump'); if(!instant&&rel!==2){ w.card.classList.remove('m8c-in'); void w.card.offsetWidth; w.card.classList.add('m8c-in'); } }
      else if(rel===0&&was!==0&&isPortrait()){ w.card.classList.add('m8c-jump'); w.card.classList.remove('m8c-in'); void w.card.offsetWidth; w.card.classList.add('m8c-in'); }   /* SITE-1 10/2 D1: portrait - the new centre stands in place at once (tappable at once) and only its picture fades in */
      w.card.classList.toggle('m8c-center',rel===0); w.card.classList.toggle('m8c-right',rel===1); w.card.classList.toggle('m8c-left',rel===3); w.card.classList.toggle('m8c-far',rel===2);
      w.card.style.setProperty('--m8-x',Math.round(x)+'px'); w.card.style.setProperty('--m8-s',String(s));
      w.card.style.setProperty('--m8-top',(rel?Math.round(top+(c.bh-geo[k].bh)/2):top)+'px'); w.card.style.setProperty('--m8-oy',Math.round(geo[k].bh/2)+'px');
      var base=w.btn.getAttribute('data-m8label')||''; w.btn.setAttribute('aria-label',rel?base+', show in the middle':base);
      if(rel===2) w.btn.setAttribute('tabindex','-1'); else w.btn.removeAttribute('tabindex');
    });
    void row.offsetWidth;
    setTimeout(function(){ WCARDS.forEach(function(w){ w.card.classList.remove('m8c-jump'); }); },40);
    var dots=document.querySelectorAll('#m8WDots .m8Dot'); for(var i=0;i<dots.length;i++){ var on=i===WK.pos; dots[i].classList.toggle('on',on); if(on) dots[i].setAttribute('aria-current','true'); else dots[i].removeAttribute('aria-current'); }
    var pv=document.getElementById('m8WPrev'), nx=document.getElementById('m8WNext');
    if(pv) pv.setAttribute('aria-label','Previous: Week '+WCARDS[(WK.pos+3)%4].n); if(nx) nx.setAttribute('aria-label','Next: Week '+WCARDS[(WK.pos+1)%4].n);
    weeks.setAttribute('data-m8-center',String(WCARDS[WK.pos].n));
  }
  /* sizes (pass 7): the stage = the height under the header and the Home button, less the pager; the centre host ~80% of it in
     landscape / desktop and ~48% in portrait, "Week N" 9% / 8.5% and the name 5% beneath; sides at 58% (portrait 56%); then shrink
     until the centre and its words sit inside, the words fit the width, each side shows >= 44 px of itself and nothing scrolls */
  function m8WeeksSize(){
    var row=m8WeeksRow(); if(!row||m8WeeksHidden()||!WCARDS.length) return;
    var portrait=isPortrait(), cs=getComputedStyle(weeks), gap=parseFloat(cs.rowGap)||parseFloat(cs.gap)||0;
    var used=(parseFloat(cs.paddingTop)||0)+(parseFloat(cs.paddingBottom)||0), hd=weeks.querySelector('.weeksHeader'), hb=weeks.querySelector('.siteHomeBtn'), pg=document.getElementById('m8WPager');
    if(hd) used+=hd.offsetHeight+gap; if(hb) used+=hb.offsetHeight+gap; if(pg) used+=pg.offsetHeight+gap;
    var st=Math.max(140,Math.floor(window.innerHeight-used-2)); row.style.height=st+'px'; weeks.style.setProperty('--m8-stage',st+'px');
    WK.S=portrait?.56:.58; WK.spread=portrait?0:.27; WK.gap=Math.max(portrait?8:14,Math.round(window.innerWidth*.025));
    var lbl=st*(portrait?.085:.09), F=st*(portrait?.48:.82);   /* Director 21:3x: "Week N" only - the host's name line is gone */
    for(var k=0;k<40;k++){
      WK.wb=Math.round(lbl*1.05+8); F=Math.min(F,st-WK.wb-10); WK.F=Math.max(44,Math.round(F));
      WCARDS.forEach(function(w){ w.btn.style.setProperty('--m8-lbl',Math.max(12,Math.round(lbl*10)/10)+'px'); });
      m8WeeksPlace(null);
      var tr=row.getBoundingClientRect(), wide=false, tall=false, peek=false, cw=WCARDS[WK.pos];
      var r=cw.btn.getBoundingClientRect(); if(r.top<tr.top+6||r.bottom>tr.bottom+1) tall=true;
      [].forEach.call(cw.btn.querySelectorAll('.weekLabel,.weekHost'),function(t){ var q=t.getBoundingClientRect(); if(q.width&&q.left<tr.left-1||q.right>tr.right+1) wide=true; });
      WCARDS.forEach(function(w,j){ var rel=m8WRel(j,WK.pos); if(portrait||(rel!==1&&rel!==3)) return; var q=w.btn.querySelector('.weekArt').getBoundingClientRect();
        if(Math.min(q.right,tr.right)-Math.max(q.left,tr.left)<44||q.height<44) peek=true; });
      if(document.documentElement.scrollWidth>window.innerWidth+1||document.documentElement.scrollHeight>window.innerHeight+1) tall=true;
      if(!wide&&!tall&&!peek) break;
      if(wide) lbl*=.96;
      if(tall||peek) F*=.96;
    }
  }
  function m8WeeksBox(){   /* the stage the scene fills: the full width, from the top of the carousel to the bottom of its pager */
    var row=m8WeeksRow(), pg=document.getElementById('m8WPager'), wr=weeks.getBoundingClientRect(), cs=getComputedStyle(weeks);
    var r=row.getBoundingClientRect(), p=pg?pg.getBoundingClientRect():r, pl=parseFloat(cs.paddingLeft)||0, pr=parseFloat(cs.paddingRight)||0;
    return {left:wr.left+pl, top:r.top, width:wr.width-pl-pr, height:Math.max(r.bottom,p.bottom)-r.top};
  }
  /* ---- PASS 8 (Director 22:2x, William on sheets 7b): LANDSCAPE / DESKTOP - three EQUAL vertical stripes, full frame height, side by
     side and centred: the centre stripe the centre item's own SQUARE scene, the left / right stripes their items' square scenes (cover
     inside each stripe); stripe width = frame width / 3, at most the frame height, the margins left over the page's flat cream; each
     figurine stands in its own stripe; every move fades the three out and the new order in (~400 ms). PORTRAIT as pass 7 (the centre
     item's scene covers the frame). Rotation keeps the centred item and switches the layout. ---- */
  function m8Land(){ return !isPortrait(); }
  function m8SceneSq(n){ var s=SCN[String(n)]||{}; return (s.P||[]).slice(); }
  function m8StripeW(host,ns){ ns=ns||3; return host?Math.min(host.clientWidth/ns,host.clientHeight):0; }
  function m8Stripes(host,lists,key,hostKey,instant){
    host._m8want=key; var got=[], left=lists.length;
    lists.forEach(function(u,i){ m8Img(u,function(e){ got[i]=e.url; if(--left===0&&host._m8want===key) m8Show(host,null,{stripes:got,hostKey:hostKey},key,instant); }); });
  }
  function m8WeeksScene(n,instant){
    if(m8WeeksHidden()) return;
    if(m8Land()){ if(!WCARDS.length) return; var p=WK.pos, ids=[WCARDS[(p+3)%4].n,WCARDS[p].n,WCARDS[(p+1)%4].n];   /* the order on screen, whatever is hovered */
      m8Stripes(weeks,ids.map(m8SceneSq),'S'+ids.join('-'),'S'+ids[1],instant); return; }
    var key='P'+n; weeks._m8want=key;
    m8Img(m8SceneSq(n),function(e){ if(m8WeeksHidden()||weeks._m8want!==key) return; m8Show(weeks,null,e,key,instant); });
  }
  function m8WeeksGo(p,instant){ var old=WK.pos; WK.pos=((p%4)+4)%4; if(!instant&&WK.pos!==old) WK.moved=Date.now(); m8WeeksPlace(instant?null:old); m8WeeksScene(WCARDS[WK.pos].n,instant); }
  function m8WeeksShow(n){   /* the Week Hub shows: centred on week n (the last week opened, else week 1), the scene at once */
    WCARDS.forEach(function(w){ m8Img(m8SceneSq(w.n),function(){}); });   /* the four square scenes load now, so every fade is ready */
    var k=0; WCARDS.forEach(function(w,j){ if(w.n===Number(n)) k=j; }); WK.pos=k; m8WeeksSize(); m8WeeksScene(WCARDS.length?WCARDS[WK.pos].n:1,true);
  }
  /* the menu hub: each BUTTON's own scene behind it (Director 21:3x: scene_videos / scene_activities / scene_literature, landscape
     16:9, portrait the square cut; M8<L>_DATA.hubMenuScenes lists the ones delivered); until they land, the week's scene for all three
     (the same picture, so no fade) */
  /* pass 8: every button's SQUARE scene (scene_<key>_sq.png when delivered, else the week's square scene) - landscape the three
     stripes in the carousel's order, portrait the centre button's scene over the frame; the same pictures give the same key, so
     while all three show the week's square only the figurines move */
  function m8MenuSq(n,mk){ var ms=(D.hubMenuScenes||{})[mk==='literacy'?'videos':mk]; return (ms&&ms.P&&ms.P.length)?ms.P.slice():m8SceneSq(n); }
  function m8MenuScene(animate){
    var hub=document.getElementById('hub'); if(!hub||hub.classList.contains('hide')||!hub.clientHeight) return;
    var n=Number(Hub.week)||1;
    if(m8Land()&&MENU.length===2){ var l2=[m8MenuSq(n,MENU[0].key),m8MenuSq(n,MENU[1].key)];   /* SITE-HUB 10/4 (director): two figurines = two panels, no empty third */
      m8Stripes(hub,l2,'S2'+l2.map(function(u){ return u[0]; }).join('|'),'S'+MENU[POS].key,!animate); hub.setAttribute('data-m8-slice','S'+n); return; }
    if(m8Land()){ var NM=MENU.length, ks=NM>=3?[MENU[(POS+NM-1)%NM].key,MENU[POS].key,MENU[(POS+1)%NM].key]:[POS>0?MENU[POS-1].key:'',MENU[POS].key,POS<NM-1?MENU[POS+1].key:''], ls=ks.map(function(k){ return k?m8MenuSq(n,k):m8SceneSq(n); });
      m8Stripes(hub,ls,'S'+ls.map(function(u){ return u[0]; }).join('|'),'S'+ks[1],!animate); hub.setAttribute('data-m8-slice','S'+n); return; }
    var urls=m8MenuSq(n,MENU[POS].key), key='P'+urls[0]; hub._m8want=key;
    m8Img(urls,function(e){ if(hub.classList.contains('hide')||hub._m8want!==key) return; m8Show(hub,null,e,key,!animate); hub.setAttribute('data-m8-slice',key); });
  }
  /* ---- PASS 6 (HUB-6; William 20:09 "one at a time"): the Week Menu Hub is a CAROUSEL of the three figurine buttons - ONE large in
     the centre with its big word beneath, the other two peeking in at the sides (smaller, dimmed, no words). Swipe (touch + pointer
     drag), the two arrows and the three dots move it; it wraps (Videos > Activities > Math Literature > Videos), so a figurine always
     stands on each side. A tap on the CENTRE figurine launches it (the cards' own [data-launch] buttons, data-idx 0 / 1 / 4, launch
     targets unchanged); a tap on a SIDE figurine only brings it to the centre. Opening a week starts on Videos. The Month-7 carousel
     stays hidden (its swipe walks onto the hidden cards 2 / 3 / 5); this one keeps its own position (window.m8Carousel). Every
     figurine is sized by its OWN figure (the picture's opaque box, measured once per file), so a render and a placeholder stand
     equally tall. ---- */
  /* SITE-HUB 10/4 G1 (William 10/3): TWO figurines - 'Math Literacy' (card 0; the Videos + Activities figurines merged) and 'Math Literature'
     (card 4); the Activities card (1) is hidden. With two the carousel does not wrap round a side: the other figurine stands right of the
     first / left of the second. LITART = the composited Math Literacy figurines (the heroes hold the level's Math Literacy textbook, G2). */
  var MENU=/* W3PC-1 11/16: week 3 has its own figurine files */[{idx:'0',key:'literacy',word:'Math Literacy'},{idx:'4',key:'literature',word:'Math Literature'}];
  var LITART={"1": "https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c10w1/hub/m10w1_literacy.png?v=de090a59", "2": "https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c10w2/hub/m10w2_literacy.png?v=0cceeaa4", "3": "https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c10w3/hub/m10w3_literacy.png?v=e7eb35f7", "4": "https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c10w4/hub/m10w4_literacy.png?v=3f4a888f"};
  var POS=0, SUPPRESS=0, BOX={}, LAY={F:200,S:.58,gap:14,spread:0,wb:30,top:8};
  var BBOX0={l:.21,r:.79,t:.08,b:.92};   /* the placeholders' layout, until the picture is measured */
  /* SITE-1 10/3 (William: 'every figurine whole'): each figurine picture's own opaque box, measured at build time with PIL
     (alpha > 8, full resolution) - right also when the page is opened from the disk, where file:// taints the canvas and the
     old guessed box (BBOX0) cut Penny's pigtail; a picture not in this table gets the WHOLE picture as its box (BWHOLE). */
  var BWHOLE={l:0,r:1,t:0,b:1}, FIGBOX={"https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c10w4/hub/m10w4_literacy.png":{l:0.1006,t:0.1719,r:0.8994,b:0.8896},"https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/m10/talk/c10_letstalk_w4.png":{l:0.1006,t:0.1533,r:0.8994,b:0.8896},"https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c10w1/hub/m10w1_literacy.png":{l:0.1436,t:0.1084,r:0.8564,b:0.8896},"https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c10w2/hub/m10w2_literacy.png":{l:0.1191,t:0.1084,r:0.8809,b:0.8896},"https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/c10w3/hub/m10w3_literacy.png":{l:0.1006,t:0.2148,r:0.8994,b:0.8896},"https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/m10/talk/c10_letstalk_w1.png":{l:0.1006,t:0.1787,r:0.8994,b:0.8896},"https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/m10/talk/c10_letstalk_w2.png":{l:0.1230,t:0.1084,r:0.8760,b:0.8896},"https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/m10/talk/c10_letstalk_w3.png":{l:0.1006,t:0.1211,r:0.8994,b:0.8896}};
  function m8Card(k){ return document.querySelector('#hubTrack .hubCard[data-idx="'+MENU[k].idx+'"]'); }
  function m8Btn(k){ var c=m8Card(k); return c?c.querySelector('.m8MenuBtn'):null; }
  function m8Rel(k,pos){ var N=MENU.length; if(N>=3) return (k-pos+N)%N; return k===pos?0:(k>pos?1:2); }   /* 0 = centre, 1 = right, 2 = left */
  function m8BBox(img){   /* the figure's own box inside its transparent picture (alpha > 24), as fractions of the picture */
    var k=img.getAttribute('src')||''; if(BOX[k]) return BOX[k]; var kp=k.split('?')[0]; if(FIGBOX[kp]){ BOX[k]=FIGBOX[kp]; return BOX[k]; }
    if(!img.complete||!img.naturalWidth) return BWHOLE;
    try{ var N=96, c=document.createElement('canvas'); c.width=N; c.height=N; var g=c.getContext('2d'); g.drawImage(img,0,0,N,N); var d=g.getImageData(0,0,N,N).data;
      var l=N,r=-1,t=N,b=-1; for(var y=0;y<N;y++) for(var x=0;x<N;x++){ if(d[(y*N+x)*4+3]>24){ if(x<l) l=x; if(x>r) r=x; if(y<t) t=y; if(y>b) b=y; } }
      BOX[k]=(r<0)?BWHOLE:{l:l/N,r:(r+1)/N,t:t/N,b:(b+1)/N}; }catch(err){ BOX[k]=BWHOLE; }
    return BOX[k];
  }
  function m8Hidden(){ var h=document.getElementById('hub'); return !h||h.classList.contains('hide'); }
  function m8MenuBuild(){
    var cA=document.querySelector('#hubTrack .hubCard[data-idx="1"]'); if(cA){ cA.hidden=true; cA.setAttribute('data-week','99'); }   /* SITE-HUB 10/4 G1: merged into Math Literacy */
    MENU.forEach(function(m,k){
      var card=m8Card(k); if(!card) return;
      var btn=card.querySelector('[data-launch]'); if(!btn||btn.classList.contains('m8MenuBtn')) return;
      card.setAttribute('data-m8pos',String(k));
      btn.classList.add('m8MenuBtn'); btn.setAttribute('data-m8key',m.key); if(!btn.getAttribute('type')) btn.setAttribute('type','button');
      var box=document.createElement('span'); box.className='m8FigBox';
      var img=document.createElement('img'); img.className='m8Fig'; img.alt=''; img.decoding='async'; img.draggable=false; box.appendChild(img);
      img.addEventListener('load',m8Soon);
      var word=document.createElement('span'); word.className='m8Word'; word.textContent=m.word;
      btn.appendChild(box); btn.appendChild(word);   /* AFTER the card's own picture: the Month-7 applyWeekArt keeps writing that one (hidden) */
    });
    var hub=document.getElementById('hub'), nav=hub&&hub.querySelector('.hubNav'), stage=hub&&hub.querySelector('.hubStage'), track=document.getElementById('hubTrack');
    if(!nav||!stage||!track||document.getElementById('m8Pager')) return;
    /* the pager under the stage: the two arrows round the three dots */
    var pager=document.createElement('div'); pager.id='m8Pager'; pager.className='m8Pager'; pager.setAttribute('role','group'); pager.setAttribute('aria-label','Math Literacy, Math Literature: one at a time');
    var ICON={prev:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>',next:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>'};
    var arrow=function(id,dir){ var b=document.createElement('button'); b.type='button'; b.id=id; b.className='m8Arrow'; b.innerHTML=ICON[dir];
      b.addEventListener('click',function(){ m8Go(POS+(dir==='next'?1:-1)); }); return b; };
    var dots=document.createElement('div'); dots.id='m8Dots'; dots.className='m8Dots';
    MENU.forEach(function(m,k){ var d=document.createElement('button'); d.type='button'; d.className='m8Dot'; d.setAttribute('data-pos',String(k)); d.setAttribute('aria-label','Show '+m.word);
      d.innerHTML='<span aria-hidden="true"></span>'; d.addEventListener('click',function(){ m8Go(k); }); dots.appendChild(d); });
    pager.appendChild(arrow('m8Prev','prev')); pager.appendChild(dots); pager.appendChild(arrow('m8Next','next'));
    nav.insertBefore(pager,nav.firstChild);
    stage.setAttribute('aria-roledescription','carousel'); stage.setAttribute('aria-label','Math Literacy, Math Literature');
    /* a tap on a SIDE figurine brings it to the centre and nothing else (capture phase: the card's own launch never hears it);
       the click that ends a swipe is swallowed */
    track.addEventListener('click',function(e){
      if(Date.now()<SUPPRESS){ e.preventDefault(); e.stopPropagation(); return; }
      var card=e.target&&e.target.closest?e.target.closest('.hubCard[data-m8pos]'):null; if(!card) return;
      var p=Number(card.getAttribute('data-m8pos')); if(p===POS) return;
      e.preventDefault(); e.stopPropagation(); m8Go(p);
    },true);
    /* swipe, touch and mouse alike (the Month-7 mechanics: horizontal-dominant, >= 50 px, pointer capture once it is a drag) */
    var drag=null;
    stage.addEventListener('pointerdown',function(e){ if(!e.isPrimary||(e.pointerType==='mouse'&&e.button!==0)) return; drag={id:e.pointerId,x:e.clientX,y:e.clientY,cap:false}; });
    stage.addEventListener('pointermove',function(e){ if(!drag||drag.id!==e.pointerId) return; var dx=e.clientX-drag.x, dy=e.clientY-drag.y;
      if(Math.abs(dx)>Math.abs(dy)&&Math.abs(dx)>8){ if(!drag.cap){ drag.cap=true; try{ stage.setPointerCapture(e.pointerId); }catch(err){} } e.preventDefault(); } });
    var end=function(e,cancel){ if(!drag||drag.id!==e.pointerId) return; var dx=e.clientX-drag.x, dy=e.clientY-drag.y; drag=null;
      if(cancel||Math.abs(dx)<50||Math.abs(dx)<Math.abs(dy)*1.2) return; SUPPRESS=Date.now()+450; m8Go(POS+(dx<0?1:-1)); };
    stage.addEventListener('pointerup',function(e){ end(e,false); }); stage.addEventListener('pointercancel',function(e){ end(e,true); });
    /* the keyboard: left / right while the menu shows */
    document.addEventListener('keydown',function(e){ if(m8Hidden()||document.querySelector('.game.on')) return; var t=e.target&&e.target.tagName;
      if(t==='INPUT'||t==='TEXTAREA') return; if(e.key==='ArrowRight'){ m8Go(POS+1); e.preventDefault(); } else if(e.key==='ArrowLeft'){ m8Go(POS-1); e.preventDefault(); } });
  }
  var soonT=0; function m8Soon(){ clearTimeout(soonT); soonT=setTimeout(function(){ m8MenuSize(); },30); }
  /* place the three: the centre at full size with its word beneath; each side scaled to LAY.S round its figure's middle, LAY.gap from
     the centre figure (landscape: at least LAY.spread of the track width out) - past the track's edge it is clipped, so it peeks in
     from the edge; the figurine that changes sides (the wrap) jumps there and fades in instead of flying across */
  function m8Place(old){
    var track=document.getElementById('hubTrack'); if(!track) return;
    var tw=track.clientWidth, F=LAY.F, maxW=Math.max(44,tw-2*(48+LAY.gap));   /* no figurine wider than the track leaves for two 48 px peeks */
    var sw8=m8Land()?m8StripeW(document.getElementById('hub'),MENU.length===2?2:3):0; if(sw8) maxW=Math.max(44,sw8*.92); else if(isPortrait()) maxW=Math.max(44,tw-16);   /* pass 8: each figurine in its own stripe; pass 9: portrait shows no sides */
    /* SITE-HUB 10/4 (William: 'Hero sizes need to be same to one another between weekly heroes and geery and penny'): every figurine's
       CHARACTERS stand equally tall - head top to shoe sole = its picture's measured opaque box (FIGBOX), not the picture box. The
       common height = the smallest any of them can take (each must fit the width it has); no size change on selection. */
    var HC=F; MENU.forEach(function(m,k){ var b=m8Btn(k); if(!b) return; var img=b.querySelector('img.m8Fig'); var bb=img?m8BBox(img):BBOX0;
      var ar=(img&&img.naturalWidth&&img.naturalHeight)?img.naturalWidth/img.naturalHeight:1, sh=Math.max(.3,bb.b-bb.t), wf=(2*Math.max(.5-bb.l,bb.r-.5)+.04)*ar;
      HC=Math.min(HC,maxW/wf*sh); });
    var geo=MENU.map(function(m,k){ var b=m8Btn(k); if(!b) return null; var img=b.querySelector('img.m8Fig'); var bb=img?m8BBox(img):BBOX0;
      var ar=(img&&img.naturalWidth&&img.naturalHeight)?img.naturalWidth/img.naturalHeight:1, sh=Math.max(.3,bb.b-bb.t), P=HC/sh, wf=(2*Math.max(.5-bb.l,bb.r-.5)+.04)*ar;
      var bw=Math.max(44,Math.round(wf*P)), bh=Math.round(P*sh+.05*P);
      b.style.setProperty('--m8-pw',Math.round(P*ar)+'px'); b.style.setProperty('--m8-ph',Math.round(P)+'px'); b.style.setProperty('--m8-it',Math.round(-(bb.t-.02)*P)+'px');
      b.style.setProperty('--m8-bw',bw+'px'); b.style.setProperty('--m8-bh',bh+'px');
      return {bw:bw,bh:bh}; });
    var c=geo[POS]; if(!c) return;
    var top=Math.max(8,Math.round((track.clientHeight-(c.bh+LAY.wb))/2)); LAY.top=top;
    var instant=(old==null);
    MENU.forEach(function(m,k){ var card=m8Card(k), b=m8Btn(k); if(!card||!b||!geo[k]) return;
      var rel=m8Rel(k,POS), was=instant?rel:m8Rel(k,old), x=0, s=1;
      if(rel){ var sw=geo[k].bw*LAY.S; x=sw8||Math.max(c.bw/2+LAY.gap+sw/2,tw*LAY.spread); if(rel===2) x=-x; s=LAY.S; }
      if(sw8&&MENU.length===2){ x=(k===0?-1:1)*sw8/2; s=1; }   /* SITE-HUB 10/4: each figurine in its own panel, both the same size; the selected one shows its word, full colour and a soft glow */
      if(instant||(rel&&was&&rel!==was)){ card.classList.add('m8c-jump'); if(!instant){ card.classList.remove('m8c-in'); void card.offsetWidth; card.classList.add('m8c-in'); } }
      else if(rel===0&&was!==0&&isPortrait()){ card.classList.add('m8c-jump'); card.classList.remove('m8c-in'); void card.offsetWidth; card.classList.add('m8c-in'); }   /* SITE-1 10/2 D1: portrait - the new centre stands in place at once (tappable at once) and only its figurine fades in */
      card.classList.toggle('m8c-center',rel===0); card.classList.toggle('m8c-right',rel===1); card.classList.toggle('m8c-left',rel===2);
      card.style.setProperty('--m8-x',Math.round(x)+'px'); card.style.setProperty('--m8-s',String(s)); card.style.setProperty('--m8-top',(rel&&!(sw8&&MENU.length===2)?Math.round(top+(c.bh-geo[k].bh)/2):top)+'px'); card.style.setProperty('--m8-oy',Math.round(geo[k].bh/2)+'px');
      var base=b.getAttribute('data-m8label')||m.word; b.setAttribute('aria-label',rel?base+', show in the middle':base);
      var img=b.querySelector('img.m8Fig'); if(img) img.alt=rel?'':base+', open';
    });
    void track.offsetWidth;
    setTimeout(function(){ MENU.forEach(function(m,k){ var card=m8Card(k); if(card) card.classList.remove('m8c-jump'); }); },40);
    var dots=document.querySelectorAll('#m8Dots .m8Dot'); for(var i=0;i<dots.length;i++){ var on=i===POS; dots[i].classList.toggle('on',on); if(on) dots[i].setAttribute('aria-current','true'); else dots[i].removeAttribute('aria-current'); }
    var pv=document.getElementById('m8Prev'), nx=document.getElementById('m8Next');
    if(pv) pv.setAttribute('aria-label','Previous: '+MENU[(POS+MENU.length-1)%MENU.length].word); if(nx) nx.setAttribute('aria-label','Next: '+MENU[(POS+1)%MENU.length].word);
    var hub=document.getElementById('hub'); if(hub) hub.setAttribute('data-m8-center',MENU[POS].key);
  }
  function m8Go(p,instant){ var old=POS; POS=((p%MENU.length)+MENU.length)%MENU.length; m8Place(instant?null:old); m8MenuScene(!instant); }   /* pass 7: the button's scene fades in */
  window.m8Carousel={ go:function(p){ m8Go(p); }, next:function(){ m8Go(POS+1); }, prev:function(){ m8Go(POS-1); }, pos:function(){ return POS; }, key:function(){ return MENU[POS].key; } };
  m8MenuBuild();
  function m8MenuUpdate(){
    var n=Number(Hub.week)||1; var art=(D.menuArt||{})[String(n)]||{}; var w=(D.weeks||{})[String(n)]||{};
    var book=String(w.concept||'').trim();
    MENU.forEach(function(m,k){
      var btn=m8Btn(k); if(!btn) return;
      var label=m.word+', week '+n+', Month 10'+(book?', '+book:'');
      btn.setAttribute('data-m8label',label); btn.setAttribute('aria-label',label);
      var img=btn.querySelector('img.m8Fig'); if(!img) return;
      var pair=(m.key==='literacy')?[LITART[String(n)]||'',(art.videos||[])[0]||(art.videos||[])[1]||'']:(art[m.key]||[]); var src=pair[0]||pair[1]||''; var ph=pair[1]||'';
      img.onerror=function(){ if(ph&&img.getAttribute('src')!==ph) img.setAttribute('src',ph); };
      if(src&&img.getAttribute('src')!==src) img.setAttribute('src',src);
    });
  }
  /* sizes (pass 6): the centre figure ~68% of the stage in landscape / desktop and ~48% in portrait; its word ~9% (landscape) /
     ~8.5% (portrait) of the stage - the Week Hub's "Week N" size - on one line; the sides at 58% (portrait 56%) of the centre.
     Then shrink until the centre and its word sit inside the stage (6 px hover room above), the word fits the track, each side
     shows >= 44 px of itself and nothing scrolls. */
  function m8MenuSize(){
    var hub=document.getElementById('hub'); if(!hub||hub.classList.contains('hide')) return;
    var stage=hub.querySelector('.hubStage'), track=document.getElementById('hubTrack'); if(!stage||!track) return;
    var portrait=isPortrait();
    if(portrait) hub.style.removeProperty('--m8-host-h'); else hub.style.setProperty('--m8-host-h','44px');
    var st=stage.clientHeight; if(!st) return;
    /* pass 7 (Director 21:1x, plan B): landscape spreads across the width - the centre ~80% of the stage, the sides large and near
       (72% of the centre = ~58% of the stage) at the quarter points, the week's host full height at the far side */
    if(!portrait){ hub.style.setProperty('--m8-host-h',Math.round(st)+'px'); st=stage.clientHeight; }
    LAY.S=portrait?0.56:0.72; LAY.spread=portrait?0:0.25; LAY.gap=Math.max(portrait?8:14,Math.round(window.innerWidth*0.025));
    var word=st*(portrait?0.085:0.09), F=st*(portrait?0.48:0.80);
    for(var k=0;k<40;k++){
      LAY.wb=Math.round(word*1.05+8); F=Math.min(F,st-LAY.wb-16); LAY.F=Math.max(44,Math.round(F));
      hub.style.setProperty('--m8-word',Math.max(12,Math.round(word*10)/10)+'px');
      m8Place(null);
      var tr=track.getBoundingClientRect(), wide=false, tall=false, peek=false;
      var cb=m8Btn(POS); if(cb){ var r=cb.getBoundingClientRect(), wd=cb.querySelector('.m8Word'), wr=wd?wd.getBoundingClientRect():r;
        if(r.top<tr.top+6||r.bottom>tr.bottom+1) tall=true; if(wr.left<tr.left-1||wr.right>tr.right+1) wide=true; }
      MENU.forEach(function(m,j){ if(j===POS||portrait) return; var b=m8Btn(j), fb=b&&b.querySelector('.m8FigBox'); if(!fb) return; var q=fb.getBoundingClientRect();
        if(Math.min(q.right,tr.right)-Math.max(q.left,tr.left)<44||q.height<44) peek=true; });
      if(document.documentElement.scrollWidth>window.innerWidth+1||hub.scrollHeight>hub.clientHeight+1) tall=true;
      if(!wide&&!tall&&!peek) break;
      if(wide) word*=0.96;
      if(tall||peek) F*=0.96;
    }
  }
  /* the week's host figurine, the greeter at the side; placed every time the Week Menu Hub shows (openWeek AND showMenu) */
  function m8EnsureHost(){
    var hub=document.getElementById('hub'); if(!hub) return null;
    var host=document.getElementById('m8HubHost');
    if(!host){ host=document.createElement('div'); host.id='m8HubHost'; host.className='m8HubHost';
      var img=document.createElement('img'); img.id='m8HubHostImg'; img.alt=''; host.appendChild(img); hub.appendChild(host); }
    return host;
  }
  function m8UpdateHost(){
    var hub=document.getElementById('hub'); if(!hub) return;
    var n=Number(Hub.week)||1; var file=MASCOT_FILE[n]||'coover'; var name=MASCOT_NAME[n]||'Coover';
    hub.style.setProperty('--m8-week',String(n));
    if(!m8EnsureHost()) return;
    var img=document.getElementById('m8HubHostImg');
    if(img){ img.src='https://pub-aa69c309a877446c857c4f2564279578.r2.dev/month10/math/20261130-w1234/Math_LevelC_M10/assets/m8/hub/mascot_'+file+'.png?v='+(file==='ria'?'m1019':'1'); img.alt=name+', week '+n+' host, Month 10, presenting'; }
  }
  function m8MenuShow(){ m8UpdateHost(); m8MenuUpdate(); m8MenuSize(); m8MenuScene(); }
  var showMenu0=Hub.showMenu;
  Hub.showMenu=function(){ var r=showMenu0.apply(this,arguments); m8MenuShow(); return r; };
  var openWeek0=Hub.openWeek;
  Hub.openWeek=function(){ var r=openWeek0.apply(this,arguments); POS=0; m8MenuShow(); return r; };   /* pass 6: a week opens on Videos */
  /* rotation / resize: re-pick the picture for the orientation and re-measure everything (no reload) */
  function m8Relayout(){ document.documentElement.classList.toggle('m8-land',m8Land()); m8WeeksSize(); if(WCARDS.length) m8WeeksScene(WCARDS[WK.pos].n,true); m8MenuSize(); m8MenuScene(); }   /* pass 7: the centred week stays, its picture swaps */
  /* pass 7: the Week Hub carousel starts on week 1; coming back from a week's menu it is centred on that week */
  document.documentElement.classList.toggle('m8-land',m8Land()); m8WeeksBuild(); /* ZC-24 S-06: open on the newest open week */ function zcNewWk(){ /* OPENWK1 2026-12-10 (William F1): the page opens on week 1 */ return 1; var n=1; WCARDS.forEach(function(w){ var b=w.btn; if(b&&!b.disabled&&!b.classList.contains('soon')&&b.getAttribute('aria-disabled')!=='true'&&w.n>n) n=w.n; }); return n; } m8WeeksShow(zcNewWk());
  var showWeeks0=Hub.showWeeks; Hub.showWeeks=function(){ var r=showWeeks0.apply(this,arguments); m8WeeksShow(Number(Hub.week)||zcNewWk()); return r; };
  window.addEventListener('resize',m8Relayout); window.addEventListener('orientationchange',m8Relayout);
  if(PORTRAIT){ if(PORTRAIT.addEventListener) PORTRAIT.addEventListener('change',m8Relayout); else if(PORTRAIT.addListener) PORTRAIT.addListener(m8Relayout); }
  if(document.fonts&&document.fonts.ready) document.fonts.ready.then(m8Relayout);
})();

/* ================= SITE-HUB 2026-10-04 (William 10/3 23:34, item G1): ONE "Math Literacy" figurine (the Videos and the Activities
   figurines merged; the heroes hold the level's Math Literacy textbook, G2) opens ONE screen built like the Math Literature watch page:
   the week's concept film on top and FOUR buttons underneath - Concept Video, Concept Math (was "Activities 1"), Number Skills (was
   "Activities 2"), Thinking Math. Hub.launch('concept') (the figurine's own data-launch) now opens it as Hub.launch('video','literacy');
   a game opened from it goes Back to it; Home goes to the week menu as before. ================= */
(function(){
  var LV=window.M8A_DATA?'A':window.M8B_DATA?'B':'C';
  function acts(){ var m=(Hub.actMenus&&Hub.actMenus.acts)||null; return (m&&m.options)||[]; }
  Object.keys(Hub.videosByWeek||{}).forEach(function(n){ var v=Hub.videosByWeek[n]; if(!v||v.literacy) return;
    var k=Object.keys(v).filter(function(x){ return x!=='poem'; })[0], c=k&&v[k];
    if(c) v.literacy={title:LV+'-8 · Week '+n+' · Math Literacy', src:c.src, thumb:c.thumb}; });
  var launch1=Hub.launch;
  Hub.launch=function(kind,act){ if(kind==='concept'){ kind='video'; act='literacy'; } if(kind==='video') Hub._fromLiteracy=false; return launch1.call(this,kind,act); };
  var back1=Hub.backToActPick;
  Hub.backToActPick=function(){ if(Hub._fromLiteracy&&Hub.current!=='video'&&Hub.current!=='read8'){ return Hub.launch('video','literacy'); } return back1.apply(this,arguments); };
  var sm1=Hub.showMenu; Hub.showMenu=function(){ Hub._fromLiteracy=false; return sm1.apply(this,arguments); };
  (function(){ if(document.getElementById('m8LitStyle')) return; var s=document.createElement('style'); s.id='m8LitStyle';
    s.textContent='#v_chapters.m8LitBar{flex-wrap:wrap;}'
      +'#v_chapters.m8LitBar .vChap{flex:1 1 0;max-width:none;min-height:48px;min-width:44px;}'
      +'#v_chapters.m8LitBar .vChap .vChapLb{white-space:nowrap;font-size:max(12px,1.9vh);} #v_chapters.m8LitBar .vChap .vChapIc{font-size:max(16px,2.7vh);}'
      +'#v_chapters.m8LitBar .m8Lit-video{border-color:#e0424f;box-shadow:0 0.5vh 0 rgba(224,66,79,.28);} #v_chapters.m8LitBar .m8Lit-video .vChapLb{color:#c2303c;}'
      +'#v_chapters.m8LitBar .m8Lit-green{border-color:#2e9e57;box-shadow:0 0.5vh 0 rgba(46,158,87,.28);} #v_chapters.m8LitBar .m8Lit-green .vChapLb{color:#23804a;}'
      +'#v_chapters.m8LitBar .m8Lit-blue{border-color:#2f86d6;box-shadow:0 0.5vh 0 rgba(47,134,214,.28);} #v_chapters.m8LitBar .m8Lit-blue .vChapLb{color:#1f6bb0;}'
      +'#v_chapters.m8LitBar .m8Lit-orange{border-color:#f39a1e;box-shadow:0 0.5vh 0 rgba(212,132,42,.28);} #v_chapters.m8LitBar .m8Lit-orange .vChapLb{color:#b86a0b;}'
      +'@media (orientation:portrait){ #v_chapters.m8LitBar .vChap{flex:1 1 40%;} }'
      +'.m8-land #hub .hubTrack .hubCard.m8c-center .m8FigBox::before{opacity:.75;}'   /* the selected figurine: a soft glow behind it */
      +'#screen-video.m8LitScreen .vidStartBtn{width:clamp(56px,calc(12vmin + 20px),112px);}';   /* SITE-HUB 10/4 (director): a normal centred play badge, the poster stays visible */
    (document.head||document.documentElement).appendChild(s); })();
  var blc1=Hub.buildLitChapters;
  Hub.buildLitChapters=function(act){
    var bar=document.getElementById('v_chapters'); if(bar) bar.classList.toggle('m8LitBar',act==='literacy'); var scv=document.getElementById('screen-video'); if(scv) scv.classList.toggle('m8LitScreen',act==='literacy');
    var r=blc1.apply(this,arguments); if(act!=='literacy'||!bar) return r;
    var player=document.getElementById('v_player'); if(this._chT){ clearInterval(this._chT); this._chT=null; }
    bar.hidden=false; bar.innerHTML='';
    var B=[{id:'video',l:'Concept Video',ic:'\uD83C\uDFAC',c:'video'}];
    acts().forEach(function(o,i){ B.push({id:'act'+i,l:o.label,ic:['\uD83E\uDDE9','\uD83D\uDD22','\uD83D\uDCA1'][i]||'\u25B6',c:o.orange?'orange':o.blue?'blue':'green',o:o}); });
    B.forEach(function(b){ var e=document.createElement('button'); e.type='button'; e.className='vChap m8Lit m8Lit-'+b.c; e.setAttribute('data-m8lit',b.id);
      e.setAttribute('aria-label',b.l); e.innerHTML='<span class="vChapIc">'+b.ic+'</span><span class="vChapLb">'+b.l+'</span>';
      e.addEventListener('click',function(){
        if(b.id==='video'){ try{ player.currentTime=0.05; }catch(err){} var sb=document.getElementById('v_startBtn'); if(sb&&!sb.hidden) sb.click(); else if(player) player.play().catch(function(){}); return; }
        var go=function(){ try{ player.pause(); }catch(err){} Hub.launch(b.o.launch,b.o.act||undefined); Hub._fromLiteracy=true; };
        if(window.pressThen) pressThen(e,go); else go(); });
      bar.appendChild(e); });
    return r; };
  /* SITE-C-FIX2 10/10 (QA2-C34c F-W3-5 / F-W4-4, the Concept Video needed a second tap): the player's 'loadeddata' handler (the base
     page's playVideo) shows the start badge and PAUSES the player at 0 s - it was written for the first load before any tap. On a slow
     network the data arrives AFTER the child's tap (play() already called, the player not paused), so the handler paused the child's
     own play 2-3 s later. Now: when the data arrives and a play is already under way, the player is shown and keeps playing (the
     'is-playing' state, no badge); only an untouched player gets the badge and the pause at 0 s, as before. Covers the Concept Video
     button, Play All and every chapter button (all start the same player). */
  var pv1=Hub.playVideo;
  Hub.playVideo=function(act){
    var r=pv1.apply(this,arguments); var player=document.getElementById('v_player'); if(!player) return r;
    var ld=player.onloadeddata; if(typeof ld!=='function') return r;
    player.onloadeddata=function(ev){
      if(player.paused) return ld.call(player,ev);
      player.style.display='block'; var miss=document.getElementById('v_missing'); if(miss) miss.style.display='none';
      var shell=document.querySelector('.vidShell'); if(shell){ shell.classList.remove('is-ready'); shell.classList.add('is-playing'); }
      var sb=document.getElementById('v_startBtn'); if(sb){ sb.hidden=true; sb.classList.remove('is-pressing'); } };
    return r; };
})();

