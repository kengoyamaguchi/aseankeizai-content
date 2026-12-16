module.exports = (L, a) => {
  const {C, sea, skyline, person, palm, shop, plane, cship, arrow} = L;
  return {
    sun: [1060, 120, 46],
    body: sea(430, [[640, 480, 60], [780, 600, 80], [1000, 600, 90], [1120, 490, 50]]) +
      `<rect x="0" y="420" width="580" height="50" fill="#C2A77E"/><rect x="0" y="470" width="580" height="14" fill="#9E8562"/>` +
      skyline("vn", 300, 420, 0.7, '#D3DBE5') +
      person(110, 422, 1, C.navy) + person(180, 422, 1, C.red) + palm(330, 422, 0.9) +
      shop(450, 422, 0.9, C.blue) + plane(850, 170, 0.9) + cship(900, 520, 0.8, -1) +
      arrow(1050, 300, 0.7, 'up', C.teal),
  };
};
