/* S.way 3D Lab – lõi: renderer, giao diện, dụng cụ thủy tinh, chất lỏng, bộ điều khiển bước */
(function () {
'use strict';
const T = THREE;
const Lab = window.Lab = { sims: [], cur: null, showLabels: true };
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = t => { t = clamp(t); return t * t * (3 - 2 * t); };
const seg = (t, a, b) => clamp((t - a) / (b - a));
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
const mix = (a, b, t) => new T.Color(a).lerp(new T.Color(b), clamp(t));
Lab.u = { clamp, lerp, smooth, seg, V, mix };

/* ---------- DOM helpers ---------- */
function h(tag, props, ...kids) {
  const e = document.createElement(tag);
  if (props) for (const k in props) {
    if (k === 'html') e.innerHTML = props[k];
    else if (k === 'class') e.className = props[k];
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), props[k]);
    else e.setAttribute(k, props[k]);
  }
  for (const c of kids.flat()) if (c != null) e.append(c);
  return e;
}
Lab.h = h;
Lab.ui = {
  title(p, t, sub) { p.append(h('h2', { html: t }), h('div', { class: 'sub', html: sub || '' })); },
  h3(p, t) { const e = h('h3', { html: t }); p.append(e); return e; },
  p(p, html) { const e = h('p', { html }); p.append(e); return e; },
  eq(p, html, red) { const e = h('div', { class: 'eq' + (red ? ' red' : ''), html }); p.append(e); return e; },
  note(p, html) { const e = h('div', { class: 'note', html }); p.append(e); return e; },
  row(p) { const e = h('div', { class: 'row' }); p.append(e); return e; },
  btn(p, label, fn, cls) { const e = h('button', { class: 'btn ' + (cls || ''), html: label, onclick: fn }); p.append(e); return e; },
  select(p, label, opts, val, fn) {
    const s = h('select', { onchange: () => fn(s.value) });
    for (const o of opts) {
      if (o.group) { const g = h('optgroup', { label: o.group }); o.items.forEach(i => g.append(h('option', { value: i[0], html: i[1] }))); s.append(g); }
      else s.append(h('option', { value: o[0], html: o[1] }));
    }
    s.value = val;
    p.append(h('div', { class: 'fld' }, h('label', { html: label }), s));
    return s;
  },
  slider(p, label, min, max, step, val, fn, fmt) {
    const em = h('em'); fmt = fmt || (v => v);
    const i = h('input', { type: 'range', min, max, step, value: val, oninput: () => { em.textContent = fmt(+i.value); fn(+i.value); } });
    em.textContent = fmt(val);
    p.append(h('div', { class: 'fld' }, h('label', null, h('span', { html: label }), em), i));
    return i;
  },
  toggle(p, label, val, fn) {
    const i = h('input', { type: 'checkbox', onchange: () => fn(i.checked) }); i.checked = val;
    p.append(h('label', { class: 'tog' }, i, h('span', { html: label })));
    return i;
  },
  kv(p, rows) { // rows: [[label,id]]
    const t = h('table', { class: 'kv' }); const cells = {};
    rows.forEach(r => { const td = h('td', { html: '–' }); cells[r[1]] = td; t.append(h('tr', null, h('td', { html: r[0] }), td)); });
    p.append(t); return cells;
  },
};
let toastTimer;
Lab.toast = function (msg, ok) {
  const t = document.getElementById('toast'); t.innerHTML = msg; t.className = 'on' + (ok ? ' ok' : '');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.className = '', 3200);
};

/* ---------- vật liệu ---------- */
Lab.mat = {
  glass(op = 0.07) {
    const m = new T.MeshPhysicalMaterial({ color: 0xdcecff, transparent: true, opacity: op, roughness: 0.04, metalness: 0,
      clearcoat: 0.25, clearcoatRoughness: 0.05, side: T.DoubleSide, depthWrite: false, envMapIntensity: 0.9 });
    m.onBeforeCompile = sh => {
      sh.fragmentShader = sh.fragmentShader.replace('#include <dithering_fragment>', `#include <dithering_fragment>
        float frn = pow(1.0 - abs(dot(normalize(vNormal), normalize(vViewPosition))), 3.0);
        gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.8, 0.9, 1.0), frn * 0.6);
        gl_FragColor.a = clamp(gl_FragColor.a + frn * 0.6, 0.0, 1.0);`);
    };
    return m;
  },
  liquid(color, op = 0.72) {
    return new T.MeshPhysicalMaterial({ color, transparent: true, opacity: op, roughness: 0.18, metalness: 0,
      side: T.DoubleSide, depthWrite: false, envMapIntensity: 0.5 });
  },
  metal(color, rough = 0.35) { return new T.MeshStandardMaterial({ color, metalness: 0.92, roughness: rough }); },
  matte(color, rough = 0.85) { return new T.MeshStandardMaterial({ color, roughness: rough, metalness: 0 }); },
};

/* ---------- hình học cơ bản ---------- */
const lathe = (pts, n = 48) => new T.LatheGeometry(pts.map(p => new T.Vector2(Math.max(p[0], 0.0001), p[1])), n);
Lab.lathe = lathe;
function rAt(profile, y) {
  if (y <= profile[0][1]) return profile[0][0];
  for (let i = 1; i < profile.length; i++) {
    const a = profile[i - 1], b = profile[i];
    if (y <= b[1]) { const k = (b[1] - a[1]) < 1e-6 ? 1 : (y - a[1]) / (b[1] - a[1]); return lerp(a[0], b[0], k); }
  }
  return profile[profile.length - 1][0];
}
Lab.rAt = rAt;
function shadow(m, cast = true, recv = true) { m.castShadow = cast; m.receiveShadow = recv; return m; }
Lab.shadow = shadow;
Lab.mesh = (geo, mat, x = 0, y = 0, z = 0) => { const m = shadow(new T.Mesh(geo, mat)); m.position.set(x, y, z); return m; };
Lab.cyl = (r, hgt, mat, x = 0, y = 0, z = 0, n = 24) => Lab.mesh(new T.CylinderGeometry(r, r, hgt, n), mat, x, y, z);
Lab.box = (w, hh, d, mat, x = 0, y = 0, z = 0, r = 0.04) => Lab.mesh(new T.RoundedBoxGeometry(w, hh, d, 3, Math.min(r, w / 2.01, hh / 2.01, d / 2.01)), mat, x, y, z);
Lab.tube = (pts, r, mat, n = 64) => {
  const c = new T.CatmullRomCurve3(pts.map(p => p.isVector3 ? p : V(p[0], p[1], p[2])), false, 'catmullrom', 0.35);
  const m = shadow(new T.Mesh(new T.TubeGeometry(c, n, r, 10), mat)); m.curve = c; return m;
};

/* bình thủy tinh từ biên dạng tròn xoay [[r,y],...] */
Lab.vessel = function (profile, { rim = true, op } = {}) {
  const g = new T.Group();
  const m = new T.Mesh(lathe(profile, 56), Lab.mat.glass(op)); m.renderOrder = 6; g.add(m);
  if (rim) {
    const top = profile[profile.length - 1];
    const t = new T.Mesh(new T.TorusGeometry(top[0], 0.035, 8, 48), Lab.mat.glass(0.4));
    t.rotation.x = Math.PI / 2; t.position.y = top[1]; t.renderOrder = 6; g.add(t);
  }
  g.profile = profile; g.glass = m;
  return g;
};
Lab.beaker = (r, hh) => Lab.vessel([[0, 0], [r * 0.94, 0], [r, 0.1], [r, hh - 0.1], [r * 1.05, hh]]);
Lab.erlenmeyer = (R, hh) => Lab.vessel([[0, 0], [R * 0.93, 0], [R, 0.12], [R * 0.3, hh * 0.7], [R * 0.3, hh * 0.96], [R * 0.36, hh]]);

/* chất lỏng tròn xoay có mặt thoáng phẳng (bình đứng yên) */
Lab.Liquid = class {
  constructor(profile, color, op = 0.72) {
    this.p = profile; this.a = null; this.b = null;
    this.mesh = new T.Mesh(new T.BufferGeometry(), Lab.mat.liquid(color, op));
    this.mesh.renderOrder = 2; this.mesh.visible = false;
  }
  set(y0, y1) {
    if (y1 - y0 < 0.012) { this.mesh.visible = false; this.a = null; return this; }
    this.mesh.visible = true;
    if (this.a !== null && Math.abs(this.a - y0) < 1e-3 && Math.abs(this.b - y1) < 1e-3) return this;
    this.a = y0; this.b = y1;
    const k = 0.955, pts = [[0, y0], [rAt(this.p, y0) * k, y0]];
    for (const q of this.p) if (q[1] > y0 + 1e-3 && q[1] < y1 - 1e-3) pts.push([q[0] * k, q[1]]);
    pts.push([rAt(this.p, y1) * k, y1], [0, y1]);
    this.mesh.geometry.dispose(); this.mesh.geometry = lathe(pts, 40);
    return this;
  }
  color(c) { this.mesh.material.color.set(c); return this; }
};

/* dòng chảy / tia chất lỏng thẳng đứng */
Lab.stream = function (root, color, op = 0.8) {
  const m = new T.Mesh(new T.CylinderGeometry(1, 1, 1, 10), Lab.mat.liquid(color, op));
  m.visible = false; m.renderOrder = 3; root.add(m);
  m.put = (x, yTop, yBot, z, r = 0.06) => { m.visible = yTop > yBot; m.position.set(x, (yTop + yBot) / 2, z); m.scale.set(r, Math.max(yTop - yBot, 0.001), r); };
  return m;
};
/* chuỗi giọt rơi */
Lab.drops = function (root, color, n = 4) {
  const g = new T.Group(); root.add(g);
  const mat = Lab.mat.liquid(color, 0.9), geo = new T.SphereGeometry(0.075, 12, 10);
  for (let i = 0; i < n; i++) { const m = new T.Mesh(geo, mat); m.scale.y = 1.35; g.add(m); }
  g.mat = mat;
  g.put = (x, yTop, yBot, z, time, on = true, speed = 1.4) => {
    g.visible = on;
    g.children.forEach((m, i) => { const f = (time * speed + i / n) % 1; m.position.set(x, lerp(yTop, yBot, f * f), z); });
  };
  return g;
};

/* bình có thể nghiêng để rót – mặt thoáng luôn nằm ngang (cắt bằng mặt phẳng) */
Lab.PourVessel = class {
  constructor(vessel, root, color, { y0 = 0.05, full, op = 0.72 } = {}) {
    const p = vessel.profile, top = p[p.length - 1], k = 0.955;
    this.v = vessel; this.y0 = y0; this.full = full; this.home = vessel.position.clone();
    this.lip = V(top[0], top[1], 0);
    const pts = [[0, y0], [rAt(p, y0) * k, y0]];
    for (const q of p) if (q[1] > y0 + 1e-3 && q[1] < top[1] - 1e-3) pts.push([q[0] * k, q[1]]);
    pts.push([top[0] * k, top[1] - 0.02], [0, top[1] - 0.02]);
    this.plane = new T.Plane(V(0, -1, 0), 0);
    const mat = Lab.mat.liquid(color, op); mat.clippingPlanes = [this.plane];
    this.liq = new T.Mesh(lathe(pts, 40), mat); this.liq.renderOrder = 2; vessel.add(this.liq);
    this.cap = new T.Mesh(new T.CircleGeometry(1, 40), Lab.mat.liquid(color, op));
    this.cap.rotation.x = -Math.PI / 2; this.cap.renderOrder = 2; vessel.add(this.cap);
    this.stream = Lab.stream(root, color);
  }
  color(c) { this.liq.material.color.set(c); this.cap.material.color.set(c); this.stream.material.color.set(c); return this; }
  level(frac) { return this.y0 + frac * (this.full - this.y0); }
  rest(frac) {
    const lv = this.level(frac), vis = frac > 0.015;
    this.v.updateMatrixWorld();
    this.plane.constant = this.v.localToWorld(V(0, lv, 0)).y;
    this.liq.visible = this.cap.visible = vis;
    this.cap.position.y = lv; this.cap.scale.setScalar(rAt(this.v.profile, lv) * 0.955);
    this.stream.visible = false;
  }
  /* t: 0..1 toàn bộ động tác; L: điểm miệng rót (toạ độ thế giới); trả về tiến độ rót 0..1 */
  pour(t, L, { maxTilt = 1.9, frac0 = 1, dropTo = 0, home } = {}) {
    home = home || this.home;
    const a = smooth(seg(t, 0, 0.2)), b = smooth(seg(t, 0.2, 0.8)), c = smooth(seg(t, 0.8, 0.9)), d = smooth(seg(t, 0.9, 1));
    const th = maxTilt * b * (1 - c);
    const lipRot = this.lip.clone().applyAxisAngle(V(0, 0, 1), -th);
    const pinned = L.clone().sub(lipRot);
    this.v.position.lerpVectors(home, pinned, a * (1 - d));
    this.v.rotation.z = -th;
    const q = seg(t, 0.3, 0.8);
    if (t <= 0) { this.rest(frac0); return 0; }
    this.v.updateMatrixWorld();
    const lipW = this.v.localToWorld(this.lip.clone());
    const lv = this.level(frac0), lvlW = this.v.localToWorld(V(0, lv, 0)).y;
    this.plane.constant = Math.min(lvlW, lipW.y - 0.03);
    const vis = frac0 > 0.015 && t < 0.81;
    this.liq.visible = vis; this.cap.visible = vis && th < 0.03;
    this.cap.position.y = lv; this.cap.scale.setScalar(rAt(this.v.profile, lv) * 0.955);
    if (vis && q > 0 && q < 1) this.stream.put(lipW.x + 0.03, lipW.y, dropTo, lipW.z, 0.065); else this.stream.visible = false;
    return q;
  }
};

/* giá sắt có vòng đỡ: tâm vòng tại (0, ringY, 0), cọc ở phía sau */
Lab.stand = function ({ hgt = 9, ringY = 5, ringR = 0.8, arm = 2.2, clamp: isClamp = false } = {}) {
  const g = new T.Group(), dark = Lab.mat.metal(0x39415a, 0.5), steel = Lab.mat.metal(0xc3cad6, 0.25);
  g.add(Lab.box(3.4, 0.28, 2.3, dark, 0, 0.14, -arm + 0.55, 0.08));
  g.add(Lab.cyl(0.085, hgt, steel, 0, hgt / 2 + 0.2, -arm));
  g.add(Lab.box(0.34, 0.34, 0.34, dark, 0, ringY, -arm, 0.05));
  const a = Lab.cyl(0.055, arm - ringR, steel, 0, ringY, -(arm + ringR) / 2); a.rotation.x = Math.PI / 2; g.add(a);
  if (isClamp) {
    for (const s of [-1, 1]) { const j = Lab.box(0.1, 0.28, ringR * 1.6, dark, s * (ringR + 0.03), ringY, -ringR * 0.2, 0.03); g.add(j); }
    g.add(Lab.box(ringR * 2 + 0.2, 0.28, 0.12, dark, 0, ringY, -ringR, 0.03));
  } else {
    const r = shadow(new T.Mesh(new T.TorusGeometry(ringR, 0.05, 10, 48), steel)); r.rotation.x = Math.PI / 2; r.position.y = ringY; g.add(r);
  }
  return g;
};

/* trạm lọc: giá + phễu + giấy lọc (+ bình tam giác hứng) */
Lab.filterStation = function (root, x, z, { flask = true } = {}) {
  const g = new T.Group(); g.position.set(x, 0, z); root.add(g);
  const fy = 4.9, s = {};
  g.add(Lab.stand({ ringY: fy + 0.78, ringR: 0.86, hgt: 8 }));
  const funnel = Lab.vessel([[0.13, -1.1], [0.13, 0], [1.5, 1.5]]); funnel.position.y = fy; g.add(funnel);
  const paper = new T.Mesh(lathe([[0.03, 0.06], [1.36, 1.46]], 40), new T.MeshStandardMaterial({ color: 0xfbfaf4, roughness: 1, side: T.DoubleSide }));
  paper.position.y = fy; g.add(paper);
  s.funLiq = new Lab.Liquid([[0, 0.1], [1.26, 1.42]], 0xffffff, 0.6); s.funLiq.mesh.position.y = fy; g.add(s.funLiq.mesh);
  s.drops = Lab.drops(g, 0xffffff, 3);
  if (flask) {
    s.flask = Lab.erlenmeyer(1.5, 3.6); g.add(s.flask);
    s.flaskLiq = new Lab.Liquid(s.flask.profile, 0xffffff); s.flask.add(s.flaskLiq.mesh);
  }
  s.g = g; s.fy = fy; s.x = x; s.z = z;
  s.L = V(x - 0.7, fy + 2.35, z);       // điểm đặt miệng bình rót
  s.inY = fy + 0.9;                     // cao độ dòng rót chạm phễu
  s.paperPoint = (rad, ang, up = 0) => { const yy = 0.1 + rad * 1.0; return V(Math.cos(ang) * rad * 0.9, fy + yy + up, Math.sin(ang) * rad * 0.9); };
  /* fun: mức trong phễu 0..1, time, dripping, color */
  s.set = (fun, color, dripping, time, dropBottom = 0.4) => {
    s.funLiq.color(color).set(0.1, 0.1 + fun * 1.15);
    s.drops.mat.color.set(color);
    s.drops.put(0, fy - 1.1, dropBottom, 0, time, dripping, 1.6);
  };
  return s;
};

/* nhãn chữ dạng sprite */
const texCache = {};
Lab.textSprite = function (text, { color = '#fff', bg = null, size = 0.5, bold = 700, stroke = 'rgba(8,14,40,.85)' } = {}) {
  const key = [text, color, bg, stroke].join('|');
  let e = texCache[key];
  if (!e) {
    const c = document.createElement('canvas'), x = c.getContext('2d'), fs = 64;
    x.font = `${bold} ${fs}px "Be Vietnam Pro","Segoe UI",sans-serif`;
    const w = Math.ceil(x.measureText(text).width) + 36; c.width = w; c.height = 96;
    x.font = `${bold} ${fs}px "Be Vietnam Pro","Segoe UI",sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle';
    if (bg) { x.fillStyle = bg; x.beginPath(); x.roundRect(2, 6, w - 4, 84, 42); x.fill(); }
    else if (stroke) { x.lineWidth = 10; x.lineJoin = 'round'; x.strokeStyle = stroke; x.strokeText(text, w / 2, 50); }
    x.fillStyle = color; x.fillText(text, w / 2, 50);
    const tex = new T.CanvasTexture(c); tex.colorSpace = T.SRGBColorSpace;
    e = texCache[key] = { tex, ar: w / 96 };
  }
  const sp = new T.Sprite(new T.SpriteMaterial({ map: e.tex, transparent: true, depthWrite: false }));
  sp.scale.set(size * e.ar, size, 1); sp.renderOrder = 8;
  return sp;
};
/* ion: hình cầu phẳng có nhãn */
Lab.ionSprite = function (label, color, size = 0.42) {
  const key = 'ion|' + label + color;
  let tex = texCache[key];
  if (!tex) {
    // chữ to, điện tích và chỉ số vẽ riêng (không dùng kí tự ⁺ ⁻ ₂ bé xíu của phông chữ)
    const S = 256, c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d');
    const g = x.createRadialGradient(S * 0.4, S * 0.34, S * 0.05, S / 2, S / 2, S * 0.48); g.addColorStop(0, 'rgba(255,255,255,.38)'); g.addColorStop(0.45, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(0,0,0,.28)');
    x.fillStyle = color; x.beginPath(); x.arc(S / 2, S / 2, S * 0.47, 0, 7); x.fill(); x.fillStyle = g; x.fill();
    x.lineWidth = 7; x.strokeStyle = 'rgba(255,255,255,.95)'; x.stroke();
    const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻', SUB = '₀₁₂₃₄₅₆₇₈₉', toks = [];
    for (const ch of label) { let k = SUP.indexOf(ch), m = 0, t = ch; if (k >= 0) { m = 1; t = '0123456789+−'[k]; } else if ((k = SUB.indexOf(ch)) >= 0) { m = -1; t = String(k); } if (toks.length && toks[toks.length - 1].m === m) toks[toks.length - 1].t += t; else toks.push({ t, m }); }
    const F = '"Be Vietnam Pro","Segoe UI",Arial,sans-serif', font = (fs, m) => `800 ${Math.round(fs * (m ? 0.62 : 1))}px ${F}`;
    let fs = 128, tw; for (let it = 0; it < 2; it++) { tw = 0; for (const k of toks) { x.font = font(fs, k.m); k.w = x.measureText(k.t).width; tw += k.w; } if (it === 0 && tw > S * 0.74) fs *= S * 0.74 / tw; }
    x.textAlign = 'left'; x.textBaseline = 'middle'; x.lineJoin = 'round'; let px = (S - tw) / 2;
    for (const k of toks) { x.font = font(fs, k.m); const y = S / 2 + fs * (k.m > 0 ? -0.3 : k.m < 0 ? 0.3 : 0.04); x.lineWidth = fs * 0.13; x.strokeStyle = 'rgba(0,0,0,.55)'; x.strokeText(k.t, px, y); x.fillStyle = '#fff'; x.fillText(k.t, px, y); px += k.w; }
    tex = texCache[key] = new T.CanvasTexture(c); tex.colorSpace = T.SRGBColorSpace; tex.anisotropy = 4;
  }
  const sp = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, depthWrite: false }));
  size *= 1.2; sp.scale.set(size, size, 1); sp.renderOrder = 4;
  return sp;
};

/* ---------- bộ điều khiển theo bước ---------- */
Lab.stepper = function (ctx, steps) {
  const st = { i: 0, t: 0, playing: false, wait: 0 };
  const hud = ctx.hud; hud.classList.add('on'); hud.innerHTML = '';
  const chips = h('div', { class: 'chips' });
  steps.forEach((s, k) => chips.append(h('button', { html: (k + 1) + '. ' + s.short, onclick: () => go(k, true) })));
  const tt = h('b'), dd = h('p'), bar = h('i');
  const play = h('button', { class: 'play', onclick: () => { if (st.i === steps.length - 1 && st.t >= 1) go(0, true); else { st.playing = !st.playing; if (st.t >= 1) next(); } paint(); } });
  hud.append(chips, h('div', { class: 'stepinfo' }, tt, dd), h('div', { class: 'sctrl' },
    h('button', { html: '⏮', title: 'Làm lại từ đầu', onclick: () => { go(0, false); } }),
    h('button', { html: '◀', title: 'Bước trước', onclick: () => go(Math.max(0, st.t > 0.05 && !st.playing ? st.i : st.i - 1), false) }),
    play,
    h('button', { html: '▶', title: 'Bước sau', onclick: () => { if (st.t < 1) { st.t = 1; st.playing = false; paint(); } else next(false); } }),
    h('div', { class: 'sbar' }, bar)));
  function paint() {
    [...chips.children].forEach((c, k) => c.className = k === st.i ? 'on' : k < st.i ? 'done' : '');
    tt.textContent = `Bước ${st.i + 1}/${steps.length}: ${steps[st.i].title}`; dd.innerHTML = steps[st.i].desc;
    play.innerHTML = st.playing ? '⏸ Tạm dừng' : (st.i === steps.length - 1 && st.t >= 1 ? '↺ Xem lại' : '▶ Chạy');
  }
  function go(k, playing) { st.i = k; st.t = 0; st.wait = 0; st.playing = !!playing; paint(); }
  function next(playing = true) { if (st.i < steps.length - 1) go(st.i + 1, playing); else { st.playing = false; paint(); } }
  st.P = k => k < st.i ? 1 : k > st.i ? 0 : st.t;
  st.tick = dt => {
    if (st.playing) {
      if (st.t < 1) { st.t = Math.min(1, st.t + dt / (steps[st.i].dur || 6)); if (st.t >= 1) st.wait = 0.9; }
      else { st.wait -= dt; if (st.wait <= 0) next(true); }
    }
    bar.style.width = ((st.i + st.t) / steps.length * 100) + '%';
  };
  st.go = go; Lab.st = st;
  paint();
  return st;
};

/* ---------- khởi động ---------- */
Lab.register = s => Lab.sims.push(s);
Lab.SUBJECTS = [['hoa', '⚗️ Hóa học'], ['ly', '🧲 Vật lí'], ['toan', '📐 Toán'], ['khtn', '🔬 KHTN']];

Lab.start = function () {
  const wrap = document.getElementById('viewport');
  const renderer = new T.WebGLRenderer({ antialias: true, alpha: true, stencil: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap;
  renderer.toneMapping = T.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.localClippingEnabled = true;
  wrap.prepend(renderer.domElement);
  const scene = new T.Scene();
  const pm = new T.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new T.RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.42;
  const camera = new T.PerspectiveCamera(36, 1, 0.1, 500);
  const controls = new T.OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true; controls.dampingFactor = 0.08;
  scene.add(new T.HemisphereLight(0xffffff, 0x2a3c7a, 0.3));
  const sun = new T.DirectionalLight(0xffffff, 1.25); sun.position.set(7, 16, 10); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16, near: 1, far: 50 });
  sun.shadow.bias = -0.0005; sun.shadow.radius = 4; scene.add(sun);
  const fill = new T.DirectionalLight(0xbfd0ff, 0.3); fill.position.set(-8, 6, -6); scene.add(fill);
  const bench = new T.Mesh(new T.CylinderGeometry(17, 17, 0.5, 96), new T.MeshStandardMaterial({ color: 0x2a3f80, roughness: 0.62, metalness: 0.0 }));
  bench.position.y = -0.25; bench.receiveShadow = true; scene.add(bench);
  const root = new T.Group(); scene.add(root);
  Object.assign(Lab, { renderer, scene, camera, controls, root, bench, sun });

  const labelsEl = document.getElementById('labels'), panel = document.getElementById('panel'), hud = document.getElementById('hud');
  let labels = [], home = null, time = 0;
  Lab.fit = () => Math.max(1, 1.2 / (wrap.clientWidth / Math.max(1, wrap.clientHeight)));
  const ctx = Lab.ctx = {
    root, panel, hud, camera, controls, dom: renderer.domElement,
    label(text, anchor, cls) { const el = h('div', { class: 'lb ' + (cls || ''), html: text }); labelsEl.append(el); const L = { el, anchor, on: true, pri: 0, peek: 0 }; labels.push(L);
      const pk = () => { L.peek = performance.now() + 3500; }; el.addEventListener('pointerenter', pk); el.addEventListener('pointerdown', pk); return L; },
    clearLabels() { labels.forEach(l => l.el.remove()); labels = []; },
    view(pos, target, { bench: b = true, min = 4, max = 60 } = {}) {
      // màn hình dọc (điện thoại): lùi máy quay ra để cảnh không bị cắt hai bên
      const k = Lab.fit(); pos = pos.map((p, i) => target[i] + (p - target[i]) * k); max *= k;
      camera.position.set(...pos); controls.target.set(...target); controls.minDistance = min; controls.maxDistance = max;
      controls.maxPolarAngle = b ? Math.PI * 0.495 : Math.PI; bench.visible = b; controls.update();
      home = { pos, target };
    },
  };
  function disposeTree(o) {
    o.traverse(m => {
      if (m.geometry) m.geometry.dispose();
      if (m.material) (Array.isArray(m.material) ? m.material : [m.material]).forEach(x => x.dispose());
    });
  }
  Lab.clearGroup = g => { while (g.children.length) { const c = g.children[0]; g.remove(c); disposeTree(c); } };
  Lab.load = function (id) {
    const sim = Lab.sims.find(s => s.id === id) || Lab.sims[0];
    if (Lab.cur && Lab.cur.api && Lab.cur.api.dispose) Lab.cur.api.dispose();
    Lab.clearGroup(root); ctx.clearLabels(); panel.innerHTML = ''; hud.innerHTML = ''; hud.classList.remove('on');
    controls.enabled = true; panel.scrollTop = 0;
    document.querySelector('#vtitle b').textContent = sim.title; document.querySelector('#vtitle span').textContent = sim.group;
    Lab.cur = { sim, api: sim.build(ctx) || {} }; if (Lab.resize) Lab.resize();
    if (location.hash.slice(1) !== sim.id) history.replaceState(null, '', '#' + sim.id);
    paintNav(true);
  };
  /* điều hướng */
  let subject = 'hoa', grade = '', lesson = '';
  const tabs = document.getElementById('tabs'), nav = document.getElementById('nav'), mainEl = document.querySelector('main');
  /* nhóm của mô phỏng có dạng "Môn Lớp · Bài" → tách ra lớp và bài */
  const meta = s => { const p = s.group.split(' · '); return { grade: (p[0].match(/\d+/) || [''])[0], lesson: p[1] || p[0] }; };
  const LESSONS = ['Nguyên tử', 'Sơ lược về bảng tuần hoàn', 'Phân tử – Đơn chất – Hợp chất', 'Giới thiệu về liên kết hóa học', 'Hóa trị và công thức hóa học', 'Tốc độ chuyển động', 'Đồ thị quãng đường – thời gian', 'Sóng âm', 'Độ to và độ cao của âm', 'Phản xạ âm', 'Ánh sáng, tia sáng, vùng tối', 'Sự phản xạ ánh sáng', 'Ảnh của vật qua gương phẳng', 'Nam châm', 'Từ trường', 'Từ trường Trái Đất', 'Nam châm điện', 'Quang hợp ở thực vật', 'Hô hấp tế bào', 'Trao đổi khí ở sinh vật', 'Trao đổi nước và chất dinh dưỡng ở thực vật', 'Trao đổi nước và chất dinh dưỡng ở động vật', 'Cảm ứng ở sinh vật', 'Sinh trưởng và phát triển ở sinh vật', 'Sinh sản vô tính ở sinh vật', 'Sinh sản hữu tính ở sinh vật', 'Sử dụng hóa chất và thiết bị an toàn', 'Phản ứng hóa học', 'Định luật bảo toàn khối lượng', 'Phương trình hóa học', 'Mol và tỉ khối chất khí', 'Nồng độ dung dịch', 'Tính theo phương trình hóa học', 'Tốc độ phản ứng và chất xúc tác', 'Acid – Base – pH', 'Acid – Base – Oxide – Muối', 'Phân bón hóa học', 'Khối lượng riêng', 'Áp suất', 'Lực đẩy Archimedes', 'Đòn bẩy và moment lực', 'Hiện tượng nhiễm điện', 'Mạch điện', 'Tác dụng của dòng điện', 'Năng lượng nhiệt và nội năng', 'Sự truyền nhiệt', 'Sự nở vì nhiệt', 'Khái quát về cơ thể người', 'Hệ vận động', 'Dinh dưỡng và tiêu hóa', 'Máu và tuần hoàn', 'Hệ hô hấp', 'Hệ bài tiết', 'Điều hòa môi trường trong', 'Hệ thần kinh và các giác quan', 'Hệ nội tiết', 'Da và điều hòa thân nhiệt', 'Sinh sản ở người', 'Môi trường và nhân tố sinh thái', 'Quần thể sinh vật', 'Quần xã sinh vật', 'Hệ sinh thái', 'Sinh quyển', 'Bảo vệ môi trường', 'Thành phần của nguyên tử', 'Nguyên tố hóa học', 'Cấu trúc lớp vỏ electron', 'Bảng tuần hoàn', 'Liên kết hóa học', 'Liên kết hydrogen và tương tác van der Waals', 'Phản ứng oxi hóa – khử', 'Năng lượng hóa học', 'Tốc độ phản ứng', 'Nhóm halogen', 'Nhận biết', 'Chuyên đề: Liên kết hóa học', 'Chuyên đề: Phản ứng hạt nhân', 'Cân bằng hóa học', 'Sự điện li', 'Chuẩn độ acid – base', 'Nitrogen và sulfur', 'Tách và tinh chế chất', 'Hợp chất hữu cơ', 'Hydrocarbon', 'Dẫn xuất halogen', 'Alcohol – Phenol', 'Hợp chất carbonyl', 'Carboxylic acid', 'Ester – Lipid', 'Xà phòng và chất giặt rửa', 'Carbohydrate', 'Amine', 'Amino acid', 'Peptide – Protein', 'Polymer', 'Pin điện và điện phân', 'Đại cương về kim loại', 'Kim loại nhóm IA và IIA', 'Kim loại chuyển tiếp', 'Phức chất', 'Độ dịch chuyển và vận tốc', 'Thực hành: Đo tốc độ', 'Chuyển động thẳng biến đổi đều', 'Sự rơi tự do', 'Thực hành: Đo gia tốc rơi tự do', 'Chuyển động ném', 'Ba định luật Newton', 'Trọng lực và lực căng', 'Lực ma sát', 'Lực cản và lực nâng', 'Tổng hợp và phân tích lực', 'Moment lực', 'Năng lượng và công', 'Công suất và hiệu suất', 'Cơ năng', 'Động lượng và va chạm', 'Chuyển động tròn đều', 'Biến dạng của vật rắn', 'Khối lượng riêng và áp suất chất lỏng', 'Dao động điều hòa', 'Vận tốc, gia tốc trong dao động điều hòa', 'Năng lượng trong dao động điều hòa', 'Dao động tắt dần, cưỡng bức. Cộng hưởng', 'Mô tả sóng', 'Sóng ngang. Sóng dọc', 'Thực hành: Đo tần số của sóng âm', 'Sóng điện từ', 'Giao thoa sóng', 'Sóng dừng', 'Thực hành: Đo tốc độ truyền âm', 'Lực tương tác giữa hai điện tích', 'Khái niệm điện trường', 'Điện trường đều', 'Thế năng điện. Điện thế', 'Tụ điện', 'Cường độ dòng điện', 'Điện trở. Định luật Ôm', 'Nguồn điện', 'Năng lượng và công suất điện', 'Thực hành: Đo suất điện động và điện trở trong', 'Cấu trúc của chất. Sự chuyển thể', 'Nội năng. Định luật I của nhiệt động lực học', 'Nhiệt độ. Thang nhiệt độ – nhiệt kế', 'Nhiệt dung riêng', 'Nhiệt nóng chảy riêng', 'Nhiệt hoá hơi riêng', 'Mô hình động học phân tử chất khí', 'Định luật Boyle', 'Định luật Charles', 'Phương trình trạng thái của khí lí tưởng', 'Áp suất khí theo mô hình động học phân tử', 'Lực từ. Cảm ứng từ', 'Từ thông. Hiện tượng cảm ứng điện từ', 'Máy phát điện xoay chiều', 'Ứng dụng hiện tượng cảm ứng điện từ', 'Điện từ trường. Mô hình sóng điện từ', 'Cấu trúc hạt nhân', 'Phản ứng hạt nhân và năng lượng liên kết', 'Hiện tượng phóng xạ', 'Công nghiệp hạt nhân', 'Động năng, thế năng, cơ năng', 'Công và công suất', 'Khúc xạ ánh sáng', 'Phản xạ toàn phần', 'Lăng kính, tán sắc, màu sắc', 'Thấu kính', 'Kính lúp', 'Điện trở', 'Định luật Ohm', 'Đoạn mạch nối tiếp, song song', 'Năng lượng điện và công suất điện', 'Cảm ứng điện từ', 'Dòng điện xoay chiều', 'Năng lượng với cuộc sống', 'Tính chất chung của kim loại', 'Dãy hoạt động hóa học', 'Tách kim loại và hợp kim', 'Giới thiệu về hợp chất hữu cơ', 'Alkane', 'Alkene', 'Dầu mỏ và nhiên liệu', 'Ethylic alcohol', 'Acetic acid', 'Lipid và chất béo', 'Glucose và saccharose', 'Tinh bột và cellulose', 'Protein', 'Polymer và vật liệu polymer', 'Đá vôi và công nghiệp silicate', 'Chu trình carbon và sự ấm lên toàn cầu', 'Mendel: lai một cặp tính trạng', 'Mendel: lai hai cặp tính trạng', 'Nucleic acid và gene', 'Tái bản DNA và phiên mã', 'Từ gene đến protein', 'Nhiễm sắc thể', 'Nguyên phân và giảm phân', 'NST giới tính và di truyền liên kết', 'Di truyền học với con người', 'Ứng dụng công nghệ di truyền', 'Tiến hóa'];   // thứ tự bài theo chương trình
  const rank = l => { const i = LESSONS.indexOf(l); return i < 0 ? 99 : i; };
  const L6 = ['An toàn trong phòng thực hành','Sử dụng kính lúp và kính hiển vi','Đo chiều dài','Đo thể tích','Đo khối lượng','Đo thời gian','Đo nhiệt độ','Sự đa dạng của chất','Các thể của chất và sự chuyển thể','Oxygen. Không khí','Một số vật liệu','Một số nhiên liệu','Hỗn hợp các chất','Tách chất khỏi hỗn hợp','Cấu tạo và chức năng các thành phần của tế bào','Sự lớn lên và sinh sản của tế bào','Thực hành: Quan sát và phân biệt một số loại tế bào','Tổ chức cơ thể đa bào','Hệ thống phân loại sinh vật','Khóa lưỡng phân','Vi khuẩn','Virus','Nguyên sinh vật','Nấm','Thực vật','Động vật','Lực là gì?','Biểu diễn lực','Biến dạng của lò xo','Trọng lực, lực hấp dẫn','Lực ma sát','Lực cản của nước','Năng lượng và sự truyền năng lượng','Sự chuyển hóa năng lượng','Năng lượng hao phí','Năng lượng tái tạo','Chuyển động nhìn thấy của Mặt Trời. Thiên thể','Mặt Trăng','Hệ Mặt Trời','Ngân Hà'];
  const LT8 = ['Đa thức nhiều biến','Hàm số và đồ thị','Hàm số bậc nhất','Phương trình bậc nhất một ẩn','Hình chóp đều','Tứ giác','Định lí Thalès','Tam giác đồng dạng','Hình đồng dạng','Biểu đồ thống kê','Xác suất'];
  const LT9 = ['Đường tròn','Góc với đường tròn','Hàm số y = ax²','Phương trình bậc hai một ẩn','Tứ giác nội tiếp','Đa giác đều và phép quay','Hình trụ – Hình nón – Hình cầu','Xác suất','Toán thực tế: hàm số bậc nhất','Toán thực tế: phần trăm và lãi suất','Toán thực tế: hình học'];
  const LT7 = ['Số hữu tỉ – Số thực','Góc và đường thẳng song song','Tam giác bằng nhau','Quan hệ giữa các yếu tố trong tam giác','Các đường đồng quy trong tam giác','Hình hộp chữ nhật và hình lập phương','Hình lăng trụ đứng','Tỉ lệ thuận – Tỉ lệ nghịch','Biểu thức đại số và đa thức một biến','Thu thập và phân loại dữ liệu','Biểu đồ hình quạt tròn','Biểu đồ đoạn thẳng','Xác suất'];
  const LT10 = ['Mệnh đề và tập hợp','Bất phương trình bậc nhất hai ẩn','Hàm số bậc hai và đồ thị','Đại số tổ hợp','Hệ thức lượng trong tam giác','Vectơ','Phương pháp toạ độ trong mặt phẳng','Ba đường conic','Thống kê','Xác suất','Chuyên đề học tập'];
  const LT11 = ['Hàm số lượng giác và phương trình lượng giác','Dãy số – Cấp số cộng – Cấp số nhân','Giới hạn – Hàm số liên tục','Hàm số mũ và hàm số lôgarit','Đạo hàm','Quan hệ song song trong không gian','Quan hệ vuông góc trong không gian','Hình học không gian','Thống kê','Xác suất','Thực hành trải nghiệm','Chuyên đề học tập'];
  const LT12 = ['Ứng dụng đạo hàm để khảo sát hàm số','Nguyên hàm và tích phân','Vectơ trong không gian','Phương pháp toạ độ trong không gian','Thống kê','Xác suất có điều kiện','Thực hành trải nghiệm','Chuyên đề học tập'];
  const LT6 = ['Số tự nhiên','Tính chia hết – Số nguyên tố','Số nguyên','Phân số','Số thập phân – Tỉ số phần trăm','Hình phẳng trong thực tiễn','Tính đối xứng','Điểm – Đường thẳng – Góc','Thống kê','Xác suất thực nghiệm','Thực hành trải nghiệm'];
  const lessonsOf = l => { const o = l.some(s => s.group.startsWith('KHTN 6')) ? L6 : l.some(s => s.group.startsWith('Toán 6')) ? LT6 : l.some(s => s.group.startsWith('Toán 12')) ? LT12 : l.some(s => s.group.startsWith('Toán 11')) ? LT11 : l.some(s => s.group.startsWith('Toán 10')) ? LT10 : l.some(s => s.group.startsWith('Toán 8')) ? LT8 : l.some(s => s.group.startsWith('Toán 9')) ? LT9 : l.some(s => s.group.startsWith('Toán 7')) ? LT7 : null, r = o ? (x => { const i = o.indexOf(x); return i < 0 ? 99 : i; }) : rank; return [...new Set(l.map(s => meta(s).lesson))].sort((p, q) => r(p) - r(q)); };
  const firstOf = l => { const o = lessonsOf(l), f = l.find(s => meta(s).lesson === o[0]); if (f) Lab.load(f.id); };
  function paintNav(sync) {
    if (sync && Lab.cur) { const m = meta(Lab.cur.sim); subject = Lab.cur.sim.subject; grade = m.grade; lesson = m.lesson; }
    tabs.innerHTML = ''; nav.innerHTML = '';
    const bySub = k => Lab.sims.filter(x => x.subject === k), gradesOf = l => [...new Set(l.map(s => meta(s).grade))].sort((p, q) => p - q);
    Lab.SUBJECTS.forEach(s => tabs.append(h('button', { class: s[0] === subject ? 'on' : '', html: s[1], onclick: () => { const l = bySub(s[0]), g = gradesOf(l)[0]; firstOf(l.filter(x => meta(x).grade === g)); } })));
    const all = bySub(subject), list = all.filter(s => meta(s).grade === grade);
    nav.append(h('div', { class: 'navh', html: 'Chọn lớp' }));
    const gp = h('div', { class: 'grades' }); nav.append(gp);
    gradesOf(all).forEach(g => gp.append(h('button', { class: g === grade ? 'on' : '', html: g ? 'Lớp ' + g : 'Chung', onclick: () => firstOf(all.filter(s => meta(s).grade === g)) })));
    nav.append(h('div', { class: 'navh', html: 'Chọn bài' }));
    lessonsOf(list).forEach(l => {
      const sims = list.filter(s => meta(s).lesson === l), open = l === lesson;
      nav.append(h('button', { class: 'lesson' + (open ? ' on' : ''), onclick: () => { lesson = open ? '' : l; paintNav(); } }, h('b', { html: l }), h('i', { html: sims.length + ' mô phỏng' })));
      if (!open) return;
      const box = h('div', { class: 'sims' }); nav.append(box);
      sims.forEach(s => box.append(h('button', { class: 'item' + (Lab.cur && Lab.cur.sim === s ? ' on' : ''), onclick: () => Lab.load(s.id) },
        h('div', { class: 'ic', html: s.icon }), h('div', null, h('b', { html: s.title }), h('span', { html: s.desc || '' })))));
    });
    nav.append(h('div', { class: 'soon', html: '✨ Các bài và mô phỏng tiếp theo đang được S.way xây dựng và sẽ bổ sung dần.' }));
  }
  document.getElementById('btnLabels').onclick = e => { Lab.showLabels = !Lab.showLabels; e.currentTarget.classList.toggle('off', !Lab.showLabels); };
  document.getElementById('btnView').onclick = () => { if (home) { camera.position.set(...home.pos); controls.target.set(...home.target); } };
  document.getElementById('btnFull').onclick = () => { document.fullscreenElement ? document.exitFullscreen() : mainEl.requestFullscreen(); };   // phóng cả khung nhìn lẫn bảng điều khiển
  const btnPanel = document.getElementById('btnPanel'), setPanel = hide => { mainEl.classList.toggle('nopanel', hide); btnPanel.classList.toggle('off', hide); };
  document.getElementById('btnNav').onclick = e => { e.currentTarget.classList.toggle('off', mainEl.classList.toggle('nonav')); };
  btnPanel.onclick = () => setPanel(!mainEl.classList.contains('nopanel'));
  // mô phỏng đã có đủ lựa chọn trong khung dưới (api.hudOnly) thì toàn màn hình tự ẩn bảng bên phải; thoát ra thì hiện lại
  document.addEventListener('fullscreenchange', () => { const b = document.getElementById('btnFull'), on = !!document.fullscreenElement; b.textContent = on ? '🗗 Thu nhỏ' : '⛶ Toàn màn hình'; b.title = on ? 'Thoát toàn màn hình' : 'Toàn màn hình (vẫn giữ bảng điều khiển)'; });
  document.addEventListener('fullscreenchange', () => setPanel(!!document.fullscreenElement && !!(Lab.cur && Lab.cur.api.hudOnly)));
  window.addEventListener('hashchange', () => { const id = location.hash.slice(1); if (id && (!Lab.cur || Lab.cur.sim.id !== id)) Lab.load(id); });

  function resize() {
    const w = wrap.clientWidth, hh = wrap.clientHeight; if (!w || !hh) return;
    renderer.setSize(w, hh, false); camera.aspect = w / hh;
    if (hud.classList.contains('on') && w > 700) camera.setViewOffset(w, hh, 0, Math.min(80, hh * 0.11), w, hh); else camera.clearViewOffset();
    camera.updateProjectionMatrix();
  }
  Lab.resize = resize;
  new ResizeObserver(resize).observe(wrap); resize();
  const clock = new T.Clock(), tmp = V();
  function frame() {
    requestAnimationFrame(frame);
    const dt = Math.min(clock.getDelta(), 0.05); time += dt;
    try { if (Lab.cur && Lab.cur.api.update) Lab.cur.api.update(dt, time); } catch (e) { if (!Lab._err) { Lab._err = e; console.error(e); } }
    controls.update(); renderer.render(scene, camera);
    const w = wrap.clientWidth, hh = wrap.clientHeight;
    /* nhãn: chiếu lên màn hình rồi xếp chống chồng — nhãn bị che thu lại thành chấm, rê chuột/chạm vào chấm để đọc */
    const live = [], now = performance.now();
    for (const l of labels) {
      const a = l.anchor;
      if (a.isObject3D) a.getWorldPosition(tmp); else tmp.copy(a);
      tmp.project(camera);
      const vis = Lab.showLabels && l.on && tmp.z < 1 && Math.abs(tmp.x) < 1.05 && Math.abs(tmp.y) < 1.05;
      if (!vis) { if (l.vis !== false) { l.el.style.display = 'none'; l.vis = false; } l.mode = null; continue; }
      if (l.vis !== true) { l.el.style.display = ''; l.vis = true; }
      l.sx = (tmp.x + 1) / 2 * w; l.sy = (1 - tmp.y) / 2 * hh;
      const txt = l.el.textContent; if (txt !== l.txt || !l.w) { l.txt = txt; l.w = l.el.offsetWidth; l.h = l.el.offsetHeight; }
      l.score = (l.peek > now ? 8 : 0) + (l.pri || 0) * 2 + (l.mode === 'up' || l.mode === 'dn' ? 1 : 0);
      live.push(l);
    }
    live.sort((p, q) => q.score - p.score);
    const used = [], free = (x, y, ww, h2) => { for (const r of used) if (x < r[0] + r[2] + 4 && r[0] < x + ww + 4 && y < r[1] + r[3] + 3 && r[1] < y + h2 + 3) return false; return true; };
    for (const l of live) {
      const x = l.sx - l.w / 2, up = l.sy - 9 - l.h, dn = l.sy + 9;
      let mode = 'mini';
      for (const m of l.mode === 'dn' ? ['dn', 'up'] : ['up', 'dn']) if (free(x, m === 'up' ? up : dn, l.w, l.h)) { mode = m; break; }
      if (mode !== 'mini') used.push([x, mode === 'up' ? up : dn, l.w, l.h]);
      const cl = l.el.classList; l.mode = mode;   // kiểm tra mỗi khung hình vì có mô phỏng tự gán lại className
      if (cl.contains('mini') !== (mode === 'mini')) cl.toggle('mini', mode === 'mini'); if (cl.contains('dn') !== (mode === 'dn')) cl.toggle('dn', mode === 'dn');
      l.el.style.transform = mode === 'dn' ? `translate(-50%,0) translate(${l.sx.toFixed(1)}px,${dn.toFixed(1)}px)` : `translate(-50%,-100%) translate(${l.sx.toFixed(1)}px,${(l.sy - 9).toFixed(1)}px)`;
    }
  }
  Lab.load(location.hash.slice(1) || Lab.sims[0].id);
  frame();
};
})();
