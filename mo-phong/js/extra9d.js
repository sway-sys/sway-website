/* KHTN 9 – bổ sung (4): bản viết riêng cho lớp 9 thay các mô phỏng dùng lại từ Hóa 11/12
   (phản ứng ester hóa, sản phẩm chế biến dầu mỏ); gỡ các bản dùng lại còn lại */
(function () {
'use strict';
const T = THREE, { V, clamp, smooth, lerp } = Lab.u, ui = Lab.ui, lead = Lab.lead, M = Lab.mat.matte;
const { tm, stick, ball, basic, fm, ANS } = Lab.k, { TUBE, pot, bubbles, flame, mixc } = Lab.k9, { wall, txt } = Lab.kb;
const BK = [[0, 0], [1.5, 0], [1.6, 0.1], [1.6, 2.4], [1.68, 2.5]];
const drop = id => { const i = Lab.sims.findIndex(s => s.id === id); if (i >= 0) Lab.sims.splice(i, 1); };

/* ---------- Phản ứng ester hóa ---------- */
Lab.register({
  id: 'ester-hoa', subject: 'khtn', group: 'KHTN 9 · Acetic acid', icon: '🍐', title: 'Phản ứng ester hóa', desc: 'Đun nóng hỗn hợp acetic acid và ethylic alcohol có sulfuric acid đặc: thu được chất lỏng mùi thơm, không tan trong nước',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { go: false, show: false }, A = { p: 0, key: '' }, B = 3.5, G = new T.Group(); wall(root); root.add(G, Lab.box(18, 0.3, 5, M(0x39456b, 0.8), 0, B - 0.15, 0, 0.04));
    const bath = pot(root, BK, -2.6, B + 0.9, 0xbfe4ff, 0.45); bath.liq.set(0.08, 1.9); root.add(Lab.box(3.8, 0.12, 2.2, Lab.mat.metal(0xb9c2d0, 0.4), -2.6, B + 0.84, 0, 0.03)); [-4.3, -0.9].forEach(x => stick(root, V(x, B, 0.8), V(x, B + 0.8, 0.8), 0.05, M(0x8f98a8, 0.5)));
    const fl = flame(root, -2.6, B + 0.05, 0.75), tu = pot(root, TUBE, -2.6, B + 1.3, 0xf2ecd0, 0.6); tu.liq.set(0.06, 1.5); const hb = bubbles(root, 10, 0.05, 0xffffff);
    const rc = pot(root, TUBE, 3.2, B + 0.1, 0xcfe6ff, 0.5); rc.liq.set(0.06, 1.4); const es = new Lab.Liquid(TUBE, 0xfff0a0, 0.9); rc.v.add(es.mesh); root.add(Lab.box(1.6, 0.25, 1.2, M(0x8a6a4a, 0.8), 3.2, B + 0.1, 0, 0.04));
    const L = [ctx.label('Hỗn hợp phản ứng trong cốc nước nóng', V(-6.2, B + 3.2, 0)), ctx.label('Ống hứng: thêm nước muối bão hòa', V(3.2, B + 4.45, 0))], lb = ctx.label('', V(0, 9.3, 0), 'red'); lb.pri = 4;
    function scene() { Lab.clearGroup(G); const done = S.go && A.p >= 1; txt(G, done ? 'CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O' : 'CH₃COOH + C₂H₅OH  (H₂SO₄ đặc, đun nóng)', 3.6, 8.75, 0.4, '#ffd84a'); if (done) txt(G, 'lớp ester nổi lên', 5.4, B + 1.75, 0.38, '#fff0a0'); }
    function paint() { lead(hud, paint, S, [], 'Đun nóng acetic acid với ethylic alcohol, xúc tác sulfuric acid đặc', 'Cho 2 mL ethylic alcohol, 2 mL acetic acid và vài giọt H₂SO₄ đặc vào ống nghiệm, đun cách thủy khoảng 5 phút rồi rót sang ống chứa nước muối bão hòa. <b>Dự đoán: có chất mới tạo ra không? Nhận ra bằng dấu hiệu nào?</b>',
      'Trong ống hứng xuất hiện một <b>lớp chất lỏng không màu, mùi thơm, không tan trong nước, nổi lên trên</b>: đó là <b>ethyl acetate</b>. <b>CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O</b> (H₂SO₄ đặc, đun nóng). Sản phẩm của phản ứng giữa acid và alcohol gọi là <b>ester</b>; phản ứng này gọi là <b>phản ứng ester hóa</b>. Nhiều ester có mùi thơm của hoa quả chín nên được dùng làm hương liệu, dung môi.', [[S.go ? '↺ Làm lại' : '▶ Đun cách thủy rồi rót sang ống hứng', () => { S.go = !S.go; A.p = 0; }, 'pri']]); }
    ctx.view([0, 5.8, 23], [0, 4.7, 0], { min: 6, max: 60 });
    ui.title(P, 'Phản ứng ester hóa', 'KHTN 9 · Acetic acid');
    ui.p(P, 'Ống nghiệm bên trái được đun cách thủy trong cốc nước nóng. Sau khi đun, hỗn hợp được rót sang ống bên phải có sẵn nước muối bão hòa để lớp ester tách ra.');
    ui.note(P, 'Sulfuric acid đặc gây bỏng nặng: giáo viên là người lấy hóa chất; ethylic alcohol dễ cháy nên chỉ đun cách thủy, không đun trực tiếp trên ngọn lửa.');
    Lab.details(P, ANS, 'CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O (H₂SO₄ đặc, t°).<br>Ethyl acetate: chất lỏng không màu, mùi thơm, ít tan trong nước, nhẹ hơn nước.');
    paint();
    return { hudOnly: true, update(dt, time) { if (S.go) A.p = Math.min(1, A.p + dt / 7); const p = A.p, h1 = S.go ? clamp(p / 0.55) : 0, q = S.go ? smooth(clamp((p - 0.6) / 0.4)) : 0, key = [S.go, p >= 1].join('|'); if (key !== A.key) { A.key = key; scene(); }
      fl.visible = S.go && p < 0.6; fl.flick(time); hb.step(dt, S.go && p < 0.6 ? h1 : 0, -2.6, B + 1.4, B + 2.7, 0.25); tu.liq.set(0.06, lerp(1.5, 0.5, q)); rc.liq.set(0.06, 1.4 + 0.5 * q); es.mesh.visible = q > 0.05; if (q > 0.05) es.set(1.4 + 0.5 * q, 1.4 + 0.5 * q + 0.55 * q);
      lb.el.textContent = !S.go ? 'Acid + alcohol → ?' : p < 0.6 ? 'Đang đun cách thủy…' : p < 1 ? 'Rót sang ống chứa nước muối bão hòa' : 'Ester: mùi thơm, không tan trong nước, nổi lên trên'; } };
  },
});

/* ---------- Sản phẩm chế biến dầu mỏ ---------- */
Lab.register({
  id: 'san-pham-dau-mo', subject: 'khtn', group: 'KHTN 9 · Dầu mỏ và nhiên liệu', icon: '🏭', title: 'Chế biến dầu mỏ', desc: 'Đun nóng dầu thô trong tháp chưng cất: các sản phẩm tách ra ở các tầng khác nhau',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { n: 0, show: false }, A = { key: '' }, G = new T.Group(); wall(root); root.add(G); const lb = ctx.label('', V(0, 9.3, 0), 'red'); lb.pri = 4;
    const PR = [['Khí hóa lỏng (gas)', 'dễ bay hơi nhất', 'đun nấu, nguyên liệu hóa chất', 0xf2f4fa], ['Xăng', '', 'nhiên liệu cho ô tô, xe máy', 0xffe890], ['Dầu hỏa', '', 'nhiên liệu máy bay, thắp sáng', 0xf0c060], ['Dầu diesel', '', 'nhiên liệu xe tải, tàu thủy, máy phát điện', 0xd09040], ['Dầu nhờn (bôi trơn)', '', 'bôi trơn động cơ, máy móc', 0x8a5a30], ['Nhựa đường', 'khó bay hơi nhất', 'rải mặt đường, chống thấm', 0x3a2a22]];
    const Y = i => 8.0 - i * 0.82, TX = -4.2;
    root.add(Lab.cyl(1.1, 5.2, tm(0x8f98a8, 0.35), TX, 6.0, 0, 28)); for (let i = 1; i < 6; i++) root.add(Lab.cyl(1.08, 0.05, M(0x596178, 0.6), TX, Y(i) + 0.4, 0, 28)); root.add(Lab.box(1.6, 1.0, 1.2, M(0xc8503a, 0.6), TX - 2.6, 3.9, 0, 0.1)); stick(root, V(TX - 1.8, 3.9, 0), V(TX - 1.0, 3.9, 0), 0.1, M(0x8f98a8, 0.5)); const vap = bubbles(root, 18, 0.08, 0xfff2c8);
    function scene() { Lab.clearGroup(G); txt(G, 'dầu thô đun nóng', TX - 2.6, 3.05, 0.34, '#cfd6ea'); txt(G, 'nhiệt độ thấp', TX - 2.5, 8.2, 0.34, '#6dc8ff'); txt(G, 'nhiệt độ cao', TX - 2.5, 4.9, 0.34, '#ff9a7a');
      PR.forEach((p, i) => { stick(G, V(TX + 1.1, Y(i), 0), V(TX + 2.2, Y(i), 0), 0.07, M(0x8f98a8, 0.5)); if (i < S.n) { G.add(Lab.box(0.7, 0.5, 0.5, M(p[3], 0.5), TX + 2.6, Y(i), 0, 0.08)); txt(G, p[0], TX + 5.2, Y(i), 0.44, i === S.n - 1 ? '#ffd84a' : '#ffffff'); txt(G, p[2], TX + 10.4, Y(i), 0.34, '#cfd6ea'); } else txt(G, '?', TX + 2.6, Y(i), 0.5, '#8f98a8'); }); }
    function paint() { const c = S.n ? PR[S.n - 1] : null; lead(hud, paint, S, [], c ? 'Sản phẩm ' + S.n + '/6: ' + c[0] : 'Tháp chưng cất dầu mỏ', 'Dầu thô được đun nóng rồi dẫn vào chân tháp; hơi bay lên, càng lên cao tháp càng nguội. <b>Dự đoán: chất dễ bay hơi (nhiệt độ sôi thấp) được lấy ra ở phía trên hay phía dưới tháp? ' + (S.n < 6 ? 'Sản phẩm tiếp theo là gì?' : 'Mỗi sản phẩm dùng để làm gì?') + '</b>',
      (c ? '<b>' + c[0] + '</b>: ' + c[2] + '. ' : '') + 'Dầu mỏ là <b>hỗn hợp của nhiều hydrocarbon</b> có nhiệt độ sôi khác nhau. Khi chưng cất, chất có nhiệt độ sôi <b>thấp</b> bay lên cao và được lấy ra ở <b>phía trên</b> tháp; chất có nhiệt độ sôi <b>cao</b> ngưng tụ ở <b>phía dưới</b>. Thứ tự từ trên xuống: khí hóa lỏng, xăng, dầu hỏa, dầu diesel, dầu nhờn, nhựa đường. Các sản phẩm này vừa là nhiên liệu, vừa là nguyên liệu cho công nghiệp hóa chất (sản xuất chất dẻo, sợi, cao su…).', [[S.n < 6 ? '▶ Sản phẩm tiếp theo' : '↺ Làm lại', () => { S.n = S.n < 6 ? S.n + 1 : 0; S.show = false; }, 'pri'], ['Hiện tất cả', () => S.n = 6]]); }
    ctx.view([0, 5.9, 24], [0, 4.9, 0], { min: 6, max: 60 });
    ui.title(P, 'Một số sản phẩm chế biến từ dầu mỏ', 'KHTN 9 · Dầu mỏ và nhiên liệu');
    ui.p(P, 'Bấm từng bước để hiện lần lượt các sản phẩm từ đỉnh tháp xuống chân tháp, kèm công dụng chính của từng sản phẩm.');
    ui.note(P, 'Hình vẽ tháp không theo tỉ lệ. Ngoài chưng cất, nhà máy lọc dầu còn dùng các phương pháp xử lí hóa học để tăng lượng xăng.');
    Lab.details(P, ANS, 'Từ trên xuống: khí hóa lỏng – xăng – dầu hỏa – dầu diesel – dầu nhờn – nhựa đường.<br>Nhiệt độ sôi thấp → lấy ra ở phía trên tháp.');
    paint();
    return { hudOnly: true, update(dt) { const key = '' + S.n; if (key !== A.key) { A.key = key; scene(); } vap.step(dt * 0.5, 1, TX, 3.6, 8.4, 0.7); lb.el.textContent = S.n ? PR[S.n - 1][0] + ' · ' + PR[S.n - 1][2] : 'Nhiệt độ sôi thấp → lên cao · nhiệt độ sôi cao → ở dưới'; } };
  },
});

/* ---------- Quan sát tiêu bản nhiễm sắc thể ---------- */
Lab.register({
  id: 'tieu-ban-nst', subject: 'khtn', group: 'KHTN 9 · Nhiễm sắc thể', icon: '🔬', title: 'Quan sát tiêu bản NST', desc: 'Nhìn qua kính hiển vi tiêu bản đầu rễ hành: đổi vật kính 10×, 40×, 100× để tìm tế bào đang phân chia và đếm nhiễm sắc thể',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { k: 0, show: false }, A = { key: '' }, G = new T.Group(), CX = -2.2, CY = 6.0, R = 2.75; wall(root); root.add(G);
    const flat = (r, col, x, y, z, op) => { const m = new T.Mesh(new T.CircleGeometry(r, 40), new T.MeshBasicMaterial({ color: col, transparent: op < 1, opacity: op })); m.position.set(x, y, z); return m; };
    const ring = new T.Mesh(new T.RingGeometry(R, R + 0.28, 64), new T.MeshBasicMaterial({ color: 0x10131c })); ring.position.set(CX, CY, 0.32); root.add(ring, flat(R, 0xf6eef2, CX, CY, 0.05, 1));
    const rnd = (i, k) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); }, NM = new T.MeshBasicMaterial({ color: 0x7a2a6a }), lb = ctx.label('', V(0, 9.3, 0), 'red'); lb.pri = 4;
    const VK = [['10×', 'Vật kính 10× (phóng đại 100 lần)'], ['40×', 'Vật kính 40× (phóng đại 400 lần)'], ['100×', 'Vật kính 100× (phóng đại 1000 lần)']];
    function chromo(x, y, ang, len, r) { const dx = Math.cos(ang) * len, dy = Math.sin(ang) * len, ex = Math.cos(ang + 0.5) * len, ey = Math.sin(ang + 0.5) * len; stick(G, V(x - dx, y - dy, 0.2), V(x + dx, y + dy, 0.2), r, NM); stick(G, V(x - ex, y - ey, 0.2), V(x + ex, y + ey, 0.2), r, NM); }
    function cell(x, y, r, div, i) { G.add(flat(r, 0xd9a8c8, x, y, 0.1, 1), flat(r * 0.9, 0xf3dcea, x, y, 0.12, 1)); if (!div) { G.add(flat(r * 0.42, 0xa860a0, x + (rnd(i, 3) - 0.5) * r * 0.3, y + (rnd(i, 4) - 0.5) * r * 0.3, 0.14, 1)); return; }
      if (S.k === 0) { G.add(flat(r * 0.3, 0x7a2a6a, x, y, 0.14, 1)); return; } if (S.k === 1) { for (let j = 0; j < 16; j++) chromo(x + (rnd(j, 5) - 0.5) * r * 1.1, y + (rnd(j, 6) - 0.5) * r * 0.9, rnd(j, 7) * 6.3, r * 0.13, 0.016); return; }
      for (let j = 0; j < 16; j++) { const q = j % 4, w = (j - q) / 4; chromo(x - 1.35 + q * 0.9 + (rnd(j, 8) - 0.5) * 0.3, y + 1.3 - w * 0.87 + (rnd(j, 9) - 0.5) * 0.25, rnd(j, 7) * 6.3, 0.3, 0.05); } }
    function scene() { Lab.clearGroup(G); const k = S.k;
      if (k === 0) { let i = 0; for (let a = -6; a <= 6; a++) for (let b = -6; b <= 6; b++) { const x = a * 0.4 + (rnd(i, 1) - 0.5) * 0.12, y = b * 0.4 + (rnd(i, 2) - 0.5) * 0.12; i++; if (Math.hypot(x, y) < R - 0.25) cell(CX + x, CY + y, 0.18, i % 17 === 5, i); } }
      else if (k === 1) { let i = 0; for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) { const x = a * 1.05 + (rnd(i, 1) - 0.5) * 0.15, y = b * 1.05 + (rnd(i, 2) - 0.5) * 0.15; i++; if (Math.hypot(x, y) < R - 0.6) cell(CX + x, CY + y, 0.5, a === 0 && b === 0, i); } }
      else cell(CX, CY, 2.45, true, 1);
      txt(G, VK[k][1], 4.6, 8.0, 0.42, '#ffd84a'); txt(G, k === 0 ? 'thấy nhiều tế bào nhỏ xếp sát nhau' : k === 1 ? 'thấy rõ nhân; một tế bào đang phân chia' : 'đếm được từng nhiễm sắc thể kép', 4.6, 7.2, 0.36, '#ffffff'); txt(G, k === 2 ? 'củ hành: 2n = 16' : 'tìm tế bào có nhân sẫm, không tròn', 4.6, 6.5, 0.36, '#cfd6ea');
      [0, 1, 2].forEach(j => { G.add(Lab.cyl(0.22 + j * 0.05, 0.7 + j * 0.35, M(j === k ? 0xffd84a : 0x8f98a8, 0.5), 3.4 + j * 1.2, 4.95 - j * 0.17, 0, 16)); txt(G, VK[j][0], 3.4 + j * 1.2, 3.6, 0.36, j === k ? '#ffd84a' : '#8f98a8'); }); }
    function paint() { lead(hud, paint, S, VK.map((v, j) => ['Vật kính ' + v[0], () => { S.k = j; S.show = false; }, S.k === j ? 'on' : '']), 'Quan sát tiêu bản nhiễm sắc thể dưới kính hiển vi', 'Tiêu bản cố định đầu rễ hành đã nhuộm màu. Bắt đầu với vật kính 10× để tìm vùng có tế bào đang phân chia, rồi chuyển dần sang 40× và 100×. <b>Dự đoán: ở vật kính nào mới đếm được nhiễm sắc thể? Vì sao phải chọn tế bào ở kì giữa?</b>',
      'Ở <b>10×</b> chỉ thấy các tế bào nhỏ; ở <b>40×</b> phân biệt được tế bào đang phân chia (nhân sẫm, không còn tròn); ở <b>100×</b> (vật kính dầu) mới thấy rõ <b>từng nhiễm sắc thể kép</b> gồm hai chromatid dính nhau ở <b>tâm động</b>. Ở <b>kì giữa</b>, nhiễm sắc thể co ngắn cực đại nên dễ quan sát và đếm nhất: tế bào rễ hành có <b>2n = 16</b>. Mỗi loài có bộ nhiễm sắc thể đặc trưng về số lượng và hình dạng.', []); }
    ctx.view([0, 5.9, 23], [0, 4.9, 0], { min: 6, max: 60 });
    ui.title(P, 'Quan sát tiêu bản nhiễm sắc thể', 'KHTN 9 · Nhiễm sắc thể');
    ui.p(P, '<b>Các bước:</b> (1) đặt tiêu bản lên bàn kính, kẹp lại; (2) dùng vật kính 10×, vặn ốc sơ cấp đến khi thấy tế bào; (3) đưa tế bào đang phân chia vào giữa vùng nhìn; (4) chuyển vật kính 40× rồi 100×, chỉ chỉnh ốc vi cấp; (5) đếm và vẽ lại nhiễm sắc thể.');
    ui.note(P, 'Hình là mô hình vẽ lại, không phải ảnh chụp tiêu bản. Khi dùng vật kính 100× phải nhỏ dầu soi kính; không vặn ốc sơ cấp để tránh vỡ tiêu bản.');
    Lab.details(P, ANS, 'Đếm ở kì giữa vì NST co ngắn, xếp trên mặt phẳng xích đạo.<br>Rễ hành 2n = 16; người 2n = 46; ruồi giấm 2n = 8.');
    paint();
    return { hudOnly: true, update() { const key = '' + S.k; if (key !== A.key) { A.key = key; scene(); } lb.el.textContent = S.k === 2 ? 'Kì giữa: đếm được 16 nhiễm sắc thể kép' : S.k === 1 ? 'Đã thấy tế bào đang phân chia ở giữa vùng nhìn' : 'Vùng nhìn của kính hiển vi'; } };
  },
});

/* gỡ các bản dùng lại từ Hóa 11/12: nội dung đã có trong các mô phỏng viết riêng cho lớp 9 */
['ester-hoa-9', 'xa-phong-hoa-9', 'chung-cat-dau-tho-9', 'dien-phan-al2o3-9'].forEach(drop);
})();
