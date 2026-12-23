// ─────────────────────────────────────────────────────────────
//  Project 300 (mission P300): the full case study page.
//  Text: Ihor's own words from P300_Portfolio_Content/PAGE_CONTENT.md.
//  Images: public/media/p300/ (copied as they came; the sketch was put on white, lossless).
//  The login and main menu screens are left out on purpose: their background is someone else's art.
//  Edit text here; the page is mission-p300.html.
// ─────────────────────────────────────────────────────────────
import { picsIn, type CaseStudy, type Screen } from './casestudy';

const pic = picsIn('p300');
const shot = (name: string, alt: string, cap: string, sub: string, tag: string, w = 1920, h = 1080): Screen => ({
  ...pic(name, w, h, alt, cap, true), tag, sub,
});

export const p300: CaseStudy = {
  label: 'Project · Team lead · 4 people',
  intro: 'A MOBA made in Unity by four students. Two teams, two bases, and one goal: break the other team’s throne before they break yours. I lead the team and look after the part that makes everyone see the same game at the same time.',
  seo: {
    title: 'Project 300: multiplayer arena game',
    description: 'A MOBA made in Unity by a team of four. How we designed it, how the server keeps it fair, and everything that went wrong along the way.',
  },
  facts: [
    ['Role', 'Team lead, networking and core gameplay'],
    ['Platform', 'Windows PC · Unity 6'],
    ['Context', 'Year 3 team project at ATU Sligo'],
    ['Team', '4 people'],
  ],
  links: [],
  hero: [
    pic('app-01-tower-shoots', 1920, 1080, 'Top-down view of the arena. A tall red tower fires a large arrow at an archer hero.', 'Walk too close to the enemy tower and it lets you know'),
    pic('app-02-fight', 1920, 1080, 'An archer hero and a purple one-eyed Beholder shoot at each other in a grey test arena.', 'Two players, one fight'),
    pic('app-03-heroes', 1920, 1080, 'Three heroes on a dark background, each with a Play button: a warrior with sword and shield, an archer with a bow, and a purple Beholder.', 'Pick your fighter: Warrior, Archer or Beholder'),
  ],
  heroNote: 'Work in progress. The arena is grey boxes on purpose, and the 3D models are placeholders for now.',
  stats: [
    ['4', 'people, one shared game'],
    ['3', 'heroes you can play today'],
    ['14', 'small tests, just for attack timing'],
    ['1', 'server that has the final say'],
  ],
  rows: [
    {
      h: 'Where it came from',
      text: [
        'Project 300 is our big team project in Year 3. There are four of us, and we’re making a MOBA.',
        'If you’ve never played one, think League of Legends or Dota. You look at the map from above, you control one hero, and you push towards the enemy base with your team. Towers try to stop you. Break the throne and you win.',
        'It sounds simple. Then you remember that every player is on a different computer, and all of those computers have to agree on what just happened. So, no pressure.',
      ],
      figs: [{ ...pic('dg-01-how-a-match-plays', 2300, 1160, 'Diagram of a match: pick a hero, walk and fight, earn gold, buy cards, break the tower, destroy the throne.', 'One match, start to finish. Dashed boxes come next'), full: true }],
    },
    {
      h: 'The problem',
      quote: 'Players ask. The server decides.',
      text: [
        'An online game has to do two things that don’t like each other.',
        'It has to feel fast. You click, your hero goes. If that takes half a second, the game feels broken.',
        'It also has to be fair. If my computer can just say “I hit you for 9000 damage” and everyone believes it, the game is over before it starts.',
        'Most of my work on this project sits somewhere between those two.',
      ],
    },
    {
      h: 'My role',
      text: [
        'I lead the team, and I built the networking and a big part of the core gameplay: click to move, the camera, the heroes and their animations, towers and thrones, the first jungle creep, basic attacks, and the hero selection screen. I also set up the level we all work in.',
        'The rest of the game belongs to the rest of the team:',
      ],
      listKind: 'ul',
      list: [
        { b: 'Viktor', t: 'works on hero abilities, stats and mana. The first version of the attack code and the archer’s Power Shot and Triple Shot are Viktor’s work.' },
        { b: 'Nia', t: 'built the card shop and the inventory.' },
        { b: 'Serhii', t: 'built accounts, login, the main menu and the web API behind them.' },
      ],
      after: ['Leading mostly means making sure four people’s work ends up in one game. Everyone has their own branch, and everything goes through pull requests into one branch we share. Sometimes it even merges on the first try.'],
    },
    {
      h: 'How I designed it',
      text: [
        'I try not to start with code. I start with a question: how do the big games do it? Then I draw it.',
        'The best example is the tower. My first idea was a family tree of classes. There was a base “objective”, and the throne, the tower and the shrine all grew out of it. It looked neat until I asked where a jungle creep would go. It has health and it can die like a tower, but it’s not an objective. It just didn’t fit in the tree.',
        'So I drew it again as a table. Every unit is made of small parts. Everything has a team and health. After that you only add what you need: a tower gets “shoots enemies”, a hero gets “click to move”. That little table is still how units work in the game today.',
      ],
      figs: [{ ...pic('sketch-02-unit-parts', 800, 553, 'Table sketch with rows for tower, throne, hero, jungle creep and minions, and coloured boxes for the parts each one uses.', 'Step 1 · my original sketch from November: which unit gets which parts'), narrow: true }],
      more: [
        {
          text: ['For bigger features I keep a board. This one is for the basic attack. Green is the order I do things in, blue is what depends on what, and orange is what happens when somebody swings.'],
          figs: [{ ...pic('board-basic-attack', 2607, 2149, 'A hand-drawn style board with green steps, blue code parts and an orange flow of what happens during an attack.', 'Step 2 · my working board for the basic attack'), narrow: true }],
        },
        {
          text: ['Then I build the smallest version that works and play it with two players. One player is never enough. Things that look perfect on one screen love to fall apart on the second one.'],
          figs: [{ ...pic('dg-07-how-i-work', 2300, 1160, 'Loop diagram: look at the big games, draw it, build the small version, play it with two players, fix what broke, merge it.', 'Step 3 · the loop every feature goes through'), full: true }],
        },
        {
          text: ['The menus are next in line, so I mapped out which screens we need and what goes on each one. Grey boxes only, no colours yet. Some of these screens already work and some are still just boxes.'],
          figs: [
            { ...pic('wf-01-screen-map', 2400, 1560, 'Screen map from log in to main menu, hero pick, the match, the card shop and the match over screen.', 'Which screens we need. Dashed means not built yet'), full: true },
            { ...pic('wf-02-screens', 4080, 2180, 'Six simple wireframes: log in, main menu, pick a hero, the match, the card shop and match over.', 'What goes where, in grey boxes'), full: true },
          ],
        },
      ],
    },
    {
      h: 'Why it looks like this',
      text: ['It’s grey. I know. That’s the plan for now: make it play well first, then make it pretty. The choices that matter at this stage are about how it feels.'],
      listKind: 'ul',
      list: [
        { b: 'You look down at an angle.', t: 'The camera sits high and tilted, so you can see who’s coming but your hero still looks like a hero. Scroll to zoom, press Space to jump back to yourself, press Y to lock the camera on.' },
        { b: 'A click always answers.', t: 'Right-click the ground and a green marker pops up straight away, even before the server replies. It’s tiny, and it makes the game feel much faster.' },
        { b: 'Red and blue, nothing else.', t: 'Towers and thrones are painted in their team’s colour, so you know whose they are in half a second.' },
        { b: 'Towers are predictable.', t: 'They shoot creeps first, then heroes, and always the closest one. If you’ve played a MOBA before, you already know the rule.' },
        { b: 'The throne waits its turn.', t: 'You can’t hurt it while its tower is standing. No sneaking past the defence.' },
        { b: 'Cards instead of a long item list.', t: 'Each card has a colour, a name and a price. You get nine slots, so at some point you have to choose.' },
      ],
      figs: [{ ...pic('app-05-click-marker', 1280, 720, 'Four small green arrows on the ground mark the spot where the player clicked.', 'The green marker shows up the moment you click'), narrow: true }],
    },
    {
      h: 'How it works inside',
      text: ['There are three main pieces:'],
      listKind: 'ul',
      list: [
        { b: 'The game on your computer.', t: 'It reads your clicks and draws everything you see.' },
        { b: 'The server.', t: 'This is the referee. It moves the heroes, runs the towers and counts the damage. For now it lives inside the host’s game. Later it can move to its own machine.' },
        { b: 'The accounts service.', t: 'A small web API with a database. It looks after signing up and logging in.' },
      ],
      figs: [{ ...pic('dg-02-how-the-game-is-built', 2620, 1320, 'Diagram: each player’s game sends requests to the server and gets results back, downloads card files, and logs in through an accounts API with a PostgreSQL database.', 'The whole thing on one page'), full: true }],
      more: [
        {
          text: ['Here’s what happens when you right-click the ground. Your game shows the marker and asks the server, “can I walk there?” The server checks that the spot is on the map and that there’s a way to reach it. If there is, the server moves your hero, and everyone sees the same move.'],
          figs: [pic('dg-03-what-happens-when-you-click', 2860, 1180, 'Flow diagram of a click: your game asks, the server checks, then the server moves the hero and everyone sees it.', 'One click, from your mouse to everyone’s screen')],
        },
        {
          text: ['Shots were a fun one. Sending the position of every arrow, many times a second, to every player is a lot of traffic for something that lives for less than a second. So the server sends one small message: “this tower shoots this hero”. Every computer then flies its own arrow. They’re just for show, though. Only the server’s arrow does damage.'],
          figs: [
            pic('dg-04-one-tower-shot', 2420, 1200, 'Diagram of a tower shot: one message goes to everyone, the server’s shot does the damage and the players’ shots are only visual.', 'Everybody sees the shot, only one of them counts'),
            pic('app-04-same-moment-two-screens', 1920, 1080, 'Two game windows side by side, showing the same fight at the same moment from each player’s camera.', 'The same moment on two screens: the archer’s on the left, the Beholder’s on the right'),
          ],
        },
        {
          text: [
            'You can spot it in that picture. Same moment, same fight, but the arrows are a tiny bit apart, because each screen flies its own.',
            'And here’s that sketch from earlier, cleaned up. When we want a new unit, we mix the parts we already have.',
          ],
          figs: [{ ...pic('dg-05-units-from-parts', 2500, 1120, 'Diagram showing that every unit has a team and health, and each type adds its own parts.', 'Tower, throne, hero, creep: same base, different parts'), full: true }],
        },
      ],
    },
    {
      h: 'The database',
      text: [
        'The database is small, and that’s on purpose. It only knows about accounts.',
        'One table does nearly all the work: the user. It has your name, a scrambled version of your password (never the real one), the day you joined, and a token that’s there to keep you logged in. The other tables come with ASP.NET Identity. They’re ready for things like admin roles, but we don’t need them yet.',
        'Nothing about the match gets saved. Health, positions and cards live in the server’s memory while you play, and they’re gone when the match ends. Match history would be a nice thing to add one day. First we need matches that actually end.',
      ],
      figs: [{ ...pic('dg-06-database', 2360, 1150, 'Database diagram with a User table in the middle and grey ASP.NET Identity tables around it.', 'One busy table and a few that are waiting for their turn'), full: true }],
    },
    {
      h: 'Things that went wrong',
      quote: 'It wasn’t a bug. The hero was just dead.',
      text: ['My favourite part, now that it’s over.'],
      listKind: 'ul',
      list: [
        { b: 'The invisible arrows.', t: 'Towers were shooting and heroes were losing health, but nobody could see a single arrow. It turned out they were there the whole time, about two pixels big. The camera was just too far away.' },
        { b: 'The tower that gave up.', t: 'One day a tower stopped shooting halfway through a test. I went looking for the bug. There was no bug. The hero it was shooting at was already dead.' },
        { b: 'The archer who wouldn’t stop hugging the air.', t: 'Arms out, sliding across the map. That’s what a character does when its animation isn’t connected.' },
        { b: 'The edge of the world.', t: 'I made the map bigger and the heroes refused to walk on the new part. The ground was new, but the map they use to find their way was still the old one.' },
      ],
    },
    {
      h: 'What I learned',
      text: [],
      listKind: 'p',
      list: [
        { b: 'Test with two players from day one.', t: '“Works on my screen” means nothing in a multiplayer game.' },
        { b: 'The simple design usually wins.', t: 'Some of my first ideas were too clever. If a teammate can’t explain it after five minutes, it’s too complicated.' },
        { b: 'Draw first.', t: 'Moving a box on a sketch takes a second. Moving it in code takes an evening.' },
        { b: 'Leading people is its own kind of engineering.', t: 'Who owns what, small steps, and being honest when something isn’t done. That matters as much as the code.' },
      ],
    },
    {
      h: 'Where it is now',
      text: [
        'Two players can connect, pick a hero, walk around, fight each other and the jungle creep, get shot by towers, and fill their bags with cards.',
        'Right now we’re refactoring. The first version proved that the idea works. Now we’re going back through it to make it simpler and cleaner before we build the rest on top. It’s less exciting than new features, but future us will be grateful.',
      ],
    },
  ],
  screenShape: 'desktop',
  screensTitle: 'The game, screen by screen',
  screenRatio: [1280, 720],
  filters: ['Menus', 'Play', 'Shop'],
  screens: [
    shot('app-10-start-buttons', 'Start screen of the test arena with three buttons: Start Host, Start Server and Start Client.', 'Start', 'Plain buttons, big job: one player hosts, the others join.', 'Menus'),
    shot('app-03-heroes', 'Three heroes on a dark background, each with a Play button: a warrior, an archer and a purple Beholder.', 'Pick a hero', 'The Warrior fights up close, the Archer and the Beholder keep their distance.', 'Menus'),
    shot('app-05-click-marker', 'Four small green arrows on the ground mark the spot where the player clicked.', 'Move', 'Right-click and go. The marker is there before the server even answers.', 'Play', 1280, 720),
    shot('app-02-fight', 'An archer hero and a purple one-eyed Beholder shoot at each other in a grey test arena.', 'Fight', 'Archer against Beholder. Yes, that plank is an arrow. It’s a placeholder.', 'Play'),
    shot('app-06-creep', 'An archer hero shoots at a treasure chest monster in the arena.', 'Jungle', 'The treasure chest has teeth.', 'Play'),
    shot('app-01-tower-shoots', 'A tall red tower fires a large arrow at an archer hero.', 'Tower', '2000 health and very little patience.', 'Play'),
    shot('app-07-blue-base', 'Zoomed-out view of the blue base with a large blue cube, a tall blue tower and a small hero between them.', 'Blue base', 'The big cube is the throne. The tower keeps it safe.', 'Play'),
    shot('app-08-shop', 'Card shop with four cards, Barbarian, Fast&Furious, ManaSurge and Speedx2, with prices, and three bought cards in the slots below.', 'Card shop', 'Nia’s shop. No gold in the game yet, so today everything is free.', 'Shop'),
    shot('app-09-cards-in-bag', 'An archer in the arena with three coloured cards in the nine slots at the bottom of the screen.', 'Your cards', 'Three cards bought, six slots to go.', 'Shop'),
  ],
  screensHint: 'Work in progress · scroll sideways · tap a screen to see it full size',
  boardsTitle: 'Design files · Excalidraw',
  boards: [
    { ...pic('dg-01-how-a-match-plays', 2300, 1160, 'A match from hero pick to broken throne', 'A match from hero pick to broken throne'), tab: 'A match' },
    { ...pic('dg-02-how-the-game-is-built', 2620, 1320, 'Game, server, accounts and database', 'Game, server, accounts and database on one page'), tab: 'Architecture' },
    { ...pic('dg-03-what-happens-when-you-click', 2860, 1180, 'The trip one click takes', 'The trip one click takes'), tab: 'One click' },
    { ...pic('dg-04-one-tower-shot', 2420, 1200, 'One message, many arrows', 'One message, many arrows'), tab: 'Tower shot' },
    { ...pic('dg-05-units-from-parts', 2500, 1120, 'How a unit is put together', 'How a unit is put together'), tab: 'Units' },
    { ...pic('dg-06-database', 2360, 1150, 'The accounts database', 'The accounts database'), tab: 'Database' },
    { ...pic('dg-07-how-i-work', 2300, 1160, 'How a feature gets made', 'How a feature gets made'), tab: 'How I work' },
    { ...pic('wf-01-screen-map', 2400, 1560, 'Which screens we need', 'Which screens we need'), tab: 'Screen map' },
    { ...pic('wf-02-screens', 4080, 2180, 'Six wireframes', 'Six wireframes'), tab: 'Wireframes' },
  ],
  next: [
    { t: 'A real map', d: 'Three lanes, a proper jungle, and fewer grey boxes.' },
    { t: 'Minions and gold', d: 'Waves that walk down the lanes, and a reason to be nice to your wallet.' },
    { t: 'Matches that end', d: 'Health bars, coming back after you die, and a screen that says who won.' },
  ],
};
