// ───────────────────────────────────────────────────────────
//  Project AEGIS (mission AEG): the research page.
//  Text: Ihor's own words from AEGIS_Portfolio_Content (AEGIS_Case_Study.docx, AEGIS_Project_Card.docx,
//  Asset_Index.docx). Pictures: public/media/aegis/. Screenshots are lossless WebP made from the original
//  PNGs; diagrams, wireframes, charts and formulas are the original SVGs. Charts and formulas have a day
//  (-light) and a night (-dark) file. Code excerpts are the exact files in ./aegis-code/.
//  Edit text here; the page is mission-aeg.html.
// ───────────────────────────────────────────────────────────
import { mediaIn, type Research, type Media, type Block } from './research';
import c01 from './aegis-code/01_Spacecraft.py?raw';
import c02 from './aegis-code/02_Impulse.py?raw';
import c03 from './aegis-code/03_Hermite.py?raw';
import c04 from './aegis-code/04_Ranking.py?raw';
import c05 from './aegis-code/05_Pause.py?raw';
import c06 from './aegis-code/06_Sequence.cs?raw';
import c07 from './aegis-code/07_Replay.cs?raw';
import c08 from './aegis-code/08_Regression.py?raw';
import { ver } from '../lib/ver';

const m = mediaIn('aegis');
const shot = (name: string, w: number, h: number, alt: string, cap: string) => m(name, w, h, alt, cap, { small: true });
const BIG = [2560, 1440] as const, UI = [1600, 900] as const;
const diagram = (name: string, alt: string, cap: string) => m(name, 1440, 646, alt, cap);
const chart = (name: string, alt: string, cap: string) => m(name, 864, 514.8, alt, cap, { themed: true });
const fig = (...items: Media[]): Block => ({ t: 'fig', items });
const p = (text: string): Block => ({ t: 'p', text });
const h = (text: string): Block => ({ t: 'h', text });
const note = (text: string): Block => ({ t: 'note', text });
const ref = (k: string, v: string): Block => ({ t: 'ref', k, v });
const eq = (id: string, file: string, w: number, ht: number, q: string, alt: string, defs: string, text: string[], src: string): Block =>
  ({ t: 'eq', id, q, eq: m(file, w, ht, alt, undefined, { themed: true }), defs, text, src });

// ── pictures used in more than one place ──
const hero = shot('hero.webp', ...BIG, 'A sunlit crescent and night lights on Earth, crossed by thin orbital paths.', 'The paths of three synthetic fragments share this view with the spacecraft’s orbit. Only their positions at the same instant tell us how close they get.');
const S = {
  hero,
  card: shot('card.webp', ...BIG, 'A small gold and blue satellite with two solar panels above the curved Earth.', 'An enlarged model of the satellite above Earth.'),
  earth: shot('earth.webp', ...BIG, 'Clouds and night lights separated by a soft blue atmospheric edge.', 'The same Unity scene with the instruments and paths hidden. Surface imagery courtesy of NASA Earth Observatory.'),
  v1: shot('v1_archive.webp', ...UI, 'V1 displays a globe between two data panels above a saved timeline.', 'The original V1 orbital view, preserved with its six recorded experiments. The science ran before the player opened.'),
  overview: shot('overview.webp', ...UI, 'Earth with orbit traces, vehicle readings on the left and the closest pass on the right.', 'Orbit keeps the vehicle, fragments, clock and limiting pass in the same view. The spacecraft markers are enlarged.'),
  replay: shot('replay.webp', ...UI, 'The time cursor advances through the saved Inclined crossing trajectory.', 'Scrub the timeline to see where each object was.'),
  tracking: shot('tracking.webp', ...UI, 'Two blue solar arrays and a gold spacecraft body over a moving Earth.', 'Track: the camera follows the enlarged spacecraft.'),
  coast: shot('coast.webp', ...UI, 'Local view of the coasting satellite and amber fragment 125 metres apart.', 'Coast: coasting brings LYRA-01 within 125 m of FRG-27.'),
  selected: shot('selected.webp', ...UI, 'Two tracks and a labelled gap of 1,360.2 m after the circular case manoeuvre.', 'Selected: the chosen impulse brings the minimum to 1,360 m. Each view has its own scale.'),
  configure: shot('configure.webp', ...UI, 'The editor shows orbit inputs, flight rules and three fragment designs.', 'Inclined ellipse. The primary orbit is on the left, the rules are in the middle and three synthetic fragments are on the right.'),
  search: shot('search.webp', ...BIG, 'Execution screen with a trial counter and the simulation clock at zero.', 'The forecast arrives first. While the worker tests alternatives, the simulation clock is still at the start.'),
  decision: shot('decision.webp', ...BIG, 'A burn event appears in the log as the clock reaches ten minutes.', 'The selected −0.30 m/s change takes effect at 600 s.'),
  execution: shot('execution.webp', ...BIG, 'Accelerated simulation showing a partial orbit trace, progress and an active connection.', 'Basilisk continues past the encounter and checks the rest of the orbit.'),
  analysis: shot('analysis.webp', ...UI, 'Two separation curves above a policy table, with pass and decision histories alongside.', 'The result brings the range history, limiting passes, policy comparison and decision history together.'),
  trials: shot('trials.webp', ...UI, 'A point plot of separation by signed impulse with the chosen trial circled.', 'The interactive chart keeps the rejected alternatives visible alongside the decision history.'),
  detail: m('decision-detail.webp', 620, 220, 'Decision log lists 54 trials, eight qualifying options and the −0.3 m/s choice.', 'The decision record explains why this impulse qualified.'),
  library: shot('library.webp', ...UI, 'A new ellipse experiment sits above the six bundled replay records.', 'Open a result to inspect it or configure a new run from its inputs.'),
  short: shot('shortwarning.webp', ...UI, 'Local view showing a 90 m pass and an unresolved status.', 'Short warning. None of the twelve allowed manoeuvres clears the target. The retained coast passes within 90 metres.'),
  earlier: shot('earlierpass.webp', ...UI, 'The results retain the coast path. Screening history includes a pass near 374 s.', 'Earlier pass. The earlier intrusion happens before any allowed intervention. Check the event times as well as the smallest distance.'),
};
const tag = (x: Media, t: string, cap: string) => ({ ...x, tag: t, cap });

export const aegis: Research = {
  label: 'Research & Experiments · Aerospace',
  question: 'How far can a tiny push take a satellite? An interactive experiment in orbital collision avoidance.',
  seo: {
    title: 'Project AEGIS: orbital collision avoidance',
    description: 'I use Basilisk and Unity to test orbital close calls. See how one 0.30 m/s manoeuvre changed a pass and why two encounters stayed unresolved.',
  },
  lede: [
    'In one of my experiments, a satellite was going to pass a fragment of debris with about 125 metres to spare. AEGIS slowed the spacecraft’s sideways motion by just 30 centimetres per second. That opened the gap to 1.38 kilometres.',
    'Then I looked at where the satellite ended up. After 100 minutes, it was 5.46 kilometres from where it would have been if it had kept going. Was that a good trade?',
    'I started AEGIS to explore questions like this in a simulation. I can set up a close pass, let a program choose a manoeuvre and run the same orbit again with the decision switched off.',
  ],
  facts: [
    ['Full title', 'Autonomous Orbital Collision Avoidance & Risk Management System'],
    ['Role', 'Project initiator and technical direction · AI-assisted engineering'],
    ['Platform', 'Windows x64 · local simulation · synthetic data'],
    ['Build', 'V2.0 · December 2026 · private research build'],
  ],
  links: [
    { label: 'Watch the experiment', href: '#watch', solid: true },
    { label: 'See the live sky ↗', href: 'https://aegis.ihorutochkin.com' },
    { label: 'Explore the results', href: '#results' },
  ],
  companion: {
    kicker: 'Live companion · aegis.ihorutochkin.com',
    title: 'The crowded sky',
    text: 'AEGIS works with simulated orbits. This page shows the real ones: every tracked satellite and piece of debris, about 19,700 objects, where it is right now. Positions are worked out in your browser from public CelesTrak data, refreshed every day.',
    points: [
      'Real close calls predicted for this week, which you can watch pass by',
      'AEGIS at work: one small push opening the gap, shown on a real pass',
      'Tap any point, search by name, or ride along with the ISS',
    ],
    href: 'https://aegis.ihorutochkin.com',
    label: 'Open the live sky ↗',
    img: { src: ver('media/aegis/crowded-sky.webp'), small: ver('media/aegis/crowded-sky-1280.webp'), w: 2560, h: 1440,
      alt: 'Earth seen from space at night, ringed by thousands of glowing points: gold active satellites and pink debris, with the Americas lit below.' },
  },
  hero,
  film: {
    t: 'video' as const, id: 'watch', src: ver('media/aegis/aegis-v2.mp4'), poster: ver('media/aegis/aegis-v2-poster.webp'), captions: ver('media/aegis/aegis-v2.vtt'), w: 1600, h: 900,
    cap: 'From an existing orbit to a fresh Basilisk run, followed by two plans that couldn’t clear the target.',
    alt: 'A circular replay leads to the ellipse editor. The planner tests 54 impulses and executes one. Results show a 1.38 km gap. The library then opens Short warning and Earlier pass.',
    meta: 'The actual V2 application · 43 seconds · silent · captions on',
  },
  meta: ['Windows desktop', 'V2.0 research build', 'Synthetic orbits', 'Private project'],
  stats: [
    ['0.30 m/s', 'the one push AEGIS chose, ten minutes in'],
    ['1.38 km', 'closest pass after it. Before, 125 m'],
    ['5.46 km', 'how far the satellite ended up from its old path'],
    ['54', 'alternatives, each flown in its own calculation'],
    ['8', 'of them clear the 1,270 m target'],
    ['2', 'reference cases with no acceptable move'],
  ],

  // ───────────── the main story ─────────────
  chapters: [
    {
      kicker: '01 · Origin',
      h: 'Where the idea came from',
      blocks: [
        p('How much would a computer need to know before deciding to move a satellite? It sounds like a question about steering. First you have to work out where several fast-moving objects will be at exactly the same time.'),
        p('That brought together three things I wanted to explore. Orbital mechanics could describe the paths. Scientific computing could help me compare thousands of positions. A decision rule could turn that comparison into a choice I could inspect afterwards.'),
        fig(diagram('dg-01-concept.svg', 'Unity exchanges a scenario and results with AEGIS. Python requests states from Basilisk.', 'Basilisk moves the simulated objects. AEGIS compares the possibilities. Unity lets me set up the question and inspect the answer.')),
        h('Why start with Basilisk?'),
        p('The University of Colorado Boulder’s AVS Lab already had an open-source spacecraft simulation framework. Starting with Basilisk let me concentrate on the part I was most curious about. If you have a limited set of ways to change an orbit, which one do you pick, and how do you check that it worked?'),
        { t: 'links', items: [{ label: 'AVS Lab · Basilisk', href: 'https://github.com/AVSLab/basilisk' }] },
        h('My role'),
        p('I initiated and directed AEGIS. I chose the research questions, the division between science and visualisation, and the standards I wanted the project to meet. I used AI assistance extensively for implementation, debugging, test design, interpreting results and preparing this case study. The flight decision in the simulation follows an explicit mathematical rule. There’s no trained model making it yet.'),
      ],
    },
    {
      kicker: '02 · The problem',
      h: 'Two paths can cross without a close call',
      blocks: [
        p('A fragment left behind in orbit can keep travelling long after the piece of hardware it came from has stopped working. Seen on a screen, its path might cut straight across a satellite’s path. If one passes through that crossing ten minutes later, the other may already be thousands of kilometres away.'),
        fig(diagram('dg-09-closest-approach.svg', 'Two paths cross in projection. A white segment connects the two bodies at closest approach.', 'The white line joins the two objects at the same instant. Its shortest length during a pass is the miss distance. The drawing is schematic.')),
        p('A close approach is called a conjunction. In one of the circular tests the two objects move past each other at about 8.8 kilometres per second. At that speed, a second is a long time. Even the gap between two saved positions can hide the entire encounter.'),
        h('How close is too close?'),
        p('For these experiments I drew a line at one kilometre. Crossing that line flags a pass for attention. A 900-metre gap is inside my screen. The two objects could still be hundreds of metres apart.'),
        p('I also gave the planner an extra 270 metres of room to aim for. Any move has to work across the whole run. Shifting the time of one pass can bring the satellite closer to another fragment later on. And if the starting positions are a little off, the smallest gap may change again.'),
        note('A screening distance is a rule I chose for this experiment. It tells us nothing on its own about the chance of physical contact.'),
      ],
    },
    {
      kicker: '03 · Development',
      h: 'The first version could only show me the answer',
      blocks: [
        p('V1 already did the calculations. Python ran a fixed set of scenarios, tried manoeuvres and saved the results. Unity let me pause, follow an object and inspect a close pass from different angles. Every time I moved the timeline, I was reading a decision that had already been made.'),
        fig(S.v1),
        h('The awkward question was “What if I change that?”'),
        p('Changing an orbit meant going back outside the player. I wanted to adjust a single input, let Basilisk work through a fresh set of alternatives and compare the result with the one I’d just seen.'),
        p('Before connecting those controls, the project went through a numerical audit. A small test exposed a case where the detector could skip a minimum between two samples. Another showed that a flat point at the top of a curve could be mistaken for a close approach. Both now have regression tests.'),
        p('V2 keeps those six old runs available. It also lets me start new experiments from the same window and collect their results in a local library.'),
        fig(diagram('dg-06-lifecycle.svg', 'A loop links setup, run, validation, a saved record, comparison and reproduction.', 'A rerun starts from the original inputs.')),
        ref('Code', 'The regression test for the second case is excerpt 08 in the code notes below.'),
      ],
    },
    {
      kicker: '04 · Inside Mission Control',
      h: 'A new run starts with a question',
      blocks: [
        { t: 'quote', text: 'What happens if I keep the same crossing design but give the satellite a slightly elliptical orbit?' },
        fig(S.configure),
        p('I start with the Inclined crossing preset. I change the orbit’s eccentricity to 0.02 and set the angle of periapsis to 25 degrees. The 550 km field now describes the size of the ellipse. The actual height changes as the spacecraft travels around Earth.'),
        p('The fragments have their own crossing times, offsets and angles. Those inputs help build their initial orbits. The software still has to fly all four objects through the full 6,000 seconds and find the closest encounter.'),
        h('Two useful runs'),
        p('With autonomy off, I get an untouched orbit to study. With it on, I see the original path alongside the one AEGIS selects. I can save the inputs before starting either run, so I can come back to this exact question later.'),
        ref('Video', 'The tour at the top of this page follows this run, from the editor to the result.'),
      ],
    },
    {
      kicker: '05 · Inside Mission Control',
      h: 'What the planner sees',
      blocks: [
        p('When I press Run Basilisk, the first number I want to see is the closest gap if the spacecraft just coasts. For the ellipse it’s about 125 metres. That’s well inside the one-kilometre screen.'),
        { t: 'fig', seq: true, items: [S.search, S.decision, S.execution] },
        p('There are three possible burn times, nine sizes and two directions. That gives the planner 54 ways to make one change. It flies each option in a separate calculation and checks every fragment. Eight choices clear the 1,270-metre target.'),
        h('One decision, followed by a fresh run'),
        p('The planner chooses the smallest change that qualifies. It breaks ties by preferring a smaller final offset, then a wider gap. It chooses to slow the transverse motion by 0.30 m/s, ten minutes into the simulation.'),
        p('Now the clock advances. Basilisk executes that plan and Unity receives time-stamped positions. I can slow the updates, pause between them or restart. The worker checks the resulting minimum against its own prediction before the run goes into the library.'),
        note('The demonstration is accelerated. The simulation makes one planning decision at the start. The burn takes place later, at 600 seconds.'),
      ],
    },
    {
      kicker: '06 · Reading the result',
      h: 'Where did those five kilometres come from?',
      blocks: [
        p('An orbit is a timing problem. Slowing the sideways motion slightly changes the shape and period of the orbit. Over the next 90 minutes that small change in timing adds up. At the finish, the satellite and its coasting twin are kilometres apart.'),
        fig(chart('ch-04-tradeoff.svg', 'The distance rule yields 1,166 m and a 4.55 km offset. The buffered plan yields 1,380 m and 5.46 km.', 'In the elliptical run, the selected manoeuvre opens the closest gap to 1.38 km and leaves a 5.46 km difference at the finish.')),
        p('The middle row is the one I find most useful. With just the one-kilometre rule, a 0.25 m/s change gets the closest pass out to about 1,166 metres. The extra margin asks for another 0.05 m/s. That buys about 214 metres of clearance and adds about 910 metres to the final offset.'),
        p('Those two distances answer different questions. The first is the smallest gap to any fragment during the experiment. The second compares two versions of the spacecraft at exactly 6,000 seconds. It doesn’t tell me how much fuel a return would take.'),
        p('The experiment ends there. A real mission might also have a ground pass to meet or a formation to rejoin. AEGIS has no such obligation in its cost function.'),
        ref('More', 'How the closest moment shifts by 71 ms, and all 54 trials: see the science notes below.'),
      ],
    },
    {
      id: 'results',
      kicker: '07 · Testing the idea',
      h: 'What happened in the other six cases?',
      blocks: [
        p('I kept the six circular cases from V1 because they make a useful check on any change to the software. All six can be replayed. Three produced a burn, one needed no intervention and two stayed unresolved.'),
        fig(chart('ch-01-six-cases.svg', 'Minimum gaps in metres go from 125 to 1,360, 240 to 1,278 and 1,100 to 1,334. The others stay at 4,500, 90 and 125.', 'Each row compares the closest pass of the coast and selected paths over 100 minutes. Overlapping marks mean the path stayed unchanged.')),
        { t: 'table', head: ['Scenario', 'Decision', 'Coast minimum', 'Selected minimum'], rows: [
          ['Inclined crossing', 'AVOID', '125 m', '1,360 m'],
          ['Dual encounter', 'AVOID', '240 m', '1,278 m'],
          ['Margin study', 'AVOID', '1,100 m', '1,334 m'],
          ['Clear passage', 'HOLD', '4,500 m', '4,500 m'],
          ['Short warning', 'UNRESOLVED', '90 m', '90 m'],
          ['Earlier pass', 'UNRESOLVED', '125 m', '125 m'],
        ], cap: 'The same six runs as a table. Target: 1,270 m.' },
        h('A case where doing nothing makes sense'),
        p('Clear passage already had 4,500 metres of room. The planner left it alone. Margin study is almost the opposite. Its 1,100-metre gap cleared the basic screen, yet fell short of the larger target. Even a small 0.05 m/s change was enough to reach it.'),
        h('Another fragment can decide the outcome'),
        p('In Dual encounter the final limiting pass involves FRG-14. The plan gets to 1,278.47 metres. That looks comfortable against the one-kilometre line. Against the planner’s full target there are just 8.47 metres to spare.'),
        note('These are deliberately constructed tests. Three manoeuvres out of six scenarios cannot estimate how often a real spacecraft would need to act.'),
      ],
    },
    {
      kicker: '08 · When a solution is unavailable',
      h: 'Two ways to run out of options',
      blocks: [
        fig(S.short),
        h('Too little room to change the orbit'),
        p('In Short warning the close pass comes only about 852 seconds into the run. The available change is capped at 0.10 m/s. The planner tries the permitted combinations and returns UNRESOLVED. A different budget or a different set of times would be another experiment.'),
        h('The first opportunity has already gone'),
        p('Earlier pass contains a more revealing trap. The closest encounter in the whole run is 125 metres, late in the experiment. But another pass has already taken the spacecraft within about 496 metres at 374 seconds. The first allowed burn is at 600 seconds.'),
        p('Even a perfect solution to the later encounter would leave the earlier one untouched. That’s why AEGIS checks the full timeline. When the search fails, it keeps the coast for inspection and says so.'),
        fig(S.earlier),
      ],
    },
    {
      kicker: '09 · Changing the assumptions',
      h: 'How much would I trust that margin?',
      blocks: [
        p('I went back to Dual encounter. This time the satellite kept the same plan, but the fragments started a little away from their expected positions, with slightly different velocities. Each repeat asks whether the original choice still holds up.'),
        fig(chart('ch-05-uncertainty.svg', 'Entries in 128 trials rise from 7 to 38 in Dual encounter. Bars show marginal Wilson intervals. Both unresolved cases remain near the high end.', 'Dual encounter went inside the 1 km screen in 7 of 128 trials at the lower error scale and 38 of 128 when the assumed errors tripled.')),
        p('The first set uses a spread of 20 metres in each position component and 0.01 m/s in each velocity component. The second uses 60 metres and 0.03 m/s. The experiment reuses the same random draws at both scales so the comparison is paired.'),
        p('That result makes me wary of calling a pass safe just because one calculation clears a line. I chose those spreads as a stress test. I don’t have tracking measurements telling me that either set describes a real fragment.'),
        note('These counts describe entries into an invented one-kilometre zone. Physical collision probability would require evidence about uncertainty and the sizes of the objects.'),
        ref('More', 'The perturbation sketch and equations E10–E12 are in the maths notes below.'),
      ],
    },
    {
      kicker: '10 · Numerical checks',
      h: 'What does “accurate to a centimetre” mean?',
      blocks: [
        p('For a circular orbit around an idealised Earth, I can work out the spacecraft’s position directly. That gives me a reference for checking the numerical simulation at every saved instant.'),
        fig(chart('ch-06-convergence.svg', 'Maximum sampled position error falls from 4.61 m at 40 seconds to 0.0155 m at 10 seconds, on logarithmic axes.', 'The largest position difference drops from 4.61 m at a 40 s step to 1.55 cm at 10 s. Both axes use logarithmic scales.')),
        p('That 1.55 centimetres belongs to one 6,000-second circular coast at 550 kilometres. The formula and the simulation start from the same state and use the same gravity. Agreement tells me how well the numerical method solves that particular problem.'),
        h('A different check gave a smaller number'),
        p('Unity also had to reproduce the distances Python reported at the saved times of closest approach, within one millimetre. That checks the exchange of numbers, units and interpolation between two programs reading the same trajectories.'),
        p('For the ellipse, a separate numerical solver found a minimum about 1.61 millimetres away from the Basilisk result. Both describe an idealised Earth. Neither figure tells me where an actual satellite will be tomorrow.'),
        ref('Reference calculation', 'See “A second way to check the answer” in the maths notes below.'),
      ],
    },
    {
      kicker: '11 · What I’d try next',
      h: 'Would I make the same choice a minute later?',
      blocks: [
        p('Right now the planner gets one look at the future, at the beginning of the run. I’d like to give it a second look. If a new observation moved the predicted pass by a few hundred metres, would it keep the plan, replace it or decide it could wait?'),
        fig(diagram('dg-08-autonomy.svg', 'A single decision across the top contrasts with a proposed loop below.', 'V2 makes one choice and checks the resulting trajectory. The lower loop shows a possible future experiment with updated observations.')),
        h('A harder orbit and a better question'),
        p('I’d start by adding the effect of Earth’s equatorial bulge and atmospheric drag, then replace the instant change in speed with a burn that takes time. I’d also like to compare the current grid with a continuous optimiser that includes a cost for returning to the intended path.'),
        p('Estimating the chance of physical contact would need another line of work. I’d need credible tracking errors, a way to carry their correlations forward in time, an encounter model and the objects’ effective sizes. A learned policy would also need a fair comparison with this simple rule, including the cases it fails.'),
        h('Where it stands'),
        p('AEGIS is a private Windows experiment with synthetic objects. It has no connection to spacecraft. I can now change an assumption, run the orbit again and inspect why a choice worked or failed. The number I keep coming back to is that 5.46 km. A better closest approach is only part of the answer.'),
      ],
    },
  ],

  // ───────────── optional reading ─────────────
  deepTitle: 'Go deeper · optional reading',
  deep: [
    {
      id: 'engineering', kicker: 'Engineering', title: 'How the two programs work together',
      summary: 'Why a separate Unity player, the message protocol, the checks before a run, the local library, the interface and the Earth shader.',
      chapters: [
        {
          kicker: 'Engineering 01', h: 'Why make a separate Unity application?',
          blocks: [
            h('The short version'),
            p('Basilisk calculates motion. Python, NumPy and SciPy find close passes and compare possible responses. Unity and C# provide the editor, 3D views and results. The two programs talk through local process streams and save each experiment as a file.'),
            fig(diagram('dg-02-architecture.svg', 'Unity owns controls and files. A Python session connects the planner, propagation and screening.', 'Unity owns the controls and local history. A Python worker runs the scientific calculation for a single experiment.')),
            h('An existing option was worth considering'),
            p('AVS Lab already offers Vizard, a Unity application for viewing Basilisk simulations. I wanted the decisions to be as easy to inspect as the motion. AEGIS needed the original path, the chosen path, the rejected trials and a way to reopen the inputs together.'),
            p('The Vizard revision reviewed during development used Unity 6000.0.68f1. AEGIS used 6000.6.7f1. Extending that project would have meant migrating it and building these comparison tools. The independent player kept V1’s replay format and added a local worker. It uses no Vizard code or binaries.'),
            { t: 'links', items: [
              { label: 'Vizard documentation', href: 'https://avslab.github.io/basilisk/Vizard/Vizard.html' },
              { label: 'Vizard source', href: 'https://github.com/AVSLab/vizard' },
              { label: 'Basilisk manoeuvre example', href: 'https://avslab.github.io/basilisk/examples/scenarioOrbitManeuver.html' },
            ] },
            ref('Implementation', 'aegis/dynamics.py · MissionControl/Assets/Scripts/Director.cs'),
          ],
        },
        {
          kicker: 'Engineering 02', h: 'Two programs and one clock',
          blocks: [
            fig(diagram('dg-03-communication.svg', 'Ready, start, progress, acknowledgement and completion pass between Unity and Python.', 'Each numbered update needs a reply. This lets the user pause at a known point without losing a piece of the experiment.')),
            p('Unity starts one Python process and redirects its input and output. Each line contains a UTF-8 JSON message. The worker first identifies its engine, protocol version, Earth constants, reference frame and units. Unity then sends the scenario. A separate stream carries diagnostics.'),
            p('A background reader keeps the window responsive. Sequence numbers stop an old reply from being accepted as a new update. The worker waits for the next command after a forecast, trial, decision or state update. Waiting for the user is excluded from its reported computation time.'),
            h('The trade-off'),
            p('A socket could allow the two programs to live on different machines. For one local desktop run, a child process needs no listening port or service. Text records are easy to inspect but bulkier than binary data, and acknowledgements limit throughput.'),
            p('The simulation clock comes from Basilisk. The example saves 601 states per body at ten-second intervals, including both ends. Only 151 execution updates cross the link in that run. The pace control changes how quickly updates are requested.'),
            p('A closed stream, invalid reply or 45-second response timeout ends the session. Restart creates a new worker. On exit the player closes the connection and can terminate its own child if it fails to stop. A partial result stays out of the library.'),
            ref('Code 05–06', 'aegis/worker.py · SimulationLink.cs · ExperimentSession.cs'),
          ],
        },
        {
          kicker: 'Engineering 03', h: 'What gets checked before a run?',
          blocks: [
            fig(diagram('dg-04-workflow.svg', 'Six stages lead from setup and validation through forecasting to execution and inspection.', 'The forecast and the chosen execution are separate calculations. A failed consistency check prevents a completed record.')),
            p('The editor and worker both check the scenario. V2 accepts one to eight distinct fragments. The primary’s lowest point must stay at least 150 km above the reference radius. A circular fragment has a separate 120 km floor. These are input limits for this application.'),
            p('The timestep is an integer from 1 to 40 seconds. It must divide a duration of 60 to 86,400 seconds exactly. Each burn time has to fall on an internal tick, and the worker limits a request to 24,000 stored states across both primary paths and the fragments.'),
            h('Four different outcomes'),
            { t: 'table', head: ['Result', 'What the record means'], rows: [
              ['OBSERVE', 'Autonomy was off. The experiment followed the coast.'],
              ['HOLD', 'The coast already met the buffered target.'],
              ['AVOID', 'A feasible impulse was selected, executed and screened again.'],
              ['UNRESOLVED', 'The allowed grid had no qualifying move. The coast remains visible.'],
            ] },
            p('A failed calculation is different from an unresolved encounter. In the first case I have no accepted result. In the second I have a valid calculation that found no solution among the actions I allowed.'),
            fig(diagram('dg-05-decision.svg', 'A clear forecast keeps the coast. Other cases test the grid and execute only a feasible plan.', 'The autonomous branch checks the coast before spending time on the impulse grid.')),
            ref('Implementation', 'ScenarioDraft.cs · aegis/experiment.py · aegis/worker.py'),
          ],
        },
        {
          kicker: 'Engineering 04', h: 'Where each run goes',
          blocks: [
            fig(diagram('dg-07-storage.svg', 'Three JSON sources feed the library. One result exports to six CSV tables and JSON.', 'Six bundled records, user scenarios and completed runs feed the same library. Exports are separate copies.')),
            p('There’s no database. A saved scenario is a JSON file with inputs. A completed experiment adds its states, screening events, alternatives, decision and numerical summaries. The library lists both kinds alongside the original six replays.'),
            p('The filenames use a UTC timestamp and a short unique identifier. That keeps a new run separate even if two experiments have the same title. A replay reads the saved result. Reproducing it starts from the saved inputs and runs the calculation again.'),
            h('What leaves the application?'),
            p('Only a local export, if I choose it. The folder contains experiment.json and six CSV tables. I can use them to check a number without reading values off a screenshot.'),
            { t: 'table', head: ['CSV table', 'What I can check'], rows: [
              ['summary · passes', 'Decision, timing, residual, miss distances and relative speeds'],
              ['states · ranges', 'Inertial state vectors and sampled separations on a shared clock'],
              ['alternatives', 'Burn time, signed impulse, closest object and terminal offset'],
              ['dispersion', 'Synthetic disk entries, seed, draw count and analytical fraction'],
            ] },
            fig(S.library),
            ref('Implementation', 'ExperimentStore.cs · Replay.cs · LibraryView.cs'),
          ],
        },
        {
          kicker: 'Engineering 05 · Interface tour', h: 'Three ways to look at the same orbit',
          blocks: [
            fig(S.overview),
            p('On the left I can read which object and path I’m looking at. The right side explains the closest pass and the decision. Keeping both beside the globe leaves the centre free to follow the motion. The timeline stays underneath, where I can scrub or jump straight to the encounter.'),
            h('Follow the object, then change the scale'),
            p('Track keeps the selected vehicle or fragment in view. Encounter moves to a local frame, where a few hundred metres can actually be seen. I can swap Coast and Selected at their own closest times. The scale changes, so I read the labelled range when comparing them.'),
            p('Python and C# keep scientific coordinates in double precision. Only the display uses scaled or relative coordinates and enlarged models. The ring marks three times the assumed spread. It says nothing about the diameter of either object.'),
            fig(S.tracking, S.coast, S.selected),
            note('The original circular crossing goes from 125 m to 1,360 m. These images show a different experiment from the ellipse.'),
            ref('Retrospective layouts', 'Orbit · Track · Encounter, in the wireframes below'),
          ],
        },
        {
          kicker: 'Engineering 06 · Interface tour', h: 'Why separate setup, execution and analysis?',
          blocks: [
            fig(S.analysis),
            p('During setup I need to see what I can change. During execution I need to know whether the worker is connected, which trial it’s considering and whether simulated time has started. Afterwards I want to compare the options without touching the original inputs.'),
            p('That’s why Configure, the running view and Analysis have different layouts. The Trials switch replaces the separation curve with the impulse search. The Library lets me return to another experiment without typing its orbital elements again.'),
            fig(S.detail),
            h('Reading colour and type'),
            p('Deep navy keeps the globe and fine traces visible. Ice blue picks out the active vehicle and controls. Amber draws attention to fragments, alternative paths and limits. Text labels carry the decision even when colours are hard to distinguish. Space Grotesk handles headings and controls, while IBM Plex Mono keeps changing digits aligned.'),
            note('All seven wireframes were drawn from the working V2 interface for this case study. They explain the implemented hierarchy. They were created after development.'),
          ],
        },
        {
          kicker: 'Engineering 07 · Visual design', h: 'What makes the edge of Earth glow?',
          blocks: [
            fig(S.earth),
            p('The bright rim is a visual cue. A custom shader blends a daytime map with a night map according to the angle between the surface and a fixed light. A cloud layer darkens the city lights underneath it. An offset sample gives the clouds a hint of shadow.'),
            p('Near the edge, a shallow viewing angle brings up blue highlights. An additive shell extends to 1.046 Earth radii. That gives the limb a soft edge without a volumetric atmosphere or a bloom effect.'),
            p('The source maps are a 5,400 × 2,700 July 2004 Blue Marble surface, a 2,048 × 1,024 cloud layer and a 3,600 × 1,800 Black Marble night map. They give a sense of scale. The fixed light and illustrative rotation cannot tell me whether a real spacecraft is in eclipse.'),
            note('Earth imagery courtesy of NASA Earth Observatory. Day surface from Blue Marble Next Generation, July 2004. Clouds by Reto Stöckli with enhancements by Robert Simmon. Black Marble 2016 by Joshua Stevens, using Suomi NPP VIIRS data from Miguel Román, NASA GSFC. No endorsement is implied.'),
            { t: 'links', items: [
              { label: 'Day map', href: 'https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/base-topography-bathymetry/' },
              { label: 'Cloud map', href: 'https://science.nasa.gov/earth/earth-observatory/the-blue-marble-true-color-global-imagery-at-1km-resolution/' },
              { label: 'Night map', href: 'https://science.nasa.gov/earth/earth-observatory/earth-at-night/maps/' },
              { label: 'NASA media guidance', href: 'https://www.nasa.gov/nasa-brand-center/images-and-media/' },
            ] },
          ],
        },
        {
          kicker: 'Engineering 08', h: 'What runs where?',
          blocks: [
            h('On the scientific side'),
            p('The packaged worker runs CPython 3.12.10. Basilisk 2.13.0 supplies the spacecraft model, Earth constants, orbital conversions, integration tasks and message recorder. That lets the decision code use the same physical model for coasting, trying a burn and checking the winning plan.'),
            p('NumPy 2.5.4 stores one row per time sample, so the software can compare whole tracks and reject many uneventful intervals in a single array operation. SciPy 1.18.1 supplies a bracketed root finder, distribution functions and the independent adaptive reference integration. NumPy’s polynomial solver handles intervals with more than one possible turning point.'),
            h('On the desktop'),
            p('C# in Unity 6000.6.7f1 draws the instruments and handles input. The immediate-mode GUI module lets a panel respond directly to the current session state. JsonUtility converts the packet and replay types. The image conversion and screen capture modules support exports and verification.'),
            p('Universal Render Pipeline 17.6.0 draws the scene with custom HLSL shaders. The rendering asset requests four-sample anti-aliasing. A directional light illuminates the vehicle. The Earth shader handles its own lighting, so the same view can be studied in replay.'),
            h('For testing and distribution'),
            p('pytest 9.2.0 exercises the numerical and protocol code. Matplotlib 3.11.2 produces offline scientific figures. The charts inside the player are drawn in C#. The pinned Python requirements and Unity package manifest identify the versions used.'),
            p('The Unity build process creates a Windows x64 player. PowerShell packaging brings it together with a private Python runtime and installed wheels in a ZIP. Keeping the runtime alongside the application lets an experiment run offline without depending on the machine’s Python installation.'),
            ref('Evidence', 'requirements.txt · MissionControl/Packages/manifest.json'),
            { t: 'links', items: [
              { label: 'Basilisk', href: 'https://github.com/AVSLab/basilisk' },
              { label: 'SciPy integration reference', href: 'https://docs.scipy.org/doc/scipy/reference/generated/scipy.integrate.solve_ivp.html' },
            ] },
          ],
        },
      ],
    },
    {
      id: 'science', kicker: 'Science', title: 'Two views of the same experiment',
      summary: 'How the closest moment moves by 71 milliseconds, and why the planner stops at 54 alternatives.',
      chapters: [
        {
          kicker: 'Science 01', h: 'The closest moment moves',
          blocks: [
            fig(chart('ch-02-seconds.svg', 'At a common time origin, the coast dips to 125 m and the chosen path to 1,380 m slightly earlier.', 'The selected pass occurs about 71 milliseconds earlier. This chart sets the clock to zero at the coasting minimum.')),
            p('The spacecraft and FRG-27 are moving past one another at roughly 8.71 km/s. The coasting path comes closest at 2,703.400 seconds. After the impulse the minimum falls at 2,703.329 seconds. Comparing only the two ranges at one of those instants would miss the true minimum on the other curve.'),
            p('This figure reconstructs both curves from the saved positions and velocities, using the same interpolation as the detector. The fine time scale shows the mathematical model between ten-second samples. It doesn’t create new observations.'),
            h('Why sampling alone would fail'),
            p('In the original circular crossing, the saved state at 2,700 seconds puts the objects almost 30 km apart. Just 3.4 seconds later they pass within 125 m. That’s the difference between looking at a list of positions and looking for the closest moment between them.'),
            ref('Source', 'ellipse-auto.json · before, after, coast, flown and FRG-27 states'),
            note('The displayed time origin is shared across the two paths. The local Encounter views in the application centre each pass separately.'),
          ],
        },
        {
          kicker: 'Science 02', h: 'Why stop at 54 alternatives?',
          blocks: [
            fig(chart('ch-03-trials.svg', 'Symbols group trials by burn time. The chosen −0.30 m/s impulse occurs at 600 s.', 'Each point is a separate calculation. Only eight reach 1,270 m. The circled choice is a −0.30 m/s impulse at 600 s.')),
            p('I gave the planner three times to choose from, at 600, 1,200 and 1,800 seconds. Each permits a transverse change of 0.05, 0.10, 0.15, 0.20, 0.25, 0.30, 0.40, 0.50 or 0.65 m/s, in either direction. A single candidate has one time and one signed change.'),
            p('The same signed change at a different time can leave a different gap. A larger push can also move the limiting encounter to another fragment. That’s why each point represents the smallest distance over the entire horizon, across all fragments.'),
            h('A deliberately small search'),
            p('It’s possible to see exactly what was tried and which option won. The coast is checked separately. I only know which of these options works best. Two impulses, a change out of the orbital plane or a time between ticks could change the answer.'),
            ref('Source', 'ellipse-auto.json · candidates and chosen · E08–E09'),
            fig(S.trials),
          ],
        },
      ],
    },
    {
      id: 'maths', kicker: 'Mathematics', title: 'The model, equation by equation',
      summary: 'Twelve equations, E01 to E12: gravity, the orbit, Kepler’s equation, RK4, finding a minimum between samples, Bernstein bounds, the push, choosing a plan and the uncertainty tests.',
      chapters: [
        {
          kicker: 'Mathematics 01 · Setting the scene', h: 'From a shape to a moving body',
          blocks: [
            eq('E01', 'eq-01-gravity.svg', 508, 146, 'How does Earth bend the path?', 'Position changes with velocity. Acceleration points inward with magnitude μ divided by radius squared.',
              'In an Earth-centred inertial frame, r is a three-component position in metres and v is velocity in m/s. A dot above a symbol means change per second. The double bars give vector length.',
              ['The acceleration points inward and weakens with distance. Basilisk supplies Earth’s gravitational parameter μ = 3.98600436 × 10¹⁴ m³/s². Central gravity acts on the primary and every fragment. With an ideal velocity change, the entered spacecraft mass doesn’t set the trajectory or fuel consumption.'],
              'aegis/dynamics.py · propagate and the Basilisk central body'),
            eq('E02', 'eq-02-orbit.svg', 1024, 187, 'How low does the orbit go?', 'Perigee altitude is a times one minus eccentricity, less Earth’s radius. Period scales with a to the power three halves.',
              'R is the reference equatorial radius, 6,378,136.6 m. H is the editor’s semi-major altitude. The semi-major axis a sets orbit size, e is dimensionless eccentricity, hₚ is perigee altitude and T is the two-body period in seconds.',
              ['For H = 550 km and e = 0.02 the low point is about 411.4 km above R. The period is about 95.65 minutes. A circular orbit with the same a has the same period and a constant altitude.'],
              'aegis/experiment.py · validate · aegis/dynamics.py · initial_conditions'),
            h('Which way is the ellipse tilted?'),
            p('Inclination i tilts the orbital plane. The ascending node angle Ω places the upward equator crossing. The argument of periapsis ω locates the low point within that plane. True anomaly f measures the initial angle from that point. The ellipse uses 52°, 32°, 25° and −30° respectively.'),
            p('The editor takes degrees. The Python code converts them to radians and passes all six orbital elements to Basilisk’s elem2rv to get the starting position and velocity.'),
          ],
        },
        {
          kicker: 'Mathematics 02 · Design and propagation', h: 'Setting up a pass, then letting it unfold',
          blocks: [
            eq('E03', 'eq-03-phase.svg', 892, 162, 'Where should the fragment cross?', 'Mean anomaly advances uniformly. Eccentric anomaly minus eccentricity times its sine equals mean anomaly.',
              'M is mean anomaly, an orbital clock angle. M₀ is its initial value, E is eccentric anomaly and t is elapsed time in seconds. Angles here use radians. The square root is mean motion in radians per second.',
              ['For an ellipse the code advances this clock to the requested crossing time, solves Kepler’s equation and converts the result back to true anomaly. It then builds a circular fragment orbit at the prescribed offset and tilt and rotates it back to the start. Only those initial conditions are prescribed.'],
              'aegis/dynamics.py · initial_conditions · f2E, E2M, M2E and E2f'),
            eq('E04', 'eq-04-rk4.svg', 1146, 255, 'How does the simulation advance?', 'Four slope estimates enter the state update with weights one, two, two and one divided by six.',
              'For this time-independent force law, y is the pair (r, v) and F(y) gives (velocity, acceleration) from E01. The interval h is in seconds. The four k terms are rates at the start, two midpoint estimates and the end.',
              ['Basilisk’s fixed-step fourth-order Runge–Kutta method combines those rates to advance y one step. The first three components advance in metres and the next three in m/s. The worker converts seconds to nanoseconds for the simulation task, then converts recorded times back to seconds.'],
              'Basilisk spacecraft integration · aegis/dynamics.py · propagate'),
            { t: 'links', items: [{ label: 'AVS Lab · Comparing integrators', href: 'https://avslab.github.io/basilisk/examples/scenarioIntegrators.html' }] },
            note('The orbit design predicts where to set up a close pass. The measured result comes from propagating and screening the resulting states.'),
          ],
        },
        {
          kicker: 'Mathematics 03 · Finding a minimum', h: 'Between two ten-second ticks',
          blocks: [
            eq('E05', 'eq-05-range.svg', 949, 151, 'When does the gap stop shrinking?', 'The squared gap changes at twice the dot product of relative position and relative velocity.',
              'Subscripts f and p denote fragment and primary. Their relative position ρ is measured in metres. Its length D is the separation. The velocity difference is in m/s. The centred dot is a scalar product.',
              ['The derivative of the squared distance has units of m²/s. It’s negative while the gap closes and positive as it opens. A change from negative to positive marks a minimum. A zero by itself could just as easily be a maximum.'],
              'aegis/analysis.py · encounters'),
            eq('E06', 'eq-06-hermite.svg', 1038, 228, 'How do we fill the gap between samples?', 'A cubic in normalised time matches position and velocity at both ends of a step.',
              'i indexes the left sample at time tᵢ. The dimensionless variable u runs from zero to one across a step h. Relative velocity w is in m/s. Superscripts + and − mean just after the left tick and just before the right tick.',
              ['This cubic Hermite curve matches both end positions and both slopes. The four bold coefficients are vectors in metres, as is the change Δρ. The right edge of a segment ending at a burn uses the incoming velocity. Otherwise the new speed would leak into the preceding seconds.'],
              'aegis/analysis.py · encounters · Replay.cs · At · excerpts 03 and 07'),
            h('A useful boundary case'),
            p('A pass can occur right at the start or end of the run or exactly at a velocity jump. The detector also checks one-sided behaviour there. The smooth turning-point rule only applies inside a continuous segment.'),
          ],
        },
        {
          kicker: 'Mathematics 04 · Finding every candidate', h: 'What a six-by-six matrix is doing here',
          blocks: [
            eq('E07', 'eq-07-bernstein.svg', 825, 320, 'Can two turning points hide in one step?', 'Six power coefficients multiply a six-by-six matrix to obtain the Bernstein controls.',
              'g is half the derivative of squared range with respect to u. Multiplying a cubic by its quadratic derivative gives degree at most five. The six entries q₀ through q₅ are its coefficients in ascending powers of u, in m².',
              ['B has six rows k and six columns i, both starting at zero. Each entry is a ratio of binomial coefficients. The numerator is zero when k exceeds i. Multiplying the row q by B gives six Bernstein coefficients β, also in m². This changes the representation of the same polynomial.'],
              'aegis/analysis.py · _BERNSTEIN and encounters'),
            h('A quick way to skip uneventful intervals'),
            p('On the unit interval the Bernstein basis functions are nonnegative and sum to one. If the controls all have the same strict sign, the derivative can’t cross zero inside. A change of sign in the controls gives a reason to look more closely.'),
            p('With a single sign variation and a closing-to-opening bracket, SciPy’s Brent solver refines the zero. In more complicated intervals NumPy finds polynomial roots. AEGIS keeps the nearly real roots inside the step and checks the signs on either side. It handles endpoints separately.'),
            h('The test that makes this necessary'),
            p('Take a one-dimensional separation of 2 + t³/3 − t²/2 + 0.16t metres, with t expressed in seconds from zero to one. Both end slopes are positive. Inside, the curve turns at 0.2 s and again at 0.8 s. A check of just the two end signs misses the second turn, a minimum.'),
            p('This is still a calculation on a fitted curve. Poorly resolved dynamics or nearly coincident roots can challenge numerical precision. Smaller steps and an independent calculation are useful checks.'),
            ref('Regression evidence', 'tests/test_audit.py · hidden extrema and stationary maximum'),
          ],
        },
        {
          kicker: 'Mathematics 05 · Choosing a response', h: 'Which push wins?',
          blocks: [
            eq('E08', 'eq-08-impulse.svg', 846, 156, 'Which way is the push?', 'Add a signed impulse along the normalised in-plane transverse direction.',
              'The cross product × gives a vector perpendicular to two others. Using position r and incoming velocity v⁻ twice in this construction gives the transverse vector b (subscript T), an in-plane direction perpendicular to the radius. Dividing by its length makes it a unit vector.',
              ['The signed change s is in m/s. Negative values reduce transverse speed. The outgoing velocity v⁺ takes effect at an allowed task tick. On an ellipse the velocity may also have a radial component. The manoeuvre leaves that component alone.'],
              'aegis/dynamics.py · propagate · excerpt 02'),
            eq('E09', 'eq-09-select.svg', 740, 197, 'What makes a plan preferable?', 'Filter by the target, then prefer lower impulse, lower final offset and larger minimum separation.',
              'S is the screen radius, σ an assumed one-axis spread and L the target, all in metres. Plan j has signed impulse sⱼ, minimum distance Dⱼ over all passes and final position rⱼ at the final time (subscript f). Subscript 0 denotes the coast. Aⱼ is the final offset in metres.',
              ['Read the tuple from left to right. Among plans meeting L, minimise impulse magnitude, then final offset, then prefer a larger minimum. The winning index is j*. The impulse magnitude is a simple measure of cost in m/s. No engine or fuel model converts it to kilograms.'],
              'aegis/experiment.py · solve and select · excerpt 04'),
            p('The search includes the coast and only the permitted grid within budget. The distance-only comparison uses S in place of L. When the buffered set is empty, the software keeps the coast and marks the encounter unresolved. That fallback is outside the arg min expression.'),
            note('1,000 m + 3 × 90 m = 1,270 m. Adding three spreads is a design convention. It carries no guarantee about the chance of a collision.'),
          ],
        },
        {
          kicker: 'Mathematics 06 · Two uncertainty experiments', h: 'One pass or an entire orbit?',
          blocks: [
            eq('E10', 'eq-10-disk.svg', 1139, 106, 'What if this one pass shifts sideways?', 'A two-dimensional Gaussian offset enters the screen if its squared range is smaller than the squared radius.',
              'd is the nominal miss distance in metres. Z₁ and Z₂ are independent standard normal draws. The offsets X and Y in metres place a synthetic point near the pass. P is the fraction expected inside a disk of radius S under this assumption.',
              ['For each spread, 20,000 draws with seed 431 give a count. The code also evaluates the noncentral chi-square distribution with two degrees of freedom, threshold (S/σ)² and noncentrality (d/σ)². For the buffered dual encounter at σ = 90 m, 21 points entered the disk.'],
              'aegis/analysis.py · sensitivity · dispersion.csv · the Disk hits panel'),
            eq('E11', 'eq-11-ensemble.svg', 1045, 187, 'What changes if the starting state is uncertain?', 'Perturb each fragment’s starting state and count the runs going inside the screen.',
              'For each fragment and Cartesian component k, independent standard normal values Zₖ and Wₖ generate position and velocity errors. The spreads σᵣ and σᵥ have units m and m/s. For draw j, Dⱼ is the smallest gap over the entire run.',
              ['The indicator contributes one if any encounter enters the screen. Divide by the N = 128 draws for the estimated frequency p̂. The primary remains exact and the chosen plan stays fixed. This offline experiment propagates all the perturbed fragments again.'],
              'experiments/dispersion.py · paired and summarize · perturbations.csv and ensemble.csv'),
            p('The two studies answer different questions. One perturbs a point at the limiting encounter. The other perturbs starting states and lets the limiting object or time change. Comparing their fractions as if they were estimates of the same event would be misleading.'),
            fig(diagram('dg-10-uncertainty.svg', 'One perturbed fragment trajectory passes inside the screen while the nominal path stays outside.', 'An initial error can move a later encounter.')),
          ],
        },
        {
          kicker: 'Mathematics 07 · Sampling and verification', h: 'A second way to check the answer',
          blocks: [
            eq('E12', 'eq-12-wilson.svg', 965, 171, 'How much can the count vary?', 'Compute lower and upper confidence limits from the count, sample size and normal critical value.',
              'p₋ and p₊ are the lower and upper Wilson limits for one binomial frequency. The sample size is N, the observed fraction is p̂ and z ≈ 1.96 is the standard normal critical value for a two-sided 95% interval.',
              ['For 7 entries in 128 trials the interval is about 2.7–10.9%. For 38 it is 22.5–38.1%. Even zero entries in 128 gives an upper limit near 2.9%. Each interval describes sampling variability under the chosen model.'],
              'experiments/dispersion.py · summarize · scipy.stats.binomtest'),
            p('Seeds 7310–7315 identify the six scenarios. Each uses 128 sets of draws at two scales, giving 1,536 paired comparisons. Reusing the draws links the policies and scales. The displayed intervals are separate marginal intervals, so they cannot be read as an interval for their difference.'),
            { t: 'links', items: [{ label: 'NIST · Confidence limits for a proportion', href: 'https://www.itl.nist.gov/div898/handbook/prc/section2/prc241.htm' }] },
            h('A different integrator'),
            p('The reference calculation starts from the same initial states and uses SciPy’s adaptive DOP853 method. It recomputes the burn direction, checks the endpoints and burn, and brackets turning points at one-second intervals on its dense output. Both methods assume point-mass gravity.'),
            p('For the ellipse it gave 1,380.14745 m against 1,380.14905 m in the recorded run. These extra digits show the numerical difference only. A shared physical assumption, or an error in the original inputs, could still affect both.'),
            { t: 'links', items: [
              { label: 'SciPy · DOP853', href: 'https://docs.scipy.org/doc/scipy/reference/generated/scipy.integrate.solve_ivp.html' },
              { label: 'NASA · Conjunction assessment handbook', href: 'https://ntrs.nasa.gov/citations/20230002470' },
            ] },
            ref('Evidence', 'experiments/audit.py · audit.csv · player_reference.csv'),
          ],
        },
      ],
    },
    {
      id: 'code', kicker: 'Code', title: 'Eight small pieces of the implementation',
      summary: 'Exact V2 excerpts in Python and C#, each with its question, file, line range and what it does.',
      chapters: [
        {
          kicker: 'Code 01', h: 'Putting the calculation in motion',
          blocks: [
            { t: 'code', n: '01', q: 'How does a scenario become a spacecraft?', file: 'aegis/dynamics.py', where: 'propagate · lines 95–103', lang: 'python', code: c01,
              text: 'Every object needs a starting position, a velocity and an Earth to orbit. The task runs the spacecraft model before the recorder. That ordering puts a state at the right time in the log used for screening. The first object gets the configured mass.' },
            { t: 'code', n: '02', q: 'Where does the burn actually happen?', file: 'aegis/dynamics.py', where: 'propagate · lines 118–125', lang: 'python', code: c02,
              text: 'Basilisk stops on the requested task tick. The nested cross product gives the direction transverse to the radius in the orbital plane. Updating the hub velocity changes the subsequent integration. The position stays continuous through the impulse.' },
            note('These two blocks are from different parts of propagate. The time loop and simulation initialisation between them are omitted.'),
          ],
        },
        {
          kicker: 'Code 02', h: 'Finding a pass and choosing a plan',
          blocks: [
            { t: 'code', n: '03', q: 'What happens between two timestamps?', file: 'aegis/analysis.py', where: 'encounters · lines 31–37', lang: 'python', code: c03,
              text: 'The rows hold relative positions and velocities for successive samples. Multiplying velocity by the time interval puts all four coefficients in metres. The incoming velocity at the far end keeps the effect of a burn out of the preceding interval.' },
            { t: 'code', n: '04', q: 'How do two acceptable plans compare?', file: 'aegis/experiment.py', where: 'solve → select · lines 106–111', lang: 'python', code: c04,
              text: 'The same list answers two questions. What clears the screen alone, and what clears the larger target? Python compares each tuple from left to right. The minus sign favours a larger minimum in the last tie. If no plan qualifies, the caller reports that outcome.' },
            note('The ranking block is nested inside solve. For the geometry and tie-breaking rules, see E06 and E09.'),
          ],
        },
        {
          kicker: 'Code 03', h: 'Keeping the two programs in step',
          blocks: [
            { t: 'code', n: '05', q: 'What does Pause mean during a calculation?', file: 'aegis/worker.py', where: 'Session.notify · lines 54–58', lang: 'python', code: c05,
              text: 'A message is a point where the worker can wait. Unity can let it continue or hold it there until resume. A propagation already in progress finishes its current chunk first. That detail matters when a user pauses during the search.' },
            { t: 'code', n: '06', q: 'Does this reply belong here?', file: 'MissionControl/Assets/Scripts/SimulationLink.cs', where: 'SimulationLink.Poll · lines 102–106', lang: 'csharp', code: c06,
              text: 'A valid JSON object can still be the wrong message. Unity expects one reply, a known protocol and the next sequence number. Rejecting a duplicate here keeps a repeated update out of the timeline. State and epoch checks follow elsewhere.' },
            note('The Python worker and C# player share the same protocol. The sequence check guards transmission order. It does not evaluate the orbit.'),
          ],
        },
        {
          kicker: 'Code 04', h: 'Replaying a burn and testing an edge case',
          blocks: [
            { t: 'code', n: '07', q: 'Which velocity belongs to the last frame?', file: 'MissionControl/Assets/Scripts/Replay.cs', where: 'Replay.At · lines 158–163', lang: 'csharp', code: c07,
              text: 'The stored sample at a burn already includes the velocity change. For the segment ending at that instant, the coasting vehicle still has the incoming velocity. This special case lets Unity reconstruct both sides without smoothing a sudden change into a gradual one.' },
            { t: 'code', n: '08', q: 'Can a maximum look like a close pass?', file: 'tests/test_audit.py', where: 'test_stationary_maximum_is_not_a_pass · lines 23–30', lang: 'python', code: c08,
              text: 'This tiny counterexample needs no spacecraft simulation. The distance grows from one to two metres and then shrinks to one. The middle sample has a zero derivative. Only the two ends of the time window qualify as one-sided minima.' },
            note('Replay.At returns a double-precision position or velocity. The separate Python test checks the event detector. Each excerpt is a fragment of a larger program, and the source stays private.'),
          ],
        },
      ],
    },
    {
      id: 'evidence', kicker: 'Source notes', title: 'How to check the story',
      summary: 'The exact inputs for the ellipse run, what was tested before release, and where each number comes from.',
      chapters: [
        {
          kicker: 'Verification and reproduction', h: 'The inputs for the ellipse',
          blocks: [
            p('Start with Inclined crossing. Set the primary to LYRA-02 at 410 kg. Use eccentricity 0.02 and an argument of periapsis of 25°. Keep the semi-major altitude at 550 km, inclination 52°, ascending node 32° and initial true anomaly −30°. The table gives the fragment inputs.'),
            { t: 'table', head: ['Fragment', 'Design time (s)', 'Offset (m)', 'Plane angle (°)'], rows: [
              ['FRG-27', '2,703.4', '+125', '+71'],
              ['FRG-08', '4,624.8', '−4,750', '−96'],
              ['FRG-61', '2,311.2', '+8,600', '+32'],
            ] },
            p('Use 6,000 s, a 10 s step, a 1,000 m screen, 90 m spread, a 0.65 m/s budget and the 54 trials listed above. Run with autonomy disabled and enabled. The archived pair was recomputed for the case study. The screenshots use the title Inclined ellipse for the same inputs recorded as Validation ellipse.'),
            h('What was checked'),
            p('The V2 release evidence records 42 passing Python tests and 46 packaged-player checks, including repeated replay checks and a parent-process check. The release also exercised mouse and keyboard controls. The six original runs were preserved and regenerated with matching records. None of these checks certifies a real-world prediction.'),
            h('Where the evidence lives'),
            { t: 'table', head: ['Source within the project', 'What it holds'], rows: [
              ['scenarios/suite.json · comparison.csv', 'Initial conditions and six outcomes'],
              ['interactive/ellipse-auto.json · ellipse-coast.json', 'Paired trajectories, 54 alternatives and chosen burn'],
              ['audit.csv · player_reference.csv · convergence.csv', 'Independent integration and circular benchmark'],
              ['dispersion.csv · ensemble.csv · perturbations.csv', 'Disk entries and paired trajectory errors'],
              ['validation.json · Documentation/AEGIS.docx', 'Release checks, architecture and asset provenance'],
            ] },
            note('These references identify private project evidence. Public readers can follow the methods without a repository link.'),
          ],
        },
      ],
    },
  ],

  // ───────────── the application, screen by screen ─────────────
  screensTitle: 'Mission control, screen by screen',
  filters: ['Orbit', 'Experiment', 'Encounter', 'Results', 'Archive'],
  screens: [
    tag(S.hero, 'Orbit', 'The spacecraft and three fragments share one view of Earth.'),
    tag(S.overview, 'Orbit', 'Orbit keeps the whole encounter in context.'),
    tag(S.replay, 'Orbit', 'Scrub the timeline to see where each object was.'),
    tag(S.tracking, 'Orbit', 'The camera follows the enlarged spacecraft.'),
    tag(S.card, 'Orbit', 'An enlarged model of the satellite above Earth.'),
    tag(S.earth, 'Orbit', 'The same world with its instruments hidden.'),
    tag(S.configure, 'Experiment', 'Three fragments, one ellipse and 6,000 seconds to study.'),
    tag(S.search, 'Experiment', 'The forecast is available while AEGIS tests the impulse grid.'),
    tag(S.decision, 'Experiment', 'The selected −0.30 m/s change takes effect at 600 s.'),
    tag(S.execution, 'Experiment', 'Basilisk continues past the encounter and checks the rest of the orbit.'),
    tag(S.coast, 'Encounter', 'Coasting brings LYRA-01 within 125 m of FRG-27.'),
    tag(S.selected, 'Encounter', 'The chosen impulse brings the minimum to 1,360 m.'),
    tag(S.short, 'Encounter', 'A 0.10 m/s budget leaves this 90 m encounter unresolved.'),
    tag(S.analysis, 'Results', 'The result compares the coast, the distance rule and the buffered plan.'),
    tag(S.trials, 'Results', 'Only eight of the 54 alternatives reach the target.'),
    tag(S.earlier, 'Results', 'The first intrusion comes before any permitted burn.'),
    tag(S.library, 'Results', 'Open an earlier result or start from its inputs.'),
    tag(S.v1, 'Archive', 'V1 could play the outcome of an experiment calculated earlier.'),
  ],

  wireTitle: 'Retrospective wireframes',
  wireNote: 'Retrospective wireframes: drawn after V2 from the working interface, to explain its layout.',
  wireframes: [
    { ...m('wf-01-orbit.svg', 1440, 900, 'Time controls sit below the globe. Telemetry and pass details flank it.', 'Retrospective wireframe · The globe stays between state and decision panels.'), tab: 'Orbit' },
    { ...m('wf-02-track.svg', 1440, 900, 'A centred craft sits between the selection controls and the encounter summary.', 'Retrospective wireframe · The camera follows the selected object.'), tab: 'Track' },
    { ...m('wf-03-encounter.svg', 1440, 900, 'The local view isolates the spacecraft, fragment, tracks and distance marker.', 'Retrospective wireframe · Compare the labelled gaps at each path’s closest time.'), tab: 'Encounter' },
    { ...m('wf-04-configure.svg', 1440, 900, 'Three columns of fields lead to validation, save and run controls.', 'Retrospective wireframe · Separate orbital inputs, search rules and fragment definitions.'), tab: 'Configure' },
    { ...m('wf-05-execution.svg', 1440, 900, 'Execution status, forecast and decision sit above the pace and pause controls.', 'Retrospective wireframe · The event log and progress bar follow different parts of a run.'), tab: 'Execution' },
    { ...m('wf-06-analysis.svg', 1440, 900, 'A graph sits over the policy table with two histories on the right.', 'Retrospective wireframe · Read the selected policy alongside the alternatives.'), tab: 'Analysis' },
    { ...m('wf-07-library.svg', 1440, 900, 'A local list separates saved configurations from completed and bundled records.', 'Retrospective wireframe · Replay a result or use its inputs again.'), tab: 'Library' },
  ],

  next: [
    { t: 'A second look at the future', d: 'Give the planner updated observations during the run, and see whether it keeps the plan, replaces it or decides it can wait.' },
    { t: 'A harder orbit', d: 'Add Earth’s equatorial bulge and atmospheric drag, and replace the instant change in speed with a burn that takes time.' },
    { t: 'A better optimiser', d: 'Compare the current grid with a continuous optimiser that includes a cost for returning to the intended path.' },
    { t: 'The chance of contact', d: 'Credible tracking errors, their correlations carried forward in time, an encounter model and the objects’ sizes. Any learned policy gets a fair comparison with this simple rule, including the cases it fails.' },
  ],

  credits: [
    {
      h: 'Earth imagery',
      text: ['Earth imagery courtesy of NASA Earth Observatory. Day surface from Blue Marble Next Generation, July 2004. Clouds by Reto Stöckli with enhancements by Robert Simmon. Black Marble 2016 by Joshua Stevens, using Suomi NPP VIIRS data from Miguel Román, NASA GSFC. No endorsement is implied.'],
      links: [
        { label: 'Day map', href: 'https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/base-topography-bathymetry/' },
        { label: 'Cloud map', href: 'https://science.nasa.gov/earth/earth-observatory/the-blue-marble-true-color-global-imagery-at-1km-resolution/' },
        { label: 'Night map', href: 'https://science.nasa.gov/earth/earth-observatory/earth-at-night/maps/' },
        { label: 'NASA media guidance', href: 'https://www.nasa.gov/nasa-brand-center/images-and-media/' },
      ],
    },
    {
      h: 'Simulation',
      text: ['The simulated dynamics come from AVS Lab’s Basilisk, which is ISC-licensed. This page contains no Basilisk source. Charts were plotted from the listed AEGIS records.'],
      links: [{ label: 'AVS Lab · Basilisk', href: 'https://github.com/AVSLab/basilisk' }],
    },
    {
      h: 'Type and tools',
      text: ['The player uses Space Grotesk and IBM Plex Mono under SIL OFL 1.1. Formula drawings keep their MathJax 3.2.2 credits (Apache 2.0) and chart drawings keep their DejaVu notices.'],
      links: [
        { label: 'Space Grotesk', href: 'https://github.com/google/fonts/tree/main/ofl/spacegrotesk' },
        { label: 'IBM Plex Mono', href: 'https://github.com/google/fonts/tree/main/ofl/ibmplexmono' },
        { label: 'MathJax', href: 'https://github.com/mathjax/MathJax' },
        { label: 'DejaVu notices', href: 'https://dejavu-fonts.github.io/License.html' },
      ],
    },
    {
      h: 'How this was made',
      text: [
        'The screenshots and the silent tour are real captures of the V2 application. An automated capture routine drove a local build, including a real worker run. The diagrams, formulas and wireframes are original case-study illustrations.',
        'I used AI assistance extensively for implementation, debugging, test design, interpreting results and preparing this case study. AEGIS is private: no public repository, publication, licence grant or endorsement is implied. Every record here describes a synthetic experiment.',
      ],
    },
  ],
};
