module.exports = (L, a) => {
  const {C, skyline, floor, phone, doc, magnifier, parcel, shop} = L;
  // 床 y=560。奥にタイの寺院屋根。左にEC画面（買い物かご）のスマホ、中央に法案の書類と手数料を調べる虫めがね、右に出店者の店と小包。
  const cart = `<rect x="-42" y="-84" width="84" height="60" rx="6" fill="#E1E8F0"/><g fill="none" stroke="${C.navy}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M-30 -2 H-18 L-6 40 H26 L34 10 H-12"/></g><circle cx="-2" cy="52" r="6" fill="${C.navy}"/><circle cx="22" cy="52" r="6" fill="${C.navy}"/><rect x="-42" y="70" width="84" height="16" rx="8" fill="${C.red}"/>`;
  return {
    sun: [1090, 130, 40],
    body: skyline('th', 1060, 560, 0.85, '#D8CBB0') + floor(560) +
      phone(230, 422, 1.15, cart) +
      doc(470, 525, 1.2, -4, 6, [1, 3]) + magnifier(640, 470, 0.9) +
      shop(790, 560, 1.05, C.teal) + parcel(930, 560, 1, C.gold),
  };
};
