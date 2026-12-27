// quick availability form -> booking page
(function(){
  const f=$('#quickForm'); if(!f) return;
  const qIn=$('#qIn'), qOut=$('#qOut'), qRoom=$('#qRoom'), qRooms=$('#qRooms'), qG=$('#qGuests');
  qRoom.innerHTML=CONFIG.rooms.map(r=>`<option value="${r.id}">${r.name}</option>`).join('');
  const fillG=()=>{ const max=roomById(qRoom.value).max*(+qRooms.value||1), cur=+qG.value||2; qG.innerHTML=''; for(let i=1;i<=max;i++) qG.insertAdjacentHTML('beforeend',`<option${i===Math.min(cur,max)?' selected':''}>${i}</option>`); };
  qRooms.innerHTML=[1,2,3,4,5].map(n=>`<option>${n}</option>`).join('');
  fillG(); qRoom.onchange=fillG; qRooms.onchange=fillG;
  qIn.min=iso(today); qOut.min=iso(today);
  qIn.onchange=()=>{ const d=new Date(qIn.value+'T00:00'); d.setDate(d.getDate()+1); qOut.min=iso(d); if(!qOut.value||qOut.value<=qIn.value) qOut.value=iso(d); };
  f.onsubmit=e=>{ e.preventDefault();
    const p=new URLSearchParams({room:qRoom.value, rooms:qRooms.value, guests:qG.value}); if(qIn.value&&qOut.value){ p.set('in',qIn.value); p.set('out',qOut.value); }
    location.href='book.html?'+p.toString(); };
})();
// room teaser prices
(function(){ const el=$('#roomTeaser'); if(!el) return;
  el.innerHTML=CONFIG.rooms.map(r=>`<article class="room"><div class="ph ${r.ph}"><span>${r.size}</span><span class="soon">Hotel photo coming</span></div>
  <div class="room-b"><h3>${r.name}</h3><div class="meta"><span>🛏 ${r.bed}</span><span>👥 Up to ${r.max}</span></div>
  <div class="feat-list">${r.feats.map(x=>`<span>${x}</span>`).join('')}</div>
  <div class="price"><div><small>from</small> <b>${fmt(r.base)}</b> <small>/ night</small></div><a class="link" href="book.html?room=${r.id}#book">Book →</a></div></div></article>`).join('');
})();
