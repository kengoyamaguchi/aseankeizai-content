module.exports = (L, a) => { const { C } = L; return {
  sun: [1080, 120, 46],
  body: L.skyline('ph', 180, 500, 0.9, '#CBD5E1') + L.ground(500, '#D8CDB6')
    + L.coins(330, 555, 12, 1.15) + L.coins(430, 555, 7, 1.15) + L.coins(530, 555, 4, 1.15)
    + L.person(650, 560, 1.1, C.navy, C.gold) + L.chip(690, 330, 0.75) + L.person(730, 560, 1.1, C.teal, C.gold)
    + L.tower(920, 540, 1.05) + L.flag('ph', 1030, 330, 1, 190),
}; };
