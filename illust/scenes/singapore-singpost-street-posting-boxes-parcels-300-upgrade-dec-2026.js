module.exports = (L, a) => {
  const {C, hills, ground, blocks, person, parcel, env, phone, palm, g} = L;
  // 地面 y=520。街頭ポスト（紺の箱、投入口2つ）を手描き。片方の口は大きい。
  const box = g(0, 0, 1, '<rect x="560" y="330" width="150" height="190" rx="14" fill="#1F3A68"/><rect x="580" y="360" width="110" height="10" rx="4" fill="#0E1A30"/><rect x="580" y="395" width="110" height="34" rx="5" fill="#0E1A30"/><rect x="575" y="505" width="120" height="15" fill="#152A4C"/>');
  return {
    sun: [1080, 120, 44],
    body: hills(450) + ground(520) +
      blocks(60, 520, [[0, 110, 210], [120, 90, 150], [220, 110, 240]], '#A3ADC4') +
      box + person(790, 520, 1, C.navy) + parcel(870, 520, 1.1, C.gold) +
      env(470, 300, 0.8) + palm(1090, 520, 1),
  };
};
