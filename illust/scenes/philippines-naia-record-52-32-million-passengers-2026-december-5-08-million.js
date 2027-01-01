module.exports = (L, a) => {
  const {C, g, ground, hills, skyline, blocks, house, person, coins, plane, palm, flag, doc, stamp, bank, arrow, car, phone, factory, shop, stall, magnifier, safe, tag, route, rack, charger, chip} = L;
  return { sun:[1070,130,48], body: hills(450)+ground(480,'#C9CDBE')+skyline('ph',130,480,0.8,'#C5D0C0')+g(560,0,1,'<rect x="0" y="395" width="440" height="105" fill="#E9EDF2"/><path d="M-16 395 Q220 325 456 395 Z" fill="#22385C"/><rect x="20" y="420" width="400" height="50" fill="#8FB3CC"/>')+plane(640,210,1.5)+person(190,590,1.3,C.navy)+person(280,590,1.3,C.red)+person(370,590,1.3,C.teal)+person(460,590,1.3,C.gold)+flag('ph',1085,330,1,250) };
};
