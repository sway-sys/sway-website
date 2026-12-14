/* Hóa 10 – chuyên đề học tập "Cơ sở hóa học": mô hình VSEPR và lai hóa orbital; phóng xạ và phản ứng hạt nhân */
(function () {
'use strict';
const T = THREE, { V, clamp, smooth, lerp } = Lab.u, ui = Lab.ui, lead = Lab.lead, M = Lab.mat.matte;
const { tm, ball, ANS } = Lab.k, { wall, txt } = Lab.kb;
const D2R = Math.PI / 180, UP = V(0, 1, 0), ZA = V(0, 0, 1);
const lobeGeo = (L, W) => { const pts = []; for (let k = 0; k <= 28; k++) { const t = k / 28; pts.push(new T.Vector2(Math.max(1e-4, W * Math.sin(Math.PI * Math.pow(t, 1.3))), t * L)); } return new T.LatheGeometry(pts, 36); };
const cloud = (c, op) => new T.MeshPhysicalMaterial({ color: c, transparent: true, opacity: op, roughness: 0.35, depthWrite: false, side: T.DoubleSide });
const mix = (a, b, k, out) => out.set(lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)).normalize();

/* =====================================================================
   MÔ HÌNH VSEPR VÀ LAI HÓA ORBITAL
   ===================================================================== */
/* ba hướng nằm dưới, đôi một hợp với nhau góc a (cặp thứ tư ở trên đỉnh) */
const cone3 = a => { const s = Math.sqrt((1 - Math.cos(a * D2R)) / 1.5), c = Math.sqrt(1 - s * s); return [[0, -c, s], [-0.866 * s, -c, -0.5 * s], [0.866 * s, -c, -0.5 * s]]; };
const pair = a => [[-Math.sin(a / 2 * D2R), -Math.cos(a / 2 * D2R), 0], [Math.sin(a / 2 * D2R), -Math.cos(a / 2 * D2R), 0]];
const AT = { H: [0xf4f4f4, 0.42], C: [0x3a3f4a, 0.62], N: [0x3a6fe0, 0.6], O: [0xe0453a, 0.56], B: [0xf0a8b8, 0.6], F: [0x9be06a, 0.5], S: [0xe8c23a, 0.72] };
const PC = [0x6dc8ff, 0xffa46a, 0x7fe0a0];
const VS = [
  { f: 'CH₄', c: 'C', l: 'H', ord: 1, shape: 'tứ diện đều', ang: '109,5', hy: 'sp³', pr: [2, 3], flat: [[0, 1, 0], [0, -1, 0], [-1, 0, 0], [1, 0, 0]], real: [[0, 1, 0]].concat(cone3(109.47)), lpF: [], lpR: [],
    k: 'Quanh C có 4 cặp electron liên kết, không có cặp chưa liên kết: công thức VSEPR <b>AX₄</b>. Bốn cặp ở xa nhau nhất khi hướng về 4 đỉnh của một <b>tứ diện đều</b>, góc HCH = <b>109,5°</b>, lớn hơn góc 90° của hình viết phẳng. Nguyên tử C lai hóa <b>sp³</b>: 1 AO s trộn với 3 AO p tạo 4 AO lai hóa giống hệt nhau.' },
  { f: 'NH₃', c: 'N', l: 'H', ord: 1, shape: 'chóp tam giác', ang: '107', hy: 'sp³', pr: [1, 2], flat: [[0, -1, 0], [-1, 0, 0], [1, 0, 0]], real: cone3(107), lpF: [[0, 1, 0]], lpR: [[0, 1, 0]],
    k: 'Quanh N có 3 cặp liên kết và 1 cặp chưa liên kết: <b>AX₃E</b>. Bốn cặp electron vẫn hướng về 4 đỉnh tứ diện (N lai hóa <b>sp³</b>), nhưng cặp chưa liên kết chiếm nhiều chỗ hơn nên đẩy mạnh hơn, ép góc HNH xuống <b>107°</b>. Chỉ xét vị trí các nguyên tử thì phân tử có dạng <b>chóp tam giác</b>.' },
  { f: 'H₂O', c: 'O', l: 'H', ord: 1, shape: 'gấp khúc (chữ V)', ang: '104,5', hy: 'sp³', pr: [0, 1], flat: [[-1, 0, 0], [1, 0, 0]], real: pair(104.5), lpF: [[0, 1, 0], [0, -1, 0]], lpR: [[0, 0.54, 0.84], [0, 0.54, -0.84]],
    k: 'Quanh O có 2 cặp liên kết và 2 cặp chưa liên kết: <b>AX₂E₂</b>. Hai cặp chưa liên kết đẩy mạnh nên góc HOH chỉ còn <b>104,5°</b>: phân tử <b>gấp khúc (chữ V)</b>, không thẳng như khi viết H–O–H. O lai hóa <b>sp³</b>. Nhờ gấp khúc mà phân tử nước phân cực.' },
  { f: 'BF₃', c: 'B', l: 'F', ord: 1, shape: 'tam giác phẳng', ang: '120', hy: 'sp²', pr: [1, 2], flat: [[0, 1, 0], [-1, 0, 0], [1, 0, 0]], real: [[0, 1, 0], [-0.866, -0.5, 0], [0.866, -0.5, 0]], lpF: [], lpR: [],
    k: 'Quanh B chỉ có 3 cặp liên kết: <b>AX₃</b>. Ba cặp ở xa nhau nhất khi cùng nằm trong một mặt phẳng, hướng về 3 đỉnh tam giác đều: phân tử <b>tam giác phẳng</b>, góc FBF = <b>120°</b>. B lai hóa <b>sp²</b>: 1 AO s trộn với 2 AO p tạo 3 AO lai hóa.' },
  { f: 'SO₂', c: 'S', l: 'O', ord: 2, shape: 'gấp khúc (chữ V)', ang: '119', hy: 'sp²', pr: [0, 1], flat: [[-1, 0, 0], [1, 0, 0]], real: pair(119), lpF: [[0, 1, 0]], lpR: [[0, 1, 0]],
    k: 'Mỗi liên kết đôi chỉ tính là <b>một vùng electron</b>. Quanh S có 2 vùng liên kết và 1 cặp chưa liên kết: <b>AX₂E</b>. Ba vùng hướng về 3 đỉnh tam giác (S lai hóa <b>sp²</b>), cặp chưa liên kết ép góc OSO xuống khoảng <b>119°</b>: phân tử <b>gấp khúc</b>.' },
  { f: 'CO₂', c: 'C', l: 'O', ord: 2, shape: 'thẳng', ang: '180', hy: 'sp', pr: [0, 1], flat: [[-1, 0, 0], [1, 0, 0]], real: [[-1, 0, 0], [1, 0, 0]], lpF: [], lpR: [],
    k: 'Quanh C có 2 liên kết đôi, tính là 2 vùng electron, không có cặp chưa liên kết: <b>AX₂</b>. Hai vùng ở xa nhau nhất khi nằm về hai phía đối nhau: phân tử <b>thẳng</b>, góc OCO = <b>180°</b>, đúng như khi viết O=C=O. C lai hóa <b>sp</b>: 1 AO s trộn với 1 AO p tạo 2 AO lai hóa.' },
];
Lab.register({
  id: 'vsepr-va-lai-hoa', subject: 'hoa', group: 'Hóa 10 · Chuyên đề: Liên kết hóa học', icon: '🧊', title: 'Mô hình VSEPR và lai hóa', desc: 'Từ công thức viết phẳng trên giấy, cho các cặp electron đẩy nhau để thấy hình dạng thật và góc liên kết của phân tử; trộn AO s với AO p thành AO lai hóa sp, sp², sp³',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { k: 0, go: false, hy: false, show: false }, A = { p: 0, h: 0, key: '' }, G = new T.Group(); G.position.set(0, 5.0, 0); G.scale.setScalar(1.3); wall(root); root.add(G);
    const lb = ctx.label('', V(0, 9.4, 0), 'red'); lb.pri = 4; const la = ctx.label('', V(0, 5.5, 0), ''); la.pri = 3; la.on = false;
    const LEN = 2.5, lg = lobeGeo(1.9, 0.62), hg = lobeGeo(2.3, 0.75), pg = lobeGeo(1.7, 0.6), v = V(), q = V(); let parts = null;
    function scene() { Lab.clearGroup(G); const m = VS[S.k], c = AT[m.c], l = AT[m.l], bm = M(0xd9dde8, 0.4), em = new T.MeshBasicMaterial({ color: 0xffd84a }), nd = m.flat.length + m.lpF.length;
      G.add(ball(c[1], M(c[0], 0.35)));
      const lig = m.flat.map(() => { const at = ball(l[1], M(l[0], 0.35)), bonds = []; for (let j = 0; j < m.ord; j++) { const b = new T.Mesh(new T.CylinderGeometry(0.09, 0.09, 1, 12), bm); bonds.push(b); G.add(b); } G.add(at); return { at, bonds }; });
      const lps = m.lpF.map(() => { const d = [ball(0.1, em), ball(0.1, em)], lobe = new T.Mesh(lg, cloud(0xffd84a, 0.3)); lobe.renderOrder = 4; G.add(d[0], d[1], lobe); return { d, lobe }; });
      const hyb = Array.from({ length: nd }, () => { const o = new T.Mesh(hg, cloud(0x6dc8ff, 0.3)); o.renderOrder = 5; G.add(o); return o; });
      const sAO = ball(1.05, cloud(0xffd84a, 0.3)); sAO.renderOrder = 5; G.add(sAO);
      const pAO = []; for (let i = 0; i < nd - 1; i++) [1, -1].forEach(sg => { const o = new T.Mesh(pg, cloud(PC[i], 0.3)), d = [0, 0, 0]; d[i] = sg; o.quaternion.setFromUnitVectors(UP, V(d[0], d[1], d[2])); o.renderOrder = 5; G.add(o); pAO.push(o); });
      const arc = Array.from({ length: 13 }, () => { const b = ball(0.05, em); G.add(b); return b; });
      parts = { c, lig, lps, hyb, sAO, pAO, arc, dirs: Array.from({ length: nd }, () => V()) }; }
    const side = d => { q.crossVectors(d, ZA); if (q.lengthSq() < 0.01) q.set(0, 1, 0); return q.normalize(); };
    function step(done) { const m = VS[S.k], k = smooth(A.p), pure = smooth(clamp(A.h / 0.25)) * (1 - smooth(clamp((A.h - 0.5) / 0.4))), hb = smooth(clamp((A.h - 0.5) / 0.4)), rc = parts.c[1], D = parts.dirs, n = m.flat.length;
      parts.lig.forEach((L, i) => { mix(m.flat[i], m.real[i], k, v); D[i].copy(v); L.at.position.copy(v).multiplyScalar(LEN); side(v);
        L.bonds.forEach((b, j) => { b.position.copy(v).multiplyScalar(LEN / 2).addScaledVector(q, (j - (m.ord - 1) / 2) * 0.34); b.scale.y = LEN; b.quaternion.setFromUnitVectors(UP, v); }); });
      parts.lps.forEach((L, i) => { mix(m.lpF[i], m.lpR[i], k, v); D[n + i].copy(v); side(v); L.d[0].position.copy(v).multiplyScalar(rc + 0.32).addScaledVector(q, 0.17); L.d[1].position.copy(v).multiplyScalar(rc + 0.32).addScaledVector(q, -0.17);
        L.lobe.quaternion.setFromUnitVectors(UP, v); L.lobe.position.copy(v).multiplyScalar(rc * 0.4); L.lobe.material.opacity = 0.3 * k * (1 - hb); L.lobe.visible = k > 0.02 && hb < 0.98; });
      parts.hyb.forEach((o, i) => { o.quaternion.setFromUnitVectors(UP, D[i]); o.material.opacity = 0.3 * hb; o.visible = hb > 0.02; });
      parts.sAO.material.opacity = 0.3 * pure; parts.sAO.visible = pure > 0.02; parts.pAO.forEach(o => { o.material.opacity = 0.3 * pure; o.visible = pure > 0.02; });
      const a = D[m.pr[0]], b = D[m.pr[1]], bent = m.ang !== '180'; parts.arc.forEach((d, i) => { d.visible = done && bent; if (done && bent) d.position.copy(a).lerp(b, i / 12).normalize().multiplyScalar(1.35); });
      la.on = done; if (done) { if (bent) la.anchor.copy(a).add(b).normalize().multiplyScalar(1.9); else la.anchor.set(0, 1.15, 0); G.updateMatrixWorld(); G.localToWorld(la.anchor); la.el.textContent = m.ang + '°'; } }
    function paint() { const m = VS[S.k], n = m.flat.length, e = m.lpF.length;
      lead(hud, paint, S, VS.map((x, j) => [x.f, () => { S.k = j; S.go = S.hy = S.show = false; A.p = A.h = 0; }, S.k === j ? 'on' : '']), 'Hình dạng phân tử ' + m.f,
        `Công thức Lewis của ${m.f} đang viết phẳng như trên giấy. Quanh nguyên tử ${m.c} có <b>${n} ${m.ord > 1 ? 'liên kết đôi' : 'cặp electron liên kết'}</b>${e ? ` và <b>${e} cặp electron chưa liên kết</b> (chấm vàng)` : ''}. <b>Dự đoán: các cặp electron đẩy nhau ra xa nhất thì phân tử có hình dạng gì? Góc ${m.l + m.c + m.l} bằng bao nhiêu?</b>`, m.k,
        [[S.go ? '↺ Về dạng viết phẳng' : '▶ Cho các cặp electron đẩy nhau', () => { S.go = !S.go; if (!S.go) S.hy = false; }, 'pri'], S.go && [S.hy ? 'Ẩn AO lai hóa' : '🫧 Trộn AO thành AO lai hóa', () => { S.hy = !S.hy; }]]); }
    ctx.view([0, 6.3, 21], [0, 5.3, 0], { min: 5, max: 60 });
    ui.title(P, 'Mô hình VSEPR và lai hóa', 'Hóa 10 · Chuyên đề: Liên kết hóa học');
    ui.p(P, '<b>Mô hình VSEPR</b> (sự đẩy giữa các cặp electron hóa trị): các cặp electron quanh nguyên tử trung tâm đẩy nhau nên phân bố xa nhau nhất có thể. Viết công thức AXₙEₘ: n là số nguyên tử X liên kết với nguyên tử trung tâm A, m là số cặp electron chưa liên kết của A. Liên kết đôi, liên kết ba chỉ tính là một vùng electron.');
    ui.p(P, 'Lực đẩy giảm dần: cặp chưa liên kết – cặp chưa liên kết &gt; cặp chưa liên kết – cặp liên kết &gt; cặp liên kết – cặp liên kết. Vì thế góc liên kết giảm dần từ CH₄ đến NH₃ rồi H₂O.');
    ui.p(P, '<b>Lai hóa orbital</b>: các AO của cùng một nguyên tử tổ hợp lại thành các AO lai hóa giống nhau về hình dạng và năng lượng, chỉ khác hướng. sp: 2 AO, góc 180°; sp²: 3 AO, góc 120°; sp³: 4 AO, góc 109,5°.');
    ui.note(P, 'Chỉ vẽ cặp electron chưa liên kết của nguyên tử trung tâm. SO₂ vẽ theo công thức có hai liên kết đôi; nếu viết theo quy tắc octet (một liên kết đôi, một liên kết cho – nhận) thì quanh S vẫn có 3 vùng electron. Hình AO chỉ minh họa hình dạng và hướng, không đúng tỉ lệ; thùy nhỏ phía sau của AO lai hóa không vẽ.');
    Lab.details(P, ANS, VS.map(m => `<b>${m.f}</b>: ${m.shape}, góc ${m.ang}°, lai hóa ${m.hy}`).join('<br>'));
    paint();
    return { hudOnly: true, update(dt) { const key = '' + S.k; if (key !== A.key) { A.key = key; scene(); } const m = VS[S.k], nd = m.flat.length + m.lpF.length;
      A.p = clamp(A.p + (S.go ? dt / 2.4 : -dt)); A.h = clamp(A.h + (S.hy ? dt / 4 : -dt / 0.6)); const done = S.go && A.p >= 1; if (done) G.rotation.y += dt * 0.25; else if (!S.go) G.rotation.y = 0; step(done);
      lb.el.textContent = !S.go ? m.f + ' viết phẳng trên giấy' : !done ? 'Các cặp electron đẩy nhau ra xa nhất' : !S.hy ? m.f + ': ' + m.shape + ' · góc ' + m.l + m.c + m.l + ' = ' + m.ang + '°' : A.h < 0.5 ? 'Nguyên tử ' + m.c + ': 1 AO s và ' + (nd - 1) + ' AO p' : nd + ' AO lai hóa ' + m.hy + ' hướng về ' + (nd === 4 ? '4 đỉnh tứ diện' : nd === 3 ? '3 đỉnh tam giác đều' : 'hai phía đối nhau'); } };
  },
});

/* =====================================================================
   PHÓNG XẠ VÀ PHẢN ỨNG HẠT NHÂN
   ===================================================================== */
const rng = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const RN = a => a > 40 ? [0.17, 0.215 * Math.cbrt(a)] : [0.32, 0.36 * Math.cbrt(a)];   // [bán kính nucleon, bán kính hạt nhân]
const wv = V();
/* n điểm rải trong hình cầu bán kính R rồi đẩy nhẹ cho đỡ chồng lên nhau */
const clus = (n, R, rn, sd) => { const r = rng(sd), a = []; while (a.length < n) { const p = V(r() * 2 - 1, r() * 2 - 1, r() * 2 - 1); if (p.lengthSq() <= 1) a.push(p.multiplyScalar(R)); }
  const d = rn * (rn > 0.2 ? 1.9 : 1.6); for (let it = 0; it < 30; it++) for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { wv.subVectors(a[i], a[j]); const l = wv.length() || 1e-3; if (l < d) { wv.multiplyScalar((d - l) / l / 2); a[i].add(wv); a[j].sub(wv); } } return a; };
const ext = pts => Math.max.apply(null, pts.map(p => p.length()));
const types = (n, z, sd) => { const r = rng(sd), a = Array.from({ length: n }, (_, i) => i < z ? 1 : 0); for (let i = n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
/* kí hiệu hạt nhân: số khối ở trên, điện tích ở dưới, bên trái kí hiệu */
const nuc = (a, z, sym, s, col, pre) => { const g = new T.Group(), S0 = Lab.textSprite(sym, { size: s, color: col }), sa = Lab.textSprite('' + a, { size: s * 0.55, color: col }), sz = Lab.textSprite('' + z, { size: s * 0.55, color: col }), ws = S0.scale.x, xl = -ws / 2 + 0.27 * s;
  sa.position.set(xl - sa.scale.x / 2, 0.3 * s, 0); sz.position.set(xl - sz.scale.x / 2, -0.3 * s, 0); g.add(S0, sa, sz); let l = -xl + Math.max(sa.scale.x, sz.scale.x) - 0.1 * s;
  if (pre) { const p = Lab.textSprite(pre, { size: s, color: col }); p.position.set(-l - p.scale.x / 2 + 0.2 * s, 0, 0); g.add(p); l += p.scale.x - 0.3 * s; }
  return { g, l, r: ws / 2 - 0.1 * s }; };
const HE = '<sup>4</sup><sub>2</sub>He';
const NR = [
  { n: 'Phóng xạ α', b: '▶ Cho hạt nhân phóng xạ', dur: 4.5, tt: 'Phóng xạ α của uranium-238', cap: ['Hạt nhân uranium-238 không bền', 'Hạt nhân phát ra một hạt α', 'Hạt nhân con là nguyên tố nào?', 'U-238 → Th-234 + α'],
    q: `Hạt nhân <sup>238</sup><sub>92</sub>U không bền, tự phát ra một hạt α (chính là hạt nhân ${HE}). <b>Dự đoán: hạt nhân con có số khối và số proton bằng bao nhiêu? Đó là nguyên tố nào, đứng ở ô nào so với uranium trong bảng tuần hoàn?</b>`,
    c: `<b>Bảo toàn số khối:</b> 238 = 234 + 4. <b>Bảo toàn điện tích:</b> 92 = 90 + 2. Hạt nhân con là <b><sup>234</sup><sub>90</sub>Th</b> (thorium), <b>lùi 2 ô</b> trong bảng tuần hoàn. Phóng xạ tự nhiên xảy ra tự phát, không phụ thuộc nhiệt độ, áp suất hay việc nguyên tố ở dạng đơn chất hay hợp chất.` },
  { n: 'Phóng xạ β⁻', b: '▶ Cho hạt nhân phóng xạ', dur: 4.5, tt: 'Phóng xạ β⁻ của carbon-14', cap: ['Hạt nhân carbon-14 không bền', 'Một neutron biến thành proton, phát ra electron', 'Hạt nhân con là nguyên tố nào?', 'C-14 → N-14 + β⁻'],
    q: 'Trong hạt nhân <sup>14</sup><sub>6</sub>C, một neutron biến thành proton và phát ra một electron (hạt β⁻, kí hiệu <sup>0</sup><sub>−1</sub>e). <b>Dự đoán: số khối có thay đổi không? Số proton thay đổi thế nào? Hạt nhân con là nguyên tố nào?</b>',
    c: '<b>Bảo toàn số khối:</b> 14 = 14 + 0. <b>Bảo toàn điện tích:</b> 6 = 7 + (−1). Hạt nhân con là <b><sup>14</sup><sub>7</sub>N</b> (nitrogen), <b>tiến 1 ô</b> trong bảng tuần hoàn. Carbon-14 có chu kì bán rã khoảng 5 730 năm: đo lượng C-14 còn lại trong gỗ, xương, vải… để <b>xác định niên đại cổ vật</b>.' },
  { n: 'Phóng xạ γ', b: '▶ Cho hạt nhân phát tia γ', dur: 4.5, tt: 'Phóng xạ γ của technetium-99m', cap: ['Hạt nhân technetium-99m đang dư năng lượng', 'Hạt nhân phát ra tia γ', 'Hạt nhân sau khi phát tia γ là gì?', 'Vẫn là Tc-99, chỉ giảm năng lượng'],
    q: 'Hạt nhân <sup>99m</sup><sub>43</sub>Tc đang ở trạng thái kích thích (dư năng lượng). Nó phát ra tia γ là sóng điện từ, không mang điện và không có khối lượng. <b>Dự đoán: sau khi phát tia γ, số khối và số proton có thay đổi không? Nguyên tố có đổi không?</b>',
    c: 'Tia γ có số khối 0 và điện tích 0 nên hạt nhân <b>giữ nguyên số khối và số proton</b>: vẫn là <b><sup>99</sup><sub>43</sub>Tc</b>, chỉ chuyển về mức năng lượng thấp hơn. Tia γ đâm xuyên rất mạnh; Tc-99m (chu kì bán rã khoảng 6 giờ) được đưa vào cơ thể để <b>chụp hình chẩn đoán bệnh</b>.' },
  { n: 'Bắn phá hạt nhân', b: '▶ Bắn hạt α vào nitrogen', dur: 6, tt: 'Phản ứng hạt nhân nhân tạo đầu tiên (1919)', cap: ['Hạt α bay tới hạt nhân nitrogen-14', 'Hạt α nhập vào hạt nhân, một proton bật ra', 'Hạt nhân mới là nguyên tố nào?', 'N-14 + α → O-17 + proton'],
    q: `Năm 1919, Rutherford bắn hạt α vào khí nitrogen và thu được proton: <sup>14</sup><sub>7</sub>N + ${HE} → ? + <sup>1</sup><sub>1</sub>H. <b>Dự đoán: hạt nhân mới có số khối và số proton bằng bao nhiêu? Đó là nguyên tố nào?</b>`,
    c: '<b>Bảo toàn số khối:</b> 14 + 4 = 17 + 1. <b>Bảo toàn điện tích:</b> 7 + 2 = 8 + 1. Hạt nhân mới là <b><sup>17</sup><sub>8</sub>O</b>: nitrogen đã biến thành oxygen. Phản ứng hạt nhân làm <b>biến đổi nguyên tố</b>, điều mà phản ứng hóa học không làm được vì phản ứng hóa học chỉ thay đổi lớp vỏ electron.' },
  { n: 'Phân hạch', b: '▶ Bắn neutron vào uranium', dur: 7, tt: 'Phân hạch uranium-235', cap: ['Một neutron chậm bay tới hạt nhân uranium-235', 'Hạt nhân vỡ thành hai mảnh và 3 neutron', 'Mảnh bên trái là hạt nhân nào?', 'U-235 + n → Ba-141 + Kr-92 + 3n'],
    q: 'Một neutron chậm bắn vào hạt nhân <sup>235</sup><sub>92</sub>U làm nó vỡ thành hai mảnh và 3 neutron: <sup>235</sup><sub>92</sub>U + <sup>1</sup><sub>0</sub>n → ? + <sup>92</sup><sub>36</sub>Kr + 3<sup>1</sup><sub>0</sub>n. <b>Dự đoán: mảnh còn lại có số khối và số proton bằng bao nhiêu? Ba neutron sinh ra có thể gây ra điều gì tiếp theo?</b>',
    c: '<b>Bảo toàn số khối:</b> 235 + 1 = 141 + 92 + 3. <b>Bảo toàn điện tích:</b> 92 + 0 = 56 + 36 + 0. Mảnh còn lại là <b><sup>141</sup><sub>56</sub>Ba</b>. Các neutron sinh ra bắn tiếp vào những hạt nhân U-235 khác tạo <b>phản ứng dây chuyền</b>, tỏa năng lượng rất lớn, được dùng trong <b>nhà máy điện hạt nhân</b>.' },
];
Lab.register({
  id: 'phong-xa-va-phan-ung-hat-nhan', subject: 'hoa', group: 'Hóa 10 · Chuyên đề: Phản ứng hạt nhân', icon: '☢️', title: 'Phóng xạ và phản ứng hạt nhân', desc: 'Hạt nhân phát ra hạt α, β⁻, tia γ, bị hạt α bắn phá hoặc vỡ đôi; dùng bảo toàn số khối và điện tích để tìm hạt nhân tạo thành',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { k: 0, go: false, show: false }, A = { p: 0, t: 0, key: '' }, G = new T.Group(); G.position.set(0, 5.9, 0); wall(root); root.add(G);
    const lb = ctx.label('', V(0, 9.7, 0), 'red'); lb.pri = 4; const sg = new T.SphereGeometry(1, 14, 10), YE = -2.95; let sc = null, mp, mn;
    const nb = (ty, rn) => { const m = new T.Mesh(sg, ty ? mp : mn); m.scale.setScalar(rn); G.add(m); return m; };
    const tag = (s, size = 0.36, col = '#cfd6ea') => txt(G, s, 0, 0, size, col, 0.4);
    const names = (a, b) => [tag(a), tag('?', 0.7, '#ffd84a'), tag(b, 0.36, '#7fe0a0')];
    /* phương trình: số hạng ẩn hiện dấu ? cho tới khi bấm kết luận */
    function eq(terms, s = 0.8) { const it = terms.map(e => { if (typeof e === 'string') { const sp = Lab.textSprite(e, { size: s, color: '#cfd6ea' }), w = sp.scale.x / 2 - 0.1 * s; return { o: sp, l: w, r: w }; }
        const n = nuc(e.A, e.Z, e.sym, s, e.hide ? '#7fe0a0' : '#ffffff', e.pre), o = { o: n.g, l: n.l, r: n.r }; if (e.hide) o.q = Lab.textSprite('?', { size: s * 1.2, color: '#ffd84a' }); return o; });
      const gap = 0.16 * s, W = it.reduce((a, i) => a + i.l + i.r, 0) + gap * (it.length - 1), hid = []; let x = -W / 2;
      it.forEach(i => { x += i.l; i.o.position.set(x, YE, 0.2); G.add(i.o); if (i.q) { i.q.position.set(x + (i.r - i.l) / 2, YE, 0.2); G.add(i.q); hid.push(i); } x += i.r + gap; });
      return show => hid.forEach(i => { i.o.visible = show; i.q.visible = !show; }); }
    /* năm ô liền nhau của bảng tuần hoàn: ô vàng là hạt nhân mẹ, ô xanh là hạt nhân con */
    function strip(z0, syms, pi, ci, note) { const y = 2.6, X = i => (i - 2) * 1.15; syms.forEach((sy, i) => { G.add(Lab.box(1.05, 0.95, 0.06, M(0x24345e, 0.8), X(i), y, -0.3)); txt(G, '' + (z0 + i), X(i) - 0.26, y + 0.26, 0.27, '#9fb0d8', -0.2); txt(G, sy, X(i) + 0.06, y - 0.08, 0.46, '#ffffff', -0.2); });
      const f = (i, col) => { const m = Lab.box(1.19, 1.09, 0.04, new T.MeshBasicMaterial({ color: col }), X(i), y, -0.36); G.add(m); return m; }, fp = f(pi, 0xffd84a), fc = f(ci, 0x7fe0a0), tn = txt(G, note, 0, y, 0.38, '#7fe0a0'); tn.position.x = X(4) + 0.75 + tn.scale.x / 2;
      const th = txt(G, 'bảng tuần hoàn', 0, y, 0.3, '#9fb0d8'); th.position.x = X(0) - 0.75 - th.scale.x / 2;
      return show => { fc.visible = show; tn.visible = show; fp.visible = !(show && ci === pi); }; }
    const put = (ns, x, y, a, b, c) => { ns.forEach(n => n.position.set(x, y, 0.4)); ns[0].visible = a; ns[1].visible = b; ns[2].visible = c; };
    const B = [
      function alpha() { const [rn, R] = RN(238), X0 = -2.4, pts = clus(238, R, rn, 7).sort((a, b) => b.x - a.x), ty = [1, 1, 0, 0].concat(types(234, 90, 11)), ms = pts.map((p, i) => nb(ty[i], rn)), off = [V(0.17, 0.13, 0), V(-0.17, 0.13, 0), V(0, -0.13, 0.17), V(0, -0.13, -0.17)];
        const ns = names('U-238 · 92 p · 146 n', 'Th-234 · 90 p · 144 n'), la = tag('hạt α', 0.38, '#ffd84a'), E = eq([{ A: 238, Z: 92, sym: 'U' }, '→', { A: 234, Z: 90, sym: 'Th', hide: 1 }, '+', { A: 4, Z: 2, sym: 'He' }]), ST = strip(88, ['Ra', 'Ac', 'Th', 'Pa', 'U'], 4, 2, '← lùi 2 ô');
        return (p, show, t) => { const u = smooth(clamp((p - 0.25) / 0.75)), sh = p > 0 && p < 0.25 ? Math.sin(t * 45) * 0.04 : 0, xb = X0 + sh - 0.3 * u, cx = X0 + R + u * (6.3 - X0 - R), k = smooth(clamp(u * 4)), out = p > 0.3;
          ms.forEach((m, i) => { const o = pts[i]; if (i < 4) m.position.set(lerp(xb + o.x, cx + off[i].x, k), lerp(o.y, off[i].y, k), lerp(o.z, off[i].z, k)); else m.position.set(xb + o.x, o.y, o.z); });
          put(ns, xb, -R - 0.75, !out, out && !show, out && show); la.visible = u > 0.2; la.position.set(cx, 0.8, 0.4); E(show); ST(show); }; },
      function beta() { const [rn, R0] = RN(14), X0 = -2.4, pts = clus(14, R0, rn, 3).sort((a, b) => b.x - a.x), R = ext(pts) + rn, ty = [0].concat(types(13, 6, 5)), ms = pts.map((p, i) => nb(ty[i], rn)), el = ball(0.12, M(0x6dc8ff, 0.4)); G.add(el);
        const ns = names('C-14 · 6 p · 8 n', 'N-14 · 7 p · 7 n'), le = tag('electron (β⁻)', 0.38, '#6dc8ff'), E = eq([{ A: 14, Z: 6, sym: 'C' }, '→', { A: 14, Z: 7, sym: 'N', hide: 1 }, '+', { A: 0, Z: '−1', sym: 'e' }]), ST = strip(5, ['B', 'C', 'N', 'O', 'F'], 1, 2, '→ tiến 1 ô');
        return (p, show) => { const out = p >= 0.3, u = clamp((p - 0.3) / 0.7), bump = out ? Math.max(0, 1 - Math.abs((p - 0.36) / 0.06)) : 0;
          ms.forEach((m, i) => m.position.set(X0 + pts[i].x, pts[i].y, pts[i].z)); ms[0].material = out ? mp : mn; ms[0].scale.setScalar(rn * (1 + 0.5 * bump));
          el.visible = out; el.position.set(lerp(X0 + pts[0].x + rn, 6.4, u), lerp(pts[0].y, 0.9, u), 0.3); le.visible = out && u > 0.15; le.position.set(Math.min(el.position.x, 5.4), el.position.y + 0.6, 0.4);
          put(ns, X0, -R - 0.6, !out, out && !show, out && show); E(show); ST(show); }; },
      function gamma() { const [rn, R] = RN(99), X0 = -2.4, pts = clus(99, R, rn, 9), ty = types(99, 43, 13), ms = pts.map((p, i) => nb(ty[i], rn)), halo = ball(R + 0.5, tm(0xffd84a, 0.2)); G.add(halo);
        const wm = new T.MeshBasicMaterial({ color: 0x7fe0a0 }), wave = Array.from({ length: 40 }, () => { const b = ball(0.06, wm); G.add(b); return b; });
        const ns = names('Tc-99m · 43 p · 56 n', 'Tc-99 · 43 p · 56 n'), lg = tag('tia γ', 0.38, '#7fe0a0'), E = eq([{ A: '99m', Z: 43, sym: 'Tc' }, '→', { A: 99, Z: 43, sym: 'Tc', hide: 1 }, '+', 'γ']), ST = strip(41, ['Nb', 'Mo', 'Tc', 'Ru', 'Rh'], 2, 2, 'vẫn ở ô cũ');
        return (p, show, t) => { const u = smooth(clamp((p - 0.1) / 0.4)), uu = clamp((p - 0.1) / 0.9), sh = Math.sin(t * 38) * 0.05 * (1 - u), xh = X0 + R + 0.3 + uu * 9.4, out = p > 0.45;
          ms.forEach((m, i) => m.position.set(X0 + sh + pts[i].x, pts[i].y + Math.cos(t * 31 + i) * 0.03 * (1 - u), pts[i].z)); halo.position.set(X0 + sh, 0, 0); halo.material.opacity = (0.16 + 0.06 * Math.sin(t * 6)) * (1 - u); halo.visible = u < 0.98;
          wave.forEach((b, j) => { const s = j / 39, x = xh - 2.8 * s; b.visible = p > 0.1 && x > X0 + R + 0.25 && x < 7.2; b.position.set(x, 0.36 * Math.sin(x * 6.5) * Math.sin(Math.PI * s), 0.3); });
          lg.visible = p > 0.2 && xh < 9.5; lg.position.set(Math.min(xh - 1.4, 5.6), 0.95, 0.4); put(ns, X0, -R - 0.75, !out, out && !show, out && show); E(show); ST(show); }; },
      function bomb() { const [rn, R0] = RN(14), X0 = 0.9, pts = clus(14, R0, rn, 3).sort((a, b) => b.x - a.x), R = ext(pts) + rn, ty = [1].concat(types(13, 6, 5)), ms = pts.map((p, i) => nb(ty[i], rn));
        const at = [V(-R + 0.05, 0.27, 0.14), V(-R + 0.05, -0.27, -0.14), V(-R - 0.3, 0.06, -0.27), V(-R - 0.3, -0.06, 0.27)], al = [1, 1, 0, 0].map(q => nb(q, rn));
        const ns = names('N-14 · 7 p · 7 n', 'O-17 · 8 p · 9 n'), la = tag('hạt α', 0.38, '#ffd84a'), lp = tag('proton', 0.38, '#ff9a8a'), E = eq([{ A: 14, Z: 7, sym: 'N' }, '+', { A: 4, Z: 2, sym: 'He' }, '→', { A: 17, Z: 8, sym: 'O', hide: 1 }, '+', { A: 1, Z: 1, sym: 'H' }]);
        return (p, show, t) => { const a = clamp(p / 0.4), u = smooth(clamp((p - 0.55) / 0.45)), sh = p > 0.4 && p < 0.55 ? Math.sin(t * 45) * 0.05 : 0, dx = -7 * (1 - a), out = p >= 0.55;
          ms.forEach((m, i) => m.position.set(X0 + sh + pts[i].x, pts[i].y, pts[i].z)); al.forEach((m, i) => m.position.set(X0 + sh + at[i].x + dx, at[i].y, at[i].z));
          ms[0].position.set(lerp(X0 + pts[0].x, X0 + 5.3, u), lerp(pts[0].y, 1.7, u), pts[0].z); la.visible = p < 0.4; la.position.set(X0 - R - 0.15 + dx, 0.85, 0.4); lp.visible = u > 0.25; lp.position.set(ms[0].position.x, ms[0].position.y + 0.6, 0.4);
          put(ns, X0, -R - 0.6, p < 0.4, out && !show, out && show); E(show); }; },
      function fiss() { const [rn, R] = RN(235), pts = clus(235, R, rn, 21), idx = pts.map((_, i) => i).sort((a, b) => Math.abs(pts[a].x) - Math.abs(pts[b].x)), rest = idx.slice(3).sort((a, b) => pts[a].x - pts[b].x);
        const RB = RN(141)[1], RK = RN(92)[1], tb = clus(141, RB, rn, 5).sort((a, b) => a.x - b.x), tk = clus(92, RK, rn, 8).sort((a, b) => a.x - b.x), tyb = [0].concat(types(140, 56, 2)), tyk = types(92, 36, 4);
        const CB = V(-3.5, -0.1, 0), CK = V(3.4, 0.2, 0), FD = [V(-0.9, 2.55, 0), V(0.5, 2.95, 0), V(1.8, 2.5, 0)], N = [];
        rest.slice(0, 140).forEach((i, j) => N.push({ m: nb(tyb[j + 1], rn), o: pts[i], d: tb[j + 1].add(CB) })); rest.slice(140).forEach((i, j) => N.push({ m: nb(tyk[j], rn), o: pts[i], d: tk[j].add(CK) })); idx.slice(0, 3).forEach((i, j) => N.push({ m: nb(0, rn), o: pts[i], d: FD[j], f: 1 }));
        const inc = { m: nb(0, rn), o: V(-R - 0.12, 0, 0), d: tb[0].add(CB) }; N.push(inc);
        const n0 = tag('U-235 · 92 p · 143 n'), nq = tag('?', 0.7, '#ffd84a'), n1 = tag('Ba-141 · 56 p · 85 n', 0.36, '#7fe0a0'), nk = tag('Kr-92 · 36 p · 56 n'), ln = tag('neutron', 0.38, '#cfd6ea'), l3 = tag('3 neutron', 0.38, '#cfd6ea');
        const E = eq([{ A: 235, Z: 92, sym: 'U' }, '+', { A: 1, Z: 0, sym: 'n' }, '→', { A: 141, Z: 56, sym: 'Ba', hide: 1 }, '+', { A: 92, Z: 36, sym: 'Kr' }, '+', { A: 1, Z: 0, sym: 'n', pre: '3' }]);
        return (p, show, t) => { const a = clamp(p / 0.2), e = smooth(clamp((p - 0.2) / 0.2)), u = smooth(clamp((p - 0.4) / 0.6)), uf = smooth(clamp((p - 0.4) / 0.3)), sh = p > 0.2 && p < 0.4 ? Math.sin(t * 45) * 0.04 : 0;
          N.forEach(r => { const k = r.f ? uf : u; r.m.position.set(lerp(r.o.x * (1 + 0.3 * e) + sh, r.d.x, k), lerp(r.o.y * (1 - 0.12 * e), r.d.y, k), lerp(r.o.z * (1 - 0.12 * e), r.d.z, k)); }); if (p < 0.2) inc.m.position.set(inc.o.x - 7 * (1 - a), 0, 0);
          ln.visible = p < 0.2; ln.position.set(inc.m.position.x, 0.6, 0.4); l3.visible = uf > 0.7; l3.position.set(3.4, 2.55, 0.4); n0.visible = p < 0.4; n0.position.set(0, -R - 0.75, 0.4);
          const sp = u > 0.5; nq.visible = sp && !show; n1.visible = sp && show; nq.position.set(CB.x, -RB - 0.95, 0.4); n1.position.copy(nq.position); nk.visible = sp; nk.position.set(CK.x, 0.2 - RK - 0.75, 0.4); E(show); }; },
    ];
    function paint() { const d = NR[S.k]; lead(hud, paint, S, NR.map((x, j) => [x.n, () => { S.k = j; S.go = S.show = false; A.p = 0; }, S.k === j ? 'on' : '']), d.tt, d.q, d.c, [[S.go ? '↺ Làm lại' : d.b, () => { S.go = !S.go; A.p = 0; }, 'pri']]); }
    ctx.view([0, 6.3, 21], [0, 5.3, 0], { min: 5, max: 60 });
    ui.title(P, 'Phóng xạ và phản ứng hạt nhân', 'Hóa 10 · Chuyên đề: Phản ứng hạt nhân');
    ui.p(P, '<b>Phản ứng hạt nhân</b> là sự biến đổi hạt nhân nguyên tử này thành hạt nhân nguyên tử khác. <b>Phóng xạ tự nhiên</b> là hiện tượng hạt nhân không bền tự phát ra tia phóng xạ (α, β, γ). <b>Phóng xạ nhân tạo</b> và các phản ứng hạt nhân khác xảy ra khi dùng hạt α, neutron… bắn vào hạt nhân.');
    ui.p(P, 'Trong mọi phản ứng hạt nhân, <b>tổng số khối</b> và <b>tổng điện tích</b> của các hạt trước và sau phản ứng bằng nhau. Dùng hai định luật bảo toàn này để tìm hạt còn thiếu trong phương trình.');
    P.append(Lab.h('div', { class: 'legend', html: '<span><i style="background:#ff5a4a"></i>Proton</span><span><i style="background:#c3cbdf"></i>Neutron</span><span><i style="background:#6dc8ff"></i>Electron</span>' }));
    ui.note(P, 'Hạt nhân được vẽ phóng to rất nhiều lần; vị trí từng proton, neutron chỉ để minh họa. Trong phóng xạ β⁻ còn sinh ra một hạt phản neutrino, không vẽ ở đây. Uranium-235 có nhiều cách vỡ khác nhau; đây là một cách thường gặp.');
    Lab.details(P, ANS, `<sup>238</sup><sub>92</sub>U → <sup>234</sup><sub>90</sub>Th + ${HE}<br><sup>14</sup><sub>6</sub>C → <sup>14</sup><sub>7</sub>N + <sup>0</sup><sub>−1</sub>e<br><sup>99m</sup><sub>43</sub>Tc → <sup>99</sup><sub>43</sub>Tc + γ<br><sup>14</sup><sub>7</sub>N + ${HE} → <sup>17</sup><sub>8</sub>O + <sup>1</sup><sub>1</sub>H<br><sup>235</sup><sub>92</sub>U + <sup>1</sup><sub>0</sub>n → <sup>141</sup><sub>56</sub>Ba + <sup>92</sup><sub>36</sub>Kr + 3<sup>1</sup><sub>0</sub>n`);
    paint();
    return { hudOnly: true, update(dt) { A.t += dt; const d = NR[S.k]; if (S.go && A.p < 1) A.p = Math.min(1, A.p + dt / d.dur); const key = '' + S.k; if (key !== A.key) { A.key = key; Lab.clearGroup(G); mp = M(0xff5a4a, 0.45); mn = M(0xc3cbdf, 0.45); sc = B[S.k](); }
      sc(S.go ? A.p : 0, S.show, A.t); lb.el.textContent = !S.go ? d.cap[0] : A.p < 1 ? d.cap[1] : S.show ? d.cap[3] : d.cap[2]; } };
  },
});
})();
