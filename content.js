// Edit this file to personalize the site.
// The fields below feed both the website channel and the terminal.
// The terminal's home directory (`files`, at the bottom) is built from them,
// so you only write each thing once. URLs and emails become clickable.

const SITE = {
  user: 'ryan',
  visitor: 'guest', // who the terminal logs visitors in as
  host: 'portfolio',
  name: 'Ryan',
  title: 'Aspiring Cybersecurity Analyst',
  tagline: 'Cybersecurity graduate from the University of Washington. I build AI-assisted threat detection, test web apps for vulnerabilities, and like learning how attackers think so I can help stop them.',
  status: 'Seeking entry-level security roles', // set to '' to hide the badge
  email: 'rkelleher10@gmail.com',
  resume: '', // e.g. 'resume.pdf' — leave empty to hide the button

  links: {
    GitHub: 'https://github.com/ryan-kell',
    LinkedIn: 'https://www.linkedin.com/in/ryankelleher-/',
    'Hack The Box': 'https://profile.hackthebox.com/profile/01a10a1f-6814-713d-9468-daf3af2f162f',
  },

  about: `Hi, I'm Ryan Kelleher.

I studied Informatics with a focus on Cybersecurity and Assurance at the
University of Washington, graduating in June 2026. My coursework covered
AI agents and cybersecurity, networking, databases, object-oriented
programming and client-side development.

For my capstone I built an AI-assisted threat detection platform for the
energy sector, and I practice vulnerability assessment with OWASP ZAP and
Metasploit in lab environments. I like building things end to end, from
the first design to a working, tested system.`,

  // Small key/value list shown next to the bio.
  facts: {
    'Aiming for': 'Red Team / Security Researcher',
    Education: 'B.S. Informatics, Cybersecurity & Assurance — University of Washington, 2026',
    'Off the clock': 'Listening to music and getting outside any way I can: hiking, running, biking',
  },

  // Shown in the whoami.json card at the top of the website.
  stack: ['Linux', 'Metasploit', 'Docker', 'OWASP ZAP'],
  currentAlbum: 'Quebec - Ween',

  skills: {
    'Security & Tools': ['OWASP ZAP', 'Metasploit', 'Docker', 'Microsoft Office Suite'],
    Languages: ['Python', 'Java', 'Swift'],
    'Operating Systems': ['Windows', 'macOS', 'Linux'],
    'Developer Tools': ['Xcode', 'Claude Code'],
    Design: ['Premiere Pro', 'Illustrator', 'After Effects', 'DaVinci Resolve', 'Figma'],
  },

  projects: [
    {
      name: 'Agentic Cybersecurity Framework',
      file: 'capstone.md',
      description: 'AI for Cybersecurity capstone (2026): an AI-assisted threat detection platform for the energy sector. A synthetic event generator simulates security telemetry, rule-based detection plus LLM-enhanced analytics classify threats in real time, and a web dashboard with automated risk scoring makes findings clear to technical and non-technical stakeholders.',
      tags: ['AI / LLM', 'Python', 'Docker', 'Threat Detection'],
    },
    {
      name: 'Vulnerability Assessment Practice',
      file: 'vuln-assessment.md',
      description: 'Scanned web applications in controlled lab environments (2026), identifying and documenting vulnerabilities, then implementing security controls to remediate them.',
      tags: ['OWASP ZAP', 'Metasploit', 'Web Security'],
    },
    {
      name: 'iOS Quote App',
      file: 'ios-app.md',
      description: 'A native iOS app (2026) for collecting and learning your favorite quotable lines so you can get the accent just right. Built from concept to working build with an agentic workflow in Claude Code, covering UI design, testing and refinement.',
      tags: ['Swift', 'Xcode', 'Claude Code'],
    },
    {
      name: 'Terminal Site',
      file: 'terminal-site.md',
      description: "The website you're looking at right now. A personal site styled like a CRT terminal, written in plain HTML, CSS and JavaScript.",
      tags: ['HTML', 'CSS', 'JavaScript'],
      source: 'https://github.com/ryan-kell/web-computer-access',
    },
  ],

  experience: [
    {
      role: 'B.S. Informatics, Cybersecurity & Assurance',
      org: 'University of Washington',
      period: 'Graduated June 2026',
      summary: 'Coursework in AI Agents and Cybersecurity, Cybersecurity, Networking, Databases & Data Modeling, Object-Oriented Programming, Client-Side Development and Research Methods.',
    },
    {
      role: 'Associate',
      org: 'In-N-Out',
      period: 'January 2021 — January 2024',
      summary: 'Managed and trained associates on the fry team, ensuring quality standards were met. Collaborated and communicated with other associates to improve efficiency and order accuracy. Provided excellent customer service resulting in repeat customers.',
    },
    {
      role: 'Personal Automotive Work',
      org: 'Automotive Projects',
      period: '2022 — 2024',
      summary: "It may not be important to you, but it is to me! I bought my first car in 2022 after saving up my money working at In-N-Out. It is a 1997 BMW Z3. If you know anything about cars you'll know that old BMWs are super reliable......NOT. Throughout owning this awesome car I have dealt with a plethora of problems including dead O2 sensors, leaky valve cover gaskets and broken strut mounts that I have diagnosed and fixed with the help of my dad. Speaking of struts, I also did a complete suspension overhaul (including struts, shocks, sway bar, sway bar end links, control arms + bushings).",
      // Optional thumbnails; clicking one opens it in a draggable window.
      photos: [
        { file: 'z3-sunset.jpg', width: 1200, height: 1600, alt: 'Red BMW Z3 with the top down, parked on a hillside at sunset' },
        { file: 'z3-roadside.jpg', width: 1600, height: 1200, alt: 'Red BMW Z3 on the roadside with its door and trunk open while someone works under the dashboard and two friends look on' },
      ],
    },
  ],

  // Shown by the `neofetch` command.
  art: [
    ".           ..         .           .       .           .           .",
    "      .         .            .          .       .",
    "            .         ..xxxxxxxxxx....               .       .             .",
    "    .             MWMWMWWMWMWMWMWMWMWMWMWMW                       .",
    "              IIIIMWMWMWMWMWMWMWMWMWMWMWMWMWMttii:        .           .",
    " .      IIYVVXMWMWMWMWMWMWMWMWMWMWMWMWMWMWMWMWMWMWMWxx...         .           .",
    "     IWMWMWMWMWMWMWMWMWMWMWMWMWMWMWMWMWMWMWMWMWMWMWMWMWMWMx..",
    "   IIWMWMWMWMWMWMWMWMWBY%ZACH%AND%OWENMWMWMWMWMWMWMWMWMWMWMWMWMx..        .",
    "    \"\"MWMWMWMWMWM\"\"\"\"\"\"\"\".  .:..   .\"\"\"\"\"MWMWMWMWMWMWMWMWMWMWMWMWMWti.",
    " .     \"\"   . `  .: . :. : .  . :.  .  . . .  \"\"\"\"MWMWMWMWMWMWMWMWMWMWMWMWMti=",
    "        . .   :` . :   .  .'.' '....xxxxx...,'. '   ' .\"\"\"YWMWMWMWMWMWMWMWMWMW+",
    "     ; . ` .  . : . .' :  . ..XXXXXXXXXXXXXXXXXXXXx.    `     . \"YWMWMWMWMWMWMW",
    ".    .  .  .    . .   .  ..XXXXXXXXWWWWWWWWWWWWWWWWXXXX.  .     .     \"\"\"\"\"\"\"",
    "        ' :  : . : .  ...XXXXXWWW\"   W88N88@888888WWWWWXX.   .   .       . .",
    "   . ' .    . :   ...XXXXXXWWW\"    M88N88GGGGGG888^8M \"WMBX.          .   ..  :",
    "         :     ..XXXXXXXXWWW\"     M88888WWRWWWMW8oo88M   WWMX.     .    :    .",
    "           \"XXXXXXXXXXXXWW\"       WN8888WWWWW  W8@@@8M    BMBRX.         .  : :",
    "  .       XXXXXXXX=MMWW\":  .      W8N888WWWWWWWW88888W      XRBRXX.  .       .",
    "     ....  \"\"XXXXXMM::::. .        W8@889WWWWWM8@8N8W      . . :RRXx.    .",
    "         ``...'''  MMM::.:.  .      W888N89999888@8W      . . ::::\"RXV    .  :",
    " .       ..'''''      MMMm::.  .      WW888N88888WW     .  . mmMMMMMRXx",
    "      ..' .            \"\"MMmm .  .       WWWWWWW   . :. :,miMM\"\"\"  : \"\"`    .",
    "   .                .       \"\"MMMMmm . .  .  .   ._,mMMMM\"\"\"  :  ' .  :",
    "               .                  \"\"MMMMMMMMMMMMM\"\"\" .  : . '   .        .",
    "          .              .     .    .                      .         .",
    ".                                         .          .         .",
  ].join('\n'),
};

// ---------- terminal home directory (built from the fields above) ----------

SITE.files = {
  'about.txt': SITE.about,

  'skills.txt': Object.entries(SITE.skills)
    .map(([group, items]) => group.padEnd(19) + items.join(', '))
    .join('\n'),

  'contact.txt': [['Email', SITE.email], ...Object.entries(SITE.links)]
    .map(([label, value]) => label.padEnd(14) + value)
    .join('\n'),

  'experience.txt': SITE.experience
    .map((job) => `${job.role} @ ${job.org}  (${job.period})\n  ${job.summary}`)
    .join('\n\n'),

  projects: Object.fromEntries(SITE.projects.map((p) => [
    p.file,
    [
      `# ${p.name}`,
      p.description,
      '',
      p.tags?.length ? `Stack:  ${p.tags.join(', ')}` : '',
      p.source ? `Source: ${p.source}` : '',
      p.live ? `Live:   ${p.live}` : '',
    ].filter((line, i) => line || i === 2).join('\n'),
  ])),
};
