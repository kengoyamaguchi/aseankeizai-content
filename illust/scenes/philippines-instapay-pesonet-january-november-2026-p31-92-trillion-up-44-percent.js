module.exports = (L, a) => { const { C } = L;
return { body: L.skyline('ph', 1000, 530, 0.85, '#CBD5E1') + L.floor(530) + L.bank(210, 530, 1.05) + L.phone(480, 405, 1.05, '') + L.route([[560,330],[640,250],[720,330]], C.gold, true) + L.phone(800, 405, 1.05, '') + L.coins(640, 530, 6, 1.1) + L.flag('ph', 1085, 320, 1, 210) }; };
