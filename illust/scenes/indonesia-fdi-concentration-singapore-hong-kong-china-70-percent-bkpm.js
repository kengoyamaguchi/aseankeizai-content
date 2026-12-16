module.exports = (L, a) => {
  const {C, floor, skyline, pie, coins, route, factory} = L;
  return {
    body: skyline('id', 1040, 540, 1, '#CBD5E1') + floor(540) +
      pie(260, 320, 130, 0.673, C.navy) +
      coins(470, 540, 5, 0.9) +
      route([[520, 330], [620, 230], [720, 330]], C.navy) +
      factory(700, 540, 0.9),
  };
};
