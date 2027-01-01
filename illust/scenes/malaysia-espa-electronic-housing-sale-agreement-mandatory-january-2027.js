module.exports = (L, a) => {
  const {C, g, ground, hills, skyline, blocks, house, person, coins, plane, palm, flag, doc, stamp, bank, arrow, car, phone, factory, shop, stall, magnifier, safe, tag, route, rack, charger, chip} = L;
  return { sun:[1070,120,48], body: ground(500,'#C9CDBE')+skyline('my',120,500,0.75,'#C3CEDA')+house(330,580,1.9,true)+house(530,580,1.3)+phone(720,455,1.0,'<rect x="-36" y="-70" width="72" height="8" fill="#8A94A6"/><rect x="-36" y="-50" width="72" height="8" fill="#8A94A6"/><rect x="-36" y="-30" width="50" height="8" fill="#8A94A6"/><path d="M-34 40 q14 -34 24 -4 t24 -6 t18 2" stroke="#C8372D" stroke-width="5" fill="none"/>')+stamp(860,330,1.1)+safe(960,570,0.9)+flag('my',1085,330,1,250) };
};
