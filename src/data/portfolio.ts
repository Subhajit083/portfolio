export type ProjectCategory = "DSA & Algorithms" | "Web" | "Data & Python";

export interface CaseStudyDetail {
  challenge: string;
  architecture: string;
  decisions: string[];
  outcome: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  year: string;
  category: ProjectCategory;
  role: string;
  summary: string;
  impact: string;
  image: string;
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  caseStudy: CaseStudyDetail;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  summary: string;
  highlights: string[];
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  notes: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  issued: string;
  credentialId?: string;
}

export interface SkillGroup {
  category: string;
  description: string;
  items: { name: string; focus?: "Core" | "Coursework" | "Certified" | "Exploring" }[];
}

export interface SocialLink {
  label: string;
  handle: string;
  href: string;
}

/**
 * Edit this file to personalize every section of your portfolio.
 */
export const PORTFOLIO_DATA = {
  profile: {
    name: "Subhajit Das",
    monogram: "SD",
    role: "BCA (AI) Student & Developer",
    avatarUrl: "https://avatars.githubusercontent.com/u/311803584?v=4",
    roles: [
      "BCA (AI) Student",
      "Top 13 · IIT Bhubaneswar",
      "Java & DSA Solver",
      "Python & Data Analyst",
    ],
    tagline:
      "Building software, data visualizations, and AI-focused foundations.",
    availability: "Open to Internships & Entry-Level Roles · Uttar Pradesh, India",
    location: "Uttar Pradesh, India (On-site / Hybrid)",
    email: "subhajitdas25639@gmail.com",
    resumeUrl: "#contact",
    aboutLead:
      "I am a BCA (Artificial Intelligence) student at Invertis University focused on Java, Python, web development, and data analysis—recently ranked Top 13 at IIT Bhubaneswar's Web Hackathon with Team Nexons.",
    aboutBody: [
      "Currently pursuing a Bachelor of Computer Applications in Artificial Intelligence (2025–2028) at Invertis University, I build strong computer science fundamentals across Java, Python, C, SQL, HTML, CSS, and JavaScript.",
      "Outside coursework, I placed Top 13 with Team Nexons at a Web Hackathon held at IIT Bhubaneswar building ChronoCIT (an automated university timetable & venue management ERP), practice DSA in Java across LeetCode, GeeksforGeeks, HackerRank, and CodeChef, and hold Microsoft Azure AI & Azure Essentials certifications.",
    ],
    stats: [
      { value: 13, prefix: "Top ", suffix: "", label: "IIT Bhubaneswar · Team Nexons" },
      { value: 53, prefix: "", suffix: "+", label: "DSA Solutions in Java" },
      { value: 187, prefix: "", suffix: "", label: "Commits in DSA Repo" },
      { value: 4, prefix: "", suffix: "", label: "Verified Certifications" },
    ],
    facts: [
      { label: "Degree", value: "BCA (AI), Invertis University" },
      { label: "Hackathon", value: "Top 13 · IIT Bhubaneswar (Team Nexons)" },
      { label: "Core Stack", value: "Java, Python, C, SQL, Web" },
      { label: "Certifications", value: "Microsoft Azure AI & Essentials" },
    ],
  },

  marqueeItems: [
    "Top 13 · IIT Bhubaneswar",
    "Java",
    "Python",
    "C",
    "SQL & Neon Postgres",
    "HTML5",
    "CSS3",
    "JavaScript",
    "Power BI",
    "Matplotlib",
    "Azure AI Essentials",
    "Git & GitHub",
  ],

  projects: [
    {
      id: "cit-campus-erp",
      index: "01",
      title: "ChronoCIT — Campus ERP",
      year: "2026",
      category: "Web",
      role: "Team Nexons · IIT Bhubaneswar · Top 13",
      image: "/images/project-erp.svg",
      summary:
        "Enterprise campus scheduling, Spectra Fest venue manager, and emergency disruption rescheduler built with Team Nexons at IIT Bhubaneswar's Web Hackathon—earning a Top 13 finish.",
      impact: "Top 13 @ IIT Bhubaneswar · 0 hard violations across 189 sessions (63.0/64)",
      stack: ["Python", "JavaScript", "HTML5", "Neon PostgreSQL", "Vercel"],
      liveUrl: "https://cit-campus-erp.vercel.app",
      repoUrl: "https://github.com/abhisar-dev/cit-campus-erp",
      caseStudy: {
        challenge:
          "Resolve 'Crunch Week' university scheduling across 189 classes, 27 venues, 40 faculty, and overlapping tech-fest bookings without priority conflicts or manual room clashes.",
        architecture:
          "Built a multi-page HTML/JS portal backed by serverless Python (`api/index.py`), Neon PostgreSQL (`pg8000`), a constraint validator (`validator.py`), an English/Hinglish natural-language venue concierge, and strict user/admin route isolation.",
        decisions: [
          "Enforced strict priority rules (Exams > Regular Classes > Institute Events > Club Events) with timestamp tie-breaking and zero priority inversions.",
          "Implemented a minimal-move disruption engine that rerouted 11 affected sessions to alternate rooms with zero time shifts.",
        ],
        outcome:
          "Competing as Team Nexons at IIT Bhubaneswar's Web Hackathon, ranked in the Top 13 while achieving 0 hard violations and a 63.0/64 scheduling score live on Vercel.",
      },
    },
    {
      id: "dsa-solutions",
      index: "02",
      title: "Coding Solutions (DSA)",
      year: "2026",
      category: "DSA & Algorithms",
      role: "Author · Java Problem Solving",
      image: "/images/project-dsa.svg",
      summary:
        "Structured repository of 53 Java solutions spanning LeetCode, GeeksforGeeks, HackerRank, and CodeChef, organized by platform and difficulty.",
      impact: "187 commits · 14 Easy & 38 Medium solutions tracked continuously",
      stack: ["Java", "LeetCode", "GeeksforGeeks", "HackerRank", "CodeChef"],
      repoUrl: "https://github.com/Subhajit083/DSA",
      caseStudy: {
        challenge:
          "Keeping algorithmic practice consistent across multiple competitive programming platforms while maintaining clean, reviewable Java solutions.",
        architecture:
          "Organized solutions into dedicated directories per platform (`leetcode/easy`, `leetcode/medium`, `gfg`, `hackerrank`, `codechef`) with automated PushMyCode synchronization and README progress tracking.",
        decisions: [
          "Standardized solutions in Java to strengthen object-oriented thinking and collection framework fluency.",
          "Separated problems by difficulty tier so weak topics and medium-level patterns can be revisited quickly.",
        ],
        outcome:
          "Built a repeatable daily problem-solving log with 53 verified Java solutions and 187 commits.",
      },
    },
    {
      id: "projects-works",
      index: "03",
      title: "Projects & Works (College Club)",
      year: "2026",
      category: "Web",
      role: "Developer · Multi-Language Utilities",
      image: "/images/project-web.svg",
      summary:
        "Collection of foundational software and web projects—including the live College Club GitHub Pages site, a C-based ATM simulator, and a Python library script.",
      impact: "Published live on GitHub Pages alongside core C and Python utilities",
      stack: ["HTML", "C", "Python", "GitHub Pages"],
      liveUrl: "https://subhajit083.github.io/Projects-works/",
      repoUrl: "https://github.com/Subhajit083/Projects-works",
      caseStudy: {
        challenge:
          "Translating classroom programming concepts in C, Python, and HTML into standalone, runnable mini-applications.",
        architecture:
          "Combined console-driven logic programs (`ATM.c`, `libary.py`) with a static HTML front page (`College Club`) hosted directly on GitHub Pages.",
        decisions: [
          "Built the ATM workflow in C to practice control flow, state checks, and structured procedural code.",
          "Used Python for the library management utility to keep record handling concise and readable.",
        ],
        outcome:
          "Delivered a publicly accessible GitHub Pages site alongside practical C and Python exercises.",
      },
    },
    {
      id: "jupyter-notebook",
      index: "04",
      title: "Data & Python Notebooks",
      year: "2026",
      category: "Data & Python",
      role: "Author · Python & Visualization",
      image: "/images/project-data.svg",
      summary:
        "Interactive Jupyter notebooks and Python scripts exploring graph plotting with Matplotlib, menu-driven workflows, and library management logic.",
      impact: "Hands-on exploratory data visualization and Python scripting",
      stack: ["Python", "Jupyter Notebook", "Matplotlib"],
      repoUrl: "https://github.com/Subhajit083/Jupyter-notebook",
      caseStudy: {
        challenge:
          "Practicing data visualization and interactive Python programming outside standard text-editor scripts.",
        architecture:
          "Created focused notebooks (`Graph.ipynb`, `Matplotlib.ipynb`, `Menu card.ipynb`) paired with standalone Python scripts (`libary management.py`).",
        decisions: [
          "Used Jupyter Notebooks to iterate on Matplotlib chart types and inspect visual outputs inline.",
          "Kept each notebook scoped to a single concept for quick reference during coursework.",
        ],
        outcome:
          "Established a reusable reference library of Python plotting and scripting exercises.",
      },
    },
    {
      id: "mern-foundations",
      index: "05",
      title: "MERN Web Foundations",
      year: "2026",
      category: "Web",
      role: "Developer · Full-Stack Learning Track",
      image: "/images/project-mern.svg",
      summary:
        "Web development repository dedicated to semantic HTML forms and foundational frontend building blocks on the path toward MongoDB, Express, React, and Node.js.",
      impact: "Active workspace for full-stack web engineering progression",
      stack: ["HTML", "CSS", "JavaScript", "MERN Track"],
      repoUrl: "https://github.com/Subhajit083/MERN",
      caseStudy: {
        challenge:
          "Building clean, semantic markup and form handling fundamentals before layering on full-stack JavaScript frameworks.",
        architecture:
          "Structured as a dedicated repository (`forms1.html`) serving as the foundation for upcoming React, Node.js, Express, and MongoDB modules.",
        decisions: [
          "Started with native HTML form elements and input structures before introducing framework abstractions.",
        ],
        outcome:
          "Provides an incremental sandbox for full-stack web experiments.",
      },
    },
  ] satisfies ProjectItem[],

  experience: [
    {
      period: "2026",
      role: "Web Hackathon — Ranked Top 13",
      company: "Team Nexons",
      location: "IIT Bhubaneswar",
      summary:
        "Competed with Team Nexons at the Web Hackathon held at IIT Bhubaneswar, designing and building ChronoCIT—an automated campus scheduling, venue booking, and disruption-recovery web ERP—to place Top 13.",
      highlights: [
        "Built master timetable and Spectra Fest venue workflows achieving 0 hard scheduling violations across 189 sessions and a 63.0/64 score.",
        "Integrated serverless Python APIs, Neon PostgreSQL storage, and an English/Hinglish AI venue booking concierge.",
        "Deployed production student/faculty and isolated admin portals live on Vercel.",
      ],
    },
    {
      period: "2025 — Present",
      role: "Academic Projects & Coursework",
      company: "Invertis University",
      location: "Uttar Pradesh, India",
      summary:
        "Hands-on academic software development, database practice, and data visualization projects alongside BCA (AI) coursework.",
      highlights: [
        "Developed academic projects related to data analysis and software applications.",
        "Worked with Microsoft Excel and Power BI for data visualization and reporting.",
        "Practiced programming (Java, Python, C) and database/SQL concepts through coursework and self-learning.",
        "Collaborated with peers on technical assignments and presentations.",
      ],
    },
  ] satisfies ExperienceItem[],

  education: [
    {
      period: "Aug 2025 — 2028",
      degree: "BCA (Artificial Intelligence) · Computer Software Engineering",
      institution: "Invertis University",
      notes:
        "Coursework covering Python, Java, C, HTML/CSS, Databases, Data Visualization, and AI foundations.",
    },
    {
      period: "Apr 2025",
      degree: "Intermediate (Class XII) · Grade A",
      institution: "DAV Centenary Public School, India",
      notes: "Completed senior secondary education with Grade A.",
    },
    {
      period: "Apr 2023",
      degree: "Matriculation (Class X) · Grade A",
      institution: "Army Public School (APS)",
      notes: "Completed secondary education with Grade A.",
    },
  ] satisfies EducationItem[],

  certifications: [
    {
      title: "Microsoft Azure AI Essentials Professional Certificate",
      issuer: "Microsoft",
      issued: "Aug 2026",
      credentialId: "0a645f5c...f4bf9",
    },
    {
      title: "Microsoft Azure Essentials Professional Certificate",
      issuer: "Microsoft",
      issued: "Aug 2026",
      credentialId: "15c54dd6...f5ac7",
    },
    {
      title: "AI-VIRTUAL PBLIC SERVENT",
      issuer: "ICACTA · Int'l Conference on Advanced Computing Technologies & Applications",
      issued: "Jul 2026",
      credentialId: "207101",
    },
    {
      title: "Professional Networking for Career Growth",
      issuer: "HP LIFE",
      issued: "Feb 2026",
      credentialId: "ca447efc-544c-41e6-92f0-156784667bc0",
    },
  ] satisfies CertificationItem[],

  skills: [
    {
      category: "Programming & Problem Solving",
      description: "Core languages used across DSA practice, academic projects, and utilities.",
      items: [
        { name: "Java", focus: "Core" },
        { name: "Python", focus: "Core" },
        { name: "C", focus: "Coursework" },
        { name: "SQL & Neon PostgreSQL", focus: "Core" },
        { name: "Data Structures & Algorithms", focus: "Core" },
      ],
    },
    {
      category: "Web Development",
      description: "Frontend structure and styling with deployed hackathon and GitHub Pages apps.",
      items: [
        { name: "HTML5", focus: "Core" },
        { name: "CSS3", focus: "Core" },
        { name: "JavaScript", focus: "Core" },
        { name: "MERN Stack (MongoDB, Express, React, Node)", focus: "Exploring" },
        { name: "Vercel & GitHub Pages", focus: "Core" },
      ],
    },
    {
      category: "Data Analysis & BI",
      description: "Reporting, plotting, and exploratory analysis across notebooks and spreadsheets.",
      items: [
        { name: "Data Analysis & Visualization", focus: "Core" },
        { name: "Microsoft Power BI", focus: "Coursework" },
        { name: "Microsoft Excel", focus: "Coursework" },
        { name: "Matplotlib & Jupyter Notebook", focus: "Core" },
        { name: "Business Intelligence (BI)", focus: "Coursework" },
      ],
    },
    {
      category: "Cloud, AI & Tooling",
      description: "Certified cloud/AI fundamentals, version control, and technical communication.",
      items: [
        { name: "Microsoft Azure AI Essentials", focus: "Certified" },
        { name: "Microsoft Azure Essentials", focus: "Certified" },
        { name: "Git & GitHub", focus: "Core" },
        { name: "Artificial Intelligence (AI)", focus: "Coursework" },
        { name: "Technical Presentations", focus: "Coursework" },
      ],
    },
  ] satisfies SkillGroup[],

  socials: [
    {
      label: "GitHub",
      handle: "@Subhajit083",
      href: "https://github.com/Subhajit083",
    },
    {
      label: "LinkedIn",
      handle: "in/subhajit-das-15a699383",
      href: "https://www.linkedin.com/in/subhajit-das-15a699383/",
    },
    {
      label: "ChronoCIT ERP (Live)",
      handle: "cit-campus-erp.vercel.app",
      href: "https://cit-campus-erp.vercel.app",
    },
    {
      label: "Projects Showcase",
      handle: "subhajit083.github.io",
      href: "https://subhajit083.github.io/Projects-works/",
    },
  ] satisfies SocialLink[],
};
