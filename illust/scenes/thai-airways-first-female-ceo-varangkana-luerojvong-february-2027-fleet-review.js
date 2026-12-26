module.exports = (L, a) => { const { C } = L;
return { sun: [1060, 130, 48], body: L.clouds([[600,150,1],[250,200,0.8]]) + L.skyline('th', 150, 500, 0.8, '#D6C9B0') + L.ground(500, '#C9CDD2') + L.plane(520, 270, 1.9) + L.person(760, 570, 1.5, C.navy) + L.doc(880, 540, 0.8, 0, 5, [2]) + L.pump(330, 560, 1.0) + L.flag('th', 1070, 330, 1, 170) }; };
