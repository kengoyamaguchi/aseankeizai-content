module.exports = (L, a) => {
  const {C, floor, skyline, bank, barrier, shop, doc, flag} = L;
  return {
    sun: [1060, 110, 40],
    body: skyline('th', 1000, 530, 0.85) + floor(530) +
      bank(330, 530, 1) + barrier(520, 470, 160) + shop(760, 530, 0.9, C.blue) +
      doc(620, 360, 0.6, 6, 5) + flag('th', 1080, 330, 0.8, 250),
  };
};
