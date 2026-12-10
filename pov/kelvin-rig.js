// Kelvin, flat-vector big-head rig drawn in canvas code (replaces the 24 px pixel sprite for story clips).
// drawKelvin(cx, x, y, size, face, t) draws him centred at (x, y); `face` is an expression state (see FACES),
// blend two with mixFace(a, b, k). `talk` 0..1 opens the mouth for lip-sync, `t` is seconds (idle motion).
export const FACES = {
  neutral: { brow: 0, browY: 0, eye: 1, pupil: 1, look: 0, mouth: 'flat', curve: 0, open: 0, tears: 0, sweat: 0, blush: .3, squash: 0, wobble: 0 },
  beg:     { brow: .9, browY: -4, eye: 1.15, pupil: 1.35, look: 0, mouth: 'curve', curve: -.35, open: .1, tears: .25, sweat: 0, blush: .7, squash: .05, wobble: .4 },
  cry:     { brow: 1, browY: -2, eye: .55, pupil: 1, look: 0, mouth: 'wail', curve: -1, open: .45, tears: 1, sweat: 0, blush: 1, squash: .08, wobble: 1 },
  panic:   { brow: .6, browY: -10, eye: 1.45, pupil: .55, look: .3, mouth: 'open', curve: -.2, open: 1, tears: 0, sweat: 1, blush: 0, squash: -.06, wobble: .6 },
  sob:     { brow: 1, browY: -4, eye: .7, pupil: 1.2, look: -.2, mouth: 'curve', curve: -.8, open: 0, tears: .9, sweat: 0, blush: .9, squash: .03, wobble: .7 },
  relief:  { brow: -.15, browY: -2, eye: .25, pupil: 1, look: 0, mouth: 'curve', curve: 1, open: .3, tears: .15, sweat: .2, blush: .8, squash: .04, wobble: 0 },
  smug:    { brow: -.5, browY: 2, eye: .6, pupil: 1, look: -.4, mouth: 'curve', curve: .6, open: 0, tears: 0, sweat: 0, blush: .2, squash: 0, wobble: 0 },
};
export function mixFace(a, b, k) {
  const o = {};
  for (const key in a) o[key] = typeof a[key] === 'number' ? a[key] + (b[key] - a[key]) * k : (k < .5 ? a[key] : b[key]);
  return o;
}
const PURPLE = '#8f6bd8', DARK = '#5b3f9e', BELLY = '#c4b0ee', LEAF = '#5fbf6a', LEAF2 = '#3f9a4c', INK = '#1a1424';

// limbs: optional { arms: 'down'|'beg'|'up'|'wave'|'phone'|'point', legs: true } — stubby limbs for the story template
export function drawKelvin(cx, x, y, size, f, t = 0, talk = 0, boil = false, limbs = null) {
  const s = size / 400;
  if (boil) {                                           // hand-drawn 'boil': a tiny jitter that changes 12 times a second
    const n = Math.floor(t * 12), r1 = Math.sin(n * 12.9898) * 43758.5453 % 1, r2 = Math.sin(n * 78.233) * 43758.5453 % 1;
    cx.save(); cx.translate(x, y); cx.rotate(r1 * .014); cx.translate(-x + r2 * 2, -y);
    drawKelvin(cx, x, y, size, f, t, talk, false, limbs); cx.restore(); return;
  }                                 // the rig is designed at 400 px tall
  const breathe = Math.sin(t * 2.2) * .015, sq = f.squash + breathe;
  const shake = f.wobble * Math.sin(t * 38) * 2.2;
  cx.save(); cx.translate(x + shake * s, y); cx.scale(s * (1 + sq), s * (1 - sq));
  cx.lineJoin = 'round'; cx.lineCap = 'round';
  // legs and arms go behind/around the body (drawn first so the body overlaps their roots)
  const LIMB = (x1, y1, x2, y2, x3, y3) => { cx.strokeStyle = INK; cx.lineWidth = 34; cx.beginPath(); cx.moveTo(x1, y1); cx.quadraticCurveTo(x2, y2, x3, y3); cx.stroke();
    cx.strokeStyle = PURPLE; cx.lineWidth = 22; cx.stroke(); cx.fillStyle = PURPLE; cx.strokeStyle = INK; cx.lineWidth = 7; cx.beginPath(); cx.arc(x3, y3, 22, 0, Math.PI * 2); cx.fill(); cx.stroke(); };
  if (limbs && limbs.legs) { const step = Math.sin(t * 9) * (limbs.walk ? 14 : 0); for (const d of [-1, 1]) LIMB(d * 60, 160, d * 66, 210, d * 70 + step * d, 238); }
  const armPose = limbs && limbs.arms, wig = Math.sin(t * 7) * 6;
  const ARMS = { down: [[150, 60, 175, 140, 160, 190]], beg: [[140, 40, 120, 130, 40, 150]], up: [[150, -20, 200, -90, 190, -170]],
    wave: [[150, -10, 210, -60, 205 + wig, -140]], phone: [[140, 40, 150, 110, 90, 120]], point: [[150, 10, 220, 30, 260, 20]] };
  if (armPose) { const a = ARMS[armPose] || ARMS.down;
    for (const d of [-1, 1]) { const [x1, y1, x2, y2, x3, y3] = (armPose === 'point' || armPose === 'wave') && d < 0 ? ARMS.down[0] : a[0];
      LIMB(d * x1, y1, d * x2, y2 + (armPose === 'beg' ? wig : 0), d * x3, y3 + (armPose === 'beg' ? wig : 0)); } }
  // body: a round squash-and-stretch blob
  cx.fillStyle = PURPLE; cx.strokeStyle = INK; cx.lineWidth = 9;
  cx.beginPath(); cx.ellipse(0, 20, 170, 175, 0, 0, Math.PI * 2); cx.fill(); cx.stroke();
  cx.fillStyle = DARK; cx.beginPath(); cx.ellipse(0, 20, 170, 175, 0, .15 * Math.PI, .85 * Math.PI); cx.ellipse(0, 10, 150, 150, 0, .85 * Math.PI, .15 * Math.PI, true); cx.fill();
  cx.fillStyle = BELLY; cx.beginPath(); cx.ellipse(0, 158, 58, 26, 0, 0, Math.PI * 2); cx.fill();
  if (armPose === 'beg' || armPose === 'phone') {   // clasped hands / phone in front of the belly
    cx.fillStyle = PURPLE; cx.strokeStyle = INK; cx.lineWidth = 7;
    for (const d of [-1, 1]) { cx.beginPath(); cx.arc(d * (armPose === 'beg' ? 26 : 70), 150 + (armPose === 'beg' ? wig : 0), 24, 0, Math.PI * 2); cx.fill(); cx.stroke(); }
    if (armPose === 'phone') { cx.fillStyle = '#2b2238'; cx.beginPath(); cx.roundRect(-40, 90, 80, 120, 12); cx.fill(); cx.stroke(); cx.fillStyle = '#9fdcff'; cx.fillRect(-30, 102, 60, 90); }
  }
  // sprout
  cx.save(); cx.translate(0, -150); cx.rotate(Math.sin(t * 3) * .12 + f.wobble * Math.sin(t * 20) * .1);
  cx.strokeStyle = INK; cx.lineWidth = 9; cx.beginPath(); cx.moveTo(0, 0); cx.quadraticCurveTo(-6, -28, 4, -48); cx.stroke();
  for (const d of [-1, 1]) { cx.fillStyle = d < 0 ? LEAF : LEAF2; cx.beginPath(); cx.ellipse(d * 30, -52, 34, 16, d * -.5, 0, Math.PI * 2); cx.fill(); cx.lineWidth = 7; cx.stroke(); }
  cx.restore();
  // blush
  if (f.blush > .02) { cx.fillStyle = `rgba(255,110,150,${.45 * f.blush})`; for (const d of [-1, 1]) { cx.beginPath(); cx.ellipse(d * 105, 40, 34, 20, 0, 0, Math.PI * 2); cx.fill(); } }
  // eyes
  const eyeH = 46 * Math.max(.12, f.eye), blink = ((t + 1.5) % 3.7) < .12 ? .1 : 1;
  for (const d of [-1, 1]) {
    const ex = d * 62, ey = -30;
    cx.fillStyle = '#fff'; cx.strokeStyle = INK; cx.lineWidth = 8;
    if (f.eye < .35 && f.curve > .3) {               // happy closed eyes: ^ ^
      cx.lineWidth = 11; cx.beginPath(); cx.moveTo(ex - 34, ey + 8); cx.quadraticCurveTo(ex, ey - 30, ex + 34, ey + 8); cx.stroke();
    } else { cx.beginPath(); cx.ellipse(ex, ey, 44, eyeH * blink, 0, 0, Math.PI * 2); cx.fill(); cx.stroke(); }
    if (eyeH * blink > 12 && !(f.eye < .35 && f.curve > .3)) {
      const pr = 22 * f.pupil, px = ex + f.look * 16, py = ey + (f.eye < .7 ? 4 : 2);
      cx.save(); cx.beginPath(); cx.ellipse(ex, ey, 40, eyeH * blink - 3, 0, 0, Math.PI * 2); cx.clip();
      cx.fillStyle = INK; cx.beginPath(); cx.arc(px, py, pr, 0, Math.PI * 2); cx.fill();
      cx.fillStyle = '#fff'; cx.beginPath(); cx.arc(px - pr * .35, py - pr * .4, pr * .38, 0, Math.PI * 2); cx.fill();
      cx.beginPath(); cx.arc(px + pr * .3, py + pr * .3, pr * .15, 0, Math.PI * 2); cx.fill();
      if (f.tears > .1) { cx.fillStyle = `rgba(120,200,255,${.55 * f.tears})`; cx.fillRect(ex - 44, ey + eyeH * .35, 88, eyeH); }   // welling up
      cx.restore();
    }
    // brows: `brow` tilts inner ends up (sad/pleading) or down (angry/smug)
    const by = ey - eyeH - 20 + f.browY;
    cx.strokeStyle = INK; cx.lineWidth = 24; cx.beginPath();
    cx.moveTo(ex - d * 38, by - f.brow * 34); cx.lineTo(ex + d * 34, by + f.brow * 10); cx.stroke();   // inner end up = pleading, down = angry/smug
  }
  // tears streaming
  if (f.tears > .3) {
    for (const d of [-1, 1]) for (let i = 0; i < 3; i++) {
      const k = ((t * 1.6 + i / 3 + (d > 0 ? .5 : 0)) % 1), tx = d * (70 + k * 30), ty = -2 + k * 150;
      cx.globalAlpha = f.tears * (1 - k * .5); cx.fillStyle = '#5ec8ff'; cx.strokeStyle = INK; cx.lineWidth = 5;
      cx.beginPath(); cx.moveTo(tx, ty - 26); cx.quadraticCurveTo(tx + 18, ty + 6, tx, ty + 16); cx.quadraticCurveTo(tx - 18, ty + 6, tx, ty - 26); cx.fill(); cx.stroke(); cx.globalAlpha = 1;
    }
  }
  // mouth
  const my = 70, open = Math.min(1, f.open + talk * .7);
  cx.strokeStyle = INK; cx.lineWidth = 9; cx.fillStyle = '#4a1530';
  if (open > .15) {
    const w = f.mouth === 'wail' ? 52 : 46, h = 14 + open * 44, wob = f.wobble * Math.sin(t * 30) * 4;
    cx.beginPath(); cx.ellipse(0, my + 6 - f.curve * 6, w + wob, h, 0, 0, Math.PI * 2); cx.fill(); cx.stroke();
    cx.fillStyle = '#ff7aa0'; cx.beginPath(); cx.ellipse(0, my + 6 - f.curve * 6 + h * .5, w * .55, h * .35, 0, 0, Math.PI); cx.fill();
  } else {
    const c = f.curve * 26, wob = f.wobble * Math.sin(t * 30) * 5;
    cx.beginPath(); cx.moveTo(-44, my - c * .2); cx.quadraticCurveTo(-15, my + c + wob, 0, my + c * .9);
    cx.quadraticCurveTo(15, my + c - wob, 44, my - c * .2); cx.stroke();
  }
  // sweat drops
  if (f.sweat > .1) {
    for (const [sx, sy, ph] of [[150, -90, 0], [-155, -60, .5]]) {
      const k = (t * .9 + ph) % 1; cx.globalAlpha = f.sweat * (1 - k * .5);
      cx.fillStyle = '#9fdcff'; cx.strokeStyle = INK; cx.lineWidth = 5;
      cx.beginPath(); cx.moveTo(sx, sy + k * 40 - 24); cx.quadraticCurveTo(sx + 16, sy + k * 40 + 6, sx, sy + k * 40 + 14); cx.quadraticCurveTo(sx - 16, sy + k * 40 + 6, sx, sy + k * 40 - 24); cx.fill(); cx.stroke();
      cx.globalAlpha = 1;
    }
  }
  cx.restore();
}
