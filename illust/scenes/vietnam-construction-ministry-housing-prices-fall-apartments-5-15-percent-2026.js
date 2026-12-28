module.exports = (L, a) => { const { C } = L; return {
  sun: [1090, 110, 46],
  body: L.clouds([[620, 120, 0.8]]) + L.skyline('vn', 960, 470, 0.8, '#CBD5E1') + L.ground(470, '#C9CDD3')
    + L.blocks(130, 470, [[0, 110, 300, C.navy], [130, 110, 240, C.blue], [260, 110, 180, C.teal]])
    + L.arrow(600, 330, 1.2, 'down', C.red) + L.house(790, 570, 1.25, false) + L.person(990, 590, 1.1, C.teal),
}; };
