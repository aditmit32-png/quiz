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
  // ========================
  // 6 EASY QUESTIONS (100 PTS)
  // ========================
  {
    id: 1,
    inputType: 'mcq',
    formatCategory: 'mcq',
    era: '2008-2013',
    season: 2008,
    matchContext: 'IPL 2008 Final · DY Patil Stadium',
    difficulty: 'EASY',
    points: 100,
    prompt: 'Which franchise won the inaugural IPL season in 2008?',
    reviewTitle: 'Inaugural IPL Champions (2008)',
    options: [
      { key: 'A', label: 'Rajasthan Royals' },
      { key: 'B', label: 'Chennai Super Kings' },
      { key: 'C', label: 'Mumbai Indians' },
      { key: 'D', label: 'Kolkata Knight Riders' },
    ],
    correctOption: 'A',
    correctDisplay: 'Rajasthan Royals',
    explanation:
      'Led by Shane Warne, Rajasthan Royals defeated Chennai Super Kings by 3 wickets on the final ball of the 2008 Final.',
  },
  {
    id: 2,
    inputType: 'mcq',
    formatCategory: 'mcq',
    era: '2014-2019',
    season: 2016,
    matchContext: 'IPL 2016 Orange Cap',
    difficulty: 'EASY',
    points: 100,
    prompt:
      'Who holds the record for the most runs in a single IPL season, scoring 973 runs in 2016?',
    reviewTitle: 'Most Runs in One IPL Season (2016)',
    options: [
      { key: 'A', label: 'Virat Kohli' },
      { key: 'B', label: 'David Warner' },
      { key: 'C', label: 'Shubman Gill' },
      { key: 'D', label: 'Jos Buttler' },
    ],
    correctOption: 'A',
    correctDisplay: 'Virat Kohli',
    explanation:
      'Virat Kohli piled up 973 runs—including four centuries—in 16 matches for RCB during IPL 2016.',
  },
  {
    id: 3,
    inputType: 'mcq',
    formatCategory: 'mcq',
    era: '2008-2013',
    season: 2013,
    matchContext: 'RCB vs PWI · Bengaluru · 2013',
    difficulty: 'EASY',
    points: 100,
    prompt:
      'Who smashed the fastest century in IPL history off just 30 balls for RCB against Pune Warriors India in 2013?',
    reviewTitle: 'Fastest IPL Century (30 Balls, 2013)',
    options: [
      { key: 'A', label: 'Chris Gayle' },
      { key: 'B', label: 'AB de Villiers' },
      { key: 'C', label: 'Yusuf Pathan' },
      { key: 'D', label: 'Glenn Maxwell' },
    ],
    correctOption: 'A',
    correctDisplay: 'Chris Gayle',
    explanation:
      'Chris Gayle reached 100 off 30 balls and finished on an unbeaten 175* off 66 deliveries, the highest individual score in IPL history.',
  },
  {
    id: 4,
    inputType: 'mcq',
    formatCategory: 'mcq',
    era: '2020-2026',
    season: 2023,
    matchContext: 'IPL 2023 Final · Ahmedabad',
    difficulty: 'EASY',
    points: 100,
    prompt:
      'Which franchise won IPL 2023 under MS Dhoni to draw level with Mumbai Indians on five titles?',
    reviewTitle: 'IPL 2023 Champions',
    options: [
      { key: 'A', label: 'Chennai Super Kings' },
      { key: 'B', label: 'Gujarat Titans' },
      { key: 'C', label: 'Mumbai Indians' },
      { key: 'D', label: 'Kolkata Knight Riders' },
    ],
    correctOption: 'A',
    correctDisplay: 'Chennai Super Kings',
    explanation:
      'CSK chased a rain-revised target against Gujarat Titans on the final ball thanks to Ravindra Jadeja’s six and four.',
  },
  {
    id: 5,
    inputType: 'mcq',
    formatCategory: 'mcq',
    era: '2020-2026',
    season: 2024,
    matchContext: 'IPL 2024 Final · Chennai',
    difficulty: 'EASY',
    points: 100,
    prompt:
      'Which franchise won the IPL 2024 championship by defeating Sunrisers Hyderabad in the final?',
    reviewTitle: 'IPL 2024 Champions',
    options: [
      { key: 'A', label: 'Kolkata Knight Riders' },
      { key: 'B', label: 'Chennai Super Kings' },
      { key: 'C', label: 'Rajasthan Royals' },
      { key: 'D', label: 'Mumbai Indians' },
    ],
    correctOption: 'A',
    correctDisplay: 'Kolkata Knight Riders',
    explanation:
      'KKR bowled SRH out for 113 and chased it down in 10.3 overs to lift their third IPL title.',
  },
  {
    id: 6,
    inputType: 'mcq',
    formatCategory: 'mcq',
    era: '2020-2026',
    season: 2025,
    matchContext: 'IPL 2025 Final',
    difficulty: 'EASY',
    points: 100,
    prompt:
      'Which team lifted their maiden IPL trophy in 2025 by beating Punjab Kings in the final?',
    reviewTitle: 'IPL 2025 Champions',
    options: [
      { key: 'A', label: 'Royal Challengers Bengaluru' },
      { key: 'B', label: 'Delhi Capitals' },
      { key: 'C', label: 'Punjab Kings' },
      { key: 'D', label: 'Lucknow Super Giants' },
    ],
    correctOption: 'A',
    correctDisplay: 'Royal Challengers Bengaluru',
    explanation:
      'RCB defended 190/9 to edge Punjab Kings by 6 runs, with Krunal Pandya earning Player of the Match (2/17).',
  },

  // ============================
  // 8 STANDARD QUESTIONS (125 PTS)
  // ============================
  {
    id: 7,
    inputType: 'mcq',
    formatCategory: 'image',
    era: '2008-2013',
    season: 2009,
    matchContext: 'RCB vs RR · Cape Town · April 18, 2009',
    image: IMG_ANIL_KUMBLE,
    imageAlt: 'Anil Kumble speaking from his study with cricket trophies behind him',
    imageCaption: 'Anil Kumble — 5/5 in 3.1 overs, IPL 2009',
    imageKind: 'portrait',
    difficulty: 'STANDARD',
    points: 125,
    prompt:
      'Anil Kumble (pictured) produced remarkable figures of 5/5 in Cape Town during IPL 2009. Which defending champion franchise did RCB bowl out for 58?',
    reviewTitle: 'Kumble 5/5 Opponent in Cape Town (2009)',
    options: [
      { key: 'A', label: 'Rajasthan Royals' },
      { key: 'B', label: 'Kolkata Knight Riders' },
      { key: 'C', label: 'Deccan Chargers' },
      { key: 'D', label: 'Kings XI Punjab' },
    ],
    correctOption: 'A',
    correctDisplay: 'Rajasthan Royals',
    explanation:
      'Defending 133/8, RCB dismantled reigning champions Rajasthan Royals for 58 in 15.1 overs as Kumble took 5/5.',
  },
  {
    id: 8,
    inputType: 'mcq',
    formatCategory: 'image',
    era: '2008-2013',
    season: 2011,
    matchContext: 'IPL 2011 Expansion Season',
    image: IMG_MAHELA_JAYAWARDENE,
    imageAlt: 'Mahela Jayawardene in Sri Lanka blue and yellow jersey on the field',
    imageCaption: 'Mahela Jayawardene — Captain, IPL 2011',
    imageKind: 'portrait',
    difficulty: 'STANDARD',
    points: 125,
    prompt:
      'Mahela Jayawardene (pictured) captained one of the two expansion franchises introduced in the 2011 season. Which franchise did he lead?',
    reviewTitle: 'Jayawardene 2011 Expansion Franchise',
    options: [
      { key: 'A', label: 'Kochi Tuskers Kerala' },
      { key: 'B', label: 'Pune Warriors India' },
      { key: 'C', label: 'Rising Pune Supergiant' },
      { key: 'D', label: 'Gujarat Lions' },
    ],
    correctOption: 'A',
    correctDisplay: 'Kochi Tuskers Kerala',
    explanation:
      'Jayawardene led Kochi Tuskers Kerala in their only IPL campaign (2011), while Yuvraj Singh captained Pune Warriors India.',
  },
  {
    id: 9,
    inputType: 'mcq',
    formatCategory: 'image',
    era: '2020-2026',
    season: 2022,
    matchContext: 'RR vs KKR · Brabourne · April 18, 2022',
    image: IMG_YUZVENDRA_CHAHAL,
    imageAlt: 'Yuzvendra Chahal smiling in blue and orange India T20 jersey',
    imageCaption: 'Yuzvendra Chahal — 5/40 & Hat-Trick, IPL 2022',
    imageKind: 'portrait',
    difficulty: 'STANDARD',
    points: 125,
    prompt:
      'Yuzvendra Chahal (pictured) won the 2022 Purple Cap with 27 wickets for Rajasthan Royals. Against which team did he claim a famous hat-trick that season?',
    reviewTitle: 'Chahal 2022 Hat-Trick Opponent',
    options: [
      { key: 'A', label: 'Kolkata Knight Riders' },
      { key: 'B', label: 'Mumbai Indians' },
      { key: 'C', label: 'Royal Challengers Bangalore' },
      { key: 'D', label: 'Sunrisers Hyderabad' },
    ],
    correctOption: 'A',
    correctDisplay: 'Kolkata Knight Riders',
    explanation:
      'Chahal picked up four wickets—including a hat-trick (Shreyas Iyer, Shivam Mavi, Pat Cummins)—in the 17th over to flip the match for RR against KKR.',
  },
  {
    id: 10,
    inputType: 'mcq',
    formatCategory: 'image',
    era: '2008-2013',
    season: 2010,
    matchContext: 'MI vs RR · Mumbai · March 13, 2010',
    image: IMG_YUSUF_PATHAN,
    imageAlt: 'Yusuf Pathan smiling in casual striped polo shirt',
    imageCaption: 'Yusuf Pathan — 100 off 37 balls, IPL 2010',
    imageKind: 'portrait',
    difficulty: 'STANDARD',
    points: 125,
    prompt:
      'Yusuf Pathan (pictured) blasted a 37-ball century for Rajasthan Royals against Mumbai Indians in 2010. At which Mumbai stadium did that match take place?',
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
      'With Wankhede under renovation for the 2011 World Cup, MI hosted 2010 home games at Brabourne Stadium, where Pathan hit 100 off 37 in a 4-run defeat.',
  },
  {
    id: 11,
    inputType: 'mcq',
    formatCategory: 'image',
    era: '2008-2013',
    season: 2013,
    matchContext: 'IPL Hat-Trick Record',
    image: IMG_AMIT_MISHRA,
    imageAlt: 'Amit Mishra in India Test sweater and cap',
    imageCaption: 'Amit Mishra — All-Time IPL Hat-Trick Leader',
    imageKind: 'portrait',
    difficulty: 'STANDARD',
    points: 125,
    prompt:
      'Amit Mishra (pictured) holds the unique IPL record for the most hat-tricks by any bowler. How many IPL hat-tricks did he take?',
    reviewTitle: 'Amit Mishra Total IPL Hat-Tricks',
    options: [
      { key: 'A', label: '3 hat-tricks' },
      { key: 'B', label: '2 hat-tricks' },
      { key: 'C', label: '4 hat-tricks' },
      { key: 'D', label: '5 hat-tricks' },
    ],
    correctOption: 'A',
    correctDisplay: '3 hat-tricks',
    explanation:
      'Amit Mishra claimed three IPL hat-tricks: in 2008 (Delhi Daredevils), 2011 (Deccan Chargers), and 2013 (Sunrisers Hyderabad).',
  },
  {
    id: 12,
    inputType: 'fib',
    formatCategory: 'fib',
    era: '2020-2026',
    season: 2023,
    matchContext: 'GT vs KKR · Ahmedabad · April 9, 2023',
    difficulty: 'STANDARD',
    points: 125,
    prompt:
      'Which KKR finisher smashed five consecutive sixes off Yash Dayal in the final over to pull off a stunning chase against Gujarat Titans in 2023?',
    reviewTitle: 'Rinku Singh 5 Sixes vs GT (2023)',
    acceptedAnswers: ['rinku singh', 'rinku'],
    correctDisplay: 'Rinku Singh',
    fibLabel: 'Batter Name',
    explanation:
      'Needing 28 runs from the final five deliveries, Rinku Singh cleared the boundary five times in a row to seal a 3-wicket win for KKR.',
  },
  {
    id: 13,
    inputType: 'mcq',
    formatCategory: 'mcq',
    era: '2020-2026',
    season: 2023,
    matchContext: 'KKR vs RR · Eden Gardens · May 11, 2023',
    difficulty: 'STANDARD',
    points: 125,
    prompt:
      'Who holds the record for the fastest half-century in IPL history, reaching fifty in just 13 balls for Rajasthan Royals against KKR in 2023?',
    reviewTitle: 'Fastest IPL Fifty (13 Balls, 2023)',
    options: [
      { key: 'A', label: 'Yashasvi Jaiswal' },
      { key: 'B', label: 'KL Rahul' },
      { key: 'C', label: 'Pat Cummins' },
      { key: 'D', label: 'Nicholas Pooran' },
    ],
    correctOption: 'A',
    correctDisplay: 'Yashasvi Jaiswal',
    explanation:
      'Yashasvi Jaiswal broke the previous 14-ball mark held by KL Rahul and Pat Cummins, finishing 98* off 47 balls in a 9-wicket win.',
  },
  {
    id: 14,
    inputType: 'mcq',
    formatCategory: 'mcq',
    era: '2014-2019',
    season: 2019,
    matchContext: 'SRH vs MI · Hyderabad · April 6, 2019',
    difficulty: 'STANDARD',
    points: 125,
    prompt:
      'On his IPL debut for Mumbai Indians against SRH in 2019, Alzarri Joseph broke the all-time bowling record with 6/12. Whom did he bowl off his very first IPL delivery?',
    reviewTitle: 'Alzarri Joseph First-Ball Wicket (2019)',
    options: [
      { key: 'A', label: 'David Warner' },
      { key: 'B', label: 'Jonny Bairstow' },
      { key: 'C', label: 'Manish Pandey' },
      { key: 'D', label: 'Vijay Shankar' },
    ],
    correctOption: 'A',
    correctDisplay: 'David Warner',
    explanation:
      'David Warner dragged Joseph’s very first IPL ball onto his stumps, sparking a record-breaking 6/12 spell as SRH collapsed for 96.',
  },

  // ==========================
  // 6 EXPERT QUESTIONS (150 PTS)
  // ==========================
  {
    id: 15,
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
  {
    id: 16,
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
      'With KL Rahul and Nicholas Pooran ineligible after batting in the first Super Over, Gayle smashed ball one for six before Mayank Agarwal struck consecutive fours.',
  },
  {
    id: 17,
    inputType: 'mcq',
    formatCategory: 'mcq',
    era: '2008-2013',
    season: 2008,
    matchContext: 'Rajasthan Royals · Inaugural Campaign',
    difficulty: 'EXPERT',
    points: 150,
    prompt:
      'Which uncapped Goa opener partnered Graeme Smith at the top for Rajasthan Royals in 2008, scoring 311 runs during their inaugural title run?',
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
      'Hand-picked by Shane Warne, Swapnil Asnodkar scored 311 runs in 9 innings at a strike rate above 133, giving RR brisk starts alongside Graeme Smith.',
  },
  {
    id: 18,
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
      'Left-arm orthodox spinner Pragyan Ojha claimed 21 wickets in 16 matches for Deccan Chargers in 2010.',
  },
  {
    id: 19,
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
  {
    id: 20,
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
      'Leg-spinner Karn Sharma lifted the trophy with Sunrisers Hyderabad in 2016, Mumbai Indians in 2017, and Chennai Super Kings in 2018.',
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

const RUN_LENGTH_CONFIG: Record<10 | 12 | 15, { easy: number; standard: number; expert: number }> = {
  10: { easy: 3, standard: 4, expert: 3 },
  12: { easy: 4, standard: 5, expert: 3 },
  15: { easy: 4, standard: 6, expert: 5 },
};

// Weighted pool so most players get 10 or 12 questions, and occasionally 15
const WEIGHTED_RUN_LENGTHS: Array<10 | 12 | 15> = [10, 10, 10, 12, 12, 12, 15];

/**
 * Produces a balanced randomized run of 10, 12, or 15 questions (mostly 10 or 12):
 * 1) Draws proportionally from EASY, STANDARD, and EXPERT pools.
 * 2) Shuffles question order so seasons and difficulties are completely mixed.
 * 3) Shuffles MCQ option order and updates `correctOption` to match the moved key.
 */
export function buildShuffledQuiz(): QuizQuestion[] {
  const targetLength =
    WEIGHTED_RUN_LENGTHS[Math.floor(Math.random() * WEIGHTED_RUN_LENGTHS.length)];
  const quota = RUN_LENGTH_CONFIG[targetLength];

  const easyPool = fisherYatesShuffle(QUIZ_QUESTIONS.filter((q) => q.difficulty === 'EASY'));
  const standardPool = fisherYatesShuffle(QUIZ_QUESTIONS.filter((q) => q.difficulty === 'STANDARD'));
  const expertPool = fisherYatesShuffle(QUIZ_QUESTIONS.filter((q) => q.difficulty === 'EXPERT'));

  const selected = [
    ...easyPool.slice(0, quota.easy),
    ...standardPool.slice(0, quota.standard),
    ...expertPool.slice(0, quota.expert),
  ];

  const shuffledQuestions = fisherYatesShuffle(selected);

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
