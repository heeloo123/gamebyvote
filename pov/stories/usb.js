// Story 1: "THE USB" (Kaya's script + Chilli's fixes). Tue 15 Dec, story-first test.
// 11:47 pm, last in the office. Kelvin shoves a USB at you ("TAN'S FAKE CLAIMS"); HR texts that he leaked client files.
// Clues both ways: the label backs Kelvin, the ORCHID BANK laptop sticker in his bag backs HR. HIDE or GIVE.
const office = (k, r, glow = 1) => {        // dark open-plan office at night
  const { cx, W, H } = k;
  k.rect(0, 0, W, H, '#151322'); k.rect(0, H * .58, W, H, '#211d33');
  for (let i = 0; i < 3; i++) { k.rect(10 + i * 130, H * .38, 110, 70, '#0d0b16'); k.rect(16 + i * 130, H * .385, 98, 56, i === 1 ? `rgba(120,190,255,${.55 * glow})` : '#1c1930'); }
  k.rrect(W - 120, 30, 100, 44, 8, '#0d0b16', '#3a3550', 2); k.text('11:47 PM', W - 70, 53, 20, '#ff5a5a', 'center', 900);
};
export default {
  duration: 19.2, twistAt: 12.4,
  question: 'HIDE or GIVE? Type it 👇',
  cards: { at: 14.6, freeze: 17.4, options: [['HIDE it', '', '#2f6bb3'], ['GIVE to Tan', '', '#d9443a']] },
  shots: [
    { t0: 1.8, t1: 3.4, draw(k, r, lt) {         // 2. the USB in your palm, label readable
        const { W, H } = k; k.rect(0, 0, W, H, '#2a2236'); k.camera(1 + lt * .08, W / 2, H * .5);
        k.hand(W * .55, H * .66, 1.3, 1, 0); k.usb(W * .52, H * .46, 1.75, "TAN'S FAKE CLAIMS", -.08);
      }, overlay(k) { k.caption('11:47pm. You’re last in the office.', 80, 21); } },
    { t0: 0, t1: 1.8, draw(k, r, lt) {           // 1. cold open (Chilli, 13 Dec): the door BANGS open, Kelvin's panicked face at 0 s
        const { cx, W, H } = k; k.camera(1 + lt * .12, W / 2, H * .5, lt < .3 ? 14 : 0); office(k, r);
        const open = Math.min(1, lt / .2); k.rect(W * .3, H * .2, W * .4, H * .38, '#3a3550'); k.rect(W * .3, H * .2, W * .4 * (1 - open * .85), H * .38, 'rgba(160,190,220,.35)');
        k.kelvin(W / 2, H * .5 + Math.abs(Math.sin(lt * 14)) * -8, 150 + lt * 60, 'panic', r, { limbs: { arms: 'up', legs: true, walk: true } });
      } },
    { t0: 3.4, t1: 5.4, draw(k, r, lt) {         // 3. close-up, panting
        const { W, H } = k; k.camera(1.05, W / 2, H * .5, 2); office(k, r, .5); k.rect(0, H * .82, W, H, '#5a4632');
        k.kelvin(W * .52, H * .55, W * 1.0, 'panic', r, { talk: lt < 1.6 ? Math.abs(Math.sin(lt * 17)) : 0, limbs: { arms: 'down' } });
      }, overlay(k) { k.caption('“Bro. Hide this. Don’t ask.”', k.H * .9, 22); } },
    { t0: 5.4, t1: 7.2, draw(k, r, lt) {         // 4. POV insert: his hand presses it into yours
        const { W, H } = k; k.rect(0, 0, W, H, '#3a2e24'); k.camera(1 + lt * .06, W / 2, H * .55);
        k.hand(W * .45, H * .7, 1.2, 1 - Math.min(1, lt / 1.2) * .7, .1); k.usb(W * .45, H * .52, 1.6, "TAN'S FAKE CLAIMS", .3);
        k.mitt(W * .72 - Math.min(1, lt / .6) * 40, H * .38, 1.1, -2.4);
      } },
    { t0: 7.2, t1: 9.2, draw(k, r, lt) {         // 5. close-up, eyes wet
        const { W, H } = k; k.camera(1.08 + lt * .04, W / 2, H * .45); office(k, r, .4);
        k.kelvin(W * .55, H * .52, W * 1.05, 'cry', r, { talk: lt < 1.6 ? Math.abs(Math.sin(lt * 17)) : 0, limbs: { arms: 'beg' } });
      }, overlay(k) { k.caption('“He’ll delete it. Please, bro.”', k.H * .9, 22); } },
    { t0: 9.2, t1: 10.7, draw(k, r, lt) {        // 6. through the frosted glass: the lift dings, Tan's silhouette walks up
        const { cx, W, H } = k; k.rect(0, 0, W, H, '#9fb6cf'); k.rect(W * .62, H * .16, 90, 150, `rgba(255,230,160,${.6 + .4 * Math.sin(lt * 6)})`);   // bright frosted glass + lift light
        for (let i = 0; i < 8; i++) { cx.fillStyle = 'rgba(255,255,255,.18)'; cx.fillRect(0, i * 90, W, 30); }
        cx.save(); cx.shadowColor = '#bfe3ff'; cx.shadowBlur = 0; cx.strokeStyle = '#d8efff'; cx.lineWidth = 6; k.silhouette(W * .45, H * .48, .6 + lt * .3, '#000'); cx.restore();
        k.kelvin(W * .3, H * .86 + lt * 30, 330, 'panic', r, { limbs: { arms: 'up' } });         // big, ducking in the foreground
      } },
    { t0: 10.7, t1: 12.4, draw(k, r, lt) {         // 7. under the desk: shush, and the bag with the ORCHID BANK laptop
        const { cx, W, H } = k; k.rect(0, 0, W, H, '#0e0b16'); k.camera(1.04, W / 2, H * .5);
        k.kelvin(W * .28, H * .56, 260, 'sob', r, { limbs: { arms: 'down' } });
        k.rrect(W * .55, H * .55, 160, 150, 18, '#4a3b2a', '#1a1424', 4); k.rrect(W * .58, H * .47, 135, 100, 8, '#c3cad1', '#1a1424', 4);
        k.rrect(W * .6, H * .5, 116, 38, 6, '#e85aa8', '#1a1424', 2); k.text('ORCHID BANK', W * .6 + 58, H * .5 + 20, 14, '#fff', 'center', 900);
      }, overlay(k) { k.caption('“Don’t tell him I’m here.”', k.H * .9, 22); } },
    { t0: 12.4, t1: 14.2, draw(k, r, lt) {         // 8. TWIST: your phone, HR's text, the light flips cold
        const { W, H } = k; k.rect(0, 0, W, H, '#151322'); k.camera(1 + Math.min(1, lt / 1.6) * .15, W / 2, H * .45, lt < .4 ? 14 : 0);
        k.hand(W / 2, H * .9, 1.3, .5, 0); k.phone(W / 2, H * .46, 1.6, '👩‍💼 HR · Mei', 'Kelvin leaked client files. IT coming up. Don’t let him leave.');
      } },
    { t0: 14.2, t1: 30, draw(k, r, lt) {         // 9. the glass door: Tan's hand turns the handle; Kelvin peeks up at you
        const { cx, W, H } = k; k.rect(0, 0, W, H, '#1b2133'); k.camera(1 + Math.min(lt, 3) * .03, W / 2, H * .4);
        k.rect(0, 0, W, H * .7, 'rgba(200,215,235,.25)'); k.silhouette(W * .5, H * .45, .9, '#06040a');
        k.rrect(W * .7, H * .33, 70, 20, 10, '#c3cad1', '#1a1424', 3);                          // handle
        k.hand(W * .86, H * .36 + Math.sin(Math.min(lt, 2.4) * 2) * 4, .45, .3, -1.8, '#c99a74');   // Tan's hand on it
        k.kelvin(W * .22, H * .5, 190, 'beg', r, {});
      } },
  ],
};
