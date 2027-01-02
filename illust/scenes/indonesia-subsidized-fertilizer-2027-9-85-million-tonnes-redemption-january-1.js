module.exports = (L, a) => {
  const {C, g, ground, hills, sea, skyline, blocks, house, person, coins, plane, palm, flag, doc, stamp, bank, arrow, car, factory, shop, magnifier, tag, route, charger, crane, train, track, cship, parcel, pump, sprout, bars, merge} = L;
  return { sun:[1070,120,48], body: hills(430)+ground(480,'#B9C79A')+factory(90,480,1.6)+parcel(620,555,1.2,C.gold)+parcel(730,555,1.2,C.gold)+sprout(160,550,1.2)+sprout(300,550,1.2)+sprout(440,550,1.2)+person(850,585,1.4,C.teal,C.gold)+palm(960,585,1.3)+flag('id',1085,330,1,250) };
};
