module.exports = (L, a) => {
  const {C, floor, skyline, factory, shop, tag, doc, flag, g} = L;
  let bottles = '';
  for (let i = 0; i < 5; i++) {
    const x = -60 + i * 28;
    bottles += `<rect x="${x}" y="-92" width="18" height="46" rx="6" fill="#8B5A2B"/><rect x="${x + 5}" y="-108" width="8" height="18" fill="#6B4423"/>`;
  }
  const crate = bottles + '<rect x="-75" y="-52" width="150" height="52" fill="#D9A441"/>' +
    '<rect x="-75" y="-52" width="150" height="8" fill="#B7832F"/>';
  return {
    sun: [1090, 120, 44],
    body: skyline('vn', 880, 540, 0.9, '#CBD5E1') + floor(540) +
      factory(70, 540, 1.0) +
      shop(290, 540, 1.1, C.teal) +
      g(530, 540, 1.0, crate) +
      tag(730, 360, 0.85, -8) +
      doc(890, 500, 0.8, 0, 5) +
      flag('vn', 1060, 350, 0.9, 211),
  };
};
