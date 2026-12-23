module.exports = (L, a) => {
  const {C, g, hills, ground, cship, parcel, doc, stamp, flag, sea} = L;
  const corn = (x, y) => g(x, y, 1, `<path d="M0 0 L0 -120" stroke="#6E9A4E" stroke-width="6"/><path d="M0 -40 C-30 -60 -40 -90 -38 -110 C-20 -90 -6 -70 0 -50 Z" fill="#7FAF5A"/><path d="M0 -60 C26 -80 36 -100 34 -118 C18 -100 6 -84 0 -70 Z" fill="#7FAF5A"/><ellipse cx="10" cy="-80" rx="10" ry="26" fill="#E8B83C"/>`);
  return {
    sun: [1060, 130, 50],
    body: hills(430) + ground(430, '#C9B68A') +
      corn(90, 520) + corn(150, 530) + corn(210, 515) + corn(270, 528) +
      parcel(400, 520, 1, '#D9B26A') + parcel(470, 520, 1, '#D9B26A') +
      doc(620, 470, 0.9, -6, 5, [1]) + stamp(700, 420, 0.8) +
      flag('th', 1040, 260, 0.9, 189),
  };
};
