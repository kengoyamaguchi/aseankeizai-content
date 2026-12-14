module.exports = (L, a) => {
  const {C, skyline, floor, pie, doc, coins, flag} = L;
  return {
    sun: [1090, 130, 44],
    body: skyline('my', 930, 530, 1.1, '#CBD5E1') + floor(530) +
      pie(300, 370, 110, 0.8, C.navy) +
      doc(560, 500, 1.2, 0, 5, [1]) + coins(740, 530, 4, 1.0) +
      flag('my', 1110, 340, 0.9, 211),
  };
};
