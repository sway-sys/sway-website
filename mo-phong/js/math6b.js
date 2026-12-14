/* Toán 6 – Tính chia hết trong tập hợp số tự nhiên, số nguyên tố; Số nguyên. */
(function () {
'use strict';
const { tx } = Lab.k6, { C, fm, pg, sg, dot, rc } = Lab.km, { circ, arrow } = Lab.km10, { T, chip, hid, L } = Lab.km12, { sim, FY, FB, FG, FR, FD, nl, gcd, lcm } = Lab.km6;
const L2 = 'Tính chia hết – Số nguyên tố', L3 = 'Số nguyên';
const divs = n => { const r = []; for (let i = 1; i <= n; i++) if (n % i === 0) r.push(i); return r; }, isP = n => n > 1 && divs(n).length === 2, sg0 = v => v < 0 ? '−' + (-v) : String(v), par = v => v < 0 ? '(' + sg0(v) + ')' : String(v);
const fact = n => { const r = []; let p = 2; while (n > 1) { if (n % p === 0) { r.push(p); n /= p; } else p++; } return r; }, SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const pw = f => { const m = {}; f.forEach(p => m[p] = (m[p] || 0) + 1); return Object.keys(m).map(p => p + (m[p] > 1 ? SUP[m[p]] : '')).join(' · '); };
/* mũi tên cong phía trên trục số từ a đến b */
const hop = (x, P, a, b, h, col, lab) => { const p = P(a), q = P(b), mx = (p[0] + q[0]) / 2; x.save(); x.beginPath(); x.moveTo(p[0], p[1] - 12); x.quadraticCurveTo(mx, p[1] - 12 - 2 * h, q[0], q[1] - 12); x.strokeStyle = col; x.lineWidth = 5; x.stroke(); x.restore(); if (a !== b) { const s = q[0] > p[0] ? 1 : -1; pg(x, [[q[0], q[1] - 10], [q[0] - s * 16, q[1] - 30], [q[0] - s * 2, q[1] - 34]], col, col, 1); } if (lab) tx(x, lab, mx, p[1] - 24 - h, 24, col, 'center', 800); };

/* ---------- Ước và bội ---------- */
sim('uoc-va-boi-xep-hinh-chu-nhat', L2, '🧱', 'Ước và bội: xếp thành hình chữ nhật', 'Xếp n viên gạch thành các hàng, mỗi hàng k viên. Xếp vừa khít thành hình chữ nhật đúng khi n chia hết cho k: khi đó k là ước của n, còn n là bội của k', E => {
  const { S, x } = E; Object.assign(S, { n: 12, w: 5 });
  return { tt: () => `Xếp ${S.n} viên gạch thành hàng ${S.w} viên có vừa khít không?`,
    q: () => `Có ${S.n} viên gạch vuông, xếp thành các hàng, mỗi hàng ${S.w} viên. <b>Dự đoán: có xếp được vừa khít thành hình chữ nhật không? Mỗi hàng bao nhiêu viên thì xếp vừa khít? Kể tên tất cả các cách.</b>`,
    c: () => { const ok = S.n % S.w === 0, e = divs(S.n); return `${ok ? `Xếp vừa khít ${S.n / S.w} hàng: <b>${S.n} chia hết cho ${S.w}</b>, kí hiệu ${S.n} ⋮ ${S.w}. Ta nói ${S.w} là <b>ước</b> của ${S.n}, còn ${S.n} là <b>bội</b> của ${S.w}.` : `Hàng cuối chỉ có ${S.n % S.w} viên: <b>${S.n} không chia hết cho ${S.w}</b>, nên ${S.w} không là ước của ${S.n}.`} Các cách xếp vừa khít ứng với tập hợp các ước: <b>Ư(${S.n}) = {${e.join('; ')}}</b>${e.length === 2 ? ' — chỉ có hai ước là 1 và chính nó' : ''}. Các bội của ${S.w} tìm bằng cách nhân ${S.w} lần lượt với 0, 1, 2, 3, …: B(${S.w}) = {0; ${S.w}; ${2 * S.w}; ${3 * S.w}; ${4 * S.w}; …}.`; },
    extra: () => [E.sl('Số viên gạch n', 1, 36, 1, 'n', v => v), E.sl('Mỗi hàng k viên', 1, 12, 1, 'w', v => v)],
    top: () => `n = ${S.n} · mỗi hàng ${S.w} viên`,
    draw() { const ok = S.n % S.w === 0, rows = Math.ceil(S.n / S.w), s = Math.min(58, 740 / Math.max(S.w, 6), 430 / Math.max(rows, 4)); for (let i = 0; i < S.n; i++) { const r = Math.floor(i / S.w), c = i % S.w, last = !ok && r === rows - 1; rc(x, 80 + c * s, 100 + r * s, s - 4, s - 4, last ? FR : FB, last ? C.r : C.b, 2); }
      if (!ok) for (let c = S.n % S.w; c < S.w; c++) rc(x, 80 + c * s, 100 + (rows - 1) * s, s - 4, s - 4, null, C.d, 1.5);
      const e = divs(S.n); T(x, S.n + ' : ' + S.w + (ok ? ' = ' + S.n / S.w : ' = ' + Math.floor(S.n / S.w) + ' (dư ' + S.n % S.w + ')'), 90, 32, C.w, 800); T(x, S.w + (ok ? ' là ước của ' : ' không là ước của ') + S.n, 140, 26, ok ? C.g : C.r, 700); T(x, 'Ư(' + S.n + ') =', 230, 28, C.b); T(x, hid(S, '{' + e.join('; ') + '}'), 278, e.length > 6 ? 26 : 32, C.b, 800); T(x, 'Số ước: ' + hid(S, String(e.length)), 330, 26, C.d); T(x, 'B(' + S.w + ') =', 410, 28, C.y); T(x, hid(S, '{0; ' + [1, 2, 3, 4].map(i => i * S.w).join('; ') + '; …}'), 458, 28, C.y, 800); },
    p: 'Nếu a chia hết cho b (a ⋮ b) thì a là bội của b và b là ước của a. Tìm các ước của a: chia a lần lượt cho 1, 2, …, a; số nào a chia hết thì là ước. Tìm các bội của b: nhân b lần lượt với 0, 1, 2, 3, …',
    ans: 'Ư(12) = {1; 2; 3; 4; 6; 12}: 12 viên xếp được thành hàng 1, 2, 3, 4, 6 hoặc 12 viên. 12 không chia hết cho 5.' };
});

/* ---------- Dấu hiệu chia hết ---------- */
sim('dau-hieu-chia-het', L2, '🔍', 'Dấu hiệu chia hết cho 2, 5, 3, 9', 'Không cần làm phép chia vẫn biết một số có chia hết cho 2, 5, 3, 9 hay không. Tách mỗi chục thành 9 + 1, mỗi trăm thành 99 + 1 để hiểu vì sao chỉ cần xét tổng các chữ số', E => {
  const { S, x } = E; Object.assign(S, { a: 2, b: 3, c: 4 }); const val = () => S.a * 100 + S.b * 10 + S.c, sum = () => S.a + S.b + S.c;
  return { tt: () => `Số ${val()} chia hết cho những số nào trong 2, 5, 3, 9?`,
    q: () => `Xét số ${val()}. <b>Dự đoán (không làm phép chia): số này có chia hết cho 2 không? Cho 5? Cho 3? Cho 9? Bạn nhìn vào đâu để biết?</b>`,
    c: () => { const n = val(), s = sum(); return `<b>Chia hết cho 2:</b> chỉ xét chữ số tận cùng: ${S.c} ${S.c % 2 ? 'lẻ → không' : 'chẵn → có'}. <b>Chia hết cho 5:</b> tận cùng là 0 hoặc 5 → ${S.c % 5 ? 'không' : 'có'}. Vì các chục, các trăm luôn chia hết cho 2 và cho 5. <b>Chia hết cho 9 và 3:</b> tách ${n} = ${S.a} × (99 + 1) + ${S.b} × (9 + 1) + ${S.c} = (${S.a} × 99 + ${S.b} × 9) + (${S.a} + ${S.b} + ${S.c}). Phần đầu luôn chia hết cho 9, nên chỉ cần xét <b>tổng các chữ số</b>: ${s} ${s % 9 ? 'không chia hết cho 9' : 'chia hết cho 9'}, ${s % 3 ? 'không chia hết cho 3' : 'chia hết cho 3'}. Vậy ${n} ${n % 3 ? 'không chia hết cho 3' : 'chia hết cho 3'} và ${n % 9 ? 'không chia hết cho 9' : 'chia hết cho 9'}.`; },
    extra: () => [E.sl('Hàng trăm', 1, 9, 1, 'a', v => v), E.sl('Hàng chục', 0, 9, 1, 'b', v => v), E.sl('Hàng đơn vị', 0, 9, 1, 'c', v => v)],
    top: () => 'Số ' + val() + ' · tổng các chữ số ' + sum(),
    draw() { const n = val(), s = sum(); tx(x, String(n), 430, 90, 80, C.w, 'center', 800);
      for (let i = 0; i < S.a; i++) { const y = 150 + i * 30; rc(x, 60, y, 240, 24, FB, C.b, 1.5); tx(x, '99', 180, y + 13, 16, C.w); rc(x, 304, y, 24, 24, S.show ? FY : FB, S.show ? C.y : C.b, 2); } tx(x, S.a + ' trăm', 195, 150 + Math.max(S.a, 1) * 30 + 18, 20, C.d);
      for (let i = 0; i < S.b; i++) { const y = 150 + i * 30; rc(x, 390, y, 130, 24, FG, C.g, 1.5); tx(x, '9', 455, y + 13, 16, C.w); rc(x, 524, y, 24, 24, S.show ? FY : FG, S.show ? C.y : C.g, 2); } tx(x, S.b + ' chục', 470, 150 + Math.max(S.b, 1) * 30 + 18, 20, C.d);
      for (let i = 0; i < S.c; i++) rc(x, 640 + (i % 3) * 30, 150 + Math.floor(i / 3) * 30, 24, 24, FY, C.y, 2); tx(x, S.c + ' đơn vị', 690, 150 + Math.max(Math.ceil(S.c / 3), 1) * 30 + 18, 20, C.d);
      if (S.show) tx(x, 'Các ô vàng còn lại: ' + S.a + ' + ' + S.b + ' + ' + S.c + ' = ' + s, 430, 520, 28, C.y, 'center', 800);
      T(x, 'Chữ số tận cùng: ' + S.c, 90, 26, C.w, 700); T(x, 'Tổng các chữ số: ' + hid(S, String(s)), 130, 26, C.y, 700); [2, 5, 3, 9].forEach((k, i) => { const ok = n % k === 0; T(x, 'Chia hết cho ' + k + ':', 220 + i * 70, 28, C.w); tx(x, S.show ? (ok ? '✓ có' : '✗ không') : '?', L + 260, 220 + i * 70, 34, ok ? C.g : C.r, 'left', 800); }); },
    p: 'Số có chữ số tận cùng là 0, 2, 4, 6, 8 thì chia hết cho 2 và chỉ những số đó. Số có chữ số tận cùng là 0 hoặc 5 thì chia hết cho 5 và chỉ những số đó. Số có tổng các chữ số chia hết cho 9 (cho 3) thì chia hết cho 9 (cho 3) và chỉ những số đó.',
    ans: '234: tận cùng 4 → chia hết cho 2, không chia hết cho 5; tổng chữ số 2 + 3 + 4 = 9 → chia hết cho 3 và cho 9.' };
});

/* ---------- Sàng Eratosthenes ---------- */
sim('sang-so-nguyen-to', L2, '🕸️', 'Sàng lọc số nguyên tố', 'Lần lượt gạch đi các bội của 2, 3, 5, 7 trong bảng số từ 1 đến 100. Những số còn lại chỉ có hai ước là 1 và chính nó: đó là các số nguyên tố', E => {
  const { S, x } = E; Object.assign(S, { s: 0 }); const PR = [2, 3, 5, 7], st = () => S.show ? 4 : S.s, cut = n => { for (let i = 0; i < st(); i++) if (n % PR[i] === 0 && n !== PR[i]) return i; return -1; };
  return { tt: () => 'Trong 100 số đầu tiên có bao nhiêu số nguyên tố?',
    q: () => `Bảng ghi các số từ 1 đến 100. Gạch số 1, rồi lần lượt gạch các bội của 2 (trừ 2), của 3 (trừ 3), của 5, của 7. <b>Dự đoán: sau bốn lượt gạch còn lại bao nhiêu số? Vì sao không cần gạch bội của 4, 6, 8, 9? Vì sao dừng ở 7 là đủ?</b>`,
    c: () => `Còn lại <b>25 số nguyên tố</b> nhỏ hơn 100: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97. <b>Số nguyên tố</b> là số tự nhiên lớn hơn 1 chỉ có hai ước là 1 và chính nó; <b>hợp số</b> có nhiều hơn hai ước. Số 0 và số 1 không là số nguyên tố, cũng không là hợp số. Bội của 4, 6, 8 đã bị gạch cùng bội của 2; bội của 9 đã gạch cùng bội của 3. Dừng ở 7 vì hợp số nào nhỏ hơn 100 cũng có một ước nguyên tố nhỏ hơn 10 (10 × 10 = 100). Số 2 là số nguyên tố chẵn duy nhất.`,
    btns: () => [[S.s < 4 ? '✂️ Gạch bội của ' + PR[S.s] : '✓ Đã gạch xong', () => { S.s = Math.min(4, S.s + 1); }, 'pri'], ['↺ Làm lại', () => { S.s = 0; S.show = false; }]],
    top: () => st() ? 'Đã gạch bội của ' + PR.slice(0, st()).join(', ') : 'Chưa gạch',
    draw() { const s = 47, cols = [C.r, C.b, C.g, C.p]; let left = 0; for (let n = 1; n <= 100; n++) { const r = Math.floor((n - 1) / 10), c = (n - 1) % 10, X = 60 + c * 78, Y = 62 + r * s, k = cut(n), out = n === 1 || k >= 0, pri = !out; if (pri) left++; rc(x, X, Y, 72, s - 5, out ? null : st() === 4 ? FY : FD, out ? 'rgba(159,176,216,.25)' : st() === 4 ? C.y : C.d, 1.5); tx(x, String(n), X + 36, Y + 22, 22, out ? (n === 1 ? C.d : cols[k]) : C.w, 'center', out ? 400 : 800); if (out) sg(x, [X + 12, Y + s - 12], [X + 60, Y + 7], n === 1 ? C.d : cols[k], 2); }
      T(x, 'Lượt gạch:', 90, 26, C.w, 400, 880); PR.forEach((p, i) => T(x, (i < st() ? '✓ ' : '○ ') + 'bội của ' + p, 135 + i * 40, 26, i < st() ? [C.r, C.b, C.g, C.p][i] : C.d, 700, 880)); T(x, 'Số còn lại:', 330, 26, C.w, 400, 880); T(x, String(left), 395, 64, C.y, 800, 880); T(x, 'Số nguyên tố < 100:', 470, 24, C.w, 400, 880); T(x, hid(S, '25 số'), 515, 36, C.g, 800, 880); },
    p: 'Số nguyên tố là số tự nhiên lớn hơn 1, chỉ có hai ước là 1 và chính nó. Hợp số là số tự nhiên lớn hơn 1, có nhiều hơn hai ước. Cách lọc trên gọi là sàng Eratosthenes.',
    ans: 'Có 25 số nguyên tố nhỏ hơn 100. Sau khi gạch bội của 2 còn 50 số (kể cả 2, trừ 1); gạch tiếp bội của 3, 5, 7 thì còn đúng 25 số.' };
});

/* ---------- Phân tích ra thừa số nguyên tố ---------- */
sim('phan-tich-ra-thua-so-nguyen-to', L2, '🌳', 'Phân tích ra thừa số nguyên tố', 'Chia liên tiếp một số cho các số nguyên tố từ nhỏ đến lớn cho đến khi thương bằng 1. Dù tách theo cách nào, cuối cùng vẫn được cùng một kết quả', E => {
  const { S, x } = E; Object.assign(S, { n: 60, s: 0 }); const stp = () => S.show ? 99 : S.s;
  return { tt: () => `Số ${S.n} là tích của những số nguyên tố nào?`,
    q: () => `Phân tích số ${S.n} ra thừa số nguyên tố theo cột dọc: chia cho số nguyên tố nhỏ nhất có thể, rồi lại chia thương, đến khi được 1. <b>Dự đoán: ${S.n} chia được cho những số nguyên tố nào? Viết ${S.n} thành tích các thừa số nguyên tố.</b>`,
    c: () => { const f = fact(S.n); return f.length === 1 ? `${S.n} là số nguyên tố: nó chỉ có ước là 1 và chính nó, nên dạng phân tích là chính nó: <b>${S.n} = ${S.n}</b>.` : `<b>${S.n} = ${f.join(' · ')} = ${pw(f)}</b>. Mọi số tự nhiên lớn hơn 1 đều phân tích được thành tích các thừa số nguyên tố, và dù chia theo thứ tự nào thì cuối cùng cũng được cùng một kết quả (chỉ khác thứ tự các thừa số). Các thừa số nguyên tố giống nhau viết gọn bằng luỹ thừa, sắp xếp từ nhỏ đến lớn.`; },
    btns: () => [['👉 Chia tiếp', () => { S.s++; }, 'pri'], ['↺ Làm lại', () => { S.s = 0; S.show = false; }]],
    extra: () => [E.sl('Số cần phân tích', 2, 200, 1, 'n', v => v)],
    top: () => 'n = ' + S.n,
    draw() { const f = fact(S.n), k = Math.min(stp(), f.length), rh = Math.min(64, 440 / (f.length + 1)); let v = S.n; sg(x, [330, 70], [330, 80 + (f.length + 1) * rh], C.w, 3);
      for (let i = 0; i <= f.length; i++) { const y = 100 + i * rh; if (i <= k) tx(x, String(v), 310, y, 40, i === f.length ? C.d : C.w, 'right', 800); if (i < f.length) { if (i < k) tx(x, String(f[i]), 350, y, 40, C.y, 'left', 800); else if (i === k) tx(x, '?', 350, y, 40, C.d, 'left', 800); v /= f[i]; } }
      if (k >= f.length) { tx(x, 'thương bằng 1: dừng', 520, 100 + f.length * rh, 22, C.d); }
      T(x, 'Số ' + S.n, 90, 40, C.w, 800); T(x, 'Các thừa số nguyên tố:', 170, 26); T(x, k ? f.slice(0, k).join(' · ') + (k < f.length ? ' · …' : '') : '?', 220, 36, C.y, 800); T(x, 'Kết quả:', 320, 26); T(x, hid(S, S.n + ' = ' + pw(f)), 375, 44, C.g, 800); if (S.show && f.length === 1) T(x, 'là số nguyên tố', 430, 28, C.d); },
    p: 'Phân tích một số tự nhiên lớn hơn 1 ra thừa số nguyên tố là viết số đó dưới dạng một tích các thừa số nguyên tố. Cách làm theo cột dọc: chia lần lượt cho các số nguyên tố 2, 3, 5, 7, … (dùng dấu hiệu chia hết) cho đến khi thương bằng 1.',
    ans: '60 = 2 · 2 · 3 · 5 = 2² · 3 · 5. 84 = 2² · 3 · 7. 97 là số nguyên tố.' };
});

/* ---------- ƯCLN và BCNN ---------- */
sim('ucln-va-bcnn', L2, '🎁', 'Ước chung lớn nhất, bội chung nhỏ nhất', 'Chia bút và vở vào các túi quà giống nhau: số túi nhiều nhất là ước chung lớn nhất. Hai đèn nhấp nháy theo chu kì khác nhau: lần cùng sáng tiếp theo là bội chung nhỏ nhất', E => {
  const { S, x } = E; Object.assign(S, { k: 0, a: 24, b: 36, p: 4, q: 6 }); const NM = ['ƯCLN: chia túi quà', 'BCNN: hai đèn nhấp nháy'];
  return { tt: () => S.k ? 'Sau bao lâu hai đèn lại cùng sáng?' : 'Chia được nhiều nhất bao nhiêu túi quà giống nhau?', chips: chip(S, NM),
    q: () => S.k ? `Đèn vàng cứ ${S.p} giây sáng một lần, đèn xanh cứ ${S.q} giây sáng một lần. Lúc đầu hai đèn cùng sáng. <b>Dự đoán: sau ít nhất bao nhiêu giây hai đèn lại cùng sáng? Những thời điểm cùng sáng có gì chung?</b>` : `Có ${S.a} chiếc bút và ${S.b} quyển vở, cần chia hết vào các túi quà sao cho số bút ở các túi bằng nhau, số vở ở các túi bằng nhau. <b>Dự đoán: có thể chia thành bao nhiêu túi? Nhiều nhất là bao nhiêu túi, khi đó mỗi túi có gì?</b>`,
    c: () => { if (S.k) { const m = lcm(S.p, S.q), fp = fact(S.p), fq = fact(S.q); return `Đèn vàng sáng ở các bội của ${S.p}, đèn xanh ở các bội của ${S.q}. Cùng sáng tại các <b>bội chung</b>: 0, ${m}, ${2 * m}, ${3 * m}, … Bội chung nhỏ nhất khác 0 là <b>BCNN(${S.p}, ${S.q}) = ${m}</b>: sau ${m} giây hai đèn lại cùng sáng; mọi bội chung đều là bội của ${m}. Cách tìm: phân tích ${S.p} = ${pw(fp) || 1}, ${S.q} = ${pw(fq) || 1}; chọn các thừa số nguyên tố <b>chung và riêng</b>, mỗi thừa số lấy <b>số mũ lớn nhất</b>, rồi nhân lại.`; }
      const g = gcd(S.a, S.b), cd = divs(g); return `Số túi phải là ước của ${S.a} và cũng là ước của ${S.b}: tức là <b>ước chung</b>. ƯC(${S.a}, ${S.b}) = {${cd.join('; ')}}. Nhiều nhất là <b>ƯCLN(${S.a}, ${S.b}) = ${g}</b> túi, mỗi túi ${S.a / g} bút và ${S.b / g} vở. Mọi ước chung đều là ước của ƯCLN. Cách tìm: phân tích ${S.a} = ${pw(fact(S.a))}, ${S.b} = ${pw(fact(S.b))}; chọn các thừa số nguyên tố <b>chung</b>, mỗi thừa số lấy <b>số mũ nhỏ nhất</b>, rồi nhân lại.${g === 1 ? ' Ở đây ƯCLN = 1: hai số nguyên tố cùng nhau, chỉ chia được 1 túi.' : ''}`; },
    extra: () => S.k ? [E.sl('Chu kì đèn vàng', 2, 9, 1, 'p', v => v + ' s'), E.sl('Chu kì đèn xanh', 2, 9, 1, 'q', v => v + ' s')] : [E.sl('Số bút a', 6, 48, 1, 'a', v => v), E.sl('Số vở b', 6, 48, 1, 'b', v => v)],
    top: () => S.k ? `Chu kì ${S.p} s và ${S.q} s` : `${S.a} bút · ${S.b} vở`,
    draw() { if (S.k) { const m = lcm(S.p, S.q), hi = Math.min(72, Math.max(2 * m, 24)), P = nl(x, 70, 800, 320, 0, hi, 1, hi > 40 ? 6 : hi > 24 ? 4 : 2, v => String(v), 20); for (let t = 0; t <= hi; t += S.p) { const p = P(t); circ(x, [p[0], 240], 12, C.y, 2, FY); } for (let t = 0; t <= hi; t += S.q) { const p = P(t); circ(x, [p[0], 400], 12, C.b, 2, FB); } tx(x, 'đèn vàng', 70, 195, 22, C.y, 'left', 700); tx(x, 'đèn xanh', 70, 445, 22, C.b, 'left', 700); tx(x, 'giây', 820, 360, 20, C.d);
        if (S.show) for (let t = 0; t <= hi; t += m) { const p = P(t); sg(x, [p[0], 215], [p[0], 425], C.g, 3, [7, 6]); tx(x, String(t), p[0], 480, 26, C.g, 'center', 800); }
        T(x, 'B(' + S.p + ') = {0; ' + [1, 2, 3].map(i => i * S.p).join('; ') + '; …}', 90, 26, C.y, 700); T(x, 'B(' + S.q + ') = {0; ' + [1, 2, 3].map(i => i * S.q).join('; ') + '; …}', 132, 26, C.b, 700); T(x, 'Bội chung:', 220, 26, C.g); T(x, hid(S, '0; ' + m + '; ' + 2 * m + '; ' + 3 * m + '; …'), 266, 30, C.g, 800); T(x, 'BCNN(' + S.p + ', ' + S.q + ') =', 360, 28); T(x, hid(S, String(m)), 430, 72, C.g, 800); if (S.show) T(x, 'cùng sáng lại sau ' + m + ' giây', 495, 24, C.d); return; }
      const g = gcd(S.a, S.b), da = divs(S.a), db = divs(S.b), row = (arr, y, col, lab) => { tx(x, lab, 60, y, 24, col, 'left', 800); arr.forEach((v, i) => { const X = 180 + i * 66, com = S.b % v === 0 && S.a % v === 0; if (S.show && com) rc(x, X - 28, y - 22, 56, 44, FG, C.g, 2.5); tx(x, String(v), X, y, 26, S.show && com ? C.w : col, 'center', 700); }); };
      row(da, 110, C.y, 'Ư(' + S.a + ')'); row(db, 180, C.b, 'Ư(' + S.b + ')');
      if (S.show) { const n = Math.min(g, 12), w = Math.min(120, 760 / n); for (let i = 0; i < n; i++) { rc(x, 60 + i * w, 290, w - 10, 190, FD, C.d, 2); tx(x, '🖊️ × ' + S.a / g, 60 + i * w + (w - 10) / 2, 350, w < 80 ? 15 : 20, C.y, 'center', 700); tx(x, '📓 × ' + S.b / g, 60 + i * w + (w - 10) / 2, 420, w < 80 ? 15 : 20, C.b, 'center', 700); } tx(x, g + ' túi giống nhau' + (g > 12 ? ' (vẽ 12 túi)' : ''), 60, 515, 24, C.g, 'left', 800); }
      else tx(x, 'Số túi phải là ước của cả hai số', 60, 330, 26, C.d, 'left');
      T(x, 'Ước chung:', 90, 26, C.g); T(x, hid(S, '{' + divs(g).join('; ') + '}'), 136, 28, C.g, 800); T(x, 'ƯCLN(' + S.a + ', ' + S.b + ') =', 230, 28); T(x, hid(S, String(g)), 300, 72, C.g, 800); T(x, 'Mỗi túi:', 390, 26); T(x, hid(S, S.a / g + ' bút, ' + S.b / g + ' vở'), 436, 32, C.w, 800); },
    p: 'Ước chung của hai hay nhiều số là ước của tất cả các số đó; ƯCLN là số lớn nhất trong tập hợp các ước chung. Bội chung là bội của tất cả các số đó; BCNN là số nhỏ nhất khác 0 trong tập hợp các bội chung. Tìm ƯCLN: lấy các thừa số nguyên tố chung với số mũ nhỏ nhất. Tìm BCNN: lấy các thừa số nguyên tố chung và riêng với số mũ lớn nhất.',
    ans: 'ƯCLN(24, 36) = 12: chia được nhiều nhất 12 túi, mỗi túi 2 bút và 3 vở. BCNN(4, 6) = 12: sau 12 giây hai đèn lại cùng sáng.' };
});

/* ---------- Số nguyên trên trục số ---------- */
sim('so-nguyen-tren-truc-so', L3, '↔️', 'Số nguyên trên trục số', 'Kéo dài tia số về bên trái điểm 0 để có các số nguyên âm. Hai số đối nhau cách đều điểm 0. Số nằm bên trái thì nhỏ hơn', E => {
  const { S, x } = E; Object.assign(S, { a: -4, b: 2 });
  return { tt: () => 'Số nào nhỏ hơn? Số đối của a là số nào?',
    q: () => `Trên trục số, điểm a biểu diễn số ${sg0(S.a)}, điểm b biểu diễn số ${sg0(S.b)}. <b>Dự đoán: số nào nhỏ hơn? Số đối của ${sg0(S.a)} nằm ở đâu trên trục số? So sánh −7 và −2 thì số nào lớn hơn?</b>`,
    c: () => `Điểm ${sg0(Math.min(S.a, S.b))} nằm bên trái nên <b>${sg0(S.a)} ${S.a < S.b ? '<' : S.a > S.b ? '>' : '='} ${sg0(S.b)}</b>. Số đối của ${sg0(S.a)} là <b>${sg0(-S.a)}</b>: hai điểm cách đều gốc 0 và nằm về hai phía${S.a === 0 ? ' (số đối của 0 là 0)' : ''}. Tập hợp số nguyên ℤ = {…; −3; −2; −1; 0; 1; 2; 3; …} gồm số nguyên âm, số 0 và số nguyên dương. Mọi số nguyên âm đều nhỏ hơn 0 và nhỏ hơn mọi số nguyên dương. Với hai số nguyên âm, số nào có “phần số” lớn hơn thì nhỏ hơn: −7 < −2 vì −7 nằm xa về bên trái hơn.`,
    extra: () => [E.sl('Số a', -10, 10, 1, 'a', sg0), E.sl('Số b', -10, 10, 1, 'b', sg0)],
    top: () => `a = ${sg0(S.a)} · b = ${sg0(S.b)}`,
    draw() { const P = nl(x, 70, 800, 320, -10, 10, 1, 1, sg0, 19), pa = P(S.a), pb = P(S.b), p0 = P(0); rc(x, 46, 290, p0[0] - 46, 60, 'rgba(111,182,255,.10)', null); rc(x, p0[0], 290, 820 - p0[0], 60, 'rgba(255,216,74,.08)', null); tx(x, 'số nguyên âm', (46 + p0[0]) / 2, 400, 22, C.b); tx(x, 'số nguyên dương', (p0[0] + 820) / 2, 400, 22, C.y); dot(x, p0, 7, C.w);
      dot(x, pa, 13, C.y); tx(x, 'a', pa[0], pa[1] - 44, 34, C.y, 'center', 800); dot(x, pb, 13, C.g); tx(x, 'b', pb[0], pb[1] - (S.a === S.b ? 84 : 44), 34, C.g, 'center', 800);
      if (S.show) { const q = P(-S.a); circ(x, q, 15, C.r, 4); tx(x, 'số đối của a', q[0], 220, 22, C.r, 'center', 700); if (S.a) { sg(x, [p0[0], 470], [pa[0], 470], C.y, 4); sg(x, [p0[0], 470], [q[0], 470], C.r, 4); tx(x, 'cách 0 đều ' + Math.abs(S.a) + ' đơn vị', p0[0], 505, 22, C.d); } }
      T(x, 'a = ' + sg0(S.a) + '     b = ' + sg0(S.b), 90, 34, C.w, 800); T(x, 'So sánh:', 170, 26); T(x, hid(S, sg0(S.a) + (S.a < S.b ? ' < ' : S.a > S.b ? ' > ' : ' = ') + sg0(S.b)), 235, 56, C.g, 800); T(x, 'Số đối của a:', 340, 26, C.r); T(x, hid(S, sg0(-S.a)), 400, 56, C.r, 800); if (S.show) T(x, 'a + (số đối của a) = 0', 470, 24, C.d); },
    p: 'Tập hợp số nguyên ℤ gồm các số nguyên âm, số 0 và các số nguyên dương. Trên trục số nằm ngang, điểm biểu diễn số nguyên âm nằm bên trái gốc 0. Nếu a nằm bên trái b thì a < b. Hai số đối nhau có điểm biểu diễn cách đều gốc 0 và nằm về hai phía; số đối của a là −a, số đối của 0 là 0.',
    ans: '−4 < 2. Số đối của −4 là 4. −7 < −2.' };
});

/* ---------- Số nguyên âm trong thực tiễn ---------- */
sim('so-nguyen-am-trong-doi-song', L3, '🌡️', 'Số nguyên âm trong đời sống', 'Nhiệt độ dưới 0 °C, độ sâu dưới mực nước biển, tầng hầm, tiền nợ: các đại lượng có hai chiều ngược nhau được ghi bằng số dương và số âm', E => {
  const { S, x } = E; Object.assign(S, { k: 0, v: -3 });
  const SC = [{ nm: 'Nhiệt độ', u: '°C', k: 2, pos: 'độ trên 0', neg: 'độ dưới 0', z: 'nước đóng băng', ic: ['☀️', '❄️'] }, { nm: 'Độ cao', u: ' m', k: 100, pos: 'm trên mực nước biển', neg: 'm dưới mực nước biển', z: 'mực nước biển', ic: ['🦅', '🐟'] }, { nm: 'Toà nhà', u: '', k: 1, pos: '', neg: '', z: 'tầng trệt (tầng 0)', ic: ['🏢', '🚗'] }, { nm: 'Tiền trong ví', u: ' nghìn', k: 10, pos: 'nghìn đồng đang có', neg: 'nghìn đồng đang nợ', z: 'hết tiền, không nợ', ic: ['💰', '📝'] }];
  const mean = () => { const s = SC[S.k], v = S.v * s.k, a = Math.abs(v); if (!v) return s.z; if (S.k === 2) return v > 0 ? 'tầng ' + a + ' trên mặt đất' : 'tầng hầm thứ ' + a; return a + ' ' + (v > 0 ? s.pos : s.neg); };
  return { tt: () => 'Số âm này có nghĩa là gì?', chips: chip(S, SC.map(s => s.nm)),
    q: () => { const s = SC[S.k], v = S.v * s.k; return `Bảng ghi ${['nhiệt độ ngoài trời', 'độ cao so với mực nước biển', 'vị trí thang máy', 'số tiền trong sổ của bạn An'][S.k]} là <b>${sg0(v)}${s.u}</b>. <b>Dự đoán: con số này cho biết điều gì? Mốc 0 ở đây là gì? Số ${sg0(-v)}${s.u} thì nghĩa là gì?</b>`; },
    c: () => { const s = SC[S.k], v = S.v * s.k; return `<b>${sg0(v)}${s.u}: ${mean()}.</b> Mốc 0 là ${s.z}. Khi một đại lượng có hai chiều ngược nhau so với một mốc, ta quy ước một chiều là dương, chiều kia là âm: dấu “−” cho biết <b>hướng</b>, còn phần số cho biết <b>độ lớn</b>. Các ví dụ khác: lãi và lỗ, thời gian trước và sau Công nguyên, cộng điểm và trừ điểm.`; },
    extra: () => [E.sl('Giá trị', -8, 8, 1, 'v', v => sg0(v * SC[S.k].k) + SC[S.k].u)],
    top: () => SC[S.k].nm + ': ' + sg0(S.v * SC[S.k].k) + SC[S.k].u,
    draw() { const s = SC[S.k], Y = v => 300 - v * 28, X0 = 330; rc(x, 60, 70, 760, 230, 'rgba(255,216,74,.07)', null); rc(x, 60, 300, 760, 235, 'rgba(111,182,255,.16)', null); sg(x, [60, 300], [820, 300], C.w, 3); tx(x, s.z, 600, 282, 22, C.w, 'center', 700);
      sg(x, [X0, 70], [X0, 535], C.w, 3); for (let v = -8; v <= 8; v++) { sg(x, [X0 - 9, Y(v)], [X0 + 9, Y(v)], C.w, 2); if (v % 2 === 0) tx(x, sg0(v * s.k), X0 - 22, Y(v), 20, C.d, 'right'); }
      tx(x, s.ic[0], 700, 150, 60, C.w); tx(x, s.ic[1], 700, 440, 60, C.w); const p = [X0, Y(S.v)]; sg(x, [X0, 300], p, S.v < 0 ? C.b : C.y, 9); dot(x, p, 14, S.v < 0 ? C.b : C.y); tx(x, sg0(S.v * s.k) + s.u, X0 + 34, p[1], 34, S.v < 0 ? C.b : C.y, 'left', 800);
      T(x, s.nm, 90, 30, C.w, 800); T(x, sg0(S.v * s.k) + s.u, 160, 64, S.v < 0 ? C.b : C.y, 800); T(x, 'Nghĩa là:', 260, 26); T(x, hid(S, mean()), 308, 26, C.g, 800); T(x, 'Mốc 0:', 400, 26); T(x, hid(S, s.z), 446, 26, C.w, 700); },
    p: 'Số nguyên âm dùng để biểu thị: nhiệt độ dưới 0 °C, độ cao dưới mực nước biển, số tiền nợ, số tiền lỗ, tầng hầm, năm trước Công nguyên… Số dương và số âm biểu thị hai chiều ngược nhau của cùng một đại lượng so với mốc 0.',
    ans: '−6 °C: 6 độ dưới 0. −300 m: 300 m dưới mực nước biển. Tầng −3: tầng hầm thứ 3. −30 nghìn: đang nợ 30 nghìn đồng.' };
});

/* ---------- Cộng, trừ số nguyên ---------- */
sim('cong-tru-so-nguyen-tren-truc-so', L3, '🚶', 'Cộng, trừ số nguyên trên trục số', 'Cộng một số dương là đi sang phải, cộng một số âm là đi sang trái. Trừ đi một số chính là cộng với số đối của nó', E => {
  const { S, x } = E; Object.assign(S, { k: 0, a: 3, b: -5 }); const res = () => S.k ? S.a - S.b : S.a + S.b, mv = () => S.k ? -S.b : S.b;
  return { tt: () => `${par(S.a)} ${S.k ? '−' : '+'} ${par(S.b)} bằng bao nhiêu?`, chips: chip(S, ['Phép cộng', 'Phép trừ']),
    q: () => `Một người đứng ở điểm 0, đi đến điểm ${sg0(S.a)}, rồi thực hiện phép ${S.k ? 'trừ' : 'cộng'} với ${par(S.b)}. <b>Dự đoán: bước tiếp theo người đó đi sang trái hay sang phải, bao nhiêu đơn vị? Dừng ở điểm nào?</b>`,
    c: () => { const a = S.a, b = S.b, r = res(); if (S.k) return `Trừ đi một số là cộng với số đối của nó: <b>${par(a)} − ${par(b)} = ${par(a)} + ${par(-b)} = ${sg0(r)}</b>. Số đối của ${sg0(b)} là ${sg0(-b)}, nên người đó đi sang ${-b > 0 ? 'phải' : -b < 0 ? 'trái' : 'không đi'} ${Math.abs(b)} đơn vị. Nhờ có số âm, phép trừ hai số nguyên luôn thực hiện được (ví dụ 3 − 5 = −2).`;
      const same = a * b > 0; return `<b>${par(a)} + ${par(b)} = ${sg0(r)}</b>. ${!a || !b ? 'Cộng với 0 thì không thay đổi.' : same ? `Hai số <b>cùng dấu</b>: hai bước đi cùng hướng, cộng hai phần số (${Math.abs(a)} + ${Math.abs(b)} = ${Math.abs(r)}) rồi đặt dấu chung “${a < 0 ? '−' : '+'}”.` : `Hai số <b>khác dấu</b>: hai bước đi ngược hướng, lấy phần số lớn trừ phần số nhỏ (${Math.max(Math.abs(a), Math.abs(b))} − ${Math.min(Math.abs(a), Math.abs(b))} = ${Math.abs(r)}) rồi đặt dấu của số có phần số lớn hơn${r === 0 ? '. Hai số đối nhau có tổng bằng 0' : ''}.`}`; },
    extra: () => [E.sl('Số a', -8, 8, 1, 'a', sg0), E.sl('Số b', -8, 8, 1, 'b', sg0)],
    top: () => `${par(S.a)} ${S.k ? '−' : '+'} ${par(S.b)}`,
    draw() { const P = nl(x, 60, 810, 380, -16, 16, 1, 2, sg0, 19), r = res(); dot(x, P(0), 7, C.w); hop(x, P, 0, S.a, 50, C.y, sg0(S.a)); if (S.show) hop(x, P, S.a, r, 105, S.k ? C.r : C.b, (mv() > 0 ? '+' : '') + sg0(mv())); dot(x, P(S.a), 11, C.y); if (S.show) { dot(x, P(r), 14, C.g); tx(x, sg0(r), P(r)[0], 450, 34, C.g, 'center', 800); } tx(x, '🚶', P(S.show ? r : S.a)[0], 345, 34, C.w);
      T(x, par(S.a) + (S.k ? ' − ' : ' + ') + par(S.b) + ' =', 100, 44, C.w, 800); T(x, hid(S, sg0(r)), 190, 90, C.g, 800); if (S.k) { T(x, 'Đổi thành phép cộng:', 300, 26, C.r); T(x, hid(S, par(S.a) + ' + ' + par(-S.b)), 350, 36, C.r, 800); } else { T(x, 'Bước thứ hai:', 300, 26, C.b); T(x, hid(S, S.b > 0 ? 'sang phải ' + S.b : S.b < 0 ? 'sang trái ' + -S.b : 'đứng yên'), 350, 34, C.b, 800); } if (S.show) T(x, S.k ? 'a − b = a + (−b)' : 'số dương: sang phải; số âm: sang trái', 450, 24, C.d); },
    p: 'Cộng hai số nguyên cùng dấu: cộng hai phần số tự nhiên rồi đặt dấu chung. Cộng hai số nguyên khác dấu không đối nhau: lấy phần số lớn trừ phần số nhỏ rồi đặt dấu của số có phần số lớn hơn. Hai số đối nhau có tổng bằng 0. Phép trừ: a − b = a + (−b).',
    ans: '3 + (−5) = −2. (−3) + (−5) = −8. 3 − (−5) = 3 + 5 = 8. (−3) − 5 = (−3) + (−5) = −8.' };
});

/* ---------- Nhân hai số nguyên ---------- */
sim('nhan-hai-so-nguyen-quy-tac-dau', L3, '✖️', 'Nhân hai số nguyên: quy tắc dấu', 'Giảm dần một thừa số từ số dương xuống số âm và quan sát tích thay đổi đều đặn: quy luật ấy buộc “âm nhân âm” phải ra dương', E => {
  const { S, x } = E; Object.assign(S, { a: -3, b: -2 });
  return { tt: () => `${par(S.a)} · ${par(S.b)} mang dấu gì?`,
    q: () => `Xét các tích ${par(S.a)} · 3, ${par(S.a)} · 2, ${par(S.a)} · 1, ${par(S.a)} · 0, rồi tiếp tục với thừa số thứ hai âm. <b>Dự đoán: mỗi lần thừa số thứ hai giảm 1 thì tích thay đổi bao nhiêu? Vậy ${par(S.a)} · ${par(S.b)} bằng bao nhiêu, mang dấu gì?</b>`,
    c: () => { const a = S.a, b = S.b, r = a * b; return `Mỗi lần thừa số thứ hai giảm 1, tích ${a > 0 ? 'giảm ' + a : a < 0 ? 'tăng ' + -a : 'không đổi'}: quy luật ấy tiếp tục khi đi qua 0 sang số âm. Vậy <b>${par(a)} · ${par(b)} = ${sg0(r)}</b>. Quy tắc: nhân hai phần số tự nhiên với nhau, rồi đặt dấu: <b>hai số cùng dấu → tích dương; hai số khác dấu → tích âm</b>; nhân với 0 thì bằng 0. Phép chia hết cũng theo đúng quy tắc dấu ấy: (−12) : (−3) = 4, (−12) : 3 = −4.`; },
    extra: () => [E.sl('Thừa số a', -5, 5, 1, 'a', sg0), E.sl('Thừa số b', -4, 4, 1, 'b', sg0)],
    top: () => `${par(S.a)} · ${par(S.b)}`,
    draw() { const a = S.a; for (let i = 0; i < 9; i++) { const b = 4 - i, y = 82 + i * 54, on = b === S.b, r = a * b, known = b >= 0 || S.show; if (on) rc(x, 60, y - 25, 760, 50, FY, C.y, 2.5); tx(x, par(a) + ' · ' + par(b) + ' =', 330, y, 30, on ? C.y : C.w, 'right', on ? 800 : 500); tx(x, known ? sg0(r) : '?', 400, y, 32, !known ? C.d : r > 0 ? C.g : r < 0 ? C.r : C.w, 'center', 800); if (known) { const w = Math.abs(r) * 15; rc(x, r >= 0 ? 600 : 600 - w, y - 13, w, 26, r >= 0 ? FG : FR, r >= 0 ? C.g : C.r, 2); } } sg(x, [600, 52], [600, 545], C.d, 2); tx(x, '0', 600, 42, 18, C.d);
      T(x, par(S.a) + ' · ' + par(S.b) + ' =', 100, 44, C.w, 800); T(x, hid(S, sg0(S.a * S.b)), 190, 90, S.a * S.b >= 0 ? C.g : C.r, 800); T(x, 'Dấu của tích:', 300, 26); T(x, hid(S, !S.a || !S.b ? 'bằng 0' : S.a * S.b > 0 ? 'cùng dấu → dương' : 'khác dấu → âm'), 348, 32, C.y, 800); if (S.show) { T(x, '(+) · (+) = (+)    (−) · (−) = (+)', 440, 24, C.g, 700); T(x, '(+) · (−) = (−)    (−) · (+) = (−)', 480, 24, C.r, 700); } },
    p: 'Nhân hai số nguyên khác dấu: nhân phần số tự nhiên của hai số rồi đặt dấu “−” trước kết quả. Nhân hai số nguyên cùng dấu: nhân phần số tự nhiên của hai số, kết quả là số dương. a · 0 = 0. Phép chia hết hai số nguyên có cùng quy tắc dấu.',
    ans: '(−3) · (−2) = 6. (−3) · 2 = −6. 3 · (−2) = −6. Mỗi dòng trong bảng (−3) · b tăng 3 khi b giảm 1: −9, −6, −3, 0, 3, 6, 9.' };
});

/* ---------- Quy tắc dấu ngoặc ---------- */
sim('quy-tac-dau-ngoac-so-nguyen', L3, '🧩', 'Quy tắc dấu ngoặc', 'Bỏ dấu ngoặc có dấu trừ đằng trước thì phải đổi dấu tất cả các số hạng trong ngoặc. Đi trên trục số theo hai cách để thấy cùng về một điểm', E => {
  const { S, x } = E; Object.assign(S, { k: 1, a: 9, b: 7, c: 3 });
  return { tt: () => `Bỏ ngoặc: ${S.a} ${S.k ? '−' : '+'} (${S.b} − ${S.c}) = ?`, chips: chip(S, ['Dấu + trước ngoặc', 'Dấu − trước ngoặc']),
    q: () => `Tính ${S.a} ${S.k ? '−' : '+'} (${S.b} − ${S.c}) theo hai cách: tính trong ngoặc trước; hoặc bỏ dấu ngoặc rồi tính từ trái sang phải. <b>Dự đoán: khi bỏ dấu ngoặc, biểu thức viết lại thế nào? ${S.k ? `Là ${S.a} − ${S.b} − ${S.c} hay ${S.a} − ${S.b} + ${S.c}?` : 'Có phải đổi dấu số nào không?'}</b>`,
    c: () => { const a = S.a, b = S.b, c = S.c, r = S.k ? a - (b - c) : a + (b - c); return S.k ? `Cách 1: ${a} − (${b} − ${c}) = ${a} − ${par(b - c)} = ${sg0(r)}. Cách 2: <b>${a} − (${b} − ${c}) = ${a} − ${b} + ${c} = ${sg0(r)}</b>. Trừ đi cả ${b} thì đã trừ quá tay mất ${c}, nên phải cộng trả lại ${c}. Quy tắc: <b>bỏ ngoặc có dấu “−” đằng trước thì đổi dấu tất cả các số hạng trong ngoặc</b> (“+” thành “−”, “−” thành “+”). Viết sai thành ${a} − ${b} − ${c} sẽ được ${sg0(a - b - c)}.` : `Cách 1: ${a} + (${b} − ${c}) = ${a} + ${par(b - c)} = ${sg0(r)}. Cách 2: <b>${a} + (${b} − ${c}) = ${a} + ${b} − ${c} = ${sg0(r)}</b>. Quy tắc: <b>bỏ ngoặc có dấu “+” đằng trước thì giữ nguyên dấu</b> các số hạng trong ngoặc. Nhờ quy tắc dấu ngoặc ta nhóm các số hạng để tính nhanh, ví dụ 215 + (85 − 215) = 215 − 215 + 85 = 85.`; },
    extra: () => [E.sl('a', 0, 12, 1, 'a', v => v), E.sl('b', 0, 12, 1, 'b', v => v), E.sl('c', 0, 12, 1, 'c', v => v)],
    top: () => `${S.a} ${S.k ? '−' : '+'} (${S.b} − ${S.c})`,
    draw() { const a = S.a, b = S.b, c = S.c, s = S.k ? -1 : 1, r = a + s * (b - c), P1 = nl(x, 60, 810, 220, -14, 26, 1, 2, sg0, 17), P2 = nl(x, 60, 810, 470, -14, 26, 1, 2, sg0, 17);
      tx(x, 'Cách 1: tính trong ngoặc trước', 60, 90, 24, C.y, 'left', 700); hop(x, P1, a, r, 44, C.y, (s * (b - c) >= 0 ? '+' : '') + sg0(s * (b - c))); dot(x, P1(a), 10, C.w); dot(x, P1(r), 12, C.g);
      tx(x, 'Cách 2: bỏ dấu ngoặc', 60, 340, 24, C.b, 'left', 700); dot(x, P2(a), 10, C.w); if (S.show) { hop(x, P2, a, a + s * b, 44, C.b, (s > 0 ? '+' : '−') + b); hop(x, P2, a + s * b, r, 22, C.r, (s > 0 ? '−' : '+') + c); dot(x, P2(r), 12, C.g); sg(x, [P1(r)[0], 232], [P2(r)[0], 458], C.g, 2, [6, 6]); } else tx(x, '?', P2(a)[0], 410, 36, C.d, 'center', 800);
      T(x, a + (S.k ? ' − (' : ' + (') + b + ' − ' + c + ')', 100, 40, C.w, 800); T(x, 'Bỏ dấu ngoặc:', 180, 26); T(x, hid(S, a + (S.k ? ' − ' : ' + ') + b + (S.k ? ' + ' : ' − ') + c), 235, 44, C.b, 800); T(x, 'Kết quả:', 320, 26); T(x, hid(S, sg0(r)), 390, 72, C.g, 800); if (S.show) T(x, S.k ? 'dấu − trước ngoặc: đổi dấu' : 'dấu + trước ngoặc: giữ dấu', 470, 26, C.y, 700); },
    p: 'Khi bỏ dấu ngoặc có dấu “+” đằng trước, giữ nguyên dấu của các số hạng trong ngoặc: a + (b − c) = a + b − c. Khi bỏ dấu ngoặc có dấu “−” đằng trước, đổi dấu tất cả các số hạng trong ngoặc: a − (b − c) = a − b + c; a − (b + c) = a − b − c. Phép cộng và phép nhân số nguyên cũng có tính chất giao hoán, kết hợp, phân phối.',
    ans: '9 − (7 − 3) = 9 − 7 + 3 = 5. 9 + (7 − 3) = 9 + 7 − 3 = 13.' };
});

/* ---------- Ước và bội trong tập hợp số nguyên ---------- */
sim('uoc-va-boi-cua-so-nguyen', L3, '🪞', 'Ước và bội của số nguyên', 'Trong tập hợp số nguyên, mỗi ước dương kéo theo một ước âm đối với nó. Đánh dấu các ước và các bội trên trục số để thấy chúng đối xứng qua điểm 0', E => {
  const { S, x } = E; Object.assign(S, { n: -6, k: 0 }); const NM = ['Các ước', 'Các bội'];
  return { tt: () => S.k ? `Các bội của ${sg0(S.n)} là những số nào?` : `Số ${sg0(S.n)} có những ước nào?`, chips: chip(S, NM),
    q: () => S.k ? `Tìm các bội của ${sg0(S.n)} nằm giữa −20 và 20. <b>Dự đoán: có bội âm không? Số 0 có là bội của ${sg0(S.n)} không? Các bội cách nhau bao nhiêu đơn vị?</b>` : `Tìm tất cả các số nguyên mà ${sg0(S.n)} chia hết. <b>Dự đoán: ${sg0(S.n)} có chia hết cho −2 không? Có tất cả bao nhiêu ước? Các ước nằm thế nào trên trục số?</b>`,
    c: () => { const a = Math.abs(S.n), e = divs(a); return S.k ? `Bội của ${sg0(S.n)} có dạng ${par(S.n)} · q với q là số nguyên: <b>…; ${[-3, -2, -1, 0, 1, 2, 3].map(q => sg0(a * q)).join('; ')}; …</b>. Số 0 là bội của mọi số nguyên khác 0. Các bội cách đều nhau ${a} đơn vị và đối xứng qua 0; bội của ${sg0(S.n)} và bội của ${sg0(-S.n)} là như nhau.` : `<b>Các ước của ${sg0(S.n)}: ${e.map(v => '−' + v).reverse().join('; ')}; ${e.join('; ')}</b> — ${2 * e.length} ước. Nếu a = b · q thì cũng có a = (−b) · (−q), nên <b>b là ước thì −b cũng là ước</b>: các ước đối xứng qua 0. Ví dụ ${sg0(S.n)} = ${par(-e[1] || -1)} · ${par(-S.n / (e[1] || 1))}. Số ${sg0(S.n)} và ${sg0(-S.n)} có cùng tập hợp ước.`; },
    extra: () => [E.sl('Số n', -12, 12, 1, 'n', sg0)],
    top: () => 'n = ' + sg0(S.n),
    draw() { if (!S.n) { tx(x, 'Chọn n khác 0', 430, 300, 34, C.d, 'center', 700); T(x, 'Mọi số nguyên khác 0', 200, 26); T(x, 'đều là ước của 0.', 240, 26); return; }
      const a = Math.abs(S.n), R = S.k ? 20 : 12, P = nl(x, 60, 810, 320, -R, R, 1, S.k ? 2 : 1, sg0, 18); dot(x, P(0), 6, C.w); const list = []; for (let v = -R; v <= R; v++) if (S.k ? v % a === 0 : (v !== 0 && a % Math.abs(v) === 0)) list.push(v);
      circ(x, P(S.n), 18, C.y, 4); tx(x, 'n', P(S.n)[0], 250, 30, C.y, 'center', 800); if (S.show) list.forEach(v => { dot(x, P(v), 11, v < 0 ? C.b : v > 0 ? C.g : C.w); }); if (S.show && !S.k) divs(a).forEach((v, i) => { const h = 30 + i * 22; sg(x, [P(-v)[0], 380 + h], [P(v)[0], 380 + h], C.d, 2, [5, 5]); sg(x, [P(-v)[0], 340], [P(-v)[0], 380 + h], C.d, 1.5, [5, 5]); sg(x, [P(v)[0], 340], [P(v)[0], 380 + h], C.d, 1.5, [5, 5]); });
      T(x, 'n = ' + sg0(S.n), 90, 40, C.y, 800); if (S.k) { T(x, 'Các bội từ −20 đến 20:', 170, 26); const sL = list.map(sg0); T(x, hid(S, sL.slice(0, Math.ceil(sL.length / 2)).join('; ') + ';'), 216, 26, C.b, 800); T(x, hid(S, sL.slice(Math.ceil(sL.length / 2)).join('; ')), 256, 26, C.g, 800); T(x, 'Khoảng cách giữa hai bội liền nhau: ' + hid(S, String(a)), 340, 22, C.d); } else { const e = divs(a); T(x, 'Ước dương:', 170, 26, C.g); T(x, hid(S, e.join('; ')), 214, 30, C.g, 800); T(x, 'Ước âm:', 290, 26, C.b); T(x, hid(S, e.map(v => '−' + v).join('; ')), 334, 30, C.b, 800); T(x, 'Số ước: ' + hid(S, String(2 * e.length)), 420, 28, C.w, 700); } },
    p: 'Cho a, b ∈ ℤ, b ≠ 0. Nếu có số nguyên q sao cho a = b · q thì a chia hết cho b; a là bội của b, b là ước của a. Nếu b là ước của a thì −b cũng là ước của a. Số 0 là bội của mọi số nguyên khác 0; 1 và −1 là ước của mọi số nguyên.',
    ans: 'Các ước của −6: −6; −3; −2; −1; 1; 2; 3; 6 (8 ước). Các bội của −6 từ −20 đến 20: −18; −12; −6; 0; 6; 12; 18.' };
});

/* ---------- Thực tế: lãi lỗ ---------- */
sim('lai-lo-cua-cua-hang', L3, '🏪', 'Lãi và lỗ của một cửa hàng', 'Mỗi tháng cửa hàng có thể lãi (số dương) hoặc lỗ (số âm). Cộng các số nguyên để biết sau nửa năm cửa hàng lãi hay lỗ bao nhiêu', E => {
  const { S, x } = E; Object.assign(S, { m: -6 }); const base = [5, -3, 4, -7, 2], all = () => [...base, S.m], tot = () => all().reduce((a, b) => a + b, 0);
  return { tt: () => 'Sau sáu tháng cửa hàng lãi hay lỗ?',
    q: () => `Kết quả kinh doanh sáu tháng của một cửa hàng (triệu đồng; số âm là lỗ): ${all().map((v, i) => 'tháng ' + (i + 1) + ': ' + sg0(v)).join('; ')}. <b>Dự đoán: tính chung cả sáu tháng cửa hàng lãi hay lỗ, bao nhiêu triệu đồng? Nên cộng thế nào cho nhanh?</b>`,
    c: () => { const a = all(), pos = a.filter(v => v > 0), neg = a.filter(v => v < 0), sp = pos.reduce((p, q) => p + q, 0), sn = neg.reduce((p, q) => p + q, 0), t = tot(); return `Nhóm các số dương với nhau, các số âm với nhau (tính chất giao hoán, kết hợp): tổng lãi = ${pos.join(' + ') || 0} = ${sp}; tổng lỗ = ${neg.map(par).join(' + ') || 0} = ${sg0(sn)}. Kết quả: ${sp} + ${par(sn)} = <b>${sg0(t)} triệu đồng</b>: cửa hàng ${t > 0 ? '<b>lãi ' + t + ' triệu</b>' : t < 0 ? '<b>lỗ ' + -t + ' triệu</b>' : '<b>hoà vốn</b>'}. Đường gấp khúc màu vàng là số tiền cộng dồn sau từng tháng: nó đi lên ở tháng lãi, đi xuống ở tháng lỗ.`; },
    extra: () => [E.sl('Tháng 6', -9, 9, 1, 'm', v => sg0(v) + ' triệu')],
    top: () => 'Sáu tháng: ' + all().map(sg0).join('; '),
    draw() { const a = all(), u = 24, y0 = 300, X = i => 130 + i * 116; sg(x, [60, y0], [820, y0], C.w, 3); for (let v = -8; v <= 8; v += 4) { sg(x, [60, y0 - v * u], [820, y0 - v * u], 'rgba(159,176,216,.2)', 1.5); tx(x, sg0(v), 46, y0 - v * u, 18, C.d, 'right'); }
      let run = 0; const pts = [[60, y0]]; a.forEach((v, i) => { const h = v * u; rc(x, X(i) - 34, v >= 0 ? y0 - h : y0, 68, Math.abs(h), v >= 0 ? FG : FR, v >= 0 ? C.g : C.r, 2.5); tx(x, sg0(v), X(i), y0 - h + (v >= 0 ? -18 : 18), 26, v >= 0 ? C.g : C.r, 'center', 800); tx(x, 'T' + (i + 1), X(i), 545, 22, i === 5 ? C.y : C.d, 'center', 700); run += v; pts.push([X(i) + 46, y0 - run * u]); });
      if (S.show) { for (let i = 1; i < pts.length; i++) sg(x, pts[i - 1], pts[i], C.y, 4); pts.slice(1).forEach(p => dot(x, p, 7, C.y)); tx(x, 'cộng dồn', pts[6][0] - 10, pts[6][1] - 26, 20, C.y, 'right', 700); }
      const pos = a.filter(v => v > 0).reduce((p, q) => p + q, 0), neg = a.filter(v => v < 0).reduce((p, q) => p + q, 0), t = tot(); T(x, 'Tổng các tháng lãi:', 90, 26, C.g); T(x, hid(S, sg0(pos)), 140, 40, C.g, 800); T(x, 'Tổng các tháng lỗ:', 210, 26, C.r); T(x, hid(S, sg0(neg)), 260, 40, C.r, 800); T(x, 'Cả sáu tháng:', 340, 26); T(x, hid(S, sg0(t) + ' triệu'), 400, 56, t >= 0 ? C.g : C.r, 800); T(x, hid(S, t > 0 ? 'lãi ' + t + ' triệu đồng' : t < 0 ? 'lỗ ' + -t + ' triệu đồng' : 'hoà vốn'), 465, 28, C.w, 700); },
    p: 'Giải quyết vấn đề thực tiễn gắn với các phép tính về số nguyên: quy ước tiền lãi là số dương, tiền lỗ là số âm; kết quả chung là tổng các số nguyên. Dùng tính chất giao hoán, kết hợp để nhóm các số cùng dấu.',
    note: 'Số liệu lãi, lỗ từng tháng là giả định.',
    ans: '5 + (−3) + 4 + (−7) + 2 + (−6) = (5 + 4 + 2) + [(−3) + (−7) + (−6)] = 11 + (−16) = −5: lỗ 5 triệu đồng.' };
});
})();
