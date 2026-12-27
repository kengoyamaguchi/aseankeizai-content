module.exports = (L, a) => { const { C } = L; return {
  sun: [1090, 110, 46],
  body: L.clouds([[620, 130, 0.8]]) + L.skyline('sg', 850, 450, 0.9, '#CBD5E1') + L.ground(450, '#C9CDD3')
    + '<path d="M430 590 V540 H580 V490 H730 V440 H880 V390 H1030 V590 Z" fill="#8D97A8"/><path d="M430 540 H580 V552 H430 Z M580 490 H730 V502 H580 Z M730 440 H880 V452 H730 Z M880 390 H1030 V402 H880 Z" fill="#C9A24B"/>'
    + L.person(505, 540, 0.95, C.teal) + L.person(655, 490, 0.95, C.navy) + L.person(805, 440, 0.95, C.red) + L.person(955, 390, 0.95, C.blue)
    + L.doc(220, 500, 1.5, -4, 5, [1]) + L.stamp(300, 520, 1),
}; };
