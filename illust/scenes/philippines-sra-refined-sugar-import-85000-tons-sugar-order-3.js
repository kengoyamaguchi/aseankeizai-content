module.exports = (L, a) => {
  const {C, sea, sprout, arrow, parcel, crane, cship} = L;
  return {
    sun: [1060, 130, 50],
    body: sea(430, [[640, 480, 60], [780, 600, 80], [1000, 600, 90], [1120, 490, 50]]) +
      `<rect x="0" y="420" width="580" height="50" fill="#C2A77E"/><rect x="0" y="470" width="580" height="14" fill="#9E8562"/>` +
      sprout(110, 366, 1.4) + arrow(250, 210, 0.9, 'down', C.red) +
      parcel(300, 386, 1.3) + parcel(420, 386, 1.3) + crane(520, 422, 0.9) +
      cship(900, 520, 0.8, -1),
  };
};
