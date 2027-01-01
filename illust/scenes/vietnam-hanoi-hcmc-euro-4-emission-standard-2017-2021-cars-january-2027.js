module.exports = (L, a) => {
  const {C, g, ground, hills, skyline, blocks, house, person, coins, plane, palm, flag, doc, stamp, bank, arrow, car, phone, factory, shop, stall, magnifier, safe, tag, route, rack, charger, chip} = L;
  return { sun:[1070,120,48], body: ground(500,'#C9CDBE')+skyline('vn',150,500,0.8,'#C3CEDA')+car(330,585,1.5,C.blue)+g(120,560,1,'<circle cx="20" cy="0" r="14" fill="#A9AFB8"/><circle cx="-8" cy="-16" r="20" fill="#BCC1C9"/><circle cx="-42" cy="-34" r="26" fill="#CED2D8"/>')+magnifier(610,420,1.1)+doc(830,540,1.1,-4,5,[2])+stamp(960,440,1.1)+flag('vn',1085,330,1,250) };
};
