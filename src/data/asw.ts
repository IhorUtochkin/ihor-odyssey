// ─────────────────────────────────────────────────────────────
//  A Small World (mission ASW): the full case study page.
//  Text: Ihor's own words from Small_WORLD_Portfolio_Content/01_STORY.md and 02_PAGE_PARTS.md.
//  Images: public/media/asw/. PNGs became lossless WebP (+ "-s" previews); JPGs are copied as they came.
//  The "December" side of each before / after pair is the same file as the world shot.
//  Edit text here; the page is mission-asw.html.
// ─────────────────────────────────────────────────────────────
import { picsIn, type CaseStudy, type Screen, type Pic } from './casestudy';

const pic = picsIn('asw');
const W = 1920, H = 1080; // world, night and before / after shots
const world = (name: string, alt: string, cap: string, tag: string, sub: string): Screen => ({ ...pic(name, W, H, alt, cap, true), tag, sub, sw: 1280, sh: 720 });
const ui = (name: string, alt: string, cap: string, tag: string, sub: string): Screen => ({ ...pic(`${name}.jpg`, 1024, 768, alt, cap), tag, sub, sw: 1024, sh: 768 });
const phone = (name: string, alt: string, cap: string, sub: string): Screen => ({ ...pic(name, 1170, 2532, alt, cap, true), tag: 'Phone', sub, phone: true, sw: 540, sh: 1169 });

const july = (n: string, alt: string): Pic => pic(`before-after-${n}-july`, W, H, alt);
const dec = (n: string, alt: string): Pic => pic(n, W, H, alt);

export const asw: CaseStudy = {
  label: 'Previous portfolio · solo',
  intro: 'My first real portfolio: a tiny 3D planet you walk around. Every building opens a part of my work, and flowers grow where you walk.',
  seo: {
    title: 'A Small World: my previous portfolio',
    description: 'A tiny 3D planet you walk around, made entirely from code. How I designed it, built it, kept it safe and upgraded it, July to December 2026.',
  },
  facts: [
    ['Role', 'Solo: idea, design, code, content, photos'],
    ['Platform', 'Web (desktop and phone), Cloudflare Pages'],
    ['Context', 'Personal project, my portfolio before this site'],
    ['Users', 'Recruiters, classmates, friends, anyone who finds it'],
  ],
  links: [{ label: 'Visit ↗', href: 'https://ihorutochkin.pages.dev', solid: true }],
  hero: [
    pic('world-02-spawn-golden-hour', W, H, 'A small hooded explorer stands by a wooden sign on a green path, under a warm evening sky.', 'Where you start: the explorer, the first sign, and a warm evening sky'),
    pic('ui-03-about.jpg', 1024, 768, 'The About Me panel open over the planet, with a portrait, a short bio and a button to read the CV.', 'Walk up to The Hearth and the About panel opens over the world'),
    pic('night-01-spawn-at-night', W, H, 'The same start spot at night, with glowing lanterns along the path and stars in the sky.', 'Come back after dark and the lanterns light the path'),
  ],
  stats: [
    ['7', 'landmarks, one per section'],
    ['0', '3D model files. All of it is code'],
    ['84', 'commits, July to December'],
    ['14', 'pull requests, 12 of them in one 4-day upgrade'],
  ],
  rows: [
    {
      h: 'Where it came from',
      text: [
        'In summer 2026 I needed a portfolio. The normal way is a page with a photo, a list of projects and a contact form. That works, but nobody remembers it. I’m a games student, so I wanted the portfolio itself to be the thing you remember.',
        'I had seen Bruno Simon’s site, where you drive a little car around and the website is a game. I loved that idea. For the look, I took inspiration from games like Sable (flat colours, clean outlines) and Wavetale (warm and soft). And there was one more reason: my own long-term game idea, Kindness Simulator. It’s a game where the only goal is to leave the world a bit better than you found it. I wanted a small piece of that feeling in my portfolio too.',
        'So the idea became: a tiny planet. You walk around it as a little hooded explorer. Each building is one section of my portfolio. And flowers grow wherever you walk. That last part has no practical use at all. I kept it anyway, because it’s the part people smile at.',
      ],
      figs: [{ ...pic('world-01-planet-overview', W, H, 'The whole small planet from above, with its landmarks, paths and trees.', 'The whole planet from above. It is small on purpose, so you always see the next landmark coming'), full: true }],
    },
    {
      h: 'The goal',
      text: ['I gave myself three rules from the start:'],
      listKind: 'ol',
      list: [
        { b: 'It must still work as a portfolio.', t: 'A recruiter with two minutes should find my CV, my projects and my email without playing anything. That’s why there’s always a “Browse sections instead” button and a dock at the bottom.' },
        { b: 'It must feel like a small, cosy world,', t: 'not a tech demo.' },
        { b: 'I must be able to update it without touching code.', t: 'New project, new photo, new CV line, all from the browser.' },
      ],
      figs: [
        pic('ui-01-welcome.jpg', 1024, 768, 'The welcome screen with a Start exploring button and a Browse sections instead link.', 'The welcome screen. Start exploring, or skip the game and browse'),
        pic('ui-02-exploring.jpg', 1024, 768, 'Exploring the planet: labels float over landmarks and a dock of sections sits at the bottom.', 'Exploring: labels float over landmarks, the dock is always at the bottom'),
      ],
    },
    {
      h: 'My role',
      text: [
        'I did everything on this one: the idea, the design, the code, the content and the photos. There was no team.',
        'I want to be honest about the tools too. A lot of the code, especially in the big visual upgrade at the end, was written together with AI. I planned with Claude in a project (we wrote a long spec together), and Claude Code did most of the typing in my repository, one pull request at a time. My job was to decide what we build, check every result on my PC and my phone, find what was wrong, and say “no, not like this” quite a lot. It felt less like typing code and more like being the lead of a very fast, very literal team member.',
      ],
    },
    {
      h: 'How I designed it',
      quote: 'The world is always there, and the UI floats on top of it.',
      text: [
        'I didn’t start in Figma. I started with the world, because the world is the layout.',
        'First I placed seven landmarks around the planet, one for each section: The Hearth (About), The Workshop (Projects), The Arcade Spire (Game Dev), The Signal Terminal (Software), The Lens Perch (Photography), The Learning Tree (Skills) and Beacon Point (Contact). They sit at different spots around the sphere, so when you walk, there’s always something new coming over the horizon.',
      ],
      figs: [{ ...pic('diagrams-07-the-planet-map', 3414, 3512, 'A map of the planet showing where the seven landmarks sit.', 'Where the seven landmarks sit on the planet'), narrow: true }],
      more: [
        {
          text: [
            'Then I sketched the screens that sit on top of the world. There are only four of them: the welcome screen, the “exploring” view with the dock, a section panel that opens when you reach a landmark, and the phone version, where the panel becomes a sheet that slides up from the bottom.',
            'That was the rule for the UI. You never leave the planet. Even when you’re reading my CV, you can see the world behind it.',
          ],
          figs: [{ ...pic('diagrams-04-wireframes', 6536, 2226, 'Four simple wireframes: welcome, exploring, a section open, and the phone layout.', 'The four screens: welcome, exploring, section open, phone'), full: true }],
        },
        {
          text: ['For the big upgrade at the end of November, I worked in small loops:'],
          listKind: 'ol',
          list: [
            { t: 'I spot something I don’t like, on my PC or my phone.' },
            { t: 'I plan the fix with Claude and we write it down in the spec.' },
            { t: 'Claude Code builds it on a branch.' },
            { t: 'A script takes the same screenshots every time (same spots, same time of day) and measures the speed.' },
            { t: 'I look at them, and at the real site on my phone.' },
            { t: 'If it’s good, I merge it. If not, back to step three.' },
          ],
        },
        {
          text: ['Twelve pull requests went through that loop in four days. The screenshot script was the best decision of the whole project. Without it, every “is it better now?” was just a feeling.'],
          figs: [{ ...pic('diagrams-05-how-i-worked', 4216, 2266, 'The working loop: plan, build, screenshot, check, merge.', 'Plan, build, screenshot, check, merge'), full: true }],
        },
      ],
    },
    {
      h: 'Why it looks like this',
      quote: 'Flowers where you walk. Not useful. Staying.',
      text: ['Every look decision came from a few rules:'],
      listKind: 'ul',
      list: [
        { b: 'Everything is code.', t: 'There are no 3D model files and no textures. Trees, the lighthouse, the cottage, the explorer, even the little icons are made from shapes in code. It keeps the site small, and it means I can change anything with a number.' },
        { b: 'Soft, not realistic.', t: 'I wrote a custom “soft toon” material. Light wraps around objects softly, and shadows are a light lilac colour instead of grey or black. That’s where most of the cosy feeling comes from.' },
        { b: 'Clear outlines.', t: 'Every object has a thin, tinted outline, a bit like a storybook. It makes the shapes easy to read, even on a small phone screen.' },
        { b: 'The sky follows your clock.', t: 'The sun and moon are set by your local time. If you visit in the evening, you get a golden sunset. Late at night, you get stars, a moon and glowing lanterns. Nobody asks for this feature, but it makes the place feel alive.' },
        { b: 'No quality cuts for phones.', t: 'At one point the phone version looked blurry and flat. I decided: everyone gets the best picture. We fixed the sharpness and kept the full look on mobile, and then worked on speed separately.' },
      ],
      figs: [
        pic('ui-11-flower-trail.jpg', 1024, 768, 'A trail of small flowers growing behind the explorer on the path.', 'Flowers grow where you walk. Zero practical use. My favourite feature'),
        pic('night-02-lighthouse-at-night', W, H, 'Beacon Point lighthouse at night, with lanterns lighting circles of ground.', 'Beacon Point at night. Each lantern lights its own circle of ground'),
      ],
    },
    {
      h: 'How it works inside',
      text: ['There are three parts, and they’re all quite small.'],
      listKind: 'p',
      list: [
        { b: '1. The page in your browser.', t: 'It’s one page made with React. Inside it there are two layers: the 3D planet (Three.js, through React Three Fiber) and the normal website UI on top: panels, the dock, menus. Both read the same content and the same state, so when you click “Projects” in the dock, the explorer also jumps over to The Workshop.' },
        { t: 'Walking on a sphere sounds hard, but the trick is simple: the explorer’s position is just one rotation around the planet’s centre. No physics engine. The camera follows, the sky stays locked to the horizon, and that’s it.' },
        { b: '2. A tiny server.', t: 'The site lives on Cloudflare Pages. Most of it is just static files. For the dynamic parts there are a few small functions: get and save the content, upload a photo, log in and out, and send a contact message.' },
        { b: '3. Storage and email.', t: 'Content and photos live in Cloudflare Workers KV. Contact messages go to my inbox through Resend.' },
      ],
      after: ['There’s also music, and it’s not a file either. It’s a small soundtrack generated live in the browser with the Web Audio API, about five minutes long, with a fade-out and a rest at the end.'],
      figs: [{ ...pic('diagrams-01-how-the-site-is-built', 5616, 3056, 'Architecture: the browser loads static files from Cloudflare Pages and talks to small functions, which use Workers KV for content and Resend for email.', 'One page, one planet, a tiny server'), full: true }],
    },
    {
      h: 'The database',
      text: ['I call it a database, but honestly it’s a key-value store with two kinds of keys.'],
      listKind: 'ul',
      list: [
        { b: 'site-content', t: 'holds one JSON document with all the text of the site: the intro, About me, every project, game dev, software, the photo albums, skills, contact. One document, one version number.' },
        { b: 'media:<id>', t: 'holds one uploaded file each: a photo or a PDF, plus its type and file name.' },
      ],
      after: [
        'Wherever the site needs a picture, it stores a short text “address” instead of the file. The beginning of that text says where to find it: “media:” means “it’s in KV”, “motif:” means “draw this picture with code”, “video:” means “it’s a YouTube or Vimeo link”, and anything else is a normal image link. My CV and portrait are fixed files in the site’s public folder.',
        'When I edit, I’m working on a draft. Visitors keep seeing the old version until I press “Save & publish”. Then the whole JSON document is sent to the server and replaces the old one. If KV is ever empty, the site still works, because it ships with built-in default content.',
        'Is this how I’d build a shop with ten thousand products? No. For a portfolio that one person edits a few times a month, one document is the simplest thing that works, and it’s easy to back up.',
      ],
      figs: [{ ...pic('diagrams-02-where-the-content-lives', 4736, 3146, 'Where the content lives: one JSON document and media files in KV, and the picture addresses that point to them.', 'One JSON document, a few media files, and the picture “addresses”'), full: true }],
    },
    {
      h: 'Keeping it safe',
      text: ['The admin mode is hidden at /#admin, but hidden is not the same as safe. So:'],
      listKind: 'ul',
      list: [
        { b: 'The password is a server secret.', t: 'It’s stored in Cloudflare, never in the code or the browser.' },
        { b: 'Logging in gives a signed cookie.', t: 'It’s HttpOnly (JavaScript can’t read it) and it lasts seven days. The signature means nobody can fake one.' },
        { b: 'Every write is checked on the server.', t: 'Saving content, uploading and deleting photos: the server checks the cookie each time, not just the UI.' },
        { b: 'Wrong password? Wait.', t: 'The server waits half a second before it says no. That makes guessing passwords very slow.' },
        { b: 'Uploads are limited.', t: 'Only images and PDFs, max 15 MB. And the browser shrinks photos to WebP (max 1800 px) before uploading, so they’re light for visitors too.' },
        { b: 'The contact form has a honeypot:', t: 'a hidden field that only bots fill in. If it’s filled, the message is quietly dropped. And if sending fails, the form offers a normal mailto link instead, so a message is never lost.' },
      ],
      figs: [{ ...pic('diagrams-03-how-i-edit-the-site', 5976, 2596, 'How editing works: admin login, a draft, publish, and photo upload, with the checks on the server.', 'Log in, edit a draft, publish. The server checks every step'), full: true }],
    },
    {
      h: 'The upgrade, and the bugs I found',
      text: [
        'The first version worked, but it looked a bit flat and plastic. At the end of November I did a big visual upgrade in phases: first a test setup with screenshots and speed numbers, then lighting, then the new soft toon materials, then outlines and glow, then the terrain and path, then the sun, moon and night.',
      ],
      compare: [
        { before: july('overview', 'The planet in July: flatter light and simpler shapes.'), after: dec('world-01-planet-overview', 'The planet in December: soft light, outlines and new terrain.'), cap: 'The planet before and after the visual upgrade', labels: ['July', 'December'] },
        { before: july('spawn-follow', 'The start spot in July.'), after: dec('world-02-spawn-golden-hour', 'The start spot in December.'), cap: 'Same spot, same time. New light, outlines and terrain', labels: ['July', 'December'] },
        { before: july('vista-about', 'The Hearth in July.'), after: dec('world-03-the-hearth-about', 'The Hearth in December.'), cap: 'The Hearth, before and after', labels: ['July', 'December'] },
        { before: july('vista-contact', 'Beacon Point in July.'), after: dec('world-09-beacon-point-contact', 'Beacon Point in December.'), cap: 'Beacon Point, before and after', labels: ['July', 'December'] },
      ],
      more: [
        {
          text: ['Some of my favourite bugs from that week:'],
          listKind: 'ul',
          list: [
            { b: 'The moon was following the camera.', t: 'It looked like a second sun stuck to your screen. Shadows also moved when you turned the camera, so they came “from two ways”.' },
            { b: 'Thin lines appeared along the horizon', t: 'like cracks in the planet. They came from the outline effect meeting the planet’s rim.' },
            { b: 'On phones, “High” quality looked worse than “Medium”.', t: 'The settings were mixed up. That’s when I decided that phones get the full look, no exceptions.' },
            { b: 'Lanterns didn’t light anything.', t: 'They glowed, but the ground around them stayed dark. We added real “light pools”, so at night each lantern lights its own little circle of path.' },
            { b: 'Small gaps', t: 'under the Workshop and Beacon Point, where you could see between the building and the ground.' },
          ],
          figs: [
            { ...pic('details-gap-fixes-a.jpg', 2606, 3004, 'Close-ups of the small gaps under the Workshop, before and after the fix.', 'Small gaps under buildings, found and fixed'), phone: true },
            { ...pic('details-gap-fixes-b.jpg', 2126, 4674, 'More close-ups of gaps under Beacon Point, before and after the fix.', 'More gap fixes, close up'), phone: true },
          ],
        },
        {
          text: ['In the last round I also redid the phone layout: a slimmer dock, a panel that slides up like a sheet, and a camera that sits a bit higher and further back, so you can see where you’re going. And I finally made the site findable on Google, with a sitemap, proper page info and real text that search engines can read.'],
          figs: [
            { ...pic('phone-07-about-BEFORE-phone-layout', 1170, 2532, 'The About panel on a phone before the redesign, covering almost the whole screen.', 'Before: the panel covered almost everything'), phone: true },
            { ...pic('phone-02-about', 1170, 2532, 'The About panel on a phone after the redesign, as a sheet sliding up from the bottom.', 'After: sections slide up as a sheet'), phone: true },
            { ...pic('phone-01-exploring', 1170, 2532, 'Exploring on a phone with a slim dock and the camera a bit higher.', 'Slim dock, camera a bit higher, so you see the path ahead'), phone: true },
          ],
        },
      ],
    },
    {
      h: 'What I learned',
      text: [],
      listKind: 'p',
      list: [
        { b: 'Measure, don’t guess.', t: 'The screenshot and speed script changed everything. Before it, I was arguing with my own memory about whether something looked better.' },
        { b: 'Check on the real device.', t: 'Many problems only showed up on my phone. The desktop looked fine, the phone looked blurry, and I would never have known from the PC.' },
        { b: 'Working with AI is a skill.', t: 'Claude Code is fast, but it does exactly what you describe. The quality of the result depended on how clearly I described the problem, and how carefully I checked the answer. A good spec saved more time than any clever prompt.' },
        { b: 'Small is a feature.', t: 'One page, one planet, one JSON document, no models. Every time I kept something simple, it was easier to fix later.' },
      ],
    },
    {
      h: 'Where it is now',
      text: [
        'A Small World was my portfolio from July to December 2026. In December I moved to a new site, the one you’re reading now. The planet is still online at ihorutochkin.pages.dev, and I’m keeping it there as a piece of history.',
        'A few things were planned but never done: grass that moves in the wind, a smoother first load, and a brighter colour pass. Maybe one day I’ll come back and turn this little planet into something more playful. Flowers are already growing there, after all.',
      ],
      link: { label: 'Visit the planet ↗', href: 'https://ihorutochkin.pages.dev' },
    },
  ],
  screenShape: 'desktop',
  screensTitle: 'The world, screen by screen',
  screenRatio: [1280, 720],
  filters: ['World', 'Sections', 'Night', 'Phone', 'Before & after'],
  screens: [
    world('world-01-planet-overview', 'The whole planet from above.', 'Planet', 'World', 'The whole planet from above. It is small on purpose, so you always see the next landmark coming.'),
    world('world-02-spawn-golden-hour', 'The explorer at the start sign.', 'Start', 'World', 'The start. The sign points you toward the first landmarks.'),
    world('world-03-the-hearth-about', 'A cottage with a campfire.', 'The Hearth', 'World', 'A cottage with a campfire. It opens “About me”.'),
    world('world-04-the-workshop-projects', 'The Workshop building.', 'The Workshop', 'World', 'Where the projects live.'),
    world('world-05-the-arcade-spire-gamedev', 'The Arcade Spire tower.', 'The Arcade Spire', 'World', 'For game development.'),
    world('world-06-the-signal-terminal-software', 'The Signal Terminal.', 'The Signal Terminal', 'World', 'For software work.'),
    world('world-07-the-lens-perch-photography', 'A big camera on a tripod.', 'The Lens Perch', 'World', 'A big camera on a tripod, for my photography.'),
    world('world-08-the-learning-tree-skills', 'A big tree.', 'The Learning Tree', 'World', 'For skills and education.'),
    world('world-09-beacon-point-contact', 'The lighthouse.', 'Beacon Point', 'World', 'The lighthouse. Send a message from here.'),
    world('world-10-the-pond', 'A small pond.', 'The pond', 'World', 'No section, it’s just nice.'),
    ui('ui-11-flower-trail', 'Flowers growing behind the explorer.', 'Flower trail', 'World', 'Flowers grow where you walk. Zero practical use. My favourite feature.'),
    ui('ui-01-welcome', 'The welcome screen.', 'Welcome', 'Sections', 'Start exploring, or skip the game and browse.'),
    ui('ui-02-exploring', 'Exploring with floating labels and the dock.', 'Exploring', 'Sections', 'Labels float over landmarks, the dock is always at the bottom.'),
    ui('ui-03-about', 'The About Me panel.', 'About me', 'Sections', 'With my photo, a short story and the CV download.'),
    ui('ui-04-projects', 'The Projects panel with filters.', 'Projects', 'Sections', 'With filters and featured work.'),
    ui('ui-05-gamedev', 'The Game development panel.', 'Game development', 'Sections', 'Game development.'),
    ui('ui-06-software', 'The Software development panel.', 'Software', 'Sections', 'Software development.'),
    ui('ui-07-photography', 'The Photography albums panel.', 'Photography', 'Sections', 'Photography albums.'),
    ui('ui-08-skills', 'The Skills panel.', 'Skills', 'Sections', 'With levels, experience and education.'),
    ui('ui-09-contact', 'The Contact panel with a message form.', 'Contact', 'Sections', 'The form sends the message straight to my inbox.'),
    ui('ui-10-project-page', 'A project page.', 'Project page', 'Sections', 'Every project gets its own page, made automatically from the content.'),
    ui('ui-12-quality-menu', 'The quality menu.', 'Quality menu', 'Sections', 'Auto picks for you, but everyone can have High.'),
    world('night-01-spawn-at-night', 'The start spot at night.', 'Start at night', 'Night', 'The same start spot at 22:00. The sky follows your local time.'),
    world('night-02-lighthouse-at-night', 'The lighthouse at night with lanterns.', 'Beacon Point', 'Night', 'Each lantern lights its own circle of ground.'),
    world('night-03-learning-tree-at-night', 'The Learning Tree under the stars.', 'The Learning Tree', 'Night', 'Under the stars.'),
    world('night-04-walking-into-the-night-side', 'Walking into the dark side of the planet.', 'The night side', 'Night', 'Walk far enough and you reach the dark side of the planet.'),
    ui('night-05-welcome-at-night', 'The welcome screen late in the evening.', 'Welcome', 'Night', 'The welcome screen late in the evening.'),
    ui('night-06-exploring-at-night', 'A night walk with lanterns and fireflies.', 'Night walk', 'Night', 'With lanterns and fireflies.'),
    phone('phone-01-exploring', 'Exploring on a phone.', 'Exploring', 'Slim dock, camera a bit higher so you see the path ahead.'),
    phone('phone-02-about', 'The About sheet on a phone.', 'About me', 'Sections slide up as a sheet.'),
    phone('phone-03-projects', 'Projects on a phone.', 'Projects', 'Projects on a small screen.'),
    phone('phone-04-project-page', 'A project page on a phone.', 'Project page', 'A project page on the phone.'),
    phone('phone-05-skills', 'Skills on a phone.', 'Skills', 'Skills.'),
    phone('phone-06-contact', 'Contact on a phone.', 'Contact', 'Contact.'),
    phone('phone-07-about-BEFORE-phone-layout', 'The old phone layout.', 'Before the redesign', 'The panel covered almost everything.'),
    world('before-after-overview-july', 'The planet in July.', 'Planet · July', 'Before & after', 'The planet before the visual upgrade.'),
    world('world-01-planet-overview', 'The planet in December.', 'Planet · December', 'Before & after', 'And after it.'),
    world('before-after-spawn-follow-july', 'The start spot in July.', 'Start · July', 'Before & after', 'Same spot, same time…'),
    world('world-02-spawn-golden-hour', 'The start spot in December.', 'Start · December', 'Before & after', '…new light, outlines and terrain.'),
    world('before-after-vista-about-july', 'The Hearth in July.', 'The Hearth · July', 'Before & after', 'The Hearth, before…'),
    world('world-03-the-hearth-about', 'The Hearth in December.', 'The Hearth · December', 'Before & after', '…and after.'),
    world('before-after-vista-contact-july', 'Beacon Point in July.', 'Beacon Point · July', 'Before & after', 'Beacon Point, before…'),
    world('world-09-beacon-point-contact', 'Beacon Point in December.', 'Beacon Point · December', 'Before & after', '…and after.'),
    { ...ui('details-gap-fixes-a', 'Close-ups of gaps under the Workshop.', 'Gap fixes', 'Before & after', 'Close-ups of small gaps under buildings that I found and fixed.'), w: 2606, h: 3004, sw: 1280, sh: 720, long: true },
    { ...ui('details-gap-fixes-b', 'Close-ups of gaps under Beacon Point.', 'More gap fixes', 'Before & after', 'More of them, close up.'), w: 2126, h: 4674, sw: 1280, sh: 720, long: true },
  ],
  screensHint: 'Scroll sideways · tap a screen to see it full size',
  boardsTitle: 'Design files · Excalidraw',
  boards: [
    { ...pic('diagrams-04-wireframes', 6536, 2226, 'Wireframes of the four screens', 'The four screens: welcome, exploring, section open, phone'), tab: 'Wireframes' },
    { ...pic('diagrams-05-how-i-worked', 4216, 2266, 'The working loop', 'Plan, build, screenshot, check, merge'), tab: 'How I worked' },
    { ...pic('diagrams-01-how-the-site-is-built', 5616, 3056, 'How the site is built', 'Browser, Cloudflare Pages, functions, KV and email'), tab: 'Architecture' },
    { ...pic('diagrams-02-where-the-content-lives', 4736, 3146, 'Where the content lives', 'One JSON document, media files and picture addresses'), tab: 'Database' },
    { ...pic('diagrams-03-how-i-edit-the-site', 5976, 2596, 'How I edit the site', 'Admin login, draft, publish, photo upload'), tab: 'Editing & safety' },
    { ...pic('diagrams-06-one-frame', 6296, 2186, 'What happens in one frame', 'What happens between a key press and the picture'), tab: 'One frame' },
    { ...pic('diagrams-07-the-planet-map', 3414, 3512, 'The planet map', 'Where the seven landmarks sit'), tab: 'Planet map' },
  ],
  next: [
    { t: 'Grass that moves', d: 'Thick grass that bends in the wind and around the explorer.' },
    { t: 'A smoother start', d: 'Remove the small freeze when the world first loads.' },
    { t: 'Brighter colours', d: 'One more colour pass to make the world as bright and happy as I imagined it.' },
  ],
};
