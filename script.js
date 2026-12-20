let subjects=JSON.parse(localStorage.getItem('era-study-subjects')||'[]'),plan=JSON.parse(localStorage.getItem('era-study-plan')||'[]');
const $=id=>document.getElementById(id),esc=s=>s.replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
function save(){localStorage.setItem('era-study-subjects',JSON.stringify(subjects));localStorage.setItem('era-study-plan',JSON.stringify(plan));}
function render(){ $('subjects').innerHTML=subjects.map((s,i)=>'<div class="item"><div class="grow"><b>'+esc(s.name)+'</b> <span class="muted">· '+s.mins+' min · '+['','Low','Normal','High'][s.prio]+' priority</span></div><button class="ghost" data-del="'+i+'">Remove</button></div>').join('')||'<p class="muted" style="margin:10px 0">No subjects yet.</p>';
 document.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{subjects.splice(+b.dataset.del,1);save();render();});
 const total=plan.reduce((a,s)=>a+s.mins,0),done=plan.filter(s=>s.done).reduce((a,s)=>a+s.mins,0);
 $('totalMins').textContent=total;$('sessions').textContent=plan.length;
 const pct=total?Math.round(done/total*100):0;$('pct').textContent=pct+'%';$('barFill').style.width=pct+'%';
 $('plan').innerHTML=plan.map((s,i)=>'<div class="item"><button class="ghost" data-tick="'+i+'" aria-label="Toggle session">'+(s.done?'✓':'○')+'</button><div class="grow '+(s.done?'done':'')+'"><b>Session '+(i+1)+': '+esc(s.name)+'</b> <span class="muted">· '+s.mins+' min'+(i<plan.length-1?' · then 5 min break':'')+'</span></div></div>').join('');
 document.querySelectorAll('[data-tick]').forEach(b=>b.onclick=()=>{plan[+b.dataset.tick].done=!plan[+b.dataset.tick].done;save();render();
  if(plan.length&&plan.every(s=>s.done))$('msg').textContent='★ Plan complete. Every sprint done — rest well.';});}
$('addBtn').onclick=()=>{const name=$('subject').value.trim(),mins=Math.max(10,Math.min(600,+$('mins').value||60));
 if(!name){$('msg').textContent='Write a subject name first.';return;}
 subjects.push({name,mins,prio:+$('prio').value});$('subject').value='';save();render();};
$('buildBtn').onclick=()=>{if(!subjects.length){$('msg').textContent='Add at least one subject first.';return;}
 const queues=subjects.slice().sort((a,b)=>b.prio-a.prio).map(s=>({name:s.name,left:s.mins}));
 plan=[];let guard=0;
 while(queues.some(q=>q.left>0)&&guard++<500){for(const q of queues){if(q.left>0){const m=Math.min(25,q.left);plan.push({name:q.name,mins:m,done:false});q.left-=m;}}}
 save();render();$('msg').textContent='Plan ready: '+plan.length+' sessions, '+plan.reduce((a,s)=>a+s.mins,0)+' minutes of focus.';};
$('clearBtn').onclick=()=>{subjects=[];plan=[];save();render();$('msg').textContent='Cleared. Add subjects to start again.';};
render();
