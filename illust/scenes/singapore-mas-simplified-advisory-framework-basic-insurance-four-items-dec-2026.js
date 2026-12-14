module.exports = (L, a) => {
  const {C, hills, ground, skyline, bank, doc, person, house, stamp} = L;
  // 地面 y=520。金融当局の建物、4行だけの簡単な書類、顧客と家（保障）。
  return {
    sun: [1080, 120, 44],
    body: hills(460) + ground(520) + skyline('sg', 900, 520, 0.9, '#CBD5E1') +
      bank(130, 520, 0.9) +
      doc(500, 400, 1.2, -4, 4, [1]) + stamp(610, 360, 0.8) +
      person(720, 520, 1.1, C.navy) +
      house(830, 520, 1.0, true),
  };
};
