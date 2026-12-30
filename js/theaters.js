// Theatre cards, listing and details
function theaterCard(t) {
  return `<article class="card"><div class="hall" style="--c:${t.color}"></div><div class="body">
  <h3>${t.name}</h3><p class="mute">${t.address}, ${t.city}</p>
  <p>${t.movies.map(id => movieById(id).title).join(', ')}</p><p class="mute">Shows: ${TIMES.join(', ')}</p>
  <a class="btn" href="theater-details.html?id=${t.id}">Book tickets</a></div></article>`;
}
function listPage() {
  const city = store.get('city', 'All');
  const list = THEATERS.filter(t => city === 'All' || t.city === city);
  render(`<h1>Theatres</h1><div class="grid">${list.map(theaterCard).join('')}</div>`);
}
function theaterPage() {
  const t = theaterById(param('id'));
  if (!t) return listPage();
  render(`<div class="hall" style="--c:${t.color}"></div><h1>${t.name}</h1>
  <p>${t.address}, ${t.city}</p><p class="mute">${t.facilities}</p><h2>Now showing</h2>
  <div class="grid">${t.movies.map(id => { const m = movieById(id); const url = `movie-details.html?id=${id}&theater=${t.id}`;
    return `<article class="card"><a href="${url}">${poster(m)}</a><div class="body">${info(m)}<p>${m.desc}</p>
    <div class="row">${TIMES.map(x => `<a class="btn" href="${url}&time=${x}">${x}</a>`).join('')}</div></div></article>`; }).join('')}</div>`);
}
