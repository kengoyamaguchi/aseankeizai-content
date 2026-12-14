module.exports = (L, a) => {
  const {C, hills, ground, clouds, plane, warn, blocks, person, parcel, g} = L;
  const runway = g(0, 0, 1, '<rect x="420" y="520" width="700" height="34" fill="#5B6270"/><rect x="460" y="534" width="40" height="5" fill="#FFFFFF"/><rect x="560" y="534" width="40" height="5" fill="#FFFFFF"/><rect x="660" y="534" width="40" height="5" fill="#FFFFFF"/><rect x="760" y="534" width="40" height="5" fill="#FFFFFF"/><rect x="860" y="534" width="40" height="5" fill="#FFFFFF"/><rect x="960" y="534" width="40" height="5" fill="#FFFFFF"/>');
  return {
    top: '#E9EEF4', bot: '#D9DFE8',
    body: clouds([[300, 170, 1], [880, 140, 0.8]]) + hills(470) + ground(510) + runway +
      blocks(80, 510, [[0, 240, 90], [60, 60, 150]], '#E4E8EE') + plane(640, 300, 1.3) + warn(960, 300, 0.9) + person(330, 510, 1, C.navy) + parcel(400, 482, 1),
  };
};
