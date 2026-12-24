import type { QuizQuestion } from '../types/quiz';

export const QUIZ_TIME_SECONDS = 25;

// Real verified photos stored locally in src/assets/images/real/
// (copied automatically to dist/src/assets/ by vite.config.ts)
export const IMG_EDEN_NIGHT = '/src/assets/images/real/eden_gardens_night.jpg';
const IMG_MAKHAYA_NTINI = '/src/assets/images/real/makhaya_ntini.jpg';
const IMG_ANIL_KUMBLE = '/src/assets/images/real/anil_kumble.jpg';
const IMG_YUSUF_PATHAN = '/src/assets/images/real/yusuf_pathan.jpg';
const IMG_MAHELA_JAYAWARDENE = '/src/assets/images/real/mahela_jayawardene.jpg';
const IMG_AMIT_MISHRA = '/src/assets/images/real/amit_mishra.jpg';
const IMG_DUBAI_STADIUM = '/src/assets/images/real/dubai_stadium.jpg';
const IMG_YUZVENDRA_CHAHAL = '/src/assets/images/real/yuzvendra_chahal.jpg';

const OPTION_KEYS: Array<'A' | 'B' | 'C' | 'D'> = ['A', 'B', 'C', 'D'];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // 1 — Image-based (player portrait: Makhaya Ntini)
  {
    id: 1,
    inputType: 'mcq',
    formatCategory: 'image',
    era: '2008-2013',
    season: 2008,
    matchContext: 'CSK vs KKR · Eden Gardens · May 18, 2008',
    image: IMG_MAKHAYA_NTINI,
    imageAlt: 'Makhaya Ntini in South Africa cricket attire',
    imageCaption: 'Makhaya Ntini — 4/21 vs KKR, IPL 2008',
    imageKind: 'portrait',
    difficulty: 'EXPERT',
    points: 150,
    prompt:
      'Pictured here is the first overseas bowler to take an IPL hat-trick, achieved across two spells for CSK against KKR on May 18, 2008. Who was the first victim of that split hat-trick?',
    reviewTitle: 'Ntini Split Hat-Trick First Victim (2008)',
    options: [
      { key: 'A', label: 'Sourav Ganguly' },
      { key: 'B', label: 'David Hussey' },
      { key: 'C', label: 'Mohammad Hafeez' },
      { key: 'D', label: 'Salman Butt' },
    ],
    correctOption: 'A',
    correctDisplay: 'Sourav Ganguly',
    explanation:
      'Ntini bowled Sourav Ganguly on the final ball of the 5th over, then returned in the 17th over to dismiss Debabrata Das and David Hussey off consecutive balls.',
  },

  // 2 — Image-based (player portrait: Anil Kumble)
  {
    id: 2,
    inputType: 'mcq',
    formatCategory: 'image',
    era: '2008-2013',
    season: 2009,
    matchContext: 'RCB vs RR · Cape Town · April 18, 2009',
    image: IMG_ANIL_KUMBLE,
    imageAlt: 'Anil Kumble speaking from his study with cricket trophies behind him',
    imageCaption: 'Anil Kumble — 5/5 in 3.1 overs, IPL 2009',
    imageKind: 'portrait',
    difficulty: 'EXPERT',
    points: 150,
    prompt:
      'During Anil Kumble’s famous 5/5 in Cape Town (2009), defending champions RR were bowled out for 58. Three batters tied as RR’s top scorer with 11 each: Ravindra Jadeja, Yusuf Pathan, and which third player?',
    reviewTitle: 'RR Joint Top-Scorer vs Kumble 5/5 (2009)',
    options: [
      { key: 'A', label: 'Tyron Henderson' },
      { key: 'B', label: 'Dimitri Mascarenhas' },
      { key: 'C', label: 'Graeme Smith' },
      { key: 'D', label: 'Swapnil Asnodkar' },
    ],
    correctOption: 'A',
    correctDisplay: 'Tyron Henderson',
    explanation:
      'Chasing RCB’s 133/8, RR collapsed to 58 all out in 15.1 overs; Ravindra Jadeja (11), Yusuf Pathan (11), and South African all-rounder Tyron Henderson (11) shared top score.',
  },

  // 3 — Image-based (player portrait: Yusuf Pathan)
  {
    id: 3,
    inputType: 'mcq',
    formatCategory: 'image',
    era: '2008-2013',
    season: 2010,
    matchContext: 'MI vs RR · Mumbai · March 13, 2010',
    image: IMG_YUSUF_PATHAN,
    imageAlt: 'Yusuf Pathan smiling in casual striped polo shirt',
    imageCaption: 'Yusuf Pathan — 100 off 37 balls, IPL 2010',
    imageKind: 'portrait',
    difficulty: 'EXPERT',
    points: 150,
    prompt:
      'Yusuf Pathan (pictured) bludgeoned a 37-ball century for Rajasthan Royals against Mumbai Indians in 2010, yet RR still fell 4 runs short. At which Mumbai ground was that match played?',
    reviewTitle: 'Venue of Yusuf Pathan 37-Ball Ton (2010)',
    options: [
      { key: 'A', label: 'Brabourne Stadium' },
      { key: 'B', label: 'Wankhede Stadium' },
      { key: 'C', label: 'DY Patil Stadium' },
      { key: 'D', label: 'MCA Stadium, Pune' },
    ],
    correctOption: 'A',
    correctDisplay: 'Brabourne Stadium',
    explanation:
      'With Wankhede undergoing renovations for the 2011 World Cup, Mumbai Indians played their 2010 home games at Brabourne Stadium, where Pathan hit 100 off 37 in a 212 vs 208 thriller.',
  },

  // 4 — Image-based (player portrait: Mahela Jayawardene)
  {
    id: 4,
    inputType: 'mcq',
    formatCategory: 'image',
    era: '2008-2013',
    season: 2010,
    matchContext: 'KKR vs KXIP · Eden Gardens · April 4, 2010',
    image: IMG_MAHELA_JAYAWARDENE,
    imageAlt: 'Mahela Jayawardene in Sri Lanka blue and yellow jersey on the field',
    imageCaption: 'Mahela Jayawardene — 110* off 59 balls, IPL 2010',
    imageKind: 'portrait',
    difficulty: 'EXPERT',
    points: 150,
    prompt:
      'Replacing an injured Shaun Marsh in the warm-up, Mahela Jayawardene (pictured) opened and hit 110* off 59 balls for KXIP as they chased 201 against KKR in 2010. Who had smashed 88 off 42 for KKR earlier in that match?',
    reviewTitle: 'KKR 88-Run Knock in Jayawardene 110* Match (2010)',
    options: [
      { key: 'A', label: 'Chris Gayle' },
      { key: 'B', label: 'Sourav Ganguly' },
      { key: 'C', label: 'David Hussey' },
      { key: 'D', label: 'Angelo Mathews' },
    ],
    correctOption: 'A',
    correctDisplay: 'Chris Gayle',
    explanation:
      'Chris Gayle bludgeoned 88 off 42 balls to lift KKR to 200/3 at Eden Gardens, only for Jayawardene’s unbeaten 110* to carry KXIP home by 8 wickets with 10 balls left.',
  },

  // 5 — Image-based (player portrait: Amit Mishra)
  {
    id: 5,
    inputType: 'mcq',
    formatCategory: 'image',
    era: '2008-2013',
    season: 2013,
    matchContext: 'PWI vs SRH · Pune · April 17, 2013',
    image: IMG_AMIT_MISHRA,
    imageAlt: 'Amit Mishra in India Test sweater and cap',
    imageCaption: 'Amit Mishra — Three IPL Hat-Tricks',
    imageKind: 'portrait',
    difficulty: 'EXPERT',
    points: 150,
    prompt:
      'Amit Mishra (pictured) is the only bowler with three IPL hat-tricks (2008, 2011, 2013). Against which opponent did he complete his third hat-trick while playing for Sunrisers Hyderabad?',
    reviewTitle: 'Amit Mishra Third Hat-Trick Opponent (2013)',
    options: [
      { key: 'A', label: 'Pune Warriors India' },
      { key: 'B', label: 'Kings XI Punjab' },
      { key: 'C', label: 'Deccan Chargers' },
      { key: 'D', label: 'Royal Challengers Bangalore' },
    ],
    correctOption: 'A',
    correctDisplay: 'Pune Warriors India',
    explanation:
      'Mishra dismissed Bhuvneshwar Kumar, Rahul Sharma, and Ashok Dinda in the 19th over against Pune Warriors India, defending just 119/8 for an 11-run SRH win.',
  },

  // 6 — Image-based (match-specific venue: Dubai International Stadium)
  {
    id: 6,
    inputType: 'mcq',
    formatCategory: 'image',
    era: '2020-2026',
    season: 2020,
    matchContext: 'MI vs KXIP · October 18, 2020',
    image: IMG_DUBAI_STADIUM,
    imageAlt: 'Dubai International Cricket Stadium under floodlights at night',
    imageCaption: 'Dubai International Stadium — Double Super Over',
    imageKind: 'venue',
    difficulty: 'EXPERT',
    points: 150,
    prompt:
      'On October 18, 2020, this venue hosted the IPL’s first-ever Double Super Over after MI and KXIP tied at 176/6. Which pair of KXIP batters chased down 12 in the second Super Over off Trent Boult?',
    reviewTitle: '2020 Double Super Over Batters (Dubai)',
    options: [
      { key: 'A', label: 'Chris Gayle & Mayank Agarwal' },
      { key: 'B', label: 'KL Rahul & Nicholas Pooran' },
      { key: 'C', label: 'KL Rahul & Glenn Maxwell' },
      { key: 'D', label: 'Mayank Agarwal & Deepak Hooda' },
    ],
    correctOption: 'A',
    correctDisplay: 'Chris Gayle & Mayank Agarwal',
    explanation:
      'With KL Rahul and Nicholas Pooran ineligible after batting in the first Super Over, Gayle smashed the opening ball for six before Mayank Agarwal struck consecutive boundaries to seal it.',
  },

  // 7 — Image-based (player portrait: Yuzvendra Chahal)
  {
    id: 7,
    inputType: 'mcq',
    formatCategory: 'image',
    era: '2020-2026',
    season: 2022,
    matchContext: 'RR vs KKR · Brabourne · April 18, 2022',
    image: IMG_YUZVENDRA_CHAHAL,
    imageAlt: 'Yuzvendra Chahal smiling in blue and orange India T20 jersey',
    imageCaption: 'Yuzvendra Chahal — 5/40 & Hat-Trick, IPL 2022',
    imageKind: 'portrait',
    difficulty: 'EXPERT',
    points: 150,
    prompt:
      'In his famous four-wicket 17th over against KKR at Brabourne Stadium (2022), Yuzvendra Chahal (pictured) claimed a hat-trick removing Shreyas Iyer, Shivam Mavi, and Pat Cummins. Who was his fourth victim, stumped off the first ball of that over?',
    reviewTitle: 'Chahal 4-Wicket Over First Victim (2022)',
    options: [
      { key: 'A', label: 'Venkatesh Iyer' },
      { key: 'B', label: 'Nitish Rana' },
      { key: 'C', label: 'Andre Russell' },
      { key: 'D', label: 'Sam Billings' },
    ],
    correctOption: 'A',
    correctDisplay: 'Venkatesh Iyer',
    explanation:
      'Chahal had Venkatesh Iyer stumped off ball one, then wrapped up the hat-trick on balls four, five, and six (Shreyas Iyer, Shivam Mavi, Pat Cummins) to flip the chase in RR’s 7-run win.',
  },

  // 8 — Text-only MCQ (2008)
  {
    id: 8,
    inputType: 'mcq',
    formatCategory: 'mcq',
    era: '2008-2013',
    season: 2008,
    matchContext: 'Rajasthan Royals · Inaugural Campaign',
    difficulty: 'EXPERT',
    points: 150,
    prompt:
      'Which uncapped Goa opener partnered Graeme Smith at the top of the order for Rajasthan Royals in 2008, scoring 311 runs during their inaugural title run?',
    reviewTitle: 'Swapnil Asnodkar Debut Season (2008)',
    options: [
      { key: 'A', label: 'Swapnil Asnodkar' },
      { key: 'B', label: 'Niraj Patel' },
      { key: 'C', label: 'Mahesh Rawat' },
      { key: 'D', label: 'Siddharth Trivedi' },
    ],
    correctOption: 'A',
    correctDisplay: 'Swapnil Asnodkar',
    explanation:
      'Hand-picked by Shane Warne, Swapnil Asnodkar scored 311 runs in 9 innings at a strike rate above 133, giving RR explosive starts alongside Graeme Smith.',
  },

  // 9 — Text-only MCQ (2009)
  {
    id: 9,
    inputType: 'mcq',
    formatCategory: 'mcq',
    era: '2008-2013',
    season: 2009,
    matchContext: 'KKR vs RR · Cape Town · April 23, 2009',
    difficulty: 'EXPERT',
    points: 150,
    prompt:
      'In the first-ever Super Over in IPL history (KKR vs RR, Cape Town 2009), which teenage left-arm fast bowler successfully defended 15 runs for Rajasthan Royals?',
    reviewTitle: 'First IPL Super Over Bowler (2009)',
    options: [
      { key: 'A', label: 'Kamran Khan' },
      { key: 'B', label: 'Amit Singh' },
      { key: 'C', label: 'Munaf Patel' },
      { key: 'D', label: 'Siddharth Trivedi' },
    ],
    correctOption: 'A',
    correctDisplay: 'Kamran Khan',
    explanation:
      'Eighteen-year-old Kamran Khan had already bowled KKR’s tense final over before dismissing Chris Gayle in the Super Over as RR defended 15 (after Yusuf Pathan hit 18 off 4 vs Ajantha Mendis).',
  },

  // 10 — Text-only FIB (2010)
  {
    id: 10,
    inputType: 'fib',
    formatCategory: 'fib',
    era: '2008-2013',
    season: 2010,
    matchContext: 'Deccan Chargers · IPL 2010 Purple Cap',
    difficulty: 'EXPERT',
    points: 150,
    prompt:
      'Who became the first Indian spinner to win the IPL Purple Cap, taking 21 wickets for Deccan Chargers in the 2010 season?',
    reviewTitle: 'First Indian Spinner Purple Cap (2010)',
    acceptedAnswers: ['pragyan ojha', 'ojha'],
    correctDisplay: 'Pragyan Ojha',
    fibLabel: 'Bowler Name',
    explanation:
      'Left-arm orthodox spinner Pragyan Ojha claimed 21 wickets in 16 matches for Deccan Chargers in 2010, becoming the first spinner—and first Indian—to win the Purple Cap.',
  },

  // 11 — Text-only FIB (2011)
  {
    id: 11,
    inputType: 'fib',
    formatCategory: 'fib',
    era: '2008-2013',
    season: 2011,
    matchContext: 'KXIP vs CSK · Mohali · April 13, 2011',
    difficulty: 'EXPERT',
    points: 150,
    prompt:
      'Which uncapped Kings XI Punjab opener stunned defending champions CSK with an unbeaten 120* off 63 balls chasing 189 at Mohali on April 13, 2011?',
    reviewTitle: 'Paul Valthaty 120* vs CSK (2011)',
    acceptedAnswers: ['paul valthaty', 'valthaty'],
    correctDisplay: 'Paul Valthaty',
    fibLabel: 'Batter Name',
    explanation:
      'Paul Valthaty hammered 19 fours and 2 sixes in his 120* off 63 deliveries, powering KXIP to a 6-wicket victory over CSK with five balls to spare.',
  },

  // 12 — Text-only MCQ (2014)
  {
    id: 12,
    inputType: 'mcq',
    formatCategory: 'mcq',
    era: '2014-2019',
    season: 2014,
    matchContext: 'RR vs KKR · Ahmedabad · May 5, 2014',
    difficulty: 'EXPERT',
    points: 150,
    prompt:
      'Pravin Tambe completed an extraordinary IPL hat-trick in just two legal deliveries for RR against KKR at Ahmedabad in 2014. Who was the first batter dismissed (stumped off a wide)?',
    reviewTitle: 'Pravin Tambe 2-Legal-Ball Hat-Trick (2014)',
    options: [
      { key: 'A', label: 'Manish Pandey' },
      { key: 'B', label: 'Yusuf Pathan' },
      { key: 'C', label: 'Ryan ten Doeschate' },
      { key: 'D', label: 'Gautam Gambhir' },
    ],
    correctOption: 'A',
    correctDisplay: 'Manish Pandey',
    explanation:
      'Manish Pandey was stumped by Sanju Samson off a wide googly; Tambe then dismissed Yusuf Pathan caught-and-bowled and Ryan ten Doeschate lbw on the next two legal balls.',
  },

  // 13 — Text-only MCQ (2016)
  {
    id: 13,
    inputType: 'mcq',
    formatCategory: 'mcq',
    era: '2014-2019',
    season: 2016,
    matchContext: 'RPS vs SRH · Visakhapatnam · May 10, 2016',
    difficulty: 'EXPERT',
    points: 150,
    prompt:
      'Adam Zampa claimed remarkable figures of 6/19 for Rising Pune Supergiants against Sunrisers Hyderabad in 2016, yet still ended up on the losing side. By how many runs did SRH win?',
    reviewTitle: 'SRH Margin Despite Zampa 6/19 (2016)',
    options: [
      { key: 'A', label: '4 runs' },
      { key: 'B', label: '1 run' },
      { key: 'C', label: '7 runs' },
      { key: 'D', label: '11 runs' },
    ],
    correctOption: 'A',
    correctDisplay: '4 runs',
    explanation:
      'After Zampa held SRH to 137/8, Ashish Nehra defended 14 in the final over as RPS finished on 133/8—giving SRH a 4-run victory.',
  },

  // 14 — Text-only FIB (2018)
  {
    id: 14,
    inputType: 'fib',
    formatCategory: 'fib',
    era: '2014-2019',
    season: 2018,
    matchContext: 'IPL Championship Streak · 2016–2018',
    difficulty: 'EXPERT',
    points: 150,
    prompt:
      'Who became the first player to win three consecutive IPL titles with three different franchises: SRH (2016), MI (2017), and CSK (2018)?',
    reviewTitle: 'Three Straight Titles, Three Teams (2016–2018)',
    acceptedAnswers: ['karn sharma', 'karan sharma'],
    correctDisplay: 'Karn Sharma',
    fibLabel: 'Player Name',
    explanation:
      'Leg-spinner Karn Sharma lifted the trophy with Sunrisers Hyderabad in 2016, Mumbai Indians in 2017, and Chennai Super Kings in 2018 (adding a fourth with CSK in 2021).',
  },

  // 15 — Text-only MCQ (2019)
  {
    id: 15,
    inputType: 'mcq',
    formatCategory: 'mcq',
    era: '2014-2019',
    season: 2019,
    matchContext: 'SRH vs MI · Hyderabad · April 6, 2019',
    difficulty: 'EXPERT',
    points: 150,
    prompt:
      'Alzarri Joseph broke Sohail Tanvir’s 11-year-old bowling record by taking 6/12 on IPL debut (MI vs SRH, April 6, 2019). Whom did he dismiss for his sixth and final wicket to seal the record?',
    reviewTitle: 'Alzarri Joseph 6th Wicket in 6/12 Spell (2019)',
    options: [
      { key: 'A', label: 'Siddarth Kaul' },
      { key: 'B', label: 'Bhuvneshwar Kumar' },
      { key: 'C', label: 'Rashid Khan' },
      { key: 'D', label: 'Deepak Hooda' },
    ],
    correctOption: 'A',
    correctDisplay: 'Siddarth Kaul',
    explanation:
      'Joseph removed David Warner, Vijay Shankar, Deepak Hooda, Rashid Khan, and Bhuvneshwar Kumar before having Siddarth Kaul caught behind by Quinton de Kock for a golden duck.',
  },

  // 16 — Text-only MCQ (2019)
  {
    id: 16,
    inputType: 'mcq',
    formatCategory: 'mcq',
    era: '2014-2019',
    season: 2019,
    matchContext: 'RCB vs RR · Bengaluru · April 30, 2019',
    difficulty: 'EXPERT',
    points: 150,
    prompt:
      'In the rain-shortened 5-overs-per-side match between RCB and RR in 2019, Shreyas Gopal took a hat-trick dismissing Virat Kohli, AB de Villiers, and which third batter?',
    reviewTitle: 'Shreyas Gopal 5-Over Hat-Trick Victim (2019)',
    options: [
      { key: 'A', label: 'Marcus Stoinis' },
      { key: 'B', label: 'Shimron Hetmyer' },
      { key: 'C', label: 'Heinrich Klaasen' },
      { key: 'D', label: 'Parthiv Patel' },
    ],
    correctOption: 'A',
    correctDisplay: 'Marcus Stoinis',
    explanation:
      'Gopal removed Kohli (long-on), De Villiers (cover), and Stoinis (caught at mid-off for a golden duck) in the second over before rain washed out RR’s chase.',
  },

  // 17 — Text-only FIB (2023)
  {
    id: 17,
    inputType: 'fib',
    formatCategory: 'fib',
    era: '2020-2026',
    season: 2023,
    matchContext: 'MI vs LSG · Eliminator · Chennai · May 24, 2023',
    difficulty: 'EXPERT',
    points: 150,
    prompt:
      'In the IPL 2023 Eliminator at Chepauk, which Mumbai Indians pacer returned 5/5 in 3.3 overs against Lucknow Super Giants to equal Anil Kumble’s record for best figures by an Indian?',
    reviewTitle: 'Akash Madhwal 5/5 Eliminator Spell (2023)',
    acceptedAnswers: ['akash madhwal', 'madhwal'],
    correctDisplay: 'Akash Madhwal',
    fibLabel: 'Bowler Name',
    explanation:
      'Akash Madhwal’s 5/5 dismantled LSG for 101 as Mumbai Indians cruised to an 81-run win and into Qualifier 2.',
  },

  // 18 — Text-only MCQ (2024)
  {
    id: 18,
    inputType: 'mcq',
    formatCategory: 'mcq',
    era: '2020-2026',
    season: 2024,
    matchContext: 'RCB vs SRH · Bengaluru · April 15, 2024',
    difficulty: 'EXPERT',
    points: 150,
    prompt:
      'When Sunrisers Hyderabad smashed their record total of 287/3 against RCB on April 15, 2024, exactly how many sixes did SRH hit in that single innings?',
    reviewTitle: 'SRH Sixes in 287/3 vs RCB (2024)',
    options: [
      { key: 'A', label: '22 sixes' },
      { key: 'B', label: '19 sixes' },
      { key: 'C', label: '24 sixes' },
      { key: 'D', label: '20 sixes' },
    ],
    correctOption: 'A',
    correctDisplay: '22 sixes',
    explanation:
      'Travis Head hit 8 sixes, Heinrich Klaasen struck 7, and Abdul Samad and Aiden Markram added the rest as SRH cleared the ropes 22 times alongside 19 fours in a 549-run aggregate match.',
  },

  // 19 — Text-only MCQ (2025)
  {
    id: 19,
    inputType: 'mcq',
    formatCategory: 'mcq',
    era: '2020-2026',
    season: 2025,
    matchContext: 'PBKS vs KKR · Mullanpur · April 15, 2025',
    difficulty: 'EXPERT',
    points: 150,
    prompt:
      'When Punjab Kings defended 111 against KKR in 2025 (the lowest total ever defended in IPL history), KKR collapsed for 95. Who top-scored for KKR in that chase with 37?',
    reviewTitle: 'KKR Top-Scorer in 111 Defense (2025)',
    options: [
      { key: 'A', label: 'Angkrish Raghuvanshi' },
      { key: 'B', label: 'Ajinkya Rahane' },
      { key: 'C', label: 'Rinku Singh' },
      { key: 'D', label: 'Venkatesh Iyer' },
    ],
    correctOption: 'A',
    correctDisplay: 'Angkrish Raghuvanshi',
    explanation:
      'Angkrish Raghuvanshi fought alone with 37, while Yuzvendra Chahal (4/28) and Marco Jansen (3/17) tore through KKR’s lineup to seal a historic 16-run PBKS win.',
  },

  // 20 — Text-only MCQ (2026)
  {
    id: 20,
    inputType: 'mcq',
    formatCategory: 'mcq',
    era: '2020-2026',
    season: 2026,
    matchContext: 'IPL 2026 Purple Cap',
    difficulty: 'EXPERT',
    points: 150,
    prompt:
      'In IPL 2026, Gujarat Titans reached the final behind Purple Cap winner Kagiso Rabada. How many wickets did Rabada take across his 17 matches that season?',
    reviewTitle: 'Rabada 2026 Purple Cap Tally',
    options: [
      { key: 'A', label: '29 wickets' },
      { key: 'B', label: '24 wickets' },
      { key: 'C', label: '31 wickets' },
      { key: 'D', label: '26 wickets' },
    ],
    correctOption: 'A',
    correctDisplay: '29 wickets',
    explanation:
      'Kagiso Rabada led the bowling charts in IPL 2026 with 29 wickets in 17 matches for Gujarat Titans, finishing second only to Harshal Patel/Dwayne Bravo’s shared 32-wicket single-season record.',
  },
];

function fisherYatesShuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Produces a randomized 20-question deck on every play:
 * 1) Shuffles question order so seasons are completely mixed (never chronological).
 * 2) Shuffles MCQ option order and updates `correctOption` to match the moved key.
 */
export function buildShuffledQuiz(): QuizQuestion[] {
  const shuffledQuestions = fisherYatesShuffle(QUIZ_QUESTIONS);

  return shuffledQuestions.map((q) => {
    if (q.inputType !== 'mcq' || !q.options || !q.correctOption) {
      return { ...q };
    }

    const correctLabel = q.options.find((opt) => opt.key === q.correctOption)?.label;
    const shuffledLabels = fisherYatesShuffle(q.options.map((opt) => opt.label));

    const newOptions = shuffledLabels.map((label, idx) => ({
      key: OPTION_KEYS[idx],
      label,
    }));

    const newCorrectKey =
      newOptions.find((opt) => opt.label === correctLabel)?.key ?? q.correctOption;

    return {
      ...q,
      options: newOptions,
      correctOption: newCorrectKey,
    };
  });
}
