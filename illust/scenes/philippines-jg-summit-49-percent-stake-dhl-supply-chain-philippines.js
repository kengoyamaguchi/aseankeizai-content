module.exports = (L, a) => {
  const {C, ground, hills, factory, parcel, train, track, pie, flag, palm} = L;
  return {
    body: hills(480) + ground(480) + factory(110, 480, 1.1, C.gold) +
      parcel(420, 480, 1, '#C8A26B') + parcel(480, 480, 0.8, '#B08850') +
      pie(700, 280, 80, 0.49, C.teal) + palm(880, 480, 1) +
      flag('ph', 1040, 290, 0.8, 237),
  };
};
