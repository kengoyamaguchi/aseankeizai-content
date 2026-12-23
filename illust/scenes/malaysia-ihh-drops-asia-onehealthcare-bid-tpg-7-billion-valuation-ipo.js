module.exports = (L, a) => {
  const {C, g, floor, skyline, doc, bell, coins, flag, barrier} = L;
  const hospital = g(0, 0, 1, `<rect x="120" y="300" width="260" height="240" fill="#E8EEF4"/><rect x="120" y="290" width="260" height="14" fill="#9FB0C4"/>` + [0,1,2].map(r=>[0,1,2,3].map(c=>`<rect x="${140+c*60}" y="${330+r*60}" width="36" height="34" fill="#A9C1D9"/>`).join('')).join('') + `<rect x="232" y="480" width="36" height="60" fill="#5B6B85"/><rect x="236" y="240" width="28" height="80" fill="${C.red}"/><rect x="210" y="266" width="80" height="28" fill="${C.red}"/>`);
  return {
    body: skyline('my', 1080, 540, 0.9, '#C5D0C0') + floor(540) + hospital +
      barrier(440, 540, 160) + doc(700, 500, 0.9, -6, 5, [1]) + bell(860, 330, 0.9) + coins(860, 540, 4, 0.9) +
      flag('my', 960, 300, 0.7, 342),
  };
};
