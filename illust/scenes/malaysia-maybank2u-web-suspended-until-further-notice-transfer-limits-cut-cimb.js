module.exports = (L, a) => { const { C } = L;
return { body: L.skyline('my', 1000, 530, 0.75, '#CBD5E1') + L.floor(530) + L.bank(220, 530, 1.1) + L.phone(490, 400, 1.05, '') + L.warn(490, 390, 0.6) + L.rack(620, 530, 1.1) + L.barrier(750, 470, 160) + L.flag('my', 1085, 320, 1, 210) }; };
