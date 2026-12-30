// Sample data and LocalStorage helpers
const MOVIES = [
 {id:'m1',title:'Monsoon Line',genre:'Thriller',lang:'Tamil',rating:8.4,min:142,date:'2026-12-18',color:'#2b6f8f',cast:'Arun Dev, Meera Nair',desc:'A night-shift station master uncovers a plot on a flooded railway.'},
 {id:'m2',title:'Paper Planets',genre:'Sci-Fi',lang:'English',rating:8.1,min:128,date:'2026-12-11',color:'#6a3fa0',cast:'Lena Cole, Ravi Shah',desc:'Two siblings chase a signal their late father recorded.'},
 {id:'m3',title:'Shaadi Shuffle',genre:'Comedy',lang:'Hindi',rating:7.6,min:135,date:'2026-12-25',color:'#b5562b',cast:'Kabir Anand, Tara Sen',desc:'Three weddings, one caterer and a very confused band.'},
 {id:'u1',title:'The Last Lighthouse',genre:'Drama',lang:'Malayalam',rating:'New',date:'2027-01-22',color:'#2f7a5b',upcoming:true}
];
const THEATERS = [
 {id:'t1',name:'Grand Regal',city:'Coimbatore',address:'12 Sample Road, RS Puram',color:'#8f2b3a',facilities:'Parking, Food court, Air conditioning',movies:['m1','m2','m3']},
 {id:'t2',name:'Starlight Screens',city:'Coimbatore',address:'45 Demo Street, Peelamedu',color:'#2b4f8f',facilities:'Parking, Snacks, Air conditioning',movies:['m1','m3']},
 {id:'t3',name:'Marina Cinemas',city:'Chennai',address:'8 Example Avenue, Adyar',color:'#2f6f68',facilities:'Food, Air conditioning, Wheelchair access',movies:['m2','m3']}
];
const TIMES = ['10:00','14:15','18:30','21:45'];
const store = {
 get(k, fallback = null) { try { return JSON.parse(localStorage.getItem(k)) ?? fallback; } catch { return fallback; } },
 set(k, v) { localStorage.setItem(k, JSON.stringify(v)); }
};
const $ = s => document.querySelector(s);
const param = k => new URLSearchParams(location.search).get(k);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const movieById = id => MOVIES.find(m => m.id === id);
const theaterById = id => THEATERS.find(t => t.id === id);
const render = html => { $('main').innerHTML = html; };
