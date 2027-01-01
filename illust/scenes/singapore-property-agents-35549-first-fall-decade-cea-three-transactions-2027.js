module.exports = (L, a) => {
  const {C, g, ground, hills, skyline, blocks, house, person, coins, plane, palm, flag, doc, stamp, bank, arrow, car, phone, factory, shop, stall, magnifier, safe, tag, route, rack, charger, chip} = L;
  return { sun:[1070,120,48], body: ground(500,'#C9CDBE')+skyline('sg',160,500,0.75,'#C3CEDA')+house(520,580,1.7,true)+house(720,580,1.2)+person(150,585,1.3,C.navy)+person(240,585,1.3,C.teal)+person(330,585,1.3,C.gray)+doc(900,540,1.1,5,5,[1])+flag('sg',1085,330,1,250) };
};
