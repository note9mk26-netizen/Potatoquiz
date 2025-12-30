// Potato Quiz Pro — vanilla JS, no framework.
const quizQuestions = [
  { question: "Someone is telling you a story that started 3 minutes ago.\nWhat are you actually doing right now?",
    options: [
      { label: "A", text: "Listening like a functioning human" },
      { label: "B", text: "Mentally replaying a meal you ate in 2017" },
      { label: "C", text: "Nodding like a dashboard bobblehead" },
      { label: "D", text: "Waiting for a pause so you can hijack the conversation" },
    ],
  },
  { question: "Someone says: “Did you hear what I just said?”",
    options: [
      { label: "A", text: "Yes, I can repeat it" },
      { label: "B", text: "I heard sound effects, not words" },
      { label: "C", text: "I say “yeah” and pray" },
      { label: "D", text: "I blame ‘lag’ like I’m a Wi‑Fi router" },
    ],
  },
  { question: "How fast do you reply to messages?",
    options: [
      { label: "A", text: "Quickly. I’m not a menace." },
      { label: "B", text: "Eventually… like a government department" },
      { label: "C", text: "Days later with “sorry I just saw this” (lie)" },
      { label: "D", text: "I don’t reply. I just react with a thumbs up and vanish" },
    ],
  },
  { question: "You open TikTok/Instagram for “2 minutes”. What happens?",
    options: [
      { label: "A", text: "I close it in 2 minutes" },
      { label: "B", text: "I lose 15 minutes" },
      { label: "C", text: "I lose an hour and my will to live" },
      { label: "D", text: "I enter a trance and wake up in 2026" },
    ],
  },
  { question: "You walk into a room and forget why you went there.",
    options: [
      { label: "A", text: "I remember immediately" },
      { label: "B", text: "I stand there buffering" },
      { label: "C", text: "I leave and remember outside the room like an idiot" },
      { label: "D", text: "I open the fridge because that’s my entire personality" },
    ],
  },
  { question: "Someone explains something important to you.",
    options: [
      { label: "A", text: "I listen and ask good questions" },
      { label: "B", text: "My brain leaves my body mid‑sentence" },
      { label: "C", text: "I interrupt with a story about me (for no reason)" },
      { label: "D", text: "I say “true” to everything, including tragedies" },
    ],
  },
  { question: "How often do you lose your phone?",
    options: [
      { label: "A", text: "Never. I have pockets and intelligence" },
      { label: "B", text: "Sometimes, but I recover fast" },
      { label: "C", text: "Daily. It’s basically hide and seek" },
      { label: "D", text: "I’m holding it while looking for it" },
    ],
  },
  { question: "You’re watching a movie with someone.",
    options: [
      { label: "A", text: "I watch the movie" },
      { label: "B", text: "I scroll my phone ‘while listening’ (lie)" },
      { label: "C", text: "I ask “who’s that?” every 5 minutes" },
      { label: "D", text: "I talk through the whole thing and ruin it" },
    ],
  },
  { question: "Your cooking ability is:",
    options: [
      { label: "A", text: "I can cook properly" },
      { label: "B", text: "I can microwave with confidence" },
      { label: "C", text: "I burn water. Don’t question it." },
      { label: "D", text: "I eat cereal for dinner and call it ‘balanced’" },
    ],
  },
  { question: "Someone says your name loudly.",
    options: [
      { label: "A", text: "I respond instantly like I’m alive" },
      { label: "B", text: "I assume it was someone else" },
      { label: "C", text: "I look around like a confused pigeon" },
      { label: "D", text: "I respond 10 seconds later like delayed Bluetooth audio" },
    ],
  },
  { question: "Your brain during a conversation is mostly:",
    options: [
      { label: "A", text: "Present and engaged" },
      { label: "B", text: "Thinking about food" },
      { label: "C", text: "Replaying arguments from 4 years ago" },
      { label: "D", text: "A Windows update screen" },
    ],
  },
  { question: "How organised is your room?",
    options: [
      { label: "A", text: "Clean. Everything has a place" },
      { label: "B", text: "Messy but I know where things are" },
      { label: "C", text: "There’s a path. That’s enough." },
      { label: "D", text: "What floor? I haven’t seen it since the last election." },
    ],
  },
  { question: "You sit down for “5 minutes”.",
    options: [
      { label: "A", text: "It’s actually 5 minutes" },
      { label: "B", text: "It becomes 20 minutes" },
      { label: "C", text: "An hour disappears" },
      { label: "D", text: "It’s night time now and I’ve achieved nothing" },
    ],
  },
  { question: "You’re asked a simple question.",
    options: [
      { label: "A", text: "I answer it" },
      { label: "B", text: "I think for 10 seconds like it’s physics" },
      { label: "C", text: "I say “huh?” as a defence mechanism" },
      { label: "D", text: "I ask them to repeat it twice then still answer wrong" },
    ],
  },
  { question: "Have you ever walked into something that wasn’t moving?",
    options: [
      { label: "A", text: "No, I have awareness" },
      { label: "B", text: "Once. Humbling." },
      { label: "C", text: "Yes, constantly. The world attacks me." },
      { label: "D", text: "Yes, and I blamed the object for existing" },
    ],
  },
  { question: "Your alarm goes off.",
    options: [
      { label: "A", text: "I get up like an adult" },
      { label: "B", text: "One snooze. That’s it." },
      { label: "C", text: "I snooze 7 times and negotiate with reality" },
      { label: "D", text: "I turn it off and wake up in a different timeline" },
    ],
  },
  { question: "When plans get cancelled, you feel:",
    options: [
      { label: "A", text: "Disappointed" },
      { label: "B", text: "A little relieved" },
      { label: "C", text: "Joyful like you won a prize" },
      { label: "D", text: "I was never going anyway, I just pretended" },
    ],
  },
  { question: "Your cardio level is:",
    options: [
      { label: "A", text: "Good. I can run without dying" },
      { label: "B", text: "Okay… if nobody watches" },
      { label: "C", text: "Stairs are my natural predator" },
      { label: "D", text: "I get tired reading this question" },
    ],
  },
  { question: "You start cleaning… then:",
    options: [
      { label: "A", text: "I finish it" },
      { label: "B", text: "I stop halfway for a ‘break’ (never return)" },
      { label: "C", text: "I find a random item and get distracted" },
      { label: "D", text: "I forget I was cleaning and start another life mission" },
    ],
  },
  { question: "Someone finishes talking and waits for your reply.",
    options: [
      { label: "A", text: "I reply on-topic" },
      { label: "B", text: "I say “what?” even though I heard them" },
      { label: "C", text: "I reply with something random and commit to it" },
      { label: "D", text: "I laugh because I assume everything is a joke" },
    ],
  },
  { question: "Your weekly screen time is:",
    options: [
      { label: "A", text: "Reasonable. I touch grass sometimes" },
      { label: "B", text: "High… but I’m ‘busy’" },
      { label: "C", text: "Concerning. Someone should intervene" },
      { label: "D", text: "I have fused with my phone. We are one." },
    ],
  },
  { question: "You leave the house.",
    options: [
      { label: "A", text: "Wallet, keys, phone: done" },
      { label: "B", text: "Forgot one thing but recovered" },
      { label: "C", text: "Had to come back twice" },
      { label: "D", text: "Went back in 5 times like it’s a side quest" },
    ],
  },
  { question: "You tell a story. It usually has:",
    options: [
      { label: "A", text: "A clear point and an ending" },
      { label: "B", text: "A point… eventually" },
      { label: "C", text: "15 side quests and a new character every minute" },
      { label: "D", text: "No point. Just vibes and suffering." },
    ],
  },
  { question: "When you say “I’ll do it tomorrow”, you mean:",
    options: [
      { label: "A", text: "Tomorrow" },
      { label: "B", text: "In a few days" },
      { label: "C", text: "Next week" },
      { label: "D", text: "Never. I just wanted you to stop asking." },
    ],
  },
  { question: "Final question: are you currently sitting down?",
    options: [
      { label: "A", text: "No, I’m standing and thriving" },
      { label: "B", text: "Yes, but I can get up whenever" },
      { label: "C", text: "Yes, and I’ve been here for a while" },
      { label: "D", text: "I am basically furniture at this point" },
    ],
  },
];

function getResultLevel(score,total){
  if (score <= 4) return { title:"Baby Potato", emoji:"🌱", color:"#16a34a",
    desc:"Annoying. You’re functional. You listen, you respond, and you probably fold laundry. Who are you?",
    traits:["Listens sometimes","Has a calendar","Responds to texts","Owns at least one water bottle"] };
  if (score <= 9) return { title:"Half‑Baked Potato", emoji:"🥔", color:"#ca8a04",
    desc:"You’re starting to slip. A few more bad decisions and you’ll be permanently horizontal.",
    traits:["Says “I’m on my way” while still at home","One snooze turns into a trial","Plans feel optional","Phone is glued to hand"] };
  if (score <= 14) return { title:"Roasted Potato", emoji:"🔥", color:"#ea580c",
    desc:"You’re a real potato now. You nod in conversations and hope nobody asks follow‑up questions.",
    traits:["Professional nodder","Lives in ‘later’","Has 37 tabs open","Energy levels: theoretical"] };
  if (score <= 19) return { title:"Mashed Potato", emoji:"💥", color:"#dc2626",
    desc:"Full‑time potato. Your brain is mostly decorative and your main hobby is ‘tomorrow’.",
    traits:["Avoids sunlight","Gets tired reading","Calls nap ‘self care’","Stares into fridge for ideas"] };
  return { title:"Full Potato Mode", emoji:"🖤", color:"#111827",
    desc:`You are the potato final boss. Score ${score}/${total}. Supreme leader Deeeeeeeeeeeeeeeeeen would be proud… and slightly concerned.`,
    traits:["Couch has your body imprint","Replies with “haha” to everything","Time is a suggestion","Main skill: existing"] };
}

const $ = (id)=>document.getElementById(id);
const viewHome=$("viewHome"), viewQuiz=$("viewQuiz"), viewResults=$("viewResults");
const startForm=$("startForm"), nameInput=$("nameInput");
const quizKicker=$("quizKicker"), quizCounter=$("quizCounter"), progressBar=$("progressBar");
const questionText=$("questionText"), optionsEl=$("options");
const prevBtn=$("prevBtn"), nextBtn=$("nextBtn"), nextBtnLabel=$("nextBtnLabel");
const resultsTitle=$("resultsTitle"), resultPill=$("resultPill"), resultEmoji=$("resultEmoji");
const resultLevel=$("resultLevel"), scoreLine=$("scoreLine"), resultDesc=$("resultDesc");
const traitsList=$("traitsList"), leaderboardEl=$("leaderboard");
const copyBtn=$("copyBtn"), shareBtn=$("shareBtn"), restartChip=$("restartChip"), brandHome=$("brandHome");
const toggleTheme=$("toggleTheme"), toggleSound=$("toggleSound"), sfxClick=$("sfxClick");
$("year").textContent = new Date().getFullYear();

let soundEnabled=true, userName="", current=0;
const answers=new Array(quizQuestions.length).fill("");

const THEME_KEY="potato_theme", SOUND_KEY="potato_sound", LEADER_KEY="potato_leaderboard";

function setTheme(dark){
  document.body.classList.toggle("dark", dark);
  toggleTheme.setAttribute("aria-pressed", String(dark));
  toggleTheme.querySelector(".chip-emoji").textContent = dark ? "☀️" : "🌙";
  toggleTheme.querySelector(".chip-text").textContent = dark ? "Light" : "Dark";
  localStorage.setItem(THEME_KEY, dark ? "dark" : "light");
}
function setSound(on){
  soundEnabled=on;
  toggleSound.setAttribute("aria-pressed", String(on));
  toggleSound.querySelector(".chip-emoji").textContent = on ? "🔊" : "🔇";
  toggleSound.querySelector(".chip-text").textContent = on ? "Sound" : "Muted";
  localStorage.setItem(SOUND_KEY, on ? "on" : "off");
}
function clickSfx(){
  if(!soundEnabled) return;
  try{ sfxClick.currentTime=0; sfxClick.play(); }catch(_){}
}
(function initPrefs(){
  setTheme(localStorage.getItem(THEME_KEY)==="dark");
  setSound(localStorage.getItem(SOUND_KEY)!=="off");
})();
toggleTheme.addEventListener("click", ()=>{ clickSfx(); setTheme(!document.body.classList.contains("dark")); });
toggleSound.addEventListener("click", ()=>{ clickSfx(); setSound(!soundEnabled); });

function showView(which){
  [viewHome, viewQuiz, viewResults].forEach(v=>v.classList.remove("is-active"));
  which.classList.add("is-active");
  window.scrollTo({top:0, behavior:"smooth"});
}
brandHome.addEventListener("click",(e)=>{ e.preventDefault(); clickSfx(); resetToHome(); });

function resetToHome(){
  userName=""; current=0; for(let i=0;i<answers.length;i++) answers[i]="";
  nameInput.value="";
  showView(viewHome);
}

function renderQuestion(){
  const q=quizQuestions[current], total=quizQuestions.length;
  quizKicker.textContent = `Alright ${userName}… let’s see how cooked you are 🥔`;
  quizCounter.textContent = `Question ${current+1} of ${total}`;
  const pct=Math.round(((current+1)/total)*100);
  progressBar.style.width = pct + "%";
  const prog=document.querySelector(".progress");
  if (prog) prog.setAttribute("aria-valuenow", String(pct));
  questionText.textContent = q.question;

  optionsEl.innerHTML="";
  q.options.forEach(opt=>{
    const btn=document.createElement("button");
    btn.type="button";
    btn.className="opt" + (answers[current]===opt.label ? " is-active":"");
    btn.innerHTML = `<div class="badge">${opt.label}</div><div class="text">${opt.text}</div>`;
    btn.addEventListener("click", ()=>{ clickSfx(); answers[current]=opt.label; renderQuestion(); });
    optionsEl.appendChild(btn);
  });

  prevBtn.disabled = current===0;
  nextBtn.disabled = !answers[current];
  nextBtnLabel.textContent = (current===total-1) ? "Finish" : "Next";
}

function calcScore(){ return answers.filter(a=>a && a!=="A").length; }

function loadLeaderboard(){
  try{ const raw=localStorage.getItem(LEADER_KEY); const data=raw?JSON.parse(raw):[]; return Array.isArray(data)?data:[]; }
  catch(_){ return []; }
}
function saveLeaderboard(data){ localStorage.setItem(LEADER_KEY, JSON.stringify(data)); }
function renderLeaderboard(rows){
  leaderboardEl.innerHTML="";
  if(!rows.length){ leaderboardEl.innerHTML = `<div class="muted small">No victims yet. Be the first.</div>`; return; }
  rows.forEach((r,i)=>{
    const div=document.createElement("div");
    div.className="leader-row";
    div.innerHTML = `<div class="name">#${i+1} ${escapeHtml(r.name)} <span class="muted small">(${escapeHtml(r.levelTitle)})</span></div><div class="score">${r.score}/25</div>`;
    leaderboardEl.appendChild(div);
  });
}
function updateLeaderboard(name, score, levelTitle){
  const data=loadLeaderboard();
  data.push({name, score, levelTitle, ts:Date.now()});
  data.sort((a,b)=> (b.score-a.score) || (b.ts-a.ts));
  const top=data.slice(0,8);
  saveLeaderboard(top);
  renderLeaderboard(top);
}
function renderTraits(traits){
  traitsList.innerHTML="";
  traits.forEach(t=>{ const li=document.createElement("li"); li.textContent=t; traitsList.appendChild(li); });
}
function showResults(){
  const total=quizQuestions.length;
  const score=calcScore();
  const res=getResultLevel(score,total);

  resultsTitle.textContent = `Results for ${userName} 🎉`;
  resultEmoji.textContent = res.emoji;
  resultLevel.textContent = res.title;
  scoreLine.textContent = `Potato Score: ${score} / ${total}`;
  resultDesc.textContent = res.desc;

  resultPill.style.borderColor = res.color;
  resultLevel.style.color = res.color;

  renderTraits(res.traits);
  updateLeaderboard(userName, score, res.title);
  showView(viewResults);
}
function buildShareText(){
  const total=quizQuestions.length;
  const score=calcScore();
  const res=getResultLevel(score,total);
  const url=window.location.href;
  return { text:`I took the "Are You a Potato" quiz and got ${res.title}! Potato Score: ${score}/${total} 🥔\n${url}`,
           short:`I got ${res.title} on "Are You a Potato" 🥔 (${score}/${total})`,
           url, title:"Are You a Potato 🥔" };
}
copyBtn.addEventListener("click", async ()=>{
  clickSfx();
  const s=buildShareText();
  try{ await navigator.clipboard.writeText(s.text); copyBtn.textContent="Copied ✅"; setTimeout(()=>copyBtn.textContent="Copy result",1200); }
  catch(_){ prompt("Copy this:", s.text); }
});
shareBtn.addEventListener("click", async ()=>{
  clickSfx();
  const s=buildShareText();
  try{ if (navigator.share){ await navigator.share({title:s.title, text:s.short, url:s.url}); return; } }catch(_){}
  const shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(s.short)}&url=${encodeURIComponent(s.url)}`;
  window.open(shareUrl,"_blank","width=600,height=500");
});
restartChip.addEventListener("click", ()=>{ clickSfx(); resetToHome(); });
prevBtn.addEventListener("click", ()=>{ clickSfx(); if(current>0){ current--; renderQuestion(); } });
nextBtn.addEventListener("click", ()=>{
  clickSfx();
  const total=quizQuestions.length;
  if(!answers[current]) return;
  if(current<total-1){ current++; renderQuestion(); } else { showResults(); }
});
startForm.addEventListener("submit",(e)=>{
  e.preventDefault();
  const name=(nameInput.value||"").trim();
  if(!name) return;
  clickSfx();
  userName=name; current=0; for(let i=0;i<answers.length;i++) answers[i]="";
  showView(viewQuiz);
  renderQuestion();
});

renderLeaderboard(loadLeaderboard());

function escapeHtml(s){
  return String(s).replace(/[&<>"']/g, (m)=>({ "&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;" }[m]));
}
