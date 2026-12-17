module.exports = (L, a) => {
  const {C, hills, ground, skyline, factory, barrier, tag, flag, g} = L;
  const pile = '<path d="M-95 0 L-70 -42 L-35 -66 L5 -74 L45 -58 L80 -30 L98 0 Z" fill="#8A8F98"/>' +
    '<rect x="-60" y="-40" width="70" height="10" fill="#B87333" transform="rotate(-12)"/>' +
    '<rect x="-5" y="-55" width="60" height="9" fill="#C0C4CC" transform="rotate(10)"/>' +
    '<rect x="20" y="-28" width="55" height="9" fill="#6B7280" transform="rotate(-6)"/>' +
    '<circle cx="-40" cy="-18" r="12" fill="none" stroke="#5B6472" stroke-width="6"/>';
  return {
    sun: [1090, 130, 44],
    body: hills(450) + skyline('th', 860, 530, 0.85, '#CBD5E1') + ground(530) +
      factory(90, 530, 1.1) +
      g(400, 530, 1.1, pile) +
      barrier(560, 426, 160) +
      tag(760, 250, 0.9, -8) +
      flag('th', 1050, 350, 0.9, 200),
  };
};
