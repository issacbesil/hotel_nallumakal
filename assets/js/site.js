/* ===== Hotel settings: edit prices, rooms and contact here ===== */
const CONFIG = {
  hotel: 'Hotel Nalummakal',
  currency: '₹',
  phone: '+914802805555',             // front desk, digits only with country code
  phoneDisplay: '+91 480 280 5555',
  whatsapp: '',                        // add a mobile WhatsApp number (digits only, e.g. 9198xxxxxxx) to switch on WhatsApp buttons
  email: '',                           // add the hotel email
  advancePct: 25,                      // % advance to confirm a booking
  paymentLink: '',                     // paste Razorpay Payment Page / Link URL to switch on online payment
  rooms: [
    { id:'standard', name:'Standard AC Room', ph:'ph-std', bed:'Queen bed', size:'For 2', includes:2, max:3, base:1800, perExtra:500,
      feats:['Air-conditioned','TV','Hot water','Wi-Fi'], text:'Comfortable, clean and quiet. Ideal for pilgrims and short business stays.' },
    { id:'deluxe',   name:'Deluxe AC Room',   ph:'ph-dlx', bed:'King bed',  size:'For 2', includes:2, max:3, base:2400, perExtra:500,
      feats:['Air-conditioned','Larger room','Work desk','Wi-Fi'], text:'More space to unwind after a day at the temple or exploring Muziris.' },
    { id:'family',   name:'Family Room',      ph:'ph-fam', bed:'2 double beds', size:'For 4', includes:4, max:5, base:3500, perExtra:400,
      feats:['Air-conditioned','Sleeps 4–5','Sofa seating','Wi-Fi'], text:'Room for the whole family on festival visits and weekend trips.' }
  ],
  addons: [
    { id:'breakfast', name:'Kerala breakfast (per guest, per night)', price:200, per:'guestNight' },
    { id:'pickup',    name:'Cochin airport pickup (one way)',          price:1800, per:'once' },
    { id:'tour',      name:'Temple & Muziris heritage day tour (cab)',  price:2500, per:'once' },
    { id:'early',     name:'Early check-in (subject to availability)',  price:600, per:'room' }
  ],
  booked: []   // sold-out dates (YYYY-MM-DD). Connect to the hotel's channel manager later.
};
/* ================================================================ */
const $ = s => document.querySelector(s);
const fmt = n => CONFIG.currency + Math.round(n).toLocaleString('en-IN');
const iso = d => d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const today = new Date(); today.setHours(0,0,0,0);
(function(){ const add=n=>{const d=new Date(today); d.setDate(d.getDate()+n); return iso(d);}; [9,10,23,24].forEach(n=>CONFIG.booked.push(add(n))); })();
function roomById(id){ return CONFIG.rooms.find(r=>r.id===id); }

// nav + footer year
window.addEventListener('scroll',()=>$('#nav').classList.toggle('scrolled',scrollY>40));
$('#menuBtn').onclick=()=>$('#links').classList.toggle('open');
document.querySelectorAll('#links a').forEach(a=>a.onclick=()=>$('#links').classList.remove('open'));
$('#yr').textContent=today.getFullYear();
// glowing lamp sparks in hero
(function(){ const l=$('#lamps'); if(!l) return; for(let i=0;i<26;i++){ const s=document.createElement('i');
  s.style.left=Math.random()*100+'%'; s.style.top=(30+Math.random()*65)+'%'; s.style.animationDelay=(-Math.random()*5)+'s'; s.style.animationDuration=(4+Math.random()*4)+'s'; l.appendChild(s);} })();
