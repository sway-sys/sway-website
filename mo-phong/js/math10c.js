/* Toán 10 – Đại số tổ hợp, Xác suất, Thống kê */
(function () {
'use strict';
const { tx } = Lab.k6, { C, fm, pg, sg, dot, rc } = Lab.km, { sim, circ } = Lab.km10;
const LT = 'Đại số tổ hợp', LX = 'Xác suất', LK = 'Thống kê';
const fact = n => n < 2 ? 1 : n * fact(n - 1), Cnk = (n, k) => fact(n) / (fact(k) * fact(n - k)), Ank = (n, k) => fact(n) / fact(n - k);
const sup = n => String(n).split('').map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]).join('');

/* ---------- Quy tắc nhân và sơ đồ hình cây ---------- */
sim('so-do-hinh-cay', LT, '🌳', 'Quy tắc nhân và sơ đồ hình cây', 'Chọn áo, rồi quần, rồi giày: mỗi lần chọn làm cây rẽ thêm nhánh; đếm số lá ở cuối cây và so với tích số cách chọn ở từng bước', E => {
  const { S, x } = E; Object.assign(S, { a: 3, b: 2, c: 2, st: 0 }); const NM = ['áo', 'quần', 'giày'], CL = [C.y, C.b, C.g], XS = [110, 330, 560, 790];
  return { tt: () => `${S.a} áo, ${S.b} quần, ${S.c} đôi giày: có bao nhiêu bộ trang phục?`,
    q: () => `Bạn Lan có ${S.a} cái áo, ${S.b} cái quần và ${S.c} đôi giày. Một bộ trang phục gồm một áo, một quần và một đôi giày. <b>Dự đoán: có bao nhiêu bộ khác nhau? Nên cộng hay nhân các con số, vì sao?</b>`,
    c: () => `Việc chọn một bộ gồm <b>ba công đoạn liên tiếp</b>: mỗi cách chọn áo (${S.a} cách) lại có ${S.b} cách chọn quần, mỗi cách chọn áo và quần lại có ${S.c} cách chọn giày. Số bộ = ${S.a} · ${S.b} · ${S.c} = <b>${S.a * S.b * S.c}</b> (<b>quy tắc nhân</b>), đúng bằng số lá của cây. Nếu chỉ chọn <b>một</b> món trong số áo hoặc quần hoặc giày (các phương án không trùng nhau) thì có ${S.a} + ${S.b} + ${S.c} = ${S.a + S.b + S.c} cách (<b>quy tắc cộng</b>). “Rồi” thì nhân, “hoặc” thì cộng.`,
    btns: () => [[S.st < 3 ? `▶ Chọn ${NM[S.st]}: rẽ thêm nhánh` : '✔ Cây đã đủ ba tầng', () => { if (S.st < 3) S.st++; }, 'pri'], ['↺ Vẽ lại cây', () => { S.st = 0; }]],
    extra: () => [E.sl('Số áo', 2, 4, 1, 'a', v => String(v)), E.sl('Số quần', 2, 3, 1, 'b', v => String(v)), E.sl('Số đôi giày', 1, 3, 1, 'c', v => String(v))],
    top: () => { const s = S.show ? 3 : S.st, n = [1, S.a, S.a * S.b, S.a * S.b * S.c][s]; return s ? `Sau ${s} lần chọn: ${n} nhánh` + (s === 3 ? ` = ${S.a} · ${S.b} · ${S.c}` : '') : 'Chưa chọn gì'; },
    draw() { const s = S.show ? 3 : S.st, N = [1, S.a, S.a * S.b, S.a * S.b * S.c], H = 470, Y0 = 60, yy = (lv, i) => Y0 + H * (i + 0.5) / N[lv];
      for (let lv = 1; lv <= s; lv++) { const per = N[lv] / N[lv - 1]; for (let i = 0; i < N[lv]; i++) { const p = Math.floor(i / per); sg(x, [XS[lv - 1], yy(lv - 1, p)], [XS[lv], yy(lv, i)], CL[lv - 1], lv === 3 ? 2 : 3); } }
      for (let lv = 0; lv <= s; lv++) for (let i = 0; i < N[lv]; i++) { dot(x, [XS[lv], yy(lv, i)], lv === 3 ? 5 : 8, lv ? CL[lv - 1] : C.w); if (lv && N[lv] <= 12) tx(x, NM[lv - 1][0].toUpperCase() + (i % [S.a, S.b, S.c][lv - 1] + 1), XS[lv] + 16, yy(lv, i), 20, CL[lv - 1], 'left', 700); }
      for (let lv = 1; lv <= 3; lv++) tx(x, 'chọn ' + NM[lv - 1], XS[lv], 34, 22, lv <= s ? CL[lv - 1] : C.d, 'center', 700);
      const L = 960; [S.a, S.b, S.c].forEach((v, i) => tx(x, `${v} cách chọn ${NM[i]}`, L, 130 + i * 44, 28, i < s ? CL[i] : C.d, 'left', 700));
      tx(x, 'Số bộ trang phục:', L, 300, 28, C.w, 'left'); tx(x, s === 3 ? `${S.a} · ${S.b} · ${S.c} = ${N[3]}` : s ? `đang có ${N[s]} nhánh` : '?', L, 350, 38, C.g, 'left', 800); },
    p: 'Quy tắc nhân: một công việc gồm hai công đoạn liên tiếp, công đoạn một có m cách, ứng với mỗi cách đó công đoạn hai có n cách thì công việc có m · n cách hoàn thành. Quy tắc cộng: công việc có hai phương án không trùng nhau, m cách và n cách, thì có m + n cách.',
    ans: '3 áo, 2 quần, 2 đôi giày: 3 · 2 · 2 = 12 bộ.' };
});

/* ---------- Chỉnh hợp, tổ hợp, hoán vị ---------- */
sim('chinh-hop-to-hop', LT, '🔀', 'Chỉnh hợp và tổ hợp', 'Liệt kê mọi cách xếp k bạn trong n bạn theo thứ tự, rồi gom các cách có cùng những người vào một hàng: mỗi hàng là một tổ hợp, gồm k! chỉnh hợp', E => {
  const { S, x } = E; Object.assign(S, { n: 4, k: 2, gp: 0 }); const NM = 'ABCDE', CL = [C.y, C.b, C.g, C.p, C.o];
  const K = () => Math.min(S.k, S.n, 3), combs = (n, k) => { const r = [], go = (s, c) => { if (c.length === k) { r.push(c.slice()); return; } for (let i = s; i < n; i++) { c.push(i); go(i + 1, c); c.pop(); } }; go(0, []); return r; }, perms = a => a.length < 2 ? [a] : [].concat(...a.map((v, i) => perms(a.filter((_, j) => j !== i)).map(p => [v, ...p])));
  return { tt: () => `Chọn ${K()} bạn trong ${S.n} bạn: bao nhiêu cách?`,
    q: () => `Tổ có ${S.n} bạn ${NM.slice(0, S.n).split('').join(', ')}. Việc 1: chọn ${K()} bạn rồi xếp thành hàng theo thứ tự (ví dụ trao giải nhất, nhì…). Việc 2: chỉ chọn ${K()} bạn đi trực nhật, không phân biệt thứ tự. <b>Dự đoán: việc nào có nhiều cách hơn, gấp mấy lần? Vì sao?</b>`,
    c: () => { const n = S.n, k = K(); return `Xếp có thứ tự: ${Array.from({ length: k }, (_, i) => n - i).join(' · ')} = <b>${Ank(n, k)}</b> cách, gọi là số <b>chỉnh hợp</b> chập ${k} của ${n}: A = n!/(n − k)!. Mỗi nhóm ${k} bạn bị đếm ${k}! = ${fact(k)} lần (mỗi hàng trong hình), vì ${k} bạn ấy đổi chỗ được ${fact(k)} cách. Không kể thứ tự: ${Ank(n, k)} : ${fact(k)} = <b>${Cnk(n, k)}</b> cách, gọi là số <b>tổ hợp</b> chập ${k} của ${n}: C = n!/(k!(n − k)!).${k === n ? ` Ở đây k = n nên mỗi cách xếp là một <b>hoán vị</b> của ${n} bạn: ${n}! = ${fact(n)}.` : ` Xếp cả ${n} bạn thành hàng là <b>hoán vị</b>: ${n}! = ${fact(n)} cách.`}`; },
    btns: () => [[S.gp ? '↩ Bỏ gom nhóm' : '🧺 Gom các cách có cùng những người', () => { S.gp = 1 - S.gp; }, 'pri']],
    extra: () => [E.sl('Số bạn n', 3, 5, 1, 'n', v => String(v)), E.sl('Số bạn được chọn k', 1, 3, 1, 'k', () => String(K()))],
    top: () => `Có thứ tự: ${Ank(S.n, K())} cách` + (S.gp || S.show ? ` · không kể thứ tự: ${Cnk(S.n, K())} cách` : ''),
    draw() { const n = S.n, k = K(), cs = combs(n, k), gp = S.gp || S.show, f = fact(k), TW = k === 3 ? 96 : 84, TH = Math.min(46, 470 / cs.length), X0 = 90, Y0 = 70;
      cs.forEach((c, r) => { const ps = perms(c); if (gp) rc(x, X0 - 8, Y0 + r * TH - 3, f * TW + 10, TH - 4, 'rgba(255,255,255,.07)', C.d, 2);
        ps.forEach((p, j) => { const idx = r * f + j, px = gp ? X0 + j * TW : X0 + (idx % 8) * TW, py = gp ? Y0 + r * TH : Y0 + Math.floor(idx / 8) * 40; if (!gp && Math.floor(idx / 8) > 11) return; const dim = gp && j > 0;
          p.forEach((v, t) => { x.globalAlpha = dim ? 0.35 : 1; rc(x, px + t * 27, py, 25, Math.min(TH, 40) - 12, null, CL[v], 3); tx(x, NM[v], px + t * 27 + 12.5, py + (Math.min(TH, 40) - 12) / 2, 20, CL[v], 'center', 800); x.globalAlpha = 1; }); }); });
      const L = 960; tx(x, `n = ${n}, k = ${k}`, L, 110, 30, C.w, 'left', 800); tx(x, 'Kể thứ tự (chỉnh hợp):', L, 180, 24, C.w, 'left'); tx(x, `${Array.from({ length: k }, (_, i) => n - i).join(' · ')} = ${Ank(n, k)}`, L, 222, 34, C.y, 'left', 800);
      if (gp) { tx(x, `Mỗi hàng: ${k}! = ${f} cách`, L, 290, 24, C.w, 'left'); tx(x, 'Không kể thứ tự (tổ hợp):', L, 350, 24, C.w, 'left'); tx(x, `${Ank(n, k)} : ${f} = ${Cnk(n, k)}`, L, 392, 34, C.g, 'left', 800); tx(x, `Số hàng: ${cs.length}`, L, 440, 24, C.g, 'left', 700); } },
    p: 'Hoán vị của n phần tử: Pₙ = n!. Chỉnh hợp chập k của n (chọn k phần tử và xếp thứ tự): A = n!/(n − k)!. Tổ hợp chập k của n (chọn k phần tử, không kể thứ tự): C = n!/(k!(n − k)!). Mỗi tổ hợp ứng với k! chỉnh hợp.',
    ans: 'n = 4, k = 2: chỉnh hợp 4 · 3 = 12; tổ hợp 12 : 2 = 6.' };
});

/* ---------- Nhị thức Newton và tam giác Pascal ---------- */
sim('nhi-thuc-newton', LT, '🔺', 'Nhị thức Newton', 'Khai triển (a + b)ⁿ: hệ số của aⁿ⁻ᵏbᵏ là số cách chọn k ngoặc lấy b trong n ngoặc, tức tổ hợp chập k của n, cũng là một hàng của tam giác Pascal', E => {
  const { S, x } = E; Object.assign(S, { n: 4, k: 2, ex: 0 }); const K = () => Math.min(S.k, S.n), term = (n, k) => (Cnk(n, k) > 1 ? Cnk(n, k) : '') + (n - k ? 'a' + (n - k > 1 ? sup(n - k) : '') : '') + (k ? 'b' + (k > 1 ? sup(k) : '') : '');
  return { tt: () => `Khai triển (a + b)${sup(S.n)}`,
    q: () => `(a + b)${sup(S.n)} là tích của ${S.n} ngoặc (a + b). Mỗi hạng tử sinh ra bằng cách lấy a hoặc b từ mỗi ngoặc rồi nhân lại. <b>Dự đoán: có bao nhiêu cách để được a${sup(S.n - K()) === '¹' ? '' : sup(S.n - K())}b${sup(K())}? Các hệ số của khai triển có quy luật gì?</b>`,
    c: () => { const n = S.n, k = K(); return `Để được hạng tử chứa b${sup(k)}, phải chọn ${k} ngoặc (trong ${n} ngoặc) để lấy b, các ngoặc còn lại lấy a: có C(${n}; ${k}) = <b>${Cnk(n, k)}</b> cách, nên hệ số là ${Cnk(n, k)}. Vậy (a + b)${sup(n)} = ${Array.from({ length: n + 1 }, (_, i) => term(n, i)).join(' + ')}. Các hệ số ${Array.from({ length: n + 1 }, (_, i) => Cnk(n, i)).join(', ')} là hàng thứ ${n} của <b>tam giác Pascal</b>: mỗi số bằng tổng hai số ngay phía trên, và hàng đối xứng vì chọn k ngoặc lấy b cũng là chọn n − k ngoặc lấy a.`; },
    btns: () => [[S.ex ? '🙈 Ẩn khai triển' : '📝 Hiện khai triển', () => { S.ex = 1 - S.ex; }, 'pri']],
    extra: () => [E.sl('Số mũ n', 1, 5, 1, 'n', v => String(v)), E.sl('Số ngoặc lấy b (k)', 0, 5, 1, 'k', () => String(K()))],
    top: () => `(a + b)${sup(S.n)} · hệ số của a${sup(S.n - K())}b${sup(K())}: ` + (S.ex || S.show ? Cnk(S.n, K()) : '?'),
    draw() { const n = S.n, k = K(), ex = S.ex || S.show; for (let r = 0; r <= 5; r++) for (let j = 0; j <= r; j++) { const p = [330 + (j - r / 2) * 96, 90 + r * 76], on = r === n, hit = on && j === k; circ(x, p, 30, hit ? C.r : on ? C.y : C.d, hit ? 6 : on ? 4 : 2, hit ? 'rgba(255,122,106,.35)' : on ? 'rgba(255,216,74,.18)' : null); tx(x, String(Cnk(r, j)), p[0], p[1], 26, on ? C.w : C.d, 'center', 800); }
      tx(x, 'n = ' + n, 330 + n * 48 + 44, 90 + n * 76, 24, C.y, 'left', 800);
      const L = 720; tx(x, `${n} ngoặc, chọn ${k} ngoặc lấy b:`, L, 100, 26, C.w, 'left', 700); for (let i = 0; i < n; i++) { rc(x, L + i * 124, 130, 112, 50, i < k ? 'rgba(111,182,255,.30)' : 'rgba(255,216,74,.22)', C.w, 2); tx(x, i < k ? 'lấy b' : 'lấy a', L + i * 124 + 56, 155, 22, i < k ? C.b : C.y, 'center', 800); }
      tx(x, '(một trong các cách chọn)', L, 204, 20, C.d, 'left'); tx(x, `Số cách: C(${n}; ${k}) = ` + (ex ? Cnk(n, k) : '?'), L, 260, 32, C.r, 'left', 800);
      if (ex) { tx(x, `(a + b)${sup(n)} =`, L, 340, 30, C.w, 'left', 800); const ts = Array.from({ length: n + 1 }, (_, i) => term(n, i)); let px = L; ts.forEach((t, i) => { const s = (i ? '+ ' : '') + t; tx(x, s, px, 392, 26, i === k ? C.r : C.w, 'left', 800); px += s.length * 15 + 14; }); } },
    p: 'Công thức nhị thức Newton: (a + b)ⁿ = C(n; 0)aⁿ + C(n; 1)aⁿ⁻¹b + … + C(n; n)bⁿ. Với n = 4: a⁴ + 4a³b + 6a²b² + 4ab³ + b⁴. Với n = 5: a⁵ + 5a⁴b + 10a³b² + 10a²b³ + 5ab⁴ + b⁵.',
    ans: '(a + b)⁴ = a⁴ + 4a³b + 6a²b² + 4ab³ + b⁴.' };
});

/* ---------- Không gian mẫu khi gieo hai con xúc xắc ---------- */
sim('hai-xuc-xac-khong-gian-mau', LX, '🎲', 'Gieo hai con xúc xắc', 'Không gian mẫu gồm 36 kết quả đồng khả năng xếp thành bảng 6 × 6: tô các ô thuận lợi cho một biến cố, đếm và tính xác suất; xem biến cố đối', E => {
  const { S, x } = E; Object.assign(S, { k: 0, t: 7, dz: 0, cnt: 0 }); const EV = [{ n: 'Tổng bằng t', f: (a, b) => a + b === S.t, d: () => `tổng số chấm bằng ${S.t}` }, { n: 'Tổng ít nhất bằng t', f: (a, b) => a + b >= S.t, d: () => `tổng số chấm không nhỏ hơn ${S.t}` }, { n: 'Hai mặt giống nhau', f: (a, b) => a === b, d: () => 'hai con xúc xắc ra cùng số chấm' }, { n: 'Có ít nhất một mặt 6', f: (a, b) => a === 6 || b === 6, d: () => 'có ít nhất một con ra mặt 6' }];
  const num = () => { let c = 0; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (EV[S.k].f(a, b)) c++; return c; };
  return { tt: () => `Xác suất để ${EV[S.k].d()}?`,
    chips: () => EV.map((o, i) => [o.n, () => { S.k = i; S.dz = 0; S.show = false; }, S.k === i ? 'on' : '']),
    q: () => `Gieo một con xúc xắc xanh và một con xúc xắc vàng. Biến cố A: “${EV[S.k].d()}”. <b>Dự đoán: có bao nhiêu kết quả có thể xảy ra? Bao nhiêu kết quả thuận lợi cho A? Xác suất của A là bao nhiêu?</b>`,
    c: () => { const m = num(); return `Không gian mẫu có 6 · 6 = <b>36</b> kết quả đồng khả năng (cặp (2; 5) khác cặp (5; 2)). Có <b>${m}</b> kết quả thuận lợi cho A nên P(A) = ${m}/36 ≈ <b>${fm(m / 36, 3)}</b>. Biến cố đối Ā gồm ${36 - m} ô còn lại: P(Ā) = 1 − P(A) = ${36 - m}/36.${S.k === 3 ? ' Với “ít nhất một mặt 6”, đếm biến cố đối “không có mặt 6” dễ hơn: 5 · 5 = 25, nên P(A) = 1 − 25/36 = 11/36.' : ''} Tổng bằng 7 có nhiều ô nhất (6 ô, nằm trên một đường chéo) nên là tổng dễ xuất hiện nhất. Luôn có 0 ≤ P(A) ≤ 1, P(Ω) = 1, P(∅) = 0. Biến cố có xác suất rất nhỏ (như tổng bằng 2 mười lần liền) coi như không xảy ra trong một phép thử: nguyên lí xác suất bé.`; },
    btns: () => [[S.cnt ? '🙈 Ẩn số đếm' : '🔢 Đếm ô thuận lợi', () => { S.cnt = 1 - S.cnt; }, 'pri'], [S.dz ? '↩ Trở lại biến cố A' : '🔁 Xem biến cố đối', () => { S.dz = 1 - S.dz; }]],
    extra: () => S.k < 2 ? [E.sl('Tổng t', 2, 12, 1, 't', v => String(v))] : [],
    top: () => { const m = num(); return `A: ${EV[S.k].d()}` + (S.cnt || S.show ? ` · P(A) = ${m}/36` + (S.dz ? ` · P(Ā) = ${36 - m}/36` : '') : ''); },
    draw() { const m = num(), cnt = S.cnt || S.show, U = 72, X0 = 190, Y0 = 96; tx(x, 'xúc xắc vàng', X0 + 3 * U, 40, 24, C.y, 'center', 700); tx(x, 'xanh', 90, Y0 + 3 * U, 24, C.b, 'center', 700);
      for (let a = 1; a <= 6; a++) { tx(x, String(a), X0 + (a - 0.5) * U, 76, 26, C.y, 'center', 800); tx(x, String(a), X0 - 26, Y0 + (a - 0.5) * U, 26, C.b, 'center', 800); for (let b = 1; b <= 6; b++) { const hit = EV[S.k].f(a, b) !== !!S.dz; rc(x, X0 + (b - 1) * U, Y0 + (a - 1) * U, U - 6, U - 6, hit ? (S.dz ? 'rgba(197,155,255,.55)' : 'rgba(95,208,138,.60)') : 'rgba(255,255,255,.06)', hit ? C.w : C.d, hit ? 3 : 1); tx(x, a + b, X0 + (b - 1) * U + (U - 6) / 2, Y0 + (a - 1) * U + (U - 6) / 2, 24, hit ? C.w : C.d, 'center', 700); } }
      tx(x, 'Số trong ô: tổng số chấm', X0, 550, 20, C.d, 'left');
      const L = 760; tx(x, 'Không gian mẫu: 36 kết quả', L, 120, 28, C.w, 'left', 700); tx(x, (S.dz ? 'Biến cố đối Ā: ' : 'Thuận lợi cho A: ') + (cnt ? (S.dz ? 36 - m : m) + ' ô' : '? ô'), L, 190, 30, S.dz ? C.p : C.g, 'left', 800);
      tx(x, (S.dz ? 'P(Ā) = ' : 'P(A) = ') + (cnt ? (S.dz ? 36 - m : m) + '/36 ≈ ' + fm((S.dz ? 36 - m : m) / 36, 3) : '?'), L, 260, 38, S.dz ? C.p : C.g, 'left', 800); if (cnt && S.dz) tx(x, `P(Ā) = 1 − P(A) = 1 − ${m}/36`, L, 320, 26, C.w, 'left', 700); },
    p: 'Phép thử ngẫu nhiên; không gian mẫu Ω là tập hợp các kết quả có thể; biến cố là tập con của Ω. Nếu các kết quả đồng khả năng thì P(A) = n(A)/n(Ω). Biến cố đối Ā = Ω \\ A và P(Ā) = 1 − P(A).',
    ans: 'Tổng bằng 7: 6/36 = 1/6. Hai mặt giống nhau: 6/36. Ít nhất một mặt 6: 11/36.' };
});

/* ---------- Tung đồng xu nhiều lần: sơ đồ hình cây ---------- */
sim('tung-dong-xu-cay', LX, '🪙', 'Tung đồng xu nhiều lần', 'Mỗi lần tung, cây rẽ hai nhánh sấp và ngửa: tung n lần có 2ⁿ kết quả đồng khả năng; tô các lá có đúng k mặt sấp, hoặc dùng biến cố đối cho “ít nhất một mặt sấp”', E => {
  const { S, x } = E; Object.assign(S, { n: 3, k: 2, md: 0 }); const K = () => Math.min(S.k, S.n), ones = v => v.toString(2).split('1').length - 1;
  return { tt: () => S.md ? `Tung ${S.n} lần: xác suất có ít nhất một mặt sấp?` : `Tung ${S.n} lần: xác suất có đúng ${K()} mặt sấp?`,
    chips: () => ['Đúng k mặt sấp', 'Ít nhất một mặt sấp'].map((n, i) => [n, () => { S.md = i; S.show = false; }, S.md === i ? 'on' : '']),
    q: () => `Tung một đồng xu cân đối ${S.n} lần liên tiếp, ghi S (sấp) hoặc N (ngửa). <b>Dự đoán: có bao nhiêu kết quả có thể xảy ra? ${S.md ? 'Tính xác suất “có ít nhất một mặt sấp” bằng cách nào nhanh nhất?' : `Bao nhiêu kết quả có đúng ${K()} mặt sấp?`}</b>`,
    c: () => { const n = S.n, k = K(), T = 2 ** n; return S.md ? `Có 2${sup(n)} = <b>${T}</b> kết quả đồng khả năng. Biến cố đối của “ít nhất một mặt sấp” là “không có mặt sấp nào”, chỉ có <b>1</b> kết quả (toàn ngửa). Vậy P = 1 − 1/${T} = <b>${T - 1}/${T}</b>. Khi đề có “ít nhất một”, thường tính qua biến cố đối.` : `Có 2${sup(n)} = <b>${T}</b> kết quả đồng khả năng (quy tắc nhân: mỗi lần tung 2 khả năng). Số kết quả có đúng ${k} mặt sấp bằng số cách chọn ${k} lần (trong ${n} lần) ra sấp: C(${n}; ${k}) = <b>${Cnk(n, k)}</b>. Vậy P = ${Cnk(n, k)}/${T} = <b>${fm(Cnk(n, k) / T, 3)}</b>.`; },
    extra: () => [E.sl('Số lần tung n', 2, 4, 1, 'n', v => String(v)), E.sl('Số mặt sấp k', 0, 4, 1, 'k', () => String(K()))],
    top: () => { const n = S.n, T = 2 ** n, m = S.md ? T - 1 : Cnk(n, K()); return `${T} kết quả` + (S.show ? ` · thuận lợi ${m} · P = ${m}/${T}` : ''); },
    draw() { const n = S.n, k = K(), T = 2 ** n, XS = [90, 270, 450, 630, 810], H = 480, Y0 = 60, yy = (lv, i) => Y0 + H * (i + 0.5) / 2 ** lv; let m = 0;
      for (let lv = 1; lv <= n; lv++) for (let i = 0; i < 2 ** lv; i++) { const s = i % 2 === 0; sg(x, [XS[lv - 1], yy(lv - 1, i >> 1)], [XS[lv], yy(lv, i)], s ? C.y : C.b, 3); if (2 ** lv <= 8) tx(x, s ? 'S' : 'N', (XS[lv - 1] + XS[lv]) / 2, (yy(lv - 1, i >> 1) + yy(lv, i)) / 2 - 14, 20, s ? C.y : C.b, 'center', 800); }
      for (let i = 0; i < T; i++) { const str = Array.from({ length: n }, (_, j) => (i >> (n - 1 - j)) % 2 === 0 ? 'S' : 'N').join(''), ns = n - ones(i), hit = S.md ? ns >= 1 : ns === k; if (hit) m++; rc(x, XS[n] + 14, yy(n, i) - 14, 30 + n * 18, 28, hit ? 'rgba(95,208,138,.55)' : 'rgba(255,255,255,.05)', hit ? C.w : C.d, hit ? 2 : 1); tx(x, str, XS[n] + 29 + n * 9, yy(n, i), 20, hit ? C.w : C.d, 'center', 800); }
      for (let lv = 0; lv < n; lv++) for (let i = 0; i < 2 ** lv; i++) dot(x, [XS[lv], yy(lv, i)], 7, C.w);
      const L = 1020; tx(x, `Số kết quả:`, L, 120, 26, C.w, 'left'); tx(x, `2${sup(n)} = ${T}`, L, 162, 36, C.w, 'left', 800); tx(x, 'Thuận lợi:', L, 240, 26, C.w, 'left'); tx(x, S.show ? String(m) : '?', L, 282, 36, C.g, 'left', 800); tx(x, 'Xác suất:', L, 360, 26, C.w, 'left'); tx(x, S.show ? `${m}/${T}` : '?', L, 402, 36, C.g, 'left', 800); },
    p: 'Tung một đồng xu cân đối n lần: không gian mẫu có 2ⁿ kết quả đồng khả năng. Sơ đồ hình cây giúp liệt kê không sót, không trùng. Với biến cố “ít nhất một”, thường tính xác suất của biến cố đối rồi lấy 1 trừ đi.',
    ans: 'Tung 3 lần: đúng 2 mặt sấp có 3/8; ít nhất một mặt sấp có 7/8.' };
});

/* ---------- Số gần đúng, sai số tuyệt đối và sai số tương đối ---------- */
sim('so-gan-dung-sai-so', LK, '📏', 'Sai số tuyệt đối và tương đối', 'Hai phép đo có sai số tuyệt đối khác nhau rất xa: so sánh tỉ số giữa sai số và độ dài đo được để biết phép đo nào thực sự chính xác hơn', E => {
  const { S, x } = E; Object.assign(S, { d1: 0.5, d2: 1 }); const A1 = 152, A2 = 120;
  return { tt: 'Phép đo nào chính xác hơn?',
    q: () => `Đo chiều dài cây cầu được 152 m ± ${fm(S.d1)} m. Đo chiều dài cái bàn được 120 cm ± ${fm(S.d2)} cm. <b>Dự đoán: phép đo nào có sai số tuyệt đối lớn hơn? Phép đo nào chính xác hơn? Hai câu trả lời có giống nhau không?</b>`,
    c: () => { const r1 = S.d1 / A1, r2 = S.d2 / A2; return `Sai số tuyệt đối: cầu không quá ${fm(S.d1)} m = ${fm(S.d1 * 100)} cm; bàn không quá ${fm(S.d2)} cm. Nhưng độ chính xác của phép đo phải so với độ lớn của đại lượng: <b>sai số tương đối</b> δ = d/|a|. Cầu: ${fm(S.d1)}/152 ≈ <b>${fm(r1 * 100, 2)}%</b>; bàn: ${fm(S.d2)}/120 ≈ <b>${fm(r2 * 100, 2)}%</b>. Phép đo ${r1 < r2 ? '<b>cây cầu</b>' : r1 > r2 ? '<b>cái bàn</b>' : 'hai vật'} ${r1 === r2 ? 'chính xác như nhau' : 'chính xác hơn'}, dù sai số tuyệt đối của cầu ${S.d1 * 100 > S.d2 ? 'lớn hơn nhiều' : 'không lớn hơn'}. Viết a = 152 m ± ${fm(S.d1)} m nghĩa là giá trị đúng nằm trong đoạn [${fm(A1 - S.d1)}; ${fm(A1 + S.d1)}]. Khi quy tròn một số, sai số tuyệt đối không vượt quá nửa đơn vị của hàng quy tròn; số liệu ghi 152 m ngầm hiểu đã quy tròn đến hàng đơn vị.`; },
    extra: () => [E.sl('Độ chính xác khi đo cầu', 0.1, 2, 0.1, 'd1', v => '± ' + fm(v) + ' m'), E.sl('Độ chính xác khi đo bàn', 0.2, 3, 0.2, 'd2', v => '± ' + fm(v) + ' cm')],
    top: () => `Cầu 152 m ± ${fm(S.d1)} m · bàn 120 cm ± ${fm(S.d2)} cm` + (S.show ? ` · δ: ${fm(S.d1 / A1 * 100, 2)}% và ${fm(S.d2 / A2 * 100, 2)}%` : ''),
    draw() { const r1 = S.d1 / A1, r2 = S.d2 / A2, row = (y, nm, a, d, u, col, r) => { tx(x, nm, 90, y - 56, 28, col, 'left', 800); sg(x, [90, y], [860, y], C.w, 4); const cx = 475, w = Math.min(360, d / a * 16000); rc(x, cx - w, y - 22, 2 * w, 44, col === C.y ? 'rgba(255,216,74,.40)' : 'rgba(111,182,255,.40)', col, 3); sg(x, [cx, y - 30], [cx, y + 30], C.w, 4);
        tx(x, fm(a) + ' ' + u, cx, y + 54, 24, C.w, 'center', 800); tx(x, fm(a - d) + '', cx - w, y + 54, 20, C.d, w > 60 ? 'center' : 'right'); tx(x, fm(a + d) + '', cx + w, y + 54, 20, C.d, w > 60 ? 'center' : 'left');
        tx(x, 'Sai số tuyệt đối ≤ ' + fm(d) + ' ' + u, 960, y - 40, 24, C.w, 'left', 700); tx(x, 'Sai số tương đối ≤ ' + (S.show ? fm(r * 100, 2) + '%' : '?'), 960, y + 4, 26, col, 'left', 800); };
      row(170, 'Cây cầu', A1, S.d1, 'm', C.y, r1); row(400, 'Cái bàn', A2, S.d2, 'cm', C.b, r2); tx(x, 'Bề rộng dải màu vẽ theo sai số tương đối (cùng một tỉ lệ cho hai hàng)', 90, 520, 20, C.d, 'left');
      if (S.show) tx(x, r1 < r2 ? '✔ Đo cầu chính xác hơn' : r1 > r2 ? '✔ Đo bàn chính xác hơn' : 'Chính xác như nhau', 960, 520, 28, C.g, 'left', 800); },
    p: 'Nếu a là số gần đúng của số đúng ā thì Δ = |ā − a| là sai số tuyệt đối. Viết ā = a ± d nghĩa là Δ ≤ d; d là độ chính xác. Sai số tương đối δ = Δ/|a| ≤ d/|a|; δ càng nhỏ phép đo càng chính xác.',
    note: 'Dải màu được phóng to nhiều lần so với thực tế để nhìn thấy được.',
    ans: 'Cầu: 0,5/152 ≈ 0,33%. Bàn: 1/120 ≈ 0,83%. Phép đo cây cầu chính xác hơn.' };
});

/* ---------- Số trung bình, trung vị, tứ phân vị, mốt ---------- */
sim('trung-binh-trung-vi', LK, '⚖️', 'Trung bình và trung vị', 'Lương của mười người trong một công ty nhỏ: kéo lương của giám đốc lên cao và xem số trung bình bị kéo theo, còn trung vị và tứ phân vị gần như đứng yên', E => {
  const { S, x } = E; Object.assign(S, { o: 12, tb: 0, tv: 0 }); const BASE = [6, 6, 7, 7, 7, 8, 8, 9, 10], P = v => 90 + (v - 4) * 19;
  const st = () => { const a = [...BASE, S.o].sort((p, q) => p - q), med = v => v.length % 2 ? v[(v.length - 1) / 2] : (v[v.length / 2 - 1] + v[v.length / 2]) / 2; return { a, mean: a.reduce((p, q) => p + q, 0) / a.length, q2: med(a), q1: med(a.slice(0, 5)), q3: med(a.slice(5)) }; };
  return { tt: 'Số nào đại diện tốt cho mức lương của công ty?',
    q: () => `Chín nhân viên có lương 6; 6; 7; 7; 7; 8; 8; 9; 10 (triệu đồng), giám đốc có lương ${S.o} triệu. <b>Dự đoán: khi lương giám đốc tăng lên rất cao, số trung bình thay đổi thế nào? Số đứng giữa dãy (trung vị) có đổi không? Nên dùng số nào để nói về “mức lương phổ biến”?</b>`,
    c: () => { const s = st(); return `Số trung bình: tổng lương chia 10 = <b>${fm(s.mean, 2)}</b> triệu. Trung vị (trung bình cộng của số thứ 5 và thứ 6 sau khi sắp xếp): <b>${fm(s.q2, 2)}</b> triệu. Tứ phân vị: Q₁ = ${fm(s.q1)}, Q₂ = ${fm(s.q2, 2)}, Q₃ = ${fm(s.q3)}; mốt là 7 (xuất hiện nhiều nhất). Lương giám đốc là <b>giá trị bất thường</b>: nó kéo số trung bình lên ${fm(s.mean, 2)} trong khi ${s.a.filter(v => v < s.mean).length}/10 người có lương thấp hơn mức đó. Trung vị không bị ảnh hưởng bởi giá trị bất thường, nên đại diện tốt hơn khi số liệu có giá trị quá lớn hoặc quá nhỏ.`; },
    btns: () => [[S.tb ? '🙈 Ẩn số trung bình' : '⚖ Hiện số trung bình', () => { S.tb = 1 - S.tb; }, 'pri'], [S.tv ? '🙈 Ẩn tứ phân vị' : '📦 Hiện trung vị và tứ phân vị', () => { S.tv = 1 - S.tv; }, 'pri']],
    extra: () => [E.sl('Lương giám đốc', 10, 50, 1, 'o', v => v + ' triệu')],
    top: () => { const s = st(); return `Lương giám đốc ${S.o} triệu` + (S.tb || S.show ? ` · trung bình ${fm(s.mean, 2)}` : '') + (S.tv || S.show ? ` · trung vị ${fm(s.q2, 2)}` : ''); },
    draw() { const s = st(), Y = 330, tb = S.tb || S.show, tv = S.tv || S.show, cnt = {}; sg(x, [P(4), Y], [P(51), Y], C.w, 4); for (let v = 5; v <= 50; v += 5) { sg(x, [P(v), Y - 8], [P(v), Y + 8], C.w, 3); tx(x, String(v), P(v), Y + 30, 22, C.d); } tx(x, 'triệu đồng', P(51) + 14, Y + 30, 20, C.d, 'left');
      s.a.forEach((v, i) => { const k = cnt[v] = (cnt[v] || 0) + 1, boss = v === S.o && BASE.filter(b => b === v).length < k; dot(x, [P(v), Y - 22 - (k - 1) * 26], 11, boss ? C.r : C.b); }); tx(x, 'giám đốc', P(S.o), Y - 22 - cnt[S.o] * 26 - 8, 20, C.r, 'center', 700);
      if (tv) { const yb = 430; rc(x, P(s.q1), yb, P(s.q3) - P(s.q1), 50, 'rgba(95,208,138,.35)', C.g, 3); sg(x, [P(s.q2), yb], [P(s.q2), yb + 50], C.g, 6); sg(x, [P(s.a[0]), yb + 25], [P(s.q1), yb + 25], C.g, 3); sg(x, [P(s.q3), yb + 25], [P(s.a[9]), yb + 25], C.g, 3); tx(x, 'Q₁', P(s.q1) - 6, yb + 72, 20, C.g, 'right', 700); tx(x, 'Q₂', P(s.q2), yb - 16, 20, C.g, 'center', 700); tx(x, 'Q₃', P(s.q3) + 6, yb + 72, 20, C.g, 'left', 700); sg(x, [P(s.q2), Y - 150], [P(s.q2), Y], C.g, 3, [8, 6]); }
      if (tb) { sg(x, [P(s.mean), Y - 190], [P(s.mean), Y + 14], C.y, 5); pg(x, [[P(s.mean), Y + 14], [P(s.mean) - 16, Y + 44], [P(s.mean) + 16, Y + 44]], C.y, C.y, 2); tx(x, 'trung bình ' + fm(s.mean, 2), P(s.mean) + 12, Y - 196, 22, C.y, 'left', 800); }
      const L = 90; tx(x, 'Mỗi chấm là lương một người', L, 70, 22, C.d, 'left'); if (tb) tx(x, `Trung bình: ${fm(s.mean, 2)} triệu`, 560, 70, 28, C.y, 'left', 800); if (tv) tx(x, `Trung vị: ${fm(s.q2, 2)} triệu · Q₁ = ${fm(s.q1)} · Q₃ = ${fm(s.q3)}`, 560, 110, 26, C.g, 'left', 800); },
    p: 'Số trung bình x̄ = (x₁ + … + xₙ)/n. Trung vị Mₑ là giá trị ở chính giữa dãy đã sắp xếp (hoặc trung bình cộng hai giá trị giữa). Tứ phân vị Q₁, Q₂, Q₃ chia dãy đã sắp xếp thành bốn phần có số phần tử bằng nhau. Mốt là giá trị có tần số lớn nhất.',
    note: 'Số liệu lương là giả định.',
    ans: 'Giám đốc 12 triệu: trung bình 8, trung vị 7,5. Giám đốc 50 triệu: trung bình 11,8, trung vị vẫn 7,5.' };
});

/* ---------- Khoảng biến thiên, phương sai, độ lệch chuẩn ---------- */
sim('phuong-sai-do-lech-chuan', LK, '🎯', 'Phương sai và độ lệch chuẩn', 'Hai xạ thủ có cùng điểm trung bình nhưng một người bắn rất đều, một người lúc cao lúc thấp: mỗi độ lệch so với trung bình vẽ thành một hình vuông, phương sai là diện tích trung bình của các hình vuông', E => {
  const { S, x } = E; Object.assign(S, { k: 1.5, sq: 0 }); const DV = [-2, -1, 0, 0, 1, 2], A = [-1, 0, 0, 0, 0, 1], M = 7, U = 62, P = v => 110 + v * U;
  const stat = d => { const v = d.reduce((p, q) => p + q * q, 0) / d.length; return { v, s: Math.sqrt(v), r: Math.max(...d) - Math.min(...d) }; };
  return { tt: 'Hai xạ thủ cùng điểm trung bình: ai bắn ổn định hơn?',
    q: () => `Xạ thủ An bắn 6 phát: 6; 7; 7; 7; 7; 8. Xạ thủ Bình bắn 6 phát: ${DV.map(d => fm(M + d * S.k)).join('; ')}. Cả hai đều có điểm trung bình 7. <b>Dự đoán: dựa vào đâu để nói ai bắn ổn định hơn? Đo “độ tản mát” của các điểm số bằng cách nào?</b>`,
    c: () => { const a = stat(A), b = stat(DV.map(d => d * S.k)); return `Khoảng biến thiên (lớn nhất trừ nhỏ nhất): An ${fm(a.r)}, Bình ${fm(b.r)}. <b>Phương sai</b> là trung bình cộng của các bình phương độ lệch so với số trung bình: An s² = ${fm(a.v, 2)}, Bình s² = ${fm(b.v, 2)}. <b>Độ lệch chuẩn</b> s = √s²: An ${fm(a.s, 2)}, Bình ${fm(b.s, 2)} (cùng đơn vị với số liệu). ${b.s > a.s ? 'Bình có độ lệch chuẩn lớn hơn nên điểm số <b>phân tán hơn</b>, kém ổn định hơn dù trung bình bằng nhau.' : 'Hai người phân tán gần như nhau.'} Bình phương độ lệch làm các giá trị ở xa trung bình bị “phạt” nặng: lệch gấp đôi thì hình vuông to gấp bốn.`; },
    btns: () => [[S.sq ? '🙈 Ẩn các hình vuông' : '⬛ Vẽ bình phương độ lệch', () => { S.sq = 1 - S.sq; }, 'pri']],
    extra: () => [E.sl('Độ tản mát của Bình', 0.5, 1.5, 0.5, 'k', v => '× ' + fm(v))],
    top: () => { const a = stat(A), b = stat(DV.map(d => d * S.k)); return 'Trung bình đều bằng 7' + (S.sq || S.show ? ` · s(An) = ${fm(a.s, 2)} · s(Bình) = ${fm(b.s, 2)}` : ''); },
    draw() { const sq = S.sq || S.show, row = (y, nm, d, col, fill) => { const s = stat(d), cnt = {}; tx(x, nm, 40, y - 60, 28, col, 'left', 800); sg(x, [P(2), y], [P(12), y], C.w, 4); for (let v = 2; v <= 12; v++) { sg(x, [P(v), y - 6], [P(v), y + 6], C.w, 3); tx(x, String(v), P(v), y + 26, 20, C.d); } sg(x, [P(M), y - 110], [P(M), y + 8], C.g, 4, [8, 6]);
        if (sq) d.forEach(v => { if (v) rc(x, Math.min(P(M), P(M + v)), y - Math.abs(v) * U, Math.abs(v) * U, Math.abs(v) * U, fill, col, 2); }); d.forEach(v => { const k = cnt[v] = (cnt[v] || 0) + 1; dot(x, [P(M + v), y - 14 - (k - 1) * 24], 10, col); });
        tx(x, 'Khoảng biến thiên: ' + fm(s.r), 900, y - 90, 24, C.w, 'left'); tx(x, 'Phương sai s² = ' + (sq ? fm(s.v, 2) : '?'), 900, y - 50, 26, col, 'left', 800); tx(x, 'Độ lệch chuẩn s = ' + (sq ? fm(s.s, 2) : '?'), 900, y - 10, 26, col, 'left', 800); };
      row(200, 'An', A, C.b, 'rgba(111,182,255,.22)'); row(470, 'Bình', DV.map(d => d * S.k), C.y, 'rgba(255,216,74,.20)'); tx(x, 'x̄ = 7', P(M) + 10, 60, 22, C.g, 'left', 700); },
    p: 'Khoảng biến thiên R = x_max − x_min. Phương sai s² = [(x₁ − x̄)² + … + (xₙ − x̄)²]/n. Độ lệch chuẩn s = √s². Phương sai và độ lệch chuẩn càng lớn thì số liệu càng phân tán quanh số trung bình. Khoảng tứ phân vị Δ_Q = Q₃ − Q₁ không bị ảnh hưởng bởi giá trị bất thường.',
    note: 'Điểm bắn là số liệu giả định; khi độ tản mát là số lẻ, điểm của Bình không còn là số nguyên.',
    ans: 'An: s² = 1/3 ≈ 0,33; s ≈ 0,58. Bình (× 1,5): s² = 3,75; s ≈ 1,94.' };
});
})();
