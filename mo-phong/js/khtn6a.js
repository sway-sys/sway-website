/* KHTN 6 – Chương Mở đầu: kí hiệu cảnh báo, kính lúp và kính hiển vi, đo chiều dài, khối lượng, thời gian, nhiệt độ */
(function () {
'use strict';
const T = THREE, { V, clamp } = Lab.u, ui = Lab.ui, h = Lab.h, lead = Lab.lead, hS = Lab.hSlider, M = Lab.mat.matte;
const { tm, ball, basic, fm, ANS } = Lab.k, { wall } = Lab.kb, { arrow, line, side, noSh } = Lab.k10, { sld, seg } = Lab.k12p;
const SUB = 'khtn', GR = 'KHTN 6 · ', PI2 = 2 * Math.PI;
/* mặt phẳng vẽ bằng canvas: o.x là context 2D, vẽ xong đặt o.tex.needsUpdate = true */
const board = (w, hh, px = 512, round) => { const c = document.createElement('canvas'); c.width = px; c.height = Math.round(px * hh / w); const tex = new T.CanvasTexture(c); if ('colorSpace' in tex) tex.colorSpace = 'srgb'; const m = new T.Mesh(round ? new T.CircleGeometry(w / 2, 64) : new T.PlaneGeometry(w, hh), new T.MeshBasicMaterial({ map: tex, transparent: true })); return { c, x: c.getContext('2d'), tex, m }; };
Lab.k6 = { SUB, GR, PI2, board };

/* ---------- An toàn trong phòng thực hành ---------- */
Lab.register({
  id: 'ki-hieu-canh-bao', subject: SUB, group: GR + 'An toàn trong phòng thực hành', icon: '⚠️', title: 'Kí hiệu cảnh báo trong phòng thực hành', desc: 'Đoán ý nghĩa các biển báo theo hình dạng và màu sắc: biển cấm, biển cảnh báo nguy hiểm, biển bắt buộc thực hiện',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { k: 0, show: false }, CY = 6.5;
    const KD = [[0, '🔥', 'Chất dễ cháy', 'để xa ngọn lửa và nguồn nhiệt'], [0, '☠️', 'Chất độc', 'không nếm, không ngửi trực tiếp, rửa tay sau khi làm'], [0, '⚡', 'Nguy hiểm về điện', 'không chạm vào khi tay ướt, không tự ý cắm điện'], [0, '☣️', 'Chất độc sinh học', 'chỉ làm việc khi có găng tay, khẩu trang và giáo viên hướng dẫn'], [1, '🔥', 'Cấm lửa', 'không dùng lửa, không đun nấu ở khu vực này'], [1, '🥤', 'Cấm ăn uống', 'không ăn, uống trong phòng thực hành'], [2, '🥽', 'Phải đeo kính bảo hộ', 'đeo kính trước khi làm thí nghiệm'], [2, '🧤', 'Phải đeo găng tay', 'đeo găng tay khi tiếp xúc hóa chất, mẫu vật']];
    const TY = [['Biển cảnh báo nguy hiểm', 'hình tam giác đều, viền đen, nền vàng'], ['Biển cấm', 'hình tròn, viền đỏ, có gạch chéo, nền trắng'], ['Biển bắt buộc thực hiện', 'hình tròn, nền xanh, hình vẽ màu trắng']];
    wall(root); const sh = (pts, col, s = 1, z = 0) => { const p = new T.Shape(); pts.forEach((q, i) => i ? p.lineTo(q[0], q[1]) : p.moveTo(q[0], q[1])); const m = new T.Mesh(new T.ShapeGeometry(p), basic(col)); m.scale.setScalar(s); m.position.z = z; return m; }, circ = (r, col, z) => { const m = new T.Mesh(new T.CircleGeometry(r, 64), basic(col)); m.position.z = z; return m; };
    const tri = [[0, 2.5], [-2.6, -1.9], [2.6, -1.9]], G = [new T.Group(), new T.Group(), new T.Group()]; G[0].add(sh(tri, 0x1a1d26, 1.12, 0), sh(tri, 0xffd21f, 1, 0.01)); const bar = new T.Mesh(new T.PlaneGeometry(4.6, 0.42), basic(0xd9202a)); bar.rotation.z = -Math.PI / 4; bar.position.z = 0.06; G[1].add(circ(2.5, 0xd9202a, 0), circ(2.05, 0xffffff, 0.01), bar); G[2].add(circ(2.5, 0x1f5fd0, 0));
    G.forEach(g => { g.position.set(0, CY, 0); root.add(g); }); const ic = KD.map(q => { const s = Lab.textSprite(q[1], { size: 2.2, color: '#ffffff' }); s.position.set(0, CY - (q[0] ? 0 : 0.35), 0.04); root.add(s); return s; }); noSh(root);
    const lb = ctx.label('', V(0, 9.85, 0), 'red'); lb.pri = 4;
    function paint() { const q = KD[S.k], t = TY[q[0]];
      lead(hud, paint, S, [], 'Hình dạng và màu sắc cho biết loại biển báo',
        'Trước khi vào phòng thực hành phải đọc được các kí hiệu cảnh báo. <b>Dự đoán: biển báo này thuộc loại nào (cấm, cảnh báo nguy hiểm hay bắt buộc)? Nó yêu cầu em điều gì?</b>',
        `<b>${t[0]}</b>: ${t[1]}. Biển này là <b>“${q[2]}”</b>: ${q[3]}. Trong phòng thực hành luôn làm theo hướng dẫn của giáo viên, không tự ý làm thí nghiệm, báo ngay khi có sự cố.`,
        [['◀ Biển trước', () => { S.k = (S.k + KD.length - 1) % KD.length; S.show = false; }], ['Biển tiếp theo ▶', () => { S.k = (S.k + 1) % KD.length; S.show = false; }, 'pri']]); }
    ctx.view([0, 5.9, 23], [0, 4.9, 0], { min: 6, max: 60 });
    ui.title(P, 'An toàn trong phòng thực hành', GR + 'An toàn trong phòng thực hành');
    ui.p(P, 'Ba nhóm biển báo thường gặp: <b>biển cấm</b> (tròn, viền đỏ, gạch chéo), <b>biển cảnh báo nguy hiểm</b> (tam giác, nền vàng), <b>biển bắt buộc thực hiện</b> (tròn, nền xanh).');
    ui.note(P, 'Hình vẽ bên trong biển là hình minh họa đơn giản; biển thật dùng các hình vẽ chuẩn.');
    Lab.details(P, ANS, KD.map(q => TY[q[0]][0] + ': ' + q[2]).join('<br>'));
    paint();
    return { hudOnly: true, update() { const q = KD[S.k]; G.forEach((g, i) => { g.visible = i === q[0]; }); ic.forEach((s, i) => { s.visible = i === S.k; }); lb.el.textContent = S.show ? TY[q[0]][0] + ': ' + q[2] : 'Biển số ' + (S.k + 1) + ' / ' + KD.length + ' · em đoán thử xem'; } };
  },
});

/* ---------- Kính lúp, kính hiển vi · Thực hành quan sát tế bào ---------- */
const scope = prac => function (ctx) {
  const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { z: prac ? 2 : 0, sp: 0, show: false, d: 1 }, CY = 6.5, ZM = [['Mắt thường', 1], ['Kính lúp ×5', 5], ['Kính hiển vi ×40', 40], ['Kính hiển vi ×100', 100], ['Kính hiển vi ×400', 400]], SP = [['Biểu bì vảy hành', 'vảy hành'], ['Trứng cá', 'trứng cá'], ['Thịt quả cà chua', 'thịt quả cà chua']];
  wall(root); const bd = board(5.6, 5.6, 768, true); bd.m.position.set(0, CY, 0.05); const rim = new T.Mesh(new T.RingGeometry(2.8, 3.05, 64), basic(0x2b3140)); rim.position.set(0, CY, 0.06); root.add(bd.m, rim); noSh(root);
  const lb = ctx.label('', V(0, 9.9, 0), 'red'); lb.pri = 4;
  const draw = () => { const x = bd.x, W = 768, k = W / 20 * ZM[S.z][1], rr = (a, b, w, hh, r) => { x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + hh, r); x.arcTo(a + w, b + hh, a, b + hh, r); x.arcTo(a, b + hh, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); };
    x.fillStyle = S.sp === 0 ? '#f3e6f2' : S.sp === 1 ? '#eaf4fb' : '#fbe3dc'; x.fillRect(0, 0, W, W);
    if (S.sp === 0) { const cw = 0.3 * k, ch = 0.08 * k; if (ch < 3) { x.fillStyle = '#e6cfe6'; x.fillRect(0, 0, W, W); } else { x.lineWidth = Math.max(1.5, ch * 0.06); x.strokeStyle = '#8a4f9a'; for (let r = -1; r * ch < W + ch; r++) for (let c = -1; c * cw < W + cw; c++) { const a = c * cw + (r % 2 ? cw / 2 : 0) - cw * 0.3, b = r * ch - ch * 0.4; x.fillStyle = '#f7ecf8'; rr(a, b, cw, ch, ch * 0.18); x.fill(); x.stroke(); if (ch > 14) { x.fillStyle = '#7a3f96'; x.beginPath(); x.arc(a + cw * (0.3 + 0.4 * ((r * 7 + c * 3) % 5) / 5), b + ch * 0.55, ch * 0.16, 0, 7); x.fill(); } } } }
    else if (S.sp === 1) { const d = 1.0 * k; for (let r = -1; r * d * 1.05 < W + d; r++) for (let c = -1; c * d * 1.08 < W + d; c++) { const a = c * d * 1.08 + (r % 2 ? d / 2 : 0) + d * 0.2, b = r * d * 1.02 + d * 0.3; if (d < 3) continue; x.fillStyle = '#ffd9a8'; x.strokeStyle = '#d98a3a'; x.lineWidth = Math.max(1.5, d * 0.03); x.beginPath(); x.arc(a, b, d * 0.46, 0, 7); x.fill(); x.stroke(); if (d > 30) { x.fillStyle = '#e06a2a'; x.beginPath(); x.arc(a + d * 0.08, b - d * 0.06, d * 0.14, 0, 7); x.fill(); } } if (d < 3) { x.fillStyle = '#ffe2bf'; x.fillRect(0, 0, W, W); } }
    else { const d = 0.5 * k; if (d < 3) { x.fillStyle = '#f39c86'; x.fillRect(0, 0, W, W); } else for (let r = -1; r * d < W + d; r++) for (let c = -1; c * d < W + d; c++) { const a = c * d * 1.02 + (r % 2 ? d / 2 : 0) + d * 0.3, b = r * d * 0.95 + d * 0.3; x.fillStyle = '#ffc9b8'; x.strokeStyle = '#d9604a'; x.lineWidth = Math.max(1.5, d * 0.03); x.beginPath(); x.ellipse(a, b, d * 0.5, d * 0.44, (r + c) % 3 * 0.4, 0, 7); x.fill(); x.stroke(); if (d > 30) { x.fillStyle = '#b8402e'; x.beginPath(); x.arc(a - d * 0.1, b + d * 0.05, d * 0.07, 0, 7); x.fill(); } } }
    bd.tex.needsUpdate = true; S.d = 0; };
  const seen = () => { const z = ZM[S.z][1]; return S.sp === 0 ? (z < 5 ? 'chỉ thấy một lớp màng mỏng, không thấy tế bào' : z < 40 ? 'thấy lờ mờ các sọc nhỏ, chưa rõ từng tế bào' : z < 400 ? 'thấy rõ các tế bào hình chữ nhật xếp sít nhau, mỗi tế bào có vách và nhân' : 'một tế bào chiếm gần hết thị trường, thấy rõ nhân') : S.sp === 1 ? (z < 5 ? 'thấy các hạt tròn nhỏ cỡ 1 mm: mỗi quả trứng cá là một tế bào' : z < 40 ? 'thấy rõ từng tế bào trứng hình cầu' : 'một tế bào trứng to hơn cả thị trường') : (z < 5 ? 'chỉ thấy khối thịt quả màu đỏ' : z < 40 ? 'thấy các hạt li ti' : 'thấy các tế bào tròn, to, thành mỏng'); };
  function paint() { S.d = 1; const z = ZM[S.z];
    lead(hud, paint, S, prac ? SP.map((q, i) => [q[0], () => { S.sp = i; }, S.sp === i ? 'on' : '']) : [], prac ? 'Tế bào có hình dạng và kích thước khác nhau' : 'Độ phóng đại kính hiển vi = số ghi trên thị kính × số ghi trên vật kính',
      prac ? `Đặt tiêu bản ${SP[S.sp][1]} lên bàn kính rồi tăng dần độ phóng đại. <b>Dự đoán: tế bào này có nhìn thấy bằng mắt thường không? Nó có hình dạng gì? Cần độ phóng đại bao nhiêu để thấy rõ?</b>` : 'Quan sát một mảnh biểu bì vảy hành lần lượt bằng mắt thường, kính lúp và kính hiển vi. <b>Dự đoán: dụng cụ nào cho thấy được từng tế bào? Kính lúp và kính hiển vi khác nhau ở điểm nào?</b>',
      (prac ? `Với ${z[0].toLowerCase()}: ${seen()}. Tế bào vảy hành dài khoảng 0,3 mm, phải dùng kính hiển vi; tế bào trứng cá to cỡ 1 mm nên thấy được bằng mắt thường hoặc kính lúp. Tế bào có <b>hình dạng và kích thước rất khác nhau</b> tùy loại.` : `Với ${z[0].toLowerCase()}: ${seen()}. <b>Kính lúp</b> phóng to ảnh khoảng 3–20 lần, dùng để xem vật nhỏ như chữ in, chân côn trùng. <b>Kính hiển vi quang học</b> phóng to 40–3 000 lần, dùng để xem tế bào. Cách dùng: chọn vật kính nhỏ nhất trước, chỉnh ánh sáng, vặn ốc to hạ vật kính sát tiêu bản rồi nâng dần, cuối cùng vặn ốc nhỏ cho rõ nét.`),
      [], sld(hS('Dụng cụ quan sát', 0, 4, 1, S.z, x => { S.z = x; paint(); }, x => ZM[x][0]))); }
  ctx.view([0, 5.9, 23], [0, 4.9, 0], { min: 6, max: 60 });
  if (!prac) { ui.title(P, 'Sử dụng kính lúp và kính hiển vi quang học', GR + 'Sử dụng kính lúp và kính hiển vi');
    ui.p(P, '<b>Kính lúp</b> gồm tấm kính lồi, khung và tay cầm. <b>Kính hiển vi quang học</b> gồm hệ thống phóng đại (thị kính, vật kính), hệ thống giá đỡ (chân, thân, bàn kính, kẹp), hệ thống chiếu sáng (đèn hoặc gương) và hệ thống điều chỉnh (ốc to, ốc nhỏ).');
    ui.note(P, 'Vòng tròn là thị trường nhìn thấy; ở mắt thường nó ứng với vùng rộng khoảng 2 cm. Màu sắc là màu sau khi nhuộm tiêu bản.');
    Lab.details(P, ANS, 'Mắt thường, kính lúp: chưa thấy rõ tế bào vảy hành.<br>Kính hiển vi ×40, ×100: thấy rõ các tế bào hình chữ nhật có nhân.'); }
  else { ui.title(P, 'Thực hành: Quan sát và phân biệt một số loại tế bào', GR + 'Thực hành: Quan sát và phân biệt một số loại tế bào');
    ui.p(P, 'Làm tiêu bản: bóc một lớp biểu bì vảy hành mỏng, đặt lên lam kính có giọt nước (hoặc thuốc nhuộm), đậy lamen rồi quan sát từ vật kính nhỏ đến vật kính lớn.');
    ui.note(P, 'Kích thước trong mô phỏng: tế bào vảy hành dài khoảng 0,3 mm; tế bào trứng cá khoảng 1 mm; tế bào thịt quả cà chua khoảng 0,5 mm.');
    Lab.details(P, ANS, 'Vảy hành: tế bào hình chữ nhật, cần kính hiển vi.<br>Trứng cá: tế bào hình cầu, thấy được bằng mắt thường.<br>Cà chua: tế bào tròn to, thấy rõ ở ×40.'); }
  paint();
  return { hudOnly: true, update() { if (S.d) draw(); lb.el.textContent = ZM[S.z][0] + ' · ' + SP[S.sp][0].toLowerCase(); } };
};
Lab.register({ id: 'kinh-lup-kinh-hien-vi', subject: SUB, group: GR + 'Sử dụng kính lúp và kính hiển vi', icon: '🔬', title: 'Kính lúp và kính hiển vi', desc: 'Nhìn cùng một mảnh vảy hành bằng mắt thường, kính lúp rồi kính hiển vi ở các độ phóng đại khác nhau', build: scope(false) });
Lab.register({ id: 'quan-sat-te-bao', subject: SUB, group: GR + 'Thực hành: Quan sát và phân biệt một số loại tế bào', icon: '🧫', title: 'Thực hành: Quan sát tế bào', desc: 'Soi tiêu bản vảy hành, trứng cá, thịt quả cà chua: tế bào nào thấy được bằng mắt thường, tế bào nào cần kính hiển vi', build: scope(true) });

/* ---------- Đo chiều dài ---------- */
Lab.register({
  id: 'do-chieu-dai', subject: SUB, group: GR + 'Đo chiều dài', icon: '📏', title: 'Đo chiều dài', desc: 'Đo chiều dài chiếc bút chì bằng thước có độ chia nhỏ nhất khác nhau; đặt mắt lệch thì đọc sai thế nào',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { d: 1, e: 0, o: 0, show: false, dirty: 1 }, DV = [[1, '1 cm'], [0.5, '0,5 cm'], [0.1, '1 mm']], OB = [['Bút chì', 12.6], ['Cục tẩy', 4.3], ['Chiếc lá', 8.8]], U = 0.85, X0 = -6.4, YR = 5.2, GAP = 0.9;
    wall(root); const bd = board(13.6, 1.4, 1600); bd.m.position.set(X0 + 6.8 - 0.4, YR, 0.05); root.add(bd.m); const ob = Lab.box(1, 0.5, 0.5, M(0xe9a23b, 0.5), 0, YR + GAP + 0.25, 0.3, 0.06), eye = ball(0.32, basic(0xffffff), 0, 9.0, 0.3), pup = ball(0.14, basic(0x1a1d26), 0, 8.75, 0.5), ray = line(root, 0xff7a6a, 0.02); root.add(ob, eye, pup); noSh(root);
    const lE = ctx.label('Mắt', V()), lb = ctx.label('', V(0, 9.9, 0), 'red'); lb.pri = 4;
    const draw = () => { const x = bd.x, W = 1600, H = bd.c.height, k = W / 16, d = DV[S.d][0]; x.fillStyle = '#f6e7a8'; x.fillRect(0, 0, W, H); x.fillStyle = x.strokeStyle = '#3a2f12'; x.font = '600 40px sans-serif'; x.textAlign = 'center';
      for (let i = 0; i <= Math.round(15 / d); i++) { const v = i * d, px = (v + 0.47) * k, big = Math.abs(v - Math.round(v)) < 1e-6, mid = Math.abs(v * 2 - Math.round(v * 2)) < 1e-6; x.lineWidth = big ? 5 : 3; x.beginPath(); x.moveTo(px, 0); x.lineTo(px, big ? 62 : mid ? 46 : 30); x.stroke(); if (big) x.fillText(String(Math.round(v)), px, 112); } x.fillText('cm', W - 46, 150); bd.tex.needsUpdate = true; S.dirty = 0; };
    const real = () => OB[S.o][1], read = () => { const tip = real() + S.e * 0.5 * GAP / (9.0 - YR - GAP) * 4; return Math.round(tip / DV[S.d][0]) * DV[S.d][0]; };
    function paint() { S.dirty = 1; const r = read(), d = DV[S.d];
      lead(hud, paint, S, DV.map((q, i) => ['ĐCNN ' + q[1], () => { S.d = i; }, S.d === i ? 'on' : '']), 'Ước lượng → chọn thước → đặt thước, đặt mắt → đọc và ghi kết quả',
        `Đặt ${OB[S.o][0].toLowerCase()} dọc theo thước, một đầu ngang vạch số 0. <b>Dự đoán: kết quả đo ghi thế nào với thước có độ chia nhỏ nhất ${d[1]}? Nếu đặt mắt lệch sang một bên thì số đọc được có đúng không?</b>`,
        `Đọc theo vạch chia <b>gần nhất</b> với đầu kia của vật: <b>${fm(r, d[0] < 1 ? 1 : 0)} cm</b>. Thước có <b>độ chia nhỏ nhất (ĐCNN)</b> càng nhỏ thì đo càng chính xác. ` + (S.e ? 'Mắt đang đặt <b>lệch</b> nên tia nhìn đi xiên, số đọc bị sai so với khi nhìn thẳng.' : 'Mắt phải nhìn theo hướng <b>vuông góc</b> với cạnh thước tại đầu kia của vật.') + ' Giới hạn đo (GHĐ) của thước này là 15 cm.',
        [['Đổi vật cần đo', () => { S.o = (S.o + 1) % OB.length; }]], sld(hS('Vị trí đặt mắt', -1, 1, 1, S.e, x => { S.e = x; paint(); }, x => ['lệch trái', 'nhìn vuông góc', 'lệch phải'][x + 1]))); }
    ctx.view([0, 5.9, 23], [0, 4.9, 0], { min: 6, max: 60 });
    ui.title(P, 'Đo chiều dài', GR + 'Đo chiều dài');
    ui.p(P, 'Đơn vị đo chiều dài trong hệ đo lường chính thức của Việt Nam là <b>mét (m)</b>. 1 m = 100 cm = 1 000 mm; 1 km = 1 000 m. <b>GHĐ</b> là độ dài lớn nhất ghi trên thước; <b>ĐCNN</b> là độ dài giữa hai vạch chia liên tiếp.');
    ui.note(P, 'Vật được vẽ cách mặt thước một khoảng để thấy rõ ảnh hưởng của việc đặt mắt lệch.');
    Lab.details(P, ANS, 'Bút chì 12,6 cm: thước 1 cm → 13 cm; thước 0,5 cm → 12,5 cm; thước 1 mm → 12,6 cm.');
    paint();
    return { hudOnly: true, update() { if (S.dirty) draw(); const L = real() * U, xt = X0 + L, ex = xt + S.e * 2.0; ob.scale.x = L; ob.position.x = X0 + L / 2; eye.position.x = ex; pup.position.set(ex - S.e * 0.1, 8.75, 0.5); lE.anchor.set(ex, 9.55, 0.3);
      const t = (9.0 - YR - 0.7) / (9.0 - YR - GAP), xr = ex + (xt - ex) * t; ray.put(V(ex, 8.7, 0.3), V(xr, YR + 0.7, 0.3)); lb.el.textContent = 'Đọc được ' + fm(read(), DV[S.d][0] < 1 ? 1 : 0) + ' cm · thước ĐCNN ' + DV[S.d][1] + (S.e ? ' · mắt đặt lệch' : ''); } };
  },
});

/* ---------- Đo khối lượng ---------- */
Lab.register({
  id: 'do-khoi-luong', subject: SUB, group: GR + 'Đo khối lượng', icon: '⚖️', title: 'Đo khối lượng', desc: 'Đặt các vật lên cân đồng hồ, đọc số chỉ theo độ chia nhỏ nhất; cân chưa chỉnh về số 0 thì sai bao nhiêu',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { o: 0, z: 0, show: false }, A = { a: 0 }, OB = [['Quả cam', 260, 0xf39a2a, 0.7], ['Quyển sách', 430, 0x3a6fd9, 0.9], ['Túi gạo', 1250, 0xf4f1e4, 1.2]], CY = 6.2, MAX = 2000;
    wall(root); const bd = board(4.4, 4.4, 768, true); bd.m.position.set(0, CY, 0.62); root.add(Lab.box(5.2, 5.2, 1.2, M(0x3a6fd9, 0.5), 0, CY, 0, 0.3), bd.m, Lab.box(4.6, 0.25, 2.2, M(0x8f98a8, 0.5), 0, CY + 3.1, 0, 0.05), Lab.box(0.5, 0.5, 0.5, M(0x8f98a8, 0.5), 0, CY + 2.8, 0, 0.04));
    const nd = new T.Group(); nd.add(Lab.box(0.07, 1.7, 0.04, basic(0xc8202f), 0, 0.75, 0, 0.01)); nd.position.set(0, CY, 0.68); root.add(nd, ball(0.14, basic(0x1a1d26), 0, CY, 0.7)); const ob = OB.map(q => { const b = ball(q[3], M(q[2], 0.6), 0, CY + 3.25 + q[3] * 0.8, 0, 1, 0.8, 1); root.add(b); return b; }); noSh(root);
    { const x = bd.x, W = 768, c = W / 2; x.fillStyle = '#fbfaf3'; x.beginPath(); x.arc(c, c, c, 0, 7); x.fill(); x.fillStyle = x.strokeStyle = '#1a1d26'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '600 44px sans-serif';
      for (let g = 0; g < MAX; g += 20) { const a = g / MAX * PI2 - Math.PI / 2, big = g % 200 === 0, mid = g % 100 === 0, r0 = c - (big ? 60 : mid ? 44 : 28); x.lineWidth = big ? 6 : 3; x.beginPath(); x.moveTo(c + r0 * Math.cos(a), c + r0 * Math.sin(a)); x.lineTo(c + (c - 8) * Math.cos(a), c + (c - 8) * Math.sin(a)); x.stroke(); if (big) x.fillText(g === 0 ? '0' : fm(g / 1000), c + (c - 104) * Math.cos(a), c + (c - 104) * Math.sin(a)); } x.fillText('kg', c, c + 110); bd.tex.needsUpdate = true; }
    const lb = ctx.label('', V(0, 9.9, 0), 'red'); lb.pri = 4; const read = () => Math.round((OB[S.o][1] + S.z * 60) / 20) * 20;
    function paint() { const q = OB[S.o], r = read();
      lead(hud, paint, S, OB.map((x, i) => [x[0], () => { S.o = i; }, S.o === i ? 'on' : '']), 'Ước lượng → chọn cân → chỉnh kim về 0 → đặt vật → đọc và ghi kết quả',
        `Đặt ${q[0].toLowerCase()} lên đĩa cân đồng hồ có giới hạn đo 2 kg, mỗi vạch nhỏ ứng với 20 g. <b>Dự đoán: kim chỉ vào đâu? Kết quả ghi thế nào? Nếu trước khi cân kim chưa chỉ đúng số 0 thì sao?</b>`,
        `Kim dừng gần vạch <b>${r} g</b> (= ${fm(r / 1000, 2)} kg): đọc theo vạch chia gần nhất, mắt nhìn vuông góc với mặt cân. ` + (S.z ? `Vì cân <b>chưa được chỉnh về số 0</b> (kim lệch sẵn 60 g) nên kết quả <b>lớn hơn</b> khối lượng thật ${q[1]} g.` : `Khối lượng thật của vật là ${q[1]} g; sai lệch nhỏ là do độ chia nhỏ nhất của cân.`) + ' Đơn vị khối lượng là <b>kilôgam (kg)</b>; 1 kg = 1 000 g, 1 tấn = 1 000 kg.',
        [[S.z ? '✔ Chỉnh kim về số 0' : '✕ Để kim lệch khỏi số 0', () => { S.z = 1 - S.z; }]]); }
    ctx.view([0, 5.9, 23], [0, 4.9, 0], { min: 6, max: 60 });
    ui.title(P, 'Đo khối lượng', GR + 'Đo khối lượng');
    ui.p(P, '<b>Khối lượng</b> là số đo lượng chất của một vật. Dụng cụ đo: cân đồng hồ, cân điện tử, cân y tế, cân Roberval… Chọn cân có GHĐ và ĐCNN phù hợp với vật cần cân.');
    Lab.details(P, ANS, 'Quả cam 260 g → đọc 260 g. Quyển sách 430 g → đọc 440 g (vạch gần nhất). Túi gạo 1 250 g → đọc 1 260 g.<br>Kim lệch sẵn 60 g: mọi kết quả đều lớn hơn khoảng 60 g.');
    paint();
    return { hudOnly: true, update(dt) { const tg = -(OB[S.o][1] + S.z * 60) / MAX * PI2; A.a += (tg - A.a) * Math.min(1, (dt || 0.05) * 5); nd.rotation.z = A.a; ob.forEach((b, i) => { b.visible = i === S.o; }); lb.el.textContent = 'Cân chỉ khoảng ' + read() + ' g' + (S.z ? ' · kim chưa chỉnh về 0' : ''); } };
  },
});

/* ---------- Đo thời gian ---------- */
Lab.register({
  id: 'do-thoi-gian', subject: SUB, group: GR + 'Đo thời gian', icon: '⏱️', title: 'Đo thời gian', desc: 'Bấm giờ một bạn chạy 60 m bằng đồng hồ bấm giây và bằng đồng hồ treo tường: dụng cụ nào phù hợp, bấm chậm thì sai bao nhiêu',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { k: 0, lag: 0, st: 0, show: false }, A = { t: 0, m: 0, x: 0 }, TT = 9.84, X0 = -6.5, X1 = 6.5, CL = [['Đồng hồ bấm giây', 0.01], ['Đồng hồ treo tường', 1]];
    wall(root); root.add(Lab.box(14.4, 0.2, 2.4, M(0xb5533a, 0.8), 0, 4.2, 0, 0.03)); seg(root, V(X0, 4.32, 1.2), V(X0, 4.32, -1.2), 0.04); seg(root, V(X1, 4.32, 1.2), V(X1, 4.32, -1.2), 0.04);
    const rn = new T.Group(); rn.add(ball(0.32, M(0xffd0a8, 0.6), 0, 1.75, 0), Lab.box(0.5, 0.9, 0.35, M(0x3a6fd9, 0.6), 0, 1.0, 0, 0.1), Lab.box(0.18, 0.6, 0.18, M(0x2b3140, 0.6), -0.14, 0.3, 0, 0.05), Lab.box(0.18, 0.6, 0.18, M(0x2b3140, 0.6), 0.14, 0.3, 0, 0.05)); rn.position.set(X0, 4.3, 0); root.add(rn); noSh(root);
    ctx.label('Vạch xuất phát', V(X0, 3.8, 1.2)); ctx.label('Vạch đích · 60 m', V(X1, 3.8, 1.2)); const lC = ctx.label('', V(0, 8.2, 0), 'yellow'), lb = ctx.label('', V(0, 9.9, 0), 'red'); lb.pri = 4;
    const shown = () => { const d = CL[S.k][1]; return d < 1 ? fm(A.m, 2) : String(Math.round(A.m)); };
    function paint() { const fin = S.st === 2;
      lead(hud, paint, S, CL.map((q, i) => [q[0], () => { S.k = i; }, S.k === i ? 'on' : '']), 'Chọn đồng hồ phù hợp → hiệu chỉnh về 0 → bấm đúng lúc → đọc và ghi kết quả',
        `Một bạn chạy 60 m. Dùng ${CL[S.k][0].toLowerCase()} (độ chia nhỏ nhất ${S.k ? '1 s' : '0,01 s'}) để đo thời gian chạy. <b>Dự đoán: loại đồng hồ nào phù hợp để đo thành tích chạy? Nếu người bấm phản ứng chậm thì kết quả lớn hơn hay nhỏ hơn thực tế?</b>`,
        fin ? `Kết quả đo: <b>${shown()} s</b>; thời gian chạy thật là 9,84 s. ` + (S.k ? 'Đồng hồ treo tường chỉ đọc được tới 1 s nên <b>không phù hợp</b> để so sánh thành tích chạy. ' : 'Đồng hồ bấm giây đọc được tới 0,01 s nên <b>phù hợp</b> với phép đo này. ') + (S.lag ? 'Bấm dừng <b>chậm</b> 0,3 s làm kết quả lớn hơn thực tế: phải bấm đúng lúc bắt đầu và kết thúc.' : 'Đơn vị đo thời gian là <b>giây (s)</b>; 1 phút = 60 s, 1 giờ = 3 600 s.') : 'Hãy cho bạn chạy tới đích rồi mới nhận xét.',
        [[S.st === 1 ? '🏃 Đang chạy…' : '▶ Xuất phát và bấm giờ', () => { if (S.st !== 1) { S.st = 1; A.t = A.m = 0; } }, 'pri'], [S.lag ? '✔ Bấm dừng đúng lúc' : '🐢 Bấm dừng chậm 0,3 s', () => { S.lag = 1 - S.lag; }]]); }
    ctx.view([0, 5.9, 23], [0, 4.9, 0], { min: 6, max: 60 });
    ui.title(P, 'Đo thời gian', GR + 'Đo thời gian');
    ui.p(P, 'Dụng cụ đo thời gian: đồng hồ treo tường, đồng hồ đeo tay, đồng hồ bấm giây, đồng hồ điện tử… Chọn đồng hồ có ĐCNN phù hợp với khoảng thời gian cần đo.');
    Lab.details(P, ANS, 'Đồng hồ bấm giây: 9,84 s (bấm chậm: 10,14 s).<br>Đồng hồ treo tường: khoảng 10 s, không đủ chính xác để so sánh hai bạn chạy.');
    paint();
    return { hudOnly: true, update(dt) { dt = dt || 0.016; if (S.st === 1) { A.t += dt; A.m = Math.min(A.t, TT + S.lag * 0.3); if (A.t >= TT + S.lag * 0.3) { S.st = 2; A.m = TT + S.lag * 0.3; paint(); } }
      const u = clamp(A.t / TT, 0, 1); rn.position.x = X0 + (X1 - X0) * (S.st ? u : 0); rn.position.y = 4.3 + (S.st === 1 && u < 1 ? 0.12 * Math.abs(Math.sin(A.t * 14)) : 0); lC.el.textContent = CL[S.k][0] + ': ' + shown() + ' s'; lb.el.textContent = S.st === 0 ? 'Chưa bấm giờ' : S.st === 1 ? 'Đang đo…' : 'Kết quả đo: ' + shown() + ' s'; } };
  },
});

/* ---------- Đo nhiệt độ ---------- */
Lab.register({
  id: 'do-nhiet-do', subject: SUB, group: GR + 'Đo nhiệt độ', icon: '🌡️', title: 'Đo nhiệt độ', desc: 'Nhúng tay vào nước lạnh và nước nóng rồi cùng chuyển sang cốc nước ấm: cảm giác có đáng tin không? Dùng nhiệt kế để đo',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { st: 0, c: 1, show: false }, A = { h: 0, lx: -4.5, rx: 4.5, ty: 0 }, CP = [['Cốc nước lạnh', 12, 0x6fb6ff, -4.5], ['Cốc nước ấm', 32, 0xffc98a, 0], ['Cốc nước nóng', 55, 0xff7a6a, 4.5]], YB = 4.2;
    wall(root); CP.forEach(q => root.add(Lab.cyl(1.25, 2.4, tm(0xbfd8ff, 0.16), q[3], YB + 1.2, 0, 32), Lab.cyl(1.18, 1.8, tm(q[2], 0.55), q[3], YB + 0.9, 0, 32)));
    const hand = c => { const g = new T.Group(); g.add(Lab.box(0.5, 1.6, 0.35, M(0xffd0a8, 0.6), 0, 0.8, 0, 0.12)); root.add(g); return g; }, hl = hand(), hr = hand();
    const th = new T.Group(); th.add(Lab.cyl(0.13, 3.6, tm(0xffffff, 0.3), 0, 1.9, 0, 12), ball(0.24, basic(0xe0403a), 0, 0, 0)); const col = Lab.cyl(0.07, 1, basic(0xe0403a), 0, 0.2, 0, 10); th.add(col); root.add(th); noSh(root);
    const lL = ctx.label('', V()), lR = ctx.label('', V()), lT = ctx.label('', V(), 'yellow'), lb = ctx.label('', V(0, 9.9, 0), 'red'); lb.pri = 4;
    function paint() { const q = CP[S.c];
      lead(hud, paint, S, CP.map((x, i) => ['Đo ' + x[0].toLowerCase(), () => { S.c = i; }, S.c === i ? 'on' : '']), 't (°F) = t (°C) × 1,8 + 32',
        'Có ba cốc nước: lạnh, ấm, nóng. Nhúng tay trái vào cốc lạnh, tay phải vào cốc nóng một lúc, rồi chuyển cả hai tay sang cốc nước ấm. <b>Dự đoán: hai tay có cảm thấy nước ấm giống nhau không? Muốn biết chính xác nước nóng hay lạnh bao nhiêu thì làm thế nào?</b>',
        `Cùng một cốc nước ấm nhưng tay trái (vừa ở nước lạnh) thấy <b>ấm</b>, tay phải (vừa ở nước nóng) thấy <b>lạnh</b>: <b>cảm giác của tay không xác định đúng nhiệt độ</b>. Phải dùng <b>nhiệt kế</b>: ${q[0].toLowerCase()} có nhiệt độ <b>${q[1]} °C</b> = ${fm(q[1] * 1.8 + 32, 1)} °F. Nhiệt kế chất lỏng hoạt động dựa trên sự <b>nở vì nhiệt</b> của chất lỏng. Thang Celsius: nước đá đang tan 0 °C, hơi nước đang sôi 100 °C.`,
        [[['✋ Nhúng hai tay vào cốc lạnh và cốc nóng', '🤲 Chuyển cả hai tay sang cốc ấm', '↺ Làm lại'][S.st], () => { S.st = (S.st + 1) % 3; }, 'pri']]); }
    ctx.view([0, 5.9, 23], [0, 4.9, 0], { min: 6, max: 60 });
    ui.title(P, 'Đo nhiệt độ', GR + 'Đo nhiệt độ');
    ui.p(P, '<b>Nhiệt độ</b> là số đo độ nóng, lạnh của vật. Đơn vị thường dùng ở Việt Nam là độ C (°C). Các loại nhiệt kế: nhiệt kế thủy ngân, nhiệt kế rượu, nhiệt kế y tế, nhiệt kế điện tử.');
    ui.eq(P, 't (°F) = t (°C) × 1,8 + 32');
    Lab.details(P, ANS, 'Cốc lạnh 12 °C = 53,6 °F; cốc ấm 32 °C = 89,6 °F; cốc nóng 55 °C = 131 °F.');
    paint();
    return { hudOnly: true, update(dt) { const k = Math.min(1, (dt || 0.05) * 4), tl = S.st === 2 ? -0.45 : -4.5, tr = S.st === 2 ? 0.45 : 4.5, th_ = S.st ? YB + 1.3 : 7.6; A.lx += (tl - A.lx) * k; A.rx += (tr - A.rx) * k; A.h += (th_ - A.h) * k; hl.position.set(A.lx, A.h || 7.6, 0.3); hr.position.set(A.rx, A.h || 7.6, 0.3);
      const q = CP[S.c]; th.position.set(q[3] + 0.75, YB + 0.7, -0.3); col.scale.y = 0.3 + 3.0 * q[1] / 100; col.position.y = 0.2 + col.scale.y / 2; lT.anchor.set(q[3] + 0.75, YB + 4.7, -0.3); lT.el.textContent = q[1] + ' °C';
      lL.anchor.set(A.lx - 0.9, A.h + 2.0, 0.3); lR.anchor.set(A.rx + 0.9, A.h + 2.0, 0.3); lL.el.textContent = ['Tay trái', 'Tay trái: lạnh', 'Tay trái: thấy ấm'][S.st]; lR.el.textContent = ['Tay phải', 'Tay phải: nóng', 'Tay phải: thấy lạnh'][S.st];
      lb.el.textContent = S.st === 2 ? 'Cùng một cốc nước ấm mà hai tay cảm thấy khác nhau' : 'Nhiệt kế đo ' + q[0].toLowerCase() + ': ' + q[1] + ' °C'; } };
  },
});
})();
