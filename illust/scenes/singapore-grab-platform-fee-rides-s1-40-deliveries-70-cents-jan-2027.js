module.exports = (L, a) => {
  const {C, hills, ground, skyline, car, parcel, phone, person, tag, flag} = L;
  return {
    sun: [1080, 130, 42],
    body: hills(500) + ground(500) + skyline('sg', 720, 500, 0.9, '#CBD5E1') +
      car(170, 500, 1.2, C.teal) +
      person(420, 500, 1, C.navy) +
      parcel(500, 500, 1, C.gold) +
      phone(600, 500, 0.9, '') +
      tag(300, 240, 1, -10) +
      flag('sg', 1090, 310, 0.8, 237),
  };
};
