const STOP = new Set("the a an and or of to in is are was were be been being for on with as by at from this that it its into while most small amount happens releases produces stores converts".split(" "));
let lastPlan = "";

function sentences(text){
  return text.replace(/\s+/g," ").match(/[^.!?。！？]+[.!?。！？]?/g)?.map(s=>s.trim()).filter(s=>s.length>12) || [];
}
function keywords(text){
  const freq = new Map();
  const words = text.toLowerCase().match(/[a-z][a-z\-]{2,}|[\u4e00-\u9fff]{2,4}/g) || [];
  for(const w of words){ if(!STOP.has(w)) freq.set(w,(freq.get(w)||0)+1); }
  return [...freq.entries()].sort((a,b)=>b[1]-a[1]).slice(0,10).map(([w])=>w);
}
function titleCase(s){ return s.replace(/\b\w/g,c=>c.toUpperCase()); }
function buildPlan(){
  const subject = document.getElementById("subject").value.trim() || "Study topic";
  const notes = document.getElementById("notes").value.trim();
  const minutes = Math.max(10, Number(document.getElementById("minutes").value)||60);
  const examVal = document.getElementById("examDate").value;
  const today = new Date(); today.setHours(0,0,0,0);
  let days = 7;
  if(examVal){ const exam = new Date(examVal+"T00:00:00"); days = Math.max(1, Math.round((exam-today)/86400000)); }
  days = Math.min(days, 21);
  const sents = sentences(notes);
  const keys = keywords(notes);
  const focus = Math.max(10, Math.round(minutes*0.6));
  const review = Math.max(5, Math.round(minutes*0.25));
  const quiz = Math.max(5, minutes-focus-review);
  document.getElementById("summary").textContent =
    `${subject}: ${days} day(s) planned, ${minutes} min/day (${focus} learn + ${review} review + ${quiz} self-test). ${keys.length} key concepts detected from ${sents.length} sentences.`;
  document.getElementById("concepts").innerHTML = keys.map(k=>`<span class="chip">${titleCase(k)}</span>`).join("") || "No concepts yet — add more notes.";
  const phases = ["Learn new material","Worked examples","Active recall","Mixed practice","Weak-spot repair","Timed rehearsal","Light review"];
  let sched = "", md = `# ${subject} — FocusForge AI plan\n\n${days} days, ${minutes} min/day\n\n## Schedule\n`;
  for(let i=0;i<days;i++){
    const d = new Date(today.getTime()+i*86400000);
    const label = d.toLocaleDateString(undefined,{month:"short",day:"numeric"});
    const phase = i===days-1 ? "Light review" : phases[Math.min(i, phases.length-2)];
    const concept = keys.length ? titleCase(keys[i % keys.length]) : "Core notes";
    const focusLine = `${focus} min ${phase.toLowerCase()} on ${concept}; ${review} min flashcards; ${quiz} min self-test.`;
    sched += `<div class="day"><b>Day ${i+1} · ${label}</b> — ${focusLine}</div>`;
    md += `- Day ${i+1} (${label}): ${focusLine}\n`;
  }
  document.getElementById("schedule").innerHTML = sched;
  let cards = "", cardMd = "\n## Flashcards\n";
  sents.slice(0,8).forEach((s,i)=>{
    const key = keys.find(k=>s.toLowerCase().includes(k)) || keys[i % Math.max(keys.length,1)] || "";
    const cloze = key ? s.replace(new RegExp(key,"i"), "_____") : s;
    cards += `<div class="flash"><div><b>Q${i+1}.</b> ${cloze}</div><div class="a">Answer: ${titleCase(key)}</div></div>`;
    cardMd += `- Q: ${cloze} | A: ${titleCase(key)}\n`;
  });
  document.getElementById("flashcards").innerHTML = cards || "Add at least one full sentence to generate flashcards.";
  let qs = "", qMd = "\n## Practice questions\n";
  keys.slice(0,6).forEach((k,i)=>{
    const q = i%2===0 ? `Explain ${titleCase(k)} in your own words, then give one example.` : `How does ${titleCase(k)} connect to the rest of ${subject}? What would change if it were missing?`;
    qs += `<div class="q"><b>${i+1}.</b> ${q}</div>`;
    qMd += `${i+1}. ${q}\n`;
  });
  document.getElementById("questions").innerHTML = qs || "Add more notes to generate questions.";
  lastPlan = md + cardMd + qMd + "\nGenerated locally by FocusForge AI. Verify facts against your course materials.\n";
}
function exportPlan(){
  if(!lastPlan) buildPlan();
  const blob = new Blob([lastPlan], {type:"text/markdown"});
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "focusforge-study-plan.md";
  a.click();
  URL.revokeObjectURL(a.href);
}
document.getElementById("build").addEventListener("click", buildPlan);
document.getElementById("exportBtn").addEventListener("click", exportPlan);
const d = new Date(Date.now()+7*86400000);
document.getElementById("examDate").value = d.toISOString().slice(0,10);
buildPlan();
