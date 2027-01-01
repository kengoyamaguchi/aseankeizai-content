module.exports = (L, a) => {
  const {C, g, ground, hills, skyline, blocks, house, person, coins, plane, palm, flag, doc, stamp, bank, arrow, car, phone, factory, shop, stall, magnifier, safe, tag, route, rack, charger, chip} = L;
  return { sun:[1070,120,48], body: ground(500,'#C9CDBE')+skyline('ph',130,500,0.8,'#C5D0C0')+stall(210,580,1.1,C.red)+shop(340,580,1.3,C.teal)+doc(620,545,1.15,-4,5,[1])+stamp(745,440,1.1)+tag(900,390,0.9,-8)+person(960,585,1.3,C.navy)+flag('ph',1085,330,1,250) };
};
