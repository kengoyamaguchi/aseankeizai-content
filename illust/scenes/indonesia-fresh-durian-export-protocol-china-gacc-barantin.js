module.exports = (L, a) => {
  const {C, hills, ground, palm, parcel, plane, doc, stamp, person, flag, clouds} = L;
  return {
    sun: [1080, 130, 44],
    body: hills(450) + ground(540) + clouds([[560, 140, 0.8]]) +
      palm(80, 540, 1) + palm(190, 540, 0.8) +
      parcel(330, 512, 1.1, C.gold) +
      parcel(420, 512, 0.9, C.green) +
      person(520, 540, 0.9, C.navy) +
      plane(820, 180, 1) +
      doc(700, 500, 1, -5, 5) +
      stamp(760, 400, 0.85) +
      flag('id', 1000, 330, 0.8, 262.5),
  };
};
