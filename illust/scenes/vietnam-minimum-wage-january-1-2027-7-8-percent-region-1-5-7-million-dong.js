module.exports = (L, a) => { const { C } = L; return {
  sun: [1090, 120, 48],
  body: L.clouds([[640, 140, 0.9]]) + L.hills(430) + L.ground(450, '#C9B68A') + L.factory(620, 450, 1.5, '#F7D36B')
    + L.flag('vn', 1000, 260, 1, 190)
    + L.person(130, 570, 1.25, C.navy, C.gold) + L.person(240, 570, 1.25, C.teal, C.gold) + L.person(350, 570, 1.25, C.blue, C.gold)
    + L.coins(520, 575, 3, 1.1) + L.coins(630, 575, 5, 1.1) + L.coins(740, 575, 7, 1.1) + L.coins(850, 575, 9, 1.1),
}; };
