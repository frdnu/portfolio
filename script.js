const fields = ['Overview','Problem','Users','Objectives and scope','Technologies','Approach','Features','Evidence','Challenges','Testing','Results and limitations','Lessons and next steps'];
const projects = [
 {id:'maritime', image:'assets/maritime.png', title:'Maritime Crisis Command System', cat:['React','AI'], status:'Hackathon prototype', thumb:'Captain ⇄ Server ⇄ Command\nLive map', repo:'https://github.com/frdnu/Coderush-2026-project',
  text:['Real-time tracking of 15 simulated cargo ships in the Strait of Hormuz.','A crisis needs one live picture shared by command and captains.','Fleet command and ship captains.','Track ships, restrict zones and handle distress reports. Simulated data only.','React, Vite, Leaflet, Node.js, Express, Socket.io, Turf.js, Groq.','A server simulation at 1 Hz sends updates to both roles.','A* routing, geofence alerts, proximity warnings, weather effects and replay.','Source code and README. ','The main design challenge was keeping command and captain views in step, handled with one server-side simulation over Socket.io.','Source review confirmed a 1,000 ms timer and ship_update broadcasts in server/simulator/tick.js. Multi-client behaviour still needs a runtime test.','Working prototype; ships are simulated, not real vessels.','A shared server clock keeps timing out of the UI. Next I would test reconnects and persist history.']},
 {id:'inbox', image:'assets/inbox.png', title:'Inbox Copilot', cat:['Python','AI'], status:'Hackathon team project', thumb:'Emails → Extract → Score → Rank', repo:'https://github.com/frdnu/SOFTEC-AI-HACKATHON-2026',
  text:['Ranks opportunity emails against a student profile.','Students miss scholarships and internships buried in email.','University students.','Extract details and rank pasted emails; no inbox connection.','Python, Streamlit, Groq API.','Separate parsing, AI extraction and ranking modules.','Match scores, urgency, deadlines and next steps.','Repository includes a demo video.','Ranking requires consistent fields from varied emails. The team separated parsing and ranking into different modules.','Repository includes a test script with sample data.','Relies on pasted text and an external AI service.','Separate modules make ranking easier to check. Next: validate AI output and connect to email safely.']},
 {id:'gotap', title:'Go’Tap website', cat:['React','Business'], status:'Former business', image:'assets/gotap.png', repo:'https://github.com/frdnu/gotapkw',
  text:['Arabic and English website for my former local-business service in Kuwait.','Local businesses needed clearer Google profiles and an easy way to ask for reviews.','Small business owners in Kuwait.','Explain services and start enquiries on WhatsApp.','Next.js, React, TypeScript, CSS. Built with AI coding tools (Claude and Codex).','A single page from problem to service, packages and questions.','Service overview, NFC card section, packages and WhatsApp links.','Screenshot and source in app/page.tsx.','Switching languages requires changing reading direction. The language toggle updates lang and dir together.','Source review confirms RTL and LTR switching. Phone behaviour remains unverified.','The business no longer operates; no usage results are claimed.','Localisation affects layout as well as copy. Next I would check both directions on phones and add a closure notice.']}
];
const $ = s => document.querySelector(s);
const pic = p => p.image ? `<img class="thumb" loading="lazy" src="${p.image}" alt="${p.title} preview">` : `<div class="thumb">${p.thumb}</div>`;
$('#gallery').innerHTML = projects.map(p => `<div class="project" data-cat="${p.cat}">${pic(p)}<div><h3>${p.title}</h3><p>${p.text[0]}<br>${p.text[4]}<br>Status: ${p.status}</p><a href="#${p.id}">Read case study</a> &nbsp; <a href="${p.repo}" target="_blank" rel="noopener">Source code</a></div></div>`).join('');
$('#cases').innerHTML = projects.map(p => `<details id="${p.id}"><summary>${p.title}</summary><dl>${fields.map((f,i) => `<dt>${f}</dt><dd>${p.text[i]}${f === 'Evidence' && p.image ? pic(p) : ''}</dd>`).join('')}<dt>Source</dt><dd><a href="${p.repo}">${p.repo}</a></dd></dl></details>`).join('');
for (const c of ['All','React','Python','AI','Business']) {
 const b = document.createElement('button'); b.textContent = c; b.setAttribute('aria-pressed', c === 'All');
 b.onclick = () => {
  let shown = 0;
  document.querySelectorAll('.project').forEach(el => { el.hidden = c !== 'All' && !el.dataset.cat.split(',').includes(c); if (!el.hidden) shown++; });
  $('#empty').hidden = shown > 0; $('#empty').textContent = 'No projects in this category. Choose All.';
  document.querySelectorAll('#filters button').forEach(x => x.setAttribute('aria-pressed', x === b));
 };
 $('#filters').append(b);
}
const openCase = () => { const el = location.hash && document.getElementById(location.hash.slice(1)); if (el?.tagName === 'DETAILS') { el.open = true; el.querySelector('summary').focus(); el.scrollIntoView(); } };
addEventListener('hashchange', openCase); openCase();
const menu = $('#menu'), nav = $('#nav');
const setMenu = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
menu.onclick = () => setMenu(!nav.classList.contains('open')); nav.onclick = () => setMenu(false);
addEventListener('scroll', () => {
 $('#top').hidden = scrollY < 600;
 let current = '';
 document.querySelectorAll('section').forEach(s => { if (s.getBoundingClientRect().top < 150) current = s.id; });
 nav.querySelectorAll('a').forEach(a => { const on = a.hash === '#' + current; a.classList.toggle('on', on); on ? a.setAttribute('aria-current','true') : a.removeAttribute('aria-current'); });
});
$('form').onsubmit = e => {
 e.preventDefault(); let ok = true;
 for (const id of ['name','email','subject','message']) {
  const el = $('#'+id), v = el.value.trim();
  const msg = !v ? 'This field is required.' : id === 'email' && (!el.validity.valid || !/^\S+@\S+\.\S+$/.test(v)) ? 'Enter a valid email address.' : '';
  $(`#${id}-e`).textContent = msg; el.setAttribute('aria-invalid', !!msg); if (msg && ok) { ok = false; el.focus(); }
 }
 $('#status').textContent = ok ? 'Opening your email app. Nothing is sent until you press send there.' : 'Fix the fields marked above.';
 if (ok) location.href = `mailto:fardeenusman391@gmail.com?subject=${encodeURIComponent($('#subject').value)}&body=${encodeURIComponent($('#message').value + '\n\n' + $('#name').value + ', ' + $('#email').value)}`;
};

// Return keyboard focus when dismissing the compact navigation.
document.addEventListener('keydown', event => {
 if (event.key === 'Escape' && nav.classList.contains('open')) {
  setMenu(false);
  menu.focus();
 }
});
nav.addEventListener('focusout', event => {
 if (!nav.contains(event.relatedTarget) && event.relatedTarget !== menu) setMenu(false);
});

// Draw in a 450-unit square at double resolution. No vessel data is fetched.
const ctx = $('canvas').getContext('2d');
ctx.scale(2,2);
const tau = Math.PI*2;
function drawRadar(t) {
 ctx.clearRect(0,0,450,450);
 ctx.save();
 ctx.translate(225,225);
 ctx.strokeStyle='#32616c';
 ctx.fillStyle='#091f29';
 for(const r of [190,145,96,48]){
  ctx.beginPath(); ctx.arc(0,0,r,0,tau);
  if(r===190) ctx.fill();
  ctx.stroke();
 }
 for(let i=0;i<120;i++){
  ctx.rotate(tau/120);
  ctx.beginPath(); ctx.moveTo(0,190); ctx.lineTo(0,i%30===0?0:i%5===0?179:186); ctx.stroke();
 }
 ctx.fillStyle='#99c4c9'; ctx.font='bold 13px monospace'; ctx.textAlign='center';
 for(const [label,x,y] of [['N',0,-201],['S',0,210],['W',-206,5],['E',206,5]]) ctx.fillText(label,x,y);
 ctx.rotate(t/1200);
 const beam=ctx.createConicGradient(0,0,0);
 beam.addColorStop(0,'#62e2ce00'); beam.addColorStop(1,'#62e2ce55');
 ctx.fillStyle=beam;
 ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,189,0,1.08);ctx.fill();
 ctx.rotate(1.08);ctx.fillStyle='#81eada';ctx.fillRect(0,0,190,1.5);
 ctx.rotate(-1.08-t/1200);
 for(let lane=0;lane<3;lane++){
  ctx.save();ctx.rotate([-0.42,0.68,-1.15][lane]);ctx.translate(0,[-65,52,22][lane]);
  ctx.setLineDash([4,6]);ctx.strokeStyle='#64909a';
  ctx.beginPath();ctx.moveTo(-158,0);ctx.lineTo(158,0);ctx.stroke();
  for(let i=0;i<5;i++){
   const x=(i*63+lane*31+t*(lane+1)/180)%315-157;
   ctx.fillStyle=lane===0?'#ff894a':'#a7ebe1';
   ctx.beginPath();ctx.moveTo(x+7,0);ctx.lineTo(x-5,-4);ctx.lineTo(x-3,0);ctx.lineTo(x-5,4);ctx.fill();
  }
  ctx.restore();
 }
 ctx.restore();
}
let elapsed=0, last=0, frame;
function animate(now){
 if(last) elapsed+=now-last;
 last=now;
 drawRadar(elapsed);
 frame=requestAnimationFrame(animate);
}
function runRadar(play){
 cancelAnimationFrame(frame);
 last=0;
 $('#pause').textContent=play?'Pause':'Play';
 if(play) frame=requestAnimationFrame(animate);
}
drawRadar(0);
runRadar(!matchMedia('(prefers-reduced-motion: reduce)').matches);
$('#pause').onclick=()=>runRadar($('#pause').textContent==='Play');
