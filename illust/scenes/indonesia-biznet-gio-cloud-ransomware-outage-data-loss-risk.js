module.exports = (L, a) => {
  const {C, floor, skyline, rack, warn, barrier, signal, flag} = L;
  return {
    body: skyline('id', 900, 540, 0.85, '#CBD5E1') + floor(540) +
      rack(170, 540, 1.3) + rack(310, 540, 1.3) +
      warn(560, 330, 1.0) +
      barrier(500, 436, 170) +
      signal(820, 280, 36, C.red) +
      flag('id', 1060, 350, 0.9, 211),
  };
};
