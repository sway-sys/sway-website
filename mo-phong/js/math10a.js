/* Toán 10 – Mệnh đề và tập hợp; Bất phương trình và hệ bất phương trình bậc nhất hai ẩn.
   Đối chiếu Chương trình môn Toán 2018 (Thông tư 32/2018/TT-BGDĐT), phần lớp 10. */
(function () {
'use strict';
const { tx } = Lab.k6, { C, fm, pg, sg, dot, rc, mkSim, axes } = Lab.km;
const GR10 = 'Toán 10 · ', sim = mkSim(GR10);
/* hàm vẽ dùng chung cho Toán 10 */
const circ = (x, o, r, col, lw = 4, fill) => { x.beginPath(); x.arc(o[0], o[1], r, 0, 7); if (fill) { x.fillStyle = fill; x.fill(); } if (col) { x.strokeStyle = col; x.lineWidth = lw; x.stroke(); } };
const arrow = (x, a, b, col, lw = 5, hs = 18) => { const d = [b[0] - a[0], b[1] - a[1]], l = Math.hypot(d[0], d[1]); if (l < 2) return; const u = [d[0] / l, d[1] / l], n = [-u[1], u[0]], h = Math.min(hs, l * 0.6), e = [b[0] - u[0] * h, b[1] - u[1] * h]; sg(x, a, e, col, lw); pg(x, [b, [e[0] + n[0] * h * 0.5, e[1] + n[1] * h * 0.5], [e[0] - n[0] * h * 0.5, e[1] - n[1] * h * 0.5]], col, col, 2); };
/* vẽ đồ thị y = f(x) trong khung [x0; x1] × [y0; y1] của hệ trục P2 */
const plot = (x, f, P2, x0, x1, y0, y1, col, lw = 5, dash) => { x.save(); const a = P2(x0, y1), b = P2(x1, y0); x.beginPath(); x.rect(a[0], a[1], b[0] - a[0], b[1] - a[1]); x.clip(); if (dash) x.setLineDash(dash); x.beginPath(); let pen = false; const N = 240;
  for (let i = 0; i <= N; i++) { const t = x0 + (x1 - x0) * i / N, v = f(t); if (!isFinite(v)) { pen = false; continue; } const p = P2(t, v); if (pen) x.lineTo(p[0], p[1]); else x.moveTo(p[0], p[1]); pen = true; } x.strokeStyle = col; x.lineWidth = lw; x.lineJoin = 'round'; x.stroke(); x.restore(); };
/* cắt đa giác bởi nửa mặt phẳng a·x + b·y ≤ c (toạ độ toán học) */
const clipHP = (poly, a, b, c) => { const out = [], f = p => a * p[0] + b * p[1] - c; for (let i = 0; i < poly.length; i++) { const p = poly[i], q = poly[(i + 1) % poly.length], fp = f(p), fq = f(q); if (fp <= 0) out.push(p); if ((fp < 0 && fq > 0) || (fp > 0 && fq < 0)) { const t = fp / (fp - fq); out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); } } return out; };
const sgn = v => v < 0 ? '−' : '+', lin = (a, b) => { let s = ''; if (a) s += (a === 1 ? '' : a === -1 ? '−' : fm(a)) + 'x'; if (b) s += (s ? ' ' + sgn(b) + ' ' : (b < 0 ? '−' : '')) + (Math.abs(b) === 1 ? '' : fm(Math.abs(b))) + 'y'; return s || '0'; };
/* đoạn của đường thẳng a·x + b·y = c nằm trong khung chữ nhật */
const lineIn = (a, b, c, x0, x1, y0, y1) => { const r = [], e = 1e-9; if (b) [x0, x1].forEach(u => { const v = (c - a * u) / b; if (v >= y0 - e && v <= y1 + e) r.push([u, v]); }); if (a) [y0, y1].forEach(v => { const u = (c - b * v) / a; if (u >= x0 - e && u <= x1 + e) r.push([u, v]); }); let best = null, d = 0; r.forEach(p => r.forEach(q => { const k = Math.hypot(p[0] - q[0], p[1] - q[1]); if (k > d) { d = k; best = [p, q]; } })); return best; };
Lab.km10 = { GR10, sim, circ, arrow, plot, clipHP, lin, lineIn };
const L1 = 'Mệnh đề và tập hợp', L2 = 'Bất phương trình bậc nhất hai ẩn';

/* ---------- Các phép toán trên tập hợp: biểu đồ Ven ---------- */
sim('bieu-do-ven', L1, '⭕', 'Biểu đồ Ven', 'Hai tập hợp A, B trong một lớp học: tô hợp, giao, hiệu, phần bù trên biểu đồ Ven và đếm số phần tử, từ đó thấy vì sao không được cộng thẳng số phần tử của A và B', E => {
  const { S, x } = E; Object.assign(S, { k: 0, n: 6, cnt: 0 }); const OA = [330, 300], OB = [560, 300], R = 190, NA = 18, NB = 14, NU = 30;
  const OPS = [{ n: 'A ∪ B', d: 'thích ít nhất một môn', v: k => NA + NB - k }, { n: 'A ∩ B', d: 'thích cả hai môn', v: k => k }, { n: 'A \\ B', d: 'thích bóng đá nhưng không thích cầu lông', v: k => NA - k }, { n: 'B \\ A', d: 'thích cầu lông nhưng không thích bóng đá', v: k => NB - k }, { n: 'Phần bù của A', d: 'không thích bóng đá', v: () => NU - NA }];
  const pa = o => { x.moveTo(o[0] + R, o[1]); x.arc(o[0], o[1], R, 0, 7); };
  return { tt: () => `Lớp 30 bạn: bao nhiêu bạn thuộc ${OPS[S.k].n}?`,
    chips: () => OPS.map((o, i) => [o.n, () => { S.k = i; S.show = false; }, S.k === i ? 'on' : '']),
    q: () => `Lớp 10A có 30 bạn. A là tập hợp ${NA} bạn thích bóng đá, B là tập hợp ${NB} bạn thích cầu lông, có ${S.n} bạn thích cả hai. <b>Dự đoán: vùng nào trên hình ứng với ${OPS[S.k].n} (${OPS[S.k].d})? Tập đó có bao nhiêu bạn?</b>`,
    c: () => { const k = S.n; return `${OPS[S.k].n} gồm các bạn ${OPS[S.k].d}: <b>${OPS[S.k].v(k)} bạn</b>. Số bạn thích ít nhất một môn không phải ${NA} + ${NB} = ${NA + NB}, vì ${k} bạn thích cả hai đã bị đếm <b>hai lần</b>: n(A ∪ B) = n(A) + n(B) − n(A ∩ B) = ${NA} + ${NB} − ${k} = <b>${NA + NB - k}</b>. Còn lại ${NU - NA - NB + k} bạn không thích môn nào. Hợp: thuộc A <b>hoặc</b> B; giao: thuộc A <b>và</b> B; hiệu A \\ B: thuộc A nhưng không thuộc B; phần bù của A trong U: U \\ A.`; },
    btns: () => [[S.cnt ? '🙈 Ẩn số bạn từng vùng' : '🔢 Đếm số bạn từng vùng', () => { S.cnt = 1 - S.cnt; }, 'pri']],
    extra: () => [E.sl('Số bạn thích cả hai môn', 2, 12, 1, 'n', v => String(v))],
    top: () => OPS[S.k].n + ': ' + OPS[S.k].d + (S.show ? ' · ' + OPS[S.k].v(S.n) + ' bạn' : ''),
    draw() { const k = S.n, F = 'rgba(95,208,138,.55)', cnt = S.cnt || S.show; rc(x, 80, 64, 740, 470, 'rgba(255,255,255,.04)', C.d, 3); tx(x, 'U: cả lớp, 30 bạn', 100, 510, 24, C.d, 'left');
      x.save(); x.fillStyle = F; if (S.k === 0) { x.beginPath(); pa(OA); pa(OB); x.fill('nonzero'); } else if (S.k === 1) { x.beginPath(); pa(OA); x.clip(); x.beginPath(); pa(OB); x.fill(); }
      else if (S.k === 2 || S.k === 3) { x.beginPath(); pa(S.k === 2 ? OA : OB); x.clip(); x.beginPath(); pa(OA); pa(OB); x.fill('evenodd'); } else { x.beginPath(); x.rect(80, 64, 740, 470); pa(OA); x.fill('evenodd'); } x.restore();
      circ(x, OA, R, C.y, 5); circ(x, OB, R, C.b, 5); tx(x, 'A: bóng đá', OA[0] - 100, OA[1] - R - 22, 26, C.y, 'center', 800); tx(x, 'B: cầu lông', OB[0] + 100, OB[1] - R - 22, 26, C.b, 'center', 800);
      const q = v => cnt ? String(v) : '?'; tx(x, q(NA - k), OA[0] - 70, 300, 40, C.w, 'center', 800); tx(x, q(k), 445, 300, 40, C.w, 'center', 800); tx(x, q(NB - k), OB[0] + 70, 300, 40, C.w, 'center', 800); tx(x, q(NU - NA - NB + k), 760, 500, 34, C.w, 'center', 800);
      const L = 880; tx(x, OPS[S.k].n, L, 130, 44, C.g, 'left', 800); tx(x, 'n(A) = ' + NA, L, 210, 28, C.y, 'left', 700); tx(x, 'n(B) = ' + NB, L, 250, 28, C.b, 'left', 700); tx(x, 'n(A ∩ B) = ' + k, L, 290, 28, C.w, 'left', 700);
      tx(x, 'Số bạn vùng xanh lá:', L, 370, 26, C.w, 'left'); tx(x, S.show ? String(OPS[S.k].v(k)) : '?', L, 420, 48, C.g, 'left', 800); },
    p: 'Hợp A ∪ B = {x | x ∈ A hoặc x ∈ B}; giao A ∩ B = {x | x ∈ A và x ∈ B}; hiệu A \\ B = {x | x ∈ A và x ∉ B}. Nếu A ⊂ U thì U \\ A gọi là phần bù của A trong U. Với hai tập hữu hạn: n(A ∪ B) = n(A) + n(B) − n(A ∩ B).',
    note: 'Số liệu lớp học là giả định.',
    ans: 'n(A) = 18, n(B) = 14, n(A ∩ B) = 6: n(A ∪ B) = 26; n(A \\ B) = 12; n(B \\ A) = 8; phần bù của A có 12 bạn; 4 bạn không thích môn nào.' };
});

/* ---------- Mệnh đề kéo theo, mệnh đề đảo, tương đương, điều kiện cần và đủ ---------- */
sim('menh-de-keo-theo', L1, '➡️', 'Mệnh đề kéo theo và mệnh đề đảo', 'Kiểm tra P ⇒ Q trên các số từ 1 đến 30: mệnh đề đúng khi mọi số thoả P đều thoả Q; chỉ cần một phản ví dụ là mệnh đề sai. Rồi thử mệnh đề đảo', E => {
  const { S, x } = E; Object.assign(S, { k: 0, c1: 0, c2: 0 }); const pr = n => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
  const KS = [{ n: 'Chia hết cho 6 ⇒ chia hết cho 3', p: 'n chia hết cho 6', q: 'n chia hết cho 3', P: n => n % 6 === 0, Q: n => n % 3 === 0 }, { n: 'Chia hết cho 2 và 3 ⇒ chia hết cho 6', p: 'n chia hết cho cả 2 và 3', q: 'n chia hết cho 6', P: n => n % 2 === 0 && n % 3 === 0, Q: n => n % 6 === 0 }, { n: 'Số lẻ ⇒ số nguyên tố', p: 'n là số lẻ', q: 'n là số nguyên tố', P: n => n % 2 === 1, Q: pr }];
  const ce = (F, G) => { const r = []; for (let n = 1; n <= 30; n++) if (F(n) && !G(n)) r.push(n); return r; };
  return { tt: () => `“Nếu ${KS[S.k].p} thì ${KS[S.k].q}” đúng hay sai?`,
    chips: () => KS.map((o, i) => [o.n, () => { S.k = i; S.c1 = S.c2 = 0; S.show = false; }, S.k === i ? 'on' : '']),
    q: () => `Xét các số tự nhiên n từ 1 đến 30. P: “${KS[S.k].p}” (viền vàng). Q: “${KS[S.k].q}” (ô xanh). <b>Dự đoán: mệnh đề P ⇒ Q đúng hay sai? Mệnh đề đảo Q ⇒ P thì sao? Cần tìm gì để khẳng định một mệnh đề là sai?</b>`,
    c: () => { const o = KS[S.k], a = ce(o.P, o.Q), b = ce(o.Q, o.P), t1 = !a.length, t2 = !b.length; return `<b>P ⇒ Q ${t1 ? 'đúng' : 'sai'}</b>${t1 ? ': mọi ô viền vàng đều là ô xanh' : ': phản ví dụ n = ' + a.slice(0, 3).join(', ') + ' thoả P nhưng không thoả Q'}. <b>Mệnh đề đảo Q ⇒ P ${t2 ? 'đúng' : 'sai'}</b>${t2 ? '' : ': phản ví dụ n = ' + b.slice(0, 3).join(', ')}. ${t1 && t2 ? 'Cả hai chiều đều đúng nên <b>P ⇔ Q</b>: P là <b>điều kiện cần và đủ</b> để có Q.' : t1 ? 'P là <b>điều kiện đủ</b> để có Q, Q là <b>điều kiện cần</b> để có P, nhưng không ngược lại.' : 'Một mệnh đề “với mọi n…” chỉ cần <b>một</b> phản ví dụ là sai; phủ định của “∀n, P(n) ⇒ Q(n)” là “∃n, P(n) và không Q(n)”.'}`; },
    btns: () => [[S.c1 ? '↩ Bỏ kiểm tra P ⇒ Q' : '🔍 Kiểm tra P ⇒ Q', () => { S.c1 = 1 - S.c1; }, 'pri'], [S.c2 ? '↩ Bỏ kiểm tra đảo' : '🔁 Kiểm tra mệnh đề đảo Q ⇒ P', () => { S.c2 = 1 - S.c2; }, 'pri']],
    top: () => { const o = KS[S.k], a = ce(o.P, o.Q), b = ce(o.Q, o.P); return 'P ⇒ Q: ' + (S.c1 || S.show ? (a.length ? 'sai' : 'đúng') : '?') + ' · Q ⇒ P: ' + (S.c2 || S.show ? (b.length ? 'sai' : 'đúng') : '?'); },
    draw() { const o = KS[S.k], c1 = S.c1 || S.show, c2 = S.c2 || S.show, a = ce(o.P, o.Q), b = ce(o.Q, o.P);
      for (let n = 1; n <= 30; n++) { const i = (n - 1) % 10, j = Math.floor((n - 1) / 10), px = 80 + i * 80, py = 120 + j * 120, p = o.P(n), q = o.Q(n), bad = (c1 && p && !q) || (c2 && q && !p);
        rc(x, px, py, 68, 68, bad ? 'rgba(255,122,106,.60)' : q ? 'rgba(111,182,255,.50)' : 'rgba(255,255,255,.06)', p ? C.y : C.d, p ? 6 : 2); tx(x, String(n), px + 34, py + 34, 28, C.w, 'center', 800); }
      tx(x, 'Viền vàng: thoả P', 80, 500, 24, C.y, 'left', 700); tx(x, 'Ô xanh: thoả Q', 330, 500, 24, C.b, 'left', 700); tx(x, 'Ô đỏ: phản ví dụ', 560, 500, 24, C.r, 'left', 700);
      const L = 920; tx(x, 'P: ' + o.p, L, 110, 24, C.y, 'left', 700); tx(x, 'Q: ' + o.q, L, 150, 24, C.b, 'left', 700);
      tx(x, 'P ⇒ Q: ' + (c1 ? (a.length ? 'SAI' : 'ĐÚNG') : '?'), L, 240, 36, c1 ? (a.length ? C.r : C.g) : C.w, 'left', 800); if (c1 && a.length) tx(x, 'phản ví dụ: n = ' + a.slice(0, 4).join(', '), L, 284, 22, C.r, 'left');
      tx(x, 'Q ⇒ P: ' + (c2 ? (b.length ? 'SAI' : 'ĐÚNG') : '?'), L, 350, 36, c2 ? (b.length ? C.r : C.g) : C.w, 'left', 800); if (c2 && b.length) tx(x, 'phản ví dụ: n = ' + b.slice(0, 4).join(', '), L, 394, 22, C.r, 'left');
      if (c1 && c2) tx(x, !a.length && !b.length ? 'P ⇔ Q' : !a.length ? 'P đủ, Q cần' : '', L, 460, 34, C.g, 'left', 800); },
    p: 'Mệnh đề P ⇒ Q chỉ sai khi P đúng mà Q sai. Mệnh đề Q ⇒ P là mệnh đề đảo của P ⇒ Q. Nếu cả hai cùng đúng thì P ⇔ Q. Khi P ⇒ Q đúng: P là điều kiện đủ để có Q, Q là điều kiện cần để có P.',
    note: 'Chỉ kiểm tra được trên 30 số đầu: tìm thấy phản ví dụ thì chắc chắn sai; không thấy thì mới là gợi ý để chứng minh.',
    ans: 'Chia hết cho 6 ⇒ chia hết cho 3: đúng, đảo sai (n = 3).<br>Chia hết cho 2 và 3 ⇔ chia hết cho 6.<br>Số lẻ ⇒ số nguyên tố: sai (n = 1, 9), đảo sai (n = 2).' };
});

/* ---------- Miền nghiệm của bất phương trình bậc nhất hai ẩn ---------- */
sim('mien-nghiem-bpt-hai-an', L2, '🌗', 'Miền nghiệm của bất phương trình', 'Đường thẳng ax + by = c chia mặt phẳng thành hai nửa: thử một điểm để biết nửa nào là miền nghiệm của ax + by ≤ c, rồi dời điểm thử sang nửa kia', E => {
  const { S, x } = E; Object.assign(S, { a: 1, b: 2, c: 4, px: 0, py: 0, sh: 0 }); const X0 = -8, X1 = 8, Y0 = -5, Y1 = 5, U = 46;
  return { tt: () => `Những điểm nào thoả ${Lab.km10.lin(S.a, S.b)} ≤ ${fm(S.c)}?`,
    q: () => `Vẽ đường thẳng d: ${Lab.km10.lin(S.a, S.b)} = ${fm(S.c)}. <b>Dự đoán: các điểm (x; y) thoả ${Lab.km10.lin(S.a, S.b)} ≤ ${fm(S.c)} nằm ở đâu so với d? Làm thế nào để biết chọn nửa nào mà chỉ cần thử một điểm?</b>`,
    c: () => { const v = S.a * S.px + S.b * S.py, ok = v <= S.c; return !S.a && !S.b ? 'Khi a = b = 0 thì không còn là bất phương trình bậc nhất hai ẩn.' : `Điểm thử M(${S.px}; ${S.py}): ${fm(S.a)} · ${fm(S.px)} + ${fm(S.b)} · ${fm(S.py)} = ${fm(v)} ${ok ? '≤' : '>'} ${fm(S.c)} nên M ${ok ? '<b>thuộc</b>' : '<b>không thuộc</b>'} miền nghiệm. Mọi điểm cùng phía với M đối với d cho cùng kết luận, nên miền nghiệm là <b>nửa mặt phẳng ${ok ? 'chứa' : 'không chứa'} M</b>, kể cả bờ d (vì có dấu “=”). Với dấu &lt; hoặc &gt; thì không lấy bờ và vẽ d bằng nét đứt. Thường chọn điểm thử là gốc O(0; 0) nếu d không đi qua O.`; },
    btns: () => [[S.sh ? '🙈 Ẩn miền nghiệm' : '🖍 Tô miền nghiệm', () => { S.sh = 1 - S.sh; }, 'pri'], ['📍 Đưa điểm thử về O', () => { S.px = S.py = 0; }]],
    extra: () => [E.sl('Hệ số a', -3, 3, 1, 'a', v => String(v)), E.sl('Hệ số b', -3, 3, 1, 'b', v => String(v)), E.sl('Số c', -6, 6, 1, 'c', v => String(v)), E.sl('Điểm thử: hoành độ', -7, 7, 1, 'px', v => String(v)), E.sl('Điểm thử: tung độ', -4, 4, 1, 'py', v => String(v))],
    top: () => { const v = S.a * S.px + S.b * S.py; return `${Lab.km10.lin(S.a, S.b)} ≤ ${fm(S.c)} · M(${S.px}; ${S.py}): ${fm(v)} ${v <= S.c ? '≤' : '>'} ${fm(S.c)}`; },
    draw() { const a = S.a, b = S.b, c = S.c, sh = S.sh || S.show, P2 = (u, v) => [420 + u * U, 290 - v * U];
      if (sh && (a || b)) pg(x, Lab.km10.clipHP([[X0, Y0], [X1, Y0], [X1, Y1], [X0, Y1]], a, b, c).map(p => P2(p[0], p[1])), 'rgba(95,208,138,.35)', null);
      axes(x, 420, 290, U, X0, X1, Y0, Y1); if (a || b) { const l = lineIn(a, b, c, X0, X1, Y0, Y1); if (l) sg(x, P2(l[0][0], l[0][1]), P2(l[1][0], l[1][1]), C.y, 6); }
      const M = P2(S.px, S.py), v = a * S.px + b * S.py, ok = v <= c; dot(x, M, 11, ok ? C.g : C.r); tx(x, 'M', M[0] + 22, M[1] - 22, 28, ok ? C.g : C.r, 'center', 800);
      const L = 880; tx(x, `d: ${Lab.km10.lin(a, b)} = ${fm(c)}`, L, 110, 32, C.y, 'left', 800); tx(x, `Thử M(${S.px}; ${S.py}):`, L, 190, 28, C.w, 'left', 700); tx(x, `${fm(a)} · ${fm(S.px)} + ${fm(b)} · ${fm(S.py)} = ${fm(v)}`, L, 234, 30, C.w, 'left', 800);
      tx(x, `${fm(v)} ${ok ? '≤' : '>'} ${fm(c)}`, L, 290, 36, ok ? C.g : C.r, 'left', 800); tx(x, ok ? '✔ M là nghiệm' : '✘ M không là nghiệm', L, 340, 28, ok ? C.g : C.r, 'left', 800); if (sh) tx(x, 'Xanh lá: miền nghiệm', L, 420, 24, C.g, 'left', 700); },
    p: 'Bất phương trình bậc nhất hai ẩn có dạng ax + by ≤ c (hoặc <, ≥, >) với a, b không đồng thời bằng 0. Miền nghiệm là một nửa mặt phẳng có bờ là đường thẳng ax + by = c. Cách xác định: vẽ bờ, lấy một điểm không thuộc bờ để thử.',
    ans: 'x + 2y ≤ 4: thử O(0; 0) được 0 ≤ 4 (đúng) nên miền nghiệm là nửa mặt phẳng chứa O, kể cả bờ.' };
});

/* ---------- Hệ bất phương trình và bài toán tìm giá trị lớn nhất của F = ax + by ---------- */
sim('he-bpt-toi-uu', L2, '📈', 'Kế hoạch sản xuất có lợi nhất', 'Mỗi ràng buộc gạch bỏ một nửa mặt phẳng, phần còn lại là miền đa giác các phương án làm được; trượt đường thẳng lợi nhuận F = ax + by để thấy giá trị lớn nhất đạt tại một đỉnh', E => {
  const { S, x } = E; Object.assign(S, { a: 3, b: 4, k: 12, st: 0 }); const CS = [[1, 1, 8, 'x + y ≤ 8', 'tổng số sản phẩm'], [1, 3, 18, 'x + 3y ≤ 18', 'giờ máy'], [1, 0, 6, 'x ≤ 6', 'nguyên liệu']], BOX = [[0, 0], [10, 0], [10, 8], [0, 8]], VT = [[0, 0], [6, 0], [6, 2], [3, 5], [0, 6]];
  const P2 = (u, v) => [110 + u * 60, 510 - v * 60], best = () => VT.reduce((m, p) => S.a * p[0] + S.b * p[1] > S.a * m[0] + S.b * m[1] ? p : m), F = p => S.a * p[0] + S.b * p[1];
  return { tt: () => `Làm bao nhiêu bàn, bao nhiêu ghế để lãi F = ${S.a}x + ${S.b}y lớn nhất?`,
    q: () => `Xưởng mộc làm x cái bàn và y cái ghế mỗi ngày, lãi ${S.a} trăm nghìn mỗi bàn, ${S.b} trăm nghìn mỗi ghế. Ràng buộc: x + y ≤ 8; x + 3y ≤ 18; x ≤ 6; x ≥ 0, y ≥ 0. <b>Dự đoán: các phương án làm được tạo thành hình gì? Phương án lãi nhất nằm ở giữa miền hay ở trên biên?</b>`,
    c: () => { const b = best(); return `Miền nghiệm của hệ là <b>ngũ giác</b> có các đỉnh O(0; 0), (6; 0), (6; 2), (3; 5), (0; 6). Các đường F = k song song với nhau; k càng lớn đường càng dời ra xa O. Đường còn chạm miền nghiệm ở vị trí xa nhất luôn đi qua một <b>đỉnh</b>. Tính F tại các đỉnh: ${VT.map(p => `F(${p[0]}; ${p[1]}) = ${F(p)}`).join('; ')}. Lớn nhất: <b>F = ${F(b)}</b> tại (${b[0]}; ${b[1]}), tức ${b[0]} bàn và ${b[1]} ghế. Vì vậy chỉ cần tính F tại các đỉnh của miền nghiệm rồi so sánh.`; },
    btns: () => [[S.st < 3 ? `▶ Thêm ràng buộc ${CS[S.st][3]}` : '✔ Đã đủ ba ràng buộc', () => { if (S.st < 3) S.st++; }, 'pri'], ['🎯 Trượt F tới vị trí xa nhất', () => { S.st = 3; S.k = F(best()); }], ['↺ Làm lại từ đầu', () => { S.st = 0; S.k = 12; }]],
    extra: () => [E.sl('Mức lãi k (đường F = k)', 0, 44, 1, 'k', v => String(v)), E.sl('Lãi mỗi bàn a', 1, 5, 1, 'a', v => String(v)), E.sl('Lãi mỗi ghế b', 1, 5, 1, 'b', v => String(v))],
    top: () => { const b = best(); return `F = ${S.a}x + ${S.b}y · đang xét F = ${S.k}` + (S.show ? ` · lớn nhất ${F(b)} tại (${b[0]}; ${b[1]})` : ''); },
    draw() { const st = S.show ? 3 : S.st; let poly = BOX; for (let i = 0; i < st; i++) poly = Lab.km10.clipHP(poly, CS[i][0], CS[i][1], CS[i][2]); pg(x, poly.map(p => P2(p[0], p[1])), 'rgba(95,208,138,.35)', null);
      axes(x, 110, 510, 60, 0, 10, 0, 8); const CL = [C.b, C.p, C.o]; for (let i = 0; i < st; i++) { const [a, b, c] = CS[i], l = lineIn(a, b, c, 0, 10, 0, 8); if (l) sg(x, P2(l[0][0], l[0][1]), P2(l[1][0], l[1][1]), CL[i], 5); }
      const lp = lineIn(S.a, S.b, S.k, 0, 10, 0, 8), fv = poly.map(F), hit = poly.length > 0 && Math.min(...fv) <= S.k + 1e-9 && Math.max(...fv) >= S.k - 1e-9; if (lp) sg(x, P2(lp[0][0], lp[0][1]), P2(lp[1][0], lp[1][1]), hit ? C.y : C.r, 6, [14, 8]);
      if (st >= 3) VT.forEach(p => { const q = P2(p[0], p[1]); dot(x, q, 9, C.w); if (S.show) tx(x, 'F = ' + F(p), q[0] + 14, q[1] - 22, 22, C.w, 'left', 800); }); if (S.show) { const b = best(), q = P2(b[0], b[1]); Lab.km10.circ(x, q, 20, C.y, 5); }
      const L = 800; tx(x, 'x: số bàn, y: số ghế (x ≥ 0, y ≥ 0)', L, 90, 24, C.d, 'left'); CS.forEach((c, i) => tx(x, (i < st ? '✔ ' : '○ ') + c[3] + '  (' + c[4] + ')', L, 140 + i * 44, 26, i < st ? CL[i] : C.d, 'left', 700));
      tx(x, `F = ${S.a}x + ${S.b}y = ${S.k}`, L, 310, 34, hit ? C.y : C.r, 'left', 800); tx(x, hit ? 'Đường F = k còn chạm miền: làm được' : 'Đường F = k đã ra khỏi miền: không làm được', L, 356, 24, hit ? C.y : C.r, 'left', 700);
      if (S.show) { const b = best(); tx(x, `Lớn nhất: F = ${F(b)} tại (${b[0]}; ${b[1]})`, L, 430, 30, C.g, 'left', 800); } },
    p: 'Miền nghiệm của hệ bất phương trình bậc nhất hai ẩn là giao các miền nghiệm của từng bất phương trình. Biểu thức F = ax + by trên một miền đa giác đạt giá trị lớn nhất, nhỏ nhất tại các đỉnh của đa giác.',
    note: 'Bài toán xưởng mộc và các số liệu là giả định.',
    ans: 'Với F = 3x + 4y: F(0; 0) = 0, F(6; 0) = 18, F(6; 2) = 26, F(3; 5) = 29, F(0; 6) = 24. Lớn nhất 29 tại (3; 5).' };
});
})();
