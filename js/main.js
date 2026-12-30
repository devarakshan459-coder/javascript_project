// Header, login/signup, home, search and page routing
function header() {
  const user = store.get('user'), city = store.get('city', 'All');
  $('header').innerHTML = `<a class="logo" href="index.html">CineSeat</a><a href="index.html">Home</a><a href="theaters.html">Theatres</a><a href="confirmation.html">My bookings</a>
  <select id="city">${['All','Coimbatore','Chennai'].map(c => `<option ${c===city?'selected':''}>${c}</option>`).join('')}</select>
  ${user ? `<span>Hi, ${esc(user.name)}</span><button class="btn" id="out">Log out</button>` : '<button class="btn" id="in">Log in</button><button class="btn" id="up">Sign up</button>'}`;
  $('#city').onchange = e => { store.set('city', e.target.value); location.reload(); };
  if (user) $('#out').onclick = () => { localStorage.removeItem('user'); location.reload(); };
  else { $('#in').onclick = () => openAuth('Log in'); $('#up').onclick = () => openAuth('Sign up'); }
}
// Simulation only: passwords are checked for length and never stored
function openAuth(mode) {
  const box = $('#auth'), signup = mode === 'Sign up';
  box.innerHTML = `<form><h2>${mode}</h2>${signup?'<input name="name" required placeholder="Name">':''}<input name="email" type="email" required placeholder="Email">
  <input type="password" required minlength="6" placeholder="Demo password"><p id="err"></p><button class="btn">${mode}</button> <button type="button" class="btn" id="close">Close</button></form>`;
  box.showModal();
  $('#close').onclick = () => box.close();
  box.querySelector('form').onsubmit = e => {
    e.preventDefault();
    const f = e.target, email = f.email.value.toLowerCase(), users = store.get('users', {});
    if (signup) { users[email] = f.elements.name.value.trim() || 'Guest'; store.set('users', users); }
    else if (!users[email]) return $('#err').textContent = 'No account for this email. Close this and sign up.';
    store.set('user', {email, name:users[email]});
    location.reload();
  };
}
function homePage() {
  render(`<h1>Book your next movie night</h1><input id="q" placeholder="Search movies or theatres" style="width:100%"><div id="results"></div>`);
  const draw = () => {
    const q = $('#q').value.toLowerCase(), city = store.get('city', 'All');
    const halls = THEATERS.filter(t => city === 'All' || t.city === city);
    const films = MOVIES.filter(m => `${m.title} ${m.genre} ${m.lang}`.toLowerCase().includes(q));
    const cards = list => `<div class="grid">${list.map(m => `<a class="card" href="movie-details.html?id=${m.id}">${poster(m)}<div class="body">${info(m)}</div></a>`).join('') || '<p>No matches.</p>'}</div>`;
    $('#results').innerHTML = `<h2>Popular movies</h2>${cards(films.filter(m => !m.upcoming && halls.some(t => t.movies.includes(m.id))))}
    <h2>Featured theatres</h2><div class="grid">${halls.filter(t => `${t.name} ${t.address}`.toLowerCase().includes(q)).map(theaterCard).join('') || '<p>No matches.</p>'}</div>
    <h2>Upcoming movies</h2>${cards(films.filter(m => m.upcoming))}`;
  };
  $('#q').oninput = draw; draw();
}
header();
({home:homePage, list:listPage, theater:theaterPage, movie:moviePage, seats:seatsPage, summary:summaryPage, payment:paymentPage, ticket:ticketPage})[document.body.dataset.page]();
