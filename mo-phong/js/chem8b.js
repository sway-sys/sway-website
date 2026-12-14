/* KHTN 8 – Hóa học (2): mol và tỉ khối, nồng độ dung dịch, acid – base – oxide – muối, phân bón; dùng lại mô phỏng tốc độ phản ứng */
(function () {
'use strict';
const T = THREE, { V, clamp, smooth, lerp } = Lab.u, ui = Lab.ui, lead = Lab.lead, hS = Lab.hSlider, M = Lab.mat.matte;
const ANS = '▸ Đáp án cho giáo viên (bấm để mở)', fm = (x, n = 1) => x.toFixed(n).replace('.', ','), tc = new T.Color();

/* ---------- Mol và tỉ khối chất khí ---------- */
Lab.register({
  id: 'mol-va-ti-khoi', subject: 'khtn', group: 'KHTN 8 · Mol và tỉ khối chất khí', icon: '🔢', title: 'Mol và tỉ khối', desc: 'Một mol các chất nặng bao nhiêu; bóng chứa khí nào bay lên',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, G = [new T.Group(), new T.Group()]; root.add(G[0], G[1]);
    const SUB = [['Sắt', 56, 0x7d8590, 7.1, 'nguyên tử Fe', 0.6], ['Đồng', 64, 0xc8763a, 7.1, 'nguyên tử Cu', 0.6], ['Lưu huỳnh', 32, 0xf2d21b, 15.5, 'nguyên tử S', 0], ['Nước', 18, 0x7fc4f0, 18, 'phân tử H₂O', 0], ['Muối ăn', 58.5, 0xf7f7f2, 27, 'phân tử NaCl', 0]];
    const GAS = [['H₂', 2, 0xf4d35e, -5.4], ['CH₄', 16, 0x8fd19e, -1.8], ['O₂', 32, 0x7fb6f0, 1.8], ['CO₂', 44, 0xb0b6c2, 5.4]];
    const S = { tab: 0, s: 0, n: 1, go: false, show: false }, A = { t: 0 };
    G[0].add(Lab.box(5.4, 0.6, 4.4, M(0x2b3350, 0.6), 0, 0.3, 0, 0.06), Lab.cyl(2.2, 0.12, Lab.mat.metal(0xc3cad6, 0.3), 0, 0.68, 0, 48), Lab.box(2.4, 0.4, 0.1, M(0x10202a, 0.4), 0, 0.3, 2.2, 0.02));
    const bk = Lab.beaker(1.5, 3.4); bk.position.y = 0.74; G[0].add(bk);
    const cm = new T.MeshStandardMaterial({ color: 0x7d8590, roughness: 0.5 }), cont = new T.Mesh(new T.CylinderGeometry(1.4, 1.4, 1, 40), cm); G[0].add(cont);
    const lbM = ctx.label('', V(3.9, 1.3, 1.2), 'red'), lbN = ctx.label('', V(0, 5.2, 0)); lbM.pri = 4;
    const bal = GAS.map(g => { const m = new T.Mesh(new T.SphereGeometry(1.35, 28, 20), new T.MeshStandardMaterial({ color: g[2], roughness: 0.35, transparent: true, opacity: 0.9 })); m.scale.y = 1.15; G[1].add(m); const st = Lab.cyl(0.02, 1.6, M(0xffffff, 0.5), 0, 0, 0, 5); G[1].add(st); return { g, m, st, y: 4, lb: ctx.label(g[0] + ' · M = ' + g[1], V(g[3], 6.3, 0)) }; });
    G[1].add(Lab.box(16, 0.2, 5, M(0x39456b, 0.8), 0, 0.1, 0, 0.04));
    const view = () => S.tab ? ctx.view([0, 5, 22], [0, 3.4, 0], { min: 6, max: 50 }) : ctx.view([0, 6, 19], [0, 1.4, 0], { min: 5, max: 45 });
    function paint() {
      const chips = ['Một mol chất', 'Tỉ khối chất khí'].map((n, k) => [n, () => { if (S.tab !== k) { S.tab = k; S.show = S.go = false; A.t = 0; view(); } }, k === S.tab ? 'on' : '']);
      if (S.tab === 0) { const s = SUB[S.s];
        lead(hud, paint, S, chips.concat(['|'], SUB.map((x, k) => [x[0], () => S.s = k, k === S.s ? 'on' : ''])), 'Cân một lượng chất tính theo mol',
          'Đổi chất nhưng giữ nguyên số mol. <b>Dự đoán: 1 mol sắt và 1 mol nước có cùng khối lượng không? Có cùng số hạt không?</b>',
          `1 mol chất nào cũng chứa <b>6,022 × 10²³ hạt</b> (số Avogadro) nhưng khối lượng khác nhau. Khối lượng mol của ${s[0].toLowerCase()} là <b>M = ${fm(s[1])} g/mol</b>, có trị số bằng khối lượng ${s[4].startsWith('ng') ? 'nguyên tử' : 'phân tử'} tính theo amu. Công thức: <b>n = m / M</b>.`,
          [], hS('Số mol n', 0.5, 3, 0.5, S.n, v => S.n = v, v => fm(v) + ' mol'));
      } else lead(hud, paint, S, chips, 'Bốn quả bóng, mỗi quả chứa 1 mol khí',
        'Ở 25 °C và 1 bar, 1 mol khí bất kì đều chiếm <b>24,79 L</b>, nên bốn quả bóng to bằng nhau. Không khí có M ≈ 29 g/mol. <b>Dự đoán: thả tay ra, quả nào bay lên, quả nào rơi xuống?</b>',
        'Tỉ khối của khí A so với không khí: <b>d = M<sub>A</sub> / 29</b>. H₂ (d ≈ 0,07) và CH₄ (d ≈ 0,55) <b>nhẹ hơn</b> không khí nên bay lên; O₂ (d ≈ 1,10) và CO₂ (d ≈ 1,52) <b>nặng hơn</b> nên rơi xuống. Cùng số mol nên cùng thể tích, nhưng khối lượng khác nhau.',
        [[S.go ? '↺ Làm lại' : '🎈 Thả tay', () => { S.go = !S.go; A.t = 0; }, 'pri']]);
    }
    ui.title(P, 'Mol và tỉ khối chất khí', 'KHTN 8 · Mol và tỉ khối chất khí');
    ui.p(P, '<b>Một mol chất:</b> cân 1 mol của các chất khác nhau. <b>Tỉ khối chất khí:</b> so sánh khí trong bóng với không khí.');
    ui.eq(P, 'n = m / M      V = n × 24,79 (L)      d = M(A) / M(B)');
    ui.note(P, 'Vỏ bóng được coi như không có khối lượng. Thể tích chất rắn, chất lỏng trong cốc vẽ theo tỉ lệ gần đúng.');
    Lab.details(P, ANS, 'M: Fe 56 · Cu 64 · S 32 · H₂O 18 · NaCl 58,5 (g/mol).<br>Ví dụ: 2 mol nước nặng 36 g và chứa 12,044 × 10²³ phân tử.<br>Khối lượng khí trong mỗi bóng: H₂ 2 g · CH₄ 16 g · O₂ 32 g · CO₂ 44 g; cùng thể tích 24,79 L.<br>Vận dụng: thu khí H₂ bằng cách úp ngược bình, thu khí CO₂ bằng cách đặt đứng bình.');
    view(); paint();
    return { hudOnly: true, update(dt, time) {
      G.forEach((g, k) => g.visible = k === S.tab); lbM.on = lbN.on = S.tab === 0; bal.forEach(b => b.lb.on = S.tab === 1);
      if (S.tab === 0) {
        const s = SUB[S.s], hh = Math.max(s[3] * S.n * 0.036, 0.05); cm.color.set(s[2]); cm.metalness = s[5]; cm.transparent = S.s === 3; cm.opacity = S.s === 3 ? 0.7 : 1;
        cont.scale.y += (hh - cont.scale.y) * clamp(dt * 6); cont.position.y = 0.8 + cont.scale.y / 2;
        lbM.el.textContent = fm(s[1] * S.n) + ' g'; lbN.el.innerHTML = fm(S.n) + ' mol ' + s[0].toLowerCase() + ' = ' + fm(6.022 * S.n, 3) + ' × 10²³ ' + s[4];
      } else {
        if (S.go) A.t += dt;
        bal.forEach((b, k) => { const d = b.g[1] / 29, a = (1 - d) * 2.2, y = S.go ? clamp(4 + 0.5 * a * A.t * A.t, 1.75, 12) : 4 + 0.08 * Math.sin(time * 2 + k); b.m.position.set(b.g[3], y, 0); b.st.position.set(b.g[3], y - 2.3, 0); b.lb.anchor = V(b.g[3], y + 2, 0); });
      }
    } };
  },
});

/* ---------- Nồng độ dung dịch ---------- */
Lab.register({
  id: 'nong-do-dung-dich', subject: 'khtn', group: 'KHTN 8 · Nồng độ dung dịch', icon: '🥄', title: 'Độ tan và nồng độ', desc: 'Hòa tan copper(II) sulfate vào 100 g nước: nồng độ phần trăm, dung dịch bão hòa',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { m: 10, hot: false, show: false }, A = { d: 0, T: 20 };
    const bk = Lab.beaker(2.2, 4.4); bk.position.y = 0.2; root.add(bk, Lab.box(6, 0.2, 5, M(0x39456b, 0.8), 0, 0.1, 0, 0.04));
    const lq = new Lab.Liquid(bk.profile, 0xe4f0fa, 0.6); lq.set(0.06, 3); bk.add(lq.mesh);
    const cg = new T.OctahedronGeometry(0.13), cmt = new T.MeshStandardMaterial({ color: 0x2f6fd6, roughness: 0.3 }), crys = Array.from({ length: 60 }, (_, k) => { const m = new T.Mesh(cg, cmt), a = k * 2.399, r = 1.9 * Math.sqrt((k + 0.5) / 60); m.position.set(r * Math.cos(a), 0.36 + (k % 3) * 0.1, r * Math.sin(a)); m.rotation.set(k, k * 2, 0); m.s = 0; root.add(m); return m; });
    const rod = Lab.cyl(0.07, 5.6, Lab.mat.glass(0.5), 0, 3.4, 0, 8); root.add(rod);
    const lbA = ctx.label('', V(4.4, 3.6, 0), 'red'), lbT = ctx.label('', V(-4, 1.2, 0)); lbA.pri = 4;
    const sol = () => S.hot ? 40 : 20;
    function paint() {
      const d = Math.min(S.m, sol()), c = d / (100 + d) * 100;
      lead(hud, paint, S, [], 'Hòa tan copper(II) sulfate vào 100 g nước',
        'Kéo thanh trượt để thêm chất tan và quan sát màu dung dịch. <b>Dự đoán: thêm mãi chất tan thì dung dịch có đậm lên mãi không? Đun nóng thì sao?</b>',
        `Hiện tan được ${fm(d)} g trong 100 g nước: <b>C% = m<sub>ct</sub> / m<sub>dd</sub> × 100% = ${fm(d)} / ${fm(100 + d)} × 100% ≈ ${fm(c)}%</b>. Ở mỗi nhiệt độ, 100 g nước chỉ hòa tan được một lượng chất tan tối đa, gọi là <b>độ tan</b>; khi đó dung dịch <b>bão hòa</b>, phần thêm vào nằm lại ở đáy cốc. Với nhiều chất rắn, độ tan tăng khi nhiệt độ tăng.`,
        [[S.hot ? '❄ Để nguội về 20 °C' : '🔥 Đun nóng lên 60 °C', () => S.hot = !S.hot, 'pri']], hS('Chất tan cho vào', 0, 50, 5, S.m, v => S.m = v, v => v + ' g'));
    }
    ctx.view([0, 6, 17], [0, 1.6, 0], { min: 5, max: 45 });
    ui.title(P, 'Độ tan và nồng độ dung dịch', 'KHTN 8 · Nồng độ dung dịch');
    ui.p(P, 'Cho dần copper(II) sulfate vào <b>100 g nước</b> và khuấy. Học sinh tự tính nồng độ phần trăm trước khi mở kết luận.');
    ui.eq(P, 'C% = m(chất tan) / m(dung dịch) × 100%');
    ui.note(P, 'Độ tan lấy tròn để dễ tính: 20 g ở 20 °C và 40 g ở 60 °C trong 100 g nước.');
    Lab.details(P, ANS, '10 g → C% ≈ 9,1% (chú ý m dung dịch = 110 g, không phải 100 g).<br>20 g ở 20 °C → dung dịch bão hòa, C% ≈ 16,7%.<br>30 g ở 20 °C → vẫn chỉ tan 20 g, còn 10 g ở đáy; đun lên 60 °C thì tan hết, C% ≈ 23,1%.<br>Nồng độ mol: C<sub>M</sub> = n / V (mol/L).');
    paint();
    return { hudOnly: true, update(dt, time) {
      A.T += clamp((S.hot ? 60 : 20) - A.T, -dt * 12, dt * 12); const smax = lerp(20, 40, (A.T - 20) / 40), tg = Math.min(S.m, smax); A.d += clamp(tg - A.d, -dt * 6, dt * 6);
      const ex = Math.max(S.m - A.d, 0); lq.mesh.material.color.set(0xe4f0fa).lerp(tc.set(0x1f5fd0), clamp(A.d / 45)); lq.mesh.material.opacity = lerp(0.5, 0.85, clamp(A.d / 40));
      crys.forEach((m, k) => { m.s += clamp((k < ex * 2 ? 1 : 0) - m.s, -dt * 3, dt * 3); m.visible = m.s > 0.02; m.scale.setScalar(m.s); });
      rod.position.set(0.9 * Math.cos(time * 4), 3.4, 0.9 * Math.sin(time * 4)); rod.rotation.z = 0.12;
      lbA.el.innerHTML = 'Đã tan: ' + fm(A.d) + ' g' + (ex > 0.3 ? '<br>Chưa tan: ' + fm(ex) + ' g' : ''); lbT.el.textContent = 'Nhiệt độ: ' + Math.round(A.T) + ' °C';
    } };
  },
});

/* ---------- Acid – Base – Oxide – Muối ---------- */
Lab.register({
  id: 'acid-base-oxide-muoi', subject: 'khtn', group: 'KHTN 8 · Acid – Base – Oxide – Muối', icon: '⚗️', title: 'Acid, base, muối', desc: 'Năm phản ứng tiêu biểu: với kim loại, trung hòa, oxide, tạo kết tủa',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud;
    const EX = [
      { n: 'Acid + kim loại', tt: 'Viên kẽm và dung dịch hydrochloric acid', add: '🔩 Thả kẽm vào', l0: 0xe4f0fa, l1: 0xe4f0fa, o0: 0.5, o1: 0.5, sol: [0x9aa3ad, 'add'], gas: 1, pour: 0,
        q: '<b>Dự đoán: thả viên kẽm vào dung dịch acid thì có hiện tượng gì? Chất khí sinh ra là khí gì?</b>', c: 'Kẽm tan dần, có bọt khí không màu thoát ra. Dung dịch acid tác dụng với nhiều kim loại tạo thành <b>muối</b> và giải phóng <b>khí hydrogen</b>: Zn + 2HCl → ZnCl₂ + H₂.' },
      { n: 'Acid + base', tt: 'Dung dịch NaOH có phenolphthalein', add: '💧 Nhỏ dần dung dịch HCl', l0: 0xff4fa0, l1: 0xe4f0fa, o0: 0.7, o1: 0.5, sol: null, gas: 0, pour: 1,
        q: 'Dung dịch NaOH đang có màu hồng vì có phenolphthalein. <b>Dự đoán: nhỏ dần acid vào thì màu hồng thay đổi thế nào? Vì sao?</b>', c: 'Màu hồng nhạt dần rồi <b>mất hẳn</b>: base đã phản ứng hết. Acid tác dụng với base tạo thành <b>muối và nước</b> (phản ứng trung hòa): NaOH + HCl → NaCl + H₂O.' },
      { n: 'Oxide base + acid', tt: 'Bột copper(II) oxide màu đen', add: '🧪 Rót dung dịch H₂SO₄', l0: 0xe4f0fa, l1: 0x2f7fe0, o0: 0.15, o1: 0.75, sol: [0x222226, 'dis'], gas: 0, pour: 1,
        q: '<b>Dự đoán: bột màu đen có tan trong dung dịch acid không? Dung dịch thu được có màu gì?</b>', c: 'Bột đen tan dần, dung dịch chuyển <b>màu xanh lam</b>. Oxide base tác dụng với acid tạo thành <b>muối và nước</b>: CuO + H₂SO₄ → CuSO₄ + H₂O.' },
      { n: 'Muối + base', tt: 'Dung dịch copper(II) sulfate màu xanh', add: '🧪 Rót dung dịch NaOH', l0: 0x2f7fe0, l1: 0xcfe2f4, o0: 0.75, o1: 0.5, sol: [0x3f8fe8, 'form'], gas: 0, pour: 1,
        q: '<b>Dự đoán: trộn hai dung dịch trong suốt này, có chất mới không tan xuất hiện không? Màu gì?</b>', c: 'Xuất hiện <b>kết tủa xanh lơ</b> copper(II) hydroxide, dung dịch nhạt màu dần. Dung dịch muối tác dụng với dung dịch base tạo thành <b>muối mới và base mới</b>: CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄.' },
      { n: 'Oxide acid + base', tt: 'Nước vôi trong', add: '🌬 Sục khí CO₂ vào', l0: 0xe4f0fa, l1: 0xf2f2ee, o0: 0.5, o1: 0.9, sol: [0xffffff, 'form'], gas: 2, pour: 0,
        q: 'Thổi hơi thở (có khí carbon dioxide) qua ống hút vào nước vôi trong. <b>Dự đoán: nước vôi có còn trong suốt không?</b>', c: 'Nước vôi <b>vẩn đục</b> do tạo calcium carbonate không tan. Oxide acid tác dụng với dung dịch base tạo thành <b>muối và nước</b>: CO₂ + Ca(OH)₂ → CaCO₃↓ + H₂O.' },
    ];
    const S = { e: 0, go: false, show: false }, A = { t: 0 };
    const bk = Lab.beaker(2.2, 4.6); bk.position.y = 0.2; root.add(bk, Lab.box(7, 0.2, 5, M(0x39456b, 0.8), 0, 0.1, 0, 0.04));
    const lq = new Lab.Liquid(bk.profile, 0xe4f0fa, 0.5); bk.add(lq.mesh);
    const sm = new T.MeshStandardMaterial({ color: 0x999999, roughness: 0.6 }), sg = new T.SphereGeometry(0.16, 10, 8), sol = Array.from({ length: 46 }, (_, k) => { const m = new T.Mesh(sg, sm); m.a = k * 2.399; m.rr = 1.8 * Math.sqrt((k + 0.5) / 46); m.ph = (k * 0.618) % 1; root.add(m); return m; });
    const bM = new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.8 }), bub = Array.from({ length: 30 }, (_, k) => { const m = new T.Mesh(new T.SphereGeometry(0.07, 8, 6), bM); m.a = k * 2.399; m.rr = 1.6 * Math.sqrt((k + 0.5) / 30); m.ph = (k * 0.618) % 1; m.sp = 0.5 + (k % 5) * 0.14; root.add(m); return m; });
    const str = Lab.stream(root, 0xdfefff, 0.7), straw = Lab.cyl(0.09, 6, M(0xf4f4f0, 0.5), 0.9, 3.6, 0, 10); straw.rotation.z = -0.25; root.add(straw);
    const lb = ctx.label('', V(4, 3.4, 0), 'red'); lb.pri = 4;
    function paint() {
      const e = EX[S.e];
      lead(hud, paint, S, EX.map((x, k) => [x.n, () => { if (S.e !== k) { S.e = k; S.show = S.go = false; A.t = 0; } }, k === S.e ? 'on' : '']), e.tt, e.q, e.c, [[S.go ? '↺ Làm lại' : e.add, () => { S.go = !S.go; A.t = 0; }, 'pri']]);
    }
    ctx.view([0, 6, 17], [0, 1.6, 0], { min: 5, max: 45 });
    ui.title(P, 'Acid, base, oxide, muối', 'KHTN 8 · Acid – Base – Oxide – Muối');
    ui.p(P, 'Năm thí nghiệm ngắn cho năm tính chất hóa học tiêu biểu. Mỗi thí nghiệm: nêu dự đoán, bấm nút để tiến hành, rồi mới mở kết luận.');
    ui.note(P, 'Tốc độ phản ứng đã được làm nhanh hơn thực tế. Khi làm thật phải đeo kính, găng tay và dùng dung dịch loãng.');
    Lab.details(P, ANS, '<b>Acid:</b> làm quỳ tím hóa đỏ; + kim loại → muối + H₂; + base → muối + nước; + oxide base → muối + nước.<br><b>Base:</b> làm quỳ tím hóa xanh, phenolphthalein hóa hồng; + acid → muối + nước; + oxide acid → muối + nước.<br><b>Muối:</b> có thể tác dụng với acid, base, muối khác khi tạo ra chất không tan hoặc chất khí.<br>Phân loại oxide: oxide base (CuO, CaO…), oxide acid (CO₂, SO₂…), oxide lưỡng tính (Al₂O₃), oxide trung tính (CO, NO).');
    paint();
    return { hudOnly: true, update(dt, time) {
      const e = EX[S.e]; if (S.go) A.t += dt; const r = smooth(clamp((A.t - 0.6) / 7)), pk = clamp(A.t / 3);
      lq.set(0.06, e.pour ? 2 + 0.7 * smooth(pk) : 2.6); lq.mesh.material.color.set(e.l0).lerp(tc.set(e.l1), r); lq.mesh.material.opacity = lerp(e.o0, e.o1, r);
      str.put(0.6, e.pour && S.go && A.t < 3 ? 7 : 0, 2.3, 0, 0.07); straw.visible = e.gas === 2;
      const md = e.sol && e.sol[1]; if (e.sol) sm.color.set(e.sol[0]); sm.metalness = S.e === 0 ? 0.6 : 0;
      sol.forEach((m, k) => {
        const lim = md === 'add' ? 8 : md === 'dis' ? 40 : 46; m.visible = !!md && k < lim && (md !== 'add' || S.go);
        const x = m.rr * Math.cos(m.a) * (md === 'add' ? 0.6 : 1), z = m.rr * Math.sin(m.a) * (md === 'add' ? 0.6 : 1);
        if (md === 'add') { const f = clamp(A.t / 0.6 - m.ph * 0.3); m.position.set(x, lerp(7, 0.5, f * f), z); m.scale.setScalar(1.9 * lerp(1, 0.55, r)); }
        else if (md === 'dis') { m.position.set(x, 0.42 + (k % 3) * 0.1, z); m.scale.setScalar(Math.max(1 - r * 1.15 + m.ph * 0.15, 0) > 0.05 ? clamp(1 - r * 1.15 + m.ph * 0.15) : 0.001); }
        else if (md === 'form') { const q = smooth(clamp(r * 1.7 - m.ph * 0.7)); m.position.set(x, lerp(0.8 + m.ph * 1.6, 0.42 + m.ph * 0.25, q), z); m.scale.setScalar(clamp(r * 3 - m.ph) * (S.e === 4 ? 0.6 : 1) + 0.001); }
      });
      const act = e.gas > 0 && S.go && A.t > 0.5 && (e.gas === 2 || r < 0.98);
      bub.forEach(m => { m.visible = act; const f = (time * m.sp + m.ph) % 1, k = e.gas === 2 ? 0.35 : 0.55; m.position.set((e.gas === 2 ? 0.35 : 0) + m.rr * Math.cos(m.a) * k, 0.5 + f * 2.2, m.rr * Math.sin(m.a) * k); });
      lb.on = S.go && A.t > 1.5; lb.el.textContent = ['Bọt khí H₂ thoát ra', r > 0.9 ? 'Mất màu hồng: base đã hết' : 'Màu hồng nhạt dần', 'Dung dịch chuyển xanh lam', 'Kết tủa xanh lơ Cu(OH)₂', 'Nước vôi vẩn đục (CaCO₃)'][S.e];
    } };
  },
});

/* ---------- Phân bón hóa học ---------- */
Lab.register({
  id: 'phan-bon-npk', subject: 'khtn', group: 'KHTN 8 · Phân bón hóa học', icon: '🌱', title: 'Phân bón N – P – K', desc: 'Ba cây thiếu đạm, thiếu lân, thiếu kali: chọn đúng loại phân, bón đúng liều',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud;
    const PL = [['Lá vàng nhạt, cây còi', 0xd9d36a, -5], ['Lá tím sẫm, rễ kém, cây thấp', 0x6b4a7a, 0], ['Mép lá cháy nâu, quả nhỏ', 0x9a7a3a, 5]], FE = [['Đạm (urea)', [0]], ['Lân (superphosphate)', [1]], ['Kali (KCl)', [2]], ['NPK hỗn hợp', [0, 1, 2]]];
    const S = { f: 0, over: false, show: false }, A = { h: [0, 0, 0], tg: [0, 0, 0], msg: '' };
    root.add(Lab.box(17, 0.3, 5.4, M(0x6b4a2a, 0.9), 0, 0.15, 0, 0.05));
    const plants = PL.map(p => {
      const g = new T.Group(); g.position.x = p[2]; root.add(g); g.add(Lab.cyl(1.25, 1.4, M(0xb5613a, 0.8), 0, 1.0, 0, 28), Lab.cyl(1.15, 0.12, M(0x4a3524, 0.95), 0, 1.72, 0, 28));
      const stem = Lab.cyl(0.11, 1, M(0x5a8f3a, 0.7), 0, 0, 0, 8); g.add(stem); const lm = new T.MeshStandardMaterial({ color: p[1], roughness: 0.7, side: T.DoubleSide });
      const lv = Array.from({ length: 8 }, (_, k) => { const m = new T.Mesh(new T.SphereGeometry(0.62, 14, 8), lm); m.scale.set(1.25, 0.1, 0.5); m.k = k; g.add(m); return m; });
      const fr = new T.Mesh(new T.SphereGeometry(0.4, 16, 12), M(0xe0453a, 0.5)); g.add(fr);
      return { g, stem, lm, lv, fr, c0: p[1], lb: ctx.label(p[0], V(p[2], 0.3, 2.9)) };
    });
    const lbR = ctx.label('', V(0, 8.2, 0), 'red'); lbR.pri = 4;
    function paint() {
      lead(hud, paint, S, FE.map((x, k) => [x[0], () => S.f = k, k === S.f ? 'on' : '']), 'Ba cây cà chua trồng trên đất nghèo dinh dưỡng',
        'Mỗi cây thiếu một nguyên tố dinh dưỡng khác nhau. <b>Dự đoán: cây nào thiếu đạm (N), cây nào thiếu lân (P), cây nào thiếu kali (K)? Bón nhiều gấp nhiều lần thì cây có tốt hơn không?</b>',
        '<b>Đạm (N)</b> giúp cành lá phát triển, lá xanh; <b>lân (P)</b> giúp rễ phát triển, cây cứng cáp; <b>kali (K)</b> giúp ra hoa, tạo quả, tăng sức chống chịu. Phải bón <b>đúng loại, đúng liều, đúng lúc, đúng cách</b>: bón thừa làm cây "cháy", đất chai cứng, gây ô nhiễm nguồn nước.',
        [['🌱 Bón và chờ 4 tuần', () => { FE[S.f][1].forEach(k => A.tg[k] = 1); S.over = false; A.msg = 'Đã bón: ' + FE[S.f][0]; }, 'pri'], ['⚠ Bón gấp 5 lần', () => { S.over = true; A.msg = 'Bón quá liều: cây bị "cháy"'; }], ['↺ Làm lại', () => { A.tg = [0, 0, 0]; S.over = false; A.msg = ''; }]]);
    }
    ctx.view([0, 6, 21], [0, 2.2, 0], { min: 6, max: 50 });
    ui.title(P, 'Phân bón hóa học', 'KHTN 8 · Phân bón hóa học');
    ui.p(P, 'Chọn loại phân trong khung phía dưới rồi bón. Cây nào được bổ sung đúng nguyên tố đang thiếu sẽ phục hồi.');
    ui.note(P, 'Biểu hiện thiếu chất được vẽ đậm hơn thực tế để dễ phân biệt.');
    Lab.details(P, ANS, 'Cây trái: thiếu <b>đạm</b>. Cây giữa: thiếu <b>lân</b>. Cây phải: thiếu <b>kali</b>.<br>Phân đạm: urea (NH₂)₂CO, ammonium nitrate NH₄NO₃. Phân lân: superphosphate Ca(H₂PO₄)₂. Phân kali: KCl, K₂SO₄. Phân NPK chứa cả ba nguyên tố.<br>Phân thừa bị rửa trôi xuống ao hồ gây hiện tượng phú dưỡng (tảo nở hoa).');
    paint();
    return { hudOnly: true, update(dt, time) {
      plants.forEach((p, i) => {
        const tg = S.over ? -0.6 : A.tg[i]; A.h[i] += clamp(tg - A.h[i], -dt * 0.35, dt * 0.35); const hl = A.h[i], k = clamp(hl), w = clamp(-hl / 0.6), H = lerp(i === 1 ? 1.5 : 2.2, 3.8, smooth(k));
        p.stem.scale.y = H; p.stem.position.y = 1.78 + H / 2; p.lm.color.set(p.c0).lerp(tc.set(0x3f9a3a), smooth(k)).lerp(tc.set(0x6b4a2a), w);
        p.lv.forEach(m => { const a = m.k * 2.4, y = 1.78 + H * (0.3 + 0.7 * m.k / 7), s = lerp(0.7, 1.15, k) * (1 - 0.3 * w); m.position.set(Math.cos(a) * 0.75 * s, y - w * 0.3, Math.sin(a) * 0.75 * s); m.rotation.set(0, -a, 0.25 + w * 0.9 + 0.03 * Math.sin(time * 2 + m.k)); m.scale.set(1.25 * s, 0.1, 0.5 * s); });
        p.fr.position.set(0.5, 1.78 + H * 0.55, 0.5); p.fr.scale.setScalar(lerp(i === 2 ? 0.3 : 0.55, 1, k) * (1 - 0.5 * w));
      });
      lbR.on = !!A.msg; lbR.el.textContent = A.msg;
    } };
  },
});

/* ---------- Tốc độ phản ứng: dùng lại mô phỏng đã có ---------- */
['yeu-to-toc-do', 'va-cham-hieu-qua'].forEach(id => { const s = Lab.sims.find(x => x.id === id); if (s) Lab.register(Object.assign({}, s, { id: id + '-8', subject: 'khtn', group: 'KHTN 8 · Tốc độ phản ứng và chất xúc tác' })); });
})();
