module.exports = (L, a) => { const { C } = L; return {
  sun: [1090, 110, 46],
  body: L.skyline('ph', 930, 460, 0.75, '#CBD5E1') + L.floor(460) + L.bank(210, 460, 1.05)
    + L.board(400, 200, 420, 240, [0.75, 0.6, 0.45, 0.3], C.navy, {dash: [0.3, 0.5, 0.75], dcol: C.gold, total: 7})
    + L.thermo(930, 500, 1.2, 0.85) + L.sprout(560, 550, 1) + L.coins(690, 580, 4, 1.1) + L.person(1080, 595, 1.15, C.teal),
}; };
