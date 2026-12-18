module.exports = (L, a) => {
  const {C, floor, skyline, doc, phone, env, rack, person, route} = L;
  const screen = [0, 1, 2, 3].map(i => `<rect x="-42" y="${-80 + i * 34}" width="84" height="24" rx="5" fill="#E1E8F0"/><rect x="-34" y="${-72 + i * 34}" width="44" height="8" rx="4" fill="${i === 0 ? C.red : C.navy}" opacity="0.7"/>`).join('');
  return {
    body: skyline('ph', 1000, 520, 0.9, '#CBD5E1') + floor(520) +
      doc(180, 470, 1.0, -6, 6, [1, 3]) + phone(400, 370, 1.0, screen) +
      route([[470, 280], [560, 200], [650, 260]], C.navy) + env(700, 330, 0.75) +
      rack(800, 520, 0.95) + person(950, 520, 0.95, C.navy),
  };
};
