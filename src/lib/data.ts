export const profile = {
  name: "Avinash Singh",
  firstName: "Avinash",
  role: "Data Analyst",
  location: "S-416, School Block, Shakarpur, Delhi 110092",
  email: "avinashfeb03@gmail.com",
  phone: "+91 85951 96640",
  phoneHref: "+918595196640",
  github: "https://github.com/avinashfeb3",
  githubHandle: "avinashfeb3",
  linkedin: "https://www.linkedin.com/in/avinash-singh-59645b237/",
  linkedinHandle: "avinash-singh-59645b237",
  resume: "/Avinash-Singh-Resume.pdf",
  availability: "Open to Data Analyst opportunities",
  summary:
    "Aspiring Data Analyst skilled in Advanced Excel, SQL Server, Power BI, and Python with hands-on experience in dashboard development, data visualization, and business reporting. Passionate about transforming raw data into actionable insights to support business decisions.",
  shortBio:
    "I build dashboards and reports that make complex data easy to understand. From cleaning raw datasets to modelling KPIs and designing interactive Power BI views, I focus on the insight — not just the chart.",
};

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const stats = [
  { value: 7000, suffix: "+", label: "Customers analyzed", note: "churn project" },
  { value: 26.5, suffix: "%", label: "Churn rate uncovered", note: "customer analysis", decimals: 1 },
  { value: 3, suffix: "", label: "Analytics dashboards", note: "Power BI builds" },
  { value: 3, suffix: "+", label: "Years in operations", note: "data-driven delivery" },
];

export const quickFacts = [
  { label: "Based in", value: "Delhi, India" },
  { label: "Focus", value: "BI & Analytics" },
  { label: "Education", value: "MCA, IGNOU" },
  { label: "Certification", value: "Master Data Analyst" },
];

export const skillGroups = [
  {
    title: "Data Querying",
    icon: "database",
    description: "Pulling the right rows from structured data.",
    skills: ["SQL Server", "MySQL"],
  },
  {
    title: "Spreadsheet Analysis",
    icon: "table",
    description: "Fast, flexible analysis where business lives.",
    skills: ["Advanced Excel", "Pivot Tables", "VLOOKUP / XLOOKUP"],
  },
  {
    title: "Data Visualization",
    icon: "chart",
    description: "Turning numbers into views people can act on.",
    skills: ["Power BI", "Excel Dashboards", "Interactive Reports"],
  },
  {
    title: "Programming",
    icon: "code",
    description: "Cleaning, exploring and shaping data with code.",
    skills: ["Python", "Pandas", "NumPy", "Matplotlib"],
  },
  {
    title: "BI & Data Modeling",
    icon: "workflow",
    description: "Building reliable models behind every dashboard.",
    skills: [
      "Business Intelligence",
      "Data Cleaning",
      "Data Transformation",
      "Data Modeling",
      "Dashboard Development",
      "Reporting & Analytics",
      "Power Query",
    ],
  },
  {
    title: "Automation & Tools",
    icon: "sparkles",
    description: "Removing repeat work and shipping consistently.",
    skills: ["VBA Automation", "Google Sheets", "Git & GitHub", "Prompt Engineering"],
  },
];

export const softSkills = [
  "Analytical Thinking",
  "Problem Solving",
  "Communication",
  "Attention to Detail",
  "Time Management",
];

export const workflow = [
  {
    step: "01",
    title: "Collect",
    description: "Identify the data that answers the question.",
    icon: "database",
  },
  {
    step: "02",
    title: "Clean",
    description: "Fix gaps, remove noise and standardise the dataset.",
    icon: "filter",
  },
  {
    step: "03",
    title: "Model",
    description: "Shape relationships and define meaningful KPIs.",
    icon: "boxes",
  },
  {
    step: "04",
    title: "Visualize",
    description: "Design clear dashboards with the right chart for the job.",
    icon: "chart",
  },
  {
    step: "05",
    title: "Decide",
    description: "Translate findings into next actions for the business.",
    icon: "target",
  },
];

export type Project = {
  slug: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  highlights: string[];
  stack: string[];
  link: string;
  preview: "hr" | "sales" | "churn";
  featured?: boolean;
  metric?: { value: string; label: string };
};

export const projects: Project[] = [
  {
    slug: "hr-analytics-dashboard",
    title: "HR Analytics Dashboard",
    category: "People Analytics",
    tagline: "Understand attrition before it becomes a problem.",
    description:
      "An interactive Power BI dashboard analysing employee attrition, workforce trends and department performance for better people decisions.",
    highlights: [
      "Built KPIs and an interactive HR view in Power BI.",
      "Cleaned and transformed HR data with Power Query.",
      "Designed dynamic visuals to surface attrition and workforce trends.",
    ],
    stack: ["Power BI", "Power Query", "DAX"],
    link: "https://github.com/avinashfeb3/HR-Analytics-Dashboard",
    preview: "hr",
    featured: true,
  },
  {
    slug: "sales-analytics-dashboard",
    title: "Sales Analytics Dashboard",
    category: "Sales & Revenue",
    tagline: "See revenue, profit and segments in one view.",
    description:
      "A sales performance dashboard built in Power BI with Power Query and DAX, covering sales, profit, regional and customer segment performance.",
    highlights: [
      "Created dynamic KPIs for sales and profitability.",
      "Built charts, gauges, treemaps and slicers for exploration.",
      "Surfaced regional and segment performance for business analysis.",
    ],
    stack: ["Power BI", "Power Query", "DAX"],
    link: "https://github.com/avinashfeb3/SalesDashboard",
    preview: "sales",
  },
  {
    slug: "customer-churn-analysis",
    title: "Customer Churn Analysis",
    category: "Customer Intelligence",
    tagline: "Find the signals behind customer loss.",
    description:
      "An end-to-end churn dashboard tracking 7K+ customers and a 26.5% churn rate, with interactive views across contracts, internet services and demographics.",
    highlights: [
      "Tracked 7K+ customers and a 26.5% churn rate.",
      "Built an end-to-end dashboard with Power BI, DAX and Power Query.",
      "Enabled churn pattern analysis across contracts, services and demographics.",
    ],
    stack: ["Power BI", "DAX", "Power Query"],
    link: "https://github.com/avinashfeb3/Customer-Churn-Analysis",
    preview: "churn",
    metric: { value: "26.5%", label: "churn rate" },
  },
];

export type Experience = {
  role: string;
  company: string;
  location: string;
  period: string;
  type: "Internship" | "Full-time";
  current?: boolean;
  bullets: string[];
};

export const experiences: Experience[] = [
  {
    role: "Data Analyst Intern",
    company: "Ashjyoti Eduserv Private Limited",
    location: "Laxmi Nagar, Delhi",
    period: "Jun 2026 — Aug 2026",
    type: "Internship",
    current: true,
    bullets: [
      "Worked on a comprehensive Sales Data project covering data identification, analysis and reporting.",
      "Analyzed relevant sales data to identify meaningful information and support project requirements.",
      "Prepared and reported data findings in a clear, structured format.",
      "Managed assigned tasks effectively and delivered project work on time.",
    ],
  },
  {
    role: "Process Associate",
    company: "Sopra Steria",
    location: "Noida Sector 135",
    period: "Jul 2018 — Nov 2020",
    type: "Full-time",
    bullets: [
      "Processed and managed SafeDig job packs, spot packs and street packs for utility excavation requests.",
      "Created SafeDig packs using Easting and Northing coordinates when location details were missing, and uploaded files to Salesforce and Box.",
      "Generated street packs from client-provided coordinates, handled BOT / RPA job pack processing and resolved automation errors, then uploaded to Appcan and Box and notified clients.",
    ],
  },
  {
    role: "Operation Representative",
    company: "Concentrix",
    location: "Noida Sector 62",
    period: "Feb 2017 — Feb 2018",
    type: "Full-time",
    bullets: [
      "Managed Jio customer accounts, including data usage queries, SIM activation status and account issues.",
      "Resolved customer service requests within the defined turnaround time while maintaining service quality.",
      "Guided customers on new Jio plans, offers and service features.",
      "Ensured First Time Resolution by analysing customer issues and delivering accurate solutions.",
    ],
  },
];

export const education = [
  {
    degree: "Master of Computer Application (MCA)",
    institution: "IGNOU",
    year: "2021",
    level: "Postgraduate",
  },
  {
    degree: "Bachelor of Computer Application (BCA)",
    institution: "CCS University",
    year: "2016",
    level: "Graduate",
  },
  {
    degree: "Senior Secondary (12th)",
    institution: "CBSE Board",
    year: "2013",
    level: "School",
  },
  {
    degree: "Secondary (10th)",
    institution: "CBSE Board",
    year: "2011",
    level: "School",
  },
];

export const certification = {
  title: "Master Data Analyst Certification with AI",
  issuer: "F1 Macro Technologies",
  label: "Key achievement",
};

export const socials = [
  { label: "GitHub", href: "https://github.com/avinashfeb3", icon: "github" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/avinash-singh-59645b237/",
    icon: "linkedin",
  },
  { label: "Email", href: "mailto:avinashfeb03@gmail.com", icon: "mail" },
  { label: "Phone", href: "tel:+918595196640", icon: "phone" },
];
