import type { Emblem } from '../lib/emblems';
import { ver } from '../lib/ver';
// ─────────────────────────────────────────────────────────────
//  All site content lives here. Edit this file to change text.
// ─────────────────────────────────────────────────────────────

export const person = {
  name: 'Ihor Utochkin',
  first: 'Ihor',
  last: 'Utochkin',
  email: 'utochkinihor@gmail.com',
  // TODO: put your real profile links here
  linkedin: '#',
  github: '#',
  cvUrl: '#', // e.g. '/Ihor_Utochkin_CV.pdf' after you add it to /public
  location: 'Sligo, Ireland',
  coords: '54.2766° N · 8.4761° W',
  timezone: 'Europe/Dublin',
  status: 'Seeking 2027 internships · open to relocation',
  roles: [
    'software engineering',
    'AI & machine learning',
    'applied mathematics',
    'aerospace',
    'game development',
    'photography',
  ],
};

// `label` is the themed name; `plain` is the plain-English meaning for recruiters.
export const nav = [
  { id: 'origin', label: 'Origin', plain: 'About me' },
  { id: 'missions', label: 'Missions', plain: 'Projects' },
  { id: 'disciplines', label: 'Disciplines', plain: 'Skills' },
  { id: 'log', label: 'Flight log', plain: 'Experience' },
  { id: 'trajectory', label: 'Trajectory', plain: 'Goals' },
  { id: 'comms', label: 'Contact', plain: 'Get in touch' },
];

export const chapters: Record<string, { num: string; label: string; plain: string }> = {
  origin: { num: 'I', label: 'Origin', plain: 'About me' },
  missions: { num: 'II', label: 'Missions', plain: 'Projects' },
  disciplines: { num: 'III', label: 'Disciplines', plain: 'Skills' },
  log: { num: 'IV', label: 'Flight log', plain: 'Experience' },
  trajectory: { num: 'V', label: 'Trajectory', plain: 'Goals & roadmap' },
  'off-duty': { num: 'VI', label: 'Off duty', plain: 'Hobbies' },
  comms: { num: 'VII', label: 'Contact', plain: 'Get in touch' },
};

export const manifesto =
  'I started out building games. Somewhere between a pathfinding algorithm and a linear algebra lecture, I noticed the games were never the point — the systems underneath them were. Today I ship production software, study the mathematics of machine learning, and point everything I learn at one horizon: intelligent systems that think, decide and, one day, fly.';

// Origin "flight console": four instruments. Degree progress is calculated live.
export const telemetry = {
  production: { value: '01', label: 'Production system, built solo', note: 'Future Cast · on Azure' },
  languages: { human: ['EN', 'UK', 'RU', 'BG'], code: ['C#', 'TS', 'JS', 'SQL', 'Kotlin', 'Python', 'C++', 'Java'] },
  degree: { start: '2024-09-01', end: '2028-05-31', label: 'BSc (Hons) progress', note: 'Graduating May 2028' },
  crew: { value: '04', label: 'Engineers on the team I lead', note: 'Project 300' },
};

// "Now": what you are doing this month. Update it (or edit it in /#admin) every few weeks.
export const now = {
  updated: 'December 2026',
  items: [
    { k: 'Leading', v: 'Project 300 — a four-person multiplayer MOBA in Unity' },
    { k: 'Shipping', v: 'Future Cast production system — solo, on Azure' },
    { k: 'Studying', v: 'CS50 AI with Python and mathematics for machine learning' },
    { k: 'Training', v: 'Goju-ryu karate and Brazilian Jiu-Jitsu' },
  ],
};

export const toolkit = [
  { group: 'Languages', items: ['C#', 'TypeScript', 'JavaScript', 'SQL', 'Kotlin', 'Python', 'C++', 'Java'] },
  { group: 'Frameworks & engines', items: ['ASP.NET Core', 'EF Core', 'React', 'Jetpack Compose', 'Unity', 'Unreal Engine'] },
  { group: 'Cloud, data & tools', items: ['Azure', 'SQL Server', 'Git', 'GitHub', 'Blender'] },
  { group: 'Foundations', items: ['Data structures', 'Algorithms', 'OOP', 'Linear algebra', 'Probability'] },
];

// Your photo for the crew card in "Origin / About me".
// The file is public/photos/crew.jpg (1200 × 1500, quality 92, cut from the full-size original).
export const crew = {
  photo: ver('photos/crew.jpg'),
  callsign: 'UTOCHKIN-01',
  role: 'Software engineer',
  base: 'Sligo, Ireland',
};


export const disciplines = [
  {
    key: 'software',
    title: 'Software engineering',
    line: 'Production systems, from database schema to cloud deployment.',
    body: 'Sole developer of a live management system at Future Cast — architecture, data models, APIs, front end and Azure deployment.',
    tags: ['ASP.NET Core', 'EF Core', 'React', 'TypeScript', 'SQL Server', 'Azure'],
  },
  {
    key: 'ai',
    title: 'AI & machine learning',
    line: 'Learning how machines learn — and how to make them decide well.',
    body: 'Working through CS50 AI and Harvard ML with Python, building search, analytics and prediction systems on the way to a Master’s.',
    tags: ['Python', 'Search & planning', 'Predictive modelling', 'Data analytics'],
  },
  {
    key: 'math',
    title: 'Applied mathematics',
    line: 'The language underneath everything else on this page.',
    body: 'Mathematics I–IV at ATU, plus DeepLearning.AI’s Mathematics for ML: linear algebra, calculus and probability, each paired with a build.',
    tags: ['Linear algebra', 'Calculus', 'Probability', 'Numerical computing'],
  },
  {
    key: 'aero',
    title: 'Aerospace',
    line: 'The direction my eyes go when I stop looking at a screen.',
    body: 'Explored seriously as a Master’s route. I bring that curiosity into autonomy, simulation and decision-making under uncertainty.',
    tags: ['Autonomy', 'Simulation', 'Flight dynamics (interest)', 'Control (interest)'],
  },
  {
    key: 'games',
    title: 'Game development',
    line: 'Where it all started — and still the best playground for systems.',
    body: 'Leading a four-person multiplayer game in Unity with server-side replication. Also Unreal, Blender and pixel art.',
    tags: ['Unity', 'C#', 'Netcode for GameObjects', 'Unreal Engine', 'Blender'],
  },
  {
    key: 'photo',
    title: 'Photography',
    line: 'Light, framing and patience — the same skills, a different lens.',
    body: 'Professional shoots in my free time, and the go-to photographer for Future Cast when a quick shoot and edit is needed.',
    tags: ['Portrait', 'Events', 'Editing', 'Composition'],
  },
];

export type MissionStatus = 'Deployed' | 'In flight' | 'Planned' | 'Concept';

export const missions: {
  code: string;
  name: string;
  kind: string;
  status: MissionStatus;
  disc: string[];
  year: string;
  text: string;
  stack: string[];
  flagship?: boolean;
  link?: string;
  notes?: string[];
  world?: 'ocean' | 'gas' | 'desert' | 'forest' | 'ice' | 'data' | 'lava' | 'crystal' | 'earth' | 'bloom'; // the planet on the patch
  // Case study (optional). Shown on the mission page. Write it in your own words.
  story?: { problem: string; role: string; approach: string; result: string; learned: string };
  // Screenshots / video stills (optional): files in /public/media, e.g. { src: 'media/fc-dashboard.jpg', caption: 'Dashboard' }.
  // Empty slots can also be filled from /#admin.
  media?: { src: string; caption: string }[];
  repo?: string;
  emblem?: Emblem; // a custom badge instead of the planet (src/lib/emblems.ts). Remove it and the planet comes back.
  caseStudy?: 'lumen'; // a full case study page (see src/data/lumen.ts)
}[] = [
  {
    code: 'FC-01',
    notes: ['Designed SQL Server data models for HR, projects and reporting', 'Built the back end with ASP.NET Core and EF Core services', 'Developed React and TypeScript interfaces from stakeholder feedback', 'Deployed and maintain the system on Azure — as the sole developer'],
    world: 'ocean',
    name: 'Future Cast production system',
    kind: 'Professional',
    status: 'Deployed',
    disc: ['software'],
    year: '2026',
    text: 'A production management platform for HR, projects and reporting. I designed and built it alone — SQL Server models, ASP.NET Core and EF Core services, a React interface shaped with stakeholders — and deployed it on Azure.',
    stack: ['ASP.NET Core', 'EF Core', 'SQL Server', 'React', 'TypeScript', 'Azure'],
    // DRAFT — check every line and make it yours.
    story: {
      problem: 'Future Cast ran HR, projects and reporting across separate tools and spreadsheets. The team needed one system that matched how the company actually works.',
      role: 'Sole developer, end to end: requirements with stakeholders, data model, back end, front end, deployment and maintenance.',
      approach: 'SQL Server models first, then ASP.NET Core and EF Core services on top. The React and TypeScript interface was shaped in short feedback rounds with the people who use it.',
      result: 'Live in production on Azure. I keep maintaining it and ship new features as the company’s needs change.',
      learned: 'How to own a real system: talk to users early, keep the data model clean, and treat deployment and maintenance as part of the product.',
    },
  },
  {
    code: 'ODY',
    notes: ['Literature review and choosing a research supervisor', 'Formulating the research question and hypothesis', 'Methodology and experimental design', 'System implementation and model development', 'Controlled experiments against baselines, then statistical evaluation', 'Scientific report aimed at a conference or journal'],
    world: 'gas',
    name: 'Project Odyssey',
    kind: 'Flagship research',
    status: 'Planned',
    disc: ['ai', 'aero', 'math'],
    year: '2027–28',
    text: 'Intelligent autonomous decision-making under uncertainty. A full research cycle: literature review, hypothesis, controlled experiments against baselines, statistical evaluation and a paper aimed at a conference or journal.',
    stack: ['Python', 'Reinforcement learning', 'Probabilistic models', 'Experiment design'],
    flagship: true,
  },
  {
    code: 'P300',
    notes: ['Leading a four-person team as Year 3 project lead', 'Server replication with Netcode for GameObjects', 'Server and client both simulate; the server verifies they agree', 'Designed to stay free to play online, with no player-count limit'],
    world: 'desert',
    name: 'Project 300 — multiplayer arena',
    kind: 'Team lead · 4 people',
    status: 'In flight',
    disc: ['games', 'software'],
    year: '2026',
    text: 'A competitive multiplayer game in Unity. I lead the team and built server replication with Netcode for GameObjects, where server and client both simulate and the server verifies they agree.',
    stack: ['Unity', 'C#', 'Netcode for GameObjects'],
    // DRAFT — check every line and make it yours.
    story: {
      problem: 'A competitive multiplayer game must feel instant for every player, but stay fair: no client should be able to decide the outcome alone.',
      role: 'Project lead of a four-person team (Year 3 thesis project) and the engineer behind networking and replication.',
      approach: 'Server-authoritative design with Netcode for GameObjects. Server and clients both simulate; the server verifies that they agree and corrects them when they do not.',
      result: 'In development. Core replication works; the aim is a game that stays free to play online with no player-count limit.',
      learned: 'Leading people is its own engineering problem: clear ownership, small milestones and honest stand-ups matter as much as code.',
    },
  },
  {
    code: 'HWT',
    notes: ['Seven screens, in portrait and landscape, light and dark', 'Check in with one tap, or add a photo, a mood and a note', 'Walking habits fill themselves in from the step counter', 'One reminder a day, and only if something’s still open', '216 automated tests, all passing'],
    world: 'forest',
    emblem: 'lumen',
    name: 'Lumen',
    kind: 'Android app · university project',
    status: 'In flight',
    disc: ['software'],
    year: '2026',
    text: 'Lumen is a habit tracker with a little firefly called Lumi living inside it. The more habits you keep, the brighter Lumi glows.',
    stack: ['Kotlin', 'Jetpack Compose', 'Material 3', 'Room', 'CameraX', 'WorkManager', 'Figma'],
    repo: 'https://github.com/IhorUtochkin/Lumen',
    caseStudy: 'lumen', // full case study: src/data/lumen.ts
  },
  {
    code: 'PTH',
    notes: ['Planned after Harvard CS50 AI with Python', 'Interactive maps where you watch search algorithms think', 'Compare A*, BFS and other strategies side by side'],
    world: 'ice',
    name: 'Pathfinder',
    kind: 'AI build',
    status: 'Planned',
    disc: ['ai'],
    year: '2027',
    text: 'An interactive simulator for intelligent navigation and search algorithms — watch A*, BFS and friends reason through a map.',
    stack: ['Python', 'Search', 'Visualisation'],
  },
  {
    code: 'TLM',
    notes: ['Planned after Introduction to Data Science with Python', 'Generate flight-like telemetry from a simulation', 'Clean, analyse and forecast it with predictive models'],
    world: 'data',
    name: 'Telemetry',
    kind: 'Data build',
    status: 'Planned',
    disc: ['ai', 'aero'],
    year: '2027',
    text: 'Simulation data analytics and predictive modelling: generate flight-like telemetry, clean it, and forecast what happens next.',
    stack: ['Python', 'pandas', 'Modelling'],
  },
  {
    code: 'SNT',
    notes: ['Planned after Harvard\'s Machine Learning and AI with Python', 'End-to-end: dataset, features, model, evaluation', 'A risk prediction system with honest metrics'],
    world: 'lava',
    name: 'Sentinel',
    kind: 'ML build',
    status: 'Planned',
    disc: ['ai'],
    year: '2027',
    text: 'A machine-learning risk prediction system, built end to end from dataset to evaluated model.',
    stack: ['Python', 'scikit-learn', 'Evaluation'],
  },
  {
    code: 'AXM',
    notes: ['Each build pairs with a DeepLearning.AI mathematics course', 'Axiom I — linear algebra and numerical computing', 'Axiom II — calculus and numerical optimisation', 'Axiom III — probability and uncertainty modelling'],
    world: 'crystal',
    name: 'Axiom I · II · III',
    kind: 'Mathematics builds',
    status: 'Planned',
    disc: ['math', 'ai'],
    year: '2027',
    text: 'Three builds that turn maths into code: linear algebra and numerical computing, calculus and numerical optimisation, probability and uncertainty modelling.',
    stack: ['Python', 'NumPy', 'Optimisation'],
  },
  {
    code: 'ASW',
    notes: ['My previous portfolio, still live', 'A small procedural 3D planet you can walk around', 'Procedural assets only — no imported models'],
    world: 'earth',
    name: 'A Small World',
    kind: 'Previous portfolio',
    status: 'Deployed',
    disc: ['games', 'software'],
    year: '2025',
    text: 'My earlier portfolio: a small procedural 3D planet you can walk around.',
    stack: ['Three.js', 'Procedural 3D'],
    link: 'https://ihorutochkin.pages.dev',
  },
  {
    code: 'KND',
    notes: ['A long-term personal game project', 'The only objective: leave the world a little better than you found it', 'The spirit of this whole site comes from it'],
    world: 'bloom',
    name: 'Kindness Simulator',
    kind: 'Long-term game',
    status: 'Concept',
    disc: ['games'],
    year: '∞',
    text: 'A game where your only objective is to leave the world a little better than you found it.',
    stack: ['Game design'],
  },
];

export const log = [
  {
    slug: 'future-cast',
    when: 'Apr 2026 — now',
    notes: ['Sole developer of a production management system, from architecture to deployment on Azure', 'Built SQL Server data models and ASP.NET Core / EF Core services for HR, projects and reporting', 'Developed React and TypeScript interfaces based on stakeholder requirements and feedback', 'Also the go-to photographer for quick shoots and edits'],
    role: 'Software Development Engineer Intern',
    org: 'Future Cast R&D Centre · Ireland',
    text: 'Sole developer of a production management system, from architecture to deployment on Azure.',
  },
  {
    slug: 'atu',
    when: 'Sep 2024 — May 2028',
    notes: ['BSc (Hons) in Computing in Software Development (Level 8), expected May 2028', 'BSc in Computing in Games Development (Level 7), expected May 2027', 'Coursework: Mathematics I–IV, Data Structures and Algorithms, OOP, Software Quality and Testing, Database Technology', 'Upcoming: AI, Machine Learning, Data Analytics, Advanced Programming, Cloud and Secure Software Development', 'Student Senator, Faculty of Science representative and Student Ambassador'],
    role: 'BSc (Hons) Computing in Software Development',
    org: 'Atlantic Technological University · Sligo',
    text: 'Level 8 honours, with a Level 7 BSc in Games Development in May 2027. Student Senator, Faculty of Science representative and Student Ambassador.',
  },
  {
    slug: 'vitalis',
    when: 'Jan — Feb 2024',
    notes: ['Erasmus+ international placement in Germany', 'Created pixel art, Blender 3D models and digital assets'],
    role: 'Graphic Design Intern (Erasmus+)',
    org: 'Vitalis · Germany',
    text: 'Pixel art, Blender 3D models and digital assets during an international placement.',
  },
  {
    slug: 'telus',
    when: 'Feb 2022 — Jan 2023',
    notes: ['Supported players of Epic Games Store, Fortnite and Rocket League', 'Resolved issues while meeting performance targets'],
    role: 'Technical Support Agent',
    org: 'TELUS International · Bulgaria',
    text: 'Solved Epic Games Store, Fortnite and Rocket League issues while meeting performance targets.',
  },
];

export const trajectory = [
  {
    when: 'Now',
    title: 'Foundations',
    here: true,
    items: ['Year 3, BSc at ATU Sligo', 'Harvard CS50 AI with Python', 'DeepLearning.AI — Mathematics for ML (in progress)'],
  },
  {
    when: '2027',
    title: 'Three parallel tracks',
    items: [
      'AI & ML: Pathfinder → Telemetry → Sentinel, HarvardX certificate',
      'Mathematics: Axiom I → II → III, DeepLearning.AI specialization',
      'ATU: Year 4 Honours — AI, ML, data analytics, advanced programming',
    ],
  },
  {
    when: '2027 — 28',
    title: 'Research',
    items: ['Literature review and supervisor', 'Project Odyssey: experiments against baselines', 'Paper for a conference or journal'],
  },
  {
    when: '2028',
    title: 'First-class honours',
    items: ['Project Horizon research portfolio', 'Reproducible work on GitHub', 'Academic recommendation letters'],
  },
  {
    when: '2028 →',
    title: 'Master’s in AI & ML',
    items: ['Graduate programme applications', 'Funding and scholarships', 'A research lab to call home'],
  },
];

// Dream destinations — edit freely. status: 'docked' | 'plotted' | 'scanning'
export const dreamJobs = [
  { org: 'Future Cast R&D', role: 'Software engineer', status: 'docked' },
  { org: 'Google DeepMind', role: 'Research engineer', status: 'plotted' },
  { org: 'European Space Agency', role: 'Autonomy & AI', status: 'plotted' },
  { org: 'NASA JPL', role: 'Flight software', status: 'scanning' },
  { org: 'SpaceX', role: 'Software engineer', status: 'scanning' },
  { org: 'Anywhere building things that fly and think', role: 'Whatever they need', status: 'scanning' },
];

export const strengths = [
  'Undefeated against Magnus Carlsen.',
  'Brown belt in Goju-ryu karate — code reviews stay very polite.',
  'Ships production software alone without panicking. Mostly.',
  'Speaks English, Ukrainian, Russian and Bulgarian.',
];

export const weaknesses = [
  'Cannot leave a scroll animation alone.',
  'Will reframe your photo before looking at it.',
  'Believes every problem is secretly a linear algebra problem.',
  'White belt in Brazilian Jiu-Jitsu — still tapping. A lot.',
];

// Photo albums: real photos in public/photos/<album>/. Each photo has a large file (<name>.jpg, up to 2560 px, quality 90)
// and a small one (<name>-s.jpg, up to 1080 px, quality 88) for covers and thumbnails. Full colour detail and the
// original colour profile are kept; GPS and camera data are removed.
// Each album shows its photos in the order listed; the first photo is the cover. `pos` moves the cover's crop.
// More photos of each session are in ~/Portfolio-V2/web-photos on Ihor's Mac.
export type AlbumPhoto = { src: string; small: string; w: number; h: number; alt: string };
export type Album = { slug: string; title: string; kind: string; place?: string; cover: number; pos: string; photos: AlbumPhoto[] };
const album = (slug: string, title: string, kind: string, pos: string, files: [string, number, number][]): Album => ({
  slug, title, kind, cover: 0, pos,
  photos: files.map(([f, w, h], k) => ({ src: ver(`photos/${slug}/${f}.jpg`), small: ver(`photos/${slug}/${f}-s.jpg`), w, h, alt: `${title}, photo ${k + 1} of ${files.length}` })),
});
export const albums: Album[] = [
  album('marta', 'Marta', 'Portrait session', '50% 35%', [['marta-06', 2560, 1707], ['marta-05', 2560, 1707], ['marta-03', 2560, 1707], ['marta-12', 2560, 1707], ['marta-09', 2560, 1707], ['marta-08', 2560, 1707], ['marta-04', 2560, 1707], ['marta-13', 2560, 1707], ['marta-01', 2560, 1707], ['marta-11', 2560, 1707]]),
  album('patrick-liza', 'Patrick & Liza', 'Couple session', '50% 40%', [['patrick-liza-06', 2560, 1920], ['patrick-liza-07', 2560, 1920], ['patrick-liza-04', 1707, 2560], ['patrick-liza-08', 2560, 1920], ['patrick-liza-03', 2560, 1707], ['patrick-liza-09', 2560, 1707], ['patrick-liza-10', 2560, 1440], ['patrick-liza-01', 2560, 1707], ['patrick-liza-02', 2560, 1707], ['patrick-liza-05', 1920, 2560]]),
  album('valerii-yuliia', 'Valerii & Yuliia', 'Couple session', '62% 45%', [['valerii-yuliia-08', 2560, 1707], ['valerii-yuliia-03', 2560, 1707], ['valerii-yuliia-01', 2560, 1707], ['valerii-yuliia-05', 2560, 1707], ['valerii-yuliia-07', 2560, 1707], ['valerii-yuliia-06', 2560, 1707], ['valerii-yuliia-13', 2560, 1707], ['valerii-yuliia-15', 2560, 1707], ['valerii-yuliia-11', 2560, 1707], ['valerii-yuliia-09', 2560, 1707]]),
  album('volleyball', 'Volleyball Club', 'Sport', '50% 40%', [['volleyball-11', 1707, 2560], ['volleyball-10', 1920, 2560], ['volleyball-02', 1920, 2560], ['volleyball-05', 1920, 2560], ['volleyball-15', 1920, 2560], ['volleyball-07', 1920, 2560], ['volleyball-09', 2560, 1707], ['volleyball-14', 1920, 2560], ['volleyball-13', 1920, 2560], ['volleyball-06', 1920, 2560]]),
  album('prague', 'Prague', 'Street & architecture', '50% 50%', [['prague-05', 1920, 2560], ['prague-06', 1920, 2560], ['prague-02', 1920, 2560], ['prague-04', 1920, 2560], ['prague-03', 1920, 2560], ['prague-07', 1920, 2560], ['prague-01', 1920, 2560]]),
];
