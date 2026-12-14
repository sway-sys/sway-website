/* Vật lí 10 – Trọng lực và lực căng, công suất và hiệu suất, áp suất chất lỏng */
(function () {
'use strict';
const { V } = Lab.u, ui = Lab.ui, h = Lab.h, lead = Lab.lead, hS = Lab.hSlider, M = Lab.mat.matte;
const { tm, tabs, ball, basic, fm, ANS, D2R } = Lab.k, { wall } = Lab.kb, { arrow, line, graph, side, noSh, G, SUB, GR } = Lab.k10;

/* ---------- Trọng lực và lực căng ---------- */
Lab.register({
  id: 'luc-cang-day', subject: SUB, group: GR + 'Trọng lực và lực căng', icon: '🪢', title: 'Trọng lực và lực căng dây', desc: 'Vật treo bằng một dây và bằng hai dây chữ V: lực căng cân bằng với trọng lực; dây càng gần nằm ngang thì càng căng và có thể đứt',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, m: 3, th: 40, show: false }, A = { fall: 0 }, CX = -1.5, CY = 9.2, L = 3.4, FY = 3.4, TMAX = 80, K = 0.04;
    wall(root); root.add(Lab.box(11, 0.3, 1.2, M(0x8f98a8, 0.5), CX, CY + 0.15, 0, 0.04), Lab.box(13, 0.2, 3, M(0x39456b, 0.8), CX, FY - 0.1, 0, 0.03));
    const wt = Lab.box(1, 1, 1, M(0xd9413a, 0.55), 0, 0, 0, 0.08), st = [0, 1, 2].map(() => line(root, 0xffffff, 0.03)), aP = arrow(root, 0xff5a4a, 0.08), aT = [0, 1].map(() => arrow(root, 0x6fd0ff, 0.08)); root.add(wt); noSh(root);
    const lP = ctx.label('P', V(), 'red'), lT = [0, 1].map(() => ctx.label('T', V(), 'blue')), lb = ctx.label('', V(4.6, 8.4, 0), 'red'); lb.pri = 4;
    const Tn = () => S.m * G / (S.tab ? 2 * Math.cos(S.th * D2R) : 1);
    function paint() { const Pw = S.m * G, T = Tn();
      lead(hud, paint, S, ['Treo bằng một dây', 'Treo bằng hai dây'].map((n, i) => [n, () => { S.tab = i; }, S.tab === i ? 'on' : '']), S.tab ? '2·T·cosα = P' : 'T = P = m·g',
        S.tab ? `Treo vật ${S.m} kg bằng hai dây giống nhau, mỗi dây lệch ${S.th}° so với phương thẳng đứng và chịu được tối đa ${TMAX} N. <b>Dự đoán: kéo hai dây ra gần nằm ngang thì lực căng tăng hay giảm? Dây có thể đứt không?</b>`
          : `Vật ${S.m} kg treo đứng yên dưới một sợi dây. <b>Dự đoán: vật chịu những lực nào? Lực căng dây có hướng và độ lớn thế nào so với trọng lực?</b>`,
        S.tab ? `Hợp lực của hai lực căng cân bằng với trọng lực: 2·T·cosα = P → T = P/(2cosα) ≈ <b>${fm(T)} N</b>` + (T > TMAX ? ', vượt quá giới hạn nên <b>dây đứt</b>' : '') + '. Góc α càng lớn (dây càng gần nằm ngang) thì <b>lực căng càng lớn</b>, có thể lớn hơn cả trọng lượng của vật. Vì vậy dây phơi, dây cáp treo luôn được để hơi võng.'
          : `Vật chịu <b>trọng lực</b> P = m·g = ${fm(Pw)} N (đặt tại trọng tâm, hướng thẳng đứng xuống dưới) và <b>lực căng dây</b> T (dọc theo dây, hướng về điểm treo). Vật đứng yên nên hai lực cân bằng: <b>T = P = ${fm(Pw)} N</b>. Lực căng xuất hiện khi dây bị kéo căng và có ở mọi điểm trên dây.`,
        [], h('div', {}, hS('Khối lượng vật', 1, 6, 1, S.m, x => { S.m = x; paint(); }, x => x + ' kg'), S.tab ? hS('Góc lệch α của mỗi dây', 0, 80, 5, S.th, x => { S.th = x; paint(); }, x => x + '°') : null)); }
    ctx.view([0, 6, 26], [0, 4.6, 0], { min: 6, max: 60 });
    ui.title(P, 'Trọng lực và lực căng', GR + 'Trọng lực và lực căng');
    ui.p(P, '<b>Trọng lực</b> là lực hấp dẫn của Trái Đất tác dụng lên vật, đặt tại trọng tâm, hướng thẳng đứng xuống dưới. <b>Trọng lượng</b> là độ lớn của trọng lực: P = m·g.');
    ui.p(P, '<b>Lực căng</b> do sợi dây tác dụng lên vật khi dây bị kéo căng: cùng phương với dây, ngược chiều với lực kéo dãn dây.');
    ui.eq(P, 'P = m·g      T = P / (2·cosα)');
    Lab.details(P, ANS, 'm = 3 kg: P = 29,4 N. Một dây: T = 29,4 N.<br>Hai dây, α = 40°: T ≈ 19,2 N; α = 60°: T = 29,4 N; α = 80°: T ≈ 84,7 N &gt; 80 N → dây đứt.');
    paint();
    return { hudOnly: true, update(dt) { const Pw = S.m * G, T = Tn(), brk = T > TMAX, r = S.th * D2R, sz = 0.55 + 0.11 * S.m, kn = V(CX, CY - (S.tab ? L * Math.cos(r) : L), 0);
      A.fall = brk ? A.fall + dt : 0; const top = kn.y - (S.tab ? 0.7 : 0), y = Math.max(FY + sz / 2, top - sz / 2 - 0.5 * G * 2 * A.fall * A.fall); wt.scale.setScalar(sz); wt.position.set(CX, y, 0);
      const an = S.tab ? [V(CX - L * Math.sin(r), CY, 0), V(CX + L * Math.sin(r), CY, 0)] : [V(CX, CY, 0)];
      st.forEach((s, i) => { if (brk) return s.put(kn, kn); if (i < 2) s.put(an[i] || kn, kn); else s.put(kn, V(CX, top, 0)); });
      const c = V(CX, y, 0.75); aP.put(c, c.clone().add(V(0, -Pw * K, 0))); lP.anchor.copy(c).add(V(0.55, -Pw * K, 0));
      aT.forEach((a, i) => { const on = !brk && i < an.length, o = kn.clone().setZ(0.4), d = on ? an[i].clone().sub(kn).normalize().multiplyScalar(T * K) : V(); a.put(o, o.clone().add(d)); lT[i].on = on; lT[i].anchor.copy(o).add(d).add(V(i ? 0.55 : -0.55, 0.1, 0)); });
      lb.el.textContent = brk ? 'Dây đứt: T ≈ ' + fm(T) + ' N > ' + TMAX + ' N' : 'P = ' + fm(Pw) + ' N · T = ' + fm(T) + ' N' + (S.tab ? ' (mỗi dây)' : ''); } };
  },
});

/* ---------- Công suất và hiệu suất ---------- */
Lab.register({
  id: 'cong-suat-hieu-suat', subject: SUB, group: GR + 'Công suất và hiệu suất', icon: '🏗️', title: 'Công suất và hiệu suất', desc: 'Hai máy tời nâng cùng một thùng hàng trong thời gian khác nhau; động cơ tiêu thụ năng lượng nhiều hơn công có ích',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, t2: 8, H: 60, go: false, show: false }, A = { t: 0 }, FY = 3.4, TY = 9.0, U = 2, m = 20, hh = 2, W = m * G * hh, X = [-6.2, -2.4], T1 = 4, KB = 0.0046;
    wall(root); root.add(Lab.box(6.2, 0.3, 1.2, M(0x8f98a8, 0.5), -4.3, TY + 0.15, 0, 0.04), Lab.box(15, 0.2, 3, M(0x39456b, 0.8), 0, FY - 0.1, 0, 0.03));
    const cr = X.map((x, i) => { const b = Lab.box(1.1, 1.0, 1.1, M(i ? 0x3f8fe0 : 0xd9413a, 0.6), x, 0, 0, 0.06), mo = Lab.box(0.9, 0.5, 0.9, M(0x555f75, 0.5), x, TY + 0.55, 0, 0.05); root.add(b, mo); return { b, mo, r: line(root, 0xffffff, 0.025), l: ctx.label('', V(x, FY - 0.75, 0.8)) }; });
    const BAR = [['Toàn phần', 0x9aa4b8], ['Có ích', 0x3fb86a], ['Hao phí', 0xd9a93a]].map((b, i) => { const k = Lab.box(0.9, 1, 0.9, M(b[1], 0.5), 1.6 + i * 1.9, FY, 0, 0.04); root.add(k); return { m: k, l: ctx.label('', V()), n: b[0] }; }); noSh(root);
    const lb = ctx.label('', V(3.4, 9.3, 0), 'red'); lb.pri = 4;
    function paint() { const tp = W / (S.H / 100);
      lead(hud, paint, S, ['Công suất', 'Hiệu suất'].map((n, i) => [n, () => { S.tab = i; S.go = false; A.t = 0; }, S.tab === i ? 'on' : '']), S.tab ? 'H = W có ích / W toàn phần × 100 %' : 'P = A / t',
        S.tab ? 'Động cơ điện nâng thùng hàng 20 kg lên cao 2 m. Ba cột là năng lượng điện động cơ tiêu thụ (toàn phần), phần có ích để nâng thùng và phần hao phí. <b>Dự đoán: năng lượng tiêu thụ có bằng công nâng thùng không? Phần chênh lệch đi đâu?</b>'
          : `Hai máy tời cùng nâng một thùng hàng 20 kg lên cao 2 m. Máy 1 mất 4 s, máy 2 mất ${S.t2} s. <b>Dự đoán: máy nào thực hiện công lớn hơn? Máy nào “khỏe” hơn, vì sao?</b>`,
        S.tab ? `Năng lượng có ích bằng công nâng thùng: m·g·h = <b>${fm(W, 0)} J</b>. Với hiệu suất ${S.H} %, động cơ phải tiêu thụ ${fm(W, 0)} / ${fm(S.H / 100, 1)} ≈ <b>${fm(tp, 0)} J</b>; phần hao phí ≈ <b>${fm(tp - W, 0)} J</b> tỏa ra dưới dạng nhiệt (ma sát, dây dẫn nóng lên). <b>Hiệu suất</b> là tỉ số giữa năng lượng có ích và năng lượng toàn phần, luôn nhỏ hơn 100 %.`
          : `Hai máy thực hiện <b>công bằng nhau</b>: A = m·g·h = 20 × 9,8 × 2 = <b>${fm(W, 0)} J</b>. Nhưng P₁ = A/t = ${fm(W, 0)}/4 = <b>${fm(W / T1, 0)} W</b>, còn P₂ = ${fm(W, 0)}/${S.t2} ≈ <b>${fm(W / S.t2, 0)} W</b>: máy làm xong nhanh hơn có <b>công suất lớn hơn</b>. Công suất cho biết <b>tốc độ thực hiện công</b>; khi vật được kéo đều, P = F·v.`,
        [[S.go ? '↺ Hạ thùng xuống' : '▶ Bật máy', () => { S.go = !S.go; A.t = 0; }, 'pri']],
        h('div', {}, S.tab ? hS('Hiệu suất của động cơ', 40, 90, 10, S.H, x => { S.H = x; paint(); }, x => x + ' %') : hS('Thời gian nâng của máy 2', 2, 10, 1, S.t2, x => { S.t2 = x; S.go = false; A.t = 0; paint(); }, x => x + ' s'))); }
    ctx.view([0, 6, 26], [0, 4.6, 0], { min: 6, max: 60 });
    ui.title(P, 'Công suất và hiệu suất', GR + 'Công suất và hiệu suất');
    ui.p(P, '<b>Công suất</b> đặc trưng cho tốc độ thực hiện công: P = A / t, đơn vị oát (W). 1 W = 1 J/s.');
    ui.p(P, '<b>Hiệu suất</b> H = W<sub>ci</sub> / W<sub>tp</sub> × 100 % = P<sub>ci</sub> / P<sub>tp</sub> × 100 %. Luôn có năng lượng hao phí nên H &lt; 100 %.');
    ui.eq(P, 'P = A / t = F·v      H = W có ích / W toàn phần');
    Lab.details(P, ANS, 'A = 20 × 9,8 × 2 = 392 J. Máy 1: 392 / 4 = 98 W. Máy 2 (8 s): 49 W.<br>H = 60 %: W toàn phần ≈ 653 J, hao phí ≈ 261 J.');
    paint();
    return { hudOnly: true, update(dt) { if (S.go) A.t += dt; const t = A.t, tt = [T1, S.tab ? T1 : S.t2];
      cr.forEach((c, i) => { const on = !(S.tab && i), f = Math.min(t / tt[i], 1), y = FY + 0.5 + f * hh * U; c.b.visible = c.mo.visible = on; c.l.on = on; c.b.position.y = y; c.r.put(V(X[i], TY, 0), on ? V(X[i], y + 0.5, 0) : V(X[i], TY, 0));
        c.l.el.textContent = 'Máy ' + (i + 1) + (S.tab ? ': nâng 20 kg lên 2 m' : f >= 1 ? ': P = ' + fm(W / tt[i], 0) + ' W' : S.go ? ': đang nâng…' : ': ' + tt[i] + ' s'); });
      const f = Math.min(t / T1, 1), ci = W * f, tp = ci / (S.H / 100); [tp, ci, tp - ci].forEach((e, i) => { const b = BAR[i], hb = Math.max(e * KB, 0.02); b.m.visible = !!S.tab; b.l.on = !!S.tab; b.m.scale.y = hb; b.m.position.y = FY + hb / 2; b.l.anchor.set(b.m.position.x, FY + hb + 0.45, 0); b.l.el.textContent = b.n + ' ' + fm(e, 0) + ' J'; });
      lb.el.textContent = S.tab ? 'Hiệu suất H = ' + S.H + ' %' : 't = ' + fm(Math.min(t, Math.max(T1, S.t2))) + ' s · A = ' + fm(W, 0) + ' J mỗi máy'; } };
  },
});

/* ---------- Áp suất chất lỏng ---------- */
Lab.register({
  id: 'ap-suat-chat-long-10', subject: SUB, group: GR + 'Khối lượng riêng và áp suất chất lỏng', icon: '🌊', title: 'Áp suất chất lỏng theo độ sâu', desc: 'Hạ đầu đo áp suất xuống sâu dần trong ba chất lỏng có khối lượng riêng khác nhau: p = ρ·g·h, Δp = ρ·g·Δh',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { liq: 0, h: 0.4, show: false }, RHO = [1000, 800, 1260], NM = ['Nước', 'Dầu hỏa', 'Glycerol'], COL = [0x4aa3ff, 0xe9c46a, 0xd8ecff], CS = ['#2f6fd0', '#c8901f', '#7a8aa8'], YS = 8.9, U = 5, XT = -3.4, PM = 14;
    wall(root); const lq = Lab.box(3.3, U + 0.3, 1.0, tm(COL[0], 0.45), XT, YS - (U + 0.3) / 2, 0, 0.02); root.add(lq, Lab.box(3.5, U + 0.9, 1.2, tm(0xbfe0ff, 0.12), XT, YS - (U + 0.3) / 2 + 0.3, 0, 0.03), Lab.box(4.2, 0.2, 1.8, M(0x39456b, 0.8), XT, YS - U - 0.4, 0, 0.03));
    [0, 0.5, 1].forEach(d => { const s = Lab.textSprite(fm(d) + ' m', { size: 0.3 }); s.position.set(XT - 2.5, YS - d * U, 0.8); root.add(s, Lab.box(0.3, 0.04, 0.04, basic(0xffffff), XT - 1.9, YS - d * U, 0.7, 0.01)); });
    const pr = ball(0.2, basic(0xffd84a)), rod = line(root, 0xdfe6f5, 0.03), ar = [[0, 1], [0, -1], [1, 0], [-1, 0]].map(d => ({ d, a: arrow(root, 0xff5a4a, 0.06) })); root.add(pr); noSh(root);
    const lN = ctx.label('', V(XT, YS + 1.15, 0)), lb = ctx.label('', V(3.6, 8.3, 0), 'red'); lb.pri = 4; const gr = graph(220, 84);
    function paint() { const p = RHO[S.liq] * G * S.h; lq.material.color.set(COL[S.liq]); lN.el.innerHTML = NM[S.liq] + ' · ρ = ' + RHO[S.liq] + ' kg/m³';
      lead(hud, paint, S, NM.map((n, i) => [n, () => { S.liq = i; }, S.liq === i ? 'on' : '']), 'p = ρ·g·h → Δp = ρ·g·Δh',
        'Hạ đầu đo áp suất xuống sâu dần (kéo thanh trượt); các mũi tên cho biết chất lỏng ép lên đầu đo từ mọi phía. <b>Dự đoán: áp suất thay đổi thế nào theo độ sâu? Ở cùng độ sâu, đổi chất lỏng khác thì sao?</b>',
        `Chất lỏng gây áp suất <b>theo mọi phương</b>, <b>tỉ lệ thuận với độ sâu</b>: p = ρ·g·h = ${RHO[S.liq]} × 9,8 × ${fm(S.h, 2)} ≈ <b>${fm(p, 0)} Pa</b>. Độ chênh lệch áp suất giữa hai điểm trong chất lỏng: <b>Δp = ρ·g·Δh</b>. Ở cùng độ sâu, chất lỏng có <b>khối lượng riêng lớn hơn</b> gây áp suất lớn hơn.`,
        [], side([hS('Độ sâu h của đầu đo', 0, 1, 0.05, S.h, x => { S.h = x; paint(); }, x => fm(x, 2) + ' m')], gr)); }
    ctx.view([0, 6, 26], [0, 4.6, 0], { min: 6, max: 60 });
    ui.title(P, 'Khối lượng riêng. Áp suất chất lỏng', GR + 'Khối lượng riêng và áp suất chất lỏng');
    ui.p(P, '<b>Khối lượng riêng</b> ρ = m / V (kg/m³). <b>Áp suất</b> p = F<sub>N</sub> / S, đơn vị pascal (Pa): 1 Pa = 1 N/m².');
    ui.eq(P, 'p = p₀ + ρ·g·h      Δp = ρ·g·Δh');
    ui.note(P, 'Đầu đo trong mô phỏng chỉ áp suất do cột chất lỏng gây ra (không tính áp suất khí quyển p₀ ≈ 101 300 Pa).');
    Lab.details(P, ANS, 'Ở độ sâu 0,5 m: nước 4 900 Pa; dầu hỏa 3 920 Pa; glycerol ≈ 6 170 Pa.<br>Đồ thị p – h là đường thẳng qua gốc tọa độ, độ dốc bằng ρ·g.');
    paint();
    return { hudOnly: true, update() { const p = RHO[S.liq] * G * S.h, c = V(XT, YS - S.h * U, 0.75), Ln = 0.25 + 1.1 * p / 12400;
      pr.position.copy(c); rod.put(V(XT, YS + 0.8, 0.75), c); ar.forEach(o => { const d = V(o.d[0], o.d[1], 0); o.a.put(c.clone().addScaledVector(d, 0.3 + (S.h > 0 ? Ln : 0)), c.clone().addScaledVector(d, 0.3)); });
      lb.el.textContent = 'h = ' + fm(S.h, 2) + ' m · p ≈ ' + fm(p, 0) + ' Pa';
      gr.draw(RHO.map((r, i) => ({ pts: [[0, 0], [1, r * G / 1000]], col: i === S.liq ? CS[i] : '#c9cfdd' })).concat([{ pts: [[S.h, p / 1000]], col: '#c8202f', dots: 1 }]), 1, 0, PM, 'h (m)', 'p (kPa)'); } };
  },
});
/* ---------- Thực hành: đo tốc độ ---------- */
Lab.register({
  id: 'do-toc-do', subject: SUB, group: GR + 'Thực hành: Đo tốc độ', icon: '⏱️', title: 'Đo tốc độ bằng cổng quang điện', desc: 'Viên bi lăn trên máng nghiêng qua cổng quang điện: đo tốc độ trung bình trên một đoạn đường và tốc độ tức thời tại một điểm',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, go: false, show: false, runs: [[], []] }, A = { t: 9 }, U = 10.5, ang = Math.atan2(2.4, 12), S0 = V(-6.2, 7.7, 0), acc = 1, sE = 0.1, sF = 0.6, D = 0.02, SM = 1.15, NZ = [0.004, -0.006, 0.002, -0.004, 0.007];
    const tE = Math.sqrt(2 * sE / acc), tF = Math.sqrt(2 * sF / acc), TRUE = [tF - tE, D / (acc * tF)], gm = M(0xe9a23b, 0.5);
    wall(root); const g = new THREE.Group(); g.position.copy(S0); g.rotation.z = -ang; root.add(g);
    g.add(Lab.box(12.8, 0.14, 0.7, M(0x8f98a8, 0.5), 6.1, -0.07, 0, 0.03));
    [sE, sF].forEach(s => g.add(Lab.box(0.14, 1.3, 0.14, gm, s * U, 0.65, -0.45, 0.03), Lab.box(0.14, 0.14, 1.04, gm, s * U, 1.3, 0, 0.03), Lab.box(0.14, 1.3, 0.14, gm, s * U, 0.65, 0.45, 0.03)));
    const bi = ball(0.2, Lab.mat.metal(0xb9c2cf, 0.3)); g.add(bi);
    root.add(Lab.box(15, 0.2, 3, M(0x39456b, 0.8), 0, 3.3, 0, 0.03), Lab.box(0.22, S0.y - 3.5, 0.5, M(0x39456b, 0.8), S0.x + 0.4, (S0.y + 3.3) / 2 - 0.1, 0, 0.03), Lab.box(0.22, S0.y - 2.4 - 3.5, 0.5, M(0x39456b, 0.8), S0.x + 11.6, (S0.y - 2.4 + 3.3) / 2 - 0.1, 0, 0.03)); noSh(root);
    const W = (x, y) => V(S0.x + x * Math.cos(ang) + y * Math.sin(ang), S0.y - x * Math.sin(ang) + y * Math.cos(ang), 0);
    const lE = ctx.label('Cổng E', W(sE * U, 1.95)); ctx.label('Cổng F', W(sF * U, 1.95)); const lb = ctx.label('', V(3.6, 9.2, 0), 'red'); lb.pri = 4;
    function paint() { const R = S.runs[S.tab], n = R.length, m = n ? R.reduce((a, b) => a + b, 0) / n : 0, dg = S.tab ? 4 : 3; lE.on = !S.tab;
      const res = n ? R.map((x, j) => 'Lần ' + (j + 1) + ': ' + fm(x, dg) + ' s').join(' · ') + ' → trung bình t = <b>' + fm(m, dg) + ' s</b>' : 'Chưa có số liệu: bấm “Thả viên bi” vài lần để đo.';
      lead(hud, paint, S, tabs(S, ['Tốc độ trung bình', 'Tốc độ tức thời'], () => { S.go = false; A.t = 9; }), S.tab ? 'v = d / t  (d: đường kính viên bi)' : 'v = s / t  (s: quãng đường EF)',
        S.tab ? 'Chỉ dùng cổng F: đồng hồ đo thời gian viên bi (đường kính d = 2,00 cm) chắn tia sáng của cổng. <b>Dự đoán: vì sao thời gian chắn sáng rất ngắn lại cho biết tốc độ tức thời tại F? Nó lớn hơn hay nhỏ hơn tốc độ trung bình trên đoạn EF?</b>'
          : 'Viên bi lăn trên máng nghiêng qua hai cổng quang điện E và F cách nhau s = 0,500 m. Đồng hồ bắt đầu đếm khi bi qua E, dừng khi bi qua F. <b>Dự đoán: cần đo những đại lượng nào để tính tốc độ trung bình? Vì sao phải đo nhiều lần?</b>',
        n < 3 ? 'Hãy thả viên bi ít nhất ba lần để có số liệu rồi mới tính.' : (S.tab ? `Tốc độ tức thời tại F: v = d / t = 0,0200 / ${fm(m, 4)} ≈ <b>${fm(D / m, 2)} m/s</b>. Thời gian chắn sáng rất ngắn nên tốc độ gần như chưa kịp thay đổi. Giá trị này lớn hơn tốc độ trung bình trên đoạn EF vì bi lăn nhanh dần.` : `Tốc độ trung bình trên đoạn EF: v = s / t = 0,500 / ${fm(m, 3)} ≈ <b>${fm(0.5 / m, 2)} m/s</b>. Các lần đo lệch nhau chút ít do sai số ngẫu nhiên nên lấy <b>giá trị trung bình</b> của nhiều lần đo.`) + ' Cổng quang điện và đồng hồ hiện số đo được khoảng thời gian rất ngắn, chính xác hơn bấm đồng hồ bằng tay.',
        [['▶ Thả viên bi', () => { S.go = true; A.t = 0; }, 'pri'], ['🗑 Xóa số liệu', () => { S.runs[S.tab] = []; }]], h('div', { html: res, style: 'font-size:13px;margin-top:4px' })); }
    ctx.view([0, 6, 26], [0, 4.6, 0], { min: 6, max: 60 });
    ui.title(P, 'Thực hành: Đo tốc độ của vật chuyển động', GR + 'Thực hành: Đo tốc độ');
    ui.p(P, '<b>Cổng quang điện</b> phát một tia sáng tới cảm biến; khi vật chắn tia sáng, cổng gửi tín hiệu để đồng hồ đo thời gian hiện số bắt đầu hoặc dừng đếm.');
    ui.eq(P, 'v trung bình = s / t      v tức thời ≈ d / t');
    ui.note(P, 'Số liệu trong mô phỏng có sai số ngẫu nhiên nhỏ giữa các lần đo, giống phép đo thật. Chuyển động được quay chậm.');
    Lab.details(P, ANS, 'Đoạn EF = 0,500 m: t ≈ 0,648 s → v trung bình ≈ 0,77 m/s.<br>Tại F: bi đường kính 2,00 cm chắn sáng ≈ 0,0183 s → v ≈ 1,10 m/s.');
    paint();
    return { hudOnly: true, update(dt) { if (S.go) A.t += dt * 0.7; const t = A.t, s = Math.min(0.5 * acc * t * t, SM), R = S.runs[S.tab], n = R.length; bi.position.set(s * U, 0.2, 0);
      const disp = !S.go ? (n ? R[n - 1] : 0) : S.tab === 0 ? (t < tE ? 0 : Math.min(t, tF) - tE) : (t < tF ? 0 : TRUE[1]);
      lb.el.textContent = 'Đồng hồ đo thời gian: ' + fm(disp, S.tab ? 4 : 3) + ' s';
      if (S.go && s >= SM) { S.go = false; R.push(TRUE[S.tab] * (1 + NZ[n % 5])); if (R.length > 5) R.shift(); paint(); } } };
  },
});

/* ---------- Thực hành: đo gia tốc rơi tự do ---------- */
Lab.register({
  id: 'do-gia-toc-roi', subject: SUB, group: GR + 'Thực hành: Đo gia tốc rơi tự do', icon: '🧲', title: 'Đo gia tốc rơi tự do', desc: 'Nam châm điện thả trụ thép, cổng quang điện đo thời gian rơi: tính g = 2s/t², lấy trung bình nhiều lần đo và ghi kết quả kèm sai số',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { s: 0.6, go: false, show: false, runs: [] }, A = { t: 9 }, U = 6, X = -3.6, Y0 = 8.8, FY = 3.4, NZ = [0.006, -0.004, 0.009, -0.007, 0.003], gm = M(0xe9a23b, 0.5);
    wall(root); root.add(Lab.box(15, 0.2, 3, M(0x39456b, 0.8), 0, FY - 0.1, 0, 0.03), Lab.box(0.25, 6.4, 0.25, M(0x8f98a8, 0.5), X - 1.4, FY + 3.2, -0.3, 0.03), Lab.box(1.7, 0.16, 0.25, M(0x8f98a8, 0.5), X - 0.6, Y0 + 0.55, -0.3, 0.03), Lab.box(0.8, 0.5, 0.6, M(0xd9413a, 0.5), X, Y0 + 0.5, 0, 0.05));
    const gt = new THREE.Group(); gt.add(Lab.box(1.5, 0.14, 0.2, gm, X - 0.7, 0, -0.3, 0.03), Lab.box(0.16, 0.16, 0.9, gm, X - 0.5, 0, 0.1, 0.03), Lab.box(0.16, 0.16, 0.9, gm, X + 0.5, 0, 0.1, 0.03)); root.add(gt);
    const ob = Lab.cyl(0.17, 0.4, Lab.mat.metal(0xb9c2cf, 0.3), X, Y0, 0, 20); root.add(ob);
    [0, 0.2, 0.4, 0.6, 0.8].forEach(d => { const sp = Lab.textSprite(fm(d) + ' m', { size: 0.28 }); sp.position.set(X + 2.3, Y0 - d * U, 0.3); root.add(sp, Lab.box(0.3, 0.04, 0.04, basic(0xffffff), X + 1.5, Y0 - d * U, 0.3, 0.01)); }); noSh(root);
    ctx.label('Nam châm điện', V(X, Y0 + 1.25, 0)); const lG = ctx.label('Cổng quang điện', V()), lb = ctx.label('', V(3.4, 8.4, 0), 'red'); lb.pri = 4;
    const tt = () => Math.sqrt(2 * S.s / G);
    function paint() { const R = S.runs, n = R.length, m = n ? R.reduce((a, b) => a + b, 0) / n : 0, da = n ? R.reduce((a, b) => a + Math.abs(b - m), 0) / n : 0, g = n ? 2 * S.s / (m * m) : 0, rel = n ? 0.001 / S.s + 2 * da / m : 0;
      const res = n ? R.map((x, j) => 'Lần ' + (j + 1) + ': ' + fm(x, 3) + ' s').join(' · ') + ' → trung bình t = <b>' + fm(m, 3) + ' s</b>' : 'Chưa có số liệu: bấm “Ngắt điện nam châm” vài lần để đo.';
      lead(hud, paint, S, [], 'g = 2s / t²',
        `Nam châm điện giữ trụ thép; ngắt điện thì trụ rơi và đồng hồ bắt đầu đếm, tới cổng quang điện ở phía dưới s = ${fm(S.s, 3)} m thì dừng. <b>Dự đoán: từ s và t tính g thế nào? Đổi s thì g có đổi không? Kết quả đo nên ghi kèm sai số ra sao?</b>`,
        n < 3 ? 'Hãy đo ít nhất ba lần để có số liệu rồi mới tính.' : `Rơi tự do không vận tốc đầu: s = ½·g·t² → g = 2s / t² = 2 × ${fm(S.s, 3)} / ${fm(m, 3)}² ≈ <b>${fm(g, 1)} m/s²</b>. Sai số tuyệt đối trung bình của thời gian Δt ≈ ${fm(da, 3)} s; sai số tỉ đối δg = δs + 2·δt ≈ ${fm(rel * 100, 1)} % → <b>g = ${fm(g, 1)} ± ${fm(Math.max(g * rel, 0.1), 1)} m/s²</b>. Đổi quãng đường s, giá trị g thu được vẫn xấp xỉ 9,8 m/s².`,
        [['▶ Ngắt điện nam châm', () => { S.go = true; A.t = 0; }, 'pri'], ['🗑 Xóa số liệu', () => { S.runs = []; }]],
        h('div', {}, hS('Quãng đường rơi s', 0.2, 0.8, 0.2, S.s, x => { S.s = x; S.runs = []; S.go = false; A.t = 9; paint(); }, x => fm(x, 3) + ' m'), h('div', { html: res, style: 'font-size:13px;margin-top:4px' }))); }
    ctx.view([0, 6, 26], [0, 4.6, 0], { min: 6, max: 60 });
    ui.title(P, 'Thực hành: Đo gia tốc rơi tự do', GR + 'Thực hành: Đo gia tốc rơi tự do');
    ui.p(P, 'Đo quãng đường rơi s và thời gian rơi t của trụ thép thả không vận tốc đầu, rồi tính g = 2s / t².');
    ui.p(P, '<b>Sai số</b>: giá trị trung bình t̄ = (t₁ + t₂ + … + tₙ)/n; sai số tuyệt đối mỗi lần Δtᵢ = |t̄ − tᵢ|; sai số tỉ đối δt = Δt / t̄. Sai số tỉ đối của một thương hoặc tích bằng tổng các sai số tỉ đối.');
    ui.eq(P, 'g = 2s / t²      δg = δs + 2·δt      g = ḡ ± Δg');
    ui.note(P, 'Trong mô phỏng lấy sai số của thước Δs = 0,001 m và bỏ qua sai số dụng cụ của đồng hồ. Chuyển động được quay chậm.');
    Lab.details(P, ANS, 's = 0,600 m: t ≈ 0,350 s → g ≈ 9,8 m/s².<br>s = 0,200 m: t ≈ 0,202 s; s = 0,400 m: t ≈ 0,286 s; s = 0,800 m: t ≈ 0,404 s.');
    paint();
    return { hudOnly: true, update(dt) { if (S.go) A.t += dt * 0.5; const t = A.t, T0 = tt(), R = S.runs, n = R.length, cap = Math.min(S.s + 0.14, (Y0 - 0.2 - FY) / U), f = Math.min(0.5 * G * t * t, cap), gy = Y0 - 0.2 - S.s * U;
      ob.position.y = Y0 - f * U; gt.position.y = gy; lG.anchor.set(X - 2.6, gy + 0.1, 0);
      lb.el.textContent = 'Đồng hồ đo thời gian: ' + fm(S.go ? Math.min(t, T0) : n ? R[n - 1] : 0, 3) + ' s';
      if (S.go && f >= cap) { S.go = false; R.push(T0 * (1 + NZ[n % 5])); if (R.length > 5) R.shift(); paint(); } } };
  },
});
})();
