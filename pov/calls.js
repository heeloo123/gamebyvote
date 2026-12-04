// Stories for call.html. times: answer (call picked up), twist (text arrives), drafts (two replies + 3-2-1), freeze (vote).
// faces: [expression, from second]; talk: [start, end] seconds when Kelvin's mouth moves (match the voice lines).
// bokeh: blurred lights behind him [x, y (0..1), radius, colour]. Both choices must cost the viewer something.
export const STORIES = {
  leave: {      // round 1, clip A: "The Leave Swap"
    caller: 'Kelvin 🥺', wall: '#24324a', room: '#141a26',
    bokeh: [[.12, .12, 40, '#ffd36b'], [.85, .1, 34, '#ff6b6b'], [.7, .3, 26, '#6bd3ff'], [.2, .38, 30, '#7bff9a'], [.9, .45, 22, '#ffd36b']],
    times: { answer: .8, twist: 5.3, drafts: 7.7, freeze: 10.7 },
    faces: [['beg', 0], ['cry', 3.3], ['panic', 5.4], ['beg', 7.7]],
    talk: [[1.0, 3.0], [3.4, 4.9]],
    twist: { icon: '🫶', from: "Kelvin's sister", text: "His mum's in hospital. He told nobody." },
    choices: [['SWAP', 'Ok bro, take my leave', '#2f9e6a'], ['KEEP', 'Sorry, flight booked ✈️', '#d9443a']],
  },
  bonus: {      // round 1, clip B: "Bonus Loan"
    caller: 'Kelvin 🥺', wall: '#3a2a4e', room: '#1a1424',
    bokeh: [[.15, .1, 36, '#ff9ee0'], [.8, .14, 30, '#ffd36b'], [.6, .34, 24, '#9e8bff'], [.1, .42, 28, '#6bd3ff']],
    times: { answer: .8, twist: 5.3, drafts: 7.7, freeze: 10.7 },
    faces: [['beg', 0], ['smug', 3.3], ['panic', 5.4], ['cry', 7.7]],
    talk: [[1.0, 3.0], [3.4, 4.9]],
    twist: { icon: '👔', from: 'Boss Tan', text: 'His bonus is frozen. He took the blame for YOUR mistake.' },
    choices: [['LEND', 'Ok, transferring now', '#2f9e6a'], ['NO', 'Sorry bro, cannot', '#d9443a']],
  },
};
