module.exports = (L, a) => {
  const {C, skyline, ground, pylon, wire, track, train, crane, coins, person, flag} = L;
  return { sun: [1080, 110, 44], body: skyline('th', 930, 420, 0.75, '#D6C9B0') + ground(420, '#C9B68A') + pylon(180, 440, 1) + pylon(480, 440, 1) + wire([243, 290], [417, 290], 24) + wire([227, 252], [433, 252], 24) + crane(680, 440, 1.3) + track(530) + train(120, 530, 0.95, 4) + person(880, 600, 1.05, C.teal, C.gold) + coins(970, 600, 5, 1) + flag('th', 1090, 320, 0.95, 221) };
};
