// Stories for call2.html (v2 scene). options: [number, short label, colour, drafted reply].
// times: recap (Part-2 card end, optional), twist, pick (options grow + 3-2-1), freeze. talk = Kelvin's mouth (match voice lines).
export const STORIES = {
  leave2: {     // Thu 10 Dec: The Leave Swap · Part 2 (nobody answered Part 1, so you kept your leave)
    part: 2, place: 'hospital',
    question: 'Would YOU skip your flight?', stake: '✈️ Honeymoon flight in 3 hrs',
    options: [['1', 'VISIT', '#2f9e6a', 'Ok, dropping by the ward'], ['2', 'FLY', '#d9443a', 'Sorry bro, boarding soon']],
    times: { twist: 3.8, pick: 5.5, freeze: 7.1 },
    faces: [['sob', 0], ['beg', 1.9], ['sob', 3.9], ['beg', 7.6]],
    talk: [[.3, 1.9], [2.0, 3.6], [7.7, 8.3]],
    twist: { icon: '❤️', from: 'Babe', text: "Taxi's downstairs. Don't you dare." },
  },
  appraisal: {  // Fri 11 Dec: The Appraisal · Part 1
    part: 1, place: 'pantry',
    question: 'Would YOU give him the credit?', stake: "💰 A grade = 2 months' bonus",
    options: [['1', 'COVER', '#2f9e6a', 'Ya, Kelvin did most'], ['2', 'TRUTH', '#d9443a', 'Honestly, I did most']],
    times: { twist: 4.4, pick: 6.1, freeze: 7.8 },
    faces: [['beg', 0], ['cry', 2.2], ['panic', 4.5], ['sob', 6.1], ['beg', 8.4]],
    talk: [[.3, 2.1], [2.3, 4.2], [8.5, 9.1]],
    twist: { icon: '👔', from: 'Boss Tan', text: 'Only ONE A grade this year. You or Kelvin?' },
  },
  crash: {      // Sat 12 Dec: Crash Till New Year (twist first)
    part: 1, place: 'hdb', question: 'Let Kelvin stay till New Year?', stake: '🛏️ Your room · 3 weeks',
    options: [['1', 'STAY', '#2f9e6a', 'Come lah, bring your pillow'], ['2', 'NO', '#d9443a', 'Sorry bro, house damn full']],
    times: { twist: 0, pick: 5.6, freeze: 7.3 },
    faces: [['panic', 0], ['beg', 1.0], ['cry', 2.9], ['sob', 5.6], ['beg', 7.4]],
    talk: [[1.0, 2.7], [2.9, 4.7], [7.5, 8.7]],
    twist: { icon: '👩', from: 'Mum', text: 'He stays, YOU sleep on the sofa.' },
  },
  chope: {      // Sun 13 Dec: The Chope (twist first)
    part: 1, place: 'hawker', question: "Keep Kelvin's table or move?", stake: "🧻 You're holding Kelvin's date table",
    options: [['1', 'STAY', '#2f9e6a', "Sorry boss, it's taken"], ['2', 'MOVE', '#d9443a', 'Ok boss, moving now']],
    times: { twist: 0, pick: 5.6, freeze: 7.3 },
    faces: [['panic', 0], ['beg', 1.0], ['cry', 2.9], ['sob', 5.6], ['beg', 7.4]],
    talk: [[1.0, 2.7], [2.9, 4.7], [7.5, 8.7]],
    twist: { icon: '👔', from: 'Boss Tan', text: "That table's for me and the director. Now." },
  },
  cny: {        // Mon 14 Dec: The CNY Leave Form (twist first)
    part: 1, place: 'pantry', question: 'Give Kelvin your CNY eve leave?', stake: '🧧 Only 1 person gets CNY eve off',
    options: [['1', 'GIVE', '#2f9e6a', 'Ok bro, you go home'], ['2', 'KEEP', '#d9443a', 'Sorry, my Ah Ma also waiting']],
    times: { twist: 0, pick: 5.6, freeze: 7.3 },
    faces: [['panic', 0], ['beg', 1.0], ['cry', 2.9], ['sob', 5.6], ['beg', 7.4]],
    talk: [[1.0, 2.7], [2.9, 4.7], [7.5, 8.7]],
    twist: { icon: '👵', from: 'Mum', text: 'Ah Ma asking, you coming back? 🥺' },
  },
};
