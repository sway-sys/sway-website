/* Hóa 12 – Tính điện di của amino acid; ghép monomer thành mạch polymer (trùng hợp, trùng ngưng) */
(function () {
'use strict';
const T = THREE, { V, clamp, smooth, lerp } = Lab.u, ui = Lab.ui;
const ANS = '▸ Đáp án cho giáo viên (bấm để mở)', RED = '<br><span style="color:#c8202f"><b>Kết luận:</b></span> ';
const fm = (x, n = 1) => Math.abs(x) < 0.05 ? '0' : (x > 0 ? '+' : '−') + Math.abs(x).toFixed(n).replace('.', ',');

/* ---------- Điện di amino acid ---------- */
Lab.register({
  id: 'dien-di-amino-acid', subject: 'hoa', group: 'Hóa 12 · Amino acid', icon: '🧫', title: 'Tính điện di của amino acid', desc: 'Chọn pH, bật điện trường: Gly, Lys, Glu di chuyển về cực nào?',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, M = Lab.mat.matte;
    const f = (pH, pK) => 1 / (1 + Math.pow(10, pH - pK));    // phần nhóm còn giữ H⁺
    const AA = [
      { n: 'Gly', full: 'Glycine', pI: '6,0', col: 0x8a4bd0, z: -1.0, q: p => f(p, 9.60) - (1 - f(p, 2.34)) },
      { n: 'Lys', full: 'Lysine', pI: '9,7', col: 0x2f7fd0, z: 0, q: p => f(p, 8.95) + f(p, 10.53) - (1 - f(p, 2.18)) },
      { n: 'Glu', full: 'Glutamic acid', pI: '3,2', col: 0xe07b1a, z: 1.0, q: p => f(p, 9.67) - (1 - f(p, 2.19)) - (1 - f(p, 4.25)) },
    ];
    const PH = [2, 6, 11], S = { ph: 1, on: false, show: false }, A = { t: 0 };
    root.add(Lab.box(17, 0.3, 6.4, M(0x2b3350, 0.7), 0, 0.15, 0), Lab.box(12.4, 0.06, 3.4, M(0xfbfaf4, 0.9), 0, 0.34, 0, 0.01), Lab.box(0.05, 0.02, 3.4, M(0x8a93a6, 0.8), 0, 0.38, 0, 0.004));
    const bufM = new T.MeshStandardMaterial({ color: 0xbfe0f5, transparent: true, opacity: 0.55, roughness: 0.1 });
    [[-7.2, 0x1b2030], [7.2, 0xd6453d]].forEach(e => { const g = Lab.vessel([[0, 0], [1.0, 0], [1.05, 0.08], [1.05, 1.2], [1.1, 1.3]]); g.scale.z = 2.6; g.position.set(e[0], 0.3, 0); root.add(g); const l = new T.Mesh(new T.BoxGeometry(1.4, 0.8, 3.6), bufM); l.position.set(e[0], 0.8, 0); root.add(l, Lab.box(0.16, 2.2, 2.6, M(e[1], 0.4), e[0], 1.5, 0)); });
    root.add(Lab.box(4, 1.8, 1.8, M(0x3a4566, 0.6), 0, 1.2, -5, 0.12), Lab.tube([[-2, 1.6, -5], [-6, 2.2, -4.4], [-7.2, 2.7, -2], [-7.2, 2.6, 0]], 0.06, M(0x1b2030, 0.5), 32), Lab.tube([[2, 1.6, -5], [6, 2.2, -4.4], [7.2, 2.7, -2], [7.2, 2.6, 0]], 0.06, M(0xd6453d, 0.5), 32));
    const mk = (t, x, y, z, o) => { const s = Lab.textSprite(t, o); s.position.set(x, y, z); root.add(s); return s; };
    mk('−', -7.2, 3.5, 0, { size: 1.5, color: '#9fc4ff' }); mk('+', 7.2, 3.5, 0, { size: 1.5, color: '#ff7a7a' }); const disp = mk('TẮT', 0, 1.3, -4.05, { size: 0.7, color: '#9fe8a8' }), dispOn = mk('300 V', 0, 1.3, -4.05, { size: 0.7, color: '#ffd84a' });
    AA.forEach(a => { a.m = new T.Mesh(new T.CylinderGeometry(0.4, 0.4, 0.04, 28), new T.MeshStandardMaterial({ color: a.col, roughness: 0.8, transparent: true, opacity: 0.9 })); a.m.position.set(0, 0.39, a.z); root.add(a.m); a.lb = ctx.label(a.n, V(0, 0.9, a.z)); a.x = 0; });
    ctx.label('Cực âm (cathode)', V(-7.2, 4.6, 0)); ctx.label('Cực dương (anode)', V(7.2, 4.6, 0)); ctx.label('Vạch chấm mẫu', V(0, 0.5, 2.2));
    const concl = () => { const p = PH[S.ph], rows = AA.map(a => { const q = a.q(p), d = Math.abs(q) < 0.12 ? 'gần như <b>không di chuyển</b> (ion lưỡng cực)' : q > 0 ? '<b>cation</b> → về <b>cực âm</b>' : '<b>anion</b> → về <b>cực dương</b>'; return `${a.n} (pI = ${a.pI}): điện tích ≈ ${fm(q)} → ${d}`; }).join('<br>');
      return rows + '<br>Quy tắc: <b>pH &lt; pI</b> → cation; <b>pH &gt; pI</b> → anion; <b>pH ≈ pI</b> → không di chuyển.'; };
    function paint() {
      const chips = PH.map((p, k) => ['pH = ' + p, () => { S.ph = k; S.on = false; S.show = false; A.t = 0; }, k === S.ph ? 'on' : '']);
      Lab.hudBox(hud, paint, chips, 'Điện di ở pH = ' + PH[S.ph], 'Chấm ba amino acid <b>Gly, Lys, Glu</b> lên vạch giữa tờ giấy tẩm dung dịch đệm rồi bật nguồn điện. <b>Dự đoán: ở pH này mỗi chất sẽ đi về cực nào, hay đứng yên?</b>' + (S.show ? RED + concl() : ''),
        [[S.on ? '⏻ Tắt nguồn điện' : '⚡ Bật nguồn điện', () => S.on = !S.on, S.on ? '' : 'pri'], ['↺ Chấm mẫu lại', () => { S.on = false; A.t = 0; }], [S.show ? '🙈 Ẩn kết luận' : '💡 Hiện kết luận', () => S.show = !S.show]]);
    }
    ctx.view([0, 9.5, 21], [0, -0.4, 0.6], { min: 5, max: 50 });
    ui.title(P, 'Tính điện di của amino acid', 'Hóa 12 · Amino acid');
    ui.p(P, 'Trong dung dịch, amino acid tồn tại ở dạng <b>ion</b>; dạng nào chiếm ưu thế tùy thuộc vào <b>pH</b>. Đặt trong điện trường, cation đi về cực âm, anion đi về cực dương. Chọn pH trong khung phía dưới rồi bật nguồn.');
    const t = ui.kv(P, AA.map(a => [a.full + ' (' + a.n + ')', a.n])); AA.forEach(a => t[a.n].innerHTML = 'pI = <b>' + a.pI + '</b>');
    ui.note(P, 'pI (điểm đẳng điện) là pH mà tại đó amino acid có <b>tổng điện tích bằng 0</b>. Quãng đường di chuyển trong mô phỏng tỉ lệ với điện tích trung bình tính từ các giá trị pKₐ.');
    Lab.details(P, ANS, '<b>pH = 6:</b> Gly gần pI nên đứng yên; Lys (pI 9,7) mang điện dương → về cực âm; Glu (pI 3,2) mang điện âm → về cực dương. Đây là cách <b>tách ba amino acid</b> khỏi nhau.<br><b>pH = 2:</b> cả ba đều là cation → cùng về cực âm, Lys đi xa nhất (hai nhóm –NH₃⁺).<br><b>pH = 11:</b> cả ba đều là anion → cùng về cực dương, Glu đi xa nhất (hai nhóm –COO⁻).<br>Dạng ion: môi trường acid H₃N⁺–CHR–COOH; trung gian H₃N⁺–CHR–COO⁻; môi trường base H₂N–CHR–COO⁻.');
    paint();
    return {
      hudOnly: true,
      update(dt) {
        if (S.on) A.t = Math.min(1, A.t + dt / 9);
        disp.visible = !S.on; dispOn.visible = S.on;
        AA.forEach(a => { const x = -a.q(PH[S.ph]) * 2.7 * smooth(A.t); a.m.position.x = x; a.m.scale.x = 1 + 0.35 * A.t; a.lb.anchor = V(x, 0.9, a.z); });
      },
    };
  },
});

/* ---------- Ghép monomer thành mạch polymer ---------- */
Lab.register({
  id: 'ghep-monomer', subject: 'hoa', group: 'Hóa 12 · Polymer', icon: '🔗', title: 'Ghép monomer thành mạch', desc: 'Trùng hợp PE, PVC, PP; trùng ngưng nylon-6,6',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud;
    const N = 8, S = { kind: 0, play: false, show: false }, A = { T: 0 };
    const KIND = [
      { n: 'PE', mono: 'ethylene CH₂=CH₂', x: 'H', eq: 'n CH₂=CH₂ → (–CH₂–CH₂–)ₙ', name: 'polyethylene (PE)' },
      { n: 'PVC', mono: 'vinyl chloride CH₂=CHCl', x: 'Cl', eq: 'n CH₂=CHCl → (–CH₂–CHCl–)ₙ', name: 'poly(vinyl chloride) (PVC)' },
      { n: 'PP', mono: 'propylene CH₂=CH–CH₃', x: 'Me', eq: 'n CH₂=CH(CH₃) → (–CH₂–CH(CH₃)–)ₙ', name: 'polypropylene (PP)' },
      { n: 'Nylon-6,6', cond: true, eq: 'n H₂N[CH₂]₆NH₂ + n HOOC[CH₂]₄COOH → (–HN[CH₂]₆NH–CO[CH₂]₄CO–)ₙ + 2n H₂O', name: 'nylon-6,6' },
    ];
    const mC = new T.MeshStandardMaterial({ color: 0x3a3f4a, roughness: 0.4 }), mH = new T.MeshStandardMaterial({ color: 0xf2f4f8, roughness: 0.4 }), mCl = new T.MeshStandardMaterial({ color: 0x3fb04a, roughness: 0.4 }), mB = new T.MeshStandardMaterial({ color: 0xb8c0cc, roughness: 0.5 });
    const gC = new T.SphereGeometry(0.34, 20, 14), gH = new T.SphereGeometry(0.2, 14, 10), gX = new T.SphereGeometry(0.34, 20, 14), UP = V(0, 1, 0);
    const stick = (g, a, b, r = 0.07, mat = mB) => { const d = b.clone().sub(a), m = new T.Mesh(new T.CylinderGeometry(r, r, d.length(), 8), mat); m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(UP, d.normalize()); g.add(m); return m; };
    const atom = (g, geo, mat, p) => { const m = new T.Mesh(geo, mat); m.position.copy(p); m.castShadow = true; g.add(m); return m; };
    const holder = new T.Group(); root.add(holder); let units = [], D = 1.7;
    function vinyl(k, x) {
      const g = new T.Group(), c1 = V(-0.42, 0.24, 0), c2 = V(0.42, -0.24, 0); atom(g, gC, mC, c1); atom(g, gC, mC, c2);
      const sub = (c, s, z, kind) => { const p = c.clone().add(V(0, s * 0.5, z * 0.58)); stick(g, c, p, 0.05); if (kind === 'H') atom(g, gH, mH, p); else if (kind === 'Cl') atom(g, gX, mCl, p); else { atom(g, gX, mC, p); [[0.3, 0.2, 0.25], [-0.3, 0.2, 0.25], [0, -0.1, 0.42]].forEach(o => atom(g, gH, mH, p.clone().add(V(o[0], s * o[1], z * o[2])))); } };
      sub(c1, 1, 1, 'H'); sub(c1, 1, -1, 'H'); sub(c2, -1, 1, x); sub(c2, -1, -1, 'H');
      const off = V(0, 0, 0.1); g.b1 = stick(g, c1.clone().add(off), c2.clone().add(off), 0.065); g.b2 = stick(g, c1.clone().sub(off), c2.clone().sub(off), 0.065, new T.MeshStandardMaterial({ color: 0xffd84a, emissive: 0xc89a00, emissiveIntensity: 0.5, transparent: true }));
      if (k > 0) { g.link = stick(g, V(-D + 0.42, -0.24, 0), c1, 0.07, new T.MeshStandardMaterial({ color: 0xd6453d, emissive: 0x8a1a1a, emissiveIntensity: 0.4, transparent: true })); }
      return g;
    }
    function cond(k) {
      const g = new T.Group(), amine = k % 2 === 0, mat = new T.MeshStandardMaterial({ color: amine ? 0x2f7fd0 : 0xd6453d, roughness: 0.45 });
      const body = new T.Mesh(new T.CapsuleGeometry(0.3, 1.1, 6, 16), mat); body.rotation.z = Math.PI / 2; body.castShadow = true; g.add(body);
      const sp = (t, x, y, o) => { const s = Lab.textSprite(t, Object.assign({ size: 0.42 }, o)); s.position.set(x, y, 0.4); g.add(s); return s; };
      sp(amine ? '[CH₂]₆' : '[CH₂]₄', 0, 0, { size: 0.36, stroke: null }); g.eL = sp(amine ? 'H₂N' : 'HOOC', -1.05, 0.5); g.eR = sp(amine ? 'NH₂' : 'COOH', 1.05, 0.5);
      if (k > 0) { g.join = sp(amine ? 'CO–NH' : 'NH–CO', -D / 2, 0.55, { color: '#ffd84a' }); g.water = sp('H₂O', -D / 2, 1.1, { bg: '#1f9fc4' }); g.water.material.depthTest = false; }
      return g;
    }
    function rebuild() {
      Lab.clearGroup(holder); units = []; const kd = KIND[S.kind]; D = kd.cond ? 2.5 : 1.7;
      for (let k = 0; k < N; k++) { const g = kd.cond ? cond(k) : vinyl(k, kd.x); g.home = V(-7 + (k % 4) * 4.6 + (k > 3 ? 1.4 : 0), k < 4 ? 3.4 : -3.2, (k % 3 - 1) * 1.2); g.ph = k * 1.9; g.tgt = V((k - (N - 1) / 2) * D, 0, 0); holder.add(g); units.push(g); }
      A.T = 0; S.play = false;
    }
    function paint() {
      const kd = KIND[S.kind], chips = KIND.map((x, k) => [x.n, () => { if (S.kind !== k) { S.kind = k; S.show = false; rebuild(); } }, k === S.kind ? 'on' : '']);
      const n = Math.min(N, Math.floor(A.T + 0.02) + (A.T > 0 ? 1 : 0)), q = kd.cond
        ? 'Hai loại monomer: <b>hexamethylenediamine</b> (xanh, hai đầu –NH₂) và <b>adipic acid</b> (đỏ, hai đầu –COOH). <b>Dự đoán: khi hai đầu –NH₂ và –COOH gặp nhau thì phân tử nhỏ nào tách ra?</b>'
        : `Các phân tử <b>${kd.mono}</b> đang chuyển động tự do. Liên kết màu vàng là liên kết π của nối đôi. <b>Dự đoán: liên kết nào bị phá vỡ để các phân tử nối vào nhau? Mạch tạo thành còn nối đôi không?</b>`;
      const c = kd.cond ? 'Mỗi lần nối, nhóm –COOH và –NH₂ tạo liên kết <b>–CO–NH–</b> và tách ra một phân tử <b>H₂O</b>. Đây là phản ứng <b>trùng ngưng</b>: monomer phải có ít nhất hai nhóm chức có khả năng phản ứng.<br>' + kd.eq
        : 'Liên kết <b>π kém bền</b> của nối đôi C=C bị phá vỡ, mỗi carbon dùng electron đó tạo <b>liên kết σ mới</b> (màu đỏ) với phân tử bên cạnh. Mạch polymer chỉ còn liên kết đơn. Đây là phản ứng <b>trùng hợp</b>: không tách ra phân tử nhỏ nào.<br>' + kd.eq;
      Lab.hudBox(hud, paint, chips, (kd.cond ? 'Trùng ngưng tạo ' : 'Trùng hợp tạo ') + kd.name, q + (S.show ? RED + c : ''),
        [[S.play ? '⏸ Tạm dừng' : '▶ Ghép mạch', () => { if (A.T >= N - 0.01) A.T = 0; S.play = !S.play; }, 'pri'], ['＋ Ghép thêm 1 monomer', () => { S.play = false; A.goal = Math.min(N - 1, Math.floor(A.T + 1e-3) + 1); }], ['↺ Tách rời', () => { A.T = 0; A.goal = 0; S.play = false; }], [S.show ? '🙈 Ẩn kết luận' : '💡 Hiện kết luận', () => S.show = !S.show]]);
    }
    const lbN = ctx.label('', V(0, 2.0, 0), 'red'); lbN.pri = 3;
    ctx.view([0, 3, 22], [0, -2.4, 0], { bench: false, min: 5, max: 60 });
    ui.title(P, 'Ghép monomer thành mạch polymer', 'Hóa 12 · Đại cương về polymer');
    ui.p(P, 'Polymer được tạo thành khi rất nhiều phân tử nhỏ (<b>monomer</b>) nối với nhau thành mạch dài. Chọn loại polymer trong khung phía dưới, rồi bấm <b>▶ Ghép mạch</b> hoặc ghép từng monomer một.');
    ui.note(P, 'Mô hình chỉ ghép <b>8 mắt xích</b>; mạch polymer thật có hàng nghìn đến hàng trăm nghìn mắt xích. Với nylon-6,6, mỗi monomer được vẽ gọn thành một khối có ghi hai nhóm chức ở hai đầu.');
    Lab.details(P, ANS, '<b>Trùng hợp:</b> monomer có liên kết bội (hoặc vòng kém bền); sản phẩm chỉ có polymer. PE: túi, màng bọc; PVC: ống nước, vỏ dây điện; PP: hộp đựng, sợi.<br><b>Trùng ngưng:</b> monomer có ít nhất hai nhóm chức; ngoài polymer còn tách ra phân tử nhỏ (thường là H₂O). Nylon-6,6 thuộc loại polyamide (có liên kết –CO–NH–).<br><b>Hệ số n</b> là hệ số polymer hóa (số mắt xích).');
    rebuild(); paint();
    const q0 = new T.Quaternion(), qf = new T.Quaternion(), eu = new T.Euler(), p = V();
    return {
      hudOnly: true,
      update(dt, time) {
        if (S.play) { A.T = Math.min(N - 1 + 0.999, A.T + dt / 1.5); A.goal = A.T; if (A.T >= N - 1 + 0.99) { S.play = false; paint(); } }
        else if (A.goal !== undefined && A.T < A.goal) A.T = Math.min(A.goal, A.T + dt / 1.2); else if (A.goal !== undefined && A.T > A.goal) A.T = A.goal;
        const cnd = KIND[S.kind].cond; let n = 0;
        units.forEach((g, k) => {
          const u = smooth(clamp(k === 0 ? A.T * 2 : A.T - (k - 1))); if (u > 0.98) n++;
          p.set(g.home.x + Math.sin(time * 0.6 + g.ph) * 0.5, g.home.y + Math.sin(time * 0.8 + g.ph * 2) * 0.4, g.home.z + Math.cos(time * 0.5 + g.ph) * 0.4); g.position.lerpVectors(p, g.tgt, u);
          eu.set(Math.sin(time * 0.5 + g.ph) * 0.9, time * 0.4 + g.ph, Math.sin(time * 0.37 + g.ph * 3) * 0.9); qf.setFromEuler(eu); g.quaternion.slerpQuaternions(qf, q0, u);
          const j = clamp((u - 0.8) / 0.2);
          if (cnd) { if (g.join) { g.join.visible = j > 0.5; g.eL.visible = j <= 0.5; const w = clamp((A.T - (k - 1) - 0.85) / 1.3); g.water.visible = j > 0.5 && w < 1; g.water.position.y = 1.1 + w * 2.6; g.water.material.opacity = 1 - w; } const nx = units[k + 1]; if (nx) { const un = smooth(clamp(A.T - k)); g.eR.visible = clamp((un - 0.8) / 0.2) <= 0.5; } }
          else { g.b2.material.opacity = 1 - j; g.b2.visible = j < 0.99; g.b1.position.z = lerp(0.1, 0, j); if (g.link) { g.link.visible = j > 0.01; g.link.material.opacity = j; } const nx = units[k + 1]; if (k === 0 && nx) { const un = clamp((smooth(clamp(A.T)) - 0.8) / 0.2); g.b2.material.opacity = 1 - un; g.b2.visible = un < 0.99; g.b1.position.z = lerp(0.1, 0, un); } }
        });
        lbN.on = n >= 2; lbN.el.textContent = 'Số mắt xích đã nối: ' + n;
      },
    };
  },
});
})();
