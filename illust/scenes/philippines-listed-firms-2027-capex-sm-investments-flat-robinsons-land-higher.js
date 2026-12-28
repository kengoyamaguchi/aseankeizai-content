module.exports = (L, a) => { const { C } = L; return {
  sun: [1090, 110, 46],
  body: L.skyline('ph', 930, 460, 0.8, '#CBD5E1') + L.ground(460, '#C9CDD3')
    + '<rect x="110" y="280" width="420" height="180" fill="#F3E7D0"/><rect x="110" y="262" width="420" height="22" fill="#1F3A5F"/><rect x="150" y="310" width="90" height="60" fill="#9CC0D6"/><rect x="400" y="310" width="90" height="60" fill="#9CC0D6"/><rect x="270" y="330" width="100" height="130" fill="#6F93B3"/><path d="M320 330 V460" stroke="#1F3A5F" stroke-width="4"/>'
    + L.crane(660, 460, 1.8, C.gold) + L.coins(640, 580, 4, 1.2) + L.coins(760, 580, 4, 1.2) + L.person(960, 590, 1.1, C.navy),
}; };
