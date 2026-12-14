module.exports = (L, a) => {
  const {C, hills, ground, skyline, blocks, person, parcel, plane, clouds} = L;
  // 地面 y=520。空港ターミナル（ビル群）、旅客の列、荷物、離陸する飛行機、モナス。
  return {
    sun: [1090, 120, 44],
    body: hills(450) + ground(520) + clouds([[560, 150, 0.9]]) + plane(800, 200, 1) +
      blocks(90, 520, [[0, 220, 120, '#A3ADC4'], [230, 130, 90, '#B9C2CF'], [370, 90, 140, '#A3ADC4']], '#A3ADC4') +
      skyline('id', 1075, 520, 0.7, '#D3DBE5') +
      person(600, 520, 1, C.navy) + person(660, 520, 1, C.red) + person(720, 520, 1, C.teal) +
      parcel(790, 492, 1.0, C.gold) + parcel(865, 492, 0.9),
  };
};
