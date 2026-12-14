/* KHTN 9 – bổ sung (3): các yêu cầu thực hành (lắp mạch đo cường độ dòng điện, đo tiêu cự, hứng ảnh trên màn)
   và bản riêng cho lớp 9 thay hai mô phỏng dùng lại (kim loại với nước, công thức cấu tạo) */
(function () {
'use strict';
const T = THREE, { V, clamp, smooth, lerp } = Lab.u, ui = Lab.ui, lead = Lab.lead, hS = Lab.hSlider, M = Lab.mat.matte, h = Lab.h;
const { tm, stick, tabs, ball, basic, fm, ANS, stream, poly } = Lab.k, { pot, bubbles, mixc } = Lab.k9, { wall, txt } = Lab.kb;
const BK = [[0, 0], [1.2, 0], [1.3, 0.1], [1.3, 2.6], [1.38, 2.7]];
const front = id => { const a = Lab.sims, i = a.findIndex(s => s.id === id); if (i < 0) return; const s = a.splice(i, 1)[0], j = a.findIndex(x => x.group === s.group); a.splice(j < 0 ? a.length : j, 0, s); };
const drop = id => { const i = Lab.sims.findIndex(s => s.id === id); if (i >= 0) Lab.sims.splice(i, 1); };

/* ---------- Lắp mạch và đo cường độ dòng điện ---------- */
Lab.register({
  id: 'do-cuong-do-dong-dien', subject: 'khtn', group: 'KHTN 9 · Đoạn mạch nối tiếp, song song', icon: '🔌', title: 'Lắp mạch, đo dòng điện', desc: 'Lắp từng bước mạch nối tiếp và mạch song song, mắc ampe kế ở các vị trí rồi đọc số chỉ',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, st: 0, show: false }, A = { key: '', fl: [] }, G = new T.Group(); wall(root); root.add(G); const lb = ctx.label('', V(0, 9.0, 0), 'red'); lb.pri = 4;
    const wm = basic(0xb8c0d8), U = 6, R1 = 10, R2 = 20, IS = U / (R1 + R2), I1 = U / R1, I2 = U / R2;
    const wire = pts => { for (let i = 0; i < pts.length - 1; i++) stick(G, V(pts[i][0], pts[i][1], 0), V(pts[i + 1][0], pts[i + 1][1], 0), 0.04, wm); };
    const res = (x, y, t) => { G.add(Lab.box(1.5, 0.55, 0.4, M(0xe0902a, 0.6), x, y, 0.05, 0.08)); txt(G, t, x, y + 0.62, 0.36, '#ffd84a'); };
    const amp = (x, y, name, val) => { const d = Lab.cyl(0.52, 0.2, M(0xf2f4fa, 0.5), x, y, 0.1, 28); d.rotation.x = Math.PI / 2; G.add(d); txt(G, 'A', x, y, 0.42, '#10182f', 0.3); txt(G, name + (val == null ? '' : ' = ' + fm(val, 1) + ' A'), x, y - 0.85, 0.38, val == null ? '#cfd6ea' : '#6dff9a'); };
    const src = (x, y, on) => { G.add(Lab.box(0.12, 1.0, 0.3, M(0xe0463a, 0.5), x - 0.2, y, 0.05, 0.02), Lab.box(0.12, 0.6, 0.3, M(0x3f8fe0, 0.5), x + 0.2, y, 0.05, 0.02)); txt(G, '6 V', x, y - 0.9, 0.38, '#ffd84a'); txt(G, '+', x - 0.55, y + 0.45, 0.4); stick(G, V(x + 3.4, y, 0.05), V(x + 4.6, y + (on ? 0 : 0.6), 0.05), 0.06, basic(0xffd84a)); txt(G, 'K', x + 4, y - 0.6, 0.36); };
    const TT = [['Bước 1: mắc nguồn, công tắc K (để hở) và hai điện trở', 'Bước 2: mắc ampe kế A₁ nối tiếp, ngay sau cực dương của nguồn', 'Bước 3: mắc thêm ampe kế A₂ giữa hai điện trở và A₃ sau R₂', 'Bước 4: đóng công tắc, đọc số chỉ các ampe kế'], ['Bước 1: mắc nguồn, công tắc K (để hở) và hai điện trở song song', 'Bước 2: mắc ampe kế A ở mạch chính', 'Bước 3: mắc ampe kế A₁, A₂ nối tiếp với từng điện trở trong mỗi nhánh', 'Bước 4: đóng công tắc, đọc số chỉ các ampe kế']];
    function scene() { Lab.clearGroup(G); A.fl = []; const on = S.st === 3, st = S.st, v = x => on ? x : null;
      if (S.tab === 0) { const top = 7.6, bot = 4.1; wire([[-6.4, bot], [-6.4, top], [6.4, top], [6.4, bot], [2.2, bot]]); wire([[-6.4, bot], [-2.5, bot]]); wire([[-2.0, bot], [1.0, bot]]); src(-2.25, bot, on); res(-2.4, top, 'R₁ = 10 Ω'); res(2.4, top, 'R₂ = 20 Ω');
        if (st >= 1) amp(-4.9, top, 'I₁', v(IS)); if (st >= 2) { amp(0, top, 'I₂', v(IS)); amp(4.9, top, 'I₃', v(IS)); }
        if (on) A.fl.push([stream(G, poly([V(-2.6, bot, 0.3), V(-6.4, bot, 0.3), V(-6.4, top, 0.3), V(6.4, top, 0.3), V(6.4, bot, 0.3), V(-2.0, bot, 0.3)]), 22, 0xffe060, 0.09), 0.06]); }
      else { const t1 = 7.9, t2 = 6.2, mid = 7.05, bot = 4.1; wire([[-2.5, bot], [-6.4, bot], [-6.4, mid], [-3.4, mid]]); wire([[-3.4, t2], [-3.4, t1], [5.0, t1], [5.0, t2], [-3.4, t2]]); wire([[5.0, mid], [6.4, mid], [6.4, bot], [2.2, bot]]); wire([[-2.0, bot], [1.0, bot]]); src(-2.25, bot, on); res(2.4, t1, 'R₁ = 10 Ω'); res(2.4, t2, 'R₂ = 20 Ω');
        if (st >= 1) amp(-4.9, mid, 'I', v(I1 + I2)); if (st >= 2) { amp(-1.0, t1, 'I₁', v(I1)); amp(-1.0, t2, 'I₂', v(I2)); }
        if (on) { A.fl.push([stream(G, poly([V(-2.6, bot, 0.3), V(-6.4, bot, 0.3), V(-6.4, mid, 0.3), V(-3.4, mid, 0.3)]), 9, 0xffe060, 0.09), 0.2]); A.fl.push([stream(G, poly([V(5.0, mid, 0.3), V(6.4, mid, 0.3), V(6.4, bot, 0.3), V(2.2, bot, 0.3)]), 5, 0xffe060, 0.09), 0.3]); A.fl.push([stream(G, poly([V(-3.4, mid, 0.3), V(-3.4, t1, 0.3), V(5.0, t1, 0.3), V(5.0, mid, 0.3)]), 8, 0xffe060, 0.09), 0.15]); A.fl.push([stream(G, poly([V(-3.4, mid, 0.3), V(-3.4, t2, 0.3), V(5.0, t2, 0.3), V(5.0, mid, 0.3)]), 4, 0xffe060, 0.09), 0.15]); } }
    }
    function paint() { const s = S.tab === 0;
      lead(hud, paint, S, tabs(S, ['Mạch nối tiếp', 'Mạch song song'], () => { S.st = 0; }), TT[S.tab][S.st], 'Nguồn 6 V, R₁ = 10 Ω, R₂ = 20 Ω. <b>Dự đoán: ' + (s ? 'số chỉ của ba ampe kế đặt ở ba vị trí khác nhau có bằng nhau không? Dòng điện có "yếu dần" sau khi đi qua mỗi điện trở không?' : 'số chỉ ampe kế ở mạch chính liên hệ thế nào với số chỉ ở hai nhánh? Nhánh nào có dòng điện lớn hơn?') + '</b>',
        (s ? 'Cả ba ampe kế đều chỉ <b>0,2 A</b>: trong đoạn mạch nối tiếp, cường độ dòng điện <b>như nhau tại mọi điểm</b>, I = I₁ = I₂ = U / (R₁ + R₂) = 6 / 30 = 0,2 A. Dòng điện không bị "tiêu hao" khi qua điện trở.' : 'Ampe kế mạch chính chỉ <b>0,9 A</b>, hai nhánh chỉ <b>0,6 A</b> và <b>0,3 A</b>: trong đoạn mạch song song, cường độ dòng điện mạch chính bằng <b>tổng</b> cường độ dòng điện các nhánh, I = I₁ + I₂. Nhánh có điện trở nhỏ hơn thì dòng điện lớn hơn (I₁ = 6/10, I₂ = 6/20).') + ' <b>Cách dùng ampe kế:</b> mắc <b>nối tiếp</b> với đoạn mạch cần đo, cho dòng điện đi vào chốt dương (+) và đi ra chốt âm (−); chọn ampe kế có giới hạn đo lớn hơn giá trị cần đo; chỉ đóng công tắc sau khi đã kiểm tra mạch.',
        [[S.st < 3 ? '▶ Bước tiếp theo' : '↺ Lắp lại từ đầu', () => { S.st = (S.st + 1) % 4; }, 'pri']]); }
    ctx.view([0, 5.8, 23], [0, 4.7, 0], { min: 6, max: 60 });
    ui.title(P, 'Lắp mạch điện và đo cường độ dòng điện', 'KHTN 9 · Đoạn mạch nối tiếp, song song');
    ui.p(P, 'Mô phỏng thay cho bước chuẩn bị trước giờ thực hành: lắp mạch theo từng bước, mắc ampe kế đúng vị trí, rồi đóng công tắc và đọc số chỉ. Chấm vàng chạy càng nhanh thì dòng điện càng lớn.');
    Lab.details(P, ANS, 'Nối tiếp: I₁ = I₂ = I₃ = 0,2 A.<br>Song song: I = 0,9 A; I₁ = 0,6 A; I₂ = 0,3 A; I = I₁ + I₂.');
    paint();
    return { hudOnly: true, update(dt) { const key = [S.tab, S.st].join('|'); if (key !== A.key) { A.key = key; scene(); } A.fl.forEach(([s, sp]) => s.step(dt * sp)); lb.el.textContent = S.st === 3 ? (S.tab ? 'Song song: I = I₁ + I₂' : 'Nối tiếp: I như nhau tại mọi điểm') : 'Ampe kế mắc nối tiếp với đoạn mạch cần đo'; } };
  },
});

/* ---------- Đo tiêu cự thấu kính hội tụ; ảnh thật hứng được trên màn ---------- */
Lab.register({
  id: 'do-tieu-cu', subject: 'khtn', group: 'KHTN 9 · Thấu kính', icon: '📏', title: 'Đo tiêu cự, hứng ảnh', desc: 'Di chuyển màn chắn để hứng ảnh rõ nét của vật ở xa và đo tiêu cự; ảnh thật hứng được trên màn, ảnh ảo thì không',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, k: 0, x: 20, d: 30, sx: 20, eye: false, show: false }, A = { key: '' }, G = new T.Group(); wall(root); root.add(G); const lb = ctx.label('', V(0, 8.6, 0), 'red'); lb.pri = 4;
    const AX = 5.2, RL = 3.2, FS = [8, 12, 15], F2 = 10, gl = Lab.mat.glass(0.45), rm = basic(0xffe060), am = basic(0xff7a5a), gm = basic(0x6dc8ff);
    function bench(sc, x0, x1) { G.add(Lab.box(x1 - x0 + 0.6, 0.25, 0.8, M(0x596178, 0.6), (x0 + x1) / 2, RL, 0, 0.05)); for (let c = Math.ceil(x0 / sc / 5) * 5; c * sc <= x1; c += 5) { stick(G, V(c * sc, RL + 0.13, 0.41), V(c * sc, RL + 0.32, 0.41), 0.02, basic(0xe8ecf5)); if (c % 10 === 0) txt(G, Math.abs(c) + '', c * sc, RL - 0.42, 0.3, '#cfd6ea'); }
      G.add(ball(1, gl, 0, AX, 0, 0.22, 1.5, 1.0)); stick(G, V(0, RL, 0), V(0, AX - 1.5, 0), 0.05, M(0x8f98a8, 0.5)); stick(G, V(x0, AX, 0), V(x1, AX, 0), 0.012, basic(0x596178)); }
    function screen(x) { G.add(Lab.box(0.12, 3.4, 2.4, M(0xf2f4fa, 0.9), x + 0.08, AX, 0, 0.02)); stick(G, V(x + 0.08, RL, 0), V(x + 0.08, AX - 1.7, 0), 0.05, M(0x8f98a8, 0.5)); }
    const arrow = (x, hgt, mat, r = 0.06) => { stick(G, V(x, AX, 0.3), V(x, AX + hgt, 0.3), r, mat); const c = new T.Mesh(new T.ConeGeometry(r * 3, r * 7, 12), mat); c.position.set(x, AX + hgt, 0.3); if (hgt < 0) c.rotation.z = Math.PI; G.add(c); };
    function scene() { Lab.clearGroup(G);
      if (S.tab === 0) { const sc = 0.32, f = FS[S.k], xs = S.x * sc; bench(sc, -6.4, 6.6); screen(xs); [-1.0, 0, 1.0].forEach(y => { stick(G, V(-6.4, AX + y, 0.2), V(0, AX + y, 0.2), 0.03, rm); const ye = y * (1 - S.x / f); stick(G, V(0, AX + y, 0.2), V(xs, AX + ye, 0.2), 0.03, rm); }); const blur = Math.abs(1 - S.x / f); G.add(ball(0.08 + blur * 1.0, basic(blur < 0.04 ? 0xffffff : 0xfff2b0), xs - 0.02, AX, 0.3, 0.1, 1, 1)); txt(G, 'ánh sáng từ vật ở rất xa', -4.4, AX + 1.7, 0.36, '#cfd6ea'); txt(G, 'màn chắn', xs, AX + 2.15, 0.36, '#cfd6ea'); }
      else { const sc = 0.2, f = F2, d = S.d, xo = -d * sc, xs = S.sx * sc, real = d > f, di = real ? d * f / (d - f) : 0, m = di / d; bench(sc, -6.4, 8.2); screen(xs); arrow(xo, 1.0, am); txt(G, 'vật', xo, AX - 0.4, 0.34, '#ff9a7a'); [-f, f].forEach(c => { G.add(ball(0.08, basic(0xffd84a), c * sc, AX, 0.3)); txt(G, 'F', c * sc, AX - 0.38, 0.32, '#ffd84a'); });
        if (real) { const sharp = Math.abs(S.sx - di) < Math.max(1.2, di * 0.05); if (sharp) arrow(xs - 0.05, -clamp(m, 0.15, 1.6), gm, 0.07); else G.add(ball(clamp(0.25 + Math.abs(S.sx - di) * 0.035, 0.25, 1.4), tm(0xfff2b0, 0.5), xs - 0.03, AX, 0.3, 0.1, 1, 1)); [[1.0, 0], [1.0, 1.0]].forEach(([y0, yl], i) => { const xe = Math.min(xs, 8.2), t = xe / (di * sc); stick(G, V(xo, AX + y0, 0.2), V(0, AX + (i ? yl : 0), 0.2), 0.025, rm); stick(G, V(0, AX + (i ? yl : 0), 0.2), V(xe, AX + lerp(i ? yl : 0, -m, t), 0.2), 0.025, rm); }); }
        else { G.add(ball(1.3, tm(0xfff2b0, 0.35), xs - 0.03, AX, 0.3, 0.1, 1, 1)); if (S.eye) { const dv = d * f / (f - d), mv = dv / d; arrow(-Math.min(dv * sc, 6.2), clamp(mv, 1, 2.6), tm(0x6dc8ff, 0.6), 0.07); txt(G, 'ảnh ảo', -Math.min(dv * sc, 6.2), AX - 0.4, 0.34, '#6dc8ff'); G.add(ball(0.3, M(0xf2f4fa, 0.5), 3.2, AX, 0.3)); G.add(ball(0.13, basic(0x10182f), 3.0, AX, 0.5)); txt(G, 'mắt', 3.2, AX - 0.6, 0.34, '#cfd6ea'); } } }
    }
    function paint() {
      const tb = tabs(S, ['Đo tiêu cự', 'Ảnh thật hay ảnh ảo?'], () => { S.eye = false; });
      if (S.tab === 0) lead(hud, paint, S, tb.concat(['|'], FS.map((f, k) => ['Thấu kính ' + (k + 1), () => { S.k = k; S.x = 20; S.show = false; }, S.k === k ? 'on' : ''])), 'Hứng ảnh của một vật ở rất xa (cửa sổ, hàng cây) lên màn chắn', 'Chùm sáng từ vật ở rất xa coi như chùm song song với trục chính. <b>Dự đoán: phải đặt màn ở đâu thì ảnh trên màn nhỏ và rõ nét nhất? Khoảng cách từ thấu kính đến màn lúc đó cho biết điều gì?</b>',
        'Chùm tia song song với trục chính, sau khi qua thấu kính hội tụ, <b>hội tụ tại tiêu điểm F</b>. Màn đặt đúng tại đó thì vệt sáng thu nhỏ thành ảnh rõ nét; khoảng cách từ thấu kính đến màn khi ấy chính là <b>tiêu cự f</b>. Kết quả: thấu kính 1 có f ≈ 8 cm, thấu kính 2 có f ≈ 12 cm, thấu kính 3 có f ≈ 15 cm. Khi thực hành cần đo vài lần rồi lấy giá trị trung bình.', [], h('div', {}, hS('Khoảng cách thấu kính – màn', 4, 20, 0.5, S.x, v => { S.x = v; }, v => fm(v) + ' cm')));
      else lead(hud, paint, S, tb, 'Thấu kính hội tụ f = 10 cm: thử hứng ảnh của vật lên màn', 'Kéo vật lại gần hoặc ra xa thấu kính, rồi dịch màn để tìm ảnh. <b>Dự đoán: khi vật ở ngoài tiêu cự (d &gt; 10 cm) có hứng được ảnh trên màn không? Khi vật ở trong tiêu cự (d &lt; 10 cm) thì sao?</b>',
        'Vật ở <b>ngoài tiêu cự</b>: các tia ló hội tụ thật sự tại một điểm sau thấu kính nên <b>hứng được ảnh trên màn</b> – đó là <b>ảnh thật</b>, ngược chiều với vật (ví dụ d = 30 cm cho ảnh rõ khi màn cách thấu kính 15 cm; d = 15 cm cho ảnh ở 30 cm, lớn gấp đôi vật). Vật ở <b>trong tiêu cự</b>: các tia ló phân kì, <b>không hứng được ảnh trên màn</b> dù đặt màn ở đâu; phải đặt mắt sau thấu kính mới thấy ảnh cùng chiều, lớn hơn vật – đó là <b>ảnh ảo</b> (kính lúp dùng cách này).', [[S.eye ? 'Bỏ mắt ra' : '👁 Đặt mắt nhìn qua thấu kính', () => S.eye = !S.eye]],
        h('div', {}, hS('Khoảng cách vật – thấu kính d', 4, 30, 1, S.d, v => { S.d = v; }, v => v + ' cm'), hS('Khoảng cách thấu kính – màn', 5, 40, 0.5, S.sx, v => { S.sx = v; }, v => fm(v) + ' cm')));
    }
    ctx.view([0, 5.2, 23], [0, 4.0, 0], { min: 6, max: 60 });
    ui.title(P, 'Đo tiêu cự thấu kính hội tụ – ảnh thật và ảnh ảo', 'KHTN 9 · Thấu kính');
    ui.p(P, 'Thẻ 1: kéo thanh trượt để dịch màn cho đến khi vệt sáng nhỏ và rõ nhất, đọc khoảng cách trên thước. Thẻ 2: đổi vị trí vật, dịch màn để tìm ảnh; mũi tên xanh trên màn là ảnh rõ nét, vệt mờ là chưa đúng vị trí.');
    ui.note(P, 'Thước chia theo cm; hình vẽ theo đúng tỉ lệ dọc trục chính, chiều cao vật và ảnh có giới hạn để vừa khung hình.');
    Lab.details(P, ANS, 'Tiêu cự: 8 cm, 12 cm, 15 cm.<br>f = 10 cm: d = 30 → màn ở 15 cm; d = 20 → 20 cm; d = 15 → 30 cm; d &lt; 10 cm → không hứng được ảnh (ảnh ảo).');
    paint();
    return { hudOnly: true, update() { const key = [S.tab, S.k, S.x, S.d, S.sx, S.eye].join('|'); if (key !== A.key) { A.key = key; scene(); }
      if (S.tab === 0) lb.el.textContent = Math.abs(S.x - FS[S.k]) < 0.3 ? 'Ảnh rõ nét nhất → f ≈ ' + FS[S.k] + ' cm' : 'Ảnh còn nhòe: dịch màn tiếp';
      else { const real = S.d > F2, di = real ? S.d * F2 / (S.d - F2) : 0; lb.el.textContent = !real ? 'Vật trong tiêu cự: không hứng được ảnh trên màn (ảnh ảo)' : Math.abs(S.sx - di) < Math.max(1.2, di * 0.05) ? 'Ảnh thật, ngược chiều, hứng được trên màn' : di > 40 ? 'Ảnh ở rất xa, ngoài phạm vi của thước' : 'Chưa đúng vị trí: ảnh còn nhòe'; } } };
  },
});

/* ---------- Kim loại với nước và hơi nước ---------- */
Lab.register({
  id: 'kim-loai-nuoc', subject: 'khtn', group: 'KHTN 9 · Dãy hoạt động hóa học', icon: '💧', title: 'Kim loại với nước', desc: 'Natri, sắt, đồng trong nước ở nhiệt độ thường; kẽm, sắt, đồng với hơi nước ở nhiệt độ cao',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, go: false, show: false }, A = { p: 0 }, B = 3.4, X = [-5, 0, 5]; wall(root); root.add(Lab.box(18, 0.3, 5, M(0x39456b, 0.8), 0, B - 0.15, 0, 0.04));
    const bk = X.map(x => { const b = pot(root, BK, x, B, 0xcfe6ff, 0.5); b.liq.set(0.08, 1.7); return b; }), pm = X.map(() => new T.MeshStandardMaterial({ color: 0x8a93a2, metalness: 0.6, roughness: 0.4 })), pc = X.map((x, i) => { const b = ball(0.28, pm[i], x, B + 0.4, 0, 1.2, 0.8, 1); root.add(b); return b; }), hold = X.map(x => { const g = new T.Group(); stick(g, V(x, B + 2.45, 0), V(x, B + 4.2, 0), 0.03, M(0xb9c2d0, 0.5)); root.add(g); return g; });
    const bub = X.map(() => bubbles(root, 14, 0.07, 0xffffff)), L = X.map(x => ctx.label('', V(x, B + 4.7, 0))), lb = ctx.label('', V(0, 9.2, 0), 'red'); lb.pri = 4;
    const CS = [[['Natri (Na)', 0xd8dce4, 1, 'tan nhanh, sủi bọt mạnh'], ['Sắt (Fe)', 0x8a93a2, 0, 'không phản ứng'], ['Đồng (Cu)', 0xc8763a, 0, 'không phản ứng']], [['Kẽm (Zn)', 0xb0b8c4, 0.5, 'phủ lớp ZnO trắng'], ['Sắt (Fe)', 0x8a93a2, 0.5, 'phủ lớp Fe₃O₄ đen'], ['Đồng (Cu)', 0xc8763a, 0, 'không phản ứng']]], AF = [[0xd8dce4, 0x8a93a2, 0xc8763a], [0xf4f4f4, 0x25252b, 0xc8763a]];
    function paint() { const s = S.tab === 0;
      lead(hud, paint, S, tabs(S, ['Nước ở nhiệt độ thường', 'Hơi nước ở nhiệt độ cao'], () => { S.go = false; A.p = 0; }), s ? 'Thả mẩu kim loại vào cốc nước có vài giọt phenolphthalein' : 'Cho hơi nước đi qua kim loại nung nóng', s ? '<b>Dự đoán: kim loại nào phản ứng với nước ở nhiệt độ thường? Dấu hiệu nào cho biết có phản ứng? Vì sao nước trong cốc đổi màu?</b>' : 'Mẩu kim loại nung nóng được treo trong luồng hơi nước. <b>Dự đoán: kim loại nào phản ứng được với hơi nước? Sản phẩm là gì?</b>',
        s ? 'Natri phản ứng <b>mãnh liệt</b>: chạy tròn trên mặt nước, tan dần, có khí thoát ra, dung dịch hóa hồng vì tạo ra base: <b>2Na + 2H₂O → 2NaOH + H₂</b>. Sắt và đồng không phản ứng với nước ở nhiệt độ thường. Các kim loại hoạt động mạnh (K, Na, Ca…) tác dụng với nước ở nhiệt độ thường tạo <b>hydroxide và khí hydrogen</b>.' : 'Ở nhiệt độ cao, kẽm và sắt phản ứng với <b>hơi nước</b> tạo <b>oxide và khí hydrogen</b>: <b>Zn + H₂O → ZnO + H₂</b>; <b>3Fe + 4H₂O → Fe₃O₄ + 4H₂</b>. Đồng (đứng sau H trong dãy hoạt động hóa học) không phản ứng. Như vậy mức độ hoạt động: Na &gt; Zn, Fe &gt; Cu.',
        [[S.go ? '↺ Làm lại' : s ? '▶ Thả kim loại vào nước' : '▶ Cho hơi nước đi qua', () => { S.go = !S.go; A.p = 0; }, 'pri']]); }
    ctx.view([0, 5.8, 23], [0, 4.6, 0], { min: 6, max: 60 });
    ui.title(P, 'Kim loại tác dụng với nước và hơi nước', 'KHTN 9 · Dãy hoạt động hóa học');
    ui.p(P, 'Thẻ 1: nước ở nhiệt độ thường có pha phenolphthalein (không màu, hóa hồng trong dung dịch base). Thẻ 2: các chấm trắng bay lên là hơi nước nóng đi qua mẩu kim loại.');
    ui.note(P, 'Thí nghiệm natri với nước chỉ làm với mẩu nhỏ bằng hạt đậu xanh, có kính bảo hộ. Thí nghiệm với hơi nước ở nhiệt độ cao chỉ quan sát qua mô phỏng.');
    Lab.details(P, ANS, '2Na + 2H₂O → 2NaOH + H₂.<br>Zn + H₂O → ZnO + H₂; 3Fe + 4H₂O → Fe₃O₄ + 4H₂ (nhiệt độ cao).<br>Cu không phản ứng với nước và hơi nước.');
    paint();
    return { hudOnly: true, update(dt, time) { if (S.go) A.p = Math.min(1, A.p + dt / 6); const p = A.p, t = S.tab, c = CS[t];
      X.forEach((x, i) => { const act = c[i][2], q = S.go ? p : 0; hold[i].visible = t === 1; pm[i].color.copy(mixc(c[i][1], t === 1 ? AF[1][i] : c[i][1], t === 1 && act ? clamp(q * 1.5) : 0));
        if (t === 0) { if (i === 0) { const s = S.go ? 1 - clamp(q * 1.1) : 1; pc[i].visible = s > 0.03; pc[i].scale.set(1.2 * s, 0.8 * s, s); pc[i].position.set(x + (S.go ? Math.cos(time * 4) * 0.6 : 0), S.go ? B + 1.7 : B + 3.0, S.go ? Math.sin(time * 4) * 0.6 : 0); bk[i].liq.color(mixc(0xcfe6ff, 0xff8ac8, clamp(q * 1.6))); bub[i].step(dt, S.go && q < 0.92 ? 1 : 0, pc[i].position.x, B + 1.7, B + 2.8, 0.2, 1); } else { pc[i].visible = true; pc[i].scale.set(1.2, 0.8, 1); pc[i].position.set(x, S.go ? lerp(B + 3.0, B + 0.32, clamp(q * 4)) : B + 3.0, 0); bk[i].liq.color(0xcfe6ff); bub[i].step(dt, 0, x, B, B + 1, 0.2); } }
        else { pc[i].visible = true; pc[i].scale.set(1.2, 0.8, 1); pc[i].position.set(x, B + 2.3, 0); bk[i].liq.color(0xcfe6ff); bub[i].step(dt * 0.7, S.go ? 1 : 0, x, B + 1.7, B + 3.6, 0.5, 0.6); }
        L[i].el.textContent = c[i][0] + (S.go && p > 0.5 ? ': ' + c[i][3] : ''); });
      lb.el.textContent = t === 0 ? (S.go && p > 0.5 ? 'Chỉ natri phản ứng với nước ở nhiệt độ thường' : 'Na, Fe, Cu với nước') : (S.go && p > 0.5 ? 'Zn, Fe phản ứng với hơi nước → oxide + H₂' : 'Zn, Fe, Cu với hơi nước nóng'); } };
  },
});
drop('kim-loai-nuoc-9');

/* ---------- Công thức phân tử và công thức cấu tạo ---------- */
Lab.register({
  id: 'cong-thuc-cau-tao-9', subject: 'khtn', group: 'KHTN 9 · Giới thiệu về hợp chất hữu cơ', icon: '🧩', title: 'Công thức cấu tạo', desc: 'Từ công thức phân tử đến công thức cấu tạo; C₂H₆O ứng với hai chất khác nhau; mạch thẳng, mạch nhánh, mạch vòng',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, k: 0, m: 0, go: false, show: false }, A = { key: '' }, G = new T.Group(); wall(root); root.add(G); const lb = ctx.label('', V(0, 9.0, 0), 'red'); lb.pri = 4;
    const EL = { C: [0.36, 0x6a7486, '#ffffff'], H: [0.23, 0xf2f4fa, '#10182f'], O: [0.34, 0xe0463a, '#ffffff'], Cl: [0.36, 0x6dd06a, '#10182f'] }, bm = basic(0xcfd6ea);
    /* nguyên tử: [nguyên tố, x, y]; liên kết: [i, j, bậc] */
    const hs = (cs, hl) => { const at = cs.map(c => c.slice()), bd = []; hl.forEach(([i, dx, dy]) => { at.push(['H', at[i][1] + dx, at[i][2] + dy]); bd.push([i, at.length - 1, 1]); }); return [at, bd]; };
    const mk = (cs, cb, hl) => { const [at, bd] = hs(cs, hl); return [at, cb.concat(bd)]; };
    const ML = {
      ch4: mk([['C', 0, 0]], [], [[0, -1, 0], [0, 1, 0], [0, 0, 1], [0, 0, -1]]),
      c2h6: mk([['C', -0.7, 0], ['C', 0.7, 0]], [[0, 1, 1]], [[0, -1, 0], [0, 0, 1], [0, 0, -1], [1, 1, 0], [1, 0, 1], [1, 0, -1]]),
      c2h4: mk([['C', -0.65, 0], ['C', 0.65, 0]], [[0, 1, 2]], [[0, -0.75, 0.8], [0, -0.75, -0.8], [1, 0.75, 0.8], [1, 0.75, -0.8]]),
      ch3cl: mk([['C', 0, 0], ['Cl', 1.15, 0]], [[0, 1, 1]], [[0, -1, 0], [0, 0, 1], [0, 0, -1]]),
      etoh: mk([['C', -1.4, 0], ['C', 0, 0], ['O', 1.3, 0]], [[0, 1, 1], [1, 2, 1]], [[0, -1, 0], [0, 0, 1], [0, 0, -1], [1, 0, 1], [1, 0, -1], [2, 0.95, 0]]),
      dme: mk([['C', -1.3, 0], ['O', 0, 0], ['C', 1.3, 0]], [[0, 1, 1], [1, 2, 1]], [[0, -1, 0], [0, 0, 1], [0, 0, -1], [2, 1, 0], [2, 0, 1], [2, 0, -1]]),
      but: mk([['C', -2.1, 0], ['C', -0.7, 0], ['C', 0.7, 0], ['C', 2.1, 0]], [[0, 1, 1], [1, 2, 1], [2, 3, 1]], [[0, -1, 0], [0, 0, 1], [0, 0, -1], [1, 0, 1], [1, 0, -1], [2, 0, 1], [2, 0, -1], [3, 1, 0], [3, 0, 1], [3, 0, -1]]),
      ibut: mk([['C', -1.4, -0.5], ['C', 0, -0.5], ['C', 1.4, -0.5], ['C', 0, 0.9]], [[0, 1, 1], [1, 2, 1], [1, 3, 1]], [[0, -1, 0], [0, 0, 1], [0, 0, -1], [2, 1, 0], [2, 0, 1], [2, 0, -1], [1, 0, -1], [3, 0, 1], [3, -1, 0], [3, 1, 0]]),
      cbut: mk([['C', -0.7, 0.7], ['C', 0.7, 0.7], ['C', 0.7, -0.7], ['C', -0.7, -0.7]], [[0, 1, 1], [1, 2, 1], [2, 3, 1], [3, 0, 1]], [[0, -1, 0], [0, 0, 1], [1, 1, 0], [1, 0, 1], [2, 1, 0], [2, 0, -1], [3, -1, 0], [3, 0, -1]]),
    };
    function mol(key, ox, oy, s = 1) { const [at, bd] = ML[key], p = i => V(ox + at[i][1] * s, oy + at[i][2] * s, 0); bd.forEach(([i, j, o]) => { const a = p(i), b = p(j); if (o === 2) { stick(G, a.clone().setY(a.y + 0.1), b.clone().setY(b.y + 0.1), 0.045, bm); stick(G, a.clone().setY(a.y - 0.1), b.clone().setY(b.y - 0.1), 0.045, bm); } else stick(G, a, b, 0.05, bm); }); at.forEach((a, i) => { const e = EL[a[0]], q = p(i); G.add(ball(e[0] * s, M(e[1], 0.5), q.x, q.y, 0)); txt(G, a[0], q.x, q.y, e[0] * s * 0.95, e[2], 0.45); }); }
    const T0 = [['CH₄', 'ch4', 'methane', '4 liên kết đơn C–H'], ['C₂H₆', 'c2h6', 'ethane', '1 liên kết đơn C–C và 6 liên kết C–H'], ['C₂H₄', 'c2h4', 'ethylene', '1 liên kết đôi C=C và 4 liên kết C–H'], ['CH₃Cl', 'ch3cl', 'methyl chloride', '3 liên kết C–H và 1 liên kết C–Cl']];
    const T2 = [['Mạch thẳng', 'but', 'C₄H₁₀ (butane)', 'Bốn nguyên tử carbon nối tiếp nhau thành một mạch <b>không phân nhánh</b>.'], ['Mạch nhánh', 'ibut', 'C₄H₁₀ (isobutane)', 'Một nguyên tử carbon nối với ba nguyên tử carbon khác, tạo thành <b>mạch có nhánh</b>.'], ['Mạch vòng', 'cbut', 'C₄H₈ (cyclobutane)', 'Bốn nguyên tử carbon nối với nhau thành <b>vòng kín</b>.']];
    function scene() { Lab.clearGroup(G);
      if (S.tab === 0) { const m = T0[S.k]; txt(G, 'Công thức phân tử: ' + m[0], 0, 8.0, 0.7, '#ffd84a'); if (S.go) mol(m[1], 0, 5.3, 1.25); else txt(G, '?', 0, 5.3, 1.6, '#8f98a8'); }
      else if (S.tab === 1) { txt(G, 'Công thức phân tử: C₂H₆O', 0, 8.0, 0.7, '#ffd84a'); if (S.go) { mol('etoh', -4.1, 5.5, 1.0); mol('dme', 4.1, 5.5, 1.0); txt(G, 'ethylic alcohol', -4.1, 3.85, 0.44); txt(G, 'dimethyl ether', 4.1, 3.85, 0.44); txt(G, 'CH₃–CH₂–OH', -4.1, 7.1, 0.44, '#cfd6ea'); txt(G, 'CH₃–O–CH₃', 4.1, 7.1, 0.44, '#cfd6ea'); } else txt(G, 'một chất hay hai chất?', 0, 5.4, 0.7, '#8f98a8'); }
      else { const m = T2[S.m]; txt(G, m[2], 0, 8.0, 0.7, '#ffd84a'); mol(m[1], 0, 5.3, 1.15); }
    }
    function paint() {
      const tb = tabs(S, ['Từ CTPT đến CTCT', 'C₂H₆O: hai chất', 'Mạch carbon'], () => { S.go = false; });
      if (S.tab === 0) { const m = T0[S.k]; lead(hud, paint, S, tb.concat(['|'], T0.map((x, k) => [x[0], () => { S.k = k; S.go = false; S.show = false; }, S.k === k ? 'on' : ''])), 'Viết công thức cấu tạo của ' + m[2] + ' ' + m[0], 'Trong hợp chất hữu cơ, carbon luôn có hóa trị IV, hydrogen hóa trị I, oxygen hóa trị II, chlorine hóa trị I. <b>Dự đoán: các nguyên tử trong phân tử này nối với nhau thế nào để mỗi nguyên tử có đúng hóa trị của nó?</b>',
        'Phân tử ' + m[2] + ' có ' + m[3] + '. Mỗi gạch nối biểu diễn <b>một liên kết</b> (một đơn vị hóa trị): quanh mỗi nguyên tử C luôn có đủ 4 gạch, quanh H có 1 gạch. <b>Công thức phân tử</b> chỉ cho biết thành phần nguyên tố và số nguyên tử mỗi loại; <b>công thức cấu tạo</b> cho biết thêm <b>trật tự và cách thức liên kết</b> giữa các nguyên tử.', [[S.go ? '↺ Che lại' : '▶ Hiện công thức cấu tạo', () => S.go = !S.go, 'pri']]); }
      else if (S.tab === 1) lead(hud, paint, S, tb, 'Cùng công thức phân tử C₂H₆O', '<b>Dự đoán: với 2 nguyên tử C, 6 nguyên tử H và 1 nguyên tử O, có thể nối các nguyên tử theo mấy cách mà vẫn đúng hóa trị? Các cách đó ứng với cùng một chất hay các chất khác nhau?</b>',
        'Có hai cách: nguyên tử O nối với một C và một H (<b>CH₃–CH₂–OH, ethylic alcohol</b>: chất lỏng, sôi ở 78 °C, tác dụng được với natri) hoặc O nằm giữa hai C (<b>CH₃–O–CH₃, dimethyl ether</b>: chất khí, không tác dụng với natri). Như vậy <b>tính chất của hợp chất hữu cơ phụ thuộc cả vào thành phần phân tử lẫn trật tự liên kết</b> giữa các nguyên tử; vì thế cần công thức cấu tạo chứ công thức phân tử là chưa đủ.', [[S.go ? '↺ Che lại' : '▶ Hiện hai công thức cấu tạo', () => S.go = !S.go, 'pri']]);
      else { const m = T2[S.m]; lead(hud, paint, S, tb.concat(['|'], T2.map((x, k) => [x[0], () => { S.m = k; S.show = false; }, S.m === k ? 'on' : ''])), m[0] + ': ' + m[2], 'Khác với các nguyên tố khác, những nguyên tử carbon có thể liên kết trực tiếp với nhau. <b>Dự đoán: bốn nguyên tử carbon có thể nối với nhau thành những dạng mạch nào?</b>',
        m[3] + ' <b>Đặc điểm cấu tạo hợp chất hữu cơ:</b> các nguyên tử liên kết với nhau theo đúng hóa trị; các nguyên tử carbon có thể liên kết với nhau tạo thành <b>mạch carbon</b>: mạch thẳng (không nhánh), mạch nhánh và mạch vòng.', []); }
    }
    ctx.view([0, 5.6, 23], [0, 4.4, 0], { min: 6, max: 60 });
    ui.title(P, 'Công thức phân tử và công thức cấu tạo', 'KHTN 9 · Giới thiệu về hợp chất hữu cơ');
    ui.p(P, 'Mô hình vẽ phẳng: quả cầu xám là C, trắng là H, đỏ là O, xanh lá là Cl; mỗi vạch nối là một liên kết.');
    Lab.details(P, ANS, 'CH₄: 4 liên kết C–H. C₂H₆: CH₃–CH₃. C₂H₄: CH₂=CH₂. CH₃Cl: CH₃–Cl.<br>C₂H₆O: CH₃–CH₂–OH và CH₃–O–CH₃ là hai chất khác nhau.<br>Mạch carbon: thẳng, nhánh, vòng.');
    paint();
    return { hudOnly: true, update() { const key = [S.tab, S.k, S.m, S.go].join('|'); if (key !== A.key) { A.key = key; scene(); } lb.el.textContent = S.tab === 0 ? 'C hóa trị IV · H hóa trị I · O hóa trị II' : S.tab === 1 ? (S.go ? 'Cùng công thức phân tử, khác công thức cấu tạo → khác chất' : 'C₂H₆O') : T2[S.m][0]; } };
  },
});
drop('ctct-9');
(function () { const a = Lab.sims, i = a.findIndex(s => s.id === 'cong-thuc-cau-tao-9'), s = a.splice(i, 1)[0], j = a.findIndex(x => x.id === 'phan-loai-huu-co'); a.splice(j + 1, 0, s); })();
})();
