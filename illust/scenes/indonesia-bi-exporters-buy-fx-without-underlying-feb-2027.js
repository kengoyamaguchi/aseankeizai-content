module.exports = (L, a) => {
  const {C, ground, hills, bank, cship, crane, note, coins, flag, sea} = L;
  return {
    body: hills(470) + ground(470) + bank(180, 470, 1.1) +
      crane(520, 470, 0.9, C.blue) + coins(760, 470, 6, 1) +
      note(900, 300, 1, -10, C.green) + flag('id', 1040, 280, 0.8, 237),
  };
};
