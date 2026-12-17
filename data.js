/*
  ┌──────────────────────────────────────────────────────────────┐
  │  All of the site's content lives in this file.               │
  └──────────────────────────────────────────────────────────────┘

  Everything here was checked with Robert. Keep it that way: only add
  things you have actually done and can explain in an interview.

  How it fits together
  - "entries" are the projects, jobs and other items. Each one gets a full
    write-up in the matching section of the page.
  - "nodes" are the boxes on the network map. Each node points at an entry
    (entry: "id"), and lives in one zone of the map.
  - Zones are fixed: "lab", "cloud", "work", "grc", "tools".

  To add a new project
  1. Copy one of the project entries, give it a new id, and edit it.
  2. Add a node for it in "nodes" with the zone it belongs to.
  3. Commit and push. The map and the projects section update on their own.

  Links: add a GitHub repo link once the code is pushed, e.g.
     links: [{ label: "Code on GitHub", url: "https://github.com/RehimikaSec/scopesweep" }]
*/

window.PORTFOLIO = {
  name: "Robert Ehimika",
  headline: "Cybersecurity senior who manages Active Directory access for 50+ users and built a first-place security tool.",
  status: "B.S. Cybersecurity, University of Oklahoma, May 2027. Looking for entry-level security roles starting after graduation.",

  // Three proof points shown right under your name. Each one links to its write-up.
  highlights: [
    { title: "1st place", detail: "2026 OUPI Cyber Clinic Tools Contest, for ScopeSweep", href: "#entry-scopesweep" },
    { title: "AWS Certified", detail: "Cloud Practitioner, April 2026", href: "#credentials" },
    { title: "50+ users", detail: "Active Directory access I manage at the George Kaiser Family Foundation", href: "#entry-gkff" }
  ],

  links: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/robert-ehimika" },
    { label: "GitHub", url: "https://github.com/RehimikaSec" }
    // To add your résumé: put the PDF in the assets folder as resume.pdf,
    // then delete the two slashes at the start of the next line.
    // , { label: "Résumé (PDF)", url: "assets/resume.pdf", primary: true }
    , { label: "ehimikarob@gmail.com", url: "mailto:ehimikarob@gmail.com" }
  ],

  zones: {
    lab:   { label: "Home lab",          color: "yellow" },
    cloud: { label: "Cloud",             color: "blue" },
    work:  { label: "Work",              color: "green" },
    grc:   { label: "Risk & compliance", color: "orange" },
    tools: { label: "Tools I built",     color: "red" }
  },

  // The center of the map.
  core: {
    label: "Robert",
    caption: "start here",
    entry: "about"
  },

  nodes: [
    { zone: "tools", label: "ScopeSweep",                 caption: "1st place, OAuth risk",   entry: "scopesweep" },
    { zone: "tools", label: "Log analyzer",               caption: "Python, detection rules",  entry: "loganalyzer" },
    { zone: "grc",   label: "Grand River Community Bank", caption: "GLBA risk assessment",     entry: "bank" },
    { zone: "grc",   label: "OUPI Cybersecurity Clinic",  caption: "Google-funded, CMMC Level 1", entry: "clinic" },
    { zone: "work",  label: "George Kaiser Family Foundation", caption: "IT, Active Directory, 50+ users", entry: "gkff" },
    { zone: "lab",   label: "Proxmox server",             caption: "LXC, Tailscale",           entry: "homelab" },
    { zone: "lab",   label: "Kali + Metasploitable",      caption: "attack practice",          entry: "homelab" },
    { zone: "cloud", label: "Cloud Practitioner",         caption: "certified Apr 2026",       entry: "aws" },
    { zone: "cloud", label: "EC2 web server",             caption: "course deployment",        entry: "ec2" }
  ],

  // Which entry the map opens on.
  startEntry: "scopesweep",

  entries: [
    // ---------------- Projects ----------------
    {
      id: "scopesweep",
      section: "projects",
      zone: "tools",
      title: "ScopeSweep",
      tag: "1st place, Cybersecurity Education, 2026 OUPI Cyber Clinic Cybersecurity Tools Contest ($1,000)",
      summary:
        "A tool and awareness game that rates the risk when a third-party app asks for access to a Google account. I built it solo, from the research to the pitch.",
      why:
        "Schools have to review every third-party app that requests access to student and staff Google accounts, but nothing tells the reviewer which requests are actually dangerous. In 2017, a fake Google Docs app compromised roughly a million Gmail accounts this way.",
      did: [
        "Trained a RandomForest model on 14 engineered features, with 96.4% accuracy on held-out data",
        "Scores publisher trust (verification status, account age, install count), so the same permissions can rate differently for different apps",
        "Flags dangerous permission combinations, like contacts plus send-email, the pattern behind the 2017 attack",
        "Assessment mode: paste in an organization's authorized apps and get a worst-first risk report in under a second, fully offline",
        "A daily game where you guess an app's risk level before the model reveals its call, with plain-language reasons for both"
      ],
      highlights: ["1st place and $1,000 award", "96.4% held-out accuracy", "Runs offline, MIT-licensed"],
      tools: ["Python", "Machine learning", "RandomForest", "OAuth 2.0", "Google Workspace"],
      links: [{ label: "Code on GitHub", url: "https://github.com/RehimikaSec/scope-sweep" }]
    },
    {
      id: "bank",
      section: "projects",
      zone: "grc",
      title: "Bank cybersecurity risk assessment",
      tag: "Team course project, December 2026",
      summary:
        "A risk assessment report and executive briefing for Grand River Community Bank, a course case study of a small Oklahoma bank being acquired. Three-person team, under the Gramm-Leach-Bliley Act (GLBA).",
      did: [
        "Owned five of the team's 16 risks from start to finish: wire and ACH fraud from fake email instructions, staff phishing, gaps in multi-factor login and access, weak cloud email and file settings, and insider misuse during the merger",
        "Rated each risk on a 5×5 likelihood and impact scale and chose a response: avoid, reduce, transfer or accept",
        "Costed my recommendations at about $29,500 in the first year, inside the bank's $75,000 to $150,000 budget with no new hires",
        "Drafted the executive summary, and wrote my rows of the risk register, plan of action and milestones (POA&M) and assumptions log",
        "Stated what evidence we'd need for each risk, since the case gave us none, and logged every assumption with its reasoning"
      ],
      highlights: ["Owned 5 of 16 risks", "Wire fraud rated the top risk", "Briefed a mock leadership team"],
      tools: ["GLBA", "NIST SP 800-30", "Risk register", "POA&M"],
      links: []
    },
    {
      id: "loganalyzer",
      section: "projects",
      zone: "tools",
      title: "Log analyzer",
      tag: "Personal project, 2026",
      summary:
        "A command-line Python tool that reads Linux auth logs and Apache or Nginx access logs and flags suspicious activity.",
      did: [
        "Detects SSH brute force, username enumeration, a successful login right after repeated failures, direct root logins and failed sudo attempts",
        "Flags SQL injection, XSS, path traversal and command injection in web requests, plus scanner user agents, probes for files like .env, and request floods",
        "Uses only Python's standard library, with 17 unit tests that GitHub Actions runs on every push"
      ],
      highlights: ["14 detection rules", "Auth and web logs", "17 automated tests"],
      tools: ["Python", "Linux auth logs", "Apache / Nginx logs", "GitHub Actions"],
      links: []
    },
    {
      id: "homelab",
      section: "projects",
      zone: "lab",
      title: "Home lab",
      tag: "Ongoing",
      summary:
        "A Proxmox server at home where I run containers and virtual machines, plus a lab for practicing attacks safely.",
      did: [
        "Run a Proxmox server with Linux containers (LXC), reachable remotely through Tailscale",
        "Practice attacks with Kali Linux against Metasploitable, an intentionally vulnerable virtual machine",
        "Completed TryHackMe rooms on privilege escalation"
      ],
      highlights: ["Proxmox with LXC containers", "Remote access over Tailscale", "Kali vs. Metasploitable"],
      tools: ["Proxmox", "LXC", "Tailscale", "Kali Linux", "Metasploitable", "TryHackMe"],
      links: []
    },

    // ---------------- Experience ----------------
    {
      id: "gkff",
      section: "experience",
      zone: "work",
      title: "George Kaiser Family Foundation",
      place: "Tulsa, OK",
      roles: [
        { title: "IT Student Assistant", dates: "Oct 2026 – present" },
        { title: "IT/Cybersecurity Student Intern", dates: "Oct 2025 – Oct 2026" }
      ],
      summary:
        "Hands-on IT and access management for a Tulsa organization with multiple office locations.",
      did: [
        "Manage Active Directory accounts for 50+ users: provisioning, deprovisioning, credential resets and mailbox access, following least privilege",
        "Troubleshoot recurring authentication failures across 50+ endpoints at multiple office locations",
        "Standardized configuration settings across 50+ endpoints so machines no longer differed",
        "Handle about 10 access and support tickets a week, and document configuration changes and fixes"
      ],
      highlights: ["Active Directory for 50+ users", "50+ endpoints", "Promoted from intern, Oct 2026"],
      tools: ["Active Directory", "Windows", "Ticketing"]
    },
    {
      id: "clinic",
      section: "experience",
      zone: "grc",
      title: "OUPI Cybersecurity Clinic",
      place: "University of Oklahoma, Tulsa",
      roles: [{ title: "Student Analyst", dates: "2026 – present" }],
      summary:
        "Launched in 2026 with a $1 million grant from Google. The clinic gives Oklahoma small businesses, nonprofits and tribal businesses faculty-supervised cybersecurity help, including preparing for Cybersecurity Maturity Model Certification (CMMC) Level 1 self-assessments.",
      did: [
        "Currently in the clinic's training period, learning the 17 CMMC Level 1 requirements from FAR 52.204-21",
        "Part of a five-student team working under faculty supervision"
      ],
      highlights: ["Funded by a $1M Google grant", "CMMC Level 1", "In training"],
      tools: ["CMMC", "FAR 52.204-21", "NIST SP 800-171"]
    },

    // ---------------- Other work ----------------
    {
      id: "ec2",
      section: "other",
      zone: "cloud",
      title: "AWS EC2 deployment",
      tag: "Course assignment",
      summary: "Launched and configured an Amazon EC2 instance to host a website built with an AI coding agent.",
      did: [],
      tools: ["AWS EC2"]
    },
    {
      id: "labs",
      section: "other",
      title: "Network and forensics course labs",
      tag: "Coursework",
      summary:
        "Packet analysis with Wireshark and NetworkMiner, host and service scanning with Nmap, and disk imaging, file recovery and memory analysis with FTK Imager, Disk Drill and Volatility.",
      did: [],
      tools: ["Wireshark", "NetworkMiner", "Nmap", "FTK Imager", "Disk Drill", "Volatility"]
    },

    // ---------------- Credentials ----------------
    {
      id: "aws",
      section: "certs",
      zone: "cloud",
      title: "AWS Certified Cloud Practitioner",
      date: "April 2026",
      status: "done",
      summary: "Amazon Web Services' foundational certification covering cloud concepts, security, core services and billing."
    },
    {
      id: "secplus",
      section: "certs",
      title: "CompTIA Security+",
      date: "Studying now",
      status: "planned",
      summary: "Preparing for the SY0-701 exam."
    },

    // ---------------- About (the center node) ----------------
    {
      id: "about",
      section: "about",
      title: "Robert Ehimika",
      summary:
        "Senior at the University of Oklahoma, graduating May 2027 with a B.S. in Cybersecurity, after an A.S. in Computer Information Systems from Tulsa Community College.",
      highlights: ["Interested in GRC, SOC and cloud security", "AWS Certified Cloud Practitioner", "Security+ in progress"]
    }
  ],

  education: [
    {
      school: "University of Oklahoma, Polytechnic Institute",
      degree: "B.S. in Cybersecurity",
      dates: "Expected May 2027",
      notes: "Coursework: Cybersecurity Risk Management (NIST CSF 2.0, NIST RMF, risk assessment, CMMC), Ethical Hacking, Cryptography. Member of the cybersecurity and CTF club."
    },
    {
      school: "Tulsa Community College",
      degree: "A.S. in Computer Information Systems",
      dates: "2025"
    }
  ],

  skills: [
    { group: "Risk & compliance", items: ["NIST CSF 2.0", "NIST RMF (SP 800-37)", "NIST SP 800-30", "NIST SP 800-171", "CMMC Level 1", "GLBA"] },
    { group: "Identity & systems", items: ["Active Directory", "Least-privilege access", "Windows", "Linux", "Proxmox", "Virtual machines"] },
    { group: "Security tools", items: ["Wireshark", "NetworkMiner", "Nmap", "Kali Linux", "FTK Imager", "Volatility"] },
    { group: "Cloud & code", items: ["AWS (EC2)", "Python", "Machine learning (RandomForest)"] }
  ],

  about: [
    "I got into cybersecurity because I wanted to challenge myself, explore something new, and keep pushing myself to learn. I've always enjoyed figuring out how technology works and solving problems.",
    "What I love most about cybersecurity is that it's always evolving. There's always something new to learn, a new challenge to solve, or a different way to approach a problem. It's a field where I can keep developing my skills while making a real impact by helping protect people and organizations."
  ],

  contactNote:
    "I'm looking for entry-level roles in GRC, security operations and cloud security for after I graduate in May 2027. The best way to reach me is by email at ehimikarob@gmail.com."
};
