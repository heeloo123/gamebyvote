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
  luckydraw: {  // daily post Tue 8 Dec: "The Lucky Draw" (company D&D)
    caller: 'Kelvin 🥺', wall: '#3a1e2e', room: '#1a0f18', stake: "📱 iPhone S$1,599 · your phone's cracked", part: 1,
    bokeh: [[.12, .1, 38, '#ffd36b'], [.8, .12, 32, '#ff6b9e'], [.6, .3, 24, '#ffd36b'], [.15, .4, 28, '#b36bff'], [.9, .42, 20, '#6bd3ff']],
    times: { answer: 0, twist: 4.7, drafts: 7.1, freeze: 10.1, end: 12.5 },
    faces: [['beg', 0], ['cry', 2.7], ['sob', 4.8], ['beg', 11.5]],
    talk: [[.4, 2.4], [2.8, 4.4], [11.6, 12.3]],
    twist: { icon: '📋', from: 'Admin Jess', text: 'FYI Kelvin gave his own draw ticket to the cleaner auntie.' },
    choices: [['GIVE', "Ok bro, it's yours 🎁", '#2f9e6a'], ['KEEP', 'Sorry, my phone damn cracked', '#d9443a']],
  },
  countdown: {  // daily post Wed 9 Dec: "The Countdown" (NYE)
    caller: 'Kelvin 🥺', wall: '#1e2a4a', room: '#0d1424', stake: '🎆 You promised her parents NYE', part: 1,
    bokeh: [[.1, .1, 36, '#ffd36b'], [.85, .08, 30, '#6bd3ff'], [.55, .28, 26, '#ff6b9e'], [.2, .4, 30, '#ffd36b'], [.88, .4, 22, '#7bff9a']],
    times: { answer: 0, twist: 4.7, drafts: 7.1, freeze: 10.1, end: 12.5 },
    faces: [['beg', 0], ['cry', 2.7], ['beg', 4.8], ['sob', 10.1], ['beg', 11.5]],
    talk: [[.4, 2.6], [2.8, 4.4], [11.6, 12.3]],
    twist: { icon: '❤️', from: 'Babe', text: 'Dinner with my parents on the 31st. You PROMISED.' },
    choices: [['COVER', 'Ok, go propose bro 💍', '#2f9e6a'], ['NO', "Sorry, can't break my promise", '#d9443a']],
  },
};
