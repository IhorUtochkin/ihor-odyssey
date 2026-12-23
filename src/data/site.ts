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
  // counted from `missions` below: every 'Deployed' and 'In flight' mission shows up here by itself
  fleet: { label: 'Projects' },
  languages: { label: 'Languages', human: ['EN', 'UK', 'RU', 'BG'], code: ['C#', 'TS', 'JS', 'SQL', 'Kotlin', 'Python', 'C++', 'Java'] },
  degree: { start: '2024-09-01', end: '2028-05-31', label: 'BSc (Hons) degree', note: 'Graduating May 2028' },
  crew: { value: '04', label: 'Team I lead', note: 'Project 300' },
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

export type MissionStatus = 'Deployed' | 'In flight' | 'Planned' | 'Concept' | 'Retired';

export const missions: {
  code: string;
  name: string;
  short?: string; // a short name for small places (the Telemetry chips)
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
  caseStudy?: 'lumen' | 'futurecast' | 'p300' | 'asw' | 'aegis'; // a full case study page (see src/data/lumen.ts, futurecast.ts; aegis.ts is a research page)
  research?: boolean; // part of the Research & experiments collection (its own filter in Missions)
}[] = [
  {
    code: 'FC-01',
    notes: [
      'One web app replaces a pile of spreadsheets',
      'Projects, people, leave, time, bookings, finance and reports in one place',
      'Role-based access, checked on the server, with private fields kept private',
      'Every change logged: who, what and when',
      'One deploy ships everything; database updates apply by themselves',
      'A SharePoint quality site, scripted and built around one actions list',
    ],
    world: 'ocean',
    emblem: 'futurecast',
    name: 'Future Cast production system',
    short: 'Future Cast',
    kind: 'Professional',
    status: 'Deployed',
    disc: ['software'],
    year: '2026',
    text: 'A production system for HR, projects, finance and reporting that replaced a pile of spreadsheets. I designed and built it alone, from the database to the React screens, deployed it on Azure, and set up the company’s SharePoint quality site.',
    stack: ['ASP.NET Core', 'EF Core', 'SQL Server', 'React', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'TanStack Query', 'Azure', 'SharePoint', 'PowerShell (PnP)'],
    caseStudy: 'futurecast',
  },
  {
    code: 'AEG',
    notes: [
      'One 0.30 m/s push, ten minutes in, opened a 125 m pass to 1.38 km',
      'The price: 5.46 km from the old path 100 minutes later',
      '54 alternatives, each flown in its own calculation; 8 clear the target',
      'Two reference cases stay unresolved, and the page says why',
      'Basilisk does the physics; Unity lets me change an input and run it again',
    ],
    world: 'earth',
    emblem: 'aegis',
    name: 'Project AEGIS',
    short: 'AEGIS',
    kind: 'Research & experiments',
    status: 'In flight',
    disc: ['aero', 'math', 'software'],
    year: '2026',
    text: 'I gave a simulated satellite three possible times for one manoeuvre. Its closest pass went from 125 metres to 1.38 kilometres. By the end it was 5.46 kilometres from where it would have been. AEGIS lets me test that choice again.',
    stack: ['Basilisk', 'Python', 'Unity', 'C#', 'NumPy', 'SciPy'],
    research: true,
    caseStudy: 'aegis',
  },
  {
    code: 'ASW',
    notes: [
      'The whole world is made from code: no models, no textures, no downloaded art',
      'The sky uses your local time, so the site looks different in the morning and at night',
      'A recruiter can skip the game: “Browse sections instead” and the dock open everything straight away',
      'I can edit all the text and photos from the browser, with a draft and a publish button',
      'The big upgrade was planned with Claude and built with Claude Code, one checked pull request at a time',
    ],
    world: 'earth',
    emblem: 'asw',
    name: 'A Small World',
    kind: 'Previous portfolio',
    status: 'Deployed',
    disc: ['games', 'software'],
    year: 'Jul–Dec 2026',
    text: 'My first real portfolio: a tiny 3D planet you walk around. Every building opens a part of my work, and flowers grow where you walk.',
    stack: ['React', 'TypeScript', 'Vite', 'Three.js', 'React Three Fiber', 'Custom shaders (GLSL)', 'Post-processing', 'Zustand', 'Cloudflare Pages', 'Pages Functions', 'Workers KV', 'Resend', 'Web Audio', 'Playwright', 'Claude Code'],
    link: 'https://ihorutochkin.pages.dev',
    caseStudy: 'asw',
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
    code: 'P300',
    notes: [
      'Four-person team, and I lead it',
      'Only the server moves heroes and deals damage',
      'One small message per shot, and every screen flies its own arrow',
      'Units are built from small parts, so a new one is quick to add',
      'Tested with two players so far. The goal is 3v3 and 5v5',
    ],
    world: 'desert',
    emblem: 'p300',
    name: 'Project 300: a multiplayer arena game',
    short: 'Project 300',
    kind: 'Team lead · 4 people',
    status: 'In flight',
    disc: ['games', 'software'],
    year: '2026–2027',
    text: 'A MOBA made in Unity by four students. I lead the team and build the networking: players ask, the server decides, and everyone sees the same fight.',
    stack: ['Unity 6', 'C#', 'Netcode for GameObjects', 'Cinemachine', 'NavMesh', 'Input System', 'Addressables', 'ASP.NET Core', 'Entity Framework Core', 'PostgreSQL', 'Git and GitHub', 'Excalidraw'],
    caseStudy: 'p300',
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
    research: true,
    flagship: true,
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
