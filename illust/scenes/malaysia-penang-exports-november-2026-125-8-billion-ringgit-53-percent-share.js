module.exports = (L, a) => {
  const {C, hills, sea, cship, crane, pie, bars, g} = L;
  const bridge = `<g fill="none" stroke="#8C9BB3" stroke-width="6"><path d="M600 372 H1200"/><path d="M800 392 V270 M940 392 V270 M640 392 V372 M720 392 V372 M1020 392 V372 M1100 392 V372"/><g stroke-width="2.5"><path d="M800 275 L700 372 M800 275 L750 372 M800 275 L850 372 M940 275 L890 372 M940 275 L990 372 M940 275 L1040 372"/></g></g>`;
  return { sun: [1090, 130, 46], body: hills(380, '#A8B9C9') + `<path d="M440 392 L520 366 L640 368 L660 392 Z" fill="#8DAE74"/>` + sea(390, [[620, 580, 70], [820, 600, 90], [1050, 570, 80], [500, 540, 60]]) + bridge +
    `<path d="M0 440 H440 V500 H0 Z" fill="#C2A77E"/><path d="M0 500 H440 V630 H0 Z" fill="#9E8562"/>` + bars(60, 440, 200, [0.42, 1], [C.navy, C.red], 250) + crane(370, 440, 0.9) + cship(800, 510, 0.9, 1) };
};
