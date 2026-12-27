/* Places near the hotel. Drive times are approximate, from the hotel on Hill Road (Google Maps). */
const C='https://commons.wikimedia.org/wiki/';
const PLACES=[
 {n:'Sree Kurumba Bhagavathy Temple', c:'faith', t:'Temple', d:'4 min', fb:'fb-temple', img:'Shree_Kurumba_Bhagavathy_Temple,_Kodungallur.JPG', cr:'Aruna, CC BY-SA 3.0',
  p:'The town\'s heart: the ancient shrine of the Goddess (Bhadrakali), set among banyan and peepal trees. Home of the Bharani festival.'},
 {n:'Cheraman Juma Masjid', c:'faith', t:'Mosque', d:'9 min', fb:'fb-temple', img:'Cheraman_Juma_Masjid.jpg', cr:'Shahinmusthafa / Commons',
  p:'Revered as India\'s oldest mosque, traditionally dated to 629 CE, built in Kerala temple style. Has a small museum.'},
 {n:'Thiruvanchikulam Mahadeva Temple', c:'faith', t:'Temple', d:'9 min', fb:'fb-temple', img:'0092122_Thiruvanchikulam_Mahadeva_temple,_Chera_dynasty,_Kodungallur_Kerala_061.jpg', cr:'Ms Sarah Welch / Commons',
  p:'Chera-era Shiva temple known for its 16th–17th century murals, protected as national heritage.'},
 {n:'Keezhthali Siva Temple', c:'history', t:'Chera ruins', d:'~10 min', fb:'fb-fort', img:'0092122_Kilatali_Siva_temple,_Chera_dynasty_Mahodayapuram,_Kodungallur_Kerala_003.jpg', cr:'Ms Sarah Welch / Commons',
  p:'One of the oldest surviving temple sites of Mahodayapuram, the Chera capital. Atmospheric ruins of a 9th-century shrine.'},
 {n:'Marthoma Pontifical Shrine, Azhikode', c:'faith', t:'Church', d:'~15 min', fb:'fb-water', img:'', cr:'',
  p:'Pilgrim centre about 6 km from town, linked to the tradition of St Thomas the Apostle arriving on this coast.'},
 {n:'Kottappuram Fort & Waterfront', c:'history', t:'Fort · 1523', d:'14 min', fb:'fb-fort', img:'Kottapuram_walkway_01.jpg', cr:'Wikimedia Commons',
  p:'Remains of the Portuguese Fort Cranganore by the backwaters, with a riverside walkway, amphitheatre and boat jetty.'},
 {n:'Pallippuram Fort', c:'history', t:'Fort · 1503', d:'20 min', fb:'fb-fort', img:'Pallippuram-fort-02.jpg', cr:'Anoop M S / Commons',
  p:'A hexagonal Portuguese fort, considered the oldest existing European fort in India.'},
 {n:'Paliam Palace & Nalukettu', c:'history', t:'Palace museum', d:'21 min', fb:'fb-palace', img:'', cr:'',
  p:'Home of the Paliath Achans, prime ministers to the Kings of Cochin. Now museums of Kerala history and lifestyle.'},
 {n:'Pattanam excavation site', c:'history', t:'Muziris dig', d:'~10 min', fb:'fb-fort', img:'', cr:'',
  p:'Where archaeologists uncovered amphorae, beads and coins from Muziris\' Roman-era trade.'},
 {n:'Munakkal Beach', c:'coast', t:'Beach', d:'21 min', fb:'fb-beach', img:'', cr:'',
  p:'A lively local beach at Azhikode with a walkway, food stalls and a playground. Good for sunsets.'},
 {n:'Cherai Beach', c:'coast', t:'Beach', d:'29 min', fb:'fb-beach', img:'Cherai_Beach_scenery_06.jpg', cr:'Wikimedia Commons',
  p:'A long golden beach on Vypin Island, popular for evening walks, swimming and the odd dolphin sighting.'},
 {n:'Koodalmanikyam Temple, Irinjalakuda', c:'faith', t:'Temple', d:'32 min', fb:'fb-temple', img:'', cr:'',
  p:'A rare temple dedicated to Bharata, with fine carvings, temple ponds and a grand annual festival.'}
];
function drawPlaces(f){ $('#placeGrid').innerHTML=PLACES.filter(x=>f==='all'||x.c===f).map(x=>`<article class="place">
  <div class="art ${x.fb}" ${x.img?`style="background-image:url('${C}Special:FilePath/${encodeURIComponent(x.img)}?width=800'),var(--fb)"`:''}>
   <span class="tag">${x.t}</span><span class="dist">🚗 ${x.d}</span>${x.img?`<a class="cr" target="_blank" rel="noopener" href="${C}File:${encodeURIComponent(x.img)}">📷 ${x.cr}</a>`:''}</div>
  <div class="bd"><h3>${x.n}</h3><p>${x.p}</p><a class="map-l" target="_blank" rel="noopener" href="https://www.google.com/maps/search/${encodeURIComponent(x.n+' Kodungallur')}">Directions →</a></div></article>`).join(''); }
drawPlaces('all');
document.querySelectorAll('.chip').forEach(c=>c.onclick=()=>{ document.querySelectorAll('.chip').forEach(x=>x.classList.toggle('on',x===c)); drawPlaces(c.dataset.f); });
