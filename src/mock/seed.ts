// Demo data for the in-browser mock backend.
// Mirrors the backend seed script (frontend-task-master/src/scripts/bootstrap.ts).

export const DEMO_PASSWORD = 'Pulse2026!';

type SeedUser = {
  email: string;
  first_name: string;
  last_name: string;
  jobTitle: string;
  company: string;
  color: string;
  posts: { content: string; daysAgo: number; hour: number }[];
};

export const SEED_USERS: SeedUser[] = [
  {
    email: 'maria.petrova@example.com',
    first_name: 'Maria',
    last_name: 'Petrova',
    jobTitle: 'Product Designer',
    company: 'Northwind Studio',
    color: '#7c5cff',
    posts: [
      {
        content:
          'Spent the morning running usability tests on our new onboarding flow. Five users, five completely different mental models of what a "workspace" is. Renaming it to "project" next sprint.',
        daysAgo: 0,
        hour: 9,
      },
      {
        content:
          "Hot take: a design system is not a Figma file. It's the conversations your team has about why a button looks the way it does.",
        daysAgo: 3,
        hour: 14,
      },
      {
        content:
          'Finally switched our icon set to a single 1.5px stroke weight. Small change, but the whole UI suddenly feels calmer.',
        daysAgo: 8,
        hour: 11,
      },
      {
        content:
          'Reminder that dark mode is not just inverted colors. Re-check your contrast ratios, shadows and image brightness separately.',
        daysAgo: 15,
        hour: 17,
      },
    ],
  },
  {
    email: 'alex.dimitrov@example.com',
    first_name: 'Alex',
    last_name: 'Dimitrov',
    jobTitle: 'Senior Backend Engineer',
    company: 'Fintrail',
    color: '#0ea5e9',
    posts: [
      {
        content:
          'Cut our API p95 latency from 420ms to 90ms today. The fix? One missing database index on a foreign key. Always check EXPLAIN before rewriting anything.',
        daysAgo: 1,
        hour: 16,
      },
      {
        content:
          'We moved our background jobs from cron scripts to a proper queue. Retries, visibility and dead-letter handling for free. Should have done it two years ago.',
        daysAgo: 5,
        hour: 10,
      },
      {
        content:
          "Code review tip: comment on the code, ask questions instead of giving orders, and approve when it's good enough, not when it's how you would have written it.",
        daysAgo: 11,
        hour: 13,
      },
      {
        content:
          'Anyone else using Zod for validating both request bodies and environment variables? One schema library for the whole backend has been great.',
        daysAgo: 19,
        hour: 18,
      },
      {
        content:
          'Friday deploy, all green, monitoring quiet. Logging off before anything changes my mind.',
        daysAgo: 25,
        hour: 17,
      },
    ],
  },
  {
    email: 'elena.georgieva@example.com',
    first_name: 'Elena',
    last_name: 'Georgieva',
    jobTitle: 'Engineering Manager',
    company: 'Brightlane',
    color: '#f97316',
    posts: [
      {
        content:
          'Our team tried "no-meeting Wednesdays" for a month. Focus time went up, Slack messages went up even more. Next experiment: async standups.',
        daysAgo: 2,
        hour: 12,
      },
      {
        content:
          "We're hiring two frontend developers (React + TypeScript), fully remote within the EU. Happy to answer questions about the team in the comments or DMs.",
        daysAgo: 6,
        hour: 9,
      },
      {
        content:
          'The best 1:1 question I\'ve found so far: "What\'s one thing that slowed you down this week that I could remove?"',
        daysAgo: 13,
        hour: 15,
      },
      {
        content:
          'Celebrating three years with this team today. We shipped a lot, broke a few things, and learned even more. Grateful.',
        daysAgo: 21,
        hour: 10,
      },
    ],
  },
  {
    email: 'nikolay.ivanov@example.com',
    first_name: 'Nikolay',
    last_name: 'Ivanov',
    jobTitle: 'Frontend Developer',
    company: 'Pixelcraft',
    color: '#10b981',
    posts: [
      {
        content:
          'Turned our dashboard into a PWA this week. Installable, works offline with cached data, and the Lighthouse score jumped to 100. Service workers are less scary than they look.',
        daysAgo: 0,
        hour: 15,
      },
      {
        content:
          'CSS Grid + container queries finally let me delete about 300 lines of media-query spaghetti. Modern CSS is really good now.',
        daysAgo: 4,
        hour: 19,
      },
      {
        content:
          'Moved a heavy image-processing task into a Web Worker. The UI no longer freezes, and the code change was about 40 lines.',
        daysAgo: 9,
        hour: 11,
      },
      {
        content:
          "Accessibility check of the day: can you use your app with only the keyboard? I couldn't use mine. Fixing focus states now.",
        daysAgo: 17,
        hour: 14,
      },
      {
        content:
          'Gave my first meetup talk yesterday about React Server Components. Nervous at the start, really fun by the end. Slides are on my profile.',
        daysAgo: 27,
        hour: 20,
      },
    ],
  },
  {
    email: 'sofia.koleva@example.com',
    first_name: 'Sofia',
    last_name: 'Koleva',
    jobTitle: 'Data Scientist',
    company: 'Insightly Labs',
    color: '#ec4899',
    posts: [
      {
        content:
          'Ran a TensorFlow.js model fully in the browser today: no server, no API calls, the data never leaves the device. Great option for privacy-sensitive features.',
        daysAgo: 1,
        hour: 11,
      },
      {
        content:
          'Most of my "machine learning" this week was cleaning dates in five different formats. The model took twenty minutes; the data took three days.',
        daysAgo: 7,
        hour: 16,
      },
      {
        content:
          'If your chart needs a legend with more than six colors, it probably needs to be two charts.',
        daysAgo: 12,
        hour: 10,
      },
      {
        content:
          'Just finished a course on generative AI evaluation. Biggest lesson: decide how you\'ll measure "good" before you start prompting.',
        daysAgo: 23,
        hour: 13,
      },
    ],
  },
];

// Which demo users like which posts: [likerEmail, authorEmail, postIndex]
export const SEED_LIKES: [string, string, number][] = [
  ['alex.dimitrov@example.com', 'maria.petrova@example.com', 0],
  ['nikolay.ivanov@example.com', 'maria.petrova@example.com', 0],
  ['sofia.koleva@example.com', 'maria.petrova@example.com', 1],
  ['elena.georgieva@example.com', 'maria.petrova@example.com', 1],
  ['nikolay.ivanov@example.com', 'maria.petrova@example.com', 3],
  ['maria.petrova@example.com', 'alex.dimitrov@example.com', 0],
  ['elena.georgieva@example.com', 'alex.dimitrov@example.com', 0],
  ['nikolay.ivanov@example.com', 'alex.dimitrov@example.com', 0],
  ['sofia.koleva@example.com', 'alex.dimitrov@example.com', 0],
  ['elena.georgieva@example.com', 'alex.dimitrov@example.com', 2],
  ['nikolay.ivanov@example.com', 'alex.dimitrov@example.com', 3],
  ['maria.petrova@example.com', 'elena.georgieva@example.com', 0],
  ['alex.dimitrov@example.com', 'elena.georgieva@example.com', 2],
  ['nikolay.ivanov@example.com', 'elena.georgieva@example.com', 1],
  ['sofia.koleva@example.com', 'elena.georgieva@example.com', 3],
  ['maria.petrova@example.com', 'nikolay.ivanov@example.com', 0],
  ['alex.dimitrov@example.com', 'nikolay.ivanov@example.com', 0],
  ['sofia.koleva@example.com', 'nikolay.ivanov@example.com', 0],
  ['elena.georgieva@example.com', 'nikolay.ivanov@example.com', 1],
  ['maria.petrova@example.com', 'nikolay.ivanov@example.com', 3],
  ['nikolay.ivanov@example.com', 'sofia.koleva@example.com', 0],
  ['alex.dimitrov@example.com', 'sofia.koleva@example.com', 1],
  ['maria.petrova@example.com', 'sofia.koleva@example.com', 2],
  ['elena.georgieva@example.com', 'sofia.koleva@example.com', 2],
];

// Same initials avatar the backend seed generates, as a data URL
export function initialsAvatar(first: string, last: string, color: string): string {
  const initials = `${first[0] ?? ''}${last[0] ?? ''}`.toUpperCase();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><rect width="128" height="128" fill="${color}"/><text x="50%" y="50%" dy="0.35em" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="52" font-weight="600" fill="#ffffff">${initials}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
