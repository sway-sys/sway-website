/* KHTN 8 – Cơ học: khối lượng riêng, áp suất chất rắn, áp suất chất lỏng, lực đẩy Archimedes, đòn bẩy */
(function () {
'use strict';
const T = THREE, { V, clamp, smooth, lerp } = Lab.u, ui = Lab.ui, h = Lab.h;
const ANS = '▸ Đáp án cho giáo viên (bấm để mở)', RED = '<br><span style="color:#c8202f"><b>Kết luận:</b></span> ';
const fm = (x, n = 1) => x.toFixed(n).replace('.', ',');
/* khung dẫn dắt dùng chung: câu hỏi dự đoán → nút thí nghiệm → 💡 Hiện kết luận */
Lab.lead = (hud, paint, S, chips, tt, q, concl, btns, extra) => {
  Lab.hudBox(hud, paint, chips, tt, q + (S.show ? RED + concl : ''), btns.concat([[S.show ? '🙈 Ẩn kết luận' : '💡 Hiện kết luận', () => S.show = !S.show]]), extra);
  hud.querySelectorAll('.row .btn').forEach(b => b.style.cssText = 'font-size:13px;padding:7px 12px');
};
Lab.hSlider = (label, min, max, step, val, fn, fmt) => {
  const em = h('b', { html: fmt(val), style: 'min-width:74px;text-align:right' }), i = h('input', { type: 'range', min, max, step, value: val, style: 'flex:1;min-width:120px', oninput: () => { em.innerHTML = fmt(+i.value); fn(+i.value); } });
  return h('label', { style: 'display:flex;align-items:center;gap:8px;margin-top:6px;font-size:13px' }, h('span', { html: label }), i, em);
};
const lead = Lab.lead, hS = Lab.hSlider, M = Lab.mat.matte;

/* ---------- Khối lượng riêng ---------- */
Lab.register({
  id: 'khoi-luong-rieng', subject: 'khtn', group: 'KHTN 8 · Khối lượng riêng', icon: '⚖️', title: 'Đo khối lượng riêng', desc: 'Cân khối lượng, đo thể tích bằng ống đong, tính D = m/V',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud;
    const MAT = [['Nhôm', 2.7, 0xc9ced6], ['Sắt', 7.8, 0x7d8590], ['Đồng', 8.9, 0xc8763a], ['Chì', 11.3, 0x5d6470], ['Thủy tinh', 2.5, 0xbfe3ee]];
    const S = { m: 0, V: 20, at: 0, show: false }, A = { k: 0 }, yv = v => 0.1 + v * 0.06;
    root.add(Lab.box(3.6, 0.5, 3, M(0x2b3350, 0.6), -4, 0.25, 0), Lab.cyl(1.5, 0.12, Lab.mat.metal(0xc3cad6, 0.3), -4, 0.58, 0, 40), Lab.box(1.8, 0.34, 0.1, M(0x10202a, 0.4), -4, 0.27, 1.5, 0.02));
    const cyl = Lab.vessel([[0, 0], [1.0, 0], [1.05, 0.1], [1.05, 7.2], [1.15, 7.3]]); cyl.position.x = 3.5; root.add(cyl); const liq = new Lab.Liquid(cyl.profile, 0x7fc4f0, 0.5); cyl.add(liq.mesh);
    for (let v = 20; v <= 100; v += 20) { const s = Lab.textSprite(String(v), { size: 0.36 }); s.position.set(4.95, yv(v), 0); root.add(s, Lab.box(0.3, 0.025, 0.025, M(0xffffff, 0.5), 4.45, yv(v), 0.6, 0.005)); }
    const bm = new T.MeshStandardMaterial({ color: 0xc9ced6, roughness: 0.35, metalness: 0.7 }), blk = new T.Mesh(new T.BoxGeometry(1, 1, 1), bm); blk.castShadow = true; root.add(blk);
    const lbM = ctx.label('', V(-4, 0.3, 2.1), 'red'), lbV = ctx.label('', V(5.6, 4, 0), 'red'); lbM.pri = lbV.pri = 4; ctx.label('Cân điện tử', V(-6.2, 1.2, 0)); ctx.label('Ống đong (mL)', V(3.5, 8.1, 0));
    function paint() {
      const mt = MAT[S.m], m = mt[1] * S.V;
      lead(hud, paint, S, MAT.map((x, k) => [x[0], () => { S.m = k; S.show = false; }, k === S.m ? 'on' : '']), 'Khối ' + mt[0].toLowerCase(),
        'Cân khối lượng rồi thả khối vào ống đong (đang có 50 mL nước) để đo thể tích. <b>Tính tỉ số m/V. Dự đoán: đổi kích thước khối thì tỉ số này có đổi không? Đổi chất thì sao?</b>',
        `D = m/V = ${fm(m)} g : ${S.V} cm³ = <b>${fm(mt[1])} g/cm³</b> = ${Math.round(mt[1] * 1000)} kg/m³. Với cùng một chất, tỉ số m/V <b>không đổi</b> dù khối to hay nhỏ; mỗi chất có một giá trị riêng, gọi là <b>khối lượng riêng</b>.`,
        [[S.at ? '⚖ Đặt lên cân' : '🧪 Thả vào ống đong', () => S.at = 1 - S.at, 'pri']], hS('Thể tích khối', 10, 50, 5, S.V, v => S.V = v, v => v + ' cm³'));
    }
    ctx.view([0, 6, 19], [0, 2.4, 0], { min: 5, max: 50 });
    ui.title(P, 'Đo khối lượng riêng', 'KHTN 8 · Khối lượng riêng');
    ui.p(P, 'Chọn chất, chọn thể tích khối, rồi <b>cân khối lượng</b> và <b>đo thể tích</b> bằng cách thả vào ống đong. Học sinh ghi số đo vào vở và tự tính m/V trước khi bấm <b>💡 Hiện kết luận</b>.');
    ui.eq(P, 'D = m / V');
    Lab.details(P, ANS, 'Nhôm 2,7 · Sắt 7,8 · Đồng 8,9 · Chì 11,3 · Thủy tinh 2,5 (g/cm³). Thể tích khối = mực nước sau − mực nước đầu (50 mL); 1 mL = 1 cm³. Đổi đơn vị: 1 g/cm³ = 1000 kg/m³.');
    paint();
    return { hudOnly: true, update(dt) {
      A.k += clamp(S.at - A.k, -dt * 0.7, dt * 0.7); const k = smooth(A.k), s = Math.cbrt(S.V) * 0.35, mt = MAT[S.m];
      blk.scale.setScalar(s); bm.color.set(mt[2]); bm.metalness = S.m === 4 ? 0.1 : 0.7;
      blk.position.set(lerp(-4, 3.5, k), lerp(0.64 + s / 2, 0.12 + s / 2, k) + Math.sin(k * Math.PI) * 8.6, 0);
      const w = 50 + S.V * smooth(clamp((A.k - 0.78) / 0.22)); liq.set(0.1, yv(w));
      lbM.el.textContent = A.k < 0.03 ? 'm = ' + fm(mt[1] * S.V) + ' g' : '0,0 g'; lbV.anchor = V(5.9, yv(w), 0); lbV.el.textContent = 'Mực nước: ' + Math.round(w) + ' mL';
    } };
  },
});

/* ---------- Áp suất chất rắn ---------- */
Lab.register({
  id: 'ap-suat-chat-ran', subject: 'khtn', group: 'KHTN 8 · Áp suất', icon: '🧱', title: 'Áp suất trên một bề mặt', desc: 'Viên gạch lún trên cát: đổi diện tích bị ép và áp lực',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud;
    const OR = [['Nằm (mặt lớn)', [4, 1, 2], 200], ['Nghiêng (mặt vừa)', [4, 2, 1], 100], ['Đứng (mặt nhỏ)', [1, 4, 2], 50]], S = { o: 0, n: 0, show: false }, A = { s: V(4, 1, 2), y: 0 };
    root.add(Lab.box(10, 1.2, 6.4, M(0xd9c48a, 1), 0, 0.6, 0, 0.05), Lab.box(10.4, 0.5, 6.8, M(0x6b4a2a, 0.8), 0, 0.25, 0, 0.05));
    const brick = new T.Mesh(new T.BoxGeometry(1, 1, 1), M(0xb5482f, 0.85)); brick.castShadow = true; root.add(brick);
    const ws = [0, 1, 2].map(() => { const m = Lab.cyl(0.55, 0.6, Lab.mat.metal(0x8f98a8, 0.35), 0, 0, 0, 28); root.add(m); return m; });
    const lb = ctx.label('', V(4.2, 2.2, 2.4), 'red'); lb.pri = 4;
    const F = () => 20 * (1 + S.n), p = () => F() / (OR[S.o][2] / 10000);
    function paint() {
      lead(hud, paint, S, OR.map((x, k) => [x[0], () => { S.o = k; S.show = false; }, k === S.o ? 'on' : '']), 'Viên gạch đặt trên khay cát',
        'Viên gạch nặng 20 N, mỗi quả nặng thêm 20 N. <b>Dự đoán: đặt kiểu nào thì gạch lún sâu nhất? Thêm quả nặng thì độ lún thay đổi thế nào?</b>',
        `Áp lực F = ${F()} N, diện tích bị ép S = ${OR[S.o][2]} cm² → áp suất p = F/S = <b>${Math.round(p()).toLocaleString('vi-VN')} Pa</b>. Áp suất <b>càng lớn</b> khi áp lực càng lớn và diện tích bị ép <b>càng nhỏ</b>.`,
        [['＋ Thêm quả nặng', () => S.n = Math.min(3, S.n + 1), 'pri'], ['－ Bớt quả nặng', () => S.n = Math.max(0, S.n - 1)]]);
    }
    ctx.view([7, 7, 15], [0, 1.6, 0], { min: 5, max: 45 });
    ui.title(P, 'Áp suất trên một bề mặt', 'KHTN 8 · Áp suất');
    ui.p(P, 'Đặt viên gạch lên cát theo ba kiểu và thêm, bớt quả nặng. <b>Độ lún</b> cho biết tác dụng của áp lực lên mặt cát mạnh hay yếu.');
    ui.eq(P, 'p = F / S &nbsp;(đơn vị: N/m² = Pa)');
    Lab.details(P, ANS, 'Viên gạch 5 × 10 × 20 cm: ba mặt có diện tích 200, 100 và 50 cm². Cùng áp lực, mặt 50 cm² cho áp suất gấp 4 lần mặt 200 cm².<br><b>Vận dụng:</b> móng nhà làm rộng, xe tăng dùng xích để giảm áp suất; mũi đinh, lưỡi dao làm nhọn, mỏng để tăng áp suất.');
    paint();
    return { hudOnly: true, update(dt) {
      const d = OR[S.o][1], sink = p() / 16000 * 0.95; A.s.lerp(V(d[0], d[1], d[2]), clamp(dt * 5)); A.y += (sink - A.y) * clamp(dt * 3);
      brick.scale.copy(A.s).multiplyScalar(0.9); brick.position.set(0, 1.2 + A.s.y * 0.45 - A.y, 0);
      ws.forEach((m, k) => { m.visible = k < S.n; m.position.set(0, 1.2 + A.s.y * 0.9 - A.y + 0.3 + k * 0.62, 0); });
      lb.el.textContent = 'Lún sâu: ' + Math.round(A.y / 0.95 * 40) + ' mm';
    } };
  },
});

/* ---------- Áp suất chất lỏng ---------- */
Lab.register({
  id: 'ap-suat-chat-long', subject: 'khtn', group: 'KHTN 8 · Áp suất', icon: '🚰', title: 'Áp suất chất lỏng', desc: 'Bình có ba lỗ ở ba độ sâu: tia nước nào phun xa nhất?',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud;
    const S = { H: 8, open: false, show: false }, HY = [1.6, 4, 6.4], A = { o: 0 };
    const tank = new T.Mesh(new T.BoxGeometry(4, 9.4, 3), Lab.mat.glass(0.14)); tank.position.set(-4, 4.9, 0); tank.renderOrder = 6; root.add(tank, Lab.box(4.4, 0.2, 3.4, M(0x2b3350, 0.6), -4, 0.1, 0), Lab.box(11, 0.16, 3.4, M(0x8fb6c8, 0.5), 3.7, 0.08, 0));
    const wm = new T.MeshStandardMaterial({ color: 0x4aa3df, transparent: true, opacity: 0.5, roughness: 0.1, depthWrite: false }), water = new T.Mesh(new T.BoxGeometry(3.9, 1, 2.9), wm); water.renderOrder = 3; root.add(water);
    const jm = Lab.mat.liquid(0x4aa3df, 0.85), jg = new T.SphereGeometry(0.11, 10, 8), jets = HY.map(y => { root.add(Lab.cyl(0.12, 0.3, M(0x1b2030, 0.6), -1.95, y, 0, 12)); root.children[root.children.length - 1].rotation.z = Math.PI / 2; const a = []; for (let j = 0; j < 14; j++) { const m = new T.Mesh(jg, jm); root.add(m); a.push(m); } return a; });
    const lbs = HY.map(y => { const l = ctx.label('', V(-6.6, y, 0)); return l; }), lbH = ctx.label('', V(-4, 9.9, 0), 'red');
    function paint() {
      lead(hud, paint, S, [], 'Bình nước có ba lỗ', 'Ba lỗ giống nhau ở ba độ sâu khác nhau. <b>Dự đoán: mở các lỗ thì tia nước nào phun xa nhất? Hạ mực nước xuống thì các tia thay đổi thế nào?</b>',
        'Lỗ càng sâu, tia nước phun càng xa: <b>áp suất chất lỏng tăng theo độ sâu</b>. p = d·h, với d là trọng lượng riêng của chất lỏng (nước: 10 000 N/m³), h là độ sâu tính từ mặt thoáng. Áp suất tác dụng theo mọi phương, lên cả đáy và thành bình.',
        [[S.open ? '⛔ Bịt các lỗ' : '🚰 Mở các lỗ', () => S.open = !S.open, 'pri']], hS('Mực nước trong bình', 2, 9, 0.5, S.H, v => S.H = v, v => Math.round(v * 10) + ' cm'));
    }
    ctx.view([1, 6, 21], [0.5, 3.2, 0], { min: 5, max: 50 });
    ui.title(P, 'Áp suất chất lỏng', 'KHTN 8 · Áp suất chất lỏng');
    ui.p(P, 'Bình được tiếp nước liên tục nên mực nước giữ nguyên trong lúc phun. Kéo thanh trượt để đổi mực nước.');
    ui.eq(P, 'p = d · h');
    ui.note(P, 'Các số ghi cạnh mỗi lỗ là <b>độ sâu h</b> của lỗ so với mặt thoáng. Áp suất tại lỗ chỉ hiện khi bấm kết luận.');
    Lab.details(P, ANS, 'Trong cùng một chất lỏng đứng yên, các điểm ở cùng độ sâu có áp suất bằng nhau. Ví dụ ở độ sâu 0,64 m trong nước: p = 10 000 × 0,64 = 6 400 Pa.<br><b>Vận dụng:</b> đê, đập làm chân rộng; thợ lặn sâu phải mặc đồ chịu áp suất.');
    paint();
    return { hudOnly: true, update(dt, time) {
      A.o += clamp((S.open ? 1 : 0) - A.o, -dt * 2, dt * 2); water.scale.y = S.H; water.position.set(-4, 0.2 + S.H / 2, 0);
      HY.forEach((y, k) => { const dep = S.H + 0.2 - y, on = dep > 0.05 && A.o > 0.02, R = 2 * Math.sqrt(Math.max(dep, 0) * y) * A.o;
        jets[k].forEach((m, j) => { const u = (time * 1.6 + j / 14) % 1; m.visible = on; m.position.set(-1.9 + R * u, y - (y - 0.2) * u * u, 0); });
        lbs[k].on = dep > 0; lbs[k].el.innerHTML = 'h = ' + Math.round(dep * 10) + ' cm' + (S.show ? ' → p = <b>' + Math.round(dep * 1000).toLocaleString('vi-VN') + ' Pa</b>' : ''); });
      lbH.anchor = V(-4, S.H + 0.9, 0); lbH.el.textContent = 'Mặt thoáng';
    } };
  },
});

/* ---------- Lực đẩy Archimedes ---------- */
Lab.register({
  id: 'luc-day-archimedes', subject: 'khtn', group: 'KHTN 8 · Lực đẩy Archimedes', icon: '🛟', title: 'Lực đẩy Archimedes', desc: 'Lực kế, bình tràn; vật nổi hay chìm',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud;
    const LQ = [['Nước', 10000, 0x4aa3df], ['Dầu ăn', 8000, 0xe6c84a], ['Nước muối', 11000, 0x7fd0c8]], OB = [['Gỗ', 0.6, 0xb98a55], ['Nước đá', 0.92, 0xdff3ff], ['Nhựa đặc', 1.4, 0xd6453d], ['Sắt', 7.8, 0x7d8590]];
    const S = { tab: 0, l: 0, dep: 0, ob: 0, show: false }, A = { f: 0, lastF: 0, drip: 0, y: 7, vy: 0, dropped: false };
    const gA = new T.Group(), gB = new T.Group(); root.add(gA, gB);
    /* A: lực kế + bình tràn */
    gA.add(Lab.box(3, 0.3, 3, M(0x2b3350, 0.6), -3.4, 0.15, 0), Lab.cyl(0.1, 11.4, Lab.mat.metal(0xc3cad6, 0.3), -3.4, 5.8, 0), Lab.box(3.8, 0.16, 0.16, Lab.mat.metal(0xc3cad6, 0.3), -1.6, 11.3, 0));
    const scale = new T.Group(); scale.add(Lab.box(0.6, 2.4, 0.34, M(0xf6f6f2, 0.5), 0, 0, 0, 0.08), Lab.cyl(0.03, 0.9, Lab.mat.metal(0x8f98a8, 0.3), 0, 1.6, 0, 6)); gA.add(scale);
    const wire = Lab.cyl(0.025, 1, Lab.mat.metal(0x8f98a8, 0.3), 0, 0, 0, 6); gA.add(wire); const blk = Lab.box(1, 1.4, 1, Lab.mat.metal(0xc9ced6, 0.35), 0, 0, 0, 0.04); gA.add(blk);
    const can = Lab.vessel([[0, 0], [1.7, 0], [1.75, 0.1], [1.75, 4.4], [1.8, 4.5]]); gA.add(can); const cl = new Lab.Liquid(can.profile, 0x4aa3df, 0.5); cl.set(0.08, 3.9); can.add(cl.mesh);
    gA.add(Lab.tube([[1.7, 3.95, 0], [2.3, 3.85, 0], [2.9, 3.4, 0]], 0.1, Lab.mat.glass(0.35), 12));
    const cup = Lab.beaker(0.9, 1.8); cup.position.set(3.1, 0.5, 0); gA.add(cup, Lab.box(2.6, 0.5, 2.4, M(0x2b3350, 0.6), 3.1, 0.25, 0)); const cq = new Lab.Liquid(cup.profile, 0x4aa3df, 0.55); cup.add(cq.mesh); const dr = Lab.drops(gA, 0x4aa3df, 3);
    const lbP = ctx.label('', V(1.5, 9.2, 0), 'red'), lbW = ctx.label('', V(3.1, 0.25, 1.5), 'red'); lbP.pri = lbW.pri = 4;
    /* B: vật nổi hay chìm */
    const tk = new T.Mesh(new T.BoxGeometry(8, 5, 4), Lab.mat.glass(0.14)); tk.position.y = 2.6; tk.renderOrder = 6; const wm = new T.MeshStandardMaterial({ color: 0x4aa3df, transparent: true, opacity: 0.45, roughness: 0.1, depthWrite: false }), wt = new T.Mesh(new T.BoxGeometry(7.9, 3.6, 3.9), wm); wt.position.y = 1.95; wt.renderOrder = 3;
    const om = new T.MeshStandardMaterial({ color: 0xb98a55, roughness: 0.6 }), ob = new T.Mesh(new T.BoxGeometry(1.4, 1.4, 1.4), om); ob.castShadow = true; gB.add(tk, wt, ob, Lab.box(8.4, 0.2, 4.4, M(0x2b3350, 0.6), 0, 0.05, 0));
    const lbB = ctx.label('', V(3, 5.6, 0), 'red'); lbB.pri = 4;
    const view = () => S.tab ? ctx.view([0, 5, 16], [0, 1.4, 0], { min: 5, max: 45 }) : ctx.view([0.5, 7, 21], [0, 4.4, 0], { min: 5, max: 50 });
    function paint() {
      const chips = [['Lực kế và bình tràn', () => { S.tab = 0; S.show = false; view(); }, S.tab ? '' : 'on'], ['Nổi hay chìm', () => { S.tab = 1; S.show = false; view(); }, S.tab ? 'on' : '']], lq = LQ.map((x, k) => [x[0], () => { S.l = k; S.show = false; }, k === S.l ? 'pri' : '']);
      if (S.tab === 0) lead(hud, paint, S, chips, 'Khối nhôm 100 cm³ treo vào lực kế', 'Hạ dần khối nhôm vào bình tràn chứa đầy chất lỏng. <b>Dự đoán: số chỉ lực kế tăng hay giảm? So sánh phần giảm đi với trọng lượng chất lỏng tràn ra cốc.</b>',
        `Số chỉ lực kế <b>giảm</b> vì chất lỏng đẩy vật lên. Độ giảm đúng bằng <b>trọng lượng phần chất lỏng bị vật chiếm chỗ</b>: F<sub>A</sub> = d·V. Nhúng chìm hoàn toàn trong ${LQ[S.l][0].toLowerCase()}: F<sub>A</sub> = ${LQ[S.l][1].toLocaleString('vi-VN')} × 0,0001 = <b>${fm(LQ[S.l][1] * 1e-4, 2)} N</b>.`,
        lq, hS('Hạ vật xuống', 0, 1, 0.02, S.dep, v => S.dep = v, v => Math.round(v * 100) + '%'));
      else { const o = OB[S.ob], dl = LQ[S.l][1] / 10000;
        lead(hud, paint, S, chips, 'Thả vật vào chất lỏng', 'Chọn vật và chất lỏng rồi thả. <b>Dự đoán: vật nổi hay chìm? Nếu nổi thì phần chìm chiếm bao nhiêu?</b>',
          `Khối lượng riêng: ${o[0].toLowerCase()} ${fm(o[1], 2)} g/cm³; ${LQ[S.l][0].toLowerCase()} ${fm(dl, 2)} g/cm³. ` + (o[1] < dl ? `Vật nhẹ hơn chất lỏng nên <b>nổi</b>; khi nổi yên, F<sub>A</sub> = P và phần chìm chiếm khoảng <b>${Math.round(o[1] / dl * 100)}%</b> thể tích.` : 'Vật nặng hơn chất lỏng (P &gt; F<sub>A</sub>) nên <b>chìm</b>.'),
          OB.map((x, k) => [x[0], () => { S.ob = k; A.dropped = false; S.show = false; }, k === S.ob ? 'pri' : '']).concat(lq.map(b => [b[0], b[1], b[2] ? 'on' : ''])).concat([['⤓ Thả vật', () => { A.dropped = true; A.y = 7; A.vy = 0; }, 'pri']])); }
    }
    ui.title(P, 'Lực đẩy Archimedes', 'KHTN 8 · Lực đẩy Archimedes');
    ui.p(P, 'Thẻ <b>Lực kế và bình tràn</b>: đo lực đẩy và so với trọng lượng chất lỏng tràn ra. Thẻ <b>Nổi hay chìm</b>: thả các vật khác nhau vào ba chất lỏng.');
    ui.eq(P, 'F<sub>A</sub> = d · V');
    Lab.details(P, ANS, 'd: trọng lượng riêng của chất lỏng (N/m³); V: thể tích phần chất lỏng bị vật chiếm chỗ (m³). Khối nhôm 100 cm³ nặng 2,7 N; chìm hẳn trong nước lực kế chỉ 1,7 N.<br><b>Điều kiện nổi:</b> vật nổi khi khối lượng riêng của vật nhỏ hơn của chất lỏng. Nước đá nổi trong nước nhưng <b>chìm trong dầu ăn</b>.');
    view(); paint();
    return { hudOnly: true, update(dt, time) {
      gA.visible = S.tab === 0; gB.visible = S.tab === 1; lbP.on = lbW.on = S.tab === 0; lbB.on = S.tab === 1; const L = LQ[S.l];
      cl.color(L[2]); cq.color(L[2]); dr.mat.color.set(L[2]); wm.color.set(L[2]);
      const yb = lerp(4.8, 1.3, S.dep), f = clamp((3.9 - yb) / 1.4); A.f = Math.max(A.f, f); if (S.dep < 0.02) A.f = 0;
      blk.position.set(0, yb + 0.7, 0); scale.position.set(0, yb + 4.6, 0); wire.position.set(0, yb + 2.4, 0); wire.scale.y = 2.0;
      A.drip = f > A.lastF + 1e-4 ? 0.4 : A.drip - dt; A.lastF = f; dr.put(2.95, 3.3, 1.0, 0, time, A.drip > 0, 2.2); cq.set(0.06, 0.06 + 1.3 * A.f);
      const FA = L[1] * 1e-4 * f; lbP.anchor = V(1.4, yb + 4.6, 0); lbP.el.textContent = 'Lực kế: ' + fm(2.7 - FA, 2) + ' N'; lbW.el.textContent = 'Chất lỏng tràn ra: ' + fm(L[1] * 1e-4 * A.f, 2) + ' N';
      const o = OB[S.ob], r = o[1] / (L[1] / 10000), rest = r < 1 ? 3.75 + 0.7 - 1.4 * r : 0.15 + 0.7; om.color.set(o[2]);
      if (!A.dropped) { A.y = 6.6; A.vy = 0; } else { const sub = clamp((3.75 - (A.y - 0.7)) / 1.4), acc = -9 + 9 * sub / r; A.vy += acc * dt; A.vy *= 1 - clamp(dt * (sub > 0 ? 3.2 : 0)); A.y += A.vy * dt; if (A.y < 0.85) { A.y = 0.85; A.vy = 0; } }
      ob.position.set(0, A.y, 0); lbB.el.textContent = !A.dropped ? 'Chưa thả' : Math.abs(A.vy) > 0.15 ? '…' : Math.abs(A.y - rest) < 0.2 && r < 1 ? 'Vật nổi' : 'Vật chìm';
    } };
  },
});

/* ---------- Đòn bẩy – moment lực ---------- */
Lab.register({
  id: 'don-bay', subject: 'khtn', group: 'KHTN 8 · Đòn bẩy và moment lực', icon: '🪜', title: 'Đòn bẩy và moment lực', desc: 'Treo quả nặng hai bên: thanh nghiêng về bên nào?',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud;
    const S = { n1: 2, d1: 3, n2: 1, d2: 3, show: false }, A = { a: 0, w: 0 }, U = 1.15;
    const tri = new T.Mesh(new T.ConeGeometry(1.5, 4.4, 4), M(0x2b3350, 0.6)); tri.rotation.y = Math.PI / 4; tri.position.y = 2.2; tri.castShadow = true; root.add(tri, Lab.box(5, 0.3, 3, M(0x2b3350, 0.6), 0, 0.15, 0));
    const beam = new T.Group(); beam.position.y = 4.5; root.add(beam); beam.add(Lab.box(13.2, 0.26, 0.7, M(0xe8c98a, 0.6), 0, 0, 0, 0.05));
    for (let k = -5; k <= 5; k++) if (k) { beam.add(Lab.box(0.05, 0.28, 0.72, M(0x6b4a2a, 0.6), k * U, 0, 0, 0.01)); const s = Lab.textSprite(String(Math.abs(k) * 10), { size: 0.34 }); s.position.set(k * U, 0.5, 0.4); beam.add(s); }
    const wm = Lab.mat.metal(0x8f98a8, 0.35), hang = [0, 1].map(() => { const g = new T.Group(); g.add(Lab.cyl(0.02, 0.9, wm, 0, -0.45, 0, 6)); g.w = [0, 1, 2, 3, 4].map(k => { const m = Lab.cyl(0.42, 0.5, wm, 0, -1.15 - k * 0.54, 0, 24); g.add(m); return m; }); beam.add(g); return g; });
    const lb = ctx.label('', V(0, 7.2, 0), 'red'); lb.pri = 4;
    function paint() {
      const M1 = S.n1 * S.d1 * 0.1, M2 = S.n2 * S.d2 * 0.1, grid = h('div', { style: 'display:grid;grid-template-columns:1fr 1fr;gap:0 18px' },
        hS('Bên trái: số quả', 0, 5, 1, S.n1, v => S.n1 = v, v => v + ' quả'), hS('Bên phải: số quả', 0, 5, 1, S.n2, v => S.n2 = v, v => v + ' quả'), hS('Bên trái: vị trí', 1, 5, 1, S.d1, v => S.d1 = v, v => v * 10 + ' cm'), hS('Bên phải: vị trí', 1, 5, 1, S.d2, v => S.d2 = v, v => v * 10 + ' cm'));
      lead(hud, paint, S, [], 'Thanh đòn bẩy có trục quay ở giữa', 'Mỗi quả nặng 1 N. Số trên thanh là khoảng cách tới trục quay (cm). <b>Dự đoán trước khi chỉnh: thanh sẽ nghiêng về bên nào? Muốn thanh cân bằng thì treo thế nào?</b>',
        `Moment bên trái: ${S.n1} N × ${fm(S.d1 * 0.1)} m = <b>${fm(M1, 2)} N·m</b>; bên phải: ${S.n2} N × ${fm(S.d2 * 0.1)} m = <b>${fm(M2, 2)} N·m</b>. ` + (Math.abs(M1 - M2) < 1e-6 ? 'Hai moment bằng nhau nên thanh <b>cân bằng</b>.' : `Thanh quay về phía có moment lớn hơn (<b>bên ${M1 > M2 ? 'trái' : 'phải'}</b>).`) + ' Tác dụng làm quay phụ thuộc cả <b>độ lớn của lực</b> và <b>khoảng cách từ trục quay đến giá của lực</b>: M = F·d.',
        [['⚖ Đưa về trạng thái mẫu', () => { S.n1 = 2; S.d1 = 3; S.n2 = 1; S.d2 = 3; S.show = false; }]], grid);
    }
    ctx.view([0, 6, 19], [0, 2.6, 0], { min: 5, max: 50 });
    ui.title(P, 'Đòn bẩy và moment lực', 'KHTN 8 · Tác dụng làm quay của lực');
    ui.p(P, 'Dùng bốn thanh trượt trong khung phía dưới để đổi <b>số quả nặng</b> và <b>vị trí treo</b> ở mỗi bên. Quan sát thanh nghiêng hay cân bằng.');
    ui.eq(P, 'M = F · d');
    Lab.details(P, ANS, 'Thanh cân bằng khi F₁·d₁ = F₂·d₂. Ví dụ: 2 quả ở 30 cm bên trái cân bằng với 3 quả ở 20 cm, hoặc 2 quả ở 30 cm bên phải.<br><b>Đòn bẩy:</b> muốn dùng lực nhỏ nâng vật nặng thì đặt lực <b>xa trục quay</b> hơn vật (xà beng, kìm, bập bênh).');
    paint();
    return { hudOnly: true, update(dt, time) {
      const tg = clamp((S.n1 * S.d1 - S.n2 * S.d2) * 0.05, -0.3, 0.3); A.w += ((tg - A.a) * 14 - A.w * 3.2) * dt; A.a += A.w * dt; beam.rotation.z = A.a;
      [[S.n1, -S.d1], [S.n2, S.d2]].forEach((p, k) => { const g = hang[k]; g.position.x = p[1] * U; g.rotation.z = -A.a; g.visible = p[0] > 0; g.w.forEach((m, j) => m.visible = j < p[0]); });
      lb.el.textContent = Math.abs(A.a) < 0.012 && Math.abs(tg) < 1e-6 ? 'Thanh cân bằng' : A.a > 0 ? 'Nghiêng về bên trái' : 'Nghiêng về bên phải';
    } };
  },
});
})();
