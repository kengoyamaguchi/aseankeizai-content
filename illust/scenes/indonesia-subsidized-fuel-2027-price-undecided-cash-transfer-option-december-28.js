module.exports = (L, a) => {
  const {C, skyline, ground, palm, person, car, pump, note, coins, flag, route} = L;
  return { sun: [1090, 110, 44], body: skyline('id', 1000, 450, 0.8, '#CBD5E1') + ground(450, C.green) + ground(535, '#B9A47A') + pump(200, 540, 1.25) + car(420, 575, 1.05, C.red) + route([[580, 330], [680, 230], [780, 330]], C.navy, true) + note(680, 180, 0.9, -8) + person(800, 560, 1.15, C.teal) + person(870, 560, 1.15, C.navy) + coins(960, 570, 5, 0.9) + flag('id', 1080, 330, 0.95, 226) };
};
