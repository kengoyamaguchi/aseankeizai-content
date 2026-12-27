module.exports = (L, a) => { const { C } = L; return {
  sun: [1090, 120, 48],
  body: L.skyline('th', 180, 480, 0.85, '#C9B68A') + L.ground(480, '#D8CDB6')
    + L.pump(420, 555, 1.25) + L.car(680, 560, 1.15, C.blue) + L.tag(560, 300, 0.7, -8) + L.arrow(690, 300, 0.7, 'down', C.green)
    + L.sprout(960, 560, 1.1) + L.palm(1090, 555, 1),
}; };
