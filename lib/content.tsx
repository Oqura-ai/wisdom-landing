import type { ReactNode } from 'react';

export const LINKS = {
  github: 'https://github.com/Oqura-ai/wisdom',
  docs: 'https://oqura-ai.github.io/wisdom-docs',
  org: 'https://github.com/Oqura-ai',
  npm: 'https://www.npmjs.com/package/@oqura/wisdom',
  linkedin: 'https://www.linkedin.com/company/oqura-ai/',
  youtube: 'https://www.youtube.com/watch?v=m9UEGSE04fQ',
  /** The booking page, e.g. https://cal.com/you/talk. Empty: the "Talk to us" section is left out of production. */
  talk: 'https://cal.com/swaraj-biswal-tqg9a2/talk-to-us',
};

/** Who "Talk to us" talks to: name, GitHub login, role. Avatars are identicons drawn from the login. */
export const FOUNDERS: [name: string, github: string, role: string][] = [
  ['Swaraj Biswal', 'SWARAJ-42', 'co-founder'],
  ['Swadhin Biswal', 'swadhin505', 'co-founder'],
];

export const INSTALL = 'npm install -g @oqura/wisdom';

/** The hero walkthrough: the film rendered to MP4 (see README, "The film"). */
export const WALKTHROUGH = {
  src: '/film/wisdom-walkthrough.mp4',
  poster: '/film/wisdom-walkthrough-poster.jpg',
};

/**
 * The commit tree beside the features. Commits light up one by one; fork and merge are drawn, not stepped.
 * HEAD is the tip, not a feature: it leads to the "your turn" section after the features.
 */
export type TreeRow =
  | { kind: 'commit'; hash: string; msg: string; team?: boolean }
  | { kind: 'fork' }
  | { kind: 'merge'; hash: string }
  | { kind: 'head' };

export const TREE: TreeRow[] = [
  { kind: 'commit', hash: 'a41c0de', msg: 'feat: record the session behind the work' },
  { kind: 'commit', hash: '5be17f2', msg: 'feat: glance, then open' },
  { kind: 'commit', hash: 'c7d0e19', msg: 'feat: the next agent reads the why' },
  { kind: 'commit', hash: '0f3c8a1', msg: 'feat: hand off, clone, share' },
  { kind: 'fork' },
  { kind: 'commit', hash: '9e2b4d7', msg: 'feat(team): commits carry their session', team: true },
  { kind: 'commit', hash: 'd18f6a3', msg: 'feat(team): PRs bring the evidence', team: true },
  { kind: 'commit', hash: 'be4410c', msg: 'feat(team): reviewers ask the record', team: true },
  { kind: 'merge', hash: '3d7e1b0' },
  { kind: 'commit', hash: 'e5a9f02', msg: "feat: yours first, then your team's" },
  { kind: 'head' },
];

export type Feature = {
  team?: boolean;
  title: string;
  accent: string;
  body?: ReactNode;
  /** A part of the film, in script time: [from, to]. */
  clip?: [number, number];
  extra?: 'checks';
};

/** One feature per commit, in the tree's order. */
export const FEATURES: Feature[] = [
  {
    title: 'Work as usual.',
    accent: "It's on the record.",
    body: (
      <>
        Run <code>wisdom connect</code> once. Plain <b>claude</b>, <b>codex</b> and <b>pi</b> keep
        your own login; their hooks hand every prompt, tool call and file change to a daemon on your
        machine.
      </>
    ),
    clip: [7.25, 20.9],
  },
  {
    title: 'Two moves read',
    accent: 'any session.',
    body: (
      <>
        <code>glance</code> gives the outline, one entry per turn. <code>open</code> gives one step,
        whole, exactly as recorded.
      </>
    ),
    clip: [21.3, 25.4],
  },
  {
    title: 'Evidence,',
    accent: 'not a summary.',
    body: 'A new session glances at the record, opens only the step it needs, and answers with positions you can open yourself.',
    clip: [25.5, 29.9],
  },
  {
    title: 'Pass the work on.',
    accent: 'With its history.',
    body: (
      <>
        <code>handoff</code> starts another agent reading the session first. <code>clone</code>{' '}
        tries another way. <code>share</code> sends one file, checked for secrets.
      </>
    ),
    clip: [40.4, 45.7],
  },
  {
    team: true,
    title: 'Each line knows',
    accent: 'the step that wrote it.',
    body: (
      <>
        Commit one <code>wisdom-team.yaml</code>. From then on each commit is matched, line by line,
        to the recorded step that made it, with a short checked guide.
      </>
    ),
    clip: [46.5, 57.6],
  },
  {
    team: true,
    title: 'Pushed through',
    accent: 'your own git.',
    body: 'Sessions and records travel as hidden refs in your repository, secrets redacted first. CI checks every agent commit has them.',
    clip: [57.7, 66.0],
  },
  {
    team: true,
    title: 'Review with',
    accent: 'the why in hand.',
    body: 'A reviewer fetches the sessions and asks their own agent about any line. It answers with evidence.',
    clip: [67.0, 81.0],
  },
  { title: 'Yours by default.', accent: "Your team's when you want.", extra: 'checks' },
];

export const CHECKS: [strong: string, rest: string][] = [
  ['Local by default.', 'Nothing leaves your machine until you share or push it.'],
  [
    'Team mode shares through your own git.',
    'Sessions and records go to your remote as hidden refs.',
  ],
  ['The work behind every commit and PR.', 'Teammates fetch the sessions and read why it changed.'],
  ['Secrets redacted', 'before anything is pushed. Logins never travel.'],
  ['No Wisdom server.', 'Open source.'],
];

/** Footer columns. Every link goes to a page that exists; the docs links to their exact page. */
export const FOOTER_LINKS: [heading: string, links: [label: string, href: string][]][] = [
  [
    'Product',
    [
      ['Walkthrough', LINKS.youtube],
      ['Install', '#start'],
      ['Changelog', `${LINKS.github}/releases`],
      ['Roadmap', `${LINKS.github}/blob/main/docs/roadmap.md`],
    ],
  ],
  [
    'Docs',
    [
      ['Quick start', `${LINKS.docs}/getting-started/quick-start/`],
      ['Team mode', `${LINKS.docs}/guides/share-with-your-team/`],
      ['CLI reference', `${LINKS.docs}/reference/cli/`],
      ['Privacy', `${LINKS.docs}/concepts/privacy/`],
    ],
  ],
  [
    'Community',
    [
      ['GitHub', LINKS.github],
      ['Issues', `${LINKS.github}/issues`],
      ['Contributing', `${LINKS.github}/blob/main/CONTRIBUTING.md`],
      ['License', `${LINKS.github}/blob/main/LICENSE`],
    ],
  ],
  [
    'Oqura',
    [
      ['Talk to us', '#talk'],
      ['LinkedIn', LINKS.linkedin],
      ['YouTube', LINKS.youtube],
      ['All projects', LINKS.org],
    ],
  ],
];
