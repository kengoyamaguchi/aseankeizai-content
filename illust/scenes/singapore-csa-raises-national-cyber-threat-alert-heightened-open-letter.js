module.exports = (L, a) => {
  const {C, floor, skyline, rack, warn, env, magnifier, flag} = L;
  return {
    body: skyline('sg', 900, 540, 1, '#CBD5E1') + floor(540) +
      rack(160, 540, 1.1) + rack(300, 540, 1.1) + warn(520, 540, 1.1) +
      env(700, 330, 1) + magnifier(860, 250, 0.9) + flag('sg', 1060, 340, 0.8, 250),
  };
};
