module.exports = (L, a) => { const { C } = L;
return { body: L.skyline('vn', 1000, 530, 0.8, '#CBD5E1') + L.floor(530) + L.bank(220, 530, 1.05) + L.doc(450, 350, 0.95, -5, 5, [1]) + L.stamp(520, 370, 0.9) + L.person(640, 550, 1.25, C.blue) + L.barrier(720, 470, 200) + L.plane(780, 230, 1.2) + L.flag('vn', 1085, 320, 1, 210) }; };
