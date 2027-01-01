module.exports = (L, a) => {
  const {C, g, ground, hills, skyline, blocks, house, person, coins, plane, palm, flag, doc, stamp, bank, arrow, car, phone, factory, shop, stall, magnifier, safe, tag, route, rack, charger, chip} = L;
  return { sun:[1070,120,48], body: hills(460)+ground(500,'#C9CDBE')+skyline('th',160,500,0.7,'#C3CEDA')+car(440,585,1.7,C.navy,true)+charger(690,585,1.25)+coins(810,580,4,1.3)+coins(900,580,8,1.3)+coins(990,580,13,1.3)+flag('th',1085,330,1,250) };
};
