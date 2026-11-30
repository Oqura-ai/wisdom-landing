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

/** GitHub's mark, a 24x24 path: in the nav and the footer. */
export const GITHUB_ICON =
  'M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z';

/**
 * What a person pastes into their agent (Claude Code, Codex or Pi) to set Wisdom up; copied, not shown. Kept to install, connect and check, from the
 * docs' quick start; everything that trusts, shares or pushes stays the person's own decision.
 */
export const SETUP_PROMPT = `Set up Wisdom (${LINKS.github}) to record my coding-agent sessions in this project. Docs: ${LINKS.docs}

1. Check that \`node --version\` is 24 or newer. If it isn't, stop and tell me.
2. Install the official package globally: \`npm install -g @oqura/wisdom\`. Use exactly that name, and never npx. If it needs sudo or admin rights, stop and ask me. On Windows PowerShell with scripts blocked, use npm.cmd and wisdom.cmd.
3. Run \`wisdom --version\`, then run \`wisdom connect\` in the project's top folder (the git root).
4. Run \`wisdom doctor\` and \`git status\`. Git should show no new tracked files.
5. Tell me what doctor reported. Then remind me to restart my agent (claude, codex or pi) in the project's top folder, because recording starts with the next session. For Codex, I trust the project and approve Wisdom's hooks in /hooks myself. For Pi, I trust the project when it asks.

Rules:
- Run only the commands above. Don't edit hooks, harness settings or wisdom.yaml by hand.
- Don't read, print, copy or commit anything in .wisdom/. It holds my transcripts and logins.
- Don't run \`wisdom team init\`, \`wisdom team trust\`, \`wisdom team sync on\` or \`--trust-all-hooks\`, and don't commit or push. Those decisions are mine.
- If a step fails, stop and show me the error. Don't work around it.`;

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

/** What a company asks before rolling Wisdom out; each answer from the docs (team.md, usage.md, installation.md). */
export const FAQS: [question: string, answer: ReactNode][] = [
  [
    "Isn't this just another local coding-agent observability tool?",
    <>
      No. Observability tools trace an agent&apos;s calls for a dashboard. Wisdom records the whole
      session and ties each line of a commit to the step that wrote it. Agents read that record
      too: the next session, or a reviewer&apos;s own agent, opens the exact steps behind a
      change. With your team, the record travels with the code through git, so a pull request
      arrives with its why.
    </>,
  ],
  [
    'Where is our data stored? Does anything go to a Wisdom server?',
    <>
      There is no Wisdom server. Each recording stays in the project&apos;s <code>.wisdom/</code>{' '}
      folder on the machine that made it, kept out of git. In team mode, sessions and commit records
      travel only through your own git remote, as hidden refs next to your code.
    </>,
  ],
  [
    'What happens to secrets and logins in agent transcripts?',
    <>
      Every session is checked for secrets before it leaves a machine, and redacted in the copy that
      is pushed or shared; the local recording is never changed. Harness logins never travel: they
      stay in each person&apos;s own folder and are never pushed.
    </>,
  ],
  [
    'Is our code sent to an AI model?',
    <>
      Only for commit guides, and only through each person&apos;s own Claude Code, with a low-cost
      model by default. The team file sets the model, and <code>wisdom guide off</code> has
      Wisdom write the guide from the record with no model at all. Recording and reading use no
      model.
    </>,
  ],
  [
    'Can a shared team file run commands on our machines?',
    <>
      Not until each person allows it. <code>wisdom team trust</code> shows every command in{' '}
      <code>wisdom-team.yaml</code> and keeps a hash of its exact text on that machine only. If the
      text changes, the command is untrusted again. Without a terminal to ask in, nothing is
      trusted.
    </>,
  ],
  [
    'Does it hold up with squash merges, rebases and CI?',
    <>
      Yes. Amends, rebases, GitHub squash and rebase merges, and filter-repo keep their links to
      the original commits. In CI, <code>wisdom check --range</code> confirms each agent commit
      carries its record, and a relink job links what GitHub makes at a merge. Wisdom never blocks
      an agent, a commit or a push.
    </>,
  ],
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
