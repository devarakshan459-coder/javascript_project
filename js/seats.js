// Seat map, availability and price calculation
const SEAT_ROWS = {A:['Premium',300], B:['Premium',300], C:['Executive',220], D:['Executive',220], E:['Executive',220], F:['Normal',150], G:['Normal',150]};
const showKey = d => [d.theater, d.movie, d.date, d.time].join('|');
const takenSeats = d => ['A4','A5','C2','E7','F3', ...store.get('bookings', []).filter(b => showKey(b) === showKey(d)).flatMap(b => b.seats)];
const total = seats => seats.reduce((sum, s) => sum + SEAT_ROWS[s[0]][1], 0);
function seatsPage() {
  const d = store.get('draft');
  if (!d) return homePage();
  const taken = takenSeats(d);
  d.seats = d.seats.filter(s => !taken.includes(s));
  function draw() {
    let last = '';
    const map = Object.entries(SEAT_ROWS).map(([row, [cat, price]]) => {
      const head = cat !== last ? `<h3>${last = cat}: ₹${price}</h3>` : '';
      return head + `<div class="seatrow">${[1,2,3,4,5,6,7,8,9,10].map(n => { const s = row+n;
        return `<button class="seat ${d.seats.includes(s)?'sel':''}" data-seat="${s}" ${taken.includes(s)?'disabled':''}>${s}</button>`; }).join('')}</div>`;
    }).join('');
    render(`<h1>Choose your seats</h1><p>Green: available. Gold: selected. Grey: booked.</p>
    <div class="screen">Screen</div><div class="seats">${map}</div>
    <p>Seats: ${d.seats.join(', ') || 'none'}. Total: ₹${total(d.seats)}</p>
    <button class="btn" id="next" ${d.seats.length?'':'disabled'}>Review booking</button>`);
    document.querySelectorAll('[data-seat]').forEach(b => b.onclick = () => {
      const s = b.dataset.seat;
      d.seats = d.seats.includes(s) ? d.seats.filter(x => x !== s) : [...d.seats, s];
      draw();
    });
    $('#next').onclick = () => { store.set('draft', d); location.href = 'booking-summary.html'; };
  }
  draw();
}
