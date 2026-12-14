/* Vật lí 12 – Chương Khí lí tưởng: mô hình động học phân tử, định luật Boyle, định luật Charles,
   phương trình trạng thái, áp suất khí theo mô hình động học phân tử */
(function () {
'use strict';
const T = THREE, { V, clamp } = Lab.u, ui = Lab.ui, h = Lab.h, lead = Lab.lead, hS = Lab.hSlider, M = Lab.mat.matte;
const { ball, basic, fm, ANS } = Lab.k, { wall } = Lab.kb, { graph, side, dots, noSh, SUB } = Lab.k10, { GR, sld, sg, mol, fly, scatter, seg } = Lab.k12p;
const X0 = -2.6, X1 = 2.6, Y0 = 4.3;
/* xi lanh thẳng đứng chứa khí: o.step(dt, tốc độ, độ cao pit-tông) trả về số va chạm lên pit-tông */
const cylGas = (root, n) => { seg(root, V(X0, Y0, 0), V(X1, Y0, 0)); seg(root, V(X0, Y0, 0), V(X0, 9.5, 0)); seg(root, V(X1, Y0, 0), V(X1, 9.5, 0));
  const pis = new T.Group(); pis.add(Lab.box(X1 - X0 - 0.1, 0.3, 1.2, M(0x8f98a8, 0.5), 0, 0, 0, 0.04), Lab.box(0.3, 1.0, 0.3, M(0x8f98a8, 0.5), 0, 0.6, 0, 0.04)); pis.position.y = 7; root.add(pis);
  const ps = mol(root, n, 0x6fb6ff, 0.12); scatter(ps, [X0 + 0.2, X1 - 0.2, Y0 + 0.2, 6.5, 0.4]);
  return { ps, pis, step(dt, sp, yt) { pis.position.y += (yt - pis.position.y) * Math.min(1, dt * 6); return fly(ps, dt, sp, [X0 + 0.2, X1 - 0.2, Y0 + 0.2, pis.position.y - 0.3, 0.4]); } }; };
const tC = K => sg(K - 273).replace('+', '') + ' °C';

/* ---------- Mô hình động học phân tử chất khí ---------- */
Lab.register({
  id: 'mo-hinh-dong-hoc-khi', subject: SUB, group: GR + 'Mô hình động học phân tử chất khí', icon: '💨', title: 'Chuyển động Brown và mô hình khí', desc: 'Một hạt phấn hoa lớn bị các phân tử khí nhỏ va chạm từ mọi phía: đường đi gãy khúc hỗn loạn, nhiệt độ càng cao càng mạnh',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { T: 300, tr: true, show: false }, A = { t: 0, k: 0 }, BX = [-5.4, 5.4, 4.4, 9.0, 0.4];
    wall(root); seg(root, V(-5.6, 4.2, 0), V(5.6, 4.2, 0)); seg(root, V(-5.6, 9.2, 0), V(5.6, 9.2, 0)); seg(root, V(-5.6, 4.2, 0), V(-5.6, 9.2, 0)); seg(root, V(5.6, 4.2, 0), V(5.6, 9.2, 0));
    const ps = mol(root, 70, 0x6fb6ff, 0.1); scatter(ps, BX); const big = ball(0.42, basic(0xffd84a), 0, 6.6, 0.3), bv = V(), tr = dots(root, 90, 0xff8a3a, 0.045); root.add(big); noSh(root);
    const lB = ctx.label('Hạt phấn hoa', V()), lb = ctx.label('', V(0, 9.8, 0), 'red'); lb.pri = 4; lB.anchor = big.position;
    function paint() {
      lead(hud, paint, S, [], 'Các phân tử khí chuyển động hỗn loạn, không ngừng',
        'Một hạt phấn hoa (màu vàng) lơ lửng giữa các phân tử khí nhỏ hơn nó rất nhiều. <b>Dự đoán: hạt phấn hoa đứng yên hay chuyển động? Đường đi của nó có dạng gì? Tăng nhiệt độ thì có gì thay đổi?</b>',
        'Hạt phấn hoa bị các phân tử khí <b>va chạm không cân bằng từ mọi phía</b> nên chuyển động theo đường <b>gãy khúc hỗn loạn</b>: đó là <b>chuyển động Brown</b>, bằng chứng cho thấy các phân tử chuyển động không ngừng. Nhiệt độ càng cao, các phân tử chuyển động càng nhanh. <b>Mô hình khí lí tưởng</b>: phân tử coi là chất điểm, chỉ tương tác khi va chạm, va chạm với nhau và với thành bình là đàn hồi; va chạm lên thành bình gây ra <b>áp suất</b>.',
        [[S.tr ? '✕ Ẩn vết đường đi' : '〰 Hiện vết đường đi', () => { S.tr = !S.tr; }], ['↺ Xóa vết', () => { tr.forEach(d => { d.visible = false; }); }]],
        sld(hS('Nhiệt độ', 100, 600, 50, S.T, x => { S.T = x; paint(); }, x => x + ' K'))); }
    ctx.view([0, 5.9, 23], [0, 4.9, 0], { min: 6, max: 60 });
    ui.title(P, 'Mô hình động học phân tử chất khí', GR + 'Mô hình động học phân tử chất khí');
    ui.p(P, 'Chất khí gồm các phân tử có kích thước rất nhỏ so với khoảng cách giữa chúng, chuyển động hỗn loạn không ngừng. Nhiệt độ càng cao thì chuyển động này càng nhanh.');
    ui.p(P, '<b>Khí lí tưởng</b>: các phân tử được coi là chất điểm, không tương tác với nhau trừ lúc va chạm; các va chạm là hoàn toàn đàn hồi.');
    ui.note(P, 'Kích thước hạt và phân tử trong hình không theo tỉ lệ thật; đường đi của hạt phấn hoa được mô phỏng bằng các cú hích ngẫu nhiên.');
    Lab.details(P, ANS, 'Hạt phấn hoa chuyển động hỗn loạn, không theo hướng ưu tiên nào.<br>Nhiệt độ cao hơn: phân tử nhanh hơn, hạt bị xô mạnh hơn, vết đi được xa hơn trong cùng thời gian.');
    paint();
    return { hudOnly: true, update(dt) { A.t += dt; const sp = 0.21 * Math.sqrt(S.T), kick = 0.5 * Math.sqrt(S.T / 300); fly(ps, dt, sp, BX);
      bv.x = bv.x * 0.9 + (Math.random() - 0.5) * kick; bv.y = bv.y * 0.9 + (Math.random() - 0.5) * kick; big.position.x = clamp(big.position.x + bv.x * dt * 6, -4.9, 4.9); big.position.y = clamp(big.position.y + bv.y * dt * 6, 4.9, 8.5);
      if (A.t > 0.12) { A.t = 0; const d = tr[A.k++ % tr.length]; d.position.copy(big.position); d.visible = true; } tr.forEach(d => { if (!S.tr) d.visible = false; });
      lb.el.textContent = 'Nhiệt độ ' + S.T + ' K (' + tC(S.T) + ')'; } };
  },
});

/* ---------- Định luật Boyle ---------- */
Lab.register({
  id: 'dinh-luat-boyle', subject: SUB, group: GR + 'Định luật Boyle', icon: '🗜️', title: 'Định luật Boyle', desc: 'Nén chậm khối khí ở nhiệt độ không đổi: thể tích giảm một nửa thì áp suất tăng gấp đôi, p·V = hằng số, đường đẳng nhiệt',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { k: 0, V: 20, show: false }, TK = [300, 450], C = [2000, 3000];
    wall(root); const g = cylGas(root, 40); noSh(root); const lV = ctx.label('', V(-4.6, 5.6, 0)), lP = ctx.label('', V(4.6, 5.6, 0), 'yellow'), lb = ctx.label('', V(0, 9.85, 0), 'red'); lb.pri = 4; const gr = graph(220, 88);
    function paint() { const p = C[S.k] / S.V;
      lead(hud, paint, S, TK.map((t, i) => ['T = ' + t + ' K', () => { S.k = i; }, S.k === i ? 'on' : '']), 'p·V = hằng số (T không đổi)',
        `Khí trong xi lanh được giữ ở ${TK[S.k]} K; ấn pit-tông thật chậm. <b>Dự đoán: thể tích giảm một nửa thì áp suất thay đổi thế nào? Vì sao?</b>`,
        `Ở nhiệt độ không đổi, <b>áp suất tỉ lệ nghịch với thể tích</b>: p·V = ${fm(p, 0)} × ${S.V} = <b>${fm(C[S.k], 0)}</b> (kPa·cm³) không đổi – <b>định luật Boyle</b>. Đồ thị p – V là <b>đường đẳng nhiệt</b> (một nhánh hyperbol); nhiệt độ cao hơn thì đường nằm phía trên. Thể tích giảm thì mật độ phân tử tăng, va chạm lên thành bình nhiều hơn nên áp suất tăng.`,
        [], side([hS('Thể tích V', 10, 40, 1, S.V, x => { S.V = x; paint(); }, x => x + ' cm³')], gr)); }
    ctx.view([0, 5.9, 23], [0, 4.9, 0], { min: 6, max: 60 });
    ui.title(P, 'Định luật Boyle', GR + 'Định luật Boyle');
    ui.p(P, '<b>Quá trình đẳng nhiệt</b>: quá trình biến đổi trạng thái của một lượng khí xác định khi nhiệt độ giữ không đổi.');
    ui.eq(P, 'p·V = hằng số      p₁·V₁ = p₂·V₂');
    ui.note(P, 'Phải nén thật chậm để khí kịp trao đổi nhiệt với môi trường và giữ nguyên nhiệt độ.');
    Lab.details(P, ANS, 'T = 300 K: 20 cm³ → 100 kPa; 10 cm³ → 200 kPa; 40 cm³ → 50 kPa.<br>T = 450 K: 20 cm³ → 150 kPa.');
    paint();
    return { hudOnly: true, update(dt) { const p = C[S.k] / S.V; g.step(dt, 0.21 * Math.sqrt(TK[S.k]), 4.6 + S.V * 0.115); lV.el.textContent = 'V = ' + S.V + ' cm³'; lP.el.textContent = 'p = ' + fm(p, 0) + ' kPa'; lb.el.textContent = 'p·V = ' + fm(C[S.k], 0) + ' kPa·cm³ · T = ' + TK[S.k] + ' K';
      const iso = c => { const pts = []; for (let v = 10; v <= 40; v += 1) pts.push([v, c / v]); return pts; };
      gr.draw([{ pts: iso(C[1 - S.k]), col: '#b9c0d4' }, { pts: iso(C[S.k]), col: '#2f4a94' }, { pts: [[S.V, p]], col: '#c8202f', dots: 1 }], 40, 0, 300, 'V (cm³)', 'p (kPa)'); } };
  },
});

/* ---------- Định luật Charles ---------- */
Lab.register({
  id: 'dinh-luat-charles', subject: SUB, group: GR + 'Định luật Charles', icon: '🎈', title: 'Định luật Charles', desc: 'Đun nóng khối khí dưới pit-tông tự do ở áp suất không đổi: thể tích tỉ lệ thuận với nhiệt độ tuyệt đối, V/T = hằng số',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { k: 0, T: 300, show: false }, PK = [100, 200], vol = (k = S.k, t = S.T) => t / 10 / (k + 1);
    wall(root); const g = cylGas(root, 40), fl = Lab.k12p.flame(root, 0, 3.85); noSh(root); const lV = ctx.label('', V(-4.6, 5.6, 0)), lT = ctx.label('', V(4.6, 5.6, 0), 'yellow'), lb = ctx.label('', V(0, 9.85, 0), 'red'); lb.pri = 4; const gr = graph(220, 88);
    function paint() { const v = vol();
      lead(hud, paint, S, PK.map((p, i) => ['p = ' + p + ' kPa', () => { S.k = i; }, S.k === i ? 'on' : '']), 'V / T = hằng số (p không đổi)',
        `Pit-tông tự do nên áp suất khí luôn bằng ${PK[S.k]} kPa. <b>Dự đoán: nhiệt độ tuyệt đối tăng gấp đôi thì thể tích thay đổi thế nào? Kéo dài đồ thị V – T thì nó đi qua điểm nào?</b>`,
        `Ở áp suất không đổi, <b>thể tích tỉ lệ thuận với nhiệt độ tuyệt đối</b>: V/T = ${fm(v)} / ${S.T} = <b>${fm(v / S.T, 3)}</b> cm³/K không đổi – <b>định luật Charles</b>. Đồ thị V – T là <b>đường đẳng áp</b>: đường thẳng kéo dài <b>đi qua gốc tọa độ</b> (0 K). Nhiệt độ tăng, các phân tử đập vào pit-tông mạnh hơn và đẩy nó lên cho tới khi áp suất trở lại như cũ.`,
        [], side([hS('Nhiệt độ T', 100, 500, 10, S.T, x => { S.T = x; paint(); }, x => x + ' K (' + tC(x) + ')')], gr)); }
    ctx.view([0, 5.9, 23], [0, 4.9, 0], { min: 6, max: 60 });
    ui.title(P, 'Định luật Charles', GR + 'Định luật Charles');
    ui.p(P, '<b>Quá trình đẳng áp</b>: quá trình biến đổi trạng thái của một lượng khí xác định khi áp suất giữ không đổi.');
    ui.eq(P, 'V / T = hằng số      V₁ / T₁ = V₂ / T₂');
    ui.note(P, 'Phải dùng nhiệt độ tuyệt đối T (K), không dùng nhiệt độ Celsius. Ở nhiệt độ rất thấp khí thật hóa lỏng nên phần đồ thị gần 0 K chỉ là đường kéo dài.');
    Lab.details(P, ANS, 'p = 100 kPa: 300 K → 30 cm³; 450 K → 45 cm³; 150 K → 15 cm³.<br>p = 200 kPa: 300 K → 15 cm³.');
    paint();
    return { hudOnly: true, update(dt) { const v = vol(); g.step(dt, 0.21 * Math.sqrt(S.T), 4.6 + v * 0.092); fl.scale.set(0.4 + S.T / 600, 0.5 + S.T / 350, 1); lV.el.textContent = 'V = ' + fm(v) + ' cm³'; lT.el.textContent = 'T = ' + S.T + ' K'; lb.el.textContent = 'V/T = ' + fm(v / S.T, 3) + ' cm³/K · p = ' + PK[S.k] + ' kPa';
      gr.draw([{ pts: [[0, 0], [500, vol(1 - S.k, 500)]], col: '#b9c0d4' }, { pts: [[0, 0], [500, vol(S.k, 500)]], col: '#2f4a94' }, { pts: [[S.T, v]], col: '#c8202f', dots: 1 }], 500, 0, 60, 'T (K)', 'V (cm³)'); } };
  },
});

/* ---------- Phương trình trạng thái của khí lí tưởng ---------- */
Lab.register({
  id: 'phuong-trinh-trang-thai', subject: SUB, group: GR + 'Phương trình trạng thái của khí lí tưởng', icon: '⚗️', title: 'Phương trình trạng thái khí lí tưởng', desc: 'Thay đổi cùng lúc thể tích, nhiệt độ và lượng khí: p·V/T luôn không đổi với một lượng khí xác định, p·V = n·R·T',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { n: 1, T: 300, V: 20, show: false }, pr = (v = S.V) => 20 / 3 * S.n * S.T / v;
    wall(root); const g = cylGas(root, 60); noSh(root); const lV = ctx.label('', V(-4.6, 5.6, 0)), lP = ctx.label('', V(4.6, 5.6, 0), 'yellow'), lb = ctx.label('', V(0, 9.85, 0), 'red'); lb.pri = 4; const gr = graph(220, 88);
    function paint() { const p = pr();
      lead(hud, paint, S, [1, 2].map(n => ['Lượng khí: ' + n + ' phần', () => { S.n = n; }, S.n === n ? 'on' : '']), 'p·V / T = hằng số      p·V = n·R·T',
        'Thay đổi tùy ý thể tích và nhiệt độ của khối khí rồi theo dõi áp suất. <b>Dự đoán: khi cả ba thông số p, V, T cùng thay đổi thì đại lượng nào vẫn giữ nguyên? Tăng gấp đôi lượng khí thì đại lượng đó thay đổi ra sao?</b>',
        `Với một lượng khí xác định: p·V/T = ${fm(p, 0)} × ${S.V} / ${S.T} = <b>${fm(p * S.V / S.T, 2)}</b> (kPa·cm³/K) luôn <b>không đổi</b> – <b>phương trình trạng thái của khí lí tưởng</b>. Hằng số này tỉ lệ với số mol khí: <b>p·V = n·R·T</b> với R = 8,31 J/(mol·K). Giữ T không đổi ta lại có định luật Boyle; giữ p không đổi ta lại có định luật Charles.`,
        [], side([hS('Thể tích V', 10, 40, 1, S.V, x => { S.V = x; paint(); }, x => x + ' cm³'), hS('Nhiệt độ T', 150, 600, 10, S.T, x => { S.T = x; paint(); }, x => x + ' K')], gr)); }
    ctx.view([0, 5.9, 23], [0, 4.9, 0], { min: 6, max: 60 });
    ui.title(P, 'Phương trình trạng thái của khí lí tưởng', GR + 'Phương trình trạng thái của khí lí tưởng');
    ui.p(P, 'Trạng thái của một lượng khí được xác định bằng ba thông số: áp suất p, thể tích V và nhiệt độ tuyệt đối T.');
    ui.eq(P, 'p₁·V₁ / T₁ = p₂·V₂ / T₂      p·V = n·R·T');
    ui.note(P, 'R = 8,31 J/(mol·K) là hằng số khí lí tưởng; n là số mol khí. Khí thật chỉ gần đúng là khí lí tưởng ở áp suất không quá cao và nhiệt độ không quá thấp.');
    Lab.details(P, ANS, '1 phần khí: 20 cm³, 300 K → 100 kPa; 10 cm³, 600 K → 400 kPa; p·V/T = 6,67.<br>2 phần khí: 20 cm³, 300 K → 200 kPa; p·V/T = 13,33.');
    paint();
    return { hudOnly: true, update(dt) { const p = pr(); g.ps.forEach((m, i) => { m.visible = i < 30 * S.n; }); g.step(dt, 0.21 * Math.sqrt(S.T), 4.6 + S.V * 0.115); lV.el.textContent = 'V = ' + S.V + ' cm³ · T = ' + S.T + ' K'; lP.el.textContent = 'p = ' + fm(p, 0) + ' kPa'; lb.el.textContent = 'p·V/T = ' + fm(p * S.V / S.T, 2) + ' kPa·cm³/K';
      const pts = []; for (let v = 10; v <= 40; v += 1) pts.push([v, pr(v)]); gr.draw([{ pts, col: '#2f4a94' }, { pts: [[S.V, p]], col: '#c8202f', dots: 1 }], 40, 0, 800, 'V (cm³)', 'p (kPa)'); } };
  },
});

/* ---------- Áp suất khí theo mô hình động học phân tử ---------- */
Lab.register({
  id: 'ap-suat-dong-hoc', subject: SUB, group: GR + 'Áp suất khí theo mô hình động học phân tử', icon: '🎯', title: 'Áp suất khí và động năng phân tử', desc: 'Các phân tử đập vào pit-tông: đếm số va chạm khi đổi nhiệt độ, mật độ và loại khí; p = ⅓·μ·m·v², động năng trung bình = 3/2·k·T',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { g: 1, T: 300, N: 40, show: false }, A = { t: 0, h: 0, r: 0 }, GS = [['Heli (He)', 4, 0xffd84a, 2.2, 'heli'], ['Nitơ (N₂)', 28, 0x6fb6ff, 1, 'nitơ']];
    wall(root); const g = cylGas(root, 60); noSh(root); const lH = ctx.label('', V(4.9, 8.2, 0)), lE = ctx.label('', V(-4.9, 5.6, 0), 'yellow'), lb = ctx.label('', V(0, 9.85, 0), 'red'); lb.pri = 4;
    const vr = () => Math.sqrt(3 * 8.314 * S.T / (GS[S.g][1] / 1000)), pr = () => 100 * S.N / 40 * S.T / 300;
    function paint() { const q = GS[S.g];
      lead(hud, paint, S, GS.map((x, i) => [x[0], () => { S.g = i; }, S.g === i ? 'on' : '']), 'p = ⅓·μ·m·v²      E<sub>đ</sub> = 3/2·k·T',
        `Xi lanh chứa khí ${q[4]} ở ${S.T} K. <b>Dự đoán: tăng nhiệt độ hoặc tăng mật độ phân tử thì số va chạm thay đổi thế nào? Ở cùng nhiệt độ, phân tử heli hay nitơ bay nhanh hơn?</b>`,
        `Áp suất khí do <b>các phân tử va chạm lên thành bình</b>: p = ⅓·μ·m·v² (μ: mật độ phân tử, m: khối lượng phân tử, v²: trung bình của bình phương tốc độ). Đang có p ≈ <b>${fm(pr(), 0)} kPa</b>. <b>Động năng trung bình</b> của phân tử chỉ phụ thuộc nhiệt độ: E<sub>đ</sub> = 3/2·k·T = <b>${fm(0.0207 * S.T, 2)}·10⁻²¹ J</b>, như nhau với mọi chất khí. Vì thế phân tử nhẹ bay nhanh hơn: ở ${S.T} K, tốc độ căn quân phương của ${q[4]} là khoảng <b>${fm(vr(), 0)} m/s</b>.`,
        [], sld(hS('Nhiệt độ T', 100, 600, 50, S.T, x => { S.T = x; paint(); }, x => x + ' K'), hS('Số phân tử trong bình', 20, 60, 10, S.N, x => { S.N = x; paint(); }, x => x + ' hạt'))); }
    ctx.view([0, 5.9, 23], [0, 4.9, 0], { min: 6, max: 60 });
    ui.title(P, 'Áp suất khí theo mô hình động học phân tử', GR + 'Áp suất khí theo mô hình động học phân tử');
    ui.p(P, 'Mỗi phân tử khi va chạm đàn hồi với thành bình truyền cho thành bình một xung lượng. Rất nhiều va chạm liên tiếp tạo ra áp suất của khí lên thành bình.');
    ui.eq(P, 'p = ⅓·μ·m·v²      E<sub>đ</sub> = 3/2·k·T      p = μ·k·T');
    ui.note(P, 'k = R/N<sub>A</sub> = 1,38·10⁻²³ J/K là hằng số Boltzmann. Tốc độ trong hình chỉ giữ đúng tỉ lệ giữa hai chất khí, không phải tốc độ thật.');
    Lab.details(P, ANS, '300 K: động năng trung bình 6,21·10⁻²¹ J; heli ≈ 1 368 m/s; nitơ ≈ 517 m/s.<br>Nhiệt độ tuyệt đối tăng gấp đôi: động năng trung bình và áp suất tăng gấp đôi, tốc độ tăng √2 lần.');
    paint();
    return { hudOnly: true, update(dt) { const q = GS[S.g]; g.ps.forEach((m, i) => { m.visible = i < S.N; m.material.color.setHex(q[2]); m.scale.setScalar(S.g ? 1 : 0.75); });
      A.h += g.step(dt, 0.15 * Math.sqrt(S.T) * q[3], 8.2); A.t += dt; if (A.t >= 2) { A.r = A.h / A.t; A.t = A.h = 0; }
      lH.el.textContent = 'Va chạm lên pit-tông: ' + fm(A.r, 0) + ' lần/giây'; lE.el.textContent = 'v ≈ ' + fm(vr(), 0) + ' m/s'; lb.el.textContent = 'p ≈ ' + fm(pr(), 0) + ' kPa · động năng trung bình ' + fm(0.0207 * S.T, 2) + '·10⁻²¹ J'; } };
  },
});
})();
