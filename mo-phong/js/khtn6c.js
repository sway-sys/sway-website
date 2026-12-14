/* KHTN 6 – Tế bào và tổ chức cơ thể: cấu tạo tế bào, lớn lên và sinh sản của tế bào, từ tế bào đến cơ thể */
(function () {
'use strict';
const { V, clamp, lerp } = Lab.u, ui = Lab.ui, lead = Lab.lead, hS = Lab.hSlider;
const { ANS } = Lab.k, { wall } = Lab.kb, { noSh } = Lab.k10, { sld } = Lab.k12p, { SUB, GR, PI2, board, top, vw } = Lab.k6;
/* các hàm vẽ canvas dùng chung cho phần Sinh học lớp 6 */
const FONT = '"Be Vietnam Pro","Segoe UI","Segoe UI Emoji",sans-serif';
const rr = (x, a, b, w, hh, r) => { x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + hh, r); x.arcTo(a + w, b + hh, a, b + hh, r); x.arcTo(a, b + hh, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); };
const tx = (x, s, px, py, size = 34, col = '#fff', al = 'center', w = 600) => { x.font = `${w} ${size}px ${FONT}`; x.textAlign = al; x.textBaseline = 'middle'; x.fillStyle = col; x.fillText(s, px, py); };
const el = (x, cx, cy, rx, ry, fill, stroke, lw = 4, rot = 0) => { x.beginPath(); x.ellipse(cx, cy, rx, ry, rot, 0, 7); if (fill) { x.fillStyle = fill; x.fill(); } if (stroke) { x.strokeStyle = stroke; x.lineWidth = lw; x.stroke(); } };
const ln = (x, pts, col, lw = 4) => { x.strokeStyle = col; x.lineWidth = lw; x.lineCap = x.lineJoin = 'round'; x.beginPath(); pts.forEach((p, i) => i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])); x.stroke(); };
const cvs = (root, w, hh, px, y = 6.5) => { const bd = board(w, hh, px); bd.m.position.set(0, y, 0.05); root.add(bd.m); bd.W = px; bd.H = bd.c.height; bd.clear = () => bd.x.clearRect(0, 0, bd.W, bd.H); bd.done = () => { bd.tex.needsUpdate = true; }; return bd; };
Object.assign(Lab.k6, { rr, tx, el, ln, cvs });

/* ---------- Cấu tạo và chức năng các thành phần của tế bào ---------- */
Lab.register({
  id: 'cau-tao-te-bao', subject: SUB, group: GR + 'Cấu tạo và chức năng các thành phần của tế bào', icon: '🧬', title: 'Cấu tạo tế bào', desc: 'Chỉ lần lượt từng thành phần của tế bào động vật, tế bào thực vật, tế bào vi khuẩn: gọi tên, nêu chức năng, so sánh nhân sơ – nhân thực',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { k: 0, p: 0, show: false, d: 1 };
    const PT = { m: ['Màng tế bào', 'bao bọc tế bào chất, kiểm soát các chất đi vào và đi ra khỏi tế bào'], c: ['Tế bào chất', 'chất keo lỏng chứa các bào quan, là nơi diễn ra phần lớn hoạt động trao đổi chất của tế bào'], n: ['Nhân', 'có màng nhân bao bọc, chứa vật chất di truyền, là trung tâm điều khiển mọi hoạt động sống của tế bào'], v: ['Vùng nhân', 'chứa vật chất di truyền nhưng <b>không có màng nhân</b> bao bọc'], t: ['Thành tế bào', 'lớp vỏ cứng bên ngoài màng, giữ hình dạng và bảo vệ tế bào'], l: ['Lục lạp', 'chứa diệp lục, hấp thụ ánh sáng để quang hợp tạo chất hữu cơ'], k: ['Không bào', 'chứa nước và các chất hòa tan; ở tế bào thực vật trưởng thành không bào rất lớn'] };
    const TY = [['Tế bào động vật', [['m', 652, 135], ['c', 400, 385], ['n', 500, 280]], 'Tế bào động vật là <b>tế bào nhân thực</b>, không có thành tế bào và lục lạp.'], ['Tế bào thực vật', [['t', 710, 200], ['m', 694, 400], ['c', 340, 430], ['n', 365, 150], ['l', 640, 120], ['k', 500, 300]], 'Tế bào thực vật là <b>tế bào nhân thực</b>, có thêm thành tế bào, lục lạp và không bào lớn.'], ['Tế bào vi khuẩn', [['t', 500, 192], ['m', 560, 355], ['c', 350, 300], ['v', 500, 280]], 'Tế bào vi khuẩn là <b>tế bào nhân sơ</b>: chưa có nhân hoàn chỉnh, nhỏ hơn tế bào nhân thực rất nhiều.']];
    wall(root); const bd = cvs(root, 14, 5.6, 1400); noSh(root); const lb = top(ctx);
    const draw = () => { const x = bd.x; bd.clear();
      if (S.k === 0) { el(x, 500, 280, 215, 205, '#f8d3d9', '#c2566e', 12); [[390, 200], [600, 360], [565, 165], [420, 400], [620, 250], [360, 300]].forEach(q => el(x, q[0], q[1], 24, 12, '#e79aa8', null, 0, q[0])); el(x, 500, 280, 62, 58, '#9a5fb8', '#6d3a8a', 6); el(x, 515, 270, 18, 18, '#6d3a8a'); }
      else if (S.k === 1) { rr(x, 290, 50, 420, 460, 40); x.fillStyle = '#dff2c8'; x.fill(); x.strokeStyle = '#4f8f3a'; x.lineWidth = 20; x.stroke(); rr(x, 306, 66, 388, 428, 30); x.strokeStyle = '#c2566e'; x.lineWidth = 5; x.stroke(); el(x, 500, 300, 110, 150, '#bfe3f5', '#7fb6d6', 4); el(x, 365, 150, 44, 42, '#9a5fb8', '#6d3a8a', 5);
        [[640, 120], [652, 240], [640, 430], [390, 468], [350, 300], [540, 105], [520, 478], [650, 340]].forEach(q => el(x, q[0], q[1], 30, 16, '#3fa34a', '#2a7a35', 3, q[1])); }
      else { rr(x, 270, 190, 460, 180, 90); x.fillStyle = '#eef2c4'; x.fill(); x.strokeStyle = '#7a8f3a'; x.lineWidth = 16; x.stroke(); rr(x, 284, 204, 432, 152, 76); x.strokeStyle = '#c2566e'; x.lineWidth = 5; x.stroke();
        ln(x, Array.from({ length: 81 }, (_, i) => { const a = i / 80 * PI2 * 3; return [500 + (62 + 22 * Math.sin(a * 2.3)) * Math.cos(a), 280 + (26 + 12 * Math.sin(a * 1.7)) * Math.sin(a)]; }), '#6d3a8a', 7);
        ln(x, Array.from({ length: 41 }, (_, i) => [262 - i * 4.5, 280 + 16 * Math.sin(i * 0.5)]), '#7a8f3a', 5); [[340, 250], [370, 320], [640, 240], [660, 310], [600, 330], [400, 235]].forEach(q => el(x, q[0], q[1], 6, 6, '#b7a23a')); }
      const q = TY[S.k][1][S.p]; ln(x, [[q[1], q[2]], [900, 280]], '#ffd84a', 5); el(x, q[1], q[2], 11, 11, '#ffd84a'); rr(x, 900, 228, 450, 104, 22); x.fillStyle = '#ffd84a'; x.fill(); tx(x, S.show ? PT[q[0]][0] : '?', 1125, 282, 46, '#1a1d26', 'center', 700); bd.done(); S.d = 0; };
    function paint() { S.d = 1; const t = TY[S.k], q = PT[t[1][S.p][0]], n = t[1].length;
      lead(hud, paint, S, TY.map((x, i) => [x[0], () => { if (S.k !== i) { S.k = i; S.p = 0; S.show = false; } }, S.k === i ? 'on' : '']), 'Tế bào nhân thực có nhân hoàn chỉnh · Tế bào nhân sơ chưa có màng nhân',
        `Đây là mô hình ${t[0].toLowerCase()}. Đường màu vàng đang chỉ vào một thành phần. <b>Dự đoán: thành phần đó tên là gì? Nó giữ chức năng gì trong tế bào?</b>`,
        `<b>${q[0]}</b>: ${q[1]}. ${t[2]} Mọi tế bào đều có ba thành phần chính: <b>màng tế bào, tế bào chất, nhân hoặc vùng nhân</b>.`,
        [['◀ Thành phần trước', () => { S.p = (S.p + n - 1) % n; S.show = false; }], ['Thành phần tiếp theo ▶', () => { S.p = (S.p + 1) % n; S.show = false; }, 'pri']]); }
    vw(ctx);
    ui.title(P, 'Cấu tạo và chức năng các thành phần của tế bào', GR + 'Cấu tạo và chức năng các thành phần của tế bào');
    ui.p(P, 'Tế bào là <b>đơn vị cơ bản của sự sống</b>: mọi cơ thể sống đều cấu tạo từ tế bào, và tế bào thực hiện các hoạt động sống cơ bản. Tế bào có hình dạng, kích thước rất khác nhau tùy loại.');
    ui.note(P, 'Hình vẽ đơn giản hóa, chỉ giữ các thành phần học ở lớp 6; kích thước ba loại tế bào không vẽ theo cùng tỉ lệ.');
    Lab.details(P, ANS, TY.map(t => t[0] + ': ' + t[1].map(q => PT[q[0]][0].toLowerCase()).join(', ')).join('<br>'));
    paint();
    return { hudOnly: true, update() { if (S.d) draw(); lb.el.textContent = TY[S.k][0] + ' · thành phần ' + (S.p + 1) + ' / ' + TY[S.k][1].length; } };
  },
});

/* ---------- Sự lớn lên và sinh sản của tế bào ---------- */
Lab.register({
  id: 'te-bao-lon-len-sinh-san', subject: SUB, group: GR + 'Sự lớn lên và sinh sản của tế bào', icon: '➗', title: 'Tế bào lớn lên và sinh sản', desc: 'Một tế bào lớn lên rồi phân chia thành hai, hai thành bốn…: đếm số tế bào sau mỗi lần phân chia',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { n: 0, show: false, d: 1 }, A = { p: 1 }, W = 1400, H = 560, MAXN = 5;
    wall(root); const bd = cvs(root, 14, 5.6, W); noSh(root); const lb = top(ctx);
    const reg = (n, i) => { let r = [40, 20, W - 80, H - 40]; for (let k = n - 1; k >= 0; k--) { const b = (i >> k) & 1; r = r[2] >= r[3] * 1.2 ? [r[0] + b * r[2] / 2, r[1], r[2] / 2, r[3]] : [r[0], r[1] + b * r[3] / 2, r[2], r[3] / 2]; } return [r[0] + r[2] / 2, r[1] + r[3] / 2, 0.36 * Math.min(r[2], r[3])]; };
    const cell = (x, cx, cy, r, nu) => { el(x, cx, cy, r, r, '#f8d3d9', '#c2566e', Math.max(2, r * 0.07)); nu.forEach(d => el(x, cx + d * r, cy, r * 0.26, r * 0.26, '#9a5fb8', '#6d3a8a', Math.max(1.5, r * 0.03))); };
    const draw = () => { const x = bd.x, p = A.p; bd.clear();
      if (p >= 1) for (let i = 0; i < 1 << S.n; i++) { const c = reg(S.n, i); cell(x, c[0], c[1], c[2], [0]); }
      else for (let i = 0; i < 1 << (S.n - 1); i++) { const c = reg(S.n - 1, i);
        if (p < 0.5) { const g = p / 0.5; cell(x, c[0], c[1], c[2] * (1 + 0.22 * g), g < 0.6 ? [0] : [-(g - 0.6) * 1.0, (g - 0.6) * 1.0]); }
        else { const g = (p - 0.5) / 0.5; [0, 1].forEach(b => { const d = reg(S.n, i * 2 + b), s = b ? 1 : -1, ax = c[0] + s * c[2] * 0.4; cell(x, lerp(ax, d[0], g), lerp(c[1], d[1], g), lerp(c[2] * 0.85, d[2], g), [0]); }); } }
      bd.done(); S.d = p < 1 ? 1 : 0; };
    function paint() { S.d = 1; const N = 1 << S.n;
      lead(hud, paint, S, [], 'Tế bào lớn lên → nhân phân chia → tế bào chất phân chia → hai tế bào con',
        `Bắt đầu từ 1 tế bào. Mỗi lần bấm, mọi tế bào đều lớn lên rồi phân chia một lần. <b>Dự đoán: sau ${S.n + 1} lần phân chia sẽ có bao nhiêu tế bào? Quy luật là gì?</b>`,
        `Tế bào lấy chất dinh dưỡng để <b>lớn lên</b>; đến kích thước nhất định thì <b>sinh sản</b>: nhân tách thành hai, tế bào chất chia đôi, tạo <b>hai tế bào con</b>. Sau ${S.n} lần phân chia có 2${'⁰¹²³⁴⁵'[S.n]} = <b>${N} tế bào</b>; sau n lần có 2ⁿ tế bào. Nhờ đó cơ thể lớn lên và thay thế các tế bào già, chết hoặc bị tổn thương.`,
        [[S.n < MAXN ? '▶ Lớn lên và phân chia' : '✔ Đã đủ 5 lần', () => { if (S.n < MAXN && A.p >= 1) { S.n++; A.p = 0; } }, 'pri'], ['↺ Từ đầu', () => { S.n = 0; A.p = 1; }]]); }
    vw(ctx);
    ui.title(P, 'Sự lớn lên và sinh sản của tế bào', GR + 'Sự lớn lên và sinh sản của tế bào');
    ui.p(P, 'Tế bào non có kích thước nhỏ, nhờ trao đổi chất mà lớn dần thành tế bào trưởng thành. Tế bào trưởng thành có thể phân chia thành hai tế bào con.');
    ui.note(P, 'Trong mô phỏng tất cả tế bào phân chia cùng lúc; trong cơ thể không phải tế bào nào cũng phân chia liên tục.');
    Lab.details(P, ANS, 'Số tế bào sau 1, 2, 3, 4, 5 lần phân chia: 2, 4, 8, 16, 32 (= 2ⁿ).');
    paint();
    return { hudOnly: true, update(dt) { if (A.p < 1) { A.p = Math.min(1, A.p + Math.min(dt || 0.016, 0.05) / 3); S.d = 1; if (A.p >= 1) paint(); } if (S.d) draw(); lb.el.textContent = A.p < 1 ? (A.p < 0.5 ? 'Tế bào đang lớn lên, nhân tách đôi…' : 'Tế bào chất chia đôi…') : 'Sau ' + S.n + ' lần phân chia: ' + (1 << S.n) + ' tế bào'; } };
  },
});

/* ---------- Cơ thể đơn bào, đa bào · Tổ chức cơ thể đa bào ---------- */
Lab.register({
  id: 'to-chuc-co-the', subject: SUB, group: GR + 'Tổ chức cơ thể đa bào', icon: '🧍', title: 'Từ tế bào đến cơ thể', desc: 'Đi lần lượt qua các cấp độ tổ chức: tế bào → mô → cơ quan → hệ cơ quan → cơ thể, ở người và ở cây; so sánh với cơ thể đơn bào',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { k: 0, l: 0, show: false, d: 1 }, W = 1400, CY = 235;
    const KD = [['Cơ thể người', ['Tế bào cơ tim', 'Mô cơ tim', 'Tim', 'Hệ tuần hoàn', 'Cơ thể người']], ['Cây xanh', ['Tế bào thịt lá', 'Mô thịt lá', 'Lá', 'Hệ chồi', 'Cây']], ['Trùng giày (đơn bào)', []]], LV = ['Tế bào', 'Mô', 'Cơ quan', 'Hệ cơ quan', 'Cơ thể'];
    wall(root); const bd = cvs(root, 14, 5.6, W); noSh(root); const lb = top(ctx);
    const spin = (x, cx, cy, s) => { el(x, cx, cy, 100 * s, 22 * s, '#f2a0a8', '#c2566e', 4); el(x, cx, cy, 15 * s, 8 * s, '#8a4fa0'); }, pc = (x, cx, cy, s) => { rr(x, cx - 75 * s, cy - 55 * s, 150 * s, 110 * s, 14 * s); x.fillStyle = '#dff2c8'; x.fill(); x.strokeStyle = '#4f8f3a'; x.lineWidth = Math.max(3, 8 * s); x.stroke(); el(x, cx - 30 * s, cy - 15 * s, 16 * s, 16 * s, '#8a4fa0'); [[30, -25], [40, 20], [-20, 30], [5, 0]].forEach(q => el(x, cx + q[0] * s, cy + q[1] * s, 14 * s, 8 * s, '#3fa34a')); };
    const slot = (x, k, i, cx) => { if (k === 0) { if (i === 0) spin(x, cx, CY, 1); else if (i === 1) for (let j = 0; j < 5; j++) spin(x, cx + (j % 2 ? 26 : -26), CY - 84 + j * 42, 0.9); else if (i === 2) tx(x, '🫀', cx, CY, 180); else if (i === 3) { [['#e0403a', -1], ['#3a6fd9', 1]].forEach(q => { ln(x, [[cx + q[1] * 20, CY], [cx + q[1] * 70, CY - 120], [cx + q[1] * 110, CY - 150]], q[0], 9); ln(x, [[cx + q[1] * 70, CY - 120], [cx + q[1] * 40, CY - 165]], q[0], 7); ln(x, [[cx + q[1] * 20, CY], [cx + q[1] * 75, CY + 120], [cx + q[1] * 110, CY + 160]], q[0], 9); ln(x, [[cx + q[1] * 75, CY + 120], [cx + q[1] * 45, CY + 165]], q[0], 7); }); tx(x, '🫀', cx, CY, 100); } else tx(x, '🧍', cx, CY, 250); }
      else { if (i === 0) pc(x, cx, CY, 1); else if (i === 1) for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) pc(x, cx - 62 + b * 62, CY - 48 + a * 48, 0.4); else tx(x, ['🍃', '🌿', '🌳'][i - 2], cx, CY, i === 4 ? 230 : 170); } };
    const draw = () => { const x = bd.x; bd.clear();
      if (S.k === 2) { x.save(); x.translate(700, 260); x.rotate(-0.15); el(x, 0, 0, 300, 105, '#cfe8f3', '#5b9fc2', 8); for (let i = 0; i < 44; i++) { const a = i / 44 * PI2; ln(x, [[300 * Math.cos(a), 105 * Math.sin(a)], [322 * Math.cos(a + 0.05), 124 * Math.sin(a + 0.05)]], '#5b9fc2', 3); } el(x, -30, 0, 60, 34, '#8a4fa0'); el(x, 45, -22, 18, 14, '#6d3a8a'); el(x, -190, 10, 34, 34, '#ffffff', '#5b9fc2', 4); el(x, 200, -5, 34, 34, '#ffffff', '#5b9fc2', 4); [[110, 40], [-110, -45], [140, -40]].forEach(q => el(x, q[0], q[1], 20, 20, '#e9c46a')); ln(x, [[60, 100], [40, 50], [70, 30]], '#5b9fc2', 6); x.restore(); tx(x, 'Trùng giày: cơ thể chỉ gồm một tế bào', 700, 490, 36); }
      else for (let i = 0; i < 5; i++) { const cx = 150 + i * 275; if (i <= S.l) { slot(x, S.k, i, cx); tx(x, LV[i], cx, 462, 30, '#ffd84a', 'center', 700); tx(x, KD[S.k][1][i], cx, 506, 27, '#e8ecf5'); } else { rr(x, cx - 80, CY - 80, 160, 160, 24); x.strokeStyle = '#5a6aa0'; x.lineWidth = 4; x.setLineDash([12, 10]); x.stroke(); x.setLineDash([]); tx(x, '?', cx, CY, 70, '#5a6aa0'); } if (i < 4) tx(x, '→', cx + 137, CY, 54, i < S.l ? '#ffd84a' : '#5a6aa0'); }
      bd.done(); S.d = 0; };
    function paint() { S.d = 1; const one = S.k === 2;
      lead(hud, paint, S, KD.map((x, i) => [x[0], () => { if (S.k !== i) { S.k = i; S.l = 0; S.show = false; } }, S.k === i ? 'on' : '']), 'Tế bào → mô → cơ quan → hệ cơ quan → cơ thể',
        one ? 'Trùng giày sống trong nước ao, hồ. <b>Dự đoán: cơ thể nó gồm bao nhiêu tế bào? Một tế bào có làm được hết các việc: lấy thức ăn, di chuyển, lớn lên, sinh sản không?</b>' : `Bắt đầu từ một ${KD[S.k][1][0].toLowerCase()}. Kéo thanh trượt để lên từng cấp độ. <b>Dự đoán: nhiều tế bào giống nhau cùng làm một nhiệm vụ hợp lại thành gì? Cấp độ tiếp theo là gì?</b>`,
        one ? '<b>Cơ thể đơn bào</b> chỉ gồm <b>một tế bào</b> nhưng thực hiện đủ các hoạt động sống: lấy thức ăn, hô hấp, lớn lên, sinh sản, cảm ứng, vận động. Ví dụ: trùng giày, trùng roi, vi khuẩn, nấm men. <b>Cơ thể đa bào</b> gồm nhiều tế bào, mỗi loại tế bào đảm nhiệm một chức năng riêng. Ví dụ: cây lúa, con ếch, con người.' : 'Nhiều tế bào giống nhau cùng thực hiện một chức năng tạo thành <b>mô</b>; nhiều mô tạo thành <b>cơ quan</b>; nhiều cơ quan cùng thực hiện một hoạt động sống tạo thành <b>hệ cơ quan</b>; các hệ cơ quan phối hợp tạo thành <b>cơ thể</b>. ' + (S.k ? 'Ở cây có hai hệ cơ quan: hệ rễ và hệ chồi (thân, lá, hoa, quả).' : 'Ở người có các hệ: tuần hoàn, hô hấp, tiêu hóa, thần kinh, vận động, bài tiết…'), [],
        one ? undefined : sld(hS('Cấp độ tổ chức', 0, 4, 1, S.l, x => { S.l = x; S.d = 1; }, x => (x + 1) + ' / 5'))); }
    vw(ctx);
    ui.title(P, 'Tổ chức cơ thể đa bào', GR + 'Tổ chức cơ thể đa bào');
    ui.p(P, 'Cơ thể sinh vật có các quá trình sống cơ bản: cảm ứng và vận động, sinh trưởng, sinh sản, hô hấp, dinh dưỡng, bài tiết. Cơ thể đơn bào chỉ có một tế bào; cơ thể đa bào được tổ chức theo nhiều cấp độ.');
    Lab.details(P, ANS, 'Người: tế bào cơ tim → mô cơ tim → tim → hệ tuần hoàn → cơ thể.<br>Cây: tế bào thịt lá → mô thịt lá → lá → hệ chồi → cây.');
    paint();
    return { hudOnly: true, update() { if (S.d) draw(); lb.el.textContent = S.k === 2 ? 'Cơ thể đơn bào' : 'Đang ở cấp độ ' + (S.l + 1) + ' / 5 · ' + KD[S.k][0].toLowerCase(); } };
  },
});
})();
