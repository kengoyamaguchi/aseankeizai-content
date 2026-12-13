module.exports = (L, a) => {
  const {C, hills, ground, factory, chip, rack, parcel, flag} = L;
  return {
    sun: [1070, 120, 46],
    body: hills(530) + ground(530, C.green) +
      factory(80, 530, 1.3, '#F7D36B') + chip(480, 436, 1.1, C.navy) +
      rack(640, 530, 1) + rack(750, 530, 1) + parcel(940, 496, 1.2) +
      flag('th', 1090, 370, 0.9, 178),
  };
};
