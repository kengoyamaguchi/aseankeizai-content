module.exports = (L, a) => { const { C } = L;
const ube = (x, y, s) => L.g(x, y, s, `<path d="M-60 -10 C-80 -50 -40 -90 10 -84 C60 -80 84 -44 66 -14 C50 6 -40 8 -60 -10 Z" fill="#6A4A3C"/><ellipse cx="46" cy="-42" rx="26" ry="34" fill="#8A5BB8"/><ellipse cx="46" cy="-42" rx="14" ry="20" fill="#A97ED3"/>`);
const rows = [0,1,2,3].map(i => `<path d="M40 ${520 + i*26} H600" stroke="#8F6B45" stroke-width="8" opacity="0.5"/>`).join('');
return { sun: [640, 130, 48], body: L.hills(470, '#A8B9C9') + L.ground(470, '#C2A77E') + rows + L.sprout(110, 510, 0.9) + L.sprout(230, 510, 0.9) + L.sprout(350, 510, 0.9) + ube(480, 520, 1.1) + ube(620, 530, 0.9) + L.factory(730, 530, 1.2) + L.flag('ph', 1080, 310, 1, 160) }; };
