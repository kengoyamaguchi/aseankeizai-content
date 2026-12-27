module.exports = (L, a) => { const { C } = L; return {
  sun: [1090, 110, 46],
  body: L.skyline('th', 900, 470, 0.95, '#D6C9B0') + L.ground(470, '#C9B68A')
    + L.shop(100, 520, 1.5, C.teal) + L.stall(400, 520, 1.1, C.red)
    + L.person(300, 580, 1.1, C.navy) + L.person(520, 580, 1.1, C.blue)
    + L.coins(640, 580, 9, 1.1) + L.coins(750, 580, 7, 1.1) + L.coins(860, 580, 5, 1.1) + L.arrow(1010, 530, 0.8, 'down', C.red),
}; };
