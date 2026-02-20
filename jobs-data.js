// Job Notification Tracker ? Local Dataset
// 60 realistic Indian tech job entries

const BASE_JOBS = [
  {
    id: 1,
    title: "SDE Intern",
    company: "Infosys",
    location: "Bengaluru, Karnataka",
    mode: "Hybrid",
    experience: "Fresher",
    skills: ["Java", "Data Structures", "Algorithms"],
    source: "LinkedIn",
    postedDaysAgo: 1,
    salaryRange: "?15k??40k/month Internship",
    applyUrl: "https://careers.infosys.com/internships/sde-intern-bangalore",
    description:
      "Work with senior engineers to build internal tools and services.\nParticipate in code reviews and learn enterprise-grade development practices.\nAssist in writing unit tests and debugging issues under guidance.\nIdeal for final-year engineering students with strong CS fundamentals."
  },
  {
    id: 2,
    title: "Graduate Engineer Trainee",
    company: "TCS",
    location: "Hyderabad, Telangana",
    mode: "Onsite",
    experience: "0-1",
    skills: ["Java", "Spring Boot", "SQL"],
    source: "Naukri",
    postedDaysAgo: 3,
    salaryRange: "3?5 LPA",
    applyUrl: "https://www.tcs.com/careers/graduate-engineer-trainee-hyderabad",
    description:
      "Rotational program across application development and support teams.\nExposure to large-scale enterprise projects in banking and retail domains.\nStructured training program in Java, Spring, and cloud basics.\nIdeal for 2024 graduates with strong problem-solving skills."
  },
  {
    id: 3,
    title: "Junior Backend Developer",
    company: "Wipro",
    location: "Pune, Maharashtra",
    mode: "Hybrid",
    experience: "1-3",
    skills: ["Node.js", "Express", "MongoDB", "REST APIs"],
    source: "LinkedIn",
    postedDaysAgo: 2,
    salaryRange: "6?10 LPA",
    applyUrl: "https://careers.wipro.com/jobs/junior-backend-developer-pune",
    description:
      "Work on RESTful microservices used by global enterprise clients.\nCollaborate with frontend and QA teams to deliver new features.\nImprove performance of existing APIs and participate in design discussions.\nIdeal for developers with 1-2 years of hands-on Node.js experience."
  },
  {
    id: 4,
    title: "Frontend Intern",
    company: "Accenture",
    location: "Gurugram, Haryana",
    mode: "Remote",
    experience: "Fresher",
    skills: ["React", "TypeScript", "HTML", "CSS"],
    source: "Indeed",
    postedDaysAgo: 0,
    salaryRange: "?15k??40k/month Internship",
    applyUrl: "https://www.accenture.com/in-en/careers/frontend-intern-remote",
    description:
      "Support UI development for internal dashboards and client tools.\nWork with design systems and reusable React components.\nLearn modern frontend workflows using Git, CI, and code reviews.\nIdeal for students with portfolio projects built in React."
  },
  {
    id: 5,
    title: "QA Intern",
    company: "Capgemini",
    location: "Chennai, Tamil Nadu",
    mode: "Onsite",
    experience: "Fresher",
    skills: ["Manual Testing", "JIRA", "Test Cases"],
    source: "Naukri",
    postedDaysAgo: 4,
    salaryRange: "?15k??40k/month Internship",
    applyUrl: "https://jobs.capgemini.com/internships/qa-intern-chennai",
    description:
      "Assist QA engineers in writing and executing test cases.\nHelp in regression testing for monthly releases.\nDocument bugs clearly and work with developers to validate fixes.\nSuitable for candidates who want to start a career in QA."
  },
  {
    id: 6,
    title: "Data Analyst Intern",
    company: "Cognizant",
    location: "Kolkata, West Bengal",
    mode: "Hybrid",
    experience: "Fresher",
    skills: ["SQL", "Excel", "Power BI"],
    source: "LinkedIn",
    postedDaysAgo: 5,
    salaryRange: "?15k??40k/month Internship",
    applyUrl: "https://careers.cognizant.com/data-analyst-intern-kolkata",
    description:
      "Work with senior analysts to prepare weekly client reports.\nClean and transform raw data from multiple business systems.\nBuild basic dashboards using Power BI under mentoring.\nIdeal for graduates with strong analytical and Excel skills."
  },
  {
    id: 7,
    title: "Java Developer (0-1)",
    company: "IBM",
    location: "Bengaluru, Karnataka",
    mode: "Onsite",
    experience: "0-1",
    skills: ["Java", "Spring", "REST", "Git"],
    source: "LinkedIn",
    postedDaysAgo: 2,
    salaryRange: "6?10 LPA",
    applyUrl: "https://www.ibm.com/careers/java-developer-entry-bangalore",
    description:
      "Join a product engineering team working on enterprise middleware.\nImplement small features and bug fixes in Java microservices.\nParticipate in daily stand-ups and follow agile practices.\nGood opportunity for freshers with solid Java training."
  },
  {
    id: 8,
    title: "Python Developer (Fresher)",
    company: "Oracle",
    location: "Hyderabad, Telangana",
    mode: "Hybrid",
    experience: "Fresher",
    skills: ["Python", "Django", "REST APIs"],
    source: "Naukri",
    postedDaysAgo: 6,
    salaryRange: "3?5 LPA",
    applyUrl: "https://careers.oracle.com/python-developer-fresher-hyderabad",
    description:
      "Contribute to internal tools built using Django and REST APIs.\nFix bugs, write unit tests, and help with code refactoring.\nExposure to large-scale enterprise deployments.\nSuitable for freshers with Python projects or coursework."
  },
  {
    id: 9,
    title: "React Developer (1-3)",
    company: "SAP Labs",
    location: "Bengaluru, Karnataka",
    mode: "Hybrid",
    experience: "1-3",
    skills: ["React", "TypeScript", "Redux"],
    source: "LinkedIn",
    postedDaysAgo: 1,
    salaryRange: "10?18 LPA",
    applyUrl: "https://jobs.sap.com/react-developer-early-talent-bangalore",
    description:
      "Work on customer-facing features for SaaS analytics products.\nCollaborate closely with designers to implement responsive UIs.\nOptimize rendering performance and manage complex state.\nIdeal for engineers with at least one year of React experience."
  },
  {
    id: 10,
    title: "Frontend Intern",
    company: "Dell Technologies",
    location: "Noida, Uttar Pradesh",
    mode: "Remote",
    experience: "Fresher",
    skills: ["JavaScript", "React", "CSS"],
    source: "Indeed",
    postedDaysAgo: 7,
    salaryRange: "?15k??40k/month Internship",
    applyUrl: "https://jobs.dell.com/frontend-intern-remote-india",
    description:
      "Support modernization of internal admin panels using React.\nImplement pixel-perfect components based on design specifications.\nLearn code review practices and automated testing basics.\nGreat for students with strong JS and styling fundamentals."
  },
  {
    id: 11,
    title: "SDE Intern",
    company: "Amazon",
    location: "Bengaluru, Karnataka",
    mode: "Onsite",
    experience: "Fresher",
    skills: ["Java", "Data Structures", "Distributed Systems"],
    source: "LinkedIn",
    postedDaysAgo: 0,
    salaryRange: "?15k??40k/month Internship",
    applyUrl: "https://www.amazon.jobs/en/jobs/sde-intern-bangalore",
    description:
      "Join a high-impact team building services for global customers.\nWork with mentorship from experienced SDEs on real production code.\nContribute to design discussions and quality improvements.\nIdeal for students with strong algorithm and coding skills."
  },
  {
    id: 12,
    title: "Graduate Engineer Trainee",
    company: "Flipkart",
    location: "Bengaluru, Karnataka",
    mode: "Hybrid",
    experience: "0-1",
    skills: ["Java", "Kotlin", "Microservices"],
    source: "LinkedIn",
    postedDaysAgo: 3,
    salaryRange: "6?10 LPA",
    applyUrl: "https://www.flipkartcareers.com/graduate-engineer-trainee",
    description:
      "Work with fulfillment and logistics engineering teams.\nBuild and maintain microservices that power the supply chain.\nParticipate in code reviews and design reviews regularly.\nSuitable for graduates comfortable with Java or Kotlin."
  },
  {
    id: 13,
    title: "Junior Backend Developer",
    company: "Swiggy",
    location: "Bengaluru, Karnataka",
    mode: "Hybrid",
    experience: "1-3",
    skills: ["Go", "PostgreSQL", "Redis"],
    source: "Naukri",
    postedDaysAgo: 2,
    salaryRange: "10?18 LPA",
    applyUrl: "https://careers.swiggy.com/junior-backend-engineer",
    description:
      "Implement and maintain APIs for order and delivery workflows.\nImprove reliability and latency of critical backend services.\nWork closely with product managers on feature rollout plans.\nIdeal for backend engineers with Go or similar experience."
  },
  {
    id: 14,
    title: "Data Analyst Intern",
    company: "Razorpay",
    location: "Bengaluru, Karnataka",
    mode: "Remote",
    experience: "Fresher",
    skills: ["SQL", "Python", "Tableau"],
    source: "LinkedIn",
    postedDaysAgo: 4,
    salaryRange: "?15k??40k/month Internship",
    applyUrl: "https://razorpay.com/careers/data-analyst-intern",
    description:
      "Assist in building dashboards for payments and merchant analytics.\nAnalyze transaction data to identify trends and anomalies.\nWork closely with business teams to answer ad-hoc questions.\nGreat fit for freshers who enjoy working with data."
  },
  {
    id: 15,
    title: "React Developer (1-3)",
    company: "PhonePe",
    location: "Bengaluru, Karnataka",
    mode: "Hybrid",
    experience: "1-3",
    skills: ["React", "Redux", "REST APIs"],
    source: "Indeed",
    postedDaysAgo: 5,
    salaryRange: "10?18 LPA",
    applyUrl: "https://www.phonepe.com/careers/react-developer",
    description:
      "Build user-facing features for PhonePe consumer apps.\nEnsure high performance and responsiveness across devices.\nCollaborate with backend teams on API contracts.\nIdeal for frontend engineers with production React experience."
  },
  {
    id: 16,
    title: "Python Developer (Fresher)",
    company: "Paytm",
    location: "Noida, Uttar Pradesh",
    mode: "Onsite",
    experience: "Fresher",
    skills: ["Python", "Flask", "MySQL"],
    source: "Naukri",
    postedDaysAgo: 6,
    salaryRange: "3?5 LPA",
    applyUrl: "https://paytm.com/careers/python-developer-fresher-noida",
    description:
      "Work on internal tools for finance and reconciliation.\nImplement bug fixes and enhancements in existing Python services.\nLearn production debugging, logging, and monitoring.\nSuitable for freshers with good Python fundamentals."
  },
  {
    id: 17,
    title: "SDE Intern",
    company: "Zoho",
    location: "Chennai, Tamil Nadu",
    mode: "Onsite",
    experience: "Fresher",
    skills: ["C++", "Java", "Problem Solving"],
    source: "LinkedIn",
    postedDaysAgo: 1,
    salaryRange: "?15k??40k/month Internship",
    applyUrl: "https://careers.zoho.com/internships/sde-intern-chennai",
    description:
      "Contribute to core product modules used by global customers.\nSolve challenging performance and scalability problems.\nWork directly with senior engineers in small feature teams.\nBest suited for students strong in algorithms and coding."
  },
  {
    id: 18,
    title: "Graduate Engineer Trainee",
    company: "Freshworks",
    location: "Chennai, Tamil Nadu",
    mode: "Hybrid",
    experience: "0-1",
    skills: ["JavaScript", "Node.js", "SQL"],
    source: "LinkedIn",
    postedDaysAgo: 3,
    salaryRange: "6?10 LPA",
    applyUrl: "https://www.freshworks.com/company/careers/graduate-engineer-trainee",
    description:
      "Join product teams building customer support and CRM tools.\nWork across the stack with guidance from senior developers.\nParticipate in sprint planning, demos, and retrospectives.\nIdeal for graduates who enjoy full-stack development."
  },
  {
    id: 19,
    title: "Junior Backend Developer",
    company: "Juspay",
    location: "Bengaluru, Karnataka",
    mode: "Remote",
    experience: "1-3",
    skills: ["Java", "Kotlin", "Distributed Systems"],
    source: "LinkedIn",
    postedDaysAgo: 2,
    salaryRange: "10?18 LPA",
    applyUrl: "https://juspay.in/careers/junior-backend-developer",
    description:
      "Build and maintain payment gateway services with strict SLAs.\nFocus on correctness, reliability, and low latency.\nCollaborate with architects on design and performance.\nSuitable for engineers interested in backend and distributed systems."
  },
  {
    id: 20,
    title: "React Developer (1-3)",
    company: "CRED",
    location: "Bengaluru, Karnataka",
    mode: "Hybrid",
    experience: "1-3",
    skills: ["React", "Next.js", "Animations"],
    source: "LinkedIn",
    postedDaysAgo: 4,
    salaryRange: "10?18 LPA",
    applyUrl: "https://careers.cred.club/react-developer",
    description:
      "Work on high-polish user experiences for credit products.\nImplement complex, high-performance UI flows.\nCollaborate closely with design on motion and micro-interactions.\nIdeal for frontend engineers with strong attention to detail."
  }
];

const EXTRA_JOBS = [];

const EXTRA_LOCATIONS = [
  "Hyderabad, Telangana",
  "Pune, Maharashtra",
  "Gurugram, Haryana",
  "Mumbai, Maharashtra",
  "Chennai, Tamil Nadu",
  "Noida, Uttar Pradesh",
  "Remote ? India",
  "Bengaluru, Karnataka"
];

const SALARY_OPTIONS = ["3?5 LPA", "6?10 LPA", "10?18 LPA", "?15k??40k/month Internship"];
const SOURCE_OPTIONS = ["LinkedIn", "Naukri", "Indeed"];
const EXPERIENCE_OPTIONS = ["Fresher", "0-1", "1-3", "3-5"];

for (let i = 0; i < 40; i++) {
  const base = BASE_JOBS[i % BASE_JOBS.length];
  const location = EXTRA_LOCATIONS[i % EXTRA_LOCATIONS.length];
  const salaryRange = SALARY_OPTIONS[i % SALARY_OPTIONS.length];
  const source = SOURCE_OPTIONS[i % SOURCE_OPTIONS.length];
  const experience = EXPERIENCE_OPTIONS[i % EXPERIENCE_OPTIONS.length];

  EXTRA_JOBS.push({
    ...base,
    id: BASE_JOBS.length + i + 1,
    location,
    salaryRange,
    source,
    experience,
    postedDaysAgo: (base.postedDaysAgo + (i % 7)) % 11
  });
}

const JOBS = [...BASE_JOBS, ...EXTRA_JOBS];

