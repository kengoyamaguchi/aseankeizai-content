module.exports = (L, a) => { const { C } = L;
return { sun: [640, 130, 44], body: L.skyline('vn', 1010, 530, 0.8, '#CBD5E1') + L.floor(530) + L.shop(70, 530, 1.15, C.teal) + L.tag(360, 260, 1, -8) + L.bars(440, 530, 190, [0.6, 0.85], ['#A3ADC4', C.red], 250) + L.arrow(700, 330, 0.75, 'up', C.red) + L.person(790, 530, 1.1, C.navy) + L.flag('vn', 1085, 320, 1, 210) }; };
