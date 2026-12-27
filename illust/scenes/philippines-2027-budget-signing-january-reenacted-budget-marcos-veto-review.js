module.exports = (L, a) => { const { C } = L; return {
  sun: [1090, 110, 46],
  body: L.clouds([[640, 140, 0.8]]) + L.skyline('ph', 900, 450, 0.8, '#CBD5E1') + L.ground(450, '#C9CDD3') + L.bank(230, 450, 1.1)
    + '<path d="M420 500 H880 V524 H420 Z" fill="#8A5A34"/><path d="M450 524 H474 V605 H450 Z M826 524 H850 V605 H826 Z" fill="#6F4627"/>'
    + L.doc(570, 474, 1.3, -3, 6, [2]) + L.magnifier(730, 420, 0.9) + L.coins(960, 590, 6, 1.1) + L.coins(1050, 590, 4, 1.1),
}; };
