module.exports = (L, a) => { const { C } = L; return {
  sun: [1090, 110, 46],
  body: L.skyline('th', 985, 470, 0.95, '#D6C9B0') + L.floor(470) + L.bank(300, 470, 1.3)
    + L.barrier(560, 420, 220) + '<path d="M575 444 V480 M765 444 V480" stroke="#1F3A5F" stroke-width="8"/>'
    + L.doc(660, 380, 0.95, 4, 5, [1]) + L.stamp(815, 310, 1)
    + L.coins(610, 580, 4, 1.1) + L.coins(720, 580, 4, 1.1) + L.rack(840, 590, 0.75) + L.flag('th', 492, 280, 0.9, 211),
}; };
