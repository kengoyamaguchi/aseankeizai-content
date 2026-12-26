module.exports = (L, a) => { const { C } = L;
return { sun: [560, 130, 44], body: L.skyline('ph', 940, 530, 0.8, '#C5D0DC') + L.ground(530, '#B9C2CC') + L.pump(170, 530, 1.4) + L.car(420, 540, 1.25, C.blue) + L.bars(600, 530, 240, [0.95, 0.7, 0.5, 0.62], ['#A3ADC4', '#A3ADC4', '#A3ADC4', C.red], 250) + L.arrow(860, 290, 0.75, 'up', C.red) + L.flag('ph', 1080, 330, 1, 200) }; };
