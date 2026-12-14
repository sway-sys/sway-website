/* Toán 12 – Thống kê (độ phân tán của mẫu số liệu ghép nhóm) và Xác suất có điều kiện. */
(function () {
'use strict';
const { tx } = Lab.k6, { C, fm, pg, sg, dot, rc } = Lab.km, { arrow, circ } = Lab.km10, { sim, L, T, chip, hid } = Lab.km12;
const L5 = 'Thống kê', L6 = 'Xác suất có điều kiện';
const pc = v => fm(v * 100, 1) + '%';

/* ---------- Khoảng biến thiên, khoảng tứ phân vị ---------- */
sim('khoang-bien-thien-tu-phan-vi-ghep-nhom', L5, '↔️', 'Khoảng biến thiên và khoảng tứ phân vị', 'Hai cách đo độ phân tán của mẫu số liệu ghép nhóm. Thêm một giá trị bất thường để xem số đo nào bị kéo theo, số đo nào gần như đứng yên', E => {
  const { S, x } = E; Object.assign(S, { o: 0 }); const H = 30, F0 = [4, 10, 14, 8, 4, 0, 0, 0];
  const fr = () => { const f = F0.slice(); if (S.o) f[7] = 1; return f; };
  const qt = (f, p) => { const n = f.reduce((a, b) => a + b, 0); let cf = 0; for (let i = 0; i < f.length; i++) { if (cf + f[i] >= p * n && f[i]) return i * H + (p * n - cf) / f[i] * H; cf += f[i]; } return 0; };
  const st = () => { const f = fr(), last = f.reduce((m, v, i) => v ? i : m, 0), q1 = qt(f, 0.25), q3 = qt(f, 0.75); return { f, n: f.reduce((a, b) => a + b, 0), R: (last + 1) * H, q1, q3, dq: q3 - q1 }; };
  return { tt: () => 'Một giá trị bất thường làm thay đổi số đo nào?',
    q: () => `Thời gian tự học mỗi ngày (phút) của 40 học sinh, ghép thành các nhóm rộng 30 phút. <b>Dự đoán: khoảng biến thiên R và khoảng tứ phân vị Δ_Q bằng bao nhiêu? Nếu có thêm một bạn học tới gần 4 giờ (nhóm [210; 240)), số đo nào thay đổi mạnh, số đo nào gần như không đổi?</b>`,
    c: () => { const s = st(); return `<b>Khoảng biến thiên R = a(k+1) − a(1)</b> (đầu mút phải của nhóm cuối trừ đầu mút trái của nhóm đầu có dữ liệu) = ${fm(s.R)} − 0 = ${fm(s.R)}. Tứ phân vị tính bằng công thức nội suy trong nhóm chứa nó: Q₁ ≈ ${fm(s.q1, 1)}, Q₃ ≈ ${fm(s.q3, 1)}, nên <b>Δ_Q = Q₃ − Q₁ ≈ ${fm(s.dq, 1)}</b>. Thêm một giá trị bất thường: R nhảy từ 150 lên 240, còn Δ_Q chỉ nhích chút ít. R dễ tính nhưng chỉ dùng hai đầu mút nên rất nhạy với giá trị bất thường; Δ_Q đo độ phân tán của nửa giữa mẫu số liệu nên ổn định hơn. Giá trị nằm ngoài đoạn [Q₁ − 1,5Δ_Q; Q₃ + 1,5Δ_Q] được coi là bất thường.`; },
    btns: () => [[S.o ? '− Bỏ giá trị bất thường' : '＋ Thêm một giá trị bất thường', () => { S.o = 1 - S.o; }, 'pri']],
    top: () => { const s = st(); return `n = ${s.n} · R = ${S.show ? fm(s.R) : '?'} · Δ_Q = ${S.show ? fm(s.dq, 1) : '?'}`; },
    draw() { const s = st(), ox = 90, oy = 470, w = 88, uy = 24; sg(x, [ox, oy], [ox + 8 * w + 20, oy], C.w, 3); s.f.forEach((v, i) => { if (v) rc(x, ox + i * w, oy - v * uy, w, v * uy, i === 7 ? 'rgba(255,122,106,.5)' : 'rgba(111,182,255,.4)', i === 7 ? C.r : C.b, 3); if (v) tx(x, String(v), ox + i * w + w / 2, oy - v * uy - 18, 24, C.w, 'center', 700); });
      for (let i = 0; i <= 8; i++) tx(x, String(i * H), ox + i * w, oy + 24, 20, C.d); tx(x, 'phút', ox + 8 * w + 46, oy + 24, 20, C.d); tx(x, 'số học sinh', ox + 40, 70, 20, C.d);
      const X = v => ox + v / H * w; if (S.show) { sg(x, [X(0), oy + 56], [X(s.R), oy + 56], C.o, 5); sg(x, [X(0), oy + 46], [X(0), oy + 66], C.o, 4); sg(x, [X(s.R), oy + 46], [X(s.R), oy + 66], C.o, 4); tx(x, 'R = ' + fm(s.R), (X(0) + X(s.R)) / 2, oy + 82, 22, C.o, 'center', 800);
        [[s.q1, 'Q₁'], [s.q3, 'Q₃']].forEach(q => { sg(x, [X(q[0]), 100], [X(q[0]), oy], C.g, 3, [8, 6]); tx(x, q[1], X(q[0]), 84, 24, C.g, 'center', 800); }); rc(x, X(s.q1), 112, X(s.q3) - X(s.q1), 26, 'rgba(95,208,138,.35)', C.g, 3); }
      T(x, 'Cỡ mẫu n = ' + s.n, 90, 30, C.w, 800); T(x, 'Khoảng biến thiên R:', 160, 26, C.o); T(x, hid(S, fm(s.R)), 208, 42, C.o, 800); T(x, 'Q₁ = ' + hid(S, fm(s.q1, 1)) + '    Q₃ = ' + hid(S, fm(s.q3, 1)), 290, 28, C.g, 700); T(x, 'Khoảng tứ phân vị Δ_Q:', 360, 26, C.g); T(x, hid(S, fm(s.dq, 1)), 408, 42, C.g, 800); if (S.show) T(x, S.o ? 'R tăng mạnh, Δ_Q gần như cũ' : 'bấm thêm giá trị bất thường', 470, 24, C.d); },
    p: 'Với mẫu số liệu ghép nhóm có các nhóm [a₁; a₂), …, [a_k; a_(k+1)): khoảng biến thiên R = a_(k+1) − a₁ (tính trên các nhóm có tần số khác 0). Khoảng tứ phân vị Δ_Q = Q₃ − Q₁, trong đó Q₁, Q₃ là tứ phân vị thứ nhất và thứ ba của mẫu ghép nhóm. Δ_Q không bị ảnh hưởng nhiều bởi giá trị bất thường; cả hai số càng lớn thì mẫu số liệu càng phân tán.',
    note: 'Bảng số liệu là số liệu giả định để minh hoạ.',
    ans: 'Tần số 4; 10; 14; 8; 4 (n = 40): R = 150; Q₁ = 30 + (10 − 4)/10 · 30 = 48; Q₃ = 90 + (30 − 28)/8 · 30 = 97,5; Δ_Q = 49,5. Thêm một giá trị ở nhóm [210; 240): R = 240; Q₁ = 48,75; Q₃ ≈ 100,3; Δ_Q ≈ 51,6.' };
});

/* ---------- Phương sai, độ lệch chuẩn ---------- */
sim('phuong-sai-do-lech-chuan-ghep-nhom', L5, '🎯', 'Phương sai và độ lệch chuẩn', 'Hai máy đóng gói có cùng khối lượng trung bình nhưng máy nào ổn định hơn? Dồn dần số liệu của máy B ra hai phía để xem độ lệch chuẩn thay đổi', E => {
  const { S, x } = E; Object.assign(S, { t: 4 }); const MID = [492, 496, 500, 504, 508], FA = [2, 8, 20, 8, 2];
  const FB = () => [2 + S.t, 8, 20 - 2 * S.t, 8, 2 + S.t], sd = f => { const n = f.reduce((a, b) => a + b, 0), m = f.reduce((a, v, i) => a + v * MID[i], 0) / n, v = f.reduce((a, q, i) => a + q * (MID[i] - m) ** 2, 0) / n; return { n, m, v, s: Math.sqrt(v) }; };
  return { tt: () => 'Cùng số trung bình, máy nào đóng gói đều hơn?',
    q: () => `Mỗi máy đóng 40 gói đường loại 500 g; khối lượng các gói được ghép nhóm (rộng 4 g). Hai máy đều có khối lượng trung bình 500 g. <b>Dự đoán: máy nào ổn định hơn? Dùng số đo nào để so sánh? Khi số liệu của máy B dồn ra hai phía, số đo ấy thay đổi thế nào?</b>`,
    c: () => { const a = sd(FA), b = sd(FB()); return `Phương sai là trung bình của bình phương độ lệch so với số trung bình, tính với giá trị đại diện c_i của từng nhóm: <b>s² = [n₁(c₁ − x̄)² + … + n_k(c_k − x̄)²]/n</b>; độ lệch chuẩn s = √s². Máy A: s² = ${fm(a.v, 2)}, s ≈ ${fm(a.s, 2)} g. Máy B: s² = ${fm(b.v, 2)}, s ≈ ${fm(b.s, 2)} g. <b>${Math.abs(a.s - b.s) < 1e-9 ? 'Hai máy ổn định như nhau.' : a.s < b.s ? 'Máy A có độ lệch chuẩn nhỏ hơn nên đóng gói đều hơn.' : 'Máy B có độ lệch chuẩn nhỏ hơn nên đóng gói đều hơn.'}</b> Số liệu càng tập trung quanh số trung bình thì phương sai, độ lệch chuẩn càng nhỏ. Độ lệch chuẩn có cùng đơn vị với số liệu nên dễ diễn giải hơn phương sai.`; },
    extra: () => [E.sl('Dồn số liệu máy B ra hai phía', 0, 8, 1, 't', v => 'mức ' + v)],
    top: () => { const b = sd(FB()); return `Máy B: tần số ${FB().join('; ')} · s ≈ ${S.show ? fm(b.s, 2) : '?'}`; },
    draw() { const ox = 110, w = 120, uy = 8.6; [[FA, 250, 'Máy A', C.b, 'rgba(111,182,255,.4)'], [FB(), 510, 'Máy B', C.y, 'rgba(255,216,74,.35)']].forEach(d => { const f = d[0], oy = d[1], r = sd(f); sg(x, [ox - 20, oy], [ox + 5 * w + 20, oy], C.w, 3); f.forEach((v, i) => { if (v) rc(x, ox + i * w, oy - v * uy, w, v * uy, d[4], d[3], 3); tx(x, String(v), ox + i * w + w / 2, oy - v * uy - 16, 22, C.w, 'center', 700); });
        for (let i = 0; i <= 5; i++) tx(x, String(490 + i * 4), ox + i * w, oy + 22, 19, C.d); tx(x, d[2], ox + 20, oy - 185, 26, d[3], 'center', 800); const X = v => ox + (v - 490) / 4 * w; sg(x, [X(r.m), oy - 185], [X(r.m), oy], C.w, 2, [6, 6]);
        if (S.show) { sg(x, [X(r.m - r.s), oy - 196], [X(r.m + r.s), oy - 196], C.g, 6); sg(x, [X(r.m - r.s), oy - 206], [X(r.m - r.s), oy - 186], C.g, 4); sg(x, [X(r.m + r.s), oy - 206], [X(r.m + r.s), oy - 186], C.g, 4); tx(x, 'x̄ ± s', X(r.m + r.s) + 50, oy - 196, 22, C.g, 'center', 700); } });
      const a = sd(FA), b = sd(FB()), X2 = 860; T(x, 'Hai máy: x̄ = 500 g', 80, 28, C.w, 800, X2); T(x, 'Máy A', 150, 28, C.b, 800, X2); T(x, 's² = ' + hid(S, fm(a.v, 2)), 192, 28, C.b, 700, X2); T(x, 's = ' + hid(S, fm(a.s, 2) + ' g'), 232, 34, C.b, 800, X2); T(x, 'Máy B', 320, 28, C.y, 800, X2); T(x, 's² = ' + hid(S, fm(b.v, 2)), 362, 28, C.y, 700, X2); T(x, 's = ' + hid(S, fm(b.s, 2) + ' g'), 402, 34, C.y, 800, X2); T(x, 'Ổn định hơn:', 480, 26, C.w, 400, X2); T(x, hid(S, Math.abs(a.s - b.s) < 1e-9 ? 'như nhau' : a.s < b.s ? 'máy A' : 'máy B'), 522, 34, C.g, 800, X2); },
    p: 'Mẫu số liệu ghép nhóm có k nhóm với giá trị đại diện c₁, …, c_k và tần số n₁, …, n_k (n = n₁ + … + n_k), số trung bình x̄. Phương sai: s² = [n₁(c₁ − x̄)² + … + n_k(c_k − x̄)²]/n = (n₁c₁² + … + n_kc_k²)/n − x̄². Độ lệch chuẩn: s = √s². Hai số này đo mức độ phân tán của số liệu quanh số trung bình; trong tài chính, độ lệch chuẩn dùng để đo độ rủi ro.',
    note: 'Số liệu hai máy là số liệu giả định.',
    ans: 'Máy A (2; 8; 20; 8; 2): s² = (2·64 + 8·16 + 0 + 8·16 + 2·64)/40 = 12,8; s ≈ 3,58 g. Máy B mức 4 (6; 8; 12; 8; 6): s² = (6·64 + 8·16 + 8·16 + 6·64)/40 = 25,6; s ≈ 5,06 g.' };
});

/* ---------- Xác suất có điều kiện ---------- */
sim('xac-suat-co-dieu-kien', L6, '🔍', 'Xác suất có điều kiện', 'Chọn ngẫu nhiên một học sinh trong lớp 40 bạn. Khi biết thêm thông tin “bạn ấy là nam”, không gian mẫu thu hẹp lại và xác suất thay đổi', E => {
  const { S, x } = E; Object.assign(S, { a: 12, b: 12, m: 0 }); const NB = 16, NG = 24;
  return { tt: () => 'Biết thêm thông tin thì xác suất có thay đổi không?',
    q: () => `Lớp có 16 nam và 24 nữ; ${S.a} nam và ${S.b} nữ thích bơi (hình tô đặc). Chọn ngẫu nhiên một bạn. A: “bạn ấy thích bơi”; B: “bạn ấy là nam”. <b>Dự đoán: P(A) bằng bao nhiêu? Nếu biết chắc bạn được chọn là nam thì xác suất bạn ấy thích bơi là bao nhiêu? Hai số đó có bằng nhau không?</b>`,
    c: () => { const pa = (S.a + S.b) / 40, pab = S.a / 16; return `P(A) = ${S.a + S.b}/40 = ${fm(pa, 3)}. Khi biết B đã xảy ra, chỉ còn xét 16 bạn nam, trong đó ${S.a} bạn thích bơi: <b>P(A | B) = n(AB)/n(B) = ${S.a}/16 = ${fm(pab, 3)}</b>. Viết theo xác suất: <b>P(A | B) = P(AB)/P(B)</b> = (${S.a}/40)/(16/40). ${Math.abs(pa - pab) < 1e-9 ? 'Ở đây P(A | B) = P(A): việc biết bạn ấy là nam không làm thay đổi xác suất, A và B độc lập.' : 'P(A | B) ≠ P(A): thông tin “là nam” làm thay đổi xác suất, A và B không độc lập.'} Từ đó có công thức nhân: P(AB) = P(B) · P(A | B).`; },
    btns: () => [[S.m ? '↺ Xét cả lớp' : '🔍 Chỉ xét các bạn nam', () => { S.m = 1 - S.m; }, 'pri']],
    extra: () => [E.sl('Số nam thích bơi', 0, 16, 1, 'a', v => v), E.sl('Số nữ thích bơi', 0, 24, 1, 'b', v => v)],
    top: () => `16 nam (${S.a} thích bơi) · 24 nữ (${S.b} thích bơi)`,
    draw() { const ox = 70, oy = 110, g = 78, r = 26; if (S.m) rc(x, ox - 20, oy - 46, 2 * g * 2 + 4, 5 * g + 6, 'rgba(111,182,255,.10)', C.b, 3);
      for (let i = 0; i < 40; i++) { const boy = i < NB, k = boy ? i : i - NB, cx = boy ? ox + 30 + (k % 4) * g : ox + 4 * g + 70 + (k % 6) * g, cy = oy + Math.floor(k / (boy ? 4 : 6)) * g + (boy ? 0 : 0), like = boy ? k < S.a : k < S.b, col = boy ? C.b : C.p; x.globalAlpha = S.m && !boy ? 0.18 : 1; circ(x, [cx, cy], r, col, 4, like ? col : null); if (like) tx(x, '🏊', cx, cy + 1, 26, C.k); x.globalAlpha = 1; }
      tx(x, 'Nam (16)', ox + 30 + 1.5 * g, oy + 4 * g - 20, 24, C.b, 'center', 800); tx(x, 'Nữ (24)', ox + 4 * g + 70 + 2.5 * g, oy + 4 * g - 20, 24, C.p, 'center', 800); tx(x, 'tô đặc: thích bơi', ox + 290, oy + 4 * g + 84, 22, C.d);
      const pa = (S.a + S.b) / 40, pab = S.a / 16; T(x, 'A: thích bơi   B: là nam', 90, 26, C.w, 700); T(x, 'P(A) = ' + (S.a + S.b) + '/40', 165, 28, C.w); T(x, hid(S, fm(pa, 3)), 212, 40, C.w, 800); T(x, 'P(A | B) =', 300, 28, C.b); T(x, hid(S, S.a + '/16 = ' + fm(pab, 3)), 350, 40, C.b, 800); T(x, 'A và B:', 440, 26); T(x, hid(S, Math.abs(pa - pab) < 1e-9 ? 'độc lập' : 'không độc lập'), 485, 34, C.g, 800); },
    p: 'Cho hai biến cố A và B với P(B) > 0. Xác suất của A với điều kiện B (xác suất của A khi biết B đã xảy ra) là P(A | B) = P(AB)/P(B). Công thức nhân xác suất: P(AB) = P(B) · P(A | B) = P(A) · P(B | A). A và B độc lập khi và chỉ khi P(A | B) = P(A).',
    note: 'Số liệu lớp học là số liệu giả định.',
    ans: '12 nam và 12 nữ thích bơi: P(A) = 24/40 = 0,6; P(A | B) = 12/16 = 0,75. Nếu 8 nam và 12 nữ thích bơi: P(A) = 0,5 = P(A | B) = 8/16: A và B độc lập.' };
});

/* ---------- Công thức nhân và sơ đồ hình cây ---------- */
sim('lay-bi-khong-hoan-lai', L6, '🌳', 'Lấy bi không hoàn lại: sơ đồ hình cây', 'Lấy lần lượt hai viên bi, không trả lại. Xác suất ở lần lấy thứ hai phụ thuộc kết quả lần đầu: mỗi nhánh thứ hai là một xác suất có điều kiện', E => {
  const { S, x } = E; Object.assign(S, { k: 0, r: 5, g: 3 }); const NM = ['Cả hai bi đỏ', 'Hai bi khác màu', 'Bi thứ hai đỏ'], fr = (a, b) => a + '/' + b;
  const pr = () => { const r = S.r, g = S.g, n = r + g; return [[r / n, (r - 1) / (n - 1), fr(r, n), fr(r - 1, n - 1)], [r / n, g / (n - 1), fr(r, n), fr(g, n - 1)], [g / n, r / (n - 1), fr(g, n), fr(r, n - 1)], [g / n, (g - 1) / (n - 1), fr(g, n), fr(g - 1, n - 1)]]; };
  const sel = () => [[0], [1, 2], [0, 2]][S.k];
  return { tt: () => 'Xác suất “' + NM[S.k].toLowerCase() + '” bằng bao nhiêu?', chips: chip(S, NM),
    q: () => `Hộp có ${S.r} bi đỏ và ${S.g} bi xanh. Lấy ngẫu nhiên lần lượt hai bi, không hoàn lại. <b>Dự đoán: sau khi lấy được bi đỏ ở lần đầu, xác suất lần hai lấy được bi đỏ là bao nhiêu? Xác suất của biến cố “${NM[S.k].toLowerCase()}”?</b>`,
    c: () => { const p = pr(), s = sel(), tot = s.reduce((a, i) => a + p[i][0] * p[i][1], 0); return `Sau lần đầu, hộp còn ${S.r + S.g - 1} bi nên các xác suất ở tầng hai là xác suất có điều kiện, chẳng hạn P(lần 2 đỏ | lần 1 đỏ) = ${p[0][3]}. <b>Công thức nhân: xác suất của một nhánh bằng tích các xác suất dọc theo nhánh</b>. Biến cố “${NM[S.k].toLowerCase()}” gồm ${s.length} nhánh: ${s.map(i => p[i][2] + ' · ' + p[i][3]).join(' + ')} = <b>${fm(tot, 4)}</b>.${S.k === 2 ? ' Kết quả đúng bằng ' + fr(S.r, S.r + S.g) + ': xác suất bi thứ hai đỏ bằng xác suất bi thứ nhất đỏ, dù không hoàn lại (đây chính là công thức xác suất toàn phần).' : ''}`; },
    extra: () => [E.sl('Số bi đỏ', 2, 8, 1, 'r', v => v), E.sl('Số bi xanh', 2, 8, 1, 'g', v => v)],
    top: () => `${S.r} đỏ, ${S.g} xanh · ${NM[S.k]}`,
    draw() { const p = pr(), s = sel(), R0 = [80, 300], A = [[330, 170], [330, 430]], B = [[620, 100], [620, 240], [620, 360], [620, 500]], cl = [C.r, C.g, C.r, C.g], hi = i => S.show && s.includes(i);
      for (let i = 0; i < S.r + S.g; i++) { const cx = 46 + (i % 4) * 30, cy = 60 + Math.floor(i / 4) * 30; dot(x, [cx, cy], 12, i < S.r ? C.r : C.g); } rc(x, 26, 40, 132, 30 * Math.ceil((S.r + S.g) / 4) + 10, null, C.d, 2);
      [0, 1].forEach(i => { const on = S.show && s.some(j => (j < 2 ? 0 : 1) === i); sg(x, R0, A[i], on ? C.y : C.d, on ? 6 : 3); tx(x, p[i * 2][2], (R0[0] + A[i][0]) / 2 - 10, (R0[1] + A[i][1]) / 2 + (i ? 26 : -26), 26, C.w, 'center', 700); });
      [0, 1, 2, 3].forEach(i => { const a = A[i < 2 ? 0 : 1]; sg(x, a, B[i], hi(i) ? C.y : C.d, hi(i) ? 6 : 3); tx(x, p[i][3], (a[0] + B[i][0]) / 2, (a[1] + B[i][1]) / 2 + (i % 2 ? 24 : -24), 26, C.w, 'center', 700); dot(x, B[i], 20, cl[i]); tx(x, hid(S, fm(p[i][0] * p[i][1], 3)), B[i][0] + 40, B[i][1], 26, hi(i) ? C.y : C.d, 'left', 800); });
      dot(x, R0, 10, C.w); dot(x, A[0], 20, C.r); dot(x, A[1], 20, C.g); tx(x, 'lần 1', 330, 60, 22, C.d); tx(x, 'lần 2', 620, 40, 22, C.d);
      const tot = s.reduce((a, i) => a + p[i][0] * p[i][1], 0); T(x, NM[S.k], 90, 30, C.y, 800); T(x, 'P(lần 2 đỏ | lần 1 đỏ) =', 170, 24); T(x, hid(S, p[0][3]), 212, 34, C.w, 800); T(x, 'Số nhánh thuận lợi: ' + hid(S, String(s.length)), 290, 26); T(x, 'Xác suất:', 370, 26, C.y); T(x, hid(S, fm(tot, 4)), 420, 48, C.y, 800); },
    p: 'Công thức nhân xác suất: P(AB) = P(A) · P(B | A). Trên sơ đồ hình cây, xác suất ghi trên nhánh ở tầng thứ hai là xác suất có điều kiện; xác suất của một kết quả bằng tích các xác suất dọc theo đường đi từ gốc đến ngọn; xác suất của một biến cố bằng tổng xác suất của các đường đi thuận lợi.',
    ans: '5 đỏ, 3 xanh: P(cả hai đỏ) = 5/8 · 4/7 = 5/14 ≈ 0,357; P(khác màu) = 5/8 · 3/7 + 3/8 · 5/7 = 15/28 ≈ 0,536; P(bi thứ hai đỏ) = 5/8 · 4/7 + 3/8 · 5/7 = 5/8.' };
});

/* ---------- Công thức xác suất toàn phần ---------- */
sim('xac-suat-toan-phan', L6, '🌧️', 'Công thức xác suất toàn phần', 'Chia mọi khả năng thành hai trường hợp (trời mưa, không mưa) rồi cộng phần đóng góp của từng trường hợp. Mô hình diện tích cho thấy công thức ngay trên hình', E => {
  const { S, x } = E; Object.assign(S, { b: 30, p1: 40, p2: 10 });
  return { tt: () => 'Xác suất đi học muộn trong một ngày bất kì là bao nhiêu?',
    q: () => `Xác suất trời mưa là ${S.b}%. Nếu trời mưa, An đi học muộn với xác suất ${S.p1}%; nếu không mưa, xác suất muộn là ${S.p2}%. <b>Dự đoán: xác suất An đi học muộn trong một ngày bất kì là bao nhiêu? Có phải là trung bình cộng của ${S.p1}% và ${S.p2}% không?</b>`,
    c: () => { const b = S.b / 100, p1 = S.p1 / 100, p2 = S.p2 / 100, pa = b * p1 + (1 - b) * p2; return `Hình vuông cạnh 1 biểu diễn mọi khả năng: chiều ngang chia theo mưa / không mưa, mỗi cột chia theo muộn / không muộn. Diện tích phần “muộn” = ${fm(b, 2)} · ${fm(p1, 2)} + ${fm(1 - b, 2)} · ${fm(p2, 2)} = <b>${fm(pa, 4)}</b>. Đó là <b>công thức xác suất toàn phần: P(A) = P(B) · P(A | B) + P(B̄) · P(A | B̄)</b>. Kết quả là trung bình có trọng số của ${S.p1}% và ${S.p2}%, trọng số là xác suất của từng trường hợp, không phải trung bình cộng đơn giản (trừ khi P(B) = 50%).`; },
    extra: () => [E.sl('Xác suất trời mưa', 10, 90, 5, 'b', v => v + '%'), E.sl('Muộn khi trời mưa', 0, 100, 5, 'p1', v => v + '%'), E.sl('Muộn khi không mưa', 0, 100, 5, 'p2', v => v + '%')],
    top: () => `P(mưa) = ${S.b}% · P(muộn | mưa) = ${S.p1}% · P(muộn | không mưa) = ${S.p2}%`,
    draw() { const b = S.b / 100, p1 = S.p1 / 100, p2 = S.p2 / 100, ox = 150, oy = 90, s = 420, w1 = b * s; rc(x, ox, oy, s, s, null, C.w, 4); rc(x, ox, oy, w1, s, 'rgba(111,182,255,.18)', C.b, 2); rc(x, ox + w1, oy, s - w1, s, 'rgba(255,216,74,.10)', C.y, 2);
      if (p1 > 0) rc(x, ox, oy + s - p1 * s, w1, p1 * s, 'rgba(255,122,106,.6)', C.r, 3); if (p2 > 0) rc(x, ox + w1, oy + s - p2 * s, s - w1, p2 * s, 'rgba(255,122,106,.6)', C.r, 3);
      tx(x, 'mưa ' + S.b + '%', ox + w1 / 2, oy - 22, 22, C.b, 'center', 800); tx(x, 'không mưa ' + (100 - S.b) + '%', ox + w1 + (s - w1) / 2, oy - 22, 22, C.y, 'center', 800); tx(x, S.p1 + '%', ox - 14, oy + s - p1 * s / 2, 22, C.r, 'right', 700); tx(x, S.p2 + '%', ox + s + 14, oy + s - p2 * s / 2, 22, C.r, 'left', 700);
      if (S.show) { if (p1 * w1 > 26) tx(x, fm(b * p1, 3), ox + w1 / 2, oy + s - p1 * s / 2, 24, C.w, 'center', 800); if (p2 * s > 26) tx(x, fm((1 - b) * p2, 3), ox + w1 + (s - w1) / 2, oy + s - p2 * s / 2, 24, C.w, 'center', 800); } tx(x, 'phần đỏ: đi học muộn', ox + s / 2, oy + s + 26, 22, C.r);
      const pa = b * p1 + (1 - b) * p2; T(x, 'A: đi muộn   B: trời mưa', 90, 26, C.w, 700); T(x, 'Mưa và muộn: ' + hid(S, fm(b, 2) + ' · ' + fm(p1, 2) + ' = ' + fm(b * p1, 3)), 170, 24, C.b, 700); T(x, 'Không mưa và muộn:', 225, 24, C.y, 700); T(x, hid(S, fm(1 - b, 2) + ' · ' + fm(p2, 2) + ' = ' + fm((1 - b) * p2, 3)), 262, 24, C.y, 700); T(x, 'P(A) = tổng diện tích đỏ:', 350, 26, C.r); T(x, hid(S, fm(pa, 4)), 405, 50, C.r, 800); if (S.show) T(x, 'tức ' + pc(pa), 455, 26, C.d); },
    p: 'Công thức xác suất toàn phần: với hai biến cố A, B (0 < P(B) < 1), P(A) = P(B) · P(A | B) + P(B̄) · P(A | B̄). Trên sơ đồ hình cây, đó là tổng xác suất của các nhánh dẫn đến A. Dùng khi biến cố A có thể xảy ra theo nhiều “trường hợp” mà xác suất trong từng trường hợp đã biết.',
    note: 'Các xác suất trong bài là số liệu giả định.',
    ans: 'P(mưa) = 0,3; P(muộn | mưa) = 0,4; P(muộn | không mưa) = 0,1: P(muộn) = 0,3 · 0,4 + 0,7 · 0,1 = 0,19.' };
});

/* ---------- Công thức Bayes ---------- */
sim('cong-thuc-bayes-xet-nghiem', L6, '🧪', 'Công thức Bayes: xét nghiệm dương tính', 'Trong 1 000 người đi xét nghiệm, ai dương tính? Khi bệnh hiếm, phần lớn người dương tính lại là người khoẻ: đảo ngược xác suất có điều kiện bằng công thức Bayes', E => {
  const { S, x } = E; Object.assign(S, { p: 2, f: 5, s: 95, m: 0 });
  const cnt = () => { const sick = Math.round(10 * S.p), tp = Math.round(sick * S.s / 100), fp = Math.round((1000 - sick) * S.f / 100); return { sick, tp, fn: sick - tp, fp, tn: 1000 - sick - fp }; };
  return { tt: () => 'Xét nghiệm dương tính thì xác suất mắc bệnh là bao nhiêu?',
    q: () => `Một bệnh có tỉ lệ mắc ${S.p}% trong cộng đồng. Xét nghiệm phát hiện đúng ${S.s}% người bệnh, nhưng cũng báo dương tính nhầm ở ${S.f}% người khoẻ. Một người xét nghiệm ra dương tính. <b>Dự đoán: xác suất người đó thật sự mắc bệnh là bao nhiêu: khoảng ${S.s}%, hay thấp hơn nhiều?</b>`,
    c: () => { const c = cnt(), pb = c.tp / (c.tp + c.fp || 1), p = S.p / 100, s = S.s / 100, f = S.f / 100; return `Trong 1 000 người: ${c.sick} người bệnh (${c.tp} dương tính) và ${1000 - c.sick} người khoẻ (${c.fp} dương tính giả). Có ${c.tp + c.fp} người dương tính, trong đó chỉ ${c.tp} người bệnh: <b>P(bệnh | dương tính) ≈ ${c.tp}/${c.tp + c.fp} ≈ ${pc(pb)}</b> (đọc ở cột “dương tính” của bảng 2 × 2). <b>Công thức Bayes: P(B | A) = P(B) · P(A | B) / [P(B) · P(A | B) + P(B̄) · P(A | B̄)]</b> = ${fm(p, 2)} · ${fm(s, 2)} / (${fm(p, 2)} · ${fm(s, 2)} + ${fm(1 - p, 2)} · ${fm(f, 2)}) ≈ ${pc(p * s / (p * s + (1 - p) * f))}. P(dương tính | bệnh) và P(bệnh | dương tính) là hai số rất khác nhau: khi bệnh hiếm, số người khoẻ rất đông nên dương tính giả áp đảo. Vì vậy cần xét nghiệm lại để khẳng định.`; },
    btns: () => [[S.m ? '↺ Xem cả 1 000 người' : '🔍 Chỉ xét người dương tính', () => { S.m = 1 - S.m; }, 'pri']],
    extra: () => [E.sl('Tỉ lệ mắc bệnh', 1, 30, 1, 'p', v => v + '%'), E.sl('Dương tính giả', 1, 20, 1, 'f', v => v + '%')],
    top: () => `Tỉ lệ mắc ${S.p}% · độ nhạy ${S.s}% · dương tính giả ${S.f}%`,
    draw() { const c = cnt(), ox = 60, oy = 80, g = 17.6; for (let i = 0; i < 1000; i++) { const col = Math.floor(i / 25), row = i % 25; let fill, pos; if (i < c.tp) { fill = C.r; pos = 1; } else if (i < c.sick) { fill = 'rgba(255,122,106,.35)'; pos = 0; } else if (i < c.sick + c.fp) { fill = C.y; pos = 1; } else { fill = 'rgba(159,176,216,.28)'; pos = 0; } x.globalAlpha = S.m && !pos ? 0.2 : 1; x.fillStyle = fill; x.fillRect(ox + col * g, oy + row * g, g - 3, g - 3); } x.globalAlpha = 1;
      const lg = [[C.r, 'bệnh, dương tính: ' + c.tp], ['rgba(255,122,106,.35)', 'bệnh, âm tính: ' + c.fn], [C.y, 'khoẻ, dương tính giả: ' + c.fp], ['rgba(159,176,216,.28)', 'khoẻ, âm tính: ' + c.tn]]; lg.forEach((l, i) => { x.fillStyle = l[0]; x.fillRect(ox + (i % 2) * 360, 534 + Math.floor(i / 2) * 26 - 9, 18, 18); tx(x, l[1], ox + (i % 2) * 360 + 28, 534 + Math.floor(i / 2) * 26, 20, C.w, 'left'); });
      const pb = c.tp / (c.tp + c.fp || 1); T(x, '1 000 người xét nghiệm', 90, 28, C.w, 800); T(x, 'Người bệnh: ' + c.sick, 150, 26, C.r, 700); T(x, 'Dương tính: ' + (c.tp + c.fp) + ' người', 195, 26, C.y, 700); T(x, 'trong đó bệnh thật: ' + c.tp, 235, 26, C.r, 700); T(x, 'P(bệnh | dương tính):', 330, 26); T(x, hid(S, pc(pb)), 380, 50, C.g, 800); if (S.show) T(x, '= ' + c.tp + '/' + (c.tp + c.fp), 425, 24, C.d);
      /* bảng 2x2 */ const bx = L, by = 454, cw = [130, 110, 110, 100], rh = 30, rows = [['', 'dương tính', 'âm tính', 'tổng'], ['bệnh', c.tp, c.fn, c.sick], ['khoẻ', c.fp, c.tn, 1000 - c.sick], ['tổng', c.tp + c.fp, c.fn + c.tn, 1000]]; rows.forEach((r, i) => { let px = bx; r.forEach((v, j) => { rc(x, px, by + i * rh, cw[j], rh, i === 0 || j === 0 ? 'rgba(159,176,216,.16)' : (j === 1 && i > 0 && i < 3 ? 'rgba(255,216,74,.18)' : null), C.d, 1.5); tx(x, String(v), px + cw[j] / 2, by + i * rh + rh / 2 + 1, 19, i === 1 && j === 1 ? C.r : C.w, 'center', i === 0 || j === 0 ? 700 : 400); px += cw[j]; }); }); },
    p: 'Công thức Bayes: với hai biến cố A, B có P(A) > 0, P(B) > 0: P(B | A) = P(B) · P(A | B)/P(A), trong đó P(A) tính bằng công thức xác suất toàn phần P(A) = P(B) · P(A | B) + P(B̄) · P(A | B̄). Công thức cho phép tính xác suất của “nguyên nhân” B khi đã quan sát được “kết quả” A.',
    note: 'Tỉ lệ mắc bệnh, độ nhạy và tỉ lệ dương tính giả là số liệu giả định, không phải của một xét nghiệm cụ thể. Số người trong hình được làm tròn.',
    ans: 'Tỉ lệ mắc 2%, độ nhạy 95%, dương tính giả 5%: P(bệnh | +) = 0,02 · 0,95/(0,02 · 0,95 + 0,98 · 0,05) = 0,019/0,068 ≈ 27,9%.' };
});
})();
