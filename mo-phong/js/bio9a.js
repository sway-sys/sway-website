/* KHTN 9 – Sinh (1): Mendel (lai một cặp, hai cặp tính trạng), DNA và RNA, tái bản DNA, phiên mã – dịch mã – đột biến gene */
(function () {
'use strict';
const T = THREE, { V, clamp, smooth, lerp } = Lab.u, ui = Lab.ui, lead = Lab.lead, hS = Lab.hSlider, M = Lab.mat.matte, h = Lab.h;
const { tm, stick, cone, ray, dash, tabs, ball, poly, stream, basic, fm, nf, ANS } = Lab.k, UP = V(0, 1, 0);
const wall = root => root.add(Lab.box(22, 11, 0.1, M(0x10182f, 0.9), 0, 4.6, -1.6, 0.05));
const txt = (g, t, x, y, size = 0.42, color = '#ffffff', z = 0.2) => { const s = Lab.textSprite(t, { size, color }); s.position.set(x, y, z); g.add(s); return s; };
const BASE = { A: 0x4fbf6a, T: 0xd9534a, U: 0xff9a3a, G: 0xe8c23a, C: 0x4a8fe0 }, COMP = { A: 'T', T: 'A', G: 'C', C: 'G' }, RNA = { A: 'U', T: 'A', G: 'C', C: 'G' };
const nt = (g, ch, x, y, s = 0.62) => { const n = new T.Group(); n.add(Lab.box(s, s, 0.3, M(BASE[ch], 0.5), 0, 0, 0, 0.08)); txt(n, ch, 0, 0, s * 0.62, '#10182f', 0.2).material.depthTest = false; n.position.set(x, y, 0); g.add(n); return n; };
Lab.kb = { wall, txt, nt, BASE, COMP, RNA };

/* ---------- Lai một cặp tính trạng ---------- */
const flower = (g, x, y, purple, s = 1) => { const p = new T.Group(); p.add(Lab.cyl(0.07, 1.2, M(0x3f9f4a, 0.8), 0, 0.6, 0, 8), ball(0.24, M(0x3f9f4a, 0.8), 0.25, 0.55, 0, 1.4, 0.5, 0.8)); const c = purple ? 0xa04ad8 : 0xf6f4fa; for (let i = 0; i < 5; i++) { const a = i / 5 * 6.283; p.add(ball(0.26, M(c, 0.6), Math.cos(a) * 0.3, 1.35 + Math.sin(a) * 0.3, 0, 1, 1, 0.5)); } p.add(ball(0.14, M(0xffd84a, 0.5), 0, 1.35, 0.12)); p.position.set(x, y, 0); p.scale.setScalar(s); g.add(p); return p; };
Lab.register({
  id: 'lai-mot-cap-tinh-trang', subject: 'khtn', group: 'KHTN 9 · Mendel: lai một cặp tính trạng', icon: '🌸', title: 'Lai một cặp tính trạng', desc: 'Thí nghiệm của Mendel trên đậu Hà Lan: P thuần chủng → F₁ đồng tính → F₂ phân li 3 trội : 1 lặn; phép lai phân tích',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, st: 0, gt: 0, go: false, show: false }, A = { key: '' }, G = new T.Group(); wall(root); root.add(G);
    const lb = ctx.label('', V(0, 8.1, 0), 'red'); lb.pri = 4; const gam = (x, y, t) => { G.add(ball(0.3, tm(0xffe9a0, 0.5), x, y, 0)); txt(G, t, x, y, 0.4, '#10182f', 0.35); };
    function scene() { Lab.clearGroup(G);
      if (S.tab === 0) { txt(G, 'P', -8.6, 6.6, 0.5, '#ffd84a'); flower(G, -7.2, 5.9, true, 0.85); txt(G, '×', -6.1, 6.6, 0.5); flower(G, -5.0, 5.9, false, 0.85); txt(G, 'AA', -7.2, 5.55, 0.4); txt(G, 'aa', -5.0, 5.55, 0.4);
        if (S.st >= 1) { txt(G, 'F₁', -8.6, 4.2, 0.5, '#ffd84a'); flower(G, -6.1, 3.5, true, 0.85); txt(G, 'Aa · 100% hoa tím', -6.1, 3.15, 0.4); ray(G, V(-6.1, 5.35, 0), V(-6.1, 4.95, 0), basic(0xffd84a), 0.03, 0.99); }
        if (S.st >= 2) { txt(G, 'F₁ × F₁:  Aa × Aa', 2.6, 7.55, 0.44, '#ffd84a'); const X = [1.4, 4.0], Y = [5.0, 2.9]; ['A', 'a'].forEach((a, i) => { gam(X[i], 6.8, a); gam(-0.6, Y[i] + 0.8, a); }); stick(G, V(0.1, 6.35, 0), V(5.3, 6.35, 0), 0.02, basic(0xb8c0d8)); stick(G, V(0.1, 6.35, 0), V(0.1, 2.75, 0), 0.02, basic(0xb8c0d8));
          ['A', 'a'].forEach((a, i) => ['A', 'a'].forEach((b, j) => { const gt = [a, b].sort().join(''); flower(G, X[i] - 0.5, Y[j], gt !== 'aa', 0.8); txt(G, gt, X[i] + 0.55, Y[j] + 0.9, 0.44); })); }
      } else { flower(G, -6.4, 5.2, true, 1); txt(G, S.gt ? 'Aa' : 'AA', -6.4, 4.85, 0.44); txt(G, '×', -5.0, 6.0, 0.55); flower(G, -3.6, 5.2, false, 1); txt(G, 'aa', -3.6, 4.85, 0.44);
        if (S.go) { ray(G, V(-2.3, 6.0, 0), V(-0.9, 6.0, 0), basic(0xffd84a), 0.04, 0.99); for (let i = 0; i < 4; i++) { const pu = S.gt ? i % 2 === 0 : true; flower(G, 0.6 + i * 1.9, 5.2, pu, 0.9); txt(G, pu ? 'Aa' : 'aa', 0.6 + i * 1.9, 4.85, 0.42); } } }
    }
    function paint() {
      const tb = tabs(S, ['Thí nghiệm của Mendel', 'Lai phân tích'], () => { S.st = 0; S.go = false; });
      if (S.tab === 0) lead(hud, paint, S, tb, ['P: hoa tím thuần chủng × hoa trắng thuần chủng', 'F₁: tất cả hoa tím', 'F₂: cho F₁ tự thụ phấn'][S.st],
        ['Mendel cho giao phấn hai giống đậu Hà Lan <b>thuần chủng</b> khác nhau về một <b>cặp tính trạng tương phản</b>: hoa tím (AA) và hoa trắng (aa). <b>Dự đoán: các cây con F₁ có hoa màu gì: tím, trắng, hay tím nhạt?</b>', 'Tất cả cây F₁ đều có hoa tím. Tính trạng hoa trắng dường như biến mất. <b>Dự đoán: cho các cây F₁ tự thụ phấn thì F₂ có xuất hiện lại hoa trắng không? Nếu có thì tỉ lệ bao nhiêu?</b>', 'Mỗi cây F₁ (Aa) cho hai loại giao tử A và a với tỉ lệ ngang nhau. Bảng bên phải (khung Punnett) tổ hợp các giao tử đực và cái. <b>Hãy đếm: bao nhiêu phần hoa tím, bao nhiêu phần hoa trắng? Có mấy kiểu gene?</b>'][S.st],
        ['F₁ <b>đồng tính</b>: 100% hoa tím. Tính trạng biểu hiện ở F₁ là <b>tính trạng trội</b> (hoa tím), tính trạng không biểu hiện là <b>tính trạng lặn</b> (hoa trắng). Cây P thuần chủng AA chỉ cho giao tử A, cây aa chỉ cho giao tử a, nên F₁ đều có <b>kiểu gene</b> Aa (dị hợp) và <b>kiểu hình</b> hoa tím.', 'Mendel giải thích: mỗi tính trạng do một cặp <b>nhân tố di truyền</b> (nay gọi là gene, gồm 2 <b>allele</b>) quy định. Ở F₁ (Aa), allele trội A lấn át allele lặn a, nhưng allele a <b>không bị hòa lẫn</b> hay mất đi. Bấm sang F₂ để kiểm chứng.', 'F₂ có tỉ lệ kiểu gene <b>1 AA : 2 Aa : 1 aa</b>, tỉ lệ kiểu hình <b>3 hoa tím : 1 hoa trắng</b> (Mendel đếm được 705 tím : 224 trắng). <b>Quy luật phân li:</b> mỗi tính trạng do một cặp nhân tố di truyền quy định; khi hình thành giao tử, hai nhân tố trong cặp <b>phân li đồng đều</b> về các giao tử, mỗi giao tử chỉ chứa một nhân tố của cặp.'][S.st],
        [[S.st < 2 ? '▶ Thế hệ tiếp theo' : '↺ Về thế hệ P', () => { S.st = (S.st + 1) % 3; S.show = false; }, 'pri']]);
      else lead(hud, paint, S, tb.concat(['|'], [['Cây hoa tím thứ nhất', () => { S.gt = 0; S.go = false; S.show = false; }, S.gt ? '' : 'on'], ['Cây hoa tím thứ hai', () => { S.gt = 1; S.go = false; S.show = false; }, S.gt ? 'on' : '']]), 'Lai cây hoa tím chưa biết kiểu gene với cây hoa trắng (aa)',
        'Cây hoa tím có thể mang kiểu gene AA hoặc Aa, nhìn bề ngoài không phân biệt được. Đem lai nó với cây mang tính trạng lặn (aa). <b>Dự đoán: nếu cây đem lai là AA thì đời con thế nào? Nếu là Aa thì sao?</b>' + (S.go ? ' Quan sát đời con rồi suy ra kiểu gene của cây hoa tím này.' : ''),
        S.gt ? 'Đời con <b>phân tính 1 hoa tím : 1 hoa trắng</b> → cây hoa tím đem lai có kiểu gene <b>dị hợp Aa</b> (cho hai loại giao tử A và a). Sơ đồ: Aa × aa → 1 Aa : 1 aa. <b>Phép lai phân tích</b> là phép lai giữa cơ thể mang tính trạng trội cần xác định kiểu gene với cơ thể mang tính trạng lặn; dùng để kiểm tra độ thuần chủng của giống.' : 'Đời con <b>đồng tính, 100% hoa tím</b> → cây hoa tím đem lai có kiểu gene <b>đồng hợp AA</b> (thuần chủng, chỉ cho một loại giao tử A). Sơ đồ: AA × aa → 100% Aa. <b>Phép lai phân tích</b> là phép lai giữa cơ thể mang tính trạng trội cần xác định kiểu gene với cơ thể mang tính trạng lặn.',
        [[S.go ? '↺ Làm lại' : '▶ Cho lai và xem đời con', () => { S.go = !S.go; }, 'pri']]);
    }
    ctx.view([0, 5.6, 23], [0, 4.4, 0], { min: 6, max: 60 });
    ui.title(P, 'Lai một cặp tính trạng', 'KHTN 9 · Mendel: lai một cặp tính trạng');
    ui.p(P, '<b>Di truyền</b> là hiện tượng truyền đạt các tính trạng của bố mẹ, tổ tiên cho các thế hệ con cháu. <b>Biến dị</b> là hiện tượng con sinh ra khác với bố mẹ và khác nhau về nhiều chi tiết. Cả hai đều do <b>gene</b> quy định, vì vậy gene được xem là trung tâm của di truyền học. Ý tưởng “nhân tố di truyền” của Mendel chính là cơ sở cho khái niệm gene ngày nay.');
    ui.p(P, '<b>Thuật ngữ:</b> tính trạng, cặp tính trạng tương phản, nhân tố di truyền (gene), allele, kiểu gene, kiểu hình, thuần chủng (dòng thuần), trội, lặn. <b>Kí hiệu:</b> P (bố mẹ), × (phép lai), G (giao tử), F₁, F₂ (thế hệ con).');
    ui.note(P, 'Phương pháp của Mendel: tạo dòng thuần, lai các cặp bố mẹ khác nhau về một vài tính trạng, theo dõi riêng từng tính trạng qua nhiều thế hệ, dùng toán thống kê.');
    Lab.details(P, ANS, 'P: AA × aa → F₁: 100% Aa (hoa tím) → F₂: 1 AA : 2 Aa : 1 aa (3 tím : 1 trắng).<br>Lai phân tích: con đồng tính → cây trội là AA; con phân tính 1 : 1 → cây trội là Aa.');
    paint();
    return { hudOnly: true, update() { const key = [S.tab, S.st, S.gt, S.go].join('|'); if (key !== A.key) { A.key = key; scene(); } lb.el.textContent = S.tab === 0 ? ['P thuần chủng: AA × aa', 'F₁: 100% Aa (hoa tím)', 'F₂: 1 AA : 2 Aa : 1 aa → 3 hoa tím : 1 hoa trắng'][S.st] : !S.go ? 'Hoa tím (AA hay Aa?) × hoa trắng aa' : S.gt ? 'Đời con 1 tím : 1 trắng → cây đem lai là Aa' : 'Đời con 100% tím → cây đem lai là AA'; } };
  },
});

/* ---------- Lai hai cặp tính trạng ---------- */
Lab.register({
  id: 'lai-hai-cap-tinh-trang', subject: 'khtn', group: 'KHTN 9 · Mendel: lai hai cặp tính trạng', icon: '🫛', title: 'Lai hai cặp tính trạng', desc: 'Hạt vàng trơn × hạt xanh nhăn: F₂ có 16 tổ hợp, tỉ lệ 9 : 3 : 3 : 1; quy luật phân li độc lập',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { st: 0, hi: 0, show: false }, A = { key: '' }, G = new T.Group(); wall(root); root.add(G); let CELLS = [];
    const seed = (g, x, y, gt, s = 1) => { const yel = gt.includes('A'), smo = gt.includes('B'), m = new T.MeshStandardMaterial({ color: yel ? 0xf2c230 : 0x5fb84a, roughness: smo ? 0.35 : 0.95, flatShading: !smo, transparent: true }), b = new T.Mesh(smo ? new T.SphereGeometry(0.36, 20, 14) : new T.IcosahedronGeometry(0.36, 0), m); b.position.set(x, y, 0); b.scale.setScalar(s); g.add(b); return { m, cls: (yel ? 0 : 2) + (smo ? 0 : 1) }; };
    const CL = ['Vàng, trơn', 'Vàng, nhăn', 'Xanh, trơn', 'Xanh, nhăn'], lb = ctx.label('', V(0, 8.15, 0), 'red'); lb.pri = 4;
    function scene() { Lab.clearGroup(G); CELLS = []; txt(G, 'P', -8.8, 6.6, 0.5, '#ffd84a'); seed(G, -7.6, 6.6, 'AB', 1.2); txt(G, '×', -6.6, 6.6, 0.5); seed(G, -5.6, 6.6, 'ab', 1.2); txt(G, 'AABB', -7.6, 5.9, 0.36); txt(G, 'aabb', -5.6, 5.9, 0.36);
      if (S.st >= 1) { txt(G, 'F₁', -8.8, 4.4, 0.5, '#ffd84a'); seed(G, -6.6, 4.4, 'AB', 1.2); txt(G, 'AaBb · 100% vàng, trơn', -6.6, 3.7, 0.36); ray(G, V(-6.6, 5.6, 0), V(-6.6, 5.05, 0), basic(0xffd84a), 0.03, 0.99); }
      if (S.st >= 2) { const GM = ['AB', 'Ab', 'aB', 'ab'], X = i => -1.4 + i * 1.75, Y = j => 6.35 - j * 1.08; GM.forEach((g, i) => { txt(G, g, X(i), 7.35, 0.4, '#ffe9a0'); txt(G, g, -2.9, Y(i), 0.4, '#ffe9a0'); }); stick(G, V(-2.3, 6.95, 0), V(4.8, 6.95, 0), 0.02, basic(0xb8c0d8)); stick(G, V(-2.3, 6.95, 0), V(-2.3, 2.6, 0), 0.02, basic(0xb8c0d8));
        GM.forEach((a, i) => GM.forEach((b, j) => { const gt = [a[0], b[0]].sort().join('') + [a[1], b[1]].sort().join(''), c = seed(G, X(i) - 0.35, Y(j), gt, 0.85); c.t = txt(G, gt, X(i) + 0.42, Y(j), 0.3); CELLS.push(c); })); }
    }
    function paint() {
      lead(hud, paint, S, S.st === 2 ? [['Tất cả', () => S.hi = 0, S.hi === 0 ? 'on' : '']].concat(CL.map((c, k) => [c, () => S.hi = k + 1, S.hi === k + 1 ? 'on' : ''])) : [], ['P: hạt vàng, trơn × hạt xanh, nhăn (thuần chủng)', 'F₁: tất cả hạt vàng, trơn', 'F₂: F₁ tự thụ phấn, 16 tổ hợp giao tử'][S.st],
        ['Mendel lai hai giống đậu Hà Lan thuần chủng khác nhau về <b>hai cặp tính trạng</b>: màu hạt (vàng A trội, xanh a lặn) và hình dạng hạt (trơn B trội, nhăn b lặn). <b>Dự đoán: hạt F₁ có kiểu hình thế nào?</b>', 'F₁ đều vàng, trơn (AaBb). <b>Dự đoán: cây F₁ cho mấy loại giao tử? Ở F₂ có xuất hiện kiểu hình nào khác bố mẹ ban đầu (P) không?</b>', 'Cây F₁ (AaBb) cho 4 loại giao tử AB, Ab, aB, ab với tỉ lệ bằng nhau. <b>Bấm từng nút kiểu hình để đếm số ô. Tỉ lệ bốn loại kiểu hình là bao nhiêu? Xét riêng màu hạt, riêng dạng hạt thì tỉ lệ thế nào?</b>'][S.st],
        ['F₁ <b>100% hạt vàng, trơn</b>: vàng trội so với xanh, trơn trội so với nhăn. P: AABB × aabb → giao tử AB và ab → F₁: AaBb.', 'Nếu hai cặp nhân tố di truyền phân li <b>độc lập</b> với nhau thì F₁ cho 4 loại giao tử AB, Ab, aB, ab, và F₂ sẽ có cả hai kiểu hình mới: vàng nhăn, xanh trơn. Bấm sang F₂ để kiểm chứng.', 'F₂: <b>9 vàng, trơn : 3 vàng, nhăn : 3 xanh, trơn : 1 xanh, nhăn</b> (Mendel thu được 315 : 101 : 108 : 32). Xét riêng: vàng : xanh = 12 : 4 = 3 : 1; trơn : nhăn = 3 : 1; và 9 : 3 : 3 : 1 = (3 : 1) × (3 : 1). <b>Quy luật phân li độc lập:</b> các cặp nhân tố di truyền phân li độc lập với nhau trong quá trình phát sinh giao tử. Vàng nhăn và xanh trơn là các <b>biến dị tổ hợp</b>: tổ hợp lại các tính trạng của bố mẹ, làm sinh vật đa dạng.'][S.st],
        [[S.st < 2 ? '▶ Thế hệ tiếp theo' : '↺ Về thế hệ P', () => { S.st = (S.st + 1) % 3; S.hi = 0; S.show = false; }, 'pri']]);
    }
    ctx.view([0, 5.6, 23], [0, 4.4, 0], { min: 6, max: 60 });
    ui.title(P, 'Lai hai cặp tính trạng', 'KHTN 9 · Mendel: lai hai cặp tính trạng');
    ui.eq(P, '9 : 3 : 3 : 1 = (3 : 1) × (3 : 1)');
    ui.p(P, 'Hạt trơn vẽ bằng viên tròn nhẵn, hạt nhăn vẽ bằng viên có góc cạnh. Hàng trên và cột trái của bảng là giao tử của bố và mẹ.');
    Lab.details(P, ANS, 'F₂ có 9 kiểu gene, 4 kiểu hình: 9 A–B– : 3 A–bb : 3 aaB– : 1 aabb.<br>Biến dị tổ hợp: vàng, nhăn và xanh, trơn (khác P).<br>Điều kiện nghiệm đúng: các cặp gene nằm trên các cặp nhiễm sắc thể khác nhau.');
    paint();
    return { hudOnly: true, update() { const key = String(S.st); if (key !== A.key) { A.key = key; scene(); } const n = [0, 0, 0, 0]; CELLS.forEach(c => { n[c.cls]++; const on = S.hi === 0 || c.cls === S.hi - 1; c.m.opacity = on ? 1 : 0.12; c.t.material.opacity = on ? 1 : 0.2; });
      lb.el.textContent = S.st === 0 ? 'P: AABB × aabb' : S.st === 1 ? 'F₁: 100% AaBb (vàng, trơn)' : S.hi ? CL[S.hi - 1] + ': ' + n[S.hi - 1] + ' / 16 ô' : 'F₂: 9 vàng trơn : 3 vàng nhăn : 3 xanh trơn : 1 xanh nhăn'; } };
  },
});

/* ---------- DNA và RNA ---------- */
Lab.register({
  id: 'dna-rna', subject: 'khtn', group: 'KHTN 9 · Nucleic acid và gene', icon: '🧬', title: 'DNA và RNA', desc: 'Chuỗi xoắn kép DNA với 4 loại nucleotide A, T, G, C bắt cặp bổ sung; RNA một mạch có U thay cho T',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { rna: false, tw: 0.55, show: false }, A = { key: '' }, G = new T.Group(); wall(root); root.add(G); G.position.set(0, 0, 0);
    const SEQ = 'ATGCCGTAAGCTTAGC', lb = ctx.label('', V(0, 8.2, 0), 'red'); lb.pri = 4;
    function scene() { Lab.clearGroup(G); const R = 1.5, bm = [M(0x6d7fb8, 0.5), M(0xb86d9a, 0.5)]; let prev = null;
      for (let i = 0; i < SEQ.length; i++) { const y = 2.5 + i * 0.34, a = i * S.tw, p0 = V(Math.cos(a) * R, y, Math.sin(a) * R), p1 = V(-Math.cos(a) * R, y, -Math.sin(a) * R), c0 = S.rna ? RNA[COMP[SEQ[i]]] : SEQ[i], c1 = COMP[SEQ[i]], mid = S.rna ? p0.clone().lerp(p1, 0.42) : p0.clone().lerp(p1, 0.5);
        G.add(ball(0.2, bm[0], p0.x, p0.y, p0.z)); stick(G, p0, mid, 0.09, M(BASE[c0], 0.5)); txt(G, c0, lerp(p0.x, mid.x, 0.5), y, 0.3, '#ffffff', lerp(p0.z, mid.z, 0.5)); if (prev) stick(G, prev[0], p0, 0.09, bm[0]);
        if (!S.rna) { G.add(ball(0.2, bm[1], p1.x, p1.y, p1.z)); stick(G, mid, p1, 0.09, M(BASE[c1], 0.5)); txt(G, c1, lerp(p1.x, mid.x, 0.5), y, 0.3, '#ffffff', lerp(p1.z, mid.z, 0.5)); if (prev) stick(G, prev[1], p1, 0.09, bm[1]); } prev = [p0, p1]; } }
    function paint() {
      lead(hud, paint, S, [['DNA', () => { S.rna = false; S.show = false; }, S.rna ? '' : 'on'], ['RNA', () => { S.rna = true; S.show = false; }, S.rna ? 'on' : '']], S.rna ? 'Phân tử RNA: một mạch' : 'Phân tử DNA: chuỗi xoắn kép',
        S.rna ? 'RNA được tạo ra từ một mạch của gene. <b>Dự đoán: so với DNA, RNA khác ở những điểm nào (số mạch, các loại đơn phân)?</b>' : 'Mỗi bậc thang là một cặp nucleotide; kéo thanh trượt về 0 để duỗi thẳng chuỗi xoắn thành chiếc thang cho dễ đọc. <b>Dự đoán: A luôn đứng đối diện với loại nào? G đối diện với loại nào? Biết trình tự một mạch có suy ra được mạch kia không?</b>',
        S.rna ? '<b>RNA</b> (ribonucleic acid) chỉ có <b>một mạch</b>, gồm 4 loại ribonucleotide <b>A, U, G, C</b> (U thay cho T), ngắn hơn DNA nhiều. Ba loại RNA theo chức năng: <b>mRNA</b> (RNA thông tin) mang thông tin quy định trình tự amino acid từ gene đến ribosome; <b>tRNA</b> (RNA vận chuyển) mang amino acid đến ribosome; <b>rRNA</b> (RNA ribosome) cấu tạo nên ribosome.' : '<b>DNA</b> (deoxyribonucleic acid) gồm <b>hai mạch xoắn song song</b>, mỗi mạch là chuỗi các nucleotide thuộc 4 loại <b>A, T, G, C</b>. Giữa hai mạch, các nucleotide liên kết theo <b>nguyên tắc bổ sung: A – T, G – C</b>, nên biết một mạch sẽ suy ra mạch kia. Chỉ với 4 loại nucleotide nhưng số lượng, thành phần và <b>trình tự sắp xếp</b> khác nhau tạo ra vô số phân tử DNA: DNA vừa đa dạng vừa đặc thù cho từng loài, từng cá thể. Chức năng: <b>lưu giữ, bảo quản và truyền đạt thông tin di truyền</b>. <b>Gene</b> là một đoạn DNA mang thông tin quy định một sản phẩm (RNA hoặc protein).', [],
        hS('Độ xoắn', 0, 0.6, 0.05, S.tw, v => { S.tw = v; }, v => v === 0 ? 'duỗi thẳng' : fm(v, 2)));
    }
    ctx.view([0, 5.8, 23], [0, 4.6, 0], { min: 6, max: 60 });
    ui.title(P, 'DNA và RNA', 'KHTN 9 · Nucleic acid và gene');
    ui.p(P, '<b>Nucleic acid</b> gồm DNA và RNA, là các phân tử rất lớn cấu tạo theo nguyên tắc đa phân, đơn phân là các nucleotide.');
    ui.note(P, 'Vì mỗi người có trình tự DNA riêng (trừ sinh đôi cùng trứng) nên phân tích DNA được dùng để xác định huyết thống, nhận dạng cá nhân trong pháp y.');
    Lab.details(P, ANS, 'A – T, G – C. Mạch 1: A T G C C G → mạch 2: T A C G G C.<br>RNA: một mạch, có U thay cho T. mRNA, tRNA, rRNA.');
    paint();
    return { hudOnly: true, update(dt, time) { const key = S.rna + '|' + S.tw; if (key !== A.key) { A.key = key; scene(); } G.rotation.y = S.tw === 0 ? 0 : time * 0.35; lb.el.textContent = S.rna ? 'RNA: một mạch · A, U, G, C' : 'DNA: hai mạch · A – T, G – C'; } };
  },
});

/* ---------- Tái bản DNA ---------- */
Lab.register({
  id: 'tai-ban-dna', subject: 'khtn', group: 'KHTN 9 · Tái bản DNA và phiên mã', icon: '🧬', title: 'Tái bản DNA', desc: 'Hai mạch DNA tách nhau, các nucleotide tự do bắt cặp bổ sung với từng mạch, tạo hai DNA con giống hệt DNA mẹ',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { go: false, show: false }, A = { p: 0 }, SEQ = 'ATGCCGTAAGCT', N = SEQ.length, X = i => -6.05 + i * 1.1, YM = 4.9; wall(root);
    const ROW = Array.from(SEQ, (c, i) => ({ t: nt(root, c, X(i), YM + 0.36), b: nt(root, COMP[c], X(i), YM - 0.36), nt: nt(root, COMP[c], X(i), 0), nb: nt(root, c, X(i), 0) }));
    ROW.forEach(r => [r.nt, r.nb].forEach(n => n.children[0].material = M(n.children[0].material.color.clone().lerp(new T.Color(0xffffff), 0.45).getHex(), 0.5)));
    const enz = ball(0.7, tm(0xffd84a, 0.35)); root.add(enz); const lb = ctx.label('', V(0, 8.1, 0), 'red'); lb.pri = 4;
    function paint() {
      lead(hud, paint, S, [], 'DNA tự nhân đôi trước khi tế bào phân chia',
        'Trên là phân tử DNA mẹ gồm hai mạch bổ sung. Trong môi trường tế bào có sẵn các nucleotide tự do. <b>Dự đoán: muốn tạo ra hai phân tử DNA giống hệt DNA mẹ thì hai mạch cũ phải làm gì? Mỗi DNA con gồm mạch cũ hay mạch mới?</b>',
        '<b>Tái bản DNA</b> gồm các giai đoạn: (1) DNA <b>tháo xoắn</b>, hai mạch đơn <b>tách nhau</b>; (2) các nucleotide tự do trong môi trường tế bào liên kết với nucleotide trên mỗi mạch đơn theo <b>nguyên tắc bổ sung</b> (A – T, G – C), mỗi mạch cũ làm khuôn cho một mạch mới (màu nhạt). <b>Kết quả:</b> từ 1 DNA mẹ tạo ra <b>2 DNA con giống nhau và giống DNA mẹ</b>; mỗi DNA con có một mạch cũ và một mạch mới (nguyên tắc bán bảo toàn). <b>Ý nghĩa:</b> truyền đạt thông tin di truyền ổn định qua các thế hệ tế bào và cơ thể.',
        [[S.go ? '↺ Làm lại' : '▶ Bắt đầu tái bản', () => { S.go = !S.go; A.p = 0; }, 'pri']]);
    }
    ctx.view([0, 5.6, 23], [0, 4.4, 0], { min: 6, max: 60 });
    ui.title(P, 'Tái bản DNA', 'KHTN 9 · Tái bản DNA và phiên mã');
    ui.p(P, 'Màu đậm: mạch của DNA mẹ. Màu nhạt: mạch mới được tổng hợp. Quả cầu vàng tượng trưng cho enzyme tháo xoắn và tách hai mạch.');
    Lab.details(P, ANS, 'Hai mạch tách nhau, mỗi mạch làm khuôn. Mỗi DNA con gồm 1 mạch cũ + 1 mạch mới.<br>Ví dụ: mạch khuôn A T G C → mạch mới T A C G.');
    paint();
    return { hudOnly: true, update(dt) { if (S.go) A.p = Math.min(1, A.p + dt / 9); const f = lerp(-7.5, 8.5, A.p), done = A.p >= 1;
      ROW.forEach((r, i) => { const q = smooth(clamp((f - X(i)) / 1.6)), n = clamp((f - X(i) - 1.6) / 1.2); r.t.position.y = YM + 0.36 + 1.55 * q; r.b.position.y = YM - 0.36 - 1.55 * q; r.nt.visible = r.nb.visible = n > 0; r.nt.position.y = lerp(YM + 0.4, YM + 1.19, smooth(n)); r.nb.position.y = lerp(YM - 0.4, YM - 1.19, smooth(n)); });
      enz.visible = S.go && !done; enz.position.set(f, YM, 0.2); lb.el.textContent = !S.go ? 'DNA mẹ: hai mạch bổ sung A – T, G – C' : done ? 'Hai DNA con giống hệt DNA mẹ, mỗi DNA có 1 mạch cũ + 1 mạch mới' : 'Hai mạch tách nhau, nucleotide tự do bắt cặp bổ sung'; } };
  },
});

/* ---------- Phiên mã, dịch mã, đột biến gene ---------- */
const CODON = { AUG: 'Met', GCU: 'Ala', UUC: 'Phe', GGA: 'Gly', UAA: '■', UAC: 'Tyr', CUU: 'Leu', UCG: 'Ser', GAU: 'Asp', AGC: 'Ser', UUU: 'Phe', CGG: 'Arg', AUA: 'Ile' }, AAC = { Met: 0xff7a5a, Ala: 0x6dc8ff, Phe: 0xffd84a, Gly: 0x6dff9a, Tyr: 0xc88aff, Leu: 0xffa0c8, Ser: 0x9fe0d0, Asp: 0xff9a3a, Arg: 0x8a9aff, Ile: 0xd0d860 };
const mrna = tpl => Array.from(tpl, c => RNA[c]).join(''), codons = m => m.match(/.{3}/g) || [], XS = i => -6.3 + i * 0.78 + Math.floor(i / 3) * 0.3;
Lab.register({
  id: 'phien-ma-dich-ma', subject: 'khtn', group: 'KHTN 9 · Từ gene đến protein', icon: '🧫', title: 'Phiên mã, dịch mã', desc: 'Từ gene đến tính trạng: phiên mã tạo mRNA, dịch mã tạo chuỗi amino acid; đột biến gene làm thay đổi protein',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, go: false, k: 0, mu: 0, show: false }, A = { p: 0, key: '' }, G = new T.Group(); wall(root); root.add(G); const TPL = 'TACCGAAAGCCTATT';
    const MU = [['Bình thường', TPL, -1, 'Gene bình thường.'], ['Thay thế một cặp', 'TACCGAATGCCTATT', 7, 'Thay một cặp nucleotide (A–T thành T–A) chỉ làm đổi <b>một bộ ba</b>: amino acid thứ ba Phe bị thay bằng Tyr, các amino acid khác giữ nguyên. Bệnh hồng cầu hình liềm ở người do một đột biến thay thế như vậy.'], ['Mất một cặp', 'TACGAAAGCCTATT', 3, 'Mất một cặp nucleotide làm khung đọc <b>lệch đi từ vị trí đột biến</b>: mọi bộ ba phía sau đều thay đổi, chuỗi amino acid khác hẳn. Thường gây hậu quả nặng.'], ['Thêm một cặp', 'TACTCGAAAGCCTATT', 3, 'Thêm một cặp nucleotide cũng làm <b>lệch khung đọc</b> từ vị trí đột biến trở về sau, chuỗi amino acid thay đổi hoàn toàn.']];
    let RN = [], AA = [], rib = null; const lb = ctx.label('', V(0, 8.15, 0), 'red'); lb.pri = 4;
    const bead = (name, x, y) => { const g = new T.Group(); g.add(ball(0.42, M(AAC[name] || 0x8f98a8, 0.5))); txt(g, name, 0, 0, 0.3, '#10182f', 0.45); g.position.set(x, y, 0); G.add(g); return g; };
    function scene() { Lab.clearGroup(G); RN = []; AA = []; rib = null;
      if (S.tab === 0) { txt(G, 'Gene (DNA)', -7.9, 6.9, 0.36, '#ffd84a'); txt(G, 'mRNA', -7.9, 4.4, 0.36, '#ffd84a'); Array.from(TPL, (c, i) => { nt(G, COMP[c], XS(i), 6.9, 0.6); nt(G, c, XS(i), 6.2, 0.6); RN.push(nt(G, RNA[c], XS(i), 4.4, 0.6)); }); txt(G, 'mạch khuôn', 7.6, 6.2, 0.32, '#cfd6ea'); rib = ball(0.75, tm(0xffd84a, 0.35)); G.add(rib); }
      else if (S.tab === 1) { const m = mrna(TPL); txt(G, 'mRNA', -7.9, 3.9, 0.36, '#ffd84a'); Array.from(m, (c, i) => nt(G, c, XS(i), 3.9, 0.6)); codons(m).forEach((c, k) => { AA.push(CODON[c] === '■' ? null : bead(CODON[c], -5.0 + k * 0.95, 6.6)); if (k && AA[k]) { const l = Lab.box(0.2, 0.08, 0.08, M(0xe8ecf5, 0.5), -0.475, 0, 0, 0.02); AA[k].add(l); } }); rib = new T.Group(); rib.add(ball(1.0, tm(0xb8c0ff, 0.3), 0, 0, 0, 1.35, 0.9, 0.8), ball(0.8, tm(0xb8c0ff, 0.3), 0, 0.9, 0, 1.2, 0.7, 0.8)); G.add(rib); }
      else { const mu = MU[S.mu], t = mu[1], m = mrna(t), n0 = codons(mrna(TPL)); txt(G, 'Mạch khuôn', -8.0, 6.9, 0.34, '#ffd84a'); txt(G, 'mRNA', -8.0, 5.6, 0.34, '#ffd84a'); txt(G, 'Protein', -8.0, 4.0, 0.34, '#ffd84a'); Array.from(t, (c, i) => { nt(G, c, XS(i), 6.9, 0.6); nt(G, m[i], XS(i), 5.6, 0.6); });
        if (mu[2] >= 0) { const x = XS(mu[2]) - (S.mu === 2 ? 0.39 : 0); cone(G, V(x, 7.75, 0), V(0, -1, 0), 0.2, 0.45, basic(0xff5a4a)); }
        codons(m).forEach((c, k) => { const a = CODON[c] || '?'; if (a === '■') { txt(G, 'kết thúc', XS(k * 3 + 1), 4.0, 0.32, '#cfd6ea'); return; } const b = bead(a, XS(k * 3 + 1), 4.0); if (CODON[n0[k]] !== a) { const r = new T.Mesh(new T.TorusGeometry(0.55, 0.05, 8, 30), basic(0xff5a4a)); b.add(r); } }); }
    }
    function paint() {
      const tb = tabs(S, ['Phiên mã', 'Dịch mã', 'Đột biến gene'], () => { S.go = false; A.p = 0; S.k = 0; });
      if (S.tab === 0) lead(hud, paint, S, tb, 'Phiên mã: tổng hợp mRNA từ mạch khuôn của gene',
        'Gene là một đoạn DNA; chỉ <b>một mạch</b> (mạch khuôn) được dùng để tổng hợp RNA. <b>Dự đoán: nucleotide nào của RNA sẽ ghép với A, T, G, C trên mạch khuôn? Trình tự mRNA giống mạch nào của gene?</b>',
        '<b>Phiên mã</b> là quá trình tổng hợp RNA dựa trên mạch khuôn của gene theo nguyên tắc bổ sung: <b>A (khuôn) – U, T – A, G – C, C – G</b>. Kết quả là phân tử mRNA có trình tự giống mạch còn lại của gene (mạch mã hóa), chỉ khác là U thay cho T. mRNA rời nhân ra tế bào chất, mang thông tin đến ribosome.', [[S.go ? '↺ Làm lại' : '▶ Phiên mã', () => { S.go = !S.go; A.p = 0; }, 'pri']]);
      else if (S.tab === 1) lead(hud, paint, S, tb, 'Dịch mã: ribosome đọc mRNA, lắp chuỗi amino acid',
        'Trên mRNA, cứ <b>ba nucleotide liền nhau</b> làm thành một <b>bộ ba mã hóa (codon)</b> quy định một amino acid. Ribosome trượt trên mRNA từng bộ ba một. <b>Dự đoán: mRNA dài 15 nucleotide này tạo ra chuỗi có mấy amino acid? Với 4 loại nucleotide có bao nhiêu bộ ba khác nhau?</b>',
        '<b>Dịch mã</b> là quá trình tổng hợp chuỗi polypeptide (protein) dựa trên trình tự các bộ ba của mRNA; tRNA mang amino acid tương ứng đến ribosome. AUG là bộ ba mở đầu (Met); <b>UAA là bộ ba kết thúc</b>, không mã hóa amino acid, nên 15 nucleotide cho chuỗi <b>4 amino acid</b>: Met – Ala – Phe – Gly. <b>Mã di truyền</b> là mã bộ ba: 4³ = <b>64 bộ ba</b>, đủ để mã hóa 20 loại amino acid. Sơ đồ: <b>gene (DNA) → mRNA → protein → tính trạng</b>. Trình tự nucleotide của gene quy định trình tự amino acid của protein, protein biểu hiện thành tính trạng. Mỗi loài, mỗi cá thể có hệ gene với trình tự nucleotide riêng nên tạo ra các protein khác nhau: đó là cơ sở của <b>sự đa dạng về tính trạng</b> của các loài.', [[S.k >= 5 ? '↺ Làm lại' : '▶ Ribosome trượt một bộ ba', () => { S.k = S.k >= 5 ? 0 : S.k + 1; }, 'pri']]);
      else lead(hud, paint, S, tb.concat(['|'], MU.map((m, k) => [m[0], () => { S.mu = k; S.show = false; }, S.mu === k ? 'on' : ''])), 'Đột biến gene: ' + MU[S.mu][0].toLowerCase(),
        S.mu ? 'Mũi tên đỏ chỉ vị trí cặp nucleotide bị thay đổi trên gene. Amino acid có vòng đỏ là amino acid khác với bình thường. <b>Dự đoán trước khi nhìn kĩ: dạng đột biến này làm thay đổi một amino acid hay nhiều amino acid? Vì sao?</b>' : 'Ba hàng: mạch khuôn của gene, mRNA và chuỗi amino acid bình thường. Chọn một dạng đột biến để so sánh. <b>Dự đoán: thay, mất hay thêm một cặp nucleotide thì dạng nào làm protein thay đổi nhiều nhất?</b>',
        MU[S.mu][3] + ' <b>Đột biến gene</b> là những biến đổi trong cấu trúc của gene, liên quan đến một hoặc một số cặp nucleotide. Phần lớn có hại hoặc trung tính (bạch tạng, máu khó đông, hồng cầu hình liềm), một số có lợi; đột biến gene tạo ra allele mới, là nguồn nguyên liệu cho tiến hóa và chọn giống. Tác nhân: tia phóng xạ, tia tử ngoại, hóa chất độc hại, sai sót khi tái bản DNA.', []);
    }
    ctx.view([0, 5.6, 23], [0, 4.4, 0], { min: 6, max: 60 });
    ui.title(P, 'Từ gene đến protein', 'KHTN 9 · Từ gene đến protein');
    ui.eq(P, 'Gene (DNA) → mRNA → Protein → Tính trạng');
    ui.p(P, 'Ba thẻ dùng chung một gene ngắn gồm 15 cặp nucleotide. Bảng mã: AUG Met · GCU Ala · UUC, UUU Phe · GGA Gly · UAC Tyr · CUU Leu · UCG, AGC Ser · GAU Asp · CGG Arg · AUA Ile · UAA kết thúc.');
    ui.note(P, 'Gene thật dài hàng trăm đến hàng nghìn cặp nucleotide. Mô phỏng lược bỏ tRNA và các bước hoàn thiện mRNA.');
    Lab.details(P, ANS, 'Mạch khuôn TAC CGA AAG CCT ATT → mRNA AUG GCU UUC GGA UAA → Met – Ala – Phe – Gly.<br>Thay thế: Met – Ala – Tyr – Gly. Mất một cặp: Met – Leu – Ser – Asp… Thêm một cặp: Met – Ser – Phe – Arg – Ile…');
    paint();
    return { hudOnly: true, update(dt) { const key = S.tab + '|' + S.mu; if (key !== A.key) { A.key = key; scene(); } if (S.go) A.p = Math.min(1, A.p + dt / 8);
      if (S.tab === 0) { const n = S.go ? A.p * 16 : 0; RN.forEach((r, i) => r.visible = i < Math.floor(n)); rib.visible = S.go && A.p < 1; rib.position.set(XS(clamp(Math.floor(n), 0, 14)), 6.2, 0.3); lb.el.textContent = !S.go ? 'Mạch khuôn: T A C  C G A  A A G  C C T  A T T' : A.p < 1 ? 'Ghép nucleotide theo nguyên tắc bổ sung: A–U, T–A, G–C, C–G' : 'mRNA: AUG GCU UUC GGA UAA'; }
      else if (S.tab === 1) { const k = S.k; AA.forEach((a, i) => { if (a) a.visible = i < k; }); rib.visible = k > 0 && k < 6; const tx = XS(clamp(k - 1, 0, 4) * 3 + 1); rib.position.x = lerp(rib.position.x, tx, Math.min(1, dt * 6)); rib.position.y = 4.1; lb.el.textContent = k === 0 ? 'mRNA: 5 bộ ba (codon)' : k < 5 ? 'Bộ ba ' + codons(mrna(TPL))[k - 1] + ' → ' + CODON[codons(mrna(TPL))[k - 1]] : 'UAA: bộ ba kết thúc → chuỗi 4 amino acid rời ribosome'; }
      else lb.el.textContent = MU[S.mu][0] + ': ' + codons(mrna(MU[S.mu][1])).map(c => CODON[c] === '■' ? 'kết thúc' : CODON[c] || '?').join(' – '); } };
  },
});
})();
