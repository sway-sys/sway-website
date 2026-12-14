/* KHTN 8 – bổ sung (4): máy thủy lực, cầu chì, tháp sinh thái, tai và sự thu nhận âm thanh */
(function () {
'use strict';
const T = THREE, { V, clamp, lerp } = Lab.u, ui = Lab.ui, lead = Lab.lead, hS = Lab.hSlider, M = Lab.mat.matte;
const ANS = '▸ Đáp án cho giáo viên (bấm để mở)', fm = (x, n = 1) => x.toFixed(n).replace('.', ',');
const tm = (col, op) => new T.MeshStandardMaterial({ color: col, roughness: 0.5, transparent: true, opacity: op, depthWrite: false });

/* ---------- Máy thủy lực: chất lỏng truyền áp suất nguyên vẹn ---------- */
Lab.register({
  id: 'may-thuy-luc', subject: 'khtn', group: 'KHTN 8 · Áp suất', icon: '🛠️', title: 'Máy thủy lực', desc: 'Chất lỏng truyền áp suất nguyên vẹn theo mọi hướng: lực nhỏ ở pít-tông nhỏ nâng được vật nặng',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { r: 4, f: 50, go: false, show: false }, A = { p: 0 };
    const gl = Lab.mat.glass(0.25), wt = () => tm(0x3f8fe0, 0.55), pm = M(0x2b3350, 0.5), B = 0.8;
    root.add(Lab.box(16, 0.3, 5, M(0x39456b, 0.8), 0, 0.15, 0, 0.04), Lab.box(8.6, 0.9, 1.0, wt(), -0.5, 0.75, 0, 0.1));
    const sc = Lab.cyl(0.6, 4.6, gl, -4.5, B + 2.3, 0, 24), sw = Lab.cyl(0.55, 1, wt(), -4.5, 0, 0, 24), sp = new T.Group(); sp.add(Lab.cyl(0.57, 0.25, pm, 0, 0, 0, 24), Lab.cyl(0.1, 2.2, M(0x8f98a8, 0.5), 0, 1.2, 0, 10)); sp.position.x = -4.5;
    const lc = Lab.cyl(1, 4.6, gl, 3.5, B + 2.3, 0, 32), lw = Lab.cyl(0.95, 1, wt(), 3.5, 0, 0, 32), ld = Lab.cyl(0.97, 0.25, pm, 3.5, 0, 0, 32), load = Lab.box(1.3, 1.1, 1.3, M(0xd9a93a, 0.5), 3.5, 0, 0, 0.08);
    root.add(sc, sw, sp, lc, lw, ld, load);
    const lbf = ctx.label('', V(-4.5, 6.5, 0)), lbF = ctx.label('', V(3.5, 6.5, 0), 'red'); lbF.pri = 4;
    function paint() {
      const F = S.f * S.r;
      lead(hud, paint, S, [4, 9, 16].map(r => ['S = ' + r + ' s', () => S.r = r, S.r === r ? 'on' : '']), 'Hai pít-tông nối nhau bằng chất lỏng',
        `Pít-tông lớn có diện tích gấp <b>${S.r} lần</b> pít-tông nhỏ. Ấn pít-tông nhỏ bằng lực <b>f = ${S.f} N</b>. <b>Dự đoán: pít-tông lớn nâng được vật nặng bao nhiêu? Nó đi lên nhiều hay ít hơn pít-tông nhỏ đi xuống?</b>`,
        `Áp suất tác dụng vào chất lỏng được chất lỏng <b>truyền đi nguyên vẹn theo mọi hướng</b>: p = f/s = F/S. Vì S = ${S.r} s nên <b>F = ${S.r} × ${S.f} = ${F} N</b>. Đổi lại, pít-tông lớn chỉ đi lên bằng 1/${S.r} quãng đường pít-tông nhỏ đi xuống. Ứng dụng: kích thủy lực nâng ô tô, phanh thủy lực, máy ép.`,
        [[S.go ? '↺ Nhả tay' : '⬇ Ấn pít-tông nhỏ', () => S.go = !S.go, 'pri']], hS('Lực ấn f', 10, 100, 10, S.f, v => { S.f = v; paint(); }, v => v + ' N'));
    }
    ctx.view([0, 5, 23], [0, 2.4, 0], { min: 6, max: 60 });
    ui.title(P, 'Máy thủy lực', 'KHTN 8 · Áp suất');
    ui.p(P, 'Hai xi lanh thông nhau chứa đầy chất lỏng. Lực nhỏ <b>f</b> ấn lên pít-tông nhỏ (diện tích s) tạo áp suất p = f/s; áp suất này truyền tới pít-tông lớn (diện tích S).');
    ui.eq(P, 'F / S = f / s  →  F = f · S / s');
    ui.note(P, 'Bỏ qua ma sát và trọng lượng pít-tông.');
    Lab.details(P, ANS, 'f = 50 N: S = 4s → F = 200 N; S = 9s → 450 N; S = 16s → 800 N.<br>Được lợi bao nhiêu lần về lực thì thiệt bấy nhiêu lần về đường đi.');
    paint();
    return { hudOnly: true, update(dt) {
      A.p = lerp(A.p, S.go ? 1 : 0, Math.min(dt * 2.5, 1)); const R = 0.6 * Math.sqrt(S.r), hs = 3.3 - 2.0 * A.p, hl = 1.5 + 2.0 * A.p / S.r;
      sw.scale.y = hs; sw.position.y = B + hs / 2; sp.position.y = B + hs + 0.12;
      lc.scale.set(R, 1, R); lw.scale.set(R, hl, R); lw.position.y = B + hl / 2; ld.scale.set(R, 1, R); ld.position.y = B + hl + 0.12; load.position.y = B + hl + 0.8;
      lbf.el.textContent = 'f = ' + S.f + ' N'; lbF.el.textContent = 'F = ' + S.f * S.r + ' N';
    } };
  },
});

/* ---------- Cầu chì ---------- */
Lab.register({
  id: 'cau-chi', subject: 'khtn', group: 'KHTN 8 · Mạch điện', icon: '🧯', title: 'Cầu chì', desc: 'Dòng điện quá lớn làm dây chì nóng chảy, mạch tự ngắt để bảo vệ thiết bị',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { ld: 0, on: false, blown: false, show: false }, A = { heat: 0, ph: 0, sw: 0.6, i: 0 };
    const LD = [['Một bóng đèn', 0.5], ['Đèn + quạt', 1.5], ['Đèn + quạt + bếp điện', 7.5], ['Chập mạch', 40]], MAX = 5;
    const X = 6, Y0 = 1.6, Y1 = 6.2, wm = M(0x1d2540, 0.5);
    root.add(Lab.box(17, 0.3, 5, M(0x39456b, 0.8), 0, 0.15, -0.6, 0.04));
    const hw = (x0, x1, y) => root.add(Lab.box(Math.abs(x1 - x0), 0.12, 0.12, wm, (x0 + x1) / 2, y, 0, 0.02)), vw = (x, y0, y1) => root.add(Lab.box(0.12, Math.abs(y1 - y0), 0.12, wm, x, (y0 + y1) / 2, 0, 0.02));
    hw(-X, X, Y0); hw(-X, -4, Y1); hw(-2, X, Y1); vw(X, Y0, Y1); vw(-X, Y0, 3.2); vw(-X, 4.7, Y1);
    root.add(Lab.box(2.6, 1.3, 1.2, M(0x2f8a4a, 0.5), 0, Y0, 0, 0.1), Lab.box(2.4, 2.4, 0.8, M(0x8f98a8, 0.6), X, 3.9, 0, 0.1));
    const lev = new T.Group(); lev.position.set(-X, 3.2, 0); lev.add(Lab.box(0.16, 1.6, 0.16, Lab.mat.metal(0xcfd5dd, 0.4), 0, 0.8, 0, 0.03)); root.add(lev, Lab.cyl(0.16, 0.3, M(0xd33a3a, 0.5), -X, 3.2, 0, 12), Lab.cyl(0.16, 0.3, M(0xd33a3a, 0.5), -X, 4.75, 0, 12));
    const ft = Lab.cyl(0.4, 2.0, Lab.mat.glass(0.3), -3, Y1, 0, 20); ft.rotation.z = Math.PI / 2; const fmat = new T.MeshStandardMaterial({ color: 0xb8bec8, metalness: 0.6, roughness: 0.4, emissive: 0xff4a10, emissiveIntensity: 0 }), fw = Lab.cyl(0.05, 2.0, fmat, -3, Y1, 0, 8); fw.rotation.z = Math.PI / 2; root.add(ft, fw);
    const bm = new T.MeshStandardMaterial({ color: 0xfff3c4, emissive: 0xffc23a, emissiveIntensity: 0, transparent: true, opacity: 0.85, roughness: 0.2 }), bulb = new T.Mesh(new T.SphereGeometry(0.7, 24, 18), bm); bulb.position.set(2, Y1 + 0.95, 0); root.add(bulb, Lab.cyl(0.36, 0.5, M(0x8f98a8, 0.5), 2, Y1 + 0.25, 0, 16));
    const lbI = ctx.label('', V(X, 5.7, 0), 'red'), lbF = ctx.label('', V(-3, 7.3, 0)), lbS = ctx.label('Nguồn điện', V(0, 0.4, 0)); lbI.pri = 4; ctx.label('Thiết bị điện', V(X + 2.2, 3.4, 0));
    const per = 2 * (2 * X) + 2 * (Y1 - Y0), dots = Array.from({ length: 30 }, (_, k) => { const m = new T.Mesh(new T.SphereGeometry(0.11, 8, 6), new T.MeshBasicMaterial({ color: 0xffd84a })); m.s0 = k / 30; root.add(m); return m; });
    const at = s => { let d = ((s % 1) + 1) % 1 * per; const w = 2 * X, h = Y1 - Y0; if (d < h) return [X, Y0 + d]; d -= h; if (d < w) return [X - d, Y1]; d -= w; if (d < h) return [-X, Y1 - d]; d -= h; return [-X + d, Y0]; };
    function paint() {
      const L = LD[S.ld], over = L[1] > MAX;
      lead(hud, paint, S, LD.map((l, k) => [l[0], () => { S.ld = k; A.heat = 0; }, S.ld === k ? 'on' : '']), 'Cầu chì 5 A bảo vệ mạch điện',
        `Mạch có cầu chì chịu được tối đa <b>5 A</b>. Đang dùng: <b>${L[0]}</b>, dòng điện khoảng <b>${fm(L[1])} A</b>. <b>Dự đoán: đóng công tắc thì điều gì xảy ra với dây chì và các thiết bị?</b>`,
        over ? `Dòng điện ${fm(L[1])} A <b>vượt quá 5 A</b>: dây chì nóng lên, <b>nóng chảy và đứt</b>, mạch hở nên dòng điện bị ngắt trước khi dây dẫn và thiết bị bị cháy. Muốn dùng tiếp phải tìm nguyên nhân (dùng quá nhiều thiết bị hay chập mạch), khắc phục rồi mới thay dây chì đúng loại. Cầu dao tự động cũng ngắt mạch khi quá tải nhưng chỉ cần bật lại, không phải thay.` : `Dòng điện ${fm(L[1])} A <b>nhỏ hơn 5 A</b>: dây chì hầu như không nóng, mạch hoạt động bình thường. Cầu chì được mắc <b>nối tiếp</b> với các thiết bị cần bảo vệ.`,
        [[S.on ? '⏻ Mở công tắc' : '⏻ Đóng công tắc', () => S.on = !S.on, 'pri'], S.blown && ['🔧 Thay dây chì', () => { S.blown = false; S.on = false; A.heat = 0; }]]);
    }
    ctx.view([0, 5, 25], [0, 2.4, 0], { min: 6, max: 60 });
    ui.title(P, 'Cầu chì', 'KHTN 8 · Mạch điện');
    ui.p(P, '<b>Cầu chì</b> có một đoạn dây chì dễ nóng chảy, mắc nối tiếp trong mạch. Khi dòng điện tăng quá mức cho phép, dây chì đứt và mạch tự ngắt.');
    ui.note(P, 'Cường độ dòng điện của từng thiết bị là số minh họa. Tuyệt đối không thay dây chì bằng dây đồng hay dây chì to hơn quy định.');
    Lab.details(P, ANS, 'Một đèn (0,5 A), đèn + quạt (1,5 A): cầu chì không đứt.<br>Thêm bếp điện (7,5 A): quá tải, dây chì đứt sau một lúc.<br>Chập mạch: dòng điện tăng vọt, dây chì đứt gần như tức thì.<br>Rơ le: công tắc đóng ngắt bằng nam châm điện, dùng dòng điện nhỏ để điều khiển mạch có dòng điện lớn. Chuông điện: nam châm điện hút rồi nhả búa gõ liên tục.');
    paint();
    return { hudOnly: true, update(dt) {
      const L = LD[S.ld], I = S.on && !S.blown ? L[1] : 0, k = Math.min(dt * 6, 1);
      A.i = lerp(A.i, I, k); A.sw = lerp(A.sw, S.on ? 0 : 0.6, k); lev.rotation.z = -A.sw; A.ph += dt * Math.min(A.i, 8) * 0.06;
      if (I > MAX) { A.heat += dt * (I > 20 ? 4 : 0.8); if (A.heat > 1.6) { S.blown = true; paint(); } } else if (!S.blown) A.heat = Math.max(A.heat - dt, 0);
      fw.visible = !S.blown; fmat.emissiveIntensity = clamp(A.heat / 1.6) * 3; bm.emissiveIntensity = I > 0 && S.ld < 3 ? 1.6 : 0;
      const on = A.i > 0.05; dots.forEach(m => { m.visible = on; const p = at(m.s0 + A.ph); m.position.set(p[0], p[1], 0.14); });
      lbI.el.textContent = 'I = ' + fm(A.i) + ' A'; lbF.el.textContent = S.blown ? 'Dây chì đã đứt: mạch hở' : 'Cầu chì 5 A';
    } };
  },
});

/* ---------- Tháp sinh thái ---------- */
Lab.register({
  id: 'thap-sinh-thai', subject: 'khtn', group: 'KHTN 8 · Hệ sinh thái', icon: '🔺', title: 'Tháp sinh thái', desc: 'Năng lượng và số lượng cá thể giảm dần qua các bậc dinh dưỡng của một chuỗi thức ăn',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { m: 0, n: 1, show: false }, A = { s: [1, 0, 0, 0] };
    const LV = [['Cỏ – sinh vật sản xuất', 10000, 50000, 0x3f9a4a, 12], ['Sâu, thỏ – tiêu thụ bậc 1', 1000, 2000, 0xd9a93a, 7.6], ['Chim, rắn – tiêu thụ bậc 2', 100, 120, 0xd9772a, 4.2], ['Đại bàng – tiêu thụ bậc 3', 10, 2, 0xc8202f, 1.9]];
    root.add(Lab.box(16, 0.3, 5, M(0x39456b, 0.8), 0, 0.15, 0, 0.04));
    const bx = LV.map((l, i) => { const b = Lab.box(l[4], 1.3, 2.4, M(l[3], 0.6), -2, 1.05 + 1.45 * i, 0, 0.1); root.add(b); return b; });
    const lb = LV.map((l, i) => ctx.label('', V(6.6, 1.05 + 1.45 * i, 0), i === 3 ? 'red' : undefined));
    function paint() {
      const u = S.m ? ' cá thể' : ' kJ', nm = S.m ? 'số lượng' : 'năng lượng';
      lb.forEach((l, i) => { l.on = i < S.n; l.el.textContent = LV[i][0] + ': ' + LV[i][1 + S.m].toLocaleString('vi-VN') + u; });
      lead(hud, paint, S, [['Tháp năng lượng', () => S.m = 0, S.m ? '' : 'on'], ['Tháp số lượng', () => S.m = 1, S.m ? 'on' : '']], 'Chuỗi thức ăn: cỏ → thỏ → rắn → đại bàng',
        `Mỗi tầng của tháp là một bậc dinh dưỡng, bề rộng ứng với ${nm} của bậc đó. <b>Dự đoán: càng lên bậc cao, ${nm} tăng hay giảm? Vì sao chuỗi thức ăn thường không dài quá 4 – 5 mắt xích?</b>`,
        S.m ? 'Số lượng cá thể <b>giảm mạnh</b> qua mỗi bậc: rất nhiều cây cỏ mới nuôi được một ít thỏ, nhiều thỏ mới nuôi được một con đại bàng. Vì vậy sinh vật ở bậc cao thường ít và dễ bị ảnh hưởng khi các bậc dưới suy giảm.' : 'Năng lượng <b>giảm dần</b> qua mỗi bậc: phần lớn năng lượng sinh vật nhận được bị tiêu hao qua hô hấp, tỏa nhiệt, chất thải; chỉ khoảng một phần mười được tích lũy và chuyển lên bậc trên. Lên tới bậc 4, 5 thì năng lượng còn lại quá ít, nên chuỗi thức ăn không thể kéo dài mãi.',
        [[S.n < 4 ? '▶ Lên bậc tiếp theo' : '↺ Làm lại', () => S.n = S.n < 4 ? S.n + 1 : 1, 'pri']]);
    }
    ctx.view([0, 5, 23], [0, 2.4, 0], { min: 6, max: 60 });
    ui.title(P, 'Tháp sinh thái', 'KHTN 8 · Hệ sinh thái');
    ui.p(P, '<b>Tháp sinh thái</b> gồm các hình chữ nhật xếp chồng lên nhau, mỗi hình biểu thị một bậc dinh dưỡng: sinh vật sản xuất ở đáy, sinh vật tiêu thụ ở các tầng trên.');
    ui.note(P, 'Các con số là số minh họa cho một đồng cỏ; tỉ lệ khoảng 10% giữa hai bậc liền nhau chỉ là giá trị ước lượng thường dùng. Bề rộng các tầng được vẽ theo tỉ lệ thu gọn.');
    Lab.details(P, ANS, 'Năng lượng: 10 000 → 1 000 → 100 → 10 kJ. Số lượng: 50 000 → 2 000 → 120 → 2 cá thể.<br>Sinh vật phân giải (vi khuẩn, nấm) phân giải xác và chất thải của mọi bậc, trả chất vô cơ lại cho môi trường: vật chất được quay vòng, còn năng lượng thì truyền một chiều và hao hụt dần.');
    paint();
    return { hudOnly: true, update(dt) { bx.forEach((b, i) => { A.s[i] = lerp(A.s[i], i < S.n ? 1 : 0, Math.min(dt * 5, 1)); b.visible = A.s[i] > 0.02; b.scale.set(A.s[i], 1, 1); }); } };
  },
});

/* ---------- Tai và sự thu nhận âm thanh ---------- */
Lab.register({
  id: 'tai-thu-nhan-am', subject: 'khtn', group: 'KHTN 8 · Hệ thần kinh và các giác quan', icon: '👂', title: 'Tai và âm thanh', desc: 'Sóng âm qua ống tai làm rung màng nhĩ, chuỗi xương tai, tới ốc tai rồi theo dây thần kinh về não',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { on: false, loud: false, show: false }, Y = 4.2, skin = 0xe8b89a;
    root.add(Lab.box(18, 0.3, 5, M(0x39456b, 0.8), 0, 0.15, 0, 0.04));
    const pin = new T.Mesh(new T.TorusGeometry(1.5, 0.4, 14, 32), M(skin, 0.7)); pin.rotation.y = Math.PI / 2; pin.position.set(-7, Y, 0); pin.scale.set(1, 1.25, 1);
    const canal = Lab.cyl(0.62, 4.2, tm(skin, 0.4), -4.7, Y, 0, 24); canal.rotation.z = Math.PI / 2;
    const drum = Lab.cyl(0.62, 0.07, M(0xf6ecd0, 0.5), -2.6, Y, 0, 24); drum.rotation.z = Math.PI / 2;
    const bones = [-2.0, -1.35, -0.7].map((x, k) => { const b = Lab.box(0.5, 0.22, 0.22, M(0xf7f3e6, 0.5), x, Y + (k === 1 ? 0.18 : 0), 0, 0.06); b.rotation.z = k === 1 ? -0.5 : 0.3; b.x0 = x; return b; });
    const sp = []; for (let i = 0; i <= 60; i++) { const a = i / 60 * 4.6 * Math.PI, r = 1.45 - a * 0.085; sp.push(V(1.5 + r * Math.cos(a + Math.PI), Y + r * Math.sin(a + Math.PI), 0)); }
    const cm = new T.MeshStandardMaterial({ color: 0x9a7fd0, roughness: 0.5, emissive: 0xb090ff, emissiveIntensity: 0 }), coch = Lab.tube(sp, 0.3, cm, 120);
    const nerve = Lab.tube([V(2.6, Y + 0.4, 0), V(4.4, Y + 1.0, 0), V(6.2, Y + 1.2, 0), V(7.8, Y + 2.0, 0)], 0.14, M(0xe6c84a, 0.5), 30);
    const sig = new T.Mesh(new T.SphereGeometry(0.26, 14, 10), new T.MeshBasicMaterial({ color: 0xfff27a }));
    const rings = Array.from({ length: 5 }, (_, k) => { const m = new T.Mesh(new T.TorusGeometry(0.42, 0.04, 6, 24), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.8 })); m.rotation.y = Math.PI / 2; m.k = k; return m; });
    root.add(pin, canal, drum, ...bones, coch, nerve, sig, ...rings);
    ctx.label('Tai ngoài', V(-5.6, 6.6, 0)); ctx.label('Tai giữa', V(-1.4, 6.0, 0)); ctx.label('Tai trong (ốc tai)', V(2.4, 2.4, 0)); ctx.label('Màng nhĩ', V(-2.6, 2.7, 0)); ctx.label('Về não', V(7.8, 7.0, 0));
    const lbR = ctx.label('', V(0, 8.0, 0), 'red'); lbR.pri = 4;
    function paint() {
      lead(hud, paint, S, [['Âm vừa phải', () => S.loud = false, S.loud ? '' : 'on'], ['Âm rất to', () => S.loud = true, S.loud ? 'on' : '']], 'Tai thu nhận âm thanh như thế nào?',
        'Một âm thanh truyền tới tai. <b>Dự đoán: sóng âm lần lượt đi qua những bộ phận nào? Ở đâu thì dao động được đổi thành tín hiệu thần kinh?</b>',
        'Vành tai hứng sóng âm → ống tai dẫn vào → <b>màng nhĩ rung</b> → chuỗi xương tai truyền và khuếch đại rung động → <b>ốc tai</b> (tai trong) có tế bào thụ cảm âm thanh, đổi rung động thành xung thần kinh → dây thần kinh thính giác → <b>não</b> cho ta cảm giác về âm thanh.' + (S.loud ? ' Âm quá to làm màng nhĩ rung rất mạnh, lâu dài gây tổn thương tế bào thụ cảm, giảm thính lực: không nghe tai nghe quá to, quá lâu; che tai khi ở nơi ồn.' : ''),
        [[S.on ? '⏸ Tắt âm thanh' : '🔊 Phát âm thanh', () => S.on = !S.on, 'pri']]);
    }
    ctx.view([0, 5, 25], [0, 2.8, 0], { min: 6, max: 60 });
    ui.title(P, 'Tai và sự thu nhận âm thanh', 'KHTN 8 · Hệ thần kinh và các giác quan');
    ui.p(P, 'Tai gồm <b>tai ngoài</b> (vành tai, ống tai), <b>tai giữa</b> (màng nhĩ, chuỗi xương tai) và <b>tai trong</b> (ốc tai). Hình vẽ là sơ đồ đơn giản, không đúng tỉ lệ.');
    ui.note(P, 'Liên hệ Vật lí: âm thanh là dao động truyền trong không khí; âm càng to thì biên độ dao động càng lớn.');
    Lab.details(P, ANS, 'Đường đi: vành tai → ống tai → màng nhĩ → chuỗi xương tai → ốc tai → dây thần kinh thính giác → não.<br>Vệ sinh tai: không dùng vật nhọn ngoáy tai, giữ tai khô sạch, tránh tiếng ồn lớn kéo dài, chữa sớm viêm mũi họng để phòng viêm tai giữa.');
    paint();
    return { hudOnly: true, update(dt, time) {
      const a = S.on ? (S.loud ? 2.4 : 1) : 0, w = Math.sin(time * 26);
      rings.forEach(m => { m.visible = S.on; const f = (time * 0.35 + m.k / 5) % 1; m.position.set(-9.4 + f * 6.6, Y, 0); m.material.opacity = 0.85 * (1 - f * 0.4); m.scale.setScalar(S.loud ? 1.3 : 1); });
      drum.position.x = -2.6 + 0.07 * a * w; bones.forEach((b, k) => b.position.x = b.x0 + 0.06 * a * Math.sin(time * 26 - k * 0.6));
      cm.emissiveIntensity = S.on ? 0.35 * a * (0.6 + 0.4 * Math.sin(time * 8)) : 0; sig.visible = S.on; if (S.on) sig.position.copy(nerve.curve.getPoint((time * 0.9) % 1));
      lbR.el.textContent = !S.on ? 'Yên lặng' : S.loud ? 'Âm rất to: màng nhĩ rung mạnh' : 'Màng nhĩ rung theo sóng âm';
    } };
  },
});

/* ---------- Thực hành đo huyết áp ---------- */
Lab.register({
  id: 'do-huyet-ap', subject: 'khtn', group: 'KHTN 8 · Máu và tuần hoàn', icon: '🩺', title: 'Đo huyết áp', desc: 'Bơm vòng bít rồi xả hơi từ từ: tiếng đập đầu tiên và cuối cùng cho huyết áp tâm thu, tâm trương',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { who: 0, ph: 0, show: false }, A = { p: 0, sys: null, dia: null }, Y = 3.2;
    const WHO = [['Người A', 120, 80], ['Người B', 150, 95], ['Người C', 95, 60]], rot = m => { m.rotation.z = Math.PI / 2; return m; };
    root.add(Lab.box(17, 0.3, 5, M(0x39456b, 0.8), 0, 0.15, 0, 0.04), rot(Lab.cyl(0.9, 13, M(0xe8b89a, 0.7), 0, Y, 0, 28)), rot(Lab.cyl(0.16, 13, M(0xc8202f, 0.5), 0, Y, 0.86, 12)));
    const cuff = rot(Lab.cyl(1.15, 3.2, M(0x2b3f7a, 0.7), -2.4, Y, 0, 28)), st = Lab.cyl(0.45, 0.2, Lab.mat.metal(0xcfd5dd, 0.4), 0.2, Y, 1.05, 20); st.rotation.x = Math.PI / 2;
    root.add(cuff, st, Lab.tube([V(-2.4, Y + 1.2, 0), V(-1.5, 5.6, 0), V(2.5, 6.4, 0), V(4.4, 6.0, 0)], 0.09, M(0x1d2540, 0.5), 30));
    const g = new T.Group(); g.position.set(5.6, 5.8, 0); g.add(Lab.box(2.6, 2.4, 0.6, M(0x2b3350, 0.6), 0, 0, 0, 0.08)); const face = new T.Mesh(new T.CircleGeometry(1.0, 32), new T.MeshBasicMaterial({ color: 0xffffff })); face.position.z = 0.31; g.add(face);
    for (let k = 0; k <= 10; k++) { const a = lerp(2.3, -2.3, k / 10), t = Lab.box(0.03, 0.16, 0.02, M(0x2b3350, 0.5), 0, 0, 0, 0.004); t.position.set(-Math.sin(a) * 0.86, Math.cos(a) * 0.86, 0.32); t.rotation.z = a; g.add(t); }
    const nd = new T.Group(); nd.position.z = 0.34; nd.add(Lab.box(0.05, 0.82, 0.03, M(0xd33a3a, 0.5), 0, 0.41, 0, 0.005)); g.add(nd); root.add(g);
    const dots = Array.from({ length: 16 }, (_, k) => { const m = new T.Mesh(new T.SphereGeometry(0.11, 8, 6), new T.MeshBasicMaterial({ color: 0xffb0a8 })); m.ph = k / 16; root.add(m); return m; });
    const lbP = ctx.label('', V(5.6, 7.6, 0), 'red'), lbS = ctx.label('', V(0.2, 1.5, 0)), lbR = ctx.label('', V(-2.4, 5.3, 0)); lbP.pri = lbR.pri = 4; ctx.label('Vòng bít', V(-4.6, 4.9, 0));
    const reset = () => { S.ph = 0; A.p = 0; A.sys = A.dia = null; };
    function paint() {
      const w = WHO[S.who], hi = w[1] >= 140 || w[2] >= 90, lo = w[1] < 100;
      lead(hud, paint, S, WHO.map((p, k) => [p[0], () => { S.who = k; reset(); S.show = false; }, S.who === k ? 'on' : '']), 'Đo huyết áp cho ' + w[0],
        'Quấn vòng bít quanh cánh tay, đặt ống nghe lên động mạch ở khuỷu tay. Bơm hơi cho đến khi không còn nghe mạch đập, rồi xả hơi từ từ. <b>Dự đoán: đọc số ở thời điểm nào thì được huyết áp tâm thu, thời điểm nào được huyết áp tâm trương?</b>',
        `Khi áp suất vòng bít lớn hơn huyết áp, động mạch bị ép kín: im lặng. Xả hơi tới lúc nghe <b>tiếng đập đầu tiên</b>: đó là <b>huyết áp tâm thu</b> (${w[1]} mmHg, lúc tim co). Tiếp tục xả tới lúc <b>tiếng đập mất hẳn</b>: đó là <b>huyết áp tâm trương</b> (${w[2]} mmHg, lúc tim dãn). Kết quả ${w[1]}/${w[2]} mmHg: ` + (hi ? '<b>cao hơn bình thường</b>, nếu đo nhiều lần vẫn từ 140/90 trở lên là tăng huyết áp, cần đi khám.' : lo ? '<b>thấp hơn bình thường</b>, dễ hoa mắt, chóng mặt; nên đi khám nếu kéo dài.' : '<b>bình thường</b> (khoảng 120/80 mmHg).'),
        [[S.ph === 0 ? '🎈 Bơm vòng bít' : S.ph === 1 ? '💨 Xả hơi từ từ' : '↺ Đo lại', () => { if (S.ph === 0) S.ph = 1; else if (S.ph === 1 && A.p > 170) S.ph = 2; else if (S.ph >= 2) reset(); }, 'pri']]);
    }
    ctx.view([0, 5, 24], [0, 2.6, 0], { min: 6, max: 60 });
    ui.title(P, 'Thực hành đo huyết áp', 'KHTN 8 · Máu và tuần hoàn');
    ui.p(P, '<b>Huyết áp</b> là áp lực của máu lên thành mạch. Ngồi nghỉ 5 phút trước khi đo, tay đặt ngang tim, không nói chuyện trong lúc đo.');
    ui.note(P, 'Mô phỏng cách đo bằng huyết áp kế đồng hồ và ống nghe. Máy đo điện tử làm các bước này tự động. Chỉ số của ba người là số minh họa; chỉ bác sĩ mới kết luận được bệnh.');
    Lab.details(P, ANS, 'Người A: 120/80 mmHg, bình thường.<br>Người B: 150/95 mmHg, cao.<br>Người C: 95/60 mmHg, thấp.<br>Phòng tăng huyết áp: ăn nhạt, hạn chế mỡ động vật, không hút thuốc, vận động đều, giữ cân nặng hợp lí.');
    paint();
    return { hudOnly: true, update(dt, time) {
      const w = WHO[S.who];
      if (S.ph === 1) A.p = Math.min(A.p + dt * 90, 180);
      if (S.ph === 2) { A.p -= dt * 13; if (A.sys === null && A.p <= w[1]) A.sys = w[1]; if (A.dia === null && A.p <= w[2]) A.dia = w[2]; if (A.p <= 40) { A.p = 40; S.ph = 3; paint(); } }
      const sc = 1 + 0.2 * A.p / 180; cuff.scale.set(sc, 1, sc); nd.rotation.z = lerp(2.3, -2.3, clamp(A.p / 300));
      const closed = A.p > w[1], beat = !closed && A.p > w[2], pulse = Math.sin(time * 7.5) > 0.2;
      dots.forEach(m => { const f = (time * 0.25 + m.ph) % 1, x = -6.3 + f * 12.6, down = x > -0.8; m.position.set(x, Y, 1.02); m.visible = !down || (!closed && (!beat || pulse)); });
      st.scale.setScalar(beat && pulse ? 1.18 : 1);
      lbP.el.textContent = 'Áp suất vòng bít: ' + Math.round(A.p) + ' mmHg'; lbS.el.textContent = S.ph === 0 ? 'Ống nghe' : closed ? 'Im lặng: động mạch bị ép kín' : beat ? 'Thình… thịch… (nghe tiếng đập)' : 'Tiếng đập đã mất: máu chảy đều';
      lbR.on = A.sys !== null; lbR.el.textContent = 'Tâm thu: ' + A.sys + (A.dia !== null ? ' · Tâm trương: ' + A.dia : '') + ' mmHg';
    } };
  },
});
})();
