module.exports = (L, a) => {
  const {C, hills, ground, house, person, palm, flag, g} = L;
  const tower = '<path d="M-44 -100 L-54 0 M44 -100 L54 0 M-49 -50 L49 -50 M-44 -100 L49 -50 M44 -100 L-49 -50" fill="none" stroke="#1F2F55" stroke-width="6" stroke-linecap="round"/><rect x="-60" y="-190" width="120" height="90" rx="16" fill="#5B8FD9"/><rect x="-60" y="-190" width="120" height="14" rx="7" fill="#7DB7F0"/><path d="M0 -268 C-14 -244 -22 -230 -22 -216 a22 22 0 0 0 44 0 C22 -230 14 -244 0 -268 Z" fill="#7DB7F0"/>';
  return {
    sun: [1090, 120, 44],
    body: hills(470) + ground(470, C.green) +
      house(200, 540, 1.1, true) + house(330, 545, 0.9, true) +
      g(640, 540, 1.1, tower) +
      person(790, 545, 0.9, C.navy) +
      palm(900, 545, 1.0) +
      flag('ph', 1080, 330, 0.9, 233),
  };
};
