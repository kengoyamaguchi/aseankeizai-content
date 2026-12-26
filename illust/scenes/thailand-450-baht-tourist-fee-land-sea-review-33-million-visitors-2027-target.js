module.exports = (L, a) => { const { C } = L; return {
  sun: [1080, 120, 46],
  body: L.hills(440) + L.skyline('th', 170, 520, 0.75, '#D5CFC0') + L.ground(520, '#D8CDB6') + L.plane(640, 190, 1.0)
    + L.barrier(560, 480, 230) + L.person(400, 560, 1.15, C.navy) + L.person(480, 560, 1.15, C.teal) + L.coins(880, 555, 4, 1.1)
    + L.flag('th', 1040, 330, 1, 190),
}; };
