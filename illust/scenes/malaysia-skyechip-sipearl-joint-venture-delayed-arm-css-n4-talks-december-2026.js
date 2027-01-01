module.exports = (L, a) => {
  const {C, g, ground, hills, skyline, blocks, house, person, coins, plane, palm, flag, doc, stamp, bank, arrow, car, phone, factory, shop, stall, magnifier, safe, tag, route, rack, charger, chip} = L;
  return { sun:[1070,120,48], body: ground(500,'#C9CDBE')+skyline('my',120,500,0.75,'#C3CEDA')+chip(560,330,1.3)+person(330,585,1.5,C.navy)+person(790,585,1.5,C.teal)+doc(560,570,0.8,0,4)+rack(900,580,1.1)+flag('my',1085,330,1,250) };
};
