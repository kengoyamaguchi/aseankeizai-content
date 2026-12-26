module.exports = (L, a) => { const { C } = L;
return { sun: [980, 130, 46], body: L.hills(480, '#A8B9C9') + L.ground(480, '#B9C79A') + L.gasPlant(80, 540, 1.2) + L.factory(390, 540, 1.0) + L.doc(690, 340, 1.0, 4, 6, [1, 4]) + L.magnifier(790, 390, 0.8) + L.pylon(930, 540, 0.95) + L.flag('id', 1080, 310, 1, 170) }; };
