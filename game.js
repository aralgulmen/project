/* =========================================================
   Köşe Kahve — oyun motoru
   Kütüphaneler: GSAP (animasyon), Howler.js (ses)
   ========================================================= */
{
/* ---------- Yardımcılar ---------- */
const $ = id => document.getElementById(id);
const rnd = a => a[Math.floor(Math.random() * a.length)];
const karistir = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(v => v[1]);
const bekle = ms => new Promise(r => setTimeout(r, ms));
const tl = n => '₺' + Math.round(n).toLocaleString('en-US');
const DESEN = { kalp: 'heart', lale: 'tulip', rozet: 'rosetta' };

// GSAP yüklenemezse (internet yoksa) oyun yine de açılsın diye minik yedek
const G = window.gsap || {
  to: (el, o) => { o.onComplete && setTimeout(o.onComplete, 0); },
  fromTo: (el, a, o) => { o.onComplete && setTimeout(o.onComplete, 0); },
  set: () => {}, killTweensOf: () => {},
  timeline: () => { const t = { to: () => t, fromTo: () => t, set: () => t, call: (f) => { setTimeout(f, 0); return t; } }; return t; }
};

/* ---------- Ses (Howler.js) ---------- */
const SES = {};
let sesAcik = true;
function sesleriYukle() {
  if (!window.Howl) return;
  ['zil', 'degirmen', 'espresso', 'buhar', 'dokus', 'buz', 'para', 'mutlu', 'uzgun', 'tik', 'fokur', 'miyav']
    .forEach(n => SES[n] = new Howl({ src: ['sfx/' + n + '.wav'], volume: 0.6 }));
  SES.fon = new Howl({ src: ['sfx/fon.wav'], loop: true, volume: 0.25 });
}
function cal(n, sure) {
  if (!sesAcik || !SES[n]) return;
  const id = SES[n].play();
  if (sure) setTimeout(() => SES[n].stop(id), sure);
  return id;
}

/* ---------- Oyun durumu ---------- */
const S = {
  kasa: 0, saat: GUN.baslangic, sira: 0, liste: [],
  m: null,            // aktif müşteri
  faz: 'yok',         // yok | sohbet | hazirlik | sonuc
  bardak: null, adimlar: [], kalite: [], hacim: 0, seker: null, sanat: null,
  istatistik: { servis: 0, yildiz: 0, giden: 0, enIyi: null, bahsis: 0 },
  tab: 'espresso'
};

/* ---------- Başlangıç ---------- */
$('arka').innerHTML = ART.scene();
$('tezgahSus').innerHTML = ART.counterProps();
$('baslaBtn').addEventListener('click', () => {
  sesleriYukle();
  if (sesAcik && SES.fon) SES.fon.play();
  G.to('#baslik', { autoAlpha: 0, duration: .5, onComplete: () => $('baslik').hidden = true });
  yeniGun();
});
$('sesBtn').addEventListener('click', () => {
  sesAcik = !sesAcik;
  $('sesBtn').textContent = sesAcik ? 'Sound: on' : 'Sound: off';
  if (SES.fon) sesAcik ? SES.fon.play() : SES.fon.pause();
});
$('kitapBtn').addEventListener('click', tarifKitabi);

// Bardak seçimi düğmeleri
$('bardakSecim').innerHTML = Object.entries(CUPS).map(([k, c]) =>
  `<button class="bardak-btn" data-cup="${k}" title="${c.ad}">${miniFincan(k)}<span>${c.ad}</span></button>`).join('');
$('bardakSecim').addEventListener('click', e => {
  const b = e.target.closest('[data-cup]'); if (!b) return;
  bardakSec(b.dataset.cup);
});
function miniFincan(k) { return ART.cup(k, 'm'); }

// Araç sekmeleri
$('sekmeler').innerHTML = TOOL_TABS.map(t => `<button data-tab="${t.id}">${t.ad}</button>`).join('');
$('sekmeler').addEventListener('click', e => {
  const b = e.target.closest('[data-tab]'); if (!b) return;
  S.tab = b.dataset.tab; araclariCiz(); cal('tik'); rehberGuncelle();
});
function araclariCiz() {
  document.querySelectorAll('#sekmeler button').forEach(b => b.classList.toggle('aktif', b.dataset.tab === S.tab));
  $('aracGrid').innerHTML = Object.entries(TOOLS).filter(([, t]) => t.kat === S.tab)
    .map(([k, t]) => `<button class="arac" data-tool="${k}">${ART.icon(k)}<span>${t.ad}</span></button>`).join('');
}
$('aracGrid').addEventListener('click', e => {
  const b = e.target.closest('[data-tool]'); if (!b) return;
  aracKullan(b.dataset.tool);
});
araclariCiz();

$('dokBtn').addEventListener('click', () => { if (S.bardak) { cal('dokus', 500); bardakSifirla(true); } });
$('servisBtn').addEventListener('click', servisEt);

/* ---------- Gün akışı ---------- */
function yeniGun() {
  S.kasa = 0; S.saat = GUN.baslangic; S.sira = 0;
  S.istatistik = { servis: 0, yildiz: 0, giden: 0, enIyi: null, bahsis: 0, tatli: 0, tatliPara: 0 };
  // Yıldız müşteriler her gün gelsin, gerisi karışık
  const ozel = ['hasan', 'zeynep', 'kerem', 'deniz', 'aylin', 'selin', 'baran', 'ozan', 'tuncer'];
  const digerleri = karistir(CUSTOMERS.filter(c => !ozel.includes(c.id))).slice(0, GUN.musteriSayisi - 5);
  S.liste = karistir([...karistir(ozel).slice(0, 5).map(id => CUSTOMERS.find(c => c.id === id)), ...digerleri]);
  S.kediSirasi = 2 + Math.floor(Math.random() * 4);
  hudGuncelle(); gokyuzu(true);
  sonrakiMusteri();
}

async function sonrakiMusteri() {
  if (S.sira >= S.liste.length) return gunSonu();
  if (S.sira === S.kediSirasi) await kediOlayi();
  const c = S.liste[S.sira];
  const m = S.m = {
    c, mood: 55 + Math.random() * 15 + (S.kediBonus || 0),
    // everyone orders at random from the whole menu (the fortune teller is a bit more likely to want Turkish coffee)
    siparis: c.tip === 'fal' && Math.random() < .5 ? 'turk' : rnd(Object.keys(MENU)),
    seker: rnd(SEKER),
    desen: rnd(['kalp', 'lale', 'rozet']),
    uyari: {}, indirim: 0
  };
  S.kediBonus = 0;
  S.rehberAktif = !S.rehberBitti && S.sira === 0;   // the guide runs for the very first guest
  kuyrukCiz();
  bardakSifirla(false);
  $('fis').hidden = true;
  await musteriGelir();
  await sohbet(m);
}

/* ---------- Müşteri görselleri ---------- */
function musteriCiz() {
  const m = S.m; if (!m) return;
  $('musteri').innerHTML = ART.customer(m.c.gorunus, m.mood, m.c.id);
  $('musteriAd').textContent = m.c.ad + ' · ' + m.c.rol;
  sabirCiz();
}
function sabirCiz() {
  const v = Math.max(0, S.m ? S.m.mood : 0);
  $('sabirBar').style.width = v + '%';
  $('sabirBar').style.background = v > 60 ? '#5aa85a' : v > 30 ? '#f2c14e' : '#e2513b';
}
let sonYuz = '';
function yuzGuncelle() {
  const y = S.m.mood > 66 ? 'a' : S.m.mood > 33 ? 'b' : 'c';
  if (y !== sonYuz) { sonYuz = y; musteriCiz(); }
  sabirCiz();
}
function musteriGelir() {
  sonYuz = ''; musteriCiz(); cal('zil');
  return new Promise(r => G.fromTo('#musteriKutu', { x: '120vw', rotation: 4 }, { x: 0, rotation: 0, duration: 1.1, ease: 'back.out(1.2)', onComplete: r }));
}
function musteriGider(mutlu) {
  balonKapat();
  return new Promise(r => G.to('#musteriKutu', { x: mutlu ? '-120vw' : '120vw', rotation: mutlu ? -3 : 6, duration: .9, ease: 'power2.in', onComplete: r }));
}
function kuyrukCiz() {
  const kalan = S.liste.slice(S.sira + 1, S.sira + 4);
  $('kuyruk').innerHTML = kalan.map(c => `<div class="kuyruk-kisi" style="--k:${c.gorunus.kiyafet};--t:${c.gorunus.ten}"></div>`).join('');
}

/* ---------- Konuşma balonu ---------- */
let yaziTimer;
function konus(metin, secenekler = []) {
  return new Promise(resolve => {
    const b = $('balon');
    b.hidden = false;
    G.fromTo(b, { scale: .7, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: .3, ease: 'back.out(2)' });
    const p = $('balonMetin'); p.textContent = '';
    $('secenekler').innerHTML = '';
    clearInterval(yaziTimer);
    let i = 0;
    const bitir = () => {
      clearInterval(yaziTimer); p.textContent = metin;
      $('secenekler').innerHTML = secenekler.map((s, k) => `<button data-k="${k}">${s.t}</button>`).join('');
      G.fromTo('#secenekler button', { y: 10, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: .08, duration: .25 });
      if (!secenekler.length) resolve(null);
    };
    yaziTimer = setInterval(() => { p.textContent = metin.slice(0, ++i); if (i >= metin.length) bitir(); }, 18);
    p.onclick = () => { if (i < metin.length) { i = metin.length; bitir(); } };
    $('secenekler').onclick = e => {
      const btn = e.target.closest('button'); if (!btn) return;
      cal('tik'); resolve(secenekler[+btn.dataset.k]);
    };
  });
}
function balonKapat() { clearInterval(yaziTimer); $('balon').hidden = true; }
const DEVAM = [{ t: 'Continue' }];

function moodEkle(d) {
  if (!S.m) return;
  S.m.mood = Math.max(0, Math.min(100, S.m.mood + d));
  yuzGuncelle();
  if (d) ucanYazi(d > 0 ? '+' + d : String(d), d > 0 ? '#5aa85a' : '#e2513b');
}
function ucanYazi(metin, renk) {
  const el = document.createElement('div');
  el.className = 'ucan'; el.textContent = metin; el.style.color = renk;
  $('musteriKutu').appendChild(el);
  G.fromTo(el, { y: 0, autoAlpha: 1 }, { y: -70, autoAlpha: 0, duration: 1.3, ease: 'power1.out', onComplete: () => el.remove() });
}

/* ---------- Sohbet ve sipariş ---------- */
// The tourist doesn't know drink names, so he describes the recipe instead
function tarifAnlat(k) {
  const parcalar = [...new Set(MENU[k].adimlar)].filter(a => a !== 'steam').map(a => TOOLS[a].ad.toLowerCase());
  const son = parcalar.pop();
  return 'the one with ' + (parcalar.length ? parcalar.join(', ') + ' and ' : '') + son + (MENU[k].grup === 'soguk' ? ', nice and cold' : '');
}

async function sohbet(m) {
  S.faz = 'sohbet';
  rehberGuncelle();
  const c = m.c;
  // 1) Selamlaşma
  const s = await konus(c.selam, c.secenek);
  moodEkle(s.m);
  await konus(s.c, [{ t: 'What can I get you?' }]);

  // 2) Sipariş: türüne göre
  if (c.tip === 'bilmece') {
    const b = rnd(c.bilmeceler);
    m.siparis = b.cevap;
    const yanlis = karistir(Object.keys(MENU).filter(k => k !== b.cevap)).slice(0, 2);
    const sec = await konus('"' + b.t + '"', karistir([b.cevap, ...yanlis]).map(k => ({ t: 'A ' + MENU[k].ad + '?', k })));
    if (sec.k === b.cevap) { moodEkle(15); cal('mutlu'); await konus('Ah! You understood my poem. Yes, a ' + MENU[b.cevap].ad + '.', DEVAM); }
    else { moodEkle(-15); cal('uzgun'); await konus('No, no… I meant a ' + MENU[b.cevap].ad + '. Poetry is hard.', DEVAM); }
  } else if (c.tip === 'turist') {
    const yanlis = karistir(Object.keys(MENU).filter(k => k !== m.siparis && MENU[k].grup === MENU[m.siparis].grup)).slice(0, 2);
    const sec = await konus('Uh, I don\'t know the name… I want ' + tarifAnlat(m.siparis) + '!', karistir([m.siparis, ...yanlis]).map(k => ({ t: 'You mean a ' + MENU[k].ad + '?', k })));
    if (sec.k === m.siparis) { moodEkle(15); await konus('Yes! Exactly! You speak fluent coffee! ☕', DEVAM); }
    else { moodEkle(-10); await konus('No, no… the ' + MENU[m.siparis].ad + '! (points at the menu)', DEVAM); }
  } else if (m.siparis === 'turk') {
    await konus(c.id === 'hasan' ? `A Turkish coffee, ${m.seker}, lots of foam, my child. Coffee without foam is not coffee!` : `A Turkish coffee, ${m.seker}, please. ${c.tip === 'fal' ? 'Plenty of grounds, we\'ll read the fortune!' : ''}`, DEVAM);
  } else if (c.tip === 'sanat' && MENU[m.siparis].sanat) {
    await konus(`A ${MENU[m.siparis].ad}, please! Can you draw a ${DESEN[m.desen]} on top? My camera is ready!`, DEVAM);
  } else {
    await konus(rnd([`Could I get a ${MENU[m.siparis].ad}?`, `One ${MENU[m.siparis].ad}, please!`, `Can you make me a ${MENU[m.siparis].ad}?`]), DEVAM);
  }

  // 3) Ek etkileşimler
  if (c.quiz) {
    const q = await konus(c.quiz.t, karistir(c.quiz.secenek));
    if (q.dogru) { moodEkle(20); cal('mutlu'); await konus(c.quiz.evet || 'Correct! People here really know their coffee.', DEVAM); }
    else { moodEkle(-10); await konus(c.quiz.hayir || 'Wrong. Blooming releases the CO₂ trapped in the coffee. Noted…', DEVAM); }
  }
  if (c.soru) {
    const q = await konus(c.soru.t, c.soru.secenek);
    moodEkle(q.m); m.indirim = -q.para || 0;
    await konus(q.c, DEVAM);
  }

  fisGoster();
  balonKapat();
  hazirlikBasla();
}

function fisGoster() {
  const m = S.m, r = MENU[m.siparis];
  let ek = '';
  if (m.siparis === 'turk') ek = `<b>${m.seker}</b>`;
  if (m.c.tip === 'sanat' && r.sanat) ek = `Pattern: <b>${DESEN[m.desen]}</b>`;
  $('fis').innerHTML = `<small>${m.c.ad}</small><strong>${r.ad}</strong>${ek ? `<span>${ek}</span>` : ''}<button id="tarifBtn">Show recipe</button>`;
  $('fis').hidden = false;
  G.fromTo('#fis', { y: -60, rotation: -8 }, { y: 0, rotation: -2, duration: .5, ease: 'bounce.out' });
  $('tarifBtn').onclick = () => tarifGoster(m.siparis);
}

/* ---------- Hazırlık ve sabır ---------- */
let sonZaman = 0;
function hazirlikBasla() {
  S.faz = 'hazirlik';
  document.body.classList.add('hazirlik');
  rehberGuncelle();
  sonZaman = performance.now();
  requestAnimationFrame(dongu);
}
function dongu(t) {
  if (S.faz !== 'hazirlik') return;
  const dt = Math.min(0.1, (t - sonZaman) / 1000); sonZaman = t;
  if (!S.duraklat) {
    S.m.mood -= dt * 0.55 * S.m.c.sabir * (S.modalAcik ? 0.4 : 1);
    yuzGuncelle();
    sabirsizlik();
    if (S.m.mood <= 0) { musteriKizdi(); return; }
  }
  requestAnimationFrame(dongu);
}
function sabirsizlik() {
  const m = S.m;
  if (m.mood < 40 && !m.uyari.a) { m.uyari.a = 1; minikBalon(rnd(['Is it still being made?', 'No rush… but please hurry 😅', 'Is that my coffee I smell?'])); }
  if (m.mood < 18 && !m.uyari.b) { m.uyari.b = 1; minikBalon(rnd(['I\'ve really been waiting a while…', 'I think I\'m going to leave…', 'I\'m looking at the clock, you know!'])); }
}
function minikBalon(metin) {
  const b = $('balon'); b.hidden = false;
  $('balonMetin').textContent = metin; $('secenekler').innerHTML = '';
  G.fromTo(b, { scale: .7, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: .3 });
  clearTimeout(minikBalon.t);
  minikBalon.t = setTimeout(() => { if (S.faz === 'hazirlik') balonKapat(); }, 2600);
}
async function musteriKizdi() {
  S.faz = 'sonuc'; document.body.classList.remove('hazirlik');
  modalKapat();
  cal('uzgun');
  S.istatistik.giden++;
  await konus(rnd(['I can\'t wait this long! I\'m going somewhere else.', 'Sorry, I\'m out of time.']), [{ t: 'I\'m so sorry…' }]);
  await musteriGider(false);
  bardakSifirla(false);
  ilerle();
}

/* ---------- Bardak ve katmanlar ---------- */
function bardakSec(k) {
  if (S.faz !== 'hazirlik') return bilgi('Listen to the customer first!');
  if (S.adimlar.length) return bilgi('There\'s coffee in the cup. Press "Empty" first.');
  S.bardak = k; cal('tik');
  $('bardak').innerHTML = ART.cup(k);
  document.querySelectorAll('.bardak-btn').forEach(b => b.classList.toggle('secili', b.dataset.cup === k));
  G.fromTo('#bardak svg', { y: -40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .45, ease: 'bounce.out' });
  rehberGuncelle();
}
function bardakSifirla(animasyon) {
  const bitir = () => {
    S.bardak = null; S.adimlar = []; S.kalite = []; S.hacim = 0; S.seker = null; S.sanat = null; S.sutSicak = false;
    $('bardak').innerHTML = '<p class="bos">Pick a cup from the shelf</p>';
    $('adimLog').innerHTML = '';
    document.querySelectorAll('.bardak-btn').forEach(b => b.classList.remove('secili'));
    rehberGuncelle();
  };
  if (animasyon && S.bardak) G.to('#bardak svg', { rotation: 100, x: 120, autoAlpha: 0, duration: .5, onComplete: bitir });
  else bitir();
}
function katmanEkle(key) {
  const g = ART.CUP_GEO[S.bardak], kap = CUPS[S.bardak].kap, svg = document.querySelector('#bardak svg');
  const t = TOOLS[key];
  if (!t.hacim) return;
  const h = t.hacim / kap * g.h;
  const altY = g.y + g.h - S.hacim / kap * g.h;   // mevcut sıvının üstü
  if (key !== 'ice') S.hacim += t.hacim;           // buz sıvının içinde durur, seviyeyi yükseltmez
  const ns = 'http://www.w3.org/2000/svg';
  const grp = svg.querySelector('.katmanlar');

  // Döküş akışı
  if (!['ice', 'icecream', 'foam'].includes(key)) {
    const akis = document.createElementNS(ns, 'rect');
    akis.setAttribute('x', 76); akis.setAttribute('y', 0); akis.setAttribute('width', key === 'shot' || key === 'ristretto' ? 5 : 8);
    akis.setAttribute('height', Math.max(0, altY)); akis.setAttribute('fill', t.renk); akis.setAttribute('rx', 3);
    svg.insertBefore(akis, svg.querySelector('.buhar'));
    G.fromTo(akis, { scaleY: 0, transformOrigin: '50% 0%' }, { scaleY: 1, duration: .35, yoyo: true, repeat: 1, repeatDelay: .5, onComplete: () => akis.remove() });
  }

  if (key === 'ice') {
    // Buz küpleri düşer
    const ust = svg.querySelector('.ustluk');
    for (let i = 0; i < 4; i++) {
      const r = document.createElementNS(ns, 'rect');
      const x = g.x + 8 + Math.random() * (g.w - 34), y = g.y + g.h - 24 - Math.random() * (g.h * 0.5);
      r.setAttribute('x', x); r.setAttribute('y', y); r.setAttribute('width', 20); r.setAttribute('height', 20); r.setAttribute('rx', 4);
      r.setAttribute('fill', 'rgba(230,248,251,.75)'); r.setAttribute('stroke', '#9fd3e6'); r.setAttribute('stroke-width', 2);
      ust.appendChild(r);
      G.fromTo(r, { y: -180, rotation: Math.random() * 90 }, { y: 0, rotation: Math.random() * 30 - 15, transformOrigin: '50% 50%', duration: .6 + i * .08, ease: 'bounce.out' });
    }
    return;
  }
  const r = document.createElementNS(ns, 'rect');
  r.setAttribute('x', g.x - 10); r.setAttribute('width', g.w + 20);
  r.setAttribute('y', altY - h); r.setAttribute('height', h + 1); r.setAttribute('fill', t.renk);
  grp.appendChild(r);
  G.fromTo(r, { attr: { y: altY, height: 0 } }, { attr: { y: altY - h, height: h + 1 }, duration: .8, delay: .25, ease: 'power2.out' });

  // Köpük ve krema kabarcıkları
  if (key === 'foam' || key === 'shot' || key === 'ristretto' || key === 'icecream') {
    for (let i = 0; i < 6; i++) {
      const c = document.createElementNS(ns, 'circle');
      c.setAttribute('cx', g.x + 6 + Math.random() * (g.w - 12)); c.setAttribute('cy', altY - h + 3 + Math.random() * 4);
      c.setAttribute('r', key === 'foam' ? 3 + Math.random() * 4 : 1.5 + Math.random() * 2);
      c.setAttribute('fill', key === 'foam' ? '#ffffff' : key === 'icecream' ? '#fffdf5' : '#c58b55');
      grp.appendChild(c);
      G.fromTo(c, { autoAlpha: 0 }, { autoAlpha: 1, delay: .9, duration: .4 });
    }
  }
  if (S.hacim > kap + 0.6) { bilgi('The cup is overflowing!'); G.fromTo(svg, { x: -6 }, { x: 0, duration: .4, ease: 'elastic.out(1,.2)' }); }
  buharGuncelle();
}
function buharGuncelle() {
  const svg = document.querySelector('#bardak svg'); if (!svg) return;
  const sicak = S.adimlar.some(a => ['shot', 'ristretto', 'water', 'filter', 'milk', 'cezve', 'v60', 'chemex'].includes(a)) && !S.adimlar.includes('ice');
  const b = svg.querySelector('.buhar');
  if (!sicak || b.childElementCount) return;
  const g = ART.CUP_GEO[S.bardak];
  b.innerHTML = [0, 1, 2].map(i => `<path d="M${64 + i * 14} ${g.y - 6} q-8 -12 0 -22 t0 -22" stroke="rgba(255,255,255,.75)" stroke-width="4" fill="none" stroke-linecap="round"/>`).join('');
  b.querySelectorAll('path').forEach((p, i) => G.fromTo(p, { y: 6, autoAlpha: 0 }, { y: -16, autoAlpha: 1, duration: 1.6, repeat: -1, delay: i * .4, ease: 'sine.inOut', yoyo: true }));
}
function logla(metin, iyi = true) {
  const li = document.createElement('li');
  li.textContent = metin; if (!iyi) li.className = 'kotu';
  $('adimLog').appendChild(li);
  $('adimLog').scrollTop = 1e6;
}
let bilgiTimer;
function bilgi(metin) {
  const el = $('bilgi'); el.textContent = metin; el.hidden = false;
  G.fromTo(el, { y: 20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .25 });
  clearTimeout(bilgiTimer); bilgiTimer = setTimeout(() => G.to(el, { autoAlpha: 0, duration: .3, onComplete: () => el.hidden = true }), 1800);
}

/* ---------- Araç kullanımı ---------- */
let mesgul = false;
async function aracKullan(key) {
  if (S.faz !== 'hazirlik') return bilgi('No order yet.');
  if (!S.bardak) return bilgi('Pick a cup from the shelf first.');
  if (mesgul) return;
  mesgul = true;
  const t = TOOLS[key];
  let q = 1;
  if (key === 'milk' && !S.sutSicak) { bilgi('The milk is cold! "Steam the milk" first.'); q = 0.4; }
  if (t.mini === 'shot' || t.mini === 'ristretto') q = await miniShot(key === 'ristretto');
  else if (t.mini === 'steam') q = await miniBuhar();
  else if (t.mini === 'cezve') q = await miniCezve();
  else if (t.mini === 'pour') q = await miniDemleme(key);
  if (q === null) { mesgul = false; return; }   // vazgeçildi
  if (key === 'steam') S.sutSicak = true;
  S.adimlar.push(key); S.kalite.push(q);
  logla(t.ad + (q < 0.6 ? ' (weak)' : q < 0.9 ? ' (good)' : ' (perfect)'), q >= 0.6);
  const sesi = { shot: 'espresso', ristretto: 'espresso', ice: 'buz', foam: 'buhar', steam: null, cezve: null }[key];
  if (sesi !== null) cal(sesi || 'dokus', 1100);
  katmanEkle(key);
  await bekle(350);
  mesgul = false;
  rehberGuncelle();
  // Kararsız müşteri: iki adımdan sonra fikrini değiştirir!
  if (S.m.c.tip === 'kararsiz' && S.adimlar.length === Math.min(2, MENU[S.m.siparis].adimlar.length) && !S.m.degisti) kararsizOlay();
}

async function kararsizOlay() {
  S.m.degisti = true; S.duraklat = true;
  const yeni = rnd(Object.keys(MENU).filter(k => k !== S.m.siparis));
  const s = await konus(`Sorry, sorry! Actually… could it be a ${MENU[yeni].ad} instead? I think I'd like that more?`, [
    { t: `Sure, starting over with a ${MENU[yeni].ad}!`, d: true },
    { t: `I've already started your ${MENU[S.m.siparis].ad}. It'll be great, promise!`, d: false }
  ]);
  if (s.d) { S.m.siparis = yeni; moodEkle(15); bardakSifirla(true); fisGoster(); await konus('You\'re amazing! I promise that\'s the last change… maybe.', DEVAM); }
  else { moodEkle(-5); await konus(`OK, OK, ${MENU[S.m.siparis].ad} it is. I trust the universe.`, DEVAM); }
  balonKapat(); S.duraklat = false;
}

/* ---------- Mini oyunlar (modal) ---------- */
function modalAc(html) {
  S.modalAcik = true;
  $('modalKutu').innerHTML = html; $('modal').hidden = false;
  G.fromTo('#modalKutu', { y: 40, autoAlpha: 0, scale: .96 }, { y: 0, autoAlpha: 1, scale: 1, duration: .35, ease: 'back.out(1.6)' });
}
function modalKapat() { S.modalAcik = false; $('modal').hidden = true; $('modalKutu').innerHTML = ''; }

// Ortak: "dolan çubuk" zamanlama oyunu. hedef: [min,max] (0–100)
function zamanlama({ baslik, aciklama, birim, olcek, hedef, sure, basla, dur, gorsel, ses }) {
  return new Promise(resolve => {
    modalAc(`<h3>${baslik}</h3><p>${aciklama}</p>
      <div class="mini-gorsel">${gorsel || ''}</div>
      <div class="olcer"><div class="hedef" style="left:${hedef[0]}%;width:${hedef[1] - hedef[0]}%"></div><div class="dolum" id="dolum"></div><span id="olcDeger">0 ${birim}</span></div>
      <div class="mini-btns"><button class="ana" id="miniBtn">${basla}</button><button id="vazgec">Cancel</button></div><p class="sonuc" id="miniSonuc"></p>`);
    let v = 0, calisiyor = false, raf, sesId, bitti = false;
    const guncelle = () => { $('dolum').style.width = Math.min(100, v) + '%'; $('olcDeger').textContent = Math.round(v * olcek) + ' ' + birim; };
    const adim = (t0) => (t) => {
      v = (t - t0) / (sure * 1000) * 100; guncelle();
      if (v >= 100) return durdur();
      raf = requestAnimationFrame(adim(t0));
    };
    const durdur = () => {
      if (bitti) return; bitti = true;
      cancelAnimationFrame(raf); if (sesId != null && SES[ses]) SES[ses].stop(sesId);
      let q;
      if (v >= hedef[0] && v <= hedef[1]) q = 1;
      else { const uzak = v < hedef[0] ? hedef[0] - v : v - hedef[1]; q = Math.max(0.15, 1 - uzak / 30); }
      $('miniSonuc').textContent = q === 1 ? 'Perfect!' : v < hedef[0] ? 'A little early…' : 'A little late…';
      $('miniSonuc').className = 'sonuc ' + (q === 1 ? 'iyi' : 'kotu');
      cal(q === 1 ? 'mutlu' : 'tik');
      $('miniBtn').disabled = true;
      setTimeout(() => { modalKapat(); resolve(q); }, 900);
    };
    $('miniBtn').onclick = () => {
      if (!calisiyor) { calisiyor = true; $('miniBtn').textContent = dur; sesId = cal(ses); raf = requestAnimationFrame(adim(performance.now())); }
      else durdur();
    };
    $('vazgec').onclick = () => { cancelAnimationFrame(raf); if (sesId != null && SES[ses]) SES[ses].stop(sesId); bitti = true; modalKapat(); resolve(null); };
  });
}

// Espresso: öğüt → sıkıştır → demle
async function miniShot(ristretto) {
  const hazir = await new Promise(resolve => {
    modalAc(`<h3>${ristretto ? 'Ristretto' : 'Espresso'} prep</h3><p>In order: grind the beans, tamp them into the portafilter, then pull the shot.</p>
      <div class="mini-gorsel">${ART.grinderScene()}</div>
      <div class="mini-btns"><button class="ana" id="ogut">1 · Grind</button><button id="tamp" disabled>2 · Tamp</button><button id="vazgec">Cancel</button></div>`);
    $('ogut').onclick = () => {
      cal('degirmen', 1100); $('ogut').disabled = true;
      G.fromTo('#telveYigin', { scaleY: 0, transformOrigin: '50% 100%' }, { scaleY: 1, duration: 1.1, ease: 'power1.out', onComplete: () => $('tamp').disabled = false });
      G.fromTo('#degirmenSap', { rotation: 0, transformOrigin: '50% 50%' }, { rotation: 720, duration: 1.1 });
    };
    $('tamp').onclick = () => {
      cal('tik'); $('tamp').disabled = true;
      G.timeline().to('#tamper', { y: 22, duration: .25, ease: 'power2.in' }).to('#telveYigin', { scaleY: .6, duration: .2 }, '<.15').to('#tamper', { y: 0, duration: .3 }).call(() => resolve(true));
    };
    $('vazgec').onclick = () => { modalKapat(); resolve(false); };
  });
  if (!hazir) return null;
  return zamanlama({
    baslik: 'Extraction time', aciklama: ristretto ? 'A ristretto is pulled short: stop at 15–20 seconds.' : 'The ideal espresso takes 25–30 seconds. Stop in the green zone!',
    birim: 's', olcek: 0.4, hedef: ristretto ? [37.5, 50] : [62.5, 75], sure: 4.2,
    basla: 'Start the shot', dur: 'Stop!', ses: 'espresso', gorsel: ART.machineScene()
  });
}
// Süt buharı: 55–65 °C
function miniBuhar() {
  return zamanlama({
    baslik: 'Steam the milk', aciklama: 'Open the steam wand and close it when the thermometer reads 55–65 °C. Any hotter and the milk burns!',
    birim: '°C', olcek: 0.85, hedef: [64.7, 76.5], sure: 3.6, basla: 'Open steam', dur: 'Close!', ses: 'buhar',
    gorsel: ART.steamScene()
  });
}

// Türk kahvesi: şeker seç → iki kez köpük kabart
async function miniCezve() {
  const seker = await new Promise(resolve => {
    modalAc(`<h3>At the cezve</h3><p>Cold water and very fine Turkish coffee are in the copper cezve. Now the sugar: check the order!</p>
      <div class="mini-btns">${SEKER.map(s => `<button data-s="${s}">${s}</button>`).join('')}</div><div class="mini-btns"><button id="vazgec">Cancel</button></div>`);
    $('modalKutu').querySelectorAll('[data-s]').forEach(b => b.onclick = () => { cal('tik'); resolve(b.dataset.s); });
    $('vazgec').onclick = () => { modalKapat(); resolve(null); };
  });
  if (!seker) return null;
  S.seker = seker;
  const turlar = [];
  for (const [i, etiket] of [['1', 'Spoon the foam into the cup'], ['2', 'Pour the rest']].entries()) {
    const q = await new Promise(resolve => {
      modalAc(`<h3>The foam is rising · ${i + 1}/2</h3><p>${i === 0 ? 'Low flame. Take it off when the foam reaches the line, and don\'t let it boil over!' : 'Back on the flame. When it rises once more, pour the rest.'}</p>
        <div class="mini-gorsel">${ART.cezveScene()}</div>
        <div class="mini-btns"><button class="ana" id="al">${etiket}</button></div><p class="sonuc" id="miniSonuc"></p>`);
      cal('fokur');
      let bitti = false, seviye = 0;
      const tw = G.fromTo('#kopuk', { attr: { y: 120 } }, { attr: { y: 12 }, duration: 3.4, ease: 'power1.in',
        onUpdate: function () { seviye = this.progress ? this.progress() : 0; },
        onComplete: () => { if (!bitti) { bitti = true; $('miniSonuc').textContent = 'It boiled over! Coffee all over the stove…'; $('miniSonuc').className = 'sonuc kotu'; setTimeout(() => resolve(0.2), 900); } } });
      $('al').onclick = () => {
        if (bitti) return; bitti = true; tw && tw.kill && tw.kill();
        // Hedef: köpük çizgiye yakın (ilerleme ~0.75–0.92)
        const q = seviye >= 0.75 && seviye <= 0.93 ? 1 : Math.max(0.25, 1 - Math.abs(seviye - 0.84) * 3);
        $('miniSonuc').textContent = q === 1 ? 'Perfect foam!' : seviye < 0.75 ? 'Too early, not much foam.' : 'That almost boiled over!';
        $('miniSonuc').className = 'sonuc ' + (q === 1 ? 'iyi' : 'kotu'); cal(q === 1 ? 'mutlu' : 'tik');
        setTimeout(() => resolve(q), 800);
      };
    });
    turlar.push(q);
  }
  modalKapat();
  let q = (turlar[0] + turlar[1]) / 2;
  if (seker !== S.m.seker) { q *= 0.6; logla('Wrong sugar: ' + seker, false); }
  return q;
}

// V60 / Chemex: kâğıdı ıslat → kahve → bloom (30–45 sn) → spiral döküş
async function miniDemleme(key) {
  const adimlar = await new Promise(resolve => {
    modalAc(`<h3>${key === 'v60' ? 'V60' : 'Chemex'} pour-over</h3><p>Pour-over is a slow ritual. Go step by step.</p>
      <div class="mini-gorsel">${ART.pourScene(key)}</div>
      <div class="mini-btns"><button class="ana" id="d1">1 · Rinse the paper</button><button id="d2" disabled>2 · Add the coffee</button><button id="d3" disabled>3 · Bloom pour</button><button id="vazgec">Cancel</button></div>`);
    $('d1').onclick = () => { cal('dokus', 700); $('d1').disabled = true; G.to('#kagit', { opacity: 1, duration: .6 }); G.fromTo('#suAkis', { opacity: 0 }, { opacity: 1, yoyo: true, repeat: 1, duration: .5 }); G.fromTo('#ibrik', { rotation: 0 }, { rotation: -8, transformOrigin: '100% 100%', yoyo: true, repeat: 1, duration: .5, onComplete: () => $('d2').disabled = false }); };
    $('d2').onclick = () => { cal('tik'); $('d2').disabled = true; G.to('#telve', { opacity: 1, duration: .5, onComplete: () => $('d3').disabled = false }); };
    $('d3').onclick = () => { cal('dokus', 600); $('d3').disabled = true; G.fromTo('#suAkis', { opacity: 0 }, { opacity: 1, yoyo: true, repeat: 1, duration: .6 }); G.to('#telve', { scale: 1.12, transformOrigin: '50% 100%', duration: .8 }); G.to('#demlenen', { attr: { y: 128, height: 22 }, duration: 1.2, onComplete: () => resolve(true) }); };
    $('vazgec').onclick = () => { modalKapat(); resolve(false); };
  });
  if (!adimlar) return null;
  const q = await zamanlama({
    baslik: 'Bloom: wait and watch', aciklama: 'The coffee is puffing up and releasing gas. Start the main pour between 30 and 45 seconds!',
    birim: 's', olcek: 0.6, hedef: [50, 75], sure: 4.5, basla: 'Start the bloom timer', dur: 'Start the main pour!', ses: null,
    gorsel: ART.bloomScene(key)
  });
  if (q === null) return null;
  // Spiral döküş: üç tur
  await new Promise(resolve => {
    modalAc(`<h3>Spiral pour</h3><p>From the centre outwards in gentle circles: pour three times.</p>
      <div class="mini-gorsel"><svg viewBox="0 0 160 160"><circle cx="80" cy="80" r="62" fill="#6b4226"/><path id="spiral" d="M80 80 m0 -8 a8 8 0 1 1 -1 0 m1 -12 a20 20 0 1 1 -1 0 m1 -14 a34 34 0 1 1 -1 0 m1 -14 a48 48 0 1 1 -1 0" stroke="#e8c69a" stroke-width="4" fill="none" stroke-dasharray="600" stroke-dashoffset="600"/></svg></div>
      <div class="mini-btns"><button class="ana" id="spBtn">Pour (0/3)</button></div>`);
    let n = 0;
    $('spBtn').onclick = () => {
      n++; cal('dokus', 600); $('spBtn').textContent = `Pour (${n}/3)`;
      G.to('#spiral', { strokeDashoffset: 600 - n * 200, duration: .6 });
      if (n >= 3) { $('spBtn').disabled = true; setTimeout(() => { modalKapat(); resolve(); }, 700); }
    };
  });
  return q;
}

// Latte sanatı: deseni seç, sonra sallanan sürahiyi ortada durdur
function miniSanat() {
  return new Promise(resolve => {
    modalAc(`<h3>Latte art</h3><p>Which pattern did ${S.m.c.ad} ask for? Pick it, then pour when the pitcher is right in the middle.</p>
      <div class="desenler">${['kalp', 'lale', 'rozet'].map(d => `<button data-d="${d}">${desenSVG(d, 60)}<span>${DESEN[d]}</span></button>`).join('')}</div>
      <div class="olcer"><div class="hedef" style="left:42%;width:16%"></div><div class="isaret" id="isaret"></div></div>
      <div class="mini-btns"><button class="ana" id="sanatDok" disabled>Pour!</button></div><p class="sonuc" id="miniSonuc"></p>`);
    let desen = null;
    const tw = G.fromTo('#isaret', { left: '0%' }, { left: '96%', duration: .9, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    $('modalKutu').querySelectorAll('[data-d]').forEach(b => b.onclick = () => {
      desen = b.dataset.d; cal('tik'); $('sanatDok').disabled = false;
      $('modalKutu').querySelectorAll('[data-d]').forEach(x => x.classList.toggle('secili', x === b));
    });
    $('sanatDok').onclick = () => {
      tw && tw.pause && tw.pause();
      const sol = parseFloat($('isaret').style.left) || 48;
      const zaman = Math.max(0, 1 - Math.abs(sol - 48) / 40);
      const q = (desen === S.m.desen ? 0.6 : 0.1) + 0.4 * zaman;
      $('miniSonuc').textContent = desen === S.m.desen ? (zaman > .7 ? 'Flawless pattern!' : 'Right pattern, but it slid a little.') : 'Hmm, that wasn\'t the pattern she asked for…';
      $('miniSonuc').className = 'sonuc ' + (q > .7 ? 'iyi' : 'kotu');
      S.sanat = desen; desenCiz(desen, zaman);
      setTimeout(() => { modalKapat(); resolve(q); }, 1000);
    };
  });
}
function desenSVG(d, s) {
  const yol = {
    kalp: '<path d="M30 46 Q8 30 14 18 Q22 6 30 18 Q38 6 46 18 Q52 30 30 46 Z" fill="#fffaf1"/>',
    lale: '<path d="M30 48 Q14 40 18 30 Q30 36 42 30 Q46 40 30 48 Z M30 30 Q16 24 20 14 Q30 20 40 14 Q44 24 30 30 Z" fill="#fffaf1"/><path d="M30 48 L30 54" stroke="#fffaf1" stroke-width="3"/>',
    rozet: '<path d="M30 8 L30 52" stroke="#fffaf1" stroke-width="3"/>' + [12, 20, 28, 36, 44].map((y, i) => `<path d="M${30 - 18 + i * 2} ${y} Q30 ${y + 8} ${30 + 18 - i * 2} ${y}" stroke="#fffaf1" stroke-width="4" fill="none"/>`).join('')
  }[d];
  return `<svg viewBox="0 0 60 60" width="${s}" height="${s}"><circle cx="30" cy="30" r="29" fill="#b9814f"/>${yol}</svg>`;
}
function desenCiz(d, zaman) {
  const svg = document.querySelector('#bardak svg'); if (!svg) return;
  const g = ART.CUP_GEO[S.bardak];
  const ust = g.y + g.h - S.hacim / CUPS[S.bardak].kap * g.h;
  const el = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  el.innerHTML = `<ellipse cx="80" cy="${ust + 2}" rx="${g.w / 2 - 2}" ry="9" fill="#c89466"/>` +
    `<g transform="translate(${80 - 14 + (1 - zaman) * 10} ${ust - 12}) scale(.47 .4)">${desenSVG(d, 60).replace(/<svg[^>]*>|<\/svg>/g, '').replace('<circle cx="30" cy="30" r="29" fill="#b9814f"/>', '')}</g>`;
  svg.insertBefore(el, svg.querySelector('.buhar'));
  G.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: .6 });
}

/* ---------- Servis ve değerlendirme ---------- */
async function servisEt() {
  if (S.faz !== 'hazirlik') return bilgi('There\'s no order to serve.');
  if (!S.bardak || !S.adimlar.length) return bilgi('The cup is empty!');
  if (mesgul) return;
  const m = S.m, r = MENU[m.siparis];
  // Latte sanatı isteyen müşteri
  if (m.c.tip === 'sanat' && r.sanat && S.sanat === null) {
    S.kalite.push(await miniSanat());
  }
  S.faz = 'sonuc'; document.body.classList.remove('hazirlik');
  if (S.rehberAktif) { S.rehberAktif = false; S.rehberBitti = true; }
  rehberGuncelle();
  balonKapat();
  const sonuc = degerlendir();
  // Bardak müşteriye kayar
  await new Promise(res => G.to('#bardak svg', { y: -120, scale: .6, autoAlpha: 0, duration: .6, ease: 'power2.in', onComplete: res }));

  const yildiz = sonuc.puan >= 85 ? 3 : sonuc.puan >= 60 ? 2 : sonuc.puan >= 35 ? 1 : 0;
  moodEkle(yildiz * 18 - 22);
  const fiyat = r.fiyat * (1 - (m.indirim || 0));
  const bahsis = yildiz ? Math.round(r.fiyat * 0.04 * yildiz * (m.mood / 60)) : 0;
  const odenen = yildiz ? fiyat + bahsis : 0;
  S.kasa += odenen; S.istatistik.servis++; S.istatistik.yildiz += yildiz; S.istatistik.bahsis += bahsis;
  if (!S.istatistik.enIyi || sonuc.puan > S.istatistik.enIyi.puan) S.istatistik.enIyi = { ad: m.c.ad, icecek: r.ad, puan: sonuc.puan };
  cal(yildiz >= 2 ? 'mutlu' : 'uzgun');
  if (odenen) { setTimeout(() => cal('para'), 500); paraUcur(odenen); }
  hudGuncelle();

  const yorum = yildiz >= 2 ? m.c.sonra.mutlu : m.c.sonra.uzgun;
  await konus(`${'★'.repeat(yildiz)}${'☆'.repeat(3 - yildiz)}  ${yorum}`, [{ t: sonuc.notlar.length ? 'See feedback' : 'Thank you!' }]);
  if (sonuc.notlar.length) await konus('Barista notes: ' + sonuc.notlar.join(' · ') + (odenen ? ` — Paid: ${tl(odenen)}` : ' — Left without paying.'), DEVAM);
  else if (odenen) await konus(`That's ${tl(fiyat)}, plus a ${tl(bahsis)} tip. Have a lovely day!`, DEVAM);

  if (m.c.tip === 'elestirmen') await elestirmenOlayi(yildiz);
  if (yildiz >= 1) await tatliTeklifi(m);
  if (m.c.tip === 'fal' && m.siparis === 'turk' && yildiz >= 1) await falOlayi();
  if (m.c.tip === 'muzisyen' && yildiz >= 1) await muzisyenOlayi();
  await musteriGider(yildiz >= 1);
  bardakSifirla(false);
  ilerle();
}

function degerlendir() {
  const r = MENU[S.m.siparis];
  let puan = 100; const notlar = [];
  if (S.bardak !== r.bardak) { puan -= 15; notlar.push(`should be served in: ${CUPS[r.bardak].ad.toLowerCase()}`); }
  const say = a => a.reduce((o, k) => (o[k] = (o[k] || 0) + 1, o), {});
  const var_ = say(S.adimlar), ist = say(r.adimlar);
  let farkVar = false;
  new Set([...Object.keys(var_), ...Object.keys(ist)]).forEach(k => {
    const d = (var_[k] || 0) - (ist[k] || 0);
    if (d) { farkVar = true; puan -= Math.abs(d) * 18; notlar.push(d < 0 ? `missing: ${TOOLS[k].ad}${-d > 1 ? ' ×' + (-d) : ''}` : `extra: ${TOOLS[k].ad}${d > 1 ? ' ×' + d : ''}`); }
  });
  if (!farkVar && S.adimlar.join() !== r.adimlar.join()) { puan -= 8; notlar.push('wrong order (ideal: ' + r.adimlar.map(k => TOOLS[k].ad).join(' → ') + ')'); }
  if (S.m.siparis === 'turk' && S.seker && S.seker !== S.m.seker) notlar.push(`sugar: ${S.m.seker} was ordered`);
  const q = S.kalite.length ? S.kalite.reduce((a, b) => a + b, 0) / S.kalite.length : 0;
  puan -= (1 - q) * 35;
  if (q < 0.7) notlar.push('technique needs work');
  return { puan: Math.max(0, Math.round(puan)), notlar };
}

function paraUcur(miktar) {
  const el = document.createElement('div');
  el.className = 'para-ucan'; el.textContent = '+' + tl(miktar);
  document.body.appendChild(el);
  const hedef = $('kasa').getBoundingClientRect();
  G.fromTo(el, { left: '50%', top: '45%', scale: 1.4, autoAlpha: 1 },
    { left: hedef.left, top: hedef.top, scale: .6, autoAlpha: .2, duration: 1.1, ease: 'power2.in', onComplete: () => { el.remove(); G.fromTo('#kasa', { scale: 1.3 }, { scale: 1, duration: .4 }); } });
}

/* ---------- Özel olaylar ---------- */
const FAL = {
  kus: 'A bird: good news is on its way!', yol: 'A road: a journey is waiting at your door!',
  kalp: 'A heart: someone is thinking about you…', balik: 'A fish: luck and plenty are coming!',
  anahtar: 'A key: a door that closed will open again.', yildiz: 'A star: the wish you made will come true!'
};
async function falOlayi() {
  await konus('Now for the main event! I turned the cup over and it has cooled. Come on, master, read my fortune!', [{ t: 'Lift the cup' }]);
  balonKapat();
  const tum = karistir(Object.keys(FAL)), var_ = tum.slice(0, 3), yok = tum[3];
  const secim = await new Promise(resolve => {
    modalAc(`<h3>Coffee fortune</h3><p>Look closely at the grounds. What do you see?</p><div class="mini-gorsel fal" id="falFincan">${ART.fal(var_)}</div>
      <div class="mini-btns dikey">${karistir([...var_.slice(0, 2), yok]).map(k => `<button data-f="${k}">${FAL[k]}</button>`).join('')}</div>`);
    G.fromTo('#falFincan svg', { rotation: 180, scale: .5 }, { rotation: 0, scale: 1, duration: 1, ease: 'back.out(1.4)' });
    $('modalKutu').querySelectorAll('[data-f]').forEach(b => b.onclick = () => { modalKapat(); resolve(b.dataset.f); });
  });
  if (secim === yok) { moodEkle(-5); await konus('Where is that, dear? I can\'t see it. You must be new at this, hehe!', DEVAM); }
  else { moodEkle(15); cal('mutlu'); S.kasa += 40; hudGuncelle(); paraUcur(40); await konus('Oh yes, yes, I see it! You know what you\'re doing. Here, a little something for the reading!', DEVAM); }
}

async function kediOlayi() {
  $('kedi').innerHTML = ART.cat(); $('kedi').hidden = false;
  cal('miyav');
  await new Promise(r => G.fromTo('#kedi', { x: '-40vw' }, { x: 0, duration: 1.4, ease: 'power1.out', onComplete: r }));
  const s = await konusKedi();
  if (s === 'sev') { cal('miyav'); S.kediBonus = 15; bilgi('Bulut is purring. The next customer will arrive in a good mood!'); }
  if (s === 'mama') { S.kasa -= 10; hudGuncelle(); S.kediBonus = 25; cal('miyav'); bilgi('Bulut ate his treat and everyone adored it!'); }
  await bekle(700);
  await new Promise(r => G.to('#kedi', { x: '120vw', duration: 1.4, ease: 'power1.in', onComplete: r }));
  $('kedi').hidden = true;
}
function konusKedi() {
  return new Promise(resolve => {
    modalAc(`<h3>Bulut wandered in!</h3><p>The café cat is sitting on the edge of the counter, staring at you. What do you do?</p>
      <div class="mini-gorsel">${ART.cat()}</div>
      <div class="mini-btns"><button class="ana" data-k="sev">Pet him</button><button data-k="mama">Give a treat (₺10)</button><button data-k="yok">Back to work</button></div>`);
    $('modalKutu').querySelectorAll('[data-k]').forEach(b => b.onclick = () => { modalKapat(); resolve(b.dataset.k); });
  });
}


/* ---------- Upselling a dessert from the pastry case ---------- */
async function tatliTeklifi(m) {
  const secenek = karistir(Object.keys(DESSERTS)).slice(0, 2);
  const s = await konus('(glances at the pastry case on the counter)', [
    ...secenek.map(k => ({ t: `Offer a ${DESSERTS[k].ad} (${tl(DESSERTS[k].fiyat)})`, k })),
    { t: 'Just say goodbye', k: null }
  ]);
  if (!s.k) return;
  const sever = m.c.tatli || [];
  const alir = sever.includes(s.k) || (sever.length && Math.random() < .5);
  if (alir) {
    const d = DESSERTS[s.k];
    S.kasa += d.fiyat; S.istatistik.tatli++; S.istatistik.tatliPara += d.fiyat;
    moodEkle(8); cal('para'); paraUcur(d.fiyat); hudGuncelle();
    await konus(sever.includes(s.k) ? rnd(['That\'s my favourite! How did you know?', 'Oh yes, I can\'t say no to that!', 'You read my mind. Yes, please!']) : 'Hmm… why not, I deserve a treat today!', DEVAM);
  } else if (!sever.length) {
    await konus(rnd(['No sweets for me, thanks. I\'m keeping it simple.', 'That looks lovely, but I don\'t eat sugar. Thanks though!']), DEVAM);
  } else {
    await konus(`Not that one, thanks. Maybe a ${DESSERTS[rnd(sever)].ad} next time!`, DEVAM);
  }
}

/* ---------- The street musician plays a song ---------- */
async function muzisyenOlayi() {
  const s = await konus('Can I play a song for your café? On the house!', [{ t: 'Please do! 🎸', e: true }, { t: 'Maybe another time', e: false }]);
  if (!s.e) return;
  cal('mutlu');
  for (let i = 0; i < 8; i++) {
    const el = document.createElement('div');
    el.className = 'nota'; el.textContent = i % 2 ? '♪' : '♫';
    el.style.left = (10 + Math.random() * 70) + '%';
    document.querySelector('.sahne').appendChild(el);
    G.fromTo(el, { y: 0, autoAlpha: 0, rotation: -20 }, { y: -160, autoAlpha: 1, rotation: 20, duration: 2.2, delay: i * .2, ease: 'sine.out', onComplete: () => el.remove() });
  }
  S.kediBonus = 20;
  await konus('(plays an old Black Sea melody; everyone in the café starts humming)', DEVAM);
  bilgi('What a song! The next guest will arrive in a great mood.');
}

/* ---------- The quiet guest was a food critic ---------- */
async function elestirmenOlayi(yildiz) {
  const yorum = yildiz === 3 ? 'Five stars. Expect a queue at your door next week.' : yildiz === 2 ? 'A solid three-star review: good, but not legendary.' : 'I\'m afraid the review won\'t be kind.';
  await konus(`(closes the notebook) I should tell you: I write for "Coastal Tastes" magazine. ${yorum}`, DEVAM);
  if (yildiz === 3) { S.kasa += 200; hudGuncelle(); paraUcur(200); cal('mutlu'); bilgi('Great review! +₺200 from new customers.'); }
}

/* ---------- First-guest guide: highlights the next step ---------- */
const SEKME_AD = Object.fromEntries(TOOL_TABS.map(t => [t.id, t.ad]));
function rehberGuncelle() {
  document.querySelectorAll('.parla').forEach(e => e.classList.remove('parla'));
  const kutu = $('rehber');
  if (!S.rehberAktif || !S.m) { kutu.hidden = true; return; }
  let metin = '', hedef = null;
  if (S.faz === 'sohbet') metin = 'Guide: answer in the speech bubble. Friendly answers keep the guest patient.';
  else if (S.faz === 'hazirlik') {
    const r = MENU[S.m.siparis];
    if (!S.bardak) { metin = `Step 1 · Pick the ${CUPS[r.bardak].ad.toLowerCase()} from the shelf.`; hedef = `.bardak-btn[data-cup="${r.bardak}"]`; }
    else if (S.bardak !== r.bardak) { metin = `Wrong cup! Press "Empty", then pick the ${CUPS[r.bardak].ad.toLowerCase()}.`; hedef = '#dokBtn'; }
    else if (S.adimlar.length < r.adimlar.length) {
      const k = r.adimlar[S.adimlar.length], n = S.adimlar.length + 2;
      if (S.tab !== TOOLS[k].kat) { metin = `Step ${n} · Open the "${SEKME_AD[TOOLS[k].kat]}" tab.`; hedef = `[data-tab="${TOOLS[k].kat}"]`; }
      else { metin = `Step ${n} · Tap "${TOOLS[k].ad}".`; hedef = `[data-tool="${TOOLS[k].kat === S.tab ? k : ''}"]`; }
    } else { metin = 'All done! Tap "Serve" to hand it over.'; hedef = '#servisBtn'; }
  }
  if (!metin) { kutu.hidden = true; return; }
  kutu.textContent = metin; kutu.hidden = false;
  if (hedef) document.querySelectorAll(hedef).forEach(e => e.classList.add('parla'));
}

/* ---------- Clock, HUD and end of day ---------- */
function ilerle() {
  S.m = null; S.sira++;
  $('musteriAd').textContent = ''; sabirCiz();
  S.saat = GUN.baslangic + (GUN.bitis - GUN.baslangic) * (S.sira / S.liste.length);
  $('fis').hidden = true;
  hudGuncelle(); gokyuzu();
  kuyrukCiz();
  setTimeout(sonrakiMusteri, 900);
}
function hudGuncelle() {
  const h = Math.floor(S.saat), dk = Math.round((S.saat - h) * 60);
  $('saat').textContent = String(h).padStart(2, '0') + ':' + String(dk).padStart(2, '0');
  $('kasa').textContent = tl(S.kasa);
  $('sayac').textContent = Math.min(S.sira + 1, S.liste.length) + '/' + S.liste.length;
  const akrep = document.getElementById('akrep'), yelkovan = document.getElementById('yelkovan');
  if (akrep) { G.to(akrep, { rotation: (h % 12) * 30 + dk * 0.5, svgOrigin: '0 0', duration: 1 }); G.to(yelkovan, { rotation: dk * 6 + h * 360, svgOrigin: '0 0', duration: 1 }); }
}
function gokyuzu(anlik) {
  const oran = (S.saat - GUN.baslangic) / (GUN.bitis - GUN.baslangic);
  const renkler = ['#9fd3e6', '#8cc9f0', '#f5b67a', '#e07a5f', '#3b3f6b'];
  const renk = renkler[Math.min(renkler.length - 1, Math.floor(oran * (renkler.length - 1) + 0.0001))];
  G.to('#gok', { attr: { fill: renk }, duration: anlik ? 0 : 2 });
  G.to('#gunes', { attr: { cy: 40 + oran * 110, fill: oran > .6 ? '#ff8f5a' : '#ffd86b' }, duration: anlik ? 0 : 2 });
  document.body.classList.toggle('aksam', oran > .7);
}

function gunSonu() {
  const ist = S.istatistik;
  const ort = ist.servis ? (ist.yildiz / ist.servis).toFixed(1) : '0';
  let rekor = 0; try { rekor = +localStorage.getItem('koseKahveRekor') || 0; if (S.kasa > rekor) localStorage.setItem('koseKahveRekor', S.kasa); } catch (e) {}
  const unvan = ort >= 2.5 ? 'Master Barista' : ort >= 1.8 ? 'Skilled Barista' : 'Apprentice Barista';
  $('sonEkran').innerHTML = `<div class="son-kutu"><h2>Closing time!</h2><p class="unvan">${unvan}</p>
    <div class="ozet"><div><b>${tl(S.kasa)}</b><span>earned</span></div><div><b>${ist.servis}</b><span>served</span></div><div><b>${ort} ★</b><span>average</span></div><div><b>${tl(ist.bahsis)}</b><span>tips</span></div></div>
    ${ist.enIyi ? `<p>Best coffee of the day: <b>${ist.enIyi.icecek}</b> for ${ist.enIyi.ad} (${ist.enIyi.puan} points).</p>` : ''}
    ${ist.tatli ? `<p>Desserts sold from the pastry case: <b>${ist.tatli}</b> (${tl(ist.tatliPara)}).</p>` : '<p>No desserts sold today. Try offering one next time!</p>'}
    ${ist.giden ? `<p>${ist.giden} customer${ist.giden > 1 ? 's' : ''} got tired of waiting and left.</p>` : '<p>Nobody left because of the wait. Bravo!</p>'}
    <p class="rekor">${S.kasa > rekor ? 'New record!' : 'Your record: ' + tl(rekor)}</p>
    <button class="ana" id="yeniGunBtn">Start a new day</button></div>`;
  $('sonEkran').hidden = false;
  G.fromTo('.son-kutu', { y: 60, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .6, ease: 'back.out(1.4)' });
  $('yeniGunBtn').onclick = () => { $('sonEkran').hidden = true; yeniGun(); };
}

/* ---------- Tarif kitabı ---------- */
function tarifGoster(k) {
  const r = MENU[k];
  S.duraklat = true;
  modalAc(`<h3>${r.ad}</h3><p>${r.bilgi}</p><p><b>Cup:</b> ${CUPS[r.bardak].ad}</p>
    <ol class="tarif">${r.adimlar.map(a => `<li>${ART.icon(a)}<span>${TOOLS[a].ad}</span></li>`).join('')}</ol>
    <div class="mini-btns"><button class="ana" id="kapat">Got it</button></div>`);
  $('kapat').onclick = () => { modalKapat(); S.duraklat = false; };
}
function tarifKitabi() {
  S.duraklat = true;
  const gruplar = { sicak: 'Hot coffees', nitelikli: 'Specialty brews', soguk: 'Iced coffees' };
  modalAc(`<h3>Recipe book</h3><p>Every coffee on the menu. Tap one to see its recipe.</p>
    ${Object.entries(gruplar).map(([g, ad]) => `<h4>${ad}</h4><div class="kitap">${Object.entries(MENU).filter(([, r]) => r.grup === g)
      .map(([k, r]) => `<button data-r="${k}"><span>${r.ad}</span><small>${tl(r.fiyat)}</small></button>`).join('')}</div>`).join('')}
    <div class="mini-btns"><button class="ana" id="kapat">Close</button></div>`);
  $('modalKutu').querySelectorAll('[data-r]').forEach(b => b.onclick = () => tarifGoster(b.dataset.r));
  $('kapat').onclick = () => { modalKapat(); S.duraklat = false; };
}
}
