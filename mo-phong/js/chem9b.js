/* KHTN 9 – Hóa (2): hữu cơ – alkane, ethylene, ethylic alcohol, acetic acid, glucose và saccharose, tinh bột và cellulose, protein */
(function () {
'use strict';
const T = THREE, { V, clamp, smooth, lerp } = Lab.u, ui = Lab.ui, lead = Lab.lead, hS = Lab.hSlider, M = Lab.mat.matte, h = Lab.h;
const { tm, stick, cone, ray, dash, tabs, ball, poly, stream, basic, fm, nf, ANS } = Lab.k, { TUBE, pot, bubbles, flame, mixc, wall, bench, reuse } = Lab.k9;
const EL = { C: [0x3a3f4a, 0.3], H: [0xf2f4fa, 0.2], O: [0xd9413a, 0.28], Br: [0x8a3a1a, 0.36] }, bondM = () => M(0xb8c0d8, 0.5);
const mol = (g, atoms, bonds, s = 1) => { const m = new T.Group(); bonds.forEach(b => { const a = V(...atoms[b[0]].slice(1)), c = V(...atoms[b[1]].slice(1)); if (b[2] === 2) { const o = V(0, 0.09, 0); stick(m, a.clone().add(o), c.clone().add(o), 0.045, bondM()); stick(m, a.clone().sub(o), c.clone().sub(o), 0.045, bondM()); } else stick(m, a, c, 0.055, bondM()); }); atoms.forEach(a => m.add(ball(EL[a[0]][1], M(EL[a[0]][0], 0.4), a[1], a[2], a[3]))); m.scale.setScalar(s); g.add(m); return m; };
const alkane = n => { const at = [], bd = []; for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * 1.05, s = i % 2 ? -1 : 1, y = n > 1 ? s * 0.28 : 0, c = at.length; at.push(['C', x, y, 0]); if (i) bd.push([c, c - 3 - (i === 1 ? 1 : 0)]); [0.72, -0.72].forEach(z => { bd.push([c, at.length]); at.push(['H', x, y + s * 0.55, z]); }); if (i === 0) { bd.push([c, at.length]); at.push(['H', x - 0.9, y - s * 0.3, 0]); } if (i === n - 1) { bd.push([c, at.length]); at.push(['H', x + 0.9, y - s * 0.3 * (n > 1 ? 1 : -1), 0]); } } return [at, bd]; };
const CO2 = [[['O', -0.75, 0, 0], ['C', 0, 0, 0], ['O', 0.75, 0, 0]], [[0, 1, 2], [1, 2, 2]]], H2O = [[['O', 0, 0, 0], ['H', -0.5, -0.38, 0], ['H', 0.5, -0.38, 0]], [[0, 1], [0, 2]]];
const chain = (g, n, cols, y, r = 0.36) => { const bs = [], ls = []; for (let i = 0; i < n; i++) { const b = ball(r, M(cols[i % cols.length], 0.5), 0, y, 0); g.add(b); bs.push(b); if (i) { const l = Lab.box(0.5, 0.1, 0.1, M(0xe8ecf5, 0.5), 0, y, 0, 0.02); g.add(l); ls.push(l); } }
  return { set(p, wave = 0) { const d = 0.95 + 0.55 * p; bs.forEach((b, i) => { b.position.set((i - (n - 1) / 2) * d, y + wave * Math.sin(i * 1.3) * (1 - p) + (i % 2 ? -1 : 1) * 0.5 * p, 0); }); ls.forEach((l, i) => { l.visible = p < 0.25; l.position.set((i + 0.5 - (n - 1) / 2) * d, y + wave * (Math.sin(i * 1.3) + Math.sin((i + 1) * 1.3)) / 2, 0); }); } }; };
const BK = [[0, 0], [1.5, 0], [1.6, 0.1], [1.6, 3.2], [1.68, 3.3]];

/* ---------- Alkane ---------- */
Lab.register({
  id: 'alkane-chay', subject: 'khtn', group: 'KHTN 9 · Alkane', icon: '🔥', title: 'Alkane và phản ứng cháy', desc: 'Mô hình phân tử methane, ethane, propane, butane; đốt cháy tạo CO₂ và H₂O, tỏa nhiều nhiệt',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { n: 1, go: false, show: false }, A = { key: '', p: 0 }, G = new T.Group(), PR = new T.Group(); wall(root); root.add(G, PR); let mo = null; const fl = flame(root, -4.6, 3.0, 1.5, 0x4a8cff);
    const NM = ['', 'Methane', 'Ethane', 'Propane', 'Butane'], EQ = ['', 'CH₄ + 2O₂ → CO₂ + 2H₂O', '2C₂H₆ + 7O₂ → 4CO₂ + 6H₂O', 'C₃H₈ + 5O₂ → 3CO₂ + 4H₂O', '2C₄H₁₀ + 13O₂ → 8CO₂ + 10H₂O'], F = n => 'C' + (n > 1 ? '₀₁₂₃₄'[n] : '') + 'H' + ['', '₄', '₆', '₈', '₁₀'][n];
    const CT = ['', 'CH₄', 'CH₃–CH₃', 'CH₃–CH₂–CH₃', 'CH₃–CH₂–CH₂–CH₃'], lb = ctx.label('', V(0, 7.75, 0), 'red'), lbF = ctx.label('', V(-4.6, 6.9, 0)); lb.pri = 4;
    function scene() { Lab.clearGroup(G); Lab.clearGroup(PR); const a = alkane(S.n); mo = mol(G, a[0], a[1], 0.95); mo.position.set(-4.6, 5.3, 0); ray(PR, V(-1.6, 5.3, 0), V(-0.4, 5.3, 0), basic(0xffd84a), 0.05, 0.99);
      for (let i = 0; i < S.n; i++) mol(PR, CO2[0], CO2[1], 0.8).position.set(1.0 + i * 1.9, 6.2, 0); for (let i = 0; i <= S.n; i++) mol(PR, H2O[0], H2O[1], 0.8).position.set(0.8 + i * 1.6, 4.5, 0); }
    function paint() {
      lead(hud, paint, S, [1, 2, 3, 4].map(n => [NM[n] + ' ' + F(n), () => { S.n = n; S.go = false; S.show = false; }, S.n === n ? 'on' : '']), NM[S.n] + ' ' + F(S.n) + ': ' + CT[S.n],
        'Viên đen là carbon, viên trắng là hydrogen. Alkane là hydrocarbon mạch hở, <b>chỉ có liên kết đơn</b>, công thức chung C<sub>n</sub>H<sub>2n+2</sub>. <b>Dự đoán: đốt cháy hoàn toàn một phân tử ' + NM[S.n].toLowerCase() + ' thu được những chất gì, mỗi chất bao nhiêu phân tử? Vì sao alkane được dùng làm nhiên liệu?</b>',
        `Mỗi nguyên tử C tạo ra một phân tử CO₂, cứ hai nguyên tử H tạo ra một phân tử H₂O: một phân tử ${F(S.n)} cháy cho <b>${S.n} CO₂ và ${S.n + 1} H₂O</b>. Phương trình: <b>${EQ[S.n]}</b>. Phản ứng <b>tỏa nhiều nhiệt</b> nên alkane được dùng làm <b>nhiên liệu</b>: methane là thành phần chính của khí thiên nhiên và biogas; propane, butane là thành phần của khí hóa lỏng (gas đun nấu, bật lửa gas). Cần khóa van gas sau khi dùng, không để rò rỉ vì hỗn hợp gas với không khí dễ gây nổ.`,
        [[S.go ? '↺ Trước phản ứng' : '🔥 Đốt cháy', () => { S.go = !S.go; A.p = 0; }, 'pri']]);
    }
    ctx.view([0, 5.4, 22], [0, 4.2, 0], { min: 6, max: 60 });
    ui.title(P, 'Alkane', 'KHTN 9 · Alkane');
    ui.eq(P, 'CₙH₂ₙ₊₂ + (3n+1)/2 O₂ → nCO₂ + (n+1)H₂O');
    ui.p(P, '<b>Hydrocarbon</b> là hợp chất hữu cơ chỉ chứa carbon và hydrogen. <b>Alkane</b> là hydrocarbon mạch hở chỉ chứa liên kết đơn. Trong hợp chất hữu cơ, carbon luôn có hóa trị IV, hydrogen hóa trị I.');
    Lab.details(P, ANS, 'CH₄: 1 CO₂ + 2 H₂O. C₂H₆: 2 CO₂ + 3 H₂O. C₃H₈: 3 CO₂ + 4 H₂O. C₄H₁₀: 4 CO₂ + 5 H₂O.<br>Bật lửa gas chứa butane hóa lỏng; bình gas gia đình chứa hỗn hợp propane và butane.');
    paint();
    return { hudOnly: true, update(dt, time) { const key = String(S.n); if (key !== A.key) { A.key = key; scene(); } if (S.go) A.p = Math.min(1, A.p + dt / 1.5); if (mo) { mo.rotation.y = time * 0.5; mo.visible = !S.go || A.p < 1; mo.scale.setScalar(0.95 * (S.go ? 1 - 0.5 * A.p : 1)); } fl.visible = S.go; fl.flick(time); PR.visible = S.go && A.p >= 1; lbF.el.textContent = CT[S.n]; lb.el.textContent = S.go ? EQ[S.n] : NM[S.n] + ' ' + F(S.n); } };
  },
});

/* ---------- Ethylene ---------- */
Lab.register({
  id: 'ethylene-bromine', subject: 'khtn', group: 'KHTN 9 · Alkene', icon: '🟠', title: 'Ethylene và nước bromine', desc: 'Sục khí ethylene vào nước bromine: dung dịch mất màu do phản ứng cộng vào liên kết đôi; so sánh với methane',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { gas: 0, go: false, show: false }, A = { p: 0, key: '' }, B = 2.8, MG = new T.Group(); wall(root); bench(root, B); root.add(MG);
    const BT = [[0, 0], [0.5, 0.05], [0.8, 0.3], [0.9, 0.7], [0.9, 4.2], [0.97, 4.3]], tb = pot(root, BT, -3.4, B + 0.2, 0xe0902a, 0.65); tb.liq.set(0.06, 2.8); root.add(Lab.tube([V(-8, B + 5.2, 0), V(-4.6, B + 5.2, 0), V(-3.4, B + 4.8, 0), V(-3.4, B + 0.9, 0)], 0.07, Lab.mat.glass(0.45), 40)); const bb = bubbles(root, 12, 0.07);
    const lb = ctx.label('', V(0, 7.9, 0), 'red'), lbM = ctx.label('', V(4.2, 3.2, 0)); lb.pri = 4; ctx.label('Nước bromine', V(-5.6, B + 2.0, 0));
    const C2H4 = [[['C', -0.5, 0, 0], ['C', 0.5, 0, 0], ['H', -1.05, 0.62, 0], ['H', -1.05, -0.62, 0], ['H', 1.05, 0.62, 0], ['H', 1.05, -0.62, 0]], [[0, 1, 2], [0, 2], [0, 3], [1, 4], [1, 5]]], BR2 = [[['Br', -0.5, 0, 0], ['Br', 0.5, 0, 0]], [[0, 1]]],
      PRD = [[['C', -0.55, 0, 0], ['C', 0.55, 0, 0], ['H', -1.1, 0.5, 0.5], ['H', -1.1, 0.5, -0.5], ['H', 1.1, -0.5, 0.5], ['H', 1.1, -0.5, -0.5], ['Br', -0.75, -1.0, 0], ['Br', 0.75, 1.0, 0]], [[0, 1], [0, 2], [0, 3], [1, 4], [1, 5], [0, 6], [1, 7]]];
    function scene() { Lab.clearGroup(MG); const done = S.go && A.p > 0.45; if (S.gas === 0 && done) mol(MG, PRD[0], PRD[1]).position.set(4.2, 5.2, 0); else { const a = S.gas ? alkane(1) : C2H4; mol(MG, a[0], a[1]).position.set(4.2, 4.6, 0); mol(MG, BR2[0], BR2[1]).position.set(4.2, 6.5, 0); } }
    function paint() {
      lead(hud, paint, S, [['Ethylene C₂H₄', () => { S.gas = 0; S.go = false; A.p = 0; S.show = false; }, S.gas ? '' : 'on'], ['Methane CH₄', () => { S.gas = 1; S.go = false; A.p = 0; S.show = false; }, S.gas ? 'on' : '']], 'Sục khí ' + (S.gas ? 'methane' : 'ethylene') + ' vào nước bromine',
        'Nước bromine có màu vàng da cam. Bên phải là mô hình phân tử: ' + (S.gas ? 'methane chỉ có liên kết đơn' : 'ethylene CH₂=CH₂ có <b>một liên kết đôi C=C</b>') + '. <b>Dự đoán: sục khí một lúc thì màu dung dịch có thay đổi không? Vì sao? Dùng nước bromine có phân biệt được ethylene với methane không?</b>',
        S.gas ? '<b>Màu nước bromine không đổi</b>: methane (alkane) chỉ có liên kết đơn bền nên không phản ứng với nước bromine. Vì vậy có thể dùng nước bromine để <b>phân biệt alkene với alkane</b>.' : 'Dung dịch <b>mất màu dần</b>: một liên kết kém bền trong liên kết đôi bị đứt, mỗi nguyên tử carbon liên kết thêm với một nguyên tử bromine (<b>phản ứng cộng</b>): <b>CH₂=CH₂ + Br₂ → CH₂Br–CH₂Br</b>. Nhờ liên kết đôi, các phân tử ethylene còn cộng liên tiếp vào nhau tạo polyethylene (<b>phản ứng trùng hợp</b>): nCH₂=CH₂ → (–CH₂–CH₂–)<sub>n</sub> (nhựa PE). Ethylene cũng cháy tỏa nhiệt: C₂H₄ + 3O₂ → 2CO₂ + 2H₂O. Ứng dụng: sản xuất nhựa PE, ethylic alcohol, kích thích quả mau chín.',
        [[S.go ? '↺ Làm lại' : '▶ Sục khí vào', () => { S.go = !S.go; A.p = 0; }, 'pri']]);
    }
    ctx.view([0, 5.4, 22], [0, 4.2, 0], { min: 6, max: 60 });
    ui.title(P, 'Alkene: ethylene', 'KHTN 9 · Alkene');
    ui.eq(P, 'CH₂=CH₂ + Br₂ → CH₂Br–CH₂Br');
    ui.p(P, '<b>Alkene</b> là hydrocarbon mạch hở có một liên kết đôi C=C, công thức chung C<sub>n</sub>H<sub>2n</sub> (n ≥ 2). Ethylene là chất khí không màu, ít tan trong nước, nhẹ hơn không khí.');
    ui.p(P, '<b>Ứng dụng của ethylene:</b> tổng hợp ethylic alcohol (C₂H₄ + H₂O → C₂H₅OH, xúc tác acid), tổng hợp nhựa polyethylene (PE); ngoài ra dùng kích thích quả mau chín.');
    ui.note(P, 'Phản ứng trùng hợp tạo PE: mở mô phỏng "Trùng hợp PE, PP" ở bài Polymer.');
    Lab.details(P, ANS, 'Ethylene làm mất màu nước bromine (phản ứng cộng); methane thì không.<br>Ba tính chất của ethylene: cháy, cộng bromine, trùng hợp.');
    paint();
    return { hudOnly: true, update(dt) { if (S.go) A.p = Math.min(1, A.p + dt / 7); const key = S.gas + '|' + (S.go && A.p > 0.45); if (key !== A.key) { A.key = key; scene(); } const q = S.gas ? 0 : A.p; tb.liq.color(mixc(0xe0902a, 0xeef6ff, q)); tb.liq.mesh.material.opacity = 0.65 - 0.3 * q; bb.step(dt * 1.3, S.go ? 1 : 0, -3.4, B + 1.0, B + 2.95, 0.3);
      lbM.el.textContent = S.gas ? 'CH₄ và Br₂: không phản ứng' : S.go && A.p > 0.45 ? 'CH₂Br–CH₂Br' : 'CH₂=CH₂ và Br₂'; lb.el.textContent = !S.go ? 'Nước bromine màu vàng da cam' : S.gas ? 'Màu dung dịch không đổi' : A.p < 1 ? 'Màu dung dịch nhạt dần…' : 'Dung dịch mất màu'; } };
  },
});

/* ---------- Ethylic alcohol ---------- */
Lab.register({
  id: 'ethylic-alcohol', subject: 'khtn', group: 'KHTN 9 · Ethylic alcohol', icon: '🍶', title: 'Ethylic alcohol', desc: 'Độ cồn; ethanol tác dụng với natri (so sánh với nước); ethanol cháy với ngọn lửa xanh',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, d: 40, go: false, show: false }, A = { p: 0 }, B = 2.8, G = [0, 1, 2].map(() => { const g = new T.Group(); root.add(g); return g; }); wall(root); bench(root, B);
    const CY = [[0, 0], [0.95, 0], [1.0, 0.1], [1.0, 4.4], [1.08, 4.5]], cy = Lab.vessel(CY); cy.position.set(0, B, 0); const le = new Lab.Liquid(CY, 0xffc060, 0.75), lw = new Lab.Liquid(CY, 0x6dc8ff, 0.5); cy.add(le.mesh, lw.mesh); G[0].add(cy); [0, 25, 50, 75, 100].forEach(v => { const s = Lab.textSprite(String(v), { size: 0.34 }); s.position.set(1.6, B + 0.1 + v * 0.04, 0); G[0].add(s); });
    const DR = [['Bia', 5], ['Rượu vang', 12], ['Rượu trắng', 40], ['Cồn y tế', 70], ['Cồn 96°', 96]];
    const bks = [-3.4, 3.4].map((x, i) => { const b = pot(G[1], BK, x, B, i ? 0x9fd0ff : 0xfff2c8, 0.5); b.liq.set(0.08, 2.3); const na = ball(0.24, Lab.mat.metal(0xd8dce4, 0.5), x, B + 4.4, 0); G[1].add(na); return { x, na, bb: bubbles(G[1], 14, 0.06) }; }); const L1 = [ctx.label('Ethanol', V(-3.4, B + 3.9, 0)), ctx.label('Nước', V(3.4, B + 3.9, 0))];
    const lamp = pot(G[2], [[0, 0], [1.1, 0], [1.3, 0.3], [1.2, 1.0], [0.4, 1.5], [0.3, 1.8], [0.35, 1.85]], 0, B, 0xfff2c8, 0.5); lamp.liq.set(0.06, 0.9); G[2].add(Lab.cyl(0.1, 0.9, M(0xf2f0e6, 0.9), 0, B + 1.8, 0, 8)); const fl = flame(G[2], 0, B + 2.2, 1.7, 0x5a9cff);
    const lb = ctx.label('', V(0, 7.9, 0), 'red'); lb.pri = 4;
    function paint() {
      const tb = tabs(S, ['Độ cồn', 'Tác dụng với natri', 'Phản ứng cháy'], () => { S.go = false; A.p = 0; });
      if (S.tab === 0) lead(hud, paint, S, tb.concat(['|'], DR.map(d => [d[0] + ' ' + d[1] + '°', () => { S.d = d[1]; }, S.d === d[1] ? 'on' : ''])), 'Độ cồn ' + S.d + '°',
        'Ống đong chứa 100 mL dung dịch. Để dễ hình dung, phần ethanol nguyên chất được vẽ tách riêng (màu vàng) dù thực tế ethanol tan vô hạn trong nước thành dung dịch đồng nhất. <b>Dự đoán: "' + S.d + '°" nghĩa là gì? Trong 500 mL loại này có bao nhiêu mL ethanol nguyên chất?</b>',
        `<b>Độ cồn</b> là số mL ethylic alcohol nguyên chất có trong <b>100 mL</b> dung dịch ở 20 °C. Dung dịch ${S.d}° có <b>${S.d} mL ethanol</b> trong 100 mL; trong 500 mL có ${fm(S.d * 5, 0)} mL. Ethylic alcohol C₂H₅OH (CH₃–CH₂–OH) là chất lỏng không màu, sôi ở 78,3 °C, nhẹ hơn nước, tan vô hạn trong nước. Uống rượu bia gây hại cho gan, thần kinh, tim mạch và là nguyên nhân của nhiều vụ tai nạn giao thông: <b>đã uống rượu bia thì không lái xe</b>.`, []);
      else if (S.tab === 1) lead(hud, paint, S, tb, 'Thả mẩu natri vào ethanol và vào nước',
        'Hai cốc chứa ethanol khan và nước. Thả vào mỗi cốc một mẩu natri bằng hạt đậu. <b>Dự đoán: ở cốc nào natri nổi, cốc nào natri chìm? Cốc nào phản ứng mãnh liệt hơn? Khí thoát ra là khí gì?</b>',
        'Trong ethanol, natri <b>chìm xuống</b> (vì ethanol nhẹ hơn natri), sủi bọt khí <b>êm dịu</b> rồi tan dần: <b>2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂↑</b>. Trong nước, natri <b>nổi, chạy trên mặt nước</b> và phản ứng mãnh liệt hơn nhiều: 2Na + 2H₂O → 2NaOH + H₂↑. Ethanol phản ứng được với natri là do có <b>nhóm –OH</b> trong phân tử.', [[S.go ? '↺ Làm lại' : '▶ Thả natri vào hai cốc', () => { S.go = !S.go; A.p = 0; }, 'pri']]);
      else lead(hud, paint, S, tb, 'Đốt đèn cồn', '<b>Dự đoán: ethanol cháy với ngọn lửa màu gì? Sản phẩm cháy là gì? Vì sao ethanol được pha vào xăng (xăng E5, E10)?</b>',
        'Ethanol cháy với <b>ngọn lửa màu xanh nhạt</b>, tỏa nhiều nhiệt, không có muội: <b>C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O</b>. Ứng dụng: nhiên liệu (đèn cồn, xăng sinh học E5 chứa 5% ethanol), dung môi, sát khuẩn (cồn 70°), sản xuất đồ uống, acetic acid. <b>Điều chế:</b> lên men tinh bột hoặc đường (C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂), hoặc cộng nước vào ethylene (C₂H₄ + H₂O → C₂H₅OH, xúc tác acid).', [[S.go ? '↺ Tắt đèn (đậy nắp)' : '🔥 Châm lửa', () => { S.go = !S.go; A.p = 0; }, 'pri']]);
    }
    ctx.view([0, 5.4, 22], [0, 4.2, 0], { min: 6, max: 60 });
    ui.title(P, 'Ethylic alcohol (ethanol)', 'KHTN 9 · Ethylic alcohol');
    ui.eq(P, '2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂↑');
    ui.p(P, 'Công thức phân tử C₂H₆O, công thức cấu tạo CH₃–CH₂–OH. Nhóm –OH gây ra tính chất hóa học đặc trưng của ethylic alcohol.');
    Lab.details(P, ANS, 'Rượu 40°: 100 mL có 40 mL ethanol; 500 mL có 200 mL.<br>Natri chìm trong ethanol (D ≈ 0,79 g/mL &lt; 0,97 g/mL của Na) và nổi trên nước (D = 1 g/mL).<br>Tắt đèn cồn bằng cách đậy nắp, không thổi.');
    paint();
    return { hudOnly: true, update(dt, time) {
      G.forEach((g, k) => g.visible = k === S.tab); L1.forEach(l => l.on = S.tab === 1); if (S.go) A.p = Math.min(1, A.p + dt / 12); const p = A.p;
      if (S.tab === 0) { le.set(0.08, 0.1 + S.d * 0.04); lw.set(0.1 + S.d * 0.04, 4.1); lb.el.textContent = '100 mL dung dịch ' + S.d + '° có ' + S.d + ' mL ethanol'; }
      else if (S.tab === 1) { bks.forEach((b, i) => { const d = S.go ? smooth(clamp(p * 8)) : 0, life = i ? clamp(1 - (p - 0.12) * 3.2) : clamp(1 - (p - 0.12) * 1.1), on = S.go && d >= 1 && life > 0, yy = i ? B + 2.32 : B + 0.35, ang = time * 3; b.na.visible = life > 0.02; b.na.scale.setScalar(Math.max(life, 0.02)); b.na.position.set(b.x + (i && on ? Math.cos(ang) * 0.8 : 0), lerp(B + 4.4, yy, d), i && on ? Math.sin(ang) * 0.8 : 0); b.bb.step(dt * (i ? 2.2 : 0.8), on ? (i ? 1 : 0.4) : 0, b.na.position.x, yy, i ? yy + 0.5 : B + 2.3, 0.2); }); lb.el.textContent = !S.go ? 'Ethanol và nước, mỗi cốc một mẩu natri' : 'Ethanol: Na chìm, sủi bọt êm · Nước: Na nổi, phản ứng mạnh'; }
      else { fl.visible = S.go; fl.flick(time); lb.el.textContent = S.go ? 'C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O' : 'Đèn cồn'; }
    } };
  },
});

/* ---------- Acetic acid ---------- */
Lab.register({
  id: 'acetic-acid', subject: 'khtn', group: 'KHTN 9 · Acetic acid', icon: '🧴', title: 'Acetic acid', desc: 'Giấm ăn làm đỏ quỳ tím, hòa tan đá vôi, kim loại, oxide base và trung hòa base',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { k: 0, go: false, show: false }, A = { p: 0 }, B = 2.8; wall(root); bench(root, B);
    const R = [['Quỳ tím', 0x8a5ac8, 0xff5a6a, 0, 0xfff8e0, 0xfff8e0, 0, 'Giấy quỳ tím chuyển sang <b>màu đỏ</b>: acetic acid là một acid (yếu), do nhóm <b>–COOH</b> trong phân tử CH₃COOH gây ra.', 'Quỳ tím hóa đỏ'],
      ['Đá vôi CaCO₃', 0xe8e8e0, 0xe8e8e0, 0.8, 0xfff8e0, 0xfff8e0, 1, 'Đá vôi tan dần, <b>sủi bọt khí CO₂</b>: <b>2CH₃COOH + CaCO₃ → (CH₃COO)₂Ca + CO₂↑ + H₂O</b>. Acetic acid mạnh hơn carbonic acid. Ứng dụng: dùng giấm tẩy cặn trắng trong ấm đun nước.', 'Sủi bọt khí CO₂, đá vôi tan dần'],
      ['Magnesium Mg', 0xc9ced6, 0xc9ced6, 0.6, 0xfff8e0, 0xfff8e0, 1, 'Kim loại tan dần, <b>sủi bọt khí H₂</b>: <b>2CH₃COOH + Mg → (CH₃COO)₂Mg + H₂↑</b>. Acetic acid tác dụng với kim loại đứng trước H trong dãy hoạt động hóa học.', 'Sủi bọt khí H₂, kim loại tan dần'],
      ['Copper(II) oxide CuO', 0x202020, 0x202020, 0, 0xfff8e0, 0x3f8fe0, 1, 'Bột CuO màu đen tan dần, dung dịch chuyển <b>màu xanh lam</b>: <b>2CH₃COOH + CuO → (CH₃COO)₂Cu + H₂O</b>. Acetic acid tác dụng với oxide base tạo muối và nước.', 'Bột đen tan, dung dịch hóa xanh lam'],
      ['NaOH có phenolphthalein', 0xff7ab8, 0xff7ab8, 0, 0xfff8e0, 0xfff8e0, 2, 'Dung dịch NaOH có phenolphthalein (màu hồng) được nhỏ dần vào: màu hồng <b>biến mất</b> ngay vì base bị trung hòa: <b>CH₃COOH + NaOH → CH₃COONa + H₂O</b>.', 'Màu hồng của phenolphthalein biến mất']];
    const bk = pot(root, BK, 0, B, 0xfff8e0, 0.5); bk.liq.set(0.08, 2.3); const im = new T.MeshStandardMaterial({ color: 0xffffff, roughness: 0.7 }), item = Lab.box(0.5, 0.5, 0.5, im, 0, B + 4.6, 0, 0.1); root.add(item); const bb = bubbles(root, 16, 0.06);
    const lb = ctx.label('', V(0, 7.9, 0), 'red'); lb.pri = 4; ctx.label('Dung dịch CH₃COOH', V(-3.6, B + 1.4, 0));
    function paint() { const r = R[S.k];
      lead(hud, paint, S, R.map((x, k) => [x[0].split(' ')[0] === 'Copper(II)' ? 'CuO' : x[0].split(' ').slice(0, 2).join(' '), () => { S.k = k; S.go = false; A.p = 0; S.show = false; }, S.k === k ? 'on' : '']), 'Cho ' + r[0].replace(/^./, c => c.toLowerCase()) + ' vào dung dịch acetic acid',
        'Giấm ăn là dung dịch acetic acid CH₃COOH nồng độ 2–5%. <b>Dự đoán: hiện tượng gì xảy ra? Acetic acid có đủ các tính chất của một acid như HCl không?</b>',
        r[7] + ' Acetic acid có đầy đủ tính chất của acid: làm đỏ quỳ tím, tác dụng với kim loại, oxide base, base, muối carbonate. Ngoài ra còn tác dụng với ethylic alcohol tạo ester có mùi thơm (<b>phản ứng ester hóa</b>): CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O (H₂SO₄ đặc, đun nóng).',
        [[S.go ? '↺ Làm lại' : '▶ Cho vào cốc', () => { S.go = !S.go; A.p = 0; }, 'pri']]); }
    ctx.view([0, 5.4, 22], [0, 4.2, 0], { min: 6, max: 60 });
    ui.title(P, 'Acetic acid', 'KHTN 9 · Acetic acid');
    ui.eq(P, 'CH₃COOH + NaOH → CH₃COONa + H₂O');
    ui.p(P, 'Công thức phân tử C₂H₄O₂, công thức cấu tạo CH₃–COOH. Chất lỏng không màu, vị chua, tan vô hạn trong nước. Điều chế: lên men giấm từ ethylic alcohol loãng: C₂H₅OH + O₂ → CH₃COOH + H₂O (men giấm).');
    ui.note(P, 'Phản ứng ester hóa: mở mô phỏng "Phản ứng ester hóa" trong cùng bài.');
    Lab.details(P, ANS, 'Quỳ tím → đỏ. Đá vôi → sủi bọt CO₂. Mg → sủi bọt H₂. CuO → dung dịch xanh lam. NaOH → trung hòa, mất màu hồng phenolphthalein.<br>Ứng dụng: giấm ăn, sản xuất tơ nhân tạo, dược phẩm, chất dẻo, thuốc diệt cỏ.');
    paint();
    return { hudOnly: true, update(dt) { const r = R[S.k]; if (S.go) A.p = Math.min(1, A.p + dt / 8); const p = A.p, d = S.go ? smooth(clamp(p * 6)) : 0, q = clamp((p - 0.17) / 0.83), paper = S.k === 0, drop = r[6] === 2;
      item.scale.set(paper ? 0.5 : 1, paper ? 4 : 1, paper ? 0.1 : 1).multiplyScalar(r[6] === 1 ? 1 - 0.85 * q : drop ? 0.5 : 1); item.position.set(0, lerp(B + 4.6, paper ? B + 2.4 : drop ? B + 2.4 : B + 0.4, d), 0); item.visible = !(drop && d >= 1 && (p * 6) % 1 > 0.5);
      im.color.copy(paper ? mixc(r[1], r[2], q * 2) : new T.Color(r[1])); bk.liq.color(mixc(r[4], r[5], q)); bb.step(dt * 1.2, S.go && d >= 1 && q < 1 ? r[3] : 0, 0, B + 0.5, B + 2.35, 0.5);
      lb.el.textContent = !S.go ? r[0] + ' + CH₃COOH' : d < 1 ? '…' : r[8]; } };
  },
});
reuse('dieu-che-ester-xa-phong', 'ester-hoa-9', 'KHTN 9 · Acetic acid', 'Điều chế ester');
reuse('dieu-che-ester-xa-phong', 'xa-phong-hoa-9', 'KHTN 9 · Lipid và chất béo', 'Xà phòng hóa chất béo');
reuse('xa-phong-lam-sach', 'xa-phong-lam-sach-9', 'KHTN 9 · Lipid và chất béo', 'Xà phòng làm sạch');

/* ---------- Glucose và saccharose ---------- */
Lab.register({
  id: 'glucose-saccharose', subject: 'khtn', group: 'KHTN 9 · Glucose và saccharose', icon: '🍬', title: 'Glucose, saccharose', desc: 'Phản ứng tráng bạc và lên men rượu của glucose; thủy phân saccharose thành glucose và fructose',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, go: false, show: false }, A = { p: 0 }, B = 2.8, G = [0, 1, 2].map(() => { const g = new T.Group(); root.add(g); return g; }); wall(root); bench(root, B);
    const hot = pot(G[0], BK, 0, B, 0x9fd0ff, 0.35); hot.liq.set(0.08, 2.0); const tb = pot(G[0], TUBE, 0, B + 0.6, 0xeef6ff, 0.4); tb.liq.set(0.06, 2.2); const ag = new T.MeshStandardMaterial({ color: 0xe8ecf5, metalness: 1, roughness: 0.12, transparent: true, opacity: 0 }), mir = new T.Mesh(new T.CylinderGeometry(0.46, 0.46, 1.9, 28, 1, true), ag); mir.position.set(0, B + 1.95, 0); mir.renderOrder = 7; G[0].add(mir, ball(0.46, ag, 0, B + 1.05, 0, 1, 0.9, 1));
    const fk = Lab.erlenmeyer(1.7, 3.6); fk.position.set(0, B, 0); const fl = new Lab.Liquid(fk.profile, 0xe8c070, 0.6); fl.set(0.08, 1.5); fk.add(fl.mesh); G[1].add(fk); const bb = bubbles(G[1], 16, 0.06);
    const ring = (g, n, r, col) => { const m = new T.Group(); for (let i = 0; i < n; i++) { const a = i / n * 6.283, b = (i + 1) / n * 6.283; stick(m, V(Math.cos(a) * r, Math.sin(a) * r, 0), V(Math.cos(b) * r, Math.sin(b) * r, 0), 0.07, M(col, 0.5)); m.add(ball(i === 0 ? 0.2 : 0.14, M(i === 0 ? 0xd9413a : 0x3a3f4a, 0.4), Math.cos(a) * r, Math.sin(a) * r, 0)); } g.add(m); return m; };
    const gl = ring(G[2], 6, 0.95, 0x6dc8ff), fr = ring(G[2], 5, 0.85, 0xffb040), ox = ball(0.22, M(0xd9413a, 0.4)), w = mol(G[2], H2O[0], H2O[1], 1.0); G[2].add(ox); const nG = Lab.textSprite('glucose', { size: 0.42, color: '#6dc8ff' }), nF = Lab.textSprite('fructose', { size: 0.42, color: '#ffb040' }); G[2].add(nG, nF);
    const lb = ctx.label('', V(0, 7.9, 0), 'red'); lb.pri = 4;
    function paint() {
      const t = tabs(S, ['Tráng bạc', 'Lên men rượu', 'Thủy phân saccharose'], () => { S.go = false; A.p = 0; }), btn = n => [[S.go ? '↺ Làm lại' : n, () => { S.go = !S.go; A.p = 0; }, 'pri']];
      if (S.tab === 0) lead(hud, paint, S, t, 'Phản ứng tráng bạc của glucose', 'Ống nghiệm chứa dung dịch AgNO₃ trong ammonia, thêm dung dịch glucose rồi ngâm ống vào cốc nước nóng. <b>Dự đoán: sau vài phút thành ống nghiệm có gì thay đổi? Phản ứng này được ứng dụng làm gì?</b>',
        'Trên thành ống nghiệm xuất hiện <b>lớp bạc sáng bóng như gương</b>. Glucose đã khử hợp chất của bạc thành bạc kim loại: <b>C₆H₁₂O₆ + Ag₂O → C₆H₁₂O₇ + 2Ag↓</b> (trong dung dịch NH₃, đun nóng nhẹ; C₆H₁₂O₇ là gluconic acid). Ứng dụng: tráng gương, tráng ruột phích; dùng để nhận biết glucose. Glucose C₆H₁₂O₆ là chất rắn kết tinh không màu, vị ngọt, dễ tan trong nước, có nhiều trong quả chín (nhất là nho) và trong máu người (khoảng 0,1%).', btn('▶ Ngâm vào nước nóng'));
      else if (S.tab === 1) lead(hud, paint, S, t, 'Lên men rượu dung dịch glucose', 'Cho men rượu vào dung dịch glucose, giữ ở 30–35 °C. <b>Dự đoán: bọt khí thoát ra là khí gì? Chất mới tạo thành trong dung dịch là gì?</b>',
        'Dưới tác dụng của enzyme trong men rượu, glucose chuyển thành <b>ethylic alcohol</b> và khí <b>carbon dioxide</b>: <b>C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂↑</b>. Đây là cơ sở của việc nấu rượu, làm rượu vang, ủ bột bánh mì. Glucose là chất dinh dưỡng quan trọng cung cấp năng lượng cho cơ thể; dung dịch glucose được truyền cho người bệnh.', btn('▶ Cho men rượu vào'));
      else lead(hud, paint, S, t, 'Thủy phân saccharose', 'Saccharose C₁₂H₂₂O₁₁ (đường mía, đường củ cải) có phân tử gồm một gốc glucose (vòng 6 cạnh) nối với một gốc fructose (vòng 5 cạnh) qua nguyên tử oxygen. Bản thân saccharose <b>không</b> có phản ứng tráng bạc. <b>Dự đoán: đun dung dịch saccharose với acid thì phân tử bị biến đổi thế nào? Sau đó dung dịch có tráng bạc được không?</b>',
        'Khi đun nóng với xúc tác acid (hoặc nhờ enzyme), phân tử saccharose bị nước cắt thành một phân tử glucose và một phân tử fructose: <b>C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ + C₆H₁₂O₆</b>. Dung dịch sau thủy phân có phản ứng tráng bạc. Saccharose là nguyên liệu quan trọng của công nghiệp thực phẩm (bánh kẹo, nước giải khát); ăn quá nhiều đường làm tăng nguy cơ béo phì, sâu răng, tiểu đường.', btn('▶ Đun với dung dịch acid'));
    }
    ctx.view([0, 5.4, 22], [0, 4.2, 0], { min: 6, max: 60 });
    ui.title(P, 'Glucose và saccharose', 'KHTN 9 · Glucose và saccharose');
    ui.p(P, '<b>Carbohydrate</b> là hợp chất hữu cơ chứa C, H, O, thường có công thức chung C<sub>n</sub>(H₂O)<sub>m</sub>. Glucose C₆H₁₂O₆, saccharose C₁₂H₂₂O₁₁.');
    ui.note(P, 'Mô hình vòng ở thẻ 3 chỉ vẽ khung vòng (viên đỏ là oxygen), lược bớt các nhóm –OH.');
    Lab.details(P, ANS, 'Tráng bạc: lớp bạc bám trên thành ống. Lên men: khí CO₂ và ethylic alcohol. Thủy phân saccharose: glucose + fructose, sau đó tráng bạc được.<br>Thực phẩm giàu saccharose: mía, củ cải đường, thốt nốt. Quả giàu glucose: nho chín, chuối chín.');
    paint();
    return { hudOnly: true, update(dt) { G.forEach((g, k) => g.visible = k === S.tab); if (S.go) A.p = Math.min(1, A.p + dt / 7); const p = A.p;
      if (S.tab === 0) { ag.opacity = S.go ? 0.92 * smooth(p) : 0; lb.el.textContent = !S.go ? 'Glucose + dung dịch AgNO₃/NH₃' : p < 1 ? 'Bạc bám dần lên thành ống…' : 'Lớp bạc sáng như gương'; }
      else if (S.tab === 1) { bb.step(dt, S.go ? 0.4 + 0.6 * p : 0, 0, B + 0.2, B + 1.55, 1.0); lb.el.textContent = S.go ? 'C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂↑' : 'Dung dịch glucose'; }
      else { const s = S.go ? smooth(clamp((p - 0.35) / 0.5)) : 0, a = S.go ? smooth(clamp(p / 0.35)) : 0; gl.position.set(-1.25 - 1.6 * s, 5.0, 0); fr.position.set(1.15 + 1.6 * s, 5.0, 0); ox.position.set(-0.05, 5.0, 0); ox.visible = s < 0.05; w.position.set(0, lerp(7.0, 5.4, a), 0); w.visible = s < 0.05; nG.position.set(-1.25 - 1.6 * s, 3.5, 0); nF.position.set(1.15 + 1.6 * s, 3.5, 0);
        lb.el.textContent = !S.go ? 'Saccharose = gốc glucose – O – gốc fructose' : s < 1 ? 'Nước (có xúc tác acid) cắt liên kết giữa hai vòng' : 'Glucose + fructose'; } } };
  },
});

/* ---------- Tinh bột và cellulose ---------- */
Lab.register({
  id: 'tinh-bot-cellulose', subject: 'khtn', group: 'KHTN 9 · Tinh bột và cellulose', icon: '🥔', title: 'Tinh bột, cellulose', desc: 'Nhỏ dung dịch iodine nhận biết tinh bột; thủy phân tinh bột, cellulose thành glucose',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, go: false, cel: false, show: false }, A = { p: 0 }, B = 3.0, G0 = new T.Group(), G1 = new T.Group(); wall(root); bench(root, B); root.add(G0, G1);
    const SM = [['Hồ tinh bột', 0xf2f0e6, 1], ['Khoai tây', 0xe8d8a0, 1], ['Bánh mì', 0xe0b878, 1], ['Đường', 0xffffff, 0], ['Lòng trắng trứng', 0xf8f4e0, 0]].map((s, i) => { const x = -6.4 + i * 3.2, m = new T.MeshStandardMaterial({ color: s[1], roughness: 0.8 }); G0.add(Lab.cyl(1.1, 0.14, Lab.mat.glass(0.3), x, B + 0.07, 0, 32), ball(0.6, m, x, B + 0.4, 0, 1.2, 0.5, 1)); const dr = ball(0.14, M(0x9a5a1a, 0.4), x, B + 3, 0); G0.add(dr); const sp = Lab.textSprite(s[0], { size: 0.4 }); sp.position.set(x, B + 1.5, 0); G0.add(sp); return { m, dr, x, c: s[1], st: s[2] }; });
    const ch = chain(G1, 10, [0x6dc8ff], 5.0), wb = Array.from({ length: 9 }, (_, i) => { const m = mol(G1, H2O[0], H2O[1], 0.6); return m; });
    const lb = ctx.label('', V(0, 7.9, 0), 'red'); lb.pri = 4;
    function paint() {
      const t = tabs(S, ['Thử bằng iodine', 'Thủy phân'], () => { S.go = false; A.p = 0; });
      if (S.tab === 0) lead(hud, paint, S, t, 'Nhỏ dung dịch iodine lên các mẫu thực phẩm', 'Dung dịch iodine có màu vàng nâu. <b>Dự đoán: mẫu nào đổi sang màu xanh tím? Từ đó cho biết mẫu nào chứa tinh bột.</b>',
        'Hồ tinh bột, khoai tây, bánh mì chuyển <b>màu xanh tím</b>; đường và lòng trắng trứng chỉ có màu vàng nâu của iodine. <b>Iodine làm hồ tinh bột hóa xanh</b>: dùng để nhận biết tinh bột (và ngược lại). Tinh bột (C₆H₁₀O₅)<sub>n</sub> là chất rắn màu trắng, không tan trong nước lạnh, tan một phần trong nước nóng tạo hồ tinh bột; có nhiều trong gạo, ngô, khoai, sắn. Cây xanh tạo tinh bột nhờ quang hợp: 6nCO₂ + 5nH₂O → (C₆H₁₀O₅)<sub>n</sub> + 6nO₂.', [[S.go ? '↺ Làm lại' : '▶ Nhỏ dung dịch iodine', () => { S.go = !S.go; A.p = 0; }, 'pri']]);
      else lead(hud, paint, S, t.concat(['|'], [['Tinh bột', () => { S.cel = false; S.go = false; A.p = 0; }, S.cel ? '' : 'on'], ['Cellulose', () => { S.cel = true; S.go = false; A.p = 0; }, S.cel ? 'on' : '']]), 'Thủy phân ' + (S.cel ? 'cellulose' : 'tinh bột'),
        'Mỗi viên xanh là một mắt xích C₆H₁₀O₅. ' + (S.cel ? 'Phân tử cellulose là mạch thẳng rất dài (n khoảng 10 000–14 000), xếp thành sợi.' : 'Phân tử tinh bột gồm rất nhiều mắt xích (n khoảng 1 200–6 000), mạch xoắn hoặc phân nhánh.') + ' <b>Dự đoán: đun với dung dịch acid (hoặc nhờ enzyme) thì mạch bị biến đổi thế nào? Sản phẩm cuối cùng là chất gì?</b>',
        'Các phân tử nước cắt đứt liên kết giữa các mắt xích, sản phẩm cuối cùng là <b>glucose</b>: <b>(C₆H₁₀O₅)<sub>n</sub> + nH₂O → nC₆H₁₂O₆</b> (acid, đun nóng hoặc enzyme). ' + (S.cel ? 'Cellulose là chất rắn màu trắng, không tan trong nước, tạo nên thành tế bào thực vật (bông, gỗ, tre, nứa). Người không tiêu hóa được cellulose nhưng chất xơ giúp tiêu hóa tốt. Ứng dụng: sản xuất giấy, vải sợi, đồ gỗ, ethanol sinh học.' : 'Trong cơ thể, enzyme amylase trong nước bọt và ruột non thủy phân tinh bột thành đường: nhai kĩ cơm sẽ thấy vị ngọt. Tinh bột là nguồn lương thực chính, nguyên liệu sản xuất glucose, ethanol.'), [[S.go ? '↺ Làm lại' : '▶ Thủy phân', () => { S.go = !S.go; A.p = 0; }, 'pri']]);
    }
    ctx.view([0, 5.4, 22], [0, 4.2, 0], { min: 6, max: 60 });
    ui.title(P, 'Tinh bột và cellulose', 'KHTN 9 · Tinh bột và cellulose');
    ui.eq(P, '(C₆H₁₀O₅)ₙ + nH₂O → nC₆H₁₂O₆');
    ui.p(P, 'Tinh bột và cellulose đều có công thức (C₆H₁₀O₅)<sub>n</sub> nhưng khác nhau về số mắt xích n và cấu tạo mạch nên tính chất khác nhau.');
    Lab.details(P, ANS, 'Hóa xanh tím với iodine: hồ tinh bột, khoai tây, bánh mì. Không đổi: đường, lòng trắng trứng.<br>Thủy phân hoàn toàn tinh bột hoặc cellulose đều thu được glucose.');
    paint();
    return { hudOnly: true, update(dt) { G0.visible = S.tab === 0; G1.visible = S.tab === 1; if (S.go) A.p = Math.min(1, A.p + dt / (S.tab ? 5 : 4)); const p = A.p;
      if (S.tab === 0) { SM.forEach(s => { const d = S.go ? clamp(p * 3) : 0, q = clamp((p - 0.33) / 0.67); s.dr.visible = S.go && d < 1; s.dr.position.y = B + 3 - 2.2 * d; s.m.color.copy(mixc(s.c, s.st ? 0x1a1a5a : 0xc89a4a, S.go ? q * (s.st ? 1.2 : 0.5) : 0)); }); lb.el.textContent = !S.go ? 'Năm mẫu thử' : p < 1 ? 'Nhỏ dung dịch iodine…' : 'Xanh tím: có tinh bột'; }
      else { const q = S.go ? smooth(clamp((p - 0.3) / 0.7)) : 0, a = S.go ? smooth(clamp(p / 0.3)) : 0; ch.set(q, S.cel ? 0 : 0.45); wb.forEach((m, i) => { m.visible = S.go && q < 0.3; m.position.set((i + 0.5 - 4.5) * 0.95, lerp(7.2, 5.6, a), 0); }); lb.el.textContent = !S.go ? (S.cel ? 'Cellulose: mạch thẳng' : 'Tinh bột: mạch xoắn') + ' gồm nhiều mắt xích C₆H₁₀O₅' : q < 1 ? 'Nước cắt các liên kết giữa các mắt xích' : 'Các phân tử glucose C₆H₁₂O₆'; } } };
  },
});

/* ---------- Protein ---------- */
Lab.register({
  id: 'protein-9', subject: 'khtn', group: 'KHTN 9 · Protein', icon: '🥚', title: 'Protein', desc: 'Protein đông tụ khi đun nóng hoặc gặp acid; thủy phân thành amino acid; phân biệt tơ tằm với tơ nylon',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, how: 0, fib: 0, go: false, show: false }, A = { p: 0 }, B = 2.8, G = [0, 1, 2].map(() => { const g = new T.Group(); root.add(g); return g; }); wall(root); bench(root, B);
    const bk = pot(G[0], BK, 0, B, 0xf8f0c0, 0.35); bk.liq.set(0.08, 2.3); const cl = Array.from({ length: 16 }, (_, i) => { const b = ball(0.3, M(0xffffff, 0.9), Math.cos(i * 2.4) * (0.3 + (i % 4) * 0.28), B + 0.4 + (i % 5) * 0.4, Math.sin(i * 2.4) * (0.3 + (i % 4) * 0.28)); G[0].add(b); return b; }), f0 = flame(G[0], 0, B - 0.9, 1.2);
    const ch = chain(G[1], 10, [0xff7a5a, 0x6dc8ff, 0xffd84a, 0x6dff9a, 0xc88aff, 0xffa0c8], 5.0);
    const fm2 = new T.MeshStandardMaterial({ color: 0xf2e8c8, roughness: 0.7 }), fib = Lab.cyl(0.09, 3.0, fm2, 0, B + 3.2, 0, 10), tip = ball(0.24, fm2, 0, B + 1.6, 0), f2 = flame(G[2], 0, B + 0.2, 1.3); G[2].add(fib, tip, Lab.cyl(0.5, 0.3, M(0x2b3350, 0.5), 0, B + 0.15, 0, 16));
    const lb = ctx.label('', V(0, 7.9, 0), 'red'); lb.pri = 4;
    const FB = [['Tơ tằm, len lông cừu', 'Cháy chậm, có <b>mùi khét như tóc cháy</b>, để lại tro đen dễ bóp vụn: đó là <b>protein</b> (tơ thiên nhiên).', 0x2a2420, 'Mùi khét như tóc cháy, tro vụn'], ['Tơ nylon', 'Sợi <b>co lại và chảy thành giọt</b> nhựa, không có mùi khét của tóc cháy, nguội đi thành hạt cứng: đó là tơ tổng hợp, không phải protein.', 0xc8c0b0, 'Chảy nhựa, vón thành hạt cứng']];
    function paint() {
      const t = tabs(S, ['Sự đông tụ', 'Thủy phân', 'Phân biệt tơ'], () => { S.go = false; A.p = 0; }), btn = n => [[S.go ? '↺ Làm lại' : n, () => { S.go = !S.go; A.p = 0; }, 'pri']], ch2 = (arr, key) => arr.map((n, k) => [n, () => { S[key] = k; S.go = false; A.p = 0; S.show = false; }, S[key] === k ? 'on' : '']);
      if (S.tab === 0) lead(hud, paint, S, t.concat(['|'], ch2(['Đun nóng', 'Thêm dung dịch HCl'], 'how')), 'Lòng trắng trứng ' + (S.how ? 'gặp acid' : 'khi đun nóng'), 'Cốc chứa dung dịch lòng trắng trứng (protein albumin) trong suốt. <b>Dự đoán: ' + (S.how ? 'nhỏ dung dịch HCl vào' : 'đun nóng') + ' thì có hiện tượng gì? Liên hệ: vì sao trứng luộc thì đặc lại, sữa gặp nước chanh thì vón cục?</b>',
        'Xuất hiện <b>chất rắn màu trắng</b> vón lại: protein bị <b>đông tụ</b> khi đun nóng hoặc khi gặp acid, base. Ví dụ: luộc trứng, nấu riêu cua, làm đậu phụ, sữa chua. Khi đun nóng mạnh không có nước, protein bị phân hủy tạo chất bay hơi có mùi khét. Protein có khối lượng phân tử rất lớn (hàng nghìn đến hàng triệu amu), cấu tạo từ nhiều <b>amino acid</b> nối với nhau bằng <b>liên kết peptide</b>.', btn(S.how ? '▶ Nhỏ dung dịch HCl' : '🔥 Đun nóng'));
      else if (S.tab === 1) lead(hud, paint, S, t, 'Thủy phân protein', 'Mỗi viên màu là một gốc amino acid; có khoảng 20 loại amino acid khác nhau tạo nên protein. <b>Dự đoán: khi đun protein với dung dịch acid, base hoặc nhờ enzyme tiêu hóa, mạch protein bị biến đổi thế nào?</b>',
        'Các liên kết peptide bị nước cắt đứt, tạo ra hỗn hợp các <b>amino acid</b>: protein + nước → các amino acid (xúc tác acid, base hoặc enzyme). Trong cơ thể, protein trong thức ăn được enzyme ở dạ dày, ruột thủy phân thành amino acid; amino acid được hấp thụ vào máu rồi tổng hợp thành protein riêng của cơ thể. <b>Vai trò:</b> cấu tạo tế bào, cơ, enzyme, hormone, kháng thể; cung cấp năng lượng. Thực phẩm giàu protein: thịt, cá, trứng, sữa, các loại đậu.', btn('▶ Thủy phân'));
      else lead(hud, paint, S, t.concat(['|'], ch2(FB.map(f => f[0]), 'fib')), 'Đốt một sợi ' + FB[S.fib][0].toLowerCase(), 'Hai loại sợi trông khá giống nhau. <b>Dự đoán: khi đốt, sợi cháy thế nào, có mùi gì, phần còn lại ra sao? Làm sao phân biệt lụa tơ tằm thật với vải nylon?</b>',
        FB[S.fib][1] + ' Cách phân biệt: đốt một mẩu sợi nhỏ rồi ngửi mùi và quan sát phần còn lại. Tơ tằm, len lông cừu (protein) không nên giặt bằng nước quá nóng hay xà phòng có tính kiềm mạnh.', btn('🔥 Đốt sợi'));
    }
    ctx.view([0, 5.4, 22], [0, 4.2, 0], { min: 6, max: 60 });
    ui.title(P, 'Protein', 'KHTN 9 · Protein');
    ui.p(P, '<b>Protein</b> là hợp chất hữu cơ có khối lượng phân tử rất lớn, gồm nhiều amino acid liên kết với nhau bằng liên kết peptide. Thành phần nguyên tố chính: C, H, O, N.');
    Lab.details(P, ANS, 'Đun nóng hoặc thêm acid: lòng trắng trứng đông tụ thành chất rắn trắng.<br>Thủy phân protein → amino acid.<br>Tơ tằm, len: mùi khét như tóc cháy. Nylon: chảy nhựa, vón cục.');
    paint();
    return { hudOnly: true, update(dt, time) { G.forEach((g, k) => g.visible = k === S.tab); if (S.go) A.p = Math.min(1, A.p + dt / 6); const p = A.p;
      if (S.tab === 0) { cl.forEach((b, i) => { const q = clamp(p * 1.6 - i * 0.03); b.visible = S.go && q > 0; b.scale.setScalar(0.2 + 0.8 * q); }); bk.liq.color(mixc(0xf8f0c0, 0xffffff, p)); bk.liq.mesh.material.opacity = 0.35 + 0.35 * p; f0.visible = S.go && S.how === 0; f0.flick(time); lb.el.textContent = !S.go ? 'Dung dịch lòng trắng trứng' : p < 1 ? 'Protein đông tụ dần…' : 'Chất rắn màu trắng: protein đã đông tụ'; }
      else if (S.tab === 1) { ch.set(S.go ? smooth(p) : 0, 0.35); lb.el.textContent = !S.go ? 'Mạch protein: các amino acid nối bằng liên kết peptide' : p < 1 ? 'Liên kết peptide bị cắt đứt' : 'Hỗn hợp các amino acid'; }
      else { const f = FB[S.fib]; f2.visible = S.go && p < 0.9; f2.flick(time); fm2.color.copy(mixc(S.fib ? 0xf4f4f8 : 0xf2e8c8, f[2], S.go ? p * 1.2 : 0)); fib.scale.y = 1 - (S.go ? 0.45 * p : 0); fib.position.y = B + 3.2 + (S.go ? 0.675 * p : 0); tip.position.y = B + 1.7 + (S.go ? 1.35 * p : 0); tip.scale.setScalar(S.go ? (S.fib ? 1 + 0.9 * p : 1 - 0.3 * p) : 0.4); lb.el.textContent = !S.go ? FB[S.fib][0] : f[3]; } } };
  },
});
reuse('ghep-monomer', 'trung-hop-9', 'KHTN 9 · Polymer và vật liệu polymer', 'Trùng hợp PE, PP');
reuse('ctct', 'ctct-9', 'KHTN 9 · Giới thiệu về hợp chất hữu cơ', 'Công thức cấu tạo');
reuse('chung-cat-dau-tho', 'chung-cat-dau-tho-9', 'KHTN 9 · Dầu mỏ và nhiên liệu', 'Chưng cất dầu mỏ');
})();
