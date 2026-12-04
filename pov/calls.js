// Stories for call.html. times: answer (call picked up), twist (text arrives), drafts (two replies + 3-2-1), freeze (vote).
// faces: [expression, from second]; talk: [start, end] seconds when Kelvin's mouth moves (match the voice lines).
// stake: what saying yes costs you, kept on screen until the vote. bokeh: blurred lights [x, y (0..1), radius, colour].
// Both choices must cost the viewer something.
export const STORIES = {
  leave: {      // round 1, clip A: "The Leave Swap"
    caller: 'Kelvin 🥺', wall: '#24324a', room: '#141a26', stake: '💍 Honeymoon flight · no refund',
    bokeh: [[.12, .12, 40, '#ffd36b'], [.85, .1, 34, '#ff6b6b'], [.7, .3, 26, '#6bd3ff'], [.2, .38, 30, '#7bff9a'], [.9, .45, 22, '#ffd36b']],
    times: { answer: 0, twist: 4.7, drafts: 7.1, freeze: 10.1 },
    faces: [['cry', 0], ['beg', 2.7], ['sob', 4.8], ['beg', 11.5]],
    talk: [[.4, 2.6], [2.8, 4.4], [11.6, 12.3]],
    twist: { icon: '🫶', from: "Kelvin's sister", text: "His mum's in hospital. He told nobody." },
    choices: [['SWAP', 'Ok bro, take my leave', '#2f9e6a'], ['KEEP', "Sorry, it's my honeymoon 💍", '#d9443a']],
  },
  bonus: {      // round 1, clip B: "Bonus Loan"
    caller: 'Kelvin 🥺', wall: '#3a2a4e', room: '#1a1424', stake: '💸 He still owes you S$300',
    bokeh: [[.15, .1, 36, '#ff9ee0'], [.8, .14, 30, '#ffd36b'], [.6, .34, 24, '#9e8bff'], [.1, .42, 28, '#6bd3ff']],
    times: { answer: 0, twist: 4.7, drafts: 7.1, freeze: 10.1 },
    faces: [['beg', 0], ['panic', 4.8], ['sob', 7.1], ['beg', 11.5]],
    talk: [[.4, 2.4], [2.8, 4.6], [11.6, 12.3]],
    twist: { icon: '👔', from: 'Boss Tan', text: 'His bonus is frozen. He took the blame for YOUR mistake.' },
    choices: [['LEND', 'Ok, transferring now', '#2f9e6a'], ['NO', 'Sorry bro, cannot', '#d9443a']],
  },
};
