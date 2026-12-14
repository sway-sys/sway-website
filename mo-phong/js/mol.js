/* Hóa 11 – Công thức cấu tạo: lật 180°, xoay nhánh quanh liên kết đơn, so sánh hai cách viết */
(function () {
'use strict';
const T = THREE, { V, clamp, smooth } = Lab.u, ui = Lab.ui, h = Lab.h;
const EL = {
  C: { c: 0x3d4558, r: 0.40, v: 4, w: 1.70, n: 'Carbon' }, H: { c: 0xf2f5fb, r: 0.25, v: 1, w: 1.10, n: 'Hydrogen' },
  O: { c: 0xd9303d, r: 0.38, v: 2, w: 1.52, n: 'Oxygen' }, N: { c: 0x3c63d8, r: 0.38, v: 3, w: 1.55, n: 'Nitrogen' },
  Cl: { c: 0x3fb950, r: 0.46, v: 1, w: 1.75, n: 'Chlorine' }, Br: { c: 0x9a4a2a, r: 0.5, v: 1, w: 1.85, n: 'Bromine' },
};
const BL = { CC: [1.54, 1.34, 1.2], CH: [1.09], CO: [1.43, 1.21], HO: [0.96], CN: [1.47, 1.28, 1.16], HN: [1.01], CCl: [1.77], BrC: [1.94] };
const blen = (a, b, o) => { const k = [a, b].sort().join(''); const r = BL[k] || BL[[b, a].join('')] || [1.5]; return r[Math.min(o, r.length) - 1]; };
const SUB = n => n > 1 ? String(n).split('').map(d => '₀₁₂₃₄₅₆₇₈₉'[d]).join('') : '';

function parse(s) {
  const atoms = [], stack = []; let prev = -1, order = 1;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === '(') stack.push(prev);
    else if (ch === ')') prev = stack.pop();
    else if (ch === '=') order = 2;
    else if (ch === '#') order = 3;
    else {
      let el = ch; if (EL[s.substr(i, 2)]) { el = s.substr(i, 2); i++; }
      atoms.push({ el, parent: prev, order: prev < 0 ? 0 : order, kids: [] });
      if (prev >= 0) atoms[prev].kids.push(atoms.length - 1);
      prev = atoms.length - 1; order = 1;
    }
  }
  const nh = atoms.length;
  for (let i = 0; i < nh; i++) {
    const a = atoms[i]; let used = a.order; a.kids.forEach(k => used += atoms[k].order);
    a.nH = Math.max(0, EL[a.el].v - used);
    for (let j = 0; j < a.nH; j++) { atoms.push({ el: 'H', parent: i, order: 1, kids: [], nH: 0 }); a.kids.push(atoms.length - 1); }
  }
  atoms.nHeavy = nh;
  return atoms;
}
function layout(atoms, cis) {
  const pos = [], slots = [];
  const hyb = a => { const os = [a.order, ...a.kids.map(k => atoms[k].order)]; const mx = Math.max(...os), d = os.filter(o => o === 2).length; return (mx === 3 || d >= 2) ? 1 : mx === 2 ? 2 : 3; };
  function mk(i, d, ref) {
    const a = atoms[i], hy = hyb(a), s = [d.clone()];
    if (hy === 3) for (let k = 0; k < 3; k++) s.push(d.clone().multiplyScalar(-1 / 3).addScaledVector(ref.clone().negate().applyAxisAngle(d, k * 2 * Math.PI / 3), 0.9428));
    else if (hy === 2) {
      const tr = d.clone().multiplyScalar(-0.5).addScaledVector(ref, -0.866), ci = d.clone().multiplyScalar(-0.5).addScaledVector(ref, 0.866);
      if (cis && a.order === 2) s.push(ci, tr); else s.push(tr, ci);
    } else s.push(d.clone().negate());
    slots[i] = s;
  }
  pos[0] = V(); mk(0, V(-1, 0, 0), V(0, 1, 0));
  (function rec(i) {
    const a = atoms[i]; let si = a.parent < 0 ? 0 : 1;
    for (const k of a.kids) {
      const dir = slots[i][Math.min(si, slots[i].length - 1)], b = atoms[k];
      pos[k] = pos[i].clone().addScaledVector(dir, blen(a.el, b.el, b.order)); b.dir = dir.clone();
      if (b.el !== 'H') {
        const d = dir.clone().negate(), other = slots[i][si === 0 ? 1 : 0];
        let ref = other.clone().addScaledVector(d, -other.dot(d));
        if (ref.lengthSq() < 1e-4) ref = Math.abs(d.y) < 0.9 ? V(0, 1, 0).cross(d) : V(1, 0, 0).cross(d);
        mk(k, d, ref.normalize());
      }
      si++; rec(k);
    }
  })(0);
  return { pos, slots };
}

class Mol {
  constructor(smiles, { cis = false } = {}) {
    const atoms = this.atoms = parse(smiles), { pos, slots } = layout(atoms, cis);
    this.group = new T.Group(); this.orient = new T.Group(); this.group.add(this.orient);
    this.groups = []; this.spheres = []; this.sticks = []; this.labels = []; this.tors = atoms.map(() => 0);
    const stickMat = new T.MeshStandardMaterial({ color: 0xd3dae8, roughness: 0.35, metalness: 0.15 });
    const geos = {};
    atoms.forEach((a, i) => {
      const g = this.groups[i] = new T.Group();
      if (a.parent < 0) this.orient.add(g); else { g.position.copy(pos[i]).sub(pos[a.parent]); this.groups[a.parent].add(g); }
      const e = EL[a.el];
      geos[a.el] = geos[a.el] || new T.SphereGeometry(e.r, 32, 24);
      const m = new T.Mesh(geos[a.el], new T.MeshPhysicalMaterial({ color: e.c, roughness: 0.28, clearcoat: 0.6, clearcoatRoughness: 0.25 }));
      m.userData = { mol: this, atom: i }; g.add(m); this.spheres[i] = m;
      if (a.el !== 'H') {
        const txt = a.el + (a.nH ? 'H' + SUB(a.nH) : '');
        const sp = Lab.textSprite(a.el === 'O' && a.nH ? 'OH' : txt, { size: 0.42 });
        sp.material.depthTest = false; sp.renderOrder = 20; g.add(sp); this.labels.push(sp);
      }
      if (a.parent >= 0) {           // liên kết tới nguyên tử cha (nằm trong nhóm của cha)
        const off = pos[i].clone().sub(pos[a.parent]), len = off.length(), dir = off.clone().normalize();
        const n = a.order, rr = n === 1 ? 0.1 : 0.065;
        let perp = V();
        if (n > 1) { const o = slots[a.parent].find(s => Math.abs(s.dot(dir)) < 0.95) || V(0, 1, 0); perp = o.clone().addScaledVector(dir, -o.dot(dir)).normalize(); }
        const offs = n === 1 ? [0] : n === 2 ? [-0.13, 0.13] : [-0.17, 0, 0.17];
        for (const o of offs) {
          const c = new T.Mesh(new T.CylinderGeometry(rr, rr, len, 16), stickMat);
          c.position.copy(off).multiplyScalar(0.5).addScaledVector(perp, o);
          c.quaternion.setFromUnitVectors(V(0, 1, 0), dir);
          this.groups[a.parent].add(c); this.sticks.push(c);
        }
      }
    });
    /* chuẩn hóa hướng: mạch chính nằm ngang, nhánh hướng lên */
    const nh = atoms.nHeavy, adj = i => [atoms[i].parent, ...atoms[i].kids].filter(k => k >= 0 && k < nh);
    const bfs = s => { const d = { [s]: 0 }, pr = {}, q = [s]; let far = s; while (q.length) { const x = q.shift(); if (d[x] > d[far]) far = x; for (const y of adj(x)) if (!(y in d)) { d[y] = d[x] + 1; pr[y] = x; q.push(y); } } return { far, pr }; };
    let u = bfs(0).far; const r2 = bfs(u); let w = r2.far;
    const path = [w]; while (path[path.length - 1] !== u) path.push(r2.pr[path[path.length - 1]]);
    if (path[0] > path[path.length - 1]) path.reverse();
    const q = new T.Quaternion();
    const cen = V(); for (let i = 0; i < nh; i++) cen.add(pos[i]); cen.multiplyScalar(1 / nh);
    if (path.length > 1) {
      const ax = pos[path[path.length - 1]].clone().sub(pos[path[0]]).normalize();
      q.setFromUnitVectors(ax, V(1, 0, 0));
      const side = []; for (let i = 0; i < nh; i++) if (!path.includes(i)) side.push(i);
      const pick = side.length ? side : path.length > 2 ? [path[1]] : [];
      if (pick.length) {
        const mid = pos[path[0]].clone().add(pos[path[path.length - 1]]).multiplyScalar(0.5), m = V();
        pick.forEach(i => m.add(pos[i].clone().sub(mid).applyQuaternion(q)));
        if (Math.hypot(m.y, m.z) > 1e-3) q.premultiply(new T.Quaternion().setFromAxisAngle(V(1, 0, 0), -Math.atan2(m.z, m.y)));
      }
    }
    this.orient.quaternion.copy(q); this.orient.position.copy(cen).applyQuaternion(q).negate();
    this.anim = null; this.torsAnim = null;
  }
  setTorsion(i, ang) { this.tors[i] = ang; this.groups[i].quaternion.setFromAxisAngle(this.atoms[i].dir, ang); }
  flip(axis) { if (!this.anim) this.anim = { axis, t: 0, q0: this.group.quaternion.clone() }; }
  straighten() { this.torsAnim = { t: 0, from: this.tors.slice() }; }
  update(dt) {
    if (this.anim) {
      const a = this.anim; a.t = Math.min(1, a.t + dt / 1.1);
      this.group.quaternion.setFromAxisAngle(a.axis, Math.PI * smooth(a.t)).multiply(a.q0);
      if (a.t >= 1) this.anim = null;
    }
    if (this.torsAnim) {
      const a = this.torsAnim; a.t = Math.min(1, a.t + dt / 1.0);
      a.from.forEach((f, i) => { if (f) this.setTorsion(i, f * (1 - smooth(a.t))); });
      if (a.t >= 1) this.torsAnim = null;
    }
  }
  setStyle(fill) {
    this.spheres.forEach((m, i) => { const e = EL[this.atoms[i].el]; m.scale.setScalar(fill ? e.w * 0.62 / e.r : 1); });
    this.sticks.forEach(s => s.visible = !fill);
  }
  showLabels(on) { this.labels.forEach(l => l.visible = on); }
  highlight(i) {
    this.spheres.forEach(m => m.material.emissive.set(0));
    if (i >= 0) this.groups[i].traverse(o => { if (o.isMesh && o.userData.mol) o.material.emissive.set(0x7a5200); });
  }
  heavy() {
    this.group.updateMatrixWorld(true); const out = [], t = V();
    for (let i = 0; i < this.atoms.nHeavy; i++) { this.groups[i].getWorldPosition(t); out.push({ el: this.atoms[i].el, p: t.clone().sub(this.group.position) }); }
    return out;
  }
  formula() {
    const c = {}; this.atoms.forEach(a => c[a.el] = (c[a.el] || 0) + 1);
    return ['C', 'H', ...Object.keys(c).filter(k => k !== 'C' && k !== 'H').sort()].filter(k => c[k]).map(k => k + (c[k] > 1 ? `<sub>${c[k]}</sub>` : '')).join('');
  }
  bondName(i) { const a = this.atoms, p = a[i].parent; return `${a[p].el} – ${a[i].el}`; }
}
function sameShape(A, B) {
  const a = A.heavy(), b = B.heavy(); if (a.length !== b.length) return false;
  const used = new Set();
  return a.every(x => { const j = b.findIndex((y, k) => !used.has(k) && y.el === x.el && y.p.distanceTo(x.p) < 0.45); if (j < 0) return false; used.add(j); return true; });
}

/* ---------- dữ liệu ---------- */
const MOLS = [
  { group: 'Alkane', items: [
    ['C', 'Methane', 'CH₄'], ['CC', 'Ethane', 'CH₃ – CH₃'], ['CCC', 'Propane', 'CH₃ – CH₂ – CH₃'],
    ['CCCC', 'Butane', 'CH₃ – CH₂ – CH₂ – CH₃'], ['CC(C)C', '2-Methylpropane (isobutane)', '      CH₃\n      |\nCH₃ – CH – CH₃'],
    ['CCCCC', 'Pentane', 'CH₃ – CH₂ – CH₂ – CH₂ – CH₃'], ['CC(C)CC', '2-Methylbutane', '      CH₃\n      |\nCH₃ – CH – CH₂ – CH₃'],
    ['CC(C)(C)C', '2,2-Dimethylpropane', '      CH₃\n      |\nCH₃ – C – CH₃\n      |\n      CH₃'],
    ['CCCCCC', 'Hexane', 'CH₃ – [CH₂]₄ – CH₃'], ['CC(C)CCC', '2-Methylpentane', '      CH₃\n      |\nCH₃ – CH – CH₂ – CH₂ – CH₃'],
    ['CCC(C)CC', '3-Methylpentane', '            CH₃\n            |\nCH₃ – CH₂ – CH – CH₂ – CH₃'],
    ['CC(C)C(C)C', '2,3-Dimethylbutane', '      CH₃  CH₃\n      |    |\nCH₃ – CH – CH – CH₃'],
    ['CC(C)(C)CC', '2,2-Dimethylbutane', '      CH₃\n      |\nCH₃ – C – CH₂ – CH₃\n      |\n      CH₃']] },
  { group: 'Alkene – Alkyne', items: [
    ['C=C', 'Ethene (ethylene)', 'CH₂ = CH₂'], ['CC=C', 'Propene', 'CH₃ – CH = CH₂'], ['C=CCC', 'But-1-ene', 'CH₂ = CH – CH₂ – CH₃'],
    ['CC=CC|cis', 'cis-But-2-ene', 'CH₃         CH₃\n    \\     /\n     C = C\n    /     \\\n  H         H'],
    ['CC=CC', 'trans-But-2-ene', 'CH₃         H\n    \\     /\n     C = C\n    /     \\\n  H         CH₃'],
    ['CC(C)=C', '2-Methylpropene', '      CH₃\n      |\nCH₃ – C = CH₂'],
    ['C#C', 'Ethyne (acetylene)', 'CH ≡ CH'], ['CC#C', 'Propyne', 'CH₃ – C ≡ CH'], ['C=CC=C', 'Buta-1,3-diene', 'CH₂ = CH – CH = CH₂']] },
  { group: 'Dẫn xuất halogen – Alcohol – Ether', items: [
    ['CCCl', 'Chloroethane', 'CH₃ – CH₂ – Cl'], ['ClCCCl', '1,2-Dichloroethane', 'Cl – CH₂ – CH₂ – Cl'], ['CC(Cl)Cl', '1,1-Dichloroethane', 'CH₃ – CHCl₂'],
    ['CBr', 'Bromomethane', 'CH₃ – Br'], ['CO', 'Methanol', 'CH₃ – OH'], ['CCO', 'Ethanol', 'CH₃ – CH₂ – OH'], ['COC', 'Dimethyl ether', 'CH₃ – O – CH₃'],
    ['CCCO', 'Propan-1-ol', 'CH₃ – CH₂ – CH₂ – OH'], ['CC(O)C', 'Propan-2-ol', '      OH\n      |\nCH₃ – CH – CH₃'], ['OCCO', 'Ethylene glycol', 'HO – CH₂ – CH₂ – OH']] },
  { group: 'Carbonyl – Carboxylic acid – Amine', items: [
    ['C=O', 'Formaldehyde (methanal)', 'H – CH = O'], ['CC=O', 'Acetaldehyde (ethanal)', 'CH₃ – CH = O'], ['CC(=O)C', 'Acetone (propanone)', '      O\n      ‖\nCH₃ – C – CH₃'],
    ['OC=O', 'Formic acid', 'H – COOH'], ['CC(=O)O', 'Acetic acid', '      O\n      ‖\nCH₃ – C – OH'], ['CC(=O)OC', 'Methyl acetate', 'CH₃ – COO – CH₃'], ['CN', 'Methylamine', 'CH₃ – NH₂']] },
];
const Y = new T.Vector3(0, 1, 0), X = new T.Vector3(1, 0, 0);
const PAIRS = [
  { t: 'C₅H₁₂ · nhánh ở C thứ 2 từ trái hay từ phải?', a: 'CC(C)CC', b: 'CC(C)CC', pre: Y, same: true, name: '2-methylbutane',
    fa: '      CH₃\n      |\nCH₃ – CH – CH₂ – CH₃', fb: '            CH₃\n            |\nCH₃ – CH₂ – CH – CH₃',
    why: 'Lật phân tử 180° quanh trục đứng, cách viết 2 trùng khít cách viết 1. Khi gọi tên luôn đánh số từ đầu gần nhánh hơn nên cả hai đều là <b>2-methylbutane</b>.' },
  { t: 'C₅H₁₂ · nhánh viết lên trên hay xuống dưới?', a: 'CC(C)CC', b: 'CC(C)CC', pre: X, same: true, name: '2-methylbutane',
    fa: '      CH₃\n      |\nCH₃ – CH – CH₂ – CH₃', fb: 'CH₃ – CH – CH₂ – CH₃\n      |\n      CH₃',
    why: 'Nhánh viết lên hay viết xuống chỉ là hai cách nhìn một phân tử từ phía trước và phía sau (lật 180° quanh trục mạch chính).' },
  { t: 'C₄H₁₀ · CH₃ cuối mạch "bẻ" xuống có phải là nhánh?', a: 'CCCC', b: 'CCCC', tors: [2, Math.PI], same: true, name: 'butane',
    fa: 'CH₃ – CH₂ – CH₂ – CH₃', fb: 'CH₃ – CH₂ – CH₂\n            |\n            CH₃',
    why: 'Liên kết đơn C–C quay tự do. Nhóm CH₃ ở <b>cuối mạch</b> dù viết gập xuống vẫn thuộc mạch chính – duỗi thẳng ra là butane, không phải mạch nhánh.' },
  { t: 'C₆H₁₄ · "2-methylpentane" và "4-methylpentane"', a: 'CC(C)CCC', b: 'CC(C)CCC', pre: Y, same: true, name: '2-methylpentane',
    fa: '      CH₃\n      |\nCH₃ – CH – CH₂ – CH₂ – CH₃', fb: '                  CH₃\n                  |\nCH₃ – CH₂ – CH₂ – CH – CH₃',
    why: 'Không có "4-methylpentane": lật 180° là thấy nhánh ở C số 2. Hai cách viết là cùng một chất <b>2-methylpentane</b>.' },
  { t: 'C₃H₈O · viết OH bên phải hay bên trái?', a: 'CCCO', b: 'CCCO', pre: Y, same: true, name: 'propan-1-ol',
    fa: 'CH₃ – CH₂ – CH₂ – OH', fb: 'HO – CH₂ – CH₂ – CH₃', why: 'Chỉ là viết ngược chiều. Lật 180° hai công thức trùng nhau: cùng là <b>propan-1-ol</b>.' },
  { t: 'C₅H₁₂ · pentane và 2-methylbutane', a: 'CCCCC', b: 'CC(C)CC', same: false,
    fa: 'CH₃ – CH₂ – CH₂ – CH₂ – CH₃', fb: '      CH₃\n      |\nCH₃ – CH – CH₂ – CH₃',
    why: 'Mạch carbon khác nhau (5C thẳng so với 4C có 1 nhánh). Đây là hai <b>đồng phân mạch carbon</b> của C₅H₁₂.' },
  { t: 'C₆H₁₄ · 2-methylpentane và 3-methylpentane', a: 'CC(C)CCC', b: 'CCC(C)CC', same: false,
    fa: '      CH₃\n      |\nCH₃ – CH – CH₂ – CH₂ – CH₃', fb: '            CH₃\n            |\nCH₃ – CH₂ – CH – CH₂ – CH₃',
    why: 'Nhánh ở C số 2 và C số 3 (C giữa mạch) – lật kiểu nào cũng không trùng. Hai chất là <b>đồng phân vị trí nhánh</b>.' },
  { t: 'C₂H₆O · ethanol và dimethyl ether', a: 'CCO', b: 'COC', same: false,
    fa: 'CH₃ – CH₂ – OH', fb: 'CH₃ – O – CH₃', why: 'Thứ tự liên kết khác nhau (C–C–O và C–O–C) ⇒ <b>đồng phân nhóm chức</b>: alcohol và ether.' },
  { t: 'C₄H₈ · cis- và trans-but-2-ene', a: 'CC=CC|cis', b: 'CC=CC', same: false,
    fa: 'CH₃         CH₃\n    \\     /\n     C = C\n    /     \\\n  H         H', fb: 'CH₃         H\n    \\     /\n     C = C\n    /     \\\n  H         CH₃',
    why: 'Liên kết đôi C=C <b>không quay tự do</b> nên hai nhóm CH₃ cùng phía (cis) và khác phía (trans) là hai chất khác nhau – <b>đồng phân hình học</b>.' },
];
const mkMol = s => { const [sm, f] = s.split('|'); return new Mol(sm, { cis: f === 'cis' }); };

Lab.register({
  id: 'ctct', subject: 'hoa', group: 'Hóa 11 · Hợp chất hữu cơ', icon: '🧬', title: 'Công thức cấu tạo', desc: 'Lật 180°, xoay nhánh, dạng viết phẳng',
  build(ctx) {
    const root = ctx.root, P = ctx.panel;
    let mode = 'explore', mols = [], A = null, B = null, sel = null, style = 0, showLb = true, spin = false;   // style: 0 que – cầu, 1 mô hình đặc, 2 dạng viết phẳng
    let flat = null, FA = [], FB = [], fdrag = null, snap = true, forg = [0, 0]; const G = 2.4;
    let curMol = 'CC(C)CC', curPair = 0, overlay = 0, overlayTarget = 0, verdictEl = null, torSlider = null, torName = null;
    const light = new T.PointLight(0xffffff, 60); light.position.set(4, 8, 12); root.add(light);
    const holder = new T.Group(); root.add(holder);
    const SEP = 2.5;

    const isFlat = () => mode === 'explore' && style === 2;
    function apply() {
      const fl = isFlat(); mols.forEach(m => { m.setStyle(style === 1); m.showLabels(showLb); m.group.visible = !fl; });
      if (flat) flat.visible = fl; ctx.controls.enableRotate = !fl;
    }
    function frame() {
      if (isFlat()) { const w = Math.max(...FA.map(a => Math.abs(a.p.x)), 3) * 2 + 4; ctx.view([0, 0, Math.max(13, w * 1.05)], [0, 0, 0], { bench: false, min: 4, max: 60 }); }
      else if (mode === 'explore') ctx.view([0, 1.5, 15], [0, 0, 0], { bench: false, min: 4, max: 45 });
    }
    /* dạng viết phẳng như học sinh viết trên giấy: mỗi nhóm nguyên tử là một ô chữ, kéo đi đâu liên kết theo đó */
    const FCOL = { C: 'rgba(47,74,148,1)', O: 'rgba(200,32,47,1)', N: 'rgba(40,120,190,1)', Cl: 'rgba(40,140,70,1)', Br: 'rgba(150,80,40,1)' };
    function buildFlat() {
      flat = new T.Group(); holder.add(flat); FA = []; FB = [];
      const at = A.atoms, nh = at.nHeavy, adj = i => [at[i].parent, ...at[i].kids].filter(k => k >= 0 && k < nh);
      const bfs = st => { const d = { [st]: 0 }, pr = {}, q = [st]; let far = st; while (q.length) { const x = q.shift(); if (d[x] > d[far]) far = x; for (const y of adj(x)) if (!(y in d)) { d[y] = d[x] + 1; pr[y] = x; q.push(y); } } return { far, pr }; };
      const u = bfs(0).far, r2 = bfs(u), path = [r2.far]; while (path[path.length - 1] !== u) path.push(r2.pr[path[path.length - 1]]);
      if (path[0] > path[path.length - 1]) path.reverse();
      const cell = {}, gp = [], put = (i, x, y) => { cell[x + ',' + y] = i; gp[i] = [x, y]; };
      path.forEach((i, k) => put(i, k, 0));
      const q = path.slice(), DIR = [[0, 1], [0, -1], [1, 0], [-1, 0], [1, 1], [1, -1], [-1, 1], [-1, -1]];
      while (q.length) { const i = q.shift(); for (const j of adj(i)) if (!gp[j]) { const [x, y] = gp[i], o = DIR.find(d => !((x + d[0]) + ',' + (y + d[1]) in cell)) || [0, 2]; put(j, x + o[0], y + o[1]); q.push(j); } }
      const xs = gp.map(p => p[0]), ys = gp.map(p => p[1]); forg = [-(Math.min(...xs) + Math.max(...xs)) / 2 * G, -(Math.min(...ys) + Math.max(...ys)) / 2 * G];
      const bm = new T.MeshBasicMaterial({ color: 0xffffff }), bg = new T.BoxGeometry(1, 0.085, 0.02);
      for (let i = 0; i < nh; i++) {
        const a = at[i], txt = a.el === 'O' && a.nH ? 'OH' : a.el + (a.nH ? 'H' + SUB(a.nH) : '');
        const sp = Lab.textSprite(txt, { size: 0.95, bg: FCOL[a.el] || FCOL.C, stroke: null }); sp.userData.flat = i; sp.renderOrder = 12; flat.add(sp);
        FA[i] = { sp, p: V(forg[0] + gp[i][0] * G, forg[1] + gp[i][1] * G, 0), hw: sp.scale.x / 2, hh: sp.scale.y / 2, s0: sp.scale.clone() };
        if (a.parent >= 0) { const ms = []; for (let k = 0; k < a.order; k++) { const m = new T.Mesh(bg, bm); flat.add(m); ms.push(m); } FB.push({ i, p: a.parent, ms }); }
      }
      FA.forEach(a => a.home = a.p.clone());
    }
    function updateFlat() {
      FA.forEach((a, i) => { a.sp.position.copy(a.p); a.sp.position.z = fdrag && fdrag.i === i ? 0.2 : 0.05; a.sp.scale.copy(a.s0).multiplyScalar(fdrag && fdrag.i === i ? 1.12 : 1); });
      for (const b of FB) {
        const A1 = FA[b.p], B1 = FA[b.i], dx = B1.p.x - A1.p.x, dy = B1.p.y - A1.p.y, L = Math.hypot(dx, dy) || 1e-6, ux = dx / L, uy = dy / L;
        const ex = a => Math.min(a.hw / Math.max(1e-6, Math.abs(ux)), a.hh / Math.max(1e-6, Math.abs(uy))) + 0.1, m0 = ex(A1), m1 = ex(B1), len = L - m0 - m1, n = b.ms.length;
        b.ms.forEach((m, k) => {
          m.visible = len > 0.08; if (!m.visible) return; const o = (k - (n - 1) / 2) * 0.2, c = m0 + len / 2;
          m.position.set(A1.p.x + ux * c - uy * o, A1.p.y + uy * c + ux * o, 0); m.rotation.z = Math.atan2(uy, ux); m.scale.x = len;
        });
      }
    }
    function select(m, i) {
      mols.forEach(x => x.highlight(-1)); sel = m ? { m, i } : null;
      if (m) m.highlight(i);
      if (torName) torName.innerHTML = m ? `Đang chọn liên kết <b>${m.bondName(i)}</b>` : 'Chưa chọn liên kết – hãy nắm một nguyên tử trong mô hình và kéo ngang.';
      if (torSlider) { torSlider.disabled = !m; torSlider.value = m ? Math.round(((m.tors[i] * 180 / Math.PI) % 360 + 360) % 360) : 0; torSlider.dispatchEvent(new Event('paint')); }
    }
    function buildScene() {
      Lab.clearGroup(holder); mols = []; sel = null; overlay = overlayTarget = 0;
      if (mode === 'explore') {
        A = mkMol(curMol); B = null; holder.add(A.group); mols = [A]; buildFlat(); frame();
      } else {
        const p = PAIRS[curPair]; flat = null; FA = []; FB = [];
        A = mkMol(p.a); B = mkMol(p.b); mols = [A, B];
        if (p.pre) B.group.quaternion.setFromAxisAngle(p.pre, Math.PI);
        if (p.tors) B.setTorsion(p.tors[0], p.tors[1]);
        B.spheres.forEach((s, i) => { if (B.atoms[i].el === 'C') s.material.color.set(0x7a3a48); });
        A.group.position.y = SEP; B.group.position.y = -SEP; holder.add(A.group, B.group);
        ctx.view([0, 0.5, 23], [0, 0, 0], { bench: false, min: 6, max: 60 });
      }
      apply();
    }
    function styleRow(p) {
      const r = ui.row(p);
      const set = v => { style = v; select(null); apply(); frame(); paintPanel(); };
      ui.btn(r, 'Que – cầu', () => set(0), style === 0 ? 'on' : '');
      ui.btn(r, 'Mô hình đặc', () => set(1), style === 1 ? 'on' : '');
      if (mode === 'explore') ui.btn(r, '✏️ Dạng viết phẳng', () => set(2), style === 2 ? 'on' : '');
      if (!isFlat()) ui.toggle(p, 'Hiện nhãn nhóm nguyên tử (CH₃, CH₂, OH…)', showLb, v => { showLb = v; apply(); });
    }
    function torsionUI(p) {
      ui.h3(p, 'Xoay nhánh quanh liên kết đơn');
      torName = ui.p(p, '');
      torSlider = ui.slider(p, 'Góc xoay', 0, 360, 1, 0, v => { if (sel) sel.m.setTorsion(sel.i, v * Math.PI / 180); }, v => v + '°');
      torSlider.addEventListener('paint', () => torSlider.parentNode.querySelector('em').textContent = torSlider.value + '°');
      ui.note(p, '👆 <b>Nắm một nguyên tử rồi kéo sang trái/phải</b>: cả nhánh sẽ xoay lên – xuống quanh liên kết đơn phía trước nó. Kéo ở vùng trống để xoay cả mô hình.');
      select(null);
    }
    function legend(p) {
      p.append(h('div', { class: 'legend', html: Object.keys(EL).map(k => `<span><i style="background:#${EL[k].c.toString(16).padStart(6, '0')}"></i>${k} – ${EL[k].n}</span>`).join('') }));
    }
    function paintPanel() {
      P.innerHTML = ''; verdictEl = null;
      ui.title(P, 'Công thức cấu tạo', 'Hóa 11 · Đồng phân và công thức cấu tạo hợp chất hữu cơ');
      // phần “Hai cách viết – một chất?” đã bỏ theo yêu cầu (2026-12): chỉ còn chế độ khám phá phân tử
      if (mode === 'explore') {
        ui.select(P, 'Chọn chất', MOLS.map(g => ({ group: g.group, items: g.items.map(i => [i[0], i[1]]) })), curMol, v => { curMol = v; buildScene(); paintPanel(); });
        const it = MOLS.flatMap(g => g.items).find(i => i[0] === curMol);
        P.append(h('div', { class: 'card' }, h('b', { html: `${it[1]} · ${A.formula()}` }), h('pre', { class: 'fm' }, it[2])));
        if (isFlat()) {
          ui.h3(P, 'Hiển thị'); styleRow(P);
          ui.h3(P, 'Dạng viết phẳng');
          ui.p(P, 'Đây là công thức như khi viết trên giấy. <b>Nắm một nhóm nguyên tử (CH₃, CH₂, CH, C…) rồi kéo tới vị trí bất kỳ</b>: các liên kết đi theo.');
          const rf = ui.row(P);
          ui.btn(rf, '↺ Viết lại thẳng hàng', () => FA.forEach(a => a.p.copy(a.home)), 'pri');
          ui.toggle(P, 'Thả ra thì tự xếp vào ô lưới cho ngay hàng', snap, v => snap = v);
          ui.note(P, 'Bẻ mạch lên, xuống, gập kiểu nào thì <b>thứ tự liên kết giữa các nguyên tử vẫn không đổi</b> ⇒ vẫn là chính chất đó. Chỉ khi nối các nguyên tử theo thứ tự khác mới thành đồng phân.');
          ui.p(P, 'Kéo ở vùng trống bằng chuột phải để di chuyển trang viết, lăn chuột để phóng to/thu nhỏ.');
          return;
        }
        ui.h3(P, 'Lật mô hình 180°');
        const r2 = ui.row(P);
        ui.btn(r2, '⟲ Trái ↔ phải', () => A.flip(Y), 'pri'); ui.btn(r2, '⇅ Trên ↔ dưới', () => A.flip(X), 'pri');
        ui.btn(r2, 'Đặt lại', () => { buildScene(); select(null); });
        ui.p(P, 'Sau khi lật, phân tử vẫn là chính nó: nhánh “đổi bên” hoặc “đổi chiều” chỉ là cách nhìn khác của cùng một chất.');
        torsionUI(P);
        ui.h3(P, 'Hiển thị'); styleRow(P);
        ui.toggle(P, 'Tự xoay chậm', spin, v => spin = v);
        legend(P);
      } else {
        const p = PAIRS[curPair];
        ui.select(P, 'Chọn cặp công thức', PAIRS.map((q, i) => [i, q.t]), curPair, v => { curPair = +v; buildScene(); paintPanel(); });
        P.append(h('div', { class: 'card' }, h('b', { html: '① Cách viết 1 <span style="color:#65709a;font-weight:500">(mô hình phía trên)</span>' }), h('pre', { class: 'fm' }, p.fa)));
        P.append(h('div', { class: 'card sel' }, h('b', { html: '② Cách viết 2 <span style="color:#c8202f;font-weight:500">(mô hình phía dưới – có thể lật, xoay)</span>' }), h('pre', { class: 'fm' }, p.fb)));
        ui.h3(P, 'Thao tác trên mô hình ②');
        const r2 = ui.row(P);
        ui.btn(r2, '⟲ Lật 180° trái ↔ phải', () => { B.flip(Y); hideVerdict(); }, 'pri');
        ui.btn(r2, '⇅ Lật 180° trên ↔ dưới', () => { B.flip(X); hideVerdict(); }, 'pri');
        ui.btn(r2, '↔ Duỗi thẳng nhánh', () => { B.straighten(); hideVerdict(); });
        const r3 = ui.row(P);
        const ob = ui.btn(r3, '🧲 Chồng ② lên ①', () => {
          overlayTarget = overlayTarget ? 0 : 1; ob.innerHTML = overlayTarget ? '↕ Tách hai mô hình' : '🧲 Chồng ② lên ①';
          if (!overlayTarget) hideVerdict();
        }, 'red');
        ui.btn(r3, 'Làm lại', () => { buildScene(); paintPanel(); });
        verdictEl = h('div', { class: 'verdict' }); P.append(verdictEl);
        ui.note(P, 'Thử <b>lật</b> hoặc <b>kéo nhánh</b> của mô hình ② rồi bấm <b>Chồng ② lên ①</b>. Nếu mọi nguyên tử trùng khít ⇒ hai cách viết là <b>cùng một chất</b>; nếu không thể trùng ⇒ là <b>đồng phân</b>.');
        torsionUI(P);
        ui.h3(P, 'Hiển thị'); styleRow(P);
      }
    }
    function hideVerdict() { if (verdictEl) verdictEl.className = 'verdict'; }
    function judge() {
      if (!verdictEl) return; const p = PAIRS[curPair], ok = sameShape(A, B);
      if (ok) { verdictEl.className = 'verdict ok'; verdictEl.innerHTML = `✅ Trùng khít hoàn toàn ⇒ <b>cùng một chất</b>${p.name ? ': ' + p.name : ''}.<br><span style="font-weight:500">${p.why}</span>`; Lab.toast('Trùng khít – cùng một chất!', true); }
      else if (p.same) { verdictEl.className = 'verdict wait'; verdictEl.innerHTML = '🤔 Chưa trùng. Hãy tách ra, thử <b>lật 180°</b> theo chiều khác hoặc <b>duỗi thẳng nhánh</b>, rồi chồng lại.'; }
      else { verdictEl.className = 'verdict no'; verdictEl.innerHTML = `❌ Không trùng – lật hay xoay kiểu nào cũng không khít ⇒ <b>hai chất khác nhau</b>.<br><span style="font-weight:500">${p.why}</span>`; }
    }

    /* kéo nguyên tử để xoay nhánh */
    const ray = new T.Raycaster(), ndc = new T.Vector2(); let drag = null;
    const zPlane = new T.Plane(V(0, 0, 1), 0), hitP = V();
    const aim = e => { const r = ctx.dom.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(ndc, ctx.camera); };
    function down(e) {
      aim(e);
      if (isFlat()) {   // dạng viết phẳng: kéo tự do một nhóm nguyên tử
        const ht = ray.intersectObjects(FA.map(a => a.sp), false)[0]; if (!ht || !ray.ray.intersectPlane(zPlane, hitP)) return;
        const i = ht.object.userData.flat; fdrag = { i, off: hitP.clone().sub(FA[i].p), from: FA[i].p.clone() }; ctx.controls.enabled = false;
        try { ctx.dom.setPointerCapture(e.pointerId); } catch (_) {}
        return;
      }
      const hit = ray.intersectObjects(mols.flatMap(m => m.spheres), false)[0]; if (!hit) return;
      const m = hit.object.userData.mol, at = m.atoms; let x = hit.object.userData.atom;
      if (at[x].el === 'H') x = at[x].parent;
      if (at[x].parent < 0) x = at[x].kids.find(k => at[k].el !== 'H');
      if (x === undefined) return;
      const p = at[x].parent, tg = (at[p].parent >= 0 && at[p].order === 1) ? p : x;
      if (at[tg].order !== 1) { Lab.toast('Liên kết đôi, liên kết ba <b>không quay tự do</b> được.'); return; }
      select(m, tg); drag = { x: e.clientX, a0: m.tors[tg] }; ctx.controls.enabled = false; hideVerdict();
      try { ctx.dom.setPointerCapture(e.pointerId); } catch (_) {}
    }
    function move(e) {
      if (fdrag) { aim(e); if (ray.ray.intersectPlane(zPlane, hitP)) { FA[fdrag.i].p.copy(hitP).sub(fdrag.off); FA[fdrag.i].p.z = 0; } return; }
      if (!drag || !sel) return;
      const a = drag.a0 + (e.clientX - drag.x) * 0.012; sel.m.setTorsion(sel.i, a);
      if (torSlider) { torSlider.value = Math.round(((a * 180 / Math.PI) % 360 + 360) % 360); torSlider.dispatchEvent(new Event('paint')); }
    }
    function up() {
      if (fdrag) {
        const a = FA[fdrag.i];
        if (snap) { const x = forg[0] + Math.round((a.p.x - forg[0]) / G) * G, y = forg[1] + Math.round((a.p.y - forg[1]) / G) * G; if (FA.some(o => o !== a && Math.hypot(o.p.x - x, o.p.y - y) < G * 0.45)) { a.p.copy(fdrag.from); Lab.toast('Ô đó đã có nhóm nguyên tử khác.'); } else a.p.set(x, y, 0); }
        fdrag = null; ctx.controls.enabled = true;
      }
      if (drag) { drag = null; ctx.controls.enabled = true; }
    }
    ctx.dom.addEventListener('pointerdown', down, true); window.addEventListener('pointermove', move); window.addEventListener('pointerup', up);

    buildScene(); paintPanel();
    return {
      update(dt) {
        mols.forEach(m => m.update(dt)); if (isFlat()) updateFlat();
        if (mode === 'explore' && spin && A && !A.anim && !drag) A.group.rotateOnWorldAxis(Y, dt * 0.35);
        if (mode === 'compare' && B) {
          const prev = overlay; overlay = clamp(overlay + Math.sign(overlayTarget - overlay) * dt / 0.9);
          const k = smooth(overlay);
          B.group.position.y = -SEP + 2 * SEP * k; B.group.scale.setScalar(1 + 0.035 * k);
          if (overlay >= 1 && prev < 1 && !B.anim && !B.torsAnim) judge();
          if (overlay >= 1 && verdictEl && verdictEl.className === 'verdict' && !B.anim && !B.torsAnim && !drag) judge();
        }
      },
      dispose() { ctx.controls.enableRotate = true; ctx.dom.removeEventListener('pointerdown', down, true); window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); },
    };
  },
});
})();
