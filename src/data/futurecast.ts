// ─────────────────────────────────────────────────────────────
//  Future Cast production system (mission FC-01): the full case study page.
//  Text: Ihor's own words from FutureCast_Portfolio_Content/FC-01_page_content.md.
//  Images: public/media/futurecast/ (lossless WebP; screens also have a small "-s" preview).
//  All screenshots use made-up demo data. Edit text here; the page is mission-fc-01.html.
// ─────────────────────────────────────────────────────────────
import { picsIn, type CaseStudy, type Screen } from './casestudy';

const pic = picsIn('futurecast');
const shot = (name: string, h: number, alt: string, cap: string, tag: string): Screen => ({
  ...pic(name, 2880, h, alt, cap, true), tag, long: h > 1900,
});

export const futurecast: CaseStudy = {
  label: 'Professional · production system',
  facts: [
    ['Role', 'Sole developer: idea to deployment'],
    ['Platform', 'Web · ASP.NET Core + React, on Azure'],
    ['Context', 'Software engineering role at an R&D centre'],
    ['Users', 'The whole team, each with their own role'],
  ],
  links: [{ label: 'Get in touch →', href: 'index.html#comms', solid: true }],
  hero: [
    pic('app-01-dashboard', 2880, 1800, 'The Future Cast dashboard: active projects, budget managed, team members, budget vs spent by project and budget by programme', 'The dashboard: the whole portfolio at a glance'),
    pic('app-02-projects', 2880, 1800, 'The Projects page with a tab for each funding programme', 'One tab per funding programme, plus company projects'),
    pic('app-03-project-detail', 2880, 1800, 'One project’s page: funding, budget, partners and team', 'Everything about one project on one page'),
  ],
  heroNote: 'All screenshots use made-up demo data. No real people, projects or figures.',
  stats: [
    ['1', 'developer: me, from the first table to the last deploy'],
    ['15+', 'areas in one app: HR, time, leave, projects, finance, bookings…'],
    ['~40', 'database tables behind it'],
    ['0', 'spreadsheets on someone’s laptop'],
  ],
  rows: [
    {
      h: 'Where it came from',
      text: [
        'When I joined Future Cast, the company was doing a lot of good work. The problem was finding any of it. Projects lived in one spreadsheet, staff details in another, leave in emails, budgets somewhere else. Every report started with “who has the latest version?”',
        'Someone had to bring all of it into one place, and I said I’d do it. I was a student working part-time, and it was the biggest thing I’d ever built. So, no pressure.',
      ],
    },
    {
      h: 'The problem',
      text: [
        'Spreadsheets are great until five people need the same one. Then you get copies of copies, nobody knows which is right, and there’s no record of who changed what. And there’s no real way to say “you can see this, but not that”. A spreadsheet with salaries in it is either open to you or it isn’t.',
        'The team needed one system that worked the way they already work. It had to feel easy enough that people would actually use it, not go back to Excel after a week.',
      ],
    },
    {
      h: 'My role',
      text: ['All of it. I sat with the people who’d use it, worked out what they needed, designed the database, built the API and the screens, set up the cloud hosting, and I still look after it. When something breaks, it’s my phone that should ring. (Luckily it mostly doesn’t.)'],
    },
    {
      h: 'How I designed it',
      quote: 'Those spreadsheets turned out to be the best requirements document I could get.',
      text: [
        'I didn’t start with screens. I started by listening. I asked people to show me the spreadsheets they used every day, and what annoyed them about them. Every column was a field someone actually needed.',
        'Then I sketched. Grey boxes, arrows, no colours. Just enough to see which screens I needed and what goes on each one.',
        'Next came the data model. I drew the tables and the links between them before writing a single screen, because changing a box on paper takes seconds, and changing a database that’s full of real data takes a lot longer.',
        'After that I built it one module at a time. HR first, then projects, then leave, bookings, finance and the rest. Each one went through the same loop: build it, show it to the people who’ll use it, write down what they say, fix it, ship it. Some of the best features came straight from those demos. For example, someone asked for a way to send a review date straight into their calendar, so now there’s an “Add to Outlook” button.',
      ],
      figs: [
        pic('dg-00-wireframes', 4280, 1260, 'Rough wireframes in grey boxes: sign in, dashboard, projects, project page and more', 'Step 1 · rough wireframes, grey boxes only'),
        { ...pic('dg-04-design-process', 2200, 1220, 'The design loop: look at the spreadsheets, draw the data model, then build, demo, note feedback, fix and ship one module at a time', 'Step 2 · small loops, one module at a time'), narrow: true },
      ],
    },
    {
      h: 'Why it looks like this',
      text: ['The people using this aren’t developers. They’re project managers, trainers and finance people with a lot on their plate. So the rules were simple:'],
      listKind: 'ul',
      list: [
        { b: 'Calm, not busy.', t: 'Soft cards, lots of white space, one strong colour (blue) for “you can click this”.' },
        { b: 'The important number first.', t: 'Every page opens with the thing you came for: budget left, days of leave left, what’s due next.' },
        { b: 'Same layout everywhere.', t: 'Menu on the left, page title at the top, table or cards below. Once you’ve used one page, you know how to use them all.' },
        { b: 'Tabs that match how people think.', t: 'The team talks about projects by funding programme, so the Projects page has a tab for each programme. Staff can even add new programmes themselves, without asking me.' },
        { b: 'Charts you can read in two seconds.', t: 'Bars for “budget vs spent”, a donut for “where the money comes from”. No 3D, no clutter.' },
      ],
      after: ['I used shadcn/ui components and Tailwind, so everything looks consistent without me hand-styling each button.'],
      figs: [pic('app-04-analytics', 2880, 1800, 'Analytics page with filters by programme and project, budget charts and totals', 'Analytics: filter by programme or by one project')],
    },
    {
      h: 'How it works inside',
      text: ['There are three parts:'],
      listKind: 'ol',
      list: [
        { b: 'The React app.', t: 'That’s everything you see and click.' },
        { b: 'The C# API.', t: 'This is the brain. It checks who you are, what you’re allowed to do, and applies the business rules.' },
        { b: 'The SQL database.', t: 'That’s where everything is kept.' },
      ],
      after: [
        'The nice part is that the API also serves the React app, so one deploy ships the whole product. When I add a new table, the database updates itself the next time the app starts. No manual steps, nothing to forget.',
        'Say a manager presses Save on a project. The app sends that to the API with a login token. The server asks three questions. Are you signed in? Is your role allowed to do this? Which fields are you allowed to see? Only then does it save, and it writes a line in the audit log: who did what, and when.',
      ],
      figs: [
        pic('dg-01-how-the-app-is-built', 2700, 1490, 'Architecture: staff use the React app in any browser; it talks to the C# API with a login token; the API uses EF Core to reach the SQL database and stores files; all hosted on Microsoft Azure', 'One web app, one database, all in the cloud'),
        pic('dg-03-what-happens-on-save', 2840, 1120, 'What happens on Save: the request goes to the API, which checks sign-in, role and field access, then saves and writes an audit log line', 'The same checks, on the server, for every request'),
      ],
    },
    {
      h: 'The database',
      text: [
        'There are about 40 tables, but the idea is simple. Project sits in the middle. A project has funding details, work packages (each with activities and deliverables), partners, a team, and budget lines. Employee is the other big one. Leave, time entries, reviews and documents all hang off it. A team member row links the two, with their role and hours on that project.',
        'One rule I stuck to: work things out from the data instead of storing them twice. “Overdue”, “days of leave left” or “% of budget spent” are always calculated, never typed in. So they can’t drift out of date.',
      ],
      figs: [pic('dg-02-database-simplified', 3440, 1700, 'Simplified database: Project in the middle with funding, work packages, partners, team members and budget lines; Employee with leave, time entries, reviews and documents', 'The tables that matter most, and how they connect')],
    },
    {
      h: 'Keeping it safe',
      quote: 'Hiding a button is nice, but it’s not security.',
      text: ['This system holds the kind of data people really care about, like contracts, reviews and pay. So security wasn’t a “later” job.'],
      listKind: 'ul',
      list: [
        { b: 'Everyone has a role,', t: 'and the role decides what they can do.' },
        { b: 'The checks happen on the server,', t: 'not just in the screens.' },
        { b: 'Private fields never leave the server.', t: 'A manager can see a colleague’s job title, but not their salary or home details. Some details are private by default, and each person can choose what to show.' },
        { b: 'Every change is logged.', t: 'If something looks wrong, you can see who changed it and when.' },
        { b: 'Money stays with finance.', t: 'Budgets and invoices are only visible to the finance role.' },
      ],
    },
    {
      h: 'Quality management (QMS)',
      text: [
        'Future Cast also runs accredited training, which means audits, policies, reviews and a lot of evidence to keep in order. The quality team needed a proper place for all of that, and they already lived in Microsoft 365. So instead of building something new, I used what they had and set up a SharePoint quality site properly.',
        'I designed the structure and wrote a PowerShell script that builds the whole site in about five minutes: seven lists, four document libraries, all the columns and filtered views. If it fails halfway, you can just run it again.',
        'The design choices mattered more than the script:',
      ],
      listKind: 'ul',
      list: [
        { b: 'One actions list, not two.', t: 'The first plan had separate lists for “corrective actions” and “audit findings”, both with owners and due dates. That gives you two different answers to “how many open actions do we have?”. Now every action lives in one list, with a “source” column saying where it came from: an audit, a review, learner feedback or a complaint.' },
        { b: 'No “Overdue” button.', t: '“Overdue” isn’t a choice someone makes. It’s just the date. If it’s a dropdown, someone has to remember to change it, and on the morning of an audit nobody has. So it’s a view that works it out by itself.' },
        { b: 'No extra licences.', t: 'A Power BI dashboard looked nice, but everyone viewing it would need a paid licence. SharePoint’s own views and formatting do most of the job for free, and the lists are already shaped for Power BI if it’s ever needed.' },
        { b: 'Reminders, not memory.', t: 'Automatic emails for policy reviews coming up, actions going overdue and programmes moving to the next stage.' },
      ],
      figs: [pic('dg-05-quality-management', 2920, 1460, 'Quality management: audits, reviews, learner feedback and complaints all flow into one actions list, with policies, evidence and reminders around it', 'Everything that raises a problem flows into one actions list')],
    },
    {
      h: 'What I learned',
      text: [],
      listKind: 'p',
      list: [
        { b: 'Talk to people first.', t: 'The spreadsheets people already use tell you more than any requirements meeting.' },
        { b: 'Get the data model right early.', t: 'The screens changed many times. The core tables barely did, and that’s why the screens were cheap to change.' },
        { b: 'Security is a design decision.', t: 'It’s much easier to build “who can see what” in from day one than to bolt it on later.' },
        { b: 'Owning a live system is different.', t: 'Deploying, fixing, answering “why can’t I see this?”, and planning the next feature. That’s all part of the job, not extra.' },
      ],
    },
    {
      h: 'Could this work for your business?',
      text: [
        'Probably, yes. Most small and medium companies have the same story: good people, good work, and data scattered across spreadsheets, inboxes and shared drives.',
        'The approach is the same every time:',
      ],
      listKind: 'ol',
      list: [
        { b: 'Look at how you work now.', t: 'Your spreadsheets, your forms, your weekly reports.' },
        { b: 'Design the data around that,', t: 'so the system fits your team, not the other way round.' },
        { b: 'Build it in small pieces.', t: 'You see something working every couple of weeks and tell me what to change.' },
        { b: 'Make it safe from day one,', t: 'with roles, private fields and a full history of changes.' },
        { b: 'Use what you already pay for.', t: 'If Microsoft 365 or SharePoint can do the job, we use it. If it can’t, we build exactly what’s missing.' },
      ],
      after: ['If that sounds like your company, get in touch.'],
      link: { label: 'Get in touch →', href: 'index.html#comms' },
    },
  ],
  screenShape: 'desktop',
  filters: ['Core', 'Projects', 'People', 'Operations'],
  screens: [
    shot('app-00-login', 1800, 'Sign-in screen', 'Sign in', 'Core'),
    shot('app-01-dashboard', 1800, 'Dashboard with project, budget and team totals and two charts', 'Dashboard', 'Core'),
    shot('app-02-projects', 1800, 'Projects page with a tab for each funding programme', 'Projects, tabbed by programme', 'Projects'),
    shot('app-03-project-detail', 1800, 'One project’s page', 'Project page', 'Projects'),
    shot('app-03-project-detail-full', 6400, 'A project page, full length: budget, partners, team and work packages', 'Project page, full length: budget, partners, team, work packages', 'Projects'),
    shot('app-04-analytics', 1800, 'Analytics with filters and charts', 'Analytics', 'Projects'),
    shot('app-04-analytics-full', 4004, 'Analytics, full length', 'Analytics, full length', 'Projects'),
    shot('app-05-employees', 1800, 'Team directory', 'Team directory', 'People'),
    shot('app-06-employee-detail', 1800, 'Employee profile with private fields hidden', 'Employee profile, with privacy built in', 'People'),
    shot('app-07-leave', 1800, 'Leave page: balance, approvals and a team calendar', 'Leave: balance, approvals, team calendar', 'People'),
    shot('app-08-bookings', 1800, 'Room bookings calendar', 'Room bookings', 'Operations'),
    shot('app-09-tasks', 1800, 'Tasks list', 'Tasks', 'Operations'),
  ],
  screensHint: 'Demo data only · scroll sideways · tap a screen to see it full size',
  boardsTitle: 'Design files · Excalidraw',
  boards: [
    { ...pic('dg-00-wireframes', 4280, 1260, 'Rough wireframes in grey boxes', 'Rough wireframes, grey boxes only'), tab: 'Wireframes' },
    { ...pic('dg-04-design-process', 2200, 1220, 'The design loop, one module at a time', 'Small loops, one module at a time'), tab: 'How I worked' },
    { ...pic('dg-01-how-the-app-is-built', 2700, 1490, 'How the app is built', 'One web app, one database, all in the cloud'), tab: 'Architecture' },
    { ...pic('dg-02-database-simplified', 3440, 1700, 'The simplified database', 'The tables that matter most'), tab: 'Database' },
    { ...pic('dg-03-what-happens-on-save', 2840, 1120, 'Security checks on every save', 'The same checks, on the server, for every request'), tab: 'Security checks' },
    { ...pic('dg-05-quality-management', 2920, 1460, 'Quality management structure', 'Everything flows into one actions list'), tab: 'Quality management' },
  ],
  next: [
    { t: 'Finance that fills itself in', d: 'Bring spending in from the accounting system, so budgets and actuals sit side by side without anyone retyping numbers.' },
    { t: 'Calendar and email, joined up', d: 'Reviews, bookings and deadlines go straight into people’s Outlook calendars, without the copy-paste.' },
    { t: 'A full quality module', d: 'Grow the quality work into a proper QMS, with audits, actions and evidence linked to the projects and people already in the system.' },
  ],
};
