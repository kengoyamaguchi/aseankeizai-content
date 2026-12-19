module.exports = (L, a) => {
  const {C, floor, skyline, rack, phone, warn, magnifier, flag} = L;
  return {
    body: skyline('sg', 1000, 560, 0.6, '#D3DBE5') + floor(560) +
      rack(160, 560, 1.0) + rack(300, 560, 1.0) +
      warn(520, 330, 1.0) + magnifier(700, 300, 1.0) +
      flag('sg', 1080, 300, 0.8, 325),
  };
};
