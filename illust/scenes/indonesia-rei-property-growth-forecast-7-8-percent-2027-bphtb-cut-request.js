module.exports = (L, a) => { const { C } = L;
return { sun: [640, 130, 44], body: L.skyline('id', 980, 530, 0.8, '#D6C9B0') + L.ground(530, '#B9C79A') + L.house(160, 530, 1.4, true) + L.house(350, 530, 1.1, true) + L.house(500, 530, 0.9) + L.tag(625, 330, 0.7, -8) + L.doc(800, 430, 0.95, 4, 5, [3]) + L.person(920, 535, 1, C.navy) + L.flag('id', 1080, 330, 1, 200) }; };
