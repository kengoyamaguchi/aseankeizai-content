module.exports = (L, a) => { const { C } = L;
const beam=(x,x2,c)=>`<polygon points="${x},130 ${x2-60},470 ${x2+60},470" fill="${c}" opacity="0.28"/>`;
const stage=`<rect x="420" y="430" width="420" height="50" fill="#2F3B4C"/><rect x="430" y="120" width="14" height="310" fill="#536574"/><rect x="816" y="120" width="14" height="310" fill="#536574"/><rect x="420" y="112" width="420" height="20" fill="#536574"/>`;
return { body: L.skyline('id', 130, 480, 0.8, '#C9D3CC') + L.ground(480, '#D8CBB0') + stage + beam(500,560,C.gold) + beam(630,630,C.red) + beam(760,700,C.gold) + [300,390,480,570,660,750,840].map((x,i)=>L.person(x, 600, 0.95, [C.navy,C.teal,C.red,C.gold][i%4])).join('') + L.coins(960, 580, 5, 1.1) + L.flag('id', 1070, 320, 1, 160) }; };
