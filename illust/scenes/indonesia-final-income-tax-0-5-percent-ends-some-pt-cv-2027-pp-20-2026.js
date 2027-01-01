module.exports = (L, a) => {
  const {C, g, ground, hills, skyline, blocks, house, person, coins, plane, palm, flag, doc, stamp, bank, arrow, car, phone, factory, shop, stall, magnifier, safe, tag, route, rack, charger, chip} = L;
  return { sun:[1070,120,48], body: ground(500,'#C9CDBE')+skyline('id',130,500,0.8,'#C3CEDA')+shop(200,580,1.5,C.teal)+doc(500,545,1.15,-5,5,[3])+arrow(660,430,0.8,'right',C.red)+coins(770,580,5,1.3)+tag(890,380,0.8,-8)+person(960,585,1.3,C.navy)+flag('id',1085,330,1,250) };
};
