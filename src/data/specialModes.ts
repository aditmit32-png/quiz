import type { TeamId } from './teamThemes';

/* ============================================================
 * MODE 1: PLAYER JOURNEY (Chronological Franchise Career Path)
 * ============================================================ */

export interface JourneyStop {
  years: string;
  team: string;
  teamCode: string;
  color: string;
  note?: string;
}

export interface PlayerJourneyQuestion {
  id: number;
  stops: JourneyStop[];
  hint: string;
  role: string;
  country: string;
  correctPlayer: string;
  options: string[];
  explanation: string;
}

export const PLAYER_JOURNEYS: PlayerJourneyQuestion[] = [
  {
    id: 1,
    role: 'All-Rounder',
    country: 'India',
    hint: 'Won the inaugural IPL title in 2008 and became a three-time champion with CSK.',
    stops: [
      { years: '2008–2009', team: 'Rajasthan Royals', teamCode: 'RR', color: '#C2185B', note: 'Inaugural winner' },
      { years: '2011', team: 'Kochi Tuskers Kerala', teamCode: 'KTK', color: '#EA580C' },
      { years: '2012–2015', team: 'Chennai Super Kings', teamCode: 'CSK', color: '#E6A800' },
      { years: '2016–2017', team: 'Gujarat Lions', teamCode: 'GL', color: '#D97706' },
      { years: '2018–present', team: 'Chennai Super Kings', teamCode: 'CSK', color: '#E6A800', note: '2023 Final hero' },
    ],
    correctPlayer: 'Ravindra Jadeja',
    options: ['Ravindra Jadeja', 'Suresh Raina', 'Dwayne Bravo', 'Parthiv Patel'],
    explanation: 'Jadeja debuted as Shane Warne’s "Rockstar" at RR, played for Kochi and Gujarat Lions, and became a CSK legend.',
  },
  {
    id: 2,
    role: 'Opening Batter',
    country: 'India',
    hint: 'First player to score back-to-back IPL centuries (2020) and lifted the 2016 trophy with SRH.',
    stops: [
      { years: '2008', team: 'Delhi Daredevils', teamCode: 'DC', color: '#004C93' },
      { years: '2009–2010', team: 'Mumbai Indians', teamCode: 'MI', color: '#004BA0' },
      { years: '2011–2012', team: 'Deccan Chargers', teamCode: 'DCH', color: '#334155' },
      { years: '2013–2018', team: 'Sunrisers Hyderabad', teamCode: 'SRH', color: '#C2410C', note: '2016 Champion' },
      { years: '2019–2021', team: 'Delhi Capitals', teamCode: 'DC', color: '#004C93' },
      { years: '2022–2024', team: 'Punjab Kings', teamCode: 'PBKS', color: '#B91C1C' },
    ],
    correctPlayer: 'Shikhar Dhawan',
    options: ['Shikhar Dhawan', 'Gautam Gambhir', 'Robin Uthappa', 'Ambati Rayudu'],
    explanation: 'Gabbar began in Delhi, won a title with SRH, returned home to DC, and finished his IPL career captaining PBKS.',
  },
  {
    id: 3,
    role: 'Wicketkeeper-Batter',
    country: 'India',
    hint: 'Won the 2020 Orange Cap with 670 runs and captained a brand-new franchise in 2022.',
    stops: [
      { years: '2013', team: 'Royal Challengers Bangalore', teamCode: 'RCB', color: '#B5121B' },
      { years: '2014–2015', team: 'Sunrisers Hyderabad', teamCode: 'SRH', color: '#C2410C' },
      { years: '2016', team: 'Royal Challengers Bangalore', teamCode: 'RCB', color: '#B5121B' },
      { years: '2018–2021', team: 'Punjab Kings', teamCode: 'PBKS', color: '#B91C1C', note: '2020 Orange Cap' },
      { years: '2022–2024', team: 'Lucknow Super Giants', teamCode: 'LSG', color: '#0369A1', note: 'Captain' },
      { years: '2025–present', team: 'Delhi Capitals', teamCode: 'DC', color: '#004C93' },
    ],
    correctPlayer: 'KL Rahul',
    options: ['KL Rahul', 'Rishabh Pant', 'Sanju Samson', 'Ishan Kishan'],
    explanation: 'KL Rahul crossed 600 runs four times in a row for PBKS, led LSG to back-to-back playoffs, and joined DC in 2025.',
  },
  {
    id: 4,
    role: 'All-Rounder',
    country: 'Australia',
    hint: 'Won the very first IPL MVP award in 2008 and hit 117* in the 2018 Final.',
    stops: [
      { years: '2008–2015', team: 'Rajasthan Royals', teamCode: 'RR', color: '#C2185B', note: '2008 & 2013 MVP' },
      { years: '2016–2017', team: 'Royal Challengers Bangalore', teamCode: 'RCB', color: '#B5121B' },
      { years: '2018–2020', team: 'Chennai Super Kings', teamCode: 'CSK', color: '#E6A800', note: '2018 Final 117*' },
    ],
    correctPlayer: 'Shane Watson',
    options: ['Shane Watson', 'Glenn Maxwell', 'David Warner', 'Mitchell Marsh'],
    explanation: 'Shane Watson starred across three storied franchises, winning two IPL titles a decade apart (2008 and 2018).',
  },
  {
    id: 5,
    role: 'Top-Order Batter',
    country: 'India',
    hint: 'Revived his T20 career at CSK in 2023 and lifted a third trophy under MS Dhoni.',
    stops: [
      { years: '2008–2009', team: 'Mumbai Indians', teamCode: 'MI', color: '#004BA0' },
      { years: '2011–2015', team: 'Rajasthan Royals', teamCode: 'RR', color: '#C2185B' },
      { years: '2016–2017', team: 'Rising Pune Supergiant', teamCode: 'RPS', color: '#7E22CE' },
      { years: '2018–2019', team: 'Rajasthan Royals', teamCode: 'RR', color: '#C2185B' },
      { years: '2020–2021', team: 'Delhi Capitals', teamCode: 'DC', color: '#004C93' },
      { years: '2022', team: 'Kolkata Knight Riders', teamCode: 'KKR', color: '#3A225D' },
      { years: '2023–2024', team: 'Chennai Super Kings', teamCode: 'CSK', color: '#E6A800', note: '2023 Champion' },
      { years: '2025–2026', team: 'Kolkata Knight Riders', teamCode: 'KKR', color: '#3A225D' },
    ],
    correctPlayer: 'Ajinkya Rahane',
    options: ['Ajinkya Rahane', 'Manish Pandey', 'Karun Nair', 'Wriddhiman Saha'],
    explanation: 'Rahane reinvented his strike rate at CSK in 2023 before returning to lead KKR in 2025.',
  },
  {
    id: 6,
    role: 'Wicketkeeper-Batter',
    country: 'New Zealand',
    hint: 'Blasted 158* in the very first IPL match ever played.',
    stops: [
      { years: '2008–2010', team: 'Kolkata Knight Riders', teamCode: 'KKR', color: '#3A225D', note: '158* on Opening Night' },
      { years: '2011', team: 'Kochi Tuskers Kerala', teamCode: 'KTK', color: '#EA580C' },
      { years: '2012–2013', team: 'Kolkata Knight Riders', teamCode: 'KKR', color: '#3A225D' },
      { years: '2014–2015', team: 'Chennai Super Kings', teamCode: 'CSK', color: '#E6A800' },
      { years: '2016–2017', team: 'Gujarat Lions', teamCode: 'GL', color: '#D97706' },
      { years: '2018', team: 'Royal Challengers Bangalore', teamCode: 'RCB', color: '#B5121B' },
    ],
    correctPlayer: 'Brendon McCullum',
    options: ['Brendon McCullum', 'Ross Taylor', 'Devon Conway', 'Kane Williamson'],
    explanation: 'Baz launched the IPL in 2008 with 158* and spent a decade thrilling fans across five teams.',
  },
  {
    id: 7,
    role: 'Fast Bowler',
    country: 'New Zealand',
    hint: 'Won Player of the Match in the IPL 2020 Final with a first-ball wicket.',
    stops: [
      { years: '2015–2016', team: 'Sunrisers Hyderabad', teamCode: 'SRH', color: '#C2410C' },
      { years: '2017', team: 'Kolkata Knight Riders', teamCode: 'KKR', color: '#3A225D' },
      { years: '2018–2019', team: 'Delhi Capitals', teamCode: 'DC', color: '#004C93' },
      { years: '2020–2021', team: 'Mumbai Indians', teamCode: 'MI', color: '#004BA0', note: '2020 Final PoM' },
      { years: '2022–2024', team: 'Rajasthan Royals', teamCode: 'RR', color: '#C2185B' },
      { years: '2025–2026', team: 'Mumbai Indians', teamCode: 'MI', color: '#004BA0' },
    ],
    correctPlayer: 'Trent Boult',
    options: ['Trent Boult', 'Tim Southee', 'Lockie Ferguson', 'Mitchell McClenaghan'],
    explanation: 'Powerplay specialist Trent Boult famously bounced between five franchises before returning to MI.',
  },
  {
    id: 8,
    role: 'Wicketkeeper-Batter',
    country: 'India',
    hint: 'Captained KKR (2018–2020) and became RCB’s death-overs finisher.',
    stops: [
      { years: '2008–2010', team: 'Delhi Daredevils', teamCode: 'DC', color: '#004C93' },
      { years: '2011', team: 'Kings XI Punjab', teamCode: 'PBKS', color: '#B91C1C' },
      { years: '2012–2013', team: 'Mumbai Indians', teamCode: 'MI', color: '#004BA0', note: '2013 Champion' },
      { years: '2014', team: 'Delhi Daredevils', teamCode: 'DC', color: '#004C93' },
      { years: '2015', team: 'Royal Challengers Bangalore', teamCode: 'RCB', color: '#B5121B' },
      { years: '2016–2017', team: 'Gujarat Lions', teamCode: 'GL', color: '#D97706' },
      { years: '2018–2021', team: 'Kolkata Knight Riders', teamCode: 'KKR', color: '#3A225D' },
      { years: '2022–2024', team: 'Royal Challengers Bengaluru', teamCode: 'RCB', color: '#B5121B' },
    ],
    correctPlayer: 'Dinesh Karthik',
    options: ['Dinesh Karthik', 'Parthiv Patel', 'Robin Uthappa', 'Wriddhiman Saha'],
    explanation: 'DK represented six current franchises across 17 seasons, finishing with a stunning RCB renaissance.',
  },
  {
    id: 9,
    role: 'All-Rounder',
    country: 'India',
    hint: 'Played for six franchises including MI, RCB, SRH, and KXIP—famously hitting six sixes in international T20s.',
    stops: [
      { years: '2008–2010', team: 'Kings XI Punjab', teamCode: 'PBKS', color: '#B91C1C' },
      { years: '2011–2013', team: 'Pune Warriors India', teamCode: 'PWI', color: '#0E7490' },
      { years: '2014', team: 'Royal Challengers Bangalore', teamCode: 'RCB', color: '#B5121B' },
      { years: '2015', team: 'Delhi Daredevils', teamCode: 'DC', color: '#004C93' },
      { years: '2016–2017', team: 'Sunrisers Hyderabad', teamCode: 'SRH', color: '#C2410C', note: '2016 Champion' },
      { years: '2018', team: 'Kings XI Punjab', teamCode: 'PBKS', color: '#B91C1C' },
      { years: '2019', team: 'Mumbai Indians', teamCode: 'MI', color: '#004BA0', note: '2019 Champion' },
    ],
    correctPlayer: 'Yuvraj Singh',
    options: ['Yuvraj Singh', 'Harbhajan Singh', 'Zaheer Khan', 'Irfan Pathan'],
    explanation: 'Yuvraj Singh lifted IPL trophies with both SRH (2016) and MI (2019) late in his career.',
  },
  {
    id: 10,
    role: 'All-Rounder',
    country: 'Australia',
    hint: 'Hit 548 runs in 2014 with KXIP before starring in middle order for RCB (2021–2024).',
    stops: [
      { years: '2012', team: 'Delhi Daredevils', teamCode: 'DC', color: '#004C93' },
      { years: '2013', team: 'Mumbai Indians', teamCode: 'MI', color: '#004BA0', note: '2013 Champion' },
      { years: '2014–2017', team: 'Kings XI Punjab', teamCode: 'PBKS', color: '#B91C1C', note: '2014 MVP' },
      { years: '2018', team: 'Delhi Daredevils', teamCode: 'DC', color: '#004C93' },
      { years: '2020', team: 'Kings XI Punjab', teamCode: 'PBKS', color: '#B91C1C' },
      { years: '2021–2024', team: 'Royal Challengers Bengaluru', teamCode: 'RCB', color: '#B5121B' },
      { years: '2025', team: 'Punjab Kings', teamCode: 'PBKS', color: '#B91C1C' },
    ],
    correctPlayer: 'Glenn Maxwell',
    options: ['Glenn Maxwell', 'Marcus Stoinis', 'Aaron Finch', 'Mitchell Marsh'],
    explanation: 'The Big Show had three separate spells with Punjab and was the heart of RCB’s middle order for four years.',
  },
  {
    id: 11,
    role: 'Opening Batter',
    country: 'Australia',
    hint: 'Set an IPL record by representing nine different franchises across his career.',
    stops: [
      { years: '2010', team: 'Rajasthan Royals', teamCode: 'RR', color: '#C2185B' },
      { years: '2011–2012', team: 'Delhi Daredevils', teamCode: 'DC', color: '#004C93' },
      { years: '2013', team: 'Pune Warriors India', teamCode: 'PWI', color: '#0E7490' },
      { years: '2014', team: 'Sunrisers Hyderabad', teamCode: 'SRH', color: '#C2410C' },
      { years: '2015', team: 'Mumbai Indians', teamCode: 'MI', color: '#004BA0' },
      { years: '2016–2017', team: 'Gujarat Lions', teamCode: 'GL', color: '#D97706' },
      { years: '2018', team: 'Kings XI Punjab', teamCode: 'PBKS', color: '#B91C1C' },
      { years: '2020', team: 'Royal Challengers Bangalore', teamCode: 'RCB', color: '#B5121B' },
      { years: '2022', team: 'Kolkata Knight Riders', teamCode: 'KKR', color: '#3A225D' },
    ],
    correctPlayer: 'Aaron Finch',
    options: ['Aaron Finch', 'Parthiv Patel', 'Eoin Morgan', 'David Miller'],
    explanation: 'Aaron Finch famously became the ultimate IPL globetrotter, wearing nine different franchise jerseys.',
  },
  {
    id: 12,
    role: 'Opening Batter',
    country: 'India',
    hint: 'Won the 2014 Orange Cap with KKR before finishing his career lifting the 2021 trophy with CSK.',
    stops: [
      { years: '2008', team: 'Mumbai Indians', teamCode: 'MI', color: '#004BA0' },
      { years: '2009–2011', team: 'Royal Challengers Bangalore', teamCode: 'RCB', color: '#B5121B' },
      { years: '2011–2013', team: 'Pune Warriors India', teamCode: 'PWI', color: '#0E7490' },
      { years: '2014–2019', team: 'Kolkata Knight Riders', teamCode: 'KKR', color: '#3A225D', note: '2014 Orange Cap' },
      { years: '2020', team: 'Rajasthan Royals', teamCode: 'RR', color: '#C2185B' },
      { years: '2021–2022', team: 'Chennai Super Kings', teamCode: 'CSK', color: '#E6A800', note: '2021 Champion' },
    ],
    correctPlayer: 'Robin Uthappa',
    options: ['Robin Uthappa', 'Gautam Gambhir', 'Manish Pandey', 'Dinesh Karthik'],
    explanation: 'Robin Uthappa won titles with both KKR (2014) and CSK (2021) across 15 memorable IPL seasons.',
  },
];

/* ================================================================
 * MODE 2: IPL FRANCHISE x COUNTRY 3x3 GRID (Immaculate Grid Style)
 * ================================================================ */

export type GridCountry =
  | 'India'
  | 'Australia'
  | 'South Africa'
  | 'West Indies'
  | 'England'
  | 'New Zealand'
  | 'Sri Lanka';

export interface GridPlayer {
  name: string;
  country: GridCountry;
  teams: TeamId[]; // Historical Daredevils->DC, Kings XI->PBKS mapped for clean matching
}

export interface GridBoard {
  id: number;
  title: string;
  subtitle: string;
  rows: TeamId[];
  cols: GridCountry[];
}

export const GRID_PLAYERS: GridPlayer[] = [
  // ---- INDIA ----
  { name: 'MS Dhoni', country: 'India', teams: ['CSK'] },
  { name: 'Suresh Raina', country: 'India', teams: ['CSK'] },
  { name: 'Ravindra Jadeja', country: 'India', teams: ['RR', 'CSK'] },
  { name: 'Ravichandran Ashwin', country: 'India', teams: ['CSK', 'PBKS', 'DC', 'RR'] },
  { name: 'Rohit Sharma', country: 'India', teams: ['MI'] },
  { name: 'Jasprit Bumrah', country: 'India', teams: ['MI'] },
  { name: 'Hardik Pandya', country: 'India', teams: ['MI', 'GT'] },
  { name: 'Krunal Pandya', country: 'India', teams: ['MI', 'LSG', 'RCB'] },
  { name: 'Suryakumar Yadav', country: 'India', teams: ['MI', 'KKR'] },
  { name: 'Ishan Kishan', country: 'India', teams: ['MI', 'SRH'] },
  { name: 'Virat Kohli', country: 'India', teams: ['RCB'] },
  { name: 'Yuzvendra Chahal', country: 'India', teams: ['MI', 'RCB', 'RR', 'PBKS'] },
  { name: 'KL Rahul', country: 'India', teams: ['RCB', 'SRH', 'PBKS', 'LSG', 'DC'] },
  { name: 'Shikhar Dhawan', country: 'India', teams: ['DC', 'MI', 'SRH', 'PBKS'] },
  { name: 'Dinesh Karthik', country: 'India', teams: ['DC', 'PBKS', 'MI', 'RCB', 'KKR'] },
  { name: 'Robin Uthappa', country: 'India', teams: ['MI', 'RCB', 'KKR', 'RR', 'CSK'] },
  { name: 'Ajinkya Rahane', country: 'India', teams: ['MI', 'RR', 'DC', 'KKR', 'CSK'] },
  { name: 'Gautam Gambhir', country: 'India', teams: ['DC', 'KKR'] },
  { name: 'Shreyas Iyer', country: 'India', teams: ['DC', 'KKR', 'PBKS'] },
  { name: 'Rishabh Pant', country: 'India', teams: ['DC', 'LSG'] },
  { name: 'Sanju Samson', country: 'India', teams: ['RR', 'DC'] },
  { name: 'Yuvraj Singh', country: 'India', teams: ['PBKS', 'RCB', 'DC', 'SRH', 'MI'] },
  { name: 'Zaheer Khan', country: 'India', teams: ['RCB', 'MI', 'DC'] },
  { name: 'Harbhajan Singh', country: 'India', teams: ['MI', 'CSK', 'KKR'] },
  { name: 'Bhuvneshwar Kumar', country: 'India', teams: ['SRH', 'RCB'] },
  { name: 'Mohammed Shami', country: 'India', teams: ['KKR', 'DC', 'PBKS', 'GT', 'SRH'] },
  { name: 'Shubman Gill', country: 'India', teams: ['KKR', 'GT'] },
  { name: 'Sai Sudharsan', country: 'India', teams: ['GT'] },
  { name: 'Wriddhiman Saha', country: 'India', teams: ['KKR', 'CSK', 'PBKS', 'SRH', 'GT'] },
  { name: 'Manish Pandey', country: 'India', teams: ['MI', 'RCB', 'KKR', 'SRH', 'LSG', 'DC'] },
  { name: 'Parthiv Patel', country: 'India', teams: ['CSK', 'SRH', 'RCB', 'MI'] },
  { name: 'Deepak Chahar', country: 'India', teams: ['RR', 'CSK', 'MI'] },
  { name: 'Shardul Thakur', country: 'India', teams: ['PBKS', 'CSK', 'DC', 'KKR', 'LSG'] },
  { name: 'Axar Patel', country: 'India', teams: ['PBKS', 'DC'] },
  { name: 'Umesh Yadav', country: 'India', teams: ['DC', 'KKR', 'RCB', 'GT'] },
  { name: 'Piyush Chawla', country: 'India', teams: ['PBKS', 'KKR', 'CSK', 'MI'] },
  { name: 'Amit Mishra', country: 'India', teams: ['DC', 'SRH', 'LSG'] },
  { name: 'Harshal Patel', country: 'India', teams: ['RCB', 'DC', 'PBKS', 'SRH'] },
  { name: 'Ambati Rayudu', country: 'India', teams: ['MI', 'CSK'] },
  { name: 'Yusuf Pathan', country: 'India', teams: ['RR', 'KKR', 'SRH'] },
  { name: 'Irfan Pathan', country: 'India', teams: ['PBKS', 'DC', 'SRH'] },
  { name: 'Varun Chakravarthy', country: 'India', teams: ['PBKS', 'KKR'] },

  // ---- AUSTRALIA ----
  { name: 'Shane Watson', country: 'Australia', teams: ['RR', 'RCB', 'CSK'] },
  { name: 'David Warner', country: 'Australia', teams: ['DC', 'SRH'] },
  { name: 'Glenn Maxwell', country: 'Australia', teams: ['DC', 'MI', 'PBKS', 'RCB'] },
  { name: 'Aaron Finch', country: 'Australia', teams: ['RR', 'DC', 'SRH', 'MI', 'PBKS', 'RCB', 'KKR'] },
  { name: 'Pat Cummins', country: 'Australia', teams: ['KKR', 'DC', 'SRH'] },
  { name: 'Mitchell Starc', country: 'Australia', teams: ['RCB', 'KKR', 'DC'] },
  { name: 'Josh Hazlewood', country: 'Australia', teams: ['CSK', 'RCB'] },
  { name: 'Mitchell Johnson', country: 'Australia', teams: ['MI', 'PBKS', 'KKR'] },
  { name: 'Brett Lee', country: 'Australia', teams: ['PBKS', 'KKR'] },
  { name: 'Matthew Hayden', country: 'Australia', teams: ['CSK'] },
  { name: 'Michael Hussey', country: 'Australia', teams: ['CSK', 'MI'] },
  { name: 'Shane Warne', country: 'Australia', teams: ['RR'] },
  { name: 'Steve Smith', country: 'Australia', teams: ['RR', 'DC'] },
  { name: 'Adam Gilchrist', country: 'Australia', teams: ['PBKS'] },
  { name: 'Ricky Ponting', country: 'Australia', teams: ['KKR', 'MI'] },
  { name: 'Travis Head', country: 'Australia', teams: ['RCB', 'SRH'] },
  { name: 'Marcus Stoinis', country: 'Australia', teams: ['DC', 'PBKS', 'RCB', 'LSG'] },
  { name: 'Mitchell Marsh', country: 'Australia', teams: ['SRH', 'DC', 'LSG'] },
  { name: 'Chris Lynn', country: 'Australia', teams: ['KKR', 'MI'] },
  { name: 'Tim David', country: 'Australia', teams: ['RCB', 'MI'] },
  { name: 'David Hussey', country: 'Australia', teams: ['KKR', 'PBKS', 'CSK'] },
  { name: 'Brad Hogg', country: 'Australia', teams: ['RR', 'KKR'] },
  { name: 'Adam Zampa', country: 'Australia', teams: ['RCB', 'RR', 'SRH'] },

  // ---- SOUTH AFRICA ----
  { name: 'AB de Villiers', country: 'South Africa', teams: ['DC', 'RCB'] },
  { name: 'Faf du Plessis', country: 'South Africa', teams: ['CSK', 'RCB', 'DC'] },
  { name: 'Quinton de Kock', country: 'South Africa', teams: ['SRH', 'DC', 'RCB', 'MI', 'LSG', 'KKR'] },
  { name: 'Kagiso Rabada', country: 'South Africa', teams: ['DC', 'PBKS', 'GT'] },
  { name: 'David Miller', country: 'South Africa', teams: ['PBKS', 'RR', 'GT', 'LSG'] },
  { name: 'Imran Tahir', country: 'South Africa', teams: ['DC', 'CSK'] },
  { name: 'Dale Steyn', country: 'South Africa', teams: ['RCB', 'SRH'] },
  { name: 'Morne Morkel', country: 'South Africa', teams: ['RR', 'DC', 'KKR'] },
  { name: 'Albie Morkel', country: 'South Africa', teams: ['CSK', 'RCB', 'DC'] },
  { name: 'Chris Morris', country: 'South Africa', teams: ['CSK', 'RR', 'DC', 'RCB'] },
  { name: 'Jacques Kallis', country: 'South Africa', teams: ['RCB', 'KKR'] },
  { name: 'Anrich Nortje', country: 'South Africa', teams: ['DC', 'KKR'] },
  { name: 'Lungi Ngidi', country: 'South Africa', teams: ['CSK', 'DC', 'RCB'] },
  { name: 'Aiden Markram', country: 'South Africa', teams: ['PBKS', 'SRH', 'LSG'] },
  { name: 'Heinrich Klaasen', country: 'South Africa', teams: ['RR', 'RCB', 'SRH'] },
  { name: 'Tristan Stubbs', country: 'South Africa', teams: ['MI', 'DC'] },
  { name: 'Makhaya Ntini', country: 'South Africa', teams: ['CSK'] },

  // ---- WEST INDIES ----
  { name: 'Chris Gayle', country: 'West Indies', teams: ['KKR', 'RCB', 'PBKS'] },
  { name: 'Kieron Pollard', country: 'West Indies', teams: ['MI'] },
  { name: 'Dwayne Bravo', country: 'West Indies', teams: ['MI', 'CSK'] },
  { name: 'Sunil Narine', country: 'West Indies', teams: ['KKR'] },
  { name: 'Andre Russell', country: 'West Indies', teams: ['DC', 'KKR'] },
  { name: 'Nicholas Pooran', country: 'West Indies', teams: ['MI', 'PBKS', 'SRH', 'LSG'] },
  { name: 'Shimron Hetmyer', country: 'West Indies', teams: ['RCB', 'DC', 'RR'] },
  { name: 'Jason Holder', country: 'West Indies', teams: ['CSK', 'SRH', 'KKR', 'LSG', 'RR'] },
  { name: 'Dwayne Smith', country: 'West Indies', teams: ['MI', 'CSK'] },
  { name: 'Lendl Simmons', country: 'West Indies', teams: ['MI'] },
  { name: 'Alzarri Joseph', country: 'West Indies', teams: ['MI', 'GT', 'RCB'] },
  { name: 'Carlos Brathwaite', country: 'West Indies', teams: ['DC', 'SRH', 'KKR'] },
  { name: 'Samuel Badree', country: 'West Indies', teams: ['CSK', 'RCB'] },

  // ---- ENGLAND ----
  { name: 'Jos Buttler', country: 'England', teams: ['MI', 'RR', 'GT'] },
  { name: 'Ben Stokes', country: 'England', teams: ['RR', 'CSK'] },
  { name: 'Moeen Ali', country: 'England', teams: ['RCB', 'CSK', 'KKR'] },
  { name: 'Sam Curran', country: 'England', teams: ['PBKS', 'CSK'] },
  { name: 'Jonny Bairstow', country: 'England', teams: ['SRH', 'PBKS', 'MI'] },
  { name: 'Eoin Morgan', country: 'England', teams: ['RCB', 'KKR', 'SRH', 'PBKS'] },
  { name: 'Kevin Pietersen', country: 'England', teams: ['RCB', 'DC', 'SRH'] },
  { name: 'Jofra Archer', country: 'England', teams: ['RR', 'MI'] },
  { name: 'Phil Salt', country: 'England', teams: ['DC', 'KKR', 'RCB'] },
  { name: 'Harry Brook', country: 'England', teams: ['SRH', 'DC'] },
  { name: 'Liam Livingstone', country: 'England', teams: ['RR', 'PBKS', 'RCB'] },

  // ---- NEW ZEALAND ----
  { name: 'Brendon McCullum', country: 'New Zealand', teams: ['KKR', 'CSK', 'RCB'] },
  { name: 'Trent Boult', country: 'New Zealand', teams: ['SRH', 'KKR', 'DC', 'MI', 'RR'] },
  { name: 'Kane Williamson', country: 'New Zealand', teams: ['SRH', 'GT'] },
  { name: 'Devon Conway', country: 'New Zealand', teams: ['CSK'] },
  { name: 'Tim Southee', country: 'New Zealand', teams: ['CSK', 'RR', 'MI', 'RCB', 'KKR'] },
  { name: 'Lockie Ferguson', country: 'New Zealand', teams: ['KKR', 'GT', 'RCB', 'PBKS'] },
  { name: 'Ross Taylor', country: 'New Zealand', teams: ['RCB', 'RR', 'DC'] },
  { name: 'Mitchell McClenaghan', country: 'New Zealand', teams: ['MI'] },
  { name: 'Mitchell Santner', country: 'New Zealand', teams: ['CSK', 'MI'] },
  { name: 'Daryl Mitchell', country: 'New Zealand', teams: ['RR', 'CSK'] },
  { name: 'Martin Guptill', country: 'New Zealand', teams: ['PBKS'] },
  { name: 'Jimmy Neesham', country: 'New Zealand', teams: ['PBKS'] },
  { name: 'Matt Henry', country: 'New Zealand', teams: ['PBKS'] },

  // ---- SRI LANKA ----
  { name: 'Lasith Malinga', country: 'Sri Lanka', teams: ['MI'] },
  { name: 'Mahela Jayawardene', country: 'Sri Lanka', teams: ['PBKS', 'DC'] },
  { name: 'Kumar Sangakkara', country: 'Sri Lanka', teams: ['PBKS', 'SRH'] },
  { name: 'Muttiah Muralitharan', country: 'Sri Lanka', teams: ['CSK', 'RCB'] },
  { name: 'Wanindu Hasaranga', country: 'Sri Lanka', teams: ['RCB', 'SRH', 'RR'] },
  { name: 'Matheesha Pathirana', country: 'Sri Lanka', teams: ['CSK'] },
  { name: 'Maheesh Theekshana', country: 'Sri Lanka', teams: ['CSK', 'RR'] },
  { name: 'Tillakaratne Dilshan', country: 'Sri Lanka', teams: ['DC', 'RCB'] },
  { name: 'Sanath Jayasuriya', country: 'Sri Lanka', teams: ['MI'] },
  { name: 'Angelo Mathews', country: 'Sri Lanka', teams: ['KKR', 'DC'] },
];

export const GRID_BOARDS: GridBoard[] = [
  {
    id: 1,
    title: 'Classic Trio Grid',
    subtitle: 'Match a player who represented both the IPL franchise and the country.',
    rows: ['CSK', 'MI', 'RCB'],
    cols: ['India', 'Australia', 'South Africa'],
  },
  {
    id: 2,
    title: 'Powerhouse Showdown',
    subtitle: 'Connect each franchise row with an overseas or Indian star from that country.',
    rows: ['KKR', 'SRH', 'DC'],
    cols: ['Australia', 'West Indies', 'England'],
  },
  {
    id: 3,
    title: 'Royal & Kings Grid',
    subtitle: 'Spot cricketers who crossed between these three franchises and nations.',
    rows: ['RR', 'PBKS', 'RCB'],
    cols: ['England', 'South Africa', 'New Zealand'],
  },
  {
    id: 4,
    title: 'Global Icons Grid',
    subtitle: 'Fill all nine squares without repeating a player.',
    rows: ['CSK', 'MI', 'KKR'],
    cols: ['India', 'West Indies', 'New Zealand'],
  },
];

/* ================================================================
 * MODE 3: MYSTERY SCORECARD (Verified Real IPL Match Scorecards)
 * ================================================================ */

export interface ScorecardBatterRow {
  name: string;
  dismissal: string;
  r: number;
  b: number;
  fours: number;
  sixes: number;
  sr: string;
  isHidden?: boolean;
}

export interface ScorecardBowlerRow {
  name: string;
  o: string;
  m: number;
  r: number;
  w: number;
  econ: string;
  isHidden?: boolean;
}

export interface MysteryScorecardQuestion {
  id: number;
  matchTitle: string;
  matchMeta: string;
  inningsTitle: string;
  totalLine: string;
  kind: 'batting' | 'bowling';
  batterRows?: ScorecardBatterRow[];
  bowlerRows?: ScorecardBowlerRow[];
  questionPrompt: string;
  correctPlayer: string;
  options: string[];
  explanation: string;
}

export const MYSTERY_SCORECARDS: MysteryScorecardQuestion[] = [
  {
    id: 1,
    matchTitle: 'RCB vs Pune Warriors India',
    matchMeta: 'IPL 2013 · M. Chinnaswamy Stadium · Apr 23, 2013',
    inningsTitle: 'Royal Challengers Bangalore Innings',
    totalLine: '263 / 5 (20.0 overs)',
    kind: 'batting',
    batterRows: [
      { name: 'Chris Gayle', dismissal: 'not out', r: 175, b: 66, fours: 13, sixes: 17, sr: '265.15' },
      { name: 'Tillakaratne Dilshan', dismissal: 'c Murtaza b Wright', r: 33, b: 36, fours: 5, sixes: 0, sr: '91.66' },
      { name: 'Virat Kohli', dismissal: 'run out (Dinda)', r: 11, b: 9, fours: 0, sixes: 1, sr: '122.22' },
      { name: '???', dismissal: 'c Manhas b Marsh', r: 31, b: 8, fours: 3, sixes: 3, sr: '387.50', isHidden: true },
      { name: 'Saurabh Tiwary', dismissal: 'c Marsh b Dinda', r: 2, b: 2, fours: 0, sixes: 0, sr: '100.00' },
    ],
    questionPrompt: 'Who played this outrageous 31 off 8 balls cameo alongside Chris Gayle’s 175*?',
    correctPlayer: 'AB de Villiers',
    options: ['AB de Villiers', 'Dinesh Karthik', 'Glenn Maxwell', 'Daniel Vettori'],
    explanation: 'AB de Villiers blasted 3 fours and 3 sixes in 8 balls (SR 387.50) to push RCB to 263/5.',
  },
  {
    id: 2,
    matchTitle: 'IPL 2016 Final · SRH vs RCB',
    matchMeta: 'IPL 2016 Final · M. Chinnaswamy Stadium · May 29, 2016',
    inningsTitle: 'Sunrisers Hyderabad Innings',
    totalLine: '208 / 7 (20.0 overs)',
    kind: 'batting',
    batterRows: [
      { name: 'David Warner (c)', dismissal: 'c Abdulla b Aravind', r: 69, b: 38, fours: 8, sixes: 3, sr: '181.58' },
      { name: 'Shikhar Dhawan', dismissal: 'c Jordan b Chahal', r: 28, b: 25, fours: 3, sixes: 1, sr: '112.00' },
      { name: 'Yuvraj Singh', dismissal: 'c Watson b Jordan', r: 38, b: 23, fours: 4, sixes: 2, sr: '165.22' },
      { name: '???', dismissal: 'not out', r: 39, b: 15, fours: 3, sixes: 4, sr: '260.00', isHidden: true },
      { name: 'Naman Ojha (wk)', dismissal: 'run out (Watson)', r: 7, b: 4, fours: 1, sixes: 0, sr: '175.00' },
    ],
    questionPrompt: 'Which SRH finisher smashed 39* off 15 balls and won Player of the Match in the 2016 Final?',
    correctPlayer: 'Ben Cutting',
    options: ['Ben Cutting', 'Moises Henriques', 'Deepak Hooda', 'Kane Williamson'],
    explanation: 'Ben Cutting hammered 39* off 15 (including a 117m six off Watson) and took 2/35 in SRH’s 8-run win.',
  },
  {
    id: 3,
    matchTitle: 'IPL 2019 Final · MI vs CSK',
    matchMeta: 'IPL 2019 Final · Hyderabad · May 12, 2019',
    inningsTitle: 'Mumbai Indians Bowling vs CSK (148/7)',
    totalLine: 'Result: MI won by 1 run',
    kind: 'bowling',
    bowlerRows: [
      { name: 'Mitchell McClenaghan', o: '4.0', m: 0, r: 24, w: 0, econ: '6.00' },
      { name: '???', o: '4.0', m: 0, r: 14, w: 2, econ: '3.50', isHidden: true },
      { name: 'Krunal Pandya', o: '3.0', m: 0, r: 39, w: 1, econ: '13.00' },
      { name: 'Rahul Chahar', o: '4.0', m: 0, r: 14, w: 1, econ: '3.50' },
      { name: 'Lasith Malinga', o: '4.0', m: 0, r: 49, w: 1, econ: '12.25' },
    ],
    questionPrompt: 'Which MI bowler returned 2/14 in 4 overs to earn Player of the Match in the 2019 Final?',
    correctPlayer: 'Jasprit Bumrah',
    options: ['Jasprit Bumrah', 'Trent Boult', 'Hardik Pandya', 'Jayant Yadav'],
    explanation: 'Jasprit Bumrah conceded just 14 runs in 4 overs and picked up two key wickets in the 1-run thriller.',
  },
  {
    id: 4,
    matchTitle: 'IPL 2014 Final · KXIP vs KKR',
    matchMeta: 'IPL 2014 Final · Bengaluru · Jun 1, 2014',
    inningsTitle: 'Kings XI Punjab Innings',
    totalLine: '199 / 4 (20.0 overs)',
    kind: 'batting',
    batterRows: [
      { name: 'Virender Sehwag', dismissal: 'c Gambhir b Umesh', r: 7, b: 10, fours: 1, sixes: 0, sr: '70.00' },
      { name: 'Manan Vohra', dismissal: 'c & b Chawla', r: 67, b: 52, fours: 6, sixes: 2, sr: '128.85' },
      { name: 'George Bailey (c)', dismissal: 'b Narine', r: 1, b: 2, fours: 0, sixes: 0, sr: '50.00' },
      { name: '???', dismissal: 'not out', r: 115, b: 55, fours: 10, sixes: 8, sr: '209.09', isHidden: true },
      { name: 'Glenn Maxwell', dismissal: 'c Morkel b Chawla', r: 0, b: 1, fours: 0, sixes: 0, sr: '0.00' },
    ],
    questionPrompt: 'Who scored the very first century in an IPL Final (115* off 55 balls)?',
    correctPlayer: 'Wriddhiman Saha',
    options: ['Wriddhiman Saha', 'David Miller', 'Murali Vijay', 'Manish Pandey'],
    explanation: 'Saha hit 10 fours and 8 sixes for KXIP in 2014, though KKR chased down 200 in 19.3 overs.',
  },
  {
    id: 5,
    matchTitle: 'IPL 2023 Final · CSK vs GT',
    matchMeta: 'IPL 2023 Final · Ahmedabad · May 29, 2023',
    inningsTitle: 'Gujarat Titans Innings',
    totalLine: '214 / 4 (20.0 overs)',
    kind: 'batting',
    batterRows: [
      { name: 'Wriddhiman Saha', dismissal: 'c Dhoni b Chahar', r: 54, b: 39, fours: 5, sixes: 1, sr: '138.46' },
      { name: 'Shubman Gill', dismissal: 'st Dhoni b Jadeja', r: 39, b: 20, fours: 7, sixes: 0, sr: '195.00' },
      { name: '???', dismissal: 'lbw b Pathirana', r: 96, b: 47, fours: 8, sixes: 6, sr: '204.26', isHidden: true },
      { name: 'Hardik Pandya (c)', dismissal: 'not out', r: 21, b: 12, fours: 0, sixes: 2, sr: '175.00' },
      { name: 'Rashid Khan', dismissal: 'c Gaikwad b Pathirana', r: 0, b: 2, fours: 0, sixes: 0, sr: '0.00' },
    ],
    questionPrompt: 'Which Gujarat Titans left-hander hammered 96 off 47 balls in the IPL 2023 Final?',
    correctPlayer: 'Sai Sudharsan',
    options: ['Sai Sudharsan', 'David Miller', 'Vijay Shankar', 'Rahul Tewatia'],
    explanation: 'Sai Sudharsan fell just 4 runs shy of a century in the highest-scoring first innings in an IPL Final.',
  },
  {
    id: 6,
    matchTitle: 'IPL 2017 Final · MI vs RPS',
    matchMeta: 'IPL 2017 Final · Hyderabad · May 21, 2017',
    inningsTitle: 'Mumbai Indians Bowling vs RPS (128/6)',
    totalLine: 'Result: MI won by 1 run',
    kind: 'bowling',
    bowlerRows: [
      { name: '???', o: '4.0', m: 0, r: 26, w: 3, econ: '6.50', isHidden: true },
      { name: 'Lasith Malinga', o: '4.0', m: 0, r: 21, w: 0, econ: '5.25' },
      { name: 'Jasprit Bumrah', o: '4.0', m: 0, r: 26, w: 2, econ: '6.50' },
      { name: 'Krunal Pandya', o: '4.0', m: 0, r: 20, w: 0, econ: '5.00' },
      { name: 'Hardik Pandya', o: '1.0', m: 0, r: 2, w: 0, econ: '2.00' },
    ],
    questionPrompt: 'Which Australian pacer took 3/26 and defended 11 runs in the final over of the 2017 Final?',
    correctPlayer: 'Mitchell Johnson',
    options: ['Mitchell Johnson', 'Mitchell McClenaghan', 'Tim Southee', 'Nathan Coulter-Nile'],
    explanation: 'Mitchell Johnson dismissed Rahane, Tiwary, and Smith in a dramatic final over to seal MI’s 1-run win.',
  },
  {
    id: 7,
    matchTitle: 'IPL Opening Match · KKR vs RCB',
    matchMeta: 'IPL 2008 Opener · Bengaluru · Apr 18, 2008',
    inningsTitle: 'KKR Bowling vs RCB (82 all out)',
    totalLine: 'Result: KKR won by 140 runs',
    kind: 'bowling',
    bowlerRows: [
      { name: 'Ishant Sharma', o: '3.0', m: 0, r: 7, w: 1, econ: '2.33' },
      { name: 'Ashok Dinda', o: '3.0', m: 0, r: 9, w: 2, econ: '3.00' },
      { name: '???', o: '3.0', m: 0, r: 25, w: 3, econ: '8.33', isHidden: true },
      { name: 'Sourav Ganguly', o: '3.0', m: 0, r: 20, w: 2, econ: '6.66' },
      { name: 'Laxmi Shukla', o: '1.1', m: 0, r: 3, w: 1, econ: '2.57' },
    ],
    questionPrompt: 'Who took 3/25 for KKR in the very first IPL match in history (dismissing Jaffer, White & Akhil)?',
    correctPlayer: 'Ajit Agarkar',
    options: ['Ajit Agarkar', 'Umar Gul', 'Murali Kartik', 'Iqbal Abdulla'],
    explanation: 'Ajit Agarkar topped the wicket column as RCB collapsed to 82 chasing McCullum’s 158*.',
  },
  {
    id: 8,
    matchTitle: 'IPL 2018 Final · CSK vs SRH',
    matchMeta: 'IPL 2018 Final · Wankhede Stadium · May 27, 2018',
    inningsTitle: 'Chennai Super Kings Innings',
    totalLine: '181 / 2 (18.3 overs)',
    kind: 'batting',
    batterRows: [
      { name: '???', dismissal: 'not out', r: 117, b: 57, fours: 11, sixes: 8, sr: '205.26', isHidden: true },
      { name: 'Faf du Plessis', dismissal: 'c & b Brathwaite', r: 10, b: 11, fours: 1, sixes: 0, sr: '90.90' },
      { name: 'Suresh Raina', dismissal: 'c Shakib b Brathwaite', r: 32, b: 24, fours: 3, sixes: 1, sr: '133.33' },
      { name: 'Ambati Rayudu', dismissal: 'not out', r: 16, b: 19, fours: 1, sixes: 0, sr: '84.21' },
    ],
    questionPrompt: 'Who started 0 off 10 balls before exploding to 117* off 57 in the IPL 2018 Final?',
    correctPlayer: 'Shane Watson',
    options: ['Shane Watson', 'Ambati Rayudu', 'MS Dhoni', 'Murali Vijay'],
    explanation: 'Shane Watson punished SRH with 11 fours and 8 sixes to power CSK to their third IPL title.',
  },
];
