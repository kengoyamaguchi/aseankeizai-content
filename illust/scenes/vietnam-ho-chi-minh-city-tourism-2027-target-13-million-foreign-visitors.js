module.exports = (L, a) => ({
  sun: [1070, 140, 56], body: L.clouds([[260, 190, 0.8], [900, 130, 0.7]]) + L.skyline('vn', 880, 470, 1, '#A9B8CC') + L.ground(470, L.C.green) + L.plane(560, 210, 1) + L.palm(110, 500, 1) + L.shop(300, 550, 0.95, L.C.red) + L.person(480, 552, 1, L.C.blue) + L.person(560, 552, 1, L.C.gold),
});
