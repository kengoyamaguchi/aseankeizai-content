module.exports = (L, a) => {
  const {C, skyline, floor, rack, gavel, doc, g, magnifier} = L;
  const shield = g(640, 330, 1, `<path d="M0 -120 L100 -84 V0 C100 66 52 106 0 130 C-52 106 -100 66 -100 0 V-84 Z" fill="${C.navy}"/><path d="M0 -96 L78 -68 V0 C78 52 42 84 0 104 Z" fill="#35506F"/><rect x="-34" y="-14" width="68" height="54" rx="8" fill="${C.gold}"/><path d="M-20 -14 V-34 a20 20 0 0 1 40 0 V-14" fill="none" stroke="${C.gold}" stroke-width="11"/>`);
  return { body: skyline('my', 1060, 540, 0.95, '#C5D0C0') + floor(540) + rack(130, 540, 1.1) + rack(235, 540, 1.1) + rack(340, 540, 1.1) + shield + doc(850, 420, 1.05, 4, 6) + gavel(1000, 480, 0.8) };
};
