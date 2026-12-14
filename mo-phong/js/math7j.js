/* Toán 7 – rà theo từng yêu cầu cần đạt: tính chất phân phối, quy tắc dấu ngoặc, xác suất khi lấy bóng, tính đại diện của dữ liệu */
(function () {
'use strict';
const { tx } = Lab.k6, { C, fm, sg, dot, rc } = Lab.km, { sim } = Lab.km7;

/* ---------- Tính chất phân phối của phép nhân đối với phép cộng ---------- */
sim('tinh-chat-phan-phoi', 'Số hữu tỉ – Số thực', '🧮', 'Tính chất phân phối', 'Một hình chữ nhật rộng a, dài b + c được tách thành hai hình chữ nhật: diện tích không đổi nên a · (b + c) = a · b + a · c, dùng để tính nhanh', E => {
  const { S, x } = E; Object.assign(S, { a: 2.5, b: 6, c: 4, sp: 0 }); const U = 62, O = [100, 170];
  return { tt: () => `${fm(S.a)} · ${S.b} + ${fm(S.a)} · ${S.c} tính thế nào cho nhanh?`,
    q: () => `Hai mảnh vườn cùng rộng ${fm(S.a)} m, dài ${S.b} m và ${S.c} m, nằm sát nhau. <b>Dự đoán: tính tổng diện tích bằng cách nào nhanh nhất? Tính riêng từng mảnh rồi cộng có cho cùng kết quả với ghép lại rồi tính một lần không?</b>`,
    c: () => `Ghép hai mảnh thành một hình chữ nhật rộng ${fm(S.a)}, dài ${S.b} + ${S.c} = ${S.b + S.c}: diện tích ${fm(S.a)} · ${S.b + S.c} = <b>${fm(S.a * (S.b + S.c), 2)}</b>. Tách ra: ${fm(S.a)} · ${S.b} + ${fm(S.a)} · ${S.c} = ${fm(S.a * S.b, 2)} + ${fm(S.a * S.c, 2)} = <b>${fm(S.a * (S.b + S.c), 2)}</b>. Tách hay ghép diện tích vẫn thế, nên <b>a · (b + c) = a · b + a · c</b> (tính chất phân phối); đọc từ phải sang trái là đặt thừa số chung để tính nhanh. Thứ tự thực hiện phép tính: trong ngoặc trước; rồi luỹ thừa; rồi nhân, chia; cuối cùng cộng, trừ.`,
    btns: () => [[S.sp ? '🧲 Ghép hai mảnh lại' : '✂ Tách thành hai mảnh', () => { S.sp = 1 - S.sp; }, 'pri']],
    extra: () => [E.sl('Chiều rộng a', 1.5, 4, 0.5, 'a', v => fm(v)), E.sl('Chiều dài b', 2, 6, 1, 'b', v => String(v)), E.sl('Chiều dài c', 1, 4, 1, 'c', v => String(v))],
    top: () => `${fm(S.a)} · (${S.b} + ${S.c}) = ${fm(S.a)} · ${S.b} + ${fm(S.a)} · ${S.c}` + (S.show ? ' = ' + fm(S.a * (S.b + S.c), 2) : ''),
    draw() { const a = S.a, b = S.b, c = S.c, gap = S.sp ? 70 : 0, h = a * U;
      rc(x, O[0], O[1], b * U, h, 'rgba(111,182,255,.45)', C.w, 3); rc(x, O[0] + b * U + gap, O[1], c * U, h, 'rgba(255,216,74,.45)', C.w, 3);
      tx(x, S.show ? fm(a * b, 2) : `${fm(a)} · ${b}`, O[0] + b * U / 2, O[1] + h / 2, 28, C.w, 'center', 800); tx(x, S.show ? fm(a * c, 2) : `${fm(a)} · ${c}`, O[0] + b * U + gap + c * U / 2, O[1] + h / 2, c < 2 ? 20 : 28, C.w, 'center', 800);
      tx(x, String(b), O[0] + b * U / 2, O[1] - 26, 28, C.b, 'center', 800); tx(x, String(c), O[0] + b * U + gap + c * U / 2, O[1] - 26, 28, C.y, 'center', 800); tx(x, fm(a), O[0] - 40, O[1] + h / 2, 28, C.w, 'center', 800);
      if (!S.sp) { sg(x, [O[0], O[1] - 62], [O[0] + (b + c) * U, O[1] - 62], C.g, 3); tx(x, `${b} + ${c} = ${b + c}`, O[0] + (b + c) * U / 2, O[1] - 88, 26, C.g, 'center', 800); }
      const L = 900; tx(x, S.sp ? 'Tính từng mảnh rồi cộng' : 'Ghép lại, tính một lần', L, 130, 26, C.d, 'left'); tx(x, S.sp ? `${fm(a)} · ${b} + ${fm(a)} · ${c}` : `${fm(a)} · (${b} + ${c})`, L, 190, 36, C.w, 'left', 800);
      tx(x, S.sp ? `= ${fm(a * b, 2)} + ${fm(a * c, 2)}` : `= ${fm(a)} · ${b + c}`, L, 250, 32, C.w, 'left', 700); tx(x, '= ' + (S.show ? fm(a * (b + c), 2) : '?'), L, 310, 40, C.g, 'left', 800); },
    p: 'Phép nhân số hữu tỉ có tính chất giao hoán, kết hợp và phân phối đối với phép cộng: a · (b + c) = a · b + a · c. Vận dụng các tính chất này để tính nhẩm, tính nhanh một cách hợp lí.',
    ans: '2,5 · 6 + 2,5 · 4 = 2,5 · (6 + 4) = 2,5 · 10 = 25.' };
});

/* ---------- Quy tắc dấu ngoặc ---------- */
sim('quy-tac-dau-ngoac', 'Số hữu tỉ – Số thực', '🧷', 'Quy tắc dấu ngoặc', 'Cắt bớt (b − c) khỏi thanh dài a theo hai cách: cắt một lần đúng b − c, hoặc cắt hẳn b rồi nối trả lại c; phần còn lại như nhau nên a − (b − c) = a − b + c', E => {
  const { S, x } = E; Object.assign(S, { a: 10, b: 6, c: 2, st: 0 }); const U = 70, X0 = 100, cc = () => Math.min(S.c, S.b - 1);
  return { tt: () => `${S.a} − (${S.b} − ${cc()}) có bằng ${S.a} − ${S.b} − ${cc()} không?`,
    q: () => `Một thanh gỗ dài ${S.a} dm cần cắt bớt một đoạn dài (${S.b} − ${cc()}) dm. Bạn An lỡ cắt hẳn ${S.b} dm. <b>Dự đoán: An phải làm gì để phần còn lại đúng như yêu cầu? Khi bỏ dấu ngoặc trong ${S.a} − (${S.b} − ${cc()}), dấu của ${cc()} thành gì?</b>`,
    c: () => { const c = cc(); return `Cắt đúng yêu cầu: ${S.a} − (${S.b} − ${c}) = ${S.a} − ${S.b - c} = <b>${S.a - S.b + c}</b>. An cắt ${S.b} là cắt <b>thừa ${c}</b>, nên phải nối trả lại ${c}: ${S.a} − ${S.b} + ${c} = <b>${S.a - S.b + c}</b>. Hai cách cho cùng phần còn lại, vậy <b>a − (b − c) = a − b + c</b>. Quy tắc dấu ngoặc: bỏ ngoặc có dấu “−” đằng trước thì <b>đổi dấu</b> tất cả các số hạng trong ngoặc; có dấu “+” đằng trước thì giữ nguyên dấu.`; },
    btns: () => [[['▶ An cắt hẳn ' + S.b, '▶ Nối trả lại ' + cc(), '✔ Đã xong'][S.st], () => { if (S.st < 2) S.st++; }, 'pri'], ['↺ Làm lại từ đầu', () => { S.st = 0; }]],
    extra: () => [E.sl('Số a', 8, 12, 1, 'a', v => String(v)), E.sl('Số b', 3, 7, 1, 'b', v => String(v)), E.sl('Số c', 1, 6, 1, 'c', () => String(cc()))],
    top: () => `${S.a} − (${S.b} − ${cc()}) = ${S.a} − ${S.b} + ${cc()}` + (S.show ? ' = ' + (S.a - S.b + cc()) : ''),
    draw() { const a = S.a, b = S.b, c = cc(), s = S.show ? 2 : S.st, k = a - b + c, bar = (y, parts) => { let px = X0; parts.forEach(([n, fill, lab, col]) => { if (n <= 0) return; rc(x, px, y, n * U, 60, fill, C.w, 3); tx(x, lab, px + n * U / 2, y + 30, 26, col || C.w, 'center', 800); px += n * U; }); };
      tx(x, `Đúng yêu cầu: cắt một lần (${b} − ${c}) = ${b - c}`, X0, 96, 26, C.d, 'left'); bar(130, [[k, 'rgba(255,255,255,.14)', 'còn ' + (s >= 2 ? k : '?')], [b - c, 'rgba(255,110,110,.45)', '− ' + (b - c)]]);
      tx(x, `Bạn An: cắt ${b}` + (s >= 2 ? ` rồi nối trả lại ${c}` : ''), X0, 286, 26, C.d, 'left');
      bar(320, s === 0 ? [[a, 'rgba(255,255,255,.14)', String(a)]] : s === 1 ? [[a - b, 'rgba(255,255,255,.14)', 'còn ' + (a - b)], [b, 'rgba(255,110,110,.45)', '− ' + b]] : [[a - b, 'rgba(255,255,255,.14)', String(a - b)], [c, 'rgba(95,208,138,.55)', '+ ' + c], [b - c, 'rgba(255,110,110,.45)', '− ' + (b - c)]]);
      if (s >= 2) { sg(x, [X0 + k * U, 110], [X0 + k * U, 400], C.g, 3, [10, 8]); tx(x, `Cả hai cách đều còn ${k}`, X0, 450, 30, C.g, 'left', 800); tx(x, `${a} − (${b} − ${c}) = ${a} − ${b} + ${c}`, X0, 510, 38, C.w, 'left', 800); }
      else if (s === 1) tx(x, `Cắt thừa ${c}: còn thiếu so với yêu cầu`, X0, 450, 30, C.r, 'left', 800); },
    p: 'Khi bỏ dấu ngoặc có dấu “+” đằng trước, giữ nguyên dấu các số hạng trong ngoặc. Khi bỏ dấu ngoặc có dấu “−” đằng trước, phải đổi dấu tất cả các số hạng trong ngoặc.',
    ans: '10 − (6 − 2) = 10 − 6 + 2 = 6.' };
});

/* ---------- Xác suất khi lấy bóng trong túi ---------- */
sim('lay-bong-trong-tui', 'Xác suất', '🎒', 'Lấy bóng trong túi', 'Túi có bóng đỏ và bóng xanh, lấy ngẫu nhiên một quả rồi trả lại: lấy càng nhiều lần thì tỉ lệ ra bóng đỏ càng gần với số bóng đỏ chia cho tổng số bóng', E => {
  const { S, x } = E; Object.assign(S, { r: 3, b: 2, key: '' }); let n = [0, 0], last = -1, pick = -1;
  const one = () => { const t = S.r + S.b; pick = Math.floor(Math.random() * t); last = pick < S.r ? 0 : 1; n[last]++; };
  return { tt: () => `Túi có ${S.r} bóng đỏ, ${S.b} bóng xanh: khả năng lấy được bóng đỏ?`,
    q: () => `Trong túi kín có ${S.r} quả bóng đỏ và ${S.b} quả bóng xanh giống hệt nhau về kích thước. Lấy ngẫu nhiên một quả, ghi màu rồi trả lại. <b>Dự đoán: lấy 50 lần thì khoảng bao nhiêu lần được bóng đỏ? Có chắc chắn đúng bằng số đó không?</b>`,
    c: () => { const t = S.r + S.b, N = n[0] + n[1]; return `Mỗi quả bóng có khả năng được lấy như nhau; có ${S.r} trong ${t} quả là đỏ nên <b>xác suất</b> của biến cố “lấy được bóng đỏ” là <b>${S.r}/${t}</b> ≈ ${fm(S.r / t * 100, 0)}%.` + (N ? ` Thực tế ${N} lần lấy có ${n[0]} lần đỏ (${fm(n[0] / N * 100, 0)}%): không trùng khít với xác suất, nhưng lấy càng nhiều lần thì càng gần.` : '') + ` Biến cố “lấy được bóng đỏ hoặc xanh” là <b>chắc chắn</b> (xác suất 1); “lấy được bóng vàng” là <b>không thể</b> (xác suất 0); “lấy được bóng đỏ” là biến cố <b>ngẫu nhiên</b>.`; },
    btns: () => [['🖐 Lấy 1 quả rồi trả lại', () => one(), 'pri'], ['⏩ Lấy 50 lần', () => { for (let i = 0; i < 50; i++) one(); }, 'pri'], ['↺ Đếm lại từ đầu', () => { n = [0, 0]; last = pick = -1; }]],
    extra: () => [E.sl('Số bóng đỏ', 1, 6, 1, 'r', v => String(v)), E.sl('Số bóng xanh', 1, 6, 1, 'b', v => String(v))],
    top: () => { const N = n[0] + n[1]; return `Đã lấy ${N} lần · đỏ ${n[0]} · xanh ${n[1]}` + (S.show ? ` · xác suất đỏ ${S.r}/${S.r + S.b}` : ''); },
    draw() { const k = S.r + ',' + S.b; if (S.key !== k) { S.key = k; n = [0, 0]; last = pick = -1; } const t = S.r + S.b, N = n[0] + n[1];
      rc(x, 100, 170, 380, 300, 'rgba(255,255,255,.06)', C.w, 4); sg(x, [150, 170], [430, 170], C.k, 6); tx(x, 'túi kín', 290, 500, 22, C.d, 'center');
      for (let i = 0; i < t; i++) { const p = [160 + (i % 4) * 86, 240 + Math.floor(i / 4) * 86]; dot(x, p, 32, i < S.r ? C.r : C.b); if (i === pick) { x.save(); x.beginPath(); x.arc(p[0], p[1], 40, 0, 7); x.strokeStyle = C.w; x.lineWidth = 5; x.stroke(); x.restore(); } }
      tx(x, last < 0 ? 'Chưa lấy quả nào' : 'Vừa lấy được: bóng ' + (last ? 'xanh' : 'đỏ'), 100, 110, 30, last < 0 ? C.d : last ? C.b : C.r, 'left', 800);
      const X = 640, Y0 = 470, H = 300; sg(x, [X - 30, Y0], [X + 330, Y0], C.w, 3); [0, 1].forEach(j => { const f = N ? n[j] / N : 0, px = X + j * 170; rc(x, px, Y0 - f * H, 110, f * H, j ? 'rgba(111,182,255,.60)' : 'rgba(255,122,106,.60)', C.w, 3); tx(x, n[j] + (N ? ' · ' + fm(f * 100, 0) + '%' : ''), px + 55, Y0 - f * H - 22, 26, C.w, 'center', 800); tx(x, j ? 'xanh' : 'đỏ', px + 55, Y0 + 28, 26, j ? C.b : C.r, 'center', 800);
        if (S.show) { const yy = Y0 - (j ? S.b : S.r) / t * H; sg(x, [px - 14, yy], [px + 124, yy], C.y, 4, [10, 6]); } });
      const L = 1030; tx(x, 'Số lần lấy: ' + N, L, 190, 28, C.w, 'left', 800); if (S.show) { tx(x, 'Xác suất đỏ:', L, 260, 26, C.w, 'left', 700); tx(x, `${S.r}/${t} ≈ ${fm(S.r / t * 100, 0)}%`, L, 302, 32, C.y, 'left', 800); tx(x, 'Vạch vàng: xác suất', L, 360, 20, C.d, 'left'); } },
    p: 'Trong một trò chơi hay thí nghiệm đơn giản, khi các kết quả có khả năng xảy ra như nhau thì xác suất của một biến cố bằng số kết quả thuận lợi chia cho tổng số kết quả có thể. Biến cố chắc chắn có xác suất 1, biến cố không thể có xác suất 0.',
    note: 'Mỗi lần bấm là một lần lấy ngẫu nhiên thật, nên hai lần chạy không cho cùng kết quả.',
    ans: 'Túi 3 đỏ, 2 xanh: xác suất lấy được bóng đỏ là 3/5 = 60%.' };
});

/* ---------- Tính đại diện của dữ liệu ---------- */
sim('tinh-dai-dien-du-lieu', 'Thu thập và phân loại dữ liệu', '🎯', 'Dữ liệu có đại diện không?', 'Hỏi 10 bạn đang ở sân bóng và hỏi 10 bạn chọn ngẫu nhiên trong cả khối cho hai kết quả khác hẳn nhau: so với số liệu thật của 100 bạn để thấy cách chọn nào đáng tin', E => {
  const { S, x } = E; Object.assign(S, { all: 0 }); const NM = ['Bóng đá', 'Cầu lông', 'Bơi lội', 'Bóng rổ'], CL = [C.g, C.b, C.y, C.o], TR = [40, 25, 20, 15];
  let seed = 7; const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648, shuf = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const mk = c => [].concat(...c.map((n, k) => Array(n).fill(k))), IN = shuf(mk([24, 3, 2, 1])), OUT = shuf(mk([16, 22, 18, 14])), PF = []; let a = 0, b = 0;
  for (let r = 0; r < 10; r++) for (let c = 0; c < 10; c++) PF.push(c < 3 ? IN[a++] : OUT[b++]); let smp = [], kind = '';
  const take = pool => { const p = pool.slice(), o = []; for (let i = 0; i < 10; i++) o.push(p.splice(Math.floor(Math.random() * p.length), 1)[0]); return o; }, idx = [...Array(100).keys()];
  const cnt = () => { const c = [0, 0, 0, 0]; smp.forEach(i => c[PF[i]]++); return c; };
  return { tt: 'Hỏi 10 bạn có biết được sở thích của cả khối?',
    q: () => 'Khối 7 có 100 học sinh. Muốn biết môn thể thao được yêu thích nhất mà chỉ kịp hỏi 10 bạn. <b>Dự đoán: hỏi 10 bạn đang đá bóng ngoài sân và hỏi 10 bạn chọn ngẫu nhiên trong danh sách cả khối, kết quả có giống nhau không? Cách nào đáng tin hơn?</b>',
    c: () => 'Số liệu thật của cả khối: Bóng đá 40%, Cầu lông 25%, Bơi lội 20%, Bóng rổ 15%. Hỏi các bạn ở sân bóng thì gần như ai cũng chọn bóng đá: kết luận “hầu hết khối 7 thích bóng đá” là <b>không hợp lí</b>, vì nhóm được hỏi <b>không đại diện</b> cho cả khối. Chọn ngẫu nhiên thì mỗi bạn đều có cơ hội được hỏi như nhau nên kết quả gần số liệu thật hơn, dù vẫn lệch ít nhiều vì chỉ hỏi 10 bạn. Khi đọc một kết luận thống kê hay một quảng cáo, cần hỏi: dữ liệu lấy từ đâu, hỏi những ai, bao nhiêu người.',
    btns: () => [['⚽ Hỏi 10 bạn ở sân bóng', () => { smp = take(idx.filter(i => i % 10 < 3)); kind = 'sân bóng'; }, 'pri'], ['🎲 Hỏi 10 bạn ngẫu nhiên', () => { smp = take(idx); kind = 'ngẫu nhiên'; }, 'pri'], [S.all ? '🙈 Ẩn số liệu cả khối' : '📋 Hỏi cả 100 bạn', () => { S.all = 1 - S.all; }]],
    top: () => { const c = cnt(); return smp.length ? `Hỏi 10 bạn (${kind}): bóng đá ${c[0]}/10` + (S.all || S.show ? ' · cả khối: 40%' : '') : 'Chưa hỏi bạn nào'; },
    draw() { const all = S.all || S.show, c = cnt(); rc(x, 78, 68, 136, 444, 'rgba(95,208,138,.12)', C.g, 2); tx(x, 'sân bóng', 146, 536, 22, C.g, 'center', 700); tx(x, 'các bạn còn lại của khối 7', 380, 536, 22, C.d, 'center');
      PF.forEach((k, i) => { const p = [102 + (i % 10) * 44, 92 + Math.floor(i / 10) * 44], on = smp.includes(i); dot(x, p, 15, all || on ? CL[k] : 'rgba(159,176,216,.35)'); if (on) { x.save(); x.beginPath(); x.arc(p[0], p[1], 20, 0, 7); x.strokeStyle = C.w; x.lineWidth = 4; x.stroke(); x.restore(); } });
      const L = 620, W = 420; tx(x, smp.length ? `10 bạn được hỏi (${kind})` : 'Bấm để chọn 10 bạn được hỏi', L, 96, 26, C.w, 'left', 800);
      NM.forEach((nm, k) => { const y = 150 + k * 92; tx(x, nm, L, y, 26, CL[k], 'left', 800); rc(x, L + 150, y - 18, W, 36, 'rgba(255,255,255,.06)', C.d, 1); if (smp.length) { rc(x, L + 150, y - 18, c[k] / 10 * W, 36, CL[k], null); tx(x, c[k] * 10 + '%', L + 150 + W + 16, y, 26, C.w, 'left', 800); }
        if (all) { const xx = L + 150 + TR[k] / 100 * W; sg(x, [xx, y - 30], [xx, y + 30], C.w, 5); tx(x, 'thật ' + TR[k] + '%', xx, y + 46, 20, C.w, 'center', 700); } });
      tx(x, 'Chấm xám: chưa biết bạn ấy thích môn gì', L, 536, 20, C.d, 'left'); },
    p: 'Dữ liệu thu thập phải bảo đảm tính đại diện: nhóm được hỏi cần phản ánh đúng toàn bộ đối tượng đang quan tâm. Kết luận rút ra từ một nhóm thiên lệch là không hợp lí.',
    note: 'Số liệu là giả định; mỗi lần bấm chọn lại 10 bạn khác nên kết quả thay đổi.',
    ans: 'Hỏi ở sân bóng: bóng đá chiếm khoảng 80%; số thật của cả khối là 40%.' };
});
})();
