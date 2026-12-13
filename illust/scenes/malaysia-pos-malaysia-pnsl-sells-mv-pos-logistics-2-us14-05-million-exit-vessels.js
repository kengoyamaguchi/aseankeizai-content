module.exports = (L, a) => {
  const {C, sea, cship, crane, parcel, coins, palm} = L;
  return {
    sun: [1080, 120, 50],
    body: sea(400, [[100, 580, 70], [260, 610, 60], [640, 590, 70], [520, 440, 50]]) +
      `<rect x="740" y="470" width="460" height="160" fill="#C2A77E"/><rect x="740" y="470" width="460" height="10" fill="#9E8562"/>` +
      cship(420, 470, 0.9, 1) +
      crane(870, 470, 1.2, C.red) + parcel(990, 442, 1.1) + coins(1100, 470, 4, 0.9),
  };
};
