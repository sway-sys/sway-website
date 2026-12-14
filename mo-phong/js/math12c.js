/* Toán 12 – Vectơ trong không gian; hệ trục toạ độ Oxyz, toạ độ của vectơ. */
(function () {
'use strict';
const { tx } = Lab.k6, { C, fm, pg, sg, dot, rc } = Lab.km, { arrow } = Lab.km10, { PI, DG } = Lab.km11, G3 = Lab.km11.g3, { sim, L, T, chip, hid } = Lab.km12;
const { add, sub, mul, dt, cr, nr, un, mx, ang, cam, seg, poly, pt3, lab, solid, rm, arc3, xr, box, BOXF, BN } = G3;
const L3 = 'Vectơ trong không gian', L4 = 'Phương pháp toạ độ trong không gian';
/* ----- hệ trục Oxyz: trục Oz hướng lên, đổi sang toạ độ của máy quay (trục y hướng lên) ----- */
const W = p => [p[1], p[2], p[0]];
const Z = 1.22, cam3 = (S, cx = 430, cy = 360, u = 60, pt = 22) => { const K = cam(S, cx, cy, u * Z, pt); return p => K(W(p)); };
const axes3 = (x, K, n = 4, m = 0) => { [[n, 0, 0, 'x'], [0, n, 0, 'y'], [0, 0, n, 'z']].forEach(a => { const e = [a[0], a[1], a[2]]; if (m) sg(x, K(mul(e, -m)), K([0, 0, 0]), C.d, 2, [6, 6]); arrow(x, K([0, 0, 0]), K(e), C.d, 3, 12); const q = K(mul(e, 1.08)); tx(x, a[3], q[0], q[1], 26, C.d, 'center', 800); }); const o = K([0, 0, 0]); tx(x, 'O', o[0] - 16, o[1] + 18, 22, C.d); };
const vec = (x, K, a, b, col, lw = 5, dash) => { if (dash) { sg(x, K(a), K(b), col, lw, dash); const q = K(b), p = K(a), l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; arrow(x, [q[0] - (q[0] - p[0]) / l * 20, q[1] - (q[1] - p[1]) / l * 20], q, col, lw, 16); } else arrow(x, K(a), K(b), col, lw, 16); };
const P3 = (x, K, p, s, col = C.w, dx = 0, dy = -20, r = 8) => { const q = K(p); dot(x, q, r, col); if (s) tx(x, s, q[0] + dx, q[1] + dy, 24, col, 'center', 800); };
const co = (p, n = 2) => '(' + p.map(v => fm(v, n)).join('; ') + ')';
const drop = (x, K, p, col = C.d) => { sg(x, K(p), K([p[0], p[1], 0]), col, 2, [5, 6]); sg(x, K([p[0], p[1], 0]), K([p[0], 0, 0]), col, 1.5, [4, 7]); sg(x, K([p[0], p[1], 0]), K([0, p[1], 0]), col, 1.5, [4, 7]); };
Object.assign(Lab.km12, { Z, W, cam3, axes3, vec, P3, co, drop });
const vn = (i, j) => BN[i] + BN[j];

/* ---------- Vectơ trong không gian: bằng nhau, đối nhau ---------- */
sim('vecto-tren-hinh-hop', L3, '📦', 'Vectơ trên hình hộp', 'Chọn một vectơ nối hai đỉnh của hình hộp rồi tìm các vectơ bằng nó, đối của nó: trong không gian, hai vectơ bằng nhau không cần nằm trên cùng một mặt phẳng', E => {
  const { S, x } = E; Object.assign(S, { k: 0, ry: -25, e: 0, o: 0 }); const V = box(3.4, 2.3, 2.4, 0.7).map(p => [p[0] - 0.35, p[1] - 1.15, p[2]]), BS = [[0, 1], [0, 3], [0, 4], [0, 2], [0, 6]];
  const find = s => { const b = sub(V[BS[S.k][1]], V[BS[S.k][0]]), r = []; for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) if (i !== j && !(i === BS[S.k][0] && j === BS[S.k][1]) && nr(sub(sub(V[j], V[i]), mul(b, s))) < 1e-6) r.push([i, j]); return r; };
  return { tt: () => `Có bao nhiêu vectơ bằng vectơ ${vn(...BS[S.k])}?`, chips: () => BS.map((b, i) => ['Vectơ ' + vn(...b), () => { S.k = i; S.show = false; S.e = S.o = 0; }, S.k === i ? 'on' : '']),
    q: () => `Hình hộp ABCD.A′B′C′D′. Xét các vectơ có điểm đầu và điểm cuối là hai đỉnh của hình hộp. <b>Dự đoán: có bao nhiêu vectơ (khác vectơ ${vn(...BS[S.k])}) bằng vectơ ${vn(...BS[S.k])}? Bao nhiêu vectơ đối của nó? Chúng có cùng nằm trên một mặt phẳng không?</b>`,
    c: () => { const e = find(1), o = find(-1); return `Vectơ bằng ${vn(...BS[S.k])}: ${e.length ? e.map(p => vn(...p)).join(', ') : 'không có'} (${e.length} vectơ). Vectơ đối: ${o.map(p => vn(...p)).join(', ')} (${o.length} vectơ). <b>Hai vectơ bằng nhau khi cùng hướng và cùng độ dài</b>; trong không gian, các khái niệm giá, cùng phương, cùng hướng, độ dài, bằng nhau, đối nhau được định nghĩa y như trong mặt phẳng. Các cạnh song song và bằng nhau của hình hộp cho các vectơ bằng nhau, dù chúng nằm ở những mặt khác nhau.${S.k === 4 ? ' Đường chéo AC′ không song song với đường chéo nào khác nên không có vectơ nào khác bằng nó.' : ''}`; },
    btns: () => [[S.e ? 'Ẩn vectơ bằng' : 'Hiện vectơ bằng nó', () => { S.e = 1 - S.e; }, 'pri'], [S.o ? 'Ẩn vectơ đối' : 'Hiện vectơ đối', () => { S.o = 1 - S.o; }, 'pri']],
    extra: () => [xr(E)], top: () => 'Hình hộp ABCD.A′B′C′D′ · vectơ ' + vn(...BS[S.k]),
    draw() { const K = cam(S, 430, 320, 105, 18), e = find(1), o = find(-1), se = S.e || S.show, so = S.o || S.show; solid(x, K, V, BOXF, { col: C.d, lw: 2.5 });
      if (se) e.forEach(p => vec(x, K, V[p[0]], V[p[1]], C.g, 5)); if (so) o.forEach(p => vec(x, K, mx(V[p[0]], V[p[1]], 0.04), mx(V[p[0]], V[p[1]], 0.96), C.r, 3)); vec(x, K, V[BS[S.k][0]], V[BS[S.k][1]], C.y, 7);
      V.forEach((p, i) => lab(x, K, p, BN[i], C.w, i === 0 || i === 3 || i === 4 || i === 7 ? -18 : 18, i < 4 ? 22 : -20, 24));
      T(x, 'Vectơ ' + vn(...BS[S.k]), 90, 34, C.y, 800); T(x, 'Số vectơ bằng nó:', 170, 26, C.g); T(x, se ? String(e.length) : '?', 220, 46, C.g, 800); if (se) T(x, e.map(p => vn(...p)).join(', ') || '—', 265, 24, C.g); T(x, 'Số vectơ đối của nó:', 350, 26, C.r); T(x, so ? String(o.length) : '?', 400, 46, C.r, 800); if (so) { const s = o.map(p => vn(...p)); T(x, s.slice(0, 2).join(', '), 445, 24, C.r); if (s.length > 2) T(x, s.slice(2).join(', '), 478, 24, C.r); } },
    p: 'Vectơ trong không gian là một đoạn thẳng có hướng. Các khái niệm giá, độ dài, hai vectơ cùng phương, cùng hướng, bằng nhau, đối nhau và vectơ-không được định nghĩa tương tự như trong mặt phẳng. Hai vectơ bằng nhau nếu chúng cùng hướng và cùng độ dài.',
    ans: 'Bằng vectơ AB: DC, A′B′, D′C′. Bằng vectơ AC: A′C′. Vectơ AC′ không bằng vectơ nào khác. Vectơ đối của AB: BA, CD, B′A′, C′D′.' };
});

/* ---------- Tổng các vectơ: quy tắc ba điểm, hình bình hành, hình hộp ---------- */
sim('quy-tac-hinh-hop', L3, '➕', 'Cộng vectơ: quy tắc hình hộp', 'Cộng lần lượt các vectơ bằng cách nối đuôi: từ quy tắc ba điểm, quy tắc hình bình hành trong mặt phẳng đến quy tắc hình hộp trong không gian', E => {
  const { S, x } = E; Object.assign(S, { k: 2, ry: -25, st: 0 }); const V = box(3.4, 2.3, 2.4, 0.7).map(p => [p[0] - 0.35, p[1] - 1.15, p[2]]), CL = [C.y, C.b, C.o];
  const D = [{ n: 'Quy tắc ba điểm', v: [[0, 1], [1, 2]], r: [0, 2] }, { n: 'Quy tắc hình bình hành', v: [[0, 1], [0, 3]], r: [0, 2] }, { n: 'Quy tắc hình hộp', v: [[0, 1], [0, 3], [0, 4]], r: [0, 6] }, { n: 'Hiệu hai vectơ', v: [[0, 1], [0, 3]], r: [3, 1], diff: 1 }];
  return { tt: () => ['AB + BC bằng vectơ nào?', 'AB + AD bằng vectơ nào?', 'AB + AD + AA′ bằng vectơ nào?', 'AB − AD bằng vectơ nào?'][S.k], chips: chip(S, D.map(d => d.n), () => { S.st = 0; }),
    q: () => { const d = D[S.k]; return d.diff ? `Trên mặt ABCD của hình hộp, xét hiệu của hai vectơ AB và AD (chung gốc A). <b>Dự đoán: AB − AD là vectơ nối hai điểm nào, theo chiều nào?</b>` : `Hình hộp ABCD.A′B′C′D′. Cần cộng các vectơ ${d.v.map(p => vn(...p)).join(', ')}. Mỗi lần bấm, một vectơ được dời (tịnh tiến) tới nối vào ngọn của vectơ trước. <b>Dự đoán: tổng là vectơ nối A với đỉnh nào?</b>`; },
    c: () => ['<b>Quy tắc ba điểm:</b> với ba điểm A, B, C bất kì, AB + BC = AC. Đi từ A đến B rồi từ B đến C cũng là đi từ A đến C.', '<b>Quy tắc hình bình hành:</b> nếu ABCD là hình bình hành thì AB + AD = AC. Vì AD = BC nên AB + AD = AB + BC = AC.', '<b>Quy tắc hình hộp:</b> với hình hộp ABCD.A′B′C′D′ ta có AB + AD + AA′ = AC′. Thật vậy AB + AD = AC, và AA′ = CC′ nên AC + AA′ = AC + CC′ = AC′. Ba vectơ chung gốc theo ba cạnh, tổng là đường chéo của hình hộp xuất phát từ gốc đó.', '<b>AB − AD = DB.</b> Hiệu hai vectơ chung gốc là vectơ nối hai ngọn, hướng về ngọn của vectơ bị trừ: OA − OB = BA. Kiểm tra: AD + DB = AB. Phép cộng vectơ trong không gian có tính giao hoán, kết hợp như trong mặt phẳng.'][S.k],
    btns: () => D[S.k].diff ? [] : [['Nối tiếp vectơ ▶', () => { S.st = Math.min(D[S.k].v.length, S.st + 1); }, 'pri'], ['↺ Làm lại', () => { S.st = 0; S.show = false; }]],
    extra: () => [xr(E)], top: () => D[S.k].n,
    draw() { const K = cam(S, 430, 320, 105, 18), d = D[S.k]; solid(x, K, V, BOXF, { col: C.d, lw: 2 }); if (S.k !== 2) poly(x, K, [V[0], V[1], V[2], V[3]], 'rgba(111,182,255,.14)', null);
      d.v.forEach((p, i) => vec(x, K, V[p[0]], V[p[1]], CL[i], 6)); let cur = V[d.v[0][0]];
      if (!d.diff) d.v.forEach((p, i) => { const w = sub(V[p[1]], V[p[0]]), nx = add(cur, w); if (i < (S.show ? 9 : S.st) && nr(sub(cur, V[p[0]])) > 1e-6) vec(x, K, cur, nx, CL[i], 4, [9, 7]); cur = nx; });
      if (S.show) vec(x, K, V[d.r[0]], V[d.r[1]], C.g, 7); V.forEach((p, i) => lab(x, K, p, BN[i], C.w, i === 0 || i === 3 || i === 4 || i === 7 ? -18 : 18, i < 4 ? 22 : -20, 24));
      T(x, d.n, 90, 30, C.b, 800); d.v.forEach((p, i) => T(x, (i ? (d.diff ? '−  ' : '+  ') : '    ') + 'vectơ ' + vn(...p), 160 + i * 46, 30, CL[i], 800)); const y = 160 + d.v.length * 46 + 20; sg(x, [L, y - 20], [L + 280, y - 20], C.d, 3); T(x, '=  ' + hid(S, 'vectơ ' + vn(...d.r)), y + 20, 36, C.g, 800);
      if (!d.diff) T(x, 'Đã nối: ' + Math.min(S.show ? 9 : S.st, d.v.length) + '/' + d.v.length + ' vectơ', 470, 24, C.d); },
    p: 'Tổng của hai vectơ trong không gian được định nghĩa như trong mặt phẳng. Quy tắc ba điểm: AB + BC = AC. Quy tắc hình bình hành: nếu ABCD là hình bình hành thì AB + AD = AC. Quy tắc hình hộp: nếu ABCD.A′B′C′D′ là hình hộp thì AB + AD + AA′ = AC′. Hiệu: OA − OB = BA. Tích của một số k với vectơ a là vectơ ka cùng hướng với a nếu k > 0, ngược hướng nếu k < 0, có độ dài |k||a|.',
    ans: 'AB + BC = AC; AB + AD = AC; AB + AD + AA′ = AC′; AB − AD = DB.' };
});

/* ---------- Tích vô hướng, góc giữa hai vectơ ---------- */
sim('tich-vo-huong-khong-gian', L3, '📐', 'Góc và tích vô hướng của hai vectơ', 'Trong hình lập phương cạnh 2: dời hai vectơ về chung gốc để thấy góc giữa chúng, rồi tính tích vô hướng', E => {
  const { S, x } = E; Object.assign(S, { k: 1, ry: -25 }); const V = box(2, 2, 2).map(p => [p[0], p[1] - 1, p[2]]), PR = [[[0, 1], [0, 3]], [[0, 1], [0, 2]], [[0, 2], [5, 7]], [[0, 2], [0, 5]], [[0, 6], [1, 3]]];
  return { tt: () => `Góc giữa hai vectơ ${vn(...PR[S.k][0])} và ${vn(...PR[S.k][1])} bằng bao nhiêu?`, chips: () => PR.map((p, i) => [vn(...p[0]) + ' và ' + vn(...p[1]), () => { S.k = i; S.show = false; }, S.k === i ? 'on' : '']),
    q: () => `Hình lập phương ABCD.A′B′C′D′ cạnh 2. <b>Dự đoán: góc giữa hai vectơ ${vn(...PR[S.k][0])} và ${vn(...PR[S.k][1])} bằng bao nhiêu độ? Tích vô hướng của chúng bằng bao nhiêu?</b> Gợi ý: dời vectơ thứ hai về chung gốc với vectơ thứ nhất.`,
    c: () => { const u = sub(V[PR[S.k][0][1]], V[PR[S.k][0][0]]), v = sub(V[PR[S.k][1][1]], V[PR[S.k][1][0]]), a = ang(u, v); return `Lấy một điểm O bất kì, dựng OA = u, OB = v: <b>góc giữa hai vectơ là góc AOB</b> (từ 0° đến 180°), ở đây bằng <b>${fm(a)}°</b>. <b>Tích vô hướng u · v = |u| · |v| · cos(u, v)</b> = ${fm(nr(u), 2)} · ${fm(nr(v), 2)} · cos ${fm(a)}° = <b>${fm(dt(u, v), 2)}</b>. ${Math.abs(dt(u, v)) < 1e-9 ? 'Tích vô hướng bằng 0 nên hai vectơ vuông góc.' : ''} ${['', 'AC là đường chéo hình vuông nên tạo với cạnh AB góc 45°.', 'B′D′ song song với BD, mà AC ⊥ BD (hai đường chéo hình vuông).', 'Tam giác ACB′ có ba cạnh đều là đường chéo mặt (dài 2√2) nên là tam giác đều: góc 60°.', 'BD ⊥ AC và BD ⊥ AA′ nên BD vuông góc với mặt phẳng (ACC′A′), do đó BD ⊥ AC′.'][S.k]}`; },
    extra: () => [xr(E)], top: () => 'Hình lập phương cạnh 2 · ' + vn(...PR[S.k][0]) + ' và ' + vn(...PR[S.k][1]),
    draw() { const K = cam(S, 430, 320, 120, 18), p = PR[S.k], o = V[p[0][0]], u = sub(V[p[0][1]], o), v = sub(V[p[1][1]], V[p[1][0]]), a = ang(u, v), moved = nr(sub(V[p[1][0]], o)) > 1e-6; solid(x, K, V, BOXF, { col: C.d, lw: 2.5 });
      vec(x, K, o, add(o, u), C.y, 7); vec(x, K, V[p[1][0]], V[p[1][1]], C.b, moved ? 5 : 7); if (moved && S.show) vec(x, K, o, add(o, v), C.b, 5, [9, 7]); if (S.show || !moved) { if (Math.abs(a - 90) < 1e-6) rm(x, K, o, u, v, 0.3, C.g); else arc3(x, K, o, u, v, 0.5, C.g, 5); }
      V.forEach((q, i) => lab(x, K, q, BN[i], C.w, i === 0 || i === 3 || i === 4 || i === 7 ? -18 : 18, i < 4 ? 22 : -20, 24));
      T(x, 'u = vectơ ' + vn(...p[0]) + ',  |u| = ' + fm(nr(u), 2), 95, 26, C.y, 800); T(x, 'v = vectơ ' + vn(...p[1]) + ',  |v| = ' + fm(nr(v), 2), 140, 26, C.b, 800); T(x, 'Góc giữa hai vectơ:', 230, 26); T(x, hid(S, fm(a) + '°'), 282, 48, C.g, 800); T(x, 'Tích vô hướng u · v:', 380, 26); T(x, hid(S, fm(dt(u, v), 2)), 432, 48, C.w, 800); if (S.show && Math.abs(dt(u, v)) < 1e-9) T(x, 'u ⊥ v', 485, 28, C.g, 800); },
    p: 'Cho hai vectơ u, v khác vectơ-không. Lấy điểm O bất kì, dựng OA = u, OB = v; góc AOB (0° ≤ AOB ≤ 180°) là góc giữa hai vectơ. Tích vô hướng: u · v = |u| · |v| · cos(u, v). Hai vectơ vuông góc khi và chỉ khi u · v = 0. Tích vô hướng có tính giao hoán, phân phối với phép cộng; u² = |u|².',
    ans: 'Cạnh 2: AB · AD = 0 (90°); AB · AC = 2 · 2√2 · cos 45° = 4; AC · B′D′ = 0; AC · AB′ = 2√2 · 2√2 · cos 60° = 4; AC′ · BD = 0.' };
});

/* ---------- Thực tiễn: ba dây treo ---------- */
sim('ba-day-treo-den-chum', L3, '💡', 'Ba dây treo một chiếc đèn', 'Đèn chùm nặng 60 N treo bằng ba dây giống nhau. Tổng ba vectơ lực căng phải cân bằng với trọng lực: dây càng choãi ra, mỗi dây càng phải căng hơn', E => {
  const { S, x } = E; Object.assign(S, { al: 30, ry: 20 }); const Pw = 60, Tn = () => Pw / (3 * Math.cos(S.al * DG));
  return { tt: () => 'Mỗi dây phải chịu lực căng bao nhiêu?',
    q: () => `Chiếc đèn nặng 60 N được treo vào điểm O bằng ba dây dài bằng nhau, đặt đều quanh trục thẳng đứng, mỗi dây lệch ${S.al}° so với phương thẳng đứng. <b>Dự đoán: lực căng mỗi dây có bằng 60 : 3 = 20 N không? Khi các dây choãi rộng ra thì lực căng tăng hay giảm?</b>`,
    c: () => `Đèn đứng yên nên tổng ba vectơ lực căng T₁ + T₂ + T₃ cân bằng với trọng lực P: tổng ấy là một vectơ thẳng đứng hướng lên, độ dài 60 N. Do đối xứng, các thành phần nằm ngang của ba lực triệt tiêu nhau, chỉ còn thành phần thẳng đứng: 3 · T · cos ${S.al}° = 60, nên <b>T = 60/(3cos ${S.al}°) ≈ ${fm(Tn(), 1)} N</b>. Chỉ khi ba dây thẳng đứng (0°) thì T = 20 N; dây càng choãi, cos càng nhỏ nên lực căng càng lớn. Đây là phép cộng ba vectơ không đồng phẳng trong không gian.`,
    extra: () => [E.sl('Góc lệch của mỗi dây', 5, 75, 5, 'al', v => v + '°'), xr(E)],
    top: () => `P = 60 N · góc lệch ${S.al}° · T ≈ ${S.show ? fm(Tn(), 1) + ' N' : '?'}`,
    draw() { const K = cam(S, 430, 400, 120, 16), a = S.al * DG, R = 2.3, k = 0.03, O = [0, 0, 0], D = [0, 1, 2].map(i => [Math.sin(a) * Math.cos(i * 120 * DG + 0.5), Math.cos(a), Math.sin(a) * Math.sin(i * 120 * DG + 0.5)]), hy = R * Math.cos(a), hr = R * Math.sin(a);
      x.beginPath(); for (let i = 0; i <= 48; i++) { const q = K([hr * Math.cos(i * PI / 24), hy, hr * Math.sin(i * PI / 24)]); i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1]); } x.strokeStyle = C.d; x.lineWidth = 3; x.stroke(); seg(x, K, [0, hy, 0], O, C.d, 2, [6, 7]);
      D.forEach(d => { seg(x, K, O, mul(d, R), C.w, 3); pt3(x, K, mul(d, R), C.d, 6); }); seg(x, K, O, [0, -0.7, 0], C.w, 3); const lp = K([0, -0.95, 0]); tx(x, '💡', lp[0], lp[1], 54, C.w);
      D.forEach((d, i) => vec(x, K, O, mul(d, Tn() * k), [C.y, C.b, C.o][i], 6)); vec(x, K, O, [0, -Pw * k, 0], C.r, 6); const pe = K([0, -Pw * k, 0]); tx(x, 'P', pe[0] + 24, pe[1], 26, C.r, 'center', 800);
      if (S.show) { vec(x, K, O, [0, Pw * k, 0], C.g, 6); let cur = O; D.forEach((d, i) => { const nx = add(cur, mul(d, Tn() * k)); if (i) vec(x, K, cur, nx, [C.y, C.b, C.o][i], 3, [8, 7]); cur = nx; }); } pt3(x, K, O, C.w, 8); lab(x, K, O, 'O', C.w, -22, 6);
      T(x, 'Trọng lực P = 60 N', 90, 30, C.r, 800); T(x, 'Góc lệch mỗi dây: ' + S.al + '°', 145, 26); T(x, 'Lực căng mỗi dây:', 230, 26, C.y); T(x, hid(S, fm(Tn(), 1) + ' N'), 282, 48, C.y, 800); T(x, 'Tổng ba lực căng:', 380, 26, C.g); T(x, hid(S, '60 N, hướng lên'), 428, 34, C.g, 800); if (S.show) T(x, 'T₁ + T₂ + T₃ + P = 0', 478, 26, C.w); },
    p: 'Vật đứng yên khi tổng các vectơ lực tác dụng lên nó bằng vectơ-không. Ba lực căng của ba dây không cùng nằm trên một mặt phẳng nên phải cộng theo quy tắc của vectơ trong không gian. Với ba dây đối xứng lệch góc α so với phương thẳng đứng: 3T cos α = P.',
    note: 'Bỏ qua khối lượng dây; trọng lượng 60 N là số liệu giả định.',
    ans: 'α = 30°: T = 60/(3 · cos 30°) ≈ 23,1 N. α = 60°: T = 40 N. α = 75°: T ≈ 77,3 N.' };
});

/* ---------- Hệ trục toạ độ Oxyz ---------- */
sim('he-truc-toa-do-oxyz', L4, '🧭', 'Hệ trục toạ độ Oxyz', 'Đi x đơn vị theo trục Ox, y đơn vị theo trục Oy rồi z đơn vị theo trục Oz để tới điểm M(x; y; z). Xoay hình để thấy rõ vị trí của M trong không gian', E => {
  const { S, x } = E; Object.assign(S, { a: 2, b: 3, c: 2, ry: -35 });
  return { tt: () => 'Ba số (x; y; z) xác định vị trí điểm M thế nào?',
    q: () => `Hệ trục Oxyz gồm ba trục đôi một vuông góc. Điểm M có toạ độ (${S.a}; ${S.b}; ${S.c}). <b>Dự đoán: hình chiếu của M lên mặt phẳng (Oxy) có toạ độ nào? Hình chiếu lên trục Oz? Độ dài OM bằng bao nhiêu?</b>`,
    c: () => `Vectơ OM = ${S.a}i + ${S.b}j + ${S.c}k (i, j, k là ba vectơ đơn vị trên ba trục), nên M(${S.a}; ${S.b}; ${S.c}). Hình chiếu của M lên (Oxy) là M₁(${S.a}; ${S.b}; 0): giữ hoành độ, tung độ và cho cao độ bằng 0. Hình chiếu lên trục Oz là (0; 0; ${S.c}). Áp dụng định lí Pythagore hai lần: <b>OM = √(x² + y² + z²) = √${S.a * S.a + S.b * S.b + S.c * S.c} ≈ ${fm(Math.hypot(S.a, S.b, S.c), 2)}</b> (đường chéo của hình hộp chữ nhật có ba kích thước |x|, |y|, |z|).`,
    extra: () => [E.sl('Hoành độ x', -3, 3, 1, 'a', v => v), E.sl('Tung độ y', -3, 3, 1, 'b', v => v), E.sl('Cao độ z', -3, 3, 1, 'c', v => v), xr(E)],
    top: () => `M(${S.a}; ${S.b}; ${S.c})`,
    draw() { const K = cam3(S, 430, 340, 62, 22), M = [S.a, S.b, S.c], a = S.a, b = S.b, c = S.c; pg(x, [[-3.5, -3.5, 0], [3.5, -3.5, 0], [3.5, 3.5, 0], [-3.5, 3.5, 0]].map(K), 'rgba(111,182,255,.08)', 'rgba(111,182,255,.3)', 1.5); axes3(x, K, 4.2, 0.85);
      [[[a, 0, 0], [a, 0, c]], [[0, b, 0], [0, b, c]], [[0, 0, c], [a, 0, c]], [[0, 0, c], [0, b, c]], [[a, 0, c], M], [[0, b, c], M], [[0, b, 0], [a, b, 0]], [[0, 0, 0], [0, b, 0]], [[0, 0, 0], [0, 0, c]]].forEach(e => sg(x, K(e[0]), K(e[1]), C.d, 1.5, [5, 6]));
      sg(x, K([0, 0, 0]), K([a, 0, 0]), C.y, 6); sg(x, K([a, 0, 0]), K([a, b, 0]), C.b, 6); sg(x, K([a, b, 0]), K(M), C.g, 6); if (S.show) { vec(x, K, [0, 0, 0], M, C.r, 4); P3(x, K, [a, b, 0], 'M₁', C.w, 22, 18, 7); }
      P3(x, K, M, 'M', C.w, 0, -22, 10);
      T(x, 'M(' + a + '; ' + b + '; ' + c + ')', 90, 40, C.w, 800); T(x, 'theo Ox: ' + a, 150, 26, C.y, 700); T(x, 'theo Oy: ' + b, 188, 26, C.b, 700); T(x, 'theo Oz: ' + c, 226, 26, C.g, 700); T(x, 'Hình chiếu trên (Oxy):', 300, 24); T(x, hid(S, 'M₁(' + a + '; ' + b + '; 0)'), 342, 32, C.w, 800); T(x, 'Độ dài OM:', 415, 24, C.r); T(x, hid(S, '√' + (a * a + b * b + c * c) + ' ≈ ' + fm(Math.hypot(a, b, c), 2)), 460, 36, C.r, 800); },
    p: 'Hệ trục toạ độ Oxyz gồm ba trục Ox, Oy, Oz đôi một vuông góc, với ba vectơ đơn vị i, j, k. Nếu OM = xi + yj + zk thì bộ ba (x; y; z) là toạ độ của điểm M, cũng là toạ độ của vectơ OM. x là hoành độ, y là tung độ, z là cao độ. Điểm thuộc mặt phẳng (Oxy) có z = 0; điểm thuộc trục Oz có x = y = 0.',
    ans: 'M(2; 3; 2): hình chiếu trên (Oxy) là (2; 3; 0), trên (Oyz) là (0; 3; 2), trên trục Oz là (0; 0; 2); OM = √17 ≈ 4,12.' };
});

/* ---------- Toạ độ của vectơ và các phép toán ---------- */
sim('toa-do-vecto-khong-gian', L4, '🧮', 'Toạ độ của vectơ và phép toán', 'Vectơ AB có toạ độ bằng toạ độ điểm cuối trừ toạ độ điểm đầu; cộng vectơ, nhân với một số, tìm trung điểm và trọng tâm đều tính theo từng toạ độ', E => {
  const { S, x } = E; Object.assign(S, { k: 0, bx: 3, by: 4, bz: 2, m: 1.5, cz: 3, ry: -35 }); const A = [1, 1, 0], a = [2, 1, 0], b = [0, 2, 2];
  return { tt: () => ['Vectơ AB có toạ độ bao nhiêu?', 'k·a + b có toạ độ bao nhiêu?', 'Trung điểm và trọng tâm có toạ độ bao nhiêu?'][S.k], chips: chip(S, ['Toạ độ vectơ AB', 'Tổng, tích với một số', 'Trung điểm, trọng tâm']),
    q: () => [`A(1; 1; 0) và B(${S.bx}; ${S.by}; ${S.bz}). <b>Dự đoán: vectơ AB có toạ độ nào? Nếu dựng vectơ OM = AB thì M ở đâu? Độ dài AB bằng bao nhiêu?</b>`, `Cho a = (2; 1; 0) và b = (0; 2; 2). <b>Dự đoán: vectơ ${fm(S.m)}a + b có toạ độ bao nhiêu? Có cần vẽ hình mới tính được không?</b>`, `Tam giác ABC với A(3; 0; 0), B(0; 4; 0), C(0; 0; ${S.cz}). <b>Dự đoán: trung điểm I của AB và trọng tâm G của tam giác có toạ độ bao nhiêu?</b>`][S.k],
    c: () => { const B = [S.bx, S.by, S.bz], d = sub(B, A), r = add(mul(a, S.m), b); return [`<b>AB = (x_B − x_A; y_B − y_A; z_B − z_A)</b> = ${co(d)}. Điểm M với OM = AB chính là M${co(d)}: toạ độ của vectơ là toạ độ ngọn của nó khi đặt gốc tại O. Độ dài AB = √(${d.map(v => fm(v) + '²').join(' + ').replace(/−(\d)/g, '(−$1)')}) = √${fm(dt(d, d))} ≈ ${fm(nr(d), 2)}.`, `Tính theo từng toạ độ: ka = (2k; k; 0) = ${co(mul(a, S.m))}; ka + b = ${co(r)}. <b>a ± b = (x₁ ± x₂; y₁ ± y₂; z₁ ± z₂) và ka = (kx₁; ky₁; kz₁).</b> Nhờ toạ độ, phép toán vectơ trở thành phép tính số, không cần dựng hình.`, `Trung điểm I của AB: lấy trung bình cộng toạ độ hai đầu mút, I(1,5; 2; 0). Trọng tâm G: lấy trung bình cộng toạ độ ba đỉnh, <b>G(1; 4/3; ${fm(S.cz / 3, 2)})</b>. G nằm trên trung tuyến CI và CG = 2GI.`][S.k]; },
    extra: () => (S.k === 0 ? [E.sl('Hoành độ của B', -3, 4, 1, 'bx', v => v), E.sl('Tung độ của B', -3, 4, 1, 'by', v => v), E.sl('Cao độ của B', -2, 4, 1, 'bz', v => v)] : S.k === 1 ? [E.sl('Số k', -2, 2, 0.5, 'm', v => fm(v))] : [E.sl('Cao độ của C', 0, 4, 0.5, 'cz', v => fm(v))]).concat([xr(E)]),
    top: () => ['A(1; 1; 0), B' + co([S.bx, S.by, S.bz]), 'a = (2; 1; 0), b = (0; 2; 2), k = ' + fm(S.m), 'A(3; 0; 0), B(0; 4; 0), C(0; 0; ' + fm(S.cz) + ')'][S.k],
    draw() { const K = cam3(S, 430, 370, 62, 22); pg(x, [[-3.5, -3.5, 0], [4.2, -3.5, 0], [4.2, 4.5, 0], [-3.5, 4.5, 0]].map(K), 'rgba(111,182,255,.08)', 'rgba(111,182,255,.3)', 1.5); axes3(x, K, 4.6, 0.6); const O = [0, 0, 0];
      if (S.k === 0) { const B = [S.bx, S.by, S.bz], d = sub(B, A); drop(x, K, B); vec(x, K, A, B, C.y, 7); P3(x, K, A, 'A', C.w, -20, 16); P3(x, K, B, 'B', C.w, 18, -18); if (S.show) { drop(x, K, d, C.g); vec(x, K, O, d, C.g, 4, [9, 7]); P3(x, K, d, 'M', C.g, 18, -18, 7); }
        T(x, 'A(1; 1; 0)', 90, 30, C.w, 800); T(x, 'B' + co(B), 132, 30, C.w, 800); T(x, 'Toạ độ vectơ AB:', 215, 26, C.y); T(x, hid(S, co(d)), 265, 44, C.y, 800); T(x, 'Độ dài AB:', 360, 26); T(x, hid(S, '√' + fm(dt(d, d)) + ' ≈ ' + fm(nr(d), 2)), 408, 38, C.w, 800); }
      else if (S.k === 1) { const ka = mul(a, S.m), r = add(ka, b); vec(x, K, O, a, 'rgba(255,216,74,.45)', 4); vec(x, K, O, b, C.b, 5); if (nr(ka) > 0.01) vec(x, K, O, ka, C.y, 6); vec(x, K, ka, r, C.b, 4, [9, 7]); if (S.show) { vec(x, K, O, r, C.g, 7); drop(x, K, r, C.g); }
        T(x, 'a = (2; 1; 0)', 90, 30, C.y, 800); T(x, 'b = (0; 2; 2)', 132, 30, C.b, 800); T(x, fm(S.m) + 'a = ' + hid(S, co(ka)), 215, 30, C.y, 700); T(x, fm(S.m) + 'a + b =', 300, 28, C.g); T(x, hid(S, co(r)), 350, 46, C.g, 800); }
      else { const A2 = [3, 0, 0], B2 = [0, 4, 0], C2 = [0, 0, S.cz], I = mul(add(A2, B2), 0.5), G = mul(add(add(A2, B2), C2), 1 / 3); pg(x, [A2, B2, C2].map(K), 'rgba(255,216,74,.18)', C.y, 4); P3(x, K, A2, 'A', C.w, -20, 16); P3(x, K, B2, 'B', C.w, 20, 14); P3(x, K, C2, 'C', C.w, 20, -14); if (S.show) { sg(x, K(C2), K(I), C.b, 3, [8, 6]); P3(x, K, I, 'I', C.b, 0, 26, 8); P3(x, K, G, 'G', C.g, 20, -14, 9); }
        T(x, 'A(3; 0; 0), B(0; 4; 0)', 90, 28, C.w, 800); T(x, 'C(0; 0; ' + fm(S.cz) + ')', 130, 28, C.w, 800); T(x, 'Trung điểm I của AB:', 215, 26, C.b); T(x, hid(S, co(I)), 262, 40, C.b, 800); T(x, 'Trọng tâm G:', 350, 26, C.g); T(x, hid(S, co(G)), 398, 40, C.g, 800); } },
    p: 'Nếu A(x_A; y_A; z_A), B(x_B; y_B; z_B) thì AB = (x_B − x_A; y_B − y_A; z_B − z_A). Với a = (x₁; y₁; z₁), b = (x₂; y₂; z₂): a ± b = (x₁ ± x₂; y₁ ± y₂; z₁ ± z₂); ka = (kx₁; ky₁; kz₁); |a| = √(x₁² + y₁² + z₁²). Trung điểm của AB có toạ độ bằng trung bình cộng toạ độ của A và B; trọng tâm tam giác ABC có toạ độ bằng trung bình cộng toạ độ ba đỉnh.',
    ans: 'A(1; 1; 0), B(3; 4; 2): AB = (2; 3; 2), AB = √17. 1,5a + b = (3; 3,5; 2). I(1,5; 2; 0), G(1; 4/3; 1) khi C(0; 0; 3).' };
});

/* ---------- Biểu thức toạ độ của tích vô hướng ---------- */
sim('tich-vo-huong-toa-do', L4, '✖️', 'Tích vô hướng theo toạ độ', 'Tính tích vô hướng bằng cách nhân các toạ độ tương ứng rồi cộng lại; từ đó tính góc giữa hai vectơ và kiểm tra hai vectơ có vuông góc không', E => {
  const { S, x } = E; Object.assign(S, { bx: 1, by: 2, bz: 2, ry: -35 }); const a = [2, 2, 0];
  return { tt: () => 'Hai vectơ này tạo với nhau góc bao nhiêu?',
    q: () => `Cho a = (2; 2; 0) và b = (${S.bx}; ${S.by}; ${S.bz}). <b>Dự đoán: tích vô hướng a · b bằng bao nhiêu? Góc giữa hai vectơ nhọn, vuông hay tù? Hãy chỉnh b để hai vectơ vuông góc với nhau.</b>`,
    c: () => { const b = [S.bx, S.by, S.bz], d = dt(a, b); return `<b>a · b = x₁x₂ + y₁y₂ + z₁z₂</b> = 2·${fm(S.bx)} + 2·${fm(S.by)} + 0·${fm(S.bz)} = <b>${fm(d)}</b>. ${nr(b) < 1e-9 ? 'b là vectơ-không nên không xét góc.' : `cos(a, b) = a · b/(|a| · |b|) = ${fm(d)}/(${fm(nr(a), 2)} · ${fm(nr(b), 2)}) ≈ ${fm(d / nr(a) / nr(b), 3)}, nên góc ≈ <b>${fm(ang(a, b))}°</b>.`} ${Math.abs(d) < 1e-9 ? '<b>Tích vô hướng bằng 0: hai vectơ vuông góc.</b>' : d > 0 ? 'Tích vô hướng dương: góc nhọn.' : 'Tích vô hướng âm: góc tù.'} Điều kiện vuông góc: x₁x₂ + y₁y₂ + z₁z₂ = 0.`; },
    extra: () => [E.sl('b: hoành độ', -3, 3, 1, 'bx', v => v), E.sl('b: tung độ', -3, 3, 1, 'by', v => v), E.sl('b: cao độ', -3, 3, 1, 'bz', v => v), xr(E)],
    top: () => 'a = (2; 2; 0) · b = ' + co([S.bx, S.by, S.bz]),
    draw() { const K = cam3(S, 430, 340, 68, 22), b = [S.bx, S.by, S.bz], O = [0, 0, 0], d = dt(a, b); pg(x, [[-3.5, -3.5, 0], [3.5, -3.5, 0], [3.5, 3.5, 0], [-3.5, 3.5, 0]].map(K), 'rgba(111,182,255,.08)', 'rgba(111,182,255,.3)', 1.5); axes3(x, K, 4, 0.85); drop(x, K, b); vec(x, K, O, a, C.y, 7); if (nr(b) > 0.01) { vec(x, K, O, b, C.b, 7); if (Math.abs(d) < 1e-9) rm(x, K, O, a, b, 0.4, C.g); else arc3(x, K, O, a, b, 0.7, C.g, 5); }
      T(x, 'a = (2; 2; 0)', 90, 32, C.y, 800); T(x, 'b = ' + co(b), 135, 32, C.b, 800); T(x, 'a · b = 2·' + fm(S.bx) + ' + 2·' + fm(S.by) + ' + 0·' + fm(S.bz), 210, 24, C.d); T(x, 'Tích vô hướng:', 265, 26); T(x, hid(S, fm(d)), 315, 48, C.w, 800); T(x, 'Góc giữa hai vectơ:', 400, 26, C.g); T(x, hid(S, nr(b) < 1e-9 ? '—' : fm(ang(a, b)) + '°' + (Math.abs(d) < 1e-9 ? '  (vuông góc)' : '')), 450, 40, C.g, 800); },
    p: 'Với a = (x₁; y₁; z₁) và b = (x₂; y₂; z₂): a · b = x₁x₂ + y₁y₂ + z₁z₂. Hai vectơ vuông góc khi và chỉ khi x₁x₂ + y₁y₂ + z₁z₂ = 0. Độ dài |a| = √(x₁² + y₁² + z₁²). Góc: cos(a, b) = (x₁x₂ + y₁y₂ + z₁z₂)/(|a| · |b|).',
    ans: 'a = (2; 2; 0), b = (1; 2; 2): a · b = 6, |a| = 2√2, |b| = 3, cos = 6/(6√2) = √2/2, góc 45°. Với b = (1; −1; 2): a · b = 0, hai vectơ vuông góc.' };
});

/* ---------- Thực tiễn: flycam và tầm điều khiển ---------- */
sim('flycam-tam-dieu-khien', L4, '🚁', 'Flycam và tầm điều khiển', 'Dùng toạ độ để theo dõi một flycam bay thẳng: vị trí từng thời điểm, khoảng cách tới người điều khiển và lúc nào flycam ở trong tầm sóng', E => {
  const { S, x } = E; Object.assign(S, { t: 2, ry: -35 }); const A = [-6, -4, 1], v = [1, 0.6, 0.2], M = t => add(A, mul(v, t)), R = 5;
  const span = () => { const a = dt(v, v), b = 2 * dt(A, v), c = dt(A, A) - R * R, D = Math.sqrt(b * b - 4 * a * c); return [(-b - D) / (2 * a), (-b + D) / (2 * a)]; };
  return { tt: () => 'Lúc nào flycam nằm trong tầm điều khiển?',
    q: () => `Người điều khiển đứng tại O, sóng phủ trong bán kính 500 m (mỗi đơn vị trên trục là 100 m). Flycam xuất phát từ A(−6; −4; 1) và cứ mỗi 10 giây dịch chuyển theo vectơ v = (1; 0,6; 0,2). <b>Dự đoán: sau t lần 10 giây, flycam ở toạ độ nào? Cách người điều khiển bao xa? Từ lúc nào đến lúc nào thì flycam ở trong tầm sóng?</b>`,
    c: () => { const s = span(), m = M(S.t); return `Vị trí lúc t: M = A + t·v = (−6 + t; −4 + 0,6t; 1 + 0,2t). Với t = ${fm(S.t)}: M${co(m)}, OM = √(x² + y² + z²) ≈ ${fm(nr(m), 2)} (tức ${fm(nr(m) * 100, 0)} m): <b>${nr(m) <= R ? 'trong tầm' : 'ngoài tầm'}</b>. Giải OM ≤ 5 được ${fm(s[0], 1)} ≤ t ≤ ${fm(s[1], 1)}: flycam ở trong tầm từ giây thứ ${fm(s[0] * 10, 0)} đến giây thứ ${fm(s[1] * 10, 0)}. Toạ độ trong không gian cho phép mô tả vị trí và tính khoảng cách chỉ bằng phép tính số, đó là cách ra-đa và hệ thống định vị theo dõi máy bay.`; },
    extra: () => [E.sl('Thời điểm t (× 10 giây)', 0, 12, 0.5, 't', v2 => fm(v2 * 10, 0) + ' s'), xr(E)],
    top: () => `t = ${fm(S.t * 10, 0)} s · M${co(M(S.t), 1)}`,
    draw() { const K = cam3(S, 430, 400, 48, 24), m = M(S.t), O = [0, 0, 0], ring = (f, col, lw, dash) => { x.save(); if (dash) x.setLineDash(dash); x.beginPath(); for (let i = 0; i <= 48; i++) { const q = K(f(i * PI / 24)); i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1]); } x.strokeStyle = col; x.lineWidth = lw; x.stroke(); x.restore(); };
      pg(x, [[-7, -6, 0], [7, -6, 0], [7, 6, 0], [-7, 6, 0]].map(K), 'rgba(95,208,138,.08)', 'rgba(95,208,138,.3)', 1.5); axes3(x, K, 6.4, 0); ring(a => [R * Math.cos(a), R * Math.sin(a), 0], C.b, 3); [0, PI / 2].forEach(p => { x.beginPath(); for (let i = 0; i <= 24; i++) { const a = i * PI / 24, q = K([R * Math.cos(a) * Math.cos(p), R * Math.cos(a) * Math.sin(p), R * Math.sin(a)]); i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1]); } x.strokeStyle = 'rgba(111,182,255,.5)'; x.lineWidth = 2; x.stroke(); });
      sg(x, K(A), K(M(12)), C.d, 2, [7, 7]); sg(x, K(A), K(m), C.y, 4); sg(x, K(m), K([m[0], m[1], 0]), C.d, 2, [5, 6]); const col = S.show ? (nr(m) <= R ? C.g : C.r) : C.w; sg(x, K(O), K(m), col, 3); P3(x, K, A, 'A', C.d, -18, -14, 6); const q = K(m); tx(x, '🚁', q[0], q[1] - 4, 40, C.w); dot(x, K(O), 8, C.w);
      T(x, 'M = A + t·v', 90, 30, C.y, 800); T(x, 't = ' + fm(S.t * 10, 0) + ' s', 135, 28); T(x, 'Vị trí flycam:', 210, 26); T(x, hid(S, 'M' + co(m, 1)), 255, 34, C.y, 800); T(x, 'Cách người điều khiển:', 335, 26); T(x, hid(S, fm(nr(m) * 100, 0) + ' m'), 383, 42, col, 800); if (S.show) T(x, nr(m) <= R ? 'trong tầm 500 m' : 'ngoài tầm 500 m', 435, 28, col, 800); },
    p: 'Trong không gian Oxyz, khoảng cách giữa hai điểm A, B là AB = √((x_B − x_A)² + (y_B − y_A)² + (z_B − z_A)²). Một vật chuyển động thẳng đều có vị trí M = A + t·v, tức là mỗi toạ độ thay đổi đều theo thời gian. Ra-đa, hệ thống kiểm soát không lưu, định vị vệ tinh đều mô tả vị trí bằng toạ độ trong không gian.',
    note: 'Số liệu (tầm sóng 500 m, vận tốc flycam) là giả định để minh hoạ.',
    ans: 't = 2 (giây thứ 20): M(−4; −2,8; 1,4), OM ≈ 5,08: ngoài tầm. t = 6: M(0; −0,4; 2,2), OM ≈ 2,24: trong tầm. Trong tầm khi khoảng 2,1 ≤ t ≤ 10,0.' };
});
})();
