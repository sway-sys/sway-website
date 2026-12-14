/* KHTN 8 – bổ sung: lập phương trình hóa học, da và điều hòa thân nhiệt, hiệu ứng nhà kính */
(function () {
'use strict';
const T = THREE, { V, clamp, smooth, lerp } = Lab.u, ui = Lab.ui, h = Lab.h, lead = Lab.lead, hS = Lab.hSlider, M = Lab.mat.matte;
const ANS = '▸ Đáp án cho giáo viên (bấm để mở)', fm = (x, n = 1) => x.toFixed(n).replace('.', ','), tc = new T.Color();

/* ---------- Lập phương trình hóa học ---------- */
Lab.register({
  id: 'lap-phuong-trinh-hoa-hoc', subject: 'khtn', group: 'KHTN 8 · Phương trình hóa học', icon: '⚖️', title: 'Cân bằng phương trình', desc: 'Chọn hệ số để số nguyên tử mỗi nguyên tố ở hai vế bằng nhau',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud;
    const MA = { H: 1, O: 16, Fe: 56, Al: 27, C: 12, Zn: 65, Cl: 35.5 }, COL = ['#2f7de0', '#c8202f', '#2f9a4a', '#b07a1a'];
    const EQ = [
      { n: 'H₂ + O₂', l: [['H₂', { H: 2 }], ['O₂', { O: 2 }]], r: [['H₂O', { H: 2, O: 1 }]], a: '2H₂ + O₂ → 2H₂O' },
      { n: 'Fe + O₂', l: [['Fe', { Fe: 1 }], ['O₂', { O: 2 }]], r: [['Fe₃O₄', { Fe: 3, O: 4 }]], a: '3Fe + 2O₂ → Fe₃O₄' },
      { n: 'Al + O₂', l: [['Al', { Al: 1 }], ['O₂', { O: 2 }]], r: [['Al₂O₃', { Al: 2, O: 3 }]], a: '4Al + 3O₂ → 2Al₂O₃' },
      { n: 'Zn + HCl', l: [['Zn', { Zn: 1 }], ['HCl', { H: 1, Cl: 1 }]], r: [['ZnCl₂', { Zn: 1, Cl: 2 }], ['H₂', { H: 2 }]], a: 'Zn + 2HCl → ZnCl₂ + H₂' },
      { n: 'CH₄ + O₂', l: [['CH₄', { C: 1, H: 4 }], ['O₂', { O: 2 }]], r: [['CO₂', { C: 1, O: 2 }], ['H₂O', { H: 2, O: 1 }]], a: 'CH₄ + 2O₂ → CO₂ + 2H₂O' },
    ];
    const S = { e: 0, c: [1, 1, 1, 1], show: false }, A = { tilt: 0, tg: 0 };
    root.add(Lab.cyl(1.6, 0.3, M(0x2b3350, 0.6), 0, 0.15, 0, 32), Lab.cyl(0.18, 4.2, Lab.mat.metal(0xc3cad6, 0.3), 0, 2.4, 0, 12));
    const beam = new T.Group(); beam.position.y = 4.5; root.add(beam); beam.add(Lab.box(13, 0.22, 0.4, Lab.mat.metal(0xc3cad6, 0.3), 0, 0, 0, 0.04));
    const pans = [-6, 6].map(x => { const g = new T.Group(); g.position.x = x; beam.add(g); g.add(Lab.cyl(2.4, 0.12, M(0x39456b, 0.6), 0, -1.6, 0, 40), Lab.cyl(0.04, 1.6, M(0xffffff, 0.5), 0, -0.8, 0, 6)); const s = new T.Group(); s.position.y = -1.5; g.add(s); return { g, s }; });
    const lbT = ctx.label('', V(0, 7.6, 0), 'red'); lbT.pri = 4;
    const sp = () => EQ[S.e].l.concat(EQ[S.e].r), nl = () => EQ[S.e].l.length;
    const tally = side => { const t = {}; sp().forEach((x, i) => { if ((i < nl()) === (side === 0)) for (const k in x[1]) t[k] = (t[k] || 0) + x[1][k] * S.c[i]; }); return t; };
    function rebuild() {
      pans.forEach(p => Lab.clearGroup(p.s)); const cnt = [0, 0];
      sp().forEach((x, i) => { const side = i < nl() ? 0 : 1; for (let k = 0; k < S.c[i]; k++) { const s = Lab.ionSprite(x[0], COL[i], 0.5), n = cnt[side]++; s.position.set(-1.5 + (n % 4) * 1.0, 0.55 + Math.floor(n / 4) * 1.0, 0.2); pans[side].s.add(s); } });
      const a = tally(0), b = tally(1), m = t => Object.keys(t).reduce((q, k) => q + t[k] * MA[k], 0), ml = m(a), mr = m(b); A.tg = clamp((ml - mr) / (ml + mr) * 1.2, -0.3, 0.3);
      const f = t => Object.keys(a).map(k => k + ' ' + (t[k] || 0)).join(' · '), ok = Object.keys(a).every(k => a[k] === b[k]);
      lbT.el.innerHTML = 'Vế trái: ' + f(a) + '<br>Vế phải: ' + f(b) + (ok ? '<br>✔ Đã cân bằng' : ''); return ok;
    }
    function paint() {
      const e = EQ[S.e], ok = rebuild(), bs = 'font-size:15px;padding:2px 10px;min-width:30px', row = h('div', { style: 'display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:8px;font-size:16px' });
      sp().forEach((x, i) => { if (i) row.append(h('b', { html: i === nl() ? '→' : '+', style: 'margin:0 4px' })); row.append(h('button', { class: 'btn', style: bs, html: '−', onclick: () => { S.c[i] = Math.max(1, S.c[i] - 1); paint(); } }), h('b', { html: `<span style="color:${COL[i]}">${S.c[i] > 1 ? S.c[i] : ''}${x[0]}</span>` }), h('button', { class: 'btn', style: bs, html: '+', onclick: () => { S.c[i] = Math.min(6, S.c[i] + 1); paint(); } })); });
      lead(hud, paint, S, EQ.map((x, k) => [x.n, () => { if (S.e !== k) { S.e = k; S.c = [1, 1, 1, 1]; S.show = false; } }, k === S.e ? 'on' : '']), 'Sơ đồ phản ứng: ' + e.l.map(x => x[0]).join(' + ') + ' → ' + e.r.map(x => x[0]).join(' + '),
        'Mỗi quả cầu là một phân tử (hoặc nguyên tử) chất. Dùng nút <b>+</b> và <b>−</b> để thêm bớt. <b>Dự đoán các hệ số sao cho số nguyên tử mỗi nguyên tố ở hai vế bằng nhau; khi đó cân sẽ thế nào?</b>',
        `Phương trình hóa học: <b>${e.a}</b>. ${ok ? 'Bạn đã cân bằng đúng. ' : ''}Khi số nguyên tử mỗi nguyên tố ở hai vế bằng nhau thì khối lượng hai vế cũng bằng nhau (cân thăng bằng). Chỉ được thay <b>hệ số</b> đứng trước công thức, <b>không được sửa chỉ số</b> trong công thức.`,
        [['↺ Đặt lại hệ số', () => S.c = [1, 1, 1, 1]]], row);
    }
    ctx.view([0, 5, 20], [0, 2.4, 0], { min: 6, max: 50 });
    ui.title(P, 'Lập phương trình hóa học', 'KHTN 8 · Phương trình hóa học');
    ui.p(P, 'Đĩa cân trái chứa các <b>chất tham gia</b>, đĩa cân phải chứa các <b>sản phẩm</b>. Cân lệch cho biết hai vế chưa bằng nhau về khối lượng.');
    ui.note(P, 'Ba bước lập phương trình: viết sơ đồ phản ứng → cân bằng số nguyên tử mỗi nguyên tố → viết phương trình hoàn chỉnh.');
    Lab.details(P, ANS, EQ.map(e => e.a).join('<br>') + '<br><b>Ý nghĩa:</b> phương trình cho biết tỉ lệ số nguyên tử, số phân tử (cũng là tỉ lệ số mol) giữa các chất, từ đó tính được khối lượng chất tham gia và sản phẩm.<br>Ví dụ: 2H₂ + O₂ → 2H₂O, cứ 4 g hydrogen phản ứng hết với 32 g oxygen tạo 36 g nước.');
    paint();
    return { hudOnly: true, update(dt) { A.tilt += clamp(A.tg - A.tilt, -dt * 0.6, dt * 0.6); beam.rotation.z = A.tilt; pans.forEach(p => p.g.rotation.z = -A.tilt); } };
  },
});

/* ---------- Da và điều hòa thân nhiệt ---------- */
Lab.register({
  id: 'dieu-hoa-than-nhiet', subject: 'khtn', group: 'KHTN 8 · Da và điều hòa thân nhiệt', icon: '🧊', title: 'Điều hòa thân nhiệt', desc: 'Mạch máu dưới da co dãn, tiết mồ hôi, run cơ khi trời nóng, lạnh',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { T: 25, show: false }, A = { T: 25 };
    const epi = new T.MeshStandardMaterial({ color: 0xf0c8a8, roughness: 0.8 }); root.add(Lab.box(12, 0.7, 5, epi, 0, 5.35, 0, 0.05), Lab.box(12, 3.2, 5, M(0xf4a8a0, 0.8), 0, 3.4, 0, 0.05), Lab.box(12, 1.6, 5, M(0xf6e0a0, 0.8), 0, 1.0, 0, 0.05));
    const vm = M(0xd0342c, 0.5), ves = [-0.9, 0.3, 1.5].map(y => { const m = new T.Mesh(new T.CylinderGeometry(0.22, 0.22, 12.1, 16), vm); m.rotation.z = Math.PI / 2; m.position.set(0, 3.2 + y, 2.5); root.add(m); return m; });
    const hairs = Array.from({ length: 9 }, (_, k) => { const g = new T.Group(); g.position.set(-5 + k * 1.25, 5.7, (k % 3 - 1) * 1.3); g.add(Lab.cyl(0.035, 1.6, M(0x3a2a20, 0.6), 0, 0.8, 0, 6)); root.add(g); return g; });
    const sw = Array.from({ length: 22 }, (_, k) => { const m = new T.Mesh(new T.SphereGeometry(0.11, 10, 8), Lab.mat.liquid(0x7fc4f0, 0.9)); m.x0 = -5.4 + ((k * 0.618) % 1) * 10.8; m.z0 = ((k * 0.377) % 1 - 0.5) * 4.2; m.ph = (k * 0.71) % 1; root.add(m); return m; });
    const gl = [-3, 0, 3].map(x => { const t = Lab.tube([V(x, 2.2, 2.52), V(x + 0.4, 3.0, 2.52), V(x - 0.3, 3.8, 2.52), V(x, 5.7, 2.52)], 0.09, M(0x7fa8d0, 0.5), 20); root.add(t); return t; });
    ctx.label('Lớp biểu bì', V(-4.4, 5.4, 2.6)); ctx.label('Lớp bì: mạch máu, tuyến mồ hôi', V(-3.2, 4.3, 2.6)); ctx.label('Lớp mỡ dưới da', V(-4.2, 1, 2.6)); const lbR = ctx.label('', V(1, 8.4, 0), 'red'), lbB = ctx.label('', V(7.4, 3, 0), 'red'); lbR.pri = lbB.pri = 4;
    function paint() {
      lead(hud, paint, S, [], 'Lát cắt của da',
        'Kéo thanh trượt để đổi nhiệt độ môi trường. <b>Dự đoán: trời nóng thì mạch máu dưới da và tuyến mồ hôi phản ứng thế nào? Trời lạnh thì sao? Thân nhiệt có đổi theo không?</b>',
        '<b>Trời nóng:</b> mạch máu dưới da <b>dãn</b> (da đỏ), tuyến mồ hôi tiết nhiều; mồ hôi bay hơi lấy nhiệt của cơ thể. <b>Trời lạnh:</b> mạch máu dưới da <b>co</b> (da tái), ngừng tiết mồ hôi, cơ chân lông co ("nổi da gà"), run cơ để sinh nhiệt. Nhờ đó thân nhiệt người luôn giữ quanh <b>37 °C</b>.',
        [], hS('Nhiệt độ môi trường', 0, 42, 1, S.T, v => S.T = v, v => v + ' °C'));
    }
    ctx.view([0, 6, 20], [0, 2.6, 0], { min: 6, max: 50 });
    ui.title(P, 'Da và điều hòa thân nhiệt', 'KHTN 8 · Da và điều hòa thân nhiệt');
    ui.p(P, 'Mô hình lát cắt da gồm ba lớp. Ống màu đỏ là <b>mạch máu</b>, ống màu xanh là <b>tuyến mồ hôi</b>, sợi nâu là <b>lông</b>.');
    ui.note(P, 'Hình đã lược bớt nhiều chi tiết (thụ quan, tuyến nhờn, dây thần kinh). Mức co dãn của mạch được vẽ đậm hơn thực tế.');
    Lab.details(P, ANS, '<b>Chức năng của da:</b> bảo vệ, cảm giác, bài tiết, điều hòa thân nhiệt.<br><b>Chống nóng:</b> uống đủ nước, mặc quần áo thoáng, tránh nắng gắt; say nắng phải đưa vào chỗ mát, chườm mát, cho uống nước.<br><b>Chống lạnh:</b> giữ ấm cổ, tay, chân; ăn đủ chất; vận động.');
    paint();
    return { hudOnly: true, update(dt, time) {
      A.T += clamp(S.T - A.T, -dt * 10, dt * 10); const hot = smooth(clamp((A.T - 26) / 12)), cold = smooth(clamp((20 - A.T) / 14));
      ves.forEach(m => m.scale.set(lerp(1, 1.5, hot) * lerp(1, 0.5, cold), 1, lerp(1, 1.5, hot) * lerp(1, 0.5, cold))); epi.color.set(0xf0c8a8).lerp(tc.set(0xf08a78), hot).lerp(tc.set(0xd8d2d8), cold * 0.8);
      hairs.forEach((g, k) => g.rotation.z = lerp(0.9, 0.08, cold) + (cold > 0.6 ? 0.03 * Math.sin(time * 40 + k) : 0));
      sw.forEach((m, k) => { m.visible = k < hot * 22; const f = (time * 0.25 + m.ph) % 1; m.position.set(m.x0, 5.74 + f * 0.9 * hot, m.z0); m.scale.setScalar(0.5 + f); m.material.opacity = 0.9 * (1 - f * 0.8); });
      root.position.x = cold > 0.6 ? 0.03 * Math.sin(time * 38) : 0;
      lbR.el.textContent = hot > 0.3 ? 'Mạch máu dãn, tiết mồ hôi → tỏa nhiệt' : cold > 0.3 ? 'Mạch máu co, nổi da gà, run cơ → giữ và sinh nhiệt' : 'Nhiệt độ dễ chịu: cơ thể cân bằng nhiệt';
      lbB.el.textContent = 'Thân nhiệt ≈ ' + fm(37 + 0.3 * hot - 0.3 * cold) + ' °C';
    } };
  },
});

/* ---------- Hiệu ứng nhà kính ---------- */
Lab.register({
  id: 'hieu-ung-nha-kinh', subject: 'khtn', group: 'KHTN 8 · Bảo vệ môi trường', icon: '🌍', title: 'Hiệu ứng nhà kính', desc: 'Khí carbon dioxide giữ nhiệt cho Trái Đất; nồng độ tăng thì nhiệt độ tăng',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { C: 280, show: false }, A = { C: 280 };
    root.add(Lab.box(22, 0.6, 7, M(0x5a9a4a, 0.9), 0, 0.3, 0, 0.05), Lab.box(22, 0.3, 7, M(0x6b4a2a, 0.9), 0, 0.05, 0, 0.05)); const sun = new T.Mesh(new T.SphereGeometry(1.3, 28, 20), new T.MeshBasicMaterial({ color: 0xffd040 })); sun.position.set(-9, 11.5, -1); root.add(sun);
    for (let k = 0; k < 5; k++) root.add(Lab.box(1.2, 1 + (k % 3) * 0.6, 1.2, M(0xc9ced6, 0.7), 3 + k * 1.5, 1.1 + (k % 3) * 0.3, -1.5, 0.04)); for (let k = 0; k < 5; k++) { const t = new T.Mesh(new T.ConeGeometry(0.6, 1.6, 8), M(0x2f7a3a, 0.8)); t.position.set(-8 + k * 1.3, 1.4, 1.5 - (k % 2)); root.add(t); }
    const sr = Array.from({ length: 14 }, (_, k) => { const m = new T.Mesh(new T.SphereGeometry(0.13, 8, 6), new T.MeshBasicMaterial({ color: 0xffd040 })); m.ph = k / 14; root.add(m); return m; });
    const ir = Array.from({ length: 30 }, (_, k) => { const m = new T.Mesh(new T.SphereGeometry(0.13, 8, 6), new T.MeshBasicMaterial({ color: 0xff4a3a })); m.ph = (k * 0.618) % 1; m.x0 = -9 + ((k * 0.377) % 1) * 18; m.q = (k + 0.5) / 30; root.add(m); return m; });
    const gas = Array.from({ length: 40 }, (_, k) => { const s = Lab.ionSprite('CO₂', '#6b7280', 0.36); s.x0 = -10 + ((k * 0.618) % 1) * 20; s.y0 = 6 + ((k * 0.377) % 1) * 2.2; s.ph = k; root.add(s); return s; });
    const lbT = ctx.label('', V(6.5, 11, 0), 'red'), lbL = ctx.label('Lớp khí nhà kính', V(-9.6, 8.8, 0)); lbT.pri = 4; ctx.label('Tia nhiệt từ mặt đất (đỏ)', V(8.6, 3.2, 0)); ctx.label('Ánh sáng mặt trời (vàng)', V(-5, 10.4, 0));
    function paint() {
      lead(hud, paint, S, [], 'Trái Đất và lớp khí quyển',
        'Mặt đất hấp thụ ánh sáng mặt trời rồi phát tia nhiệt trở lại bầu trời. Kéo thanh trượt để đổi nồng độ CO₂. <b>Dự đoán: nhiều CO₂ hơn thì số tia nhiệt thoát ra ngoài vũ trụ và nhiệt độ Trái Đất thay đổi thế nào?</b>',
        'Các khí nhà kính (CO₂, CH₄, hơi nước…) <b>giữ lại một phần tia nhiệt</b>, nhờ đó Trái Đất đủ ấm cho sự sống. Con người đốt nhiều nhiên liệu hóa thạch, phá rừng làm CO₂ tăng, nhiệt bị giữ lại nhiều hơn: Trái Đất <b>nóng lên</b>, gây biến đổi khí hậu, băng tan, nước biển dâng.',
        [], hS('Nồng độ CO₂ trong không khí', 280, 800, 10, S.C, v => S.C = v, v => v + ' ppm'));
    }
    ctx.view([0, 7, 26], [0, 3.6, 0], { min: 8, max: 60 });
    ui.title(P, 'Hiệu ứng nhà kính', 'KHTN 8 · Bảo vệ môi trường');
    ui.p(P, 'Chấm <b>vàng</b>: ánh sáng mặt trời chiếu xuống. Chấm <b>đỏ</b>: tia nhiệt từ mặt đất phát lên; một phần bị lớp khí nhà kính giữ lại và quay trở xuống.');
    ui.note(P, 'Nhiệt độ được tính theo quy tắc gần đúng: CO₂ tăng gấp đôi thì nhiệt độ trung bình tăng khoảng 3 °C. Mốc 280 ppm là trước thời kì công nghiệp; hiện nay khoảng 420 ppm.');
    Lab.details(P, ANS, '280 ppm → khoảng 14 °C · 420 ppm → khoảng 15,8 °C · 560 ppm → khoảng 17 °C.<br><b>Nguyên nhân ô nhiễm môi trường:</b> khí thải công nghiệp và sinh hoạt, hóa chất bảo vệ thực vật, chất thải rắn, chất phóng xạ.<br><b>Biện pháp:</b> tiết kiệm điện, dùng năng lượng tái tạo, trồng và bảo vệ rừng, giảm rác thải nhựa, đi lại bằng phương tiện công cộng.');
    paint();
    return { hudOnly: true, update(dt, time) {
      A.C += clamp(S.C - A.C, -dt * 300, dt * 300); const lg = Math.log2(A.C / 280), p = clamp(0.35 + 0.3 * lg, 0, 0.9), ng = Math.round(A.C / 20);
      gas.forEach((s, k) => { s.visible = k < ng; s.position.set(s.x0 + 0.3 * Math.sin(time * 0.6 + s.ph), s.y0 + 0.15 * Math.cos(time * 0.8 + s.ph), 0); });
      sr.forEach(m => { const f = (time * 0.25 + m.ph) % 1; m.position.set(lerp(-9, -9 + m.ph * 18, f), lerp(11.5, 0.7, f), 0.5); });
      ir.forEach(m => { const f = (time * 0.2 + m.ph) % 1, back = m.q < p; let y; if (!back) y = lerp(0.7, 13, f); else y = f < 0.45 ? lerp(0.7, 7, f / 0.45) : lerp(7, 0.7, (f - 0.45) / 0.55); m.position.set(m.x0 + (back && f > 0.45 ? 0.8 : 0), y, -0.3); });
      lbT.el.innerHTML = 'Nhiệt độ trung bình ≈ ' + fm(14 + 3 * lg) + ' °C<br>Tia nhiệt bị giữ lại: ' + Math.round(p * 100) + '%';
    } };
  },
});
})();
