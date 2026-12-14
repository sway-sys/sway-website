/* Toán 9 – tỉ số lượng giác, đường tròn, góc với đường tròn, tứ giác nội tiếp, cung và quạt tròn, phép quay */
(function () {
'use strict';
const { clamp } = Lab.u, { tx } = Lab.k6, { C, fm, pg, sg, dot, ang, arc, vlab, len, cen } = Lab.km, { sim } = Lab.km9;
const D2R = Math.PI / 180, pol = (o, r, deg) => [o[0] + r * Math.cos(deg * D2R), o[1] + r * Math.sin(deg * D2R)];
const rot = (p, o, deg) => { const c = Math.cos(deg * D2R), s = Math.sin(deg * D2R), dx = p[0] - o[0], dy = p[1] - o[1]; return [o[0] + dx * c - dy * s, o[1] + dx * s + dy * c]; };
const circ = (x, o, r, col, lw = 4, fill) => { x.beginPath(); x.arc(o[0], o[1], r, 0, 7); if (fill) { x.fillStyle = fill; x.fill(); } if (col) { x.strokeStyle = col; x.lineWidth = lw; x.stroke(); } };
const rmark = (x, p, a, b, s = 22, col = C.w) => { const u = [a[0] - p[0], a[1] - p[1]], v = [b[0] - p[0], b[1] - p[1]], lu = Math.hypot(u[0], u[1]) || 1, lv = Math.hypot(v[0], v[1]) || 1, U = [u[0] / lu * s, u[1] / lu * s], W = [v[0] / lv * s, v[1] / lv * s]; x.beginPath(); x.moveTo(p[0] + U[0], p[1] + U[1]); x.lineTo(p[0] + U[0] + W[0], p[1] + U[1] + W[1]); x.lineTo(p[0] + W[0], p[1] + W[1]); x.strokeStyle = col; x.lineWidth = 3; x.stroke(); };
const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], off = (p, c, k) => { const d = [p[0] - c[0], p[1] - c[1]], l = Math.hypot(d[0], d[1]) || 1; return [p[0] + d[0] / l * k, p[1] + d[1] / l * k]; };
const QUAY = 'Quay hình';
Lab.km9.geo = { pol, rot, circ, rmark, mid, off };

/* ---------- Vị trí tương đối của đường thẳng và đường tròn ---------- */
sim('duong-thang-duong-tron', 'Đường tròn', '⭕', 'Đường thẳng và đường tròn', 'Kéo đường thẳng lại gần hoặc ra xa tâm: so sánh khoảng cách d với bán kính R để biết số điểm chung, khi nào là tiếp tuyến', E => {
  const { S, x } = E; Object.assign(S, { R: 3, dd: 2 }); const O = [400, 300], U = 50;
  const k = () => S.dd < S.R ? 0 : S.dd === S.R ? 1 : 2;
  return { tt: 'Đường thẳng và đường tròn có mấy điểm chung?',
    q: 'Đường tròn (O; R) và đường thẳng a; d là khoảng cách từ O đến a (độ dài OH). <b>Dự đoán: chỉ cần so sánh d với R, ta có biết được số điểm chung không? Khi nào đường thẳng chỉ chạm đường tròn tại đúng một điểm?</b>',
    c: () => [`d = ${fm(S.dd, 2)} &lt; R = ${fm(S.R)}: đường thẳng <b>cắt</b> đường tròn tại <b>hai điểm</b> A, B. H là trung điểm của dây AB và AB = 2√(R² − d²) ≈ ${fm(2 * Math.sqrt(S.R * S.R - S.dd * S.dd), 2)}.`, `d = R = ${fm(S.R)}: đường thẳng <b>tiếp xúc</b> với đường tròn, chỉ có <b>một điểm chung</b> H. Đường thẳng là <b>tiếp tuyến</b>, H là tiếp điểm, và tiếp tuyến <b>vuông góc với bán kính</b> OH tại tiếp điểm.`, `d = ${fm(S.dd, 2)} &gt; R = ${fm(S.R)}: đường thẳng và đường tròn <b>không giao nhau</b>, không có điểm chung.`][k()] + ' Tóm lại: d &lt; R cắt nhau; d = R tiếp xúc; d &gt; R không giao nhau.',
    extra: () => [E.sl('Khoảng cách d từ O đến đường thẳng', 0, 5.5, 0.25, 'dd'), E.sl('Bán kính R', 2, 4, 0.5, 'R')],
    top: () => `d = ${fm(S.dd, 2)} · R = ${fm(S.R)} · số điểm chung: ${2 - k()}`,
    draw() { const r = S.R * U, hx = O[0] + S.dd * U, H = [hx, O[1]]; circ(x, O, r, C.b, 5, 'rgba(111,182,255,.10)'); sg(x, [hx, 30], [hx, 550], C.y, 5); tx(x, 'a', hx + 22, 50, 28, C.y, 'center', 800);
      if (S.dd) { sg(x, O, H, C.r, 4, [10, 8]); tx(x, 'd', (O[0] + hx) / 2, O[1] + 26, 28, C.r, 'center', 800); rmark(x, H, O, [hx, 30], 18); }
      if (k() === 0) { const h = Math.sqrt(S.R * S.R - S.dd * S.dd) * U, A = [hx, O[1] - h], B = [hx, O[1] + h]; sg(x, O, A, C.w, 3); tx(x, 'R', (O[0] + A[0]) / 2 - 16, (O[1] + A[1]) / 2 - 16, 26, C.w, 'center', 700); dot(x, A, 10, C.w); dot(x, B, 10, C.w); tx(x, 'A', A[0] + 26, A[1] - 18, 28, C.w, 'center', 800); tx(x, 'B', B[0] + 26, B[1] + 18, 28, C.w, 'center', 800); }
      else { const A = pol(O, r, -120); sg(x, O, A, C.w, 3); const m = mid(O, A); tx(x, 'R', m[0] - 20, m[1] + 8, 26, C.w, 'center', 700); }
      dot(x, O, 8, C.w); tx(x, 'O', O[0] - 22, O[1] - 20, 28, C.w, 'center', 800); dot(x, H, 9, C.r); tx(x, 'H', hx + 24, O[1] + 24, 28, C.r, 'center', 800);
      const L = 880; tx(x, 'd = ' + fm(S.dd, 2), L, 150, 36, C.r, 'left', 800); tx(x, 'R = ' + fm(S.R), L, 204, 36, C.w, 'left', 800); if (S.show) { tx(x, ['d < R', 'd = R', 'd > R'][k()], L, 290, 36, C.y, 'left', 800); tx(x, ['cắt nhau', 'tiếp xúc nhau', 'không giao nhau'][k()], L, 340, 32, C.y, 'left', 700); } },
    p: 'Vị trí tương đối của đường thẳng và đường tròn được quyết định bởi khoảng cách d từ tâm đến đường thẳng so với bán kính R.',
    ans: 'd &lt; R: cắt nhau (2 điểm chung). d = R: tiếp xúc (1 điểm chung, đường thẳng là tiếp tuyến). d &gt; R: không giao nhau.<br>R = 3, d = 2: AB = 2√5 ≈ 4,47.' };
});

/* ---------- Vị trí tương đối của hai đường tròn ---------- */
sim('hai-duong-tron', 'Đường tròn', '♾️', 'Vị trí tương đối của hai đường tròn', 'Kéo tâm đường tròn thứ hai và đổi hai bán kính: so sánh khoảng cách hai tâm với tổng và hiệu hai bán kính để biết số điểm chung', E => {
  const { S, x } = E; Object.assign(S, { R: 3, r: 2, dd: 6.5 }); const O = [330, 300], U = 42;
  const k = () => { const s = S.R + S.r, f = Math.abs(S.R - S.r), d = S.dd; return d > s ? 0 : d === s ? 1 : d > f ? 2 : d === f ? (d === 0 ? 5 : 3) : 4; };
  const NM = ['ở ngoài nhau', 'tiếp xúc ngoài', 'cắt nhau', 'tiếp xúc trong', 'đựng nhau', 'trùng nhau'], NP = [0, 1, 2, 1, 0, '∞'];
  return { tt: 'Hai đường tròn có mấy điểm chung?',
    q: 'Hai đường tròn (O; R) và (O′; r), d = OO′ là khoảng cách hai tâm. <b>Dự đoán: kéo O′ lại gần O, hai đường tròn lần lượt ở những vị trí nào? So sánh d với R + r và R − r thì biết được gì?</b>',
    c: () => { const s = S.R + S.r, f = Math.abs(S.R - S.r); return `d = ${fm(S.dd, 2)}, R + r = ${fm(s)}, |R − r| = ${fm(f)}. ` + ['d &gt; R + r: hai đường tròn <b>ở ngoài nhau</b>, không có điểm chung.', 'd = R + r: hai đường tròn <b>tiếp xúc ngoài</b>, có một điểm chung nằm trên đoạn nối tâm.', '|R − r| &lt; d &lt; R + r: hai đường tròn <b>cắt nhau</b> tại hai điểm; đường nối tâm là đường trung trực của dây chung.', 'd = |R − r|: hai đường tròn <b>tiếp xúc trong</b>, có một điểm chung nằm trên đường nối tâm.', 'd &lt; |R − r|: đường tròn lớn <b>đựng</b> đường tròn nhỏ, không có điểm chung' + (S.dd === 0 ? ' (hai đường tròn đồng tâm).' : '.'), 'Hai đường tròn có cùng tâm, cùng bán kính nên <b>trùng nhau</b>.'][k()]; },
    extra: () => [E.sl('Khoảng cách hai tâm d = OO′', 0, 8, 0.25, 'dd'), E.sl('Bán kính R', 2, 4, 0.5, 'R'), E.sl('Bán kính r', 1, 3, 0.5, 'r')],
    top: () => `d = ${fm(S.dd, 2)} · R + r = ${fm(S.R + S.r)} · |R − r| = ${fm(Math.abs(S.R - S.r))} · số điểm chung: ${NP[k()]}`,
    draw() { const P = [O[0] + S.dd * U, O[1]], R = S.R * U, r = S.r * U, kk = k(); circ(x, O, R, C.b, 5, 'rgba(111,182,255,.10)'); circ(x, P, r, C.y, 5, 'rgba(255,216,74,.10)'); if (S.dd) sg(x, O, P, C.r, 4, [10, 8]);
      if (kk === 2) { const a = (S.dd * S.dd + S.R * S.R - S.r * S.r) / (2 * S.dd), h = Math.sqrt(Math.max(S.R * S.R - a * a, 0)); [-1, 1].forEach(s => dot(x, [O[0] + a * U, O[1] + s * h * U], 10, C.w)); sg(x, [O[0] + a * U, O[1] - h * U], [O[0] + a * U, O[1] + h * U], C.w, 3); }
      if (kk === 1) dot(x, [O[0] + R, O[1]], 10, C.w); if (kk === 3) dot(x, [O[0] + (S.R >= S.r ? R : -R), O[1]], 10, C.w);
      dot(x, O, 8, C.b); tx(x, 'O', O[0] - 6, O[1] - 26, 28, C.b, 'center', 800); dot(x, P, 8, C.y); tx(x, 'O′', P[0] + 10, P[1] + 30, 28, C.y, 'center', 800);
      const L = 900; tx(x, 'd = OO′ = ' + fm(S.dd, 2), L, 130, 32, C.r, 'left', 800); tx(x, 'R + r = ' + fm(S.R + S.r), L, 184, 32, C.w, 'left', 700); tx(x, '|R − r| = ' + fm(Math.abs(S.R - S.r)), L, 232, 32, C.w, 'left', 700); tx(x, 'Số điểm chung: ' + NP[kk], L, 310, 30, C.d, 'left'); if (S.show) tx(x, NM[kk][0].toUpperCase() + NM[kk].slice(1), L, 370, 34, C.g, 'left', 800); },
    p: 'Hai đường tròn phân biệt có nhiều nhất hai điểm chung. Vị trí tương đối của chúng được quyết định bởi khoảng cách hai tâm so với tổng và hiệu hai bán kính.',
    ans: 'd &gt; R + r: ngoài nhau. d = R + r: tiếp xúc ngoài. |R − r| &lt; d &lt; R + r: cắt nhau. d = |R − r|: tiếp xúc trong. d &lt; |R − r|: đựng nhau.<br>R = 3, r = 2: d = 5 tiếp xúc ngoài, d = 1 tiếp xúc trong.' };
});

/* ---------- Hai tiếp tuyến cắt nhau ---------- */
sim('hai-tiep-tuyen', 'Đường tròn', '🪁', 'Hai tiếp tuyến cắt nhau', 'Từ điểm M ngoài đường tròn kẻ hai tiếp tuyến MA, MB; kéo M ra xa, lại gần hoặc quay quanh O rồi đo để thấy MA = MB và MO là tia phân giác', E => {
  const { S, x } = E; Object.assign(S, { m: 4, rot: 0, ms: 0 }); const O = [400, 300], U = 50, R = 2;
  const geo = () => { const M = pol(O, S.m * U, S.rot), f = Math.acos(R / S.m) / D2R; return { M, A: pol(O, R * U, S.rot - f), B: pol(O, R * U, S.rot + f), f }; };
  return { tt: 'Hai tiếp tuyến kẻ từ một điểm có gì đặc biệt?',
    q: 'Từ điểm M nằm ngoài đường tròn (O) kẻ hai tiếp tuyến MA, MB (A, B là tiếp điểm). <b>Dự đoán: MA và MB có bằng nhau không? Tia MO chia góc AMB thế nào? Bán kính OA tạo với tiếp tuyến MA một góc bao nhiêu độ?</b>',
    c: () => { const g = geo(); return `Hai tam giác vuông OAM và OBM bằng nhau (cạnh huyền OM chung, OA = OB = R), nên: <b>MA = MB</b> ≈ ${fm(Math.sqrt(S.m * S.m - R * R), 2)}; <b>MO là tia phân giác của góc AMB</b> (mỗi nửa ≈ ${fm(90 - g.f, 1)}°); <b>OM là tia phân giác của góc AOB</b> (mỗi nửa ≈ ${fm(g.f, 1)}°). Tiếp tuyến luôn <b>vuông góc với bán kính</b> tại tiếp điểm. Kéo M đi đâu ba điều này vẫn đúng.`; },
    btns: () => [[S.ms ? '🙈 Ẩn số đo' : '📐 Đo độ dài và góc', () => { S.ms = 1 - S.ms; }, 'pri']],
    extra: () => [E.sl('Khoảng cách OM', 2.5, 5, 0.25, 'm'), E.sl('Quay điểm M quanh O', 0, 345, 15, 'rot', v => v + '°')],
    top: () => 'OM = ' + fm(S.m, 2) + ' · R = 2' + (S.ms ? ' · MA = MB ≈ ' + fm(Math.sqrt(S.m * S.m - R * R), 2) : ''),
    draw() { const g = geo(), { M, A, B } = g; circ(x, O, R * U, C.b, 5, 'rgba(111,182,255,.10)'); sg(x, off(A, M, 60), off(M, A, 40), C.y, 5); sg(x, off(B, M, 60), off(M, B, 40), C.y, 5); sg(x, O, A, C.w, 3); sg(x, O, B, C.w, 3); sg(x, O, M, C.r, 3, [10, 8]); rmark(x, A, O, M, 16); rmark(x, B, O, M, 16);
      if (S.ms) { arc(x, M, A, O, 60, C.g); arc(x, M, O, B, 70, C.g); }
      dot(x, O, 8, C.w); dot(x, A, 9, C.w); dot(x, B, 9, C.w); dot(x, M, 10, C.r); const lo = off(O, M, 30); tx(x, 'O', lo[0], lo[1], 28, C.w, 'center', 800); const la = off(A, O, 30), lb = off(B, O, 30), lm = off(M, O, 34); tx(x, 'A', la[0], la[1], 28, C.w, 'center', 800); tx(x, 'B', lb[0], lb[1], 28, C.w, 'center', 800); tx(x, 'M', lm[0], lm[1], 28, C.r, 'center', 800);
      const L = 860, ma = Math.sqrt(S.m * S.m - R * R); tx(x, 'OA = OB = R = 2', L, 120, 28, C.w, 'left', 700); tx(x, 'OM = ' + fm(S.m, 2), L, 164, 28, C.r, 'left', 700);
      if (S.ms) { tx(x, 'MA ≈ ' + fm(ma, 2), L, 240, 30, C.y, 'left', 800); tx(x, 'MB ≈ ' + fm(ma, 2), L, 284, 30, C.y, 'left', 800); tx(x, 'góc AMO ≈ ' + fm(90 - g.f, 1) + '°', L, 350, 28, C.g, 'left', 700); tx(x, 'góc BMO ≈ ' + fm(90 - g.f, 1) + '°', L, 392, 28, C.g, 'left', 700); tx(x, 'góc OAM = góc OBM = 90°', L, 450, 26, C.w, 'left', 700); } },
    p: 'Tính chất hai tiếp tuyến cắt nhau: điểm cắt cách đều hai tiếp điểm; tia nối điểm đó với tâm là phân giác của góc tạo bởi hai tiếp tuyến; tia nối tâm với điểm đó là phân giác của góc tạo bởi hai bán kính đi qua tiếp điểm.',
    ans: 'R = 2, OM = 4: MA = MB = √(16 − 4) = 2√3 ≈ 3,46; góc AMO = 30°, góc AOM = 60°.' };
});

/* ---------- Góc nội tiếp và góc ở tâm cùng chắn một cung ---------- */
sim('goc-noi-tiep', 'Góc với đường tròn', '👁️', 'Góc nội tiếp và góc ở tâm', 'Kéo đỉnh M chạy trên đường tròn và đổi cung AB: đo góc nội tiếp AMB, so với góc ở tâm AOB cùng chắn cung AB', E => {
  const { S, x } = E; Object.assign(S, { c: 100, t: 0.35, ms: 0, n: 0 }); const O = [400, 290], R = 215;
  const pt = t => pol(O, R, 90 + S.c / 2 + 12 + t * (360 - S.c - 24));
  return { tt: 'Góc nội tiếp bằng mấy phần góc ở tâm cùng chắn một cung?',
    q: 'Góc ở tâm AOB chắn cung nhỏ AB (màu đỏ). Góc AMB có đỉnh M nằm trên đường tròn, cũng chắn cung AB: đó là <b>góc nội tiếp</b>. <b>Dự đoán: kéo M chạy trên đường tròn thì góc AMB có thay đổi không? Nó bằng mấy phần góc AOB?</b> Sau khi cả lớp trả lời mới bấm đo.',
    c: () => `Số đo góc nội tiếp bằng <b>nửa số đo cung bị chắn</b>, tức bằng nửa góc ở tâm cùng chắn cung đó: góc AMB = ½ · ${S.c}° = <b>${fm(S.c / 2)}°</b>. Vì vậy các góc nội tiếp <b>cùng chắn một cung thì bằng nhau</b>, dù đỉnh ở đâu trên đường tròn.` + (S.c === 180 ? ' Ở đây AB là đường kính nên góc nội tiếp chắn nửa đường tròn là <b>góc vuông</b>.' : ' Kéo cung AB thành 180° để thấy góc nội tiếp chắn nửa đường tròn là góc vuông.'),
    btns: () => [[S.ms ? '🙈 Ẩn số đo' : '📐 Đo góc AMB', () => { S.ms = 1 - S.ms; }, 'pri'], [S.n ? '− Bỏ điểm N' : '＋ Thêm điểm N', () => { S.n = 1 - S.n; }]],
    extra: () => [E.sl('Vị trí của M trên đường tròn', 0, 1, 0.05, 't', v => Math.round(v * 100) + '%'), E.sl('Số đo cung AB', 40, 180, 10, 'c', v => v + '°')],
    top: () => `sđ cung AB = ${S.c}° · góc ở tâm AOB = ${S.c}°` + (S.ms ? ` · góc AMB = ${fm(S.c / 2)}°` : ''),
    draw() { const A = pol(O, R, 90 + S.c / 2), B = pol(O, R, 90 - S.c / 2), M = pt(S.t), N = pt((S.t + 0.45) % 1); circ(x, O, R, C.b, 4); x.beginPath(); x.arc(O[0], O[1], R, (90 - S.c / 2) * D2R, (90 + S.c / 2) * D2R); x.strokeStyle = C.r; x.lineWidth = 9; x.stroke();
      sg(x, O, A, C.y, 4); sg(x, O, B, C.y, 4); if (S.c < 180) arc(x, O, A, B, 46, C.y); else { x.beginPath(); x.arc(O[0], O[1], 46, 0, Math.PI); x.strokeStyle = C.y; x.lineWidth = 4; x.stroke(); }
      if (S.n) { sg(x, N, A, C.p, 4); sg(x, N, B, C.p, 4); arc(x, N, A, B, 56, C.p); dot(x, N, 10, C.p); vlab(x, 'N', N, O, C.p); }
      sg(x, M, A, C.g, 5); sg(x, M, B, C.g, 5); arc(x, M, A, B, 62, C.g); dot(x, M, 11, C.g); vlab(x, 'M', M, O, C.g); dot(x, O, 8, C.w); tx(x, 'O', O[0], O[1] - 28, 28, C.w, 'center', 800); dot(x, A, 9, C.w); dot(x, B, 9, C.w); vlab(x, 'A', A, O); vlab(x, 'B', B, O);
      const L = 860; tx(x, 'sđ cung AB = ' + S.c + '°', L, 130, 30, C.r, 'left', 800); tx(x, 'góc ở tâm AOB = ' + S.c + '°', L, 180, 30, C.y, 'left', 800); tx(x, 'góc nội tiếp AMB = ' + (S.ms ? fm(ang(M, A, B), 1) + '°' : '?'), L, 250, 30, C.g, 'left', 800); if (S.n) tx(x, 'góc nội tiếp ANB = ' + (S.ms ? fm(ang(N, A, B), 1) + '°' : '?'), L, 300, 30, C.p, 'left', 800); },
    p: 'Góc nội tiếp là góc có đỉnh nằm trên đường tròn và hai cạnh chứa hai dây cung. Góc ở tâm có đỉnh trùng với tâm; số đo cung nhỏ bằng số đo góc ở tâm chắn cung đó.',
    ans: 'Cung AB = 100°: góc AMB = 50° với mọi vị trí của M trên cung lớn AB.<br>Cung AB = 180° (AB là đường kính): góc AMB = 90°.' };
});

/* ---------- Độ dài cung tròn, diện tích hình quạt tròn ---------- */
sim('cung-quat-tron', 'Góc với đường tròn', '🍕', 'Độ dài cung và diện tích hình quạt', 'Mở dần góc ở tâm: cung n° là mấy phần của cả đường tròn thì độ dài cung và diện tích hình quạt cũng bằng chừng ấy phần', E => {
  const { S, x } = E; Object.assign(S, { n: 90, R: 3 }); const O = [400, 300], U = 56;
  return { tt: 'Cung n° dài bằng mấy phần chu vi đường tròn?',
    q: () => `Đường tròn bán kính R = ${fm(S.R)}; hình quạt có góc ở tâm n = ${S.n}°. <b>Dự đoán: cung ${S.n}° bằng mấy phần của cả đường tròn? Độ dài cung và diện tích hình quạt tính thế nào từ chu vi và diện tích cả hình tròn?</b> Nếu n tăng gấp đôi thì độ dài cung thay đổi ra sao?`,
    c: () => `Cả đường tròn ứng với 360°, nên cung ${S.n}° chiếm <b>${S.n}/360</b> đường tròn. Độ dài cung: <b>l = (n/360) · 2πR = πRn/180</b> ≈ ${fm(Math.PI * S.R * S.n / 180, 2)}. Diện tích hình quạt: <b>S = (n/360) · πR² = πR²n/360</b> ≈ ${fm(Math.PI * S.R * S.R * S.n / 360, 2)}. Độ dài cung và diện tích quạt đều <b>tỉ lệ thuận với n</b>: n gấp đôi thì cả hai gấp đôi.`,
    extra: () => [E.sl('Góc ở tâm n', 10, 360, 10, 'n', v => v + '°'), E.sl('Bán kính R', 1, 4, 0.5, 'R')],
    top: () => `n = ${S.n}° · cung chiếm ${S.n}/360 đường tròn`,
    draw() { const r = S.R * U, a1 = -S.n * D2R; circ(x, O, r, C.d, 3); x.beginPath(); x.moveTo(O[0], O[1]); x.arc(O[0], O[1], r, 0, a1, true); x.closePath(); x.fillStyle = 'rgba(255,216,74,.32)'; x.fill(); x.beginPath(); x.arc(O[0], O[1], r, 0, a1, true); x.strokeStyle = C.r; x.lineWidth = 9; x.stroke();
      const A = pol(O, r, 0), B = pol(O, r, -S.n); sg(x, O, A, C.y, 4); sg(x, O, B, C.y, 4); x.beginPath(); x.arc(O[0], O[1], 36, 0, a1, true); x.strokeStyle = C.w; x.lineWidth = 3; x.stroke(); const lp = pol(O, 66, -S.n / 2); tx(x, S.n + '°', lp[0], lp[1], 24, C.w, 'center', 700); dot(x, O, 8, C.w); tx(x, 'R', O[0] + r / 2, O[1] + 24, 26, C.y, 'center', 700);
      const L = 800, cv = 2 * Math.PI * S.R, dt = Math.PI * S.R * S.R; tx(x, 'Cả đường tròn: C = 2πR ≈ ' + fm(cv, 2), L, 120, 26, C.w, 'left', 700); tx(x, 'Cả hình tròn: S = πR² ≈ ' + fm(dt, 2), L, 162, 26, C.w, 'left', 700); tx(x, `Cung ${S.n}° chiếm ${S.n}/360 = ${fm(S.n / 360, 3)}`, L, 230, 26, C.d, 'left');
      if (S.show) { tx(x, 'l = ' + fm(S.n / 360, 3) + ' · ' + fm(cv, 2) + ' ≈ ' + fm(cv * S.n / 360, 2), L, 300, 30, C.r, 'left', 800); tx(x, 'S quạt = ' + fm(S.n / 360, 3) + ' · ' + fm(dt, 2) + ' ≈ ' + fm(dt * S.n / 360, 2), L, 350, 30, C.y, 'left', 800); } else { tx(x, 'l = ?', L, 300, 30, C.r, 'left', 800); tx(x, 'S quạt = ?', L, 350, 30, C.y, 'left', 800); } },
    p: 'Hình quạt tròn là phần hình tròn giới hạn bởi một cung và hai bán kính đi qua hai đầu cung. Cung càng lớn thì độ dài cung và diện tích quạt càng lớn, theo đúng tỉ lệ của góc ở tâm.',
    ans: 'R = 3, n = 90°: l = π · 3 · 90/180 = 1,5π ≈ 4,71; S = π · 9 · 90/360 = 2,25π ≈ 7,07.<br>n = 360°: l = 2πR, S = πR² (cả hình tròn).' };
});

/* ---------- Tứ giác nội tiếp: tổng hai góc đối bằng 180° ---------- */
sim('tu-giac-noi-tiep', 'Tứ giác nội tiếp', '🔷', 'Tứ giác nội tiếp', 'Kéo các đỉnh chạy trên đường tròn rồi đo: tổng hai góc đối luôn bằng 180°; kéo một đỉnh ra khỏi đường tròn thì tổng đó không còn bằng 180°', E => {
  const { S, x } = E; Object.assign(S, { a: 270, c: 100, k: 1, ms: 0 }); const O = [400, 295], R = 190;
  const pts = () => [pol(O, R, S.a), pol(O, R, 350), pol(O, R * S.k, S.c), pol(O, R, 200)];
  return { tt: 'Tổng hai góc đối của tứ giác nội tiếp bằng bao nhiêu?',
    q: 'Tứ giác ABCD có bốn đỉnh nằm trên một đường tròn: đó là <b>tứ giác nội tiếp</b>. <b>Dự đoán: tổng hai góc đối A + C bằng bao nhiêu độ? Kéo A, C chạy trên đường tròn thì tổng có đổi không? Nếu kéo C ra khỏi đường tròn thì sao?</b>',
    c: () => { const p = pts(), a = ang(p[0], p[3], p[1]), c = ang(p[2], p[1], p[3]); return S.k === 1 ? `Góc A và góc C là hai góc nội tiếp chắn hai cung BCD và BAD; hai cung này ghép lại thành cả đường tròn (360°), nên <b>A + C = ½ · 360° = 180°</b>. Tương tự B + D = 180°. Ở hình này: ${fm(a, 1)}° + ${fm(c, 1)}° = 180°. Ngược lại, tứ giác có tổng hai góc đối bằng 180° thì nội tiếp được đường tròn.` : `Đỉnh C đang nằm ${S.k > 1 ? 'ngoài' : 'trong'} đường tròn nên ABCD <b>không nội tiếp</b>: A + C = ${fm(a, 1)}° + ${fm(c, 1)}° = ${fm(a + c, 1)}°, ${S.k > 1 ? 'nhỏ hơn' : 'lớn hơn'} 180°. Chỉ khi cả bốn đỉnh cùng thuộc một đường tròn thì tổng hai góc đối mới bằng 180°.`; },
    btns: () => [[S.ms ? '🙈 Ẩn số đo' : '📐 Đo bốn góc', () => { S.ms = 1 - S.ms; }, 'pri'], ['↺ Đưa C về đường tròn', () => { S.k = 1; }]],
    extra: () => [E.sl('Vị trí đỉnh A', 215, 335, 5, 'a', v => v - 215 + '°'), E.sl('Vị trí đỉnh C', 15, 185, 5, 'c', v => v + '°'), E.sl('Kéo C vào trong / ra ngoài', 0.6, 1.3, 0.1, 'k', v => v === 1 ? 'trên đường tròn' : v < 1 ? 'bên trong' : 'bên ngoài')],
    top: () => S.k === 1 ? 'ABCD nội tiếp đường tròn (O)' : 'C nằm ' + (S.k > 1 ? 'ngoài' : 'trong') + ' đường tròn: ABCD không nội tiếp',
    draw() { const p = pts(), g = cen(p), nm = 'ABCD', an = p.map((q, i) => ang(q, p[(i + 3) % 4], p[(i + 1) % 4])), col = [C.r, C.g, C.r, C.g]; circ(x, O, R, C.b, 4); pg(x, p, 'rgba(111,182,255,.16)', C.w, 5);
      p.forEach((q, i) => { arc(x, q, p[(i + 3) % 4], p[(i + 1) % 4], 40, col[i], col[i] === C.r ? 'rgba(255,122,106,.35)' : 'rgba(95,208,138,.35)'); dot(x, q, 9, C.w); vlab(x, nm[i], q, g); }); dot(x, O, 6, C.d); tx(x, 'O', O[0] + 18, O[1] - 14, 22, C.d);
      const L = 860; if (S.ms) { p.forEach((q, i) => tx(x, 'góc ' + nm[i] + ' ≈ ' + fm(an[i], 1) + '°', L, 110 + i * 44, 28, col[i], 'left', 700)); tx(x, 'A + C ≈ ' + fm(an[0] + an[2], 1) + '°', L, 320, 32, C.r, 'left', 800); tx(x, 'B + D ≈ ' + fm(an[1] + an[3], 1) + '°', L, 368, 32, C.g, 'left', 800); } else { tx(x, 'A + C = ?', L, 320, 32, C.r, 'left', 800); tx(x, 'B + D = ?', L, 368, 32, C.g, 'left', 800); } },
    p: 'Tứ giác nội tiếp đường tròn là tứ giác có bốn đỉnh nằm trên một đường tròn. Hình chữ nhật, hình vuông, hình thang cân đều nội tiếp được; hình bình hành không phải hình chữ nhật thì không.',
    ans: 'Tứ giác nội tiếp: A + C = B + D = 180°.<br>C ở ngoài đường tròn: A + C &lt; 180°. C ở trong đường tròn: A + C &gt; 180°.' };
});

/* ---------- Phép quay và đa giác đều ---------- */
sim('phep-quay-da-giac-deu', 'Đa giác đều và phép quay', '🔄', 'Phép quay giữ nguyên đa giác đều', 'Quay một đa giác đều quanh tâm: học sinh dự đoán góc quay nhỏ nhất để hình trùng khít với chính nó, giáo viên quay để kiểm tra', E => {
  const { S, x } = E, A = { to: -1 }; Object.assign(S, { n: 3, g: 0 }); const O = [400, 295], R = 200, NS = [[3, 'Tam giác đều'], [4, 'Hình vuông'], [5, 'Ngũ giác đều'], [6, 'Lục giác đều'], [8, 'Bát giác đều']];
  const st = () => 360 / S.n, fit = () => Math.abs(S.g / st() - Math.round(S.g / st())) < 1e-6, poly = g => Array.from({ length: S.n }, (_, i) => pol(O, R, -90 + g + i * st())), nm = () => NS.find(q => q[0] === S.n)[1].toLowerCase();
  return { tt: 'Quay bao nhiêu độ thì hình trùng khít với chính nó?',
    chips: () => NS.map(q => [q[1], () => { S.n = q[0]; S.g = 0; A.to = -1; S.show = false; }, S.n === q[0] ? 'on' : '']),
    q: () => `Quay ${nm()} quanh tâm O theo chiều kim đồng hồ. Hình nét đứt là vị trí ban đầu; đỉnh A được tô đỏ để theo dõi. <b>Dự đoán: góc quay nhỏ nhất (khác 0°) để hình trùng khít với vị trí ban đầu là bao nhiêu độ? Trong một vòng 360° có mấy lần trùng khít?</b>`,
    c: () => `Các đỉnh của ${nm()} chia đường tròn ngoại tiếp thành ${S.n} cung bằng nhau, mỗi cung <b>360° : ${S.n} = ${fm(st())}°</b>. Vì vậy phép quay tâm O với góc ${fm(st())}° đưa mỗi đỉnh tới đỉnh kế tiếp và <b>giữ nguyên đa giác</b>. Các góc quay ${Array.from({ length: S.n }, (_, i) => fm(st() * (i + 1)) + '°').join(', ')} đều cho hình trùng khít: có <b>${S.n} lần</b> trong một vòng. Đa giác đều n cạnh trùng với chính nó qua các phép quay góc k · 360°/n.`,
    btns: () => [['▶ Quay tới lần trùng khít kế tiếp', () => { A.to = Math.min(360, (Math.floor(S.g / st() + 1e-6) + 1) * st()); }, 'pri'], ['↺ Về vị trí ban đầu', () => { S.g = 0; A.to = -1; }]],
    extra: () => [E.sl('Góc quay', 0, 360, 3, 'g', v => fm(v) + '°')],
    top: () => `Góc quay ${fm(S.g)}° · ` + (S.g === 0 ? 'vị trí ban đầu' : fit() ? '✔ trùng khít với hình ban đầu' : 'chưa trùng khít'),
    tick(dt) { if (A.to < 0) return false; S.g = Math.min(A.to, S.g + dt * 40); if (S.g >= A.to) { S.g = A.to; A.to = -1; E.paint(); } return true; },
    draw() { const p0 = poly(0), p = poly(S.g), f = fit(); circ(x, O, R, C.grid, 2); x.save(); x.setLineDash([12, 10]); pg(x, p0, null, C.d, 3); x.restore(); pg(x, p, f && S.g ? 'rgba(95,208,138,.35)' : 'rgba(111,182,255,.28)', f && S.g ? C.g : C.b, 5);
      p0.forEach((q, i) => { const l = off(q, O, 30); tx(x, 'ABCDEFGH'[i], l[0], l[1], 26, C.d, 'center', 700); }); sg(x, O, p0[0], C.d, 2, [8, 8]); sg(x, O, p[0], C.r, 3);
      if (S.g) { x.beginPath(); x.arc(O[0], O[1], 60, -90 * D2R, (-90 + S.g) * D2R); x.strokeStyle = C.r; x.lineWidth = 4; x.stroke(); } dot(x, p[0], 11, C.r); dot(x, O, 8, C.w); tx(x, 'O', O[0] - 22, O[1] + 20, 26, C.w, 'center', 800);
      const L = 860; tx(x, NS.find(q => q[0] === S.n)[1], L, 130, 34, C.w, 'left', 800); tx(x, 'Góc quay: ' + fm(S.g) + '°', L, 200, 32, C.r, 'left', 800); if (S.g) tx(x, f ? '✔ Trùng khít' : '✘ Chưa trùng khít', L, 260, 32, f ? C.g : C.d, 'left', 800); if (S.show) tx(x, '360° : ' + S.n + ' = ' + fm(st()) + '°', L, 340, 32, C.y, 'left', 800); },
    p: 'Phép quay tâm O góc α biến mỗi điểm M thành điểm M′ sao cho OM′ = OM và góc MOM′ bằng α. Đa giác đều có tâm cách đều các đỉnh, nên có những phép quay biến nó thành chính nó.',
    ans: 'Tam giác đều: 120°, 240°, 360°. Hình vuông: 90°, 180°, 270°, 360°. Ngũ giác đều: bội của 72°. Lục giác đều: bội của 60°. Bát giác đều: bội của 45°.' };
});
})();
