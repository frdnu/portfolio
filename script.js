const fields = ['Overview','Problem','Users','Objectives and scope','Technologies','Approach','Features','Evidence','Challenges','Testing','Results and limitations','Lessons and next steps'];
const projects = [
 {id:'maritime', image:'assets/maritime.png', title:'Maritime Crisis Command System', cat:['React','AI'], status:'Hackathon prototype', thumb:'Captain ⇄ Server ⇄ Command\nLive map', repo:'https://github.com/frdnu/Coderush-2026-project',
  text:['Real-time tracking of 15 simulated cargo ships in the Strait of Hormuz.','A crisis needs one live picture shared by command and captains.','Fleet command and ship captains.','Track ships, restrict zones and handle distress reports. Simulated data only.','React, Vite, Leaflet, Node.js, Express, Socket.io, Turf.js, Groq.','A server simulation at 1 Hz sends updates to both roles.','A* routing, geofence alerts, proximity warnings, weather effects and replay.','Source code and README. ','The main design challenge was keeping command and captain views in step, handled with one server-side simulation over Socket.io.','No automated tests yet.','Working prototype; ships are simulated, not real vessels.','Next: add tests, login and persistent history.']},
 {id:'inbox', image:'assets/inbox.png', title:'Inbox Copilot', cat:['Python','AI'], status:'Hackathon team project', thumb:'Emails → Extract → Score → Rank', repo:'https://github.com/frdnu/SOFTEC-AI-HACKATHON-2026',
  text:['Ranks opportunity emails against a student profile.','Students miss scholarships and internships buried in email.','University students.','Extract details and rank pasted emails; no inbox connection.','Python, Streamlit, Groq API.','Separate parsing, AI extraction and ranking modules.','Match scores, urgency, deadlines and next steps.','Repository includes a demo video.','Merge conflicts between the AI engine and backend had to be resolved. My commits cover the interface, parsing, ranking and connecting the AI engine.','Repository includes a test script with sample data.','Relies on pasted text and an external AI service.','Next: validate AI output and connect to email safely.']},
 {id:'gotap', title:'Go’Tap website', cat:['React','Business'], status:'Former business', image:'assets/gotap.png', repo:'https://github.com/frdnu/gotapkw',
  text:['Arabic website for my former local-business service in Kuwait.','Local businesses needed clearer Google profiles and an easy way to ask for reviews.','Small business owners in Kuwait.','Explain services and start enquiries on WhatsApp.','Next.js, React, TypeScript, CSS. Built with AI coding tools (Claude and Codex).','A single page from problem to service, packages and questions.','Service overview, NFC card section, packages and WhatsApp links.','<a href="https://www.gotap.online" target="_blank" rel="noopener">Website</a> and source code.','Explaining a technical service simply to local business owners.','No formal testing recorded.','The business no longer operates; no usage results are claimed.','Next: add an English version and a closed-business notice.']}
];
const $ = s => document.querySelector(s);
const pic = p => p.image ? `<img class="thumb" src="${p.image}" alt="${p.title} preview">` : `<div class="thumb">${p.thumb}</div>`;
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
const openCase = () => { const el = location.hash && document.getElementById(location.hash.slice(1)); if (el?.tagName === 'DETAILS') { el.open = true; el.scrollIntoView(); } };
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
  const msg = !v ? 'This field is required.' : id === 'email' && !/^\S+@\S+\.\S+$/.test(v) ? 'Enter a valid email address.' : '';
  $(`#${id}-e`).textContent = msg; el.setAttribute('aria-invalid', !!msg); if (msg) ok = false;
 }
 $('#status').textContent = ok ? 'Opening your email app. Nothing is sent until you press send there.' : 'Fix the fields marked above.';
 if (ok) location.href = `mailto:fardeenusman391@gmail.com?subject=${encodeURIComponent($('#subject').value)}&body=${encodeURIComponent($('#message').value + '\n\n' + $('#name').value + ', ' + $('#email').value)}`;
};
