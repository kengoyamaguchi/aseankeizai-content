module.exports = (L, a) => { const { C } = L;
return { sun: [500, 130, 42], body: L.skyline('my', 960, 530, 0.85, '#C5D0C0') + L.floor(530) + L.shop(60, 530, 1.1, C.teal) + L.car(330, 540, 1.2, C.blue) + L.bars(560, 530, 260, [0.82, 0.8, 0.95], ['#A3ADC4', '#A3ADC4', C.red], 290) + L.arrow(850, 280, 0.7, 'up', C.red) + L.flag('my', 1090, 320, 1, 210) }; };
