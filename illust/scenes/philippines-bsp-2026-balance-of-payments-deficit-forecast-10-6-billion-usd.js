module.exports = (L, a) => {
  const {C, floor, bank, cship, arrow, coins, bars, flag, sea, g} = L;
  const barrel = x => g(x, 540, 1, `<rect x="-34" y="-96" width="68" height="96" rx="8" fill="${C.navy}"/><rect x="-38" y="-72" width="76" height="8" fill="#5B6B85"/><rect x="-38" y="-32" width="76" height="8" fill="#5B6B85"/>`);
  return { body: floor(540) + bank(250, 540, 1.15) + flag('ph', 450, 310, 0.95, 242) + barrel(600) + barrel(684) + coins(790, 540, 3, 1) + bars(870, 540, 270, [0.5, 0.93, 0.83], [C.navy, C.red, C.gold], 300) };
};
