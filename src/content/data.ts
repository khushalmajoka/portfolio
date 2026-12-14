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

// Newest first: the page draws these as one timeline.
export const experience = [
  {
    title: "Software Engineer",
    company: "Accenture",
    location: "Gurugram",
    period: "June 2026 – Present",
    points: [
        "Remediated **Veracode security vulnerabilities** across **13 Java Spring Boot microservices**, one PR per service; **12 of 13 cleared** the post-remediation scan, unblocking the release.",
        "Built end-to-end export functionality across **two Spring Boot services** with **RabbitMQ** for asynchronous processing, document generation and download, and documented the APIs on **Confluence**.",
        "Prepared **production and disaster recovery** environments for a major release: PRs for API configurations and backing services, and the deployment checklist.",
      ],
  },
  {
    title: "Associate Software Engineer",
    company: "Accenture",
    location: "Gurugram",
    period: "April 2024 – June 2026",
    points: [
        "Removed an overly rigid validation rule that rejected valid requests, after auditing **6 dependent microservices**; resolved **100%** of the blocked request failures.",
        "Built a centralized API request and response **logging framework** with **Spring WebClient** filters as a fallback to Apigee, with toggles, sensitive-header masking and **trace-ID correlation**.",
        "Delivered an **item-deletion REST API** end to end (design document, DB scripts, **Apigee configuration**) and validated rebate-pricing calculations across 3 modules.",
        "**Promoted within 2 years**.",
      ],
  },
  {
    title: "Salesforce Trainee",
    company: "Codleo Consulting",
    location: "Delhi",
    period: "March 2023 – August 2023",
    points: [
      "Customized **Salesforce Sales Cloud** with custom objects, reports and dashboards for client sales tracking.",
      "**Automated sales workflows** for lead and opportunity management.",
    ],
  },
  {
    title: "Expert (part-time)",
    company: "Chegg",
    location: "Remote",
    period: "January 2022 – January 2023",
    points: ["Answered students' questions as a part-time subject expert."],
  },
];

// Text between **double asterisks** is highlighted on the page.
export const project = {
  name: "OrderNest",
  summary: "Order management and tracking for small shops, used live by a small shop.",
  live: "https://myordernest.vercel.app/",
  code: "https://github.com/khushalmajoka/OrderNest",
  image: {
    srcLight: "/ordernest-dashboard-light.jpg",
    srcDark: "/ordernest-dashboard-dark.jpg",
    width: 1512,
    height: 771,
    alt: "OrderNest dashboard showing a demo shop with made-up orders",
    caption: "Dashboard, running locally with made-up demo data.",
  },
  stack: ["Java 21", "Spring Boot", "Spring Security", "JWT", "REST API", "MongoDB", "React", "Tailwind CSS", "Docker", "GitHub Actions", "Testcontainers"],
  highlights: [
    { value: "Live", label: "used by a small shop" },
    { value: "75", label: "API endpoints" },
    { value: "60", label: "concurrent orders tested" },
  ],
  points: [
    "**Spring Boot (Java 21)** REST API with **Spring Security + JWT**; admin and staff roles **enforced on the server**.",
    "**Order numbers stay unique** when many orders arrive at the same moment.",
    "MongoDB, React + Tailwind CSS and Docker, with **Testcontainers** tests and **GitHub Actions** CI.",
    "Dashboard and reports, **bulk Excel** import and export, **PDF** delivery slips and a public **order-tracking** page.",
  ],
};

export const openSource = [
  {
    name: "PennyWise AI",
    meta: "Kotlin · Android · 600+ stars",
    points: [
      "Fixed **account type loss** during balance rebuilds, consolidating **6 duplicated call sites** into one helper with **regression tests**.",
      "Fixed **loan-linked transactions** being counted in budget and AI spend totals, **a bug I had reported**.",
      "Unified transaction filtering across **21 call sites** into one shared rule.",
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
    points: ["Fixed the **group-message switch** resetting while typing in a new conversation."],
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
  // From the public LeetCode profile, December 2026.
  difficulty: [
    { label: "Easy", value: 370 },
    { label: "Medium", value: 432 },
    { label: "Hard", value: 84 },
  ],
  badges: ["500 Days Badge", "365 Days Badge"],
  ratingPeriod: "May 2021 – February 2025",
  ratings: [1518, 1536, 1481, 1468, 1455, 1415, 1439, 1407, 1419, 1406, 1407, 1446, 1410, 1387, 1383, 1394, 1393, 1387, 1369, 1352, 1374, 1370, 1402, 1442, 1441, 1467, 1482, 1469, 1471, 1500, 1502, 1512, 1521, 1512, 1472, 1488, 1486, 1473, 1479, 1493, 1507, 1504, 1523, 1517, 1526, 1527, 1543, 1540, 1546, 1543, 1609, 1589, 1584, 1566, 1539, 1554, 1595, 1586, 1573, 1598, 1603, 1559, 1548, 1545, 1555, 1563, 1589, 1639, 1635, 1663, 1689],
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

export const education = [
  {
    degree: "B.Tech in Computer Science and Engineering",
    school: "University Institute of Engineering and Technology, MDU Rohtak",
    period: "2019 – 2023",
  },
  {
    degree: "Secondary and Senior Secondary (Class X and XII)",
    school: "Dyal Singh Public School, Panipat",
    period: "2016 – 2019",
    details: ["Class XII, Science (PCM), 2019: 82.8%", "Class X, 2017: 10 CGPA"],
  },
];

export const certifications: { name: string; issuer: string; year: string; href?: string; image?: string }[] = [
  { name: "Claude Certified Developer - Foundation", issuer: "Anthropic", year: "2026", href: "https://lnkd.in/gqpFSHEs", image: "/certificates/claude-certified-developer.jpg" },
  { name: "Google Cloud Certified Partner Specialist - Gemini Enterprise Agent Development", issuer: "Google Cloud", year: "2026", href: "https://lnkd.in/g-YY5T2f", image: "/certificates/gemini-agent-development.jpg" },
  { name: "Google Cloud Certified Partner Specialist - Gemini Deployment", issuer: "Google Cloud", year: "2026", href: "https://www.credly.com/badges/c039e164-abfa-49d3-808b-fdfabeaa930d", image: "/certificates/gemini-deployment.jpg" },
  { name: "GCP Certified Cloud Digital Leader", issuer: "Google Cloud", year: "2025", href: "https://drive.google.com/file/d/1JKywiz-ZpVR09M9hQnWbiHoG-9Y_dpdQ/view", image: "/certificates/cloud-digital-leader.jpg" },
  { name: "Microsoft Certified: Azure Fundamentals (AZ-900)", issuer: "Microsoft", year: "2025", image: "/certificates/azure-fundamentals.jpg" },
  { name: "GitHub Copilot Certified", issuer: "GitHub", year: "2025", image: "/certificates/github-copilot.jpg" },
  { name: "Salesforce Certified Associate", issuer: "Salesforce", year: "2023", href: "https://drive.google.com/file/d/1mtv0BtDNOS5rPlaJUXtnRbcTnlBuM6YX/view", image: "/certificates/salesforce-associate.jpg" },
];
