/* Thư viện nội tạng dùng chung cho các mô phỏng Sinh học.
   Lab.organs.mesh('gan')  → Mesh đặt đúng vị trí trong cơ thể (hệ toạ độ của mô phỏng "Các hệ cơ quan":
                             cơ thể cao ~17 đơn vị, +x là bên TRÁI cơ thể, +z là phía trước).
   Lab.organs.get('gan')   → BufferGeometry (đã canh tâm; tâm trong cơ thể ở geo.userData.c, màu chủ đạo ở geo.userData.glow).
   Tên: tim, phoiP, phoiT, khiquan, gan, tuimat, daday, tuy, ruotnon, ruotgia, thanP, thanT, bongdai, nao, cothe (dáng người);
   bộ xương: so, cotsong, longnguc, xuonguc, daivai, xuongchau, xuongtay, xuongchan; hệ cơ: cotay, cochan, cothan; mạch máu: dongmach, tinhmach; thần kinh: tuysong, daytk; bộ phận nhỏ: mui, mieng, thucquan, nieuquan, tuyenyen, tuyengiap, thuongthan; da: cothe + dau + bantay + banchan (luôn vẽ cùng nhau), mat (mắt);
   hệ sinh dục: buongtrung, ongdantrung, tucung, amdao (nữ); tinhhoan, ongdantinh, tuitinh, tuyentienliet, duongvat (nam).
   Hình được dựng từ trường khoảng cách (khối mềm) hoặc ống có bán kính thay đổi, tô màu theo đỉnh; dựng một lần rồi nhớ lại. */
(function () {
'use strict';
const T = THREE, { clamp, lerp } = Lab.u, PI2 = Math.PI * 2;
const smin = (a, b, k) => { const df = a - b, ad = df < 0 ? -df : df, m = df < 0 ? a : b; if (ad >= k) return m; const hh = (k - ad) / k; return m - hh * hh * k * 0.25; };
const smax = (a, b, k) => -smin(-a, -b, k);
const ell = (c, r) => {
  const cx = c[0], cy = c[1], cz = c[2], ix = 1 / r[0], iy = 1 / r[1], iz = 1 / r[2], mn = -Math.min(r[0], r[1], r[2]);
  const f = (x, y, z) => { const px = (x - cx) * ix, py = (y - cy) * iy, pz = (z - cz) * iz, k0 = Math.sqrt(px * px + py * py + pz * pz), qx = px * ix, qy = py * iy, qz = pz * iz, k1 = Math.sqrt(qx * qx + qy * qy + qz * qz); return k1 < 1e-9 ? mn : k0 * (k0 - 1) / k1; };
  f.c = c; f.R = Math.max(r[0], r[1], r[2]); return f;   // c, R: hình cầu bao, dùng để bỏ qua khối ở xa
};
/* đoạn ống tròn đầu, bán kính đổi dần: a, b = [x, y, z, r] */
const cone = (a, b) => { const ax = a[0], ay = a[1], az = a[2], ra = a[3], dr = b[3] - a[3], bx = b[0] - ax, by = b[1] - ay, bz = b[2] - az, ib = 1 / (bx * bx + by * by + bz * bz);
  const f = (x, y, z) => { const px = x - ax, py = y - ay, pz = z - az; let t = (px * bx + py * by + pz * bz) * ib; t = t < 0 ? 0 : t > 1 ? 1 : t; const ux = px - bx * t, uy = py - by * t, uz = pz - bz * t; return Math.sqrt(ux * ux + uy * uy + uz * uz) - (ra + dr * t); };
  f.c = [ax + bx / 2, ay + by / 2, az + bz / 2]; f.R = Math.sqrt(bx * bx + by * by + bz * bz) / 2 + Math.max(a[3], b[3]); return f; };
/* lấy đối xứng trái – phải: tính ở |x| */
const mirr = f => { const g = (x, y, z) => f(x < 0 ? -x : x, y, z); if (f.R !== undefined) { g.c = f.c; g.R = f.R; g.ax = true; } return g; };
const cap = (a, b, r) => cone([a[0], a[1], a[2], r], [b[0], b[1], b[2], r]);
const beads = pts => pts.slice(1).map((p, i) => cone(pts[i], p));
const chain = (pts, r) => pts.slice(1).map((p, i) => cap(pts[i], p, r));
const lin = hex => { const c = new T.Color(hex); return [c.r, c.g, c.b]; };
const bump = (v, w) => Math.exp(-(v / w) * (v / w));

/* surface nets: lưới mịn từ trường khoảng cách */
function nets(f, mn, mx, cs, fN, iter) {   // fN: trường dùng riêng để tính pháp tuyến (khối bị cắt lấy pháp tuyến của khối chưa cắt, để mép cắt không bị hằn)
  const nx = Math.ceil((mx[0] - mn[0]) / cs), ny = Math.ceil((mx[1] - mn[1]) / cs), nz = Math.ceil((mx[2] - mn[2]) / cs), NX = nx + 1, NY = ny + 1;
  const val = new Float32Array(NX * NY * (nz + 1));
  const B = 4, thr = cs * B * 0.866 * 1.6 + 0.06;   // khối 4×4×4 nút ở xa mặt thì không cần tính từng nút
  for (let k0 = 0; k0 <= nz; k0 += B) for (let j0 = 0; j0 <= ny; j0 += B) for (let i0 = 0; i0 <= nx; i0 += B) {
    const i1 = Math.min(i0 + B, nx + 1), j1 = Math.min(j0 + B, ny + 1), k1 = Math.min(k0 + B, nz + 1);
    const v = f(mn[0] + (i0 + i1 - 1) * 0.5 * cs, mn[1] + (j0 + j1 - 1) * 0.5 * cs, mn[2] + (k0 + k1 - 1) * 0.5 * cs), far = v > thr || v < -thr;
    for (let k = k0; k < k1; k++) for (let j = j0; j < j1; j++) for (let i = i0; i < i1; i++) val[i + NX * (j + NY * k)] = far ? v : f(mn[0] + i * cs, mn[1] + j * cs, mn[2] + k * cs);
  }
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
  const P = new Float32Array(pos), N = new Float32Array(pos.length), e = cs * 0.5;
  for (let q = 0; q < P.length; q += 3) {   // đưa đỉnh về đúng mặt + pháp tuyến từ gradient
    let x = P[q], y = P[q + 1], z = P[q + 2], gx, gy, gz, l;
    for (let it = 0; it < (iter || 1); it++) { gx = f(x + e, y, z) - f(x - e, y, z); gy = f(x, y + e, z) - f(x, y - e, z); gz = f(x, y, z + e) - f(x, y, z - e); l = Math.sqrt(gx * gx + gy * gy + gz * gz) || 1; gx /= l; gy /= l; gz /= l; const d = f(x, y, z) * (iter ? 1 : 0.85); x -= gx * d; y -= gy * d; z -= gz * d; }
    if (fN) { gx = fN(x + e, y, z) - fN(x - e, y, z); gy = fN(x, y + e, z) - fN(x, y - e, z); gz = fN(x, y, z + e) - fN(x, y, z - e); l = Math.sqrt(gx * gx + gy * gy + gz * gz) || 1; gx /= l; gy /= l; gz /= l; }
    P[q] = x; P[q + 1] = y; P[q + 2] = z; N[q] = gx; N[q + 1] = gy; N[q + 2] = gz;
  }
  for (let t = 0; t < idx.length; t += 3) {  // sửa chiều tam giác
    const a = idx[t] * 3, b = idx[t + 1] * 3, c = idx[t + 2] * 3, ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], wx = P[c] - P[a], wy = P[c + 1] - P[a + 1], wz = P[c + 2] - P[a + 2];
    if ((uy * wz - uz * wy) * N[a] + (uz * wx - ux * wz) * N[a + 1] + (ux * wy - uy * wx) * N[a + 2] < 0) { const s = idx[t + 1]; idx[t + 1] = idx[t + 2]; idx[t + 2] = s; }
  }
  return { P, N, idx };
}

/* khối mềm: def = { g: [{ col, k, s: [sdf…], post(d,x,y,z) }], k, box: [mn, mx], cs, tint(rgb,x,y,z,w), glow } */
function solid(def) {
  const G = def.g, n = G.length, gd = new Float32Array(n), w = new Float32Array(n), cols = G.map(g => Array.isArray(g.col) ? g.col : lin(g.col)), K = def.k || 0.05;
  const f = (x, y, z) => {
    let d = 1e9;
    for (let i = 0; i < n; i++) { const g = G[i], S = g.s, k = g.k || 0.1; let dg = 1e9; for (let j = 0; j < S.length; j++) { const p = S[j], R = p.R; if (R !== undefined) { const lim = dg + k + R; if (lim > 0) { const c = p.c, px = (p.ax && x < 0 ? -x : x) - c[0], py = y - c[1], pz = z - c[2]; if (px * px + py * py + pz * pz > lim * lim) continue; } } dg = smin(dg, p(x, y, z), k); } if (g.post) dg = g.post(dg, x, y, z); gd[i] = dg; d = smin(d, dg, K); }
    return d;
  };
  const m = nets(def.clip ? (x, y, z) => Math.max(f(x, y, z), def.clip.f(x, y, z)) : f, def.box[0], def.box[1], def.cs, def.clip ? f : null, def.clip ? 3 : 0), nv = m.P.length / 3, c = [0, 1, 2].map(i => (def.box[0][i] + def.box[1][i]) / 2), sharp = def.sharp || 40, rgb = [0, 0, 0]; if (def.mirror) c[0] = 0;
  if (def.clip) {
    const P = m.P, keep = [], capV = new Uint8Array(nv), ys = def.clip.ys, e = def.cs * 0.9, near = i => { for (const yc of ys) if (Math.abs(P[i * 3 + 1] - yc) < e) return yc; return null; };
    for (let t = 0; t < m.idx.length; t += 3) {
      const a = m.idx[t], b = m.idx[t + 1], q = m.idx[t + 2];
      const na = near(a); if (na !== null && near(b) === na && near(q) === na) { const ux = P[b * 3] - P[a * 3], uy = P[b * 3 + 1] - P[a * 3 + 1], uz = P[b * 3 + 2] - P[a * 3 + 2], wx = P[q * 3] - P[a * 3], wy = P[q * 3 + 1] - P[a * 3 + 1], wz = P[q * 3 + 2] - P[a * 3 + 2], nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx; if (Math.abs(ny) > 0.8 * Math.hypot(nx, ny, nz)) { capV[a] = capV[b] = capV[q] = 1; continue; } }
      keep.push(a, b, q);
    }
    m.idx = keep;
    /* đỉnh nằm trên mép cắt: đặt đúng mặt phẳng cắt và đúng mặt da, để hai lưới thô – mịn khít nhau */
    const edge = new Uint8Array(nv), h = def.cs * 0.3; for (const i of keep) if (capV[i]) edge[i] = 1;
    for (let i = 0; i < nv; i++) if (edge[i]) { const yc = near(i); let x = P[i * 3], z = P[i * 3 + 2]; for (let it = 0; it < 4; it++) { let gx = (f(x + h, yc, z) - f(x - h, yc, z)) / (2 * h), gz = (f(x, yc, z + h) - f(x, yc, z - h)) / (2 * h); const l2 = gx * gx + gz * gz || 1, d = f(x, yc, z); x -= gx * d / l2; z -= gz * d / l2; } P[i * 3] = x; P[i * 3 + 1] = yc; P[i * 3 + 2] = z; }
    const k2 = []; for (let t = 0; t < keep.length; t += 3) if (!(edge[keep[t]] && edge[keep[t + 1]] && edge[keep[t + 2]])) k2.push(keep[t], keep[t + 1], keep[t + 2]); m.idx = k2;   // bỏ các tam giác dẹt nằm trên mép
  }
  let col = new Float32Array(nv * 3);
  for (let i = 0; i < nv; i++) {
    const x = m.P[i * 3], y = m.P[i * 3 + 1], z = m.P[i * 3 + 2]; f(x, y, z);
    let mnd = 1e9, s = 0; for (let k = 0; k < n; k++) mnd = Math.min(mnd, gd[k]); rgb[0] = rgb[1] = rgb[2] = 0;
    for (let k = 0; k < n; k++) { const ww = Math.exp(-(gd[k] - mnd) * sharp); w[k] = ww; s += ww; rgb[0] += ww * cols[k][0]; rgb[1] += ww * cols[k][1]; rgb[2] += ww * cols[k][2]; }
    rgb[0] /= s; rgb[1] /= s; rgb[2] /= s; for (let k = 0; k < n; k++) w[k] /= s;
    if (def.tint) def.tint(rgb, x, y, z, w);
    col[i * 3] = rgb[0]; col[i * 3 + 1] = rgb[1]; col[i * 3 + 2] = rgb[2];
    m.P[i * 3] -= c[0]; m.P[i * 3 + 1] -= c[1]; m.P[i * 3 + 2] -= c[2];
  }
  if (def.mirror) {
    const P2 = new Float32Array(nv * 6), N2 = new Float32Array(nv * 6), C2 = new Float32Array(nv * 6); P2.set(m.P); N2.set(m.N); C2.set(col); C2.set(col, nv * 3);
    for (let i = 0; i < nv * 3; i += 3) { P2[nv * 3 + i] = -m.P[i]; P2[nv * 3 + i + 1] = m.P[i + 1]; P2[nv * 3 + i + 2] = m.P[i + 2]; N2[nv * 3 + i] = -m.N[i]; N2[nv * 3 + i + 1] = m.N[i + 1]; N2[nv * 3 + i + 2] = m.N[i + 2]; }
    const n0 = m.idx.length; for (let t = 0; t < n0; t += 3) m.idx.push(m.idx[t] + nv, m.idx[t + 2] + nv, m.idx[t + 1] + nv);
    m.P = P2; m.N = N2; col = C2;
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.BufferAttribute(m.P, 3)); g.setAttribute('normal', new T.BufferAttribute(m.N, 3)); g.setAttribute('color', new T.BufferAttribute(col, 3));
  g.setIndex(m.idx); g.computeBoundingSphere(); g.userData = { c, glow: def.glow || G[0].col };
  return g;
}

/* ống bán kính thay đổi: list = [{ pts, r | r(s, góc), col | col(s, góc), capA, capB, seg, rad }] (s: độ dài dọc ống) */
function tubes(list, glow) {
  const P = [], C = [], idx = [];
  for (const o of list) {
    const cv = new T.CatmullRomCurve3(o.pts.map(p => new T.Vector3(p[0], p[1], p[2])), false, 'catmullrom', 0.5);
    const L = cv.getLength(), N = o.seg || Math.ceil(L / 0.03), M = o.rad || 12, fr = cv.computeFrenetFrames(N, false), sp = cv.getSpacedPoints(N), off = P.length / 3;
    const base = typeof o.col === 'function' ? null : lin(o.col), rf = typeof o.r === 'function' ? o.r : () => o.r, r0 = rf(0, 0, 0), r1 = rf(L, 0, 1);
    for (let i = 0; i <= N; i++) {
      const s = L * i / N, p = sp[i], nn = fr.normals[i], bb = fr.binormals[i]; let e = 1;
      if (o.capA && s < r0) e = Math.sqrt(Math.max(0, 1 - (1 - s / r0) ** 2)); if (o.capB && L - s < r1) e = Math.sqrt(Math.max(0, 1 - (1 - (L - s) / r1) ** 2));
      for (let j = 0; j < M; j++) {
        const a = j / M * PI2, r = rf(s, a, s / L) * e, ca = Math.cos(a) * r, sa = Math.sin(a) * r, c = base || o.col(s, a, s / L);
        P.push(p.x + ca * nn.x + sa * bb.x, p.y + ca * nn.y + sa * bb.y, p.z + ca * nn.z + sa * bb.z); C.push(c[0], c[1], c[2]);
      }
    }
    for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const a = off + i * M + j, b = off + i * M + (j + 1) % M, c = a + M, d = b + M; idx.push(a, b, c, b, d, c); }
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(P), 3)); g.setAttribute('color', new T.BufferAttribute(new Float32Array(C), 3)); g.setIndex(idx);
  g.computeBoundingBox(); const ctr = g.boundingBox.getCenter(new T.Vector3()); g.translate(-ctr.x, -ctr.y, -ctr.z); g.computeVertexNormals(); g.computeBoundingSphere();
  g.userData = { c: [ctr.x, ctr.y, ctr.z], glow };
  return g;
}
const mixc = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
const mott = (c, x, y, z, f, a) => { const m = 1 - a + a * Math.sin(x * f + y * f * 0.73) * Math.sin(z * f * 0.91 + y * f * 0.37); c[0] *= m; c[1] *= m; c[2] *= m; };

/* ================= định nghĩa từng cơ quan ================= */
const DEF = {};

/* ---- tim: 4 buồng + động mạch chủ, động mạch phổi, tĩnh mạch chủ, tĩnh mạch phổi ---- */
DEF.tim = () => {
  const s = 0.2, o = [0.18, 12.2, 0.45], X = f => { const g = (x, y, z) => s * f((x - o[0]) / s, (y - o[1]) / s, (z - o[2]) / s); if (f.R !== undefined) { g.c = [o[0] + s * f.c[0], o[1] + s * f.c[1], o[2] + s * f.c[2]]; g.R = s * f.R; } return g; };
  const AO = [[0.2, 1.2, -0.1], [-0.1, 3.6, 0], [0.3, 4.5, -0.3], [1.2, 4.8, -0.8], [1.9, 4.2, -1.3], [2.0, 2.5, -1.6], [1.9, -1.5, -1.7]];
  const AOB = [[[0.3, 4.5, -0.3], [0, 6.0, -0.2]], [[0.9, 4.8, -0.6], [0.9, 6.1, -0.5]], [[1.5, 4.6, -1.0], [1.8, 6.0, -0.9]]];
  const PT = [[-0.5, 0.9, 1.15], [0.3, 2.6, 1.1], [0.6, 3.3, 0.4]], PAL = [[0.6, 3.3, 0.4], [2.0, 3.5, 0.2], [3.4, 3.3, -0.4]], PAR = [[0.6, 3.3, 0.4], [0.9, 3.2, -0.9], [-0.6, 3.1, -1.3], [-3.0, 3.1, -1.2]];
  const PV = [[[2.3, 2.0, -0.7], [3.6, 2.4, -0.9]], [[2.3, 1.4, -0.8], [3.6, 1.0, -1.0]], [[0.7, 2.0, -1.6], [-3.1, 2.1, -1.7]], [[0.7, 1.2, -1.6], [-3.1, 1.0, -1.7]]];
  const G = (col, list) => ({ col, k: 0.09, s: list.map(X) });
  return solid({
    k: 0.045, cs: 0.036, sharp: 35, glow: 0xc21f2e, box: [[o[0] - 4.0 * s, o[1] - 4.2 * s, o[2] - 2.7 * s], [o[0] + 4.3 * s, o[1] + 6.6 * s, o[2] + 2.4 * s]],
    g: [
      G([0.36, 0.05, 0.04], [ell([0.6, -0.6, 0], [2.3, 2.3, 1.9]), ell([1.3, -2.3, 0.1], [1.3, 1.5, 1.2]), ell([-1.1, -0.7, 0.5], [1.7, 2.1, 1.5])]),                 // tâm thất
      G([0.42, 0.085, 0.075], [ell([-1.9, 1.5, 0], [1.3, 1.3, 1.2]), ell([1.5, 1.7, -0.5], [1.4, 1.1, 1.2]), ell([-1.5, 1.6, 1.0], [0.8, 0.6, 0.6]), ell([1.9, 1.3, 0.8], [0.7, 0.5, 0.5])],), // tâm nhĩ
      G([0.52, 0.02, 0.02], [...chain(AO, 0.62), ...AOB.map(b => cap(b[0], b[1], 0.28))]),                                                                      // động mạch chủ
      G([0.03, 0.1, 0.42], [...chain(PT, 0.58), ...chain(PAL, 0.42), ...chain(PAR, 0.42)]),                                                                     // động mạch phổi
      G([0.02, 0.065, 0.32], [cap([-2.0, 2.2, 0], [-2.0, 5.6, -0.1], 0.52), cap([-1.9, 0.6, -0.4], [-1.9, -3.4, -0.6], 0.55)]),                                 // tĩnh mạch chủ
      G([0.52, 0.045, 0.04], PV.map(b => cap(b[0], b[1], 0.3))),                                                                                                // tĩnh mạch phổi
    ],
    tint(c, bx, by, bz, w) {   // lớp mỡ vành tim + vân cơ
      const x = (bx - o[0]) / s, y = (by - o[1]) / s, z = (bz - o[2]) / s, mus = w[0] + w[1];
      const fat = mus * 0.6 * Math.exp(-Math.pow(y - (0.95 - 0.1 * x), 2) / 0.07) * (0.6 + 0.4 * Math.sin(x * 5 + z * 7)), m = 0.92 + 0.08 * Math.sin(x * 9.1 + y * 7.3) * Math.sin(z * 8.7 + y * 3.1);
      c[0] = lerp(c[0] * m, 0.78, fat); c[1] = lerp(c[1] * m, 0.52, fat); c[2] = lerp(c[2] * m, 0.22, fat);
    },
  });
};

/* ---- phổi: phải 3 thùy, trái 2 thùy có khuyết tim; đáy lõm theo cơ hoành ---- */
const lung = m => () => {
  const hc = m > 0 ? ell([0.34, 12.02, 0.5], [0.8, 0.84, 0.8]) : ell([0.05, 12.1, 0.45], [0.6, 0.72, 0.7]), dia = ell([m * 0.7, 10.25, 0.1], [1.6, 1.3, 1.45]);
  const ob = (y, z) => (y - 12.25 + 0.95 * z) / 1.38, hz = (y, z) => y - 12.32 - 0.12 * z;
  return solid({
    cs: 0.05, glow: 0xe58fa0, box: [m > 0 ? [0.1, 10.7, -0.95] : [-2.0, 10.7, -0.95], m > 0 ? [2.0, 13.85, 0.95] : [-0.1, 13.85, 0.95]],
    g: [{ col: 0xdd8795, k: 0.3, s: [ell([m * 1.08, 11.9, 0], [0.74, 1.12, 0.74]), ell([m * 0.92, 12.95, -0.05], [0.46, 0.7, 0.5])],
      post(d, x, y, z) {
        d = smax(d, -hc(x, y, z), 0.12); d = smax(d, -dia(x, y, z), 0.08); d = smax(d, 0.24 - m * x, 0.12);
        const o = ob(y, z); d += 0.055 * bump(o, 0.035); if (m < 0 && o > 0) d += 0.05 * bump(hz(y, z), 0.035) * clamp(o / 0.08);
        return d;
      } }],
    tint(c, x, y, z) {
      mott(c, x, y, z, 21, 0.07); const o = ob(y, z), gr = Math.max(bump(o, 0.045), m < 0 && o > 0 ? bump(hz(y, z), 0.045) : 0), k = 1 - 0.38 * gr;
      const sp = 0.5 + 0.5 * Math.sin(x * 47 + z * 31) * Math.sin(y * 43 + z * 17); c[0] *= k * (0.96 + 0.04 * sp); c[1] *= k * (0.92 + 0.08 * sp); c[2] *= k * (0.92 + 0.08 * sp);
    },
  });
};
DEF.phoiP = lung(-1); DEF.phoiT = lung(1);

/* ---- khí quản + 2 phế quản gốc, có vòng sụn ---- */
DEF.khiquan = () => {
  const CA = lin(0xece6d8), ME = lin(0xd9968f), ring = s => Math.pow(Math.max(0, Math.sin(s / 0.115 * PI2)), 0.5);
  const mk = (pts, R, lar) => ({ pts, rad: 14, seg: Math.ceil(pts.length * 40), capA: !!lar, r: (s, a, u) => R * (0.93 + 0.1 * ring(s)) * (1 + (lar ? 0.38 * bump(u - 0.1, 0.07) * (1 + 0.35 * Math.cos(a)) : 0)), col: (s, a, u) => lar && u < 0.19 ? CA : mixc(ME, CA, ring(s)) });
  return tubes([mk([[0, 14.98, 0.4], [0, 14.6, 0.31], [0, 13.95, 0.23], [0, 13.38, 0.2]], 0.165, true),
    mk([[0, 13.46, 0.2], [-0.3, 13.14, 0.18], [-0.72, 12.8, 0.12]], 0.11), mk([[0, 13.46, 0.2], [0.3, 13.12, 0.18], [0.72, 12.74, 0.12]], 0.1)], 0xd9c3b4);
};

/* ---- gan: thùy phải lớn, thùy trái thon, bờ dưới sắc, rãnh dây chằng liềm ---- */
DEF.gan = () => {
  const fal = (x, y) => x + 0.2 + 0.12 * (y - 11);
  return solid({
    cs: 0.04, glow: 0x8f3f35, box: [[-1.95, 10.0, -0.55], [0.9, 11.75, 1.1]],
    g: [{ col: 0x8a3a2e, k: 0.28, s: [ell([-1.0, 10.86, 0.28], [0.82, 0.74, 0.68]), ell([-0.2, 11.08, 0.4], [0.7, 0.42, 0.5]), ell([0.3, 11.18, 0.45], [0.42, 0.22, 0.32])],
      post(d, x, y, z) {
        const yl = 10.3 + 0.47 * (x + 1.3) + 0.5 * (0.5 - z); d = smax(d, (yl - y) * 0.85, 0.1);
        if (z > 0.15) d += 0.035 * bump(fal(x, y), 0.03) * clamp((z - 0.15) / 0.2);
        return d;
      } }],
    tint(c, x, y, z) { mott(c, x, y, z, 16, 0.06); const l = z > 0.2 ? bump(fal(x, y), 0.028) * 0.55 : 0; c[0] = lerp(c[0], 0.75, l); c[1] = lerp(c[1], 0.6, l); c[2] = lerp(c[2], 0.5, l); },
  });
};
DEF.tuimat = () => solid({ cs: 0.022, glow: 0x5d8f45, box: [[-0.85, 10.15, 0.25], [-0.35, 10.8, 0.85]], g: [{ col: 0x55893f, k: 0.08, s: beads([[-0.63, 10.36, 0.6, 0.125], [-0.56, 10.5, 0.52, 0.1], [-0.5, 10.62, 0.45, 0.055]]) }], tint(c, x, y, z) { mott(c, x, y, z, 30, 0.06); } });

/* ---- dạ dày hình chữ J: tâm vị, đáy vị, thân vị, hang – môn vị ---- */
DEF.daday = () => solid({
  cs: 0.035, glow: 0xe7a07c, box: [[-0.45, 9.85, -0.4], [1.55, 11.85, 0.95]],
  g: [{ col: 0xd58273, k: 0.14, s: [ell([0.86, 11.26, 0.2], [0.36, 0.3, 0.32]),
    ...beads([[0.32, 11.56, 0.06, 0.11], [0.42, 11.32, 0.14, 0.15], [0.66, 11.1, 0.2, 0.3], [0.94, 10.82, 0.28, 0.4], [0.9, 10.5, 0.34, 0.35], [0.58, 10.3, 0.38, 0.26], [0.22, 10.31, 0.38, 0.19], [-0.04, 10.4, 0.35, 0.14], [-0.2, 10.45, 0.31, 0.11]])] }],
  tint(c, x, y, z) {   // vân dọc theo bờ cong + đáy vị nhạt hơn
    mott(c, x, y, z, 14, 0.05); const st = 0.5 + 0.5 * Math.sin((Math.atan2(y - 10.95, x - 0.35) * 26) + z * 6), k = 0.95 + 0.05 * st, f = clamp((y - 11.1) / 0.5) * 0.12;
    c[0] = lerp(c[0] * k, 0.9, f); c[1] = lerp(c[1] * k, 0.62, f); c[2] = lerp(c[2] * k, 0.56, f);
  },
});

/* ---- tuyến tụy: đầu – thân – đuôi, bề mặt chia múi ---- */
DEF.tuy = () => {
  const lob = (x, y, z) => Math.sin(x * 42 + y * 9) * Math.sin(y * 38 + z * 17) * Math.sin(z * 33 + x * 11);
  return solid({
    cs: 0.022, glow: 0xe2cf6a, box: [[-0.65, 9.8, -0.25], [1.05, 10.62, 0.38]],
    g: [{ col: 0xe3c877, k: 0.12, s: beads([[-0.34, 10.1, 0.08, 0.2], [-0.3, 9.98, 0.08, 0.13], [-0.08, 10.2, 0.1, 0.125], [0.35, 10.29, 0.05, 0.125], [0.7, 10.38, 0.02, 0.1], [0.9, 10.44, 0, 0.065]]), post: (d, x, y, z) => d + 0.014 * lob(x, y, z) }],
    tint(c, x, y, z) { const k = 0.9 + 0.12 * lob(x, y, z); c[0] *= k; c[1] *= k; c[2] *= k; },
  });
};

/* ---- ruột non: tá tràng ôm đầu tụy rồi các quai ruột xếp chồng ---- */
DEF.ruotnon = () => {
  const R = i => { const v = Math.sin(i * 12.9898) * 43758.5453; return v - Math.floor(v) - 0.5; };
  const p = [[-0.2, 10.45, 0.31], [-0.5, 10.42, 0.22], [-0.68, 10.12, 0.14], [-0.52, 9.84, 0.12], [-0.1, 9.8, 0.14], [0.35, 9.8, 0.18], [0.66, 9.68, 0.3]]; let q = 0;
  const pt = (x, y, z) => p.push([x + R(q++) * 0.06, y + R(q++) * 0.05, z + R(q++) * 0.05]);
  for (let j = 0; j < 7; j++) { const x = 0.78 - j * 0.26, z = 0.46 + (j % 2) * 0.1, a = [x, 9.47, z], b = [x, j === 6 ? 9.0 : 9.18, z + 0.03]; if (j % 2) { pt(...b); pt(...a); } else { pt(...a); pt(...b); } }
  for (let j = 0; j < 7; j++) { const x = -0.78 + j * 0.26, z = 0.5 + ((j + 1) % 2) * 0.09, a = [x, 9.12, z], b = [x, 8.84, z + 0.03]; if (j === 0) pt(...b); else if (j % 2) { pt(...b); pt(...a); } else { pt(...a); pt(...b); } }
  p.push([0.52, 8.67, 0.57], [0, 8.66, 0.6], [-0.5, 8.69, 0.55], [-0.84, 8.78, 0.43], [-1.02, 8.9, 0.34]);
  const A = lin(0xeaa797), B = lin(0xd68a80);
  return tubes([{ pts: p, rad: 10, seg: 900, r: s => 0.108 * (1 + 0.05 * Math.sin(s * 23)), col: (s, a) => mixc(A, B, 0.5 + 0.5 * Math.sin(s * 2.7) * Math.cos(a * 2 + s * 5)) }], 0xf0b59a);
};

/* ---- ruột già: manh tràng + ruột thừa, đại tràng lên – ngang – xuống – sigma, trực tràng; có các bướu phình và dải cơ dọc ---- */
DEF.ruotgia = () => {
  const A = lin(0xc98775), B = lin(0xe3b6a4), D = lin(0x9c5f52);
  const pts = [[-1.13, 8.6, 0.3], [-1.16, 8.9, 0.32], [-1.21, 9.45, 0.34], [-1.12, 9.9, 0.4], [-0.6, 9.94, 0.5], [0, 9.84, 0.55], [0.6, 9.94, 0.5], [1.17, 9.98, 0.38], [1.25, 9.55, 0.32], [1.21, 9.05, 0.3], [1.08, 8.66, 0.27], [0.8, 8.45, 0.18], [0.5, 8.6, -0.05], [0.2, 8.45, -0.25], [0.03, 8.1, -0.32], [0, 7.78, -0.3]];
  const R0 = s => s < 4.6 ? lerp(0.25, 0.215, clamp(s / 3)) : lerp(0.215, 0.165, clamp((s - 4.6) / 1.5)), hau = s => Math.pow(Math.abs(Math.sin(s / 0.31 * Math.PI)), 0.6), band = a => Math.max(bump(Math.sin((a - 0.4) * 1.5), 0.16), 0);
  return tubes([
    { pts, rad: 18, seg: 420, capA: true, r: (s, a) => R0(s) * (0.8 + 0.2 * hau(s)) * (1 - 0.07 * band(a)), col: (s, a) => mixc(mixc(D, A, clamp(hau(s) * 1.6)), B, band(a) * 0.8) },
    { pts: [[-1.1, 8.68, 0.3], [-0.98, 8.52, 0.33], [-0.94, 8.36, 0.31], [-0.97, 8.24, 0.3]], rad: 8, seg: 40, r: 0.045, capB: true, col: 0xd9a090 },
  ], 0xc98572);
};

/* ---- thận hình hạt đậu, rốn thận có bể thận, động mạch và tĩnh mạch thận ---- */
const kidney = s => () => {
  const hil = ell([s * 0.6, 10.45, -0.42], [0.2, 0.2, 0.3]);
  return solid({
    cs: 0.028, glow: 0xa0483f, sharp: 60, box: [s > 0 ? [0.1, 9.8, -0.8] : [-1.42, 9.8, -0.8], s > 0 ? [1.42, 11.1, 0.08] : [-0.1, 11.1, 0.08]],
    g: [{ col: 0x8c3a36, k: 0.2, s: [ell([s * 0.91, 10.62, -0.45], [0.27, 0.33, 0.22]), ell([s * 1.0, 10.29, -0.45], [0.27, 0.35, 0.22])], post: (d, x, y, z) => smax(d, -hil(x, y, z), 0.09) },
      { col: 0xe8d7a8, k: 0.05, s: [cone([s * 0.84, 10.46, -0.45, 0.11], [s * 0.7, 10.3, -0.42, 0.055])] },
      { col: 0xc9303a, k: 0.05, s: [cap([s * 0.84, 10.54, -0.47], [s * 0.24, 10.62, -0.1], 0.04)] },
      { col: 0x3f5fc0, k: 0.05, s: [cap([s * 0.84, 10.43, -0.4], [s * 0.22, 10.47, -0.06], 0.045)] }],
    tint(c, x, y, z, w) { if (w[0] > 0.5) mott(c, x, y, z, 26, 0.05); },
  });
};
DEF.thanP = kidney(-1); DEF.thanT = kidney(1);

/* ---- bóng đái ---- */
DEF.bongdai = () => solid({
  cs: 0.03, glow: 0xe6c75a, box: [[-0.55, 7.8, -0.2], [0.55, 8.95, 0.75]],
  g: [{ col: 0xe7c68e, k: 0.2, s: [ell([0, 8.46, 0.28], [0.4, 0.33, 0.34]), ell([0, 8.22, 0.27], [0.24, 0.2, 0.22]), cone([0, 8.1, 0.27, 0.09], [0, 7.95, 0.3, 0.05])] }],
  tint(c, x, y, z) { const st = 0.5 + 0.5 * Math.sin(Math.atan2(z - 0.28, x) * 14 + y * 5); const k = 0.94 + 0.06 * st; c[0] *= k; c[1] *= k * 0.99; c[2] *= k * 0.97; },
});

/* ---- não: hai bán cầu đại não có nếp nhăn, tiểu não, thân não ---- */
DEF.nao = () => {
  const gy = (x, y, z) => Math.sin(25 * x + 2.2 * Math.sin(17 * y + 8 * z)) * Math.sin(23 * y + 2.0 * Math.sin(19 * z + 9 * x)) + 0.6 * Math.sin(27 * z + 2.3 * Math.sin(21 * x + 6 * y));
  const fol = (x, y, z) => Math.sin(y * 70 + 3 * Math.sin(x * 7) + z * 20);
  return solid({
    k: 0.05, cs: 0.03, sharp: 50, glow: 0xe8a79b, box: [[-0.95, 15.15, -1.1], [0.95, 16.95, 1.0]],
    g: [
      { col: 0xd4958c, k: 0.2, s: [ell([-0.36, 16.2, -0.05], [0.4, 0.58, 0.86]), ell([0.36, 16.2, -0.05], [0.4, 0.58, 0.86]), ell([-0.5, 15.9, 0.12], [0.25, 0.24, 0.5]), ell([0.5, 15.9, 0.12], [0.25, 0.24, 0.5])],
        post: (d, x, y, z) => d + 0.075 * bump(x, 0.04) + 0.024 * gy(x, y, z) },
      { col: 0xcf9287, k: 0.12, s: [ell([-0.27, 15.6, -0.55], [0.3, 0.24, 0.32]), ell([0.27, 15.6, -0.55], [0.3, 0.24, 0.32])], post: (d, x, y, z) => d + 0.011 * fol(x, y, z) },
      { col: 0xead3ba, k: 0.05, s: [cone([0, 15.85, -0.2, 0.15], [0, 15.3, -0.38, 0.1])] },
    ],
    tint(c, x, y, z, w) {
      const k = 1 - w[0] * (0.72 * clamp((gy(x, y, z) + 0.1) / 1.0) + 0.5 * bump(x, 0.05)) - w[1] * 0.25 * clamp(fol(x, y, z) * 0.5 + 0.5);
      c[0] *= k; c[1] *= k * 0.98; c[2] *= k * 0.98;
    },
  });
};

/* ---- đầu và khuôn mặt: trán, cung mày, hốc mắt, sống mũi – cánh mũi, gò má, môi, cằm, góc hàm, tai ---- */
const HEAD = (() => {
  const M = mirr, eye = M(ell([0.36, 15.86, 1.1], [0.22, 0.11, 0.14])), mouth = (x, y, z) => 0.03 * bump(y - 15.155, 0.022) * clamp((0.3 - Math.abs(x)) / 0.1) * clamp((z - 0.8) / 0.1);
  const temple = M(ell([1.12, 15.75, 0.55], [0.2, 0.35, 0.4]));
  return {
    s: [cone([0, 13.9, -0.05, 0.72], [0, 15.1, 0, 0.55]), ell([0, 16.08, -0.05], [0.98, 1.1, 1.12]), ell([0, 15.75, 0.35], [0.82, 0.75, 0.72]), ell([0, 15.27, 0.3], [0.72, 0.6, 0.72]), ell([0, 14.97, 0.76], [0.3, 0.2, 0.24]),
      cone([0, 15.98, 0.98, 0.1], [0, 15.52, 1.27, 0.14]), ell([0, 15.49, 1.28], [0.16, 0.13, 0.15]), ell([0, 15.22, 1.0], [0.25, 0.065, 0.1]), ell([0, 15.09, 0.97], [0.21, 0.07, 0.1]),
      ...[ell([0.6, 15.15, 0.05], [0.22, 0.3, 0.3]), ell([0.55, 15.62, 0.62], [0.3, 0.22, 0.3]), ell([0.35, 16.02, 0.9], [0.38, 0.1, 0.15]), ell([0.15, 15.45, 1.15], [0.1, 0.085, 0.12]), ell([0.36, 15.85, 0.92], [0.15, 0.085, 0.12]),
        ell([1.0, 15.78, -0.08], [0.09, 0.3, 0.19]), ell([0.98, 15.5, 0.0], [0.07, 0.1, 0.09])].map(M)],
    post: (d, x, y, z) => smax(smax(d, -eye(x, y, z), 0.07), -temple(x, y, z), 0.12) + mouth(x, y, z),
  };
})();
DEF.dau = () => solid({ k: 0.22, cs: 0.042, clip: { f: (x, y, z) => 14.85 - y, ys: [14.85] }, glow: 0xe8b99c, box: [[-1.25, 14.6, -1.32], [1.25, 17.36, 1.5]],
  g: [{ col: 0xe8b99c, k: 0.09, s: HEAD.s, post: HEAD.post }, { col: 0xe8b99c, k: 0.45, s: [mirr(cone([0.3, 14.1, -0.1, 0.62], [1.7, 13.72, -0.05, 0.5]))] }] });

/* ---- dáng người (da): thân – tay – chân lưới thô; đầu, bàn tay, bàn chân là lưới mịn riêng, ghép khít ở cổ, cổ tay, cổ chân ---- */
const SKIN = 0xe8b99c, LIMB = (() => {
  const hand = [ell([3.13, 7.72, 0.2], [0.33, 0.42, 0.14]), ...beads([[3.28, 7.98, 0.22, 0.13], [3.44, 7.72, 0.25, 0.1], [3.63, 7.36, 0.3, 0.075]])];
  for (let j = 0; j < 4; j++) { const dx = -0.2 + j * 0.133, tip = 6.69 + (j === 0 ? 0.1 : j === 3 ? 0.04 : 0); hand.push(...beads([[3.13 + dx, 7.5, 0.2, 0.085], [3.14 + dx * 1.1, 7.12, 0.21, 0.075], [3.15 + dx * 1.2, tip, 0.23, 0.062]])); }
  const foot = [ell([1.05, 0.32, -0.22], [0.29, 0.32, 0.36]), cone([1.05, 0.9, 0, 0.31], [1.05, 0.45, 0, 0.33]), cone([1.06, 0.5, 0.1, 0.32], [1.1, 0.26, 0.72, 0.2]), ell([1.1, 0.19, 0.72], [0.37, 0.16, 0.28]),
    ell([0.81, 0.84, 0], [0.07, 0.12, 0.11]), ell([1.3, 0.78, -0.03], [0.065, 0.12, 0.11])];
  for (let j = 0; j < 5; j++) { const tx = 1.1 + (-0.16 + j * 0.08) * 1.45, r = j === 0 ? 0.105 : 0.08 - j * 0.005; foot.push(cone([tx, 0.17, 0.88, r], [tx + (j - 2) * 0.01, 0.125, 1.08 - j * 0.05 + (j === 0 ? 0.04 : 0), r * 0.85])); }
  const floor = (d, x, y) => Math.max(d, -y);
  return {
    arm: M => [{ col: SKIN, k: 0.2, s: beads([[2.12, 13.35, 0, 0.6], [2.4, 12.3, 0.06, 0.54], [2.65, 10.7, 0, 0.4], [2.76, 10.0, 0.04, 0.43], [3.05, 8.15, 0.15, 0.27]]).map(M) }, { col: SKIN, k: 0.035, s: hand.map(M) }],
    leg: M => [{ col: SKIN, k: 0.25, s: beads([[0.95, 8.3, 0, 0.9], [0.98, 6.8, 0.05, 0.76], [1.0, 4.6, 0.05, 0.52], [1.02, 3.3, -0.12, 0.57], [1.05, 0.9, 0, 0.31]]).map(M), post: floor }, { col: SKIN, k: 0.06, s: foot.map(M), post: floor }],
  };
})();
DEF.bantay = () => solid({ mirror: true, k: 0.22, cs: 0.03, clip: { f: (x, y, z) => y - 8.3, ys: [8.3] }, glow: SKIN, box: [[2.5, 6.45, -0.22], [3.9, 8.5, 0.62]], g: LIMB.arm(f => f) });
DEF.banchan = () => solid({ mirror: true, k: 0.22, cs: 0.03, clip: { f: (x, y, z) => y - 1.1, ys: [1.1] }, glow: SKIN, box: [[0.5, -0.06, -0.72], [1.66, 1.28, 1.32]], g: LIMB.leg(f => f) });
DEF.cothe = () => solid({
  k: 0.22, cs: 0.1, glow: SKIN, box: [[-3.7, 0.9, -1.75], [3.7, 15.2, 1.75]],
  clip: { f: (x, y, z) => Math.max(y - 14.85, 1.1 - y, (x > 2.55 || x < -2.55) ? 8.3 - y : -1e9), ys: [14.85, 1.1, 8.3] },
  g: [
    { col: SKIN, k: 0.45, s: [   // thân
      ell([0, 12.5, 0.02], [2.05, 1.9, 1.25]), ell([0.9, 12.85, 0.72], [0.85, 0.6, 0.45]), cone([0.3, 14.1, -0.1, 0.62], [1.7, 13.72, -0.05, 0.5]), ell([1.85, 13.4, 0], [0.62, 0.6, 0.62]),
      ell([0, 10.3, 0.1], [1.75, 1.8, 1.18]), ell([0, 9.0, 0.05], [1.95, 1.3, 1.2]), ell([0.82, 8.65, -0.55], [0.85, 0.85, 0.72])].map(mirr) },
    { col: SKIN, k: 0.09, s: HEAD.s, post: HEAD.post },
    ...LIMB.arm(mirr), ...LIMB.leg(mirr),
  ],
});
/* ---- mắt (để khuôn mặt dễ nhìn): nhãn cầu, mống mắt, con ngươi ---- */
DEF.mat = () => { const IR = lin(0x4a2f1c); return solid({ mirror: true, cs: 0.018, glow: 0xf4f1ea, box: [[0.16, 15.68, 0.76], [0.5, 16.0, 1.08]], g: [{ col: 0xf4f1ea, s: [ell([0.33, 15.84, 0.92], [0.115, 0.115, 0.115])] }],
  tint(c, x, y, z) { if (z < 0.95) return; const r = Math.sqrt((x - 0.33) * (x - 0.33) + (y - 15.84) * (y - 15.84)); if (r < 0.028) c[0] = c[1] = c[2] = 0.005; else if (r < 0.062) { c[0] = IR[0]; c[1] = IR[1]; c[2] = IR[2]; } } }); };

/* ================= bộ xương ================= */
const BONE = 0xe8dfc8, CART = 0xcfdfe2, TOOTH = 0xfaf7ee, MX = mirr, MXL = l => l.map(MX);
const boneTint = (c, x, y, z) => mott(c, x, y, z, 9, 0.05);
const zCord = y => y > 14.6 ? lerp(-0.52, -0.35, clamp((y - 14.6) / 0.8)) : y > 12 ? lerp(-0.6, -0.52, (y - 12) / 2.6) : lerp(-0.5, -0.6, clamp((y - 9.2) / 2.8));

/* ---- hộp sọ: sọ não, hốc mắt, hốc mũi, gò má, hàm trên – hàm dưới, răng ---- */
DEF.so = () => {
  const orb = MX(ell([0.33, 15.84, 0.9], [0.22, 0.19, 0.3])), nas = ell([0, 15.5, 0.98], [0.12, 0.21, 0.22]), tmp = MX(ell([1.0, 15.75, 0.45], [0.22, 0.3, 0.35]));
  return solid({
    k: 0.04, cs: 0.04, sharp: 80, glow: BONE, box: [[-1.02, 14.72, -1.22], [1.02, 17.18, 1.12]],
    g: [
      { col: BONE, k: 0.18, s: [ell([0, 16.08, -0.08], [0.88, 0.95, 1.0]), ell([0, 15.7, -0.45], [0.74, 0.55, 0.62]), ell([0, 15.64, 0.42], [0.6, 0.48, 0.5]), ...MXL([ell([0.5, 15.6, 0.62], [0.2, 0.13, 0.2]), cone([0.6, 15.6, 0.6, 0.07], [0.84, 15.62, 0.05, 0.06])])],
        post: (d, x, y, z) => smax(smax(smax(d, -orb(x, y, z), 0.05), -nas(x, y, z), 0.04), -tmp(x, y, z), 0.1) },
      { col: BONE, k: 0.06, s: MXL(beads([[0, 14.97, 0.76, 0.13], [0.36, 15.0, 0.56, 0.11], [0.62, 15.08, 0.1, 0.1], [0.66, 15.48, 0.02, 0.085], [0.69, 15.7, 0.06, 0.08]])) },
      { col: TOOTH, k: 0.03, s: [ell([0, 15.2, 0.6], [0.4, 0.085, 0.36])] },
    ],
    tint(c, x, y, z, w) { if (w[2] > 0.5) { const k = 0.8 + 0.2 * Math.pow(Math.abs(Math.sin(Math.atan2(x, z - 0.3) * 16)), 0.4); c[0] *= k; c[1] *= k; c[2] *= k; } else boneTint(c, x, y, z); },
  });
};

/* ---- cột sống: 7 đốt cổ, 12 đốt ngực, 5 đốt thắt lưng; mỗi đốt có thân, cung, mỏm gai, mỏm ngang ---- */
DEF.cotsong = () => {
  const VT = [], add = (y, r, sp) => { const zc = zCord(y), zb = zc + 0.22;
    VT.push({ y, p: [ell([0, y, zb], [r, sp * 0.37, r * 0.85]), cone([0, y, zc - 0.11, 0.06], [0, y - 0.13, zc - 0.4, 0.035]), cap([r * 0.8, y, zb - r * 0.4], [0.1, y, zc - 0.13], 0.045), cap([r * 0.8, y, zc + 0.02], [r + 0.22, y, zc - 0.06], 0.042)] }); };
  for (let i = 0; i < 7; i++) add(14.95 - 0.19 * i, 0.125 + 0.004 * i, 0.19);
  for (let j = 0; j < 12; j++) add(13.58 - 0.26 * j, 0.15 + 0.003 * j, 0.26);
  for (let m = 0; m < 5; m++) add(10.42 - 0.32 * m, 0.2, 0.32);
  const f = (x0, y, z) => {
    const x = Math.abs(x0); let n = 0, best = 1e9; for (let i = 0; i < VT.length; i++) { const dy = Math.abs(VT[i].y - y); if (dy < best) { best = dy; n = i; } }
    let d = 1e9; for (let i = Math.max(0, n - 1); i <= Math.min(VT.length - 1, n + 1); i++) { const P = VT[i].p; for (let j = 0; j < 4; j++) d = smin(d, P[j](x, y, z), 0.035); }
    return d;
  };
  return solid({ cs: 0.034, glow: BONE, box: [[-0.6, 8.85, -1.1], [0.6, 15.2, 0.1]], g: [{ col: BONE, s: [f] }], tint: boneTint });
};

/* ---- lồng ngực: 12 đôi xương sườn (7 đôi sườn thật, 3 đôi sườn giả, 2 đôi sườn cụt) có sụn sườn ---- */
DEF.longnguc = () => {
  const B = lin(BONE), C = lin(CART), RX = [0.8, 1.15, 1.42, 1.6, 1.72, 1.8, 1.84, 1.84, 1.7, 1.6, 1.45, 1.25], FT = [[0.3, 11.92, 0.9], [0.55, 11.62, 0.86], [0.78, 11.3, 0.8]], list = [];
  for (let i = 0; i < 12; i++) for (const s of [-1, 1]) {
    const y0 = 13.58 - 0.26 * i, drop = 0.3 + 0.09 * i, aE = i < 7 ? 2.45 : i < 10 ? 2.3 : i === 10 ? 1.75 : 1.35, pts = [];
    for (let q = 0; q <= 10; q++) { const a = 0.16 + (aE - 0.16) * q / 10; pts.push([s * RX[i] * Math.sin(a), y0 - drop * (1 - Math.cos(a)) / 2, 0.12 - 0.78 * Math.cos(a)]); }
    const e = pts[pts.length - 1], t = i < 7 ? [0.17, 13.3 - 0.21 * i, 0.92] : i < 10 ? FT[i - 7] : null;
    if (t) pts.push([lerp(e[0], s * t[0], 0.5), lerp(e[1], t[1], 0.4), lerp(e[2], t[2], 0.75)], [s * t[0], t[1], t[2]]);
    list.push({ pts, rad: 8, seg: 70, capB: !t, r: (q, a, u) => 0.06 * (1 - 0.2 * Math.abs(Math.sin(a))) * (t ? 1 : 1 - 0.4 * u), col: (q, a, u) => t && u > 0.76 ? C : B });
  }
  return tubes(list, BONE);
};
DEF.xuonguc = () => solid({ cs: 0.03, glow: BONE, box: [[-0.5, 11.6, 0.72], [0.5, 13.8, 1.12]], g: [{ col: BONE, k: 0.08, s: [ell([0, 13.36, 0.9], [0.36, 0.28, 0.09]), ell([0, 12.6, 0.93], [0.22, 0.64, 0.08]), cone([0, 12.02, 0.93, 0.08], [0, 11.76, 0.9, 0.04])] }], tint: boneTint });

/* ---- đai vai: xương đòn + xương bả vai ---- */
DEF.daivai = () => solid({
  mirror: true, cs: 0.03, glow: BONE, box: [[0.05, 12.05, -1.0], [2.35, 14.05, 1.05]],
  g: [{ col: BONE, k: 0.06, s: [...beads([[0.2, 13.62, 0.86, 0.075], [0.9, 13.72, 0.76, 0.06], [1.5, 13.8, 0.32, 0.06], [2.0, 13.82, 0.0, 0.075]]),
    ell([1.3, 12.95, -0.78], [0.48, 0.72, 0.065]), ell([1.55, 13.3, -0.7], [0.4, 0.3, 0.07]), ...beads([[0.95, 13.35, -0.83, 0.06], [1.6, 13.6, -0.6, 0.07], [2.1, 13.8, -0.15, 0.09]]), ell([1.93, 13.35, -0.36], [0.13, 0.2, 0.16])] }],
  tint: boneTint,
});

/* ---- xương tay: xương cánh tay, xương trụ, xương quay, cổ tay, bàn tay, đốt ngón ---- */
DEF.xuongtay = () => {
  const s = [ell([2.1, 13.35, -0.1], [0.2, 0.2, 0.2]), ...beads([[2.2, 13.2, -0.05, 0.13], [2.3, 12.6, -0.05, 0.085], [2.58, 11.1, -0.05, 0.085], [2.63, 10.86, -0.05, 0.12]]), ell([2.63, 10.79, -0.05], [0.22, 0.1, 0.1]),
    ...beads([[2.57, 10.8, -0.1, 0.085], [2.62, 10.5, -0.05, 0.06], [2.93, 8.35, 0.1, 0.045]]), ...beads([[2.75, 10.62, 0, 0.06], [2.87, 9.5, 0.08, 0.055], [3.1, 8.3, 0.14, 0.075]]),
    ell([3.08, 8.08, 0.17], [0.2, 0.12, 0.08]), ...beads([[3.25, 7.98, 0.2, 0.05], [3.42, 7.75, 0.24, 0.04]]), ...beads([[3.43, 7.72, 0.24, 0.045], [3.56, 7.5, 0.27, 0.036], [3.64, 7.33, 0.3, 0.032]])];
  for (let j = 0; j < 4; j++) { const dx = -0.2 + j * 0.133, tip = 6.72 + (j === 0 ? 0.1 : j === 3 ? 0.04 : 0);
    s.push(cone([3.1 + dx * 0.6, 7.95, 0.19, 0.045], [3.13 + dx, 7.46, 0.2, 0.04]), ...beads([[3.13 + dx, 7.42, 0.2, 0.046], [3.14 + dx * 1.1, 7.13, 0.21, 0.034], [3.15 + dx * 1.15, 6.92, 0.22, 0.036], [3.15 + dx * 1.2, tip, 0.23, 0.03]])); }
  return solid({ mirror: true, cs: 0.034, glow: BONE, box: [[1.8, 6.55, -0.4], [3.8, 13.65, 0.45]], g: [{ col: BONE, k: 0.035, s }], tint: boneTint });
};

/* ---- xương chân: xương đùi, bánh chè, xương chày, xương mác, cổ chân, bàn chân, đốt ngón ---- */
DEF.xuongchan = () => {
  const s = [ell([0.68, 8.55, -0.05], [0.2, 0.2, 0.2]), cone([0.72, 8.55, -0.05, 0.11], [1.12, 8.38, -0.05, 0.12]), ell([1.18, 8.4, -0.05], [0.15, 0.2, 0.15]), ...beads([[1.15, 8.25, -0.05, 0.13], [1.05, 6.5, 0, 0.105], [1.0, 5.05, 0.02, 0.12]]),
    ell([0.86, 4.85, 0], [0.17, 0.18, 0.2]), ell([1.14, 4.85, 0], [0.17, 0.18, 0.2]), ell([1.0, 4.8, 0.28], [0.14, 0.16, 0.07]),
    ell([1.0, 4.5, 0.02], [0.27, 0.1, 0.2]), ...beads([[1.0, 4.4, 0.03, 0.14], [1.0, 3.0, 0.03, 0.095], [1.03, 1.1, 0, 0.085], [1.0, 0.8, 0, 0.13]]), ...beads([[1.24, 4.3, -0.05, 0.065], [1.25, 2.5, -0.05, 0.042], [1.24, 0.75, -0.02, 0.07]]),
    ell([1.07, 0.62, 0.02], [0.16, 0.12, 0.18]), ell([1.07, 0.3, -0.2], [0.14, 0.16, 0.28]), ell([1.07, 0.42, 0.3], [0.2, 0.12, 0.2])];
  for (let j = 0; j < 5; j++) { const dx = -0.16 + j * 0.08, b = j === 0 ? 0.015 : 0; s.push(...beads([[1.07 + dx * 0.8, 0.38, 0.42, 0.05 + b], [1.08 + dx * 1.2, 0.2, 0.8, 0.042 + b], [1.09 + dx * 1.3, 0.12, 1.02 - j * 0.035, 0.036 + b]])); }
  return solid({ mirror: true, cs: 0.036, glow: BONE, box: [[0.35, 0, -0.55], [1.6, 8.85, 1.15]], g: [{ col: BONE, k: 0.035, s }], tint: boneTint });
};

/* ---- xương chậu: hai xương cánh chậu, xương cùng – cụt, ngành mu, ụ ngồi (có lỗ bịt) ---- */
DEF.xuongchau = () => {
  const cav = ell([0, 9.3, 0.25], [1.18, 0.8, 0.78]);
  return solid({
    k: 0.06, cs: 0.033, glow: BONE, box: [[-1.65, 7.75, -0.95], [1.65, 9.75, 0.65]],
    g: [
      { col: BONE, k: 0.12, s: MXL([ell([0.95, 9.08, -0.2], [0.55, 0.5, 0.42]), ...beads([[0.4, 9.2, -0.52, 0.1], [0.95, 9.52, -0.4, 0.085], [1.4, 9.36, 0, 0.085], [1.32, 9.0, 0.34, 0.09]])]), post: (d, x, y, z) => smax(d, -cav(x, y, z), 0.06) },
      { col: BONE, k: 0.07, s: MXL([ell([0.82, 8.6, -0.05], [0.28, 0.28, 0.26]), cap([0.75, 8.62, 0.08], [0.05, 8.36, 0.36], 0.09), cap([0.78, 8.5, -0.12], [0.56, 8.0, -0.2], 0.115), cap([0.56, 8.0, -0.2], [0.08, 8.3, 0.33], 0.07)]) },
      { col: BONE, k: 0.1, s: [ell([0, 8.72, -0.42], [0.42, 0.45, 0.2]), cone([0, 8.36, -0.56, 0.1], [0, 8.05, -0.48, 0.04])] },
    ],
    tint: boneTint,
  });
};

/* ================= hệ cơ ================= */
const MUS = 0xa8372f, TEN = 0xe6d8c4;
const mu = (s, k) => ({ col: MUS, k: k || 0.12, s }), te = s => ({ col: TEN, k: 0.05, s });
const fib = (fx, fz) => (c, x, y, z, w) => { let t = 0; for (let i = 0; i < w.length; i++) if (w[i] > t) t = w[i]; const k = (0.88 + 0.12 * Math.sin(x * fx + z * fz + 0.6 * Math.sin(y * 3))) * (0.72 + 0.28 * clamp((t - 0.5) * 2.4)); c[0] *= k; c[1] *= k; c[2] *= k; };

/* ---- cơ tay: cơ delta, cơ nhị đầu, cơ tam đầu, nhóm cơ gấp và duỗi cẳng tay ---- */
DEF.cotay = () => solid({
  mirror: true, k: 0.03, cs: 0.035, sharp: 70, glow: MUS, box: [[1.65, 8.2, -0.65], [3.3, 13.9, 0.7]],
  g: [
    mu([ell([2.2, 13.18, 0], [0.4, 0.5, 0.45]), cone([2.3, 12.9, 0, 0.2], [2.36, 12.35, 0.02, 0.06])], 0.2),
    mu(beads([[2.28, 12.95, 0.18, 0.1], [2.4, 12.2, 0.27, 0.235], [2.52, 11.5, 0.25, 0.2], [2.62, 10.85, 0.15, 0.07]])),
    mu(beads([[2.25, 12.9, -0.22, 0.12], [2.38, 12.2, -0.25, 0.215], [2.52, 11.4, -0.24, 0.18], [2.6, 10.85, -0.15, 0.07]])),
    mu(beads([[2.6, 10.78, 0.1, 0.1], [2.68, 10.1, 0.17, 0.2], [2.84, 9.2, 0.2, 0.13], [3.0, 8.4, 0.2, 0.05]])),
    mu(beads([[2.72, 10.82, -0.08, 0.1], [2.87, 10.1, -0.1, 0.19], [2.97, 9.2, -0.02, 0.12], [3.08, 8.4, 0.08, 0.05]])),
  ],
  tint: fib(60, 45),
});

/* ---- cơ chân: cơ mông, cơ tứ đầu đùi, cơ khép, cơ gân kheo, cơ bụng chân + gân gót, cơ chày trước ---- */
DEF.cochan = () => solid({
  mirror: true, k: 0.03, cs: 0.046, sharp: 70, glow: MUS, box: [[0.2, 0.3, -1.15], [1.8, 9.35, 0.9]],
  g: [
    mu([ell([0.88, 8.7, -0.55], [0.62, 0.62, 0.36]), ell([1.05, 8.2, -0.45], [0.42, 0.5, 0.3])], 0.3),
    mu(beads([[1.0, 8.2, 0.3, 0.15], [1.0, 7.2, 0.44, 0.3], [1.0, 6.0, 0.4, 0.26], [1.0, 5.05, 0.3, 0.1]])),
    mu([ell([1.32, 6.6, 0.16], [0.26, 1.3, 0.3])]), mu([ell([0.7, 5.9, 0.22], [0.22, 0.8, 0.26])]), mu([ell([0.6, 7.3, -0.05], [0.24, 0.95, 0.3])]),
    mu(beads([[0.95, 8.0, -0.33, 0.2], [0.98, 6.9, -0.38, 0.28], [1.0, 5.8, -0.33, 0.22], [1.0, 4.9, -0.24, 0.09]])),
    mu([ell([0.88, 3.35, -0.3], [0.2, 0.75, 0.24])]), mu([ell([1.16, 3.4, -0.3], [0.2, 0.7, 0.24])]),
    mu(beads([[1.12, 4.2, 0.12, 0.08], [1.14, 3.3, 0.14, 0.15], [1.1, 2.0, 0.1, 0.07], [1.05, 0.9, 0.08, 0.04]])),
    te([cone([1.02, 2.75, -0.3, 0.12], [1.06, 0.45, -0.27, 0.05])]), te([cone([1.0, 5.1, 0.3, 0.09], [1.0, 4.45, 0.2, 0.07])]),
  ],
  tint: fib(55, 40),
});

/* ---- cơ thân: cơ ngực lớn, cơ thẳng bụng (chia múi), cơ ức đòn chũm, cơ thang, cơ lưng rộng, cơ dựng sống ---- */
DEF.cothan = () => {
  const s = [mu(MXL([ell([0.85, 12.95, 0.98], [0.8, 0.5, 0.13]), cone([1.5, 13.1, 0.8, 0.2], [2.1, 13.0, 0.25, 0.1])]), 0.2), mu(MXL([cone([0.75, 15.4, -0.1, 0.1], [0.15, 13.78, 0.78, 0.09])]))];
  [[11.62, 1.07], [11.07, 1.13], [10.52, 1.16], [9.97, 1.15]].forEach(([y, z]) => s.push(mu(MXL([ell([0.31, y, z], [0.3, 0.265, 0.085])]))));
  s.push(mu(MXL([ell([0.27, 9.25, 1.08], [0.25, 0.44, 0.1])])));
  s.push(mu(MXL([ell([0.62, 13.5, -0.92], [0.68, 0.8, 0.07]), cone([0.2, 14.9, -0.55, 0.16], [1.0, 13.95, -0.72, 0.2])]), 0.2), mu(MXL([ell([1.0, 11.55, -0.8], [0.62, 1.05, 0.09])])), mu(MXL([ell([0.3, 10.1, -0.82], [0.2, 1.25, 0.11])])));   // cơ thang, cơ lưng rộng, cơ dựng sống
  return solid({ k: 0.03, cs: 0.05, sharp: 70, glow: MUS, box: [[-2.3, 8.7, -1.1], [2.3, 15.6, 1.35]], g: s, tint: fib(8, 5) });
};

/* ================= mạch máu ================= */
/* cây mạch: mỗi nhánh là một ống thon dần [điểm…], r0 → r1; sy(...) lấy đối xứng trái – phải */
function vessels(col, build) {
  const list = [], A = (pts, r0, r1, cap) => list.push({ pts, rad: r0 > 0.05 ? 10 : 7, seg: Math.max(12, Math.ceil(pts.length * 9)), capB: cap !== false, r: (s, a, u) => lerp(r0, r1 == null ? r0 : r1, u), col });
  const sy = (pts, r0, r1, cap) => { A(pts, r0, r1, cap); A(pts.map(p => [-p[0], p[1], p[2]]), r0, r1, cap); };
  build(A, sy); return tubes(list, col);
}
const LEG_A = [[0.05, 8.97, 0], [0.45, 8.62, 0.12], [0.72, 8.25, 0.3], [0.6, 7.2, 0.36], [0.55, 5.9, 0.3], [0.78, 5.0, -0.1], [0.95, 4.6, -0.3]];       // chậu → đùi → khoeo
const LEG_B = [[0.95, 4.6, -0.3], [0.86, 4.0, -0.12], [0.82, 3.2, 0], [0.84, 2.0, -0.02], [0.9, 0.95, -0.1], [0.98, 0.42, 0.3], [1.04, 0.3, 0.8]];        // chày sau → gan chân
const LEG_C = [[0.97, 4.5, -0.26], [1.22, 4.1, -0.05], [1.31, 3.3, 0.06], [1.24, 2.0, 0.12], [1.14, 1.0, 0.14], [1.1, 0.5, 0.5], [1.12, 0.36, 0.9]];      // chày trước → mu chân
const ARM_A = [[1.2, 13.6, 0.32], [1.75, 13.4, 0.2], [2.02, 13.0, 0.1], [2.08, 12.2, 0.06], [2.3, 11.3, 0.14], [2.55, 10.8, 0.24]];                        // dưới đòn → nách → cánh tay
const ARM_R = [[2.55, 10.8, 0.24], [2.8, 10.2, 0.34], [2.93, 9.5, 0.33], [3.07, 8.8, 0.3], [3.16, 8.25, 0.3], [3.22, 7.9, 0.3]];                           // quay
const ARM_U = [[2.55, 10.8, 0.24], [2.62, 10.2, 0.34], [2.7, 9.5, 0.32], [2.84, 8.8, 0.28], [2.94, 8.25, 0.27], [2.98, 7.9, 0.29]];                        // trụ
const ARCH = [[3.22, 7.9, 0.3], [3.2, 7.7, 0.31], [3.1, 7.62, 0.31], [3.0, 7.7, 0.3], [2.98, 7.9, 0.29]];
const off = (pts, dx, dz) => pts.map(p => [p[0] + dx, p[1], p[2] + dz]);

/* ---- động mạch: động mạch chủ, cảnh, dưới đòn – cánh tay – quay – trụ, chậu – đùi – chày, các nhánh nội tạng ---- */
DEF.dongmach = () => vessels(0xd8323c, (A, sy) => {
  A([[0.56, 12.1, 0.11], [0.5, 11.7, 0.05], [0.3, 11.2, -0.04], [0.16, 10.4, -0.05], [0.1, 9.5, -0.02], [0.05, 8.95, 0]], 0.1, 0.085, false);
  sy(LEG_A, 0.07, 0.048, false); sy(LEG_B, 0.045, 0.02); sy(LEG_C, 0.035, 0.018);
  sy([[0.9, 7.9, 0.33], [1.1, 7.3, 0.2], [1.25, 6.4, 0.0]], 0.035, 0.015);                                                    // đùi sâu
  for (let j = 0; j < 5; j++) sy([[1.04, 0.3, 0.8], [1.09 + (-0.16 + j * 0.08) * 1.3, 0.2, 1.0 - j * 0.03]], 0.014, 0.01);
  A([[0.5, 13.3, 0.28], [0.8, 13.52, 0.3], ...ARM_A], 0.055, 0.042, false); A([[0.2, 13.3, 0.42], [-0.3, 13.5, 0.46], [-0.8, 13.58, 0.36], ...off(ARM_A, 0, 0).map(p => [-p[0], p[1], p[2]])], 0.06, 0.042, false);
  sy(ARM_R, 0.034, 0.024, false); sy(ARM_U, 0.034, 0.024, false); sy(ARCH, 0.024, 0.024, false);
  for (let j = 0; j < 4; j++) { const dx = -0.2 + j * 0.133; sy([[3.1 + dx * 0.5, 7.64, 0.31], [3.13 + dx, 7.4, 0.3], [3.15 + dx * 1.15, 6.9, 0.29]], 0.016, 0.011); }
  sy([[3.22, 7.9, 0.3], [3.4, 7.75, 0.32], [3.6, 7.4, 0.34]], 0.016, 0.011);
  A([[0.36, 13.3, 0.35], [0.42, 13.8, 0.32], [0.45, 14.4, 0.3], [0.5, 15.1, 0.25]], 0.046, 0.04, false); A([[0.14, 13.35, 0.42], [-0.25, 13.7, 0.42], [-0.45, 14.4, 0.3], [-0.5, 15.1, 0.25]], 0.046, 0.04, false);
  sy([[0.5, 15.1, 0.25], [0.48, 15.4, 0.1], [0.36, 15.62, -0.05], [0.3, 15.82, 0.05]], 0.034, 0.022);                           // cảnh trong
  sy([[0.5, 15.1, 0.25], [0.62, 15.35, 0.42], [0.72, 15.7, 0.5], [0.8, 16.2, 0.5], [0.7, 16.7, 0.45]], 0.03, 0.012); sy([[0.62, 15.35, 0.42], [0.45, 15.3, 0.75], [0.25, 15.38, 0.95]], 0.018, 0.01);   // cảnh ngoài: thái dương, mặt
  A([[0.2, 10.78, -0.04], [0.05, 10.74, 0.08], [-0.35, 10.7, 0.15], [-0.75, 10.82, 0.2]], 0.04, 0.025); A([[0.05, 10.74, 0.08], [0.5, 10.62, 0.05], [0.95, 10.62, 0]], 0.035, 0.02);                    // gan, lách – dạ dày
  A([[0.15, 10.25, -0.03], [0.12, 9.9, 0.2], [0.08, 9.55, 0.34], [0, 9.2, 0.4]], 0.04, 0.02); A([[0.12, 9.9, 0.2], [0.4, 9.6, 0.36], [0.6, 9.3, 0.42]], 0.022, 0.012); A([[0.1, 9.7, 0.28], [-0.3, 9.5, 0.36], [-0.6, 9.2, 0.4]], 0.022, 0.012);   // mạc treo ruột
  for (let i = 2; i < 10; i++) sy([[0.2, 13.5 - 0.26 * i, -0.3], [0.9, 13.42 - 0.26 * i, -0.55], [1.5, 13.25 - 0.27 * i, -0.2]], 0.016, 0.01);   // gian sườn
});

/* ---- tĩnh mạch: chủ trên, chủ dưới, cảnh trong, dưới đòn – cánh tay, đầu (nông), chậu – đùi, hiển lớn (nông) ---- */
DEF.tinhmach = () => vessels(0x3558b8, (A, sy) => {
  A([[-0.2, 11.6, 0.33], [-0.24, 11.1, 0.1], [-0.22, 10.3, 0], [-0.14, 9.4, 0.01], [-0.06, 8.95, 0.03]], 0.11, 0.095, false);
  sy(off(LEG_A, 0.02, -0.07).map((p, i) => i ? [p[0] + 0.09, p[1], p[2]] : [0.03, 8.97, 0.03]), 0.08, 0.055, false); sy(off(LEG_B, 0.08, -0.05), 0.05, 0.022); sy(off(LEG_C, 0.07, -0.03), 0.038, 0.02);
  sy([[0.78, 8.2, 0.34], [0.5, 7.5, 0.3], [0.37, 6.5, 0.2], [0.42, 5.4, 0.12], [0.6, 4.6, 0.1], [0.62, 3.3, -0.05], [0.72, 2.0, 0], [0.82, 0.95, 0.06], [0.96, 0.52, 0.5], [1.0, 0.42, 0.85]], 0.04, 0.018);   // hiển lớn
  A([[0.9, 13.6, 0.42], [0.4, 13.5, 0.5], [-0.05, 13.42, 0.5], [-0.22, 13.25, 0.45]], 0.07, 0.085, false); A([[-0.9, 13.6, 0.42], [-0.5, 13.5, 0.46], [-0.24, 13.3, 0.44]], 0.07, 0.085, false);   // tay đầu
  sy([[0.9, 13.6, 0.42], ...off(ARM_A, 0.02, 0.08)], 0.06, 0.046, false); sy(off(ARM_R, 0.07, -0.02), 0.036, 0.024); sy(off(ARM_U, -0.07, -0.02), 0.036, 0.024);
  sy([[1.85, 13.45, 0.36], [2.45, 13.0, 0.36], [2.76, 12.2, 0.2], [2.9, 11.3, 0.14], [2.96, 10.6, 0.14], [3.1, 9.5, 0.1], [3.22, 8.6, 0.16], [3.27, 8.2, 0.2]], 0.036, 0.02);   // đầu (nông)
  sy([[0.62, 15.5, 0.15], [0.6, 15.0, 0.3], [0.58, 14.3, 0.36], [0.75, 13.75, 0.42], [0.9, 13.6, 0.42]], 0.045, 0.06, false);          // cảnh trong
  sy([[0.62, 15.5, 0.15], [0.8, 15.9, 0.3], [0.86, 16.3, 0.2], [0.75, 16.75, 0]], 0.03, 0.012);
  A([[-0.24, 10.95, 0.1], [-0.5, 11.05, 0.2], [-0.85, 11.1, 0.25]], 0.05, 0.03);                                                    // gan
});

/* ================= hệ thần kinh ngoại biên ================= */
const NERVE = 0xf0cf4a;
/* ---- tủy sống: phình cổ, phình thắt lưng, chóp tủy và chùm đuôi ngựa ---- */
DEF.tuysong = () => {
  const pts = []; for (let y = 15.32; y > 9.44; y -= 0.25) pts.push([0, y, zCord(y)]); pts.push([0, 9.45, zCord(9.45)]);
  const list = [{ pts, rad: 12, seg: 120, capB: true, col: NERVE, r: (s, a, u) => 0.08 * (1 + 0.18 * bump(u - 0.17, 0.09) + 0.2 * bump(u - 0.84, 0.08)) * (u > 0.93 ? lerp(1, 0.45, (u - 0.93) / 0.07) : 1) }];
  for (let i = 0; i < 4; i++) for (const s of [-1, 1]) list.push({ pts: [[s * 0.02, 9.5, zCord(9.5)], [s * (0.04 + i * 0.03), 9.1, -0.5], [s * (0.07 + i * 0.05), 8.75 - i * 0.05, -0.5]], rad: 6, seg: 16, capB: true, r: 0.014, col: NERVE });
  return tubes(list, NERVE);
};
/* ---- dây thần kinh: đám rối cánh tay (giữa, trụ, quay), gian sườn, đám rối thắt lưng – cùng (đùi, hông to, chày, mác), dây X ---- */
DEF.daytk = () => vessels(NERVE, (A, sy) => {
  const RX = [0.8, 1.15, 1.42, 1.6, 1.72, 1.8, 1.84, 1.84, 1.7, 1.6, 1.45, 1.25];
  for (const y of [14.19, 14.0, 13.81, 13.58]) sy([[0.08, y, zCord(y)], [0.45, y - 0.08, zCord(y) + 0.1], [0.95, 13.7, -0.2], [1.45, 13.58, -0.08]], 0.026, 0.03, false);   // rễ đám rối cánh tay
  sy([[1.45, 13.58, -0.08], [1.8, 13.35, 0], [2.02, 13.02, 0]], 0.05, 0.045, false);
  sy([[2.02, 13.02, 0], [2.1, 12.2, -0.04], [2.3, 11.4, 0.04], [2.58, 10.8, 0.15], [2.8, 9.5, 0.24], [3.06, 8.25, 0.26], [3.1, 7.8, 0.27]], 0.032, 0.02, false);                 // giữa
  sy([[2.02, 13.02, -0.03], [2.2, 12.0, -0.15], [2.4, 11.2, -0.2], [2.48, 10.8, -0.2], [2.66, 10.0, 0.0], [2.9, 8.6, 0.2], [2.98, 7.9, 0.25]], 0.028, 0.018, false);            // trụ
  sy([[2.02, 13.04, -0.06], [2.3, 12.4, -0.3], [2.6, 11.6, -0.25], [2.76, 11.0, -0.08], [2.92, 10.3, 0.08], [3.06, 9.3, 0.1], [3.2, 8.2, 0.08], [3.3, 7.7, 0.1]], 0.028, 0.014);  // quay
  for (let j = 0; j < 4; j++) { const dx = -0.2 + j * 0.133, from = j < 2 ? [2.98, 7.9, 0.25] : [3.1, 7.8, 0.27]; sy([from, [3.13 + dx, 7.42, 0.27], [3.15 + dx * 1.15, 6.92, 0.27]], 0.012, 0.008); }
  sy([[3.1, 7.8, 0.27], [3.36, 7.75, 0.3], [3.6, 7.38, 0.33]], 0.012, 0.008);
  for (let i = 1; i < 11; i++) { const y0 = 13.58 - 0.26 * i, drop = 0.3 + 0.09 * i, p = [[0.08, y0, zCord(y0)]]; for (let q = 0; q <= 6; q++) { const a = 0.3 + 1.75 * q / 6; p.push([RX[i] * 0.97 * Math.sin(a), y0 - 0.08 - drop * (1 - Math.cos(a)) / 2, 0.12 - 0.76 * Math.cos(a)]); } sy(p, 0.016, 0.009); }   // gian sườn
  for (const y of [10.1, 9.78, 9.46]) sy([[0.08, y, zCord(y)], [0.35, y - 0.25, -0.35], [0.55, 9.15, -0.25]], 0.022, 0.026, false);                                              // rễ thần kinh đùi
  sy([[0.55, 9.15, -0.25], [0.78, 8.6, 0.1], [0.86, 8.25, 0.3], [0.88, 7.5, 0.3], [0.86, 6.5, 0.3], [0.64, 5.0, 0.2], [0.66, 3.3, 0], [0.76, 2.0, 0.04], [0.84, 1.0, 0.08]], 0.036, 0.012);
  sy([[0.88, 7.6, 0.3], [1.12, 6.9, 0.36], [1.2, 6.0, 0.3]], 0.02, 0.01); sy([[0.87, 7.9, 0.3], [0.98, 7.0, 0.5], [1.0, 6.0, 0.48]], 0.02, 0.01);
  for (const p of [[0.08, 9.46, -0.5], [0.08, 9.14, -0.5], [0.16, 8.85, -0.52], [0.16, 8.65, -0.55], [0.14, 8.48, -0.57]]) sy([p, [0.36, p[1] - 0.12, -0.5], [0.6, 8.46, -0.45]], 0.022, 0.03, false);   // rễ thần kinh hông to
  sy([[0.6, 8.46, -0.45], [0.82, 8.0, -0.35], [0.95, 7.4, -0.2], [1.0, 6.0, -0.18], [1.0, 5.1, -0.3]], 0.055, 0.042, false);                                                   // hông to
  sy([[1.0, 5.1, -0.3], [1.02, 4.4, -0.28], [1.08, 3.3, -0.1], [1.02, 2.0, -0.12], [0.96, 1.0, -0.14], [1.02, 0.34, 0.3], [1.08, 0.24, 0.8]], 0.036, 0.014);                     // chày
  sy([[1.0, 5.1, -0.3], [1.22, 4.6, -0.22], [1.37, 4.25, -0.08], [1.4, 3.3, 0.02], [1.32, 2.0, 0.14], [1.24, 1.0, 0.2], [1.16, 0.5, 0.55], [1.15, 0.36, 0.9]], 0.028, 0.012);    // mác
  sy([[0.2, 15.35, -0.3], [0.38, 14.9, 0.0], [0.42, 14.3, 0.16], [0.36, 13.4, 0.1], [0.3, 12.6, -0.05], [0.3, 11.6, 0.1]], 0.02, 0.012);                                          // dây X (lang thang)
  sy([[0.3, 15.5, -0.1], [0.6, 15.45, 0.3], [0.62, 15.5, 0.7]], 0.014, 0.008); sy([[0.6, 15.45, 0.3], [0.7, 15.8, 0.6], [0.55, 16.2, 0.85]], 0.012, 0.007); sy([[0.6, 15.45, 0.3], [0.55, 15.2, 0.7], [0.3, 15.05, 0.92]], 0.012, 0.007);   // dây mặt
});

/* ================= các bộ phận nhỏ ================= */
/* ---- khoang mũi: lỗ mũi, các xoăn mũi, thông ra sau xuống hầu ---- */
DEF.mui = () => solid({
  mirror: false, cs: 0.022, glow: 0xdc8484, box: [[-0.32, 15.0, 0.05], [0.32, 16.0, 1.36]],
  g: [{ col: 0xd69a96, k: 0.1, s: [ell([0, 15.63, 0.64], [0.095, 0.23, 0.31]), cone([0, 15.56, 0.42, 0.1], [0, 15.22, 0.24, 0.09])],
    post: (d, x, y, z) => d + 0.022 * Math.sin((y - 15.4) * 30) * clamp(Math.abs(x) / 0.06) * clamp((z - 0.4) / 0.15) * clamp((0.92 - z) / 0.12) + 0.02 * bump(x, 0.02) * clamp((z - 0.5) / 0.2) }],
  tint(c, x, y, z) { const k = 0.86 + 0.14 * Math.sin((y - 15.4) * 30 + 1.5); c[0] *= k; c[1] *= k; c[2] *= k; },
});
/* ---- khoang miệng: lưỡi, họng (môi là một phần của da mặt) ---- */
DEF.mieng = () => solid({
  k: 0.03, cs: 0.022, sharp: 90, glow: 0xd9736e, box: [[-0.42, 14.75, 0.05], [0.42, 15.4, 1.16]],
  g: [
    { col: 0xdf7f78, k: 0.12, s: [ell([0, 15.1, 0.62], [0.25, 0.085, 0.3]), ell([0, 15.02, 0.38], [0.2, 0.12, 0.2])], post: (d, x, y, z) => d + 0.018 * bump(x, 0.025) * clamp((y - 15.08) / 0.05) },
    { col: 0xc86a66, k: 0.08, s: [cone([0, 15.12, 0.3, 0.15], [0, 14.86, 0.26, 0.11])] },
  ],
  tint(c, x, y, z, w) { if (w[0] > 0.5) mott(c, x, y, z, 60, 0.05); },
});
/* ---- thực quản: ống cơ có nếp dọc ---- */
DEF.thucquan = () => {
  const A = lin(0xcf917e), B = lin(0xb8725f);
  return tubes([{ pts: [[0, 14.88, 0.26], [0, 14.5, 0.08], [0, 14.1, -0.05], [0.03, 13.4, -0.1], [0.06, 12.6, -0.1], [0.16, 11.95, -0.04], [0.3, 11.52, 0.06]], rad: 14, seg: 160,
    r: (s, a) => 0.1 * (1 + 0.07 * Math.sin(a * 5)) * (1 + 0.04 * Math.sin(s * 30)), col: (s, a) => mixc(A, B, 0.5 + 0.5 * Math.sin(a * 5 + 1.6)) }], 0xd89a80);
};
/* ---- hai ống dẫn nước tiểu ---- */
DEF.nieuquan = () => {
  const list = []; for (const s of [-1, 1]) list.push({ pts: [[s * 0.7, 10.3, -0.42], [s * 0.6, 9.9, -0.3], [s * 0.5, 9.4, -0.16], [s * 0.46, 9.0, -0.1], [s * 0.5, 8.7, 0], [s * 0.36, 8.5, 0.1], [s * 0.16, 8.44, 0.16]], rad: 8, seg: 90,
    r: q => 0.042 * (1 + 0.12 * Math.sin(q * 14)), col: 0xe3c98a });
  return tubes(list, 0xd9b05a);
};
/* ---- tuyến yên (có cuống), tuyến giáp hình bướm, tuyến trên thận ---- */
DEF.tuyenyen = () => solid({ cs: 0.016, glow: 0xd98a7a, box: [[-0.2, 15.36, -0.12], [0.2, 15.76, 0.26]], g: [{ col: 0xd98a7a, k: 0.04, s: [ell([0, 15.49, 0.1], [0.09, 0.065, 0.075]), ell([0, 15.49, 0.02], [0.06, 0.05, 0.05]), cone([0, 15.54, 0.06, 0.03], [0, 15.68, 0.02, 0.035])] }] });
DEF.tuyengiap = () => {
  const lob = (x, y, z) => Math.sin(x * 55 + y * 13) * Math.sin(y * 50 + z * 21);
  return solid({ cs: 0.02, glow: 0xb5523f, box: [[-0.45, 13.95, 0.12], [0.45, 14.75, 0.62]],
    g: [{ col: 0xb5523f, k: 0.06, s: [...[cone([0.2, 14.52, 0.3, 0.06], [0.23, 14.36, 0.36, 0.115]), cone([0.23, 14.36, 0.36, 0.115], [0.17, 14.16, 0.4, 0.085])].map(mirr), ell([0, 14.24, 0.47], [0.16, 0.07, 0.045])], post: (d, x, y, z) => d + 0.008 * lob(x, y, z) }],
    tint(c, x, y, z) { const k = 0.9 + 0.1 * lob(x, y, z); c[0] *= k; c[1] *= k; c[2] *= k; } });
};
DEF.thuongthan = () => solid({ mirror: true, cs: 0.02, glow: 0xe0a84a, box: [[0.5, 10.8, -0.68], [1.2, 11.28, -0.22]],
  g: [{ col: 0xe0a84a, k: 0.07, s: [ell([0.88, 10.99, -0.45], [0.21, 0.075, 0.12]), ell([0.8, 11.07, -0.45], [0.11, 0.09, 0.09]), ell([0.98, 10.95, -0.45], [0.1, 0.07, 0.1])], post: (d, x, y, z) => d + 0.006 * Math.sin(x * 60) * Math.sin(y * 70 + z * 30) }], tint(c, x, y, z) { mott(c, x, y, z, 40, 0.06); } });

/* ================= hệ sinh dục ================= */
/* ---- nữ: buồng trứng, ống dẫn trứng, tử cung, âm đạo ---- */
DEF.tucung = () => solid({ cs: 0.025, glow: 0xd58a90, box: [[-0.4, 8.42, -0.32], [0.4, 9.4, 0.46]], g: [{ col: 0xd58a90, k: 0.1, s: beads([[0, 9.03, 0.1, 0.21], [0, 8.84, 0, 0.15], [0, 8.64, -0.08, 0.09]]) }], tint(c, x, y, z) { mott(c, x, y, z, 30, 0.05); } });
DEF.amdao = () => solid({ cs: 0.022, glow: 0xd99a9d, box: [[-0.2, 7.8, -0.28], [0.2, 8.78, 0.12]], g: [{ col: 0xd99a9d, k: 0.05, s: beads([[0, 8.62, -0.09, 0.075], [0, 8.3, -0.1, 0.07], [0, 7.95, -0.04, 0.065]]) }] });
DEF.ongdantrung = () => { const list = []; for (const s of [-1, 1]) list.push({ pts: [[s * 0.14, 9.08, 0.1], [s * 0.38, 9.2, 0.08], [s * 0.62, 9.18, 0.03], [s * 0.76, 9.03, 0], [s * 0.75, 8.92, 0.02]], rad: 10, seg: 60, capB: false, r: (q, a, u) => 0.028 * (1 + 1.4 * u * u * u) * (u > 0.9 ? 1 + 0.25 * Math.sin(a * 6) : 1), col: 0xe3a3a3 }); return tubes(list, 0xe3a3a3); };
DEF.buongtrung = () => solid({ mirror: true, cs: 0.018, glow: 0xecd9c6, box: [[0.44, 8.7, -0.16], [0.88, 9.08, 0.16]], g: [{ col: 0xecd9c6, s: [ell([0.64, 8.88, 0], [0.13, 0.09, 0.085])], post: (d, x, y, z) => d + 0.012 * Math.sin(x * 48) * Math.sin(y * 52 + z * 40) }], tint(c, x, y, z) { mott(c, x, y, z, 50, 0.06); } });
/* ---- nam: tinh hoàn (có mào tinh), ống dẫn tinh, túi tinh, tuyến tiền liệt, dương vật ---- */
DEF.tinhhoan = () => solid({ mirror: true, k: 0.03, cs: 0.018, sharp: 90, glow: 0xead2c2, box: [[0.02, 7.04, 0.34], [0.44, 7.56, 0.74]],
  g: [{ col: 0xead2c2, s: [ell([0.2, 7.28, 0.56], [0.11, 0.155, 0.115])] }, { col: 0xd9a58c, k: 0.04, s: beads([[0.22, 7.45, 0.5, 0.05], [0.31, 7.3, 0.47, 0.04], [0.29, 7.15, 0.47, 0.035]]) }] });
DEF.ongdantinh = () => { const list = []; for (const s of [-1, 1]) list.push({ pts: [[s * 0.29, 7.16, 0.47], [s * 0.38, 7.6, 0.56], [s * 0.52, 8.1, 0.6], [s * 0.6, 8.45, 0.5], [s * 0.5, 8.72, 0.2], [s * 0.3, 8.6, 0.02], [s * 0.12, 8.3, 0.02], [s * 0.06, 8.12, 0.08]], rad: 8, seg: 90, r: 0.022, col: 0xdcc7a0 }); return tubes(list, 0xdcc7a0); };
DEF.tuitinh = () => solid({ mirror: true, cs: 0.018, glow: 0xe2b98a, box: [[0, 8.0, -0.16], [0.42, 8.46, 0.2]], g: [{ col: 0xe2b98a, k: 0.04, s: beads([[0.07, 8.14, 0.06, 0.05], [0.2, 8.24, 0, 0.075], [0.3, 8.34, -0.03, 0.06]]), post: (d, x, y, z) => d + 0.01 * Math.sin(x * 60 + y * 30) * Math.sin(y * 55 + z * 35) }] });
DEF.tuyentienliet = () => solid({ cs: 0.02, glow: 0xc68d74, box: [[-0.26, 7.84, 0.06], [0.26, 8.24, 0.5]], g: [{ col: 0xc68d74, s: [ell([0, 8.04, 0.28], [0.17, 0.13, 0.15])] }], tint(c, x, y, z) { mott(c, x, y, z, 40, 0.05); } });
DEF.duongvat = () => solid({ cs: 0.022, glow: 0xdea38f, box: [[-0.2, 7.08, 0.24], [0.2, 8.2, 1.02]], g: [{ col: 0xdea38f, k: 0.05, s: [...beads([[0, 8.02, 0.42, 0.1], [0, 7.85, 0.68, 0.105], [0, 7.55, 0.82, 0.1], [0, 7.32, 0.85, 0.095]]), ell([0, 7.26, 0.85], [0.108, 0.1, 0.108])] }] });

/* ================= API ================= */
const CACHE = {};
function get(name) { if (!CACHE[name]) { if (!DEF[name]) throw new Error('Chưa có cơ quan: ' + name); CACHE[name] = DEF[name](); } return CACHE[name]; }
function mesh(name, opt) {
  const g = get(name), m = new T.Mesh(g, new T.MeshPhysicalMaterial(Object.assign({ vertexColors: true, roughness: 0.5, metalness: 0, clearcoat: 0.35, clearcoatRoughness: 0.35 }, opt || {})));
  m.material.userData.glow = new T.Color(g.userData.glow); m.position.set(g.userData.c[0], g.userData.c[1], g.userData.c[2]);
  return m;
}
Lab.organs = { get, mesh, names: () => Object.keys(DEF), solid, tubes, sdf: { smin, smax, ell, cone, cap, beads, chain, bump }, lin };
})();
