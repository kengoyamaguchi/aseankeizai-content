module.exports = (L, a) => { const { C } = L;
const gate=(x)=>`<rect x="${x}" y="410" width="80" height="130" rx="6" fill="#6E8191"/><rect x="${x+12}" y="424" width="56" height="34" fill="#DCE8F0"/>`;
return { body: L.skyline('my', 960, 540, 0.75, '#CBD5E1') + L.floor(540) + gate(120) + gate(260) + L.warn(230, 260, 0.9) + [400,470,540,610,680,750].map((x,i)=>L.person(x, 560, 1.15, [C.navy,C.red,C.teal,C.gold][i%4])).join('') + L.rack(820, 540, 0.9) + L.flag('my', 1085, 330, 1, 210) }; };
