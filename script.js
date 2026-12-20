const MEMBERS = [
  { slug: 'cherry', nama: 'Cherry', lahir: '2 Agustus', hobi: 'Membaca', foto: 'GALLERY/cherry.jpg' },
  { slug: 'lala', nama: 'Lala', lahir: '29 September', hobi: 'Bernyanyi', foto: 'GALLERY/lala.jpg' },
  { slug: 'vivi', nama: 'Vivi', lahir: '24 Oktober', hobi: 'Makan', foto: 'GALLERY/vivi.jpg' },
  { slug: 'fibi', nama: 'Fibi', lahir: '16 Februari', hobi: 'Dance', foto: 'GALLERY/fibi.jpg' },
  { slug: 'nala', nama: 'Nala', lahir: '24 Mei', hobi: 'Nonton Dracin', foto: 'GALLERY/nala.jpg' },
  { slug: 'purrin', nama: 'Purrin', lahir: '18 Juli', hobi: 'Main Game', foto: '' },
  { slug: 'piyola', nama: 'Piyola', lahir: '1 Oktober', hobi: 'Menulis', foto: '' },
  { slug: 'cessa', nama: 'Cessa', lahir: '7 Juli', hobi: 'Shopping', foto: '' },
];

const EVENTS = [
  { tanggal: '2027-01-10', nama: 'New Year Live', tempat: 'Rooftop Mall D', jam: '19.00 WIB' },
];

const GALLERY = [
  { judul: 'Foto Grup', foto: '' },
  { judul: 'Di Belakang Panggung', foto: '' },
  { judul: 'Live Stage', foto: '' },
  { judul: 'Bersama Fans', foto: '' },
  { judul: 'Latihan', foto: '' },
  { judul: 'Photoshoot', foto: '' },
];

const TONES = [
  ['#d6f0ff', '#4aaee8'],
  ['#ffe0ee', '#ee6fa8'],
  ['#c4e8ff', '#2f93d6'],
  ['#ffd3e8', '#d94c8e'],
  ['#e6f6ff', '#6cc4f5'],
  ['#ffeaf3', '#f28dbd'],
  ['#dff3ff', '#3b9be0'],
  ['#ffe5f1', '#e05899'],
];

const $ = (s) => document.querySelector(s);
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function art(i, foto, alt) {
  if (foto) return `<img src="${esc(foto)}" alt="${esc(alt)}">`;
  const [a, b] = TONES[i % TONES.length];
  return `<svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(alt)}"><rect width="400" height="400" fill="${a}"/><g fill="#fff"><circle cx="140" cy="250" r="55"/><circle cx="205" cy="220" r="75"/><circle cx="270" cy="255" r="50"/><path d="M140 250h130v55H140z"/></g><path fill="${b}" d="M295 70l12 38 38 12-38 12-12 38-12-38-38-12 38-12z"/></svg>`;
}

const store = {
  get(k, d) {
    try {
      return JSON.parse(localStorage.getItem(k)) ?? d;
    } catch {
      return d;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch {
      /* abaikan */
    }
  },
};

function initTheme() {
  const root = document.documentElement;
  root.dataset.theme = store.get('tema', 'light');
  const btn = $('#theme');
  if (btn) {
    btn.onclick = () => {
      root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      store.set('tema', root.dataset.theme);
    };
  }
}

function eventCard(e, open) {
  const d = new Date(e.tanggal + 'T00:00');
  return `<article class="item"><span class="date"><b>${d.getDate()}</b>${d.toLocaleDateString('id-ID', { month: 'short', year: 'numeric' })}</span>
    <span class="grow"><b>${esc(e.nama)}</b><small>${esc(e.tempat)} · ${esc(e.jam)}</small></span><span class="badge">${open ? 'Upcoming' : 'Selesai'}</span></article>`;
}

function initHome() {
  $('#strips').innerHTML = MEMBERS.map(
    (m, i) =>
      `<a class="strip" href="MEMBER/${encodeURIComponent(m.slug)}.html" aria-label="Profil ${esc(m.nama)}">${m.foto ? art(i, m.foto, m.nama) : `<i style="--tone:${TONES[i % TONES.length][1]}">${esc(m.nama[0])}</i>`}<span>${esc(m.nama)}</span></a>`,
  ).join('');

  $('#mlist').innerHTML = MEMBERS.map(
    (m, i) =>
      `<a class="card" href="MEMBER/${encodeURIComponent(m.slug)}.html"><div class="pic">${art(i, m.foto, m.nama)}</div><div class="body"><b>${esc(m.nama)}</b><small class="member-meta">${esc(m.hobi)}</small></div></a>`,
  ).join('');

  const today = new Date().toLocaleDateString('sv-SE');
  const soon = EVENTS.filter((e) => e.tanggal >= today);
  const done = EVENTS.filter((e) => e.tanggal < today).reverse();
  $('#upcoming').innerHTML =
    soon.map((e) => eventCard(e, true)).join('') ||
    '<div class="empty">Belum ada jadwal acara untuk saat ini.</div>';
  $('#past').innerHTML =
    done.map((e) => eventCard(e, false)).join('') ||
    '<div class="empty">Belum ada acara yang selesai.</div>';

  $('#photos').innerHTML = GALLERY.map(
    (p, i) =>
      `<figure class="card" style="margin:0"><div class="pic wide">${art(i + 3, p.foto, p.judul)}</div><figcaption class="body">${esc(p.judul)}</figcaption></figure>`,
  ).join('');

  for (let i = 0; i < 28; i++) {
    const s = document.createElement('span');
    s.className = 'star';
    s.textContent = ['✦', '✧', '★', '♡'][i % 4];
    s.style.cssText = `left:${(i * 37 + 11) % 100}%;top:${(i * 53 + 7) % 70}%;font-size:${8 + ((i * 7) % 14)}px;animation-delay:${-(i % 9) / 3}s`;
    $('.hero').append(s);
  }

  const spy = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          document
            .querySelectorAll('nav a')
            .forEach((a) => a.classList.toggle('active', a.hash === '#' + e.target.id));
        }
      }),
    { rootMargin: '-45% 0px -50% 0px' },
  );
  document.querySelectorAll('main > [id]').forEach((s) => spy.observe(s));

  const burger = $('#burger');
  if (burger) burger.onclick = () => $('header').classList.toggle('open');
  document.addEventListener('click', (ev) => {
    if (ev.target.closest('nav a')) $('header').classList.remove('open');
  });
}

function initMemberArtwork() {
  document.querySelectorAll('.pic[data-art]').forEach((el) => {
    const idx = Number(el.dataset.art) || 0;
    if (!el.querySelector('img')) el.innerHTML = art(idx, '', el.dataset.name || 'Member');
  });
}

initTheme();
if ($('#strips')) initHome();
if ($('.pic[data-art]')) initMemberArtwork();
