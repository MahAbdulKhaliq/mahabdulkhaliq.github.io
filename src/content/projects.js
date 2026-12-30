// Each project opens from its name to its summary and optional `details` (a
// second paragraph). `tags` are a few one- or two-word descriptions of what
// the project is; they, the `stack` and the links show under the name while
// it is closed and move to the end of the text while it is open. `standout`
// tags (such as "major project" or "capstone") go in front of them, filled in
// green with a star; "personal" is filled in pink with a heart instead, and "in progress" in yellow with a warning sign. `startOpen: true` opens a
// project when the page loads. Leave repo or demo as '' to hide that link.
// `image` is a screenshot shown beside the project, small until it opens;
// leave it as '' for none, and the text takes the full width. `imageCaption`
// is a short sentence under the screenshot, shown on wide screens while the
// project is open.
// `year` is when it was built; the Projects section sorts by it (newest first by default).
export const projects = [
  {
    name: 'Yet Another Warframe Site (YAWS)',
    year: 2026,
    standout: ['major project', 'in progress'],
    startOpen: true,
    tags: ['gaming', 'Warframe', 'live tracker', 'build planner', 'DPS calculator', 'drop tables', 'saved data', 'open data'],
    summary:
      "A free, no-login companion site for the game Warframe. It tracks the game's live missions, timers and vendors, searches the official drop tables by item, mission or enemy, and grades Riven mods and looks up their prices. Its build planner covers Warframes, companions and over 600 weapons, and turns a build into a link you can share. It has one of the most in-depth DPS calculators for the game, counting critical hits, status effects, damage over time, reloads, melee stance combos, buffs and damage to groups of enemies. Your builds, weekly checklist and settings are saved in your browser.",
    details:
      "Static Astro pages with Solid islands, plus Vercel Functions for the live game data and Riven prices. If the official feed can't be reached, the site falls back to community sources. Game data comes from the official exports and community datasets, and a daily GitHub Actions job checks them for updates. The damage math has unit tests, and Playwright runs the site in desktop and mobile browsers. Built with Claude Code.",
    stack: ['Astro', 'Solid', 'TypeScript', 'Valibot', 'Vercel Functions', 'GitHub Actions', 'Vitest', 'Playwright', 'Claude Code'],
    repo: '',
    demo: 'https://yet-another-warframe-site.vercel.app/',
    image: './projects/yaws.jpg',
    imageCaption: "The site's link preview image.",
  },
  {
    name: 'Voltway',
    year: 2026,
    standout: ['major project'],
    tags: ['EV charging', 'trip planner', 'charging curves', 'vehicle data', 'car comparison', 'maps', 'open data'],
    summary:
      "A free, no-login website for EV drivers and shoppers. It has a map of public chargers across Canada and the US, a trip planner that picks charging stops from your car's charging curve and plug types (including trips across the border), and specs and charging curves for 1,433 versions of the EVs sold in both countries, where every figure names its source.",
    details:
      "Car and charger data comes from six government and community open datasets, checked against JSON Schema at build time and refreshed monthly by GitHub Actions; routing and place search run in Vercel Functions. Built with Claude Code, using custom subagents for data research, fact-checking and UI testing, and skills and hooks for shipping and QA.",
    stack: [
      'Astro',
      'React',
      'TypeScript',
      'MapLibre GL',
      'ECharts',
      'MiniSearch',
      'Vercel Functions',
      'openrouteservice',
      'JSON Schema (Ajv)',
      'GitHub Actions',
      'Vitest',
      'Claude Code',
    ],
    repo: 'https://github.com/MahAbdulKhaliq/voltway',
    demo: 'https://voltway-routing.vercel.app/',
    image: './projects/voltway.png',
    imageCaption: 'A preview of a few pages in a mobile view.',
  },
  {
    name: 'Unnamed Bitcoin Site',
    year: 2026,
    tags: ['cryptocurrency', 'bitcoin', 'research', 'power law', 'price history', 'data visualization'],
    summary:
      "A personal study of Bitcoin's price history. It fits power-law lines to past cycle tops and bottoms, ranks today's live price against every day since 2010, and tests how well the lines held on data they had not seen. It describes past prices and makes no forecasts.",
    details:
      'A static Astro site, rebuilt after each daily close by a scheduled GitHub Actions job. Every fit, extreme and projection is reproducible from committed data and covered by tests, and the live price comes straight from Coin Metrics in your browser. Built with Claude Code.',
    stack: ['Astro', 'TypeScript', 'Chart.js', 'Coin Metrics', 'JSON Schema (Ajv)', 'GitHub Actions', 'Vercel', 'Vitest', 'Playwright', 'Claude Code'],
    repo: 'https://github.com/MahAbdulKhaliq/unnamed-bitcoin-site',
    demo: 'https://unnamed-bitcoin-site.vercel.app/',
    image: './projects/bitcoin-site.png',
    imageCaption: 'The Power-law bands page on a desktop.',
  },
  {
    name: 'Finance Toolkit',
    year: 2026,
    tags: ['finance', 'calculators', 'investing', 'mortgages', 'retirement'],
    summary:
      'Four connected personal-finance calculators: what fund fees (MER) really cost over the years, CAGR, renting versus buying a home, and the age you could retire at. Each one reads as a sentence you edit in place, answered by a single figure.',
    details:
      'A shared fund library links the tools, a Canada/US switch changes the currency and mortgage rules, and every scenario lives in its link, so you can share it by copying the URL. The finance logic is pure functions covered by unit tests.',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Recharts', 'Zustand', 'Vitest'],
    repo: 'https://github.com/MahAbdulKhaliq/finance-toolkit',
    demo: 'https://mahabdulkhaliq.github.io/finance-toolkit/',
    image: './projects/finance-toolkit.png',
    imageCaption: 'The home page.',
  },
  {
    name: 'This website',
    year: 2026,
    standout: ['personal'],
    tags: ['portfolio', 'terminal UI'],
    summary:
      'A terminal-styled portfolio built with React and Vite. The page is one terminal window: each tab is a command that types itself, followed by its output. The text lives in data files apart from the components, and the build is a static bundle.',
    stack: ['React', 'Vite', 'CSS'],
    repo: 'https://github.com/MahAbdulKhaliq/mahabdulkhaliq.github.io',
    demo: '',
    image: './projects/portfolio.png',
    imageCaption: 'The main page.',
  },
  {
    name: 'Workout Repository (Capstone)',
    year: 2021,
    standout: ['capstone'],
    tags: ['fitness', 'web app'],
    summary:
      'My capstone project at Mohawk College: a strength-training web app. It has an exercise library you can search and filter by muscle group and equipment, workouts you build from those exercises, workout logs, and favourites, ratings and comments on each exercise. Accounts have user and admin roles, and admins manage the exercise catalogue.',
    stack: ['C#', 'ASP.NET Core MVC', 'Razor', 'Entity Framework Core', 'SQL Server', 'Bootstrap'],
    repo: 'https://github.com/MahAbdulKhaliq/CapstoneProject',
    demo: '',
    image: '',
  },
  {
    name: 'Hamilton Points of Interest Map',
    year: 2020,
    tags: ['maps', 'open data', 'tourism', 'coursework'],
    summary:
      "An interactive map of Hamilton's accommodations, libraries, waterfalls and tourist spots: 356 places from the City of Hamilton's open data. You can search by name, address or keyword, filter by category, and click a pin for its details. It was first built on Bing Maps and moved to Leaflet and OpenStreetMap when Bing retired its free keys.",
    stack: ['JavaScript', 'Leaflet', 'OpenStreetMap', 'Bootstrap', 'Open data'],
    repo: 'https://github.com/MahAbdulKhaliq/hamilton-map',
    demo: 'https://mahabdulkhaliq.github.io/hamilton-map/',
    image: './projects/hamilton-map.png',
    imageCaption: 'The map with every place shown.',
  },
  {
    name: 'CompSci Squares',
    year: 2018,
    tags: ['game', 'coursework'],
    summary:
      'Two-player tic-tac-toe where every square has to be won: pick one, then beat a "celebrity guest" at Rock, Paper, Scissors, Lizard, Spock to claim it, or it goes to your opponent. It is the original Python console program from my coursework, running in the browser through PyScript.',
    stack: ['Python', 'PyScript'],
    repo: 'https://github.com/MahAbdulKhaliq/tictactoe-rpsls',
    demo: 'https://mahabdulkhaliq.github.io/tictactoe-rpsls/',
    image: './projects/tictactoe-rpsls.png',
    imageCaption: 'A new game, waiting for a player name.',
  },
  {
    name: 'React Calculators',
    year: 2019,
    tags: ['calculators', 'coursework'],
    summary:
      'Two small React apps: a grades calculator that groups results by course and shows each one\'s minimum, maximum and average, and a dice roller with any number of dice and sides.',
    stack: ['React', 'Bootstrap'],
    repo: 'https://github.com/MahAbdulKhaliq/react-calculators',
    demo: 'https://mahabdulkhaliq.github.io/react-calculators/',
    image: './projects/react-calculators.png',
    imageCaption: 'The home page.',
  },
]

// Shown at the top of the project list. Set to '' to hide it.
export const projectsNote = 'More to come...'
