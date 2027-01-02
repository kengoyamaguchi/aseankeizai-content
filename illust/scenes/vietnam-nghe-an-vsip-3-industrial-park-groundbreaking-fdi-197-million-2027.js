module.exports = (L, a) => {
  const {C, g, ground, hills, sea, skyline, blocks, house, person, coins, plane, palm, flag, doc, stamp, bank, arrow, car, factory, shop, magnifier, tag, route, charger, crane, train, track, cship, parcel, pump, sprout, bars, merge} = L;
  return { sun:[1070,120,48], body: hills(430)+ground(480,'#C9B68A')+factory(90,480,1.5)+factory(370,480,1.2)+crane(760,580,2.2)+person(480,590,1.3,C.navy,C.gold)+person(560,590,1.3,C.red,C.gold)+parcel(250,560,1.2,C.gold)+flag('vn',1085,330,1,250) };
};
