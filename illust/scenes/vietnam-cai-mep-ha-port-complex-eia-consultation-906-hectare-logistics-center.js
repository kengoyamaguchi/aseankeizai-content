module.exports = (L, a) => {
  const {C, sea, crane, cship, factory, palm, flag, g} = L;
  const wh = (x, c) => g(x, 380, 1, `<path d="M0 0 V-80 L75 -112 L150 -80 V0 Z" fill="#EFE6D3" stroke="${C.navy}" stroke-width="4"/><rect x="20" y="-50" width="45" height="50" fill="${c}"/><rect x="85" y="-50" width="45" height="50" fill="${c}"/>`);
  return { sun: [1080, 110, 46], body: `<rect x="0" y="380" width="1200" height="70" fill="#C2A77E"/>` + sea(450, [[100, 590, 80], [420, 600, 90], [980, 590, 90], [1080, 510, 60]]) + wh(90, C.teal) + wh(260, C.red) + wh(430, C.gold) + factory(640, 380, 0.95) + crane(870, 445, 1.2) + crane(1010, 445, 1.2, C.navy) + cship(560, 535, 1.05, 1) };
};
