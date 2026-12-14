/* KHTN 6 – Lực trong đời sống: lực là gì, biểu diễn lực, biến dạng của lò xo, trọng lực, lực ma sát, lực cản của nước */
(function () {
'use strict';
const T = THREE, { V, clamp, lerp } = Lab.u, ui = Lab.ui, lead = Lab.lead, hS = Lab.hSlider, M = Lab.mat.matte, MT = Lab.mat.metal;
const { tm, ball, basic, fm, ANS } = Lab.k, { wall } = Lab.kb, { arrow, noSh } = Lab.k10, { sld, seg } = Lab.k12p, { SUB, GR, PI2, board, top, vw } = Lab.k6;
const YG = 4.2, RED = 0xff5a4a, BLU = 0x4aa3ff, table = root => root.add(Lab.box(18, 0.3, 3, M(0x39456b, 0.8), 0, YG - 0.15, 0, 0.05)), hide = a => a.put(V(), V());

/* ---------- Lực là gì? ---------- */
Lab.register({
  id: 'luc-la-gi', subject: SUB, group: GR + 'Lực là gì?', icon: '👉', title: 'Lực và tác dụng của lực', desc: 'Đẩy xe, bóng đập tường, ép quả bóng, nam châm hút đinh: lực làm vật thay đổi tốc độ, đổi hướng hay biến dạng; lực tiếp xúc và không tiếp xúc',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { k: 0, on: 0, show: false }, A = { t: 0 };
    const KD = [['Đẩy xe', 'Tay đẩy vào chiếc xe đang đứng yên.', 'Lực đẩy làm xe đang đứng yên <b>bắt đầu chuyển động</b>, tức là làm <b>thay đổi tốc độ</b> của xe. Tay phải chạm vào xe mới đẩy được: đó là <b>lực tiếp xúc</b>.'], ['Bóng đập tường', 'Một quả bóng lăn tới đập vào bức tường.', 'Tường tác dụng lực lên quả bóng làm bóng <b>đổi hướng chuyển động</b> (bật ngược trở lại), đồng thời bóng bị <b>biến dạng</b> trong chốc lát. Đây là <b>lực tiếp xúc</b>.'], ['Ép quả bóng', 'Dùng tấm gỗ ép lên một quả bóng cao su.', 'Lực ép làm quả bóng <b>biến dạng</b> (bẹp xuống); thôi ép thì bóng trở lại hình dạng cũ. Đây là <b>lực tiếp xúc</b>.'], ['Nam châm hút đinh', 'Đặt một thanh nam châm gần chiếc đinh sắt nhưng không chạm vào.', 'Nam châm <b>hút</b> đinh sắt lại gần dù không chạm vào đinh: đó là <b>lực không tiếp xúc</b> (lực hút của Trái Đất lên mọi vật cũng là lực không tiếp xúc).']];
    wall(root); table(root); const G = KD.map(() => { const g = new T.Group(); root.add(g); return g; }), skin = M(0xffd0a8, 0.6);
    const cart = new T.Group(), hand = Lab.box(1.3, 0.5, 0.5, skin, 0, YG + 0.95, 0, 0.12); cart.add(Lab.box(2.4, 0.9, 1.4, M(0x3a6fd9, 0.5), 0, 0.85, 0, 0.1)); [-0.75, 0.75].forEach(x => { const w = Lab.cyl(0.36, 1.5, M(0x1a1d26, 0.7), x, 0.36, 0, 20); w.rotation.x = Math.PI / 2; cart.add(w); }); G[0].add(cart, hand);
    const bl = ball(0.55, M(0xe0403a, 0.5), 0, YG + 0.55, 0); G[1].add(bl, Lab.box(0.6, 3.6, 2.6, M(0xb5533a, 0.9), 6.3, YG + 1.8, 0, 0.05));
    const rb = ball(1.2, M(0x3fa34a, 0.5), 0, YG + 1.2, 0), pl = Lab.box(3.4, 0.28, 1.6, M(0x9a6a3c, 0.7), 0, YG + 3.2, 0, 0.05); G[2].add(rb, pl);
    const nail = new T.Group(), nm = MT(0xc3cad6, 0.3), nb = Lab.cyl(0.09, 1.6, nm, 0, 0, 0, 12); nb.rotation.z = Math.PI / 2; nail.add(nb, ball(0.2, nm, 0.8, 0, 0, 0.4, 1, 1)); G[3].add(Lab.box(1.4, 0.8, 0.8, M(0xd9202a, 0.5), -5.2, YG + 0.4, 0, 0.05), Lab.box(1.4, 0.8, 0.8, M(0x1f5fd0, 0.5), -3.8, YG + 0.4, 0, 0.05), nail);
    const ar = arrow(root, RED, 0.09), lF = ctx.label('Lực', V()), lb = top(ctx); noSh(root);
    function paint() { const q = KD[S.k];
      lead(hud, paint, S, KD.map((x, i) => [x[0], () => { S.k = i; S.on = 0; A.t = 0; S.show = false; }, S.k === i ? 'on' : '']), 'Lực là tác dụng đẩy hoặc kéo của vật này lên vật khác',
        q[1] + ' <b>Dự đoán: lực tác dụng gây ra kết quả gì đối với vật? Hai vật có cần chạm vào nhau không?</b>',
        q[2] + ' Lực có thể làm vật <b>thay đổi tốc độ, thay đổi hướng chuyển động hoặc biến dạng</b>.', [[S.on ? '↺ Làm lại' : '▶ Tác dụng lực', () => { S.on = 1 - S.on; A.t = 0; }, 'pri']]); }
    vw(ctx);
    ui.title(P, 'Lực là gì?', GR + 'Lực là gì?');
    ui.p(P, '<b>Lực tiếp xúc</b> xuất hiện khi vật gây ra lực chạm vào vật chịu lực (đẩy, kéo, va chạm, ma sát). <b>Lực không tiếp xúc</b> xuất hiện khi hai vật không chạm nhau (lực hút của nam châm, lực hút của Trái Đất).');
    Lab.details(P, ANS, 'Đẩy xe: thay đổi tốc độ, lực tiếp xúc.<br>Bóng đập tường: đổi hướng và biến dạng, lực tiếp xúc.<br>Ép bóng: biến dạng, lực tiếp xúc.<br>Nam châm hút đinh: thay đổi tốc độ, lực không tiếp xúc.');
    paint();
    return { hudOnly: true, update(dt) { if (S.on) A.t += Math.min(dt || 0.016, 0.05); const t = A.t; G.forEach((g, i) => { g.visible = i === S.k; }); let a = null, b = null, msg = 'Chưa tác dụng lực';
      if (S.k === 0) { const u = clamp(t - 0.5, 0, 1), x = -3 + 2 * u * u + (t > 1.5 ? 4 * (t - 1.5) : 0), cx = Math.min(x, 6.5); cart.position.set(cx, YG, 0); hand.position.x = Math.min(-5.6 + 2.8 * clamp(t / 0.5, 0, 1) + 2 * u * u, cx - 1.85); if (t > 0.5 && t < 1.5) { a = V(cx - 1.2, YG + 0.95, 0.9); b = V(cx + 0.6, YG + 0.95, 0.9); } msg = t <= 0.5 ? (S.on ? 'Tay tiến lại gần xe' : 'Xe đang đứng yên') : t < 1.5 ? 'Tay đẩy: xe chuyển động nhanh dần' : 'Xe tiếp tục chuyển động'; }
      else if (S.k === 1) { const th = 2.1, x = t < th ? -5 + 5 * t : 5.5 - 4 * (t - th), hit = Math.abs(t - th) < 0.14; bl.position.x = Math.max(x, -7); bl.scale.set(hit ? 0.7 : 1, hit ? 1.2 : 1, 1); if (Math.abs(t - th) < 0.3) { a = V(5.9, YG + 1.6, 0.6); b = V(4.4, YG + 1.6, 0.6); } msg = !S.on ? 'Bóng sắp lăn về phía tường' : t < th - 0.14 ? 'Bóng lăn về phía tường' : hit ? 'Tường tác dụng lực lên bóng' : 'Bóng bật ngược trở lại'; }
      else if (S.k === 2) { const p = !S.on ? 0 : t < 1.3 ? clamp((t - 0.3) / 0.7, 0, 1) : t < 2.6 ? 1 : clamp(1 - (t - 2.6) / 0.5, 0, 1), sy = 1 - 0.42 * p; rb.scale.set(1 + 0.22 * p, sy, 1 + 0.22 * p); rb.position.y = YG + 1.2 * sy; pl.position.y = YG + 2.4 * sy + 0.14 + (S.on ? 0.7 * clamp(1 - t / 0.3, 0, 1) + (t > 3.1 ? 0.7 * clamp((t - 3.1) / 0.3, 0, 1) : 0) : 0.7); if (p > 0.02) { a = V(0, pl.position.y + 1.7, 0.6); b = V(0, pl.position.y + 0.2, 0.6); } msg = p > 0.98 ? 'Quả bóng bị bẹp xuống' : p > 0.02 ? 'Lực ép làm quả bóng biến dạng' : t > 3 ? 'Thôi ép: bóng trở lại hình dạng cũ' : 'Quả bóng chưa bị ép'; }
      else { const u = clamp(t / 1.6, 0, 1), x = 3 - 5.2 * u * u; nail.position.set(x, YG + 0.4, 0); if (S.on && u < 1) { a = V(x - 1, YG + 1.3, 0.3); b = V(x - 2.4, YG + 1.3, 0.3); } msg = !S.on ? 'Đinh sắt nằm yên, cách xa nam châm' : u < 1 ? 'Đinh bị hút, chuyển động nhanh dần về phía nam châm' : 'Đinh dính vào nam châm'; }
      if (a) { ar.put(a, b); lF.anchor.copy(a).lerp(b, 0.5).y += 0.5; } else hide(ar); lF.on = !!a; lb.el.textContent = msg; } };
  },
});

/* ---------- Biểu diễn lực ---------- */
Lab.register({
  id: 'bieu-dien-luc', subject: SUB, group: GR + 'Biểu diễn lực', icon: '↗️', title: 'Biểu diễn lực bằng mũi tên', desc: 'Đổi độ lớn và hướng của lực tác dụng lên vật, đọc từ mũi tên: điểm đặt, phương, chiều và độ lớn theo tỉ xích',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { F: 6, d: 0, show: false }, U = 0.72, DR = [['Sang phải', 0, 'phương nằm ngang, chiều từ trái sang phải'], ['Sang trái', 180, 'phương nằm ngang, chiều từ phải sang trái'], ['Thẳng đứng lên', 90, 'phương thẳng đứng, chiều từ dưới lên trên'], ['Xiên 30°', 30, 'phương hợp với phương nằm ngang góc 30°, chiều hướng lên sang phải']], O = V(0, YG + 0.7, 0.9);
    wall(root); table(root); root.add(Lab.box(2, 1.4, 1.4, M(0x9a6a3c, 0.7), 0, YG + 0.7, 0, 0.08), ball(0.13, basic(0xffd84a), O.x, O.y, O.z));
    const ar = arrow(root, RED, 0.08), tk = Array.from({ length: 6 }, () => { const b = ball(0.11, basic(0xffffff)); root.add(b); return b; }); seg(root, V(-8.4, 8.6, 0), V(-8.4 + U, 8.6, 0), 0.05); [0, U].forEach(d => seg(root, V(-8.4 + d, 8.45, 0), V(-8.4 + d, 8.75, 0), 0.04)); noSh(root);
    ctx.label('Tỉ xích: 1 đoạn ứng với 2 N', V(-7.6, 9.2, 0)); const lb = top(ctx);
    function paint() { lead(hud, paint, S, DR.map((q, i) => [q[0], () => { S.d = i; }, S.d === i ? 'on' : '']), 'Mũi tên biểu diễn lực: gốc – điểm đặt · hướng – phương, chiều · độ dài – độ lớn',
      'Một lực tác dụng lên khối gỗ và được vẽ bằng mũi tên màu đỏ; các chấm trắng chia mũi tên thành từng đoạn theo tỉ xích. <b>Dự đoán: hãy đọc từ hình vẽ điểm đặt, phương, chiều và độ lớn của lực này.</b>',
      `Lực này có <b>điểm đặt</b> tại chấm vàng trên vật; ${DR[S.d][2]}; mũi tên dài ${fm(S.F / 2, S.F % 2 ? 1 : 0)} đoạn nên <b>độ lớn F = ${S.F} N</b>. Đơn vị lực là <b>niutơn (N)</b>, dụng cụ đo lực là <b>lực kế</b>. Mỗi lực có bốn đặc trưng: điểm đặt, phương, chiều, độ lớn.`, [],
      sld(hS('Độ lớn của lực', 1, 10, 1, S.F, x => { S.F = x; }, x => '…'))); }
    vw(ctx);
    ui.title(P, 'Biểu diễn lực', GR + 'Biểu diễn lực');
    ui.p(P, 'Lực mạnh hay yếu là nói về <b>độ lớn</b> của lực. Khi dùng lực kế lò xo: ước lượng lực, chọn lực kế phù hợp, hiệu chỉnh về số 0, cho lực tác dụng vào lò xo của lực kế rồi đọc số chỉ.');
    ui.note(P, 'Thanh trượt không hiện số để cả lớp tự đếm số đoạn trên mũi tên.');
    Lab.details(P, ANS, 'Độ lớn = số đoạn × 2 N. Ví dụ mũi tên dài 3 đoạn: F = 6 N.');
    paint();
    return { hudOnly: true, update() { const a = DR[S.d][1] * Math.PI / 180, L = S.F / 2 * U, e = V(O.x + L * Math.cos(a), O.y + L * Math.sin(a), O.z); ar.put(O, e); tk.forEach((t, i) => { t.visible = i > 0 && i * U < L - 0.05; t.position.set(O.x + i * U * Math.cos(a), O.y + i * U * Math.sin(a), O.z + 0.05); });
      lb.el.textContent = S.show ? 'F = ' + S.F + ' N · ' + DR[S.d][2] : 'Đếm số đoạn trên mũi tên để tìm độ lớn của lực'; } };
  },
});

/* ---------- Biến dạng của lò xo ---------- */
Lab.register({
  id: 'bien-dang-lo-xo', subject: SUB, group: GR + 'Biến dạng của lò xo', icon: '🌀', title: 'Độ dãn của lò xo', desc: 'Treo lần lượt 1, 2, 3… quả nặng 50 g vào lò xo, đọc chiều dài trên thước: độ dãn tỉ lệ với khối lượng vật treo',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { n: 0, show: false }, A = { L: 12, v: 0 }, U = 0.16, YT = 9.2, L0 = 12, D = 2;
    wall(root); root.add(Lab.box(6, 0.25, 1.2, M(0x8f98a8, 0.5), 0.6, YT + 0.13, 0, 0.05), Lab.box(0.3, 5.9, 0.6, M(0x8f98a8, 0.5), 3.4, YT - 2.8, -0.4, 0.05), Lab.box(3, 0.3, 1.6, M(0x8f98a8, 0.5), 3.0, YT - 5.75, -0.2, 0.05));
    const sp = Lab.tube(Array.from({ length: 161 }, (_, i) => V(0.42 * Math.cos(i / 160 * PI2 * 10), -i / 160, 0.42 * Math.sin(i / 160 * PI2 * 10))), 0.045, MT(0xc3cad6, 0.3), 320); sp.position.set(0, YT, 0); root.add(sp);
    const wm = MT(0xc8a03a, 0.4), ws = Array.from({ length: 5 }, () => { const w = Lab.cyl(0.42, 0.3, wm, 0, 0, 0, 24); root.add(w); return w; }), hook = Lab.cyl(0.03, 0.3, basic(0xe8ecf5), 0, 0, 0, 6), ptr = Lab.box(1.6, 0.05, 0.05, basic(RED), -1.0, 0, 0.1, 0.01); root.add(hook, ptr);
    const bd = board(1.1, 25 * U + 0.4, 220); bd.m.position.set(-2.3, YT - 12.5 * U, 0.05); root.add(bd.m); { const x = bd.x, W = 220, H = bd.c.height, k = W / 1.1; x.fillStyle = '#f6e7a8'; x.fillRect(0, 0, W, H); x.fillStyle = x.strokeStyle = '#3a2f12'; x.font = '600 34px sans-serif'; x.textAlign = 'left'; x.textBaseline = 'middle'; for (let c = 0; c <= 25; c++) { const y = (0.2 + c * U) * k; x.lineWidth = c % 5 ? 3 : 5; x.beginPath(); x.moveTo(W, y); x.lineTo(W - (c % 5 ? 46 : 80), y); x.stroke(); if (c % 5 === 0) x.fillText(String(c), 20, y); } bd.tex.needsUpdate = true; } noSh(root);
    ctx.label('Thước (cm)', V(-2.3, YT + 0.75, 0)); const lb = top(ctx);
    function paint() { const d = S.n * D;
      lead(hud, paint, S, [], 'Độ dãn của lò xo = chiều dài khi treo vật − chiều dài tự nhiên',
        'Lò xo có chiều dài tự nhiên 12 cm, đầu trên móc vào giá. Treo lần lượt các quả nặng 50 g vào đầu dưới và đọc chiều dài lò xo trên thước. <b>Dự đoán: treo 1 quả lò xo dãn 2 cm; vậy treo 2, 3, 4 quả thì dãn bao nhiêu?</b>',
        `Treo ${S.n} quả nặng (${S.n * 50} g): lò xo dài <b>${L0 + d} cm</b>, độ dãn <b>${d} cm</b>. Khối lượng treo tăng gấp 2, gấp 3 thì độ dãn cũng tăng gấp 2, gấp 3: <b>độ dãn của lò xo treo thẳng đứng tỉ lệ thuận với khối lượng vật treo</b>. Bỏ quả nặng ra, lò xo trở lại chiều dài ban đầu. Ứng dụng: lực kế lò xo, cân lò xo.`,
        [['＋ Treo thêm 1 quả', () => { if (S.n < 5) S.n++; }, 'pri'], ['－ Bớt 1 quả', () => { if (S.n > 0) S.n--; }]]); }
    vw(ctx);
    ui.title(P, 'Biến dạng của lò xo', GR + 'Biến dạng của lò xo');
    ui.p(P, 'Lò xo bị dãn ra khi bị kéo và co lại khi thôi kéo: đó là biến dạng đàn hồi. Khi treo vật, lò xo tác dụng lên vật một lực hướng lên giữ cho vật đứng yên.');
    ui.note(P, 'Không treo quá nặng: nếu vượt giới hạn, lò xo sẽ không trở lại chiều dài ban đầu được nữa.');
    Lab.details(P, ANS, 'Số quả nặng 0, 1, 2, 3, 4, 5 → chiều dài 12, 14, 16, 18, 20, 22 cm → độ dãn 0, 2, 4, 6, 8, 10 cm.');
    paint();
    return { hudOnly: true, update(dt) { dt = Math.min(dt || 0.016, 0.04); const tg = L0 + S.n * D; A.v += ((tg - A.L) * 60 - A.v * 7) * dt; A.L += A.v * dt; const ye = YT - A.L * U; sp.scale.y = A.L * U; hook.position.y = ye - 0.15; ptr.position.y = ye; ws.forEach((w, i) => { w.visible = i < S.n; w.position.y = ye - 0.45 - i * 0.33; });
      lb.el.textContent = 'Treo ' + S.n + ' quả nặng · ' + S.n * 50 + ' g' + (S.show ? ' · dài ' + tg + ' cm, dãn ' + S.n * D + ' cm' : ''); } };
  },
});

/* ---------- Trọng lực, lực hấp dẫn ---------- */
Lab.register({
  id: 'trong-luc-trong-luong', subject: SUB, group: GR + 'Trọng lực, lực hấp dẫn', icon: '🍎', title: 'Trọng lượng và khối lượng', desc: 'Treo các vật có khối lượng khác nhau vào lực kế trên Trái Đất và trên Mặt Trăng: khối lượng không đổi, trọng lượng thay đổi',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { m: 0.5, pl: 0, show: false }, A = { P: 5 }, YT = 9.3, UN = 0.3, PL = [['Trên Trái Đất', 10], ['Trên Mặt Trăng', 1.6]];
    wall(root); root.add(Lab.box(5, 0.25, 1.2, M(0x8f98a8, 0.5), 0, YT + 0.13, 0, 0.05));
    const bd = board(1.3, 10 * UN + 0.6, 260); bd.m.position.set(0, YT - 0.4 - 5 * UN, 0.05); root.add(bd.m, Lab.box(1.5, 10 * UN + 0.8, 0.2, M(0x3a6fd9, 0.5), 0, YT - 0.4 - 5 * UN, -0.1, 0.1)); { const x = bd.x, W = 260, H = bd.c.height, k = W / 1.3; x.fillStyle = '#fbfaf3'; x.fillRect(0, 0, W, H); x.fillStyle = x.strokeStyle = '#1a1d26'; x.font = '600 36px sans-serif'; x.textAlign = 'left'; x.textBaseline = 'middle'; for (let c = 0; c <= 20; c++) { const y = (0.3 + c * UN / 2) * k; x.lineWidth = c % 2 ? 3 : 5; x.beginPath(); x.moveTo(W, y); x.lineTo(W - (c % 2 ? 44 : 78), y); x.stroke(); if (c % 4 === 0) x.fillText(String(c / 2), 24, y); } x.fillText('N', 24, H - 26); bd.tex.needsUpdate = true; }
    const ptr = Lab.box(1.5, 0.07, 0.08, basic(RED), 0, 0, 0.14, 0.01), rod = Lab.cyl(0.03, 1, basic(0xe8ecf5), 0, 0, 0.1, 6), ob = ball(1, M(0xe0403a, 0.5)), ar = arrow(root, RED, 0.09); root.add(ptr, rod, ob); noSh(root);
    const lP = ctx.label('Trọng lực', V()), lb = top(ctx);
    function paint() { const g = PL[S.pl][1], p = S.m * g;
      lead(hud, paint, S, PL.map((q, i) => [q[0], () => { S.pl = i; }, S.pl === i ? 'on' : '']), 'Trọng lượng của vật 100 g ở gần mặt đất là 1 N',
        `Treo một vật vào lực kế ${PL[S.pl][0].toLowerCase()}. Thay đổi khối lượng của vật. <b>Dự đoán: khối lượng tăng gấp đôi thì số chỉ lực kế thay đổi thế nào? Mang vật lên Mặt Trăng thì khối lượng và trọng lượng của nó có đổi không?</b>`,
        `Vật có khối lượng ${fm(S.m)} kg, lực kế chỉ <b>P ≈ ${fm(p)} N</b>. <b>Trọng lực</b> là lực hút của Trái Đất tác dụng lên vật, có phương thẳng đứng, chiều từ trên xuống; độ lớn của nó gọi là <b>trọng lượng</b>. Trên Trái Đất trọng lượng tỉ lệ với khối lượng: vật 1 kg nặng khoảng 10 N. Trên Mặt Trăng <b>khối lượng không đổi</b> nhưng trọng lượng chỉ bằng khoảng <b>1/6</b>. Lực hút giữa các vật có khối lượng gọi là <b>lực hấp dẫn</b>.`, [],
        sld(hS('Khối lượng của vật', 0.1, 1, 0.1, S.m, x => { S.m = x; }, x => fm(x) + ' kg'))); }
    vw(ctx);
    ui.title(P, 'Trọng lực, lực hấp dẫn', GR + 'Trọng lực, lực hấp dẫn');
    ui.p(P, 'Mọi vật có khối lượng đều hút nhau bằng lực hấp dẫn. Khối lượng là số đo lượng chất của vật (đơn vị kg), còn trọng lượng là độ lớn của lực hút tác dụng lên vật (đơn vị N).');
    ui.note(P, 'Trên Mặt Trăng lấy trọng lượng của vật 1 kg là 1,6 N.');
    Lab.details(P, ANS, 'Trên Trái Đất: 0,2 kg → 2 N; 0,5 kg → 5 N; 1 kg → 10 N.<br>Trên Mặt Trăng: 0,5 kg → 0,8 N; 1 kg → 1,6 N.');
    paint();
    return { hudOnly: true, update(dt) { const p = S.m * PL[S.pl][1]; A.P += (p - A.P) * Math.min(1, (dt || 0.016) * 6); const yp = YT - 0.1 - A.P * UN, r = 0.35 + 0.35 * Math.cbrt(S.m), yo = Math.min(yp - 0.9 - r, 5.6 - r + 1.2); ptr.position.y = yp; rod.scale.y = yp - (yo + r); rod.position.y = (yp + yo + r) / 2; ob.scale.setScalar(r); ob.position.set(0, yo, 0.1);
      const e = V(1.6, yo - 0.4 - A.P * 0.12, 0.1); ar.put(V(1.6, yo, 0.1), e); lP.anchor.set(2.9, yo - 0.3, 0.1); lb.el.textContent = 'm = ' + fm(S.m) + ' kg · ' + PL[S.pl][0].toLowerCase() + (S.show ? ' · P ≈ ' + fm(p) + ' N' : ''); } };
  },
});

/* ---------- Lực ma sát ---------- */
Lab.register({
  id: 'luc-ma-sat-6', subject: SUB, group: GR + 'Lực ma sát', icon: '🧱', title: 'Ma sát nghỉ và ma sát trượt', desc: 'Kéo khối gỗ bằng lực tăng dần trên mặt nhẵn và mặt nhám: lúc nào vật còn đứng yên, lúc nào bắt đầu trượt',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { F: 0, s: 0, w: 0, show: false }, A = { x: -4.5, v: 0, mv: 0 }, SF = [['Mặt gỗ nhẵn', 1.6, 1.3, 0x9a6a3c], ['Mặt giấy nhám', 3.2, 2.8, 0x5d6470]], k = () => S.w ? 1.5 : 1, fmax = () => SF[S.s][1] * k(), ftr = () => SF[S.s][2] * k();
    wall(root); const tmat = M(0x9a6a3c, 0.8); root.add(Lab.box(18, 0.3, 3, tmat, 0, YG - 0.15, 0, 0.05)); const blk = new T.Group(), wt = Lab.cyl(0.5, 0.5, MT(0xc8a03a, 0.4), 0, 1.45, 0, 24); blk.add(Lab.box(2.2, 1.2, 1.4, M(0xd9a55a, 0.7), 0, 0.6, 0, 0.06), wt); root.add(blk);
    const aF = arrow(root, RED, 0.09), aM = arrow(root, BLU, 0.09), lF = ctx.label('Lực kéo', V(), 'red'), lM = ctx.label('Lực ma sát', V(), 'blue'), lb = top(ctx); noSh(root);
    function paint() { lead(hud, paint, S, SF.map((q, i) => [q[0], () => { S.s = i; A.x = -4.5; A.v = A.mv = 0; }, S.s === i ? 'on' : '']), 'Lực ma sát xuất hiện ở bề mặt tiếp xúc giữa hai vật và cản trở chuyển động',
      `Dùng lực kế kéo khối gỗ nằm trên ${SF[S.s][0].toLowerCase()} với lực tăng dần từ 0. <b>Dự đoán: kéo nhẹ thì khối gỗ có chuyển động ngay không? Lực nào đã giữ nó lại? Trên mặt nhám cần lực kéo lớn hơn hay nhỏ hơn?</b>`,
      `Khi kéo nhẹ, khối gỗ vẫn đứng yên vì có <b>lực ma sát nghỉ</b> cân bằng với lực kéo. Khi lực kéo vượt quá khoảng ${fm(fmax())} N thì khối gỗ trượt; lúc đó <b>lực ma sát trượt</b> (khoảng ${fm(ftr())} N) cản trở chuyển động. Bề mặt càng <b>nhám</b>, vật ép lên mặt bàn càng <b>mạnh</b> thì ma sát càng lớn. Ma sát có lợi (giúp đi lại, phanh xe, cầm nắm) và có hại (làm mòn, làm nóng các chi tiết máy).`,
      [[S.w ? '－ Bỏ quả nặng ra' : '＋ Đặt thêm quả nặng', () => { S.w = 1 - S.w; }]], sld(hS('Lực kéo', 0, 5, 0.1, S.F, x => { S.F = x; }, x => fm(x) + ' N'))); }
    vw(ctx);
    ui.title(P, 'Lực ma sát', GR + 'Lực ma sát');
    ui.p(P, 'Lực ma sát là lực tiếp xúc. <b>Ma sát nghỉ</b> giữ cho vật đứng yên khi bị kéo hoặc đẩy; <b>ma sát trượt</b> xuất hiện khi vật trượt trên bề mặt vật khác. Khi tham gia giao thông: lốp xe mòn, đường trơn làm giảm ma sát nên dễ trượt ngã.');
    ui.note(P, 'Kéo thanh trượt lực kéo về 0 để đặt khối gỗ lại vị trí ban đầu.');
    Lab.details(P, ANS, 'Mặt gỗ nhẵn: bắt đầu trượt khi lực kéo lớn hơn khoảng 1,6 N (có quả nặng: 2,4 N).<br>Mặt giấy nhám: lớn hơn khoảng 3,2 N (có quả nặng: 4,8 N).');
    paint();
    return { hudOnly: true, update(dt) { dt = Math.min(dt || 0.016, 0.05); tmat.color.set(SF[S.s][3]); wt.visible = !!S.w; if (S.F === 0) { A.x = -4.5; A.v = 0; A.mv = 0; } if (!A.mv && S.F > fmax()) A.mv = 1;
      if (A.mv) { A.v += (S.F - ftr()) * 2.2 * dt; if (A.v <= 0) { A.v = 0; A.mv = 0; } A.x += A.v * dt; if (A.x > 6.5) { A.x = 6.5; A.v = 0; } } blk.position.set(A.x, YG, 0);
      const f = A.mv ? ftr() : Math.min(S.F, fmax()), y = YG + 0.6; aF.put(V(A.x + 1.1, y, 0.8), V(A.x + 1.1 + S.F * 0.55, y, 0.8)); aM.put(V(A.x - 1.1, YG + 0.12, 0.8), V(A.x - 1.1 - f * 0.55, YG + 0.12, 0.8)); lF.on = S.F > 0.15; lM.on = f > 0.15; lF.anchor.set(A.x + 1.4 + S.F * 0.3, y + 0.6, 0.8); lM.anchor.set(A.x - 1.4 - f * 0.3, YG - 0.55, 0.8);
      lb.el.textContent = S.F === 0 ? 'Chưa kéo' : A.x >= 6.5 ? 'Khối gỗ đã trượt tới cuối bàn · giảm lực kéo về 0 để đặt lại' : A.mv ? 'Khối gỗ đang trượt · lực ma sát trượt ≈ ' + fm(ftr()) + ' N' : 'Khối gỗ đứng yên · lực ma sát nghỉ = ' + fm(S.F) + ' N'; } };
  },
});

/* ---------- Lực cản của nước ---------- */
Lab.register({
  id: 'luc-can-cua-nuoc', subject: SUB, group: GR + 'Lực cản của nước', icon: '🌊', title: 'Lực cản của nước', desc: 'Thả cùng lúc một vật thuôn nhọn và một tấm phẳng trong không khí rồi trong nước: vật nào chạm đáy trước, vì sao',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { md: 1, run: 0, show: false }, A = { t: 0, y: [0, 0], tt: [0, 0] }, Y0 = 8.7, Y1 = 4.4, XS = [-3.2, 3.2], SP = [[6.2, 5.6], [2.4, 0.85]], NM = ['Vật thuôn nhọn', 'Tấm phẳng'];
    wall(root); const wat = XS.map(x => { const w = Lab.box(2.9, 5.2, 1.5, tm(0x6fb6ff, 0.35), x, 6.6, 0, 0.05); root.add(w, Lab.box(3.1, 5.6, 1.7, tm(0xbfd8ff, 0.12), x, 6.8, 0, 0.05), Lab.box(3.3, 0.2, 1.9, M(0x8f98a8, 0.6), x, 3.9, 0, 0.05)); return w; });
    const o0 = new T.Group(), cm = M(0xf2a23a, 0.5), cn = new T.Mesh(new T.ConeGeometry(0.42, 0.9, 24), cm); cn.rotation.z = Math.PI; cn.position.y = -0.3; o0.add(cn, ball(0.42, cm, 0, 0.15, 0, 1, 0.7, 1)); const o1 = Lab.box(2.0, 0.22, 1.2, M(0xf2a23a, 0.5), 0, 0, 0, 0.04), ob = [o0, o1]; root.add(o0, o1);
    const ars = XS.map(() => arrow(root, BLU, 0.08)), lT = XS.map((x, i) => ctx.label('', V(x, 9.75, 0), 'yellow')), lb = top(ctx); noSh(root); A.y = [Y0, Y0];
    function paint() { lead(hud, paint, S, [['Trong không khí', () => { S.md = 0; S.run = 0; }, S.md === 0 ? 'on' : ''], ['Trong nước', () => { S.md = 1; S.run = 0; }, S.md === 1 ? 'on' : '']], 'Vật chuyển động trong nước chịu lực cản của nước, ngược chiều chuyển động',
      `Hai vật nặng như nhau, một vật thuôn nhọn và một tấm phẳng nằm ngang, được thả cùng lúc ${S.md ? 'trong hai bình nước' : 'trong không khí'}. <b>Dự đoán: vật nào chạm đáy trước? So với khi rơi trong ${S.md ? 'không khí' : 'nước'} thì nhanh hơn hay chậm hơn?</b>`,
      'Trong nước cả hai vật đều rơi <b>chậm hơn</b> trong không khí vì nước tác dụng <b>lực cản</b> lớn hơn nhiều so với không khí. Tấm phẳng có <b>diện tích mặt cản lớn</b> nên chịu lực cản lớn và rơi chậm nhất; vật <b>thuôn nhọn</b> rẽ nước dễ dàng nên rơi nhanh hơn. Vì vậy cá, tàu thuyền, tàu ngầm có hình thoi, mũi nhọn để giảm lực cản của nước.',
      [[S.run ? '↺ Làm lại' : '▶ Thả hai vật cùng lúc', () => { S.run = 1 - S.run; A.t = 0; A.y = [Y0, Y0]; A.tt = [0, 0]; }, 'pri']]); }
    vw(ctx);
    ui.title(P, 'Lực cản của nước', GR + 'Lực cản của nước');
    ui.p(P, 'Lực cản của nước là lực tiếp xúc, xuất hiện khi vật chuyển động trong nước. Độ lớn của lực cản càng lớn khi <b>diện tích mặt cản</b> càng lớn và khi vật chuyển động càng nhanh.');
    ui.note(P, 'Thời gian rơi trong mô phỏng chỉ để so sánh, không phải số đo thật.');
    Lab.details(P, ANS, 'Trong không khí: hai vật rơi nhanh, gần như cùng lúc.<br>Trong nước: vật thuôn nhọn chạm đáy trước, tấm phẳng rơi chậm hơn nhiều.');
    paint();
    return { hudOnly: true, update(dt) { dt = Math.min(dt || 0.016, 0.05); if (S.run) A.t += dt; wat.forEach(w => { w.visible = !!S.md; });
      ob.forEach((o, i) => { const v = SP[S.md][i], mv = S.run && A.y[i] > Y1; if (mv) { A.y[i] = Math.max(Y1, A.y[i] - v * dt); A.tt[i] = A.t; } o.position.set(XS[i], S.run ? A.y[i] : Y0, 0.2); const L = mv ? (S.md ? (i ? 1.5 : 0.7) : (i ? 0.4 : 0.25)) : 0, x = XS[i] + (i ? 1.25 : 0.75); ars[i].put(V(x, o.position.y, 0.5), V(x, o.position.y + L, 0.5)); lT[i].el.textContent = NM[i] + (S.run ? ': ' + fm(A.tt[i]) + ' s' : ''); });
      lb.el.textContent = !S.run ? 'Hai vật ở cùng độ cao · ' + (S.md ? 'trong nước' : 'trong không khí') : A.y[1] > Y1 ? 'Mũi tên xanh: lực cản tác dụng lên vật' : 'Vật thuôn nhọn chạm đáy sau ' + fm(A.tt[0]) + ' s · tấm phẳng sau ' + fm(A.tt[1]) + ' s'; } };
  },
});
})();
