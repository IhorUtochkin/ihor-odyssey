// ─────────────────────────────────────────────────────────────
//  Lumen (mission HWT): the full case study page.
//  Text: Ihor's own words from Lumen_Page_Text.md. Images: public/media/lumen/ (lossless WebP,
//  phone screens also have a small "-s" preview). Edit text here; the page is mission-hwt.html.
// ─────────────────────────────────────────────────────────────
import { ver } from '../lib/ver';

export type Pic = { src: string; w: number; h: number; alt: string; cap?: string; small?: string; narrow?: boolean };
const pic = (name: string, w: number, h: number, alt: string, cap?: string, small = false): Pic => ({
  src: ver(`media/lumen/${name}.webp`), w, h, alt, cap, small: small ? ver(`media/lumen/${name}-s.webp`) : undefined,
});

export type CaseRow = { h: string; text: string[]; figs?: Pic[]; quote?: string };
export type CaseStudy = {
  label: string;
  facts: [string, string][];
  links: { label: string; href: string; solid?: boolean }[];
  hero: Pic[];
  stats: [string, string][];
  rows: CaseRow[];
  screens: (Pic & { theme: 'light' | 'dark' })[];
  landscape: Pic[];
  boards: (Pic & { tab: string })[];
  next: { t: string; d: string }[];
};

export const lumen: CaseStudy = {
  label: 'Android app · university project',
  facts: [
    ['Role', 'Idea, design and build'],
    ['Platform', 'Android · Kotlin + Jetpack Compose'],
    ['Context', 'University app assignment'],
    ['Quality', '216 automated tests, all passing'],
  ],
  links: [
    { label: 'Source code ↗', href: 'https://github.com/IhorUtochkin/Lumen', solid: true },
    { label: 'Clickable prototype ↗', href: 'https://www.figma.com/proto/wSDKIlf3QrvCl4Al4n3Via/Lumen-%E2%80%93-Design?node-id=25-156&page-id=2%3A6&starting-point-node-id=25%3A156&scaling=scale-down' },
  ],
  hero: [
    pic('hero-1', 1920, 1080, 'Lumen in dark mode: a habit’s detail page, the Today screen with Lumi, and Insights', 'Habit detail, Today and Insights in dark mode'),
    pic('hero-2', 1920, 1080, 'Photo check-in: camera, mood and note, then the habit’s history', 'Check in with a photo, a mood and a note'),
    pic('hero-3', 1920, 1080, 'Lumen in landscape: navigation rail on the left, progress and habits side by side', 'Landscape: the menu moves to the side'),
  ],
  stats: [
    ['7', 'screens, in portrait and landscape, light and dark'],
    ['5', 'moods for Lumi, from happy to sad'],
    ['2', 'database tables — habits and check-ins'],
    ['216', 'automated tests, all passing'],
  ],
  rows: [
    {
      h: 'Where it came from',
      text: ['I’d wanted to build a habit app for a while. To be honest, I just kept putting it off. Then an app assignment came up at uni and I ran out of excuses, so I built the one I’d been thinking about.'],
    },
    {
      h: 'The problem',
      text: ['Starting a habit is easy. Still doing it a few weeks later is the hard bit. Logging it feels like a chore, you can’t see if you’re getting anywhere, and one day you just stop opening the app. I wanted something you open, tap once, and get on with your day.'],
    },
    {
      h: 'Meet Lumi',
      quote: 'It’s easy to ignore a number. It’s a lot harder to ignore a sad firefly.',
      text: [
        'Lumi has five moods: happy while you’re getting there, glowing when you’re on a good streak, cheering when the whole day is done, and sleepy when your room goes dark. And if you try to delete a habit? Yeah, Lumi takes that one personally.',
        'Lumi is drawn in code, so it floats and glows instead of sitting there like a sticker.',
      ],
      figs: [
        pic('lumi-moods', 1920, 1080, 'Lumi’s five moods: happy, glowing, cheering, sleepy and sad', 'Five moods: happy, glowing, cheering, sleepy — and sad when you hit delete'),
        pic('lumi-happy-sad', 1920, 1080, 'Lumi cheering when the day is done, and sad in the delete dialog', 'All done vs. “Delete Drink water?”'),
      ],
    },
    {
      h: 'How I designed it',
      text: [
        'I started with boxes and arrows, just to work out which screens I needed. It came to seven. Then I drew them all in Figma: portrait first, then landscape, then dark mode.',
        'Next I linked the screens into a clickable prototype and used it like a normal person would. Add a habit, tick it, take a photo, change my mind, delete something. That’s where I found the annoying bits. There was no way back if you ticked something by mistake, so I added Undo. Delete was too easy to hit, so now it asks first. And the photo felt like homework, so I made it optional.',
      ],
      figs: [
        pic('dg-screens', 3355, 1110, 'Screen map: onboarding leads to Today, which opens New habit, Habit details, Photo check-in, Insights and Settings', 'Step 1 · the screen map: seven screens, all reached from Today'),
        pic('wf-portrait', 3700, 1197, 'Figma designs of all seven screens in portrait', 'Step 2 · all seven screens in Figma'),
        pic('figma-to-app', 1920, 1080, 'The Figma design of Today next to the real app', 'Step 3 · from Figma to the real app'),
      ],
    },
    {
      h: 'Why it looks like this',
      text: [
        'The colours come from Lumi: warm amber from the glow and soft purple from the body. The headings use a round, friendly font because I didn’t want it to feel like a spreadsheet. And the tick button is big, because it’s the one thing you’ll press every day.',
        'I’m a dark mode person myself, so dark got as much care as light. There’s also an Adaptive mode that uses the phone’s light sensor. Turn the lights off and the app goes dark with you. Turn the phone sideways and the menu moves to the side, so there’s room for your progress and your habits next to each other.',
      ],
      figs: [pic('light-dark-sleepy', 1920, 1080, 'Today in light, dark, and the sleepy evening state', 'Light, dark — and sleepy when the room goes dark')],
    },
    {
      h: 'How it works inside',
      text: [
        'Say you tick “Drink water”. The screen passes that on to its ViewModel, which does the thinking. The repository saves it, and the database keeps it. Once the data changes, the screen updates by itself.',
        'Once a day, Lumen also checks if you’ve still got something left to do. If you have, Lumi sends you a small reminder. If you’re done, it leaves you alone.',
      ],
      figs: [pic('dg-architecture', 2759, 552, 'Architecture: screens send taps to ViewModels, then the repository, then the database; changes flow back to the screen', 'Screens → ViewModels → Repository → Database, and back by itself')],
    },
    {
      h: 'The database',
      text: [
        'There are two tables, and that’s it. One for habits, one for check-ins. Every time you log something, it’s saved as a check-in that belongs to a habit. Streaks and stats are worked out from those check-ins, so they always match what you actually did. Delete a habit and its check-ins go with it.',
        'It all stays on your phone. No account, no sign-up.',
      ],
      figs: [{ ...pic('dg-database', 1664, 600, 'Database: a Habit (name, icon, category, daily target, repeat days) has many Check-ins (date, amount, mood, note, photo)', 'One habit has many check-ins'), narrow: true }],
    },
    {
      h: 'What I learned',
      text: ['Draw it first. Moving a button in Figma takes a few seconds, and moving it in code takes a lot longer. I also learned to love tests. Lumen has 216 of them, and they make it much less scary to change something the night before a deadline.'],
    },
    {
      h: 'What’s next',
      text: ['I’d like Lumen to grow into a proper productivity buddy. Study and work sessions, something for mental health built on the moods it already saves, sleep and fitness from Health Connect, and Lumi as an actual coach.'],
    },
  ],
  screens: [
    { ...pic('app-01-onboarding-light', 1080, 2400, 'Onboarding: “Hi, I’m Lumi!” with starter habits', 'Onboarding', true), theme: 'light' },
    { ...pic('app-01-onboarding-dark', 1080, 2400, 'Onboarding in dark mode', 'Onboarding', true), theme: 'dark' },
    { ...pic('app-02-today-light', 1080, 2400, 'Today screen with three of five habits done', 'Today', true), theme: 'light' },
    { ...pic('app-02-today-dark', 1080, 2400, 'Today screen in dark mode', 'Today', true), theme: 'dark' },
    { ...pic('app-02-today-after-checkin-light', 1080, 2400, 'Today right after a check-in, with the Undo bar', 'Check-in saved · Undo', true), theme: 'light' },
    { ...pic('app-02-today-all-done-light', 1080, 2400, 'All five habits done: “All done! You made me glow.”', 'All done', true), theme: 'light' },
    { ...pic('app-02-today-sleepy-dark', 1080, 2400, 'Evening: sleepy Lumi says “It’s getting dark… one to go before bed.”', 'Sleepy Lumi', true), theme: 'dark' },
    { ...pic('app-03-detail-light', 1080, 2400, 'Habit detail: streaks, completion and calendar', 'Habit detail', true), theme: 'light' },
    { ...pic('app-03-detail-dark', 1080, 2400, 'Habit detail in dark mode', 'Habit detail', true), theme: 'dark' },
    { ...pic('app-03-detail-history-light', 1080, 2400, 'Habit detail scrolled to recent check-ins with photos and notes', 'Check-in history', true), theme: 'light' },
    { ...pic('app-03-delete-dialog-light', 1080, 2400, 'Delete dialog with a sad Lumi', 'Delete — Lumi is sad', true), theme: 'light' },
    { ...pic('app-04-new-habit-light', 1080, 2400, 'New habit form: name, icon, category, daily target and repeat days', 'New habit', true), theme: 'light' },
    { ...pic('app-05-checkin-camera-light', 1080, 2400, 'Photo check-in: camera view', 'Photo check-in', true), theme: 'light' },
    { ...pic('app-05-checkin-photo-light', 1080, 2400, 'Photo check-in after taking the photo, with mood and note', 'Mood + note', true), theme: 'light' },
    { ...pic('app-06-insights-light', 1080, 2400, 'Insights: completion, best streak, check-ins and habits per day', 'Insights', true), theme: 'light' },
    { ...pic('app-06-insights-dark', 1080, 2400, 'Insights in dark mode', 'Insights', true), theme: 'dark' },
    { ...pic('app-07-settings-light', 1080, 2400, 'Settings: theme (System, Light, Dark, Adaptive), reminders and sensors', 'Settings', true), theme: 'light' },
  ],
  landscape: [
    pic('app-02-today-landscape-light', 2400, 1080, 'Today in landscape, light mode', 'Landscape · light'),
    pic('app-02-today-landscape-dark', 2400, 1080, 'Today in landscape, dark mode', 'Landscape · dark'),
  ],
  boards: [
    { ...pic('wf-prototype', 3700, 2274, 'Figma prototype board: all screens plus the checked-in state and the delete overlay', 'All screens, plus the states found while testing the prototype'), tab: 'Prototype' },
    { ...pic('wf-dark', 3805, 1197, 'Figma designs of all seven screens in dark mode', 'Every screen redrawn for dark mode'), tab: 'Dark mode' },
    { ...pic('wf-landscape', 2170, 2408, 'Figma designs of the screens in landscape', 'Landscape layouts with a side navigation rail'), tab: 'Landscape' },
    { ...pic('wf-foundations', 1433, 2400, 'Design foundations: Material 3 colour schemes, Fredoka and Nunito Sans type scale, shapes, spacing and elevation', 'Material 3 “Dusk glow” theme: colours, type, shape, spacing'), tab: 'Colours & type' },
  ],
  next: [
    { t: 'Sharper UI', d: 'A polish pass on every screen: spacing, motion and small details, so it feels finished, not just working.' },
    { t: 'A better Lumi', d: 'More expressive drawings and smoother animations for the mascot, so each mood reads at a glance.' },
    { t: 'Google Play', d: 'Release Lumen on the Play Store, so anyone can install it.' },
  ],
};
