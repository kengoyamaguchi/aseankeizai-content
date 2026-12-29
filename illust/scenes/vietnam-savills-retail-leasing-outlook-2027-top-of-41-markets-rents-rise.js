module.exports = (L, a) => {
  const {C, skyline, floor, g, person, arrow, tag, flag} = L;
  const unit = (x, y, c, d) => `<rect x="${x}" y="${y}" width="130" height="110" fill="#F7F4EE" stroke="${C.navy}" stroke-width="4"/><path d="M${x} ${y} h130 v22 h-130 Z" fill="${c}"/><rect x="${x + 12}" y="${y + 38}" width="60" height="50" fill="${d}"/><rect x="${x + 84}" y="${y + 38}" width="34" height="72" fill="#5B6B85"/>`;
  let m = ''; const cs = [C.red, C.gold, C.teal];
  for (let r = 0; r < 3; r++) for (let i = 0; i < 4; i++) m += unit(90 + i * 134, 206 + r * 112, cs[(i + r) % 3], ['#CFE0EA', '#F1DDB0', '#D5E3CC'][(i + 2 * r) % 3]);
  return { body: skyline('vn', 990, 542, 0.8, '#CBD5E1') + floor(542) + `<rect x="78" y="188" width="556" height="20" fill="${C.navy}"/>` + m + person(700, 542, 1.15, C.navy) + person(765, 542, 1.15, C.red) + arrow(860, 290, 0.85, 'up', C.red) + flag('vn', 1100, 330, 0.95, 223) };
};
