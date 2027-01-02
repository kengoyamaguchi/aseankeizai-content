module.exports = (L, a) => {
  const {C, g, ground, hills, sea, skyline, blocks, house, person, coins, plane, palm, flag, doc, stamp, bank, arrow, car, factory, shop, magnifier, tag, route, charger, crane, train, track, cship, parcel, pump, sprout, bars, merge} = L;
  return { sun:[1070,120,48], body: hills(400)+sea(400,[[60,470,60],[820,450,80]])+cship(430,430,1.1,1)+ground(510,'#D9CBA8')+crane(150,590,1.9)+parcel(330,560,1.2,C.gold)+parcel(440,560,1.2,C.red)+doc(720,565,1,-4,5,[1])+stamp(850,540,1)+flag('sg',1085,330,1,250) };
};
