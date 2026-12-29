module.exports = (L, a) => {
  const {C, skyline, ground, rack, crane, coins, flag, parcel, factory} = L;
  return { sun: [1090, 110, 42], body: skyline('vn', 560, 450, 0.9, '#C5D0DC') + ground(450, C.green) + ground(540, '#B9B2A5') + rack(70, 540, 1.1) + rack(180, 540, 1.1) + crane(380, 540, 1.7) + parcel(512, 512, 1, C.red) + parcel(602, 512, 1, C.teal) + factory(680, 540, 1.15) + coins(910, 540, 5, 1.1) + coins(1000, 540, 10, 1.1) + flag('vn', 1090, 320, 0.95, 231) };
};
