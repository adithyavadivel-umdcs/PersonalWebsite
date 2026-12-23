export const links = {
  email: "avadivel@umd.edu",
  github: "https://github.com/adithyavadivel-umdcs",
  linkedin: "https://www.linkedin.com/in/adithya-vadivel-45882b233/",
  resumePdf: "/assets/Adithya_Vadivel_Resume.pdf",
};

export const skillGroups = [
  {
    label: "Languages",
    items: ["Java", "Kotlin", "Python", "TypeScript", "JavaScript", "C/C++", "SQL", "MATLAB", "HTML/CSS"],
  },
  {
    label: "Frameworks & Tools",
    items: ["React.js", "Vite", "Firebase", "Pandas", "Pytest", "Git"],
  },
  {
    label: "Coursework",
    items: [
      "Object Oriented Programming",
      "Data Structures and Algorithms",
      "Discrete Structures",
      "Databases",
    ],
  },
];

export const marqueeSkills = [
  "Java", "Kotlin", "Python", "TypeScript", "JavaScript", "C/C++", "SQL", "MATLAB",
  "React", "Vite", "AWS", "Firebase", "Pandas", "Pytest", "Maven", "Git",
];

export const experiences = [
  {
    company: "U.S. Centers for Medicare & Medicaid Services (CMS)",
    role: "Software Developer Intern",
    healthcare: true,
    employmentType: "Part-Time",
    location: "Woodlawn, MD",
    dates: "Sep 2026 - Present",
    current: true,
    bullets: [
      "Develop and maintain large-scale Medicare pricing applications (“Pricers”), implementing updates to core logic, configuration pipelines, and data models using Java, Maven, and Git.",
      "Convert internal SAS programs to Python under an HHS CIO directive to modernize legacy analytics code.",
      "Automate and monitor release workflows for annual, quarterly, and off-cycle Pricer updates using GitHub, Jira, Confluence, and Slack, ensuring seamless deployment across DEV, IMPL, and PROD environments.",
      "Conduct code reviews and partner with technical leads to enforce coding standards, security (CVE suppression), and SonarQube quality gates prior to production release.",
      "Build and validate automated pipelines that transform policy input files (CSV, YAML, Excel) into fee schedules and pricing files for Medicare claim reimbursement.",
    ],
  },
  {
    company: "University of Maryland - A. James Clark School of Engineering",
    role: "Undergraduate Teaching Assistant",
    employmentType: "Part-Time",
    location: "College Park, MD",
    dates: "Sep 2026 - Dec 2026",
    bullets: [
      "Led a weekly discussion section of 20 students, reviewing lecture material and working through examples to reinforce core science and technology concepts.",
      "Graded assignments and gave written feedback to help students understand mistakes and improve on later work.",
      "Kept regular communication with students through email and office hours, answering questions and keeping them updated on course deadlines.",
    ],
  },
  {
    company: "U.S. Centers for Medicare & Medicaid Services (CMS)",
    role: "Data Analyst Intern",
    healthcare: true,
    employmentType: "Full-Time",
    location: "Woodlawn, MD",
    dates: "Jun 2026 - Aug 2026",
    bullets: [
      "Built an animated, graphics-driven presentation application in TypeScript, implementing reusable slide components and programmatic chart animations to communicate case-routing workflows to staff and leadership.",
      "Automated recurring case-data reporting through formula-driven pipelines and pivot-based aggregations, eliminating manual tracking steps and reducing turnaround time on recurring deliverables.",
      "Queried and analyzed claims and case-routing data from internal CMS systems, transforming raw extracts into summary dashboards that surfaced patterns used for team decision-making.",
      "Translated stakeholder requirements into structured technical specifications for internal tooling, and documented a SharePoint migration covering folder hierarchy, metadata schema, and access configuration.",
    ],
  },
  {
    company: "RAINN",
    role: "DevOps Engineer Intern",
    employmentType: "Part-Time",
    location: "Washington, DC",
    dates: "Jun 2026 - Aug 2026",
    bullets: [
      "Root-caused an 8-month silent outage in a production CloudWatch → SNS → Lambda → Slack alerting pipeline by mining 30 days of logs to prove all 147 invocations returned 400 invalid_token, isolating error handling that never inspected the outbound HTTP status.",
      "Restored and hardened the Python notifier by rotating the dead webhook and migrating a hardcoded secret into SSM Parameter Store, adding status-code validation so delivery failures surface as real CloudWatch errors.",
      "Re-architected alarm routing, splitting URL/downtime alerts from infrastructure health alarms into dedicated Slack channels to cut noise and improve on-call signal.",
      "Authored least-privilege IAM policies in JSON and automated a standardized AWS resource tagging strategy across existing infrastructure, hardening security and improving cost visibility.",
    ],
  },
  {
    company: "Northeastern University - Center for Drug Discovery",
    role: "Research Intern",
    healthcare: true,
    location: "Boston, MA",
    dates: "Oct 2024 - Dec 2024",
    bullets: [
      "Supported academic research workflows by reviewing scientific literature related to drug discovery and public health outcomes.",
      "Organized findings across research tools and databases to improve reference tracking, source analysis, and synthesis quality.",
      "Worked in a detail-oriented environment that required structured documentation, accuracy, and clear communication.",
    ],
  },
  {
    company: "Aegle Nutrition",
    role: "Quality Control Intern",
    location: "Carrollton, TX",
    dates: "Jul 2024 - Oct 2024",
    bullets: [
      "Assisted with quality control processes by documenting checks, reviewing product information, and maintaining consistency across records.",
      "Contributed to process reliability by catching discrepancies early and helping keep operational data organized.",
      "Strengthened analytical and process-focused thinking while working in a fast-moving, standards-driven setting.",
    ],
  },
];

// Short-form project entries used on the Resume page.
export const resumeProjects = [
  {
    name: "AWS SATv2 Findings Assistant",
    year: "2026",
    stack: ["Python", "Pandas", "Pytest", "HTML", "Git"],
    description:
      "Developed a privacy-first Python CLI that parses AWS SATv2/Prowler exports, redacts sensitive infrastructure data, and generates AI-ready remediation summaries without exposing raw CSV records. Engineered a streaming pipeline processing large CSVs in constant memory, normalizing multiple export schemas and classifying findings by severity into HTML/Markdown reports, backed by a Pytest privacy-validation suite.",
  },
  {
    name: "Personal Portfolio",
    year: "2026",
    stack: ["React", "Vite", "JavaScript", "AWS", "Git"],
    description:
      "Built and deployed a responsive single-page application with React and Vite using a component-based architecture. Implemented cloud hosting and CDN delivery on AWS S3 and CloudFront with Route 53 domain routing and HTTPS via Certificate Manager; optimized load times through asset bundling and cache-control tuning.",
  },
];

// Featured projects shown at the top of the Projects page.
export const projects = [
  {
    title: "Time Travel Projection",
    year: "2026",
    kind: "Interactive 3D · Immersive projection",
    repo: "TimeTravelProjection",
    demo: "/time-travel",
    description:
      "Explore the same city across three eras. I designed the Present city in Unity with ProBuilder and integrated the Past and Future environments made by my teammates.",
    tags: ["Unity", "ProBuilder", "C#", "WebGL"],
  },
  {
    title: "AWS SATv2 Findings Assistant",
    year: "2026",
    kind: "Security tooling · CLI",
    repo: "-satv2-privacy-assistant",
    description:
      "A Python command-line tool that reads AWS SATv2/Prowler security assessment exports, redacts sensitive infrastructure details, and produces HTML and Markdown summaries of the findings sorted by severity. It streams large CSV files and has Pytest tests that check no sensitive data ends up in the output.",
    tags: ["Python", "Pandas", "Pytest", "HTML"],
  },
  {
    title: "Personal Portfolio",
    year: "2026",
    kind: "Web · Cloud",
    repo: "PersonalWebsite",
    description:
      "This website. A React and Vite single-page site with my background, projects, and resume, hosted on AWS S3 and CloudFront with Route 53 and HTTPS.",
    tags: ["React", "Vite", "AWS"],
  },
  {
    title: "ChoirMap AI",
    year: "2026",
    kind: "Web app",
    repo: "choir-map-ai",
    description:
      "A React app for managing a choir: add and edit singers, take attendance and export it as a PDF, and generate a seating chart arranged by height.",
    tags: ["React", "Vite", "JavaScript"],
  },
];

// How repos are organized in the GitHub browser on the Projects page.
// Repos not listed in a group fall into the default group.
export const repoGroups = [
  {
    name: "Python Data Structures Labs",
    note: "Coursework",
    repos: [
      "Python-Basic-Principles",
      "ArraysLab2",
      "Lab3ArraysLinked",
      "Lab4Strings",
      "Lab5SortedLists",
      "Lab6LinkedLists",
      "Lab7Recursion",
      "Lab8",
      "DieGameFinalProject",
    ],
  },
];
export const defaultRepoGroup = "Personal Projects";

// Repos never shown on the site.
export const hiddenRepos = ["CMSC131Review", "Bitcamp26"];

export const certifications = [
  "AWS Certified Cloud Practitioner",
  "PCEP Certified Entry-Level Python Programmer",
];
