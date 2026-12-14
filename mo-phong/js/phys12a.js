/* Vật lí 12 – Chương Vật lí nhiệt: cấu trúc của chất và sự chuyển thể, nội năng và định luật I, thang nhiệt độ,
   nhiệt dung riêng, nhiệt nóng chảy riêng, nhiệt hóa hơi riêng */
(function () {
'use strict';
const T = THREE, { V, clamp } = Lab.u, ui = Lab.ui, h = Lab.h, lead = Lab.lead, hS = Lab.hSlider, M = Lab.mat.matte;
const { tm, ball, basic, fm, ANS } = Lab.k, { wall } = Lab.kb, { arrow, line, graph, side, noSh, SUB } = Lab.k10;
const GR = 'Vật lí 12 · ', PI2 = 2 * Math.PI, sld = (...k) => h('div', {}, ...k), WH = 0xdfe6f5;
const sg = (x, n = 0) => (x > 0 ? '+' : x < 0 ? '−' : '') + fm(Math.abs(x), n);
/* các phân tử: mol() tạo, fly() cho bay và nảy trong hộp b = [x0, x1, y0, y1, nửa bề dày z], scatter() rải ngẫu nhiên */
const mol = (root, n, col = 0x4aa3ff, r = 0.11) => Array.from({ length: n }, () => { const m = ball(r, basic(col)), a = Math.random() * PI2; m.v = V(Math.cos(a), Math.sin(a), (Math.random() - 0.5) * 0.6).normalize(); m.s = 0.55 + 0.9 * Math.random(); root.add(m); return m; });
const AX = [['x', 0, 1], ['y', 2, 3]];
const fly = (ps, dt, sp, b) => { let hit = 0; ps.forEach(m => { if (!m.visible || m.g === 0) return; const p = m.position; p.addScaledVector(m.v, sp * m.s * dt);
  AX.forEach(([k, i, j]) => { if (p[k] < b[i]) { p[k] = b[i]; m.v[k] = Math.abs(m.v[k]); } else if (p[k] > b[j]) { p[k] = b[j]; m.v[k] = -Math.abs(m.v[k]); if (k === 'y') hit++; } });
  if (p.z < -b[4]) { p.z = -b[4]; m.v.z = Math.abs(m.v.z); } else if (p.z > b[4]) { p.z = b[4]; m.v.z = -Math.abs(m.v.z); } }); return hit; };
const scatter = (ps, b) => ps.forEach(m => m.position.set(b[0] + Math.random() * (b[1] - b[0]), b[2] + Math.random() * (b[3] - b[2]), (Math.random() * 2 - 1) * b[4]));
const seg = (root, a, b, r = 0.035) => { const l = line(root, WH, r); l.put(a, b); return l; };
const flame = (root, x, y) => { const f = ball(0.4, basic(0xff8a3a), x, y, 0, 1, 1.7, 1); root.add(f); return f; };
Lab.k12p = { GR, PI2, sld, sg, mol, fly, scatter, seg, flame, WH };

/* ---------- Cấu trúc của chất. Sự chuyển thể ---------- */
Lab.register({
  id: 'cau-truc-chat-chuyen-the', subject: SUB, group: GR + 'Cấu trúc của chất. Sự chuyển thể', icon: '🧊', title: 'Cấu trúc của chất. Sự chuyển thể', desc: 'Đun 1 kg nước đá từ −20 °C: các phân tử từ dao động quanh vị trí cố định đến trượt lên nhau rồi bay tự do; nhiệt độ đứng yên khi chuyển thể',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { Q: 0, show: false }, A = { t: 0 }, N = 60, BX = [-4, 4, 4.4, 9.0, 0.4];
    wall(root); seg(root, V(-4.2, 4.2, 0), V(4.2, 4.2, 0)); seg(root, V(-4.2, 4.2, 0), V(-4.2, 9.2, 0)); seg(root, V(4.2, 4.2, 0), V(4.2, 9.2, 0)); seg(root, V(-4.2, 9.2, 0), V(4.2, 9.2, 0)); flame(root, 0, 3.75);
    const ps = mol(root, N, 0x6fb6ff, 0.13); ps.forEach((m, i) => { m.L = V(-1.35 + 0.3 * (i % 10), 4.6 + 0.3 * Math.floor(i / 10), 0); m.W = V(-3.4 + 0.75 * (i % 10), 4.62 + 0.31 * Math.floor(i / 10), 0); m.f = [1.3 + Math.random() * 1.5, Math.random() * PI2, 0.9 + Math.random() * 1.2, Math.random() * PI2]; m.position.copy(m.L); m.g = 0; }); noSh(root);
    const lb = ctx.label('', V(0, 9.8, 0), 'red'); lb.pri = 4; const gr = graph(220, 88), tg = V();
    const st = () => { const q = S.Q; return q < 42 ? [-20 + q / 2.1, 0, 0, 'thể rắn'] : q < 376 ? [0, (q - 42) / 334, 0, 'đang nóng chảy (rắn + lỏng)'] : q < 794 ? [(q - 376) / 4.18, 1, 0, 'thể lỏng'] : q < 3054 ? [100, 1, (q - 794) / 2260, 'đang sôi (lỏng + khí)'] : [100 + (q - 3054) / 2, 1, 1, 'thể khí']; };
    function paint() { const s = st(), set = q => () => { S.Q = q; };
      lead(hud, paint, S, [['Rắn', set(0), s[1] === 0 ? 'on' : ''], ['Đang nóng chảy', set(210), s[1] > 0 && s[1] < 1 ? 'on' : ''], ['Lỏng', set(585), s[1] === 1 && s[2] === 0 ? 'on' : ''], ['Đang sôi', set(1900), s[2] > 0 && s[2] < 1 ? 'on' : ''], ['Khí', set(3094), s[2] === 1 ? 'on' : '']], 'Mô hình động học phân tử về cấu tạo chất',
        'Đun 1 kg nước đá từ −20 °C trong bình kín. <b>Dự đoán: các phân tử chuyển động khác nhau thế nào ở thể rắn, lỏng, khí? Trong lúc nước đá đang tan, nhiệt độ có tăng không?</b>',
        ['<b>Thể rắn</b>: các phân tử ở rất gần nhau, lực liên kết mạnh, chỉ <b>dao động quanh vị trí cân bằng cố định</b> nên vật rắn có hình dạng và thể tích riêng.', '<b>Đang nóng chảy</b>: nhiệt lượng nhận vào dùng để <b>phá vỡ liên kết</b> giữa các phân tử chứ không làm chúng chuyển động nhanh hơn, nên <b>nhiệt độ giữ nguyên 0 °C</b>.', '<b>Thể lỏng</b>: các phân tử vẫn ở gần nhau nhưng <b>vị trí cân bằng luôn dịch chuyển</b>, chúng trượt lên nhau nên chất lỏng có thể tích riêng nhưng không có hình dạng riêng.', '<b>Đang sôi</b>: nhiệt lượng dùng để tách hẳn các phân tử ra xa nhau, <b>nhiệt độ giữ nguyên 100 °C</b>. Đoạn nằm ngang này dài hơn nhiều so với lúc nóng chảy.', '<b>Thể khí</b>: các phân tử ở rất xa nhau, lực liên kết không đáng kể, <b>chuyển động hỗn loạn</b> và chiếm toàn bộ thể tích bình.'][s[2] === 1 ? 4 : s[2] > 0 ? 3 : s[1] === 1 ? 2 : s[1] > 0 ? 1 : 0] + ' Nhiệt độ càng cao, các phân tử chuyển động càng nhanh.',
        [], side([hS('Nhiệt lượng đã cung cấp', 0, 3094, 2, S.Q, x => { S.Q = x; paint(); }, x => fm(x, 0) + ' kJ')], gr)); }
    ctx.view([0, 5.9, 23], [0, 4.9, 0], { min: 6, max: 60 });
    ui.title(P, 'Cấu trúc của chất. Sự chuyển thể', GR + 'Cấu trúc của chất. Sự chuyển thể');
    ui.p(P, 'Vật chất được cấu tạo từ các <b>phân tử</b> chuyển động không ngừng; giữa chúng có lực hút và lực đẩy (lực liên kết phân tử). Nhiệt độ của vật càng cao thì tốc độ chuyển động của các phân tử càng lớn.');
    ui.p(P, 'Khi <b>nóng chảy</b> và khi <b>sôi</b> ở áp suất không đổi, chất kết tinh vẫn nhận nhiệt nhưng nhiệt độ không thay đổi.');
    ui.note(P, 'Số liệu cho 1 kg nước: làm nóng nước đá 42 kJ, nóng chảy 334 kJ, làm nóng nước 418 kJ, hóa hơi 2 260 kJ. Khoảng cách phân tử trong hình không theo tỉ lệ thật.');
    Lab.details(P, ANS, 'Rắn: dao động tại chỗ. Lỏng: dao động và đổi chỗ. Khí: bay tự do.<br>Đồ thị nhiệt độ có hai đoạn nằm ngang: ở 0 °C (nóng chảy) và ở 100 °C (sôi).');
    paint();
    return { hudOnly: true, update(dt) { A.t += dt; const s = st(), nl = Math.round(N * (1 - s[1])), ng = Math.round(N * (1 - s[2])), am = 0.03 + 0.05 * clamp((s[0] + 20) / 20, 0, 1);
      ps.forEach((m, i) => { const f = m.f; if (i >= ng) { m.g = 1; return; } m.g = 0;
        if (i >= nl) tg.set(m.W.x + 0.3 * Math.sin(f[0] * 0.7 * A.t + f[1]) + 0.2 * Math.sin(f[2] * A.t), m.W.y + 0.13 * Math.sin(f[2] * 1.3 * A.t + f[3]), 0.25 * Math.sin(f[0] * A.t + f[3]));
        else tg.set(m.L.x + am * Math.sin(f[0] * 9 * A.t + f[1]), m.L.y + am * Math.sin(f[2] * 9 * A.t + f[3]), 0);
        m.position.lerp(tg, Math.min(1, dt * 6)); });
      fly(ps, dt, 4.5 + 0.06 * (s[0] - 100), BX); lb.el.textContent = 'Nhiệt độ ' + sg(Math.round(s[0])).replace('+', '') + ' °C · ' + s[3];
      gr.draw([{ pts: [[0, -20], [42, 0], [376, 0], [794, 100], [3054, 100], [3094, 120]], col: '#8a93ad' }, { pts: [[S.Q, s[0]]], col: '#c8202f', dots: 1 }], 3094, -20, 120, 'Q (kJ)', 't (°C)'); } };
  },
});

/* ---------- Nội năng. Định luật I của nhiệt động lực học ---------- */
Lab.register({
  id: 'noi-nang-dinh-luat-1', subject: SUB, group: GR + 'Nội năng. Định luật I của nhiệt động lực học', icon: '🔥', title: 'Nội năng. Định luật I nhiệt động lực học', desc: 'Khối khí trong xi lanh nhận nhiệt lượng Q và nhận công A: độ biến thiên nội năng ΔU = A + Q, các phân tử nhanh lên hay chậm đi',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { Q: 40, A: 0, show: false }, N = 40, yp = () => 8.0 - S.A * 0.012;
    wall(root); seg(root, V(-2.5, 4.3, 0), V(2.5, 4.3, 0)); seg(root, V(-2.5, 4.3, 0), V(-2.5, 9.4, 0)); seg(root, V(2.5, 4.3, 0), V(2.5, 9.4, 0));
    const pis = new T.Group(); pis.add(Lab.box(4.9, 0.3, 1.2, M(0x8f98a8, 0.5), 0, 0, 0, 0.04), Lab.box(0.3, 1.2, 0.3, M(0x8f98a8, 0.5), 0, 0.7, 0, 0.04)); root.add(pis);
    const fl = flame(root, 0, 3.85), ice = Lab.box(2.6, 0.5, 1.2, tm(0xbfe6ff, 0.75), 0, 3.95, 0, 0.06); root.add(ice);
    const ps = mol(root, N, 0x6fb6ff, 0.12); scatter(ps, [-2.3, 2.3, 4.5, 7.6, 0.4]); const aQ = arrow(root, 0xff8a3a, 0.07), aA = arrow(root, 0x7fd88a, 0.07); noSh(root);
    const lQ = ctx.label('', V(-4.6, 5.0, 0), 'yellow'), lA = ctx.label('', V(4.6, 8.4, 0)), lb = ctx.label('', V(0, 9.85, 0), 'red'); lb.pri = 4;
    function paint() { const d = S.A + S.Q;
      lead(hud, paint, S, [], 'ΔU = A + Q',
        'Khối khí trong xi lanh đang có nội năng 300 J. Cho khí nhận (hoặc truyền đi) nhiệt lượng Q và nhận (hoặc thực hiện) công A. <b>Dự đoán: có mấy cách làm thay đổi nội năng của khối khí? Nén khí thật nhanh thì khí nóng lên hay lạnh đi?</b>',
        `<b>Nội năng</b> là tổng động năng và thế năng của các phân tử cấu tạo nên vật. Có hai cách làm thay đổi nội năng: <b>thực hiện công</b> và <b>truyền nhiệt</b>. Định luật I: ΔU = A + Q = ${sg(S.A)} + (${sg(S.Q)}) = <b>${sg(d)} J</b> → nội năng ${d > 0 ? '<b>tăng</b>, các phân tử chuyển động nhanh hơn, khí nóng lên' : d < 0 ? '<b>giảm</b>, các phân tử chuyển động chậm lại, khí lạnh đi' : '<b>không đổi</b>'}. Quy ước: Q &gt; 0 vật nhận nhiệt, Q &lt; 0 vật truyền nhiệt; A &gt; 0 vật nhận công, A &lt; 0 vật thực hiện công.`,
        [], sld(hS('Nhiệt lượng Q', -100, 100, 10, S.Q, x => { S.Q = x; paint(); }, x => sg(x) + ' J'), hS('Công A', -100, 100, 10, S.A, x => { S.A = x; paint(); }, x => sg(x) + ' J'))); }
    ctx.view([0, 5.9, 23], [0, 4.9, 0], { min: 6, max: 60 });
    ui.title(P, 'Nội năng. Định luật I của nhiệt động lực học', GR + 'Nội năng. Định luật I của nhiệt động lực học');
    ui.p(P, '<b>Nội năng</b> U của một vật phụ thuộc vào nhiệt độ và thể tích của vật. <b>Định luật I</b>: độ biến thiên nội năng của vật bằng tổng công và nhiệt lượng mà vật nhận được.');
    ui.eq(P, 'ΔU = A + Q');
    ui.note(P, 'Trong hình, pit-tông dịch xuống khi khí nhận công (bị nén) và dịch lên khi khí thực hiện công (dãn ra).');
    Lab.details(P, ANS, 'Q = +40 J, A = 0: ΔU = +40 J (đun nóng đẳng tích).<br>Q = 0, A = +60 J: ΔU = +60 J (nén nhanh, khí nóng lên: bơm xe đạp).<br>Q = +100 J, A = −60 J: ΔU = +40 J (khí nhận nhiệt và dãn ra đẩy pit-tông).');
    paint();
    return { hudOnly: true, update(dt) { const y = yp(), U = 300 + S.A + S.Q; pis.position.y += (y - pis.position.y) * Math.min(1, dt * 5); fly(ps, dt, 3.6 * Math.sqrt(U / 300), [-2.3, 2.3, 4.5, pis.position.y - 0.3, 0.4]);
      fl.visible = S.Q > 0; fl.scale.set(0.5 + S.Q / 100, 0.9 + S.Q / 60, 1); ice.visible = S.Q < 0;
      aQ.put(V(-3.4, S.Q > 0 ? 4.4 : 6.4, 0), V(-3.4, S.Q > 0 ? 4.4 + S.Q * 0.02 : 6.4 + S.Q * 0.02, 0)); aQ.visible = S.Q !== 0;
      aA.put(V(3.4, S.A > 0 ? 9.3 : 7.4, 0), V(3.4, S.A > 0 ? 9.3 - S.A * 0.018 : 7.4 - S.A * 0.018, 0)); aA.visible = S.A !== 0;
      lQ.el.textContent = S.Q > 0 ? 'Khí nhận nhiệt Q = ' + sg(S.Q) + ' J' : S.Q < 0 ? 'Khí truyền nhiệt Q = ' + sg(S.Q) + ' J' : 'Không truyền nhiệt'; lA.el.textContent = S.A > 0 ? 'Khí nhận công A = ' + sg(S.A) + ' J' : S.A < 0 ? 'Khí thực hiện công A = ' + sg(S.A) + ' J' : 'Không thực hiện công';
      lb.el.textContent = 'ΔU = ' + sg(S.A + S.Q) + ' J · nội năng U = ' + fm(U, 0) + ' J'; } };
  },
});

/* ---------- Nhiệt độ. Thang nhiệt độ ---------- */
Lab.register({
  id: 'thang-nhiet-do', subject: SUB, group: GR + 'Nhiệt độ. Thang nhiệt độ – nhiệt kế', icon: '🌡️', title: 'Thang Celsius và thang Kelvin', desc: 'Một nhiệt kế với hai thang đo cạnh hộp phân tử: hạ nhiệt độ dần tới độ không tuyệt đối, T (K) = t (°C) + 273',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { t: 27, show: false }, Y0 = 4.3, H = 5.0, X = -4.4, BX = [-0.8, 5.6, 4.4, 8.9, 0.4], yk = K => Y0 + H * K / 400;
    wall(root); root.add(Lab.cyl(0.3, H + 0.2, tm(0xffffff, 0.22), X, Y0 + H / 2, 0, 20), ball(0.5, basic(0xe0403a), X, Y0 - 0.35, 0)); const col = Lab.cyl(0.15, 1, basic(0xe0403a), X, Y0, 0, 12); root.add(col);
    [[0, '−273 °C', '0 K'], [273, '0 °C', '273 K'], [373, '100 °C', '373 K']].forEach(q => { seg(root, V(X - 0.55, yk(q[0]), 0), V(X + 0.55, yk(q[0]), 0), 0.02); const a = Lab.textSprite(q[1], { size: 0.42, color: '#ffffff' }), b = Lab.textSprite(q[2], { size: 0.42, color: '#ffd84a' }); a.position.set(X - 1.75, yk(q[0]), 0); b.position.set(X + 1.6, yk(q[0]), 0); root.add(a, b); });
    seg(root, V(BX[0] - 0.2, 4.2, 0), V(BX[1] + 0.2, 4.2, 0)); seg(root, V(BX[0] - 0.2, 9.1, 0), V(BX[1] + 0.2, 9.1, 0)); seg(root, V(BX[0] - 0.2, 4.2, 0), V(BX[0] - 0.2, 9.1, 0)); seg(root, V(BX[1] + 0.2, 4.2, 0), V(BX[1] + 0.2, 9.1, 0));
    const ps = mol(root, 36, 0x6fb6ff, 0.13); scatter(ps, BX); noSh(root); const lb = ctx.label('', V(2.4, 9.75, 0), 'red'); lb.pri = 4;
    function paint() { const K = S.t + 273, set = t => () => { S.t = t; };
      lead(hud, paint, S, [['Độ không tuyệt đối', set(-273), S.t === -273 ? 'on' : ''], ['Nước đá đang tan', set(0), S.t === 0 ? 'on' : ''], ['Thân nhiệt người', set(37), S.t === 37 ? 'on' : ''], ['Nước sôi', set(100), S.t === 100 ? 'on' : '']], 'T (K) = t (°C) + 273',
        'Nhiệt kế có hai thang đo; hộp bên phải vẽ các phân tử của vật ở nhiệt độ đó. <b>Dự đoán: hạ nhiệt độ mãi thì chuyển động của các phân tử ra sao? Có nhiệt độ thấp nhất không? Một độ chia của hai thang có bằng nhau không?</b>',
        `Nhiệt độ cho biết <b>mức độ chuyển động nhiệt</b> của các phân tử: ${S.t} °C = <b>${K} K</b>. Thang Celsius lấy 0 °C là nhiệt độ nước đá tan và 100 °C là nhiệt độ nước sôi (ở áp suất tiêu chuẩn). Thang Kelvin lấy mốc là <b>độ không tuyệt đối</b> (0 K = −273 °C), ở đó động năng chuyển động nhiệt của các phân tử bằng không nên <b>không có nhiệt độ nào thấp hơn</b>. Mỗi độ chia của hai thang bằng nhau: Δt = ΔT.`,
        [], sld(hS('Nhiệt độ', -273, 127, 1, S.t, x => { S.t = x; paint(); }, x => sg(x).replace('+', '') + ' °C'))); }
    ctx.view([0, 5.9, 23], [0, 4.9, 0], { min: 6, max: 60 });
    ui.title(P, 'Nhiệt độ. Thang nhiệt độ – nhiệt kế', GR + 'Nhiệt độ. Thang nhiệt độ – nhiệt kế');
    ui.p(P, 'Khi hai vật tiếp xúc nhau, năng lượng nhiệt truyền từ vật có <b>nhiệt độ cao hơn</b> sang vật có nhiệt độ thấp hơn, cho tới khi hai vật <b>cân bằng nhiệt</b> (cùng nhiệt độ).');
    ui.eq(P, 'T (K) = t (°C) + 273');
    ui.p(P, 'Mỗi độ chia 1 °C bằng 1/100 khoảng cách giữa nhiệt độ nóng chảy của nước đá tinh khiết và nhiệt độ sôi của nước tinh khiết ở áp suất tiêu chuẩn. Mỗi độ chia 1 K bằng 1/273,16 khoảng cách giữa độ không tuyệt đối và <b>điểm ba của nước</b> (nhiệt độ mà nước tinh khiết tồn tại đồng thời ở thể rắn, lỏng và hơi: 273,16 K = 0,01 °C).');
    ui.note(P, 'Nhiệt kế trong hình chỉ là sơ đồ để so sánh hai thang đo; nhiệt kế chất lỏng thật không đo được tới gần 0 K. Giá trị chính xác: 0 K = −273,15 °C; trong tính toán thường lấy T = t + 273.');
    Lab.details(P, ANS, '27 °C = 300 K; 37 °C = 310 K; 100 °C = 373 K; −273 °C = 0 K.');
    paint();
    return { hudOnly: true, update(dt) { const K = S.t + 273; col.scale.y = Math.max(0.001, H * K / 400); col.position.y = Y0 + H * K / 800; fly(ps, dt, 0.36 * Math.sqrt(K), BX); lb.el.textContent = sg(S.t).replace('+', '') + ' °C = ' + K + ' K' + (K === 0 ? ' · các phân tử đứng yên' : ''); } };
  },
});

/* ---------- Nhiệt dung riêng ---------- */
Lab.register({
  id: 'nhiet-dung-rieng', subject: SUB, group: GR + 'Nhiệt dung riêng', icon: '♨️', title: 'Nhiệt dung riêng', desc: 'Cùng một bếp điện 50 W đun nước, nhôm, sắt, đồng: chất nào nóng lên nhanh nhất? Q = m·c·Δt',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { k: 0, m: 1, t: 100, show: false }, PW = 50, KD = [['Nước', 4180, 0x4aa3ff, 0.55], ['Nhôm', 880, 0xc7ced8, 1], ['Sắt', 460, 0x7d8694, 1], ['Đồng', 380, 0xd9814a, 1]];
    wall(root); root.add(Lab.box(5, 0.5, 3, M(0x2b3140, 0.6), 0, 4.15, 0, 0.06)); const coil = Lab.box(3.6, 0.1, 2, basic(0xff7a3a), 0, 4.43, 0, 0.02); root.add(coil);
    const blk = KD.map(q => { const b = Lab.box(2.4, 2.4, 2.4, q[3] < 1 ? tm(q[2], q[3]) : M(q[2], 0.45), 0, 5.7, 0, 0.08); root.add(b); return b; });
    root.add(Lab.cyl(0.2, 4.4, tm(0xffffff, 0.22), 4.6, 6.6, 0, 16), ball(0.36, basic(0xe0403a), 4.6, 4.3, 0)); const col = Lab.cyl(0.1, 1, basic(0xe0403a), 4.6, 4.5, 0, 12); root.add(col); noSh(root);
    const lT = ctx.label('', V(4.6, 9.3, 0)), lK = ctx.label('', V(-3.6, 6.4, 0)), lb = ctx.label('', V(0, 9.85, 0), 'red'); lb.pri = 4; const gr = graph(220, 88), dT = (k = S.k, t = S.t) => PW * t / (S.m * KD[k][1]);
    function paint() { const q = KD[S.k], d = dT();
      lead(hud, paint, S, KD.map((x, i) => [x[0], () => { S.k = i; }, S.k === i ? 'on' : '']), 'Q = m·c·Δt',
        `Bếp điện 50 W đun ${fm(S.m)} kg ${q[0].toLowerCase()} từ 20 °C (bỏ qua hao phí). <b>Dự đoán: cùng khối lượng, cùng nhiệt lượng nhận vào thì chất nào nóng lên nhiều nhất, chất nào ít nhất? Vì sao nước được dùng để làm mát động cơ?</b>`,
        `Sau ${S.t} s, ${q[0].toLowerCase()} nhận Q = P·t = <b>${fm(PW * S.t, 0)} J</b> và nóng thêm Δt = Q/(m·c) = <b>${fm(d)} °C</b>. <b>Nhiệt dung riêng</b> c là nhiệt lượng cần để 1 kg chất tăng thêm 1 °C (1 K): c của ${q[0].toLowerCase()} là <b>${fm(q[1], 0)} J/(kg·K)</b>. Chất có c càng lớn thì càng <b>khó nóng lên và khó nguội đi</b>; nước có c rất lớn nên giữ nhiệt và tải nhiệt tốt.`,
        [], side([hS('Thời gian đun', 0, 200, 10, S.t, x => { S.t = x; paint(); }, x => x + ' s'), hS('Khối lượng', 0.5, 2, 0.5, S.m, x => { S.m = x; paint(); }, x => fm(x) + ' kg')], gr)); }
    ctx.view([0, 5.9, 23], [0, 4.9, 0], { min: 6, max: 60 });
    ui.title(P, 'Nhiệt dung riêng', GR + 'Nhiệt dung riêng');
    ui.p(P, 'Nhiệt lượng vật cần thu vào để nóng lên phụ thuộc <b>khối lượng</b>, <b>độ tăng nhiệt độ</b> và <b>bản chất của chất</b> làm vật.');
    ui.eq(P, 'Q = m·c·Δt      c = Q / (m·Δt)');
    ui.p(P, 'Trong bài thực hành, đo công suất P của dây điện trở và thời gian đun t để tính Q = P·t, từ đó suy ra c.');
    ui.note(P, 'Nhiệt dung riêng dùng trong mô phỏng, tính theo J/(kg·K): nước 4 180; nhôm 880; sắt 460; đồng 380.');
    Lab.details(P, ANS, '1 kg, đun 100 s (5 000 J): nước +1,2 °C; nhôm +5,7 °C; sắt +10,9 °C; đồng +13,2 °C.');
    paint();
    return { hudOnly: true, update() { const d = dT(), s = Math.cbrt(S.m), tt = 20 + d; blk.forEach((b, i) => { b.visible = i === S.k; b.scale.setScalar(s); b.position.y = 4.48 + 1.2 * s; }); coil.material.color.setHex(S.t > 0 ? 0xff7a3a : 0x5a4038);
      col.scale.y = Math.max(0.001, 4.2 * tt / 100); col.position.y = 4.5 + 2.1 * tt / 100; lT.el.textContent = fm(tt) + ' °C'; lK.el.textContent = fm(S.m) + ' kg ' + KD[S.k][0].toLowerCase(); lb.el.textContent = 'Sau ' + S.t + ' s: Q = ' + fm(PW * S.t, 0) + ' J · Δt = ' + fm(d) + ' °C';
      gr.draw(KD.map((q, i) => ({ pts: [[0, 0], [200, dT(i, 200)]], col: i === S.k ? '#2f4a94' : '#b9c0d4' })).concat([{ pts: [[S.t, d]], col: '#c8202f', dots: 1 }]), 200, 0, 60, 't (s)', 'Δt (°C)'); } };
  },
});

/* ---------- Nhiệt nóng chảy riêng · Nhiệt hóa hơi riêng ---------- */
const latent = k => function (ctx) {
  const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = k ? { P: 1000, t: 0, show: false } : { m: 0.2, P: 400, t: 0, show: false }, A = { t: 0 }, LM = 3.34e5, LV = 2.26e6, M0 = 0.5, YB = k ? 4.9 : 4.4;
  wall(root); if (k) root.add(Lab.box(5.2, 0.5, 3, M(0x2b3140, 0.6), 0, 4.15, 0, 0.06), Lab.box(4.4, 0.12, 2.6, M(0x8f98a8, 0.5), 0, 4.47, 0, 0.03));
  const bk = Lab.cyl(1.9, 3.6, tm(0xbfd8ff, 0.16), 0, YB + 1.8, 0, 36), wt = Lab.cyl(1.82, 1, tm(0x4aa3ff, 0.5), 0, YB, 0, 36), ice = Lab.box(1.9, 1.9, 1.9, tm(0xe8f6ff, 0.85), 0, YB + 1, 0, 0.12), heat = new T.Mesh(new T.TorusGeometry(1.1, 0.07, 8, 40), basic(0xff7a3a)); heat.rotation.x = Math.PI / 2; heat.position.set(0, YB + 0.25, 0); root.add(bk, wt, heat); if (!k) root.add(ice);
  const st = k ? mol(root, 40, 0xdfe6f5, 0.09) : []; st.forEach(m => { m.ph = Math.random(); m.ox = (Math.random() - 0.5) * 3; }); noSh(root);
  const lM = ctx.label('', V(-4.6, 6.4, 0)), lb = ctx.label('', V(0, 9.85, 0), 'red'); lb.pri = 4; const gr = graph(220, 88);
  const calc = () => { if (k) { const dm = Math.min(M0, S.P * S.t / LV); return { dm, m: M0 - dm, T: 100 }; } const mm = Math.min(S.m, S.P * S.t / LM), tm_ = LM * S.m / S.P; return { mm, tm: tm_, T: S.t > tm_ ? Math.min(100, S.P * (S.t - tm_) / (S.m * 4180)) : 0 }; };
  function paint() { const c = calc();
    if (!k) lead(hud, paint, S, [], 'Q = λ·m',
      `Dây điện trở ${S.P} W làm tan ${fm(S.m * 1000, 0)} g nước đá ở 0 °C trong bình cách nhiệt. <b>Dự đoán: trong lúc nước đá đang tan, nhiệt độ thay đổi thế nào? Khối lượng nước đá gấp đôi thì thời gian tan hết thay đổi ra sao?</b>`,
      `Suốt thời gian nóng chảy, <b>nhiệt độ giữ nguyên 0 °C</b>; chỉ khi tan hết (sau <b>${fm(c.tm, 0)} s</b>) nước mới nóng lên. Nhiệt lượng làm nóng chảy hoàn toàn: Q = P·t = ${S.P} × ${fm(c.tm, 0)} ≈ ${fm(LM * S.m / 1000, 1)} kJ. <b>Nhiệt nóng chảy riêng</b> λ = Q/m = <b>3,34·10⁵ J/kg</b>: nhiệt lượng cần để 1 kg chất rắn nóng chảy hoàn toàn ở nhiệt độ nóng chảy. Q tỉ lệ thuận với khối lượng.`,
      [], side([hS('Thời gian', 0, 300, 5, S.t, x => { S.t = x; paint(); }, x => x + ' s'), hS('Khối lượng nước đá', 0.1, 0.4, 0.1, S.m, x => { S.m = x; paint(); }, x => fm(x * 1000, 0) + ' g'), hS('Công suất dây điện trở', 200, 600, 200, S.P, x => { S.P = x; paint(); }, x => x + ' W')], gr));
    else lead(hud, paint, S, [], 'Q = L·m',
      `Nước đang sôi ở 100 °C trong bình đặt trên cân; dây điện trở ${S.P} W tiếp tục đun. <b>Dự đoán: nhiệt độ của nước có tăng tiếp không? Nhiệt lượng nhận thêm đã đi đâu? Số chỉ của cân thay đổi thế nào?</b>`,
      `Nước sôi <b>giữ nguyên 100 °C</b>; nhiệt lượng nhận thêm dùng để chuyển nước thành hơi nên <b>số chỉ của cân giảm đều</b>. Sau ${S.t} s: Q = P·t = ${fm(S.P * S.t / 1000, 0)} kJ làm bay hơi Δm = <b>${fm(c.dm * 1000, 0)} g</b>. <b>Nhiệt hóa hơi riêng</b> L = Q/Δm = <b>2,26·10⁶ J/kg</b>: nhiệt lượng cần để 1 kg chất lỏng hóa hơi hoàn toàn ở nhiệt độ sôi. Giá trị này lớn gấp gần 7 lần nhiệt nóng chảy riêng của nước đá.`,
      [], side([hS('Thời gian', 0, 300, 10, S.t, x => { S.t = x; paint(); }, x => x + ' s'), hS('Công suất dây điện trở', 500, 1500, 500, S.P, x => { S.P = x; paint(); }, x => x + ' W')], gr)); }
  ctx.view([0, 5.9, 23], [0, 4.9, 0], { min: 6, max: 60 });
  if (!k) { ui.title(P, 'Nhiệt nóng chảy riêng', GR + 'Nhiệt nóng chảy riêng');
    ui.p(P, '<b>Nhiệt nóng chảy riêng</b> λ của một chất là nhiệt lượng cần để làm cho 1 kg chất đó nóng chảy hoàn toàn ở nhiệt độ nóng chảy mà không thay đổi nhiệt độ. Đơn vị: J/kg.');
    ui.eq(P, 'Q = λ·m');
    ui.note(P, 'Mô phỏng bỏ qua nhiệt lượng trao đổi với bình và môi trường. Nước đá: λ = 3,34·10⁵ J/kg.');
    Lab.details(P, ANS, '200 g nước đá, 400 W: tan hết sau 167 s (Q ≈ 66,8 kJ).<br>400 g nước đá, 400 W: tan hết sau 334 s, gấp đôi.'); }
  else { ui.title(P, 'Nhiệt hóa hơi riêng', GR + 'Nhiệt hoá hơi riêng');
    ui.p(P, '<b>Nhiệt hóa hơi riêng</b> L của một chất lỏng là nhiệt lượng cần để làm cho 1 kg chất lỏng đó hóa hơi hoàn toàn ở nhiệt độ sôi. Đơn vị: J/kg.');
    ui.eq(P, 'Q = L·m');
    ui.note(P, 'Mô phỏng bỏ qua hao phí nhiệt. Nước ở 100 °C: L = 2,26·10⁶ J/kg. Hơi nước 100 °C gây bỏng nặng hơn nước sôi vì khi ngưng tụ nó tỏa ra đúng nhiệt lượng này.');
    Lab.details(P, ANS, '1 000 W trong 100 s: Q = 100 kJ, bay hơi khoảng 44 g.<br>1 000 W trong 300 s: bay hơi khoảng 133 g.'); }
  paint();
  return { hudOnly: true, update(dt) { A.t += dt; const c = calc(), on = S.t > 0; heat.material.color.setHex(on ? 0xff7a3a : 0x5a4038);
    if (!k) { const hw = Math.max(0.02, 3.2 * c.mm / 0.4), s = Math.cbrt(Math.max(0, S.m - c.mm) / 0.4); wt.scale.y = hw; wt.position.y = YB + hw / 2; ice.visible = s > 0.02; ice.scale.setScalar(Math.max(s, 0.02)); ice.position.y = YB + Math.max(hw - 0.5 * s, 0.95 * s) + 0.05 * Math.sin(A.t * 1.5);
      lM.el.textContent = 'Đã tan ' + fm(c.mm * 1000, 0) + ' / ' + fm(S.m * 1000, 0) + ' g'; lb.el.textContent = 'Sau ' + S.t + ' s: Q = ' + fm(S.P * S.t / 1000, 1) + ' kJ · nhiệt độ ' + fm(c.T) + ' °C';
      gr.draw([{ pts: [[0, 0], [c.tm, 0], [300, Math.min(100, S.P * (300 - c.tm) / (S.m * 4180))]].filter(p => p[0] <= 300), col: '#8a93ad' }, { pts: [[S.t, c.T]], col: '#c8202f', dots: 1 }], 300, 0, 60, 't (s)', 't° (°C)'); }
    else { const hw = 3.0 * c.m / M0; wt.scale.y = hw; wt.position.y = YB + hw / 2; st.forEach((m, i) => { const u = (m.ph + A.t * 0.35) % 1; m.visible = on && i < 40 * S.P / 1500; m.position.set(m.ox * (0.5 + u) + 0.2 * Math.sin(A.t * 2 + i), YB + hw + 0.2 + u * (9.2 - YB - hw), 0.3 * Math.sin(i)); });
      lM.el.textContent = 'Cân chỉ ' + fm(c.m * 1000, 0) + ' g'; lb.el.textContent = 'Sau ' + S.t + ' s: Q = ' + fm(S.P * S.t / 1000, 0) + ' kJ · đã bay hơi ' + fm(c.dm * 1000, 0) + ' g · nhiệt độ 100 °C';
      gr.draw([{ pts: [[0, 500], [300, 500 - S.P * 300 / LV * 1000]], col: '#8a93ad' }, { pts: [[S.t, c.m * 1000]], col: '#c8202f', dots: 1 }], 300, 0, 600, 't (s)', 'm (g)'); } } };
};
Lab.register({ id: 'nhiet-nong-chay-rieng', subject: SUB, group: GR + 'Nhiệt nóng chảy riêng', icon: '🧊', title: 'Nhiệt nóng chảy riêng', desc: 'Dây điện trở làm tan nước đá ở 0 °C: nhiệt độ đứng yên cho tới khi tan hết, λ = Q/m', build: latent(0) });
Lab.register({ id: 'nhiet-hoa-hoi-rieng', subject: SUB, group: GR + 'Nhiệt hoá hơi riêng', icon: '💨', title: 'Nhiệt hóa hơi riêng', desc: 'Đun tiếp nước đang sôi đặt trên cân: nhiệt độ giữ 100 °C, khối lượng giảm đều, L = Q/Δm', build: latent(1) });
})();
