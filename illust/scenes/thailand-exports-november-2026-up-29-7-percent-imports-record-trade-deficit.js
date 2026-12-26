module.exports = (L, a) => { const { C } = L;
return { sun: [640, 120, 44], body: L.hills(400, '#B9C6D3') + L.sea(400, [[640,440,60],[900,470,80]]) + L.cship(330, 450, 1.1, -1) + L.ground(515, '#C9B68A') + L.crane(720, 545, 1.7, C.red) + L.parcel(860, 525, 0.9, C.gold) + L.parcel(940, 525, 0.9, C.gold) + L.chip(940, 300, 0.7) + L.flag('th', 1070, 330, 1, 185) }; };
