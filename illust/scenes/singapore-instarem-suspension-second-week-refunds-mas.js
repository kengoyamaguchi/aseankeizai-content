module.exports = (L, a) => {
  const {C, floor, skyline, phone, warn, barrier, coins, plane, flag} = L;
  return {
    sun: [1100, 130, 36],
    body: floor(540) + skyline('sg', 170, 540, 0.9) +
      plane(700, 170, 0.8) +
      phone(420, 400, 1.15, `<rect x="-42" y="-84" width="84" height="60" rx="6" fill="#E1E8F0"/><rect x="-42" y="70" width="84" height="16" rx="8" fill="${C.gray}"/>`) + warn(420, 330, 0.5) +
      barrier(560, 436, 220) +
      coins(880, 540, 5, 1.0) +
      flag('sg', 1010, 330, 0.9, 233),
  };
};
