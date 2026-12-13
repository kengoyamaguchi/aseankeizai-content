#!/usr/bin/env node
// 記事イラストの場面ファイル（illust/scenes/<slug>.js）を検査する。過去の事故をコードで止める。
//
// 使い方: node scripts/lint_illust.js [--json] articles/2026-12-13 [ほかのディレクトリやファイル]
//   場面ファイルがある記事だけを検査する。NG が1つでもあれば終了コード1。validate.py からも呼ばれる（--json）。
//
// NG（push を止める）
//   - 旗竿が地面に届かない・突き抜ける：旗の y + s × pole と、旗より下の一番近い地面の y の差が15px超
//   - 旗の右端・下端の切れ：x + 66 × s > 1170、y + 44 × s > 630
//   - 部品の下端の切れ：外接矩形の下端 > 630
//   - 海の中に陸の物：地面に立つ部品の足元が海の帯にある（岸の線から6px以内は可）
//   - 空中に浮く部品：地面に立つ部品の足元が、地面・床・海の帯より15px超上にある
//     （場面に L.g などの手描きの形があるときは、その上に立っている見込みがあるので警告にとどめる）
//   - 建物・設備どうしの大きな重なり：重なりが小さい方の面積の60%以上
// 警告（実行ログに残し、fact-checker が通すか直すかを決める）
//   - 部品どうしの重なり：25%以上（人・印・コインなど手前に置く物との重なりは60%以上でも警告）
//   - 部品の数が4〜6の目安から外れる（3以下、9以上）
//   - 右端・左端のはみ出し、左上の分類ラベル（40,40〜480,90）との重なり
// 飛行機・雲・太陽・吹き出し・記号（kind: free）は浮いてよい。外接矩形は illust/lib.js の BOX。
'use strict';

const GROUND_TOL = 15;
const OVERLAP_NG = 0.6;
const OVERLAP_WARN = 0.25;
const LABEL = [40, 40, 480, 90];
const SHORE = 6;
// 手前に置いてよい小物（建物の前に立つ人、書類に押す印など）。重なりは警告どまり
const OVERLAY = new Set(['person', 'stamp', 'coins', 'note', 'bolt', 'signal', 'arrow', 'tag', 'parcel', 'magnifier', 'charger', 'crane']);

function record(L) {
  const calls = [];
  const R = Object.assign({}, L);
  Object.keys(L.BOX).forEach((name) => {
    if (typeof L[name] !== 'function') return;
    R[name] = function (...args) {
      let info;
      try { info = L.BOX[name](...args); } catch (e) { info = { kind: 'bg' }; }
      const out = L[name](...args);
      calls.push(Object.assign({ name, args, out }, info));
      return out;
    };
  });
  return { R, calls };
}

const area = (b) => Math.max(0, b[2] - b[0]) * Math.max(0, b[3] - b[1]);
const inter = (a, b) => area([Math.max(a[0], b[0]), Math.max(a[1], b[1]), Math.min(a[2], b[2]), Math.min(a[3], b[3])]);
const r0 = (v) => Math.round(v);
const where = (c) => `${c.name}(${c.args.filter((v) => typeof v === 'number').slice(0, 3).map(r0).join(',')})`;

// 足元 y の面。後に描いた帯が手前。帯が無ければ null（空）
function surfaceAt(bands, y) {
  let hit = null;
  bands.forEach((b) => { if (y >= b[0] - 2 && y <= b[1]) hit = b; });
  return hit;
}

function lintScene(L, sceneFn, a) {
  const errors = [], warnings = [];
  const { R, calls } = record(L);
  let sc, svg;
  try {
    sc = sceneFn(R, a);
    if (!sc || typeof sc.body !== 'string') throw new Error('場面ファイルは {body: "..."} を返す');
    svg = L.frame(Object.assign({}, sc, { label: `${a.country || ''}｜${a.category || ''}` }), sc.body);
  } catch (e) {
    return { errors: [`場面ファイルの誤り: ${e.message}`], warnings };
  }

  // 1) 旗（frame の後の最終の SVG で見る。snapFlags の補正の後）
  const grounds = [...svg.matchAll(/<rect y="([\d.]+)" width="1200"[^>]*fill="([^"]+)"/g)]
    .filter((m) => !/^url\(#(sea|sky|flood)\)$/.test(m[2])).map((m) => parseFloat(m[1]));
  for (const m of svg.matchAll(/<g transform="translate\(([-\d.]+),([-\d.]+)\) scale\(([\d.]+)\)"><path d="M-2 ([\d.]+) L-2 -4"/g)) {
    const x = parseFloat(m[1]), y = parseFloat(m[2]), s = parseFloat(m[3]) || 1, pole = parseFloat(m[4]);
    const bottom = y + s * pole;
    const below = grounds.filter((v) => v > y);
    if (!below.length) errors.push(`旗竿の下に地面が無い（旗 ${r0(x)},${r0(y)}。旗が地面より下か、海・空に立っている）`);
    else {
      const gy = Math.min(...below);
      if (Math.abs(bottom - gy) > GROUND_TOL) errors.push(`旗竿が地面に合わない（竿の下端 ${r0(bottom)}、地面 ${r0(gy)}）`);
    }
    if (x + 66 * s > 1170) errors.push(`旗の右端が切れる（x + 66×s = ${r0(x + 66 * s)} > 1170）`);
    if (y + 44 * s > 630) errors.push(`旗の下端が切れる（${r0(y + 44 * s)} > 630）`);
  }
  calls.filter((c) => c.kind === 'flag' && c.pole === false).forEach((c) => {
    const [x, y, s] = [c.args[1], c.args[2], c.args[3] || 1];
    if (x + 66 * s > 1170) errors.push(`旗の右端が切れる（x + 66×s = ${r0(x + 66 * s)} > 1170）`);
    if (y + 44 * s > 630) errors.push(`旗の下端が切れる（${r0(y + 44 * s)} > 630）`);
  });

  // 2) 帯（地面・床・海）と部品
  const bands = calls.filter((c) => c.kind === 'band').map((c) => c.band);
  const parts = calls.filter((c) => ['land', 'sea', 'free'].includes(c.kind) && c.box);
  const topOfBands = bands.length ? Math.min(...bands.map((b) => b[0])) : null;
  // 部品集を通さずに描いた形（L.g や生の SVG）があるか。あれば足元の判定は警告にとどめる
  let rest = sc.body;
  calls.forEach((c) => { if (typeof c.out === 'string' && c.out) rest = rest.replace(c.out, ''); });
  const custom = /<(path|rect|polygon|circle|ellipse|g)\b/.test(rest);
  const footIssue = (msg) => (custom ? warnings : errors).push(msg + (custom ? '（手描きの形の上なら可）' : ''));

  parts.forEach((c) => {
    const b = c.box;
    if (b[3] > 632) errors.push(`${where(c)} の下端が切れる（${r0(b[3])} > 630）`);
    if (b[2] > 1205 || b[0] < -5) warnings.push(`${where(c)} が左右にはみ出す（${r0(b[0])}〜${r0(b[2])}）`);
    if (inter(b, LABEL) > 0) warnings.push(`${where(c)} が左上の分類ラベルに重なる`);
    if (c.foot == null || !bands.length) return;
    const surf = surfaceAt(bands, c.foot);
    if (c.kind === 'land') {
      const onShore = surf && surf[2] === 'sea' && c.foot - surf[0] <= SHORE &&
        bands.some((b) => b[2] === 'land' && b[0] < surf[0] && b[1] >= surf[0]);
      if (surf && surf[2] === 'sea' && !onShore) footIssue(`${where(c)} が海の中にある（足元 ${r0(c.foot)}）`);
      else if (!surf && c.foot < topOfBands - GROUND_TOL) footIssue(`${where(c)} が空中に浮いている（足元 ${r0(c.foot)}、地面 ${r0(topOfBands)}）`);
    }
    if (c.kind === 'sea' && surf && surf[2] === 'land') warnings.push(`${where(c)} が陸の上にある（足元 ${r0(c.foot)}）`);
  });

  // 3) 重なり
  for (let i = 0; i < parts.length; i++) {
    for (let j = i + 1; j < parts.length; j++) {
      const p = parts[i], q = parts[j];
      const small = Math.min(area(p.box), area(q.box));
      if (!small) continue;
      const r = inter(p.box, q.box) / small;
      const hard = !OVERLAY.has(p.name) && !OVERLAY.has(q.name) && p.kind !== 'free' && q.kind !== 'free';
      if (r >= OVERLAP_NG && hard) errors.push(`${where(p)} と ${where(q)} が大きく重なる（${Math.round(r * 100)}%）`);
      else if (r >= OVERLAP_WARN) warnings.push(`${where(p)} と ${where(q)} が重なる（${Math.round(r * 100)}%）`);
    }
  }

  // 4) 部品の数（目安4〜6）
  const n = parts.length + calls.filter((c) => c.kind === 'flag').length;
  if (n <= 3) warnings.push(`部品が${n}個と少ない（目安4〜6）`);
  if (n >= 9) warnings.push(`部品が${n}個と多い（目安4〜6）`);

  return { errors: [...new Set(errors)], warnings: [...new Set(warnings)] };
}

if (typeof module !== 'undefined') module.exports = { lintScene };

function main() {
  const fs = require('fs');
  const path = require('path');
  const ROOT = path.resolve(__dirname, '..');
  const L = require(path.join(ROOT, 'illust', 'lib.js'));
  const argv = process.argv.slice(2);
  const asJson = argv.includes('--json');
  const files = [];
  const walk = (p) => {
    const st = fs.statSync(p);
    if (st.isDirectory()) fs.readdirSync(p).sort().forEach((n) => walk(path.join(p, n)));
    else if (p.endsWith('.json')) files.push(p);
  };
  (argv.filter((x) => x !== '--json').length ? argv.filter((x) => x !== '--json') : ['articles']).forEach((x) => walk(path.resolve(x)));
  const out = [];
  let bad = 0;
  for (const f of files) {
    let a;
    try { a = JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { continue; }
    const scene = path.join(ROOT, 'illust', 'scenes', `${a.slug}.js`);
    if (!fs.existsSync(scene)) continue;
    let res;
    try {
      delete require.cache[require.resolve(scene)];
      res = lintScene(L, require(scene), a);
    } catch (e) {
      res = { errors: [`場面ファイルを読めない: ${e.message}`], warnings: [] };
    }
    bad += res.errors.length ? 1 : 0;
    out.push(Object.assign({ file: path.relative(ROOT, f), slug: a.slug }, res));
  }
  if (asJson) process.stdout.write(JSON.stringify(out));
  else {
    out.forEach((r) => {
      let line = r.errors.length ? r.errors.join('; ') : 'OK';
      if (r.warnings.length) line += `（警告: ${r.warnings.join('; ')}）`;
      console.log(`${r.file}: ${line}`);
    });
    console.log(`イラスト検査 ${out.length}本 / NG ${bad}本`);
  }
  process.exit(bad ? 1 : 0);
}

if (typeof require !== 'undefined' && typeof module !== 'undefined' && require.main === module) main();
