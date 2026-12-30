// Posters, movie details, date and time selection
const poster = m => `<div class="poster" style="--c:${m.color}">${m.title}</div>`;
const info = m => `<h3>${m.title}</h3><p class="mute">${m.genre}, ${m.lang}. Rating: ${m.rating}</p>`;
const iso = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
function moviePage() {
  const m = movieById(param('id'));
  if (!m) return homePage();
  if (m.upcoming) return render(`<h1>${m.title}</h1><p>Releases on ${m.date}. Booking is not open yet.</p>`);
  const halls = THEATERS.filter(t => t.movies.includes(m.id));
  let theater = halls.some(t => t.id === param('theater')) ? param('theater') : halls[0].id;
  let date = iso(new Date()), time = param('time');
  const dates = [0,1,2,3,4].map(n => { const d = new Date(); d.setDate(d.getDate()+n); return d; });
  function draw() {
    const now = new Date().toTimeString().slice(0,5);
    const times = TIMES.filter(t => date !== iso(new Date()) || t > now);
    if (!times.includes(time)) time = null;
    render(`<div class="split">${poster(m)}<div><h1>${m.title}</h1>${info(m)}
    <p>${m.min} minutes. Released ${m.date}</p><p>${m.desc}</p><p class="mute">Cast: ${m.cast}</p>
    <select id="hall">${halls.map(t => `<option value="${t.id}" ${t.id===theater?'selected':''}>${t.name}, ${t.city}</option>`).join('')}</select>
    <div class="row">${dates.map(d => `<button class="btn ${iso(d)===date?'on':''}" data-date="${iso(d)}">${d.toDateString().slice(0,10)}</button>`).join('')}</div>
    <div class="row">${times.map(t => `<button class="btn ${t===time?'on':''}" data-time="${t}">${t}</button>`).join('') || 'No shows left today. Pick another date.'}</div>
    <button class="btn" id="book" ${time?'':'disabled'}>Book tickets</button></div></div>`);
    $('#hall').onchange = e => { theater = e.target.value; };
    document.querySelectorAll('[data-date]').forEach(b => b.onclick = () => { date = b.dataset.date; draw(); });
    document.querySelectorAll('[data-time]').forEach(b => b.onclick = () => { time = b.dataset.time; draw(); });
    $('#book').onclick = () => { store.set('draft', {movie:m.id, theater, date, time, seats:[]}); location.href = 'seat-selection.html'; };
  }
  draw();
}
