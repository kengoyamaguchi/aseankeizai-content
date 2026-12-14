module.exports = (L, a) => {
  const {C, floor, tower, signal, phone, warn, magnifier, barrier, flag} = L;
  return {
    sun: [1090, 130, 44],
    body: floor(540) + tower(240, 540, 1.2) + signal(350, 300, 34, C.teal) +
      phone(520, 408, 1.1, warn(0, 10, 0.6)) + magnifier(700, 330, 1.0) +
      barrier(790, 480, 200) + flag('id', 1100, 330, 0.9, 233),
  };
};
