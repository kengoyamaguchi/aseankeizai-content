module.exports = (L, a) => ({
  sun: [1090, 120, 44], body: L.skyline('th', 1080, 470, 0.8, '#D6C9B0') + L.ground(470, '#C9B68A') + L.factory(110, 540, 1.3) + L.barrier(470, 500, 300) + L.doc(870, 540, 1.0, -4, 5, [2]),
});
