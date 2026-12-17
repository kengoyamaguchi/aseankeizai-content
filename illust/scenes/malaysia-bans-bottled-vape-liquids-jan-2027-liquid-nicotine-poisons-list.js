module.exports = (L, a) => {
  const {C, floor, skyline, shop, barrier, doc, gavel, warn, flag} = L;
  return {
    body: skyline('my', 1110, 540, 0.8, '#D3DBCF') + floor(540) +
      shop(80, 540, 1, C.blue) +
      barrier(260, 455, 220) +
      doc(740, 500, 1.1, -4, 6) +
      gavel(860, 420, 0.8) +
      warn(420, 280, 0.9) +
      flag('my', 980, 330, 0.8, 262.5),
  };
};
