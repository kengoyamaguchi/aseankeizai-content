module.exports = (L, a) => {
  const {C, g, ground, hills, skyline, blocks, house, person, coins, plane, palm, flag, doc, stamp, bank, arrow, car, phone, factory, shop, stall, magnifier, safe, tag, route, rack, charger, chip} = L;
  return { sun:[1070,120,48], body: ground(500,'#C9CDBE')+skyline('vn',150,500,0.8,'#C3CEDA')+bank(310,580,1.1)+route([[490,420],[590,300],[700,420]],C.red,true)+blocks(700,580,[[0,80,230],[92,70,300],[174,70,190]],'#7C8CA6')+coins(540,580,7,1.3)+coins(630,580,4,1.3)+coins(1010,580,6,1.2)+flag('vn',1085,330,1,250) };
};
