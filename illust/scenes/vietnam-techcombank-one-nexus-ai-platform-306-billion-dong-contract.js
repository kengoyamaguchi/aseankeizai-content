module.exports = (L, a) => {
  const {C, floor, bank, brain, rack, phone} = L;
  return {
    body: floor(540) +
      bank(200, 540, 0.9) +
      brain(470, 320, 1) +
      rack(660, 540, 1) + rack(760, 540, 1) +
      phone(980, 380, 1, ''),
  };
};
