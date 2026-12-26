module.exports = (L, a) => { const { C } = L;
return { body: L.skyline('ph', 1000, 530, 0.85, '#CBD5E1') + L.floor(530) + L.shop(90, 530, 1.5, C.blue) + L.phone(400, 395, 1.1, '') + L.stamp(400, 385, 1.1) + L.parcel(550, 505, 0.95, C.gold) + L.parcel(640, 505, 0.95, C.gold) + L.doc(790, 500, 1.0, 0, 5, [1]) + L.person(930, 540, 1.15, C.teal) + L.flag('ph', 1085, 320, 1, 210) }; };
