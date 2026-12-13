module.exports = (L, a) => {
  const {C, floor, factory, rack, coins, flag, person} = L;
  return {
    body: floor(530) + factory(110, 530, 1.2) +
      rack(560, 530, 1) + rack(660, 530, 1) +
      person(790, 530, 0.9, C.navy) +
      coins(900, 530, 5, 1) +
      flag('ph', 1040, 300, 0.9, 256),
  };
};
