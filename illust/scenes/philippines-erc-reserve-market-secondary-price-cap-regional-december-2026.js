module.exports = (L, a) => ({
  sun: [150, 170, 44], body: L.hills(460, '#A8B9C9') + L.ground(460, L.C.green) + L.gasPlant(120, 540, 1.05) + L.pylon(560, 560, 0.9) + L.house(760, 550, 1, true) + L.house(890, 550, 1, true) + '<path d="M700 210 H1110" stroke="' + L.C.red + '" stroke-width="9" stroke-linecap="round"/>' + L.bolt(770, 290, 0.9, true) + L.bolt(900, 290, 0.9, true) + L.bolt(1030, 290, 0.9, true),
});
