// All text on the site lives here. Edit this file to update the site.

export const site = {
  url: "https://khushalmajoka.vercel.app",
  name: "Khushal Majoka",
  role: "Java Backend Developer",
  location: "Gurugram, India",
  intro:
    "2.5 years building, securing and shipping Spring Boot microservices and REST APIs. Open-source contributor.",
  email: "khushalmajoka@gmail.com",
};

export const links = [
  { label: "Resume", href: "https://tinyurl.com/khushalresume" },
  { label: "GitHub", href: "https://github.com/khushalmajoka" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/khushalmajoka/" },
  { label: "LeetCode", href: "https://leetcode.com/khushalmajoka_/" },
  { label: "Email", href: `mailto:${site.email}` },
];

export const experience = {
  company: "Accenture",
  location: "Gurugram",
  roles: [
    {
      title: "Software Engineer",
      period: "June 2026 – Present",
      points: [
        "Remediated Veracode security vulnerabilities across 13 Java Spring Boot microservices, one PR per service; 12 of 13 cleared the post-remediation scan, unblocking the release.",
        "Built end-to-end export functionality across two Spring Boot services with RabbitMQ for asynchronous processing, document generation and download, and documented the APIs on Confluence.",
        "Prepared production and disaster recovery environments for a major release: PRs for API configurations and backing services, and the deployment checklist.",
      ],
    },
    {
      title: "Associate Software Engineer",
      period: "April 2024 – June 2026",
      points: [
        "Removed an overly rigid validation rule that rejected valid requests, after auditing 6 dependent microservices; resolved 100% of the blocked request failures.",
        "Built a centralized API request and response logging framework with Spring WebClient filters as a fallback to Apigee, with toggles, sensitive-header masking and trace-ID correlation.",
        "Delivered an item-deletion REST API end to end (design document, DB scripts, Apigee configuration) and validated rebate-pricing calculations across 3 modules.",
        "Promoted within 2 years, one of 3 selected in the promotion cycle.",
      ],
    },
  ],
};

export const earlierExperience = [
  { title: "Salesforce Trainee", company: "Codleo Consulting", period: "March 2023 – August 2023" },
  { title: "Expert (part-time)", company: "Chegg", period: "January 2022 – January 2023" },
];

export const project = {
  name: "OrderNest",
  summary:
    "Order management and tracking for small shops, used live by a small shop.",
  live: "https://order-nest-theta.vercel.app/",
  code: "https://github.com/khushalmajoka/OrderNest",
  points: [
    "Spring Boot (Java 21) REST API with Spring Security + JWT, admin and staff roles enforced server-side, MongoDB, React + Tailwind CSS, Docker, GitHub Actions and Testcontainers.",
    "Dashboard and reports, a product catalog and customer records.",
    "Bulk Excel import and export, PDF delivery slips and a public order-tracking page.",
  ],
};

export const openSource = [
  {
    name: "PennyWise AI",
    meta: "Kotlin · Android · 600+ stars",
    points: [
      "Fixed account type loss during balance rebuilds, consolidating 6 duplicated call sites into one helper with regression tests.",
      "Fixed loan-linked transactions being counted in budget and AI spend totals, a bug I had reported.",
      "Unified transaction filtering across 21 call sites into one shared rule.",
    ],
    links: [
      { label: "Merged PR #804", href: "https://github.com/sarim2000/pennywiseai-tracker/pull/804" },
      { label: "Merged PR #815", href: "https://github.com/sarim2000/pennywiseai-tracker/pull/815" },
      { label: "Merged PR #821", href: "https://github.com/sarim2000/pennywiseai-tracker/pull/821" },
      { label: "Issue #814", href: "https://github.com/sarim2000/pennywiseai-tracker/issues/814" },
    ],
  },
  {
    name: "Quik SMS",
    meta: "Kotlin · Android · 2.9k+ stars",
    points: ["Fixed the group-message switch resetting while typing in a new conversation."],
    links: [{ label: "Merged PR #842", href: "https://github.com/quik-sms/quik/pull/842" }],
  },
];

export const problemSolving = {
  platform: "LeetCode",
  href: "https://leetcode.com/khushalmajoka_/",
  stats: [
    { label: "Contest rating", value: "1689" },
    { label: "Standing", value: "Top 15%" },
    { label: "Problems solved", value: "880+" },
    { label: "Contests", value: "71" },
  ],
};

export const skills = [
  {
    group: "Languages",
    items: ["Java (Streams, Records, Concurrency)", "Kotlin", "SQL", "JavaScript", "C/C++", "HTML5", "CSS3"],
  },
  {
    group: "Backend",
    items: ["Spring Boot", "Spring MVC", "Spring Security", "REST APIs (OpenAPI)", "Microservices", "RabbitMQ", "Hibernate/JPA", "Spring Data MongoDB", "JUnit", "Mockito", "Testcontainers", "Node.js", "Express.js", "JWT"],
  },
  { group: "Frontend", items: ["React", "Redux Toolkit", "Material UI", "Bootstrap", "Tailwind CSS"] },
  { group: "Databases", items: ["MongoDB (Atlas)", "MySQL", "PostgreSQL", "Firebase"] },
  { group: "Cloud and DevOps", items: ["GCP", "Docker", "GitHub Actions", "Concourse CI/CD", "Git", "Azure DevOps"] },
  { group: "Tools", items: ["Apigee", "Splunk", "Veracode", "Maven", "Jira", "Confluence", "Postman", "IntelliJ IDEA", "VS Code"] },
];

export const education = {
  degree: "B.Tech in Computer Science and Engineering",
  school: "University Institute of Engineering and Technology, MDU Rohtak",
  period: "2019 – 2023",
};

export const certifications: { name: string; issuer: string; year: string; href?: string }[] = [
  { name: "Claude Certified Developer - Foundation", issuer: "Anthropic", year: "2026", href: "https://lnkd.in/gqpFSHEs" },
  { name: "Google Cloud Certified Partner Specialist - Gemini Enterprise Agent Development", issuer: "Google Cloud", year: "2026", href: "https://lnkd.in/g-YY5T2f" },
  { name: "GCP Certified Cloud Digital Leader", issuer: "Google Cloud", year: "2025", href: "https://drive.google.com/file/d/1JKywiz-ZpVR09M9hQnWbiHoG-9Y_dpdQ/view" },
  { name: "Microsoft Certified: Azure Fundamentals (AZ-900)", issuer: "Microsoft", year: "2025" },
  { name: "GitHub Copilot Certified", issuer: "GitHub", year: "2025" },
  { name: "Salesforce Certified Associate", issuer: "Salesforce", year: "2023", href: "https://drive.google.com/file/d/1mtv0BtDNOS5rPlaJUXtnRbcTnlBuM6YX/view" },
];
