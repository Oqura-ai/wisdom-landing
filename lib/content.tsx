import type { ReactNode } from 'react';

export const LINKS = {
  github: 'https://github.com/wisdomlayer/wisdom',
  docs: 'https://wisdomlayer.github.io/wisdom-docs',
  org: 'https://github.com/wisdomlayer',
  npm: 'https://www.npmjs.com/package/@oqura/wisdom',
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
 * What a person pastes into their agent (Claude Code, Codex or Pi) to set Wisdom up; copied, not shown. Local first (look,
 * install or update, connect, check), then team mode only if the person wants it: as a teammate, or as the first, with the
 * team dashboard. It pushes only on a yes and never merges; trusting commands and deploying stay the person's own.
 * Kept the same as the docs' quick start (wisdom-docs, getting-started/quick-start.mdx).
 */
export const SETUP_PROMPT = `Set up Wisdom (${LINKS.github}, npm package @oqura/wisdom) in this project for me. Docs: ${LINKS.docs}

Go straight through without asking. Ask me only the questions in steps 4 and 6. Stop and tell me only when this prompt says so, or when a command fails in a way it doesn't expect: then show me the error and don't try another way.

Rules:
- Run only the commands in this prompt. If one is blocked by your sandbox or permissions, ask me to allow it.
- Never read, print, copy or commit anything inside .wisdom/. It holds my transcripts and logins, unredacted.
- Never edit Wisdom's hooks, my agent's settings or wisdom.yaml by hand.
- Push or create a repository only after I say yes to it. Never force-push, never merge, and never commit to the main branch.
- Never run \`wisdom team trust\`, \`wisdom commits deploy\` or anything with \`--trust-all-hooks\`. Those are mine to run in my own terminal.
- Never ask me for a password, token or key, and never let me paste one into this chat. They go only into the prompts of the commands I run myself.
- On Windows PowerShell with scripts blocked, use npm.cmd and wisdom.cmd.

1. Look. Run \`node --version\`, \`git rev-parse --show-toplevel\`, \`git remote -v\`, \`wisdom --version\`, \`npm view @oqura/wisdom version\` and \`git ls-files wisdom-team.yaml\`. An error from these is an answer (not installed, not a git repository), not a failure.
   - Node older than 24: stop and tell me.
   - In a git repository, work from its top folder from now on. Not a git repository: go on; Wisdom records here, but commit records and team mode need git.

2. Install or update.
   - Not installed: \`npm install -g @oqura/wisdom\`. Exactly that name, never npx. If it needs sudo or admin rights, stop and tell me.
   - Older than the newest: \`wisdom daemon stop\`, then \`npm install -g @oqura/wisdom@latest\`. If npm fails with EBUSY or EPERM, Wisdom is still running for another project: stop and tell me to run \`wisdom daemon stop\` there.

3. Connect. Run \`wisdom connect\`, then \`wisdom doctor\`, then (in a git repository) \`git status --short\`.
   - Doctor exits with an error when it finds a problem; that is expected. Note each \`problem\` line and its fix for the end. Run the fix only if it is \`wisdom connect\`.
   - Git should show no new files from Wisdom: it lists them in .git/info/exclude.

4. Team mode.
   - Already in team mode (wisdom-team.yaml is committed): don't ask. \`wisdom connect\` installed Wisdom's git hooks, so my pushes now send the sessions behind my commits to the team's remote. Read wisdom-team.yaml and note for the end: any \`check\` or \`guides.command\` (they would run on my machine as me, only after I read them and run \`wisdom team trust\` myself; until then a \`check\` holds my sessions back), and the dashboard address under \`commits:\`, if there is one.
   - No git repository: skip team mode.
   - If the remote is on github.com, run \`gh repo view --json visibility -q .visibility\` first (an error means gh is missing or logged out: then you don't know).
   - Otherwise ask me once. Write it as a normal message, not inside a question dialog or popup, with the warning on its own line so I can't miss it, then wait for my answer:
     **Team mode** lets your team see the work behind each commit.
     - With each git push, the sessions behind your commits (after a basic secret check), each commit's record and a short guide go to your own git remote as hidden refs. Nothing goes to Wisdom.
     - Teammates read them with \`wisdom team fetch\` and \`wisdom glance --commit <sha>\`.
     - It turns on for everyone once wisdom-team.yaml is merged into the main branch. A team dashboard can come after that.
     - If there is no remote: team mode needs one. With gh logged in (\`gh auth status\`), offer to create a private GitHub repository for this project and push it there; otherwise say I need a remote first and skip team mode.
     **⚠ Warning: in a public repository, anyone on the internet can read these sessions. Use team mode in a private repository, unless you mean to publish them.** If gh said PUBLIC, say plainly that this repository is public.
     **Turn on team mode?**
     No: skip team mode.
     Yes, and there is no remote: \`gh repo create <this folder's name> --private --source . --remote origin --push\`, then go on.
     Yes: run \`wisdom team init\` (without a terminal it asks nothing and writes no CI file; that is expected), then \`wisdom connect\` again (it installs the git hooks), then \`wisdom doctor\`. Then \`git switch -c wisdom-team-mode\`, \`git add wisdom-team.yaml\`, and \`git commit -m "Turn on Wisdom team mode"\`, with exactly that message (Wisdom's hook adds its own line). Show me the commit.
     Then ask me: **Push this branch and open a pull request?** Say that merging it turns team mode on for everyone, so the merge is mine (or my team's) to make.
     On yes: \`git push -u origin wisdom-team-mode\`. On GitHub with gh logged in, also \`gh pr create --base <main branch> --head wisdom-team-mode --title "Turn on Wisdom team mode" --body "Turns on Wisdom team mode: after this merges, each push sends the sessions behind its commits, and each commit's record, to this repository as hidden refs. Each teammate then runs wisdom connect."\`, with exactly that body, and show me the link. Otherwise show me the link git printed, if any.

5. Finish. One short report:
   - Installed: the Wisdom version, and what \`wisdom connect\` set up.
   - Restart: quit this agent and start it again in this folder (\`claude\`, \`codex\` or \`pi\`), so the next session records from its start. This one records only from the moment Wisdom was connected, if at all. Codex: trust the project, then approve Wisdom's hooks once in /hooks. Pi: trust the project when it asks.
   - Read it with \`wisdom glance latest\`, or the Usage address doctor printed.
   - Any doctor problems, with their fixes.
   - Team mode, if on, as its own section:
     - My pushes now send the sessions behind my commits; stop with \`wisdom team hooks off\`. Anything I must trust myself, and the dashboard address, if there is one.
     - Optional: \`wisdom team sync on\`, if I want \`git pull\` to bring the team's records.
     - If I just turned it on, numbered next steps, with exact commands:
       1. Merge it (mine to do): the pull request on GitHub, or \`git switch main\`, \`git merge wisdom-team-mode\`, \`git push\`. If I didn't push yet: \`git push -u origin wisdom-team-mode\` first.
       2. Each teammate: \`git pull\`, then the setup prompt or \`wisdom connect\`.
       3. See it work: commit and push some agent work, then \`wisdom glance --commit HEAD\`, or the Commits address doctor printed (on this machine). Teammates: \`wisdom team fetch\`, then \`wisdom glance --commit <sha>\`.
   - The team dashboard, if team mode is on and there is none yet. End with this, as its own short section: what it is (a web page of each commit with the sessions behind it, behind a GitHub sign-in, hosted on my Vercel account, built by GitHub Actions, which also links GitHub's squash and rebase merges), then two lists:
     - **You provide:** the repository on github.com, private; admin rights on it; a Vercel account (a company needs Vercel Pro; only the person deploying needs a seat); about ten minutes in a browser, running one command in your own terminal.
     - **I do:** check your GitHub and Vercel logins, create a private GitHub repository if you have none, walk you through the command step by step, check what it set up, then commit it and open the pull request.
     Then: "After you've merged, tell me "set up the dashboard" and we'll do it."
   - Undo: \`wisdom disconnect\`, and \`wisdom team hooks off\` in team mode.

6. The team dashboard, only when I ask for it (team mode must be merged into the main branch).
   - Run \`git switch <main branch>\`, \`git pull\`, then check, changing nothing: \`git ls-files wisdom-team.yaml\` (not there: tell me to merge team mode first, and stop), \`git remote -v\`, \`gh auth status\`, \`gh repo view --json visibility -q .visibility\`, and \`npx --yes vercel@67 whoami\` (npx is fine for Vercel's CLI). Not logged in is an answer, not a failure.
   - Remote not on github.com: ask me whether to create a private GitHub repository with gh and move this project to it. On yes: \`git remote rename origin old-origin\`, then \`gh repo create <this folder's name> --private --source . --remote origin --push\`. Then tell me that from now on team mode pushes go there.
   - Tell me what is still missing from my side (gh or Vercel login, Vercel Pro, admin rights). Then tell me to run \`wisdom commits deploy\` in my own terminal, in this folder, and walk me through what it does, in order:
     1. Logs me in to Vercel in the browser, if I'm not, and asks which Vercel team to use (its slug, or Enter for my own account).
     2. Creates the Vercel project and puts a placeholder page up, to learn the dashboard's address.
     3. Opens GitHub to create the sign-in app: I confirm it, then install it on this repository only ("Only select repositories") and press Enter.
     4. Asks to store the app's secrets on Vercel: answer yes.
     5. Opens Vercel's token page: I create a token and copy it. With gh logged in, gh asks me to paste it, and stores it as the repository secret WISDOM_VERCEL_TOKEN; otherwise the command opens the GitHub page to add it myself.
     6. Writes .github/workflows/wisdom.yml and adds a \`commits:\` section to wisdom-team.yaml.
     If it stops, running it again picks up where it left off. Then wait until I say it finished, or paste what it printed.
   - Check: \`git status --short\` shows .github/workflows/wisdom.yml and a changed wisdom-team.yaml with a \`commits:\` section; \`gh secret list\` shows WISDOM_VERCEL_TOKEN. Tell me what is missing, if anything.
   - Then \`git switch -c wisdom-dashboard\`, \`git add .github/workflows/wisdom.yml wisdom-team.yaml\`, \`git commit -m "Add the Wisdom team dashboard"\`, with exactly that message. Ask me: **Push this branch and open a pull request?** On yes: \`git push -u origin wisdom-dashboard\` and \`gh pr create --base <main branch> --head wisdom-dashboard --title "Add the Wisdom team dashboard" --body "Builds and deploys the team's Wisdom dashboard, checks pull requests, and links GitHub's squash and rebase merges."\`, with exactly that body, and show me the link.
   - Tell me: once I merge it, GitHub Actions builds the dashboard, and a few minutes later it is at the address the command printed. Teammates sign in with GitHub.`;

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
    'Company',
    [
      ['Talk to us', '#talk'],
      ['YouTube', LINKS.youtube],
      ['All projects', LINKS.org],
    ],
  ],
];
