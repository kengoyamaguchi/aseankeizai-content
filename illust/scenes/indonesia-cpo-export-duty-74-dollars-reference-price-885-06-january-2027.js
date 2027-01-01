module.exports = (L, a) => {
  const {C, g, ground, hills, skyline, blocks, house, person, coins, plane, palm, flag, doc, stamp, bank, arrow, car, phone, factory, shop, stall, magnifier, safe, tag, route, rack, charger, chip} = L;
  return { sun:[1070,120,48], body: hills(440)+ground(480,'#B9C79A')+palm(140,575,1.5)+palm(300,575,1.25)+factory(430,580,1.5)+arrow(760,390,1.1,'down',C.red)+coins(870,580,9,1.3)+coins(970,580,5,1.3)+flag('id',1085,330,1,250) };
};
