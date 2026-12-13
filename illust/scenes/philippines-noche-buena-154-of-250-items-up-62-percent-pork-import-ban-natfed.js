module.exports = (L, a) => {
  const {C, ground, flag, shop, stall, thermo, arrow, coins, person} = L;
  return {
    sun: [1090, 120, 44],
    body: ground(500) + shop(150, 500, 1.0, C.blue) + stall(370, 505, 0.95, C.red) +
      person(520, 505, 1.0, C.navy) + thermo(680, 500, 1.1, 0.85) +
      arrow(860, 330, 0.8, 'up', C.red) + coins(900, 530, 4, 0.9) +
      flag('ph', 1040, 200, 0.9, 333),
  };
};
