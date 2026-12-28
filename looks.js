// How the panda changes as you collect bamboo: at 10, 50, 100, 200, 500, 700 and 1,000, then at every next 1,000.
const LOOKS = [10, 50, 100, 200, 500, 700, 1000];
const lookOf = n => LOOKS.filter(v => n >= v).length + Math.max(0, Math.floor(n / 1000) - 1);
const nextLook = n => LOOKS.find(v => v > n) || (Math.floor(n / 1000) + 1) * 1000;
const spot = (deg, r) => [120 + r * Math.cos(deg * Math.PI / 180), 112 + r * Math.sin(deg * Math.PI / 180)].map(v => v.toFixed(1)).join(' ');
const star = (x, y, r) => `<path d="M${Array.from({ length: 10 }, (_, i) => { const a = (i * 36 - 90) * Math.PI / 180, q = i % 2 ? r * 0.48 : r; return `${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}`; }).join('L')}Z" fill="#fff3b0" stroke="#d98a00" stroke-width="3" stroke-linejoin="round"/>`;
const flower = (x, y, r, fill) => Array.from({ length: 5 }, (_, i) => { const a = (i * 72 - 90) * Math.PI / 180; return `<circle cx="${(x + r * Math.cos(a)).toFixed(1)}" cy="${(y + r * Math.sin(a)).toFixed(1)}" r="${(r * 0.72).toFixed(1)}" fill="${fill}"/>`; }).join('') + `<circle cx="${x}" cy="${y}" r="${(r * 0.45).toFixed(1)}" fill="#ffc91f"/>`;
const FLAMES = '<path d="M22 150C-10 118-4 82 12 58c2 14 8 20 16 22C20 46 36 20 58 4c-2 16 4 24 12 26C74 8 92-10 118-26c-2 18 8 26 18 32 4-10 10-16 20-20-2 18 6 26 16 32 6-4 10-8 12-16 22 20 34 46 28 76 8-2 14-8 16-18 14 28 16 62-12 90Z" fill="#ff8a1f"/><path d="M30 140C10 116 10 92 22 74c4 12 10 16 16 16C34 56 50 34 70 22c0 12 6 18 14 18C88 22 102 4 118-6c0 14 10 22 22 28 6-4 10-8 14-14 2 16 10 24 20 28 4-2 6-4 8-8 16 18 24 36 20 58 6-2 10-6 12-12 6 22 6 44-10 66Z" fill="#ffd23f"/>';
const RAYS = `<path d="${Array.from({ length: 12 }, (_, i) => `M120 112L${spot(i * 30 - 96, 146)}L${spot(i * 30 - 84, 146)}Z`).join('')}" fill="#ffe27a"/>`;
// From 2,000 on: one more star for every 1,000, up to nine, and another colour each time.
const starRing = look => { const n = Math.min(9, look - 7); return n > 0 ? Array.from({ length: n }, (_, i) => star(...spot(-90 + (i - (n - 1) / 2) * (n > 5 ? 20 : 26), 146).split(' ').map(Number), 12)).join('') : ''; };
const CROWN = '<path d="M72 26 62-16l30 18 28-28 28 28 30-18-10 42q-48-14-96 0Z" fill="#ffc91f" stroke="#b87400" stroke-width="4" stroke-linejoin="round"/><circle cx="120" cy="6" r="7" fill="#d9272e"/><circle cx="90" cy="11" r="5" fill="#2f7de1"/><circle cx="150" cy="11" r="5" fill="#2f7de1"/>';
// coat, shaded side, scarf
const COATS = [['#16241c', '#0b140f', '#d9272e'], ['#16241c', '#0b140f', '#3f9a55'], ['#f283ae', '#d95a8d', '#c23b72'], ['#2f7de1', '#1d57ab', '#ffc91f'], ['#7a48c9', '#552d98', '#ffc91f'], ['#2b2730', '#141118', '#ff8a1f'], ['#12a594', '#0b7468', '#ffc91f'], ['#f7b81c', '#d18a00', '#d9272e']];
const LATER = [['#d9272e', '#a5161f', '#ffc91f'], ['#3a4bc8', '#24308c', '#ffc91f'], ['#c2379a', '#8a1f6b', '#ffe27a'], ['#e0522d', '#a83415', '#ffe27a'], ['#4c9a2a', '#30691a', '#ffc91f']];
const coatOf = look => COATS[look] || LATER[(look - COATS.length) % LATER.length];
const LOOK_NAME = ['', 'a bamboo sprout', 'flowers and a pink coat', 'a straw hat', 'a general\'s helmet', 'a coat of fire', 'dragon horns', 'an emperor\'s hat'];
const lookName = look => LOOK_NAME[look] || 'a new colour and one more star';
// what is drawn behind the body, and what goes on top of the head
const behind = look => look === 5 ? FLAMES : look === 6 ? '<path d="M8 172c-34 6-44-28-18-36-10-26 28-40 40-16ZM232 172c34 6 44-28 18-36 10-26-28-40-40-16Z" fill="#eafff6" stroke="#0b7468" stroke-width="5"/>' : look >= 7 ? RAYS + starRing(look) : '';
const HEADWEAR = ['',
  '<path d="M120 22V2" stroke="#3f9a55" stroke-width="7" stroke-linecap="round"/><path d="M120 6C104 8 88 0 82-18c20-4 36 6 38 24ZM120 6c16 2 32-6 38-24-20-4-36 6-38 24Z" fill="#6cc46b" stroke="#2a7440" stroke-width="3" stroke-linejoin="round"/>',
  flower(88, 20, 12, '#f283ae') + flower(120, 8, 16, '#ff5f8f') + flower(152, 20, 12, '#f283ae'),
  '<path d="M120-26 14 38q106 26 212 0Z" fill="#ecc677" stroke="#a8742a" stroke-width="4" stroke-linejoin="round"/><path d="M120-24 62 46M120-24 98 49M120-24l22 73M120-24l58 70M66 7q54 16 108 0" fill="none" stroke="#c4913f" stroke-width="3"/>',
  '<path d="M120-4c-4-16 6-26 24-28-4 8-2 12 6 14-8 10-18 16-30 14Z" fill="#d9272e"/><path d="M62 46C62 14 84-4 120-4s58 18 58 50q-58-22-116 0Z" fill="#8d97b5"/><path d="M120-4v34" stroke="#ffc91f" stroke-width="6"/><path d="M58 48q62-26 124 0" fill="none" stroke="#ffc91f" stroke-width="9" stroke-linecap="round"/><circle cx="120" cy="32" r="8" fill="#d9272e" stroke="#ffc91f" stroke-width="3"/>',
  '<path d="M120-14c14 14 20 24 14 36-4 8-24 8-28 0-6-12 0-22 14-36Z" fill="#ff8a1f"/><path d="M120 2c7 8 9 14 6 20-3 4-9 4-12 0-3-6-1-12 6-20Z" fill="#ffe27a"/>',
  '<path d="M98 24C94 6 84-6 66-14M90 4C80 4 72 2 64-2M142 24c4-18 14-30 32-38M150 4c10 0 18-2 26-6" fill="none" stroke="#b87400" stroke-width="13" stroke-linecap="round"/><path d="M98 24C94 6 84-6 66-14M90 4C80 4 72 2 64-2M142 24c4-18 14-30 32-38M150 4c10 0 18-2 26-6" fill="none" stroke="#ffc91f" stroke-width="7" stroke-linecap="round"/>',
  '<path d="M84 26V0h72v26q-36-12-72 0Z" fill="#a5161f" stroke="#ffc91f" stroke-width="4"/><path d="M52-16h136l-8 16H60Z" fill="#2b2730" stroke="#ffc91f" stroke-width="4" stroke-linejoin="round"/>' + [62, 75, 165, 178].map(x => [8, 18, 28].map((y, i) => `<circle cx="${x}" cy="${y}" r="4.500" fill="${['#ffc91f', '#d9272e', '#5fd6c8'][i]}"/>`).join('')).join('')];
const headwear = look => HEADWEAR[Math.min(look, 7)];
