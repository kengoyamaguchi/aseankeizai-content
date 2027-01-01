module.exports = (L, a) => {
  const {C, g, ground, hills, skyline, blocks, house, person, coins, plane, palm, flag, doc, stamp, bank, arrow, car, phone, factory, shop, stall, magnifier, safe, tag, route, rack, charger, chip} = L;
  return { sun:[1070,120,48], body: ground(500,'#C9CDBE')+skyline('th',150,500,0.7,'#C3CEDA')+car(260,585,1.5,C.teal)+person(530,585,1.4,C.navy)+person(620,585,1.3,C.red)+person(705,585,1.15,C.gold)+doc(870,540,1.15,4,5,[0])+stamp(990,430,1)+flag('th',1085,330,1,250) };
};
