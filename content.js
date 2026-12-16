// Edit this file to personalize the site.
// The fields below feed both the website channel and the terminal.
// The terminal's home directory (`files`, at the bottom) is built from them,
// so you only write each thing once. URLs and emails become clickable.

const SITE = {
  user: 'ryan',
  host: 'portfolio',
  name: 'Ryan',
  title: 'Aspiring Cybersecurity Analyst',
  tagline: "I'm building my path into cybersecurity — breaking things in home labs, solving CTFs, and learning how attackers think so I can help stop them.",
  status: 'Seeking entry-level security roles', // set to '' to hide the badge
  email: 'you@example.com',
  resume: '', // e.g. 'resume.pdf' — leave empty to hide the button

  links: {
    GitHub: 'https://github.com/your-username',
    LinkedIn: 'https://linkedin.com/in/your-username',
    'Hack The Box': 'https://profile.hackthebox.com/profile/01a10a1f-6814-713d-9468-daf3af2f162f',
  },

  about: `Hi, I'm Ryan.

I'm working toward my first role in cybersecurity. I spend my time in
home labs, on capture-the-flag challenges, and digging into how networks,
operating systems and web apps can be attacked and defended.

I come from a programming background, so I like automating the boring
parts of security work and understanding systems all the way down.

Replace this text in content.js with your own bio.`,

  // Small key/value list shown next to the bio.
  facts: {
    'Aiming for': 'Red Team / Security Researcher',
    'Currently studying': 'CompTIA Security+',
    'Off the clock': 'Listening to music and getting outside any way I can: hiking, running, biking',
  },

  skills: {
    Security: ['Network Security', 'Vulnerability Scanning', 'Log Analysis', 'Incident Response Basics'],
    Tools: ['Wireshark', 'Nmap', 'Burp Suite', 'Metasploit', 'Splunk'],
    Systems: ['Linux', 'Windows', 'Active Directory', 'Kali Linux'],
    Scripting: ['Python', 'Bash', 'PowerShell', 'JavaScript'],
  },

  projects: [
    {
      name: 'Home Security Lab',
      file: 'home-lab.md',
      description: 'A virtualized lab with an attacker box, vulnerable targets and a SIEM, used to practice attacks and then detect them in the logs.',
      tags: ['VirtualBox', 'Kali', 'Splunk', 'pfSense'],
      source: 'https://github.com/your-username/home-lab',
    },
    {
      name: 'CTF Write-ups',
      file: 'ctf-writeups.md',
      description: 'Step-by-step write-ups of capture-the-flag rooms and boxes: recon, exploitation, privilege escalation and what I learned.',
      tags: ['TryHackMe', 'Hack The Box', 'Linux'],
      source: 'https://github.com/your-username/ctf-writeups',
    },
    {
      name: 'Terminal Site',
      file: 'terminal-site.md',
      description: "The website you're looking at right now. A personal site styled like a CRT terminal, written in plain HTML, CSS and JavaScript.",
      tags: ['HTML', 'CSS', 'JavaScript'],
      source: 'https://github.com/your-username/terminal-site',
    },
  ],

  // No security job yet? List your learning path: certs, labs, courses, clubs.
  experience: [
    {
      role: 'CompTIA Security+',
      org: 'Certification',
      period: 'In progress',
      summary: 'Studying security fundamentals: threats, network architecture, identity and access, and incident response.',
    },
    {
      role: 'CTF Player',
      org: 'TryHackMe & Hack The Box',
      period: '2025 — Present',
      summary: 'Working through offensive and defensive rooms to build hands-on skills in recon, exploitation and log analysis.',
    },
    {
      role: 'Self-taught Developer',
      org: 'Personal Projects',
      period: '2023 — Present',
      summary: 'Building web projects and scripts in Python and JavaScript — the foundation I now use to automate security tasks.',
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
    .map(([group, items]) => group.padEnd(12) + items.join(', '))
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
