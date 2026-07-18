/* =========================================================================
   THE SECOND ACT BLIND SPOT DIAGNOSTIC — Jill Foos Wellness
   Demo-grade client-side mockup. No backend, no capture, no network calls
   beyond the fonts CDN + hosted logo. All copy flagged [NEEDS_VOICE_REVIEW]
   in notes.md is stub copy pending Jill's review.
   Tier scale: 1 Optimized · 2 Managing · 3 Watching · 4 Underserved (lower = better)
   ========================================================================= */

// Six dimensions, each with an A (self-rated) and B (behavioral) item.
// opts = [text, tier]
const DIMS = [
  { key:"horm", name:"Hormones & Symptoms", full:"Hormones & Symptom Management",
    A:{ q:"How would you say you're handling your menopause symptoms right now?", opts:[
      ["I've got a plan I trust, and symptoms rarely run the show.",1],
      ["I'm managing. A few things flare, but I know my triggers.",2],
      ["I'm aware of what's going on, I just haven't found what actually helps.",3],
      ["I've been white-knuckling it and haven't had space to sort it out.",4],
    ]},
    B:{ q:"In the last month, how often did symptoms (flashes, mood, fog, sleep) change what you did that day?", opts:[
      ["Rarely. Once or twice at most.",1],
      ["A handful of days, but I worked around it.",2],
      ["Most weeks, at least a couple of days.",3],
      ["Most days. It's shaping my week.",4],
    ]}},
  { key:"sex", name:"Sexual Health & Intimacy", full:"Sexual Health & Intimacy",
    A:{ q:"How would you describe where your sexual health and intimacy sit these days?", opts:[
      ["Good. I've adapted to the changes and I say what I want.",1],
      ["Fine overall. Some things shifted and I'm finding the new normal.",2],
      ["It's on my mind. I haven't really addressed the changes yet.",3],
      ["I've mostly set it aside. There hasn't been room for it.",4],
    ]},
    B:{ q:"When something changed here (discomfort, desire, dryness), what usually happened next?", opts:[
      ["I looked into options or raised it with a professional.",1],
      ["I mentioned it to my partner or a friend and adjusted.",2],
      ["I noticed it and told myself I'd deal with it later.",3],
      ["I haven't brought it up with anyone.",4],
    ]}},
  { key:"nutr", name:"Nutrition & Metabolism", full:"Nutrition & Metabolic Health",
    A:{ q:"How would you rate the way you're eating for this stage of life?", opts:[
      ["Dialed in for midlife. Protein and blood sugar, it's a system now.",1],
      ["Pretty solid. I eat well most days, a few habits to tighten.",2],
      ["I know what I should do, I'm just not consistent with it.",3],
      ["Eating's been on autopilot. I haven't matched it to my body now.",4],
    ]},
    B:{ q:"On a typical day, how much protein do you actually get?", opts:[
      ["I aim for a target and hit it most days (roughly 100g+).",1],
      ["A good amount at most meals, though I don't track it.",2],
      ["Some days yes, some days it's mostly coffee and carbs.",3],
      ["Not much, and rarely at breakfast.",4],
    ]}},
  { key:"move", name:"Movement, Bone & Muscle", full:"Movement, Bone & Muscle",
    A:{ q:"How would you say your strength and movement are holding up?", opts:[
      ["Strong. I train with intention and I feel it paying off.",1],
      ["Decent. I move regularly, though strength work is hit or miss.",2],
      ["I stay active-ish, but I know I'm skipping the muscle-and-bone piece.",3],
      ["Movement's fallen off and I haven't rebuilt a routine.",4],
    ]},
    B:{ q:"In a typical week, how many days do you do resistance or strength training?", opts:[
      ["Three or more.",1],
      ["One or two, fairly reliably.",2],
      ["Maybe one, when I remember.",3],
      ["Rarely. It's mostly walking, or nothing.",4],
    ]}},
  { key:"stress", name:"Stress, Sleep & Nervous System", full:"Stress, Sleep & Nervous System",
    A:{ q:"How would you describe your stress and sleep lately?", opts:[
      ["Steady. I've got tools that work and I use them.",1],
      ["Manageable. Rough patches, but I recover.",2],
      ["Frayed. I know I'm running hot and haven't done much about it.",3],
      ["Wired and tired most of the time. It's been a lot.",4],
    ]},
    B:{ q:"How many nights a week are you awake before 4am and can't easily fall back asleep?", opts:[
      ["Almost never. Zero or one.",1],
      ["A couple of nights.",2],
      ["Three or four nights.",3],
      ["Most nights.",4],
    ]}},
  { key:"long", name:"Bone, Brain & Heart", full:"Longevity Risk — Bone / Brain / Heart",
    A:{ q:"How on top of your long-game risks (bone density, heart, cognition) do you feel?", opts:[
      ["Very. I know my numbers and family history, and I'm acting on them.",1],
      ["Fairly. I've looked into a couple, others I haven't gotten to.",2],
      ["It's on the someday list. I know it matters, I haven't dug in.",3],
      ["I haven't really looked at these yet.",4],
    ]},
    B:{ q:"Which of these have you actually done in the past couple of years?", opts:[
      ["A bone-density scan (or equivalent) plus I know my heart and family-history markers.",1],
      ["At least one targeted screening beyond the standard annual.",2],
      ["Just the standard annual physical.",3],
      ["No recent screening I can point to.",4],
    ]}},
];

// Drift / gaming gate — 13th item, standalone, does not vote for a tier.
const DRIFT = { q:'"My last checkup came back normal, so I\'m not too worried about the stuff on this list."', opts:[
  ["I still ask my doctor to look deeper even when things look fine.", false],
  ["Normal results reassure me, but I keep an eye on how I feel.", false],
  ["If the basics look okay, I mostly move on.", false],
  ["If my doctor's not worried, I'm not worried.", true],
]};

// Per-dimension result content. [NEEDS_VOICE_REVIEW]
const CONTENT = {
  horm:{
    tagline:"You've learned to work around the symptoms. That isn't the same as managing them.",
    explain:"You rate your symptom management higher than your week actually reflects. Flashes, mood, fog, and sleep are steering more days than you're giving them credit for. That gap is common, and it usually means you've adapted to a baseline that could be a lot better.",
    practice:"For the next week, jot one word each evening on what symptom, if any, changed your plans that day. Bring the list to your consult.",
    episode:"building your midlife healthcare team",
    cohort:"The 12-week cohort spends real time here, matching symptoms to a plan instead of white-knuckling them. Worth asking Jill where hormones fit in the next round." },
  sex:{
    tagline:"It's the one you've quietly filed under ‘later.’",
    explain:"You'd rate this area as handled, but when something actually shifted, it mostly went unspoken. Sexual health after menopause changes for nearly everyone, and the women who do best name it out loud early. Silence here isn't the same as fine.",
    practice:"Name one specific change you've noticed and haven't said to anyone. Writing it down is the first move.",
    episode:"sexual pleasure and intimacy after menopause",
    cohort:"This is one of the hardest topics to raise alone, and one the cohort handles directly. Ask Jill how the group makes room for it." },
  nutr:{
    tagline:"You know the rules. Your plate hasn't caught up to midlife yet.",
    explain:"You give yourself decent marks on nutrition, but the protein piece tells a different story. Muscle, bone, and metabolism all lean on protein far more after menopause, and most days aren't hitting the mark. This is one of the fastest gaps to close once you see it.",
    practice:"Add one clear protein source to breakfast tomorrow. Eggs, Greek yogurt, a shake. Anchor the day at the front.",
    episode:"GLP-1s and metabolic health",
    cohort:"The cohort gets specific about eating for this stage, not generic clean eating. Ask Jill what the nutrition track looks like." },
  move:{
    tagline:"Staying active and building strength are two different jobs. You're doing one.",
    explain:"You feel reasonably good about movement, and you probably are moving. But the resistance and bone-loading work that protects you long term is thinner than your self-rating suggests. Walking is wonderful, and on its own it won't hold muscle and bone through your second act.",
    practice:"Pick two days this week for 20 minutes of resistance work. Bands, weights, or bodyweight. Put them on the calendar now.",
    episode:"bone density and calcium",
    cohort:"Strength and bone are a core pillar of the cohort. Ask Jill how she builds the movement piece for women who aren't gym people." },
  stress:{
    tagline:"You're recovering slower than you think, and 4am knows it.",
    explain:"You'd call your stress manageable, but the nights tell on you. Waking before 4am and not getting back down is one of the clearest signals the nervous system is running hot. The feeling of coping can hold steady long after the body stops recovering well.",
    practice:"Tonight, pick one wind-down anchor and do it at the same time. Lights lower, screens down, ten slow breaths. One anchor, repeated.",
    episode:"mindfulness and stress",
    cohort:"Sleep and nervous-system regulation run through the whole cohort. Ask Jill how the group works on the 4am pattern specifically." },
  long:{
    tagline:"The risks that matter most are the ones that stay invisible the longest.",
    explain:"This is the classic blind spot, and the one Jill built her work around. Bone density, cognitive change, and heart risk rarely show up on a standard annual panel, so feeling fine and being screened are not the same thing. You rate yourself as more on top of this than your screening history supports.",
    practice:"Write down the one screening you've been meaning to ask about. Bone density is a common first. Put it on the agenda for your next appointment.",
    episode:"bone density and building a midlife healthcare team",
    cohort:"Getting ahead of the invisible risks is the spine of Jill's whole approach. This is the conversation the consult is built for." },
};

const GRADE_DELTA = {
  A:"Your overall readiness grade is strong, which makes this one gap stand out more, not less. Everything else is holding. This is the piece worth your attention next.",
  B:"Your overall readiness lands at a solid B. You're doing a lot right, and closing this one area is what moves the whole picture forward.",
  C:"Your overall readiness is middling, which usually means a few areas are drifting at once. Start with the blind spot above. It tends to pull the others along with it.",
  D:"Your overall readiness grade is low right now, and that's okay to see plainly. It means there's real room, and the blind spot above is the highest-leverage place to start.",
  F:"Your overall readiness grade is low right now, and that's okay to see plainly. It means there's real room, and the blind spot above is the highest-leverage place to start.",
};

const CAVEAT_SPECIFIC = "You lean on normal checkups to tell you everything's fine, and you're rating yourself near the top across the board. That's the exact pattern that hides bone loss, cognitive change, and heart risk, because a standard annual panel doesn't catch them. Two of Jill's episodes speak straight to this: bone density, and building a midlife healthcare team. We nudged your grade one step for it, on purpose.";
const CAVEAT_SOFT = "Leaning on a normal checkup as the all-clear is common, and it can miss the things that stay invisible in midlife. Worth a deeper look than the standard annual can give you.";

const GRADES = ["A","B","C","D","F"];
const CALENDLY = "https://calendly.com/jillfooswellness/30-minute-zoom-consultations";

// ---- state ----
const card = document.getElementById('card');
const wrap = document.getElementById('wrap');
const ans = {};          // key -> tier   (e.g. "horm_A":1)
let drift = null;        // boolean once answered
const TOTALQ = 13;       // scored questions (12 + drift), used for page numbers

// Each health area is a CHAPTER of the book: its own roman numeral, accent
// colour, line icon and one-line intro. Muted, harmonious tones so the mood
// shifts per chapter without getting loud.
const CHAPTER = {
  horm:{ roman:"One",   accent:"#A65D7E", line:"The symptoms, and how much they're really steering your days.",
    icon:`<path d="M12 3c0 4-4 5-4 9a4 4 0 0 0 8 0c0-4-4-5-4-9z"/>` },
  sex:{ roman:"Two",    accent:"#8E5B86", line:"Intimacy and desire, and what's gone unspoken.",
    icon:`<path d="M12 20s-7-4.4-9.2-8.4A4.3 4.3 0 0 1 12 6a4.3 4.3 0 0 1 9.2 5.6C19 15.6 12 20 12 20z"/>` },
  nutr:{ roman:"Three", accent:"#B27A5B", line:"How you're eating for the body you have now.",
    icon:`<path d="M12 8c0-3 2-5 5-5 0 3-2 5-5 5zm0 0c0-2-2-4-5-4 0 4 2 12 5 13 3-1 5-9 5-13-3 0-5 2-5 4z"/>` },
  move:{ roman:"Four",  accent:"#5F8B6A", line:"Strength and bone, the quiet insurance for later.",
    icon:`<path d="M6.5 9v6M17.5 9v6M4 10.5v3M20 10.5v3M6.5 12h11"/>` },
  stress:{ roman:"Five",accent:"#6B7C99", line:"Your sleep, your nerves, and what 4am knows.",
    icon:`<path d="M20 14.5A7.5 7.5 0 1 1 9.5 4a6 6 0 0 0 10.5 10.5z"/>` },
  long:{ roman:"Six",   accent:"#7A4A6B", line:"The long game: bone, brain, and heart.",
    icon:`<path d="M12 21s-7-4-7-10V5l7-2 7 2v6c0 6-7 10-7 10z"/>` },
};

// Flow = book pages. Each chapter: opener page, then its two question pages
// (A = how you feel, B = the facts). Drift closes it as an epilogue.
function buildFlow(){
  const items = []; let qn = 0;
  DIMS.forEach((d,ci)=>{
    items.push({type:'chapter', dim:d, ci});
    items.push({type:'q', dim:d, part:'A', qn:++qn, ci});
    items.push({type:'q', dim:d, part:'B', qn:++qn, ci});
  });
  items.push({type:'drift', qn:++qn});
  return items;
}
const flow = buildFlow();
let idx = 0;            // index into flow; -1 = intro (cover)
let animating = false;
let gateEmail = '';    // email captured at the results gate (demo: stored, never sent)

// ---- page-flip engine ----
function setAccent(it){
  const acc = (it && it.dim) ? CHAPTER[it.dim.key].accent : 'var(--plum)';
  card.style.setProperty('--accent', acc);
}
// turn(): snapshot the current page as a leaf, paint the new page underneath,
// then flip the leaf away. dir 'fwd' turns forward, 'back' un-turns.
function turn(dir, paint){
  if(animating){ paint(); return; }
  const rect = card.getBoundingClientRect();
  const pr = wrap.getBoundingClientRect();
  const clone = card.cloneNode(true);
  clone.removeAttribute('id');
  clone.style.margin = '0'; clone.style.width = '100%'; clone.style.height = '100%';
  clone.style.transition = 'none';   // don't let the snapshot fire its own transitionend
  paint(); // updates idx + card content (card may resize)
  const leaf = document.createElement('div');
  leaf.className = 'leaf' + (dir==='back' ? ' back' : '');
  leaf.style.top = (rect.top - pr.top) + 'px';
  leaf.style.left = (rect.left - pr.left) + 'px';
  leaf.style.width = rect.width + 'px';
  leaf.style.height = rect.height + 'px';
  const front = document.createElement('div'); front.className = 'leaf-face leaf-front'; front.appendChild(clone);
  const back = document.createElement('div'); back.className = 'leaf-face leaf-back';
  leaf.appendChild(front); leaf.appendChild(back);
  wrap.appendChild(leaf);
  animating = true;
  requestAnimationFrame(()=>requestAnimationFrame(()=>leaf.classList.add('turning')));
  let finished = false;
  const done = ()=>{ if(finished) return; finished = true; if(leaf.parentNode) leaf.remove(); animating = false; };
  // only the leaf's OWN transform transition ends the flip (ignore descendants)
  leaf.addEventListener('transitionend', (e)=>{ if(e.target===leaf && e.propertyName==='transform') done(); });
  setTimeout(done, 820); // safety net
}

function advance(){ turn('fwd', ()=>{ if(idx < flow.length-1){ idx++; paint(); } else { renderGate(); } }); }
function back(){ if(idx<=0){ turn('back', ()=>{ idx=-1; renderIntro(); }); } else { turn('back', ()=>{ idx--; paint(); }); } }

// ---- painters (no animation; turn() wraps these) ----
function paint(){
  const it = flow[idx];
  setAccent(it);
  if(it.type==='chapter') return paintChapter(it);
  if(it.type==='drift')   return paintDrift(it);
  return paintQ(it);
}

function pips(activeCi){
  return `<div class="pips">${DIMS.map((d,i)=>`<span class="pip${i<activeCi?' done':''}${i===activeCi?' on':''}"></span>`).join('')}</div>`;
}

function renderIntro(){
  idx = -1;
  card.style.setProperty('--accent','var(--plum)');
  card.innerHTML = `<div class="screen cover">
    <span class="cover-eyebrow">A Jill Foos Wellness diagnostic</span>
    <h1 class="cover-title">Your Second<br>Act</h1>
    <p class="cover-sub">Six short chapters on how you're really doing after menopause. Turn the pages, answer straight. At the end, the one area you've been quietly underestimating.</p>
    <button class="btn btn-primary" id="start">Open the book &rarr;</button>
    <div class="cover-foot">Six chapters · about two minutes · a private self-check</div>
  </div>`;
  document.getElementById('start').onclick = ()=> advance();
}

function paintChapter(it){
  const ch = CHAPTER[it.dim.key];
  card.innerHTML = `<div class="screen chapter">
    <div class="ch-top">${pips(it.ci)}<span class="ch-page">Chapter ${ch.roman}</span></div>
    <div class="ch-body">
      <span class="ch-ic"><svg viewBox="0 0 24 24">${ch.icon}</svg></span>
      <h2 class="ch-name">${it.dim.full}</h2>
      <p class="ch-line">${ch.line}</p>
    </div>
    <button class="btn btn-primary ch-go" id="chgo">Turn the page &rarr;</button>
    ${idx>0?`<button class="btn btn-ghost ch-back" id="back">&larr; Back</button>`:''}
  </div>`;
  document.getElementById('chgo').onclick = ()=> advance();
  wireBack();
}

function paintQ(it){
  const d = it.dim, item = d[it.part], ch = CHAPTER[d.key];
  const chosen = ans[d.key+'_'+it.part];
  const lens = it.part==='A' ? 'How you feel' : 'The facts';
  card.innerHTML = `<div class="screen leaf-page">
    <div class="pg-top"><span class="pg-tag">Chapter ${ch.roman} · ${d.name}</span><span class="pg-num">${it.qn} / ${TOTALQ}</span></div>
    <div class="lens">${lens}</div>
    <h2 class="pg-q">${item.q}</h2>
    <div class="opts" id="opts">
      ${item.opts.map(o=>`<button class="opt${chosen===o[1]?' sel':''}" data-v="${o[1]}"><span class="mark"></span><span>${o[0]}</span></button>`).join('')}
    </div>
    <button class="btn btn-ghost pg-back" id="back">&larr; Back</button>
  </div>`;
  wireOpts((v)=>{ ans[d.key+'_'+it.part] = parseInt(v,10); advance(); });
  wireBack();
}

function paintDrift(it){
  card.innerHTML = `<div class="screen leaf-page epilogue">
    <div class="pg-top"><span class="pg-tag">A closing note</span><span class="pg-num">${it.qn} / ${TOTALQ}</span></div>
    <div class="lens">Before your result</div>
    <h2 class="pg-q">${DRIFT.q}</h2>
    <div class="opts" id="opts">
      ${DRIFT.opts.map(o=>`<button class="opt" data-v="${o[1]}"><span class="mark"></span><span>${o[0]}</span></button>`).join('')}
    </div>
    <button class="btn btn-ghost pg-back" id="back">&larr; Back</button>
  </div>`;
  wireOpts((v)=>{ drift = (v==='true'); advance(); });
  wireBack();
}

function wireOpts(onPick){
  document.querySelectorAll('.opt').forEach(el=>{
    el.onclick = ()=>{
      if(animating) return;
      document.querySelectorAll('.opt').forEach(o=>o.classList.remove('sel'));
      el.classList.add('sel');
      setTimeout(()=>onPick(el.dataset.v), 240);
    };
  });
}
function wireBack(){ const b = document.getElementById('back'); if(b) b.onclick = ()=>{ if(!animating) back(); }; }

// ---- scoring ----
function compute(){
  // per-dimension status
  const rows = DIMS.map(d=>{
    const a = ans[d.key+'_A'], b = ans[d.key+'_B'];
    let status, gap = 0;
    if(a===b) status='pass';
    else if(a < b){ status='blind'; gap = b - a; }   // self ahead of behavior
    else status='credit';                            // behavior ahead of self
    return { key:d.key, name:d.name, full:d.full, a, b, status, gap };
  });

  // headline: largest self-ahead gap; tie -> lower B tier
  const blinds = rows.filter(r=>r.status==='blind')
    .sort((x,y)=> y.gap - x.gap || x.b - y.b);
  let head, isBlind;
  if(blinds.length){ head = blinds[0]; isBlind = true; }
  else {
    // no blind spot: surface the weakest absolute area as a "watch area"
    head = [...rows].sort((x,y)=> (y.a+y.b) - (x.a+x.b) || y.b - x.b)[0];
    isBlind = false;
  }

  // overall grade from the 12 tier-coded items
  const tiers = [];
  DIMS.forEach(d=>{ tiers.push(ans[d.key+'_A']); tiers.push(ans[d.key+'_B']); });
  const counts = {1:0,2:0,3:0,4:0};
  tiers.forEach(t=>counts[t]++);
  let primary = 1, best = -1;
  for(let t=1;t<=4;t++){ if(counts[t]>best){ best=counts[t]; primary=t; } } // tie -> lower tier (better)
  const coherence = best/12;
  const breadth = DIMS.filter(d=> ans[d.key+'_A']===primary || ans[d.key+'_B']===primary).length/6;

  let gi = primary - 1;                       // 0=A .. 3=D
  if(coherence >= 0.9) gi = Math.max(gi,1);   // monoculture cap at B
  let driftCap = false;
  if(drift && primary===1){ gi = Math.min(gi+1,4); driftCap = true; } // drift + top tier -> one step
  const grade = GRADES[gi];

  const credits = rows.filter(r=>r.status==='credit');
  return { rows, head, isBlind, grade, primary, coherence, breadth, driftCap, credits };
}

// ---- render: result ----
function renderGate(){
  card.style.setProperty('--accent','var(--plum)');
  card.innerHTML = `<div class="screen gate">
    <div class="gate-eyebrow">Your Second Act Diagnostic</div>
    <span class="gate-seal"><svg viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"/></svg></span>
    <h2 class="gate-h">Your result is ready.</h2>
    <p class="gate-sub">We found the one area you've been quietly underestimating. Enter your email and we'll show it to you now, plus send a copy to keep.</p>
    <div class="field"><input type="email" id="gemail" placeholder="you@email.com" autocomplete="email" value="${gateEmail}" /></div>
    <button class="btn btn-primary btn-block" id="gsee">Show my result &rarr;</button>
    <p class="gate-fine">A private self-check. No spam, we never share your answers, and you can unsubscribe anytime.</p>
    <button class="btn btn-ghost gate-back" id="gback">&larr; Back</button>
  </div>`;
  const go = ()=>{
    const em = document.getElementById('gemail');
    if(!em.value || !em.value.includes('@')){ em.style.borderColor='var(--blind)'; em.focus(); return; }
    gateEmail = em.value.trim();
    turn('fwd', renderResult);
  };
  document.getElementById('gsee').onclick = go;
  document.getElementById('gemail').addEventListener('keydown', e=>{ if(e.key==='Enter') go(); });
  document.getElementById('gback').onclick = ()=>{ if(!animating) turn('back', ()=> paint()); };
}

function renderResult(){
  const R = compute();
  const c = CONTENT[R.head.key];
  const intro = R.isBlind ? "The one area you're underestimating" : "Your area to watch";
  const gapLine = R.isBlind
    ? `You feel like you've got this one handled. Your day-to-day habits say it still needs you.`
    : `It's your weakest area right now, and the most honest place to start.`;

  // drift note: a quiet line, only if tripped (no loud box)
  const driftHTML = drift
    ? `<p class="dxnote">${R.driftCap ? CAVEAT_SPECIFIC : CAVEAT_SOFT}</p>`
    : '';

  // The six areas — a calm, scannable list. No chart, no scale.
  const STAT = {
    blind:  { mark:"●", cls:"st-blind", word:"Blind spot" },
    pass:   { mark:"·", cls:"st-align", word:"Aligned" },
    credit: { mark:"✓", cls:"st-ahead", word:"Ahead of it" },
  };
  const areaRows = R.rows.map(r=>{
    const s = STAT[r.status];
    return `<div class="area-row${r.status==='blind'?' em':''}">
      <span class="area-name">${r.name}</span>
      <span class="area-stat ${s.cls}"><span class="area-mark">${s.mark}</span>${s.word}</span>
    </div>`;
  }).join('');

  card.innerHTML = `<div class="screen">
    <div class="dx-lead">Your Second Act Diagnostic</div>
    <div class="dx-sectlabel">${intro}</div>
    <h1 class="dx-claim">${R.head.name}</h1>
    <p class="dx-plain">${gapLine}</p>

    <div class="dx-block">
      <div class="dx-blabel">What this means</div>
      <p>${c.explain}</p>
    </div>
    ${driftHTML}

    <div class="area-h">Your six areas <span class="grade-line">Overall readiness · ${R.grade}</span></div>
    <p class="area-hint">“Blind spot” = you rate it higher than your habits show. “Ahead of it” = you're doing better than you give yourself credit for.</p>
    <div class="area-list">${areaRows}</div>

    <div class="todo">
      <div class="todo-h">One thing to do this week</div>
      <p>${c.practice}</p>
    </div>
    <p class="listen">Listen next · An <a href="https://jillfooswellness.com/afterpause-with-jill-foos-podcast" target="_blank" rel="noopener">Afterpause</a> episode on ${c.episode}. <span class="muted">(Jill adds the exact one.)</span></p>

    <div class="funnel" id="funnel">
      <h3>Willing to talk about this further?</h3>
      <p class="fbody">Jill Foos Wellness supports midlife women navigating menopause and beyond. I'd love to offer you a complimentary consult to talk through your blind spot and what it means for you.</p>
      <div class="field"><input type="text" id="fname" placeholder="First name" autocomplete="given-name" /></div>
      <div class="field"><input type="email" id="femail" placeholder="you@email.com" autocomplete="email" value="${gateEmail}" /></div>
      <div class="checks">
        <label class="check" data-k="consult"><input type="checkbox" /><span class="box"></span><span class="ctxt">Book my complimentary consult<span class="cflag">Recommended</span><span class="csub">A 15-minute Zoom with Jill to talk through your ${R.head.name.toLowerCase()} result.</span></span></label>
        <label class="check" data-k="cohort"><input type="checkbox" /><span class="box"></span><span class="ctxt">Notify me when the next 12-week cohort opens<span class="csub">Small groups, capped at 15 women.</span></span></label>
        <label class="check" data-k="news"><input type="checkbox" /><span class="box"></span><span class="ctxt">Add me to the newsletter<span class="csub">Occasional notes for your second act. No noise.</span></span></label>
      </div>
      <p class="consent">By submitting, you're okay with Jill Foos Wellness following up about your result. No spam, we never share your info, and you can unsubscribe anytime. <em>[NEEDS_VOICE_REVIEW &mdash; drop in the canonical consent block]</em></p>
      <button class="btn btn-primary btn-block" id="fsubmit">Send my result &amp; book &rarr;</button>
    </div>

    <div class="sharebar">
      <span class="shtxt">Screenshot your result to keep it, or&hellip;</span>
      <button id="copyres">Copy my result</button>
    </div>

    <div class="footnote"><a href="#" id="restart">Retake the diagnostic</a></div>
  </div>`;

  wireResult(R);
}

function wireResult(R){
  // checkbox toggles
  document.querySelectorAll('.check').forEach(el=>{
    el.addEventListener('click',(e)=>{
      e.preventDefault();
      const input = el.querySelector('input');
      input.checked = !input.checked;
      el.classList.toggle('on', input.checked);
    });
  });

  // submit -> success (demo: stores nothing)
  document.getElementById('fsubmit').onclick = ()=>{
    const email = document.getElementById('femail');
    if(!email.value || !email.value.includes('@')){ email.style.borderColor='var(--blind)'; email.focus(); return; }
    const checked = {};
    document.querySelectorAll('.check').forEach(el=>{ checked[el.dataset.k] = el.querySelector('input').checked; });
    renderSuccess(R, checked, (document.getElementById('fname').value||'').trim());
  };

  // copy result (offline, clipboard only)
  document.getElementById('copyres').onclick = (e)=>{
    const txt = `My Second Act Diagnostic\n${R.isBlind?'Blind spot':'Watch area'}: ${R.head.name}\nOverall readiness grade: ${R.grade}\nvia Jill Foos Wellness`;
    if(navigator.clipboard){ navigator.clipboard.writeText(txt).then(()=>{ e.target.textContent='Copied ✓'; setTimeout(()=>e.target.textContent='Copy my result',1600); }); }
  };

  document.getElementById('restart').onclick = (e)=>{
    e.preventDefault();
    for(const k in ans) delete ans[k];
    drift=null; idx=0; renderIntro();
  };
}

function renderSuccess(R, checked, name){
  const hi = name ? name+', you' : 'You';
  let body, sub = '';
  if(checked.consult){
    const link = CALENDLY + "?utm_source=second-act-diagnostic&utm_content=blindspot-" + R.head.key;
    body = `${hi}'re one click from Jill's calendar. She'll walk into the call already knowing your blind spot is ${R.head.name.toLowerCase()}.`;
    sub += `<div><span class="tick">✓</span> Consult: pick your time below</div>`;
    if(checked.cohort) sub += `<div><span class="tick">✓</span> You're on the list for the next cohort</div>`;
    if(checked.news) sub += `<div><span class="tick">✓</span> You're subscribed to the newsletter</div>`;
    card.innerHTML = `<div class="screen"><div class="success">
      <div class="sv-check">✓</div>
      <h4>Let's talk it through</h4>
      <p>${body}</p>
      <div class="sublist">${sub}</div>
      <button class="btn btn-primary" onclick="window.open('${link}','_blank')">Pick my consult time &rarr;</button>
    </div>
    <div class="footnote"><a href="#" id="restart2">Retake the diagnostic</a></div></div>`;
  } else if(checked.cohort || checked.news){
    if(checked.cohort) sub += `<div><span class="tick">✓</span> You're on the list for the next 12-week cohort</div>`;
    if(checked.news) sub += `<div><span class="tick">✓</span> You're subscribed to the newsletter</div>`;
    card.innerHTML = `<div class="screen"><div class="success">
      <div class="sv-check">✓</div>
      <h4>You're in</h4>
      <p>${hi}'re all set. When you're ready to talk through your ${R.head.name.toLowerCase()} result one-on-one, Jill's consult is always open.</p>
      <div class="sublist">${sub}</div>
      <button class="btn btn-outline" onclick="window.open('${CALENDLY}','_blank')">Book a consult anytime</button>
    </div>
    <div class="footnote"><a href="#" id="restart2">Retake the diagnostic</a></div></div>`;
  } else {
    card.innerHTML = `<div class="screen"><div class="success">
      <div class="sv-check">✓</div>
      <h4>Result saved</h4>
      <p>${hi}'ve got your blind spot. Whenever you want to talk it through, the door's open.</p>
      <button class="btn btn-outline" onclick="window.open('${CALENDLY}','_blank')">Book a consult with Jill</button>
    </div>
    <div class="footnote"><a href="#" id="restart2">Retake the diagnostic</a></div></div>`;
  }
  const r2 = document.getElementById('restart2');
  if(r2) r2.onclick = (e)=>{ e.preventDefault(); for(const k in ans) delete ans[k]; drift=null; idx=0; renderIntro(); };
}

renderIntro();
