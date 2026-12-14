const starterMatches=[
 {id:1,sport:"Football",a:"Manchester City",b:"Arsenal",time:"Today • 7:30 PM"},
 {id:2,sport:"Cricket",a:"Bangladesh",b:"Sri Lanka",time:"Tomorrow • 2:00 PM"},
 {id:3,sport:"Tennis",a:"Player A",b:"Player B",time:"Tomorrow • 5:00 PM"},
 {id:4,sport:"Football",a:"Real Zaragoza",b:"Barcelona",time:"Tomorrow • 8:00 PM"}
];
let matches=JSON.parse(localStorage.getItem("sportx_matches")||"null")||[];
starterMatches.forEach(s=>{if(!matches.some(m=>m.id===s.id))matches.push(s)});
let picks=JSON.parse(localStorage.getItem("sportx_picks")||"[]");
let points=Number(localStorage.getItem("sportx_points")||1000);
let activeFilter="All";
const $=id=>document.getElementById(id);
function save(){localStorage.setItem("sportx_matches",JSON.stringify(matches));localStorage.setItem("sportx_picks",JSON.stringify(picks));localStorage.setItem("sportx_points",String(points))}
function render(){
 $("points").textContent=points.toLocaleString();
 const shown=matches.filter(m=>activeFilter==="All"||m.sport===activeFilter);
 $("match-list").innerHTML=shown.map(m=>`<article class="match-card"><div class="match-top"><span>${m.sport.toUpperCase()}</span><span>DEMO FIXTURE</span></div><div class="match-names">${escapeHtml(m.a)}<br>vs<br>${escapeHtml(m.b)}</div><div class="match-time">${escapeHtml(m.time)}</div><div class="pick-row"><button class="pick" data-id="${m.id}" data-choice="A">${escapeHtml(m.a)}</button><button class="pick" data-id="${m.id}" data-choice="B">${escapeHtml(m.b)}</button></div></article>`).join("")||'<p class="muted">No matches in this category.</p>';
 $("prediction-list").innerHTML=picks.length?picks.slice().reverse().map(p=>`<div class="history-item"><span>${escapeHtml(p.a)} vs ${escapeHtml(p.b)} · Pick: ${escapeHtml(p.choice)}</span><b>Saved</b></div>`).join(""):"No predictions yet. Choose a demo match above.";
 $("total-matches").textContent=matches.length;$("total-picks").textContent=picks.length;
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
document.addEventListener("click",e=>{
 if(e.target.matches(".filter")){document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active"));e.target.classList.add("active");activeFilter=e.target.dataset.filter;render()}
 if(e.target.matches(".pick")){const m=matches.find(x=>x.id===Number(e.target.dataset.id));if(!m)return;const choice=e.target.dataset.choice==="A"?m.a:m.b;picks.push({a:m.a,b:m.b,choice});save();render();alert("Demo prediction saved. No points were wagered.")}
});
$("match-form").addEventListener("submit",e=>{e.preventDefault();const a=$("team-a").value.trim(),b=$("team-b").value.trim();if(!a||!b||a===b)return alert("Enter two different teams or players.");matches.push({id:Date.now(),sport:$("sport").value,a,b,time:$("match-time").value.trim()});save();e.target.reset();render()});
render();
