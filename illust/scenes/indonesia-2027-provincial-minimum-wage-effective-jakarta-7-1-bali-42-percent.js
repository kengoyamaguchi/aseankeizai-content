module.exports = (L, a) => ({
  sun: [1090, 120, 44], body: L.skyline('id', 1020, 480, 0.9, '#B7C7B7') + L.ground(480, '#C9B68A') + L.factory(90, 550, 1.1) + L.person(400, 552, 1, L.C.navy, L.C.gold) + L.person(480, 552, 1, L.C.teal, L.C.gold) + L.coins(620, 552, 3, 1.1) + L.coins(740, 552, 5, 1.1) + L.coins(860, 552, 9, 1.1),
});
