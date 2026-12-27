module.exports = (L, a) => { const { C } = L; return {
  sun: [1090, 110, 46],
  body: L.clouds([[640, 130, 0.9]])
    + '<path d="M600 430 L800 210 L930 340 L1030 240 L1200 420 V430 Z" fill="#8FA88A"/>' + L.hills(430) + L.ground(430)
    + '<path d="M0 420 H1200 V456 H0 Z" fill="#8D97A8"/><path d="M0 416 H1200" stroke="#F7F1E6" stroke-width="6"/><path d="M120 456 H160 V600 H120 Z M420 456 H460 V600 H420 Z M720 456 H760 V600 H720 Z M1020 456 H1060 V600 H1020 Z" fill="#7B8794"/>'
    + L.car(270, 416, 0.55, C.red) + L.car(600, 416, 0.55, C.gold) + L.car(930, 416, 0.55, C.navy)
    + L.doc(570, 590, 0.65, 0, 5, [1, 3]) + L.person(240, 600, 1, C.navy, C.gold) + L.person(330, 600, 1, C.teal, C.gold)
    + L.palm(880, 600, 0.75),
}; };
