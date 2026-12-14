/* KHTN 6 – Đa dạng thế giới sống: phân loại, khóa lưỡng phân, vi khuẩn, virus, nguyên sinh vật, nấm, thực vật, động vật */
(function () {
'use strict';
const { V, clamp, lerp } = Lab.u, ui = Lab.ui, lead = Lab.lead, hS = Lab.hSlider;
const { ANS } = Lab.k, { wall } = Lab.kb, { noSh } = Lab.k10, { sld } = Lab.k12p, { SUB, GR, PI2, top, vw, rr, tx, el, ln, cvs } = Lab.k6;
const rnd = i => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

/* ---------- khung chung: xếp một sinh vật vào đúng nhóm ---------- */
const cls = cfg => function (ctx) {
  const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { k: 0, show: false, d: 1 }, W = 1600, IT = cfg.items, GP = cfg.groups, n = GP.length, bw = (W - 40) / n;
  wall(root); const bd = cvs(root, 16, 5.6, W); noSh(root); const lb = top(ctx);
  const draw = () => { const x = bd.x, q = IT[S.k]; bd.clear(); tx(x, q[0], 800, 120, 170); tx(x, q[1], 800, 262, 42, '#ffffff', 'center', 700);
    (cfg.heads || []).forEach(hd => { const a = 20 + hd[1] * bw + 6, w = (hd[2] - hd[1] + 1) * bw - 12; rr(x, a, 318, w, 44, 12); x.fillStyle = '#2a3866'; x.fill(); tx(x, hd[0], a + w / 2, 341, 26, '#b8c0d8'); });
    GP.forEach((g, i) => { const a = 20 + i * bw + 6, hit = S.show && i === q[2]; rr(x, a, 372, bw - 12, 150, 18); x.fillStyle = hit ? '#ffd84a' : '#1c2748'; x.fill(); x.strokeStyle = hit ? '#ffd84a' : '#5a6aa0'; x.lineWidth = 4; x.stroke();
      tx(x, g[0], a + (bw - 12) / 2, g[1] && n <= 5 ? 422 : 447, n > 5 ? 23 : 34, hit ? '#1a1d26' : '#ffffff', 'center', 700); if (g[1] && n <= 5) tx(x, g[1], a + (bw - 12) / 2, 478, n > 4 ? 21 : 23, hit ? '#3a2f12' : '#b8c0d8'); });
    if (S.show) { const cx = 20 + q[2] * bw + bw / 2; ln(x, [[800, 292], [cx, 366]], '#ffd84a', 6); } bd.done(); S.d = 0; };
  function paint() { S.d = 1; const q = IT[S.k];
    lead(hud, paint, S, [], cfg.tt, cfg.q(q), cfg.concl(q, GP[q[2]], q[2]),
      [['◀ Sinh vật trước', () => { S.k = (S.k + IT.length - 1) % IT.length; S.show = false; }], ['Sinh vật tiếp theo ▶', () => { S.k = (S.k + 1) % IT.length; S.show = false; }, 'pri']]); }
  vw(ctx); cfg.panel(P);
  Lab.details(P, ANS, IT.map(q => q[1] + ' → ' + GP[q[2]][0]).join('<br>'));
  paint();
  return { hudOnly: true, update() { if (S.d) draw(); lb.el.textContent = S.show ? IT[S.k][1] + ' → ' + cfg.pre + GP[IT[S.k][2]][0].toLowerCase() : 'Sinh vật ' + (S.k + 1) + ' / ' + IT.length + ' · thuộc nhóm nào?'; } };
};

Lab.register({ id: 'he-thong-phan-loai', subject: SUB, group: GR + 'Hệ thống phân loại sinh vật', icon: '🗂️', title: 'Năm giới sinh vật', desc: 'Lần lượt xếp vi khuẩn, trùng giày, nấm rơm, cây lúa, con mèo… vào đúng một trong năm giới sinh vật',
  build: cls({ pre: 'giới ', tt: 'Sinh vật được chia thành năm giới: Khởi sinh, Nguyên sinh, Nấm, Thực vật, Động vật',
    groups: [['Khởi sinh', 'đơn bào, nhân sơ'], ['Nguyên sinh', 'phần lớn đơn bào, nhân thực'], ['Nấm', 'nhân thực, dị dưỡng'], ['Thực vật', 'đa bào, tự dưỡng'], ['Động vật', 'đa bào, dị dưỡng, di chuyển']],
    items: [['🦠', 'Vi khuẩn E. coli', 0, 'cơ thể chỉ là một tế bào nhân sơ (chưa có màng nhân)'], ['🍄', 'Nấm rơm', 2, 'tế bào nhân thực, không có diệp lục, sống dị dưỡng nhờ chất hữu cơ có sẵn'], ['🌾', 'Cây lúa', 3, 'cơ thể đa bào, có diệp lục, tự tổng hợp chất hữu cơ nhờ quang hợp'], ['🔬', 'Trùng giày', 1, 'cơ thể đơn bào nhưng tế bào đã có nhân hoàn chỉnh (nhân thực)'], ['🐈', 'Con mèo', 4, 'cơ thể đa bào, sống dị dưỡng, có khả năng di chuyển'], ['🫧', 'Nấm men', 2, 'là nấm đơn bào, sống dị dưỡng, dùng để làm bánh mì, rượu, bia'], ['🌲', 'Cây thông', 3, 'cơ thể đa bào, có diệp lục, sống tự dưỡng'], ['🐟', 'Cá chép', 4, 'cơ thể đa bào, sống dị dưỡng, bơi lội được']],
    q: q => `Quan sát sinh vật: <b>${q[1]}</b>. <b>Dự đoán: sinh vật này thuộc giới nào trong năm giới? Dựa vào đặc điểm nào để xếp?</b>`,
    concl: (q, g) => `${q[1]} thuộc <b>giới ${g[0]}</b> vì ${q[3]}. Trong mỗi giới, sinh vật lại được xếp vào các bậc phân loại từ nhỏ đến lớn: <b>loài → chi → họ → bộ → lớp → ngành → giới</b>. Mỗi loài có một tên khoa học gồm tên chi và tên loài.`,
    panel: P => { ui.title(P, 'Hệ thống phân loại sinh vật', GR + 'Hệ thống phân loại sinh vật'); ui.p(P, 'Phân loại sinh vật là xếp các sinh vật có đặc điểm chung vào từng nhóm theo một trật tự nhất định; nhờ đó gọi đúng tên và thấy được sự đa dạng của sinh giới.'); ui.note(P, 'Trùng giày và nấm men phải soi kính hiển vi mới thấy nên được vẽ bằng biểu tượng.'); } }) });

Lab.register({ id: 'cac-nhom-thuc-vat', subject: SUB, group: GR + 'Thực vật', icon: '🌿', title: 'Các nhóm thực vật', desc: 'Xếp rêu, dương xỉ, thông, cam, lúa… vào bốn nhóm: Rêu, Dương xỉ, Hạt trần, Hạt kín dựa vào mạch dẫn, hạt, hoa và quả',
  build: cls({ pre: 'nhóm ', tt: 'Có mạch dẫn không? → Có hạt không? → Có hoa và quả không?',
    groups: [['Rêu', 'chưa có mạch dẫn'], ['Dương xỉ', 'có mạch dẫn, chưa có hạt'], ['Hạt trần', 'có hạt, chưa có hoa và quả'], ['Hạt kín', 'có hoa, quả; hạt nằm trong quả']],
    items: [['🌱', 'Rêu tường', 0, 'cơ thể nhỏ, chỉ có rễ giả, thân và lá chưa có mạch dẫn, sinh sản bằng bào tử, sống ở nơi ẩm ướt'], ['🌿', 'Dương xỉ', 1, 'có rễ, thân, lá thật và mạch dẫn; sinh sản bằng bào tử nằm ở mặt dưới lá'], ['🌲', 'Cây thông', 2, 'có mạch dẫn, sinh sản bằng hạt; hạt nằm lộ trên các lá noãn hở của nón thông, chưa có hoa và quả'], ['🍊', 'Cây cam', 3, 'có hoa và quả; hạt được bảo vệ bên trong quả'], ['🌾', 'Cây lúa', 3, 'có hoa và quả (hạt thóc); hạt nằm trong quả'], ['🌴', 'Cây vạn tuế', 2, 'sinh sản bằng hạt nằm lộ trên lá noãn, chưa có hoa và quả']],
    q: q => `Quan sát: <b>${q[1]}</b>. <b>Dự đoán: cây này có mạch dẫn không? Sinh sản bằng bào tử hay bằng hạt? Có hoa và quả không? Vậy nó thuộc nhóm nào?</b>`,
    concl: (q, g) => `${q[1]} thuộc nhóm <b>${g[0]}</b>: ${q[3]}. Thực vật <b>không có mạch dẫn</b>: Rêu. Thực vật <b>có mạch dẫn</b>: Dương xỉ (không hạt), Hạt trần (hạt trần), Hạt kín (hạt kín, có hoa và quả). Thực vật cung cấp oxygen, thức ăn, nơi ở cho sinh vật khác, giữ đất, giữ nước và điều hòa khí hậu.`,
    panel: P => { ui.title(P, 'Thực vật', GR + 'Thực vật'); ui.p(P, 'Thực vật đa dạng về số loài, kích thước và môi trường sống. Dựa vào <b>mạch dẫn</b>, <b>hạt</b>, <b>hoa và quả</b>, chia thành bốn nhóm: Rêu, Dương xỉ, Hạt trần, Hạt kín.'); } }) });

Lab.register({ id: 'cac-nhom-dong-vat', subject: SUB, group: GR + 'Động vật', icon: '🐾', title: 'Các nhóm động vật', desc: 'Xếp giun đất, ốc sên, bướm, cá chép, ếch, rắn, chim, thỏ, cá heo… vào nhóm không xương sống hoặc có xương sống',
  build: cls({ pre: 'nhóm ', tt: 'Động vật không xương sống · Động vật có xương sống', heads: [['Không xương sống', 0, 3], ['Có xương sống', 4, 8]],
    groups: [['Ruột khoang'], ['Giun'], ['Thân mềm'], ['Chân khớp'], ['Cá'], ['Lưỡng cư'], ['Bò sát'], ['Chim'], ['Thú']],
    items: [['🪱', 'Giun đất', 1, 'cơ thể dài, đối xứng hai bên, phân biệt đầu – thân'], ['🐌', 'Ốc sên', 2, 'cơ thể mềm, không phân đốt, có vỏ đá vôi bảo vệ'], ['🦋', 'Bướm', 3, 'có bộ xương ngoài bằng chất kitin, chân phân đốt và có khớp động'], ['🪼', 'Sứa', 0, 'cơ thể đối xứng tỏa tròn, sống ở nước'], ['🐟', 'Cá chép', 4, 'sống ở nước, di chuyển bằng vây, hô hấp bằng mang'], ['🐸', 'Ếch', 5, 'da trần, luôn ẩm ướt, sống cả ở nước và ở cạn'], ['🐍', 'Rắn', 6, 'da khô, phủ vảy sừng, thích nghi với đời sống ở cạn'], ['🦜', 'Chim', 7, 'có lông vũ bao phủ, chi trước biến đổi thành cánh'], ['🐇', 'Thỏ', 8, 'có lông mao, đẻ con và nuôi con bằng sữa mẹ'], ['🦀', 'Cua', 3, 'có bộ xương ngoài bằng chất kitin, chân phân đốt và có khớp động'], ['🐬', 'Cá heo', 8, 'sống ở nước nhưng thở bằng phổi, đẻ con và nuôi con bằng sữa mẹ'], ['🐙', 'Bạch tuộc', 2, 'cơ thể mềm, không phân đốt, không có xương sống']],
    q: q => `Quan sát: <b>${q[1]}</b>. <b>Dự đoán: con vật này có xương sống không? Nó thuộc nhóm nào? Đặc điểm nào giúp em nhận ra?</b>`,
    concl: (q, g, i) => `${q[1]} là động vật <b>${i < 4 ? 'không xương sống' : 'có xương sống'}</b>, thuộc nhóm <b>${g[0]}</b>: ${q[3]}. Động vật không xương sống: Ruột khoang, Giun, Thân mềm, Chân khớp. Động vật có xương sống: Cá, Lưỡng cư, Bò sát, Chim, Thú.`,
    panel: P => { ui.title(P, 'Động vật', GR + 'Động vật'); ui.p(P, 'Động vật được chia thành hai nhóm lớn dựa vào <b>xương cột sống</b>. Động vật cung cấp thức ăn, nguyên liệu, giúp thụ phấn…; một số gây hại như truyền bệnh, phá hoại mùa màng.'); } }) });

/* ---------- Khóa lưỡng phân ---------- */
Lab.register({
  id: 'khoa-luong-phan', subject: SUB, group: GR + 'Khóa lưỡng phân', icon: '🔑', title: 'Khóa lưỡng phân', desc: 'Nghĩ tới một con vật rồi trả lời lần lượt các câu hỏi Có/Không: mỗi bước tách thành hai nhóm cho đến khi gọi được tên',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { path: [0], show: false, d: 1 }, W = 1600;
    const ND = [['Có cánh?', 800, 60, 1, 2], ['Có lông vũ?', 400, 215, 4, 5], ['Có vây, sống dưới nước?', 1160, 215, 6, 3], ['Có lông mao?', 1360, 365, 7, 8], ['Chim bồ câu', 210, 420, -1, -1, '🕊️'], ['Bướm', 590, 420, -1, -1, '🦋'], ['Cá chép', 950, 420, -1, -1, '🐟'], ['Thỏ', 1215, 500, -1, -1, '🐇'], ['Ếch', 1505, 500, -1, -1, '🐸']];
    wall(root); const bd = cvs(root, 16, 5.6, W); noSh(root); const lb = top(ctx), cur = () => S.path[S.path.length - 1], leaf = i => ND[i][3] < 0;
    const draw = () => { const x = bd.x; bd.clear();
      ND.forEach((nd, i) => { if (leaf(i)) return; [[nd[3], 'Có'], [nd[4], 'Không']].forEach(e => { const c = ND[e[0]], on = S.path.includes(i) && S.path.includes(e[0]); ln(x, [[nd[1], nd[2] + 34], [c[1], c[2] - (leaf(e[0]) ? 48 : 34)]], on ? '#ffd84a' : '#5a6aa0', on ? 7 : 4); tx(x, e[1], (nd[1] + c[1]) / 2 + (c[1] < nd[1] ? -44 : 50), (nd[2] + c[2]) / 2 - 8, 24, on ? '#ffd84a' : '#b8c0d8'); }); });
      ND.forEach((nd, i) => { const on = S.path.includes(i), now = cur() === i;
        if (leaf(i)) { if (on || S.show) { tx(x, nd[5], nd[1] - 0, nd[2], 76); tx(x, nd[0], nd[1], nd[2] + 58, 27, on ? '#ffd84a' : '#e8ecf5', 'center', 700); } else { el(x, nd[1], nd[2], 44, 44, '#1c2748', '#5a6aa0', 4); tx(x, '?', nd[1], nd[2] + 2, 44, '#5a6aa0'); } }
        else { x.font = `700 28px "Be Vietnam Pro","Segoe UI",sans-serif`; const w = x.measureText(nd[0]).width + 56; rr(x, nd[1] - w / 2, nd[2] - 34, w, 68, 18); x.fillStyle = now ? '#ffd84a' : on ? '#3a4a7a' : '#1c2748'; x.fill(); x.strokeStyle = on ? '#ffd84a' : '#5a6aa0'; x.lineWidth = 4; x.stroke(); tx(x, nd[0], nd[1], nd[2] + 2, 28, now ? '#1a1d26' : '#ffffff', 'center', 700); } });
      bd.done(); S.d = 0; };
    const step = yes => { const c = cur(); if (!leaf(c)) S.path.push(ND[c][yes ? 3 : 4]); };
    function paint() { S.d = 1;
      lead(hud, paint, S, [], 'Mỗi bước chia thành hai nhóm theo một cặp đặc điểm đối lập',
        'Cả lớp chọn thầm một con vật: chim bồ câu, bướm, cá chép, thỏ hoặc ếch. Trả lời lần lượt các câu hỏi đang tô vàng. <b>Dự đoán: cần trả lời ít nhất mấy câu hỏi để gọi đúng tên con vật em chọn?</b>',
        '<b>Khóa lưỡng phân</b> là cách phân loại dựa trên các <b>cặp đặc điểm đối lập</b> (có / không): mỗi bước tách các sinh vật thành <b>hai nhóm</b>, lặp lại cho đến khi mỗi nhóm chỉ còn một loài. Cách xây dựng: liệt kê đặc điểm của từng sinh vật → chọn đặc điểm tách được thành hai nhóm → tiếp tục với từng nhóm. Ở đây chim bồ câu, bướm, cá chép cần 2 câu hỏi; thỏ và ếch cần 3 câu hỏi.',
        [['✔ Có', () => step(1), 'pri'], ['✕ Không', () => step(0)], ['↺ Từ đầu', () => { S.path = [0]; }]]); }
    vw(ctx);
    ui.title(P, 'Khóa lưỡng phân', GR + 'Khóa lưỡng phân');
    ui.p(P, 'Khóa lưỡng phân dùng để xác định tên hoặc nhóm phân loại của sinh vật dựa vào các đặc điểm dễ quan sát. Khóa có thể trình bày dạng sơ đồ nhánh hoặc dạng bảng.');
    ui.note(P, 'Đây là một khóa ví dụ cho năm con vật; với nhóm sinh vật khác phải chọn các cặp đặc điểm khác.');
    Lab.details(P, ANS, 'Có cánh → có lông vũ: chim bồ câu; không có lông vũ: bướm.<br>Không có cánh → có vây: cá chép; không có vây → có lông mao: thỏ; không có lông mao: ếch.');
    paint();
    return { hudOnly: true, update() { if (S.d) draw(); const c = cur(); lb.el.textContent = leaf(c) ? 'Kết quả: ' + ND[c][0].toLowerCase() + ' · sau ' + (S.path.length - 1) + ' câu hỏi' : 'Câu hỏi ' + S.path.length + ': ' + ND[c][0]; } };
  },
});

/* ---------- Vi khuẩn ---------- */
Lab.register({
  id: 'vi-khuan-nhan-doi', subject: SUB, group: GR + 'Vi khuẩn', icon: '🦠', title: 'Vi khuẩn nhân đôi', desc: 'Từ một vi khuẩn rơi vào thức ăn, cứ 20 phút số lượng lại gấp đôi; cho vào tủ lạnh thì chậm lại thế nào',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { t: 0, cold: 0, sh: 0, show: false, d: 1 }, W = 1400, SH = ['Hình que', 'Hình cầu', 'Hình xoắn'];
    wall(root); const bd = cvs(root, 14, 5.6, W); noSh(root); const lb = top(ctx), N = () => Math.pow(2, Math.floor(S.t / (S.cold ? 120 : 20)));
    const draw = () => { const x = bd.x, n = N(), m = Math.min(n, 700), s = n <= 8 ? 2.2 : n <= 64 ? 1.5 : n <= 512 ? 1 : 0.8; bd.clear(); rr(x, 60, 20, W - 120, 520, 40); x.fillStyle = '#f6ecd2'; x.fill(); x.strokeStyle = '#c9b58a'; x.lineWidth = 8; x.stroke();
      for (let i = 0; i < m; i++) { const sp = Math.min(1, 0.12 + Math.sqrt(m) / 26), px = 700 + (rnd(i) - 0.5) * 1180 * sp, py = 280 + (rnd(i + 999) - 0.5) * 440 * sp, a = rnd(i + 77) * 3.14; x.save(); x.translate(px, py); x.rotate(a);
        if (S.sh === 0) { rr(x, -17 * s, -7 * s, 34 * s, 14 * s, 7 * s); x.fillStyle = '#6aa84f'; x.fill(); x.strokeStyle = '#38761d'; x.lineWidth = 2; x.stroke(); }
        else if (S.sh === 1) el(x, 0, 0, 10 * s, 10 * s, '#e69138', '#b45f06', 2);
        else ln(x, Array.from({ length: 13 }, (_, j) => [(j - 6) * 3.4 * s, 6 * s * Math.sin(j * 1.05)]), '#a64d79', 4.5 * s);
        x.restore(); }
      if (n > 700) { x.fillStyle = 'rgba(106,168,79,0.25)'; rr(x, 64, 24, W - 128, 512, 38); x.fill(); } bd.done(); S.d = 0; };
    function paint() { S.d = 1;
      lead(hud, paint, S, SH.map((q, i) => [q, () => { S.sh = i; }, S.sh === i ? 'on' : '']), 'Vi khuẩn sinh sản bằng cách phân đôi: 1 → 2 → 4 → 8 → …',
        `Một vi khuẩn rơi vào đĩa thức ăn ${S.cold ? 'để trong tủ lạnh' : 'để ở nhiệt độ phòng'}. <b>Dự đoán: sau 1 giờ có bao nhiêu vi khuẩn? Sau 4 giờ? Vì sao thức ăn để ngoài lâu dễ bị ôi thiu?</b>`,
        'Gặp điều kiện thuận lợi (ấm, ẩm, đủ chất dinh dưỡng), khoảng <b>20 phút</b> vi khuẩn phân đôi một lần: sau 1 giờ có 8, sau 2 giờ có 64, sau 4 giờ có <b>4 096</b> vi khuẩn. Vì thế thức ăn để ngoài nhanh ôi thiu. Nhiệt độ thấp làm vi khuẩn sinh sản <b>rất chậm</b> → bảo quản thức ăn trong tủ lạnh, ăn chín uống sôi. Vi khuẩn là sinh vật đơn bào nhân sơ, có hình que, hình cầu, hình xoắn…; nhiều loài có ích (làm sữa chua, phân hủy xác sinh vật), một số gây bệnh (lao, tả, uốn ván).',
        [[S.cold ? '🌡 Để ở nhiệt độ phòng' : '❄ Cho vào tủ lạnh', () => { S.cold = 1 - S.cold; }]], sld(hS('Thời gian', 0, 240, 20, S.t, x => { S.t = x; S.d = 1; }, x => x + ' phút'))); }
    vw(ctx);
    ui.title(P, 'Vi khuẩn', GR + 'Vi khuẩn');
    ui.p(P, 'Vi khuẩn có kích thước hiển vi, sống ở khắp nơi: đất, nước, không khí, trên cơ thể sinh vật. Cấu tạo đơn giản: thành tế bào, màng tế bào, tế bào chất, vùng nhân; một số có roi hoặc lông.');
    ui.note(P, 'Khi quá nhiều vi khuẩn, mô phỏng chỉ vẽ tối đa 700 con và phủ màu nền. Thời gian phân đôi trong tủ lạnh lấy ví dụ là 120 phút.');
    Lab.details(P, ANS, 'Nhiệt độ phòng: 60 phút → 8; 120 phút → 64; 180 phút → 512; 240 phút → 4 096.<br>Trong tủ lạnh: 240 phút → 4.');
    paint();
    return { hudOnly: true, update() { if (S.d) draw(); lb.el.textContent = 'Sau ' + S.t + ' phút: ' + N().toLocaleString('vi-VN') + ' vi khuẩn' + (S.cold ? ' · trong tủ lạnh' : ''); } };
  },
});

/* ---------- Virus ---------- */
Lab.register({
  id: 'virus-nhan-len', subject: SUB, group: GR + 'Virus', icon: '🧫', title: 'Virus nhân lên trong tế bào', desc: 'Theo dõi một virus bám vào tế bào, đưa vật chất di truyền vào trong, tạo ra nhiều virus mới rồi phá vỡ tế bào',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { s: 0, show: false, d: 1 }, W = 1400, ST = ['Virus bám lên bề mặt tế bào', 'Vật chất di truyền của virus đi vào trong tế bào', 'Tế bào bị buộc tạo ra nhiều virus mới', 'Tế bào vỡ, virus mới thoát ra và lây sang tế bào khác'];
    wall(root); const bd = cvs(root, 14, 5.6, W); noSh(root); const lb = top(ctx);
    const vir = (x, cx, cy, r, core = true, shell = true) => { if (shell) { x.beginPath(); for (let i = 0; i < 6; i++) { const a = i / 6 * PI2 + 0.52; i ? x.lineTo(cx + r * Math.cos(a), cy + r * Math.sin(a)) : x.moveTo(cx + r * Math.cos(a), cy + r * Math.sin(a)); } x.closePath(); x.fillStyle = '#7fd0c8'; x.fill(); x.strokeStyle = '#2a8f86'; x.lineWidth = Math.max(2, r * 0.14); x.stroke(); for (let i = 0; i < 6; i++) { const a = i / 6 * PI2 + 0.52; ln(x, [[cx + r * Math.cos(a), cy + r * Math.sin(a)], [cx + r * 1.35 * Math.cos(a), cy + r * 1.35 * Math.sin(a)]], '#2a8f86', Math.max(2, r * 0.1)); } }
      if (core) ln(x, Array.from({ length: 13 }, (_, j) => [cx + (j - 6) * r * 0.09, cy + r * 0.3 * Math.sin(j * 1.3)]), '#d1343f', Math.max(2.5, r * 0.16)); };
    const draw = () => { const x = bd.x, s = S.s; bd.clear(); x.setLineDash(s === 3 ? [26, 22] : []); el(x, 560, 280, 250, 235, s === 3 ? '#e9d5d8' : '#f8d3d9', '#c2566e', 12); x.setLineDash([]); el(x, 500, 290, 70, 64, '#9a5fb8', '#6d3a8a', 6);
      if (s === 0) vir(x, 858, 250, 44); else if (s === 1) { vir(x, 858, 250, 44, false); vir(x, 720, 270, 44, true, false); ln(x, [[815, 255], [770, 265]], '#d1343f', 5); }
      else if (s === 2) { vir(x, 858, 250, 44, false); [[400, 150], [640, 150], [700, 300], [640, 420], [420, 420], [330, 290], [540, 170], [540, 430]].forEach(q => vir(x, q[0], q[1], 30)); }
      else [[300, 90], [760, 70], [930, 240], [900, 430], [640, 500], [260, 470], [140, 280], [520, 30], [1010, 110], [1080, 330]].forEach(q => vir(x, q[0], q[1], 30));
      if (s === 3) { el(x, 1200, 300, 110, 105, '#f8d3d9', '#c2566e', 9); el(x, 1185, 305, 34, 32, '#9a5fb8', '#6d3a8a', 4); }
      bd.done(); S.d = 0; };
    function paint() { S.d = 1;
      lead(hud, paint, S, [], 'Virus chưa có cấu tạo tế bào, chỉ nhân lên được bên trong tế bào sống',
        'Virus rất nhỏ, chỉ gồm lớp <b>vỏ protein</b> (màu xanh) bọc lấy <b>vật chất di truyền</b> (sợi màu đỏ). Một virus đang ở cạnh một tế bào. <b>Dự đoán: virus có tự sinh sản được không? Ở mỗi bước chuyện gì xảy ra với tế bào?</b>',
        `<b>Bước ${S.s + 1}: ${ST[S.s]}.</b> Virus <b>không có cấu tạo tế bào</b> nên không tự nhân lên được; nó phải <b>kí sinh bắt buộc</b> trong tế bào sống, dùng chính tế bào đó để tạo ra virus mới rồi phá hủy tế bào → gây bệnh (cúm, sởi, dại, thủy đậu, COVID-19…). Phòng bệnh: tiêm <b>vaccine</b>, giữ vệ sinh, đeo khẩu trang, ăn uống đủ chất.`,
        [['◀ Bước trước', () => { S.s = (S.s + 3) % 4; }], ['Bước tiếp theo ▶', () => { S.s = (S.s + 1) % 4; }, 'pri']]); }
    vw(ctx);
    ui.title(P, 'Virus', GR + 'Virus');
    ui.p(P, 'Virus có kích thước siêu hiển vi (chỉ thấy bằng kính hiển vi điện tử), hình dạng: xoắn, khối, hỗn hợp. Cấu tạo: lõi là vật chất di truyền, vỏ protein; một số có thêm vỏ ngoài.');
    ui.note(P, 'Virus thật nhỏ hơn tế bào hàng trăm đến hàng nghìn lần; trong hình virus được vẽ to để nhìn rõ.');
    Lab.details(P, ANS, ST.map((s, i) => 'Bước ' + (i + 1) + ': ' + s).join('<br>'));
    paint();
    return { hudOnly: true, update() { if (S.d) draw(); lb.el.textContent = 'Bước ' + (S.s + 1) + ' / 4' + (S.show ? ' · ' + ST[S.s] : ''); } };
  },
});

/* ---------- Nguyên sinh vật ---------- */
Lab.register({
  id: 'nguyen-sinh-vat', subject: SUB, group: GR + 'Nguyên sinh vật', icon: '💧', title: 'Nguyên sinh vật di chuyển', desc: 'Soi giọt nước ao: trùng roi xanh, trùng giày, trùng biến hình di chuyển và lấy thức ăn bằng cách nào',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { k: 0, show: false }, A = { t: 0, x: 300, y: 280, fx: 900, fy: 200, eat: 0 }, W = 1400, H = 560;
    const KD = [['Trùng roi xanh', 'roi bơi', 'Trùng roi xanh di chuyển bằng <b>roi bơi</b> xoáy vào nước. Trong cơ thể có các hạt <b>lục lạp</b> nên quang hợp được khi có ánh sáng (tự dưỡng), khi thiếu sáng thì lấy chất hữu cơ có sẵn (dị dưỡng).'], ['Trùng giày', 'lông bơi', 'Trùng giày di chuyển nhờ các <b>lông bơi</b> phủ khắp cơ thể rung động nhịp nhàng. Lông bơi còn lùa thức ăn (vi khuẩn, vụn hữu cơ) vào <b>rãnh miệng</b>.'], ['Trùng biến hình', 'chân giả', 'Trùng biến hình không có hình dạng cố định, di chuyển bằng cách dồn chất tế bào tạo thành <b>chân giả</b>. Chân giả cũng dùng để bao lấy và <b>nuốt mồi</b>.']];
    wall(root); const bd = cvs(root, 14, 5.6, W); noSh(root); const lb = top(ctx);
    const draw = () => { const x = bd.x, t = A.t; bd.clear(); rr(x, 20, 10, W - 40, H - 20, 60); x.fillStyle = '#12304a'; x.fill();
      for (let i = 0; i < 14; i++) el(x, (rnd(i) * W + t * 6 * (1 + rnd(i + 5))) % W, 40 + rnd(i + 40) * 480, 5, 5, '#3f7f9a');
      if (S.k === 0) { const px = (t * 130) % (W + 400) - 200, py = 280 + 40 * Math.sin(t * 2); x.save(); x.translate(px, py); x.rotate(0.12 * Math.cos(t * 2)); el(x, 0, 0, 130, 46, '#8fd66a', '#3f8f2f', 6); [[-60, -8], [-20, 14], [20, -12], [60, 6], [-90, 4], [0, -2]].forEach(q => el(x, q[0], q[1], 16, 9, '#2f8f2a')); el(x, 30, 16, 18, 14, '#c9b3e6'); el(x, 104, -8, 9, 9, '#e0403a');
        ln(x, Array.from({ length: 25 }, (_, j) => [128 + j * 7, 22 * Math.sin(j * 0.55 - t * 12) * (j / 24)]), '#d7f3c5', 5); x.restore(); }
      else if (S.k === 1) { const px = (t * 90) % (W + 500) - 250, py = 280 + 60 * Math.sin(t * 0.9); x.save(); x.translate(px, py); x.rotate(0.25 * Math.sin(t * 0.9)); for (let i = 0; i < 46; i++) { const a = i / 46 * PI2, w = 0.35 * Math.sin(t * 14 + i * 0.9); ln(x, [[210 * Math.cos(a), 78 * Math.sin(a)], [236 * Math.cos(a + 0.03 + w * 0.06), 100 * Math.sin(a + 0.03 + w * 0.2)]], '#bfe6f5', 3); }
        el(x, 0, 0, 210, 78, '#cfe8f3', '#5b9fc2', 7); el(x, -20, 0, 44, 26, '#8a4fa0'); el(x, 34, -16, 13, 10, '#6d3a8a'); el(x, -140, 6, 24, 24, '#ffffff', '#5b9fc2', 3); el(x, 140, -4, 24, 24, '#ffffff', '#5b9fc2', 3); ln(x, [[60, 76], [42, 36], [64, 16]], '#5b9fc2', 6); [[90, 30], [-80, -34], [100, -30]].forEach(q => el(x, q[0], q[1], 13, 13, '#e9c46a')); x.restore(); }
      else { const dx = A.fx - A.x, dy = A.fy - A.y, ang = Math.atan2(dy, dx); x.beginPath(); for (let i = 0; i <= 90; i++) { const a = i / 90 * PI2, d = Math.cos(a - ang), r = 105 * (1 + 0.16 * Math.sin(3 * a + t * 1.3) + 0.1 * Math.sin(5 * a - t * 1.7) + 0.45 * Math.pow(Math.max(0, d), 6)); i ? x.lineTo(A.x + r * Math.cos(a), A.y + r * Math.sin(a) * 0.85) : x.moveTo(A.x + r * Math.cos(a), A.y + r * Math.sin(a) * 0.85); } x.closePath(); x.fillStyle = '#d9d2ee'; x.fill(); x.strokeStyle = '#8a7fc0'; x.lineWidth = 7; x.stroke(); el(x, A.x - 20, A.y + 6, 30, 26, '#8a4fa0'); el(x, A.x + 34, A.y - 26, 16, 16, '#ffffff', '#8a7fc0', 3); if (A.eat > 0) el(x, A.x + 30, A.y + 30, 15, 15, '#e9c46a'); el(x, A.fx, A.fy, 13, 13, '#e9c46a', '#b98a2a', 3); }
      bd.done(); };
    function paint() { const q = KD[S.k];
      lead(hud, paint, S, KD.map((x, i) => [x[0], () => { S.k = i; S.show = false; }, S.k === i ? 'on' : '']), 'Nguyên sinh vật: phần lớn đơn bào, nhân thực, sống ở môi trường nước',
        `Soi một giọt nước ao dưới kính hiển vi thấy ${q[0].toLowerCase()} đang chuyển động. <b>Dự đoán: nó di chuyển bằng bộ phận nào? Nó lấy thức ăn bằng cách nào?</b>`,
        q[2] + ' Nguyên sinh vật là thức ăn của nhiều động vật ở nước; tảo cung cấp oxygen. Một số gây bệnh cho người: trùng sốt rét (do muỗi Anopheles truyền), trùng kiết lị (lây qua ăn uống) → diệt muỗi, ngủ màn, ăn chín uống sôi.', []); }
    vw(ctx);
    ui.title(P, 'Nguyên sinh vật', GR + 'Nguyên sinh vật');
    ui.p(P, 'Nguyên sinh vật đa dạng về hình dạng (hình thoi, hình đế giày, không cố định…) và cách sống: tự dưỡng như tảo, dị dưỡng như trùng giày, trùng biến hình, hoặc kí sinh như trùng sốt rét.');
    ui.note(P, 'Tốc độ và kích thước đã phóng đại; ngoài thực tế chúng chỉ dài khoảng 0,05–0,5 mm.');
    Lab.details(P, ANS, KD.map(q => q[0] + ': di chuyển bằng ' + q[1]).join('<br>'));
    paint();
    return { hudOnly: true, update(dt) { dt = Math.min(dt || 0.016, 0.05); A.t += dt; if (S.k === 2) { const dx = A.fx - A.x, dy = A.fy - A.y, d = Math.hypot(dx, dy); if (d < 60) { A.eat = 3; A.fx = 200 + rnd(A.t) * 1000; A.fy = 130 + rnd(A.t + 3) * 300; } else { A.x += dx / d * 45 * dt; A.y += dy / d * 45 * dt; } A.eat = Math.max(0, A.eat - dt); } draw();
      lb.el.textContent = S.show ? KD[S.k][0] + ' di chuyển bằng ' + KD[S.k][1] : KD[S.k][0] + ' · di chuyển bằng gì?'; } };
  },
});

/* ---------- Nấm ---------- */
Lab.register({
  id: 'nam-moc-banh-mi', subject: SUB, group: GR + 'Nấm', icon: '🍞', title: 'Nấm mốc trên bánh mì', desc: 'Để một lát bánh mì ở nơi ẩm, ấm và một lát ở nơi khô, lạnh: theo dõi nấm mốc lan ra từng ngày và soi kính lúp',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { d: 0, wet: 1, show: false, dirty: 1 }, W = 1400;
    wall(root); const bd = cvs(root, 14, 5.6, W); noSh(root); const lb = top(ctx), grow = () => S.d * (S.wet ? 1 : 0.1);
    const draw = () => { const x = bd.x, g = grow(); bd.clear(); rr(x, 110, 60, 560, 440, 70); x.fillStyle = '#f3deb0'; x.fill(); x.strokeStyle = '#b9834a'; x.lineWidth = 22; x.stroke(); for (let i = 0; i < 30; i++) el(x, 160 + rnd(i) * 460, 110 + rnd(i + 50) * 340, 7, 5, '#e3c88e');
      for (let i = 0; i < 16; i++) { const st = 0.6 + rnd(i + 9) * 2.4, r = Math.max(0, g - st) * (12 + rnd(i + 3) * 9); if (r <= 0) continue; const cx = 190 + rnd(i + 20) * 400, cy = 130 + rnd(i + 30) * 300; el(x, cx, cy, r * 1.25, r * 1.15, 'rgba(240,240,240,0.9)'); if (r > 14) el(x, cx, cy, r * 0.85, r * 0.8, '#7f9a84'); if (r > 34) el(x, cx, cy, r * 0.5, r * 0.46, '#33443a'); }
      el(x, 1040, 280, 245, 245, '#101a33', '#8f98a8', 12); tx(x, 'Soi kính lúp', 1040, 60, 26, '#b8c0d8'); const n = Math.round(clamp(g - 1, 0, 6) * 2.5);
      if (g > 0.6) ln(x, Array.from({ length: 40 }, (_, j) => [830 + j * 11, 440 + 12 * Math.sin(j * 0.6)]), '#e8ecf5', 4); if (g > 1) ln(x, Array.from({ length: 30 }, (_, j) => [860 + j * 12, 462 + 9 * Math.sin(j * 0.8 + 2)]), '#cfd6e6', 3);
      for (let i = 0; i < n; i++) { const px = 880 + i * (320 / Math.max(1, n - 1 || 1)) * (n > 1 ? 1 : 0) + (n === 1 ? 160 : 0), hh = 150 + rnd(i + 60) * 110; ln(x, [[px, 440], [px + 8 * Math.sin(i), 440 - hh]], '#e8ecf5', 4); el(x, px + 8 * Math.sin(i), 440 - hh, 20, 20, '#33443a', '#e8ecf5', 3); }
      if (g <= 0.6) tx(x, 'chưa thấy sợi nấm', 1040, 290, 28, '#8f98a8'); bd.done(); S.dirty = 0; };
    function paint() { S.dirty = 1;
      lead(hud, paint, S, [], 'Nấm mốc mọc nhanh ở nơi ẩm, ấm, có chất hữu cơ · sinh sản bằng bào tử',
        `Một lát bánh mì được để ${S.wet ? 'trong túi kín, vẩy chút nước, ở nơi ấm' : 'ở nơi khô ráo, trong ngăn mát tủ lạnh'}. <b>Dự đoán: sau mấy ngày thì xuất hiện mốc? Các đốm mốc từ đâu ra? Điều kiện nào làm mốc mọc nhanh hơn?</b>`,
        'Bào tử nấm mốc rất nhẹ, bay lơ lửng trong không khí rồi rơi lên bánh mì. Gặp <b>độ ẩm cao, nhiệt độ ấm</b> và có <b>chất hữu cơ</b>, bào tử nảy thành <b>sợi nấm</b> màu trắng lan ra; sau vài ngày mọc lên các cuống mang <b>túi bào tử</b> màu đen. Nấm không có diệp lục, sống <b>dị dưỡng</b>. Ở nơi khô, lạnh mốc mọc rất chậm → bảo quản thực phẩm nơi khô ráo hoặc trong tủ lạnh. Nấm có ích (làm thức ăn, làm thuốc, phân hủy xác sinh vật) và có hại (nấm độc, gây bệnh hắc lào, làm hỏng thực phẩm).',
        [[S.wet ? '❄ Đổi sang nơi khô, lạnh' : '💧 Đổi sang nơi ẩm, ấm', () => { S.wet = 1 - S.wet; }]], sld(hS('Thời gian', 0, 7, 1, S.d, x => { S.d = x; S.dirty = 1; }, x => 'ngày ' + x))); }
    vw(ctx);
    ui.title(P, 'Nấm', GR + 'Nấm');
    ui.p(P, 'Nấm là sinh vật nhân thực, đơn bào (nấm men) hoặc đa bào (nấm mốc, nấm rơm, nấm hương). Nấm đa bào gồm sợi nấm và cơ quan sinh sản mang bào tử; nấm đảm có bào tử nằm trên đảm ở mặt dưới mũ nấm, nấm túi có bào tử nằm trong túi.');
    ui.note(P, 'Không ngửi hay chạm tay trần vào bánh mì mốc khi làm thí nghiệm thật.');
    Lab.details(P, ANS, 'Ẩm, ấm: ngày 1–2 xuất hiện sợi trắng, ngày 3–4 có đốm xanh xám, ngày 5–7 mốc đen phủ gần kín.<br>Khô, lạnh: sau 7 ngày gần như chưa thấy mốc.');
    paint();
    return { hudOnly: true, update() { if (S.dirty) draw(); const g = grow(); lb.el.textContent = 'Ngày ' + S.d + (S.wet ? ' · nơi ẩm, ấm' : ' · nơi khô, lạnh') + ': ' + (g < 0.7 ? 'chưa thấy mốc' : g < 2.5 ? 'xuất hiện sợi nấm trắng' : g < 4.5 ? 'đốm mốc xanh xám lan rộng' : 'mốc đen phủ gần kín'); } };
  },
});
})();
