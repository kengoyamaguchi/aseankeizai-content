module.exports = (L, a) => {
  const {C, g, ground, hills, sea, skyline, blocks, house, person, coins, plane, palm, flag, doc, stamp, bank, arrow, car, factory, shop, magnifier, tag, route, charger, crane, train, track, cship, parcel, pump, sprout, bars, merge} = L;
  return { sun:[1070,120,48], body: ground(480,'#C9CDBE')+skyline('my',640,480,0.8,'#C3CEDA')+factory(90,480,1.7)+car(200,590,1.1,C.red)+car(500,590,1.1,C.navy)+car(800,590,1.1,C.teal,true)+charger(990,590,1)+arrow(930,300,1,'up',C.gold)+flag('my',1085,330,1,260) };
};
