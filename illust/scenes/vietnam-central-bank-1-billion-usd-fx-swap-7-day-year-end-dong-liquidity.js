module.exports = (L, a) => { const { C } = L; return {
  body: L.hills(440) + L.ground(520, '#D8CDB6') + L.bank(190, 530, 1.1) + L.route([[430, 330], [590, 230], [750, 330]], C.gold, true)
    + L.route([[750, 420], [590, 500], [430, 420]], C.teal, true) + L.note(590, 270, 0.8, -6, C.green) + L.coins(590, 560, 5, 1.0)
    + L.blocks(780, 520, [[0, 80, 170], [90, 90, 230], [190, 70, 140]], C.navy) + L.flag('vn', 1090, 330, 1, 190),
}; };
