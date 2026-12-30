// Summary, simulated payment, ticket and history
const details = b => `<p><b>${movieById(b.movie).title}</b><br>${theaterById(b.theater).name}<br>${b.date} at ${b.time}<br>
Seats: ${b.seats.join(', ')} (${b.seats.length} tickets)<br>Price each: ${b.seats.map(s => `${s} ₹${SEAT_ROWS[s[0]][1]}`).join(', ')}<br><b>Total: ₹${total(b.seats)}</b></p>`;
function summaryPage() {
  const d = store.get('draft');
  if (!d?.seats.length) return homePage();
  render(`<h1>Booking summary</h1>${details(d)}<a class="btn" href="payment.html">Confirm booking</a>`);
}
function paymentPage() {
  const d = store.get('draft');
  if (!d?.seats.length) return homePage();
  if (!store.get('user')) { render('<h1>Log in to pay</h1><p>Use the Log in button above.</p>'); return openAuth('Log in'); }
  render(`<h1>Payment (demo)</h1><p>Total: ₹${total(d.seats)}. No money is charged. Do not enter real details.</p>
  <form class="form"><select id="method"><option>UPI</option><option>Credit card</option><option>Debit card</option><option>Demo payment</option></select>
  <div id="fields"></div><button class="btn">Pay now</button></form>`);
  const fields = () => {
    const m = $('#method').value;
    $('#fields').innerHTML = m === 'UPI' ? '<input required pattern="[\\w.\\-]+@\\w+" placeholder="UPI ID, e.g. demo@upi">'
      : m.includes('card') ? '<input required pattern="\\d{16}" placeholder="16-digit test number"><input required pattern="(0[1-9]|1[0-2])/\\d\\d" placeholder="MM/YY"><input required type="password" pattern="\\d{3}" placeholder="CVV">' : '';
  };
  $('#method').onchange = fields; fields();
  $('form').onsubmit = e => {
    e.preventDefault();
    render('<div class="spin"></div><p>Processing payment</p>');
    setTimeout(() => {
      if (d.seats.some(s => takenSeats(d).includes(s))) return location.href = 'seat-selection.html';
      const b = {...d, id:'CS' + Date.now().toString(36).toUpperCase(), user:store.get('user').email, total:total(d.seats), status:'Confirmed'};
      store.set('bookings', [...store.get('bookings', []), b]);
      localStorage.removeItem('draft');
      location.href = `confirmation.html?id=${b.id}`;
    }, 1500);
  };
}
function ticketPage() {
  const mine = store.get('bookings', []).filter(b => b.user === store.get('user')?.email);
  const b = mine.find(x => x.id === param('id'));
  if (b) {
    render(`<div class="ticket"><h2>Your ticket</h2><p>Booking ID: ${b.id}</p>${details(b)}<p>Status: ${b.status}</p></div>
    <div class="row noprint"><button class="btn" onclick="print()">Download ticket (Save as PDF)</button><a class="btn" href="confirmation.html">My bookings</a></div>`);
  } else {
    render(`<h1>My bookings</h1>${mine.reverse().map(x => `<p><a class="btn" href="?id=${x.id}">${x.id}</a> ${movieById(x.movie).title}, ${x.date} ${x.time}</p>`).join('') || '<p>No bookings to show. Log in, or book your first film from Home.</p>'}`);
  }
}
