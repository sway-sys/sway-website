/* KHTN 8 – Lý (3): áp suất khí quyển, tác dụng của dòng điện, năng lượng nhiệt và nội năng */
(function () {
'use strict';
const T = THREE, { V, clamp, smooth, lerp } = Lab.u, ui = Lab.ui, lead = Lab.lead, hS = Lab.hSlider, M = Lab.mat.matte;
const ANS = '▸ Đáp án cho giáo viên (bấm để mở)', fm = (x, n = 1) => x.toFixed(n).replace('.', ','), tc = new T.Color();
const tabs = (S, names, fn) => names.map((n, k) => [n, () => { if (S.tab !== k) { S.tab = k; S.show = false; fn(); } }, k === S.tab ? 'on' : '']);

/* ---------- Áp suất khí quyển ---------- */
Lab.register({
  id: 'ap-suat-khi-quyen', subject: 'khtn', group: 'KHTN 8 · Áp suất', icon: '🌍', title: 'Áp suất khí quyển', desc: 'Cốc nước úp ngược không đổ; ống Torricelli ở các độ cao khác nhau',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, G = [new T.Group(), new T.Group()]; root.add(G[0], G[1]);
    const S = { tab: 0, flip: false, paper: true, alt: 0, show: false }, A = { k: 0, f: 0, h: 760 };
    /* 0: cốc nước úp ngược */
    const gg = new T.Group(); gg.position.y = 4.2; G[0].add(gg); const cup = Lab.beaker(1.3, 3.2); cup.position.y = -1.6; gg.add(cup);
    const wl = new Lab.Liquid(cup.profile, 0x6fb6f0, 0.6); wl.set(0.06, 3.14); cup.add(wl.mesh); const paper = Lab.box(3.3, 0.05, 3.3, M(0xfdfbf2, 0.9), 0, 1.63, 0, 0.01); gg.add(paper);
    const fall = Lab.stream(G[0], 0x6fb6f0, 0.7), arr = [-0.7, 0, 0.7].map(x => { const g = new T.Group(); g.add(Lab.cyl(0.05, 0.9, M(0xffd040, 0.5), 0, 0.45, 0, 8)); const c = new T.Mesh(new T.ConeGeometry(0.16, 0.36, 12), M(0xffd040, 0.5)); c.position.y = 1.05; g.add(c); g.position.set(x, 1.1, 0); G[0].add(g); return g; });
    G[0].add(Lab.box(8, 0.2, 5, M(0x39456b, 0.8), 0, 0.1, 0, 0.04)); const lb0 = ctx.label('', V(3.6, 2.2, 0), 'red'); lb0.pri = 4;
    /* 1: ống Torricelli */
    const U = 0.009; G[1].add(Lab.box(5, 1.2, 3.4, Lab.mat.glass(0.3), 0, 0.6, 0, 0.05), Lab.box(4.8, 0.8, 3.2, Lab.mat.metal(0xb9c0cc, 0.25), 0, 0.5, 0, 0.03));
    const tube = Lab.vessel([[0, 0], [0.2, 0], [0.2, 9.4], [0.001, 9.6]], { rim: false }); tube.position.y = 0.3; G[1].add(tube);
    const hg = Lab.cyl(0.17, 1, Lab.mat.metal(0xb9c0cc, 0.25), 0, 0, 0, 16); G[1].add(hg);
    for (let v = 0; v <= 1000; v += 100) { const s = Lab.textSprite(String(v), { size: 0.34 }); s.position.set(1.15, 0.9 + v * U, 0); G[1].add(s, Lab.box(0.34, 0.025, 0.025, M(0xffffff, 0.5), 0.5, 0.9 + v * U, 0, 0.005)); }
    const lb1 = ctx.label('', V(-2.6, 7, 0), 'red'), lbV = ctx.label('Chân không', V(-1.6, 9.4, 0)), lbU = ctx.label('Thước chia mm', V(2.9, 5, 0)); lb1.pri = 4;
    const view = () => S.tab ? ctx.view([0, 6, 19], [0, 3.8, 0], { min: 6, max: 50 }) : ctx.view([0, 5, 15], [0, 2.6, 0], { min: 5, max: 40 });
    function paint() {
      const chips = tabs(S, ['Cốc nước úp ngược', 'Ống Torricelli'], () => { S.flip = false; S.paper = true; view(); });
      if (S.tab === 0) lead(hud, paint, S, chips, 'Cốc đầy nước đậy bằng tờ giấy',
        'Đậy tờ giấy lên miệng cốc đầy nước rồi lật úp cốc. <b>Dự đoán: nước có đổ ra không? Cái gì giữ tờ giấy lại?</b>',
        'Nước không đổ: không khí bên dưới đẩy tờ giấy lên với áp lực lớn hơn trọng lượng của nước trong cốc. Trái Đất được bao bọc bởi lớp không khí dày, lớp khí này gây ra <b>áp suất khí quyển</b> tác dụng lên mọi vật <b>theo mọi phương</b>.',
        [[S.flip ? '↩ Lật ngửa lại' : '🔄 Lật úp cốc', () => { S.flip = !S.flip; S.paper = true; }, 'pri'], S.flip && S.paper && ['✋ Rút tờ giấy ra', () => S.paper = false]]);
      else lead(hud, paint, S, chips, 'Ống thủy tinh dài 1 m úp trong chậu thủy ngân',
        'Cột thủy ngân trong ống không tụt hết mà dừng ở một độ cao nhất định. <b>Dự đoán: mang dụng cụ này lên đỉnh núi cao thì cột thủy ngân dâng lên hay tụt xuống? Vì sao?</b>',
        'Áp suất khí quyển ép lên mặt thủy ngân trong chậu, cân bằng với áp suất của cột thủy ngân trong ống. Ở mực nước biển cột cao khoảng <b>760 mm</b> (≈ 101 300 Pa). <b>Càng lên cao</b> không khí càng loãng nên áp suất khí quyển <b>càng giảm</b>, cột thủy ngân tụt xuống.',
        [], hS('Độ cao so với mực nước biển', 0, 9000, 250, S.alt, v => S.alt = v, v => v + ' m'));
    }
    ui.title(P, 'Áp suất khí quyển', 'KHTN 8 · Áp suất');
    ui.p(P, '<b>Cốc nước úp ngược:</b> thí nghiệm dễ làm ngay tại lớp. <b>Ống Torricelli:</b> đo áp suất khí quyển bằng độ cao cột thủy ngân.');
    ui.note(P, 'Độ cao cột thủy ngân theo độ cao địa hình được tính bằng công thức gần đúng. Thủy ngân độc, thí nghiệm này chỉ xem mô phỏng.');
    Lab.details(P, ANS, '<b>Rút tờ giấy ra:</b> không khí lọt vào, nước đổ xuống.<br><b>Một số mốc:</b> mực nước biển 760 mm · Đà Lạt (1500 m) khoảng 630 mm · đỉnh Fansipan (3143 m) khoảng 510 mm · đỉnh Everest (8849 m) khoảng 250 mm.<br><b>Liên hệ:</b> ù tai khi đi máy bay hoặc lên đèo cao, giác mút dính tường, ống hút nước, bình xịt.');
    view(); paint();
    return { hudOnly: true, update(dt, time) {
      G.forEach((g, k) => g.visible = k === S.tab); lb0.on = S.tab === 0 && A.k > 0.95; lb1.on = lbV.on = lbU.on = S.tab === 1;
      if (S.tab === 0) {
        A.k += clamp((S.flip ? 1 : 0) - A.k, -dt * 0.8, dt * 0.8); gg.rotation.z = Math.PI * smooth(A.k);
        const out = !S.paper && A.k > 0.95; A.f = out ? clamp(A.f + dt * 0.5) : A.k < 0.05 ? 0 : A.f; paper.visible = S.paper || A.k < 0.95;
        wl.set(0.06 + 3.08 * A.f, 3.14); fall.put(0, out && A.f < 1 ? 2.6 : 0, 0.2, 0, 0.9 * (1 - A.f) + 0.1);
        arr.forEach((a, k) => { a.visible = A.k > 0.95 && S.paper; a.position.y = 1.0 + 0.12 * Math.sin(time * 4 + k); });
        lb0.el.textContent = S.paper ? 'Áp suất khí quyển đẩy lên' : 'Không khí lọt vào, nước đổ';
      } else {
        const tg = 760 * Math.exp(-S.alt / 8000); A.h += clamp(tg - A.h, -dt * 260, dt * 260); const L = A.h * U + 0.6;
        hg.scale.y = L; hg.position.y = 0.3 + L / 2; lb1.anchor = V(-2.6, 0.9 + A.h * U, 0); lb1.el.textContent = 'h = ' + Math.round(A.h) + ' mm ≈ ' + Math.round(A.h * 133.3 / 100) * 100 + ' Pa';
      }
    } };
  },
});

/* ---------- Tác dụng của dòng điện ---------- */
Lab.register({
  id: 'tac-dung-dong-dien', subject: 'khtn', group: 'KHTN 8 · Tác dụng của dòng điện', icon: '🔌', title: 'Tác dụng dòng điện', desc: 'Tác dụng nhiệt, phát sáng, từ, hóa học và sinh lí',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, G = [0, 1, 2, 3, 4].map(() => { const g = new T.Group(); root.add(g); return g; });
    const S = { tab: 0, on: false, rev: false, show: false }, A = { k: 0, t: 0 }, wm = M(0xd0342c, 0.5), wk = M(0x2a2f3a, 0.5);
    root.add(Lab.box(15, 0.2, 5.6, M(0x39456b, 0.8), 0, 0.1, 0, 0.04), Lab.cyl(0.55, 1.6, M(0x2f8f5a, 0.5), -6, 1.0, 0, 24), Lab.cyl(0.2, 0.2, Lab.mat.metal(0xd8dde6, 0.3), -6, 1.9, 0, 12));
    root.add(Lab.tube([V(-6, 2, 0), V(-6, 4.4, 0), V(-2.2, 4.4, 0)], 0.07, wm, 24), Lab.tube([V(2.2, 4.4, 0), V(3.2, 4.4, 0)], 0.07, wk, 6), Lab.tube([V(4.6, 4.4, 0), V(6, 4.4, 0), V(6, 0.3, 0), V(-6, 0.3, 0)], 0.07, wk, 32));
    const sw = new T.Group(); sw.position.set(3.2, 4.4, 0); sw.add(Lab.box(1.5, 0.1, 0.22, Lab.mat.metal(0xd8a23a, 0.3), 0.75, 0, 0, 0.02)); root.add(sw, Lab.cyl(0.13, 0.26, Lab.mat.metal(0xd8dde6, 0.3), 3.2, 4.4, 0, 10), Lab.cyl(0.13, 0.26, Lab.mat.metal(0xd8dde6, 0.3), 4.6, 4.4, 0, 10));
    const lbP = ctx.label('Pin', V(-7.2, 1.2, 0)), lbS = ctx.label('Công tắc', V(3.9, 5.4, 0)), lbR = ctx.label('', V(0, 6.6, 0), 'red'); lbR.pri = 4;
    /* 0: nhiệt */
    const hm = new T.MeshStandardMaterial({ color: 0x8f98a8, roughness: 0.4, metalness: 0.6, emissive: 0xff3a10, emissiveIntensity: 0 }), zz = []; for (let k = 0; k <= 22; k++) zz.push(V(-2.2 + k * 0.2, 4.4 + (k === 0 || k === 22 ? 0 : (k % 2 ? 0.45 : -0.45)), 0)); G[0].add(Lab.tube(zz, 0.07, hm, 120));
    /* 1: phát sáng – đèn LED */
    const lm = new T.MeshStandardMaterial({ color: 0xe86a6a, roughness: 0.3, emissive: 0xff2020, emissiveIntensity: 0, transparent: true, opacity: 0.92 }), led = new T.Mesh(new T.SphereGeometry(0.75, 28, 20), lm); led.position.set(0, 4.9, 0); led.scale.y = 1.3;
    G[1].add(led, Lab.cyl(0.8, 0.25, M(0xe86a6a, 0.4), 0, 4.3, 0, 28), Lab.tube([V(-2.2, 4.4, 0), V(-0.3, 4.2, 0)], 0.06, wm, 6), Lab.tube([V(0.3, 4.2, 0), V(2.2, 4.4, 0)], 0.06, wk, 6));
    const sp = Lab.textSprite('+', { size: 0.6 }), sn = Lab.textSprite('–', { size: 0.6 }); G[1].add(sp, sn);
    /* 2: từ – nam châm điện */
    G[2].add(Lab.cyl(0.38, 3.0, Lab.mat.metal(0x7d8590, 0.5), 0, 3.3, 0, 20), Lab.tube([V(-2.2, 4.4, 0), V(-0.5, 4.4, 0)], 0.06, wm, 6), Lab.tube([V(0.5, 2.2, 0), V(2.2, 2.6, 0), V(2.2, 4.4, 0)], 0.06, wk, 12));
    for (let k = 0; k < 9; k++) { const t = new T.Mesh(new T.TorusGeometry(0.46, 0.07, 8, 28), M(0xc8763a, 0.4)); t.rotation.x = Math.PI / 2; t.position.set(0, 2.2 + k * 0.275, 0); G[2].add(t); }
    const nails = Array.from({ length: 12 }, (_, k) => { const m = Lab.cyl(0.05, 0.8, Lab.mat.metal(0xd8dde6, 0.25), 0, 0, 0, 6), a = k * 2.399; m.home = V(1.5 * Math.cos(a) * (0.4 + (k % 3) * 0.3), 0.26, 1.2 * Math.sin(a) * (0.4 + (k % 3) * 0.3)); m.up = V(0.3 * Math.cos(a), 1.4 - (k % 2) * 0.1, 0.3 * Math.sin(a)); m.k = 0; G[2].add(m); return m; });
    /* 3: hóa học – mạ đồng */
    const bk = Lab.beaker(2.0, 3.4); bk.position.y = 0.2; G[3].add(bk); const lq = new Lab.Liquid(bk.profile, 0x2f7fe0, 0.6); lq.set(0.06, 2.6); bk.add(lq.mesh);
    const cat = new T.MeshStandardMaterial({ color: 0x2a2f3a, roughness: 0.6 }); G[3].add(Lab.cyl(0.2, 4.0, M(0x2a2f3a, 0.6), -1, 2.5, 0, 14), Lab.cyl(0.2, 4.0, cat, 1, 2.5, 0, 14), Lab.tube([V(-2.2, 4.4, 0), V(-1, 4.5, 0)], 0.06, wm, 6), Lab.tube([V(1, 4.5, 0), V(2.2, 4.4, 0)], 0.06, wk, 6));
    /* 4: sinh lí – bắp cơ co khi có dòng điện */
    const mus = new T.Mesh(new T.SphereGeometry(1, 28, 20), M(0xd9777a, 0.6)); mus.position.set(0, 4.4, 0); G[4].add(mus, Lab.tube([V(-2.2, 4.4, 0), V(-0.9, 4.4, 0)], 0.06, wm, 6), Lab.tube([V(0.9, 4.4, 0), V(2.2, 4.4, 0)], 0.06, wk, 6));
    const TXT = [
      ['Nhiệt', 'Dây điện trở nối với pin', '<b>Dự đoán: đóng công tắc một lúc, sợi dây thay đổi thế nào?</b>', 'Sợi dây <b>nóng lên</b>, đến nhiệt độ cao thì phát sáng. Dòng điện chạy qua vật dẫn làm vật dẫn nóng lên: đó là <b>tác dụng nhiệt</b>. Ứng dụng: bàn là, bếp điện, ấm điện, cầu chì.'],
      ['Phát sáng', 'Đèn LED nối với pin', '<b>Dự đoán: đóng công tắc thì đèn LED sáng. Đảo hai cực của pin thì đèn còn sáng không?</b>', 'Dòng điện làm đèn LED <b>phát sáng</b> dù đèn hầu như không nóng: đó là <b>tác dụng phát sáng</b>. Đèn LED chỉ cho dòng điện đi qua <b>theo một chiều</b>, nên đảo cực pin thì đèn không sáng.'],
      ['Từ', 'Cuộn dây quấn quanh lõi sắt', '<b>Dự đoán: đóng công tắc thì các đinh sắt ra sao? Ngắt công tắc thì sao?</b>', 'Cuộn dây có dòng điện chạy qua hút được đinh sắt, giống một nam châm: đó là <b>tác dụng từ</b>. Ngắt điện thì hết hút. Ứng dụng: nam châm điện, chuông điện, động cơ điện.'],
      ['Hóa học', 'Hai thỏi than nhúng trong dung dịch copper(II) sulfate', '<b>Dự đoán: sau vài phút có dòng điện chạy qua, thỏi than nào đổi màu? Màu gì?</b>', 'Thỏi than nối với <b>cực âm</b> của pin được phủ một lớp <b>đồng màu đỏ</b>. Dòng điện đi qua dung dịch làm biến đổi chất: đó là <b>tác dụng hóa học</b>. Ứng dụng: mạ điện, tinh luyện kim loại.'],
      ['Sinh lí', 'Một bắp cơ (mô phỏng thí nghiệm với cơ đùi ếch) nối vào mạch', '<b>Dự đoán: đóng công tắc thì bắp cơ thay đổi thế nào? Vì sao điện giật lại nguy hiểm?</b>', 'Có dòng điện đi qua, bắp cơ <b>co lại</b>: đó là <b>tác dụng sinh lí</b>. Dòng điện qua cơ thể người làm cơ co giật, có thể làm tim ngừng đập, ngạt thở. Ứng dụng trong y học: máy sốc tim, châm cứu điện. An toàn: không chạm vào dây điện hở, không dùng thiết bị điện khi tay ướt.'],
    ];
    function paint() {
      const t = TXT[S.tab];
      lead(hud, paint, S, tabs(S, TXT.map(x => x[0]), () => { S.on = S.rev = false; A.t = 0; }), t[1], t[2], t[3], [[S.on ? '⏻ Ngắt công tắc' : '⚡ Đóng công tắc', () => S.on = !S.on, 'pri'], S.tab === 1 && ['🔁 Đảo cực pin', () => S.rev = !S.rev]]);
    }
    ctx.view([0, 5.5, 18], [0, 2.6, 0], { min: 6, max: 45 });
    ui.title(P, 'Tác dụng của dòng điện', 'KHTN 8 · Tác dụng của dòng điện');
    ui.p(P, 'Cùng một mạch điện gồm pin và công tắc, lần lượt thay dụng cụ ở giữa để thấy các tác dụng của dòng điện.');
    ui.note(P, 'Thời gian đã được rút ngắn (mạ đồng thật cần vài phút).');
    Lab.details(P, ANS, 'Chương trình yêu cầu bốn tác dụng cơ bản: nhiệt, phát sáng, hóa học, sinh lí; tác dụng từ là phần mở rộng (liên hệ chuông điện, rơ le).<br>Quy ước: dòng điện trong mạch đi từ cực dương qua dây dẫn và các dụng cụ điện tới cực âm của nguồn.');
    paint();
    return { hudOnly: true, update(dt, time) {
      G.forEach((g, k) => g.visible = k === S.tab); A.k += clamp((S.on ? 1 : 0) - A.k, -dt * 5, dt * 5); sw.rotation.z = (1 - A.k) * 0.6;
      const flow = S.on && A.k > 0.9; A.t = flow ? A.t + dt : S.tab === 3 ? A.t : Math.max(A.t - dt * 2, 0);
      if (S.tab === 0) { const h = clamp(A.t / 5); hm.emissiveIntensity = h * h * 2.2; lbR.el.textContent = 'Nhiệt độ dây ≈ ' + Math.round(25 + 575 * h) + ' °C'; }
      if (S.tab === 1) { const lit = flow && !S.rev; lm.emissiveIntensity += ((lit ? 2.4 : 0) - lm.emissiveIntensity) * clamp(dt * 8); sp.position.set(S.rev ? -6 : -6.9, S.rev ? 0.5 : 2.2, 0.7); sn.position.set(S.rev ? -6.9 : -6, S.rev ? 2.2 : 0.5, 0.7); lbR.el.textContent = !flow ? 'Mạch hở' : lit ? 'Đèn LED sáng' : 'Đảo cực: đèn không sáng'; }
      if (S.tab === 2) { nails.forEach((m, k) => { m.k = clamp(m.k + (flow ? dt * (1.5 + (k % 4) * 0.4) : -dt * 4)); const q = smooth(m.k); m.position.lerpVectors(m.home, m.up, q); m.rotation.z = lerp(Math.PI / 2, 0, q); m.rotation.y = k; }); lbR.el.textContent = flow ? 'Cuộn dây hút đinh sắt' : 'Không có dòng điện: không hút'; }
      if (S.tab === 3) { const c = clamp(A.t / 8); cat.color.set(0x2a2f3a).lerp(tc.set(0xc8662a), smooth(c)); cat.metalness = 0.6 * c; lbR.el.textContent = c > 0.2 ? 'Lớp đồng bám trên thỏi than nối cực âm' : flow ? 'Dòng điện đang chạy qua dung dịch…' : 'Mạch hở'; }
      if (S.tab === 4) { const q = A.k * (flow ? 1 : 0.0), tw = flow ? 0.04 * Math.sin(time * 30) : 0; mus.scale.set(lerp(1.75, 1.15, q) + tw, lerp(0.42, 0.72, q), lerp(0.42, 0.72, q)); lbR.el.textContent = flow ? 'Bắp cơ co lại' : 'Mạch hở: cơ duỗi'; }
      lbR.on = true;
    } };
  },
});

/* ---------- Năng lượng nhiệt và nội năng ---------- */
Lab.register({
  id: 'nang-luong-nhiet', subject: 'khtn', group: 'KHTN 8 · Năng lượng nhiệt và nội năng', icon: '🌡️', title: 'Năng lượng nhiệt', desc: 'Hạt chuyển động theo nhiệt độ; vật nóng truyền nhiệt cho vật lạnh; đo năng lượng nhiệt',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, G = [new T.Group(), new T.Group()]; root.add(G[0], G[1]);
    const S = { tab: 0, touch: false, heat: false, m: 100, show: false }, A = { Ta: 90, Tb: 10, gap: 1, Q: 0, T: 25 };
    /* 0: hai khối kim loại, mô hình hạt */
    const pg = new T.SphereGeometry(0.22, 14, 10), blocks = [-1, 1].map(s => { const g = new T.Group(); G[0].add(g); const mt = new T.MeshStandardMaterial({ color: 0xff5a3a, roughness: 0.4 }); const ps = []; for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) { const m = new T.Mesh(pg, mt); m.hx = (i - 2) * 0.7; m.hy = 1 + j * 0.7; m.ph = i * 1.7 + j * 2.9; g.add(m); ps.push(m); } g.add(Lab.box(3.6, 3.6, 1.2, Lab.mat.glass(0.18), 0, 2.4, 0, 0.05)); return { g, mt, ps, s, lb: ctx.label('', V(s * 3, 5.2, 0), 'red') }; });
    G[0].add(Lab.box(12, 0.3, 4, M(0x39456b, 0.8), 0, 0.15, 0, 0.04));
    /* 1: đo năng lượng nhiệt */
    const bk = Lab.beaker(1.9, 4.4); bk.position.y = 0.3; G[1].add(bk, Lab.box(9, 0.3, 5, M(0x39456b, 0.8), 0, 0.15, 0, 0.04)); const lq = new Lab.Liquid(bk.profile, 0x6fb6f0, 0.5); bk.add(lq.mesh);
    const hm = new T.MeshStandardMaterial({ color: 0x8f98a8, metalness: 0.6, roughness: 0.4, emissive: 0xff3a10, emissiveIntensity: 0 }), coil = []; for (let k = 0; k <= 60; k++) coil.push(V(0.7 * Math.cos(k * 0.55), 0.6 + k * 0.012, 0.7 * Math.sin(k * 0.55))); G[1].add(Lab.tube(coil, 0.06, hm, 160), Lab.cyl(0.05, 4.4, M(0x2a2f3a, 0.5), 0.7, 3.4, 0, 6), Lab.cyl(0.06, 4.6, Lab.mat.glass(0.5), -0.9, 3.2, 0, 8));
    G[1].add(Lab.box(2.4, 1.5, 1.6, M(0x2b3350, 0.6), 4.4, 1.05, 0, 0.08)); const lbQ = ctx.label('', V(4.4, 2.4, 0), 'red'), lbT = ctx.label('', V(-2.6, 5.4, 0), 'red'), lbJ = ctx.label('Joulemeter', V(4.4, 0.3, 1.4)); lbQ.pri = lbT.pri = 4;
    const view = () => S.tab ? ctx.view([0, 6, 17], [1, 2.2, 0], { min: 5, max: 45 }) : ctx.view([0, 5, 17], [0, 2.2, 0], { min: 5, max: 45 });
    function reset() { A.Ta = 90; A.Tb = 10; S.touch = S.heat = false; A.Q = 0; A.T = 25; }
    function paint() {
      const chips = tabs(S, ['Nội năng và truyền nhiệt', 'Đo năng lượng nhiệt'], () => { reset(); view(); });
      if (S.tab === 0) lead(hud, paint, S, chips, 'Hai khối đồng giống nhau: 90 °C và 10 °C',
        'Các quả cầu là mô hình những hạt cấu tạo nên vật. <b>Dự đoán: hạt ở khối nào chuyển động nhanh hơn? Cho hai khối tiếp xúc thì nhiệt độ mỗi khối thay đổi thế nào, đến khi nào thì dừng?</b>',
        'Nhiệt độ càng cao, các hạt chuyển động <b>càng nhanh</b>, <b>nội năng</b> của vật càng lớn. Khi tiếp xúc, <b>năng lượng nhiệt truyền từ vật nóng sang vật lạnh</b> cho tới khi nhiệt độ hai vật <b>bằng nhau</b> (ở đây là 50 °C).',
        [[S.touch ? '↺ Làm lại' : '🤝 Cho hai khối tiếp xúc', () => { if (S.touch) reset(); else S.touch = true; }, 'pri']]);
      else lead(hud, paint, S, chips, 'Đun nước bằng dây đun có joulemeter',
        'Joulemeter đo năng lượng điện đã cấp cho dây đun, coi như bằng năng lượng nhiệt nước nhận được. <b>Dự đoán: để 200 g nước nóng thêm 10 °C cần năng lượng gấp mấy lần so với 100 g nước?</b>',
        'Năng lượng nhiệt nước nhận được <b>tỉ lệ với khối lượng nước</b> và với <b>độ tăng nhiệt độ</b>. Để 1 kg nước nóng thêm 1 °C cần khoảng <b>4200 J</b>. Vậy 100 g nước nóng thêm 10 °C cần 4200 J; 200 g cần 8400 J, gấp đôi.',
        [[S.heat ? '⏻ Tắt dây đun' : '⚡ Bật dây đun', () => S.heat = !S.heat, 'pri'], ['↺ Làm lại', () => { S.heat = false; A.Q = 0; A.T = 25; }]], hS('Khối lượng nước', 100, 500, 100, S.m, v => { S.m = v; A.Q = 0; A.T = 25; }, v => v + ' g'));
    }
    ui.title(P, 'Năng lượng nhiệt và nội năng', 'KHTN 8 · Năng lượng nhiệt và nội năng');
    ui.p(P, '<b>Nội năng và truyền nhiệt:</b> mô hình hạt của hai khối kim loại nóng, lạnh. <b>Đo năng lượng nhiệt:</b> đun nước và đọc joulemeter.');
    ui.note(P, 'Bỏ qua phần năng lượng nhiệt truyền ra môi trường và làm nóng cốc. Chuyển động của hạt được vẽ chậm và to hơn thực tế rất nhiều.');
    Lab.details(P, ANS, '<b>Nội năng</b> của vật = tổng động năng và thế năng của các hạt cấu tạo nên vật.<br><b>Bảng số liệu mẫu:</b> 100 g nước, tăng 10 °C → 4200 J · 200 g, tăng 10 °C → 8400 J · 100 g, tăng 20 °C → 8400 J.<br>Thực tế số đo trên joulemeter luôn lớn hơn một chút vì có hao phí ra môi trường.');
    view(); paint();
    return { hudOnly: true, update(dt, time) {
      G.forEach((g, k) => g.visible = k === S.tab); blocks.forEach(b => b.lb.on = S.tab === 0); lbQ.on = lbT.on = lbJ.on = S.tab === 1;
      if (S.tab === 0) {
        A.gap += clamp((S.touch ? 0 : 1) - A.gap, -dt * 1.5, dt * 1.5); if (S.touch && A.gap < 0.05) { const d = (A.Ta - A.Tb) * clamp(dt * 0.35); A.Ta -= d / 2; A.Tb += d / 2; }
        blocks.forEach(b => { const Tm = b.s < 0 ? A.Ta : A.Tb, amp = 0.04 + 0.2 * Tm / 90, sp = 6 + 22 * Tm / 90; b.g.position.x = b.s * (1.8 + 1.4 * A.gap); b.mt.color.set(0x3a7de0).lerp(tc.set(0xff4a2a), clamp((Tm - 10) / 80));
          b.ps.forEach(m => m.position.set(m.hx + amp * Math.sin(time * sp + m.ph), m.hy + amp * Math.cos(time * sp * 1.13 + m.ph * 2), amp * Math.sin(time * sp * 0.7 + m.ph * 3)));
          b.lb.anchor = V(b.g.position.x, 5.2, 0); b.lb.el.textContent = fm(Tm) + ' °C'; });
      } else {
        if (S.heat && A.T < 90) { A.Q += dt * 1500; A.T = 25 + A.Q / (S.m / 1000 * 4200); } else if (A.T >= 90) S.heat = false;
        lq.set(0.06, 1.2 + S.m / 500 * 2.6); hm.emissiveIntensity = S.heat ? 1.4 + 0.2 * Math.sin(time * 9) : 0; lq.mesh.material.color.set(0x6fb6f0).lerp(tc.set(0xf0907a), clamp((A.T - 25) / 80));
        lbQ.el.textContent = Math.round(A.Q / 10) * 10 + ' J'; lbT.el.textContent = 'Nhiệt độ nước: ' + fm(A.T) + ' °C';
      }
    } };
  },
});
})();
