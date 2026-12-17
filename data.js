/* =========================================================
   Köşe Kahve — game data
   Recipes, cups, tools and customers live here.
   ========================================================= */

// Cup types (kap = how much liquid the cup holds)
const CUPS = {
  espresso: { ad: 'Espresso cup', kap: 2 },
  kucuk:    { ad: 'Small glass',  kap: 3 },
  fincan:   { ad: 'Cup',          kap: 5 },
  kupa:     { ad: 'Large mug',    kap: 7 },
  soguk:    { ad: 'Iced glass',   kap: 7 },
  turk:     { ad: 'Turkish cup',  kap: 2 },
  karaf:    { ad: 'Carafe',       kap: 5 },
  kase:     { ad: 'Affogato bowl', kap: 4 }
};

// Tools on the bar: tab (kat), layer colour (renk), volume (hacim), mini-game (mini)
const TOOLS = {
  shot:       { ad: 'Espresso shot', kat: 'espresso', renk: '#3a1d10', hacim: 1, mini: 'shot' },
  ristretto:  { ad: 'Ristretto shot', kat: 'espresso', renk: '#2a140a', hacim: 0.7, mini: 'ristretto' },
  water:      { ad: 'Hot water',     kat: 'espresso', renk: '#b98a5e', hacim: 2.5 },
  filter:     { ad: 'Filter coffee', kat: 'demleme',  renk: '#5a3420', hacim: 4 },
  v60:        { ad: 'Brew V60',      kat: 'demleme',  renk: '#7a4a2a', hacim: 4, mini: 'pour' },
  chemex:     { ad: 'Brew Chemex',   kat: 'demleme',  renk: '#8a5530', hacim: 4, mini: 'pour' },
  cezve:      { ad: 'Cook in cezve', kat: 'demleme',  renk: '#2e170c', hacim: 1.6, mini: 'cezve' },
  coldbrew:   { ad: 'Cold brew jug', kat: 'demleme',  renk: '#3f2414', hacim: 4 },
  steam:      { ad: 'Steam the milk', kat: 'sut',     renk: null, hacim: 0, mini: 'steam' },
  milk:       { ad: 'Pour hot milk', kat: 'sut',      renk: '#e6cfa8', hacim: 1 },
  foam:       { ad: 'Milk foam',     kat: 'sut',      renk: '#fffaf1', hacim: 0.8 },
  coldmilk:   { ad: 'Cold milk',     kat: 'sut',      renk: '#eee0c8', hacim: 1.2 },
  ice:        { ad: 'Ice',           kat: 'soguk',    renk: '#cfeef5', hacim: 1.4 },
  coldwater:  { ad: 'Cold water',    kat: 'soguk',    renk: '#b7dce4', hacim: 2.5 },
  icecream:   { ad: 'Vanilla ice cream', kat: 'soguk', renk: '#fff3d6', hacim: 1.5 },
  choc:       { ad: 'Chocolate sauce', kat: 'sos',    renk: '#4b2412', hacim: 0.5 },
  whitechoc:  { ad: 'White chocolate', kat: 'sos',    renk: '#f3e6cf', hacim: 0.5 },
  saltcaramel:{ ad: 'Salted caramel', kat: 'sos',     renk: '#c97a2b', hacim: 0.4 },
  toffee:     { ad: 'Toffee nut syrup', kat: 'sos',   renk: '#a8642a', hacim: 0.4 },
  chai:       { ad: 'Chai concentrate', kat: 'sos',   renk: '#b3723f', hacim: 0.8 }
};

const TOOL_TABS = [
  { id: 'espresso', ad: 'Espresso' },
  { id: 'sut',      ad: 'Milk' },
  { id: 'demleme',  ad: 'Brew' },
  { id: 'soguk',    ad: 'Cold' },
  { id: 'sos',      ad: 'Sauces' }
];

/* Menu: adapted from the coffee section of a real café menu.
   adimlar = ideal preparation order, bilgi = note on the recipe card. */
const MENU = {
  ristretto:   { ad: 'Ristretto', fiyat: 255, grup: 'sicak', bardak: 'espresso', adimlar: ['ristretto'],
                 bilgi: 'A short, intense espresso: less water, pulled in 15–20 seconds.' },
  espresso:    { ad: 'Espresso', fiyat: 255, grup: 'sicak', bardak: 'espresso', adimlar: ['shot'],
                 bilgi: 'Finely ground coffee, tamped and pulled in 25–30 seconds. It should have a golden crema on top.' },
  macchiato:   { ad: 'Espresso Macchiato', fiyat: 265, grup: 'sicak', bardak: 'espresso', adimlar: ['shot', 'foam'],
                 bilgi: 'An espresso "stained" with a spoonful of milk foam.' },
  double:      { ad: 'Double Espresso', fiyat: 265, grup: 'sicak', bardak: 'espresso', adimlar: ['shot', 'shot'],
                 bilgi: 'Two espresso shots in the same cup.' },
  americano:   { ad: 'Americano', fiyat: 285, grup: 'sicak', bardak: 'fincan', adimlar: ['water', 'shot'],
                 bilgi: 'Hot water first, then the espresso, so the crema stays on top.' },
  cortado:     { ad: 'Cortado', fiyat: 285, grup: 'sicak', bardak: 'kucuk', adimlar: ['shot', 'steam', 'milk'],
                 bilgi: 'Espresso "cut" with an equal amount of warm milk and almost no foam.' },
  latte:       { ad: 'Latte', fiyat: 295, grup: 'sicak', bardak: 'kupa', adimlar: ['shot', 'steam', 'milk', 'milk', 'milk', 'foam'], sanat: true,
                 bilgi: 'One shot of espresso, plenty of steamed milk and a thin layer of foam.' },
  flatwhite:   { ad: 'Flat White', fiyat: 295, grup: 'sicak', bardak: 'fincan', adimlar: ['shot', 'shot', 'steam', 'milk', 'milk'], sanat: true,
                 bilgi: 'A double shot with a little silky milk and barely any foam.' },
  filtre:      { ad: 'Filter Coffee', fiyat: 285, grup: 'sicak', bardak: 'kupa', adimlar: ['filter'],
                 bilgi: 'Hot water drips slowly through medium-ground coffee.' },
  cappuccino:  { ad: 'Cappuccino', fiyat: 295, grup: 'sicak', bardak: 'fincan', adimlar: ['shot', 'steam', 'milk', 'foam', 'foam'], sanat: true,
                 bilgi: 'One third espresso, one third milk, one third thick foam.' },
  whitemocha:  { ad: 'White Mocha', fiyat: 315, grup: 'sicak', bardak: 'kupa', adimlar: ['whitechoc', 'shot', 'steam', 'milk', 'milk'],
                 bilgi: 'White chocolate sauce, espresso and steamed milk.' },
  mocha:       { ad: 'Mocha', fiyat: 315, grup: 'sicak', bardak: 'kupa', adimlar: ['choc', 'shot', 'steam', 'milk', 'milk'],
                 bilgi: 'Chocolate sauce, espresso and steamed milk.' },
  zebra:       { ad: 'Zebra Mocha', fiyat: 315, grup: 'sicak', bardak: 'kupa', adimlar: ['choc', 'whitechoc', 'shot', 'steam', 'milk', 'milk'],
                 bilgi: 'Dark and white chocolate together. The striped look gives it its name.' },
  turk:        { ad: 'Turkish Coffee', fiyat: 245, grup: 'sicak', bardak: 'turk', adimlar: ['cezve'],
                 bilgi: 'Cold water, very fine coffee and sugar to taste go into a copper cezve. On a low flame, the foam is shared into the cup as it rises.' },
  blackeye:    { ad: 'Black Eye', fiyat: 315, grup: 'sicak', bardak: 'kupa', adimlar: ['filter', 'shot'],
                 bilgi: 'Filter coffee with an extra shot of espresso on top.' },
  v60:         { ad: 'V60', fiyat: 320, grup: 'nitelikli', bardak: 'karaf', adimlar: ['v60'],
                 bilgi: 'Rinse the paper, let the coffee "bloom" for 30–45 seconds, then pour in slow spirals. Fruity and floral.' },
  chemex:      { ad: 'Chemex', fiyat: 320, grup: 'nitelikli', bardak: 'karaf', adimlar: ['chemex'],
                 bilgi: 'Slow brewing through a thick paper filter for a clean, clear cup.' },
  icesalted:   { ad: 'Iced Salted Caramel Latte', fiyat: 335, grup: 'soguk', bardak: 'soguk', adimlar: ['saltcaramel', 'ice', 'coldmilk', 'coldmilk', 'shot'],
                 bilgi: 'Salted caramel, ice, cold milk and espresso poured on top.' },
  icelatte:    { ad: 'Iced Latte', fiyat: 315, grup: 'soguk', bardak: 'soguk', adimlar: ['ice', 'coldmilk', 'coldmilk', 'shot'],
                 bilgi: 'Ice, cold milk and espresso poured on top so the layers show.' },
  iceamericano:{ ad: 'Iced Americano', fiyat: 305, grup: 'soguk', bardak: 'soguk', adimlar: ['ice', 'coldwater', 'shot'],
                 bilgi: 'Ice, cold water and espresso.' },
  icetoffee:   { ad: 'Iced Toffee Nut Latte', fiyat: 335, grup: 'soguk', bardak: 'soguk', adimlar: ['toffee', 'ice', 'coldmilk', 'coldmilk', 'shot'],
                 bilgi: 'Toffee nut syrup, ice, cold milk and espresso.' },
  espchai:     { ad: 'Espresso Chai Latte', fiyat: 335, grup: 'soguk', bardak: 'soguk', adimlar: ['chai', 'ice', 'coldmilk', 'shot'],
                 bilgi: 'Spiced chai, milk and a shot of espresso (a "dirty chai").' },
  coldbrew:    { ad: 'Cold Brew', fiyat: 335, grup: 'soguk', bardak: 'soguk', adimlar: ['ice', 'coldbrew'],
                 bilgi: 'Coffee steeped in cold water for 12–18 hours, poured from the jug over ice.' },
  icemocha:    { ad: 'Iced Mocha', fiyat: 335, grup: 'soguk', bardak: 'soguk', adimlar: ['choc', 'ice', 'coldmilk', 'coldmilk', 'shot'],
                 bilgi: 'Chocolate sauce, ice, cold milk and espresso.' },
  icewhite:    { ad: 'Iced White Mocha', fiyat: 335, grup: 'soguk', bardak: 'soguk', adimlar: ['whitechoc', 'ice', 'coldmilk', 'coldmilk', 'shot'],
                 bilgi: 'White chocolate, ice, cold milk and espresso.' },
  icefilter:   { ad: 'Iced Filter', fiyat: 305, grup: 'soguk', bardak: 'soguk', adimlar: ['ice', 'filter'],
                 bilgi: 'Fresh filter coffee poured over ice.' },
  affogato:    { ad: 'Affogato', fiyat: 260, grup: 'soguk', bardak: 'kase', adimlar: ['icecream', 'shot'],
                 bilgi: 'A scoop of vanilla ice cream "drowned" in hot espresso.' },
  icechai:     { ad: 'Iced Chai Tea Latte', fiyat: 335, grup: 'soguk', bardak: 'soguk', adimlar: ['chai', 'ice', 'coldmilk', 'coldmilk'],
                 bilgi: 'Chai concentrate, ice and cold milk. No coffee at all!' }
};

// Turkish coffee sugar levels
const SEKER = ['no sugar (sade)', 'a little (az)', 'medium (orta)', 'sweet (şekerli)'];

/* ---------------------------------------------------------
   Customers: look, patience speed, order, conversation.
   tip: 'bilmece' (riddle) | 'kararsiz' (indecisive) | 'fal' (fortune)
        | 'snob' (quiz) | 'turist' | 'sanat' (latte art)
   --------------------------------------------------------- */
const CUSTOMERS = [
  {
    id: 'ece', tatli: ['brownie', 'tree'], ad: 'Ece', rol: 'Student in finals week',
    gorunus: { ten: '#f2c7a5', sac: '#2b1a12', sacTip: 'topuz', kiyafet: '#6c8cd5', aksesuar: 'gozluk', goz: '#4a3020' },
    sabir: 1, siparis: ['double', 'iceamericano'],
    selam: 'Goood morning… I studied data structures until 3 a.m. My eyes keep closing.',
    secenek: [
      { t: 'I\'m making you my strongest coffee, don\'t worry!', m: 15, c: 'You\'re my hero! 🙏' },
      { t: 'Wouldn\'t some sleep be better?', m: -5, c: 'Sleep? What\'s that? Maybe after finals…' },
      { t: 'I was the same in finals week. You\'ll get through it 😄', m: 10, c: 'I hope so… the professor asks really hard questions.' }
    ],
    soru: { t: 'Is there a student discount, by any chance? My scholarship hasn\'t arrived yet…',
            secenek: [ { t: '20% off today, on the house!', m: 20, para: -0.2, c: 'You\'re so sweet! I\'ll bring my friends after the exam.' },
                       { t: 'Sorry, there isn\'t, but have a free cookie.', m: 10, para: 0, c: 'A cookie works too. The brain needs sugar!' } ] },
    sonra: { mutlu: 'With this coffee I\'ll eat data structures for breakfast! Thanks!', uzgun: 'Hmm… it\'ll do. Off to study.' }
  },
  {
    id: 'hasan', tatli: ['biscotto'], ad: 'Uncle Hasan', rol: 'Retired fisherman, a regular',
    gorunus: { ten: '#d9a07a', sac: '#d9d9d9', sacTip: 'kel', kiyafet: '#3e6b5a', aksesuar: 'kasket', biyik: true, goz: '#3a5a6a' },
    sabir: 0.6, siparis: ['turk'], seker: 'medium (orta)',
    selam: 'Good morning, my child! The sea is flat as a sheet today. In my day we\'d have pulled in the nets by now.',
    secenek: [
      { t: 'Morning, Uncle Hasan! Tell me, what was the biggest fish you ever caught?', m: 20, c: 'Winter of \'87! A sea bass off the lighthouse… as long as my arm, I swear!' },
      { t: 'Welcome, uncle. What will it be today?', m: 10, c: 'Something different today, my child. Life is short!' },
      { t: 'I\'m a bit busy, uncle, let me take your order.', m: -10, c: 'You young people, always in a hurry… Fine, fine.' }
    ],
    sonra: { mutlu: 'Mashallah, just right! Bless your hands, my child.', uzgun: 'This is like fish without salt, my child…' }
  },
  {
    id: 'zeynep', tatli: ['redvelvet', 'maritozzo'], ad: 'Auntie Zeynep', rol: 'The neighbourhood fortune teller',
    gorunus: { ten: '#efc09a', sac: '#7a2f2f', sacTip: 'kivircik', kiyafet: '#9b4f96', aksesuar: 'kupe', goz: '#3a6a3a' },
    sabir: 0.8, siparis: ['turk'], seker: 'no sugar (sade)', tip: 'fal',
    selam: 'Hello, my dear! I have a feeling today: your luck is about to open up. If you make me a Turkish coffee, I\'ll even read the grounds!',
    secenek: [
      { t: 'A fortune? Let\'s see who reads whose cup today 😄', m: 15, c: 'Oh! You read cups too? Let\'s see how good you are!' },
      { t: 'I don\'t believe in fortunes, but my coffee is great.', m: 0, c: 'Don\'t believe, but do listen, my dear, hehe.' }
    ],
    sonra: { mutlu: 'Ohh, the coffee and the fortune were both wonderful. May your luck be plenty!', uzgun: 'Hmm, not quite my cup of coffee, dear…' }
  },
  {
    id: 'kerem', tatli: ['maritozzo', 'pistachio', 'brownie'], ad: 'Kerem', rol: 'A designer who can never decide',
    gorunus: { ten: '#e8b48f', sac: '#c9822b', sacTip: 'dalgali', kiyafet: '#e2a83b', aksesuar: 'kulaklik', goz: '#5a3a22' },
    sabir: 0.9, siparis: ['latte'], tip: 'kararsiz', yeni: 'cappuccino',
    selam: 'Hi! Um… what should I get? Everything sounds good… OK, I think I know. Probably.',
    secenek: [
      { t: 'Whatever you pick will be great, trust me!', m: 10, c: 'OK, OK. I\'ve decided. Definitely. Probably.' },
      { t: 'Want to flip a coin? 🪙', m: 15, c: 'Haha! Heads… OK, I know what I want. I trust the universe.' }
    ],
    sonra: { mutlu: 'Perfect! I made the right call… didn\'t I?', uzgun: 'I should have ordered the other one…' }
  },
  {
    id: 'selin', tatli: ['biscotto'], ad: 'Selin', rol: 'Coffee taster',
    gorunus: { ten: '#f5d0b5', sac: '#111111', sacTip: 'kahkul', kiyafet: '#2f2f2f', aksesuar: 'bere', goz: '#2a2a2a' },
    sabir: 0.7, siparis: ['v60', 'chemex'], tip: 'snob',
    selam: 'Hello. When were your beans roasted? Ethiopia or Colombia?',
    secenek: [
      { t: 'Ethiopian Yirgacheffe, roasted two days ago. Floral notes.', m: 20, c: 'Oh. That\'s serious. I\'m impressed.' },
      { t: 'Coffee is coffee, it\'s all good!', m: -15, c: 'Coffee is… coffee? Right. We\'ll see.' }
    ],
    quiz: { t: 'One question: what does the "bloom" stage do when brewing?',
            secenek: [ { t: 'It releases CO₂ from the coffee, so it brews evenly.', dogru: true },
                       { t: 'It cools the coffee down.', dogru: false },
                       { t: 'It adds flavour from the paper.', dogru: false } ] },
    sonra: { mutlu: 'Balanced, clean… I\'m posting this. 9 out of 10.', uzgun: 'Over-extracted. Bitter. 4 out of 10.' }
  },
  {
    id: 'mert', tatli: [], ad: 'Mr. Mert', rol: 'A manager glued to his phone',
    gorunus: { ten: '#dcae8c', sac: '#3b2a20', sacTip: 'kisa', kiyafet: '#25364d', aksesuar: 'kravat', goz: '#3a2a1a' },
    sabir: 1.8, siparis: ['americano', 'double', 'blackeye'],
    selam: '(on the phone) …yes, the presentation is at 10. — To you: Quickly please, I have a meeting.',
    secenek: [
      { t: 'Coming right up, one minute!', m: 15, c: 'Good. Speed is good.' },
      { t: 'Take a breath, coffee shouldn\'t be rushed 🙂', m: -10, c: 'I don\'t have time to breathe! Please.' }
    ],
    sonra: { mutlu: 'Right on time. You\'ve earned a tip.', uzgun: 'Now I\'m late for the meeting. Great.' }
  },
  {
    id: 'deniz', tatli: ['redvelvet'], ad: 'Deniz', rol: 'A poet who orders in verse',
    gorunus: { ten: '#c98e6a', sac: '#5b3a8c', sacTip: 'uzun', kiyafet: '#d6604a', aksesuar: 'atki', goz: '#4a2a5a' },
    sabir: 0.7, tip: 'bilmece',
    bilmeceler: [
      { cevap: 'zebra', t: 'The black of night, the white of clouds, a striped dream in a single cup…' },
      { cevap: 'affogato', t: 'A snowball fallen into warm rain; sweet even as it drowns…' },
      { cevap: 'macchiato', t: 'A single white stain on a jet-black night; tiny, but sure of itself.' },
      { cevap: 'cortado', t: 'Half of me, half of you; not too much foam, not too many words. A line cut short.' }
    ],
    selam: 'Greetings, alchemist of coffee. Today I shall give my order as a verse.',
    secenek: [
      { t: 'I\'m listening, poet. You bring the inspiration, I\'ll bring the coffee!', m: 15, c: 'Ah, beautifully said. Then listen…' },
      { t: 'Couldn\'t you just tell me?', m: -10, c: 'Just tell you? The soul of poetry would die… but a riddle it is.' }
    ],
    sonra: { mutlu: 'I wrote a line: "The barista understood me, the cup spoke." Thank you.', uzgun: 'Misunderstood again… the fate of poets.' }
  },
  {
    id: 'mike', tatli: ['pistachio', 'tree', 'brownie'], ad: 'Mike', rol: 'A tourist exploring Şile',
    gorunus: { ten: '#f7d7c4', sac: '#e8c35a', sacTip: 'kisa', kiyafet: '#4fa37a', aksesuar: 'sapka', goz: '#3a6a9a' },
    sabir: 1, siparis: ['icesalted', 'icelatte', 'coldbrew'], tip: 'turist',
    selam: 'Merhaba! Uh… that\'s the only Turkish I know. Oh, and "Teşekkürler"! Is this the famous Şile?',
    secenek: [
      { t: 'Hoş geldin! That means welcome. Visit the lighthouse at sunset!', m: 20, c: 'Hoş geldin! I love it. Lighthouse tonight, for sure. Teşekkürler!' },
      { t: 'Welcome to Şile! You have to try the Şile cloth too.', m: 10, c: 'Cloth? Like… a souvenir? Cool, I\'ll look for it!' },
      { t: 'Yes, yes. What can I get you?', m: -5, c: 'Oh, straight to business. OK!' }
    ],
    sonra: { mutlu: 'This is AMAZING! Çok… güzel? Did I say it right? Teşekkürler!', uzgun: 'Hmm, not what I expected, but OK.' }
  },
  {
    id: 'aylin', tatli: ['pistachio', 'redvelvet'], ad: 'Aylin', rol: 'A creator who films latte art',
    gorunus: { ten: '#f0c4a0', sac: '#e07a9a', sacTip: 'atkuyrugu', kiyafet: '#f2e8d5', aksesuar: 'kupe', goz: '#5a3a22' },
    sabir: 0.9, siparis: ['latte', 'cappuccino', 'flatwhite'], tip: 'sanat',
    selam: 'Hiii! I\'m filming for my coffee channel today. Make it look pretty for the camera!',
    secenek: [
      { t: 'Camera ready? Art is coming! 🎨', m: 15, c: 'Yesss, I\'m so excited! Hitting record.' },
      { t: 'A pattern? I\'ll do my best…', m: 5, c: 'No worries, honest content does well too!' }
    ],
    sonra: { mutlu: 'This pattern is going viral! I\'m tagging you!', uzgun: 'Hmm, maybe a filter can save this…' }
  },
  {
    id: 'can', tatli: ['brownie'], ad: 'Can', rol: 'A developer coming off a night shift',
    gorunus: { ten: '#b67b55', sac: '#1d1d1d', sacTip: 'kivircik', kiyafet: '#444f5e', aksesuar: 'kulaklik', goz: '#2a1a10' },
    sabir: 1, siparis: ['coldbrew', 'icemocha', 'espchai'],
    selam: 'Hey… I fought a bug all night. It was a missing semicolon. One semicolon!',
    secenek: [
      { t: 'Classic! Yesterday I put index.html in the wrong folder 😅', m: 20, c: 'Haha, GitHub Pages? Happens to everyone.' },
      { t: 'But you found it. Congrats!', m: 10, c: 'True. That counts as a win.' }
    ],
    sonra: { mutlu: 'This coffee returns 200 OK. 👍', uzgun: 'Coffee 404: flavour not found.' }
  },
  {
    id: 'nur', tatli: ['biscotto', 'maritozzo'], ad: 'Mrs. Nur', rol: 'Head of the book club',
    gorunus: { ten: '#e3b391', sac: '#8a8a8a', sacTip: 'topuz', kiyafet: '#7d5a3c', aksesuar: 'gozluk', goz: '#4a4a3a' },
    sabir: 0.6, siparis: ['filtre', 'mocha', 'whitemocha', 'chemex'],
    selam: 'Hello, dear. This week our club is reading a novel set by the sea. The smell of coffee suits it perfectly.',
    secenek: [
      { t: 'How lovely! Could you recommend me a book?', m: 20, c: 'Of course! Come to our next meeting, I\'ll make you a list.' },
      { t: 'Welcome, I\'ll get it started right away.', m: 8, c: 'No rush, dear, I have my book.' }
    ],
    sonra: { mutlu: 'A perfect end-of-chapter coffee. Thank you.', uzgun: 'Hmm, this chapter was a little weak.' }
  },
  {
    id: 'emre', tatli: [], ad: 'Emre', rol: 'Runner back from the beach',
    gorunus: { ten: '#c48a62', sac: '#3d2817', sacTip: 'kisa', kiyafet: '#e0473a', aksesuar: 'bandana', goz: '#3a2a1a' },
    sabir: 1.2, siparis: ['icefilter', 'iceamericano', 'icechai', 'ristretto'],
    selam: 'Hey! I just ran 10 km along the beach. My heart is still pounding!',
    secenek: [
      { t: 'Respect! Shall we cool you down with something iced?', m: 15, c: 'That\'s exactly what I wanted!' },
      { t: '10 km? I can barely make it to the fridge 😄', m: 12, c: 'Haha, come run with me tomorrow then!' }
    ],
    sonra: { mutlu: 'Energy restored! See you tomorrow.', uzgun: 'That was a bit of a let-down after the run.' }
  },
  {
    id: 'defne', tatli: ['maritozzo', 'redvelvet'], ad: 'Defne', rol: 'Surf instructor at Şile beach',
    gorunus: { ten: '#c98e6a', sac: '#e8b04a', sacTip: 'dalgali', kiyafet: '#2fa7b8', aksesuar: 'kupe', goz: '#3a6a5a' },
    sabir: 1,
    selam: 'Morning! The waves were perfect at sunrise. Now I need coffee and something sweet, in that order!',
    secenek: [
      { t: 'Sunrise surfing? That\'s the dream. Was the water cold?', m: 18, c: 'Freezing! But that\'s how you know you\'re alive, haha.' },
      { t: 'Good morning! Sand on the floor, though… 😅', m: -8, c: 'Oops! Sorry, sorry, I\'ll shake my feet outside.' }
    ],
    sonra: { mutlu: 'This tastes like a perfect wave. See you after the evening session!', uzgun: 'Hmm, that was a wipe-out. It happens!' }
  },
  {
    id: 'tuncer', tatli: ['biscotto'], ad: 'Prof. Tuncer', rol: 'Physics professor who measures everything',
    gorunus: { ten: '#e0b08c', sac: '#f0f0f0', sacTip: 'kivircik', kiyafet: '#6b5a8c', aksesuar: 'gozluk', biyik: true, goz: '#3a4a6a' },
    sabir: 0.7,
    selam: 'Good day! Did you know coffee is a beautiful thermodynamics experiment? Every cup is a lesson in heat transfer.',
    secenek: [
      { t: 'Then today\'s experiment is on me, professor!', m: 18, c: 'Excellent attitude! Science and caffeine, the perfect pair.' },
      { t: 'I just make coffee, professor, no physics here.', m: -5, c: 'Everything is physics, young barista. Everything!' }
    ],
    quiz: { t: 'A quick question: why do we not use boiling water for coffee, but about 90–96 °C?',
            secenek: [ { t: 'Boiling water extracts bitter compounds and burns the flavour.', dogru: true },
                       { t: 'Because boiling water is heavier.', dogru: false },
                       { t: 'It makes the cup crack.', dogru: false } ],
            evet: 'Exactly! Above about 96 °C the bitter compounds take over. Ten points!', hayir: 'Not quite. Boiling water over-extracts the bitter compounds. Physics, my friend!' },
    sonra: { mutlu: 'A flawless experiment! Results: delicious. I\'ll mention you in my lecture.', uzgun: 'Hypothesis rejected. Let\'s repeat the experiment tomorrow.' }
  },
  {
    id: 'yusuf', tatli: [], ad: 'Master Yusuf', rol: 'Weaver of traditional Şile cloth',
    gorunus: { ten: '#c8906a', sac: '#5a5a5a', sacTip: 'kisa', kiyafet: '#f2efe6', aksesuar: 'atki', biyik: true, goz: '#4a3a2a' },
    sabir: 0.8,
    selam: 'Peace be with you. My loom has been working since dawn. Şile cloth is woven slowly, like good coffee is made slowly.',
    secenek: [
      { t: 'I\'d love to see how you weave it one day.', m: 20, c: 'Come by the workshop! The threads are cotton, the patterns are from my grandmother.' },
      { t: 'Isn\'t it faster with machines now?', m: -5, c: 'Faster, yes. But the soul? The soul is in the hands.' }
    ],
    sonra: { mutlu: 'Made with patience, like my cloth. Bless your hands.', uzgun: 'Too hasty, my child. Slow down a little.' }
  },
  {
    id: 'baran', tatli: ['brownie', 'tree', 'maritozzo'], ad: 'Baran', rol: 'Street musician with a guitar', tip: 'muzisyen',
    gorunus: { ten: '#d9a07a', sac: '#2a1a12', sacTip: 'uzun', kiyafet: '#3d6b52', aksesuar: 'sapka', goz: '#3a2a1a' },
    sabir: 1,
    selam: 'Hey hey! I play by the harbour every evening. Today\'s tips paid for exactly one coffee. Let\'s make it count!',
    secenek: [
      { t: 'A musician! What do you play?', m: 18, c: 'A bit of everything: old Black Sea songs, some jazz, whatever the sea asks for.' },
      { t: 'Don\'t play in here, OK? 😅', m: -10, c: 'Ouch. Tough crowd today.' }
    ],
    sonra: { mutlu: 'This coffee has rhythm! You know what? Let me play something for your café.', uzgun: 'Off-key, my friend. A little off-key.' }
  },
  {
    id: 'ozan', tatli: ['pistachio', 'redvelvet', 'biscotto'], ad: 'Ozan', rol: 'A quiet guest taking notes…', tip: 'elestirmen',
    gorunus: { ten: '#e8bc98', sac: '#1d1d1d', sacTip: 'kahkul', kiyafet: '#1f2a36', aksesuar: 'gozluk', goz: '#2a2a2a' },
    sabir: 0.9,
    selam: 'Hello. (He looks around slowly and writes something in a small black notebook.)',
    secenek: [
      { t: 'Welcome! First time here? I\'ll make it a good one.', m: 15, c: 'We\'ll see. (He writes something down.)' },
      { t: 'Are you… writing about us?', m: 5, c: 'Just notes. Don\'t mind me. (Writes faster.)' }
    ],
    sonra: { mutlu: 'Hm. Interesting.', uzgun: 'Hm. I see.' }
  },
  {
    id: 'sophie', tatli: ['maritozzo', 'pistachio'], ad: 'Sophie', rol: 'French exchange student',
    gorunus: { ten: '#f5d4bc', sac: '#8a4a2a', sacTip: 'atkuyrugu', kiyafet: '#e8d24a', aksesuar: 'bere', goz: '#4a6a3a' },
    sabir: 1,
    selam: 'Bonjour! Oh pardon, I mean merhaba! In Paris the coffee is tiny and expensive. Here everyone is so friendly!',
    secenek: [
      { t: 'Bonjour! Welcome to Şile. How\'s your Turkish going?', m: 20, c: 'Çok iyi… no, çok güzel? Both? Haha, I\'m learning!' },
      { t: 'Paris coffee can\'t beat ours, you\'ll see.', m: 10, c: 'Ooh, a challenge! I accept, monsieur barista.' }
    ],
    sonra: { mutlu: 'C\'est magnifique! Better than Paris, but don\'t tell anyone.', uzgun: 'Hmm… almost like Paris. Not a compliment, désolée.' }
  }
];

// Desserts in the pastry case (from the café menu)
const DESSERTS = {
  maritozzo: { ad: 'Strawberry Maritozzo', fiyat: 450 },
  pistachio: { ad: 'Pistachio Maritozzo', fiyat: 450 },
  brownie:   { ad: 'Triple Chocolate Brownie', fiyat: 420 },
  tree:      { ad: 'Christmas Tree Cookie', fiyat: 420 },
  biscotto:  { ad: 'Pistachio Biscotto', fiyat: 465 },
  redvelvet: { ad: 'Red Velvet Slice', fiyat: 465 }
};


// The day: how many customers, opening and closing time
const GUN = { musteriSayisi: 8, baslangic: 8, bitis: 20 };
