/* Toán 10 – Hàm số, hàm số bậc hai, dấu của tam thức bậc hai, phương trình quy về bậc hai */
(function () {
'use strict';
const { tx } = Lab.k6, { C, fm, pg, sg, dot, rc, axes } = Lab.km, { sim, plot, circ } = Lab.km10;
const L = 'Hàm số bậc hai và đồ thị';
const quad = (a, b, c) => { let s = (a === 1 ? '' : a === -1 ? '−' : fm(a)) + 'x²'; if (b) s += (b < 0 ? ' − ' : ' + ') + (Math.abs(b) === 1 ? '' : fm(Math.abs(b))) + 'x'; if (c) s += (c < 0 ? ' − ' : ' + ') + fm(Math.abs(c)); return s; };

/* ---------- Khái niệm hàm số: cước taxi theo từng khoảng ---------- */
sim('ham-so-cuoc-taxi', L, '🚕', 'Hàm số cho bởi nhiều công thức', 'Tiền taxi phụ thuộc quãng đường theo bốn khung giá: mỗi quãng đường cho đúng một số tiền nên đó là một hàm số, đồ thị là đường gấp khúc đi lên', E => {
  const { S, x } = E; Object.assign(S, { km: 14, tb: 0 }); const TR = [[1, 12], [10, 15], [31, 13], [40, 11]];
  const f = k => { if (k <= 0) return 0; let s = TR[0][1]; for (let i = 1; i < TR.length; i++) s += Math.max(0, Math.min(k, TR[i][0]) - TR[i - 1][0]) * TR[i][1]; return s; };
  const P2 = (u, v) => [110 + u * 17, 510 - v * 0.82], parts = k => { const r = [`${TR[0][1]}`]; let p = 1; for (let i = 1; i < TR.length && k > p; i++) { const d = Math.min(k, TR[i][0]) - p; r.push(`${fm(d)} · ${TR[i][1]}`); p = TR[i][0]; } return r; };
  return { tt: () => `Đi ${fm(S.km)} km taxi hết bao nhiêu tiền?`,
    q: () => `Bảng giá: 1 km đầu 12 nghìn; từ trên 1 đến 10 km: 15 nghìn/km; từ trên 10 đến 31 km: 13 nghìn/km; trên 31 km: 11 nghìn/km. <b>Dự đoán: đi ${fm(S.km)} km trả bao nhiêu? Đồ thị số tiền theo quãng đường là một đường thẳng hay gấp khúc? Vì sao đây là một hàm số?</b>`,
    c: () => `Với x = ${fm(S.km)} km: y = ${parts(S.km).join(' + ')} = <b>${fm(f(S.km))} nghìn đồng</b>. Mỗi giá trị x thuộc tập xác định D = (0; 40] cho <b>đúng một</b> giá trị y, nên y là <b>hàm số</b> của x, cho bởi bốn công thức trên bốn khoảng. Đồ thị là đường gấp khúc đi lên từ trái sang phải: hàm số <b>đồng biến</b> (x tăng thì y tăng); khung giá càng xa, đoạn thẳng càng thoải vì giá mỗi km giảm.`,
    btns: () => [[S.tb ? '🙈 Ẩn cách tính' : '🧾 Hiện cách tính từng khung', () => { S.tb = 1 - S.tb; }, 'pri']],
    extra: () => [E.sl('Quãng đường x', 0.5, 40, 0.5, 'km', v => fm(v) + ' km')],
    top: () => `x = ${fm(S.km)} km` + (S.tb || S.show ? ` · y = ${fm(f(S.km))} nghìn đồng` : ''),
    draw() { const on = S.tb || S.show, CL = [C.g, C.b, C.y, C.p]; sg(x, P2(0, 0), P2(41, 0), C.w, 4); sg(x, P2(0, 0), P2(0, 560), C.w, 4); for (let i = 5; i <= 40; i += 5) { sg(x, P2(i, 0), P2(i, 560), C.grid, 2); tx(x, String(i), P2(i, 0)[0], 532, 20, C.d); } for (let j = 100; j <= 500; j += 100) { sg(x, P2(0, j), P2(41, j), C.grid, 2); tx(x, String(j), 96, P2(0, j)[1], 20, C.d, 'right'); }
      tx(x, 'x (km)', P2(41, 0)[0] + 10, 532, 22, C.w, 'left'); tx(x, 'y (nghìn đồng)', 110, 40, 22, C.w, 'left'); let p = 0; TR.forEach(([e], i) => { sg(x, P2(Math.max(p, 0.01), f(Math.max(p, 0.01))), P2(e, f(e)), CL[i], 6); p = e; });
      const M = P2(S.km, f(S.km)); sg(x, M, P2(S.km, 0), C.w, 2, [8, 6]); sg(x, M, P2(0, f(S.km)), C.w, 2, [8, 6]); dot(x, M, 10, C.r);
      const X = 880; ['1 km đầu: 12', 'trên 1 đến 10 km: 15/km', 'trên 10 đến 31 km: 13/km', 'trên 31 km: 11/km'].forEach((t, i) => tx(x, t, X, 110 + i * 40, 24, CL[i], 'left', 700));
      tx(x, `x = ${fm(S.km)} km`, X, 310, 32, C.w, 'left', 800); if (on) { tx(x, 'y = ' + parts(S.km).join(' + '), X, 360, 24, C.w, 'left'); tx(x, `= ${fm(f(S.km))} nghìn`, X, 410, 38, C.r, 'left', 800); } else tx(x, 'y = ?', X, 380, 38, C.r, 'left', 800); },
    p: 'Nếu với mỗi giá trị x thuộc tập D có một và chỉ một giá trị y tương ứng thì y là hàm số của x; D là tập xác định. Hàm số đồng biến trên một khoảng nếu x tăng thì y tăng (đồ thị đi lên), nghịch biến nếu x tăng thì y giảm (đồ thị đi xuống).',
    note: 'Bảng giá là giả định, phỏng theo ví dụ về khung giá taxi trong chương trình.',
    ans: 'Đi 14 km: 12 + 9 · 15 + 4 · 13 = 199 nghìn đồng.' };
});

/* ---------- Đồ thị hàm số bậc hai: đỉnh, trục đối xứng, bảng giá trị ---------- */
sim('parabol-dinh-truc', L, '🌙', 'Parabol: đỉnh và trục đối xứng', 'Đổi a, b, c và quan sát parabol y = ax² + bx + c: bề lõm, vị trí đỉnh, trục đối xứng, khoảng đồng biến và nghịch biến; lập bảng giá trị đối xứng quanh đỉnh', E => {
  const { S, x } = E; Object.assign(S, { a: 1, b: -2, c: -3, dv: 0, tb: 0 }); const X0 = -8, X1 = 8, Y0 = -5, Y1 = 6, U = 42, A = () => S.a || 0.5;
  return { tt: () => `Parabol y = ${quad(A(), S.b, S.c)} có đỉnh ở đâu?`,
    q: () => `Cho hàm số y = ${quad(A(), S.b, S.c)}. <b>Dự đoán: parabol quay bề lõm lên hay xuống? Đỉnh và trục đối xứng ở đâu? Hàm số đồng biến trên khoảng nào?</b>`,
    c: () => { const a = A(), xv = -S.b / (2 * a), yv = S.c - S.b * S.b / (4 * a); return `a = ${fm(a)} ${a > 0 ? '> 0: bề lõm quay <b>lên</b>, đỉnh là điểm thấp nhất' : '< 0: bề lõm quay <b>xuống</b>, đỉnh là điểm cao nhất'}. Đỉnh I có hoành độ −b/(2a) = <b>${fm(xv, 2)}</b>, tung độ f(${fm(xv, 2)}) = <b>${fm(yv, 2)}</b>. Trục đối xứng: x = ${fm(xv, 2)}. Hàm số ${a > 0 ? 'nghịch biến' : 'đồng biến'} trên (−∞; ${fm(xv, 2)}) và ${a > 0 ? 'đồng biến' : 'nghịch biến'} trên (${fm(xv, 2)}; +∞). Giá trị ${a > 0 ? 'nhỏ' : 'lớn'} nhất của hàm số là ${fm(yv, 2)}. Đồ thị cắt trục tung tại (0; ${fm(S.c)}). |a| càng lớn parabol càng hẹp.`; },
    btns: () => [[S.dv ? '🙈 Ẩn đỉnh và trục' : '📍 Hiện đỉnh và trục đối xứng', () => { S.dv = 1 - S.dv; }, 'pri'], [S.tb ? '🙈 Ẩn bảng giá trị' : '🧮 Lập bảng giá trị', () => { S.tb = 1 - S.tb; }]],
    extra: () => [E.sl('Hệ số a', -2, 2, 0.5, 'a', () => fm(A())), E.sl('Hệ số b', -4, 4, 1, 'b', v => String(v)), E.sl('Hệ số c', -4, 4, 1, 'c', v => String(v))],
    top: () => { const a = A(), xv = -S.b / (2 * a), yv = S.c - S.b * S.b / (4 * a); return `y = ${quad(a, S.b, S.c)}` + (S.dv || S.show ? ` · đỉnh I(${fm(xv, 2)}; ${fm(yv, 2)})` : ''); },
    draw() { const a = A(), f = t => a * t * t + S.b * t + S.c, xv = -S.b / (2 * a), yv = f(xv), dv = S.dv || S.show, P2 = axes(x, 400, 320, U, X0, X1, Y0, Y1);
      plot(x, f, P2, X0, X1, Y0, Y1, C.y, 6); if (dv) { if (xv > X0 && xv < X1) sg(x, P2(xv, Y0), P2(xv, Y1), C.g, 3, [12, 8]); if (yv >= Y0 && yv <= Y1 && xv > X0 && xv < X1) { dot(x, P2(xv, yv), 10, C.r); tx(x, 'I', P2(xv, yv)[0] + 20, P2(xv, yv)[1] + (a > 0 ? 24 : -24), 28, C.r, 'center', 800); } }
      if (S.tb || S.show) [-2, -1, 1, 2].forEach(k => { const t = xv + k, v = f(t); if (t > X0 && t < X1 && v > Y0 && v < Y1) dot(x, P2(t, v), 7, C.b); });
      const X = 880; tx(x, 'y = ' + quad(a, S.b, S.c), X, 100, 34, C.y, 'left', 800); tx(x, a > 0 ? 'a > 0: bề lõm lên' : 'a < 0: bề lõm xuống', X, 150, 26, C.w, 'left', 700);
      if (dv) { tx(x, `Đỉnh I(${fm(xv, 2)}; ${fm(yv, 2)})`, X, 210, 30, C.r, 'left', 800); tx(x, `Trục: x = ${fm(xv, 2)}`, X, 252, 28, C.g, 'left', 700); }
      if (S.tb || S.show) { tx(x, 'x', X, 320, 26, C.d, 'left'); tx(x, 'y', X, 364, 26, C.d, 'left'); [-2, -1, 0, 1, 2].forEach((k, i) => { const t = xv + k; tx(x, fm(t, 2), X + 80 + i * 84, 320, 24, k ? C.b : C.r, 'center', 700); tx(x, fm(f(t), 2), X + 80 + i * 84, 364, 24, k ? C.b : C.r, 'center', 700); }); tx(x, 'Các giá trị y đối xứng qua đỉnh', X, 410, 22, C.d, 'left'); } },
    p: 'Đồ thị hàm số bậc hai y = ax² + bx + c (a ≠ 0) là một parabol có đỉnh I(−b/2a; −Δ/4a), trục đối xứng x = −b/2a, bề lõm quay lên nếu a > 0, quay xuống nếu a < 0.',
    ans: 'y = x² − 2x − 3: đỉnh I(1; −4), trục x = 1, nghịch biến trên (−∞; 1), đồng biến trên (1; +∞).' };
});

/* ---------- Thực tế: xe có qua được cổng hầm hình parabol không ---------- */
sim('xe-qua-ham-parabol', L, '🚛', 'Xe qua hầm hình parabol', 'Hầm có mặt cắt hình parabol rộng 8 m, cao 6 m: đổi bề rộng và chiều cao của xe tải để xem xe có chạm vòm không, từ đó tìm chiều cao tối đa cho mỗi bề rộng', E => {
  const { S, x } = E; Object.assign(S, { w: 2.4, h: 4, ms: 0 }); const f = t => 6 - 0.375 * t * t, P2 = (u, v) => [430 + u * 70, 510 - v * 70];
  return { tt: () => `Xe rộng ${fm(S.w)} m, cao ${fm(S.h)} m có qua được hầm không?`,
    q: () => `Mặt cắt hầm là parabol y = −0,375x² + 6 (đơn vị mét), rộng 8 m ở mặt đường, cao 6 m ở chính giữa. Xe tải đi đúng giữa hầm. <b>Dự đoán: xe rộng ${fm(S.w)} m, cao ${fm(S.h)} m có qua được không? Điểm nào của xe dễ chạm vòm nhất?</b>`,
    c: () => { const e = S.w / 2, y = f(e), ok = S.h < y; return `Điểm dễ chạm nhất là <b>hai góc trên</b> của thùng xe, có hoành độ x = ±${fm(e, 2)}. Tại đó vòm cao y = −0,375 · ${fm(e, 2)}² + 6 = <b>${fm(y, 2)} m</b>. Xe cao ${fm(S.h)} m ${ok ? '<b>thấp hơn</b> nên qua được' : '<b>không thấp hơn</b> nên chạm vòm'}. Điều kiện để qua hầm là h &lt; −0,375 · (w/2)² + 6: xe càng rộng thì chiều cao cho phép càng thấp. Chiều cao 6 m của hầm chỉ có ở đúng một điểm chính giữa.`; },
    btns: () => [[S.ms ? '🙈 Ẩn số đo' : '📏 Đo chiều cao vòm ở mép xe', () => { S.ms = 1 - S.ms; }, 'pri']],
    extra: () => [E.sl('Bề rộng xe', 1.6, 4, 0.2, 'w', v => fm(v) + ' m'), E.sl('Chiều cao xe', 2, 6, 0.1, 'h', v => fm(v) + ' m')],
    top: () => { const y = f(S.w / 2); return `Xe ${fm(S.w)} × ${fm(S.h)} m` + (S.ms || S.show ? ` · vòm ở mép xe cao ${fm(y, 2)} m · ${S.h < y ? 'qua được' : 'chạm vòm'}` : ''); },
    draw() { const e = S.w / 2, y = f(e), ok = S.h < y, ms = S.ms || S.show; sg(x, P2(-5.5, 0), P2(5.5, 0), C.w, 5); x.save(); x.beginPath(); for (let i = 0; i <= 80; i++) { const t = -4 + i * 0.1, p = P2(t, f(t)); if (i) x.lineTo(p[0], p[1]); else x.moveTo(p[0], p[1]); } x.closePath(); x.fillStyle = 'rgba(255,255,255,.07)'; x.fill(); x.restore(); plot(x, f, P2, -4, 4, 0, 6.2, C.y, 7);
      const a = P2(-e, S.h), b = P2(e, 0); rc(x, a[0], a[1], b[0] - a[0], b[1] - a[1], ok ? 'rgba(111,182,255,.50)' : 'rgba(255,122,106,.55)', C.w, 3); dot(x, P2(-e + 0.35, 0), 12, C.k); dot(x, P2(e - 0.35, 0), 12, C.k);
      tx(x, '8 m', P2(0, 0)[0], 540, 24, C.d); tx(x, '6 m', P2(0, 6)[0], P2(0, 6)[1] - 22, 24, C.y, 'center', 700);
      if (ms) { [-e, e].forEach(t => { sg(x, P2(t, 0), P2(t, y), C.g, 3, [8, 6]); dot(x, P2(t, y), 8, ok ? C.g : C.r); }); tx(x, fm(y, 2) + ' m', P2(e, y)[0] + 56, P2(e, y)[1], 26, C.g, 'center', 800); }
      const X = 900; tx(x, 'y = −0,375x² + 6', X, 110, 32, C.y, 'left', 800); tx(x, `Xe: rộng ${fm(S.w)} m, cao ${fm(S.h)} m`, X, 170, 26, C.b, 'left', 700);
      if (ms) { tx(x, `Mép xe: x = ±${fm(e, 2)}`, X, 240, 26, C.w, 'left'); tx(x, `Vòm tại đó: ${fm(y, 2)} m`, X, 280, 28, C.g, 'left', 800); tx(x, ok ? '✔ Xe qua được' : '✘ Xe chạm vòm', X, 350, 36, ok ? C.g : C.r, 'left', 800); } else tx(x, 'Qua được không?', X, 300, 34, C.w, 'left', 800); },
    p: 'Nhiều cổng, cầu, hầm có dạng parabol. Chọn hệ trục thích hợp (gốc ở giữa mặt đường, trục tung là trục đối xứng) để lập hàm số bậc hai rồi dùng nó trả lời câu hỏi về kích thước.',
    note: 'Kích thước hầm và xe là giả định.',
    ans: 'Xe rộng 2,4 m: vòm ở mép xe cao −0,375 · 1,2² + 6 = 5,46 m, nên xe phải thấp hơn 5,46 m.' };
});

/* ---------- Dấu của tam thức bậc hai và bất phương trình bậc hai ---------- */
sim('dau-tam-thuc-bac-hai', L, '➕', 'Dấu của tam thức bậc hai', 'Phần parabol nằm trên trục hoành ứng với f(x) > 0, phần nằm dưới ứng với f(x) < 0: đọc bảng xét dấu ngay trên đồ thị cho ba trường hợp của Δ', E => {
  const { S, x } = E; Object.assign(S, { a: 1, b: -1, c: -2, sd: 0 }); const X0 = -7, X1 = 7, Y0 = -5, Y1 = 6, U = 44, A = () => S.a || 1;
  return { tt: () => `f(x) = ${quad(A(), S.b, S.c)} dương khi nào?`,
    chips: () => [['Δ > 0', [1, -1, -2]], ['Δ = 0', [1, -2, 1]], ['Δ < 0', [1, 0, 2]], ['a < 0', [-1, 2, 3]]].map(([n, v]) => [n, () => { [S.a, S.b, S.c] = v; S.show = false; }, S.a === v[0] && S.b === v[1] && S.c === v[2] ? 'on' : '']),
    q: () => `Cho f(x) = ${quad(A(), S.b, S.c)}. <b>Dự đoán: f(x) mang dấu dương với những x nào, âm với những x nào? Dấu của f(x) liên quan thế nào đến dấu của hệ số a?</b>`,
    c: () => { const a = A(), D = S.b * S.b - 4 * a * S.c, sa = a > 0 ? 'dương' : 'âm', so = a > 0 ? 'âm' : 'dương'; if (D < 0) return `Δ = ${fm(D)} &lt; 0: parabol không cắt trục hoành, nằm hẳn về một phía. f(x) <b>luôn ${sa}</b>, tức là <b>cùng dấu với a</b> với mọi x.`; if (D === 0) return `Δ = 0: parabol tiếp xúc trục hoành tại x = ${fm(-S.b / (2 * a), 2)}. f(x) <b>cùng dấu với a</b> (${sa}) với mọi x ≠ ${fm(-S.b / (2 * a), 2)}, và bằng 0 tại đó.`;
      const r = Math.sqrt(D), x1 = Math.min((-S.b - r) / (2 * a), (-S.b + r) / (2 * a)), x2 = Math.max((-S.b - r) / (2 * a), (-S.b + r) / (2 * a)); return `Δ = ${fm(D)} &gt; 0: f(x) có hai nghiệm x₁ = ${fm(x1, 2)}, x₂ = ${fm(x2, 2)}. Trong khoảng hai nghiệm (${fm(x1, 2)}; ${fm(x2, 2)}) f(x) <b>trái dấu với a</b> (${so}); ngoài khoảng hai nghiệm f(x) <b>cùng dấu với a</b> (${sa}): “trong trái, ngoài cùng”. Vậy f(x) &gt; 0 khi ${a > 0 ? `x &lt; ${fm(x1, 2)} hoặc x &gt; ${fm(x2, 2)}` : `${fm(x1, 2)} &lt; x &lt; ${fm(x2, 2)}`}.`; },
    btns: () => [[S.sd ? '🙈 Ẩn bảng xét dấu' : '➕ Tô dấu trên đồ thị', () => { S.sd = 1 - S.sd; }, 'pri']],
    extra: () => [E.sl('Hệ số a', -2, 2, 1, 'a', () => fm(A())), E.sl('Hệ số b', -4, 4, 1, 'b', v => String(v)), E.sl('Hệ số c', -4, 4, 1, 'c', v => String(v))],
    top: () => { const a = A(), D = S.b * S.b - 4 * a * S.c; return `f(x) = ${quad(a, S.b, S.c)} · Δ = ${fm(D)}`; },
    draw() { const a = A(), f = t => a * t * t + S.b * t + S.c, D = S.b * S.b - 4 * a * S.c, sd = S.sd || S.show, P2 = axes(x, 400, 300, U, X0, X1, Y0, Y1);
      if (sd) { const N = 280; for (let i = 0; i < N; i++) { const t0 = X0 + (X1 - X0) * i / N, t1 = X0 + (X1 - X0) * (i + 1) / N, v = f((t0 + t1) / 2); rc(x, P2(t0, 0)[0], 536, P2(t1, 0)[0] - P2(t0, 0)[0] + 1, 26, v > 0 ? 'rgba(95,208,138,.85)' : v < 0 ? 'rgba(255,122,106,.85)' : C.w, null); } plot(x, t => f(t) > 0 ? f(t) : NaN, P2, X0, X1, Y0, Y1, C.g, 7); plot(x, t => f(t) < 0 ? f(t) : NaN, P2, X0, X1, Y0, Y1, C.r, 7); } else plot(x, f, P2, X0, X1, Y0, Y1, C.y, 6);
      const rs = D > 0 ? [(-S.b - Math.sqrt(D)) / (2 * a), (-S.b + Math.sqrt(D)) / (2 * a)].sort((p, q) => p - q) : D === 0 ? [-S.b / (2 * a)] : []; rs.forEach((r, i) => { if (r > X0 && r < X1) { dot(x, P2(r, 0), 9, C.w); if (sd) tx(x, fm(r, 2), P2(r, 0)[0], 518, 20, C.w, 'center', 800); } });
      
      const X = 880; tx(x, 'f(x) = ' + quad(a, S.b, S.c), X, 100, 32, C.y, 'left', 800); tx(x, `Δ = ${fm(D)} ${D > 0 ? '> 0' : D < 0 ? '< 0' : ''}`, X, 150, 28, C.w, 'left', 700); tx(x, 'a = ' + fm(a) + (a > 0 ? ' > 0' : ' < 0'), X, 190, 28, C.w, 'left', 700);
      if (sd) { tx(x, 'Xanh lá: f(x) > 0', X, 270, 26, C.g, 'left', 700); tx(x, 'Đỏ: f(x) < 0', X, 310, 26, C.r, 'left', 700); tx(x, D > 0 ? 'Trong trái, ngoài cùng dấu a' : 'Luôn cùng dấu với a', X, 380, 28, C.w, 'left', 800); } },
    p: 'Cho f(x) = ax² + bx + c (a ≠ 0). Nếu Δ < 0 thì f(x) cùng dấu với a với mọi x. Nếu Δ = 0 thì f(x) cùng dấu với a với mọi x ≠ −b/2a. Nếu Δ > 0 thì f(x) trái dấu với a trong khoảng hai nghiệm và cùng dấu với a ngoài khoảng đó.',
    ans: 'x² − x − 2 > 0 ⇔ x < −1 hoặc x > 2.<br>x² − x − 2 ≤ 0 ⇔ −1 ≤ x ≤ 2.' };
});

/* ---------- Phương trình chứa căn: nghiệm ngoại lai sau khi bình phương ---------- */
sim('phuong-trinh-chua-can', L, '√', 'Phương trình chứa căn', 'Bình phương hai vế của √(x + k) = x − m làm xuất hiện thêm nhánh dưới y = −√(x + k): giao điểm với nhánh đó là nghiệm ngoại lai, phải thử lại để loại', E => {
  const { S, x } = E; Object.assign(S, { k: 3, m: 3, sq: 0 }); const X0 = -6, X1 = 9, Y0 = -5, Y1 = 6, U = 44;
  const sol = () => { const b = -(2 * S.m + 1), c = S.m * S.m - S.k, D = b * b - 4 * c; if (D < 0) return []; return [(-b - Math.sqrt(D)) / 2, (-b + Math.sqrt(D)) / 2].filter((v, i, a) => a.indexOf(v) === i).map(v => ({ v, ok: v - S.m >= -1e-9 })); };
  const rhs = () => 'x' + (S.m > 0 ? ' − ' + S.m : S.m < 0 ? ' + ' + -S.m : ''), rad = () => 'x' + (S.k ? ' + ' + S.k : '');
  return { tt: () => `Giải phương trình √(${rad()}) = ${rhs()}`,
    q: () => `Bình phương hai vế của √(${rad()}) = ${rhs()} thu được một phương trình bậc hai. <b>Dự đoán: mọi nghiệm của phương trình bậc hai đó có đều là nghiệm của phương trình ban đầu không? Trên đồ thị, nghiệm là giao điểm của những đường nào?</b>`,
    c: () => { const r = sol(), b = -(2 * S.m + 1), c = S.m * S.m - S.k; if (!r.length) return `Bình phương hai vế: ${rad()} = (${rhs()})², tức x² ${b < 0 ? '− ' + -b : '+ ' + b}x ${c < 0 ? '− ' + -c : '+ ' + c} = 0, vô nghiệm. Phương trình ban đầu vô nghiệm: đường thẳng không cắt nhánh nào.`;
      return `Bình phương hai vế: ${rad()} = (${rhs()})² ⇔ x² ${b < 0 ? '− ' + -b : '+ ' + b}x ${c < 0 ? '− ' + -c : '+ ' + c} = 0 ⇔ ${r.map(o => 'x = ' + fm(o.v, 2)).join(' hoặc ')}. Thử lại: ${r.map(o => `x = ${fm(o.v, 2)} cho vế phải ${fm(o.v - S.m, 2)} ${o.ok ? '≥ 0: <b>nhận</b>' : '&lt; 0: <b>loại</b> (nghiệm ngoại lai)'}`).join('; ')}. Bình phương làm mất dấu, nên phương trình mới còn chứa cả nghiệm của −√(${rad()}) = ${rhs()} (giao với nhánh nét đứt). Vì vậy giải phương trình chứa căn bằng cách bình phương thì <b>bắt buộc thử lại</b>.`; },
    btns: () => [[S.sq ? '🙈 Ẩn nhánh sinh ra khi bình phương' : '² Bình phương hai vế', () => { S.sq = 1 - S.sq; }, 'pri']],
    extra: () => [E.sl('Số k trong căn', 0, 5, 1, 'k', v => String(v)), E.sl('Số m ở vế phải', -2, 4, 1, 'm', v => String(v))],
    top: () => { const r = sol(); return `√(${rad()}) = ${rhs()}` + (S.show ? ' · nghiệm: ' + (r.filter(o => o.ok).map(o => 'x = ' + fm(o.v, 2)).join(', ') || 'vô nghiệm') : ''); },
    draw() { const sq = S.sq || S.show, P2 = axes(x, 330, 310, U, X0, X1, Y0, Y1), up = t => t + S.k >= 0 ? Math.sqrt(t + S.k) : NaN; plot(x, up, P2, X0, X1, Y0, Y1, C.b, 6); if (sq) plot(x, t => -up(t), P2, X0, X1, Y0, Y1, C.b, 4, [12, 9]); plot(x, t => t - S.m, P2, X0, X1, Y0, Y1, C.y, 6);
      if (sq) sol().forEach(o => { const y = o.v - S.m; if (o.v > X0 && o.v < X1 && y > Y0 && y < Y1) { dot(x, P2(o.v, y), 11, o.ok ? C.g : C.r); tx(x, o.ok ? 'nhận' : 'loại', P2(o.v, y)[0] + 44, P2(o.v, y)[1] + (o.ok ? -22 : 24), 24, o.ok ? C.g : C.r, 'center', 800); } });
      else sol().filter(o => o.ok).forEach(o => dot(x, P2(o.v, o.v - S.m), 11, C.g));
      const X = 1040; tx(x, `y = √(${rad()})`, X, 110, 28, C.b, 'left', 800); tx(x, 'y = ' + rhs(), X, 152, 28, C.y, 'left', 800); if (sq) { tx(x, `y = −√(${rad()})`, X, 210, 26, C.b, 'left', 700); tx(x, '(nét đứt)', X, 244, 20, C.d, 'left'); tx(x, 'Xanh lá: nghiệm', X, 320, 24, C.g, 'left', 700); tx(x, 'Đỏ: ngoại lai', X, 356, 24, C.r, 'left', 700); } },
    p: 'Để giải phương trình dạng √f(x) = g(x), ta bình phương hai vế để được phương trình bậc hai, giải phương trình đó rồi thử lại các giá trị tìm được vào phương trình ban đầu (hoặc kiểm tra điều kiện g(x) ≥ 0).',
    ans: '√(x + 3) = x − 3 ⇔ x² − 7x + 6 = 0 ⇔ x = 1 (loại vì 1 − 3 < 0) hoặc x = 6 (nhận).' };
});
})();
