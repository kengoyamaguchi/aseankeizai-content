module.exports = (L, a) => {
  const {C, g, ground, hills, skyline, blocks, house, person, coins, plane, palm, flag, doc, stamp, bank, arrow, car, phone, factory, shop, stall, magnifier, safe, tag, route, rack, charger, chip} = L;
  return { sun:[1070,120,48], body: ground(500,'#C9CDBE')+skyline('sg',160,500,0.75,'#C3CEDA')+car(350,585,1.3,C.teal,true)+charger(130,585,1.1)+coins(570,580,3,1.2)+car(780,585,1.2,C.gray)+coins(960,580,12,1.3)+flag('sg',1085,330,1,250) };
};
