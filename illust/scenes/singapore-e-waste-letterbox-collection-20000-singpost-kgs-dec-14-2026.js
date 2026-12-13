module.exports = (L, a) => {
  const {C, hills, ground, blocks, person, parcel, env, phone, sprout} = L;
  return {
    sun: [1080, 120, 46],
    body: hills(450) + ground(520) +
      blocks(60, 520, [[0, 110, 220], [120, 90, 160], [220, 110, 250]], '#A3ADC4') +
      person(480, 520, 1, C.navy) + parcel(580, 520, 1.3, C.gold) + env(760, 330, 0.9) +
      phone(960, 340, 0.9, `<rect x="-42" y="-84" width="84" height="50" rx="8" fill="${C.blue}"/>`) +
      sprout(1100, 480, 1),
  };
};
