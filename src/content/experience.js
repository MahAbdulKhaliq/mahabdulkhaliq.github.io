// The Experience and Skills sections: jobs, then skills.
// Each job has its `highlights` (always shown), optional `areas` (each closed
// to its title and a sub-title of `dates` and an optional `role` until
// clicked; keep each to a few points that don't repeat a highlight) and an
// optional `skills` list (keep it short; the full list is in `skills` below).

export const experience = [
  {
    role: 'Software Developer',
    company: 'Geotab',
    dates: 'Aug 2023 to Oct 2026',
    highlights: [
      'Notable contributor to the Angular to React rebuilds of the device management and RMA pages: data tables, advanced filtering and multi-step workflow dialogs, built on a shared component design system.',
      'Owned a customer-communications service that sends multi-language email and in-app notifications, from schema design through background jobs to the UI.',
      'Improved backend performance by removing N+1 queries, batching and parallelizing database calls, and adding PostgreSQL indexes.',
      'Fixed security vulnerabilities including SSRF, broken access control and XSS, and delivered WCAG 2.2 AA accessibility improvements.',
      'Served as release manager for seven production releases, took on-call rotations, reviewed a large share of the team’s merge requests and mentored four teammates.',
    ],
    areas: [
      {
        title: 'Notification Center',
        dates: '2025 to 2026',
        role: 'primary owner, subject-matter expert',
        points: [
          'Took over the service that sends outage and maintenance notices to MyGeotab customers by email and in-app banner, and shipped 20+ production improvements across the data model, background jobs, APIs and UI.',
          'Ran the localization project from investigation to release: notifications translated into each recipient’s preferred language, with a preview for each language.',
          'Targeted banners to individual customer databases, added subscriptions by notification type, and merged bulk sends into a single email with batched recipients to stay under provider limits.',
        ],
      },
      {
        title: 'Device Management',
        dates: '2023 to 2026',
        role: 'subject-matter expert',
        points: [
          'Notable contributor to the Angular to React 18 migration of the main device administration page: the table, filters and single-device workflows such as reactivation, across 40+ tickets.',
          'Made partial serial-number search fast at fleet scale with a PostgreSQL trigram index, and kept the page loading when an upstream service is unavailable.',
          'In 2026, moved fully into this area and shipped four features in about two months.',
          'Helped review and iterate on an AI-powered device search another developer had built, checking its model choice and how it handled the page’s filters, and suggested making the model configurable so cost and capability can be tuned over time.',
        ],
      },
      {
        title: 'RMA / Returns',
        dates: '2023 to 2026',
        points: [
          'Notable contributor to the Angular to React rebuild of the RMA pages, a large migration that rebuilt the table, the details pages, report export, the actions menu, and the approve/reject and email-authorization dialogs.',
          'Sped up serial-number lookups and the RMA report with index-aware queries.',
        ],
      },
      {
        title: 'Third-party and OEM device provisioning',
        dates: '2023 to 2026',
        role: 'subject-matter expert',
        points: [
          'Unified the separate OEM and third-party registration paths into one provision-then-bill pipeline, with maximum-quantity guards at every entry point.',
          'Led the team’s part of a cross-team connected-vehicle device-registration launch, defining requirements with three partner teams.',
          'Built an API that gives MyGeotab each device’s current and pending firmware.',
          'Reviewed 91 production data scripts from the support team for third-party and OEM data entry, such as partner products, subscription plans and device migrations.',
        ],
      },
      {
        title: 'Gateway and telemetry',
        dates: '2023 to 2024',
        points: [
          'Cleared recurring high-latency alerts on the device-parameter endpoints by removing duplicate upstream calls and limiting request sizes.',
          'Fixed a thread-safety bug in TPL Dataflow processing, and added Polly retries for gateway concurrency conflicts.',
        ],
      },
      {
        title: 'MyDecoder',
        dates: '2024 to 2026',
        points: [
          'Took on MyDecoder as a learning goal in 2024: added the eSIM ID field and improved its exception handling and logging.',
          'In late 2026, reviewed MyDecoder changes, including a fix to how device settings are decoded.',
        ],
      },
      {
        title: 'On-call, releases and mentoring',
        dates: '2024 to 2026',
        points: [
          'Started taking on-call shifts in late 2024, triaging through PagerDuty and later Jira Cloud, and in 2025 helped three new developers prepare for their first shifts.',
          'Release manager in 2025 and 2026: integration and smoke testing, release-branch syncs and production deploys. Met every weekly release-testing deadline in 2026.',
          'Merge-request approvals grew from 22 in 2025 to 83 in 2026. In 2026, mentored four teammates, including an intern who grew into an independent peer reviewer.',
        ],
      },
      {
        title: 'AI-assisted development',
        dates: '2026',
        points: [
          'By mid-2026 used AI coding tools for almost every task, from writing tickets and investigating to implementing and reviewing, and checked AI-written changes closely before they shipped.',
          'Treated model choice as a cost and quality decision, looking for the cheapest model and reasoning level that was good enough for each task.',
          'Reviewed the Claude Code skills a teammate built to automate weekly release testing.',
        ],
      },
    ],
    skills: [
      'C#',
      '.NET 8 / ASP.NET Core',
      'Entity Framework Core',
      'PostgreSQL',
      'React',
      'TypeScript',
      'Angular',
      'Hangfire',
      'xUnit',
      'Jest',
      'Cypress',
      'GitLab CI/CD',
      'Claude Code',
    ],
  },
  {
    role: 'Software Developer Intern',
    company: 'Geotab',
    dates: 'May 2022 to Aug 2023',
    highlights: [
      'Helped rebuild the main device administration page from a legacy JavaScript page into Angular, building a suite of its advanced search filters (ASP.NET Core, PostgreSQL), each covered by Cypress end-to-end tests.',
      'Designed a public bulk device-provisioning API used by external integrators and a partner product team.',
      'Fixed a broken-access-control vulnerability in record lookups.',
    ],
    areas: [
      {
        title: 'Device Management',
        dates: '2022 to 2023',
        points: [
          'Part of the initiative that rebuilt the main device administration page from a legacy JavaScript page into a proper Angular page, with new filters, grid columns and account selection.',
          'Reworked paged device-contract retrieval end to end, from the controller down to the SQL.',
          'Passed cancellation tokens through every device administration endpoint (a 55-file change), so abandoned searches stop holding database and upstream resources.',
        ],
      },
      {
        title: 'MyDecoder',
        dates: '2022 to 2023',
        points: [
          'Fixed bugs in MyDecoder, MyAdmin’s tool for decoding the telemetry that devices send.',
          'Added Protocol Buffers support to MyDecoder, and upgraded the protobuf package it decodes with.',
        ],
      },
      {
        title: 'RMA / Returns',
        dates: '2022 to 2023',
        points: [
          'Made the bulk RMA APIs return a result for each device (HTTP 207 Multi-Status) instead of failing the whole batch.',
          'Made sales returns reset billing-start and auto-activation data, so returned devices can be resold without billing errors.',
          'Wrote Razor email templates for RMA and device notifications, including PII redaction.',
        ],
      },
      {
        title: 'Third-party and OEM device provisioning',
        dates: '2022 to 2023',
        points: [
          'Exposed the bulk provisioning API through the MyGeotab API, and a partner team built its in-product device-add flow on it.',
          'Wrote the production data scripts for third-party and OEM data entry in 2022. When writing them moved to the support team, wrote the team’s docs on how to handle and review them, and on third-party device and firmware channel updates.',
        ],
      },
      {
        title: 'Growing into the team',
        dates: '2022 to 2023',
        role: 'hired full-time Aug 2023',
        points: [
          'Worked in daily Scrum with an Agile team, taking Jira tickets through GitLab merge requests and CI/CD pipelines.',
          'Started with unit tests and Angular UI work, then took on mid-size features across every kind of case the team handled.',
        ],
      },
    ],
    skills: [
      'C#',
      'ASP.NET Core',
      'Entity Framework Core',
      'PostgreSQL',
      'Angular',
      'RxJS',
      'Protocol Buffers',
      'xUnit',
      'Cypress',
      'BigQuery',
    ],
  },
  {
    role: 'Web and Software Developer (Co-op)',
    company: 'Auto Key Pro',
    dates: 'Jun 2021 to Sep 2021',
    highlights: [
      'Built Zapier automations connecting Google Calendar, Drive and Sheets and RingCentral’s messaging API to the day-to-day work: texting customers when appointments were scheduled, alerting the assigned technicians, and logging jobs to Google Sheets.',
      'Maintained the company’s WordPress site and its distributed in-house plugins (PHP and JavaScript), keeping their API integrations, data and security updates current, and fixed problems reported by customers or found in testing.',
      'Started an internal mapping side project with a Vue.js front end and the Google Maps and Places APIs.',
      'Set up the company’s Git repository on Bitbucket, managed file backups between local storage and the cloud, and provided on-call support.',
    ],
    areas: [
      {
        title: 'WordPress website and plugins',
        dates: '2021',
        points: [
          'Kept the company’s WordPress site up to date with its management tools, and maintained the in-house plugins it distributed, built in PHP and JavaScript.',
          'Set up the plugins’ dependencies on the APIs and endpoint services they use, and kept their data and security updates current.',
          'Worked out what users needed and reported the technical requirements, and fixed problems found through customer feedback and testing or passed them to the right person.',
        ],
      },
      {
        title: 'Zapier, Google Sheets and RingCentral automations',
        dates: '2021',
        points: [
          'Combined Zapier with RingCentral’s cloud telephony API into an automatic text-messaging system: customers got a text when an appointment was scheduled, and the assigned technicians got an alert.',
          'Connected Google Calendar, Drive and Sheets so each job was logged to Google Sheets automatically, as an audit log and for keeping track of work.',
        ],
      },
      {
        title: 'Vue.js mapping side project',
        dates: '2021',
        points: [
          'Near the end of the co-op, spent a weekend starting an internal mapping project: a Vue.js front end that placed pins on a Google map using the Places API.',
          'It was a first hands-on project with Vue.js, learned quickly from Vue and Google Places tutorials.',
        ],
      },
    ],
    skills: [
      'WordPress',
      'PHP',
      'JavaScript',
      'Vue.js',
      'Google Maps API',
      'Zapier',
      'Google Workspace',
      'RingCentral API',
      'Bitbucket',
    ],
  },
]

// The Skills section. From the resume.
export const skills = [
  { group: 'Languages', items: ['C#', 'TypeScript', 'JavaScript', 'SQL', 'HTML', 'SCSS/CSS', 'Python', 'Java', 'PHP'] },
  {
    group: 'Backend',
    items: ['.NET 8', 'ASP.NET Core (MVC, Razor, Identity)', 'Node.js', 'Entity Framework Core', 'REST APIs', 'Swagger/OpenAPI', 'JSON-RPC', 'Hangfire', 'Polly', 'async/TPL', 'Protocol Buffers'],
  },
  { group: 'Frontend', items: ['React', 'Angular', 'RxJS', 'React Hook Form', 'Angular Material', 'Vue.js', 'Bootstrap'] },
  { group: 'Data', items: ['PostgreSQL', 'SQL Server', 'MySQL', 'BigQuery'] },
  { group: 'Testing', items: ['xUnit', 'Jest', 'React Testing Library', 'Jasmine/Karma', 'Cypress', 'Selenium'] },
  { group: 'Tools', items: ['Git', 'GitLab CI/CD', 'Bitbucket', 'Docker', 'Jira', 'Unleash'] },
  {
    group: 'IDEs',
    items: ['Visual Studio Code', 'Visual Studio', 'JetBrains Rider', 'IntelliJ IDEA', 'Spyder'],
  },
  {
    group: 'AI',
    items: ['Claude Code (including Agents/Skills)', 'OpenAI Codex', 'OpenCode', 'Oh My Pi harness'],
  },
]
