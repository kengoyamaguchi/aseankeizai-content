module.exports = (L, a) => {
  const {C, hills, ground, skyline, bank, coins, note, phone, flag, clouds} = L;
  return {
    sun: [1080, 130, 40],
    body: hills(440) + ground(540) + clouds([[650, 120, 0.7]]) +
      skyline('id', 120, 540, 0.8) +
      bank(470, 540, 1.1) +
      coins(760, 540, 6, 1.1) + note(880, 400, 1, -12, C.green) +
      phone(975, 415, 0.9) +
      flag('id', 1070, 360, 0.8, 225),
  };
};
