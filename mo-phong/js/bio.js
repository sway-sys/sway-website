/* KHTN 8 – Máu và tuần hoàn: thành phần máu, nhóm máu, miễn dịch, hai vòng tuần hoàn */
(function () {
'use strict';
const T = THREE, { V, clamp, lerp, smooth, seg } = Lab.u, ui = Lab.ui;
const rnd = (a, b) => a + Math.random() * (b - a);

/* ---------- hình học ẩn ---------- */
const smin = (a, b, k) => { const hh = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - hh * hh * k * 0.25; };
const ell = (c, r) => (x, y, z) => {
  const px = (x - c[0]) / r[0], py = (y - c[1]) / r[1], pz = (z - c[2]) / r[2], k0 = Math.hypot(px, py, pz);
  const k1 = Math.hypot(px / r[0], py / r[1], pz / r[2]); return k1 < 1e-9 ? -Math.min(r[0], r[1], r[2]) : k0 * (k0 - 1) / k1;
};
const cap = (a, b, r) => { const bx = b[0] - a[0], by = b[1] - a[1], bz = b[2] - a[2], bb = bx * bx + by * by + bz * bz;
  return (x, y, z) => { const px = x - a[0], py = y - a[1], pz = z - a[2], t = clamp((px * bx + py * by + pz * bz) / bb); return Math.hypot(px - bx * t, py - by * t, pz - bz * t) - r; }; };
const chain = (pts, r) => pts.slice(1).map((p, i) => cap(pts[i], p, r));

const AO = [[0.2, 1.2, -0.1], [-0.1, 3.6, 0], [0.3, 4.5, -0.3], [1.2, 4.8, -0.8], [1.9, 4.2, -1.3], [2.0, 2.5, -1.6], [1.9, -1.5, -1.7]];
const AOB = [[[0.3, 4.5, -0.3], [0, 6.0, -0.2]], [[0.9, 4.8, -0.6], [0.9, 6.1, -0.5]], [[1.5, 4.6, -1.0], [1.8, 6.0, -0.9]]];
const PT = [[-0.5, 0.9, 1.15], [0.3, 2.6, 1.1], [0.6, 3.3, 0.4]];
const PAL = [[0.6, 3.3, 0.4], [2.0, 3.5, 0.2], [3.4, 3.3, -0.4]], PAR = [[0.6, 3.3, 0.4], [0.9, 3.2, -0.9], [-0.6, 3.1, -1.3], [-3.0, 3.1, -1.2]];
const SVC = [[-2.0, 2.2, 0], [-2.0, 5.6, -0.1]], IVC = [[-1.9, 0.6, -0.4], [-1.9, -3.4, -0.6]];
const PV = [[[2.3, 2.0, -0.7], [3.6, 2.4, -0.9]], [[2.3, 1.4, -0.8], [3.6, 1.0, -1.0]], [[0.7, 2.0, -1.6], [-3.1, 2.1, -1.7]], [[0.7, 1.2, -1.6], [-3.1, 1.0, -1.7]]];
/* thành ngoài: [nhóm] = danh sách hàm khoảng cách */
const OUT = [
  [ell([0.6, -0.6, 0], [2.3, 2.3, 1.9]), ell([1.3, -2.3, 0.1], [1.3, 1.5, 1.2]), ell([-1.1, -0.7, 0.5], [1.7, 2.1, 1.5])],                    // 0 tâm thất
  [ell([-1.9, 1.5, 0], [1.3, 1.3, 1.2]), ell([1.5, 1.7, -0.5], [1.4, 1.1, 1.2]), ell([-1.5, 1.6, 1.0], [0.8, 0.6, 0.6]), ell([1.9, 1.3, 0.8], [0.7, 0.5, 0.5])], // 1 tâm nhĩ
  [...chain(AO, 0.62), ...AOB.map(b => cap(b[0], b[1], 0.28))],                                                                             // 2 động mạch chủ
  [...chain(PT, 0.58), ...chain(PAL, 0.42), ...chain(PAR, 0.42)],                                                                           // 3 động mạch phổi
  [cap(SVC[0], SVC[1], 0.52), cap(IVC[0], IVC[1], 0.55)],                                                                                   // 4 tĩnh mạch chủ
  PV.map(b => cap(b[0], b[1], 0.3)),                                                                                                        // 5 tĩnh mạch phổi
];
const OCOL = [[0.36, 0.05, 0.04], [0.42, 0.085, 0.075], [0.52, 0.02, 0.02], [0.03, 0.1, 0.42], [0.02, 0.065, 0.32], [0.52, 0.045, 0.04]];
const sh = (pts, d) => pts.map((p, i) => i === pts.length - 1 ? p.map((v, k) => lerp(v, pts[i - 1][k], d / Math.hypot(...p.map((q, m) => q - pts[i - 1][m])))) : p);
const CAV = [
  [ell([-1.9, 1.5, 0], [0.95, 0.95, 0.85]), ell([-1.35, -0.75, 0.45], [1.05, 1.65, 1.0]), cap([-1.75, 1.0, 0.1], [-1.45, 0.3, 0.3], 0.5), cap([-1.0, 0.2, 0.8], [-0.5, 0.9, 1.15], 0.4),
    ...chain(sh(PT, 0), 0.42), ...chain(sh(PAL, 0.2), 0.28), ...chain(sh(PAR, 0.2), 0.28), cap(SVC[0], [-2.0, 5.4, -0.1], 0.37), cap(IVC[0], [-1.9, -3.2, -0.6], 0.4)],
  [ell([1.5, 1.7, -0.5], [1.05, 0.78, 0.85]), ell([1.0, -0.9, -0.15], [0.9, 1.7, 0.95]), ell([1.25, -2.2, 0], [0.5, 0.8, 0.5]), cap([1.4, 1.2, -0.4], [1.1, 0.3, -0.3], 0.5), cap([0.65, 0.3, -0.1], [0.2, 1.2, -0.1], 0.42),
    ...chain(sh(AO, 0.2), 0.46), ...AOB.map(b => cap(b[0], sh(b, 0.15)[1], 0.16)), ...PV.map(b => cap(b[0], sh(b, 0.15)[1], 0.17))],
];
const CCOL = [[0.05, 0.1, 0.38], [0.48, 0.045, 0.04]];
function field(groups, kin, kout, out) {
  return (x, y, z) => {
    let d = 1e9;
    for (let g = 0; g < groups.length; g++) { let dg = 1e9; const G = groups[g]; for (let i = 0; i < G.length; i++) dg = kin ? smin(dg, G[i](x, y, z), kin) : Math.min(dg, G[i](x, y, z)); if (out) out[g] = dg; d = kout ? smin(d, dg, kout) : Math.min(d, dg); }
    return d;
  };
}
/* surface nets: lưới mịn từ trường khoảng cách */
function nets(f, mn, mx, cs) {
  const nx = Math.ceil((mx[0] - mn[0]) / cs), ny = Math.ceil((mx[1] - mn[1]) / cs), nz = Math.ceil((mx[2] - mn[2]) / cs), NX = nx + 1, NY = ny + 1;
  const val = new Float32Array(NX * NY * (nz + 1));
  for (let k = 0; k <= nz; k++) for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) val[i + NX * (j + NY * k)] = f(mn[0] + i * cs, mn[1] + j * cs, mn[2] + k * cs);
  const S = (i, j, k) => val[i + NX * (j + NY * k)], cid = new Int32Array(nx * ny * nz).fill(-1), pos = [], idx = [];
  const C = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1]], E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]], v = new Float32Array(8);
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    let neg = 0; for (let c = 0; c < 8; c++) { v[c] = S(i + C[c][0], j + C[c][1], k + C[c][2]); if (v[c] < 0) neg++; }
    if (neg === 0 || neg === 8) continue;
    let sx = 0, sy = 0, sz = 0, n = 0;
    for (const [a, b] of E) if ((v[a] < 0) !== (v[b] < 0)) { const t = v[a] / (v[a] - v[b]); sx += lerp(C[a][0], C[b][0], t); sy += lerp(C[a][1], C[b][1], t); sz += lerp(C[a][2], C[b][2], t); n++; }
    cid[i + nx * (j + ny * k)] = pos.length / 3; pos.push(mn[0] + (i + sx / n) * cs, mn[1] + (j + sy / n) * cs, mn[2] + (k + sz / n) * cs);
  }
  const cc = (i, j, k) => cid[i + nx * (j + ny * k)], quad = (a, b, c, d) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; idx.push(a, b, c, a, c, d); };
  for (let k = 0; k <= nz; k++) for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) {
    const a = S(i, j, k) < 0;
    if (i < nx && j > 0 && j < ny && k > 0 && k < nz && a !== (S(i + 1, j, k) < 0)) quad(cc(i, j - 1, k - 1), cc(i, j, k - 1), cc(i, j, k), cc(i, j - 1, k));
    if (j < ny && i > 0 && i < nx && k > 0 && k < nz && a !== (S(i, j + 1, k) < 0)) quad(cc(i - 1, j, k - 1), cc(i, j, k - 1), cc(i, j, k), cc(i - 1, j, k));
    if (k < nz && i > 0 && i < nx && j > 0 && j < ny && a !== (S(i, j, k + 1) < 0)) quad(cc(i - 1, j - 1, k), cc(i, j - 1, k), cc(i, j, k), cc(i - 1, j, k));
  }
  const P = new Float32Array(pos), N = new Float32Array(pos.length), e = 0.05;
  for (let q = 0; q < P.length; q += 3) {   // đưa đỉnh về đúng mặt + pháp tuyến từ gradient
    let x = P[q], y = P[q + 1], z = P[q + 2], gx, gy, gz, l;
    for (let it = 0; it < 2; it++) { gx = f(x + e, y, z) - f(x - e, y, z); gy = f(x, y + e, z) - f(x, y - e, z); gz = f(x, y, z + e) - f(x, y, z - e); l = Math.hypot(gx, gy, gz) || 1; gx /= l; gy /= l; gz /= l; const d = f(x, y, z) * 0.7; x -= gx * d; y -= gy * d; z -= gz * d; }
    P[q] = x; P[q + 1] = y; P[q + 2] = z; N[q] = gx; N[q + 1] = gy; N[q + 2] = gz;
  }
  for (let t = 0; t < idx.length; t += 3) {  // sửa chiều tam giác
    const a = idx[t] * 3, b = idx[t + 1] * 3, c = idx[t + 2] * 3, ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], wx = P[c] - P[a], wy = P[c + 1] - P[a + 1], wz = P[c + 2] - P[a + 2];
    if ((uy * wz - uz * wy) * N[a] + (uz * wx - ux * wz) * N[a + 1] + (ux * wy - uy * wx) * N[a + 2] < 0) { const s = idx[t + 1]; idx[t + 1] = idx[t + 2]; idx[t + 2] = s; }
  }
  return { P, N, idx };
}
let CACHE = null;
function buildHeart() {
  if (CACHE) return CACHE;
  const mn = [-4.0, -4.2, -2.7], mx = [4.3, 6.6, 2.4];
  const og = new Float32Array(6), fo = field(OUT, 0.45, 0.22, og), cg = new Float32Array(2), fc = field(CAV, 0.25, 0, cg);
  const mk = (m, f, gbuf, cols, deco) => {
    const n = m.P.length / 3, col = new Float32Array(n * 3), w = new Float32Array(n * 2);
    for (let i = 0; i < n; i++) {
      const x = m.P[i * 3], y = m.P[i * 3 + 1], z = m.P[i * 3 + 2]; f(x, y, z);
      let mnd = 1e9; for (const d of gbuf) mnd = Math.min(mnd, d);
      let s = 0, r = 0, g = 0, b = 0; gbuf.forEach((d, k) => { const ww = Math.exp(-(d - mnd) * 7); s += ww; r += ww * cols[k][0]; g += ww * cols[k][1]; b += ww * cols[k][2]; if (k < 2) w[i * 2 + k] = ww; });
      r /= s; g /= s; b /= s; w[i * 2] /= s; w[i * 2 + 1] /= s;
      if (deco) {
        const mus = w[i * 2] + w[i * 2 + 1], fat = mus * 0.6 * Math.exp(-Math.pow(y - (0.95 - 0.1 * x), 2) / 0.07) * (0.6 + 0.4 * Math.sin(x * 5 + z * 7));
        const mot = 0.92 + 0.08 * Math.sin(x * 9.1 + y * 7.3) * Math.sin(z * 8.7 + y * 3.1);
        r = lerp(r * mot, 0.78, fat); g = lerp(g * mot, 0.52, fat); b = lerp(b * mot, 0.22, fat);
      } else { const dv = Math.min(CAV[0][1](x, y, z), CAV[1][1](x, y, z), CAV[1][2](x, y, z)), da = Math.min(CAV[0][0](x, y, z), CAV[1][0](x, y, z)); w[i * 2] = Math.exp(-Math.max(0, dv) * 8); w[i * 2 + 1] = Math.exp(-Math.max(0, da) * 8) * (1 - w[i * 2]); }
      col[i * 3] = r; col[i * 3 + 1] = g; col[i * 3 + 2] = b;
    }
    return { base: m.P, N: m.N, idx: m.idx, col, w };
  };
  CACHE = { outer: mk(nets(fo, mn, mx, 0.1), fo, og, OCOL, true), cav: mk(nets(fc, mn, mx, 0.1), fc, cg, CCOL, false), fo };
  return CACHE;
}
function toGeo(d) {
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.BufferAttribute(new Float32Array(d.base), 3)); g.setAttribute('normal', new T.BufferAttribute(d.N, 3)); g.setAttribute('color', new T.BufferAttribute(d.col, 3));
  g.setIndex(d.idx); g.computeBoundingSphere(); g.boundingSphere.radius += 1;
  return g;
}
const beat = (geo, d, cv, ca, av, aa) => {
  const p = geo.attributes.position.array, b = d.base, n = d.N, w = d.w;
  for (let i = 0, q = 0; q < p.length; i++, q += 3) { const s = cv * w[i * 2] * av + ca * w[i * 2 + 1] * aa; p[q] = b[q] - n[q] * s; p[q + 1] = b[q + 1] - n[q + 1] * s; p[q + 2] = b[q + 2] - n[q + 2] * s; }
  geo.attributes.position.needsUpdate = true;
};

let LUNGS = null;
function lungData() {
  if (LUNGS) return LUNGS;
  const mk = (els, mn, mx) => { const f = (x, y, z) => { let d = 1e9; for (const e of els) d = smin(d, e(x, y, z), 0.14); return d; }; return nets(f, mn, mx, 0.2); };
  LUNGS = [
    mk([ell([7.3, 4.3, -0.7], [2.3, 2.6, 1.9]), ell([7.7, 0.6, -0.8], [2.5, 2.9, 2.0])], [4.4, -2.9, -3.4], [10.8, 7.5, 1.8]),
    mk([ell([-7.3, 4.9, -0.7], [2.3, 2.1, 1.9]), ell([-6.9, 2.5, -0.3], [2.2, 1.5, 1.7]), ell([-7.7, 0.2, -0.9], [2.5, 2.7, 2.0])], [-10.8, -3.1, -3.4], [-4.3, 7.6, 1.9]),
  ];
  return LUNGS;
}

/* ---------- dùng chung: tế bào máu, kháng thể ---------- */
const GRP = 'KHTN 8 · Máu và tuần hoàn', SUB = 'KHTN 8 · Máu và hệ tuần hoàn của cơ thể người';
const zR = q => 0.5 * Math.sqrt(Math.max(0, 1 - q * q)) * (0.207 + 2.003 * q * q - 1.123 * q * q * q * q);
function rbcGeo(R) {   // đĩa lõm hai mặt (biên dạng Evans–Fung)
  const pts = [], n = 14, Q = i => Math.sin(i / n * Math.PI / 2);
  for (let i = 0; i <= n; i++) pts.push([Q(i) * R, -zR(Q(i)) * R]);
  for (let i = n - 1; i >= 0; i--) pts.push([Q(i) * R, zR(Q(i)) * R]);
  return Lab.lathe(pts, 30);
}
const rbcMat = () => new T.MeshPhysicalMaterial({ color: 0xb5171c, roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.4, sheen: 0.5, sheenColor: 0xff8a7a });
function blob(r, amp, f = 5, ws = 36) {
  const g = new T.SphereGeometry(r, ws, Math.round(ws * 0.7)), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const k = 1 + amp * (Math.sin(x / r * f + 1.3) * Math.sin(y / r * f * 1.2 + 0.4) + Math.sin(z / r * f * 0.9 + 2.1) * Math.cos(x / r * f * 0.7));
    p.setXYZ(i, x * k, y * k, z * k);
  }
  g.computeVertexNormals(); return g;
}
function wbc(r, col = 0xe6e0f4, lobes = 3) {
  const g = new T.Group();
  const body = new T.Mesh(blob(r, 0.05, 5), new T.MeshPhysicalMaterial({ color: col, transparent: true, opacity: 0.5, roughness: 0.35, clearcoat: 0.4, depthWrite: false })); body.renderOrder = 3; g.add(body);
  const nm = new T.MeshStandardMaterial({ color: 0x6a3d9e, roughness: 0.55, transparent: true });
  for (let i = 0; i < lobes; i++) { const a = i / lobes * 6.283, m = new T.Mesh(blob(r * (lobes > 1 ? 0.36 : 0.62), 0.06, 4, 20), nm); if (lobes > 1) m.position.set(Math.cos(a) * r * 0.3, Math.sin(a) * r * 0.3, 0); g.add(m); }
  g.body = body.material; g.nuc = nm; return g;
}
function antibody(tip, s = 1) {   // hình chữ Y, gốc tọa độ ở chạc, hai nhánh hướng +y
  const g = new T.Group(), bm = new T.MeshStandardMaterial({ color: 0xf4f1e6, roughness: 0.5 }), tm = new T.MeshStandardMaterial({ color: tip, roughness: 0.4, emissive: tip, emissiveIntensity: 0.25 });
  const st = new T.Mesh(new T.CylinderGeometry(0.05, 0.05, 0.5, 8), bm); st.position.y = -0.25; g.add(st);
  [-1, 1].forEach(k => {
    const a = new T.Mesh(new T.CylinderGeometry(0.045, 0.045, 0.46, 8), bm); a.position.set(k * 0.15, 0.175, 0); a.rotation.z = -k * 0.71; g.add(a);
    const t = new T.Mesh(new T.SphereGeometry(0.085, 10, 8), tm); t.position.set(k * 0.3, 0.35, 0); g.add(t);
  });
  g.scale.setScalar(s); g.s0 = s; return g;
}
const lights = (root, k = 1) => {
  const a = new T.PointLight(0xfff0e6, 90 * k); a.position.set(6, 8, 13); root.add(a);
  const b = new T.PointLight(0x9fb8ff, 40 * k); b.position.set(-10, 2, -8); root.add(b);
  const c = new T.PointLight(0xffe6e0, 50 * k); c.position.set(-9, -5, 12); root.add(c);
};
const seeded = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
const Y1 = V(0, 1, 0), m4 = new T.Matrix4(), q0 = new T.Quaternion(), e0 = new T.Euler(), s3 = V(), p0 = V(), p1 = V();

/* =====================================================================
   1. THÀNH PHẦN CỦA MÁU
   ===================================================================== */
Lab.register({
  id: 'thanh-phan-mau', subject: 'khtn', group: GRP, icon: '🩸', title: 'Thành phần của máu', desc: 'Huyết tương, hồng cầu, bạch cầu, tiểu cầu',
  build(ctx) {
    const root = ctx.root, P = ctx.panel; lights(root);
    let focus = 'all', spin = 0, spinT = 0, flow = 1;
    /* mạch máu cắt dọc */
    const X0 = -6.5, X1 = 11.5, VL = X1 - X0, XC = (X0 + X1) / 2, VR = 2.3, th0 = Math.PI / 2 - 0.55, thL = Math.PI + 1.1;
    const half = (r, col, side) => { const m = new T.Mesh(new T.CylinderGeometry(r, r, VL, 56, 1, true, th0, thL), new T.MeshStandardMaterial({ color: col, roughness: 0.55, side })); m.rotation.z = Math.PI / 2; m.position.x = XC; root.add(m); };
    half(VR, 0xc9545c, T.BackSide); half(VR + 0.3, 0x9c3340, T.FrontSide);
    const lipM = new T.MeshStandardMaterial({ color: 0xb4434d, roughness: 0.5 });
    [-1, 1].forEach(k => { const m = new T.Mesh(new T.CylinderGeometry(0.16, 0.16, VL, 12), lipM); m.rotation.z = Math.PI / 2; m.position.set(XC, k * (VR + 0.15) * Math.cos(0.55), (VR + 0.15) * Math.sin(0.55)); root.add(m); });
    const plasma = new T.Mesh(new T.CylinderGeometry(VR - 0.05, VR - 0.05, VL - 0.1, 40), new T.MeshBasicMaterial({ color: 0xf1cf52, transparent: true, opacity: 0.0, depthWrite: false })); plasma.rotation.z = Math.PI / 2; plasma.position.x = XC; plasma.renderOrder = 5; root.add(plasma);
    /* tế bào */
    const rs = seeded(7), R = (a, b) => a + rs() * (b - a);
    const mkCell = rmax => { const rad = rmax * Math.sqrt(rs()), a = R(0, 6.283); return { x: R(X0, X1), y: rad * Math.cos(a), z: rad * Math.sin(a), r: [R(0, 6), R(0, 6), R(0, 6)], w: [R(-0.6, 0.6), R(-0.6, 0.6), R(-0.6, 0.6)], v: R(0.75, 1.2) * (1 - 0.45 * rad * rad / (VR * VR)) }; };
    const NR = 130, rb = new T.InstancedMesh(rbcGeo(0.36), rbcMat(), NR), rc = []; rb.material.transparent = true; root.add(rb);
    for (let i = 0; i < NR; i++) rc.push(mkCell(1.75));
    const NP = 34, pl = new T.InstancedMesh(blob(0.13, 0.16, 4, 10).scale(1, 0.5, 1), new T.MeshStandardMaterial({ color: 0xf0dfa8, roughness: 0.5, transparent: true }), NP), pc = []; root.add(pl);
    for (let i = 0; i < NP; i++) pc.push(mkCell(1.9));
    const wb = [wbc(0.66, 0xe6e0f4, 3), wbc(0.58, 0xdfe6fb, 1), wbc(0.64, 0xe6e0f4, 2)], wc = [];
    wb.forEach((g, i) => { root.add(g); const c = mkCell(1.1); c.x = X0 + VL * (i + 0.6) / 3; c.v *= 0.7; wc.push(c); });
    const place = (c, dt, time) => { c.x += dt * flow * c.v * 1.3; if (c.x > X1) c.x -= VL; return clamp(Math.min(c.x - X0, X1 - c.x) / 0.9); };
    const aR = V(), aW = V(), aP = V(), lR = ctx.label('Hồng cầu', aR, 'red'), lW = ctx.label('Bạch cầu', aW), lP = ctx.label('Tiểu cầu', aP);
    ctx.label('Thành mạch máu (cắt dọc)', V(XC + 5, VR + 0.5, 0)); const lH = ctx.label('Huyết tương', V(XC - 3, -1.2, 1.6));
    /* ống máu li tâm */
    const TX = -10.6, yb = -3.6, LH = 6.2, ly = yb + 0.1;
    const prof = (r, H) => { const a = []; for (let i = 0; i <= 8; i++) { const t = i / 8 * Math.PI / 2; a.push([r * Math.sin(t), r - r * Math.cos(t)]); } a.push([r, H]); return a; };
    const glass = new T.Mesh(Lab.lathe(prof(0.95, 7.2)), Lab.mat.glass(0.1)); glass.position.set(TX, yb, 0); glass.renderOrder = 6; root.add(glass);
    root.add(Lab.box(2.8, 0.5, 2.4, Lab.mat.matte(0x2f4a94, 0.6), TX, yb + 0.05, 0, 0.12));
    const lg = Lab.lathe([...prof(0.84, LH), [0, LH]]), F = [0, 0.45, 0.478, 1], LC = [0x6e0b10, 0xf3ecdc, 0xe9c54e], MIX = new T.Color(0x9a1217);
    const layers = LC.map((c, i) => {
      const m = new T.Mesh(lg, new T.MeshPhysicalMaterial({ color: MIX, roughness: 0.3, side: T.DoubleSide, transparent: true, clippingPlanes: [new T.Plane(V(0, 1, 0), -(ly + F[i] * LH)), new T.Plane(V(0, -1, 0), ly + F[i + 1] * LH)] }));
      m.position.set(TX, ly, 0); root.add(m);
      const d = new T.Mesh(new T.CircleGeometry(0.835, 32), m.material.clone()); d.material.clippingPlanes = []; d.rotation.x = -Math.PI / 2; d.position.set(TX, ly + F[i + 1] * LH - 0.005, 0); root.add(d);
      return { m, d, c: new T.Color(c) };
    });
    const tl = [ctx.label('Huyết tương ≈ 55%', V(TX, ly + LH * 0.78, 1)), ctx.label('Bạch cầu và tiểu cầu &lt; 1%', V(TX, ly + LH * 0.5, 1)), ctx.label('Hồng cầu ≈ 45%', V(TX, ly + LH * 0.2, 1), 'red')], tm = ctx.label('Máu đã chống đông', V(TX, ly + LH * 0.55, 1), 'red');
    ctx.view([0.5, 1.5, 27], [0.5, 0, 0], { bench: false, min: 5, max: 70 });
    /* bảng */
    ui.title(P, 'Thành phần của máu', SUB);
    ui.p(P, 'Máu gồm <b>huyết tương</b> (khoảng 55% thể tích) và <b>các tế bào máu</b> (khoảng 45% thể tích): hồng cầu, bạch cầu, tiểu cầu.');
    ui.h3(P, 'Thí nghiệm: để lắng / li tâm ống máu');
    const bs = ui.btn(ui.row(P), '🌀 Li tâm ống máu', () => { spinT = spinT ? 0 : 1; bs.innerHTML = spinT ? '↺ Trộn lại như ban đầu' : '🌀 Li tâm ống máu'; }, 'pri');
    ui.p(P, 'Sau khi li tâm, máu tách thành 3 lớp: trên cùng là huyết tương màu vàng nhạt, giữa là lớp mỏng bạch cầu và tiểu cầu, dưới cùng là hồng cầu màu đỏ thẫm.');
    ui.h3(P, 'Quan sát trong mạch máu');
    const INFO = {
      all: 'Chọn một thành phần để xem riêng và đọc chức năng của nó.',
      hc: '<b>Hồng cầu</b>: hình đĩa, lõm hai mặt, không có nhân; chứa hemoglobin nên máu có màu đỏ.<br><b>Chức năng</b>: vận chuyển O₂ và CO₂.',
      bc: '<b>Bạch cầu</b>: lớn hơn hồng cầu, có nhân, không màu; số lượng ít hơn hồng cầu rất nhiều.<br><b>Chức năng</b>: bảo vệ cơ thể (thực bào, tạo kháng thể).',
      tc: '<b>Tiểu cầu</b>: các mảnh rất nhỏ, không có nhân.<br><b>Chức năng</b>: tham gia quá trình đông máu, giúp cầm máu khi bị thương.',
      ht: '<b>Huyết tương</b>: chất lỏng màu vàng nhạt, khoảng 90% là nước, còn lại là chất dinh dưỡng, hormone, kháng thể, muối khoáng, chất thải…<br><b>Chức năng</b>: duy trì máu ở trạng thái lỏng và vận chuyển các chất.',
    };
    const row = ui.row(P), bts = {}, info = Lab.h('div', { class: 'eq red' });
    [['all', 'Tất cả'], ['hc', 'Hồng cầu'], ['bc', 'Bạch cầu'], ['tc', 'Tiểu cầu'], ['ht', 'Huyết tương']].forEach(o => bts[o[0]] = ui.btn(row, o[1], () => setF(o[0])));
    P.append(info);
    function setF(f) {
      focus = f; for (const k in bts) bts[k].classList.toggle('on', k === f); info.innerHTML = INFO[f];
      const op = k => f === 'all' || f === k ? 1 : 0.07;
      rb.material.opacity = op('hc'); rb.material.depthWrite = op('hc') === 1; pl.material.opacity = op('tc'); pl.material.depthWrite = op('tc') === 1;
      wb.forEach(g => { g.body.opacity = 0.5 * op('bc'); g.nuc.opacity = op('bc'); });
      plasma.material.opacity = f === 'ht' ? 0.3 : 0; lH.on = f === 'all' || f === 'ht';
    }
    setF('all');
    ui.slider(P, 'Tốc độ dòng máu', 0, 2, 0.1, flow, v => flow = v, v => v === 0 ? 'dừng' : v.toFixed(1) + '×');
    ui.note(P, 'Bạch cầu và tiểu cầu được vẽ <b>nhiều hơn thực tế</b> để dễ quan sát. Trong máu người, cứ khoảng 700 hồng cầu mới có 1 bạch cầu.');
    return {
      update(dt, time) {
        const put = (im, arr, anchor, lab, key) => {
          for (let i = 0; i < arr.length; i++) { const c = arr[i], s = place(c, dt); e0.set(c.r[0] + time * c.w[0], c.r[1] + time * c.w[1], c.r[2] + time * c.w[2]); m4.compose(p0.set(c.x, c.y, c.z), q0.setFromEuler(e0), s3.setScalar(s)); im.setMatrixAt(i, m4); if (i === 0) { anchor.copy(p0); anchor.y += 0.35; lab.on = s > 0.9 && (focus === 'all' || focus === key); } }
          im.instanceMatrix.needsUpdate = true;
        };
        put(rb, rc, aR, lR, 'hc'); put(pl, pc, aP, lP, 'tc');
        wb.forEach((g, i) => { const c = wc[i], s = place(c, dt); g.position.set(c.x, c.y, c.z); g.rotation.set(c.r[0] + time * c.w[0] * 0.5, c.r[1] + time * c.w[1] * 0.5, 0); g.scale.setScalar(s); if (i === 0) { aW.set(c.x, c.y + 0.75, c.z); lW.on = s > 0.9 && (focus === 'all' || focus === 'bc'); } });
        spin += clamp(spinT - spin, -dt * 0.45, dt * 0.45); const k = smooth(spin);
        layers.forEach((L, i) => { L.m.material.color.copy(MIX).lerp(L.c, k); L.m.material.opacity = i === 2 ? lerp(1, 0.62, k) : 1; L.d.material.color.copy(L.m.material.color); L.d.material.opacity = L.m.material.opacity; });
        tl.forEach(l => l.on = spin > 0.7); tm.on = spin < 0.3;
      },
    };
  },
});

/* =====================================================================
   2. NHÓM MÁU VÀ TRUYỀN MÁU
   ===================================================================== */
const GR = { A: { ag: 'A', ab: 'B' }, B: { ag: 'B', ab: 'A' }, AB: { ag: 'AB', ab: '' }, O: { ag: '', ab: 'AB' } };
const AGC = { A: 0xffa126, B: 0x2fc4ea }, AGH = { A: '#ffa126', B: '#2fc4ea' }, ABN = { A: 'anti-A (α)', B: 'anti-B (β)' };
Lab.register({
  id: 'nhom-mau', subject: 'khtn', group: GRP, icon: '💉', title: 'Nhóm máu và truyền máu', desc: 'Kháng nguyên, kháng thể, hiện tượng kết dính',
  build(ctx) {
    const root = ctx.root, P = ctx.panel; lights(root);
    const dyn = new T.Group(); root.add(dyn);
    let donor = 'A', recip = 'B', run = false, tIn = 0, tRe = 0, done = false, D = [], RC = [], AB = [];
    const RR = 0.8, dGeo = rbcGeo(RR), agGeo = { A: new T.SphereGeometry(0.1, 10, 8), B: new T.OctahedronGeometry(0.14) };
    const knobs = off => { const a = []; for (let j = 0; j < 14; j++) { const f = j * 2.4 + off, q = 0.5 + 0.45 * ((j * 3) % 7) / 7, sd = j % 2 ? 1 : -1; a.push(V(q * RR * Math.cos(f), sd * (zR(q) * RR + 0.05), q * RR * Math.sin(f))); } for (let j = 0; j < 6; j++) { const f = j / 6 * 6.283 + off; a.push(V(Math.cos(f) * RR * 1.03, 0, Math.sin(f) * RR * 1.03)); } return a; };
    const KN = { A: knobs(0), B: knobs(0.6) };
    const cell = ag => {
      const g = new T.Group(); g.add(new T.Mesh(dGeo, rbcMat()));
      for (const a of ag) { const im = new T.InstancedMesh(agGeo[a], new T.MeshStandardMaterial({ color: AGC[a], roughness: 0.35, emissive: AGC[a], emissiveIntensity: 0.2 }), KN[a].length); KN[a].forEach((p, i) => im.setMatrixAt(i, m4.makeTranslation(p.x, p.y, p.z))); g.add(im); }
      dyn.add(g); return g;
    };
    const OFF = [V(-0.78, 0.55, 0.15), V(0.78, 0.5, -0.15), V(-0.15, -0.8, 0.3), V(0.3, -0.05, -0.85)], PR = [[0, 1], [1, 2], [2, 0], [0, 3], [1, 3], [2, 3]], CL = [V(2, 0, 0.2), V(7, 0, 0.2)];
    const lbD = ctx.label('', V(-9.5, 4.9, 0), 'red'), lbR = ctx.label('', V(4.5, 5.0, 0), 'blue'), lbC = ctx.label('Hồng cầu kết dính', V(2, 2.1, 0.2), 'red');
    const ok = () => ![...GR[donor].ag].some(a => GR[recip].ab.includes(a));
    function rebuild() {
      Lab.clearGroup(dyn); D = []; RC = []; AB = []; run = false; tIn = tRe = 0; done = false;
      const rs = seeded(11), R = (a, b) => a + rs() * (b - a), ent = (g, home) => ({ g, home, ph: [R(0, 6), R(0, 6), R(0, 6)], w: [R(-0.5, 0.5), R(-0.5, 0.5), R(-0.4, 0.4)] });
      for (let i = 0; i < 8; i++) { const c = i % 2, r = i >> 1, e = ent(cell(GR[donor].ag), V(-10.5 + c * 2.1 + R(-0.2, 0.2), -3.1 + r * 2.05 + R(-0.2, 0.2), R(-0.6, 0.6))); e.mix = V(CL[c].x + R(-0.5, 0.5), -3.6 + r * 2.4 + R(-0.3, 0.3), R(-0.8, 0.8)); e.cl = CL[c].clone().add(OFF[r]); D.push(e); }
      for (let i = 0; i < 9; i++) RC.push(ent(cell(GR[recip].ag), V(-0.6 + (i % 3) * 5.1 + R(-0.5, 0.5), -2.7 + Math.floor(i / 3) * 2.7 + R(-0.4, 0.4), R(-0.9, 0.9))));
      [...GR[recip].ab].forEach((a, ti) => { for (let m = 0; m < 12; m++) { const e = ent(antibody(AGC[a], 1.45), V(R(-1.5, 10.5), R(-4, 4), R(-1.2, 1.2))); dyn.add(e.g); const c = m % 2, pr = PR[(m >> 1) % 6]; e.a = a; e.br = CL[c].clone().add(OFF[pr[0]]).add(CL[c]).add(OFF[pr[1]]).multiplyScalar(0.5); e.br.z += ti ? 0.3 : -0.05; e.bq = new T.Quaternion().setFromUnitVectors(Y1, OFF[pr[1]].clone().sub(OFF[pr[0]]).normalize()); e.m = m; AB.push(e); } });
      lbD.el.innerHTML = 'Máu người cho: nhóm <b>' + donor + '</b>'; lbR.el.innerHTML = 'Máu người nhận: nhóm <b>' + recip + '</b>';
      const ag = [...GR[donor].ag], ab = [...GR[recip].ab];
      kv.ag.innerHTML = ag.length ? ag.join(' và ') : 'không có'; kv.ab.innerHTML = ab.length ? ab.map(a => ABN[a]).join(' và ') : 'không có'; kv.res.innerHTML = '…';
      P.querySelectorAll('td[data-c]').forEach(td => td.style.outline = td.dataset.c === donor + '-' + recip ? '3px solid #2f4a94' : 'none');
    }
    ctx.view([-0.5, 0, 29], [-0.5, 0.4, 0], { bench: false, min: 5, max: 80 });
    /* bảng */
    ui.title(P, 'Nhóm máu và truyền máu', SUB);
    ui.p(P, 'Hệ nhóm máu ABO gồm 4 nhóm: <b>A, B, AB, O</b>. Nhóm máu do <b>kháng nguyên</b> trên màng hồng cầu quyết định; trong huyết tương có thể có <b>kháng thể</b> chống lại kháng nguyên mà cơ thể không có.');
    const GO = [['A', 'Nhóm A'], ['B', 'Nhóm B'], ['AB', 'Nhóm AB'], ['O', 'Nhóm O']];
    ui.select(P, 'Nhóm máu người cho', GO, donor, v => { donor = v; rebuild(); });
    ui.select(P, 'Nhóm máu người nhận', GO, recip, v => { recip = v; rebuild(); });
    const rw = ui.row(P);
    ui.btn(rw, '💉 Truyền máu', () => { if (!run && !done) run = true; }, 'pri'); ui.btn(rw, '↺ Làm lại', rebuild);
    const kv = ui.kv(P, [['Kháng nguyên trên hồng cầu người cho', 'ag'], ['Kháng thể trong huyết tương người nhận', 'ab'], ['Kết quả', 'res']]);
    P.append(Lab.h('div', { class: 'legend', html: `<span><i style="background:${AGH.A}"></i>Kháng nguyên A (hạt tròn)</span><span><i style="background:${AGH.B}"></i>Kháng nguyên B (hạt góc cạnh)</span><span>Chữ Y đầu cam: kháng thể anti-A (α)</span><span>Chữ Y đầu xanh: kháng thể anti-B (β)</span>` }));
    ui.h3(P, 'Bảng truyền máu');
    const gs = ['O', 'A', 'B', 'AB'], cs = 'padding:5px 4px;border:1px solid #dfe4f1;text-align:center;';
    P.append(Lab.h('table', { style: 'width:100%;border-collapse:collapse;font-size:12.5px;margin:6px 0', html:
      `<tr><th style="${cs}background:#eaeefa">Cho ↓ / Nhận →</th>${gs.map(g => `<th style="${cs}background:#eaeefa">${g}</th>`).join('')}</tr>` +
      gs.map(d => `<tr><th style="${cs}background:#eaeefa">${d}</th>${gs.map(r => { const o = ![...GR[d].ag].some(a => GR[r].ab.includes(a)); return `<td data-c="${d}-${r}" style="${cs}font-weight:700;color:${o ? '#1c8a4a' : '#c8202f'};background:${o ? '#eaf7ef' : '#fdecec'}">${o ? '✓' : '✗'}</td>`; }).join('')}</tr>`).join('') }));
    ui.eq(P, '<b>Nguyên tắc truyền máu</b>: không để kháng nguyên trên hồng cầu người cho gặp kháng thể tương ứng trong huyết tương người nhận, nếu không hồng cầu sẽ bị <b>kết dính</b> và gây tắc mạch.', true);
    ui.note(P, 'Mô phỏng chỉ vẽ hồng cầu của máu người cho. Khi truyền máu thật, bệnh viện luôn <b>xét nghiệm nhóm máu</b> và <b>kiểm tra mầm bệnh</b> trước khi truyền, và ưu tiên truyền cùng nhóm.');
    rebuild();
    const qa = new T.Quaternion();
    return {
      update(dt, time) {
        const good = ok();
        if (run) { if (tIn < 1) tIn = Math.min(1, tIn + dt / 3); else if (!good && tRe < 1) tRe = Math.min(1, tRe + dt / 3.5); else { run = false; done = true; kv.res.innerHTML = good ? '<span style="color:#1c8a4a">Truyền được</span>' : '<span style="color:#c8202f">Hồng cầu kết dính – không truyền được</span>'; Lab.toast(good ? '✓ Không có kết dính: truyền được' : '✗ Hồng cầu người cho bị kết dính: không truyền được', good); } }
        const wob = (e, a) => p1.set(Math.sin(time * 0.5 + e.ph[0]), Math.sin(time * 0.43 + e.ph[1]), Math.sin(time * 0.37 + e.ph[2])).multiplyScalar(a);
        D.forEach((e, i) => { const a = smooth(seg(tIn, i * 0.05, 0.6 + i * 0.05)), k = smooth(seg(tRe, 0.15 + i * 0.03, 0.75 + i * 0.03)); e.g.position.lerpVectors(e.home, e.mix, a).add(wob(e, 0.3 * (1 - k))).lerp(e.cl, k); const tt = time * (1 - 0.85 * k); e.g.rotation.set(e.ph[0] + tt * e.w[0], e.ph[1] + tt * e.w[1], e.ph[2] + tt * e.w[2]); });
        RC.forEach(e => { e.g.position.copy(e.home).add(wob(e, 0.35)); e.g.rotation.set(e.ph[0] + time * e.w[0], e.ph[1] + time * e.w[1], e.ph[2] + time * e.w[2]); });
        AB.forEach(e => { const hit = GR[donor].ag.includes(e.a), k = hit ? smooth(seg(tRe, e.m * 0.03, 0.55 + e.m * 0.03)) : 0; e.g.position.copy(e.home).add(wob(e, 0.6)).lerp(e.br, k); qa.setFromEuler(e0.set(e.ph[0] + time * e.w[0], e.ph[1] + time * e.w[1], e.ph[2] + time * e.w[2])); e.g.quaternion.copy(qa).slerp(e.bq, k); });
        lbD.on = tIn < 0.05; lbC.on = tRe > 0.8;
      },
    };
  },
});

/* =====================================================================
   3. MIỄN DỊCH: KHÁNG NGUYÊN – KHÁNG THỂ
   ===================================================================== */
Lab.register({
  id: 'mien-dich', subject: 'khtn', group: GRP, icon: '🛡️', title: 'Miễn dịch', desc: 'Thực bào, kháng nguyên – kháng thể, vaccine',
  build(ctx) {
    const root = ctx.root, P = ctx.panel; lights(root);
    let vac = false;
    const st = Lab.stepper(ctx, [
      { short: 'Xâm nhập', title: 'Mầm bệnh xâm nhập', desc: 'Vi khuẩn, virus mang <b>kháng nguyên</b> trên bề mặt vượt qua da, niêm mạc và đi vào máu.', dur: 5 },
      { short: 'Thực bào', title: 'Bạch cầu thực bào', desc: 'Bạch cầu hình thành chân giả, bắt và nuốt mầm bệnh rồi tiêu hóa chúng.', dur: 7 },
      { short: 'Kháng thể', title: 'Kháng thể gắn với kháng nguyên', desc: 'Tế bào lympho B tiết <b>kháng thể</b>. Kháng thể gắn với kháng nguyên theo cơ chế <b>chìa khóa – ổ khóa</b>, làm mầm bệnh mất khả năng gây hại.', dur: 8 },
      { short: 'Tiêu diệt', title: 'Mầm bệnh bị tiêu diệt', desc: 'Mầm bệnh đã bị kháng thể bám kín sẽ kết lại và bị bạch cầu thực bào nuốt, tiêu hóa.', dur: 8 },
    ]);
    const rs = seeded(5), R = (a, b) => a + rs() * (b - a);
    /* hồng cầu trôi phía sau */
    const NB = 18, bg = new T.InstancedMesh(rbcGeo(0.55), rbcMat(), NB), bc = []; root.add(bg);
    for (let i = 0; i < NB; i++) bc.push({ x: R(-15, 15), y: R(-6, 6.5), z: R(-6.5, -3), r: [R(0, 6), R(0, 6), R(0, 6)], w: [R(-0.3, 0.3), R(-0.3, 0.3), R(-0.3, 0.3)], v: R(0.3, 0.6) });
    /* mầm bệnh */
    const TG = [[-5.2, 2.6, 0], [-3.2, -2.7, 0.4], [-1.2, 0.9, -0.4], [-6.3, -0.4, 0.6], [1.6, -2.9, 0], [2.3, 2.3, 0.5], [-2.6, 3.6, -0.5], [-4.2, 3.6, 0.3], [-0.2, 1.7, 0.2], [-5.4, -1.2, -0.3], [1.5, 3.2, -0.2]];
    const EAT = { 4: [0.3, 0.5], 1: [0.78, 1] }, sg = new T.ConeGeometry(0.11, 0.3, 6), sG = blob(0.5, 0.035, 6, 24);
    const BA = TG.map((t, i) => {
      const g = new T.Group(), mat = new T.MeshStandardMaterial({ color: 0x6fae3a, roughness: 0.6 }), sm = new T.MeshStandardMaterial({ color: 0xffc93c, roughness: 0.4, emissive: 0xffc93c, emissiveIntensity: 0.2 });
      g.add(new T.Mesh(sG, mat)); const dirs = [];
      for (let j = 0; j < 9; j++) { const d = j < 3 ? V(Math.cos(1.57 + j * 2.094 + i * 0.5), Math.sin(1.57 + j * 2.094 + i * 0.5), 0) : V(Math.cos(j * 2.4), Math.sin(j * 1.7) * 0.6, j % 2 ? 0.8 : -0.8).normalize(); const s = new T.Mesh(sg, sm); s.position.copy(d).multiplyScalar(0.6); s.quaternion.setFromUnitVectors(Y1, d); g.add(s); if (j < 3) dirs.push(d); }
      root.add(g);
      return { g, mat, tgt: V(...t), start: V(-16 - i * 0.8, t[1] * 0.6, t[2]), eat: EAT[i], extra: i >= 7, dirs, ph: R(0, 6), pos: V(), s: 1 };
    });
    const LEFT = BA.filter(b => !b.eat), GREEN = new T.Color(0x6fae3a), GREY = new T.Color(0x8b8f86);
    /* bạch cầu */
    const HOME = V(7.2, -2.7, 0), A1 = V(2.9, -2.9, 0), A2 = V(-1.9, -2.7, 0.2), A3 = V(-1.5, 0.2, 0);
    const phag = wbc(1.55, 0xe9e2f2, 3); root.add(phag);
    const BP = V(7.6, 3.4, 0), bcell = wbc(1.0, 0xcfe0ff, 1); bcell.position.copy(BP); root.add(bcell);
    /* kháng thể */
    const AN = LEFT.flatMap((b, q) => b.dirs.map((d, j) => { const g = antibody(0xffc93c, 1.1); root.add(g); const m = q * 3 + j; return { g, b, d, m, free: V(R(-7, 5), R(-4.5, 4.5), R(-1, 1)), ph: [R(0, 6), R(0, 6), R(0, 6)], bq: new T.Quaternion().setFromUnitVectors(Y1, d.clone().negate()) }; }));
    const aG = V(), lM = ctx.label('Mầm bệnh', BA[0].g), lG = ctx.label('Kháng nguyên', aG), lA = ctx.label('Kháng thể', AN[0].g), lMul = ctx.label('Mầm bệnh sinh sôi', BA[7].g, 'red');
    ctx.label('Bạch cầu thực bào', phag, 'blue'); ctx.label('Tế bào lympho B', bcell, 'blue');
    ctx.view([0, 0.5, 31], [0.3, 0.3, 0], { bench: false, min: 5, max: 70 });
    /* bảng */
    ui.title(P, 'Miễn dịch', SUB);
    ui.p(P, '<b>Miễn dịch</b> là khả năng cơ thể ngăn cản sự xâm nhập của mầm bệnh, đồng thời chống lại mầm bệnh khi chúng đã xâm nhập vào cơ thể.');
    ui.select(P, 'Tình huống', [['0', 'Chưa tiêm vaccine'], ['1', 'Đã tiêm vaccine phòng bệnh này']], '0', v => { vac = v === '1'; st.go(0, false); vn.innerHTML = VT[+vac]; });
    const VT = ['Cơ thể gặp mầm bệnh <b>lần đầu</b>: cần thời gian để tạo kháng thể, trong lúc đó mầm bệnh kịp sinh sôi nên người có thể bị bệnh.', 'Nhờ tiêm vaccine, cơ thể đã <b>có sẵn kháng thể</b> và tế bào nhớ: mầm bệnh bị bám ngay, không kịp sinh sôi.'];
    const vn = ui.eq(P, VT[0], true);
    ui.h3(P, 'Kháng nguyên và kháng thể');
    ui.eq(P, '<b>Kháng nguyên</b>: chất lạ (thường nằm trên bề mặt mầm bệnh) kích thích cơ thể tạo kháng thể.');
    ui.eq(P, '<b>Kháng thể</b>: protein do bạch cầu (lympho B) tạo ra, hình chữ Y, gắn đặc hiệu với kháng nguyên tương ứng.');
    ui.h3(P, 'Vaccine');
    ui.p(P, 'Vaccine chứa kháng nguyên của mầm bệnh đã được làm yếu hoặc bất hoạt. Sau khi tiêm, cơ thể tạo kháng thể và ghi nhớ kháng nguyên đó, nên chống lại mầm bệnh thật nhanh và mạnh hơn.');
    P.append(Lab.h('div', { class: 'legend', html: '<span><i style="background:#6fae3a"></i>Mầm bệnh</span><span><i style="background:#ffc93c"></i>Kháng nguyên / đầu gắn của kháng thể</span><span><i style="background:#6a3d9e"></i>Nhân bạch cầu</span>' }));
    ui.note(P, 'Hình dạng và kích thước được vẽ theo quy ước để dễ quan sát: thực tế kháng thể nhỏ hơn tế bào rất nhiều lần.');
    const qa = new T.Quaternion(), pp = V();
    return {
      update(dt, time) {
        st.tick(dt); const a0 = st.P(0), a1 = st.P(1), a2 = st.P(2), a3 = st.P(3);
        for (let i = 0; i < NB; i++) { const c = bc[i]; c.x += dt * c.v; if (c.x > 15) c.x = -15; e0.set(c.r[0] + time * c.w[0], c.r[1] + time * c.w[1], c.r[2] + time * c.w[2]); bg.setMatrixAt(i, m4.compose(p0.set(c.x, c.y, c.z), q0.setFromEuler(e0), s3.setScalar(1))); } bg.instanceMatrix.needsUpdate = true;
        // bạch cầu thực bào
        pp.lerpVectors(HOME, A1, smooth(seg(a1, 0, 0.32))).lerp(A2, smooth(seg(a1, 0.5, 0.8))).lerp(A3, smooth(seg(a3, 0, 0.25)));
        phag.position.copy(pp); const gulp = Math.sin(Math.PI * seg(a1, 0.3, 0.5)) + Math.sin(Math.PI * seg(a1, 0.78, 1)) + 0.6 * Math.sin(Math.PI * seg(a3, 0.3, 1));
        phag.scale.set(1 + 0.07 * Math.sin(time * 2.1) + 0.1 * gulp, 1 + 0.07 * Math.sin(time * 1.7 + 1) + 0.1 * gulp, 1 + 0.05 * Math.sin(time * 1.3)); phag.rotation.z = Math.sin(time * 0.4) * 0.3;
        bcell.scale.setScalar(1 + (a2 > 0 && a2 < 0.8 && !vac ? 0.06 * Math.sin(time * 9) : 0)); bcell.rotation.y = time * 0.2;
        // mầm bệnh
        let q = 0;
        BA.forEach((b, i) => {
          const bob = p1.set(Math.sin(time * 0.6 + b.ph), Math.cos(time * 0.5 + b.ph), 0).multiplyScalar(0.15); let s = 1;
          if (b.extra) { b.pos.copy(b.tgt); s = vac ? 0 : smooth(seg(a1, 0.25 + (i - 7) * 0.12, 0.6 + (i - 7) * 0.12)); }
          else b.pos.lerpVectors(b.start, b.tgt, smooth(seg(a0, i * 0.07, 0.55 + i * 0.07)));
          b.pos.add(bob);
          if (b.eat) { const k = smooth(seg(a1, b.eat[0], b.eat[1])); b.pos.lerp(pp, k); s *= 1 - smooth(seg(k, 0.45, 1)); }
          else { const k = smooth(seg(a3, 0.2 + q * 0.055, 0.6 + q * 0.055)); b.pos.lerp(pp, k); s *= 1 - smooth(seg(k, 0.5, 1)); b.bind = seg(a2, vac ? 0.3 : 0.55, vac ? 0.6 : 0.95); b.mat.color.copy(GREEN).lerp(GREY, b.bind * 0.85); q++; }
          b.s = s; b.g.position.copy(b.pos); b.g.scale.setScalar(Math.max(s, 0.0001)); b.g.rotation.z = b.eat || b.bind < 0.01 ? Math.sin(time * 0.5 + b.ph) * 0.4 * (b.eat ? 1 : 1 - seg(a2, 0, 0.1)) : 0;
        });
        // kháng thể
        AN.forEach(a => {
          const k = vac ? smooth(seg(a2, 0.03 + a.m * 0.012, 0.35 + a.m * 0.012)) : smooth(seg(a2, 0.12 + a.m * 0.012, 0.6 + a.m * 0.012));
          const show = a.b.extra && vac ? 0 : vac ? 1 : smooth(seg(a2, 0.08 + a.m * 0.012, 0.16 + a.m * 0.012));
          if (vac) p0.copy(a.free).add(p1.set(Math.sin(time * 0.5 + a.ph[0]), Math.sin(time * 0.4 + a.ph[1]), 0).multiplyScalar(0.5)); else p0.copy(BP);
          p1.copy(a.b.pos).addScaledVector(a.d, 1.12 * a.b.s);
          a.g.position.lerpVectors(p0, p1, k); qa.setFromEuler(e0.set(a.ph[0] + time * 0.4, a.ph[1] + time * 0.3, a.ph[2])); a.g.quaternion.copy(qa).slerp(a.bq, k);
          a.g.scale.setScalar(Math.max(0.0001, a.g.s0 * show * (k > 0.99 ? a.b.s : 1)));
        });
        aG.copy(BA[2].pos).addScaledVector(BA[2].dirs[0], 0.8); lG.on = a0 > 0.9 && a2 < 0.1; lM.on = BA[0].s > 0.5 && a0 > 0.3; lA.on = AN[0].g.scale.x > 0.5 && AN[0].b.s > 0.5; lMul.on = !vac && BA[7].s > 0.6 && a2 < 0.3;
      },
    };
  },
});

/* =====================================================================
   4. HAI VÒNG TUẦN HOÀN
   ===================================================================== */
const RHP = [[-1.9, 1.5, 0], [-1.6, 0.72, 0.2], [-1.35, -0.9, 0.45], [-1.2, -1.7, 0.5], [-0.95, 0.1, 0.8], [-0.55, 0.85, 1.1], [0.3, 2.6, 1.1], [0.6, 3.3, 0.4]];
const LHP = [[1.5, 1.7, -0.5], [1.25, 0.78, -0.35], [1.0, -0.9, -0.15], [1.05, -1.9, -0.1], [0.65, 0.3, -0.1], [0.25, 1.1, -0.1], [-0.1, 3.6, 0], [0.3, 4.5, -0.3]];
Lab.register({
  id: 'vong-tuan-hoan', subject: 'khtn', group: GRP, icon: '🫀', title: 'Hai vòng tuần hoàn', desc: 'Tim, hệ mạch, vòng tuần hoàn phổi và cơ thể',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, H = buildHeart(), LD = lungData(); lights(root, 1.5);
    const fl = new T.PointLight(0xffffff, 120); fl.position.set(0, 12, 16); root.add(fl);
    let cut = true, cutZ = 0.15, mode = 'all', speed = 0.3, ph = 0;
    const plane = new T.Plane(V(0, 0, -1), 50), tagged = [], tag = (o, t) => { tagged.push([o, t]); return o; };
    /* ----- tim ----- */
    const gO = toGeo(H.outer), gC = toGeo(H.cav);
    const outer = new T.Mesh(gO, new T.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.38, clearcoat: 0.55, clearcoatRoughness: 0.28, sheen: 0.4, sheenColor: 0xffb0a0, clippingPlanes: [plane] })); outer.renderOrder = 2; root.add(outer);
    const cav = new T.Mesh(gC, new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, side: T.BackSide, clippingPlanes: [plane] })); cav.renderOrder = 2; root.add(cav);
    const sten = (geo, inv) => [T.BackSide, T.FrontSide].map((side, i) => {
      const m = new T.MeshBasicMaterial({ depthWrite: false, depthTest: false, colorWrite: false, stencilWrite: true, stencilFunc: T.AlwaysStencilFunc, side, clippingPlanes: [plane] });
      const op = (i === 0) !== inv ? T.IncrementWrapStencilOp : T.DecrementWrapStencilOp; m.stencilFail = m.stencilZFail = m.stencilZPass = op;
      const me = new T.Mesh(geo, m); me.renderOrder = 0; root.add(me); return me;
    });
    const sts = [...sten(gO, false), ...sten(gC, true)];
    const capM = new T.Mesh(new T.PlaneGeometry(16, 16), new T.MeshStandardMaterial({ color: 0xb04a44, roughness: 0.7, stencilWrite: true, stencilRef: 0, stencilFunc: T.NotEqualStencilFunc, stencilFail: T.ReplaceStencilOp, stencilZFail: T.ReplaceStencilOp, stencilZPass: T.ReplaceStencilOp }));
    capM.position.y = 1; capM.renderOrder = 1; capM.onAfterRender = r => r.clearStencil(); root.add(capM);
    const proj = p => { const e = 0.05, f = H.fo; for (let i = 0; i < 6; i++) { const gx = f(p.x + e, p.y, p.z) - f(p.x - e, p.y, p.z), gy = f(p.x, p.y + e, p.z) - f(p.x, p.y - e, p.z), gz = f(p.x, p.y, p.z + e) - f(p.x, p.y, p.z - e), l = Math.hypot(gx, gy, gz) || 1, d = f(p.x, p.y, p.z) - 0.03; p.x -= gx / l * d; p.y -= gy / l * d; p.z -= gz / l * d; } return p; };
    const cor = [];
    const vessel = (a, b, r, col, bend = 0, n = 9) => {
      const pts = []; for (let i = 0; i <= n; i++) { const t = i / n, p = V().lerpVectors(a, b, t); p.x += Math.sin(t * Math.PI * 2.5) * bend; p.y += Math.cos(t * Math.PI * 2) * bend * 0.6; pts.push(proj(p)); }
      const m = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 48, r, 7), new T.MeshPhysicalMaterial({ color: col, roughness: 0.35, clearcoat: 0.5, clippingPlanes: [plane] })); root.add(m);
      const pa = m.geometry.attributes.position.array, base = new Float32Array(pa), N = new Float32Array(pa.length), e = 0.06, f = H.fo;
      for (let q = 0; q < pa.length; q += 3) { const x = pa[q], y = pa[q + 1], z = pa[q + 2], gx = f(x + e, y, z) - f(x - e, y, z), gy = f(x, y + e, z) - f(x, y - e, z), gz = f(x, y, z + e) - f(x, y, z - e), l = Math.hypot(gx, gy, gz) || 1; N[q] = gx / l; N[q + 1] = gy / l; N[q + 2] = gz / l; }
      const w = new Float32Array(pa.length / 3 * 2); for (let i = 0; i < w.length; i += 2) w[i] = base[i / 2 * 3 + 1] < 0.9 ? 1 : 0;
      cor.push({ geo: m.geometry, d: { base, N, w } });
    };
    const CR = 0xb81f1f, CB = 0x33479a;
    vessel(V(-0.1, 1.0, 1.6), V(1.25, -3.4, 0.9), 0.085, CR, 0.12, 12); vessel(V(0.1, 1.0, 1.6), V(1.5, -3.2, 0.9), 0.07, CB, 0.12, 12);
    vessel(V(-0.3, 1.05, 1.6), V(-2.9, 0.4, 0.6), 0.085, CR, 0.06); vessel(V(0.3, 1.1, 1.5), V(2.9, 0.6, 0.3), 0.08, CR, 0.06);
    vessel(V(0.45, -0.3, 1.9), V(2.3, -1.6, 0.9), 0.055, CR, 0.08); vessel(V(-1.2, 0.7, 1.9), V(-1.0, -2.2, 1.4), 0.055, CR, 0.08); vessel(V(-2.3, 0.5, 1.2), V(-0.4, -2.7, 1.2), 0.05, CB, 0.1);
    const valves = [], vm = new T.MeshStandardMaterial({ color: 0xf3e3cc, roughness: 0.5, side: T.DoubleSide });
    const valve = (c, dir, r, n) => {
      const g = new T.Group(); g.position.copy(c); g.quaternion.setFromUnitVectors(Y1, dir.clone().normalize()); root.add(g); const piv = [];
      for (let i = 0; i < n; i++) {
        const phi = i / n * Math.PI * 2, pv = new T.Group(); pv.position.set(Math.cos(phi) * r, 0, Math.sin(phi) * r); pv.rotation.y = -phi; g.add(pv);
        const w = r * 1.75, geo = new T.BufferGeometry(); geo.setAttribute('position', new T.BufferAttribute(new Float32Array([0, 0, -w / 2, 0, 0, w / 2, 0, r * 1.25, 0]), 3)); geo.computeVertexNormals();
        const lf = new T.Group(); lf.add(new T.Mesh(geo, vm)); pv.add(lf); piv.push(lf);
      }
      const o = { set: k => piv.forEach(l => l.rotation.z = lerp(1.2, 0.12, k)) }; valves.push(o); return o;
    };
    const vTri = valve(V(-1.6, 0.72, 0.2), V(0.25, -1, 0.15), 0.5, 3), vMit = valve(V(1.25, 0.78, -0.35), V(-0.2, -1, 0.05), 0.5, 2);
    const vPul = valve(V(-0.55, 0.85, 1.1), V(0.4, 1, 0.2), 0.4, 3), vAo = valve(V(0.25, 1.1, -0.1), V(-0.15, 1, 0), 0.42, 3);
    /* ----- phổi, khí quản, mô cơ thể ----- */
    LD.forEach(d => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(d.P, 3)); g.setAttribute('normal', new T.BufferAttribute(d.N, 3)); g.setIndex(d.idx); const m = new T.Mesh(g, new T.MeshPhysicalMaterial({ color: 0xf58e8a, emissive: 0x551818, transparent: true, opacity: 0.42, roughness: 0.45, clearcoat: 0.3, depthWrite: false })); m.renderOrder = 6; root.add(tag(m, 'pul')); });
    const trM = new T.MeshStandardMaterial({ color: 0xcfc0ae, roughness: 0.6 }), trG = new T.Group(); root.add(tag(trG, 'pul'));
    trG.add(Lab.tube([[0, 8.8, -2.5], [0, 6.6, -2.5], [0, 5.3, -2.5]], 0.5, trM, 20), Lab.tube([[0, 5.4, -2.5], [2.4, 4.6, -2.2], [5.6, 4.0, -1.6]], 0.36, trM, 24), Lab.tube([[0, 5.4, -2.5], [-2.4, 4.6, -2.2], [-5.6, 4.0, -1.6]], 0.36, trM, 24));
    for (let i = 0; i < 7; i++) { const r = new T.Mesh(new T.TorusGeometry(0.52, 0.07, 8, 24), trM); r.rotation.x = Math.PI / 2; r.position.set(0, 8.5 - i * 0.48, -2.5); trG.add(r); }
    const tis = (c, s) => { const m = new T.Mesh(new T.SphereGeometry(1, 36, 24), new T.MeshPhysicalMaterial({ color: 0xf7b292, emissive: 0x4a2010, transparent: true, opacity: 0.32, roughness: 0.5, depthWrite: false })); m.position.set(...c); m.scale.set(...s); m.renderOrder = 6; root.add(tag(m, 'sys')); };
    tis([0, 10.2, 0], [2.9, 1.9, 1.6]); tis([0, -8.2, 0], [2.9, 1.9, 1.6]);
    /* ----- đường đi của máu ----- */
    // mỗi lưới mao mạch có NL nhánh; lung = true: tỏa theo x, z (máu chảy dọc), ngược lại tỏa theo y, z
    const NL = 7, bed = (c, r, lung) => ({ c, L: Array.from({ length: NL }, (_, k) => { const a = k * 2.4, q = Math.sqrt((k + 0.5) / NL), j = Math.sin(k * 1.9 + 0.5); return lung ? V(r[0] * q * Math.cos(a), r[1] * j, r[2] * q * Math.sin(a)) : V(r[0] * j, r[1] * q * Math.cos(a), r[2] * q * Math.sin(a)); }) });
    const BD = { up: bed([0, 11, 0], [0.25, 0.85, 0.95]), low: bed([0, -9, 0], [0.25, 0.85, 0.95]), lL: bed([8.3, 2.6, -0.8], [0.95, 0.4, 0.85], true), lR: bed([-8.3, 2.6, -0.8], [0.95, 0.4, 0.85], true) };
    const RT = [
      { pts: [BD.up.c, [-1.2, 10.6, 0], [-1.7, 9.3, 0], [-2, 7.6, -0.1], [-2, 5.3, -0.1], [-2, 2.6, 0], ...RHP, [2.0, 3.5, 0.2], [3.3, 3.3, -0.4], [5.3, 3.6, -0.7], [7.2, 3.6, -0.8], BD.lL.c], pre: 6, col: 0, from: BD.up, to: BD.lL, next: 2, port: 15, rin: 0.5, rout: 0.4 },
      { pts: [BD.low.c, [-1.2, -8.6, 0], [-1.7, -7.4, -0.3], [-1.9, -5.4, -0.6], [-1.9, -3.1, -0.6], [-1.9, 0.4, -0.3], ...RHP, [0.9, 3.2, -0.9], [-0.6, 3.1, -1.3], [-2.9, 3.1, -1.2], [-5.3, 3.6, -1.0], [-7.2, 3.6, -0.9], BD.lR.c], pre: 6, col: 0, from: BD.low, to: BD.lR, next: 3, port: 16, rin: 0.52, rout: 0.4 },
      { pts: [BD.lL.c, [7.4, 1.5, -0.9], [5.6, 1.8, -1.0], [3.5, 2.4, -0.9], [2.3, 2.0, -0.7], ...LHP, [1.2, 4.8, -0.8], [1.9, 4.2, -1.3], [2.0, 2.5, -1.6], [1.9, -1.3, -1.7], [1.9, -5.2, -1.2], [1.6, -7.4, -0.4], [1.2, -8.6, 0], BD.low.c], pre: 5, col: 1, from: BD.lL, to: BD.low, next: 1, port: 16, rin: 0.3, rout: 0.58 },
      { pts: [BD.lR.c, [-7.4, 1.5, -0.9], [-5.6, 1.6, -1.4], [-3.0, 1.0, -1.7], [0.7, 1.2, -1.6], ...LHP, [0, 5.9, -0.2], [0.3, 7.6, 0], [1.6, 9.3, 0], [1.2, 10.6, 0], BD.up.c], pre: 5, col: 1, from: BD.lR, to: BD.up, next: 0, port: 13, rin: 0.3, rout: 0.3 },
    ];
    RT.forEach(r => { r.c = new T.CatmullRomCurve3(r.pts.map(p => V(...p)), false, 'catmullrom', 0.4); const n = r.n = r.pts.length - 1; r.uB = 2 / n; r.uA = (n - 2) / n; r.uH0 = r.pre / n; r.uH1 = (r.pre + 7) / n; r.uAV = (r.pre + 1) / n; r.uSL = (r.pre + 5) / n; });
    const lanePos = (r, u, k, out, o) => {
      r.c.getPoint(u, out); let w = 0;
      if (u < r.uB) { w = 1 - smooth(seg(u, r.uB * 0.4, r.uB)); out.addScaledVector(r.from.L[k], w); } else if (u > r.uA) { w = smooth(seg(u, r.uA, r.uA + (1 - r.uA) * 0.6)); out.addScaledVector(r.to.L[k], w); }
      if (o) out.addScaledVector(o, (u > r.uH0 && u < r.uH1 ? 1 : 0.45) * (1 - w)); return out;
    };
    const oxy = (r, u) => r.col === 0 ? (u < r.uB ? 0.5 * (1 - smooth(seg(u, 0, r.uB))) : u > r.uA ? 0.5 * smooth(seg(u, r.uA, 1)) : 0) : (u < r.uB ? 0.5 + 0.5 * smooth(seg(u, 0, r.uB)) : u > r.uA ? 1 - 0.5 * smooth(seg(u, r.uA, 1)) : 1);
    const RED = new T.Color(0xe8261f), BLU = new T.Color(0x2c50d6), tmat = col => new T.MeshPhysicalMaterial({ color: col, transparent: true, opacity: 0.36, roughness: 0.3, clearcoat: 0.4, depthWrite: false, side: T.DoubleSide });
    const trunk = (r, i0, i1, rad, t) => { const pts = []; for (let i = 0; i <= 24; i++) pts.push(r.c.getPoint(lerp(i0, i1, i / 24) / r.n)); const m = Lab.tube(pts, rad, tmat(r.col ? 0xd8322c : 0x3558c8), 48); m.castShadow = false; m.renderOrder = 5; root.add(tag(m, t)); };
    RT.forEach(r => { trunk(r, 2, r.pre - 2, r.rin, r.col ? 'pul' : 'sys'); trunk(r, r.port, r.n - 2, r.rout, r.col ? 'sys' : 'pul'); });
    const capMat = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.4 });
    [[RT[3], RT[0], 'sys'], [RT[0], RT[2], 'pul'], [RT[2], RT[1], 'sys'], [RT[1], RT[3], 'pul']].forEach(([E, S, t]) => {
      for (let k = 0; k < NL; k++) {
        const pts = []; for (let i = 0; i <= 12; i++) pts.push(lanePos(E, lerp(E.uA, 1, i / 12), k, V())); for (let i = 1; i <= 12; i++) pts.push(lanePos(S, lerp(0, S.uB, i / 12), k, V()));
        const g = new T.TubeGeometry(new T.CatmullRomCurve3(pts), 56, 0.065, 6), uv = g.attributes.uv, col = new Float32Array(uv.count * 3), c = new T.Color();
        for (let i = 0; i < uv.count; i++) { const x = smooth(seg(uv.getX(i), 0.25, 0.75)); c.copy(BLU).lerp(RED, E.col === 0 ? x : 1 - x); col[i * 3] = c.r * 0.8; col[i * 3 + 1] = c.g * 0.8; col[i * 3 + 2] = c.b * 0.8; }
        g.setAttribute('color', new T.BufferAttribute(col, 3)); root.add(tag(new T.Mesh(g, capMat), t));
      }
    });
    const NPR = 75, NBL = NPR * 4, bm = new T.InstancedMesh(new T.SphereGeometry(0.11, 10, 8), new T.MeshStandardMaterial({ roughness: 0.3 }), NBL), blood = []; bm.frustumCulled = false; root.add(bm);
    const rs = seeded(3);
    RT.forEach(r => { for (let i = 0; i < NPR; i++) blood.push({ rt: r, u: rs(), k: Math.floor(rs() * NL), o: V(rs() * 2 - 1, rs() * 2 - 1, rs() * 2 - 1).multiplyScalar(0.2) }); });
    /* ----- nhãn ----- */
    const L = (t, p, c, tg) => { const l = ctx.label(t, V(...p), c); if (tg) tagged.push([l, tg]); return l; };
    L('Phổi phải', [-7.6, 7.4, -0.6], '', 'pul'); L('Phổi trái', [7.6, 7.2, -0.6], '', 'pul'); L('Mao mạch phổi', [8.4, -1.4, 0.4], '', 'pul');
    L('Mao mạch phần trên cơ thể', [0, 12.4, 0], '', 'sys'); L('Mao mạch phần dưới cơ thể', [0, -10.6, 0], '', 'sys');
    L('Động mạch chủ', [3.1, -4.6, -1.2], 'red', 'sys'); L('Tĩnh mạch chủ trên', [-3.4, 8.0, 0], 'blue', 'sys'); L('Tĩnh mạch chủ dưới', [-3.4, -5.6, -0.5], 'blue', 'sys');
    L('Động mạch phổi', [4.5, 4.5, -0.6], 'blue', 'pul'); L('Tĩnh mạch phổi', [4.9, 0.9, -1], 'red', 'pul');
    const inL = [L('Tâm nhĩ phải', [-2.4, 2.2, 0.6], 'blue'), L('Tâm thất phải', [-1.7, -1.5, 0.8], 'blue'), L('Tâm nhĩ trái', [2.2, 2.7, 0.3], 'red'), L('Tâm thất trái', [1.6, -2.4, 0.5], 'red')];
    ctx.view([0, 1.2, 42], [0, 1.2, 0], { bench: false, min: 8, max: 120 });
    /* ----- bảng ----- */
    ui.title(P, 'Hai vòng tuần hoàn', SUB);
    ui.p(P, 'Hệ tuần hoàn gồm <b>tim</b> và <b>hệ mạch</b> (động mạch, tĩnh mạch, mao mạch). Tim co bóp đẩy máu đi theo hai vòng khép kín.');
    ui.select(P, 'Hiển thị', [['all', 'Cả hai vòng tuần hoàn'], ['pul', 'Vòng tuần hoàn phổi (vòng nhỏ)'], ['sys', 'Vòng tuần hoàn cơ thể (vòng lớn)']], mode, v => { mode = v; e1.style.opacity = v === 'sys' ? 0.4 : 1; e2.style.opacity = v === 'pul' ? 0.4 : 1; });
    const e1 = ui.eq(P, '<b>Vòng tuần hoàn phổi</b>: tâm thất phải → động mạch phổi → mao mạch phổi (nhận O₂, thải CO₂) → tĩnh mạch phổi → tâm nhĩ trái');
    const e2 = ui.eq(P, '<b>Vòng tuần hoàn cơ thể</b>: tâm thất trái → động mạch chủ → mao mạch các cơ quan (nhường O₂ và chất dinh dưỡng, nhận CO₂ và chất thải) → tĩnh mạch chủ → tâm nhĩ phải', true);
    ui.h3(P, 'Quan sát');
    ui.toggle(P, 'Cắt tim để thấy 4 ngăn và các van', cut, v => cut = v);
    ui.slider(P, 'Tốc độ (so với thực tế)', 0, 1, 0.05, speed, v => speed = v, v => v === 0 ? 'dừng' : v.toFixed(2) + '×');
    ui.h3(P, 'Chu kì tim (0,8 giây)');
    const kv = ui.kv(P, [['Pha hiện tại', 'p'], ['Van nhĩ – thất', 'av'], ['Van động mạch', 'sl']]);
    ui.eq(P, '<b>Tâm nhĩ co</b> 0,1 s → <b>tâm thất co</b> 0,3 s → <b>dãn chung</b> 0,4 s');
    P.append(Lab.h('div', { class: 'legend', html: '<span><i style="background:#e8261f"></i>Máu giàu O₂ (đỏ tươi)</span><span><i style="background:#2c50d6"></i>Máu nghèo O₂ (đỏ thẫm, vẽ xanh theo quy ước)</span>' }));
    ui.note(P, 'Cơ thể được vẽ theo tư thế <b>nhìn từ phía trước</b> nên nửa phải của tim và phổi phải nằm ở <b>bên trái màn hình</b>. Ở mao mạch máu chảy chậm nhất, tạo điều kiện cho trao đổi chất. Riêng <b>động mạch phổi</b> mang máu nghèo O₂ và <b>tĩnh mạch phổi</b> mang máu giàu O₂.');
    const c = new T.Color();
    return {
      update(dt, time) {
        ph = (ph + dt * speed / 0.8) % 1;
        const ca = Math.sin(Math.PI * seg(ph, 0, 0.125)) * (ph < 0.125 ? 1 : 0), cv = smooth(seg(ph, 0.125, 0.22)) * (1 - smooth(seg(ph, 0.4, 0.56)));
        beat(gO, H.outer, cv, ca, 0.17, 0.12); beat(gC, H.cav, cv, ca, 0.3, 0.2); cor.forEach(k => beat(k.geo, k.d, cv, ca, 0.17, 0.12));
        const avOpen = 1 - smooth(seg(cv, 0.05, 0.3)), slOpen = smooth(seg(cv, 0.35, 0.7)) * (ph < 0.5 ? 1 : smooth(seg(cv, 0.5, 0.8)));
        vTri.set(avOpen); vMit.set(avOpen); vPul.set(slOpen); vAo.set(slOpen);
        plane.constant = cut ? cutZ : 50; capM.visible = cut; capM.position.z = cutZ; sts.forEach(s => s.visible = cut);
        inL.forEach(l => l.on = cut);
        tagged.forEach(([o, t]) => { const v = mode === 'all' || mode === t; if (o.el) o.on = v; else o.visible = v; });
        for (let i = 0; i < NBL; i++) {
          const b = blood[i]; let r = b.rt, f;
          if (b.u < r.uB || b.u > r.uA) f = 0.28; else if (b.u < r.uAV) f = 0.5; else if (b.u < r.uSL) f = 0.12 + 1.7 * cv; else f = 0.5 + 0.9 * cv;
          r.c.getPoint(b.u, p0); r.c.getPoint(Math.min(1, b.u + 0.002), p1); const dl = Math.max(4, p0.distanceTo(p1) / 0.002);
          let nu = b.u + dt * speed * 13 * f / dl;
          if (b.u < r.uAV && nu >= r.uAV && avOpen < 0.4) nu = r.uAV - 0.001;
          if (b.u < r.uSL && nu >= r.uSL && slOpen < 0.3) nu = r.uSL - 0.001;
          if (nu >= 1) { r = b.rt = RT[r.next]; nu = 0; }
          b.u = nu; lanePos(r, nu, b.k, p0, b.o);
          const pul = r.col === 0 ? nu >= r.uAV : nu < r.uAV, vis = mode === 'all' || (mode === 'pul') === pul;
          bm.setMatrixAt(i, m4.makeScale(vis ? 1 : 0, vis ? 1 : 0, vis ? 1 : 0).setPosition(p0)); bm.setColorAt(i, c.copy(BLU).lerp(RED, oxy(r, nu)));
        }
        bm.instanceMatrix.needsUpdate = true; bm.instanceColor.needsUpdate = true;
        kv.p.textContent = ph < 0.125 ? 'Tâm nhĩ co' : ph < 0.5 ? 'Tâm thất co' : 'Dãn chung';
        kv.av.textContent = avOpen > 0.5 ? 'Mở – máu xuống tâm thất' : 'Đóng'; kv.sl.textContent = slOpen > 0.5 ? 'Mở – máu vào động mạch' : 'Đóng';
      },
    };
  },
});
})();
