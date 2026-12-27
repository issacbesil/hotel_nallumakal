let state={ inD:null, outD:null, room:CONFIG.rooms[0].id, rooms:1, guests:2, addons:new Set(), view:new Date(today.getFullYear(),today.getMonth(),1) };
(function(){ const q=new URLSearchParams(location.search);
  if(q.get('room')&&roomById(q.get('room'))) state.room=q.get('room');
  if(q.get('rooms')) state.rooms=Math.min(5,Math.max(1,+q.get('rooms')||1));
  if(q.get('guests')) state.guests=Math.max(1,+q.get('guests')||2);
  const a=q.get('in'), b=q.get('out');
  if(a&&b&&/^\d{4}-\d{2}-\d{2}$/.test(a)&&/^\d{4}-\d{2}-\d{2}$/.test(b)){ const di=new Date(a+'T00:00'), dd=new Date(b+'T00:00');
    if(di>=today&&dd>di){ state.inD=di; state.outD=dd; state.view=new Date(di.getFullYear(),di.getMonth(),1); } }
})();
$('#roomCards').innerHTML=CONFIG.rooms.map(r=>`<article class="room"><div class="ph ${r.ph}"><span>${r.size}</span><span class="soon">Hotel photo coming</span></div>
  <div class="room-b"><h3>${r.name}</h3><div class="meta"><span>🛏 ${r.bed}</span><span>👥 ${r.includes} included · up to ${r.max}</span></div>
  <p style="margin:0;color:var(--muted)">${r.text}</p><div class="feat-list">${r.feats.map(x=>`<span>${x}</span>`).join('')}</div>
  <div class="price"><div><b>${fmt(r.base)}</b> <small>/ night</small></div><button class="link" data-room="${r.id}">Select →</button></div></div></article>`).join('');
document.querySelectorAll('[data-room]').forEach(b=>b.onclick=()=>{ state.room=b.dataset.room; sync(); render(); $('#book').scrollIntoView({behavior:'smooth'}); });
$('#bRoom').innerHTML=CONFIG.rooms.map(r=>`<option value="${r.id}">${r.name}</option>`).join('');
$('#bRooms').innerHTML=[1,2,3,4,5].map(n=>`<option>${n}</option>`).join('');
function sync(){ $('#bRoom').value=state.room; $('#bRooms').value=state.rooms; const max=roomById(state.room).max*state.rooms; const g=$('#bGuests'); g.innerHTML='';
  for(let i=1;i<=max;i++) g.insertAdjacentHTML('beforeend',`<option>${i}</option>`); if(state.guests>max) state.guests=max; g.value=state.guests; }
sync();
$('#bRoom').onchange=e=>{state.room=e.target.value; sync(); render();};
$('#bRooms').onchange=e=>{state.rooms=+e.target.value; sync(); render();};
$('#bGuests').onchange=e=>{state.guests=+e.target.value; render();};
$('#addons').innerHTML=CONFIG.addons.map(a=>`<label class="addon"><span><input type="checkbox" value="${a.id}">${a.name}</span><b>${fmt(a.price)}</b></label>`).join('');
$('#addons').addEventListener('change',e=>{ e.target.checked?state.addons.add(e.target.value):state.addons.delete(e.target.value); render(); });
const isBooked=d=>CONFIG.booked.includes(iso(d));
function rangeHasBooked(a,b){ const d=new Date(a); while(d<b){ if(isBooked(d)) return true; d.setDate(d.getDate()+1);} return false; }
$('#prevM').onclick=()=>{ const p=new Date(state.view); p.setMonth(p.getMonth()-1); if(p>=new Date(today.getFullYear(),today.getMonth(),1)){state.view=p; drawCal();} };
$('#nextM').onclick=()=>{ state.view.setMonth(state.view.getMonth()+1); drawCal(); };
function drawCal(){ const v=state.view,y=v.getFullYear(),m=v.getMonth(); $('#calTitle').textContent=v.toLocaleString('en',{month:'long',year:'numeric'});
  let h=['S','M','T','W','T','F','S'].map(x=>`<div class="dow">${x}</div>`).join(''); const first=new Date(y,m,1).getDay(), days=new Date(y,m+1,0).getDate();
  for(let i=0;i<first;i++) h+='<div class="day empty"></div>';
  for(let d=1;d<=days;d++){ const dt=new Date(y,m,d); let c='day'; if(dt<today) c+=' past'; else if(isBooked(dt)) c+=' booked';
    if(state.inD&&+dt===+state.inD) c+=' sel'; if(state.outD&&+dt===+state.outD) c+=' sel'; if(state.inD&&state.outD&&dt>state.inD&&dt<state.outD) c+=' range';
    h+=`<button type="button" class="${c}" data-d="${iso(dt)}" ${c.includes('past')||c.includes('booked')?'disabled':''} aria-label="${dt.toDateString()}">${d}</button>`; }
  $('#cal').innerHTML=h; }
$('#cal').addEventListener('click',e=>{ const b=e.target.closest('[data-d]'); if(!b||b.disabled) return; const d=new Date(b.dataset.d+'T00:00');
  if(!state.inD||state.outD||d<=state.inD){ state.inD=d; state.outD=null; } else state.outD=d; render(); });
function calc(){ const r=roomById(state.room); if(!state.inD||!state.outD) return null; const n=Math.round((state.outD-state.inD)/864e5);
  const rows=[[`${r.name}: ${fmt(r.base)} × ${state.rooms} room${state.rooms>1?'s':''} × ${n} night${n>1?'s':''}`, r.base*state.rooms*n]];
  const extra=Math.max(0,state.guests-r.includes*state.rooms); if(extra) rows.push([`Extra guests (${extra} × ${fmt(r.perExtra)} × ${n})`, extra*r.perExtra*n]);
  CONFIG.addons.forEach(a=>{ if(!state.addons.has(a.id)) return; const q=a.per==='guestNight'?state.guests*n:a.per==='room'?state.rooms:1;
    rows.push([a.name.replace(/ \(.*\)/,'')+(q>1?` × ${q}`:''), a.price*q]); });
  return {n, rows, total:rows.reduce((t,x)=>t+x[1],0)}; }
const adv=t=>Math.round(t*CONFIG.advancePct/100);
function render(){ drawCal(); $('#err').textContent=''; const o={weekday:'short',day:'numeric',month:'short'};
  if(!state.inD){ $('#sumDates').textContent='Choose your check-in date on the calendar.'; $('#sumRows').innerHTML=''; return; }
  if(!state.outD){ $('#sumDates').textContent='Check-in '+state.inD.toLocaleDateString('en',o)+'. Now pick check-out.'; $('#sumRows').innerHTML=''; return; }
  if(rangeHasBooked(state.inD,state.outD)){ $('#sumRows').innerHTML=''; $('#sumDates').textContent=''; $('#err').textContent='Some of those nights are sold out. Please choose other dates or call us.'; return; }
  const c=calc(); $('#sumDates').textContent=`${state.inD.toLocaleDateString('en',o)} → ${state.outD.toLocaleDateString('en',o)} · ${c.n} night${c.n>1?'s':''} · ${state.guests} guest${state.guests>1?'s':''}`;
  $('#sumRows').innerHTML=c.rows.map(x=>`<div class="sum-row"><span>${x[0]}</span><span>${fmt(x[1])}</span></div>`).join('')+
   `<div class="sum-row total"><span>Total*</span><span>${fmt(c.total)}</span></div><div class="sum-row adv"><span>Advance to pay now (${CONFIG.advancePct}%)</span><span>${fmt(adv(c.total))}</span></div><div class="sum-row"><span>Balance at check-in</span><span>${fmt(c.total-adv(c.total))}</span></div>`; }
render();
$('#advPct').textContent=CONFIG.advancePct;
$('#confirmBtn').onclick=()=>{ const name=$('#bName').value.trim(), phone=$('#bPhone').value.trim(), email=$('#bEmail').value.trim(); const c=calc();
  if(!c||rangeHasBooked(state.inD,state.outD)){ $('#err').textContent='Please select available check-in and check-out dates.'; return; }
  if(!name||!phone){ $('#err').textContent='Please add your name and phone number.'; $('#bName').focus(); return; }
  if(email&&!/^\S+@\S+\.\S+$/.test(email)){ $('#err').textContent='Please check your email address.'; return; }
  const ref='HN-'+Math.random().toString(36).slice(2,7).toUpperCase(), r=roomById(state.room), o={day:'numeric',month:'short',year:'numeric'};
  $('#mRef').textContent=ref;
  $('#mSummary').innerHTML=`<div class="sum-row"><span>Room</span><span>${state.rooms} × ${r.name}</span></div><div class="sum-row"><span>Dates</span><span>${state.inD.toLocaleDateString('en',o)} – ${state.outD.toLocaleDateString('en',o)}</span></div><div class="sum-row"><span>Guests</span><span>${state.guests}</span></div><div class="sum-row total"><span>Total*</span><span>${fmt(c.total)}</span></div>`;
  $('#mAdv').textContent=fmt(adv(c.total)); $('#mDemo').style.display='none';
  const msg=`${CONFIG.hotel} booking request ${ref}\nName: ${name}\nPhone: ${phone}\nRoom: ${state.rooms} x ${r.name}\nDates: ${iso(state.inD)} to ${iso(state.outD)} (${c.n} nights)\nGuests: ${state.guests}\nTotal: ${fmt(c.total)} | Advance ${fmt(adv(c.total))}\nNotes: ${$('#bNote').value.trim()||'-'}`;
  const conf=$('#mConfirm');
  if(CONFIG.whatsapp){ conf.href='https://wa.me/'+CONFIG.whatsapp+'?text='+encodeURIComponent(msg); conf.textContent='Confirm on WhatsApp'; conf.className='btn btn-wa'; }
  else { conf.href='tel:'+CONFIG.phone; conf.textContent='Call to confirm · '+CONFIG.phoneDisplay; conf.className='btn btn-teal'; }
  $('#mPay').href=CONFIG.paymentLink||'#'; $('#mPay').onclick=e=>{ if(!CONFIG.paymentLink){ e.preventDefault(); $('#mDemo').style.display='block'; } };
  $('#modal').classList.add('open'); };
$('#mClose').onclick=()=>$('#modal').classList.remove('open');
$('#modal').onclick=e=>{ if(e.target.id==='modal') $('#modal').classList.remove('open'); };
document.addEventListener('keydown',e=>{ if(e.key==='Escape') $('#modal').classList.remove('open'); });
if(location.search.includes('in=')||location.hash==='#book') setTimeout(()=>$('#book').scrollIntoView({behavior:'smooth'}),300);
