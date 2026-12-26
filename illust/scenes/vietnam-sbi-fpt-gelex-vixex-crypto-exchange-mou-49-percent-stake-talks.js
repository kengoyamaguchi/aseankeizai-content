module.exports = (L, a) => { const { C } = L;
return { body: L.skyline('vn', 1000, 530, 0.8, '#CBD5E1') + L.floor(530) + L.bank(220, 530, 1.05) + L.pie(500, 330, 90, 0.49, C.red) + L.rack(630, 530, 1.1) + L.rack(740, 530, 1.1) + L.coins(480, 530, 4, 1.1) + L.person(890, 540, 1.1, C.navy) + L.person(955, 540, 1.1, C.teal) + L.flag('vn', 1085, 320, 1, 210) }; };
