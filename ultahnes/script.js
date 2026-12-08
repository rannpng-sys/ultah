{
// ====== ganti isinya di sini ======
const ISI = {
  nama: 'Ciiiii',
  umur: 28,
  pengirim: 'adikmu',
  // cukup taruh fotonya di folder "foto" dengan nama 1.jpg, 2.jpg, ... 6.jpg (png juga bisa).
  // src di bawah boleh dibiarkan kosong; isi cuma kalau mau pakai nama file lain, contoh: { src: 'foto/kakak.jpg' }
  foto: [
    { src: 'foto/jpg.jpeg' },
    { src: 'foto/ness1.jpeg' },
    { src: 'foto/ness2.jpeg' },
    { src: 'foto/ness3.jpeg' },
    { src: 'foto/ness4.jpeg' },
    { src: 'foto/ness5.jpeg' },
    { src: 'foto/ness6.jpeg' }
  ],
  // lagunya langsung jalan dari awal pas amplop diketuk
  lagu: { judul: 'Shape of My Heart', artis: 'Backstreet Boys', src: 'lagu/lagu.mp3' },
  surat:
`Ekhemm OII ECIIIIII,

happy birthday! woylahh

udah {umur} aja luu. perasaan baru kemarin 27 WKWKWKWKW.

makasih yoo dah jdi kakak yang sabar ngadepin adiknya yang suka ngerepotin ini. makasih juga udah sering beliin gw something anjayy, sering minjemin barang, dan selalu ada buat gw Anjaiiiiii Astagfirullah.

gengsi gw ngomong gini langsung, jadi lewat sini aja: aku bangga punya kakak kayak kamu.

semoga di umur yang baru ini u sehat terus yakkk, rezekinya lancar, dan apa yang disemogakan tersemogakan WKWKWKWKW.

jangan lupa istirahat. jangan kerja mulu luu. jaga kesehatan coyyyyyy
BTW MAU KIK KAH SAMA SAYAAA?????? WKWKWKkWKWKWKWK

- {pengirim}`,
  // isi tiap balon kalau dipecahin
  balon: ['kakak terbaik kalau gw perlu JOSJISSS', 'adakah 100??', 'maaf suka ngerepotin AWWW', 'sehat terus yakk', 'lop u', 'traktir dong hehe'],
  penutup: [
    'itu aja kado kecil dari adikmu yg pling CAKEP BUSETTT.',
    'semoga {umur} jadi tahun yang baik buat lu. JOSJIS DAH POKO EEEEE'
  ],
  lilin: 3
};
// ==================================

const $ = (q) => document.querySelector(q);
const $$ = (q) => [...document.querySelectorAll(q)];
const pelan = matchMedia('(prefers-reduced-motion: reduce)').matches;
const acak = (a, b) => a + Math.random() * (b - a);
const ambil = (arr) => arr[Math.floor(Math.random() * arr.length)];

let data = structuredClone(ISI);
try { const lama = JSON.parse(localStorage.getItem('kado-kakak8') || 'null'); if (lama) data = { ...data, ...lama, lagu: ISI.lagu }; } catch (e) {}
function simpan() {
  try { localStorage.setItem('kado-kakak8', JSON.stringify(data)); }
  catch (e) { try { const { foto, ...sisa } = data; localStorage.setItem('kado-kakak8', JSON.stringify(sisa)); } catch (e2) {} }
}
const ganti = (t) => String(t).replaceAll('{nama}', data.nama).replaceAll('{umur}', data.umur).replaceAll('{pengirim}', data.pengirim);

// ---------- gambar barang-barang (svg) ----------
$('#svgRadio').innerHTML = `
<defs>
  <linearGradient id="rBadan" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A9DDBB"/><stop offset="1" stop-color="#78BD94"/></linearGradient>
  <radialGradient id="rSpk"><stop offset="0" stop-color="#3B6B54"/><stop offset="1" stop-color="#22443A"/></radialGradient>
  <pattern id="rTitik" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="3.5" cy="3.5" r="1.4" fill="#8FC3A5"/></pattern>
</defs>
<line x1="168" y1="42" x2="204" y2="6" stroke="#6E7F76" stroke-width="3" stroke-linecap="round"/><circle cx="204" cy="6" r="4" fill="#D8735A"/>
<path d="M48 42V28a10 10 0 0 1 10-10h104a10 10 0 0 1 10 10v14" fill="none" stroke="#4F8F6B" stroke-width="7" stroke-linecap="round"/>
<rect x="8" y="38" width="204" height="124" rx="22" fill="url(#rBadan)"/>
<rect x="14" y="42" width="192" height="10" rx="5" fill="#ffffff55"/>
<circle cx="56" cy="104" r="36" fill="#E9F5EC"/><g class="spk"><circle cx="56" cy="104" r="31" fill="url(#rSpk)"/><circle cx="56" cy="104" r="31" fill="url(#rTitik)"/><circle cx="56" cy="104" r="9" fill="#2F5A45"/></g>
<circle cx="164" cy="104" r="36" fill="#E9F5EC"/><g class="spk"><circle cx="164" cy="104" r="31" fill="url(#rSpk)"/><circle cx="164" cy="104" r="31" fill="url(#rTitik)"/><circle cx="164" cy="104" r="9" fill="#2F5A45"/></g>
<rect x="84" y="76" width="52" height="40" rx="7" fill="#FFF9EC" stroke="#2F5A45" stroke-width="3"/>
<rect x="90" y="82" width="40" height="12" rx="3" fill="#F2C94C"/>
<g class="reel"><circle cx="98" cy="104" r="7" fill="#2F5A45"/><path d="M98 98v12M92 104h12" stroke="#FFF9EC" stroke-width="2"/></g>
<g class="reel"><circle cx="122" cy="104" r="7" fill="#2F5A45"/><path d="M122 98v12M116 104h12" stroke="#FFF9EC" stroke-width="2"/></g>
<rect x="88" y="124" width="10" height="8" rx="2" fill="#2F5A45"/><rect x="102" y="124" width="10" height="8" rx="2" fill="#D8735A"/><rect x="116" y="124" width="10" height="8" rx="2" fill="#2F5A45"/>
<circle cx="40" cy="56" r="5" fill="#F2C94C"/><circle cx="180" cy="56" r="5" fill="#F2C94C"/>
<rect x="26" y="160" width="20" height="6" rx="3" fill="#4F8F6B"/><rect x="174" y="160" width="20" height="6" rx="3" fill="#4F8F6B"/>`;

$('#svgKamera').innerHTML = `
<defs>
  <linearGradient id="kBadan" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFBF1"/><stop offset="1" stop-color="#EADFC4"/></linearGradient>
  <radialGradient id="kKaca" cx=".4" cy=".35"><stop offset="0" stop-color="#7FA79A"/><stop offset=".6" stop-color="#2F4A40"/><stop offset="1" stop-color="#17271F"/></radialGradient>
</defs>
<rect x="56" y="24" width="88" height="8" rx="3" fill="#2F5A45"/>
<rect x="14" y="30" width="172" height="128" rx="24" fill="url(#kBadan)"/>
<path d="M14 54a24 24 0 0 1 24-24h124a24 24 0 0 1 24 24v6H14z" fill="#8CCBA2"/>
<rect x="28" y="40" width="26" height="16" rx="4" fill="#2C3B32"/>
<rect x="134" y="38" width="38" height="20" rx="5" fill="#F1F7F2" stroke="#2F5A45" stroke-width="2"/>
<circle cx="164" cy="22" r="8" fill="#D8735A"/>
<g><rect x="24" y="72" width="6" height="60" rx="3" fill="#F2C94C"/><rect x="33" y="72" width="6" height="60" rx="3" fill="#8CCBA2"/></g>
<circle cx="100" cy="102" r="44" fill="#E2D6B9"/><circle cx="100" cy="102" r="38" fill="#2C3B32"/><circle cx="100" cy="102" r="28" fill="url(#kKaca)"/>
<circle cx="100" cy="102" r="12" fill="#1A2B22"/><ellipse cx="90" cy="92" rx="8" ry="5" fill="#ffffff8c" transform="rotate(-30 90 92)"/>
<circle cx="112" cy="114" r="2.5" fill="#ffffff66"/>`;

$('#svgSurat').innerHTML = `
<defs><linearGradient id="sKertas" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF9EC"/><stop offset="1" stop-color="#EFE3C7"/></linearGradient></defs>
<g transform="rotate(-8 100 110)"><rect x="24" y="58" width="150" height="96" rx="5" fill="#CFE6D2"/></g>
<g transform="rotate(5 100 110)"><rect x="26" y="52" width="150" height="96" rx="5" fill="#EADCC0"/></g>
<rect x="24" y="48" width="152" height="100" rx="6" fill="url(#sKertas)"/>
<path d="M24 54l76 50 76-50" fill="none" stroke="#D9C9A6" stroke-width="3"/>
<path d="M100 48v100M24 104h152" stroke="#B08A5A" stroke-width="3" opacity=".85"/>
<path d="M100 104c-14-14-26-4-18 6M100 104c14-14 26-4 18 6" fill="none" stroke="#B08A5A" stroke-width="3" stroke-linecap="round"/>
<circle cx="100" cy="104" r="13" fill="#D8735A"/><path d="M100 110s-7-4-7-8a3.5 3.5 0 0 1 7-1 3.5 3.5 0 0 1 7 1c0 4-7 8-7 8z" fill="#F7C9B9"/>
<rect x="128" y="120" width="54" height="22" rx="4" fill="#F7E68F" transform="rotate(-6 155 131)"/>
<text x="155" y="136" text-anchor="middle" font-family="Caveat, cursive" font-size="16" font-weight="700" fill="#2C3B32" transform="rotate(-6 155 131)">buat kamu</text>`;

function gambarKue(lilin) {
  let l = '';
  if (lilin) for (let i = 0; i < 3; i++) {
    const x = 78 + i * 22;
    l += `<rect x="${x}" y="18" width="6" height="26" rx="2" fill="#FFF9EC" stroke="#8CCBA2" stroke-width="1.5"/>
      <path class="api-kecil" d="M${x + 3} 4c5 6 4 11 0 13-4-2-5-7 0-13z" fill="#F7B53C"/>`;
  }
  return `
<defs><linearGradient id="kuLapis" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B7E1C3"/><stop offset="1" stop-color="#86C59C"/></linearGradient></defs>
${l}
<ellipse cx="100" cy="176" rx="84" ry="10" fill="#E6D7B6"/><rect x="88" y="150" width="24" height="26" fill="#EFE3C7"/>
<ellipse cx="100" cy="150" rx="86" ry="12" fill="#FFF9EC" stroke="#E2D2AE" stroke-width="2"/>
<rect x="30" y="92" width="140" height="56" rx="10" fill="url(#kuLapis)"/>
<path d="M30 102c0-10 10-10 10 0s12 10 14 0 12-10 14 0 12 10 14 0 12-10 14 0 12 10 14 0 12-10 14 0 12 10 14 0 12-10 14 0 6-10 6-10V96a6 6 0 0 0-6-6H38a8 8 0 0 0-8 8z" fill="#FFF9EC"/>
<rect x="52" y="44" width="96" height="50" rx="9" fill="#FFF9EC" stroke="#E8DCC0" stroke-width="2"/>
<path d="M52 54c0-8 8-8 8 0s10 8 12 0 10-8 12 0 10 8 12 0 10-8 12 0 10 8 12 0 10-8 12 0 4-8 4-8v-4a6 6 0 0 0-6-6H58a6 6 0 0 0-6 6z" fill="#8CCBA2"/>
<circle cx="64" cy="122" r="5" fill="#D8735A"/><circle cx="100" cy="128" r="5" fill="#D8735A"/><circle cx="136" cy="122" r="5" fill="#D8735A"/>
<g fill="#F2C94C"><rect x="70" y="70" width="6" height="2" rx="1" transform="rotate(30 73 71)"/><rect x="96" y="76" width="6" height="2" rx="1"/><rect x="122" y="68" width="6" height="2" rx="1" transform="rotate(-30 125 69)"/></g>`;
}
$('#svgKue').setAttribute('viewBox', '0 40 200 150');
$('#svgKue').innerHTML = gambarKue(false);

$('#svgTanaman').innerHTML = `
<path d="M60 112C40 80 20 76 8 60c22-2 40 16 52 52z" fill="#5FA77A"/>
<path d="M60 112C64 70 50 40 56 6c20 30 14 70 4 106z" fill="#4F9A6E"/>
<path d="M60 112c14-36 34-48 56-52-8 24-30 40-56 52z" fill="#6FB98A"/>
<path d="M60 112C46 94 30 98 20 92c14-8 30-2 40 20z" fill="#86C59C"/>
<path d="M34 108h52l-8 50H42z" fill="#D9895F"/><rect x="30" y="104" width="60" height="12" rx="3" fill="#C9774E"/>`;

// lampu tumbler di atas
(function lampu() {
  let tali = 'M0 18', bohlam = '';
  const warna = ['#F2C94C', '#8CCBA2', '#F7B8A3', '#B8D8F0', '#FFF2B0'];
  for (let i = 0; i <= 20; i++) {
    const x = i * 50;
    tali += ` Q${x - 25} ${i % 2 ? 42 : 34} ${x} 18`;
    if (i < 20) bohlam += `<g class="bohlam" style="animation-delay:${-i * .37}s"><rect x="${x + 22}" y="30" width="6" height="6" fill="#6E7F76"/><ellipse cx="${x + 25}" cy="44" rx="7" ry="10" fill="${warna[i % 5]}"/></g>`;
  }
  $('#lampu').innerHTML = `<path d="${tali}" fill="none" stroke="#6E7F76" stroke-width="2"/>${bohlam}`;
})();

const layar = $('#bloom'), kuas = layar.getContext('2d');
let LW, LH;
function ukur() {
  const r = Math.min(devicePixelRatio || 1, 2);
  LW = innerWidth; LH = innerHeight;
  for (const c of [layar, $('#fx')]) { c.width = LW * r; c.height = LH * r; c.getContext('2d').setTransform(r, 0, 0, r, 0, 0); }
}
addEventListener('resize', ukur); ukur();

function kanvas(s = 160) { const c = document.createElement('canvas'); c.width = c.height = s; return [c, c.getContext('2d')]; }
function kelopak(g, x, y, rx, ry, rot, dalam, luar) {
  g.save(); g.translate(x, y); g.rotate(rot);
  const gr = g.createRadialGradient(0, ry * .6, 1, 0, 0, Math.max(rx, ry));
  gr.addColorStop(0, dalam); gr.addColorStop(1, luar);
  g.fillStyle = gr; g.beginPath(); g.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); g.fill();
  g.strokeStyle = 'rgba(30,70,45,.12)'; g.lineWidth = 1; g.stroke();
  g.restore();
}
const jenisBunga = {
  peony(luar, dalam) {
    const [c, g] = kanvas(); g.translate(80, 80);
    g.shadowColor = 'rgba(23,59,42,.18)'; g.shadowBlur = 8;
    for (let ring = 0; ring < 4; ring++) {
      const R = 66 * (1 - ring * .21), n = 11 - ring * 2;
      for (let i = 0; i < n; i++) {
        const a = i / n * Math.PI * 2 + ring * .4;
        kelopak(g, Math.cos(a) * R * .52, Math.sin(a) * R * .52, R * .36, R * .5, a + Math.PI / 2, dalam, luar);
      }
      g.shadowBlur = 3;
    }
    g.fillStyle = dalam; g.beginPath(); g.arc(0, 0, 8, 0, 7); g.fill();
    return c;
  },
  daisy(kel, tengah) {
    const [c, g] = kanvas(); g.translate(80, 80);
    g.shadowColor = 'rgba(23,59,42,.15)'; g.shadowBlur = 6;
    for (let lapis = 0; lapis < 2; lapis++)
      for (let i = 0; i < 18; i++) {
        const a = i / 18 * Math.PI * 2 + lapis * .17;
        kelopak(g, Math.cos(a) * 40, Math.sin(a) * 40, 9, 34 - lapis * 6, a + Math.PI / 2, '#FFFFFF', kel);
      }
    g.fillStyle = tengah; g.beginPath(); g.arc(0, 0, 18, 0, 7); g.fill();
    g.fillStyle = 'rgba(0,0,0,.12)';
    for (let i = 0; i < 26; i++) { const a = i * 2.4, r = Math.sqrt(i) * 3.2; g.beginPath(); g.arc(Math.cos(a) * r, Math.sin(a) * r, 1.4, 0, 7); g.fill(); }
    return c;
  },
  lima(kel, tengah) {
    const [c, g] = kanvas(); g.translate(80, 80);
    g.shadowColor = 'rgba(23,59,42,.16)'; g.shadowBlur = 7;
    for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; kelopak(g, Math.cos(a) * 34, Math.sin(a) * 34, 30, 38, a + Math.PI / 2, '#FFFFFF', kel); }
    g.fillStyle = tengah; g.beginPath(); g.arc(0, 0, 14, 0, 7); g.fill();
    return c;
  },
  hortensia(a1, a2) {
    const [c, g] = kanvas(); g.translate(80, 80);
    g.shadowColor = 'rgba(23,59,42,.14)'; g.shadowBlur = 4;
    for (let k = 0; k < 16; k++) {
      const a = k * 2.4, r = Math.sqrt(k) * 15, x = Math.cos(a) * r, y = Math.sin(a) * r;
      for (let i = 0; i < 4; i++) { const b = i / 4 * Math.PI * 2 + k; kelopak(g, x + Math.cos(b) * 8, y + Math.sin(b) * 8, 8, 10, b + Math.PI / 2, a2, a1); }
      g.fillStyle = '#F6F1DC'; g.beginPath(); g.arc(x, y, 2.4, 0, 7); g.fill();
    }
    return c;
  },
  daun(a1, a2) {
    const [c, g] = kanvas(); g.translate(80, 80);
    for (let i = 0; i < 3; i++) {
      const a = -Math.PI / 2 + (i - 1) * .7;
      kelopak(g, Math.cos(a) * 34, Math.sin(a) * 34, 15, 40, a + Math.PI / 2, a2, a1);
    }
    return c;
  }
};
const stiker = [
  // campur warna: pink, peach, ungu muda, kuning, putih, biru, plus sedikit hijau
  jenisBunga.peony('#F29BB2', '#FDE4EA'), jenisBunga.peony('#F7B98A', '#FFEEDF'), jenisBunga.peony('#C7B2E6', '#F3EDFC'),
  jenisBunga.peony('#F2D06B', '#FFF7DA'), jenisBunga.peony('#E86F8C', '#FBD3DD'), jenisBunga.peony('#F4F1EA', '#FFFFFF'),
  jenisBunga.daisy('#FFFFFF', '#F2C94C'), jenisBunga.daisy('#FBE3EC', '#E89A3C'),
  jenisBunga.lima('#A9C8EC', '#F2C94C'), jenisBunga.lima('#F7B2C4', '#FFF1A8'), jenisBunga.lima('#FFD59A', '#E86F8C'),
  jenisBunga.hortensia('#A9C3EC', '#E8F0FC'), jenisBunga.hortensia('#D0B6E8', '#F5EEFC'),
  jenisBunga.daun('#4F9A6E', '#8CCBA2'), jenisBunga.daun('#6FB98A', '#B8E6C8')
];

let mekar = null;      // semburan besar yang lagi jalan
let kuntum = [];       // semburan kecil tiap ketukan
function backOut(x) { x = Math.min(1, Math.max(0, x)); const s = 1.7; return 1 + (s + 1) * (x - 1) ** 3 + s * (x - 1) ** 2; }

function semburBesar(x, y, pasTertutup) {
  if (pelan) { pasTertutup?.(); semburKecil(x, y); return; }
  const jauh = Math.hypot(Math.max(x, LW - x), Math.max(y, LH - y)) + 90;
  mekar = { x, y, mulai: performance.now(), jauh, total: Math.min(560, Math.max(200, LW * LH / 2400)), bunga: [], tertutup: pasTertutup, sudah: false };
}
function semburKecil(x, y, n = 12) {
  const now = performance.now();
  for (let i = 0; i < (pelan ? 4 : n); i++) {
    const a = acak(0, 6.28), r = acak(0, 46);
    kuntum.push({ x: x + Math.cos(a) * r, y: y + Math.sin(a) * r, vx: Math.cos(a) * acak(.6, 2.4), vy: Math.sin(a) * acak(.6, 2.4) - 1.2,
      s: acak(26, 56), rot: acak(0, 6.28), img: ambil(stiker), lahir: now + i * 18 });
  }
}

(function gambarMekar(now) {
  kuas.clearRect(0, 0, LW, LH);
  if (mekar) {
    const t = (now - mekar.mulai) / 1000, m = mekar;
    const tumbuh = 1.3, tahan = 2.1, pudar = .9;
    const target = m.total * Math.min(1, t / tumbuh);
    while (m.bunga.length < target) {
      const R = m.jauh * (1 - (1 - Math.min(1, t / tumbuh)) ** 2);
      const r = R * (.45 + .55 * Math.random()), a = acak(0, 6.28);
      m.bunga.push({ x: m.x + Math.cos(a) * r, y: m.y + Math.sin(a) * r, s: acak(80, 165) * (LW < 520 ? .8 : 1),
        rot: acak(0, 6.28), img: ambil(stiker), lahir: now, a });
    }
    let alpha = 1, besar = 1;
    if (t > tahan) { const k = Math.min(1, (t - tahan) / pudar); alpha = 1 - k; besar = 1 + k * .18; }
    // alas tipis biar sela-sela bunga nggak bolong pas ganti halaman
    const alas = Math.min(1, Math.max(0, (t - .55) / .7)) * .92 * alpha;
    if (alas > 0) { kuas.fillStyle = `rgba(255,247,242,${alas})`; kuas.fillRect(0, 0, LW, LH); }
    kuas.globalAlpha = alpha;
    for (const b of m.bunga) {
      const sk = backOut((now - b.lahir) / 380) * besar, ukuran = b.s * sk;
      const geser = t > tahan ? (t - tahan) * 60 : 0;
      kuas.save();
      kuas.translate(b.x + Math.cos(b.a) * geser, b.y + Math.sin(b.a) * geser);
      kuas.rotate(b.rot + t * .15);
      kuas.drawImage(b.img, -ukuran / 2, -ukuran / 2, ukuran, ukuran);
      kuas.restore();
    }
    kuas.globalAlpha = 1;
    if (!m.sudah && t > tumbuh + .15) { m.sudah = true; m.tertutup?.(); }
    if (t > tahan + pudar) mekar = null;
  }
  for (const k of kuntum) {
    const u = (now - k.lahir) / 1000;
    if (u < 0) continue;
    k.x += k.vx; k.y += k.vy; k.vy += .05; k.rot += .02;
    const sk = backOut(u / .3), alpha = u > .8 ? Math.max(0, 1 - (u - .8) / .5) : 1, s = k.s * sk;
    kuas.globalAlpha = alpha;
    kuas.save(); kuas.translate(k.x, k.y); kuas.rotate(k.rot); kuas.drawImage(k.img, -s / 2, -s / 2, s, s); kuas.restore();
  }
  kuas.globalAlpha = 1;
  kuntum = kuntum.filter((k) => now - k.lahir < 1400);
  requestAnimationFrame(gambarMekar);
})(performance.now());




// ---------- isi teks ----------
const inisial = (data.nama || 'A').trim()[0].toUpperCase();
$$('.js-nama').forEach((e) => (e.textContent = data.nama));
$$('.js-umur').forEach((e) => (e.textContent = data.umur));
$$('.js-inisial').forEach((e) => (e.textContent = inisial));
$('#laguJudul').textContent = data.lagu.judul;
$('#laguArtis').textContent = data.lagu.artis;
// foto dicari sendiri di folder "foto": 1.jpg, 2.jpg, ... (boleh .jpeg / .png / .webp juga)
function cariFoto(i, src) {
  const calon = src ? [src] : ['jpg', 'jpeg', 'png', 'webp', 'JPG', 'JPEG', 'PNG'].map((x) => `foto/${i + 1}.${x}`);
  return new Promise((ok) => {
    (function coba(k) {
      if (k >= calon.length) return ok('');
      const img = new Image();
      img.onload = () => ok(calon[k]);
      img.onerror = () => coba(k + 1);
      img.src = calon[k];
    })(0);
  });
}
const daftarFoto = Promise.all(data.foto.slice(0, 6).map((f, i) => cariFoto(i, f.src)));
daftarFoto.then((ada) => {
  const pertama = ada.find(Boolean);
  if (pertama) { $('#fotoUtama').style.backgroundImage = `url("${pertama}")`; $('#fotoUtama').textContent = ''; }
});

// ---------- lagu ----------
try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
const audio = new Audio();
audio.preload = 'auto';
audio.loop = true;
audio.src = data.lagu.src;
let analis = null, dataSuara = null, jalanLagu = false;
function ikonMini() {
  document.body.classList.toggle('main', jalanLagu);
}
ikonMini();
function sambungAnalis() {
  return; // lagu diputar langsung dari elemen audio: di iPhone, jalur AudioContext bisa kebisu sama tombol silent
  if (analis) return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const sumber = ctx.createMediaElementSource(audio);
    analis = ctx.createAnalyser(); analis.fftSize = 256;
    sumber.connect(analis); analis.connect(ctx.destination);
    dataSuara = new Uint8Array(analis.frequencyBinCount);
    ctx.resume();
  } catch (e) { analis = null; }
}
const judulLagu = `${data.lagu.judul} · ${data.lagu.artis}`;
function laguGagal() {
  jalanLagu = false; ikonMini();
}
function puter() {
  sambungAnalis();
  audio.play().then(() => {
    jalanLagu = true; ikonMini();
  }).catch(() => { if (audio.error || !audio.duration) laguGagal(); else { jalanLagu = false; ikonMini(); } });
}
audio.addEventListener('error', laguGagal);

// lagu dicoba jalan begitu halaman kebuka (tanpa analis dulu, biar nggak kesedot AudioContext yang masih dikunci)
function cobaOtomatis() {
  audio.play().catch(() => { if (audio.error) laguGagal(); });
}
cobaOtomatis();
// HP baru ngizinin suara setelah layar disentuh: sentuhan pertama di mana aja langsung muter lagu
const pemicu = ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown'];
function bukaKunci() {
  if (jalanLagu) return pemicu.forEach((ev) => removeEventListener(ev, bukaKunci, true));
  puter();
}
pemicu.forEach((ev) => addEventListener(ev, bukaKunci, true));
// kalau tab baru dibuka/balik lagi, coba puter lagi sendiri
addEventListener('pageshow', cobaOtomatis);
document.addEventListener('visibilitychange', () => { if (!document.hidden && !jalanLagu) cobaOtomatis(); });
audio.addEventListener('pause', () => { jalanLagu = false; ikonMini(); });
audio.addEventListener('play', () => { jalanLagu = true; ikonMini(); });

// speaker radio ikut denyut lagu, not balok muncul sendiri
const spk = $$('#svgRadio .spk');
let notTerakhir = 0, radioKeliatan = false;
(function denyut(now) {
  let k = 0;
  if (jalanLagu && analis) {
    analis.getByteFrequencyData(dataSuara);
    let jml = 0; for (let i = 2; i < 14; i++) jml += dataSuara[i];
    k = jml / 12 / 255;
  } else if (jalanLagu) k = .35 + Math.sin(now / 180) * .2;
  spk.forEach((s) => (s.style.transform = `scale(${1 + k * .12})`));
  if (jalanLagu && radioKeliatan && now - notTerakhir > 650 - k * 300) { notTerakhir = now; keluarNot(); }
  requestAnimationFrame(denyut);
})(0);
function keluarNot() {
  const n = document.createElement('span');
  n.className = 'not';
  n.textContent = ambil(['♪', '♫', '♩', '♬']);
  n.style.left = acak(15, 80) + '%';
  n.style.color = ambil(['#3F8A63', '#D8735A', '#E0A52E', '#6FA8D6', '#C77DBA']);
  n.style.setProperty('--x', acak(-40, 40) + 'px');
  n.style.setProperty('--r', acak(-30, 30) + 'deg');
  $('#not').append(n);
  setTimeout(() => n.remove(), 2300);
}

// ---------- amplop ----------
$('#btnOpen').addEventListener('click', (e) => {
  e.stopPropagation();
  const b = $('#btnOpen');
  if (b.classList.contains('buka')) return;
  b.classList.add('buka');
  if (!jalanLagu) puter();
  const r = b.getBoundingClientRect();
  setTimeout(() => {
    semburBesar(r.left + r.width / 2, r.top + r.height / 2, () => {
      $('#intro').classList.add('gone');
      $('#halaman').hidden = false;
      scrollTo(0, 0);
      mulaiHalaman();
    });
  }, 350);
});

// ---------- muncul sendiri pas di-scroll ----------
function mulaiHalaman() {
  const io = new IntersectionObserver((isi) => {
    for (const x of isi) {
      if (!x.isIntersecting) continue;
      x.target.classList.add('tampil');
      io.unobserve(x.target);
    }
  }, { threshold: .2 });
  $$('.muncul').forEach((el) => io.observe(el));

  sekaliKeliatan($('#kertas'), ketikSurat, .3);
  sekaliKeliatan($('#papan'), jatuhinFoto, .15);
  sekaliKeliatan($('#balonWadah'), () => {}, .1);
  sekaliKeliatan($('#penutup'), penutup, .35);
  new IntersectionObserver((isi) => { radioKeliatan = isi[0].isIntersecting; }, { threshold: .1 }).observe($('#svgRadio'));
}
function sekaliKeliatan(el, fn, th) {
  const io = new IntersectionObserver((isi) => { if (isi[0].isIntersecting) { io.disconnect(); fn(); } }, { threshold: th });
  io.observe(el);
}

// ---------- surat ngetik sendiri ----------
function ketikSurat() {
  const teks = ganti(data.surat), el = $('#ketikan');
  if (pelan) { el.textContent = teks; return; }
  const tulisan = document.createTextNode(''), kursor = document.createElement('span');
  kursor.className = 'kursor';
  el.append(tulisan, kursor);
  let i = 0;
  (function ketik() {
    if (i >= teks.length) { setTimeout(() => kursor.remove(), 1500); return; }
    tulisan.data += teks[i];
    const c = teks[i++];
    setTimeout(ketik, c === '\n' ? 240 : /[.,!?]/.test(c) ? 160 : acak(22, 48));
  })();
}

// ---------- foto jatuh satu-satu ----------
const tempatFoto = {
  lebar: [[4, 4], [38, 1], [70, 6], [10, 50], [42, 46], [72, 52]],
  hp: [[3, 2], [48, 6], [6, 35], [50, 38], [4, 68], [48, 70]]
};
const warnaPin = ['#D8735A', '#F2C94C', '#6FA8D6', '#8CCBA2', '#C77DBA', '#F29BB2'];
async function jatuhinFoto() {
  const papan = $('#papan'), hp = innerWidth <= 700, ada = await daftarFoto;
  data.foto.slice(0, 6).forEach((f0, i) => {
    const f = { src: ada[i] };
    const [x, y] = (hp ? tempatFoto.hp : tempatFoto.lebar)[i];
    const p = document.createElement('figure');
    p.className = 'pol';
    p.style.left = x + '%'; p.style.top = y + '%';
    p.style.setProperty('--r', acak(-7, 7).toFixed(1) + 'deg');
    p.style.setProperty('--c', warnaPin[i % warnaPin.length]);
    p.style.zIndex = i + 1;
    p.innerHTML = `<div class="g"${f.src ? ` style="background-image:url('${f.src}')"` : ''}>${f.src ? '' : 'foto ' + (i + 1)}</div>`;
    papan.append(p);
    geserin(p);
    setTimeout(() => p.classList.add('jatuh'), 250 + i * 380);
  });
}
let zAtas = 20;
function geserin(el) {
  let awal = null;
  el.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    el.setPointerCapture(e.pointerId);
    el.style.zIndex = ++zAtas;
    awal = { x: e.clientX, y: e.clientY, l: el.offsetLeft, t: el.offsetTop };
    el.style.transition = 'none';
  });
  el.addEventListener('pointermove', (e) => {
    if (!awal) return;
    const pw = el.parentElement.clientWidth - el.offsetWidth, ph = el.parentElement.clientHeight - el.offsetHeight;
    el.style.left = Math.max(0, Math.min(pw, awal.l + e.clientX - awal.x)) + 'px';
    el.style.top = Math.max(0, Math.min(ph, awal.t + e.clientY - awal.y)) + 'px';
  });
  const lepas = () => { awal = null; el.style.transition = ''; };
  el.addEventListener('pointerup', lepas);
  el.addEventListener('pointercancel', lepas);
  el.addEventListener('click', (e) => e.stopPropagation());
}

// ---------- kue: ketuk apinya ----------
let sisaLilin = data.lilin;
for (let i = 0; i < data.lilin; i++) {
  const l = document.createElement('div');
  l.className = 'lilin';
  l.innerHTML = '<button class="api" type="button" aria-label="Tiup lilin"></button>';
  $('#lilin').append(l);
}
$('#lilin').addEventListener('click', (e) => {
  const api = e.target.closest('.api');
  e.stopPropagation();
  if (!api || api.classList.contains('mati')) return;
  api.classList.add('mati');
  sisaLilin--;
  if (sisaLilin > 0) { $('#petunjukKue').textContent = `${sisaLilin} lagi`; return; }
  $('#petunjukKue').textContent = 'yeay, semoga terkabul ya';
  setTimeout(() => {
    const r = $('#kue').getBoundingClientRect();
    kembangApi(r.left + r.width / 2, Math.max(70, r.top - 40));
    setTimeout(() => kembangApi(r.left + r.width * .15, Math.max(90, r.top)), 300);
    setTimeout(() => kembangApi(r.left + r.width * .85, Math.max(90, r.top)), 550);
  }, 500);
});

// ---------- kembang api (canvas #fx) ----------
const fx = $('#fx').getContext('2d');
let percik = [];
function kembangApi(x, y) {
  const warna = ['#F2C94C', '#D8735A', '#6FA8D6', '#8CCBA2', '#C77DBA', '#F29BB2'];
  for (let i = 0; i < (pelan ? 15 : 46); i++) {
    const a = i / 46 * 6.28 + acak(0, .2), v = acak(2, 5.5);
    percik.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, c: ambil(warna), u: 0, s: acak(2, 4.5) });
  }
}
(function gambarFx() {
  fx.clearRect(0, 0, LW, LH);
  for (const p of percik) {
    p.x += p.vx; p.y += p.vy; p.vy += .07; p.vx *= .985; p.u++;
    fx.globalAlpha = Math.max(0, 1 - p.u / 70);
    fx.fillStyle = p.c; fx.beginPath(); fx.arc(p.x, p.y, p.s, 0, 7); fx.fill();
  }
  fx.globalAlpha = 1;
  percik = percik.filter((p) => p.u < 70);
  requestAnimationFrame(gambarFx);
})();

// ---------- balon ----------
const warnaBalon = ['#F7B8A3', '#B8D8F0', '#F2C94C', '#C9B6E8', '#8CCBA2', '#F29BB2'];
data.balon.forEach((isi, i) => {
  const b = document.createElement('button');
  b.className = 'balon'; b.type = 'button';
  b.setAttribute('aria-label', 'Pecahin balon');
  b.style.setProperty('--c', warnaBalon[i % warnaBalon.length]);
  b.style.setProperty('--d', (-i * .45) + 's');
  b.addEventListener('click', (e) => {
    e.stopPropagation();
    if (b.classList.contains('pecah')) return;
    b.classList.add('pecah');
    const r = b.getBoundingClientRect();
    semburKecil(r.left + r.width / 2, r.top + r.height / 2, 10);
    const span = document.createElement('span');
    span.textContent = ganti(isi);
    $('#pesanBalon').replaceChildren(span);
    setTimeout(() => (b.style.visibility = 'hidden'), 250);
  });
  $('#balonWadah').append(b);
});

// ---------- penutup ----------
function penutup() {
  const wadah = $('#penutupIsi');
  const baris = [...data.penutup.map(ganti), `- ${data.pengirim}`];
  baris.forEach((t, i) => {
    const p = document.createElement('p');
    p.textContent = t;
    if (i === baris.length - 1) p.className = 'ttd';
    wadah.append(p);
    setTimeout(() => p.classList.add('tampil'), 300 + i * 900);
  });
  setTimeout(() => {
    const r = wadah.getBoundingClientRect();
    for (let i = 0; i < 3; i++) setTimeout(() => semburKecil(acak(LW * .2, LW * .8), r.top + acak(0, r.height), 14), i * 260);
  }, 300 + baris.length * 900);
}

// ---------- ketuk tempat kosong: bunga warna-warni ----------
addEventListener('pointerdown', (e) => {
  if ($('#halaman').hidden) return;
  if (e.target.closest('button, a, label, input, .pol')) return;
  semburKecil(e.clientX, e.clientY);
});
}
