/* =========================================================
   Site content and settings used at build time.
   Edit this file to change navigation, contact details,
   services and projects. Runtime settings (contact form
   endpoint, hero video) live in src/assets/js/config.js.
   ========================================================= */

export const site = {
  name: 'Two Bit Code',
  url: 'https://twobitcode.com',
  email: 'abdulbasit08620022@gmail.com',
  tagline: 'A product engineering studio turning ideas into working digital products: web, mobile, custom software and AI.',
  themeColor: { dark: '#07080b', light: '#fbfbfc' },

  nav: [
    { href: '/services/', label: 'Services' },
    { href: '/work/', label: 'Work' },
    { href: '/process/', label: 'Process' },
    { href: '/about/', label: 'About' },
    { href: '/contact/', label: 'Contact' },
  ],

  // Leave a URL empty to hide that icon in the footer.
  social: {
    linkedin: '',
    github: '',
    x: '',
  },

  // Rendered on the About page once filled in, e.g.
  // { name: 'Basit', role: 'Engineering lead', photo: '/assets/img/team/basit.jpg' }
  team: [],
};

export const services = [
  {
    slug: 'web-applications',
    short: 'Web applications',
    title: 'Web Application Development',
    accent: '#7aa2ff',
    icon: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 9h18M6.5 6.5h.01M9 6.5h.01M8 13l-2 2 2 2M16 13l2 2-2 2M13 12.5l-2 5"/>',
    summary: 'Fast, secure web products engineered to scale with your users and your roadmap.',
    detail: 'From a customer-facing SaaS to the dashboard your operations team lives in all day. We build the front end, the backend and the data model together, so the product stays quick and easy to change as it grows.',
    includes: ['Custom web applications', 'SaaS platforms', 'Admin dashboards', 'Business management systems', 'Scalable backend architecture'],
    fit: ['You are launching a SaaS product or a customer portal', 'Spreadsheets and shared inboxes are running a core part of the business', 'An existing web app has become slow or hard to change'],
  },
  {
    slug: 'mobile-apps',
    short: 'Mobile apps',
    title: 'Mobile Application Development',
    accent: '#9d7bff',
    icon: '<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M10.5 18.5h3M9.5 5.5h5"/>',
    summary: 'iOS and Android apps that feel at home on the device, built cross-platform or native depending on what the product needs.',
    detail: 'Most products ship faster with one Flutter codebase for both platforms. When an app depends on deep device features, we build natively instead. Either way it connects to a backend and APIs designed alongside it.',
    includes: ['Android & iOS applications', 'Cross-platform development', 'Flutter applications', 'API & backend integration', 'Maintenance & optimization'],
    fit: ['Your customers or staff need the product on their phones', 'You have a web product and want a companion app', 'An existing app needs a rebuild, new features or store updates'],
  },
  {
    slug: 'custom-software',
    short: 'Custom software',
    title: 'Custom Software Development',
    accent: '#45e1f7',
    icon: '<path d="M12 3l8 4.5-8 4.5-8-4.5L12 3z"/><path d="M4 12l8 4.5 8-4.5M4 16.5L12 21l8-4.5"/>',
    summary: 'Software shaped around how your business actually works, instead of bending the business to fit a product.',
    detail: 'Off-the-shelf tools cover the common cases. When your process is what sets you apart, we map it properly and build the system around it, including the parts that have to talk to software you already use.',
    includes: ['Tailored business software', 'Internal management systems', 'Enterprise applications', 'Workflow digitization', 'Legacy system modernization'],
    fit: ['Your team works around the tools instead of with them', 'Several systems hold the same data and nobody trusts any of them', 'An older system still runs the business but is risky to touch'],
  },
  {
    slug: 'ai-automation',
    short: 'AI & automation',
    title: 'AI & Automation',
    accent: '#c38bff',
    icon: '<path d="M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9L12 3.5z"/><path d="M18.5 16v4M16.5 18h4"/>',
    summary: 'Practical AI that removes busywork and adds intelligence where it creates measurable value.',
    detail: 'We start from the task, not the model. Some jobs need an LLM, many only need a well-built automation. We pick the simplest thing that works reliably, then measure whether it actually saves time.',
    includes: ['AI-powered applications', 'LLM integrations', 'Business process automation', 'Intelligent workflows', 'Data-driven solutions'],
    fit: ['People spend hours copying data between systems', 'You want an assistant that answers from your own documents', 'You need to sort, summarise or extract data from large volumes of text'],
  },
  {
    slug: 'ui-ux',
    short: 'UI/UX & product',
    title: 'UI/UX & Product Engineering',
    accent: '#6fe3b8',
    icon: '<path d="M5 4l6 15 2.2-6 6-2.2L5 4z"/><path d="M14 14l5 5"/>',
    summary: 'Interfaces people understand straight away, backed by research and tested with prototypes.',
    detail: 'Design and engineering sit in the same team, so what gets designed is what gets built. We test the risky parts with clickable prototypes before committing to code, which keeps the first release focused.',
    includes: ['Product discovery', 'Interface design', 'Prototyping', 'UX optimization', 'MVP development'],
    fit: ['You have an idea and need to find the smallest version worth building', 'Users sign up but do not stick around', 'Your product works but looks and feels dated'],
  },
  {
    slug: 'cloud-apis',
    short: 'Cloud & APIs',
    title: 'Cloud, APIs & Infrastructure',
    accent: '#5b8cff',
    icon: '<path d="M7 17.5h9.5a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 6.6 9.2 4.2 4.2 0 0 0 7 17.5z"/><path d="M9 21h6M12 17.5V21"/>',
    summary: "Reliable foundations: clean APIs, sound data models and deployments you don't have to worry about.",
    detail: 'The parts users never see decide whether a product holds up. We design APIs and databases for the load you expect, automate deployments, and set up the monitoring that tells you about problems before customers do.',
    includes: ['Backend architecture', 'API development & integration', 'Cloud deployment', 'Database design', 'Application maintenance'],
    fit: ['You need to connect your product to a third-party platform', 'Deployments are manual and nerve-racking', 'Your hosting bill or your downtime keeps growing'],
  },
];

export const stack = [
  { group: 'Frontend', items: ['React', 'Next.js', 'Flutter'] },
  { group: 'Backend', items: ['Node.js', 'Laravel', 'Python', '.NET'] },
  { group: 'Databases', items: ['PostgreSQL', 'MySQL', 'Firebase', 'MongoDB'] },
  { group: 'Cloud & Infra', items: ['AWS', 'Google Cloud', 'Docker', 'GitHub'] },
  { group: 'AI & Automation', items: ['Python', 'OpenAI APIs', 'LLM integrations'] },
];

export const process = [
  {
    n: '01', name: 'Discover',
    headline: 'Understand your business, requirements, users, and challenges.',
    text: 'We start with questions, not code. Through workshops and research we map your goals, your users, your constraints and what success looks like.',
    deliverables: ['Problem & goals brief', 'User & stakeholder map', 'Requirements & scope', 'Risks & assumptions'],
  },
  {
    n: '02', name: 'Strategize & Design',
    headline: 'Define the solution, architecture, user experience, and roadmap.',
    text: 'We turn what we learned into a plan: the right architecture, clear user flows and a clickable prototype you can put in front of real people.',
    deliverables: ['Solution architecture', 'UX flows & wireframes', 'UI design & prototype', 'Roadmap & milestones'],
  },
  {
    n: '03', name: 'Build & Iterate',
    headline: 'Develop, test, refine, and continuously improve the product.',
    text: 'Short iterations with working software at the end of each one. You see progress early, give feedback often and steer with confidence.',
    deliverables: ['Iterative sprints', 'Code reviews & automated tests', 'Regular demos', 'Staging environment'],
  },
  {
    n: '04', name: 'Launch & Evolve',
    headline: 'Deploy the solution, monitor performance, and provide ongoing support.',
    text: 'A calm, rehearsed launch, followed by monitoring, measurement and continued iteration as your product and its users grow.',
    deliverables: ['Production deployment', 'Monitoring & analytics', 'Documentation & handover', 'Ongoing support'],
  },
];

export const principles = [
  { title: 'Product builders, not ticket-takers', text: 'We think about users, adoption and the roadmap, not just the next task on the board.' },
  { title: 'Problem first, stack second', text: 'We understand your business problem before proposing any technical solution.' },
  { title: 'Architecture that lasts', text: 'Maintainable, well-tested and scalable code, so growth never means starting over.' },
  { title: 'Clear, transparent communication', text: 'Regular demos, honest timelines and plain language. You always know where things stand.' },
  { title: 'Outcomes over output', text: 'Every decision is weighed against practical business results, not feature counts.' },
  { title: 'With you from concept to deployment', text: 'One collaborative team across discovery, design, build, launch and beyond.' },
];

/* Portfolio.
   image: screenshot shown in a browser frame  — or —  phones: up to 3 app screenshots in phone frames.
   url: optional live link (opens in a new tab). */
export const projects = [
  {
    slug: 'attachment-guard',
    title: 'Attachment Guard',
    category: 'SaaS · Xero integration',
    summary: "Holds each approved Xero invoice until its proof of delivery, timesheet or signed job sheet is attached, then sends it from the business's own Outlook or Gmail.",
    body: [
      'Plenty of businesses that bill from Xero have to send paperwork with the invoice: a proof of delivery, a timesheet, a signed job sheet. When attaching it is a manual step, invoices go out without it and the customer comes back asking.',
      "Attachment Guard sits between approval and sending. Each approved invoice waits until its document is attached, then goes out from the business's own Outlook or Gmail account, so customers get a normal email from a sender they already know.",
    ],
    facts: [['Type', 'SaaS'], ['Integrations', 'Xero, Outlook, Gmail'], ['Status', 'Live product']],
    tags: ['Xero integration', 'Outlook & Gmail', 'Live product'],
    image: '/assets/img/projects/attachmentguard.jpg',
    accent: '#ff6a2b',
  },
  {
    slug: 'time-tracking',
    title: 'Time Tracking Platform',
    category: 'SaaS · Desktop & mobile apps',
    summary: 'Time tracking for software and IT teams: one-click timers on Windows, Linux, Android, iPhone and browsers that keep counting offline, plus reports by person, project and task with Excel export.',
    body: [
      'Built for software and IT teams who plan or bill by the hour. A timer starts with one click on Windows, Linux, Android, iPhone or in the browser, and keeps counting when the connection drops. Entries sync once the device is back online.',
      'Managers get reports by person, project and task, and can export any of them to Excel.',
    ],
    facts: [['Type', 'SaaS'], ['Platforms', 'Windows, Linux, Android, iOS, web'], ['Status', 'Live product']],
    tags: ['Desktop & mobile apps', 'Offline sync', 'Live product'],
    image: '/assets/img/projects/time-tracking.jpg',
    accent: '#2dd4bf',
  },
  {
    slug: 'app-builder',
    title: 'Mobile App Builder',
    category: 'SaaS · Mobile app builder',
    summary: 'Turns Shopify and WooCommerce stores into branded native iOS and Android apps, built automatically in the cloud, with app-only offers and announcement banners.',
    body: [
      'Store owners on Shopify or WooCommerce get their own branded iOS and Android app without writing any code. The apps are built automatically in the cloud.',
      'Once the app is live, merchants can run offers that only exist in the app and show announcement banners, which gives shoppers a reason to install it.',
    ],
    facts: [['Type', 'SaaS'], ['Integrations', 'Shopify, WooCommerce'], ['Platforms', 'iOS, Android']],
    tags: ['Shopify & WooCommerce', 'iOS & Android', 'Live product'],
    image: '/assets/img/projects/app-builder.jpg',
    accent: '#3fbf5a',
  },
  {
    slug: 'burmi',
    title: 'Burmi',
    category: 'Mobile app · Flutter & Firebase',
    summary: 'Event management for societies across Pakistan: societies create and run events, members discover and register, and QR tickets are scanned at the door.',
    body: [
      'Societies across Pakistan use Burmi to create and run their events. Members browse what is coming up, register in the app and receive a QR ticket.',
      'At the venue, organisers scan tickets at the door from the same app, so the guest list is always current.',
    ],
    facts: [['Type', 'Mobile app'], ['Built with', 'Flutter, Firebase'], ['Feature', 'QR ticketing']],
    tags: ['Flutter', 'Firebase', 'QR ticketing'],
    phones: ['/assets/img/projects/burmi-bulletin.jpg', '/assets/img/projects/burmi-discover.jpg', '/assets/img/projects/burmi-profile.jpg'],
    accent: '#7b62c9',
  },
];

export const faqs = [
  {
    q: 'What do I need to have ready before we talk?',
    a: 'Just the idea and the problem it solves. A few lines in the form is enough. You do not need a technical spec; working that out is part of discovery.',
  },
  {
    q: 'Can you work on an existing product or codebase?',
    a: 'Yes. We take over, extend and modernise existing web apps, mobile apps and internal systems. We start by reviewing the code and infrastructure so we can tell you honestly what is worth keeping.',
  },
  {
    q: 'How do you work out the cost?',
    a: 'After the discovery call we scope the work and send you a written estimate before anything starts. The budget field in the form is optional, but it helps us suggest the right size of first release.',
  },
  {
    q: 'Can you build just one part, like the app or the backend?',
    a: 'Yes. You can bring us in for a single piece, such as the mobile app, an API integration or an automation, and keep the rest with your own team.',
  },
  {
    q: 'What happens after launch?',
    a: 'We monitor the product, fix issues and keep improving it if you want us to. If you would rather take it in-house, we hand over documentation and walk your team through the code.',
  },
];
